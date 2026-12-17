const DEFAULT_SETTINGS = {
  vaultPath: "",
  subfolder: "YouTube Notes",
  noteTemplatePath: "",
  filenameTemplate: "{{date}} - {{title}}",
  defaultTags: "youtube, конспект",
  theme: "auto",
  language: "ru",
  autoLoadExisting: true,
  autoSave: false,
  pauseOnTimestamp: false
};

const SIDEBAR_I18N = {
  ru: {
    minimizeTitle: "Свернуть",
    dockMenuTitle: "Расположение панели",
    dockSidebar: "Боковая панель",
    dockLeft: "Слева",
    dockRight: "Справа",
    dockTop: "Сверху",
    dockBottom: "Снизу",
    dockWindow: "Отдельное окно",
    browseNotesTitle: "Открыть заметку из хранилища",
    hostDotTitle: "Статус Native Host",
    settingsTitle: "Настройки хранилища",
    retryBtn: "Проверить снова",
    openGuideBtn: "Открыть гайд",
    vaultTitle: "Хранилище",
    closeTitle: "Закрыть",
    noteSearchPlaceholder: "Поиск по заметкам и папкам...",
    searchAllVault: "Всё хранилище",
    settingsHeading: "Настройки",
    closeSettingsTitle: "Закрыть настройки",
    secVault: "Хранилище",
    customVaultLabel: "Путь к папке хранилища",
    subfolderLabel: "Подпапка",
    secNote: "Записка",
    noteTemplateLabel: "Шаблон заметки",
    filenameTemplateLabel: "Шаблон имени файла",
    tagsLabel: "Теги",
    tagSearchPlaceholder: "Найти или добавить тег...",
    themeLabel: "Тема оформления",
    themeAuto: "Авто (как Firefox)",
    languageLabel: "Язык",
    autoLoadLabel: "Автоматически открывать существующий конспект видео",
    autoSaveLabel: "Автосохранение через 3 сек. после ввода",
    pauseOnTsLabel: "Ставить видео на паузу при вставке таймкода",
    untitledPlaceholder: "Без названия",
    filenameInputTitle: "Название заметки (.md)",
    toolbarAria: "Инструменты конспекта",
    timestampTitle: "Вставить таймкод видео (Ctrl+Shift+T)",
    playPauseTitle: "Пауза / Воспроизведение видео",
    h2Title: "Заголовок H2",
    todoTitle: "Задача",
    bulletTitle: "Пункт списка",
    quoteTitle: "Цитата",
    insertHeaderTitle: "Вставить YAML шапку",
    saveBtnTitle: "Записать .md файл в хранилище (Ctrl+S)",
    newNoteTitle: "Новая заметка",
    saveLabel: "Записать",
    savingLabel: "Запись...",
    savedLabel: "Записано",
    saveErrorLabel: "Ошибка",
    noPathLabel: "Нет пути",
    sourceModeOn: "Source Mode включён (Ctrl+E)",
    sourceModeOff: "Source Mode (Ctrl+E)",
    defaultNoteTitle: "Конспект",
    defaultNewTitle: "Новый конспект",
    defaultSectionHeading: "## Конспект",
    tplSearchPlaceholder: "Поиск шаблона...",
    nothingFound: "Ничего не найдено",
    customPathOption: "Указать путь вручную...",
    defaultTemplateOption: "Стандартный (встроенный)",
    removeTagTitle: (tag) => `Удалить тег #${tag}`,
    addTagToNoteTitle: "Добавить тег к записи",
    inlineTagPlaceholder: "тег...",
    loadingVaultTags: "Загрузка тегов хранилища...",
    enterTagHint: "Введите название тега и нажмите Enter",
    noTagMatches: "Совпадений не найдено",
    allTagsAdded: "Все теги из хранилища уже добавлены",
    noVaultTags: "В хранилище пока нет тегов",
    addTagOption: (tag) => `+ Добавить #${tag}`,
    hostDisconnected: "Native Host: не подключён",
    hostAlertMissing:
      "Не найден локальный скрипт записи файлов. Запустите native-host\\install_host.bat и нажмите «Проверить снова».",
    chooseVaultInSettings: "Сначала выберите хранилище Obsidian в настройках (⚙).",
    listNotesError: "Не удалось получить список заметок",
    notesNotFound: "Заметки не найдены.",
    readFileError: "Не удалось прочитать файл",
    tsYouTubeOnly: "Таймкод доступен только на странице видео YouTube",
    pauseToggleFailed: "Не удалось переключить паузу на вкладке",
    chooseVaultPrompt: "Укажите хранилище Obsidian в настройках",
    saveFileError: "Ошибка сохранения файла",
    propertiesLabel: "Свойства",
    imageReadError: "Ошибка чтения изображения",
    imageSaveError: "Не удалось сохранить изображение",
    seekTo: (label) => `Перемотать на ${label}`,
    openNoteTitle: (name) => `Открыть заметку: ${name}`,
    noteNotFound: (name) => `Заметка [[${name}]] не найдена в хранилище`,
    switchModeFailed: "Не удалось переключить расположение",
    refreshNoteTitle: "Обновить данные со страницы",
    refreshConfirmMessage: "Есть несохранённые изменения. Обновить заметку данными с новой страницы?",
    refreshConfirmSave: "Сохранить и обновить",
    refreshConfirmDiscard: "Обновить без сохранения",
    refreshConfirmCancel: "Отмена"
  },
  en: {
    minimizeTitle: "Minimize",
    dockMenuTitle: "Panel layout",
    dockSidebar: "Sidebar",
    dockLeft: "Left",
    dockRight: "Right",
    dockTop: "Top",
    dockBottom: "Bottom",
    dockWindow: "Separate window",
    browseNotesTitle: "Open note from vault",
    hostDotTitle: "Native Host status",
    settingsTitle: "Settings",
    retryBtn: "Check again",
    openGuideBtn: "Open guide",
    vaultTitle: "Vault",
    closeTitle: "Close",
    noteSearchPlaceholder: "Search notes and folders...",
    searchAllVault: "Entire vault",
    settingsHeading: "Settings",
    closeSettingsTitle: "Close settings",
    secVault: "Vault",
    customVaultLabel: "Vault folder path",
    subfolderLabel: "Subfolder",
    secNote: "Note",
    noteTemplateLabel: "Note template",
    filenameTemplateLabel: "Filename template",
    tagsLabel: "Tags",
    tagSearchPlaceholder: "Find or add tag...",
    themeLabel: "Theme",
    themeAuto: "Auto (match Firefox)",
    languageLabel: "Language",
    autoLoadLabel: "Automatically open existing note for video",
    autoSaveLabel: "Auto-save 3s after typing",
    pauseOnTsLabel: "Pause video when inserting timestamp",
    untitledPlaceholder: "Untitled",
    filenameInputTitle: "Note filename (.md)",
    toolbarAria: "Note tools",
    timestampTitle: "Insert video timestamp (Ctrl+Shift+T)",
    playPauseTitle: "Play / Pause video",
    h2Title: "Heading H2",
    todoTitle: "Task",
    bulletTitle: "Bullet item",
    quoteTitle: "Quote",
    insertHeaderTitle: "Insert YAML frontmatter",
    saveBtnTitle: "Save .md file to vault (Ctrl+S)",
    newNoteTitle: "New note",
    saveLabel: "Save",
    savingLabel: "Saving...",
    savedLabel: "Saved",
    saveErrorLabel: "Error",
    noPathLabel: "No vault",
    sourceModeOn: "Source Mode enabled (Ctrl+E)",
    sourceModeOff: "Source Mode (Ctrl+E)",
    defaultNoteTitle: "Note",
    defaultNewTitle: "New Note",
    defaultSectionHeading: "## Notes",
    tplSearchPlaceholder: "Search template...",
    nothingFound: "Nothing found",
    customPathOption: "Enter path manually...",
    defaultTemplateOption: "Default (built-in)",
    removeTagTitle: (tag) => `Remove tag #${tag}`,
    addTagToNoteTitle: "Add tag to note",
    inlineTagPlaceholder: "tag...",
    loadingVaultTags: "Loading vault tags...",
    enterTagHint: "Type a tag name and press Enter",
    noTagMatches: "No matching tags",
    allTagsAdded: "All vault tags are already added",
    noVaultTags: "No tags found in vault yet",
    addTagOption: (tag) => `+ Add #${tag}`,
    hostDisconnected: "Native Host: disconnected",
    hostAlertMissing:
      "Local file helper not found. Open the guide or run native-host\\install_host.bat, then click Check again.",
    chooseVaultInSettings: "Choose an Obsidian vault in Settings (⚙) first.",
    listNotesError: "Failed to load vault notes",
    notesNotFound: "No notes found.",
    readFileError: "Failed to read file",
    tsYouTubeOnly: "Timestamps are only available on YouTube video pages",
    pauseToggleFailed: "Could not toggle video playback on tab",
    chooseVaultPrompt: "Select an Obsidian vault in Settings",
    saveFileError: "Failed to save file",
    propertiesLabel: "Properties",
    imageReadError: "Failed to read image",
    imageSaveError: "Failed to save image",
    seekTo: (label) => `Seek to ${label}`,
    openNoteTitle: (name) => `Open note: ${name}`,
    noteNotFound: (name) => `Note [[${name}]] not found in vault`,
    switchModeFailed: "Could not switch panel layout",
    refreshNoteTitle: "Refresh from current page",
    refreshConfirmMessage: "You have unsaved changes. Refresh the note from the current page?",
    refreshConfirmSave: "Save & refresh",
    refreshConfirmDiscard: "Discard & refresh",
    refreshConfirmCancel: "Cancel"
  },
  es: {
    minimizeTitle: "Minimizar",
    dockMenuTitle: "Posición del panel",
    dockSidebar: "Barra lateral",
    dockLeft: "Izquierda",
    dockRight: "Derecha",
    dockTop: "Arriba",
    dockBottom: "Abajo",
    dockWindow: "Ventana separada",
    browseNotesTitle: "Abrir nota de la bóveda",
    hostDotTitle: "Estado de Native Host",
    settingsTitle: "Ajustes",
    retryBtn: "Comprobar",
    openGuideBtn: "Abrir guía",
    vaultTitle: "Bóveda",
    closeTitle: "Cerrar",
    noteSearchPlaceholder: "Buscar notas y carpetas...",
    searchAllVault: "Toda la bóveda",
    settingsHeading: "Ajustes",
    closeSettingsTitle: "Cerrar ajustes",
    secVault: "Bóveda",
    customVaultLabel: "Ruta de la bóveda",
    subfolderLabel: "Subcarpeta",
    secNote: "Nota",
    noteTemplateLabel: "Plantilla de nota",
    filenameTemplateLabel: "Plantilla de nombre",
    tagsLabel: "Etiquetas",
    tagSearchPlaceholder: "Buscar o añadir etiqueta...",
    themeLabel: "Tema",
    themeAuto: "Auto (como Firefox)",
    languageLabel: "Idioma",
    autoLoadLabel: "Abrir automáticamente la nota existente del video",
    autoSaveLabel: "Autoguardado 3 s después de escribir",
    pauseOnTsLabel: "Pausar video al insertar marca de tiempo",
    untitledPlaceholder: "Sin título",
    filenameInputTitle: "Nombre del archivo (.md)",
    toolbarAria: "Herramientas de nota",
    timestampTitle: "Insertar marca de tiempo (Ctrl+Shift+T)",
    playPauseTitle: "Pausa / Reproducir video",
    h2Title: "Título H2",
    todoTitle: "Tarea",
    bulletTitle: "Elemento de lista",
    quoteTitle: "Cita",
    insertHeaderTitle: "Insertar cabecera YAML",
    saveBtnTitle: "Guardar archivo .md en la bóveda (Ctrl+S)",
    newNoteTitle: "Nueva nota",
    saveLabel: "Guardar",
    savingLabel: "Guardando...",
    savedLabel: "Guardado",
    saveErrorLabel: "Error",
    noPathLabel: "Sin ruta",
    sourceModeOn: "Source Mode activado (Ctrl+E)",
    sourceModeOff: "Source Mode (Ctrl+E)",
    defaultNoteTitle: "Apuntes",
    defaultNewTitle: "Nueva nota",
    defaultSectionHeading: "## Apuntes",
    tplSearchPlaceholder: "Buscar plantilla...",
    nothingFound: "Sin resultados",
    customPathOption: "Introducir ruta manualmente...",
    defaultTemplateOption: "Predeterminada (integrada)",
    removeTagTitle: (tag) => `Eliminar etiqueta #${tag}`,
    addTagToNoteTitle: "Añadir etiqueta a la nota",
    inlineTagPlaceholder: "etiqueta...",
    loadingVaultTags: "Cargando etiquetas...",
    enterTagHint: "Escribe una etiqueta y pulsa Enter",
    noTagMatches: "Sin coincidencias",
    allTagsAdded: "Todas las etiquetas ya están añadidas",
    noVaultTags: "Aún no hay etiquetas en la bóveda",
    addTagOption: (tag) => `+ Añadir #${tag}`,
    hostDisconnected: "Native Host: desconectado",
    hostAlertMissing:
      "No se encontró el script local. Abre la guía o ejecuta native-host\\install_host.bat y pulsa Comprobar.",
    chooseVaultInSettings: "Elige primero una bóveda de Obsidian en Ajustes (⚙).",
    listNotesError: "No se pudo cargar la lista de notas",
    notesNotFound: "No se encontraron notas.",
    readFileError: "No se pudo leer el archivo",
    tsYouTubeOnly: "Las marcas de tiempo solo funcionan en videos de YouTube",
    pauseToggleFailed: "No se pudo pausar o reproducir el video",
    chooseVaultPrompt: "Elige una bóveda de Obsidian en Ajustes",
    saveFileError: "Error al guardar el archivo",
    propertiesLabel: "Propiedades",
    imageReadError: "Error al leer la imagen",
    imageSaveError: "No se pudo guardar la imagen",
    seekTo: (label) => `Ir a ${label}`,
    openNoteTitle: (name) => `Abrir nota: ${name}`,
    noteNotFound: (name) => `Nota [[${name}]] no encontrada`,
    switchModeFailed: "No se pudo cambiar la posición del panel",
    refreshNoteTitle: "Actualizar desde la página actual",
    refreshConfirmMessage: "Tienes cambios sin guardar. ¿Actualizar la nota desde la página actual?",
    refreshConfirmSave: "Guardar y actualizar",
    refreshConfirmDiscard: "Actualizar sin guardar",
    refreshConfirmCancel: "Cancelar"
  }
};

function t(key, ...args) {
  const lang = settings && SIDEBAR_I18N[settings.language] ? settings.language : "ru";
  const val = SIDEBAR_I18N[lang][key] !== undefined ? SIDEBAR_I18N[lang][key] : SIDEBAR_I18N.ru[key];
  return typeof val === "function" ? val(...args) : val;
}

