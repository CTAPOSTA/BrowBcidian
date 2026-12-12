const NATIVE_HOST_NAME = "obsidian_yt_notes";
let pendingHandoff = null;
let activeDockTabId = null;
let activeWindowId = null;
let preferredPanelMode = "sidebar";
let cachedHostBootstrap = null;
let currentLanguage = "ru";
const dockSessions = new Map();

const BG_I18N = {
  ru: {
    tabNotYouTube: "Вкладка не является YouTube",
    tabNotFound: "Вкладка не найдена",
    cannotDockInternal: "Нельзя закрепить на служебной странице браузера. Выберите «Отдельное окно».",
    unknownMode: "Неизвестный режим отображения"
  },
  en: {
    tabNotYouTube: "Active tab is not YouTube",
    tabNotFound: "Tab not found",
    cannotDockInternal: "Cannot dock on a browser internal page. Choose Separate window.",
    unknownMode: "Unknown display mode"
  },
  es: {
    tabNotYouTube: "La pestaña no es YouTube",
    tabNotFound: "Pestaña no encontrada",
    cannotDockInternal: "No se puede acoplar en una página interna del navegador. Elige Ventana separada.",
    unknownMode: "Modo de visualización desconocido"
  }
};

function bgT(key) {
  const dict = BG_I18N[currentLanguage] || BG_I18N.ru;
  return dict[key] || BG_I18N.ru[key] || key;
}

async function getHostBootstrap(force = false) {
  if (!force && cachedHostBootstrap && cachedHostBootstrap.ok) {
    return cachedHostBootstrap;
  }
  try {
    const resp = await browser.runtime.sendNativeMessage(NATIVE_HOST_NAME, {
      action: "ping",
      include_vaults: true
    });
    if (resp && resp.ok) {
      cachedHostBootstrap = resp;
    }
    return resp;
  } catch (err) {
    return {
      ok: false,
      nativeError: true,
      error: err && err.message ? err.message : String(err)
    };
  }
}

getHostBootstrap(false).catch(() => {});

browser.storage.local
  .get(["savedPanelMode", "settings"])
  .then((stored) => {
    if (stored && typeof stored.savedPanelMode === "string" && stored.savedPanelMode) {
      preferredPanelMode = stored.savedPanelMode;
    }
    if (stored && stored.settings && BG_I18N[stored.settings.language]) {
      currentLanguage = stored.settings.language;
    }
  })
  .catch(() => {});

if (browser.storage && browser.storage.onChanged) {
  browser.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local" || !changes.settings || !changes.settings.newValue) return;
    const nextLang = changes.settings.newValue.language;
    if (nextLang && BG_I18N[nextLang]) {
      currentLanguage = nextLang;
    }
  });
}

function rememberPanelMode(mode) {
  if (!mode) return;
  preferredPanelMode = mode;
  browser.storage.local.set({ savedPanelMode: mode }).catch(() => {});
}

browser.runtime.onInstalled.addListener((details) => {
  if (details && details.reason === "install") {
    browser.tabs.create({ url: browser.runtime.getURL("guide/guide.html") }).catch(() => {});
  }
});

browser.browserAction.onClicked.addListener(() => {
  if (typeof activeWindowId === "number") {
    const winId = activeWindowId;
    activeWindowId = null;
    browser.windows.remove(winId).catch(() => {});
    return;
  }
  if (typeof activeDockTabId === "number") {
    hideDock(activeDockTabId);
    return;
  }
  if (preferredPanelMode && preferredPanelMode !== "sidebar") {
    switchPanelMode({
      targetMode: preferredPanelMode,
      fromMode: "closed",
      tabId: null,
      remember: false
    });
    return;
  }
  browser.sidebarAction.toggle();
});

browser.windows.onRemoved.addListener((winId) => {
  if (winId === activeWindowId) {
    activeWindowId = null;
  }
});

browser.tabs.onRemoved.addListener((tabId) => {
  dockSessions.delete(tabId);
  if (tabId === activeDockTabId) {
    activeDockTabId = null;
  }
});

