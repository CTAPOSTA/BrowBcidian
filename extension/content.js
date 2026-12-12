(() => {
  if (typeof window.__obsidianYtNotesCleanup === "function") {
    try {
      window.__obsidianYtNotesCleanup();
    } catch (_err) {
      // Ignore cleanup errors from invalidated context.
    }
  }

  function extractVideoId(urlString) {
    try {
      const url = new URL(urlString);
      if (url.pathname === "/watch") {
        return url.searchParams.get("v") || "";
      }
      const shortMatch = url.pathname.match(/^\/(?:shorts|live|embed)\/([A-Za-z0-9_-]{6,})/);
      if (shortMatch) {
        return shortMatch[1];
      }
    } catch (_err) {
      return "";
    }
    return "";
  }

  function cleanTitle(raw) {
    return (raw || "")
      .replace(/^\(\d+\)\s*/, "")
      .replace(/\s*-\s*YouTube\s*$/i, "")
      .trim();
  }

  function getTitle(videoId) {
    if (!videoId) {
      return cleanTitle(document.title);
    }
    const selectors = [
      "ytd-watch-metadata h1 yt-formatted-string",
      "h1.ytd-watch-metadata yt-formatted-string",
      "#title h1 yt-formatted-string",
      "ytd-reel-video-renderer[is-active] h2.title",
      "meta[property='og:title']"
    ];
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (!el) continue;
      const text = sel.startsWith("meta") ? el.getAttribute("content") : el.textContent;
      if (text && text.trim()) {
        return cleanTitle(text);
      }
    }
    return cleanTitle(document.title);
  }

  function getChannel() {
    const selectors = [
      "ytd-watch-metadata #owner #channel-name yt-formatted-string a",
      "ytd-watch-metadata #channel-name a",
      "#upload-info #channel-name a",
      "ytd-video-owner-renderer #channel-name a",
      "span[itemprop='author'] link[itemprop='name']"
    ];
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (!el) continue;
      const text = sel.includes("link[") ? el.getAttribute("content") : el.textContent;
      if (text && text.trim()) {
        return text.trim();
      }
    }
    return "";
  }

  function getVideoElement() {
    return (
      document.querySelector("video.html5-main-video") ||
      document.querySelector("video")
    );
  }

  function collectVideoInfo() {
    const videoId = extractVideoId(window.location.href);
    const videoEl = getVideoElement();
    const currentTime =
      videoEl && Number.isFinite(videoEl.currentTime)
        ? Math.floor(videoEl.currentTime)
        : 0;
    const duration =
      videoEl && Number.isFinite(videoEl.duration)
        ? Math.floor(videoEl.duration)
        : 0;

    const canonicalUrl = videoId
      ? `https://www.youtube.com/watch?v=${videoId}`
      : window.location.href;

    return {
      isYouTube: true,
      isYouTubeVideo: Boolean(videoId),
      videoId,
      title: getTitle(videoId),
      channel: getChannel(),
      url: canonicalUrl,
      currentTime,
      duration,
      paused: videoEl ? Boolean(videoEl.paused) : true
    };
  }

  let wakeJitter = 0;
  let wakeHideTimer = null;

  function wakeYouTubeTimeline(videoEl) {
    const playerEl =
      (videoEl && videoEl.closest && videoEl.closest(".html5-video-player")) ||
      document.getElementById("movie_player");
    if (!playerEl) return;

    clearTimeout(wakeHideTimer);
    playerEl.classList.remove("ytp-autohide", "ytp-autohide-active");

    const rect = playerEl.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      wakeJitter = (wakeJitter + 1) % 6;
      const clientX = Math.round(rect.left + rect.width * 0.5 + (wakeJitter - 3));
      const clientY = Math.round(rect.bottom - 24);
      playerEl.dispatchEvent(
        new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          view: window,
          clientX,
          clientY
        })
      );
    }

    wakeHideTimer = setTimeout(() => {
      if (videoEl && !videoEl.paused && !playerEl.matches(":hover")) {
        playerEl.classList.add("ytp-autohide");
      }
    }, 2600);
  }

  function onMessage(message) {
    if (!message || typeof message !== "object") return undefined;

    if (message.type === "GET_VIDEO_INFO") {
      return Promise.resolve(collectVideoInfo());
    }

    if (message.type === "TOGGLE_PAUSE") {
      const videoEl = getVideoElement();
      if (!videoEl) {
        return Promise.resolve({ ok: false, error: "Видеоплеер не найден" });
      }
      if (typeof message.pause === "boolean") {
        if (message.pause && !videoEl.paused) videoEl.pause();
        if (!message.pause && videoEl.paused) videoEl.play();
      } else if (videoEl.paused) {
        videoEl.play();
      } else {
        videoEl.pause();
      }
      wakeYouTubeTimeline(videoEl);
      return Promise.resolve({ ok: true, paused: videoEl.paused });
    }

    if (message.type === "SEEK_TO" && typeof message.seconds === "number") {
      const videoEl = getVideoElement();
      if (videoEl) {
        videoEl.currentTime = Math.max(0, message.seconds);
        wakeYouTubeTimeline(videoEl);
        return Promise.resolve({ ok: true });
      }
      return Promise.resolve({ ok: false });
    }

    if (message.type === "PLAYER_ACTION") {
      const videoEl = getVideoElement();
      if (!videoEl) {
        return Promise.resolve({ ok: false, error: "Видеоплеер не найден" });
      }
      const action = message.action;
      if (action === "toggle_pause") {
        if (videoEl.paused) videoEl.play();
        else videoEl.pause();
        wakeYouTubeTimeline(videoEl);
        return Promise.resolve({ ok: true, paused: videoEl.paused });
      }
      if (action === "seek_delta" && typeof message.delta === "number") {
        const dur = Number.isFinite(videoEl.duration) ? videoEl.duration : Infinity;
        videoEl.currentTime = Math.max(0, Math.min(dur, videoEl.currentTime + message.delta));
        wakeYouTubeTimeline(videoEl);
        return Promise.resolve({ ok: true, currentTime: videoEl.currentTime });
      }
      if (action === "seek_percent" && typeof message.percent === "number") {
        if (Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
          videoEl.currentTime = Math.max(0, Math.min(videoEl.duration, videoEl.duration * message.percent));
        }
        wakeYouTubeTimeline(videoEl);
        return Promise.resolve({ ok: true });
      }
      if (action === "volume_delta" && typeof message.delta === "number") {
        videoEl.muted = false;
        videoEl.volume = Math.max(0, Math.min(1, videoEl.volume + message.delta));
        wakeYouTubeTimeline(videoEl);
        return Promise.resolve({ ok: true, volume: videoEl.volume });
      }
      if (action === "toggle_mute") {
        videoEl.muted = !videoEl.muted;
        wakeYouTubeTimeline(videoEl);
        return Promise.resolve({ ok: true, muted: videoEl.muted });
      }
      if (action === "speed_delta" && typeof message.delta === "number") {
        videoEl.playbackRate = Math.max(0.25, Math.min(4, +(videoEl.playbackRate + message.delta).toFixed(2)));
        wakeYouTubeTimeline(videoEl);
        return Promise.resolve({ ok: true, playbackRate: videoEl.playbackRate });
      }
      if (action === "toggle_subtitles") {
        const btn = document.querySelector(".ytp-subtitles-button");
        if (btn) btn.click();
        wakeYouTubeTimeline(videoEl);
        return Promise.resolve({ ok: Boolean(btn) });
      }
      return Promise.resolve({ ok: false });
    }

    return undefined;
  }

  browser.runtime.onMessage.addListener(onMessage);

  window.__obsidianYtNotesCleanup = () => {
    clearTimeout(wakeHideTimer);
    try {
      browser.runtime.onMessage.removeListener(onMessage);
    } catch (_err) {
      // Ignore if context invalidated.
    }
  };
})();
