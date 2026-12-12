#!/usr/bin/env python3
"""Native Messaging Host for Obsidian YouTube Notes Firefox extension."""

from __future__ import annotations

import base64
import json
import os
import re
import struct
import sys
from datetime import datetime
from pathlib import Path
from typing import Any

VERSION = "1.1.0"
MAX_MESSAGE_BYTES = 32 * 1024 * 1024
MAX_IMAGE_BYTES = 20 * 1024 * 1024
DEFAULT_IMAGE_CHUNK_BYTES = 512 * 1024
IMAGE_MIME_TYPES = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".bmp": "image/bmp",
    ".svg": "image/svg+xml",
}
MIME_TO_EXT = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
    "image/gif": ".gif",
    "image/bmp": ".bmp",
    "image/svg+xml": ".svg",
}
WINDOWS_RESERVED_NAMES = {
    "CON",
    "PRN",
    "AUX",
    "NUL",
    *(f"COM{i}" for i in range(1, 10)),
    *(f"LPT{i}" for i in range(1, 10)),
}
FORBIDDEN_FILENAME_CHARS = re.compile(r'[<>:"/\\|?*\x00-\x1f]')
INLINE_TAG_RE = re.compile(r"(?:^|[\s(\[,])#([A-Za-zА-Яа-яЁё_][A-Za-zА-Яа-яЁё0-9_/-]*)")
HEX_COLOR_RE = re.compile(r"^[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?(?:[0-9a-fA-F]{2})?$")
MAX_TAG_SCAN_FILES = 3000
MAX_TAG_SCAN_BYTES = 512 * 1024


def configure_binary_stdio() -> None:
    """Ensure stdin/stdout use binary mode on Windows so CRLF does not corrupt framing."""
    if sys.platform == "win32":
        import msvcrt

        msvcrt.setmode(sys.stdin.buffer.fileno(), os.O_BINARY)
        msvcrt.setmode(sys.stdout.buffer.fileno(), os.O_BINARY)


def read_message(stream: Any = None) -> dict[str, Any] | None:
    """Read a single length-prefixed JSON message from stdin."""
    in_stream = stream if stream is not None else sys.stdin.buffer
    raw_length = in_stream.read(4)
    if not raw_length:
        return None
    if len(raw_length) < 4:
        raise ValueError("Truncated native message length header")

    (message_length,) = struct.unpack("<I", raw_length)
    if message_length > MAX_MESSAGE_BYTES:
        raise ValueError(f"Message too large: {message_length} bytes")

    chunks: list[bytes] = []
    remaining = message_length
    while remaining > 0:
        chunk = in_stream.read(remaining)
        if not chunk:
            raise ValueError("Unexpected EOF while reading native message payload")
        chunks.append(chunk)
        remaining -= len(chunk)

    payload = b"".join(chunks).decode("utf-8")
    data = json.loads(payload)
    if not isinstance(data, dict):
        raise ValueError("Native message payload must be a JSON object")
    return data