browser.tabs.onUpdated.addListener((tabId, changeInfo) => {
  const session = dockSessions.get(tabId);
  if (!session) return;

  if (changeInfo.status === "loading") {
    session.pendingReload = true;
    session.mounted = false;
    return;
  }

  if (changeInfo.status !== "complete") return;
  if (!session.visible) {
    session.pendingReload = false;
    return;
  }
  if (!session.pendingReload && session.mounted) return;
  if (session.reloading) return;

  session.reloading = true;
  session.pendingReload = false;

  browser.tabs
    .sendMessage(tabId, { type: "DOCK_PING" })
    .then((res) => {
      const latest = dockSessions.get(tabId);
      if (!latest || !latest.visible) return;
      if (res && res.ok && res.alive) {
        activeDockTabId = tabId;
        latest.mounted = true;
        return;
      }
      throw new Error("dock not alive");
    })
    .catch(() => {
      const latest = dockSessions.get(tabId);
      if (!latest || !latest.visible) return;
      if (latest.handoff) {
        setHandoff(latest.handoff);
      }
      return browser.tabs
        .executeScript(tabId, { file: "dock.js" })
        .then(() => {
          const current = dockSessions.get(tabId);
          if (!current || !current.visible) return;
          return browser.tabs
            .sendMessage(tabId, {
              type: "DOCK_MOUNT",
              edge: current.edge,
              tabId: current.boundTabId
            })
            .then(() => {
              const finalSession = dockSessions.get(tabId);
              if (!finalSession || !finalSession.visible) {
                return browser.tabs.sendMessage(tabId, { type: "DOCK_HIDE" }).catch(() => {});
              }
              activeDockTabId = tabId;
              finalSession.mounted = true;
              finalSession.visible = true;
            });
        })
        .catch(() => {
          dockSessions.delete(tabId);
        });
    })
    .finally(() => {
      const latest = dockSessions.get(tabId);
      if (latest) {
        latest.reloading = false;
      }
    });
});

function isYouTubeUrl(url) {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.hostname === "www.youtube.com" ||
      parsed.hostname === "youtube.com" ||
      parsed.hostname === "m.youtube.com" ||
      parsed.hostname === "music.youtube.com"
    );
  } catch (_err) {
    return false;
  }
}

async function resolveTargetTab(targetTabId) {
  if (typeof targetTabId === "number") {
    try {
      const tab = await browser.tabs.get(targetTabId);
      if (tab) return tab;
    } catch (_err) {
      // Tab may have been closed; fall back to current active tab.
    }
  }
  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  return tabs[0] || null;
}

async function getActiveTabInfo(targetTabId) {
  const tab = await resolveTargetTab(targetTabId);
  if (!tab) {
    return {
      isYouTube: false,
      isYouTubeVideo: false,
      videoId: "",
      title: "",
      channel: "",
      url: "",
      currentTime: 0,
      duration: 0,
      paused: true
    };
  }

  if (isYouTubeUrl(tab.url)) {
    try {
      const info = await browser.tabs.sendMessage(tab.id, { type: "GET_VIDEO_INFO" });
      if (info) return { ...info, tabId: tab.id };
    } catch (_err) {
      try {
        await browser.tabs.executeScript(tab.id, { file: "content.js" });
        const info = await browser.tabs.sendMessage(tab.id, { type: "GET_VIDEO_INFO" });
        if (info) return { ...info, tabId: tab.id };
      } catch (_injectErr) {
        // Fallback below if script injection is blocked on special page.
      }
    }
  }

  return {
    tabId: tab.id,
    isYouTube: isYouTubeUrl(tab.url),
    isYouTubeVideo: false,
    videoId: "",
    title: (tab.title || "").replace(/\s*-\s*YouTube\s*$/i, "").trim(),
    channel: "",
    url: tab.url || "",
    currentTime: 0,
    duration: 0,
    paused: true
  };
}

async function sendTabVideoCommand(payload, targetTabId) {
  const tab = await resolveTargetTab(targetTabId);
  if (!tab || !isYouTubeUrl(tab.url)) {
    return { ok: false, error: bgT("tabNotYouTube") };
  }
  try {
    return await browser.tabs.sendMessage(tab.id, payload);
  } catch (_err) {
    try {
      await browser.tabs.executeScript(tab.id, { file: "content.js" });
      return await browser.tabs.sendMessage(tab.id, payload);
    } catch (err) {
      return { ok: false, error: String(err) };
    }
  }
}

async function hideDock(fallbackTabId) {
  let targetId = typeof fallbackTabId === "number" ? fallbackTabId : activeDockTabId;
  if (typeof targetId !== "number") {
    const activeTab = await resolveTargetTab(null);
    targetId = activeTab ? activeTab.id : null;
  }
  if (typeof targetId === "number") {
    const session = dockSessions.get(targetId);
    if (session) {
      session.visible = false;
      session.pendingReload = false;
    }
    if (targetId === activeDockTabId) {
      activeDockTabId = null;
    }
    try {
      const res = await browser.tabs.sendMessage(targetId, { type: "DOCK_HIDE" });
      if (!res || !res.ok) {
        await unmountDock(targetId);
      }
    } catch (_err) {
      await unmountDock(targetId);
    }
  } else {
    activeDockTabId = null;
  }
}

