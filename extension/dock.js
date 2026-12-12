(() => {
  if (typeof window.__obsidianYtDockCleanup === "function") {
    try {
      window.__obsidianYtDockCleanup();
    } catch (_err) {
      // Ignore cleanup errors from an invalidated extension context.
    }
  }

  const HOST_ID = "obsidian-yt-dock-host";
  const SQUEEZE_STYLE_ID = "obsidian-yt-page-squeeze";
  document.querySelectorAll(`#${HOST_ID}, #${SQUEEZE_STYLE_ID}`).forEach((el) => el.remove());
  const EXTENSION_ORIGIN = new URL(browser.runtime.getURL("")).origin;
  const DEFAULT_SIZES = {
    left: 360,
    right: 360,
    top: 290,
    bottom: 290
  };

  let currentEdge = "right";
  let sizes = { ...DEFAULT_SIZES };
  let hostEl = null;
  let boxEl = null;
  let iframeEl = null;
  let resizing = false;

  function applyPageSqueeze(edge, size) {
    let styleEl = document.getElementById(SQUEEZE_STYLE_ID);
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = SQUEEZE_STYLE_ID;
      (document.head || document.documentElement).appendChild(styleEl);
    }

    if (edge === "right") {
      styleEl.textContent = `
        html {
          box-sizing: border-box !important;
          width: calc(100vw - ${size}px) !important;
          max-width: calc(100vw - ${size}px) !important;
          margin-right: ${size}px !important;
          margin-left: 0 !important;
          overflow-x: auto !important;
        }
        body {
          max-width: 100% !important;
        }
        ytd-app, ytd-masthead, #masthead-container {
          width: calc(100vw - ${size}px) !important;
          max-width: calc(100vw - ${size}px) !important;
        }
      `;
    } else if (edge === "left") {
      styleEl.textContent = `
        html {
          box-sizing: border-box !important;
          width: calc(100vw - ${size}px) !important;
          max-width: calc(100vw - ${size}px) !important;
          margin-left: ${size}px !important;
          margin-right: 0 !important;
          overflow-x: auto !important;
        }
        body {
          max-width: 100% !important;
        }
        ytd-app, ytd-masthead, #masthead-container {
          left: ${size}px !important;
          width: calc(100vw - ${size}px) !important;
          max-width: calc(100vw - ${size}px) !important;
        }
      `;
    } else if (edge === "top") {
      styleEl.textContent = `
        html {
          margin-top: ${size}px !important;
        }
        ytd-masthead, #masthead-container {
          top: ${size}px !important;
        }
      `;
    } else if (edge === "bottom") {
      styleEl.textContent = `
        html {
          padding-bottom: ${size}px !important;
        }
      `;
    }
  }

  function removePageSqueeze() {
    const styleEl = document.getElementById(SQUEEZE_STYLE_ID);
    if (styleEl && styleEl.parentNode) {
      styleEl.parentNode.removeChild(styleEl);
    }
  }

  let resizeDispatchTimer = null;

  let squeezeFrame = null;

  function schedulePageSqueeze(edge, size) {
    if (squeezeFrame) cancelAnimationFrame(squeezeFrame);
    squeezeFrame = requestAnimationFrame(() => {
      squeezeFrame = null;
      applyPageSqueeze(edge, size);
    });
  }

  function scheduleRemoveSqueeze() {
    if (squeezeFrame) cancelAnimationFrame(squeezeFrame);
    squeezeFrame = requestAnimationFrame(() => {
      squeezeFrame = null;
      removePageSqueeze();
    });
  }

  function triggerPageResize() {
    clearTimeout(resizeDispatchTimer);
    resizeDispatchTimer = setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 30);
  }

  function clampSize(edge, val) {
    if (edge === "left" || edge === "right") {
      return Math.max(270, Math.min(Math.round(val), Math.min(760, window.innerWidth - 120)));
    }
    return Math.max(190, Math.min(Math.round(val), Math.min(620, window.innerHeight - 120)));
  }

  function applyEdgeLayout(edge, deferSqueeze = false) {
    if (!boxEl) return;
    currentEdge = edge;
    boxEl.setAttribute("data-edge", edge);

    const size = clampSize(edge, sizes[edge] || DEFAULT_SIZES[edge]);
    boxEl.style.width = "";
    boxEl.style.height = "";
    boxEl.style.top = "";
    boxEl.style.right = "";
    boxEl.style.bottom = "";
    boxEl.style.left = "";

    if (edge === "left") {
      boxEl.style.top = "0";
      boxEl.style.bottom = "0";
      boxEl.style.left = "0";
      boxEl.style.width = `${size}px`;
    } else if (edge === "right") {
      boxEl.style.top = "0";
      boxEl.style.bottom = "0";
      boxEl.style.right = "0";
      boxEl.style.width = `${size}px`;
    } else if (edge === "top") {
      boxEl.style.top = "0";
      boxEl.style.left = "0";
      boxEl.style.right = "0";
      boxEl.style.height = `${size}px`;
    } else if (edge === "bottom") {
      boxEl.style.bottom = "0";
      boxEl.style.left = "0";
      boxEl.style.right = "0";
      boxEl.style.height = `${size}px`;
    }

    if (deferSqueeze) {
      schedulePageSqueeze(edge, size);
    } else {
      applyPageSqueeze(edge, size);
    }
  }

  function ensureMounted(edge, tabId) {
    if (hostEl && document.documentElement.contains(hostEl)) {
      showDock(edge);
      return;
    }

    hostEl = document.createElement("div");
    hostEl.id = HOST_ID;
    hostEl.style.all = "initial";
    hostEl.style.position = "fixed";
    hostEl.style.zIndex = "2147483647";
    hostEl.style.pointerEvents = "none";

    const shadow = hostEl.attachShadow({ mode: "open" });

    const style = document.createElement("style");
    style.textContent = `
      .dock-box {
        position: fixed;
        z-index: 2147483647;
        background: #1e1e1e;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
        pointer-events: auto;
        display: flex;
        overscroll-behavior: contain;
      }
      .dock-box[data-edge="left"] {
        border-right: 1px solid #36363c;
      }
      .dock-box[data-edge="right"] {
        border-left: 1px solid #36363c;
      }
      .dock-box[data-edge="top"] {
        border-bottom: 1px solid #36363c;
      }
      .dock-box[data-edge="bottom"] {
        border-top: 1px solid #36363c;
      }
      .dock-frame {
        width: 100%;
        height: 100%;
        border: none;
        display: block;
        background: #1e1e1e;
        overscroll-behavior: contain;
      }
      .resizer {
        position: absolute;
        z-index: 5;
        background: transparent;
        transition: background-color 0.15s ease;
      }
      .resizer:hover,
      .resizer.active {
        background: rgba(168, 130, 255, 0.45);
      }
      .dock-box[data-edge="left"] .resizer {
        top: 0;
        right: -3px;
        bottom: 0;
        width: 6px;
        cursor: ew-resize;
      }
      .dock-box[data-edge="right"] .resizer {
        top: 0;
        left: -3px;
        bottom: 0;
        width: 6px;
        cursor: ew-resize;
      }
      .dock-box[data-edge="top"] .resizer {
        left: 0;
        right: 0;
        bottom: -3px;
        height: 6px;
        cursor: ns-resize;
      }
      .dock-box[data-edge="bottom"] .resizer {
        left: 0;
        right: 0;
        top: -3px;
        height: 6px;
        cursor: ns-resize;
      }
    `;

    boxEl = document.createElement("div");
    boxEl.className = "dock-box";

    iframeEl = document.createElement("iframe");
    iframeEl.className = "dock-frame";
    const params = new URLSearchParams({
      mode: "dock",
      edge
    });
    if (typeof tabId === "number") {
      params.set("tabId", String(tabId));
    }
    iframeEl.src = browser.runtime.getURL(`sidebar/sidebar.html?${params.toString()}`);

    const resizer = document.createElement("div");
    resizer.className = "resizer";

    resizer.addEventListener("mousedown", (ev) => {
      ev.preventDefault();
      resizing = true;
      resizer.classList.add("active");
      iframeEl.style.pointerEvents = "none";

      const onMove = (moveEv) => {
        if (!resizing) return;
        let nextSize = sizes[currentEdge];
        if (currentEdge === "left") {
          nextSize = moveEv.clientX;
        } else if (currentEdge === "right") {
          nextSize = window.innerWidth - moveEv.clientX;
        } else if (currentEdge === "top") {
          nextSize = moveEv.clientY;
        } else if (currentEdge === "bottom") {
          nextSize = window.innerHeight - moveEv.clientY;
        }
        sizes[currentEdge] = clampSize(currentEdge, nextSize);
        applyEdgeLayout(currentEdge);
      };

      const onUp = () => {
        if (!resizing) return;
        resizing = false;
        resizer.classList.remove("active");
        iframeEl.style.pointerEvents = "auto";
        window.removeEventListener("mousemove", onMove, true);
        window.removeEventListener("mouseup", onUp, true);
        triggerPageResize();
        browser.storage.local.set({ dockSizes: sizes }).catch(() => {});
      };

      window.addEventListener("mousemove", onMove, true);
      window.addEventListener("mouseup", onUp, true);
    });

    boxEl.appendChild(iframeEl);
    boxEl.appendChild(resizer);
    shadow.appendChild(style);
    shadow.appendChild(boxEl);
    document.documentElement.appendChild(hostEl);

    applyEdgeLayout(edge, true);
  }

  function hideDock(notifyBackground = false) {
    const alreadyHidden = !boxEl || boxEl.style.display === "none";
    if (boxEl && !alreadyHidden) {
      boxEl.style.display = "none";
    }
    if (!alreadyHidden) {
      scheduleRemoveSqueeze();
    }
    if (notifyBackground) {
      try {
        browser.runtime.sendMessage({ type: "DOCK_HIDDEN" }).catch(() => {});
      } catch (_err) {
        // Ignore if extension context reloaded.
      }
    }
  }

  function showDock(edge) {
    if (!boxEl) return;
    const nextEdge = edge || currentEdge;
    boxEl.style.display = "flex";
    applyEdgeLayout(nextEdge, true);
    if (iframeEl && iframeEl.contentWindow) {
      try {
        iframeEl.contentWindow.postMessage(
          { type: "OBSIDIAN_YT_DOCK_EDGE", edge: nextEdge },
          EXTENSION_ORIGIN
        );
      } catch (_err) {
        // Ignore if iframe is still initializing.
      }
    }
  }

  function unmount(notifyBackground = false) {
    removePageSqueeze();
    if (hostEl && hostEl.parentNode) {
      hostEl.parentNode.removeChild(hostEl);
    }
    const staleHost = document.getElementById(HOST_ID);
    if (staleHost && staleHost.parentNode) {
      staleHost.parentNode.removeChild(staleHost);
    }
    hostEl = null;
    boxEl = null;
    iframeEl = null;
    triggerPageResize();
    if (notifyBackground) {
      try {
        browser.runtime.sendMessage({ type: "DOCK_UNMOUNTED" }).catch(() => {});
      } catch (_err) {
        // Ignore if extension context reloaded.
      }
    }
  }

  function onRuntimeMessage(message) {
    if (!message || typeof message !== "object") return undefined;

    if (message.type === "DOCK_PING") {
      return Promise.resolve({
        ok: true,
        alive: Boolean(hostEl && boxEl && document.documentElement.contains(hostEl))
      });
    }

    if (message.type === "DOCK_MOUNT") {
      const edge = message.edge || "right";
      if (hostEl && boxEl && document.documentElement.contains(hostEl)) {
        showDock(edge);
        return Promise.resolve({ ok: true, reused: true });
      }
      ensureMounted(edge, message.tabId);
      browser.storage.local
        .get("dockSizes")
        .then((stored) => {
          if (stored && stored.dockSizes) {
            sizes = { ...DEFAULT_SIZES, ...stored.dockSizes };
            if (boxEl && boxEl.style.display !== "none") {
              applyEdgeLayout(currentEdge);
            }
          }
        })
        .catch(() => {});
      return Promise.resolve({ ok: true });
    }

    if (message.type === "DOCK_SHOW") {
      if (hostEl && boxEl && document.documentElement.contains(hostEl)) {
        showDock(message.edge || currentEdge);
        return Promise.resolve({ ok: true });
      }
      return Promise.resolve({ ok: false });
    }

    if (message.type === "DOCK_HIDE") {
      if (hostEl && boxEl) {
        hideDock(false);
        return Promise.resolve({ ok: true });
      }
      return Promise.resolve({ ok: false });
    }

    if (message.type === "DOCK_SET_EDGE") {
      if (hostEl && boxEl) {
        showDock(message.edge || "right");
        return Promise.resolve({ ok: true });
      }
      return Promise.resolve({ ok: false });
    }

    if (message.type === "DOCK_UNMOUNT") {
      unmount(false);
      return Promise.resolve({ ok: true });
    }

    return undefined;
  }

  function onWindowMessage(ev) {
    if (ev.origin !== EXTENSION_ORIGIN) return;
    const data = ev.data;
    if (!data || typeof data !== "object") return;
    if (data.type === "OBSIDIAN_YT_DOCK_CLOSE") {
      hideDock(true);
    }
  }

  browser.runtime.onMessage.addListener(onRuntimeMessage);
  window.addEventListener("message", onWindowMessage);

  window.__obsidianYtDockCleanup = () => {
    clearTimeout(resizeDispatchTimer);
    if (squeezeFrame) cancelAnimationFrame(squeezeFrame);
    try {
      browser.runtime.onMessage.removeListener(onRuntimeMessage);
    } catch (_err) {
      // Ignore if context invalidated.
    }
    window.removeEventListener("message", onWindowMessage);
    unmount(false);
  };
})();