def send_message(message: dict[str, Any], stream: Any = None) -> None:
    """Write a single length-prefixed JSON message to stdout."""
    out_stream = stream if stream is not None else sys.stdout.buffer
    encoded = json.dumps(message, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    out_stream.write(struct.pack("<I", len(encoded)))
    out_stream.write(encoded)
    out_stream.flush()


def sanitize_filename(filename: str) -> str:
    """Sanitize a note filename for Windows/Obsidian and ensure a .md extension."""
    raw = (filename or "").strip()
    if raw.lower().endswith(".md"):
        stem = raw[:-3]
    else:
        stem = raw

    cleaned = FORBIDDEN_FILENAME_CHARS.sub(" ", stem)
    cleaned = re.sub(r"\s+", " ", cleaned).strip(" .")
    if not cleaned:
        cleaned = "Untitled Note"

    if len(cleaned) > 140:
        cleaned = cleaned[:140].rstrip(" .")

    if cleaned.upper() in WINDOWS_RESERVED_NAMES:
        cleaned = f"_{cleaned}"

    return f"{cleaned}.md"


def resolve_vault_dir(vault_path: str) -> Path:
    """Validate and resolve the Obsidian vault root directory."""
    if not vault_path or not isinstance(vault_path, str):
        raise ValueError("Не указан путь к хранилищу Obsidian (vault_path)")
    vault_dir = Path(vault_path).expanduser().resolve()
    if not vault_dir.exists() or not vault_dir.is_dir():
        raise ValueError(f"Папка хранилища не найдена: {vault_path}")
    return vault_dir


def resolve_safe_subfolder(vault_dir: Path, subfolder: str) -> Path:
    """Resolve a subfolder inside vault_dir while blocking path traversal."""
    clean_sub = (subfolder or "").strip().replace("\\", "/").strip("/")
    if not clean_sub:
        return vault_dir

    parts = [part for part in clean_sub.split("/") if part and part != "."]
    if any(part == ".." for part in parts):
        raise ValueError("Недопустимый путь подпапки: '..' запрещён")

    sanitized_parts = []
    for part in parts:
        cleaned_part = FORBIDDEN_FILENAME_CHARS.sub(" ", part)
        cleaned_part = re.sub(r"\s+", " ", cleaned_part).strip(" .")
        if not cleaned_part or cleaned_part.upper() in WINDOWS_RESERVED_NAMES:
            raise ValueError(f"Недопустимое имя подпапки: {part}")
        sanitized_parts.append(cleaned_part)

    target_dir = vault_dir.joinpath(*sanitized_parts).resolve()
    if not target_dir.is_relative_to(vault_dir):
        raise ValueError("Путь подпапки выходит за пределы хранилища")
    return target_dir


def resolve_safe_relative_md(vault_dir: Path, relative_path: str) -> Path:
    """Resolve an existing relative .md path inside vault_dir safely."""
    clean_rel = (relative_path or "").strip().replace("\\", "/").lstrip("/")
    if not clean_rel:
        raise ValueError("Пустой относительный путь файла")

    rel_obj = Path(clean_rel)
    if rel_obj.is_absolute() or ".." in rel_obj.parts:
        raise ValueError("Недопустимый относительный путь файла")

    target = (vault_dir / rel_obj).resolve()
    if not target.is_relative_to(vault_dir):
        raise ValueError("Путь файла выходит за пределы хранилища")
    if target.suffix.lower() != ".md":
        raise ValueError("Разрешена запись только в файлы .md")
    return target


def get_obsidian_config_path() -> Path:
    """Return the path to Obsidian's obsidian.json config file."""
    appdata = os.environ.get("APPDATA")
    if appdata:
        return Path(appdata) / "obsidian" / "obsidian.json"
    if sys.platform == "darwin":
        return Path.home() / "Library" / "Application Support" / "obsidian" / "obsidian.json"
    return Path.home() / ".config" / "obsidian" / "obsidian.json"


def handle_list_vaults(config_path: Path | None = None) -> dict[str, Any]:
    """Read local Obsidian vaults from obsidian.json."""
    cfg_path = config_path or get_obsidian_config_path()
    vaults: list[dict[str, Any]] = []
    if not cfg_path.is_file():
        return {"ok": True, "vaults": vaults}

    try:
        raw = json.loads(cfg_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        return {"ok": False, "error": f"Не удалось прочитать конфиг Obsidian: {exc}"}

    raw_vaults = raw.get("vaults", {})
    if isinstance(raw_vaults, dict):
        for vault_id, info in raw_vaults.items():
            if not isinstance(info, dict):
                continue
            v_path_str = info.get("path")
            if not isinstance(v_path_str, str) or not v_path_str.strip():
                continue
            v_path = Path(v_path_str)
            if v_path.is_dir():
                vaults.append(
                    {
                        "id": str(vault_id),
                        "name": v_path.name,
                        "path": str(v_path),
                        "open": bool(info.get("open", False)),
                    }
                )

    vaults.sort(key=lambda item: (not item["open"], item["name"].lower()))
    return {"ok": True, "vaults": vaults}


def _file_matches_video(head_text: str, video_id: str) -> bool:
    """Check whether note header text references the given YouTube video ID."""
    escaped = re.escape(video_id)
    frontmatter_re = re.compile(
        rf"^video_id:\s*['\"]?{escaped}['\"]?\s*$",
        re.MULTILINE,
    )
    if frontmatter_re.search(head_text):
        return True

    url_re = re.compile(
        rf"(?:youtube\.com/watch\?[^ \n]*v=|youtu\.be/|youtube\.com/shorts/|youtube\.com/live/){escaped}(?![A-Za-z0-9_-])"
    )
    return bool(url_re.search(head_text))


def _read_md_text(path: Path) -> str:
    """Read a markdown file handling UTF-8 BOM and Windows CRLF line endings."""
    return path.read_text(encoding="utf-8-sig").replace("\r\n", "\n")


def _iter_vault_markdown(root_dir: Path, limit: int = 2000) -> list[Path]:
    """List markdown files under root_dir, skipping hidden Obsidian/system folders."""
    results: list[Path] = []
    for dirpath, dirnames, filenames in os.walk(root_dir):
        dirnames[:] = sorted(
            d for d in dirnames if not d.startswith(".") and d not in {"node_modules"}
        )
        for fname in sorted(filenames):
            if fname.lower().endswith(".md"):
                results.append(Path(dirpath) / fname)
                if len(results) >= limit:
                    return results
    return results


def handle_find_note(req: dict[str, Any]) -> dict[str, Any]:
    """Find an existing note by filename or video_id inside the configured folder."""
    vault_dir = resolve_vault_dir(req.get("vault_path", ""))
    target_dir = resolve_safe_subfolder(vault_dir, req.get("subfolder", ""))
    video_id = (req.get("video_id") or "").strip()
    filename = (req.get("filename") or "").strip()

    if not target_dir.is_dir():
        return {"ok": True, "found": False}

    # 1. O(1) exact filename check inside target_dir first.
    if filename:
        safe_name = sanitize_filename(filename)
        candidate = (target_dir / safe_name).resolve()
        if candidate.is_relative_to(vault_dir) and candidate.is_file():
            rel = candidate.relative_to(vault_dir).as_posix()
            return {
                "ok": True,
                "found": True,
                "relative_path": rel,
                "full_path": str(candidate),
                "filename": candidate.name,
                "content": _read_md_text(candidate),
            }

    # 2. Scan only target_dir (configured subfolder) by video_id so new videos stay fast.
    if video_id:
        for md_path in _iter_vault_markdown(target_dir, limit=1000):
            try:
                with md_path.open("r", encoding="utf-8-sig", errors="ignore") as f:
                    head = f.read(4096).replace("\r\n", "\n")
                if _file_matches_video(head, video_id):
                    resolved = md_path.resolve()
                    rel = resolved.relative_to(vault_dir).as_posix()
                    return {
                        "ok": True,
                        "found": True,
                        "relative_path": rel,
                        "full_path": str(md_path),
                        "filename": md_path.name,
                        "content": _read_md_text(md_path),
                    }
            except OSError:
                continue

    return {"ok": True, "found": False}


def handle_list_notes(req: dict[str, Any]) -> dict[str, Any]:
    """List markdown notes and folders in the vault or subfolder for tree view."""
    vault_dir = resolve_vault_dir(req.get("vault_path", ""))
    subfolder = req.get("subfolder", "")
    query = (req.get("query") or "").strip().lower()
    search_all = bool(req.get("all_vault", False))

    root = vault_dir if search_all else resolve_safe_subfolder(vault_dir, subfolder)
    if not root.is_dir():
        return {"ok": True, "notes": [], "folders": []}

    notes: list[dict[str, str]] = []
    folders: list[str] = []

    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = sorted(
            d
            for d in dirnames
            if not d.startswith(".") and d not in {"node_modules", "attachments"}
        )
        cur_dir = Path(dirpath).resolve()
        if not query and cur_dir != vault_dir:
            try:
                folders.append(cur_dir.relative_to(vault_dir).as_posix())
            except ValueError:
                pass

        for fname in sorted(filenames):
            if not fname.lower().endswith(".md"):
                continue
            md_path = (cur_dir / fname).resolve()
            try:
                rel = md_path.relative_to(vault_dir).as_posix()
            except ValueError:
                continue
            if query and query not in rel.lower():
                continue
            notes.append(
                {
                    "relative_path": rel,
                    "filename": md_path.name,
                    "stem": md_path.stem,
                }
            )
            if len(notes) >= 2000:
                return {"ok": True, "notes": notes, "folders": folders}

    return {"ok": True, "notes": notes, "folders": folders}


def _clean_tag_token(raw: str) -> str:
    tag = raw.strip().strip("'\"").lstrip("#").strip()
    if not tag or HEX_COLOR_RE.match(tag):
        return ""
    return tag


def _extract_tags_from_markdown(text: str) -> set[str]:
    """Extract unique Obsidian tags from YAML frontmatter and inline #tags."""
    found: set[str] = set()
    content = text.lstrip("\ufeff")
    lines = content.splitlines()
    body_start = 0

    if lines and lines[0].strip() == "---":
        in_tags_list = False
        for idx in range(1, len(lines)):
            line = lines[idx]
            stripped = line.strip()
            if stripped == "---":
                body_start = idx + 1
                break
            if re.match(r"^(tags?)\s*:\s*", line, re.IGNORECASE):
                rhs = line.split(":", 1)[1].strip()
                if rhs:
                    in_tags_list = False
                    rhs_inner = rhs.strip("[]")
                    for part in rhs_inner.split(","):
                        cleaned = _clean_tag_token(part)
                        if cleaned:
                            found.add(cleaned)
                else:
                    in_tags_list = True
                continue
            if in_tags_list:
                if line.startswith((" ", "\t", "-")):
                    m_item = re.match(r"^\s*-\s*(.+)$", line)
                    if m_item:
                        cleaned = _clean_tag_token(m_item.group(1))
                        if cleaned:
                            found.add(cleaned)
                else:
                    in_tags_list = False

    in_fence = False
    for line in lines[body_start:]:
        stripped = line.lstrip()
        if stripped.startswith(("```", "~~~")):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        for match in INLINE_TAG_RE.finditer(line):
            cleaned = _clean_tag_token(match.group(1))
            if cleaned:
                found.add(cleaned)

    return found


def handle_list_tags(req: dict[str, Any]) -> dict[str, Any]:
    """Collect tags used across markdown notes in the Obsidian vault."""
    vault_dir = resolve_vault_dir(req.get("vault_path", ""))
    canonical_names: dict[str, str] = {}
    counts: dict[str, int] = {}
    scanned = 0

    for dirpath, dirnames, filenames in os.walk(vault_dir):
        dirnames[:] = sorted(
            d
            for d in dirnames
            if not d.startswith(".") and d not in {"node_modules", "attachments"}
        )
        cur_dir = Path(dirpath)
        for fname in sorted(filenames):
            if not fname.lower().endswith(".md"):
                continue
            scanned += 1
            if scanned > MAX_TAG_SCAN_FILES:
                break
            md_path = cur_dir / fname
            try:
                if md_path.stat().st_size > MAX_TAG_SCAN_BYTES:
                    continue
                text = md_path.read_text(encoding="utf-8-sig", errors="ignore")
            except OSError:
                continue

            per_file_lower: set[str] = set()
            for tag in _extract_tags_from_markdown(text):
                key = tag.lower()
                if key not in canonical_names:
                    canonical_names[key] = tag
                per_file_lower.add(key)

            for key in per_file_lower:
                counts[key] = counts.get(key, 0) + 1

        if scanned > MAX_TAG_SCAN_FILES:
            break

    tags = [
        {"tag": canonical_names[key], "count": count}
        for key, count in sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))
    ]
    return {"ok": True, "tags": tags}