const el = {
  app: document.querySelector(".app"),
  hostDot: document.getElementById("hostDot"),
  hostAlert: document.getElementById("hostAlert"),
  hostAlertText: document.getElementById("hostAlertText"),
  retryHostBtn: document.getElementById("retryHostBtn"),
  alertGuideBtn: document.getElementById("alertGuideBtn"),
  browseNotesBtn: document.getElementById("browseNotesBtn"),
  refreshPageBtn: document.getElementById("refreshPageBtn"),
  confirmRefreshModal: document.getElementById("confirmRefreshModal"),
  confirmSaveRefreshBtn: document.getElementById("confirmSaveRefreshBtn"),
  confirmDiscardRefreshBtn: document.getElementById("confirmDiscardRefreshBtn"),
  confirmCancelRefreshBtn: document.getElementById("confirmCancelRefreshBtn"),
  dockMenuBtn: document.getElementById("dockMenuBtn"),
  dockPopover: document.getElementById("dockPopover"),
  toggleSettingsBtn: document.getElementById("toggleSettingsBtn"),
  closeDockBtn: document.getElementById("closeDockBtn"),
  closeSettingsBtn: document.getElementById("closeSettingsBtn"),
  notesBrowserPanel: document.getElementById("notesBrowserPanel"),
  closeBrowserBtn: document.getElementById("closeBrowserBtn"),
  noteSearchInput: document.getElementById("noteSearchInput"),
  searchAllVaultCheckbox: document.getElementById("searchAllVaultCheckbox"),
  vaultBrowserTitle: document.getElementById("vaultBrowserTitle"),
  notesList: document.getElementById("notesList"),
  settingsPanel: document.getElementById("settingsPanel"),
  vaultSelect: document.getElementById("vaultSelect"),
  customVaultField: document.getElementById("customVaultField"),
  customVaultInput: document.getElementById("customVaultInput"),
  subfolderInput: document.getElementById("subfolderInput"),
  tagsInput: document.getElementById("tagsInput"),
  settingsTagsPicker: document.getElementById("settingsTagsPicker"),
  settingsTagsBox: document.getElementById("settingsTagsBox"),
  settingsTagsChips: document.getElementById("settingsTagsChips"),
  settingsTagSearchInput: document.getElementById("settingsTagSearchInput"),
  settingsTagSuggest: document.getElementById("settingsTagSuggest"),
  noteTemplateSelect: document.getElementById("noteTemplateSelect"),
  filenameTemplateInput: document.getElementById("filenameTemplateInput"),
  themeSelect: document.getElementById("themeSelect"),
  languageSelect: document.getElementById("languageSelect"),
  autoLoadCheckbox: document.getElementById("autoLoadCheckbox"),
  autoSaveCheckbox: document.getElementById("autoSaveCheckbox"),
  pauseOnTsCheckbox: document.getElementById("pauseOnTsCheckbox"),
  hostVersionLabel: document.getElementById("hostVersionLabel"),
  filenameInput: document.getElementById("filenameInput"),
  timestampBtn: document.getElementById("timestampBtn"),
  playPauseBtn: document.getElementById("playPauseBtn"),
  insertHeaderBtn: document.getElementById("insertHeaderBtn"),
  previewToggleBtn: document.getElementById("previewToggleBtn"),
  noteEditor: document.getElementById("noteEditor"),
  liveEditor: document.getElementById("liveEditor"),
  saveGroup: document.getElementById("saveGroup"),
  saveBtn: document.getElementById("saveBtn"),
  saveBtnLabel: document.getElementById("saveBtnLabel"),
  newNoteBtn: document.getElementById("newNoteBtn")
};

const urlParams = new URLSearchParams(window.location.search);
const panelMode = urlParams.get("mode") || "sidebar";
let panelEdge = urlParams.get("edge") || "";
const urlTabIdRaw = urlParams.get("tabId");
const initialTabId = urlTabIdRaw && /^\d+$/.test(urlTabIdRaw) ? Number(urlTabIdRaw) : null;
let currentWindowId = null;

let settings = { ...DEFAULT_SETTINGS };
let detectedVaults = [];
let hostConnected = false;
let currentInfo = null;
let boundTabId = null;
let currentKey = "";
let existingRelativePath = "";
let dirty = false;
let sourceMode = false;
let propertiesExpanded = true;
let docLines = [""];
let activeLineIndex = null;
let lastBodyStartLine = 0;
let lastCursorOffset = 0;
let autoSaveTimer = null;
let draftSyncTimer = null;
let saveBtnFeedbackTimer = null;
let noteSearchTimer = null;
let loadSeq = 0;

function todayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatTimestamp(totalSeconds) {
  const sec = Math.max(0, Math.floor(totalSeconds || 0));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function sanitizeFilenameClient(raw) {
  let cleaned = (raw || "")
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[.\s]+|[.\s]+$/g, "");
  if (!cleaned) cleaned = "Untitled Note";
  if (cleaned.length > 140) cleaned = cleaned.slice(0, 140).trim();
  return cleaned;
}

function yamlQuote(value) {
  const str = String(value ?? "");
  return `"${str.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

function setStatus(text, kind = "") {
  if (kind !== "error" || !text) return;
  el.hostAlertText.textContent = text;
  el.hostAlert.classList.remove("hidden");
}

function flashSaveButton(label, stateClass) {
  clearTimeout(saveBtnFeedbackTimer);
  el.saveGroup.classList.remove("saved", "error");
  if (stateClass) el.saveGroup.classList.add(stateClass);
  el.saveBtnLabel.textContent = label;
  saveBtnFeedbackTimer = setTimeout(() => {
    el.saveGroup.classList.remove("saved", "error");
    el.saveBtnLabel.textContent = t("saveLabel");
  }, 1600);
}

function sendNative(payload) {
  return browser.runtime.sendMessage({ type: "NATIVE_REQUEST", payload });
}

/* ---------- Theme Detection & Application ---------- */

function parseCssColorToRgb(colorStr) {
  if (!colorStr || typeof colorStr !== "string") return null;
  const trimmed = colorStr.trim();
  if (trimmed.startsWith("#")) {
    let hex = trimmed.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    if (hex.length >= 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16)
      ];
    }
  }
  const rgbMatch = trimmed.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgbMatch) {
    return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  }
  return null;
}

function isDarkColor(colorStr) {
  const rgb = parseCssColorToRgb(colorStr);
  if (!rgb) return null;
  const luminance = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  return luminance < 0.5;
}

async function resolveThemePolarity() {
  if (settings.theme === "dark" || settings.theme === "light") {
    return settings.theme;
  }

  try {
    if (browser.theme && browser.theme.getCurrent) {
      const ffTheme = await browser.theme.getCurrent();
      const colors = ffTheme && ffTheme.colors ? ffTheme.colors : null;
      if (colors) {
        const bgCandidate = colors.sidebar || colors.toolbar || colors.frame || colors.ntp_background;
        const darkBg = isDarkColor(bgCandidate);
        if (darkBg !== null) {
          return darkBg ? "dark" : "light";
        }
        const textCandidate = colors.sidebar_text || colors.toolbar_text;
        const darkText = isDarkColor(textCandidate);
        if (darkText !== null) {
          return darkText ? "light" : "dark";
        }
      }
    }
  } catch (_err) {
    // Fallback to prefers-color-scheme below.
  }

  return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

async function applyTheme() {
  const polarity = await resolveThemePolarity();
  document.documentElement.setAttribute("data-theme", polarity);
}

/* ---------- Context & Drafts ---------- */

function getContextKey(info) {
  if (!info) return "empty";
  if (info.isYouTubeVideo && info.videoId) return `video:${info.videoId}`;
  if (info.url) return `page:${info.url}`;
  return "empty";
}

function buildFilename(info) {
  const tpl = settings.filenameTemplate || "{{date}} - {{title}}";
  const title = info && info.title ? info.title : t("defaultNoteTitle");
  const channel = info && info.channel ? info.channel : "YouTube";
  const id = info && info.videoId ? info.videoId : "";
  const rendered = tpl
    .replace(/\{\{date\}\}/g, todayIso())
    .replace(/\{\{title\}\}/g, title)
    .replace(/\{\{channel\}\}/g, channel)
    .replace(/\{\{id\}\}/g, id);
  return `${sanitizeFilenameClient(rendered)}.md`;
}

function currentTimeHm() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function buildDefaultNoteTemplate(info) {
  const tags = (settings.defaultTags || "")
    .split(",")
    .map((tg) => tg.trim().replace(/^#/, ""))
    .filter(Boolean);

  const lines = ["---", `created: ${todayIso()}`];
  if (info && info.url) lines.push(`source: ${yamlQuote(info.url)}`);
  if (info && info.isYouTubeVideo && info.videoId) {
    lines.push(`video_id: ${yamlQuote(info.videoId)}`);
  }
  if (info && info.channel) {
    lines.push(`channel: ${yamlQuote(info.channel)}`);
  }
  if (tags.length > 0) {
    lines.push("tags:");
    for (const tag of tags) {
      lines.push(`  - ${tag}`);
    }
  }
  lines.push("---", "", t("defaultSectionHeading"), "", "- ");
  return lines.join("\n");
}

function renderCustomNoteTemplate(rawTemplate, info) {
  const title = (info && info.title) || t("defaultNewTitle");
  const url = (info && info.url) || "";
  const channel = (info && info.channel) || "";
  const videoId = (info && info.videoId) || "";
  const dateStr = todayIso();
  const timeStr = currentTimeHm();
  const defaultTags = parseDefaultTagsList(settings.defaultTags || "");
  const normalized = String(rawTemplate || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");

  const lines = normalized.split("\n").map((line) => {
    let out = line;
    if (/^\s*tags?\s*:\s*\{\{tags\}\}\s*$/i.test(out)) {
      const yamlTags = defaultTags.length > 0 ? `[${defaultTags.join(", ")}]` : "[]";
      out = out.replace(/\{\{tags\}\}/gi, yamlTags);
    } else if (/\{\{tags\}\}/i.test(out)) {
      const inlineTags = defaultTags.map((t) => `#${t}`).join(" ");
      out = out.replace(/\{\{tags\}\}/gi, inlineTags);
    }
    return out
      .replace(/\{\{date(?::[^}]*)?\}\}/gi, dateStr)
      .replace(/\{\{time(?::[^}]*)?\}\}/gi, timeStr)
      .replace(/\{\{title\}\}/gi, title)
      .replace(/\{\{url\}\}|\{\{source\}\}|\{\{link\}\}/gi, url)
      .replace(/\{\{channel\}\}|\{\{author\}\}/gi, channel)
      .replace(/\{\{video_id\}\}|\{\{id\}\}/gi, videoId);
  });

  return lines.join("\n");
}

async function buildNoteTemplate(info) {
  const tplPath = (settings.noteTemplatePath || "").trim();
  if (!tplPath) {
    return buildDefaultNoteTemplate(info);
  }

  let rawTemplate = "";
  if (hostConnected && settings.vaultPath) {
    const resp = await sendNative({
      action: "read_note",
      vault_path: settings.vaultPath,
      relative_path: tplPath
    });
    if (resp && resp.ok && typeof resp.content === "string") {
      rawTemplate = resp.content;
      noteTemplateCache = {
        vaultPath: settings.vaultPath,
        path: tplPath,
        content: rawTemplate
      };
    }
  }

  if (
    !rawTemplate &&
    noteTemplateCache.path === tplPath &&
    noteTemplateCache.vaultPath === settings.vaultPath &&
    noteTemplateCache.content
  ) {
    rawTemplate = noteTemplateCache.content;
  }

  if (!rawTemplate) {
    return buildDefaultNoteTemplate(info);
  }
  return renderCustomNoteTemplate(rawTemplate, info);
}

function autoResizeTitleInput() {
  const ta = el.filenameInput;
  ta.style.height = "auto";
  ta.style.height = `${Math.max(25, ta.scrollHeight)}px`;
}

function setNoteTitleUi(rawName) {
  el.filenameInput.value = (rawName || "").replace(/\.md$/i, "").replace(/[\r\n]+/g, " ");
  autoResizeTitleInput();
}

function getNoteFilename() {
  const raw = el.filenameInput.value.replace(/[\r\n]+/g, " ").trim();
  if (!raw) return buildFilename(currentInfo);
  return raw.toLowerCase().endsWith(".md") ? raw : `${raw}.md`;
}

function stripDuplicateLeadingH1(rawText, filename, infoTitle) {
  const normalized = (rawText || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  const { bodyStartLine } = parseYamlFrontmatter(normalized);

  let firstIdx = bodyStartLine;
  while (firstIdx < lines.length && lines[firstIdx].trim() === "") {
    firstIdx++;
  }
  if (firstIdx >= lines.length) return normalized;

  const h1Match = lines[firstIdx].match(/^#\s+(.+)$/);
  if (!h1Match) return normalized;

  const h1Norm = sanitizeFilenameClient(h1Match[1]).toLowerCase();
  const titleNorm = sanitizeFilenameClient(infoTitle || "").toLowerCase();
  const stem = (filename || "").replace(/\.md$/i, "");
  const stemNoDate = stem.replace(/^\d{4}-\d{2}-\d{2}\s*-\s*/, "");
  const stemNorm = sanitizeFilenameClient(stem).toLowerCase();
  const stemNoDateNorm = sanitizeFilenameClient(stemNoDate).toLowerCase();

  if (
    h1Norm &&
    (h1Norm === titleNorm ||
      h1Norm === stemNorm ||
      h1Norm === stemNoDateNorm ||
      (stemNorm && stemNorm.endsWith(h1Norm)))
  ) {
    const deleteCount =
      firstIdx + 1 < lines.length && lines[firstIdx + 1].trim() === "" ? 2 : 1;
    lines.splice(firstIdx, deleteCount);
    return lines.join("\n");
  }
  return normalized;
}

async function loadSettings() {
  const stored = await browser.storage.local.get("settings");
  settings = { ...DEFAULT_SETTINGS, ...(stored.settings || {}) };
  syncSettingsUi();
  applySidebarTranslations();
  await applyTheme();
}

function applySidebarTranslations() {
  const lang = settings && SIDEBAR_I18N[settings.language] ? settings.language : "ru";
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (key) node.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((node) => {
    const key = node.getAttribute("data-i18n-title");
    if (key) node.title = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.getAttribute("data-i18n-placeholder");
    if (key) node.placeholder = t(key);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    const key = node.getAttribute("data-i18n-aria");
    if (key) node.setAttribute("aria-label", t(key));
  });

  if (el.previewToggleBtn) {
    el.previewToggleBtn.title = sourceMode ? t("sourceModeOn") : t("sourceModeOff");
  }
  if (el.saveBtnLabel && !el.saveGroup.classList.contains("saved") && !el.saveGroup.classList.contains("error")) {
    el.saveBtnLabel.textContent = t("saveLabel");
  }

  if (el.themeSelect) syncCustomSelect(el.themeSelect);
  if (el.languageSelect) syncCustomSelect(el.languageSelect);
  renderVaultSelect();
  renderNoteTemplateSelect();

  if (!hostConnected && el.hostVersionLabel && el.hostAlertText) {
    el.hostVersionLabel.textContent = t("hostDisconnected");
    el.hostAlertText.textContent = t("hostAlertMissing");
  }
  if (!sourceMode && el.liveEditor && el.liveEditor.children.length > 0) {
    renderLiveEditor(activeLineIndex, lastCursorOffset);
  }
}

function syncCustomSelect(selectEl) {
  if (!selectEl) return;
  const wrap = selectEl.closest(".pill-select");
  if (!wrap) return;
  const labelEl = wrap.querySelector(".pill-select-label");
  const menuEl = wrap.querySelector(".pill-select-menu");
  if (!labelEl || !menuEl) return;

  const options = Array.from(selectEl.options);
  const selectedOpt = options.find((opt) => opt.value === selectEl.value) || options[0];
  labelEl.textContent = selectedOpt ? selectedOpt.textContent : "";

  const isSearchable = wrap.dataset.searchable === "true";
  menuEl.classList.toggle("has-search", isSearchable);
  menuEl.textContent = "";

  let optionsHost = menuEl;
  let searchInput = null;
  if (isSearchable) {
    searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.className = "pill-select-search";
    searchInput.placeholder = t("tplSearchPlaceholder");
    searchInput.autocomplete = "off";
    searchInput.spellcheck = false;
    searchInput.addEventListener("click", (ev) => ev.stopPropagation());
    menuEl.appendChild(searchInput);

    optionsHost = document.createElement("div");
    optionsHost.className = "pill-select-options";
    menuEl.appendChild(optionsHost);
  }

  const renderOptions = (filterQuery = "") => {
    const q = filterQuery.trim().toLowerCase();
    optionsHost.textContent = "";
    let shown = 0;

    for (const opt of options) {
      if (q && !opt.textContent.toLowerCase().includes(q) && !opt.value.toLowerCase().includes(q)) {
        continue;
      }
      shown++;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-select-option";
      btn.setAttribute("role", "option");
      btn.dataset.value = opt.value;
      btn.textContent = opt.textContent;
      btn.title = opt.textContent;
      if (opt.value === selectEl.value) {
        btn.classList.add("selected");
        btn.setAttribute("aria-selected", "true");
      }
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const changed = selectEl.value !== opt.value;
        selectEl.value = opt.value;
        syncCustomSelect(selectEl);
        closeAllCustomSelects();
        if (changed) {
          selectEl.dispatchEvent(new Event("change", { bubbles: true }));
        }
      });
      optionsHost.appendChild(btn);
    }

    if (shown === 0) {
      const emptyEl = document.createElement("div");
      emptyEl.className = "pill-select-empty";
      emptyEl.textContent = t("nothingFound");
      optionsHost.appendChild(emptyEl);
    }
  };

  renderOptions("");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      renderOptions(searchInput.value);
    });
    searchInput.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        closeAllCustomSelects();
      } else if (ev.key === "Enter") {
        const firstOpt = optionsHost.querySelector(".pill-select-option");
        if (firstOpt) {
          ev.preventDefault();
          firstOpt.click();
        }
      }
    });
  }
}