async function unmountDock(fallbackTabId) {
  let targetId = typeof fallbackTabId === "number" ? fallbackTabId : activeDockTabId;
  if (typeof targetId !== "number") {
    const activeTab = await resolveTargetTab(null);
    targetId = activeTab ? activeTab.id : null;
  }
  if (targetId === activeDockTabId || typeof targetId !== "number") {
    activeDockTabId = null;
  }
  if (typeof targetId === "number") {
    dockSessions.delete(targetId);
    try {
      await browser.tabs.sendMessage(targetId, { type: "DOCK_UNMOUNT" });
    } catch (_err) {
      await browser.tabs
        .executeScript(targetId, {
          code: 'try { if (typeof window.__obsidianYtDockCleanup === "function") { window.__obsidianYtDockCleanup(); } } catch (_e) {} document.querySelectorAll("#obsidian-yt-dock-host, #obsidian-yt-page-squeeze").forEach((n) => n.remove());'
        })
        .catch(() => {});
    }
  }
}

function setHandoff(handoff) {
  pendingHandoff = handoff ? { ...handoff, ts: Date.now() } : null;
}

async function switchPanelMode(msg, senderTabId = null) {
  const { targetMode, fromMode, tabId, fromWindowId, handoff, remember = true } = msg;
  const dockHostTabId =
    typeof activeDockTabId === "number"
      ? activeDockTabId
      : typeof senderTabId === "number"
      ? senderTabId
      : tabId;

  if (handoff) {
    setHandoff(handoff);
  }

  if (remember && targetMode) {
    rememberPanelMode(targetMode);
  }

  if (targetMode === "window") {
    const stored = await browser.storage.local.get("popupBounds");
    const saved = stored && stored.popupBounds ? stored.popupBounds : {};
    const createOpts = {
      url: browser.runtime.getURL(
        `sidebar/sidebar.html?mode=window${typeof tabId === "number" ? `&tabId=${tabId}` : ""}`
      ),
      type: "popup",
      width: Math.max(300, Math.round(saved.width || 390)),
      height: Math.max(360, Math.round(saved.height || 680))
    };
    if (typeof saved.left === "number" && typeof saved.top === "number") {
      createOpts.left = Math.round(saved.left);
      createOpts.top = Math.round(saved.top);
    }

    const createdWin = await browser.windows.create(createOpts);
    activeWindowId = createdWin && typeof createdWin.id === "number" ? createdWin.id : null;
    if (fromMode === "dock") {
      await unmountDock(dockHostTabId);
    }
    return { ok: true };
  }

  if (targetMode && targetMode.startsWith("dock:")) {
    const edge = targetMode.split(":")[1] || "right";
    const tab = await resolveTargetTab(null);
    if (!tab) {
      return { ok: false, error: bgT("tabNotFound") };
    }

    if (fromMode === "closed") {
      const existing = dockSessions.get(tab.id);
      if (existing && existing.mounted) {
        try {
          const res = await browser.tabs.sendMessage(tab.id, { type: "DOCK_SHOW", edge });
          if (res && res.ok) {
            activeDockTabId = tab.id;
            existing.edge = edge;
            existing.visible = true;
            return { ok: true, reused: true };
          }
        } catch (_err) {
          // Fall through to inject & mount.
        }
      }
    }

    if (fromMode === "dock" && dockHostTabId === tab.id) {
      try {
        const res = await browser.tabs.sendMessage(tab.id, { type: "DOCK_SET_EDGE", edge });
        if (res && res.ok) {
          activeDockTabId = tab.id;
          const prevSession = dockSessions.get(tab.id) || {};
          dockSessions.set(tab.id, {
            edge,
            boundTabId: typeof tabId === "number" ? tabId : prevSession.boundTabId ?? tab.id,
            handoff: handoff || prevSession.handoff || null,
            mounted: true,
            visible: true,
            pendingReload: false
          });
          return { ok: true, sameContainer: true };
        }
      } catch (_err) {
        // Fall through to inject & mount.
      }
    }

    if (fromMode === "dock" && typeof dockHostTabId === "number" && dockHostTabId !== tab.id) {
      await unmountDock(dockHostTabId);
    }

    const boundForTab = typeof tabId === "number" ? tabId : tab.id;
    try {
      await browser.tabs.executeScript(tab.id, { file: "dock.js" });
      await browser.tabs.sendMessage(tab.id, {
        type: "DOCK_MOUNT",
        edge,
        tabId: boundForTab
      });
      activeDockTabId = tab.id;
      dockSessions.set(tab.id, {
        edge,
        boundTabId: boundForTab,
        handoff: handoff || null,
        mounted: true,
        visible: true,
        pendingReload: false
      });
    } catch (_err) {
      if (fromMode === "sidebar" || fromMode === "closed") {
        // Sidebar may already be closing synchronously; fall back to separate window without overwriting preference.
        return switchPanelMode({ ...msg, targetMode: "window", remember: false }, senderTabId);
      }
      return {
        ok: false,
        error: bgT("cannotDockInternal")
      };
    }

    if (fromMode === "window" && typeof fromWindowId === "number") {
      activeWindowId = null;
      await browser.windows.remove(fromWindowId).catch(() => {});
    }
    return { ok: true };
  }

  if (targetMode === "sidebar") {
    if (fromMode === "dock") {
      await unmountDock(dockHostTabId);
    }
    if (fromMode === "window" && typeof fromWindowId === "number") {
      activeWindowId = null;
      await browser.windows.remove(fromWindowId).catch(() => {});
    }
    return { ok: true };
  }

  return { ok: false, error: bgT("unknownMode") };
}