def handle_read_note(req: dict[str, Any]) -> dict[str, Any]:
    """Read an existing markdown note from the Obsidian vault."""
    vault_dir = resolve_vault_dir(req.get("vault_path", ""))
    relative_path = (req.get("relative_path") or "").strip()
    target_path = resolve_safe_relative_md(vault_dir, relative_path)
    if not target_path.is_file():
        raise ValueError(f"Файл не найден: {relative_path}")

    return {
        "ok": True,
        "relative_path": target_path.relative_to(vault_dir).as_posix(),
        "full_path": str(target_path),
        "filename": target_path.name,
        "content": _read_md_text(target_path),
    }


def handle_save_note(req: dict[str, Any]) -> dict[str, Any]:
    """Save or update a markdown note in the Obsidian vault."""
    vault_dir = resolve_vault_dir(req.get("vault_path", ""))
    content = req.get("content")
    if not isinstance(content, str):
        raise ValueError("Содержимое заметки (content) должно быть строкой")

    relative_path = (req.get("relative_path") or "").strip()
    if relative_path:
        target_path = resolve_safe_relative_md(vault_dir, relative_path)
    else:
        target_dir = resolve_safe_subfolder(vault_dir, req.get("subfolder", ""))
        safe_name = sanitize_filename(req.get("filename", ""))
        target_path = (target_dir / safe_name).resolve()
        if not target_path.is_relative_to(vault_dir):
            raise ValueError("Итоговый путь выходит за пределы хранилища")

    target_path.parent.mkdir(parents=True, exist_ok=True)
    normalized_content = content.replace("\r\n", "\n")
    with target_path.open("w", encoding="utf-8", newline="\n") as f:
        f.write(normalized_content)

    rel = target_path.relative_to(vault_dir).as_posix()
    return {
        "ok": True,
        "relative_path": rel,
        "full_path": str(target_path),
        "filename": target_path.name,
        "bytes": len(normalized_content.encode("utf-8")),
    }