function closeAllCustomSelects(exceptWrap = null) {
  document.querySelectorAll(".pill-select.open").forEach((wrap) => {
    if (wrap === exceptWrap) return;
    wrap.classList.remove("open");
    const trigger = wrap.querySelector(".pill-select-trigger");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  });
}

function initCustomSelects() {
  document.querySelectorAll(".pill-select").forEach((wrap) => {
    const selectEl = wrap.querySelector("select");
    const trigger = wrap.querySelector(".pill-select-trigger");
    if (!selectEl || !trigger) return;

    syncCustomSelect(selectEl);
    trigger.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const willOpen = !wrap.classList.contains("open");
      closeAllCustomSelects(willOpen ? wrap : null);
      wrap.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
      if (willOpen) {
        const searchInput = wrap.querySelector(".pill-select-search");
        if (searchInput) {
          if (searchInput.value) {
            searchInput.value = "";
            searchInput.dispatchEvent(new Event("input"));
          }
          setTimeout(() => searchInput.focus(), 20);
        }
      }
    });
  });

  document.addEventListener("click", (ev) => {
    if (!ev.target.closest || !ev.target.closest(".pill-select")) {
      closeAllCustomSelects();
    }
  });
}

function syncSettingsUi() {
  el.subfolderInput.value = settings.subfolder;
  el.tagsInput.value = settings.defaultTags;
  renderSettingsTagsChips();
  el.filenameTemplateInput.value = settings.filenameTemplate;
  el.themeSelect.value = settings.theme || "auto";
  syncCustomSelect(el.themeSelect);
  if (el.languageSelect) {
    el.languageSelect.value = SIDEBAR_I18N[settings.language] ? settings.language : "ru";
    syncCustomSelect(el.languageSelect);
  }
  el.autoLoadCheckbox.checked = Boolean(settings.autoLoadExisting);
  el.autoSaveCheckbox.checked = Boolean(settings.autoSave);
  el.pauseOnTsCheckbox.checked = Boolean(settings.pauseOnTimestamp);
  renderVaultSelect();
  renderNoteTemplateSelect();
}

function renderVaultSelect() {
  const select = el.vaultSelect;
  select.textContent = "";

  for (const v of detectedVaults) {
    const opt = document.createElement("option");
    opt.value = v.path;
    opt.textContent = `${v.name} (${v.path})`;
    select.appendChild(opt);
  }

  const customOpt = document.createElement("option");
  customOpt.value = "__custom__";
  customOpt.textContent = t("customPathOption");
  select.appendChild(customOpt);

  const matched = detectedVaults.find((v) => v.path === settings.vaultPath);
  if (matched) {
    select.value = matched.path;
    el.customVaultField.classList.add("hidden");
  } else if (settings.vaultPath) {
    select.value = "__custom__";
    el.customVaultInput.value = settings.vaultPath;
    el.customVaultField.classList.remove("hidden");
  } else if (detectedVaults.length > 0) {
    select.value = detectedVaults[0].path;
    el.customVaultField.classList.add("hidden");
  } else {
    select.value = "__custom__";
    el.customVaultField.classList.remove("hidden");
  }
  syncCustomSelect(select);
}

let vaultTagsCache = { vaultPath: "", tags: [], loaded: false };
let vaultTagsLoading = false;
let settingsTagHighlightIndex = -1;
let vaultTemplateNotesCache = { vaultPath: "", notes: [], loaded: false };
let vaultTemplateNotesLoading = false;
let noteTemplateCache = { vaultPath: "", path: "", content: "" };

function isTemplateLikePath(relPath) {
  const lower = String(relPath || "").toLowerCase();
  return lower.includes("template") || lower.includes("шаблон");
}

function renderNoteTemplateSelect() {
  const select = el.noteTemplateSelect;
  if (!select) return;
  const targetVal = settings.noteTemplatePath || "";
  select.textContent = "";

  const defaultOpt = document.createElement("option");
  defaultOpt.value = "";
  defaultOpt.textContent = t("defaultTemplateOption");
  select.appendChild(defaultOpt);

  const sortedNotes = [...vaultTemplateNotesCache.notes].sort((a, b) => {
    const aTpl = isTemplateLikePath(a.relative_path) ? 0 : 1;
    const bTpl = isTemplateLikePath(b.relative_path) ? 0 : 1;
    if (aTpl !== bTpl) return aTpl - bTpl;
    return String(a.relative_path || "").localeCompare(String(b.relative_path || ""), "ru");
  });

  let foundTarget = targetVal === "";
  for (const item of sortedNotes) {
    const rel = String(item.relative_path || "");
    if (!rel) continue;
    const opt = document.createElement("option");
    opt.value = rel;
    opt.textContent = rel.replace(/\.md$/i, "");
    if (rel === targetVal) foundTarget = true;
    select.appendChild(opt);
  }

  if (targetVal && !foundTarget) {
    const fallbackOpt = document.createElement("option");
    fallbackOpt.value = targetVal;
    fallbackOpt.textContent = targetVal.replace(/\.md$/i, "");
    select.appendChild(fallbackOpt);
  }

  select.value = targetVal;
  syncCustomSelect(select);
}

async function loadVaultTemplateNotes(force = false) {
  if (!hostConnected) return;
  const vaultPath = getEffectiveSettingsVaultPath();
  if (!vaultPath) return;
  if (!force && vaultTemplateNotesCache.loaded && vaultTemplateNotesCache.vaultPath === vaultPath) {
    return;
  }
  if (vaultTemplateNotesLoading) return;
  vaultTemplateNotesLoading = true;
  try {
    const resp = await sendNative({
      action: "list_notes",
      vault_path: vaultPath,
      subfolder: "",
      query: "",
      all_vault: true
    });
    if (resp && resp.ok && Array.isArray(resp.notes)) {
      vaultTemplateNotesCache = { vaultPath, notes: resp.notes, loaded: true };
      renderNoteTemplateSelect();
    }
  } finally {
    vaultTemplateNotesLoading = false;
  }
}

function parseDefaultTagsList(raw) {
  const result = [];
  const seen = new Set();
  for (const part of String(raw || "").split(/[,\n]+/)) {
    const clean = part.trim().replace(/^#+/, "").replace(/\s+/g, "-");
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
  }
  return result;
}

function setDefaultTagsList(tagsList) {
  el.tagsInput.value = tagsList.join(", ");
  renderSettingsTagsChips();
  if (el.settingsTagsPicker && el.settingsTagsPicker.classList.contains("open")) {
    renderSettingsTagSuggestions();
  }
  saveSettingsFromUi(false);
}

function addDefaultTag(rawTag) {
  const incoming = parseDefaultTagsList(rawTag);
  if (incoming.length === 0) return;
  const current = parseDefaultTagsList(el.tagsInput.value);
  const seen = new Set(current.map((t) => t.toLowerCase()));
  let changed = false;
  for (const tag of incoming) {
    if (!seen.has(tag.toLowerCase())) {
      seen.add(tag.toLowerCase());
      current.push(tag);
      changed = true;
    }
  }
  if (changed) {
    setDefaultTagsList(current);
  }
}

function removeDefaultTag(tagName) {
  const targetKey = String(tagName || "").toLowerCase();
  const next = parseDefaultTagsList(el.tagsInput.value).filter(
    (tag) => tag.toLowerCase() !== targetKey
  );
  setDefaultTagsList(next);
}

function renderSettingsTagsChips() {
  if (!el.settingsTagsChips) return;
  el.settingsTagsChips.textContent = "";
  const tags = parseDefaultTagsList(el.tagsInput.value);
  for (const tag of tags) {
    const chip = document.createElement("span");
    chip.className = "obs-tag";

    const label = document.createElement("span");
    label.textContent = `#${tag}`;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "obs-tag-remove";
    removeBtn.textContent = "×";
    removeBtn.title = t("removeTagTitle", tag);
    removeBtn.addEventListener("mousedown", (ev) => {
      ev.preventDefault();
    });
    removeBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      removeDefaultTag(tag);
    });

    chip.appendChild(label);
    chip.appendChild(removeBtn);
    el.settingsTagsChips.appendChild(chip);
  }
}

function getEffectiveSettingsVaultPath() {
  if (el.vaultSelect && el.vaultSelect.value === "__custom__") {
    return el.customVaultInput ? el.customVaultInput.value.trim() : settings.vaultPath;
  }
  return (el.vaultSelect && el.vaultSelect.value) || settings.vaultPath || "";
}

async function loadVaultTags(force = false) {
  if (!hostConnected) return;
  const vaultPath = getEffectiveSettingsVaultPath();
  if (!vaultPath) return;
  if (!force && vaultTagsCache.loaded && vaultTagsCache.vaultPath === vaultPath) {
    return;
  }
  if (vaultTagsLoading) return;
  vaultTagsLoading = true;
  if (el.settingsTagsPicker && el.settingsTagsPicker.classList.contains("open")) {
    renderSettingsTagSuggestions();
  }
  try {
    const resp = await sendNative({ action: "list_tags", vault_path: vaultPath });
    if (resp && resp.ok && Array.isArray(resp.tags)) {
      vaultTagsCache = { vaultPath, tags: resp.tags, loaded: true };
    }
  } finally {
    vaultTagsLoading = false;
    if (el.settingsTagsPicker && el.settingsTagsPicker.classList.contains("open")) {
      renderSettingsTagSuggestions();
    }
  }
}

function closeSettingsTagSuggest() {
  if (el.settingsTagsPicker) {
    el.settingsTagsPicker.classList.remove("open");
  }
  settingsTagHighlightIndex = -1;
}

function openSettingsTagSuggest() {
  if (!el.settingsTagsPicker) return;
  closeAllCustomSelects();
  el.settingsTagsPicker.classList.add("open");
  renderSettingsTagSuggestions();
  loadVaultTags(false);
}

function renderSettingsTagSuggestions() {
  if (!el.settingsTagSuggest || !el.settingsTagSearchInput) return;
  const menuEl = el.settingsTagSuggest;
  menuEl.textContent = "";

  const rawQuery = el.settingsTagSearchInput.value.trim().replace(/^#+/, "");
  const queryLower = rawQuery.toLowerCase();
  const normalizedNew = rawQuery.replace(/\s+/g, "-");
  const selectedKeys = new Set(parseDefaultTagsList(el.tagsInput.value).map((t) => t.toLowerCase()));

  const candidates = [];
  let exactKnown = false;

  for (const item of vaultTagsCache.tags) {
    const tag = item && item.tag ? String(item.tag) : "";
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (normalizedNew && key === normalizedNew.toLowerCase()) {
      exactKnown = true;
    }
    if (selectedKeys.has(key)) continue;
    if (queryLower && !key.includes(queryLower)) continue;
    candidates.push({ tag, count: item.count || 0, isCreate: false });
    if (candidates.length >= 40) break;
  }

  if (normalizedNew && !exactKnown && !selectedKeys.has(normalizedNew.toLowerCase())) {
    candidates.unshift({ tag: normalizedNew, count: 0, isCreate: true });
  }

  if (candidates.length === 0) {
    settingsTagHighlightIndex = -1;
    const emptyEl = document.createElement("div");
    emptyEl.className = "settings-tag-empty";
    if (vaultTagsLoading) {
      emptyEl.textContent = t("loadingVaultTags");
    } else if (!hostConnected) {
      emptyEl.textContent = t("enterTagHint");
    } else if (queryLower) {
      emptyEl.textContent = t("noTagMatches");
    } else if (vaultTagsCache.tags.length > 0) {
      emptyEl.textContent = t("allTagsAdded");
    } else {
      emptyEl.textContent = t("noVaultTags");
    }
    menuEl.appendChild(emptyEl);
    return;
  }

  if (settingsTagHighlightIndex >= candidates.length) {
    settingsTagHighlightIndex = candidates.length - 1;
  }

  candidates.forEach((entry, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "settings-tag-option";
    if (entry.isCreate) btn.classList.add("is-create");
    if (idx === settingsTagHighlightIndex) btn.classList.add("active");
    btn.setAttribute("role", "option");

    const nameEl = document.createElement("span");
    nameEl.className = "settings-tag-option-name";
    nameEl.textContent = entry.isCreate ? t("addTagOption", entry.tag) : `#${entry.tag}`;

    btn.appendChild(nameEl);
    if (!entry.isCreate && entry.count > 0) {
      const countEl = document.createElement("span");
      countEl.className = "settings-tag-option-count";
      countEl.textContent = String(entry.count);
      btn.appendChild(countEl);
    }

    btn.addEventListener("mousedown", (ev) => {
      ev.preventDefault();
    });
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      addDefaultTag(entry.tag);
      el.settingsTagSearchInput.value = "";
      settingsTagHighlightIndex = -1;
      el.settingsTagSearchInput.focus();
      renderSettingsTagSuggestions();
    });

    menuEl.appendChild(btn);
    if (idx === settingsTagHighlightIndex) {
      btn.scrollIntoView({ block: "nearest" });
    }
  });
}

function setSettingsOpen(open) {
  const isOpen = Boolean(open);
  if (!isOpen) {
    closeAllCustomSelects();
    closeSettingsTagSuggest();
    if (settingsSaveTimer) {
      saveSettingsFromUi(false);
    }
  }
  el.settingsPanel.classList.toggle("hidden", !isOpen);
  el.toggleSettingsBtn.classList.toggle("active", isOpen);
  if (el.app) {
    el.app.classList.toggle("settings-open", isOpen);
  }
  if (isOpen) {
    el.notesBrowserPanel.classList.add("hidden");
    loadVaultTags(false);
    loadVaultTemplateNotes(false);
  }
}

let settingsSaveTimer = null;

async function saveSettingsFromUi(closeAfter = false) {
  clearTimeout(settingsSaveTimer);
  settingsSaveTimer = null;

  const chosenVault =
    el.vaultSelect.value === "__custom__"
      ? el.customVaultInput.value.trim()
      : el.vaultSelect.value;

  const prevTheme = settings.theme;
  const prevLang = settings.language;
  settings = {
    vaultPath: chosenVault,
    subfolder: el.subfolderInput.value.trim(),
    noteTemplatePath: el.noteTemplateSelect ? el.noteTemplateSelect.value : settings.noteTemplatePath || "",
    filenameTemplate: el.filenameTemplateInput.value.trim() || "{{date}} - {{title}}",
    defaultTags: el.tagsInput.value.trim(),
    theme: el.themeSelect.value || "auto",
    language: el.languageSelect ? el.languageSelect.value || "ru" : settings.language || "ru",
    autoLoadExisting: el.autoLoadCheckbox.checked,
    autoSave: el.autoSaveCheckbox.checked,
    pauseOnTimestamp: el.pauseOnTsCheckbox.checked
  };

  await browser.storage.local.set({ settings });
  if (settings.language !== prevLang) {
    applySidebarTranslations();
  }
  if (settings.theme !== prevTheme) {
    await applyTheme();
  }
  if (closeAfter) {
    setSettingsOpen(false);
  }
}

function scheduleSettingsSave() {
  clearTimeout(settingsSaveTimer);
  settingsSaveTimer = setTimeout(() => {
    saveSettingsFromUi(false);
  }, 250);
}

