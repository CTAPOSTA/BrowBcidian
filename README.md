<p align="center">
  <img src="extension/icons/icon-128.png" width="84" alt="BrowBcidian">
</p>

# BrowBcidian

Расширение для Firefox (Manifest V2), которое позволяет вести конспекты видео с YouTube и любых веб-страниц в стиле Obsidian и записывать `.md`-файлы с изображениями напрямую в ваше хранилище Obsidian.

## Возможности

- **6 режимов расположения панели (`◫`)**: боковая панель Firefox, док-панель по краям страницы (*Слева / Справа / Сверху / Снизу* со сжатием страницы, запоминанием края и зеркальной верхней панелью слева) и отдельное окно.
- **Прямая запись в хранилище Obsidian**: локальный Python Native Messaging Host (`native-host/host.py`) сохраняет `.md`-заметки и изображения (`attachments/`) прямо на диск без открытия Obsidian.
- **Редактор как в Obsidian**:
  - **Live Preview** и **Source Mode** (`</>` / `Ctrl+E` / `Alt+E`).
  - Встроенный заголовок `.md`-файла и карточка **Свойства** (YAML frontmatter с тегами и добавлением через `+`).
  - Вставка изображений из буфера (`Ctrl+V`) или перетаскиванием с компактным превью.
  - Дерево папок и заметок хранилища (`📂`) с поиском.
- **Свои шаблоны из Obsidian**: выберите любую `.md`-заметку из хранилища в **Настройки → Записка → Шаблон заметки** (поддерживаются `{{title}}`, `{{date}}`, `{{time}}`, `{{url}}`, `{{channel}}`, `{{video_id}}`, `{{tags}}`).
- **Полноценный подбор тегов**: живой поиск по всем тегам вашего хранилища в настройках.
- **Таймкоды и управление YouTube через `Alt`**:
  - Вставка кликабельных таймкодов (`⏱` / `Ctrl+Shift+T` / `Alt+T`).
  - Управление плеером прямо из редактора, удерживая `Alt` (`Alt+Space/K`, `Alt+←/→`, `Alt+J/L`, `Alt+↑/↓`, `Alt+M`, `Alt+,/.`, `Alt+C`, `Alt+0–9`) с показом таймлайна.
- **Встроенный пошаговый онбординг (`extension/guide/guide.html`)**: открывается автоматически при первой установке (или из баннера **«Открыть гайд»**, если Native Host не подключён), поддерживает `RU / EN / ES`, скачивание автономного установщика `obsidian-yt-notes-setup.bat` в 1 клик и выбор папки хранилища через Проводник.

## Быстрый старт (Windows + Firefox)

### 1. Загрузите расширение в Firefox

1. Откройте `about:debugging#/runtime/this-firefox`.
2. Нажмите **«Загрузить временное дополнение…»** (`Load Temporary Add-on...`).
3. Выберите `extension/manifest.json`.

### 2. Подключите Native Messaging Host

**Через встроенный гайд (рекомендуется):**
- На экране подключения нажмите **«Установить скрипт»** и откройте скачанный `obsidian-yt-notes-setup.bat` (требуется установленный **Python 3**). Подключение определится автоматически.

**Либо вручную из репозитория:**
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\native-host\install_host.ps1
```
Или двойным кликом по `native-host\install_host.bat`.

> [!NOTE]
> Скрипт регистрирует хост в `HKCU:\Software\Mozilla\NativeMessagingHosts\obsidian_yt_notes` без прав администратора. Для удаления используйте `native-host\uninstall_host.ps1`.

## Горячие клавиши

| Сочетание | Действие |
|---|---|
| `Alt+Shift+O` | Открыть / закрыть боковую панель |
| `Ctrl+S` / `Alt+S` | Сохранить заметку в Obsidian |
| `Ctrl+E` / `Alt+E` | Переключить Live Preview / Source Mode |
| `Ctrl+Shift+T` / `Alt+T` | Вставить таймкод текущего момента видео |
| `Alt + Space / K / P` | Пауза / воспроизведение YouTube |
| `Alt + ← / →` | Перемотка ±5 сек (`Alt + J / L` — ±10 сек) |
| `Alt + ↑ / ↓` | Громкость ±5% (`Alt + M` — звук) |
| `Alt + , / .` | Скорость воспроизведения −0.25x / +0.25x |
| `Alt + C` / `Alt + 0–9` | Субтитры / переход на 0%–90% видео |

## Структура проекта

```text
extension/
  manifest.json       # Манифест расширения (Firefox MV2)
  background.js       # Управление режимами панели и Native Messaging
  content.js          # Метаданные YouTube и управление плеером
  dock.js             # Встроенный док-контейнер (Shadow DOM)
  sidebar/            # Интерфейс редактора, настроек и дерева хранилища
  guide/              # Пошаговый мастер настройки и встроенный payload host-payload.json
  icons/              # Иконки расширения (PNG 32–128px)
native-host/
  host.py             # Python Native Messaging Host (stdio, чтение/запись, выбор папки)
  install_host.ps1    # Регистрация Native Host в Windows (HKCU)
  install_host.bat    # Обёртка запуска install_host.ps1
  uninstall_host.ps1  # Удаление регистрации из реестра
tests/
  test_host.py        # Модульные тесты Native Host и синхронизации шаблона
```

## Проверка и тесты

```powershell
python -m unittest discover -s .\tests -v
```