def _sanitize_image_filename(filename: str, mime: str) -> str:
    """Sanitize an image filename and guarantee an allowed image extension."""
    raw = (filename or "").strip()
    ext = Path(raw).suffix.lower() if raw else ""
    if ext not in IMAGE_MIME_TYPES:
        ext = MIME_TO_EXT.get((mime or "").lower(), ".png")

    stem = Path(raw).stem if raw else ""
    cleaned = FORBIDDEN_FILENAME_CHARS.sub(" ", stem)
    cleaned = re.sub(r"\s+", " ", cleaned).strip(" .")
    if not cleaned:
        cleaned = f"Pasted image {datetime.now().strftime('%Y%m%d%H%M%S')}"
    if len(cleaned) > 120:
        cleaned = cleaned[:120].rstrip(" .")
    if cleaned.upper() in WINDOWS_RESERVED_NAMES:
        cleaned = f"_{cleaned}"
    return f"{cleaned}{ext}"


def _resolve_image_in_vault(vault_dir: Path, subfolder: str, image_ref: str) -> Path | None:
    """Resolve an image reference inside the vault safely."""
    clean_ref = (image_ref or "").split("|", 1)[0].split("#", 1)[0].strip().replace("\\", "/").lstrip("/")
    if not clean_ref:
        return None
    ref_path = Path(clean_ref)
    if ref_path.is_absolute() or ".." in ref_path.parts:
        raise ValueError("Недопустимый путь изображения")

    target_dir = resolve_safe_subfolder(vault_dir, subfolder)
    candidates = [
        target_dir / ref_path,
        target_dir / "attachments" / ref_path,
        vault_dir / ref_path,
        vault_dir / "attachments" / ref_path,
    ]
    for cand in candidates:
        try:
            resolved = cand.resolve()
        except OSError:
            continue
        if (
            resolved.is_relative_to(vault_dir)
            and resolved.is_file()
            and resolved.suffix.lower() in IMAGE_MIME_TYPES
        ):
            return resolved

    target_name = ref_path.name.lower()
    if target_name and Path(target_name).suffix.lower() in IMAGE_MIME_TYPES:
        checked = 0
        for dirpath, dirnames, filenames in os.walk(vault_dir):
            dirnames[:] = sorted(d for d in dirnames if not d.startswith(".") and d != "node_modules")
            for fname in filenames:
                checked += 1
                if checked > 4000:
                    return None
                if fname.lower() == target_name:
                    candidate = (Path(dirpath) / fname).resolve()
                    if candidate.is_relative_to(vault_dir) and candidate.is_file():
                        return candidate
    return None


