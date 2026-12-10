// Device detection utilities.
// Determines whether the browser is running on a desktop or mobile device,
// and detects touch-only and WebGL renderer info.

let isDesktopCached = null;

/**
 * Checks if a CSS media query matches.
 * Safely wraps window.matchMedia.
 * @param {string} query - e.g. "(pointer: coarse)"
 * @returns {boolean}
 */
function mediaQueryMatches(query) {
  try {
    return typeof matchMedia === `function` && matchMedia(query).matches;
  } catch {
    return false;
  }
}

/**
 * True if the device only has a coarse pointer (touch) and no fine pointer (mouse/pen).
 * @returns {boolean}
 */
function isTouchOnlyDevice() {
  return mediaQueryMatches(`(pointer: coarse)`) && !mediaQueryMatches(`(any-pointer: fine)`);
}

/**
 * Detects whether the current device is a desktop computer.
 * Uses user agent, max touch points, and WebGL renderer hints.
 * Result is cached after first call.
 * @returns {boolean} true for desktop, false for mobile/tablet.
 */
function isDesktop() {
  if (isDesktopCached != null) {
    return isDesktopCached;
  }

  try {
    const userAgent = navigator.userAgent || ``;
    const maxTouchPoints = navigator.maxTouchPoints || 0;

    if (/iPhone|iPad|iPod|Android|Mobi/i.test(userAgent)) {
      // Explicit mobile platforms.
      isDesktopCached = false;
    } else if (/Macintosh/.test(userAgent)) {
      // macOS: desktop unless it has many touch points (iPad in desktop mode).
      isDesktopCached = !(maxTouchPoints > 1);
    } else if (/Windows NT|CrOS/.test(userAgent)) {
      // Windows / ChromeOS: treat as desktop.
      isDesktopCached = true;
    } else if (/Linux|X11/.test(userAgent)) {
      // Linux: desktop unless touch-only or a mobile GPU renderer.
      const renderer = getWebGlRenderer();
      isDesktopCached = !(
        isTouchOnlyDevice() ||
        (maxTouchPoints > 0 &&
          /Mali|Adreno|PowerVR|Immortalis|Xclipse/i.test(renderer))
      );
    } else {
      // Unknown: default to not touch-only.
      isDesktopCached = !isTouchOnlyDevice();
    }
  } catch {
    isDesktopCached = true;
  }

  return isDesktopCached;
}

/**
 * Gets the WebGL renderer string (GPU name) for device hinting.
 * @returns {string} Renderer name, or empty string if unavailable.
 */
function getWebGlRenderer() {
  try {
    const canvas = document.createElement(`canvas`);
    const gl =
      canvas.getContext(`webgl2`) || canvas.getContext(`webgl`);

    if (!gl) {
      return ``;
    }

    const debugInfo = gl.getExtension(`WEBGL_debug_renderer_info`);
    const renderer = String(
      (debugInfo &&
        gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)) ||
        gl.getParameter(gl.RENDERER) ||
        ``
    );

    const loseContext = gl.getExtension(`WEBGL_lose_context`);
    if (loseContext) {
      loseContext.loseContext();
    }

    return renderer;
  } catch {
    return ``;
  }
}

export { isDesktop as isDesktop, isTouchOnlyDevice as isTouchOnlyDevice };