async function applyHostBootstrap(pingResp) {
  if (!pingResp || !pingResp.ok) {
    hostConnected = false;
    el.hostDot.className = "status-dot error";
    el.hostVersionLabel.textContent = t("hostDisconnected");
    el.hostAlertText.textContent = t("hostAlertMissing");
    el.hostAlert.classList.remove("hidden");
    return false;
  }

  hostConnected = true;
  el.hostDot.className = "status-dot connected";
  el.hostAlert.classList.add("hidden");
  el.hostVersionLabel.textContent = `Native Host v${pingResp.version || "1.0"}`;

  let vaults = Array.isArray(pingResp.vaults) ? pingResp.vaults : null;
  if (!vaults) {
    const vaultsResp = await sendNative({ action: "list_vaults" });
    if (vaultsResp && vaultsResp.ok && Array.isArray(vaultsResp.vaults)) {
      vaults = vaultsResp.vaults;
    }
  }
  if (vaults) {
    detectedVaults = vaults;
    if (!settings.vaultPath && detectedVaults.length > 0) {
      settings.vaultPath = detectedVaults[0].path;
      await browser.storage.local.set({ settings });
    }
    renderVaultSelect();
  }
  return true;
}

async function checkNativeHost(force = false) {
  const pingResp = await browser.runtime
    .sendMessage({
      type: "GET_HOST_BOOTSTRAP",
      force: Boolean(force)
    })
    .catch(() => null);
  return applyHostBootstrap(pingResp);
}

async function persistDraft(key, filename, content, relPath) {
  if (!key || key === "empty") return;
  const stored = await browser.storage.local.get("drafts");
  const drafts = stored.drafts || {};
  drafts[key] = {
    filename,
    content,
    existingRelativePath: relPath || "",
    updatedAt: Date.now()
  };

  const keys = Object.keys(drafts);
  if (keys.length > 30) {
    keys.sort((a, b) => (drafts[a].updatedAt || 0) - (drafts[b].updatedAt || 0));
    for (const oldKey of keys.slice(0, keys.length - 30)) {
      delete drafts[oldKey];
    }
  }
  await browser.storage.local.set({ drafts });
}

async function removeDraft(key) {
  if (!key || key === "empty") return;
  const stored = await browser.storage.local.get("drafts");
  const drafts = stored.drafts || {};
  if (drafts[key]) {
    delete drafts[key];
    await browser.storage.local.set({ drafts });
  }
}

async function getDraft(key) {
  if (!key || key === "empty") return null;
  const stored = await browser.storage.local.get("drafts");
  return (stored.drafts || {})[key] || null;
}

function syncEditorFromLines() {
  el.noteEditor.value = docLines.join("\n");
}

function syncLinesFromEditor() {
  docLines = el.noteEditor.value.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").split("\n");
  if (docLines.length === 0) docLines = [""];
}

function setDocumentContent(rawText, focusLastLine = false) {
  const normalized = (rawText || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  el.noteEditor.value = normalized;
  docLines = normalized.split("\n");
  if (docLines.length === 0) docLines = [""];

  const { bodyStartLine } = parseYamlFrontmatter(normalized);
  lastBodyStartLine = bodyStartLine;
  activeLineIndex = focusLastLine ? Math.max(bodyStartLine, docLines.length - 1) : null;
  lastCursorOffset =
    activeLineIndex !== null && docLines[activeLineIndex]
      ? docLines[activeLineIndex].length
      : 0;

  if (sourceMode) {
    if (focusLastLine) el.noteEditor.focus();
  } else {
    renderLiveEditor(activeLineIndex, lastCursorOffset);
  }
}

function setSourceMode(enabled) {
  sourceMode = Boolean(enabled);
  el.previewToggleBtn.classList.toggle("active", sourceMode);
  el.previewToggleBtn.title = sourceMode ? t("sourceModeOn") : t("sourceModeOff");

  if (sourceMode) {
    syncEditorFromLines();
    el.liveEditor.classList.add("hidden");
    el.noteEditor.classList.remove("hidden");
    el.noteEditor.focus();
  } else {
    syncLinesFromEditor();
    el.noteEditor.classList.add("hidden");
    el.liveEditor.classList.remove("hidden");
    renderLiveEditor(activeLineIndex, lastCursorOffset);
  }
}

async function refreshActiveContext(forceReload = false, explicitTabId = null) {
  const seq = ++loadSeq;
  const info = await browser.runtime.sendMessage({
    type: "GET_ACTIVE_TAB_INFO",
    tabId: typeof explicitTabId === "number" ? explicitTabId : undefined
  });
  if (seq !== loadSeq) return;

  const prevKey = currentKey;
  const newKey = getContextKey(info);

  if (!forceReload && newKey === prevKey && el.noteEditor.value && dirty) {
    currentInfo = info;
    return;
  }

  if (dirty && prevKey && prevKey !== newKey) {
    syncEditorFromLines();
    await persistDraft(
      prevKey,
      el.filenameInput.value,
      el.noteEditor.value,
      existingRelativePath
    );
  }

  currentInfo = info;
  boundTabId = info && typeof info.tabId === "number" ? info.tabId : null;
  currentKey = newKey;

  el.timestampBtn.disabled = !(info && info.isYouTubeVideo);
  el.playPauseBtn.disabled = !(info && info.isYouTubeVideo);

  const defaultName = buildFilename(info);
  const draft = await getDraft(newKey);
  if (seq !== loadSeq) return;

  if (draft && typeof draft.content === "string") {
    const draftName = draft.filename || defaultName;
    setNoteTitleUi(draftName);
    existingRelativePath = draft.existingRelativePath || "";
    dirty = true;
    setDocumentContent(
      stripDuplicateLeadingH1(draft.content, draftName, info && info.title),
      false
    );
    return;
  }

  if (hostConnected && settings.vaultPath && settings.autoLoadExisting && newKey !== "empty") {
    const found = await sendNative({
      action: "find_note",
      vault_path: settings.vaultPath,
      subfolder: settings.subfolder,
      video_id: info && info.videoId ? info.videoId : "",
      filename: defaultName
    });
    if (seq !== loadSeq) return;

    if (found && found.ok && found.found) {
      const foundName = found.filename || defaultName;
      setNoteTitleUi(foundName);
      existingRelativePath = found.relative_path || "";
      dirty = false;
      setDocumentContent(
        stripDuplicateLeadingH1(found.content || "", foundName, info && info.title),
        false
      );
      return;
    }
  }

  existingRelativePath = "";
  setNoteTitleUi(defaultName);
  dirty = false;
  const initialTemplate = await buildNoteTemplate(info);
  if (seq !== loadSeq) return;
  setDocumentContent(initialTemplate, true);
}

/* ---------- Vault Browser ---------- */

const expandedTreeFolders = new Set();
let treeInitializedVault = "";

function buildVaultTree(notes, folders) {
  const root = { type: "folder", name: "", path: "", folders: new Map(), files: [] };

  function ensureFolder(folderPath) {
    if (!folderPath) return root;
    const parts = folderPath.split("/").filter(Boolean);
    let cur = root;
    let acc = "";
    for (const part of parts) {
      acc = acc ? `${acc}/${part}` : part;
      if (!cur.folders.has(part)) {
        cur.folders.set(part, {
          type: "folder",
          name: part,
          path: acc,
          folders: new Map(),
          files: []
        });
      }
      cur = cur.folders.get(part);
    }
    return cur;
  }

  for (const folderPath of folders || []) {
    ensureFolder(folderPath);
  }

  for (const note of notes || []) {
    const parts = (note.relative_path || "").split("/").filter(Boolean);
    if (parts.length === 0) continue;
    const folderPath = parts.slice(0, -1).join("/");
    const parent = ensureFolder(folderPath);
    parent.files.push(note);
  }

  return root;
}

function createChevronSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 12 12");
  svg.setAttribute("width", "10");
  svg.setAttribute("height", "10");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.6");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M4 2.5L7.5 6L4 9.5");
  svg.appendChild(path);
  return svg;
}

function createNoteFileSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 14 14");
  svg.setAttribute("width", "12");
  svg.setAttribute("height", "12");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.3");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M3.5 1.8h4.7L11 4.6v7.6H3.5z");
  svg.appendChild(path);
  return svg;
}

function renderVaultTreeNode(container, node, forceExpandAll) {
  const folderEntries = Array.from(node.folders.values()).sort((a, b) =>
    a.name.localeCompare(b.name, "ru", { numeric: true, sensitivity: "base" })
  );
  const fileEntries = [...node.files].sort((a, b) =>
    (a.stem || a.filename).localeCompare(b.stem || b.filename, "ru", {
      numeric: true,
      sensitivity: "base"
    })
  );

  for (const folder of folderEntries) {
    const isExpanded = forceExpandAll || expandedTreeFolders.has(folder.path);

    const row = document.createElement("button");
    row.type = "button";
    row.className = "tree-row tree-folder";

    const chevron = document.createElement("span");
    chevron.className = isExpanded ? "tree-chevron open" : "tree-chevron";
    chevron.appendChild(createChevronSvg());

    const label = document.createElement("span");
    label.className = "tree-label";
    label.textContent = folder.name;
    label.title = folder.path;

    row.appendChild(chevron);
    row.appendChild(label);

    const childrenWrap = document.createElement("div");
    childrenWrap.className = isExpanded ? "tree-children" : "tree-children hidden";
    renderVaultTreeNode(childrenWrap, folder, forceExpandAll);

    row.addEventListener("click", () => {
      const nextOpen = childrenWrap.classList.contains("hidden");
      childrenWrap.classList.toggle("hidden", !nextOpen);
      chevron.classList.toggle("open", nextOpen);
      if (nextOpen) {
        expandedTreeFolders.add(folder.path);
      } else {
        expandedTreeFolders.delete(folder.path);
      }
    });

    container.appendChild(row);
    container.appendChild(childrenWrap);
  }

  for (const note of fileEntries) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      note.relative_path === existingRelativePath ? "tree-row tree-file active" : "tree-row tree-file";
    btn.title = note.relative_path;

    const icon = document.createElement("span");
    icon.className = "tree-file-icon";
    icon.appendChild(createNoteFileSvg());

    const label = document.createElement("span");
    label.className = "tree-label";
    label.textContent = note.stem || note.filename;

    btn.appendChild(icon);
    btn.appendChild(label);
    btn.addEventListener("click", () => openVaultNote(note.relative_path));
    container.appendChild(btn);
  }
}

function expandFolderChain(relFileOrFolder, isFile = false) {
  const parts = (relFileOrFolder || "").split("/").filter(Boolean);
  const limit = isFile ? parts.length - 1 : parts.length;
  let acc = "";
  for (let i = 0; i < limit; i++) {
    acc = acc ? `${acc}/${parts[i]}` : parts[i];
    expandedTreeFolders.add(acc);
  }
}

async function loadNotesList() {
  if (!hostConnected || !settings.vaultPath) {
    el.notesList.textContent = "";
    const msg = document.createElement("div");
    msg.className = "muted";
    msg.textContent = t("chooseVaultInSettings");
    el.notesList.appendChild(msg);
    return;
  }

  const vaultName = settings.vaultPath.replace(/[/\\]+$/, "").split(/[/\\]/).pop();
  if (el.vaultBrowserTitle) {
    el.vaultBrowserTitle.textContent = vaultName || t("vaultTitle");
  }

  const query = el.noteSearchInput.value.trim();
  const resp = await sendNative({
    action: "list_notes",
    vault_path: settings.vaultPath,
    subfolder: settings.subfolder,
    query,
    all_vault: el.searchAllVaultCheckbox.checked
  });

  el.notesList.textContent = "";
  if (!resp || !resp.ok) {
    const errEl = document.createElement("div");
    errEl.className = "muted";
    errEl.textContent = (resp && resp.error) || t("listNotesError");
    el.notesList.appendChild(errEl);
    return;
  }

  const notes = resp.notes || [];
  const folders = resp.folders || [];
  if (notes.length === 0 && folders.length === 0) {
    const emptyEl = document.createElement("div");
    emptyEl.className = "muted";
    emptyEl.textContent = t("notesNotFound");
    el.notesList.appendChild(emptyEl);
    return;
  }

  if (treeInitializedVault !== settings.vaultPath) {
    expandedTreeFolders.clear();
    treeInitializedVault = settings.vaultPath;
    if (settings.subfolder) expandFolderChain(settings.subfolder, false);
  }
  if (existingRelativePath) {
    expandFolderChain(existingRelativePath, true);
  }

  const treeRoot = buildVaultTree(notes, folders);
  renderVaultTreeNode(el.notesList, treeRoot, Boolean(query));
}

async function openVaultNote(relativePath) {
  if (dirty && currentKey) {
    if (!sourceMode) syncEditorFromLines();
    await persistDraft(
      currentKey,
      el.filenameInput.value,
      el.noteEditor.value,
      existingRelativePath
    );
  }

  const resp = await sendNative({
    action: "read_note",
    vault_path: settings.vaultPath,
    relative_path: relativePath
  });

  if (!resp || !resp.ok) {
    setStatus((resp && resp.error) || t("readFileError"), "error");
    return;
  }

  existingRelativePath = resp.relative_path;
  currentKey = `file:${resp.relative_path}`;
  setNoteTitleUi(resp.filename);
  dirty = false;
  el.notesBrowserPanel.classList.add("hidden");
  setDocumentContent(
    stripDuplicateLeadingH1(resp.content || "", resp.filename, ""),
    false
  );
  syncDockSnapshotNow();
}

/* ---------- Editor Actions ---------- */

function getTargetLineIndex() {
  if (activeLineIndex !== null && activeLineIndex >= lastBodyStartLine && activeLineIndex < docLines.length) {
    return activeLineIndex;
  }
  return Math.max(lastBodyStartLine, docLines.length - 1);
}

function insertAtCursor(text, moveCursorBack = 0) {
  if (sourceMode) {
    const ta = el.noteEditor;
    const start = ta.selectionStart ?? ta.value.length;
    const end = ta.selectionEnd ?? ta.value.length;
    const before = ta.value.slice(0, start);
    const after = ta.value.slice(end);
    ta.value = before + text + after;
    const pos = start + text.length - moveCursorBack;
    ta.selectionStart = pos;
    ta.selectionEnd = pos;
    ta.focus();
    onEditorInput();
    return;
  }

  const lineIdx = getTargetLineIndex();
  const line = docLines[lineIdx] || "";
  const offset =
    activeLineIndex === lineIdx
      ? Math.min(lastCursorOffset, line.length)
      : line.length;
  docLines[lineIdx] = line.slice(0, offset) + text + line.slice(offset);
  const newPos = offset + text.length - moveCursorBack;
  syncEditorFromLines();
  onEditorInput(true);
  activateLiveLine(lineIdx, newPos);
}

function insertLinePrefix(prefix) {
  if (sourceMode) {
    const ta = el.noteEditor;
    const start = ta.selectionStart ?? 0;
    const lineStart = ta.value.lastIndexOf("\n", start - 1) + 1;
    const before = ta.value.slice(0, lineStart);
    const after = ta.value.slice(lineStart);
    ta.value = before + prefix + after;
    const pos = start + prefix.length;
    ta.selectionStart = pos;
    ta.selectionEnd = pos;
    ta.focus();
    onEditorInput();
    return;
  }

  const lineIdx = getTargetLineIndex();
  const line = docLines[lineIdx] || "";
  docLines[lineIdx] = prefix + line;
  syncEditorFromLines();
  onEditorInput(true);
  activateLiveLine(lineIdx, prefix.length);
}

async function insertTimestamp() {
  const freshInfo = await browser.runtime.sendMessage({
    type: "GET_ACTIVE_TAB_INFO",
    tabId: boundTabId
  });
  if (!freshInfo || !freshInfo.isYouTubeVideo) {
    setStatus(t("tsYouTubeOnly"), "error");
    return;
  }

  const seconds = Math.max(0, Math.floor(freshInfo.currentTime || 0));
  const label = formatTimestamp(seconds);
  const link = `https://www.youtube.com/watch?v=${freshInfo.videoId}&t=${seconds}s`;

  if (sourceMode) {
    const ta = el.noteEditor;
    const start = ta.selectionStart ?? ta.value.length;
    const needsLeadingSpace = start > 0 && !/[\s\n]$/.test(ta.value.slice(0, start));
    insertAtCursor(`${needsLeadingSpace ? " " : ""}[${label}](${link}) `);
  } else {
    const lineIdx = getTargetLineIndex();
    const line = docLines[lineIdx] || "";
    const offset = activeLineIndex === lineIdx ? Math.min(lastCursorOffset, line.length) : line.length;
    const needsLeadingSpace = offset > 0 && !/[\s\n]$/.test(line.slice(0, offset));
    insertAtCursor(`${needsLeadingSpace ? " " : ""}[${label}](${link}) `);
  }

  if (settings.pauseOnTimestamp) {
    await browser.runtime.sendMessage({
      type: "TAB_VIDEO_COMMAND",
      tabId: boundTabId,
      payload: { type: "TOGGLE_PAUSE", pause: true }
    });
  }
}