def handle_save_image(req: dict[str, Any]) -> dict[str, Any]:
    """Save a base64-encoded image into <subfolder>/attachments inside the vault."""
    vault_dir = resolve_vault_dir(req.get("vault_path", ""))
    target_dir = resolve_safe_subfolder(vault_dir, req.get("subfolder", ""))
    attachments_dir = (target_dir / "attachments").resolve()
    if not attachments_dir.is_relative_to(vault_dir):
        raise ValueError("Папка вложений выходит за пределы хранилища")

    data_b64 = req.get("data_base64")
    if not isinstance(data_b64, str) or not data_b64:
        raise ValueError("Отсутствуют данные изображения")

    raw_bytes = base64.b64decode(data_b64, validate=True)
    if len(raw_bytes) > MAX_IMAGE_BYTES:
        raise ValueError("Изображение превышает лимит 20 МБ")

    mime = (req.get("mime") or "").strip().lower()
    safe_name = _sanitize_image_filename(req.get("filename", ""), mime)
    attachments_dir.mkdir(parents=True, exist_ok=True)

    stem = Path(safe_name).stem
    ext = Path(safe_name).suffix
    dest = (attachments_dir / safe_name).resolve()
    counter = 1
    while dest.exists():
        dest = (attachments_dir / f"{stem}_{counter}{ext}").resolve()
        counter += 1

    if not dest.is_relative_to(vault_dir):
        raise ValueError("Путь сохранения изображения выходит за пределы хранилища")

    dest.write_bytes(raw_bytes)
    rel = dest.relative_to(vault_dir).as_posix()
    return {
        "ok": True,
        "relative_path": rel,
        "filename": dest.name,
        "bytes": len(raw_bytes),
    }