window.setHandoff = setHandoff;
window.switchPanelMode = switchPanelMode;
window.closeActiveDock = hideDock;

browser.runtime.onMessage.addListener((message, sender) => {
  if (!message || typeof message !== "object") return undefined;

  if (message.type === "GET_HOST_BOOTSTRAP") {
    return getHostBootstrap(Boolean(message.force));
  }

  if (message.type === "NATIVE_REQUEST") {
    return browser.runtime
      .sendNativeMessage(NATIVE_HOST_NAME, message.payload)
      .catch((err) => ({
        ok: false,
        nativeError: true,
        error: err && err.message ? err.message : String(err)
      }));
  }

  if (message.type === "GET_ACTIVE_TAB_INFO") {
    return getActiveTabInfo(message.tabId);
  }

  if (message.type === "TAB_VIDEO_COMMAND") {
    return sendTabVideoCommand(message.payload, message.tabId);
  }

  if (message.type === "SET_HANDOFF") {
    setHandoff(message.handoff);
    return Promise.resolve({ ok: true });
  }

  if (message.type === "CONSUME_HANDOFF") {
    const data = pendingHandoff;
    if (data && Date.now() - data.ts < 15000) {
      pendingHandoff = null;
      return Promise.resolve({ ok: true, handoff: data });
    }
    pendingHandoff = null;
    return Promise.resolve({ ok: true, handoff: null });
  }

  if (message.type === "SWITCH_PANEL_MODE") {
    const senderTabId = sender && sender.tab ? sender.tab.id : null;
    return switchPanelMode(message, senderTabId);
  }

  if (message.type === "CLOSE_DOCK") {
    const senderTabId = sender && sender.tab ? sender.tab.id : message.tabId;
    return hideDock(senderTabId).then(() => ({ ok: true }));
  }

  if (message.type === "DOCK_HIDDEN") {
    const senderTabId = sender && sender.tab ? sender.tab.id : null;
    if (typeof senderTabId === "number") {
      const session = dockSessions.get(senderTabId);
      if (session) {
        session.visible = false;
        session.pendingReload = false;
      }
    }
    if (senderTabId === null || senderTabId === activeDockTabId) {
      activeDockTabId = null;
    }
    return Promise.resolve({ ok: true });
  }

  if (message.type === "DOCK_UNMOUNTED") {
    const senderTabId = sender && sender.tab ? sender.tab.id : null;
    if (typeof senderTabId === "number") {
      dockSessions.delete(senderTabId);
    }
    if (senderTabId === null || senderTabId === activeDockTabId) {
      activeDockTabId = null;
    }
    return Promise.resolve({ ok: true });
  }

  if (message.type === "UPDATE_DOCK_SNAPSHOT") {
    const hostId = sender && sender.tab ? sender.tab.id : activeDockTabId;
    if (typeof hostId === "number" && dockSessions.has(hostId)) {
      const session = dockSessions.get(hostId);
      session.handoff = message.handoff || null;
      if (message.handoff && typeof message.handoff.boundTabId === "number") {
        session.boundTabId = message.handoff.boundTabId;
      }
    }
    return Promise.resolve({ ok: true });
  }

  if (message.type === "OPEN_GUIDE") {
    return browser.tabs
      .create({ url: browser.runtime.getURL("guide/guide.html") })
      .then(() => ({ ok: true }))
      .catch((err) => ({ ok: false, error: String(err) }));
  }

  return undefined;
});

if (browser.commands && browser.commands.onCommand) {
  browser.commands.onCommand.addListener((command) => {
    if (command === "toggle-source-mode" || command === "insert-timestamp") {
      browser.runtime.sendMessage({ type: "EXTENSION_COMMAND", command }).catch(() => {});
    }
  });
}