async function togglePlayPause() {
  const resp = await browser.runtime.sendMessage({
    type: "TAB_VIDEO_COMMAND",
    tabId: boundTabId,
    payload: { type: "TOGGLE_PAUSE" }
  });
  if (!resp || !resp.ok) {
    setStatus(t("pauseToggleFailed"), "error");
  }
  if (sourceMode) {
    el.noteEditor.focus();
  } else if (activeLineIndex !== null) {
    const activeTa = el.liveEditor.querySelector(".live-line-input");
    if (activeTa) activeTa.focus();
  }
}

async function saveNote() {
  clearTimeout(autoSaveTimer);

  if (!hostConnected) {
    const ok = await checkNativeHost();
    if (!ok) {
      flashSaveButton(t("saveErrorLabel"), "error");
      return false;
    }
  }

  if (!settings.vaultPath) {
    setSettingsOpen(true);
    setStatus(t("chooseVaultPrompt"), "error");
    flashSaveButton(t("noPathLabel"), "error");
    return false;
  }

  if (!sourceMode) {
    syncEditorFromLines();
  }

  const filename = getNoteFilename();
  const payload = {
    action: "save_note",
    vault_path: settings.vaultPath,
    subfolder: settings.subfolder,
    filename,
    content: el.noteEditor.value
  };
  if (existingRelativePath) {
    payload.relative_path = existingRelativePath;
  }

  el.saveBtnLabel.textContent = t("savingLabel");
  const resp = await sendNative(payload);
  if (!resp || !resp.ok) {
    setStatus((resp && resp.error) || t("saveFileError"), "error");
    flashSaveButton(t("saveErrorLabel"), "error");
    return false;
  }

  existingRelativePath = resp.relative_path || existingRelativePath;
  setNoteTitleUi(resp.filename || filename);
  dirty = false;
  await removeDraft(currentKey);
  syncDockSnapshotNow();
  el.hostAlert.classList.add("hidden");
  flashSaveButton(t("savedLabel"), "saved");
  return true;
}

/* ---------- Obsidian Markdown Renderer ---------- */

function parseYamlFrontmatter(rawText) {
  const normalized = rawText.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { properties: null, body: normalized, bodyStartLine: 0 };
  }

  const lines = normalized.split("\n");
  let endLine = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === "---") {
      endLine = i;
      break;
    }
  }
  if (endLine === -1) {
    return { properties: null, body: normalized, bodyStartLine: 0 };
  }

  const props = [];
  let currentKey = null;
  for (let i = 1; i < endLine; i++) {
    const line = lines[i];
    const listItemMatch = line.match(/^\s+-\s+(.*)$/);
    if (listItemMatch && currentKey) {
      const val = stripYamlQuotes(listItemMatch[1].trim());
      if (Array.isArray(currentKey.value)) {
        currentKey.value.push(val);
      } else {
        currentKey.value = currentKey.value ? [currentKey.value, val] : [val];
      }
      continue;
    }

    const kvMatch = line.match(/^([A-Za-z0-9_\-\u0400-\u04FF]+):\s*(.*)$/);
    if (kvMatch) {
      const key = kvMatch[1];
      const rawVal = kvMatch[2].trim();
      let parsedVal = stripYamlQuotes(rawVal);
      if (rawVal.startsWith("[") && rawVal.endsWith("]")) {
        parsedVal = rawVal
          .slice(1, -1)
          .split(",")
          .map((s) => stripYamlQuotes(s.trim()))
          .filter(Boolean);
      } else if (rawVal === "") {
        parsedVal = [];
      }
      currentKey = { key, value: parsedVal };
      props.push(currentKey);
    }
  }

  return {
    properties: props,
    body: lines.slice(endLine + 1).join("\n"),
    bodyStartLine: endLine + 1
  };
}

function stripYamlQuotes(val) {
  if (
    (val.startsWith('"') && val.endsWith('"')) ||
    (val.startsWith("'") && val.endsWith("'"))
  ) {
    return val.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\");
  }
  return val;
}

function updateDocumentTags(mutateFn) {
  let endLine = -1;
  if (docLines.length >= 2 && docLines[0].trim() === "---") {
    for (let i = 1; i < docLines.length; i++) {
      if (docLines[i].trim() === "---") {
        endLine = i;
        break;
      }
    }
  }

  let delta = 0;
  if (endLine === -1) {
    const nextTags = mutateFn([]);
    if (nextTags.length === 0) return;
    const inserted = ["---", "tags:", ...nextTags.map((t) => `  - ${t}`), "---", ""];
    docLines.splice(0, 0, ...inserted);
    delta = inserted.length;
  } else {
    let tagsIdx = -1;
    let tagsBlockEnd = -1;
    let existing = [];

    for (let i = 1; i < endLine; i++) {
      const m = docLines[i].match(/^tags:\s*(.*)$/);
      if (!m) continue;
      tagsIdx = i;
      const inlineVal = m[1].trim();
      if (inlineVal.startsWith("[") && inlineVal.endsWith("]")) {
        existing = inlineVal
          .slice(1, -1)
          .split(",")
          .map((s) => stripYamlQuotes(s.trim()).replace(/^#/, ""))
          .filter(Boolean);
        tagsBlockEnd = i + 1;
      } else if (inlineVal) {
        existing = [stripYamlQuotes(inlineVal).replace(/^#/, "")].filter(Boolean);
        tagsBlockEnd = i + 1;
      } else {
        let j = i + 1;
        while (j < endLine && /^\s+-\s+/.test(docLines[j])) {
          const itemMatch = docLines[j].match(/^\s+-\s+(.*)$/);
          if (itemMatch) {
            const cleaned = stripYamlQuotes(itemMatch[1].trim()).replace(/^#/, "");
            if (cleaned) existing.push(cleaned);
          }
          j++;
        }
        tagsBlockEnd = j;
      }
      break;
    }

    const nextTags = mutateFn(existing);
    const replacement =
      nextTags.length > 0 ? ["tags:", ...nextTags.map((t) => `  - ${t}`)] : ["tags:"];

    if (tagsIdx !== -1) {
      const oldLen = tagsBlockEnd - tagsIdx;
      docLines.splice(tagsIdx, oldLen, ...replacement);
      delta = replacement.length - oldLen;
    } else {
      docLines.splice(endLine, 0, ...replacement);
      delta = replacement.length;
    }
  }

  if (activeLineIndex !== null) {
    activeLineIndex = Math.max(0, activeLineIndex + delta);
  }
  syncEditorFromLines();
  onEditorInput(true);
  if (!sourceMode) {
    renderLiveEditor(activeLineIndex, lastCursorOffset);
  }
}

function addTagsToNote(rawInput) {
  const incoming = (rawInput || "")
    .split(/[,\n]+/)
    .map((t) => t.trim().replace(/^#+/, "").replace(/\s+/g, "-"))
    .filter(Boolean);
  if (incoming.length === 0) return;

  updateDocumentTags((existing) => {
    const merged = [...existing];
    const seen = new Set(existing.map((t) => t.toLowerCase()));
    for (const tag of incoming) {
      if (!seen.has(tag.toLowerCase())) {
        seen.add(tag.toLowerCase());
        merged.push(tag);
      }
    }
    return merged;
  });
}

function removeTagFromNote(tagName) {
  updateDocumentTags((existing) =>
    existing.filter((t) => t.toLowerCase() !== tagName.toLowerCase())
  );
}

function buildTagsRowElement(tagValues) {
  const wrap = document.createElement("div");
  wrap.className = "obs-tags-wrap";

  for (const item of tagValues) {
    const cleanTag = String(item || "").replace(/^#/, "");
    if (!cleanTag) continue;

    const pill = document.createElement("span");
    pill.className = "obs-tag";

    const label = document.createElement("span");
    label.textContent = `#${cleanTag}`;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "obs-tag-remove";
    removeBtn.textContent = "×";
    removeBtn.title = t("removeTagTitle", cleanTag);
    removeBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      removeTagFromNote(cleanTag);
    });

    pill.appendChild(label);
    pill.appendChild(removeBtn);
    wrap.appendChild(pill);
  }

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "obs-tag-add";
  addBtn.textContent = "+";
  addBtn.title = t("addTagToNoteTitle");
  addBtn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const input = document.createElement("input");
    input.type = "text";
    input.className = "obs-tag-input";
    input.placeholder = t("inlineTagPlaceholder");
    addBtn.replaceWith(input);
    input.focus();

    let done = false;
    const commit = () => {
      if (done) return;
      done = true;
      const val = input.value.trim();
      if (val) {
        addTagsToNote(val);
      } else {
        input.replaceWith(addBtn);
      }
    };

    input.addEventListener("keydown", (kev) => {
      if (kev.key === "Enter" || kev.key === ",") {
        kev.preventDefault();
        commit();
      } else if (kev.key === "Escape") {
        kev.preventDefault();
        done = true;
        input.replaceWith(addBtn);
      }
    });
    input.addEventListener("blur", commit);
  });

  wrap.appendChild(addBtn);
  return wrap;
}

function renderPropertiesCard(props) {
  if (!props || props.length === 0) return null;
  const details = document.createElement("details");
  details.className = "obs-properties";
  details.open = propertiesExpanded;
  details.addEventListener("toggle", () => {
    propertiesExpanded = details.open;
  });

  const summary = document.createElement("summary");
  summary.textContent = t("propertiesLabel");
  details.appendChild(summary);

  const grid = document.createElement("div");
  grid.className = "obs-prop-grid";

  const visibleProps = props.filter((p) => p.key !== "video_id");
  const displayProps = visibleProps.some((p) => p.key === "tags")
    ? visibleProps
    : [...visibleProps, { key: "tags", value: [] }];

  for (const prop of displayProps) {
    const row = document.createElement("div");
    row.className = "obs-prop-row";

    const keyEl = document.createElement("div");
    keyEl.className = "obs-prop-key";
    keyEl.textContent = prop.key;
    keyEl.title = prop.key;

    const valEl = document.createElement("div");
    valEl.className = "obs-prop-val";

    if (prop.key === "tags") {
      const tagList = Array.isArray(prop.value)
        ? prop.value
        : prop.value
        ? [prop.value]
        : [];
      valEl.appendChild(buildTagsRowElement(tagList));
    } else if (Array.isArray(prop.value)) {
      const wrap = document.createElement("div");
      wrap.className = "obs-tags-wrap";
      for (const item of prop.value) {
        const pill = document.createElement("span");
        pill.className = "obs-tag";
        pill.textContent = item;
        wrap.appendChild(pill);
      }
      valEl.appendChild(wrap);
    } else if (/^https?:\/\/\S+$/i.test(prop.value)) {
      const link = document.createElement("a");
      link.href = prop.value;
      link.textContent = prop.value;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      valEl.appendChild(link);
    } else {
      valEl.textContent = prop.value || "—";
    }

    row.appendChild(keyEl);
    row.appendChild(valEl);
    grid.appendChild(row);
  }

  details.appendChild(grid);
  return details;
}

const IMAGE_EXT_RE = /\.(png|jpe?g|webp|gif|bmp|svg)$/i;
const imageUrlCache = new Map();
const imageInflight = new Map();

function parseObsidianSizeHint(spec) {
  const clean = (spec || "").trim();
  const match = clean.match(/^(\d+)(?:x(\d+))?$/);
  if (!match) return null;
  const width = Number(match[1]);
  return width > 0 ? { width } : null;
}

function base64ToUint8Array(b64) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function resolveVaultImageUrl(imageRef) {
  const cleanRef = (imageRef || "").split("|", 1)[0].split("#", 1)[0].trim();
  if (!cleanRef || !hostConnected || !settings.vaultPath) return null;

  const cacheKey = `${settings.vaultPath}::${cleanRef}`;
  if (imageUrlCache.has(cacheKey)) {
    return imageUrlCache.get(cacheKey);
  }
  if (imageInflight.has(cacheKey)) {
    return imageInflight.get(cacheKey);
  }

  const promise = (async () => {
    const chunks = [];
    let offset = 0;
    let mime = "image/png";

    while (true) {
      const resp = await sendNative({
        action: "read_image",
        vault_path: settings.vaultPath,
        subfolder: settings.subfolder,
        image_ref: cleanRef,
        offset
      });
      if (!resp || !resp.ok || typeof resp.data_base64 !== "string") {
        return null;
      }
      mime = resp.mime || mime;
      chunks.push(base64ToUint8Array(resp.data_base64));
      if (resp.eof) {
        const blob = new Blob(chunks, { type: mime });
        const objUrl = URL.createObjectURL(blob);
        imageUrlCache.set(cacheKey, objUrl);
        if (resp.relative_path) {
          imageUrlCache.set(`${settings.vaultPath}::${resp.relative_path}`, objUrl);
        }
        return objUrl;
      }
      offset = resp.next_offset;
    }
  })();

  imageInflight.set(cacheKey, promise);
  try {
    return await promise;
  } finally {
    imageInflight.delete(cacheKey);
  }
}

function createImageElement(refOrUrl, altText = "", sizeHint = null) {
  const wrap = document.createElement("div");
  wrap.className = "obs-image-wrap";

  const img = document.createElement("img");
  img.className = "obs-image";
  img.alt = altText || refOrUrl;
  img.loading = "lazy";
  if (sizeHint && sizeHint.width) {
    img.style.maxWidth = `${Math.min(sizeHint.width, 260)}px`;
  }

  if (/^https?:\/\//i.test(refOrUrl)) {
    img.src = refOrUrl;
    wrap.appendChild(img);
    return wrap;
  }

  const cleanRef = (refOrUrl || "").split("|", 1)[0].split("#", 1)[0].trim();
  const cacheKey = `${settings.vaultPath}::${cleanRef}`;
  if (imageUrlCache.has(cacheKey)) {
    img.src = imageUrlCache.get(cacheKey);
    wrap.appendChild(img);
    return wrap;
  }

  wrap.appendChild(img);
  resolveVaultImageUrl(cleanRef).then((objUrl) => {
    if (objUrl) {
      img.src = objUrl;
    } else {
      const fallback = document.createElement("span");
      fallback.className = "obs-image-missing";
      fallback.textContent = `🖼 ${cleanRef}`;
      wrap.textContent = "";
      wrap.appendChild(fallback);
    }
  });
  return wrap;
}

function readBlobAsBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = typeof reader.result === "string" ? reader.result : "";
      const commaIdx = res.indexOf(",");
      resolve(commaIdx !== -1 ? res.slice(commaIdx + 1) : res);
    };
    reader.onerror = () => reject(reader.error || new Error(t("imageReadError")));
    reader.readAsDataURL(blob);
  });
}