def handle_read_image(req: dict[str, Any]) -> dict[str, Any]:
    """Read an image file from the vault in base64 chunks under Firefox's 1MB native limit."""
    vault_dir = resolve_vault_dir(req.get("vault_path", ""))
    image_ref = req.get("image_ref", "")
    img_path = _resolve_image_in_vault(vault_dir, req.get("subfolder", ""), image_ref)
    if img_path is None:
        return {"ok": False, "not_found": True, "error": f"Изображение не найдено: {image_ref}"}

    total_bytes = img_path.stat().st_size
    if total_bytes > MAX_IMAGE_BYTES:
        raise ValueError("Изображение слишком велико (>20 МБ)")

    offset = max(0, int(req.get("offset", 0) or 0))
    chunk_size = int(req.get("chunk_size", DEFAULT_IMAGE_CHUNK_BYTES) or DEFAULT_IMAGE_CHUNK_BYTES)
    chunk_size = max(1024, min(chunk_size, DEFAULT_IMAGE_CHUNK_BYTES))

    with img_path.open("rb") as f:
        f.seek(offset)
        chunk = f.read(chunk_size)

    next_offset = offset + len(chunk)
    mime = IMAGE_MIME_TYPES.get(img_path.suffix.lower(), "application/octet-stream")
    return {
        "ok": True,
        "mime": mime,
        "total_bytes": total_bytes,
        "offset": offset,
        "next_offset": next_offset,
        "eof": next_offset >= total_bytes,
        "data_base64": base64.b64encode(chunk).decode("ascii"),
        "relative_path": img_path.relative_to(vault_dir).as_posix(),
    }


