const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/main-Dwh2VsRX.js",
      "assets/i18n-DnqQ8hVZ.js",
      "assets/langurl-DaAJohq8.js",
      "assets/router-Bed9KjqP.js",
      "assets/shell-VWT1Wd1L.js",
      "assets/rolldown-runtime-DK3Fl9T5.js",
      "assets/sketch-BVFKUE40.js",
      "assets/dom-B3iil6EL.js",
      "assets/touch-KiUgAa9o.js",
      "assets/device-Cy-W0Lrf.js",
      "assets/shell-CgIFjJ9M.css",
      "assets/pass-Ch_fMtX-.js",
      "assets/pass-BHqdzxDi.css",
      "assets/track-Bq1FCsJd.js",
      "assets/logo-CI1ZjtR-.js",
      "assets/pass-BPbSD3Zj.js",
      "assets/styles-Dxaoz1hf.js",
      "assets/passui-CStgJ0nC.js",
      "assets/registry-DSgAPuQj.js",
      "assets/_skins-CisHijTP.js",
      "assets/social-Bj5jSw-j.js",
      "assets/social-C48jZP6a.css",
      "assets/langpick-DoZ1pIOG.js",
      "assets/styles-Bcmp4Ltn.js",
      "assets/main-B3WYD0Ra.css",
    ]),
) => i.map((i) => d[i]);
import { _ as e, i as t, m as n, u as r } from "./i18n-DnqQ8hVZ.js";
import { n as i } from "./langurl-DaAJohq8.js";
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var a = i(location.pathname);
(a && n(a.code, { reload: !1 }),
  await r(a ? a.code : t()),
  document.getElementById(`ssr`)?.remove(),
  await e(
    () => import(`./main-Dwh2VsRX.js`),
    __vite__mapDeps([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
      21, 22, 23, 24,
    ]),
  ));