async function saveAndInsertImageFile(file) {
  if (!file) return;
  if (!hostConnected) {
    const ok = await checkNativeHost();
    if (!ok) return;
  }
  if (!settings.vaultPath) {
    setSettingsOpen(true);
    setStatus(t("chooseVaultPrompt"), "error");
    return;
  }

  try {
    const dataBase64 = await readBlobAsBase64(file);
    const resp = await sendNative({
      action: "save_image",
      vault_path: settings.vaultPath,
      subfolder: settings.subfolder,
      filename: file.name || "",
      mime: file.type || "image/png",
      data_base64: dataBase64
    });

    if (!resp || !resp.ok) {
      setStatus((resp && resp.error) || t("imageSaveError"), "error");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    imageUrlCache.set(`${settings.vaultPath}::${resp.filename}`, previewUrl);
    if (resp.relative_path) {
      imageUrlCache.set(`${settings.vaultPath}::${resp.relative_path}`, previewUrl);
    }

    const embedMarkdown = `![[${resp.filename}]]`;
    if (sourceMode) {
      const ta = el.noteEditor;
      const start = ta.selectionStart ?? ta.value.length;
      const needsNewline = start > 0 && ta.value[start - 1] !== "\n";
      insertAtCursor(`${needsNewline ? "\n" : ""}${embedMarkdown}\n`);
    } else {
      const lineIdx = getTargetLineIndex();
      const curLine = docLines[lineIdx] || "";
      if (curLine.trim() === "") {
        docLines[lineIdx] = embedMarkdown;
        docLines.splice(lineIdx + 1, 0, "");
        syncEditorFromLines();
        onEditorInput(true);
        activateLiveLine(lineIdx + 1, 0);
      } else {
        docLines.splice(lineIdx + 1, 0, embedMarkdown, "");
        syncEditorFromLines();
        onEditorInput(true);
        activateLiveLine(lineIdx + 2, 0);
      }
    }
  } catch (err) {
    setStatus(String(err), "error");
  }
}

function extractClipboardImageFile(clipboardData) {
  if (!clipboardData) return null;
  if (clipboardData.files && clipboardData.files.length > 0) {
    for (const f of clipboardData.files) {
      if (f.type && f.type.startsWith("image/")) return f;
    }
  }
  if (clipboardData.items) {
    for (const item of clipboardData.items) {
      if (item.kind === "file" && item.type && item.type.startsWith("image/")) {
        return item.getAsFile();
      }
    }
  }
  return null;
}

function appendInlineMarkdown(parent, text) {
  const tokenRe =
    /(!\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|!\[([^\]]*)\]\(([^)\s]+)\)|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|`([^`]+)`|==([^=]+)==|\*\*([^*]+)\*\*|~~([^~]+)~~|\*([^*\n]+)\*|#([A-Za-z0-9_\-/\u0400-\u04FF]+))/g;
  let lastIndex = 0;
  let match;

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }

    if (match[2]) {
      const target = match[2].trim();
      const param = match[3] ? match[3].trim() : "";
      if (IMAGE_EXT_RE.test(target.split("#", 1)[0])) {
        parent.appendChild(createImageElement(target, target, parseObsidianSizeHint(param)));
      } else {
        const span = document.createElement("span");
        span.className = "obs-wikilink";
        span.textContent = param || target;
        parent.appendChild(span);
      }
    } else if (match[5]) {
      const alt = match[4] || "";
      const src = match[5].trim();
      parent.appendChild(createImageElement(src, alt, null));
    } else if (match[6] && match[7]) {
      const url = match[7];
      const label = match[6];
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const ytSeekMatch = url.match(/(?:youtube\.com\/watch\?[^ ]*[?&]t=|youtu\.be\/[^? ]+[?&]t=)(\d+)/);
      const isTimestamp = ytSeekMatch && /^\d{1,2}:\d{2}(?::\d{2})?$/.test(label.trim());

      if (isTimestamp) {
        a.className = "yt-timestamp-pill";
        a.textContent = `▶ ${label.trim()}`;
        const seconds = Number(ytSeekMatch[1]);
        a.title = t("seekTo", label.trim());
        if (currentInfo && currentInfo.isYouTubeVideo && url.includes(currentInfo.videoId)) {
          a.addEventListener("click", (ev) => {
            ev.preventDefault();
            browser.runtime.sendMessage({
              type: "TAB_VIDEO_COMMAND",
              tabId: boundTabId,
              payload: { type: "SEEK_TO", seconds }
            });
          });
        }
      } else {
        a.textContent = label;
      }
      parent.appendChild(a);
    } else if (match[8]) {
      const targetName = match[8].trim();
      const alias = (match[9] || targetName).trim();
      const span = document.createElement("span");
      span.className = "obs-wikilink";
      span.textContent = alias;
      span.title = t("openNoteTitle", targetName);
      span.addEventListener("click", () => {
        if (!hostConnected || !settings.vaultPath) return;
        sendNative({
          action: "list_notes",
          vault_path: settings.vaultPath,
          query: targetName.toLowerCase(),
          all_vault: true
        }).then((res) => {
          if (res && res.ok && res.notes && res.notes.length > 0) {
            const exact =
              res.notes.find((n) => n.stem.toLowerCase() === targetName.toLowerCase()) ||
              res.notes[0];
            openVaultNote(exact.relative_path);
          } else {
            setStatus(t("noteNotFound", targetName), "error");
          }
        });
      });
      parent.appendChild(span);
    } else if (match[10]) {
      const code = document.createElement("code");
      code.textContent = match[10];
      parent.appendChild(code);
    } else if (match[11]) {
      const mark = document.createElement("mark");
      mark.textContent = match[11];
      parent.appendChild(mark);
    } else if (match[12]) {
      const strong = document.createElement("strong");
      appendInlineMarkdown(strong, match[12]);
      parent.appendChild(strong);
    } else if (match[13]) {
      const del = document.createElement("del");
      appendInlineMarkdown(del, match[13]);
      parent.appendChild(del);
    } else if (match[14]) {
      const em = document.createElement("em");
      appendInlineMarkdown(em, match[14]);
      parent.appendChild(em);
    } else if (match[15]) {
      const tag = document.createElement("span");
      tag.className = "obs-tag";
      tag.textContent = `#${match[15]}`;
      parent.appendChild(tag);
    }

    lastIndex = tokenRe.lastIndex;
  }

  if (lastIndex < text.length) {
    parent.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

function toggleTaskCheckbox(absoluteLineIndex) {
  const line = docLines[absoluteLineIndex];
  if (typeof line !== "string") return;

  if (/^(\s*[-*+]\s+\[)\s(\].*)$/.test(line)) {
    docLines[absoluteLineIndex] = line.replace(/^(\s*[-*+]\s+\[)\s(\].*)$/, "$1x$2");
  } else if (/^(\s*[-*+]\s+\[)[xX](\].*)$/.test(line)) {
    docLines[absoluteLineIndex] = line.replace(/^(\s*[-*+]\s+\[)[xX](\].*)$/, "$1 $2");
  } else {
    return;
  }

  syncEditorFromLines();
  onEditorInput(true);
  if (!sourceMode) {
    renderLiveEditor(activeLineIndex, lastCursorOffset);
  }
}

function autoResizeLineInput(ta) {
  ta.style.height = "auto";
  ta.style.height = `${Math.max(22, ta.scrollHeight)}px`;
}

function applyLiveInputStyle(ta, text, inCodeBlock) {
  ta.className = "live-line-input";
  if (inCodeBlock || text.trimStart().startsWith("```")) {
    ta.classList.add("code");
    return;
  }
  const hm = text.match(/^(#{1,3})\s/);
  if (hm) {
    ta.classList.add(`h${hm[1].length}`);
  }
}

function activateLiveLine(index, cursorPos = null) {
  const clamped = Math.max(lastBodyStartLine, Math.min(index, docLines.length - 1));
  activeLineIndex = clamped;
  const lineLen = (docLines[clamped] || "").length;
  lastCursorOffset = cursorPos === null ? lineLen : Math.max(0, Math.min(cursorPos, lineLen));
  renderLiveEditor(clamped, lastCursorOffset);
}

function renderRenderedLine(row, line, absIndex, inCodeBlock) {
  if (inCodeBlock || line.trimStart().startsWith("```")) {
    const codeLine = document.createElement("div");
    codeLine.className = "live-code-line";
    codeLine.textContent = line === "" ? " " : line;
    row.appendChild(codeLine);
    return;
  }

  if (line.trim() === "") {
    const blank = document.createElement("div");
    blank.className = "live-blank-line";
    row.appendChild(blank);
    return;
  }

  if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
    row.appendChild(document.createElement("hr"));
    return;
  }

  const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
  if (headingMatch) {
    const h = document.createElement(`h${headingMatch[1].length}`);
    appendInlineMarkdown(h, headingMatch[2]);
    row.appendChild(h);
    return;
  }

  if (line.startsWith(">")) {
    const content = line.replace(/^>\s?/, "");
    const calloutMatch = content.match(/^\[!([A-Za-z]+)\]\s*(.*)$/);
    if (calloutMatch) {
      const box = document.createElement("div");
      box.className = `obs-callout ${calloutMatch[1].toLowerCase()}`;
      const titleEl = document.createElement("div");
      titleEl.className = "obs-callout-title";
      titleEl.textContent = calloutMatch[2].trim() || calloutMatch[1];
      box.appendChild(titleEl);
      row.appendChild(box);
    } else {
      const bq = document.createElement("blockquote");
      const p = document.createElement("p");
      appendInlineMarkdown(p, content);
      bq.appendChild(p);
      row.appendChild(bq);
    }
    return;
  }

  if (/^\s*[-*+]\s+/.test(line)) {
    const indentSpaces = line.match(/^(\s*)/)[1].length;
    const listRow = document.createElement("div");
    listRow.className = "live-list-row";
    if (indentSpaces >= 2) {
      listRow.style.paddingLeft = `${Math.min(indentSpaces * 8, 48)}px`;
    }

    const taskMatch = line.match(/^\s*[-*+]\s+\[([ xX])\]\s*(.*)$/);
    if (taskMatch) {
      const checked = taskMatch[1].toLowerCase() === "x";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.className = "live-task-cb";
      cb.checked = checked;
      cb.addEventListener("change", () => toggleTaskCheckbox(absIndex));
      const span = document.createElement("span");
      if (checked) span.className = "live-task-done";
      appendInlineMarkdown(span, taskMatch[2]);
      listRow.appendChild(cb);
      listRow.appendChild(span);
    } else {
      const bullet = document.createElement("span");
      bullet.className = "live-bullet";
      bullet.textContent = "•";
      const span = document.createElement("span");
      appendInlineMarkdown(span, line.replace(/^\s*[-*+]\s+/, ""));
      listRow.appendChild(bullet);
      listRow.appendChild(span);
    }
    row.appendChild(listRow);
    return;
  }

  const numMatch = line.match(/^(\s*)(\d+\.)\s+(.*)$/);
  if (numMatch) {
    const listRow = document.createElement("div");
    listRow.className = "live-list-row";
    if (numMatch[1].length >= 2) {
      listRow.style.paddingLeft = `${Math.min(numMatch[1].length * 8, 48)}px`;
    }
    const marker = document.createElement("span");
    marker.className = "live-num-marker";
    marker.textContent = numMatch[2];
    const span = document.createElement("span");
    appendInlineMarkdown(span, numMatch[3]);
    listRow.appendChild(marker);
    listRow.appendChild(span);
    row.appendChild(listRow);
    return;
  }

  const p = document.createElement("p");
  appendInlineMarkdown(p, line);
  row.appendChild(p);
}

function handleActiveLineKeyDown(ev, ta, absIndex, inCodeBlock) {
  const val = ta.value;
  const start = ta.selectionStart ?? 0;
  const end = ta.selectionEnd ?? 0;

  if (ev.key === "Enter" && !ev.shiftKey) {
    ev.preventDefault();
    const before = val.slice(0, start);
    const after = val.slice(end);

    if (start === end && after === "") {
      const taskPrefix = before.match(/^(\s*[-*+]\s+\[[ xX]\]\s+)(.*)$/);
      if (taskPrefix) {
        if (!taskPrefix[2].trim()) {
          docLines[absIndex] = "";
          syncEditorFromLines();
          onEditorInput(true);
          activateLiveLine(absIndex, 0);
          return;
        }
        const nextPrefix = taskPrefix[1].replace(/\[[xX]\]/, "[ ]");
        docLines[absIndex] = before;
        docLines.splice(absIndex + 1, 0, nextPrefix);
        syncEditorFromLines();
        onEditorInput(true);
        activateLiveLine(absIndex + 1, nextPrefix.length);
        return;
      }

      const bulletPrefix = before.match(/^(\s*[-*+]\s+)(.*)$/);
      if (bulletPrefix) {
        if (!bulletPrefix[2].trim()) {
          docLines[absIndex] = "";
          syncEditorFromLines();
          onEditorInput(true);
          activateLiveLine(absIndex, 0);
          return;
        }
        docLines[absIndex] = before;
        docLines.splice(absIndex + 1, 0, bulletPrefix[1]);
        syncEditorFromLines();
        onEditorInput(true);
        activateLiveLine(absIndex + 1, bulletPrefix[1].length);
        return;
      }

      const numPrefix = before.match(/^(\s*)(\d+)\.\s+(.*)$/);
      if (numPrefix) {
        if (!numPrefix[3].trim()) {
          docLines[absIndex] = "";
          syncEditorFromLines();
          onEditorInput(true);
          activateLiveLine(absIndex, 0);
          return;
        }
        const nextNum = `${numPrefix[1]}${Number(numPrefix[2]) + 1}. `;
        docLines[absIndex] = before;
        docLines.splice(absIndex + 1, 0, nextNum);
        syncEditorFromLines();
        onEditorInput(true);
        activateLiveLine(absIndex + 1, nextNum.length);
        return;
      }

      const quotePrefix = before.match(/^(\s*>\s+)(.*)$/);
      if (quotePrefix && !quotePrefix[2].trim()) {
        docLines[absIndex] = "";
        syncEditorFromLines();
        onEditorInput(true);
        activateLiveLine(absIndex, 0);
        return;
      }
    }

    docLines[absIndex] = before;
    docLines.splice(absIndex + 1, 0, after);
    syncEditorFromLines();
    onEditorInput(true);
    activateLiveLine(absIndex + 1, 0);
    return;
  }

  if (ev.key === "Backspace" && start === 0 && end === 0 && absIndex > lastBodyStartLine) {
    ev.preventDefault();
    const prevLen = docLines[absIndex - 1].length;
    docLines[absIndex - 1] += val;
    docLines.splice(absIndex, 1);
    syncEditorFromLines();
    onEditorInput(true);
    activateLiveLine(absIndex - 1, prevLen);
    return;
  }

  if (ev.key === "ArrowUp") {
    const beforeCursor = val.slice(0, start);
    if (!beforeCursor.includes("\n") && (start === 0 || ta.scrollHeight <= 30)) {
      ev.preventDefault();
      if (absIndex > lastBodyStartLine) {
        activateLiveLine(absIndex - 1, start);
      } else {
        el.filenameInput.focus();
      }
      return;
    }
  }

  if (ev.key === "ArrowDown" && absIndex < docLines.length - 1) {
    const afterCursor = val.slice(end);
    if (!afterCursor.includes("\n") && (end === val.length || ta.scrollHeight <= 30)) {
      ev.preventDefault();
      activateLiveLine(absIndex + 1, start);
      return;
    }
  }

  if (ev.key === "Tab") {
    ev.preventDefault();
    if (ev.shiftKey) {
      if (val.startsWith("  ")) {
        docLines[absIndex] = val.slice(2);
        ta.value = docLines[absIndex];
        const nextPos = Math.max(0, start - 2);
        ta.selectionStart = nextPos;
        ta.selectionEnd = nextPos;
        lastCursorOffset = nextPos;
        applyLiveInputStyle(ta, ta.value, inCodeBlock);
        autoResizeLineInput(ta);
        syncEditorFromLines();
        onEditorInput(true);
      }
    } else {
      docLines[absIndex] = val.slice(0, start) + "  " + val.slice(end);
      ta.value = docLines[absIndex];
      const nextPos = start + 2;
      ta.selectionStart = nextPos;
      ta.selectionEnd = nextPos;
      lastCursorOffset = nextPos;
      applyLiveInputStyle(ta, ta.value, inCodeBlock);
      autoResizeLineInput(ta);
      syncEditorFromLines();
      onEditorInput(true);
    }
    return;
  }

  if (ev.key === "Escape") {
    ev.preventDefault();
    activeLineIndex = null;
    renderLiveEditor(null, 0);
  }
}

function renderLiveEditor(focusLine = activeLineIndex, cursorPos = lastCursorOffset) {
  const container = el.liveEditor;
  container.textContent = "";

  const fullText = docLines.join("\n");
  const { properties, bodyStartLine } = parseYamlFrontmatter(fullText);
  lastBodyStartLine = bodyStartLine;

  const propCard = renderPropertiesCard(properties);
  if (propCard) {
    container.appendChild(propCard);
  }

  if (docLines.length <= bodyStartLine) {
    docLines.push("");
  }

  let inCodeBlock = false;
  let activeTextarea = null;

  for (let i = bodyStartLine; i < docLines.length; i++) {
    const line = docLines[i];
    const isFence = line.trimStart().startsWith("```");
    const lineInCode = inCodeBlock;

    const row = document.createElement("div");
    row.className = "live-line";

    if (i === focusLine) {
      row.classList.add("is-active");
      const ta = document.createElement("textarea");
      ta.className = "live-line-input";
      ta.rows = 1;
      ta.spellcheck = true;
      ta.value = line;
      applyLiveInputStyle(ta, line, lineInCode);

      ta.addEventListener("input", () => {
        docLines[i] = ta.value;
        lastCursorOffset = ta.selectionStart ?? ta.value.length;
        applyLiveInputStyle(ta, ta.value, lineInCode);
        autoResizeLineInput(ta);
        syncEditorFromLines();
        onEditorInput(true);
      });

      ta.addEventListener("keyup", () => {
        lastCursorOffset = ta.selectionStart ?? ta.value.length;
      });
      ta.addEventListener("click", () => {
        lastCursorOffset = ta.selectionStart ?? ta.value.length;
      });

      ta.addEventListener("keydown", (ev) => handleActiveLineKeyDown(ev, ta, i, lineInCode));

      ta.addEventListener("paste", (ev) => {
        const pasted = ev.clipboardData && ev.clipboardData.getData("text/plain");
        if (!pasted || !pasted.includes("\n")) return;
        ev.preventDefault();
        const parts = pasted.replace(/\r\n/g, "\n").split("\n");
        const start = ta.selectionStart ?? 0;
        const end = ta.selectionEnd ?? 0;
        const head = ta.value.slice(0, start);
        const tail = ta.value.slice(end);
        const firstLine = head + parts[0];
        const middle = parts.slice(1, -1);
        const lastPart = parts[parts.length - 1];
        const lastLine = lastPart + tail;
        docLines.splice(i, 1, firstLine, ...middle, lastPart === undefined ? tail : lastLine);
        const targetIdx = i + parts.length - 1;
        syncEditorFromLines();
        onEditorInput(true);
        activateLiveLine(targetIdx, lastPart.length);
      });

      ta.addEventListener("blur", () => {
        lastCursorOffset = ta.selectionStart ?? ta.value.length;
        setTimeout(() => {
          if (sourceMode) return;
          const focused = document.activeElement;
          if (focused && el.liveEditor.contains(focused)) return;
          if (focused && focused.closest(".figma-toolbar, #saveGroup")) return;
          activeLineIndex = null;
          renderLiveEditor(null, 0);
        }, 40);
      });

      row.appendChild(ta);
      activeTextarea = ta;
    } else {
      renderRenderedLine(row, line, i, lineInCode);
      row.addEventListener("click", (ev) => {
        if (ev.target && ev.target.closest("a, input, .obs-wikilink")) return;
        activateLiveLine(i, null);
      });
    }

    if (isFence) {
      inCodeBlock = !inCodeBlock;
    }
    container.appendChild(row);
  }

  if (activeTextarea) {
    autoResizeLineInput(activeTextarea);
    activeTextarea.focus();
    const pos = Math.max(0, Math.min(cursorPos ?? activeTextarea.value.length, activeTextarea.value.length));
    activeTextarea.selectionStart = pos;
    activeTextarea.selectionEnd = pos;
    activeTextarea.scrollIntoView({ block: "nearest" });
  }
}

/* ---------- Events & Lifecycle ---------- */

function syncDockSnapshotNow() {
  if (panelMode !== "dock") return;
  const handoff = buildHandoffState();
  browser.runtime.sendMessage({ type: "UPDATE_DOCK_SNAPSHOT", handoff }).catch(() => {});
}

function scheduleDraftSync() {
  clearTimeout(draftSyncTimer);
  draftSyncTimer = setTimeout(() => {
    if (!sourceMode) syncEditorFromLines();
    if (dirty && currentKey) {
      persistDraft(
        currentKey,
        el.filenameInput.value,
        el.noteEditor.value,
        existingRelativePath
      ).catch(() => {});
    }
    syncDockSnapshotNow();
  }, 350);
}

function onEditorInput(fromLiveEditor = false) {
  dirty = true;
  if (!fromLiveEditor && !sourceMode) {
    syncLinesFromEditor();
    renderLiveEditor(activeLineIndex, lastCursorOffset);
  }

  scheduleDraftSync();

  clearTimeout(autoSaveTimer);
  if (settings.autoSave && hostConnected && settings.vaultPath) {
    autoSaveTimer = setTimeout(() => {
      saveNote();
    }, 3000);
  }
}

function bindEvents() {
  el.toggleSettingsBtn.addEventListener("click", () => {
    setSettingsOpen(el.settingsPanel.classList.contains("hidden"));
  });
  el.closeSettingsBtn.addEventListener("click", () => {
    setSettingsOpen(false);
  });

  el.browseNotesBtn.addEventListener("click", async () => {
    setSettingsOpen(false);
    el.notesBrowserPanel.classList.toggle("hidden");
    if (!el.notesBrowserPanel.classList.contains("hidden")) {
      await loadNotesList();
      el.noteSearchInput.focus();
    }
  });
  el.closeBrowserBtn.addEventListener("click", () => {
    el.notesBrowserPanel.classList.add("hidden");
  });
  el.noteSearchInput.addEventListener("input", () => {
    clearTimeout(noteSearchTimer);
    noteSearchTimer = setTimeout(loadNotesList, 180);
  });
  el.searchAllVaultCheckbox.addEventListener("change", loadNotesList);

  initCustomSelects();

  el.themeSelect.addEventListener("change", () => saveSettingsFromUi(false));
  if (el.languageSelect) {
    el.languageSelect.addEventListener("change", () => saveSettingsFromUi(false));
  }

  window.addEventListener("message", (ev) => {
    const data = ev.data;
    if (!data || typeof data !== "object") return;
    if (data.type === "OBSIDIAN_YT_DOCK_EDGE" && panelMode === "dock") {
      panelEdge = data.edge || "right";
      updateDockMenuState();
    }
  });

  if (browser.storage && browser.storage.onChanged) {
    browser.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "local" || !changes.settings || !changes.settings.newValue) return;
      const nextSettings = { ...DEFAULT_SETTINGS, ...changes.settings.newValue };
      const langChanged = nextSettings.language !== settings.language;
      const themeChanged = nextSettings.theme !== settings.theme;
      settings = nextSettings;
      if (langChanged || themeChanged) {
        syncSettingsUi();
      }
      if (langChanged) {
        applySidebarTranslations();
      }
      if (themeChanged) {
        applyTheme();
      }
    });
  }

  el.vaultSelect.addEventListener("change", () => {
    const isCustom = el.vaultSelect.value === "__custom__";
    el.customVaultField.classList.toggle("hidden", !isCustom);
    vaultTagsCache = { vaultPath: "", tags: [], loaded: false };
    vaultTemplateNotesCache = { vaultPath: "", notes: [], loaded: false };
    noteTemplateCache = { vaultPath: "", path: "", content: "" };
    saveSettingsFromUi(false);
    loadVaultTags(true);
    loadVaultTemplateNotes(true);
  });

  if (el.noteTemplateSelect) {
    el.noteTemplateSelect.addEventListener("change", async () => {
      noteTemplateCache = { vaultPath: "", path: "", content: "" };
      await saveSettingsFromUi(false);
      if (!dirty && !existingRelativePath) {
        const tplText = await buildNoteTemplate(currentInfo);
        if (!dirty && !existingRelativePath) {
          setDocumentContent(tplText, true);
        }
      }
    });
  }

  if (el.settingsTagsBox && el.settingsTagSearchInput) {
    el.settingsTagsBox.addEventListener("click", () => {
      el.settingsTagSearchInput.focus();
    });
    el.settingsTagSearchInput.addEventListener("focus", openSettingsTagSuggest);
    el.settingsTagSearchInput.addEventListener("input", () => {
      settingsTagHighlightIndex = 0;
      if (!el.settingsTagsPicker.classList.contains("open")) {
        openSettingsTagSuggest();
      } else {
        renderSettingsTagSuggestions();
      }
    });
    el.settingsTagSearchInput.addEventListener("keydown", (ev) => {
      const optionBtns = el.settingsTagSuggest
        ? Array.from(el.settingsTagSuggest.querySelectorAll(".settings-tag-option"))
        : [];

      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        if (!el.settingsTagsPicker.classList.contains("open")) {
          openSettingsTagSuggest();
          return;
        }
        if (optionBtns.length > 0) {
          settingsTagHighlightIndex = (settingsTagHighlightIndex + 1) % optionBtns.length;
          renderSettingsTagSuggestions();
        }
        return;
      }

      if (ev.key === "ArrowUp") {
        ev.preventDefault();
        if (optionBtns.length > 0) {
          settingsTagHighlightIndex =
            settingsTagHighlightIndex <= 0 ? optionBtns.length - 1 : settingsTagHighlightIndex - 1;
          renderSettingsTagSuggestions();
        }
        return;
      }

      if (ev.key === "Enter" || ev.key === ",") {
        const val = el.settingsTagSearchInput.value.trim();
        if (!val && settingsTagHighlightIndex < 0) return;
        ev.preventDefault();
        if (settingsTagHighlightIndex >= 0 && optionBtns[settingsTagHighlightIndex]) {
          optionBtns[settingsTagHighlightIndex].click();
        } else if (val) {
          addDefaultTag(val);
          el.settingsTagSearchInput.value = "";
          settingsTagHighlightIndex = -1;
          renderSettingsTagSuggestions();
        }
        return;
      }

      if (ev.key === "Backspace" && !el.settingsTagSearchInput.value) {
        const existing = parseDefaultTagsList(el.tagsInput.value);
        if (existing.length > 0) {
          removeDefaultTag(existing[existing.length - 1]);
        }
        return;
      }

      if (ev.key === "Escape") {
        closeSettingsTagSuggest();
        el.settingsTagSearchInput.blur();
      }
    });

    document.addEventListener("click", (ev) => {
      if (
        el.settingsTagsPicker &&
        el.settingsTagsPicker.classList.contains("open") &&
        (!ev.target.closest || !ev.target.closest("#settingsTagsPicker"))
      ) {
        closeSettingsTagSuggest();
      }
    });
  }

  el.customVaultInput.addEventListener("change", () => {
    vaultTagsCache = { vaultPath: "", tags: [], loaded: false };
    vaultTemplateNotesCache = { vaultPath: "", notes: [], loaded: false };
    noteTemplateCache = { vaultPath: "", path: "", content: "" };
    loadVaultTags(true);
    loadVaultTemplateNotes(true);
  });

  [el.customVaultInput, el.subfolderInput, el.filenameTemplateInput].forEach((inputEl) => {
    inputEl.addEventListener("input", scheduleSettingsSave);
    inputEl.addEventListener("change", () => saveSettingsFromUi(false));
  });

  [el.autoLoadCheckbox, el.autoSaveCheckbox, el.pauseOnTsCheckbox].forEach((checkboxEl) => {
    checkboxEl.addEventListener("change", () => saveSettingsFromUi(false));
  });

  el.retryHostBtn.addEventListener("click", () => checkNativeHost(true));
  const openGuidePage = () => {
    browser.runtime.sendMessage({ type: "OPEN_GUIDE" }).catch(() => {
      if (browser.tabs && browser.tabs.create) {
        browser.tabs.create({ url: browser.runtime.getURL("guide/guide.html") }).catch(() => {});
      }
    });
  };
  if (el.alertGuideBtn) el.alertGuideBtn.addEventListener("click", openGuidePage);

  el.timestampBtn.addEventListener("click", insertTimestamp);
  el.playPauseBtn.addEventListener("click", togglePlayPause);
  el.previewToggleBtn.addEventListener("click", () => setSourceMode(!sourceMode));

  el.liveEditor.addEventListener("click", (ev) => {
    if (ev.target !== el.liveEditor) return;
    const lastIdx = docLines.length - 1;
    if (docLines[lastIdx] && docLines[lastIdx].trim() !== "") {
      docLines.push("");
      syncEditorFromLines();
      onEditorInput(true);
      activateLiveLine(docLines.length - 1, 0);
    } else {
      activateLiveLine(lastIdx, null);
    }
  });

  el.insertHeaderBtn.addEventListener("click", async () => {
    const tpl = await buildNoteTemplate(currentInfo);
    if (sourceMode) {
      el.noteEditor.value = el.noteEditor.value.trim() ? tpl + "\n" + el.noteEditor.value : tpl;
      onEditorInput(false);
    } else {
      const currentBody = docLines.join("\n").trim();
      setDocumentContent(currentBody ? tpl + "\n" + currentBody : tpl, true);
      dirty = true;
    }
  });

  document.querySelectorAll("[data-insert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      insertLinePrefix(btn.getAttribute("data-insert"));
    });
  });

  el.noteEditor.addEventListener("input", () => onEditorInput(false));
  el.filenameInput.addEventListener("input", () => {
    el.filenameInput.value = el.filenameInput.value.replace(/[\r\n]+/g, " ");
    autoResizeTitleInput();
    dirty = true;
    scheduleDraftSync();
  });
  el.filenameInput.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || (ev.key === "ArrowDown" && (el.filenameInput.selectionEnd ?? 0) >= el.filenameInput.value.length)) {
      ev.preventDefault();
      if (sourceMode) {
        el.noteEditor.focus();
      } else {
        activateLiveLine(lastBodyStartLine, 0);
      }
    }
  });
  window.addEventListener("resize", autoResizeTitleInput);

  document.addEventListener(
    "paste",
    (ev) => {
      const target = ev.target;
      const inEditor =
        target &&
        (target === el.noteEditor ||
          target === el.liveEditor ||
          (target.closest && target.closest("#liveEditor, #noteEditor")));
      if (!inEditor) return;

      const imgFile = extractClipboardImageFile(ev.clipboardData);
      if (!imgFile) return;
      ev.preventDefault();
      ev.stopPropagation();
      saveAndInsertImageFile(imgFile);
    },
    true
  );

  const editorWrap = el.liveEditor.parentElement;
  if (editorWrap) {
    editorWrap.addEventListener("dragover", (ev) => {
      if (ev.dataTransfer && Array.from(ev.dataTransfer.types || []).includes("Files")) {
        ev.preventDefault();
        editorWrap.classList.add("drag-over");
      }
    });
    editorWrap.addEventListener("dragleave", () => {
      editorWrap.classList.remove("drag-over");
    });
    editorWrap.addEventListener("drop", async (ev) => {
      editorWrap.classList.remove("drag-over");
      const files = ev.dataTransfer && ev.dataTransfer.files ? Array.from(ev.dataTransfer.files) : [];
      const imgFiles = files.filter((f) => (f.type && f.type.startsWith("image/")) || IMAGE_EXT_RE.test(f.name || ""));
      if (imgFiles.length === 0) return;
      ev.preventDefault();
      for (const file of imgFiles) {
        await saveAndInsertImageFile(file);
      }
    });
  }

  function sendPlayerAction(action, extra = {}) {
    browser.runtime
      .sendMessage({
        type: "TAB_VIDEO_COMMAND",
        tabId: boundTabId,
        payload: { type: "PLAYER_ACTION", action, ...extra }
      })
      .catch(() => {});
  }

  document.addEventListener(
    "keydown",
    (ev) => {
      const code = ev.code;
      const isCtrl = ev.ctrlKey || ev.metaKey;
      const isAlt = ev.altKey && !isCtrl;

      if (isCtrl && !ev.altKey && code === "KeyS") {
        ev.preventDefault();
        saveNote();
        return;
      }
      if (isCtrl && !ev.altKey && code === "KeyE") {
        ev.preventDefault();
        setSourceMode(!sourceMode);
        return;
      }
      if (isCtrl && ev.shiftKey && code === "KeyT") {
        ev.preventDefault();
        insertTimestamp();
        return;
      }

      if (!isAlt) return;

      // При зажатом Alt команды применяются к YouTube плееру и ключевым действиям заметки.
      if (code === "KeyE") {
        ev.preventDefault();
        ev.stopPropagation();
        setSourceMode(!sourceMode);
      } else if (code === "KeyS") {
        ev.preventDefault();
        ev.stopPropagation();
        saveNote();
      } else if (code === "KeyT") {
        ev.preventDefault();
        ev.stopPropagation();
        insertTimestamp();
      } else if (code === "Space" || code === "KeyK" || code === "KeyP") {
        ev.preventDefault();
        ev.stopPropagation();
        sendPlayerAction("toggle_pause");
      } else if (code === "ArrowLeft") {
        ev.preventDefault();
        ev.stopPropagation();
        sendPlayerAction("seek_delta", { delta: -5 });
      } else if (code === "ArrowRight") {
        ev.preventDefault();
        ev.stopPropagation();
        sendPlayerAction("seek_delta", { delta: 5 });
      } else if (code === "KeyJ") {
        ev.preventDefault();
        ev.stopPropagation();
        sendPlayerAction("seek_delta", { delta: -10 });
      } else if (code === "KeyL") {
        ev.preventDefault();
        ev.stopPropagation();
        sendPlayerAction("seek_delta", { delta: 10 });
      } else if (code === "ArrowUp") {
        ev.preventDefault();
        ev.stopPropagation();
        sendPlayerAction("volume_delta", { delta: 0.05 });
      } else if (code === "ArrowDown") {
        ev.preventDefault();
        ev.stopPropagation();
        sendPlayerAction("volume_delta", { delta: -0.05 });
      } else if (code === "KeyM") {
        ev.preventDefault();
        ev.stopPropagation();
        sendPlayerAction("toggle_mute");
      } else if (code === "Period") {
        ev.preventDefault();
        ev.stopPropagation();
        sendPlayerAction("speed_delta", { delta: 0.25 });
      } else if (code === "Comma") {
        ev.preventDefault();
        ev.stopPropagation();
        sendPlayerAction("speed_delta", { delta: -0.25 });
      } else if (code === "KeyC") {
        ev.preventDefault();
        ev.stopPropagation();
        sendPlayerAction("toggle_subtitles");
      } else if (/^Digit[0-9]$/.test(code)) {
        ev.preventDefault();
        ev.stopPropagation();
        const digit = Number(code.slice(5));
        sendPlayerAction("seek_percent", { percent: digit / 10 });
      }
    },
    true
  );

  el.noteEditor.addEventListener("keydown", (ev) => {
    if (ev.key === "Tab") {
      ev.preventDefault();
      insertAtCursor("  ");
    }
  });