def _resolve_initial_picker_dir(raw_dir: str) -> str:
    candidate = (raw_dir or "").strip()
    if candidate:
        p = Path(candidate).expanduser()
        if p.is_dir():
            return str(p.resolve())
        if p.parent.is_dir():
            return str(p.parent.resolve())
    docs = Path.home() / "Documents"
    if docs.is_dir():
        return str(docs)
    return str(Path.home())


def handle_pick_folder(req: dict[str, Any]) -> dict[str, Any]:
    """Open a native Windows folder chooser dialog and return the selected directory."""
    initial_dir = _resolve_initial_picker_dir(req.get("initial_dir", ""))
    title = (req.get("title") or "Выберите папку хранилища Obsidian").strip()
    selected = ""

    try:
        import tkinter as tk
        from tkinter import filedialog

        root = tk.Tk()
        root.withdraw()
        try:
            root.wm_attributes("-topmost", True)
        except Exception:
            pass
        root.update_idletasks()
        selected = filedialog.askdirectory(
            parent=root,
            title=title,
            initialdir=initial_dir,
            mustexist=True,
        ) or ""
        root.destroy()
    except ImportError:
        import subprocess

        ps_code = (
            "Add-Type -AssemblyName System.Windows.Forms; "
            "$d = New-Object System.Windows.Forms.FolderBrowserDialog; "
            "$d.Description = $env:PICK_TITLE; "
            "$d.SelectedPath = $env:PICK_INIT; "
            "$d.ShowNewFolderButton = $true; "
            "if ($d.ShowDialog() -eq 'OK') { Write-Output $d.SelectedPath }"
        )
        env = os.environ.copy()
        env["PICK_TITLE"] = title
        env["PICK_INIT"] = initial_dir
        proc = subprocess.run(
            ["powershell", "-NoProfile", "-STA", "-Command", ps_code],
            capture_output=True,
            text=True,
            env=env,
            timeout=300,
        )
        selected = (proc.stdout or "").strip()

    if not selected:
        return {"ok": True, "cancelled": True, "path": ""}

    resolved = str(Path(selected).expanduser().resolve())
    return {"ok": True, "cancelled": False, "path": resolved}


def dispatch_request(req: dict[str, Any]) -> dict[str, Any]:
    """Route an incoming native messaging request to its handler."""
    action = req.get("action")
    if action == "ping":
        res: dict[str, Any] = {"ok": True, "version": VERSION, "python": sys.executable}
        if req.get("include_vaults"):
            res["vaults"] = handle_list_vaults().get("vaults", [])
        return res
    if action == "list_vaults":
        return handle_list_vaults()
    if action == "find_note":
        return handle_find_note(req)
    if action == "list_notes":
        return handle_list_notes(req)
    if action == "list_tags":
        return handle_list_tags(req)
    if action == "read_note":
        return handle_read_note(req)
    if action == "save_note":
        return handle_save_note(req)
    if action == "save_image":
        return handle_save_image(req)
    if action == "read_image":
        return handle_read_image(req)
    if action == "pick_folder":
        return handle_pick_folder(req)
    return {"ok": False, "error": f"Неизвестное действие: {action}"}


def main() -> int:
    configure_binary_stdio()
    while True:
        try:
            req = read_message()
        except Exception as exc:
            send_message({"ok": False, "error": f"Ошибка чтения запроса: {exc}"})
            return 1

        if req is None:
            return 0

        try:
            resp = dispatch_request(req)
        except Exception as exc:
            resp = {"ok": False, "error": str(exc)}

        send_message(resp)


if __name__ == "__main__":
    raise SystemExit(main())
