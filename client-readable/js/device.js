var e = null,
  t = (e) => {
    try {
      return typeof matchMedia == `function` && matchMedia(e).matches;
    } catch {
      return !1;
    }
  },
  n = () => t(`(pointer: coarse)`) && !t(`(any-pointer: fine)`);
function r() {
  if (e != null) return e;
  try {
    let t = navigator.userAgent || ``,
      r = navigator.maxTouchPoints || 0;
    e = /iPhone|iPad|iPod|Android|Mobi/i.test(t)
      ? !1
      : /Macintosh/.test(t)
        ? !(r > 1)
        : /Windows NT|CrOS/.test(t)
          ? !0
          : /Linux|X11/.test(t)
            ? !(
                n() ||
                (r > 0 && /Mali|Adreno|PowerVR|Immortalis|Xclipse/i.test(i()))
              )
            : !n();
  } catch {
    e = !0;
  }
  return e;
}
function i() {
  try {
    let e =
      document.createElement(`canvas`).getContext(`webgl2`) ||
      document.createElement(`canvas`).getContext(`webgl`);
    if (!e) return ``;
    let t = e.getExtension(`WEBGL_debug_renderer_info`),
      n = String(
        (t && e.getParameter(t.UNMASKED_RENDERER_WEBGL)) ||
          e.getParameter(e.RENDERER) ||
          ``,
      ),
      r = e.getExtension(`WEBGL_lose_context`);
    return (r && r.loseContext(), n);
  } catch {
    return ``;
  }
}
export { r as n, n as t };