async function createNewNote() {
  if (dirty && currentKey) {
    if (!sourceMode) syncEditorFromLines();
    await persistDraft(
      currentKey,
      el.filenameInput.value,
      el.noteEditor.value,
      existingRelativePath
    );
  }

  const prevTitle = el.filenameInput.value.trim();
  const baseTitle = buildFilename(currentInfo).replace(/\.md$/i, "");
  let nextTitle = baseTitle;
  if (existingRelativePath || prevTitle.toLowerCase() === baseTitle.toLowerCase()) {
    const suffixMatch = prevTitle.match(/^(.*?)(?:\s+\((\d+)\))?$/);
    const root = suffixMatch && suffixMatch[1] ? suffixMatch[1] : baseTitle;
    const nextNum = suffixMatch && suffixMatch[2] ? Number(suffixMatch[2]) + 1 : 2;
    nextTitle = `${root} (${nextNum})`;
  }

  existingRelativePath = "";
  currentKey = `new:${Date.now()}`;
  setNoteTitleUi(nextTitle);
  dirty = false;
  sourceMode = false;
  el.previewToggleBtn.classList.remove("active");
  el.noteEditor.classList.add("hidden");
  el.liveEditor.classList.remove("hidden");
  setDocumentContent(await buildNoteTemplate(currentInfo), true);
  syncDockSnapshotNow();
}

