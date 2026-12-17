import json
import os
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "native-host"))
import host  # noqa: E402


class NativeHostTests(unittest.TestCase):
    def test_sanitize_filename(self):
        self.assertEqual(host.sanitize_filename('Test: "Video" <1>?'), "Test Video 1.md")
        self.assertEqual(host.sanitize_filename("CON"), "_CON.md")
        self.assertEqual(host.sanitize_filename("   ...  "), "Untitled Note.md")
        self.assertEqual(host.sanitize_filename("Already.MD"), "Already.md")

    def test_path_traversal_blocked(self):
        with tempfile.TemporaryDirectory() as tmp:
            vault = Path(tmp)
            with self.assertRaises(ValueError):
                host.resolve_safe_subfolder(vault, "../outside")
            with self.assertRaises(ValueError):
                host.resolve_safe_relative_md(vault, "../../secret.md")
            with self.assertRaises(ValueError):
                host.resolve_safe_relative_md(vault, "note.txt")

    def test_save_and_find_note(self):
        with tempfile.TemporaryDirectory() as tmp:
            vault = Path(tmp)
            content = (
                "---\n"
                "created: 2026-12-07\n"
                'video_id: "dQw4w9WgXcQ"\n'
                "---\n\n"
                "# Привет мир\n\n"
                "- [01:23](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=83s) Заметка\n"
            )
            saved = host.handle_save_note(
                {
                    "vault_path": str(vault),
                    "subfolder": "YouTube Notes",
                    "filename": "2026-12-07 - Тест: Видео?.md",
                    "content": content,
                }
            )
            self.assertTrue(saved["ok"])
            self.assertEqual(saved["relative_path"], "YouTube Notes/2026-12-07 - Тест Видео.md")

            found = host.handle_find_note(
                {
                    "vault_path": str(vault),
                    "subfolder": "YouTube Notes",
                    "video_id": "dQw4w9WgXcQ",
                    "filename": "other-name.md",
                }
            )
            self.assertTrue(found["ok"])
            self.assertTrue(found["found"])
            self.assertEqual(found["relative_path"], saved["relative_path"])
            self.assertEqual(found["content"], content)

            updated = host.handle_save_note(
                {
                    "vault_path": str(vault),
                    "relative_path": found["relative_path"],
                    "content": content + "- Ещё пункт\n",
                }
            )
            self.assertTrue(updated["ok"])
            self.assertEqual(updated["relative_path"], saved["relative_path"])

    def test_list_vaults(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            real_vault = tmp_path / "MyVault"
            real_vault.mkdir()
            cfg = tmp_path / "obsidian.json"
            cfg.write_text(
                json.dumps(
                    {
                        "vaults": {
                            "v1": {"path": str(real_vault), "open": True},
                            "v2": {"path": str(tmp_path / "MissingVault"), "open": False},
                        }
                    }
                ),
                encoding="utf-8",
            )
            res = host.handle_list_vaults(cfg)
            self.assertTrue(res["ok"])
            self.assertEqual(len(res["vaults"]), 1)
            self.assertEqual(res["vaults"][0]["name"], "MyVault")

    def test_list_and_read_note_with_bom(self):
        with tempfile.TemporaryDirectory() as tmp:
            vault = Path(tmp)
            obs_dir = vault / ".obsidian"
            obs_dir.mkdir()
            (obs_dir / "ignored.md").write_text("# Ignore", encoding="utf-8")

            notes_dir = vault / "YouTube Notes"
            notes_dir.mkdir()
            note_file = notes_dir / "bom-note.md"
            note_file.write_bytes("\ufeff---\r\ntitle: Тест\r\n---\r\n# Заголовок\r\n".encode("utf-8"))

            listed = host.handle_list_notes(
                {"vault_path": str(vault), "subfolder": "", "all_vault": True}
            )
            self.assertTrue(listed["ok"])
            self.assertEqual([n["relative_path"] for n in listed["notes"]], ["YouTube Notes/bom-note.md"])

            read_res = host.handle_read_note(
                {"vault_path": str(vault), "relative_path": "YouTube Notes/bom-note.md"}
            )
            self.assertTrue(read_res["ok"])
            self.assertTrue(read_res["content"].startswith("---\ntitle: Тест\n---"))
            self.assertNotIn("\r", read_res["content"])

    def test_save_and_read_image_chunked(self):
        import base64

        with tempfile.TemporaryDirectory() as tmp:
            vault = Path(tmp)
            raw_bytes = b"\x89PNG\r\n\x1a\n" + (b"ABCD" * 600)
            b64 = base64.b64encode(raw_bytes).decode("ascii")

            saved = host.handle_save_image(
                {
                    "vault_path": str(vault),
                    "subfolder": "YouTube Notes",
                    "filename": "shot.png",
                    "mime": "image/png",
                    "data_base64": b64,
                }
            )
            self.assertTrue(saved["ok"])
            self.assertEqual(saved["relative_path"], "YouTube Notes/attachments/shot.png")

            # Read back in 2 chunks to verify chunking works cleanly.
            chunks = []
            offset = 0
            while True:
                part = host.handle_read_image(
                    {
                        "vault_path": str(vault),
                        "subfolder": "YouTube Notes",
                        "image_ref": "shot.png|300",
                        "offset": offset,
                        "chunk_size": 1024,
                    }
                )
                self.assertTrue(part["ok"])
                chunks.append(base64.b64decode(part["data_base64"]))
                if part["eof"]:
                    break
                offset = part["next_offset"]

            self.assertEqual(b"".join(chunks), raw_bytes)
            with self.assertRaises(ValueError):
                host.handle_read_image(
                    {
                        "vault_path": str(vault),
                        "subfolder": "YouTube Notes",
                        "image_ref": "../../etc/passwd",
                    }
                )

    def test_list_tags_from_frontmatter_and_inline(self):
        with tempfile.TemporaryDirectory() as tmp:
            vault = Path(tmp)
            (vault / ".obsidian").mkdir()
            (vault / ".obsidian" / "skip.md").write_text("#skip_tag", encoding="utf-8")

            (vault / "note1.md").write_text(
                "---\ntags: [youtube, obsidian/tips]\n---\n# Heading\nBody #youtube #python\n```js\n#not_a_tag\n```\n",
                encoding="utf-8",
            )
            (vault / "note2.md").write_text(
                "---\ntags:\n  - youtube\n  - lecture\n---\nColor #ffffff #a1b2c3 and #заметка\n",
                encoding="utf-8",
            )

            res = host.handle_list_tags({"vault_path": str(vault)})
            self.assertTrue(res["ok"])
            counts = {item["tag"].lower(): item["count"] for item in res["tags"]}
            self.assertEqual(counts["youtube"], 2)
            self.assertEqual(counts["obsidian/tips"], 1)
            self.assertEqual(counts["python"], 1)
            self.assertEqual(counts["lecture"], 1)
            self.assertEqual(counts["заметка"], 1)
            self.assertNotIn("skip_tag", counts)
            self.assertNotIn("not_a_tag", counts)
            self.assertNotIn("ffffff", counts)

    def test_resolve_initial_picker_dir(self):
        with tempfile.TemporaryDirectory() as tmp:
            vault = Path(tmp) / "MyVault"
            vault.mkdir()
            self.assertEqual(host._resolve_initial_picker_dir(str(vault)), str(vault.resolve()))
            missing_child = vault / "missing"
            self.assertEqual(host._resolve_initial_picker_dir(str(missing_child)), str(vault.resolve()))

    def test_guide_bundled_host_matches_canonical(self):
        root = Path(__file__).resolve().parents[1]
        canonical = (root / "native-host" / "host.py").read_text(encoding="utf-8")
        bundled_obj = json.loads((root / "extension" / "guide" / "host-payload.json").read_text(encoding="utf-8"))
        self.assertEqual(canonical, bundled_obj["code"])

    def test_stdio_native_framing_roundtrip(self):
        bat_path = Path(__file__).resolve().parents[1] / "native-host" / "obsidian_yt_notes.bat"
        cmd = [str(bat_path)] if bat_path.is_file() else [sys.executable, "-u", str(Path(host.__file__))]

        payload = json.dumps({"action": "ping"}).encode("utf-8")
        framed_in = struct.pack("<I", len(payload)) + payload

        proc = subprocess.run(
            cmd,
            input=framed_in,
            capture_output=True,
            timeout=10,
            check=True,
        )
        self.assertGreaterEqual(len(proc.stdout), 4, f"stderr={proc.stderr!r}")
        (resp_len,) = struct.unpack("<I", proc.stdout[:4])
        resp = json.loads(proc.stdout[4 : 4 + resp_len].decode("utf-8"))
        self.assertTrue(resp["ok"])
        self.assertEqual(resp["version"], host.VERSION)


if __name__ == "__main__":
    unittest.main(verbosity=2)