async function performPageRefresh() {
  if (el.refreshPageBtn) {
    el.refreshPageBtn.disabled = true;
    el.refreshPageBtn.classList.add("is-spinning");
  }
  try {
    setSettingsOpen(false);
    el.notesBrowserPanel.classList.add("hidden");
    await refreshActiveContext(true);
    syncDockSnapshotNow();
  } finally {
    if (el.refreshPageBtn) {
      el.refreshPageBtn.disabled = false;
      el.refreshPageBtn.classList.remove("is-spinning");
    }
  }
}

function setRefreshConfirmOpen(open) {
  if (!el.confirmRefreshModal) return;
  el.confirmRefreshModal.classList.toggle("hidden", !open);
}

async function handleRefreshFromPage() {
  if (dirty) {
    setRefreshConfirmOpen(true);
    return;
  }
  await performPageRefresh();
}

  el.saveBtn.addEventListener("click", saveNote);
  el.newNoteBtn.addEventListener("click", createNewNote);
  if (el.refreshPageBtn) {
    el.refreshPageBtn.addEventListener("click", handleRefreshFromPage);
  }
  if (el.confirmSaveRefreshBtn) {
    el.confirmSaveRefreshBtn.addEventListener("click", async () => {
      const saved = await saveNote();
      if (!saved) return;
      setRefreshConfirmOpen(false);
      await performPageRefresh();
    });
  }
  if (el.confirmDiscardRefreshBtn) {
    el.confirmDiscardRefreshBtn.addEventListener("click", async () => {
      if (currentKey) {
        await removeDraft(currentKey);
      }
      dirty = false;
      setRefreshConfirmOpen(false);
      await performPageRefresh();
    });
  }
  if (el.confirmCancelRefreshBtn) {
    el.confirmCancelRefreshBtn.addEventListener("click", () => setRefreshConfirmOpen(false));
  }
  if (el.confirmRefreshModal) {
    el.confirmRefreshModal.addEventListener("click", (ev) => {
      if (ev.target === el.confirmRefreshModal) {
        setRefreshConfirmOpen(false);
      }
    });
  }
  document.addEventListener("keydown", (ev) => {
    if (
      ev.key === "Escape" &&
      el.confirmRefreshModal &&
      !el.confirmRefreshModal.classList.contains("hidden")
    ) {
      ev.preventDefault();
      setRefreshConfirmOpen(false);
    }
  });

  if (window.self !== window.top) {
    document.addEventListener(
      "wheel",
      (ev) => {
        if (ev.ctrlKey || ev.deltaY === 0) return;
        let node = ev.target instanceof Element ? ev.target : null;
        let scrollContainer = null;

        while (node && node !== document.documentElement) {
          const style = window.getComputedStyle(node);
          const overflowY = style.overflowY;
          if (
            (overflowY === "auto" || overflowY === "scroll") &&
            node.scrollHeight > node.clientHeight + 1
          ) {
            scrollContainer = node;
            break;
          }
          node = node.parentElement;
        }

        if (!scrollContainer) {
          ev.preventDefault();
          return;
        }

        const atTop = ev.deltaY < 0 && scrollContainer.scrollTop <= 0;
        const atBottom =
          ev.deltaY > 0 &&
          scrollContainer.scrollTop + scrollContainer.clientHeight >=
            scrollContainer.scrollHeight - 1;
        if (atTop || atBottom) {
          ev.preventDefault();
        }
      },
      { passive: false }
    );
  }

  updateDockMenuState();

  window.addEventListener("message", (ev) => {
    const data = ev.data;
    if (!data || typeof data !== "object") return;
    if (data.type === "OBSIDIAN_YT_DOCK_EDGE" && panelMode === "dock") {
      panelEdge = data.edge || "right";
      updateDockMenuState();
    }
  });

  el.dockMenuBtn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    el.dockPopover.classList.toggle("hidden");
  });

  document.addEventListener("click", (ev) => {
    if (!el.dockPopover.classList.contains("hidden") && !ev.target.closest(".dock-menu-anchor")) {
      el.dockPopover.classList.add("hidden");
    }
  });

  document.querySelectorAll(".dock-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetMode = btn.getAttribute("data-dock");
      el.dockPopover.classList.add("hidden");
      handleSwitchPanelMode(targetMode);
    });
  });

  el.closeDockBtn.addEventListener("click", () => {
    if (panelMode === "sidebar") {
      if (browser.sidebarAction && browser.sidebarAction.close) {
        browser.sidebarAction.close().catch(() => {});
      }
      return;
    }

    if (panelMode === "window") {
      if (typeof currentWindowId === "number" && browser.windows && browser.windows.update) {
        browser.windows.update(currentWindowId, { state: "minimized" }).catch(() => {});
      }
      return;
    }

    if (dirty && currentKey) {
      if (!sourceMode) syncEditorFromLines();
      persistDraft(
        currentKey,
        el.filenameInput.value,
        el.noteEditor.value,
        existingRelativePath
      ).catch(() => {});
    }

    if (window.self !== window.top) {
      try {
        window.parent.postMessage({ type: "OBSIDIAN_YT_DOCK_CLOSE" }, "*");
      } catch (_err) {
        // Fallback to background message below.
      }
      browser.runtime.sendMessage({ type: "CLOSE_DOCK" }).catch(() => {});
      return;
    }
    const bg = getBackgroundController();
    if (bg && typeof bg.closeActiveDock === "function") {
      bg.closeActiveDock(boundTabId);
    } else {
      browser.runtime.sendMessage({ type: "CLOSE_DOCK", tabId: boundTabId }).catch(() => {});
    }
  });

  if (panelMode === "window") {
    let boundsTimer = null;
    const saveWindowBounds = () => {
      clearTimeout(boundsTimer);
      boundsTimer = setTimeout(() => {
        browser.storage.local.set({
          popupBounds: {
            left: window.screenX,
            top: window.screenY,
            width: window.outerWidth,
            height: window.outerHeight
          }
        }).catch(() => {});
      }, 250);
    };
    window.addEventListener("resize", saveWindowBounds);
    window.addEventListener("beforeunload", () => {
      browser.storage.local.set({
        popupBounds: {
          left: window.screenX,
          top: window.screenY,
          width: window.outerWidth,
          height: window.outerHeight
        }
      }).catch(() => {});
    });
  }

  if (panelMode === "dock" || window.self !== window.top) {
    const flushBeforeUnload = () => {
      if (!sourceMode) syncEditorFromLines();
      if (dirty && currentKey) {
        persistDraft(
          currentKey,
          el.filenameInput.value,
          el.noteEditor.value,
          existingRelativePath
        ).catch(() => {});
      }
      syncDockSnapshotNow();
    };
    window.addEventListener("pagehide", flushBeforeUnload);
    window.addEventListener("beforeunload", flushBeforeUnload);
  }

  browser.runtime.onMessage.addListener((msg) => {
    if (!msg || typeof msg !== "object" || msg.type !== "EXTENSION_COMMAND") return;
    if (msg.command === "toggle-source-mode") {
      setSourceMode(!sourceMode);
    } else if (msg.command === "insert-timestamp") {
      insertTimestamp();
    }
  });

  if (browser.theme && browser.theme.onUpdated) {
    browser.theme.onUpdated.addListener(() => {
      if (settings.theme === "auto") applyTheme();
    });
  }
}

function getActiveDockKey() {
  if (panelMode === "window") return "window";
  if (panelMode === "dock") return `dock:${panelEdge || "right"}`;
  return "sidebar";
}

function updateDockMenuState() {
  const current = getActiveDockKey();
  document.querySelectorAll(".dock-option").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-dock") === current);
  });
  if (el.app) {
    el.app.classList.toggle("topbar-mirrored", panelMode === "dock" && panelEdge === "left");
  }
}

function buildHandoffState() {
  if (!sourceMode) {
    syncEditorFromLines();
  }
  return {
    currentInfo,
    boundTabId,
    currentKey,
    existingRelativePath,
    dirty,
    sourceMode,
    filename: el.filenameInput.value,
    content: el.noteEditor.value
  };
}

function applyHandoffState(handoff) {
  currentInfo = handoff.currentInfo || null;
  boundTabId =
    typeof handoff.boundTabId === "number" ? handoff.boundTabId : initialTabId;
  currentKey = handoff.currentKey || getContextKey(currentInfo);
  existingRelativePath = handoff.existingRelativePath || "";
  dirty = Boolean(handoff.dirty);
  sourceMode = Boolean(handoff.sourceMode);

  setNoteTitleUi(handoff.filename || buildFilename(currentInfo));
  el.timestampBtn.disabled = !(currentInfo && currentInfo.isYouTubeVideo);
  el.playPauseBtn.disabled = !(currentInfo && currentInfo.isYouTubeVideo);

  setDocumentContent(handoff.content || "", false);
  setSourceMode(sourceMode);
}

function getBackgroundController() {
  try {
    if (browser.extension && browser.extension.getBackgroundPage) {
      return browser.extension.getBackgroundPage();
    }
  } catch (_err) {
    return null;
  }
  return null;
}

function handleSwitchPanelMode(targetMode) {
  if (!targetMode || targetMode === getActiveDockKey()) return;
  const handoff = buildHandoffState();
  const bg = getBackgroundController();

  if (targetMode === "sidebar") {
    if (bg && typeof bg.setHandoff === "function") {
      bg.setHandoff(handoff);
    } else {
      browser.runtime.sendMessage({ type: "SET_HANDOFF", handoff }).catch(() => {});
    }

    const finalize = () => {
      const payload = {
        targetMode: "sidebar",
        fromMode: panelMode,
        tabId: boundTabId,
        fromWindowId: currentWindowId
      };
      if (bg && typeof bg.switchPanelMode === "function") {
        bg.switchPanelMode(payload).catch(() => {});
      } else {
        browser.runtime.sendMessage({ type: "SWITCH_PANEL_MODE", ...payload }).catch(() => {});
      }
      if (panelMode === "window") {
        window.close();
      }
    };

    if (browser.sidebarAction && browser.sidebarAction.open) {
      browser.sidebarAction.open().then(finalize).catch(finalize);
    } else {
      finalize();
    }
    return;
  }

  const payload = {
    targetMode,
    fromMode: panelMode,
    tabId: boundTabId,
    fromWindowId: currentWindowId,
    handoff
  };

  if (panelMode === "sidebar") {
    if (bg && typeof bg.switchPanelMode === "function") {
      bg.switchPanelMode(payload).catch(() => {});
    } else {
      browser.runtime.sendMessage({ type: "SWITCH_PANEL_MODE", ...payload }).catch(() => {});
    }
    if (browser.sidebarAction && browser.sidebarAction.close) {
      browser.sidebarAction.close().catch(() => {});
    }
    return;
  }

  const reqPromise =
    bg && typeof bg.switchPanelMode === "function"
      ? bg.switchPanelMode(payload)
      : browser.runtime.sendMessage({ type: "SWITCH_PANEL_MODE", ...payload });

  reqPromise
    .then((res) => {
      if (!res || !res.ok) {
        setStatus((res && res.error) || t("switchModeFailed"), "error");
        return;
      }
      if (targetMode.startsWith("dock:") && panelMode === "dock") {
        panelEdge = targetMode.split(":")[1] || "right";
        updateDockMenuState();
        return;
      }
      if (panelMode === "window") {
        window.close();
      }
    })
    .catch((err) => {
      setStatus(String(err), "error");
    });
}

async function init() {
  bindEvents();

  const winPromise =
    panelMode === "window" && browser.windows && browser.windows.getCurrent
      ? browser.windows
          .getCurrent()
          .then((win) => {
            currentWindowId = win && typeof win.id === "number" ? win.id : null;
          })
          .catch(() => {
            currentWindowId = null;
          })
      : Promise.resolve();

  const bootstrapPromise = browser.runtime
    .sendMessage({ type: "GET_HOST_BOOTSTRAP", force: false })
    .catch(() => null);

  const handoffPromise = browser.runtime
    .sendMessage({ type: "CONSUME_HANDOFF" })
    .catch(() => null);

  const [, bootstrapResp, , handoffResp] = await Promise.all([
    loadSettings(),
    bootstrapPromise,
    winPromise,
    handoffPromise
  ]);

  await applyHostBootstrap(bootstrapResp);

  if (handoffResp && handoffResp.ok && handoffResp.handoff) {
    applyHandoffState(handoffResp.handoff);
    syncDockSnapshotNow();
    return;
  }

  await refreshActiveContext(true, initialTabId);
  syncDockSnapshotNow();
}

init();
