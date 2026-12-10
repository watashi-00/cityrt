import {
  a as e,
  d as t,
  f as n,
  g as r,
  h as i,
  r as a,
} from "./i18n-DnqQ8hVZ.js";
import { n as o, t as s } from "./langurl-DaAJohq8.js";
import {
  a as c,
  c as l,
  d as u,
  i as d,
  l as f,
  n as p,
  r as m,
} from "./router-Bed9KjqP.js";
import { c as h, i as g, o as _, s as v, u as y } from "./shell-VWT1Wd1L.js";
import { s as b } from "./sketch-BVFKUE40.js";
import { n as x } from "./dom-B3iil6EL.js";
import { n as S, t as C } from "./pass-Ch_fMtX-.js";
import { i as w, n as T, r as E, t as D } from "./track-Bq1FCsJd.js";
import { t as ee } from "./logo-CI1ZjtR-.js";
import { n as O } from "./pass-BPbSD3Zj.js";
import { r as k } from "./styles-Dxaoz1hf.js";
import {
  a as A,
  c as j,
  i as te,
  l as M,
  n as ne,
  o as re,
  r as ie,
  s as ae,
  t as oe,
  u as se,
} from "./passui-CStgJ0nC.js";
import { i as ce, r as le, t as ue } from "./social-Bj5jSw-j.js";
import { t as de } from "./langpick-DoZ1pIOG.js";
import { t as fe } from "./styles-Bcmp4Ltn.js";
var pe = 9e3;
function me(e) {
  let t = S();
  if (!t.length || !e) return null;
  let n = document.createElement(`div`);
  ((n.className = `mn-gal`), n.setAttribute(`aria-hidden`, `true`));
  let r = [0, 1].map(() => {
    let e = document.createElement(`img`);
    return (
      (e.alt = ``),
      (e.decoding = `async`),
      (e.draggable = !1),
      n.append(e),
      e
    );
  });
  e.prepend(n);
  let i = /[?&]shot\b/.test(location.search)
      ? 0
      : Math.floor(Math.random() * t.length),
    a = 0,
    o = 0,
    s = !0,
    c = Math.floor(Math.random() * 4);
  function l(e, i = !1) {
    let o = t[e],
      l = r[i ? 0 : 1 - a];
    ((l.src = o.url), (l.style.objectPosition = o.pos || `50% 50%`));
    let u = () => {
      s &&
        (i || r[a].classList.remove(`on`),
        (l.dataset.kb = String((c = (c + 1) % 4))),
        l.classList.remove(`kb`),
        l.offsetWidth,
        l.classList.add(`kb`, `on`),
        (a = r.indexOf(l)),
        (n.dataset.caption = o.caption || ``));
    };
    (l.decode ? l.decode() : Promise.resolve()).then(u, u);
  }
  function u() {
    (clearTimeout(o),
      s &&
        (!document.hidden &&
          !n.classList.contains(`still`) &&
          ((i = (i + 1) % t.length), t.length > 1 && l(i)),
        (o = setTimeout(u, pe))));
  }
  return (
    l(i, !0),
    (o = setTimeout(u, pe)),
    {
      el: n,
      next() {
        ((i = (i + 1) % t.length), l(i));
      },
      still(e) {
        n.classList.toggle(`still`, !!e);
      },
      stop() {
        ((s = !1), clearTimeout(o), n.remove());
      },
      get index() {
        return i;
      },
      shots: t,
    }
  );
}
var he = `cityrt.pendingLink`,
  ge = `cityrt.usedLink`,
  _e = /^[A-Za-z0-9-]{3,16}$/,
  ve = /^[A-Za-z0-9]{12}$/;
function ye(e) {
  try {
    let t = new URLSearchParams(e || ``),
      n = t.get(`room`),
      r = t.get(`gift`);
    if (n && _e.test(n)) return { room: n };
    if (r && ve.test(r)) return { gift: r.toUpperCase() };
  } catch {}
  return null;
}
var N = (e) =>
    e
      ? e.room
        ? `?room=` + encodeURIComponent(e.room)
        : `?gift=` + encodeURIComponent(e.gift)
      : ``,
  be = (e) => (e.room ? `r:` + e.room : `g:` + e.gift);
function xe(e) {
  if (e)
    try {
      localStorage.setItem(he, JSON.stringify({ ...e, at: Date.now() }));
    } catch {}
}
function Se(e) {
  if (e)
    try {
      let t = JSON.parse(localStorage.getItem(ge) || `[]`).filter(
        (t) => t !== be(e),
      );
      (t.push(be(e)), localStorage.setItem(ge, JSON.stringify(t.slice(-20))));
    } catch {}
}
function Ce(e) {
  try {
    return !!e && JSON.parse(localStorage.getItem(ge) || `[]`).includes(be(e));
  } catch {
    return !1;
  }
}
var P = (e) =>
  String(e ?? ``).replace(
    /[&<>"']/g,
    (e) =>
      ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;`, "'": `&#39;` })[
        e
      ],
  );
async function F(e, t) {
  let n =
      t === void 0
        ? { credentials: `same-origin` }
        : {
            method: `POST`,
            credentials: `same-origin`,
            headers: { "content-type": `application/json` },
            body: JSON.stringify(t),
          },
    r;
  try {
    r = await fetch(e, n);
  } catch {
    throw Error(i(`Нет связи с сервером — проверь интернет`));
  }
  let a = {};
  try {
    a = await r.json();
  } catch {}
  if (!r.ok)
    throw Object.assign(Error(a.error || i(`Ошибка {n}`, { n: r.status })), {
      status: r.status,
      data: a,
    });
  return a;
}
var we = null,
  Te = null,
  Ee = new Set(),
  I = (e = !1) => (
    (e || !we) && (we = F(`/api/me`).catch(() => ({ user: null }))),
    we
  ),
  L = () =>
    (Te ||= F(`/api/config`).catch(() => ({
      price: `$5.99`,
      monthly: `$0.50`,
      pass: { name: `Anti-Bot Pass`, plans: [] },
      providers: [],
    })));
function De(e) {
  return (Ee.add(e), () => Ee.delete(e));
}
async function R() {
  Te = null;
  let e = await I(!0);
  for (let t of Ee)
    try {
      t(e);
    } catch (e) {
      console.error(e);
    }
  return e;
}
var Oe = () => !!document.querySelector(`meta[name="cityrt-phone-play"]`),
  ke = () =>
    !Oe() &&
    (/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1));
function z() {
  let e = navigator.userAgent || ``;
  return matchMedia(`(display-mode: standalone), (display-mode: fullscreen)`)
    .matches || navigator.standalone === !0
    ? `app`
    : /Telegram|Instagram|FBAN|FBAV|FB_IAB|VKAndroidApp|vkclient|Line\/|MicroMessenger|TikTok|musical_ly|Bytedance|Snapchat|Twitter|GSA\/|; wv\)/i.test(
          e,
        ) ||
        (typeof window < `u` &&
          (window.TelegramWebviewProxy || window.TelegramWebviewProxyProto))
      ? `inapp`
      : /iPhone|iPad|iPod/i.test(e) ||
          (/Macintosh/.test(e) && navigator.maxTouchPoints > 1)
        ? `ios`
        : /Android/i.test(e)
          ? `android`
          : `desktop`;
}
var B = null,
  Ae = !1,
  je = new Set(),
  Me = () => {
    for (let e of je)
      try {
        e();
      } catch (e) {
        console.error(e);
      }
  };
if (typeof window < `u`) {
  (window.addEventListener(`beforeinstallprompt`, (e) => {
    (e.preventDefault(), (B = e), Me());
  }),
    window.addEventListener(`appinstalled`, () => {
      ((B = null), (Ae = !0), w(`app:installed`), Me());
    }));
  try {
    if (
      matchMedia(`(pointer: coarse)`).matches &&
      document.querySelector(`meta[name="cityrt-phone-play"]`)
    ) {
      let e = (e, t) =>
        document.head.append(Object.assign(document.createElement(e), t));
      (e(`link`, {
        rel: `manifest`,
        href: `/manifest.webmanifest` + N(ye(location.search)),
      }),
        e(`meta`, { name: `mobile-web-app-capable`, content: `yes` }),
        e(`meta`, { name: `apple-mobile-web-app-capable`, content: `yes` }),
        e(`meta`, { name: `apple-mobile-web-app-title`, content: `CityRT` }),
        `serviceWorker` in navigator &&
          navigator.serviceWorker
            .register(`/sw.js`, { scope: `/` })
            .catch(() => {}));
    }
    /[?&]from=qr\b/.test(location.search) && w(`app:qr`);
  } catch {}
}
var Ne = {
    get canPrompt() {
      return !!B;
    },
    get done() {
      return Ae;
    },
    on(e) {
      return (je.add(e), () => je.delete(e));
    },
    async prompt() {
      if (!B) return `none`;
      let e = B;
      B = null;
      try {
        await e.prompt();
        let t = await e.userChoice;
        return (
          w(`app:prompt:` + (t && t.outcome)),
          Me(),
          (t && t.outcome) || `dismissed`
        );
      } catch {
        return (Me(), `none`);
      }
    },
  },
  Pe = () => Oe(),
  Fe = () => {
    let e = navigator.userAgent || ``;
    if (
      !Oe() ||
      (!/iPhone|iPod/.test(e) && !(/Android/.test(e) && /Mobile/.test(e))) ||
      z() === `app`
    )
      return !1;
    try {
      return localStorage.getItem(`cityrt.inBrowser`) !== `1`;
    } catch {
      return !0;
    }
  };
function V(e = null) {
  if (ke()) {
    location.pathname !== `/` && (location.href = `/`);
    return;
  }
  if (Fe()) {
    let t = e ? ye(`?room=` + e) : null;
    (xe(t), (location.href = `/app` + N(t)));
    return;
  }
  (w(`cta:play`),
    T(),
    (location.href = `/play/` + (e ? `?room=` + encodeURIComponent(e) : ``)));
}
var Ie = (e) => (e && e.pass) || { active: !1, until: null, lifetime: !1 },
  Le = /[\p{L}\p{N}]/u,
  H = (e) =>
    e
      ? Le.test(e.name || ``)
        ? e.name
        : e.email || (e.tg ? i(`Аккаунт Telegram`) : i(`Игрок`))
      : ``,
  Re = (e) => {
    let t = Le.exec(H(e));
    return t && (Le.test((e && e.name) || ``) || (e && e.email))
      ? t[0].toUpperCase()
      : ``;
  },
  ze = (t) =>
    e(t, { day: `numeric`, month: `long`, year: `numeric` }).replace(
      /\s?г\.$/,
      ``,
    ),
  Be = (t) => e(t, { day: `numeric`, month: `long` }),
  Ve = `crt.intent`;
function U(e) {
  try {
    sessionStorage.setItem(Ve, e);
  } catch {}
}
function He() {
  let e = null;
  try {
    ((e = sessionStorage.getItem(Ve)), sessionStorage.removeItem(Ve));
  } catch {}
  return e;
}
function Ue() {
  try {
    return sessionStorage.getItem(Ve);
  } catch {
    return null;
  }
}
var We = `crt.desktop`,
  Ge = /^[A-Za-z0-9_-]{43}$/;
function Ke(e) {
  if (Ge.test(e || ``))
    try {
      sessionStorage.setItem(We, e);
    } catch {}
}
function qe() {
  try {
    let e = sessionStorage.getItem(We);
    return Ge.test(e || ``) ? e : null;
  } catch {
    return null;
  }
}
if (typeof window < `u`)
  try {
    z() === `app` &&
      document.documentElement.requestFullscreen &&
      matchMedia(`(pointer: coarse)`).matches &&
      addEventListener(
        `pointerup`,
        () => {
          document.fullscreenElement ||
            document.documentElement
              .requestFullscreen({ navigationUI: `hide` })
              .catch(() => {});
        },
        !0,
      );
  } catch {}
var Je = [
    null,
    [10, [[1, 16]]],
    [16, [[1, 28]]],
    [26, [[1, 44]]],
    [18, [[2, 32]]],
    [24, [[2, 43]]],
    [16, [[4, 27]]],
    [18, [[4, 31]]],
    [
      22,
      [
        [2, 38],
        [2, 39],
      ],
    ],
    [
      22,
      [
        [3, 36],
        [2, 37],
      ],
    ],
    [
      26,
      [
        [4, 43],
        [1, 44],
      ],
    ],
  ],
  Ye = [
    null,
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
  ],
  Xe = new Uint8Array(512),
  Ze = new Uint8Array(256);
for (let e = 0, t = 1; e < 255; e++)
  ((Xe[e] = t), (Ze[t] = e), (t <<= 1), t & 256 && (t ^= 285));
for (let e = 255; e < 512; e++) Xe[e] = Xe[e - 255];
var Qe = (e, t) => (e && t ? Xe[Ze[e] + Ze[t]] : 0);
function $e(e) {
  let t = [1];
  for (let n = 0; n < e; n++) {
    let e = Array(t.length + 1).fill(0);
    for (let r = 0; r < t.length; r++)
      ((e[r] ^= t[r]), (e[r + 1] ^= Qe(t[r], Xe[n])));
    t = e;
  }
  return t.slice(1);
}
function et(e, t) {
  let n = Array(t.length).fill(0);
  for (let r of e) {
    let e = r ^ n.shift();
    n.push(0);
    for (let r = 0; r < t.length; r++) n[r] ^= Qe(t[r], e);
  }
  return n;
}
function tt(e) {
  let t = [...new TextEncoder().encode(String(e))],
    n = 0,
    r = 0;
  for (let e = 1; e <= 10; e++) {
    let [, i] = Je[e],
      a = i.reduce((e, [t, n]) => e + t * n, 0);
    if (4 + (e < 10 ? 8 : 16) + t.length * 8 <= a * 8) {
      ((n = e), (r = a));
      break;
    }
  }
  if (!n) throw Error(`qr: the text is too long`);
  let i = [],
    a = (e, t) => {
      for (let n = t - 1; n >= 0; n--) i.push((e >>> n) & 1);
    };
  (a(4, 4), a(t.length, n < 10 ? 8 : 16));
  for (let e of t) a(e, 8);
  for (a(0, Math.min(4, r * 8 - i.length)); i.length % 8;) i.push(0);
  let o = [];
  for (let e = 0; e < i.length; e += 8)
    o.push(i.slice(e, e + 8).reduce((e, t) => (e << 1) | t, 0));
  for (let e = 0; o.length < r; e++) o.push(e % 2 ? 17 : 236);
  let [s, c] = Je[n],
    l = $e(s),
    u = [],
    d = 0;
  for (let [e, t] of c)
    for (let n = 0; n < e; n++) {
      let e = o.slice(d, d + t);
      ((d += t), u.push({ d: e, e: et(e, l) }));
    }
  let f = [],
    p = Math.max(...u.map((e) => e.d.length));
  for (let e = 0; e < p; e++) for (let t of u) e < t.d.length && f.push(t.d[e]);
  for (let e = 0; e < s; e++) for (let t of u) f.push(t.e[e]);
  let m = n * 4 + 17,
    h = Array.from({ length: m }, () => Array(m).fill(!1)),
    g = Array.from({ length: m }, () => Array(m).fill(!1)),
    _ = (e, t, n) => {
      ((h[t][e] = n), (g[t][e] = !0));
    };
  for (let e = 0; e < m; e++) (_(6, e, e % 2 == 0), _(e, 6, e % 2 == 0));
  let v = (e, t) => {
    for (let n = -4; n <= 4; n++)
      for (let r = -4; r <= 4; r++) {
        let i = e + r,
          a = t + n,
          o = Math.max(Math.abs(r), Math.abs(n));
        i >= 0 && i < m && a >= 0 && a < m && _(i, a, o !== 2 && o !== 4);
      }
  };
  (v(3, 3), v(m - 4, 3), v(3, m - 4));
  let y = Ye[n];
  for (let e of y)
    for (let t of y)
      if (!(
        (t === 6 && e === 6) ||
        (t === 6 && e === y[y.length - 1]) ||
        (t === y[y.length - 1] && e === 6)
      ))
        for (let n = -2; n <= 2; n++)
          for (let r = -2; r <= 2; r++)
            _(t + r, e + n, Math.max(Math.abs(r), Math.abs(n)) !== 1);
  let b = (e) => {
    let t = 0 | e,
      n = t;
    for (let e = 0; e < 10; e++) n = (n << 1) ^ ((n >>> 9) * 1335);
    let r = ((t << 10) | n) ^ 21522,
      i = (e) => ((r >>> e) & 1) == 1;
    for (let e = 0; e <= 5; e++) _(8, e, i(e));
    (_(8, 7, i(6)), _(8, 8, i(7)), _(7, 8, i(8)));
    for (let e = 9; e < 15; e++) _(14 - e, 8, i(e));
    for (let e = 0; e < 8; e++) _(m - 1 - e, 8, i(e));
    for (let e = 8; e < 15; e++) _(8, m - 15 + e, i(e));
    _(8, m - 8, !0);
  };
  if ((b(0), n >= 7)) {
    let e = n;
    for (let t = 0; t < 12; t++) e = (e << 1) ^ ((e >>> 11) * 7973);
    let t = (n << 12) | e;
    for (let e = 0; e < 18; e++) {
      let n = ((t >>> e) & 1) == 1,
        r = m - 11 + (e % 3),
        i = Math.floor(e / 3);
      (_(r, i, n), _(i, r, n));
    }
  }
  let x = 0;
  for (let e = m - 1; e >= 1; e -= 2) {
    e === 6 && (e = 5);
    for (let t = 0; t < m; t++)
      for (let n = 0; n < 2; n++) {
        let r = e - n,
          i = (e + 1) & 2 ? t : m - 1 - t;
        !g[i][r] &&
          x < f.length * 8 &&
          ((h[i][r] = ((f[x >>> 3] >>> (7 - (x & 7))) & 1) == 1), x++);
      }
  }
  let S = [
      (e, t) => (e + t) % 2 == 0,
      (e, t) => t % 2 == 0,
      (e) => e % 3 == 0,
      (e, t) => (e + t) % 3 == 0,
      (e, t) => (Math.floor(e / 3) + Math.floor(t / 2)) % 2 == 0,
      (e, t) => ((e * t) % 2) + ((e * t) % 3) == 0,
      (e, t) => (((e * t) % 2) + ((e * t) % 3)) % 2 == 0,
      (e, t) => (((e + t) % 2) + ((e * t) % 3)) % 2 == 0,
    ],
    C = (e) => {
      for (let t = 0; t < m; t++)
        for (let n = 0; n < m; n++)
          !g[t][n] && S[e](n, t) && (h[t][n] = !h[t][n]);
    },
    w = () => {
      let e = 0,
        t = 0;
      for (let t = 0; t < 2; t++)
        for (let n = 0; n < m; n++) {
          let r = 1;
          for (let i = 1; i <= m; i++)
            i < m && (t ? h[i][n] === h[i - 1][n] : h[n][i] === h[n][i - 1])
              ? r++
              : (r >= 5 && (e += r - 2), (r = 1));
        }
      for (let t = 0; t < m - 1; t++)
        for (let n = 0; n < m - 1; n++) {
          let r = h[t][n];
          r === h[t][n + 1] &&
            r === h[t + 1][n] &&
            r === h[t + 1][n + 1] &&
            (e += 3);
        }
      for (let e = 0; e < m; e++) for (let n = 0; n < m; n++) h[e][n] && t++;
      return e + Math.floor(Math.abs(t * 20 - m * m * 10) / (m * m)) * 10;
    },
    T = 0,
    E = 1 / 0;
  for (let e = 0; e < 8; e++) {
    (C(e), b(e));
    let t = w();
    (t < E && ((E = t), (T = e)), C(e));
  }
  return (C(T), b(T), h);
}
function nt(
  e,
  { px: t = 4, quiet: n = 4, ink: r = `#2A2320`, paper: i = `#FFFFFF` } = {},
) {
  let a = tt(e),
    o = a.length,
    s = (o + n * 2) * t,
    c = ``;
  for (let e = 0; e < o; e++)
    for (let r = 0; r < o; r++)
      a[e][r] && (c += `M${(r + n) * t} ${(e + n) * t}h${t}v${t}h-${t}z`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" shape-rendering="crispEdges" role="img"><rect width="${s}" height="${s}" fill="${i}"/><path d="${c}" fill="${r}"/></svg>`;
}
var W = (e) =>
    String(e ?? ``).replace(
      /[&<>"]/g,
      (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e],
    ),
  rt = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2.6 5.4 10.4 4.3 10.5 11.4 2.7 11.5Z M11.9 4.1 21.3 2.8 21.2 11.4 11.9 11.4Z M2.7 12.9 10.5 12.9 10.4 19.9 2.8 18.8Z M11.9 12.9 21.2 12.9 21.3 21.1 11.9 19.9Z"/></svg>`,
  it = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.9-.8-3.1-.8-1.6 0-3.1.9-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.7 2.5 3 2.4 1.2 0 1.6-.8 3.1-.8 1.4 0 1.8.8 3.1.8 1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.6-1-2.7-4.1zM14.1 5.6c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>`,
  at = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5 Q7.6 12 8.1 18.6 Q13.6 15.4 18.6 12.1 Q13.4 8.6 8 5.5Z" fill="currentColor"/></svg>`,
  ot = () => [
    {
      id: `win`,
      name: `Windows`,
      svg: rt,
      tag: ``,
      hint: i(
        `Windows может предупредить о неизвестном приложении: нажми «Подробнее», затем «Выполнить в любом случае».`,
      ),
    },
    {
      id: `mac`,
      name: `Mac M1+`,
      svg: it,
      tag: `M`,
      hint: i(
        `Первый запуск на Mac: Системные настройки → Конфиденциальность и безопасность → «Всё равно открыть».`,
      ),
    },
    {
      id: `intel`,
      name: `Mac Intel`,
      svg: it,
      tag: `Intel`,
      hint: i(
        `Первый запуск на Mac: Системные настройки → Конфиденциальность и безопасность → «Всё равно открыть».`,
      ),
    },
  ];
function st() {
  if (typeof navigator > `u`) return !1;
  let e = navigator.userAgent || ``;
  return /\bElectron\//.test(e) ||
    (navigator.maxTouchPoints > 1 && /Macintosh/.test(e))
    ? !1
    : !/Android|iPhone|iPad|iPod|Mobile/i.test(e);
}
var G;
function ct() {
  if (G !== void 0) return G;
  let e = String(
    (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      ``,
  ).toLowerCase();
  if (((G = null), e.includes(`win`))) G = `win`;
  else if (e.includes(`mac`)) {
    G = `mac`;
    try {
      let e = document.createElement(`canvas`).getContext(`webgl`),
        t = e && e.getExtension(`WEBGL_debug_renderer_info`),
        n = t ? String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)) : ``;
      /Intel|AMD|Radeon/i.test(n) &&
        !/Apple (M\d|GPU)/i.test(n) &&
        (G = `intel`);
      let r = e && e.getExtension(`WEBGL_lose_context`);
      r && r.loseContext();
    } catch {}
  }
  return G;
}
var lt = /\bCityRT\.com\/(\d+(?:\.\d+)*)/,
  ut = () =>
    (typeof navigator < `u` && (lt.exec(navigator.userAgent || ``) || [])[1]) ||
    null,
  dt = (e, t) => {
    let n = e.split(`.`).map(Number),
      r = t.split(`.`).map(Number);
    for (let e = 0; e < Math.max(n.length, r.length); e++)
      if ((n[e] || 0) !== (r[e] || 0)) return (n[e] || 0) < (r[e] || 0);
    return !1;
  },
  ft = `cityrt.app.later`,
  pt = (e) => e === `mac` || e === `intel`,
  mt = () =>
    `<span class="dl-q"><button type="button" class="dl-qb" aria-label="${W(i(`Как открыть на Mac`))}">?</button><span class="dl-tip" role="tooltip"><b>${W(i(`Mac не даёт открыть игру?`))}</b><ol><li>${W(i(`Открой «Системные настройки» → «Конфиденциальность и безопасность»`))}</li><li>${W(i(`Прокрути вниз`))}</li><li>${W(i(`Нажми «Всё равно открыть» (Open Anyway) рядом с CityRT.com`))}</li></ol></span></span>`;
function ht(e) {
  let t = e.querySelector(`.dl-q`);
  t &&
    (t.querySelector(`.dl-qb`).addEventListener(`click`, (e) => {
      (e.preventDefault(), t.classList.toggle(`open`));
    }),
    document.addEventListener(`pointerdown`, (e) => {
      t.contains(e.target) || t.classList.remove(`open`);
    }));
}
function gt(e) {
  let t = e.querySelector(`.dl-ph`);
  t &&
    (t.querySelector(`.dl-phb`).addEventListener(`click`, (e) => {
      (e.preventDefault(), t.classList.toggle(`open`));
    }),
    document.addEventListener(`pointerdown`, (e) => {
      t.contains(e.target) || t.classList.remove(`open`);
    }));
}
function _t(e, t, n) {
  let r = e.tag ? `<b class="dl-tag">${e.tag}</b>` : ``,
    a = `<span class="dl-ic dl-${e.id}">${e.svg}${r}</span>`;
  if (!t)
    return `<span class="dl-t off">${a}<span class="dl-n">${e.name}</span><span class="dl-f">${W(i(`скоро`))}</span></span>`;
  let o = Math.max(1, Math.round(t.size / 1048576));
  return `<a class="dl-t${e.id === n ? ` me` : ``}" href="${W(t.url)}" download title="${W(e.hint)}" aria-label="${W(i(`Скачать CityRT для {os}`, { os: e.name }))}">${a}<span class="dl-n">${e.name}</span><span class="dl-f">${W(i(`{n} МБ`, { n: o }))}</span>${e.id === n ? `<span class="dl-you">${W(i(`твой компьютер`))}</span>` : ``}</a>`;
}
function vt(e, t, n) {
  let r = t.app,
    a = ct(),
    o = a && t[a],
    s = ot().find((e) => e.id === a);
  if (!r || !o || !s || !dt(n, r.latest)) return;
  let c = dt(n, r.min);
  if (!c)
    try {
      if (localStorage.getItem(ft) === r.latest) return;
    } catch {}
  (e.classList.add(`dl-upd`), c && e.classList.add(`dl-must`));
  let l = i(c ? `Нужно обновить приложение` : `Вышла новая версия приложения`),
    u = i(
      c
        ? `Эта версия больше не работает: скачай новую и установи поверх`
        : `Скачай её и установи поверх этой`,
    );
  if (
    ((e.innerHTML = `<div class="dl-paper"><b class="dl-h">${W(l)}</b><span class="dl-sub">${W(u)}</span><div class="dl-row">${_t(s, o, a)}${pt(s.id) ? mt() : ``}</div></div>`),
    ht(e),
    !c)
  ) {
    let t = document.createElement(`button`);
    ((t.type = `button`),
      (t.className = `dl-web`),
      t.setAttribute(`data-nav`, ``),
      (t.innerHTML = `<span>${W(i(`Позже`))}</span>`),
      t.addEventListener(`click`, () => {
        try {
          localStorage.setItem(ft, r.latest);
        } catch {}
        e.hidden = !0;
      }),
      e.append(t));
  }
  e.hidden = !1;
}
var yt = null,
  bt = () =>
    (yt ||= fetch(`/api/downloads`, { credentials: `same-origin` })
      .then((e) => (e.ok ? e.json() : {}))
      .catch(() => ({})));
function xt({ onPlay: e } = {}) {
  let t = document.createElement(`aside`);
  ((t.className = `dl-card`),
    (t.hidden = !0),
    t.setAttribute(`aria-label`, i(`Скачать игру`)));
  let n = ut();
  return (
    (!n && !st()) ||
      bt().then((r) => {
        if (
          (!t.isConnected && !t.parentNode) ||
          !r ||
          !ot().some((e) => r[e.id])
        )
          return;
        if (n) {
          vt(t, r, n);
          return;
        }
        let a = ct(),
          o = ot()
            .map((e) => _t(e, r[e.id], a))
            .join(``);
        if (
          ((t.innerHTML = `<div class="dl-paper"><b class="dl-h">${W(i(`Скачать игру`))}</b><span class="dl-sub">${W(i(`приложение для компьютера, города те же`))}</span><div class="dl-row">${o}${r.mac || r.intel ? mt() : ``}</div></div>`),
          ht(t),
          gt(t),
          e)
        ) {
          let n = document.createElement(`button`);
          ((n.type = `button`),
            (n.className = `dl-web`),
            n.setAttribute(`data-nav`, ``),
            (n.innerHTML = `${at}<span>${W(i(`Или играй в браузере`))}</span>`),
            n.addEventListener(`click`, e),
            t.append(n));
        }
        t.hidden = !1;
      }),
    t
  );
}
l(`change`, (e) => {
  e &&
    e.id === `title` &&
    requestAnimationFrame(() => {
      let e = document.querySelector(`.mn-title-page`);
      e &&
        !e.querySelector(`.dl-card`) &&
        e.classList.contains(`ti-a`) &&
        !e.classList.contains(`st-home`) &&
        e.append(
          xt({
            onPlay: () => {
              let t = e.querySelector(`.ti-cont .go`);
              t && t.click();
            },
          }),
        );
    });
});
var St = `/assets/british-l14oh5I_.webp`,
  Ct = `/assets/cars-chooser-_Y3DWSkR.webp`,
  wt = `/assets/cars-drive-B_I0Apm6.webp`,
  Tt = `/assets/roads-drive-C9QBS5IT.webp`,
  Et = `/assets/roads-graph-BTlDrhSO.webp`,
  Dt = `/assets/roads-raised-_L4cBy_8.webp`,
  Ot = `/assets/roads-ring-DUROb9pQ.webp`,
  kt = `/assets/roads-viaduct-XUMrS1Ji.webp`,
  At = `/assets/transit-bus-DCYWZngR.webp`,
  jt = `/assets/transit-map-BjiQO-UT.webp`,
  Mt = `/assets/ui-more-DDCz7nY9.webp`,
  Nt = [
    {
      id: `british-2026-11`,
      date: `2026-11-02`,
      icon: `styles`,
      tag: i(`Стиль`),
      badges: [`Pass`],
      pics: [`british.webp`],
      title: i(`Новый стиль: Британия`),
      line: i(`Кирпичные террасы, пабы, Лондон`),
      points: [
        i(
          `Террасы из красного и жёлтого кирпича, цветные двери и ряды печных труб`,
        ),
        i(`Пабы, рынки, вокзалы, пирс с пляжными домиками`),
        i(`Лондонские ориентиры: собор с куполом и часовая башня`),
        i(`Британские машины на парковках и свои мелочи во дворах`),
      ],
      body: [
        i(
          `Тринадцатый стиль города. Улицы застраиваются кирпичными террасами с цветными дверями и печными трубами, в центре встают пабы, рынки и вокзалы, у воды пирс с пляжными домиками.`,
        ),
        i(
          `Есть и лондонские ориентиры: собор с куполом и часовая башня с крылом парламента. Стиль входит в Pass.`,
        ),
      ],
    },
    {
      id: `roads-graph-2026-10`,
      date: `2026-10-27`,
      icon: `road`,
      tag: i(`Дороги`),
      pics: [
        `roads-graph.webp`,
        `roads-ring.webp`,
        `roads-viaduct.webp`,
        `roads-raised.webp`,
        `roads-drive.webp`,
      ],
      title: i(`Новые дороги: улицы под любым углом`),
      line: i(`Кольца, эстакады, мосты, тоннели`),
      points: [
        i(`Улицы под любым углом и плавные кривые соединяются где угодно`),
        i(`Кольцевые развязки трёх размеров: мини, средняя и большая`),
        i(
          `Эстакады на опорах, мосты на любой высоте, тоннели и съезды с шоссе`,
        ),
        i(`Новая компактная панель дорог и быстрая застройка вдоль них`),
      ],
      body: [
        i(
          `Дороги теперь рисуются как на бумаге: под любым углом, по дуге, от любой точки. Новая улица сама находит, к чему примкнуть: к боку другой улицы, к её концу или к перекрёстку.`,
        ),
        i(
          `Перекрёсток можно сделать кольцом: маленьким с куполом посередине, средним или большим с островом. Машины объезжают кольцо и уступают тем, кто уже на нём.`,
        ),
        i(
          `Дорогу можно поднять: эстакада встаёт на опоры, подъёмы и съезды строятся сами. Мосты держатся на любой высоте, тоннели уходят под улицы, а шоссе получило настоящие съезды и въезды.`,
        ),
        i(
          `Панель дорог стала короче: форма, уровень, покрытие и кольцо в один ряд. Дома вдоль новых улиц встают быстрее.`,
        ),
      ],
    },
    {
      id: `ui-more-2026-10`,
      date: `2026-10-27`,
      icon: `moreTools`,
      tag: i(`Интерфейс`),
      pics: [`ui-more.webp`],
      title: i(`Меню «Ещё» в нижней панели`),
      line: i(`Районы, рельеф, слои, бедствия`),
      points: [
        i(`Районы, рельеф, слои и бедствия собраны в «Ещё» после сноса`),
        i(`Каждый пункт открывает обычную выдвижную панель`),
        i(`Горячие клавиши остались прежними`),
      ],
      body: [
        i(
          `Нижняя панель стала короче и спокойнее: редкие инструменты переехали в меню «Ещё». Оно открывается над кнопкой, а каждый пункт ведёт в привычную выдвижную панель.`,
        ),
        i(`Звук и справка переехали в альбом городов, под кнопки сохранения.`),
      ],
    },
    {
      id: `transport-2026-10`,
      date: `2026-10-26`,
      icon: `bus`,
      tag: i(`Транспорт`),
      badges: [`BETA`, `Pass`],
      pics: [`transit-bus.webp`, `transit-map.webp`],
      title: i(`Общественный транспорт`),
      line: i(`Автобусы, метро, центр управления`),
      points: [
        i(`Остановки и автобусные маршруты прямо по улицам`),
        i(`Станции и линии метро под городом`),
        i(`Центр управления: схема линий, пассажиры, расходы`),
      ],
      body: [
        i(
          `Ставь остановки, прокладывай автобусные маршруты и линии метро. Автобусы ездят в общем потоке и забирают жителей с остановок, метро идёт под городом от станции к станции.`,
        ),
        i(
          `В центре управления видно всю сеть: схему линий, сколько людей едет и во что это обходится бюджету.`,
        ),
        i(
          `Это бета-версия для владельцев Pass: мы продолжаем её дорабатывать.`,
        ),
      ],
    },
    {
      id: `cars-2026-10`,
      date: `2026-10-26`,
      icon: `car`,
      tag: i(`Машины`),
      pics: [`cars-drive.webp`, `cars-chooser.webp`],
      title: i(`Новые машины и вождение`),
      line: i(`Садись за руль и катайся по городу`),
      points: [
        i(`Новые модели машин в потоке и на парковках`),
        i(`Выбор машины и её цвета перед поездкой`),
        i(`Новая физика: машина держит дорогу, мосты и эстакады`),
      ],
      body: [
        i(
          `В городе появились новые машины: седаны, спорткары, автобусы, полиция и пожарные. Любую можно выбрать и прокатиться по своим улицам, в том числе по эстакадам, мостам и тоннелям.`,
        ),
        i(
          `Вождение стало честнее: машина держит дорогу, въезжает на подъёмы и не застревает у столбов.`,
        ),
      ],
    },
  ],
  Pt = Object.assign({
    "./art/news/british.webp": St,
    "./art/news/cars-chooser.webp": Ct,
    "./art/news/cars-drive.webp": wt,
    "./art/news/roads-drive.webp": Tt,
    "./art/news/roads-graph.webp": Et,
    "./art/news/roads-raised.webp": Dt,
    "./art/news/roads-ring.webp": Ot,
    "./art/news/roads-viaduct.webp": kt,
    "./art/news/transit-bus.webp": At,
    "./art/news/transit-map.webp": jt,
    "./art/news/ui-more.webp": Mt,
  }),
  Ft = (e) => Pt[`./art/news/` + e] || ``,
  It = `cityrt.news.seen`,
  K = null;
function Lt() {
  if (K) return K;
  K = new Set();
  try {
    let e = JSON.parse(localStorage.getItem(It) || `[]`);
    if (Array.isArray(e)) for (let t of e) K.add(String(t));
  } catch {}
  return K;
}
var Rt = (e) => !Lt().has(e.id);
function zt(e) {
  if (Rt(e)) {
    Lt().add(e.id);
    try {
      localStorage.setItem(It, JSON.stringify([...K]));
    } catch {}
    for (let t of document.querySelectorAll(
      `.nf [data-news="${e.id}"] .nf-new, .nf [data-news="${e.id}"].nf-newrow`,
    ))
      t.remove();
    for (let e of document.querySelectorAll(`.nf .nf-count`)) {
      let t = Nt.filter(Rt).length;
      t ? (e.textContent = r(t, `{n} новое|{n} новых|{n} новых`)) : e.remove();
    }
  }
}
var Bt = (t) => e(t.date + `T12:00:00`, { day: `numeric`, month: `long` }),
  Vt = () => `<i class="nf-new" title="${_(i(`Новое`))}"></i>`,
  Ht = (e) =>
    (e.badges || [])
      .map(
        (e) =>
          `<span class="nf-badge${e === `Pass` ? ` pass` : ``}">${_(e)}</span>`,
      )
      .join(``),
  Ut = (e, t = 120) =>
    `<svg class="nf-ul" viewBox="0 0 ${t} 8" preserveAspectRatio="none" aria-hidden="true"><path d="${b(2, 4, t - 2, 4.5, e, 1.1, 2.5)}"/></svg>`,
  Wt = () => {
    let e = Nt.filter(Rt).length;
    return `<div class="nf-head"><b>${_(i(`Что нового`))}</b>${e ? `<span class="nf-count">${_(r(e, `{n} новое|{n} новых|{n} новых`))}</span>` : ``}</div>${Ut(41, 150)}`;
  };
function q(e, t, n) {
  let r = document.createElement(e);
  return (t && (r.className = t), n != null && (r.innerHTML = n), r);
}
function Gt(e, t, n) {
  return (
    (e.dataset.news = t.id),
    e.setAttribute(`data-nav`, ``),
    e.addEventListener(`click`, (e) => {
      (e.preventDefault(), Yt(t, n));
    }),
    e
  );
}
function Kt(e) {
  e.innerHTML = Wt();
  let t = q(`div`, `nf-list mn-scroll`);
  (Nt.forEach((e, n) => {
    let r = Gt(
      q(
        `button`,
        `nf-acard`,
        `<span class="nf-th"><img alt="" src="${_(Ft(e.pics[0]))}" loading="lazy"></span><span class="nf-tx"><span class="nf-meta">${v(e.icon)}<span>${_(Bt(e))}</span>${Ht(e)}</span><b>${_(e.title)}</b><small>${_(e.line)}</small></span>${Rt(e) ? Vt() : ``}`,
      ),
      e,
      Nt,
    );
    ((r.type = `button`),
      r.style.setProperty(`--tilt`, (n % 2 ? 1.6 : -1.4) + `deg`),
      t.append(r));
  }),
    e.append(t, q(`i`, `nf-tape`)));
}
var J = null;
function qt() {
  if (!J) return;
  let e = J;
  ((J = null), e.classList.add(`out`), setTimeout(() => e.remove(), 180));
}
function Jt(e) {
  J &&
    (e.key === `Escape`
      ? (e.preventDefault(), e.stopImmediatePropagation(), qt())
      : e.key === `ArrowLeft` || e.key === `ArrowRight`
        ? (e.preventDefault(),
          e.stopImmediatePropagation(),
          J._step && J._step(e.key === `ArrowRight` ? 1 : -1))
        : (e.key === `ArrowUp` || e.key === `ArrowDown` || e.key === `Enter`) &&
          e.stopImmediatePropagation());
}
function Yt(e, t) {
  let n = document.querySelector(`.mn-title-page`);
  if (!n) return;
  (J && J.remove(), zt(e));
  let r = t.indexOf(e),
    a = q(`div`, `nf-full`, `<div class="nf-dim"></div>`),
    o = q(`article`, `nf-sheet mn-panel`);
  (o.setAttribute(`role`, `dialog`), o.setAttribute(`aria-label`, e.title));
  let s =
    e.pics.length > 1
      ? `<div class="nf-thumbs">${e.pics.map((e, t) => `<button type="button" class="nf-tb${t ? `` : ` on`}" data-i="${t}"><img alt="" src="${_(Ft(e))}"></button>`).join(``)}</div>`
      : ``;
  ((o.innerHTML = `<i class="mn-tape"></i><div class="nf-fl"><div class="nf-big"><img alt="" src="${_(Ft(e.pics[0]))}"></div>${s}</div><div class="nf-fr mn-scroll"><div class="nf-meta">${v(e.icon)}<span>${_(e.tag)}</span><em>${_(Bt(e))}</em>${Ht(e)}</div><h2>${_(e.title)}</h2>${Ut(9 + r, 260)}<ul>${e.points.map((e) => `<li>${v(`check`)}<span>${_(e)}</span></li>`).join(``)}</ul>${e.body.map((e) => `<p>${_(e)}</p>`).join(``)}</div><div class="nf-foot"><button type="button" class="mn-btn small nf-pv"${r > 0 ? `` : ` disabled`}>${v(`chevLeft`)}<span>${_(i(`Новее`))}</span></button><span class="nf-of">${r + 1} / ${t.length}</span><button type="button" class="mn-btn small nf-nx"${r < t.length - 1 ? `` : ` disabled`}><span>${_(i(`Раньше`))}</span>${v(`chevRight`)}</button></div><button type="button" class="mn-btn nf-x" aria-label="${_(i(`Закрыть`))}">${v(`close`)}</button>`),
    a.append(o),
    n.append(a),
    g(a));
  let c = o.querySelector(`.nf-big img`);
  for (let t of o.querySelectorAll(`.nf-tb`))
    t.addEventListener(`click`, () => {
      c.src = Ft(e.pics[+t.dataset.i]);
      for (let e of o.querySelectorAll(`.nf-tb`))
        e.classList.toggle(`on`, e === t);
    });
  let l = (e) => {
    let n = t[r + e];
    n && Yt(n, t);
  };
  ((a._step = l),
    o.querySelector(`.nf-pv`).addEventListener(`click`, () => l(-1)),
    o.querySelector(`.nf-nx`).addEventListener(`click`, () => l(1)),
    o.querySelector(`.nf-x`).addEventListener(`click`, qt),
    a.querySelector(`.nf-dim`).addEventListener(`click`, qt),
    (J = a),
    requestAnimationFrame(() =>
      o.querySelector(`.nf-x`).focus({ preventScroll: !0 }),
    ));
}
(typeof window < `u` && window.addEventListener(`keydown`, Jt, !0),
  l(`change`, (e) => {
    e &&
      e.id === `title` &&
      requestAnimationFrame(() => {
        let e = document.querySelector(`.mn-title-page`);
        e &&
          e.classList.contains(`ti-a`) &&
          !e.classList.contains(`st-home`) &&
          $t(e);
      });
  }));
var Xt = [`.dl-card`, `.nf`, `.sc-card`];
function Zt(e) {
  let t = e.querySelector(`:scope > .ti-mid`);
  t || ((t = q(`div`, `ti-mid`)), e.append(t));
  for (let n of Xt) {
    let r =
      e.querySelector(`:scope > ` + n) || t.querySelector(`:scope > ` + n);
    r && r !== t.lastElementChild && t.append(r);
  }
  return t;
}
var Qt = 150;
function $t(e) {
  if (!Nt.length || !e || e.querySelector(`.nf`)) return null;
  let t = q(`aside`, `nf nf-a nf-col mn-panel`);
  (t.setAttribute(`aria-label`, i(`Что нового`)),
    e.classList.add(`nf-on`),
    Kt(t),
    e.append(t),
    g(t));
  let n = Zt(e),
    r = () => {
      if (!t.isConnected) {
        (a.disconnect(), o.disconnect());
        return;
      }
      let e = parseFloat(getComputedStyle(n).rowGap) || 0,
        r = 0,
        i = 0;
      for (let e of n.children)
        e !== t &&
          getComputedStyle(e).display !== `none` &&
          ((r += e.offsetHeight), i++);
      let s = n.clientHeight - r - e * i;
      t.classList.toggle(`nf-gone`, s < Qt);
      let c = t.querySelector(`.nf-list`);
      c && t.classList.toggle(`nf-clip`, c.scrollHeight > c.clientHeight + 1);
    },
    a = new MutationObserver(() => {
      (Zt(e), r());
    });
  a.observe(e, { childList: !0 });
  let o = new ResizeObserver(r);
  return (o.observe(n), r(), requestAnimationFrame(r), t);
}
var en = (e, t = 150) =>
    `<svg class="mark" viewBox="0 0 ${t} 10" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="${b(2, 5, t - 2, 5.5, e, 1.3, 2.5)}"/></svg>`,
  tn = [
    {
      id: `styles`,
      title: i(`Стили`),
      icon: `styles`,
      desc: r(
        k.length,
        `{n} характер города|{n} характера города|{n} характеров города`,
      ),
    },
    {
      id: `catalog`,
      title: i(`Каталог зданий`),
      icon: `album`,
      desc: i(`больше 800 домов, парков и башен`),
    },
    {
      id: `how`,
      title: i(`Как играть`),
      icon: `keys`,
      desc: i(`первые пять минут`),
    },
    {
      id: `pass`,
      title: `Anti-Bot Pass`,
      icon: `star`,
      desc: i(`все стили, онлайн, прогулка`),
      grp: 1,
    },
    {
      id: `account`,
      title: i(`Войти`),
      icon: `heart`,
      desc: i(`Google или код на почту`),
      grp: 1,
    },
    { id: `rules`, title: i(`Правила`), icon: `help`, small: !0 },
    { id: `changes`, title: i(`Изменения`), icon: `album`, small: !0 },
    {
      id: `support`,
      title: i(`Поддержка`),
      icon: `people`,
      small: !0,
      href: s(t(), `/rules`) + `#contacts`,
    },
  ],
  nn = `(max-width: 560px), (max-height: 500px) and (pointer: coarse)`,
  Y = null;
u({
  id: `home`,
  title: `CityRT`,
  layout: `bare`,
  noBack: !0,
  group: `hidden`,
  render(e, t) {
    let n = matchMedia(nn),
      r = null,
      i = () => {
        (r && r(), e.replaceChildren(), (r = (n.matches ? cn : pn)(e, t)));
      };
    return (
      i(),
      n.addEventListener(`change`, i),
      () => {
        (n.removeEventListener(`change`, i), r && r());
      }
    );
  },
  onEscape() {
    return Y && Y.isOpen() ? (Y.close(), !0) : !1;
  },
  onKey(e) {
    if (!Y || !Y.isOpen()) return !1;
    let t = [...Y.el.querySelectorAll(`button:not([disabled]), a[href]`)];
    if (!t.length) return !1;
    let n = t.indexOf(document.activeElement);
    if (e.code === `Tab`) {
      let r =
        n < 0
          ? 0
          : e.shiftKey
            ? n === 0
              ? t.length - 1
              : -1
            : n === t.length - 1
              ? 0
              : -1;
      return r < 0 ? !1 : (t[r].focus(), !0);
    }
    if (/^Arrow(Up|Down)$/.test(e.code)) {
      let r = e.code === `ArrowDown`;
      return (
        t[n < 0 ? 0 : (n + (r ? 1 : -1) + t.length) % t.length].focus(),
        !0
      );
    }
    return !1;
  },
});
var rn = `<svg class="sk-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7.2 Q12 6.4 19.5 7 M4.5 12.1 Q12 12.6 19.5 11.9 M4.5 17 Q12 16.4 19.5 17.1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  an = tn.filter((e) => [`styles`, `catalog`, `how`].includes(e.id)),
  on = tn.filter((e) => e.small),
  sn = () => {
    let e = ie();
    return r(
      e.maps,
      `Все {styles}, {n} карта и своя комната для друзей|Все {styles}, {n} карты и своя комната для друзей|Все {styles}, {n} карт и своя комната для друзей`,
      { styles: r(e.styles, `{n} стиль|{n} стиля|{n} стилей`) },
    );
  };
function cn(e, n) {
  let r = e.closest(`.mn-root`);
  r && (r.dataset.shade = `none`);
  let o = ke(),
    s = (e) => {
      (U(e), n.go(`login`, { next: e }));
    },
    c = x(`div.st-ph${o ? `.pc` : ``}`),
    l = x(`div.st-ph-scroll`),
    u = x(`header.st-ph-top`, {
      html: `<div class="st-ph-logo">${ee({ draw: !1 })}</div>`,
    }),
    d = x(`div.st-ph-r`),
    f = de();
  if (f) {
    let e = f.querySelector(`span[lang]`);
    (e &&
      (e.classList.add(`nm`),
      e.insertAdjacentHTML(
        `afterend`,
        `<span class="cd" aria-hidden="true">${P((a[t()] || t()).toUpperCase())}</span>`,
      )),
      d.append(f));
  }
  let p = x(`button.st-ph-menu`, {
    type: `button`,
    "data-nav": ``,
    "aria-haspopup": `dialog`,
    "aria-expanded": `false`,
    "aria-controls": `st-ph-sheet`,
    html: `${rn}<span>${P(i(`Меню`))}</span>`,
  });
  (d.append(p), u.append(d));
  let m = x(`figure.st-ph-hero`, {
      html: `<img alt="${P(i(`Город в CityRT`))}" src="/og.webp" decoding="async">${o ? `<figcaption>${v(`keys`)}<span>${P(i(`Игра для ПК`))}</span></figcaption>` : ``}`,
    }),
    h =
      /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1),
    g =
      !o && h
        ? x(`div.st-ph-pcwarn`, {
            role: `note`,
            html: `<b>${P(i(`Настоятельно советуем играть с ПК/ноутбука`))}</b><div class="st-ph-pcgo"><span>${P(i(`Просто откройте сайт с ПК или ноутбука`))}</span><button type="button" class="st-ph-pccopy"><svg class="sk-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.6 13.9 14.3 9.9M7 14.6Q4.6 16.8 6.3 18.9q2.1 1.7 4.3-.7l1.8-1.9M17 9.4q2.4-2.2.7-4.3-2.1-1.7-4.3.7l-1.8 1.9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>${P(i(`Скопировать ссылку`))}</span></button></div>`,
          })
        : null;
  if (g) {
    let e = g.querySelector(`.st-ph-pccopy`),
      t = location.origin + location.pathname;
    e.addEventListener(`click`, async () => {
      let n = e.querySelector(`span`);
      try {
        (await navigator.clipboard.writeText(t),
          (n.textContent = i(`Ссылка скопирована`)));
      } catch {
        n.textContent = t.replace(/^https?:\/\//, ``);
      }
    });
  }
  let _ = x(`div.st-ph-lead`),
    y = x(`div.st-ph-acts`),
    b = x(`section.st-ph-pass.pz-ticket`, { "aria-label": `Anti-Bot Pass` }),
    S = x(`section.st-ph-soc`, { "aria-label": i(`CityRT в соцсетях`) });
  l.append(
    u,
    x(
      `main.st-ph-main`,
      {},
      m,
      x(`div.st-ph-a`, {}, g, _, y),
      x(`div.st-ph-b`, {}, b, S),
    ),
  );
  let C = x(`div.st-ph-sheet`, {
      id: `st-ph-sheet`,
      role: `dialog`,
      "aria-modal": `true`,
      "aria-labelledby": `st-ph-sheet-h`,
      inert: ``,
    }),
    w = x(`div.st-ph-sheet-in`),
    T = x(`div.st-ph-sheet-hd`, {
      html: `<b id="st-ph-sheet-h">${P(i(`Меню`))}</b>`,
    }),
    E = x(`button.st-ph-x`, {
      type: `button`,
      "aria-label": i(`Закрыть`),
      html: v(`close`),
    });
  T.append(E);
  let D = (e, t) =>
      x(e.href ? `a.st-ph-li` : `button.st-ph-li`, {
        ...(e.href ? { href: e.href } : { type: `button` }),
        dataset: { item: e.id },
        html: `${v(e.icon)}<span class="tx"><b>${P(e.title)}</b>${t ? `<small>${P(t)}</small>` : ``}</span>${v(`chevRight`)}`,
      }),
    O = D(
      tn.find((e) => e.id === `account`),
      i(`Google, Telegram или код на почту`),
    ),
    k = x(
      `div.st-ph-small`,
      {},
      ...on.map((e) =>
        x(
          e.href ? `a` : `button`,
          {
            ...(e.href ? { href: e.href } : { type: `button` }),
            dataset: { item: e.id },
          },
          e.title,
        ),
      ),
    );
  (w.append(
    T,
    O,
    x(`i.st-ph-hr`),
    ...an.map((e) => D(e, e.desc)),
    x(`i.st-ph-hr`),
    k,
  ),
    C.append(w),
    c.append(l, C),
    e.append(c));
  let A = () => C.classList.contains(`on`),
    j = (e, { focus: t = !0 } = {}) => {
      if (
        e !== A() &&
        (C.classList.toggle(`on`, e),
        C.toggleAttribute(`inert`, !e),
        p.setAttribute(`aria-expanded`, String(e)),
        t)
      )
        try {
          (e ? O : p).focus({ preventScroll: !0 });
        } catch {}
    };
  (p.addEventListener(`click`, () => j(!0)),
    E.addEventListener(`click`, () => j(!1)),
    C.addEventListener(`click`, (e) => {
      e.target === C && j(!1);
    }),
    w.addEventListener(`click`, (e) => {
      let t = e.target.closest(`[data-item]`);
      t && (j(!1, { focus: !1 }), t.tagName !== `A` && n.go(t.dataset.item));
    }));
  let ne = { el: C, isOpen: A, open: () => j(!0), close: () => j(!1) };
  Y = ne;
  let re = (e, t, n = null) => {
    let r = x(`button.pz-btn`, {
      type: `button`,
      "data-nav": ``,
      html: `${n ? v(n) : ``}<span>${P(e)}</span>`,
    });
    return (r.addEventListener(`click`, t), r);
  };
  function ie({ user: e }, t) {
    let r = Ie(e),
      a = (t.pass && t.pass.plans) || [],
      c = t.monthly || `$0.50`,
      l = a.find((e) => e.id === `y1`),
      u = a.find((e) => e.id === `m3`);
    if (
      ((_.innerHTML = e
        ? `<div class="k">${v(`heart`)}<span>${i(`Твой аккаунт`)}</span></div><h1>${i(`Город ждёт`)}</h1>${r.active ? `` : `<p>${r.until ? i(`Pass закончился {date}. Города с Pass ждут тебя в альбоме.`, { date: P(ze(r.until)) }) : i(`Бесплатно: три стиля, три карты, кампании и испытание дня.`)}</p>`}`
        : `<h1>${i(`Строй город сам или онлайн с друзьями`)}</h1><p>${i(g ? `Градостроитель: дороги, районы, школы и больницы, бюджет города. Бесплатно.` : `Градостроитель: дороги, районы, школы и больницы, бюджет города. Бесплатно и без установки, на компьютере.`)}</p>`),
      y.replaceChildren(),
      !o && Fe())
    ) {
      let e = x(`button.mn-btn.primary.go.st-ph-app`, {
        type: `button`,
        "data-nav": ``,
        html: `<img src="/icon-192.png" alt="" width="26" height="26"><span class="lb">${P(i(`Установить как приложение`))}</span>`,
      });
      (e.addEventListener(`click`, () => n.go(`app`)), y.append(e));
    } else if (!o) {
      let t = x(`button.mn-btn.primary.go`, {
        type: `button`,
        "data-nav": ``,
        html: `${v(`play`)}<span class="lb">${P(i(e ? `Играть` : `Играть бесплатно`))}</span>`,
      });
      if (
        (t.addEventListener(`click`, () => (e ? V() : s(`play`))),
        y.append(t),
        h && z() !== `app`)
      ) {
        let e = x(`button.mn-btn.st-ph-app`, {
          type: `button`,
          "data-nav": ``,
          html: `<img src="/icon-192.png" alt="" width="26" height="26"><span class="lb">${P(i(`Установить как приложение`))}</span>`,
        });
        (e.addEventListener(`click`, () => n.go(`app`)), y.append(e));
      }
    }
    y.hidden = o;
    let d = un(e, r, a);
    if (
      (b.classList.toggle(`on`, r.active && !d),
      b.classList.toggle(`st-blue`, !!d),
      d)
    ) {
      b.innerHTML = `${fn(d)}<div class="st-ph-pass-acts"></div>`;
      let r = b.querySelector(`.st-ph-pass-acts`);
      r.append(
        re(
          i(`Апгрейд за {price}`, { price: d.price }),
          () => n.go(`pass`, { plan: d.id }),
          `star`,
        ),
      );
      let a = x(
        `button.pz-link`,
        { type: `button`, "data-nav": `` },
        i(`Не сейчас`),
      );
      (a.addEventListener(`click`, () => {
        (dn(e), ie({ user: e }, t));
      }),
        r.append(a));
    } else if (r.active) {
      b.innerHTML = `<div class="st-ph-pass-top">${M()}<span class="ok">${v(`check`)}${i(`включён`)}</span></div>
        <h2>${r.lifetime ? i(`Весь CityRT навсегда`) : i(`Весь CityRT до {date}`, { date: P(te(r.until)) })}</h2>
        <p>${i(`Все стили, карты, онлайн и прогулка открыты.`)}</p><div class="st-ph-pass-acts"></div>
        ${r.lifetime ? `` : `<small>${i(`Продлить можно заранее: дни сложатся.`)}</small>`}`;
      let e = b.querySelector(`.st-ph-pass-acts`);
      if ((o || e.append(re(i(`Играть`), () => V(), `play`)), !r.lifetime)) {
        if (o) e.append(re(i(`Продлить`), () => n.go(`pass`), `star`));
        else {
          let t = x(
            `button.pz-link`,
            { type: `button`, "data-nav": `` },
            i(`Продлить`),
          );
          (t.addEventListener(`click`, () => n.go(`pass`)), e.append(t));
        }
      }
      e.children.length || e.remove();
    } else {
      b.innerHTML = `<div class="st-ph-pass-top">${M()}<span class="st-ph-price">${i(`{price} в месяц`, { price: `<b>${P(c)}</b>` })}</span></div>
        <h2>${i(`Весь CityRT`)}</h2><p>${sn()}</p><div class="st-ph-pass-acts"></div>
        <small>${o ? i(`Оформишь с телефона, играть будешь на компьютере.`) : u && l ? i(`{m3} за 3 месяца или {y} за год, вдвое выгоднее. Без автопродления.`, { m3: P(u.price), y: P(l.price) }) : l ? i(`{y} за год сразу. Без автопродления.`, { y: P(l.price) }) : i(`Без автопродления.`)}</small>`;
      let t = re(
        i(`Оформить Pass`),
        () => (e ? n.go(`pass`) : s(`pass`)),
        `star`,
      );
      (o && (t.dataset.autofocus = ``),
        b.querySelector(`.st-ph-pass-acts`).append(t));
    }
    let f = ce(t.social || {}, { dev: !!t.dev });
    ((S.innerHTML = f
      ? `<span class="tx"><b>${i(`Присоединяйся`)}</b><small>${i(`новости и чаты игроков`)}</small></span>${f}`
      : ``),
      (S.hidden = !f),
      (O.querySelector(`b`).textContent = i(e ? `Мой аккаунт` : `Войти`)),
      (O.querySelector(`small`).textContent = e
        ? e.email || H(e)
        : i(`Google, Telegram или код на почту`)));
  }
  let ae = !0,
    oe = (e) =>
      L().then((t) => {
        ae && ie(e, t);
      });
  I().then(oe);
  let se = De(oe);
  return () => {
    ((ae = !1), se(), Y === ne && (Y = null));
  };
}
var ln = (e) => `cityrt.lifeOffer.` + (e.email || e.name || `me`);
function un(e, t, n) {
  let r = n.find((e) => e.life && e.full);
  if (!e || t.lifetime || !r) return null;
  try {
    if (localStorage.getItem(ln(e))) return null;
  } catch {}
  return r;
}
var dn = (e) => {
    try {
      localStorage.setItem(ln(e), String(Date.now()));
    } catch {}
  },
  fn = re;
function pn(e, t) {
  let n = e.closest(`.mn-root`);
  n && (n.dataset.shade = `title-a`);
  let r = x(`div.mn-title-page.ti-a.st-home`),
    a = x(`div.sheet.mn-panel`, {}, x(`i.mn-holes`), x(`i.mn-tape`));
  a.insertAdjacentHTML(`beforeend`, ee());
  let o = x(`div.ti-cont.mn-card.st-you`);
  a.append(o);
  let s = x(`nav.mn-scroll`, { "aria-label": i(`Разделы`) }),
    c = x(`div.row2`),
    l = 0,
    u = {};
  (tn.forEach((e, n) => {
    !e.small && (e.grp || 0) !== l && (s.append(x(`i.grp`)), (l = e.grp || 0));
    let r = e.href ? `a` : `button`,
      i = x(
        `${r}.ti-item${e.small ? `.sm` : ``}${e.id === `pass` ? `.st-passitem` : ``}`,
        {
          ...(e.href ? { href: e.href } : { type: `button` }),
          "data-nav": ``,
          dataset: { item: e.id },
          html: `${v(e.icon)}<span class="tx"><b>${P(e.title)}</b>${e.small ? `` : `<small>${P(e.desc)}</small>`}</span>${en(300 + n, e.small ? 90 : 150)}`,
        },
      );
    (e.href || i.addEventListener(`click`, () => t.go(e.id)),
      (u[e.id] = i),
      (e.small ? c : s).append(i));
  }),
    s.append(x(`i.grp`), c));
  let d = x(`div.ti-ver`, {
      html: `<span>${i(`<b>CityRT</b>, градостроитель`)} <span class="d">${i(`для компьютера`)}</span></span>`,
    }),
    f = de();
  (f && d.append(f), a.append(s, d));
  let p = x(`aside.st-promo.pz-ticket`, { "aria-label": `Anti-Bot Pass` }),
    m = x(`aside.sc-card.st-social`, { "aria-label": i(`CityRT в соцсетях`) });
  e.append(r);
  let h = (e, t, n, r, i = !1) => {
      let a = x(`button.mn-btn${e}`, {
        type: `button`,
        "data-nav": ``,
        ...(i ? { "data-autofocus": `` } : {}),
        html: `${v(t)}<span class="lb">${P(n)}</span>`,
      });
      return (a.addEventListener(`click`, r), a);
    },
    g = (e) => {
      (U(e), t.go(`login`, { next: e }));
    },
    _ = !1,
    y = xt({ onPlay: () => (_ ? V() : g(`play`)) });
  (r.append(a, y, p, m), $t(r));
  let b = ke(),
    S = () =>
      x(`div.st-pconly`, { html: `${v(`keys`)}<b>${P(i(`Игра для ПК`))}</b>` });
  function C({ user: e }, n) {
    let r = Ie(e);
    _ = !!e;
    let a = (n.pass && n.pass.plans) || [],
      s = n.monthly || `$0.50`,
      c = a.find((e) => e.id === `y1`),
      l = a.find((e) => e.id === `m3`);
    o.replaceChildren();
    let d = x(`div.bd`),
      f = x(`div.st-acts`);
    if (
      (e
        ? ((d.innerHTML = r.active
            ? `<div class="k st-k-pass">${v(`check`)}${r.lifetime ? i(`Anti-Bot Pass навсегда`) : r.until ? i(`Anti-Bot Pass до {date}`, { date: P(Be(r.until)) }) : i(`Anti-Bot Pass включён`)}</div><h3>${i(`Город ждёт`)}</h3>
           <p class="st-pitch">${i(`Все стили, карты, онлайн и прогулка открыты.`)}</p>`
            : `<div class="k">${v(`heart`)}${i(`Твой аккаунт`)}</div><h3>${i(`Город ждёт`)}</h3>
           <p class="st-pitch">${i(`Бесплатно: три стиля, три карты, кампании и испытание дня.`)}</p>`),
          f.append(
            b ? S() : h(`.primary.go`, `play`, i(`Играть`), () => V(), !0),
          ),
          o.append(d, f))
        : ((d.innerHTML = `<h3>${i(`Строй город сам или онлайн с друзьями`)}</h3>
        <p class="st-pitch">${i(`Дороги и районы, школы и больницы, бюджет города. Бесплатно, без установки.`)}</p>`),
          f.append(
            b
              ? S()
              : h(
                  `.primary.go`,
                  `play`,
                  i(`Играть бесплатно`),
                  () => g(`play`),
                  !0,
                ),
          ),
          o.append(
            d,
            f,
            x(
              `p.st-small`,
              {},
              i(`Вход через Google, Telegram или код на почту, без пароля.`),
            ),
          )),
      !r.active)
    ) {
      let n = x(`button.st-passbar`, {
        type: `button`,
        "data-nav": ``,
        html: `${M(`Pass`)}<b>${i(`Весь CityRT`)}</b><span>${i(`{price} в месяц`, { price: P(s) })}</span>`,
      });
      (n.addEventListener(`click`, () => (e ? t.go(`pass`) : g(`pass`))),
        o.append(n));
    }
    (o.append(
      x(
        `p.st-device${b ? `.on` : ``}`,
        {},
        i(
          `CityRT — игра для компьютера. Оформить Pass можно и с телефона, играть — на ПК или ноутбуке.`,
        ),
      ),
    ),
      (m.innerHTML = le(n.social || {}, !!n.dev)));
    let y = ce(n.social || {}, { dev: !!n.dev });
    y &&
      o.append(
        x(`div.st-socmini`, { html: `<span>${i(`Присоединяйся`)}</span>${y}` }),
      );
    let w = u.account;
    ((w.querySelector(`b`).textContent = i(e ? `Мой аккаунт` : `Войти`)),
      (w.querySelector(`small`).textContent = e
        ? e.email || H(e)
        : i(`Google, Telegram или код на почту`)),
      (u.pass.querySelector(`small`).textContent = r.active
        ? r.lifetime
          ? i(`навсегда`)
          : r.until
            ? i(`до {date}`, { date: Be(r.until) })
            : i(`включён`)
        : i(`{price} в месяц: все стили, онлайн`, { price: s })));
    let T = un(e, r, a);
    if (
      (p.classList.toggle(`on`, r.active && !T),
      p.classList.toggle(`st-blue`, !!T),
      T)
    ) {
      p.innerHTML = `<div class="pp-top">${M()}</div>${fn(T)}<div class="pp-acts"></div>
        ${r.active ? `<p class="pz-fine">${i(`Сейчас Pass до {date}. После апгрейда он без срока.`, { date: P(te(r.until)) })}</p>` : ``}`;
      let a = x(
        `button.pz-btn`,
        { type: `button`, "data-nav": `` },
        i(`Апгрейд за {price}`, { price: T.price }),
      );
      a.addEventListener(`click`, () => t.go(`pass`, { plan: T.id }));
      let o = x(
        `button.pz-link`,
        { type: `button`, "data-nav": `` },
        i(`Не сейчас`),
      );
      (o.addEventListener(`click`, () => {
        (dn(e), C({ user: e }, n));
      }),
        p.querySelector(`.pp-acts`).append(a, o),
        k());
      return;
    }
    p.innerHTML = r.active
      ? `<div class="pp-top">${M()}<span class="pp-ok">${v(`check`)}${i(`включён`)}</span></div>
         <h2>${r.lifetime ? i(`Весь CityRT навсегда`) : i(`Весь CityRT до {date}`, { date: P(te(r.until)) })}</h2>
         ${oe()}${ae()}
         <div class="pz-perf"></div><div class="pp-acts"></div>${r.lifetime ? `` : `<p class="pz-fine">${i(`Продлить можно заранее: дни сложатся.`)}</p>`}`
      : `<div class="pp-top">${M()}<span class="pp-ok">${v(`check`)}${i(`живой игрок`)}</span></div>
         <h2>${i(`Весь CityRT`)}</h2>
         ${oe()}${ae()}
         <div class="pz-perf"></div>
         <div class="pp-buy"><div class="pz-price"><b>${P(s)}</b><span>${i(`в месяц`)}</span></div><div class="pp-acts"></div></div>
         <p class="pz-fine">${l && c ? i(`{m3} за 3 месяца или {y} за год, вдвое выгоднее. Без автопродления.`, { m3: P(l.price), y: P(c.price) }) : c ? i(`{y} за год сразу. Без автопродления.`, { y: P(c.price) }) : i(`Без автопродления.`)}</p>`;
    let E = p.querySelector(`.pp-acts`),
      D = (e, t) => {
        let n = x(`button.pz-btn`, { type: `button`, "data-nav": `` }, e);
        return (n.addEventListener(`click`, t), n);
      };
    if (r.active) {
      if ((b || E.append(D(i(`Играть`), () => V())), !r.lifetime)) {
        let e = x(
          `button.pz-link`,
          { type: `button`, "data-nav": `` },
          i(`Продлить`),
        );
        (e.addEventListener(`click`, () => t.go(`pass`)), E.append(e));
      }
    } else E.append(D(i(`Открыть всё`), () => (e ? t.go(`pass`) : g(`pass`))));
    k();
  }
  let w = !0,
    T = (e) =>
      L().then((t) => {
        w && C(e, t);
      });
  I().then(T);
  let E = De(T),
    D = () => {
      if (a.isConnected) {
        a.classList.remove(`t1`, `t2`, `t3`);
        for (let e of [`t1`, `t2`, `t3`]) {
          if (s.scrollHeight <= s.clientHeight + 1) break;
          a.classList.add(e);
        }
        (p.classList.remove(`short`, `shorter`),
          p.offsetHeight > innerHeight - 24 && p.classList.add(`short`),
          p.offsetHeight > innerHeight - 24 && p.classList.add(`shorter`));
      }
    },
    O = 0;
  function k() {
    (cancelAnimationFrame(O), (O = requestAnimationFrame(D)));
  }
  let A = new ResizeObserver(k);
  return (
    A.observe(a),
    addEventListener(`resize`, k),
    () => {
      ((w = !1),
        A.disconnect(),
        E(),
        cancelAnimationFrame(O),
        removeEventListener(`resize`, k));
    }
  );
}
u({
  id: `styles`,
  title: i(`Стили`),
  icon: `styles`,
  layout: `wide`,
  group: `hidden`,
  sub: i(`Девять стилей районов: три бесплатно, все с Anti-Bot Pass`),
  render(e, t) {
    let n = x(`div.st-styles`);
    for (let e of k) {
      let r = fe(e.key) || C(e.key),
        a = x(`button.mn-card.click.st-style`, {
          type: `button`,
          "data-nav": ``,
          style: `--c:${e.color}`,
        });
      ((a.innerHTML = `<span class="pic">${r ? `<img alt="" loading="lazy" src="${r}">` : ``}</span>
        <span class="tx"><b>${P(e.name)}</b><small>${P(e.desc)}</small></span>
        ${O.styles.includes(e.key) ? `<span class="st-free">${i(`бесплатно`)}</span>` : `<span class="pm-pass st-onpic">Pass</span>`}`),
        a.addEventListener(`click`, () => t.go(`catalog`, { style: e.key })),
        n.append(a));
    }
    e.append(
      x(
        `p.st-lead`,
        {},
        i(
          `Стили смешиваются: славянские дворы через реку от японских улочек, неон над итальянской площадью. Нажми на стиль — покажем его дома.`,
        ),
      ),
      n,
    );
  },
});
var mn = [
    [`res`, i(`Жильё`), `resMed`],
    [`com`, i(`Магазины`), `comLow`],
    [`off`, i(`Офисы`), `off`],
    [`ind`, i(`Заводы`), `ind`],
    [`svc`, i(`Службы`), `services`],
    [`parks`, i(`Парки`), `park`],
    [`land`, i(`Достопримечательности`), `landmark`],
    [`util`, i(`Свет и вода`), `power`],
  ],
  hn = null,
  gn = (e) => (k.find((t) => t.key === e) || { name: i(`любой стиль`) }).name,
  _n = () =>
    (hn ||= fetch(`/cat/catalog.json`)
      .then((e) => (e.ok ? e.json() : []))
      .catch(() => [])),
  vn = (e) => {
    if (!e.descKeys) return e.desc ? i(e.desc) : ``;
    let t = i(`Тянется`, null, `каталог: начало фразы о растяжке`),
      n = RegExp(
        `\\s*` + t.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`) + `[^.]*\\.?`,
        `g`,
      );
    return e.descKeys
      .map((e) => i(e))
      .join(` `)
      .replace(n, ``)
      .trim();
  };
u({
  id: `catalog`,
  title: i(`Каталог зданий`),
  icon: `album`,
  layout: `wide`,
  group: `hidden`,
  scroll: `inner`,
  sub: i(`Что ты поставишь первым?`),
  render(e, t, n) {
    let a = k.some((e) => e.key === n.style) ? n.style : `all`,
      o = `all`,
      s = x(`div.st-cat-bar`),
      c = x(`div.st-chips`, { role: `tablist`, "aria-label": i(`Стиль`) }),
      l = x(`div.st-chips.kinds`, {
        role: `tablist`,
        "aria-label": i(`Что строим`),
      }),
      u = x(`span.st-count`),
      d = x(`div.st-cat-grid.mn-scroll`);
    (s.append(c, l), e.append(s, d));
    let f = (e, t, n, r, i, a = ``) => {
      let o = x(`button.st-chip` + (t === r ? `.on` : ``), {
        type: `button`,
        role: `tab`,
        "aria-selected": String(t === r),
        dataset: { v: t },
        html: a + `<span>${P(n)}</span>`,
      });
      (o.addEventListener(`click`, () => {
        for (let t of e.children)
          (t.classList.toggle(`on`, t === o),
            t.setAttribute(`aria-selected`, String(t === o)));
        i(t);
      }),
        e.append(o));
    };
    f(c, `all`, i(`Все стили`), a, (e) => {
      ((a = e), h());
    });
    for (let e of k)
      f(
        c,
        e.key,
        e.name,
        a,
        (e) => {
          ((a = e), h());
        },
        `<i style="background:${e.color}"></i>`,
      );
    f(l, `all`, i(`Всё`), o, (e) => {
      ((o = e), h());
    });
    for (let [e, t, n] of mn)
      f(
        l,
        e,
        t,
        o,
        (e) => {
          ((o = e), h());
        },
        v(n),
      );
    l.append(u);
    let p = new IntersectionObserver(
        (e) => {
          for (let t of e)
            if (t.isIntersecting) {
              let e = t.target;
              ((e.src = e.dataset.src), p.unobserve(e));
            }
        },
        { root: d, rootMargin: `400px 0px` },
      ),
      m = [];
    function h() {
      p.disconnect();
      let e = m.filter(
        (e) => (a === `all` || e.style === a) && (o === `all` || e.cat === o),
      );
      ((u.textContent = r(e.length, `{n} здание|{n} здания|{n} зданий`, {
        n: e.length,
      })),
        d.replaceChildren(
          ...e.map((e) => {
            let t = x(`button.st-bcard`, { type: `button`, title: i(e.title) });
            return (
              (t.innerHTML = `<span class="plate"><img alt="" data-src="/cat/img/s/${P(e.name)}.webp" width="480" height="360"></span>
          <span class="nm">${P(i(e.title))}</span><span class="pr">${P(gn(e.style))}</span>`),
              t.addEventListener(`click`, () => _(e)),
              p.observe(t.querySelector(`img`)),
              t
            );
          }),
        ),
        (d.scrollTop = 0),
        e.length ||
          d.append(
            x(
              `p.st-empty`,
              {},
              m.length
                ? i(`Таких зданий в этом стиле нет — попробуй другой.`)
                : i(`Каталог не загрузился — обнови страницу.`),
            ),
          ));
    }
    function _(t) {
      let n = k.find((e) => e.key === t.style),
        r = mn.find((e) => e[0] === t.cat),
        a = x(`div.st-zoom`, {
          role: `dialog`,
          "aria-modal": `true`,
          "aria-label": i(t.title),
        });
      a.innerHTML = `<div class="st-zoom-in mn-panel"><img alt="" src="/cat/img/${P(t.name)}.webp">
        <div class="tx"><h3>${P(i(t.title))}</h3><p>${P(vn(t))}</p>
        <div class="mt">${n ? `<span class="tg" style="--c:${n.color}">${P(n.name)}</span>` : `<span class="tg">${i(`любой стиль`)}</span>`}${r ? `<span class="tg">${P(r[1])}</span>` : ``}</div></div>
        <button type="button" class="mn-btn st-zoom-x" aria-label="${i(`Закрыть`)}">${v(`close`)}</button></div>`;
      let o = () => {
          (a.remove(), window.removeEventListener(`keydown`, s, !0));
        },
        s = (e) => {
          e.key === `Escape` &&
            (e.stopImmediatePropagation(), e.preventDefault(), o());
        };
      (a.addEventListener(`click`, (e) => {
        (e.target === a || e.target.closest(`.st-zoom-x`)) && o();
      }),
        window.addEventListener(`keydown`, s, !0),
        e.closest(`.mn-page`).append(a),
        g(a),
        a.querySelector(`.st-zoom-x`).focus());
    }
    return (
      _n().then((e) => {
        ((m = e), h());
      }),
      () => p.disconnect()
    );
  },
});
var X = (e) => `<kbd class="sk-k">${e}</kbd>`,
  yn = [
    [
      `road`,
      i(`Проведи улицу`),
      i(
        `«Дороги» {k} — тяни от любой дороги. Улица ложится, как линия карандаша.`,
        { k: X(`T`) },
      ),
    ],
    [
      `zones`,
      i(`Раскрась район`),
      i(
        `«Зоны» {k} — закрась клетки у улицы: здесь будут жить, там — торговать, дальше — работать.`,
        { k: X(`Z`) },
      ),
    ],
    [
      `stretch`,
      i(`Растяни дом`),
      i(
        `«Жильё» {k} — тяни карточку по земле: дом вырастает ровно под твой участок, как мебель.`,
        { k: X(`Y`) },
      ),
    ],
    [
      `styles`,
      i(`Выбери перо`),
      i(
        `Каждый район — своим стилем: {a} + {b}. Славянский двор, японская улочка, неон.`,
        { a: X(`Ctrl`), b: X(`1…9`) },
      ),
    ],
    [
      `clock`,
      i(`Отпусти время`),
      i(
        `{a} {b} — быстрее. Вечером окна загораются по одному, а город растёт: деревня, посёлок, городок… мегаполис.`,
        { a: X(`2`), b: X(`3`) },
      ),
    ],
  ];
u({
  id: `how`,
  title: i(`Как играть`),
  icon: `keys`,
  layout: `wide`,
  group: `hidden`,
  sub: i(`Первые пять минут твоего города`),
  render(e, t) {
    let n = S(),
      r = n.find((e) => /evening|dusk/.test(e.file)) || n[0],
      a = x(`ol.st-how`);
    yn.forEach(([e, t, n], r) =>
      a.append(
        x(`li`, {
          html: `<span class="n">${r + 1}</span>${v(e)}<span class="tx"><b>${t}</b><small>${n}</small></span>`,
        }),
      ),
    );
    let o = x(`button.mn-btn.primary`, {
      type: `button`,
      html: v(`play`) + `<span>${i(`Играть бесплатно`)}</span>`,
    });
    o.addEventListener(`click`, async () => {
      let { user: e } = await I();
      e ? V() : (U(`play`), t.go(`login`, { next: `play` }));
    });
    let s = x(`figure.st-how-pic.mn-thumb`, {
      html: `<img alt="" src="${r ? r.url : C(`slavic`)}"><figcaption>${r ? r.caption : ``}</figcaption>`,
    });
    e.append(
      x(
        `div.st-how-wrap`,
        {},
        x(
          `div`,
          {},
          a,
          x(`p.st-note`, {
            html: i(
              `Остальное город подскажет сам: где не хватает света и воды, куда нужна школа, чем недовольны жители. Esc — пауза.`,
            ),
          }),
          x(`div.mn-row`, {}, o),
        ),
        s,
      ),
    );
  },
});
var bn = [`whop`, `oxapay`, `stars`],
  Z = {
    whop: {
      icon: `card`,
      name: i(`Карта`, null, `способ оплаты`),
      how: i(
        `Откроется защищённая страница оплаты картой. Pass включится сам.`,
      ),
      wait: i(`Ждём подтверждение оплаты картой, обычно это несколько секунд.`),
    },
    oxapay: {
      icon: `coin`,
      name: i(`Криптовалюта`),
      how: i(
        `Счёт в криптовалюте на 60 минут. Комиссию сети платит покупатель.`,
      ),
      wait: i(
        `Ждём подтверждения сети, обычно до 30 минут. Страницу можно закрыть: Pass включится на аккаунте сам.`,
      ),
    },
    stars: {
      icon: `star`,
      name: `Telegram Stars`,
      tg: !0,
      how: i(
        `Откроется Telegram с ботом CityRT. Нажми там <b>«Оплатить»</b>, эта страница сама увидит оплату.`,
      ),
      wait: i(
        `Открой Telegram и нажми «Оплатить» в сообщении бота. Как только звёзды придут, здесь появится «Играть».`,
      ),
    },
  },
  xn = {
    whop: i(`Карта (Whop)`),
    oxapay: i(`Криптовалюта (OxaPay)`),
    stars: `Telegram Stars`,
    manual: i(`Подарок`),
  },
  Sn = {
    pending: i(`ждёт оплаты`),
    paid: i(`оплачен`),
    refunded: i(`возвращён`),
    expired: i(`истёк`),
    failed: i(`не создан`),
  },
  Cn = (e) => (e.currency === `XTR` ? `${e.amount} ⭐` : `$${e.amount}`),
  wn = (t) =>
    e(t, { day: `numeric`, month: `long`, year: `numeric` }).replace(
      /\s*г\.?$/,
      ``,
    ),
  Tn = (e, t) =>
    `<label class="st-agree" for="${e}"><input type="checkbox" id="${e}"><span class="bx" aria-hidden="true"></span><span class="tx">${t}</span></label>`;
function En(e) {
  if (!e) return;
  (e.classList.remove(`need`), e.offsetWidth, e.classList.add(`need`));
  let t = e.querySelector(`input`);
  t && t.focus({ preventScroll: !0 });
}
var Dn = (e, n) =>
    `<a href="${s(t(), `/rules`)}#${e}" target="_blank" rel="noopener">${n}</a>`,
  On = i(`Принимаю {terms}, {privacy} и {conduct}`, {
    terms: Dn(`terms`, i(`пользовательское соглашение`)),
    privacy: Dn(`privacy`, i(`политику конфиденциальности`)),
    conduct: Dn(`conduct`, i(`правила поведения`)),
  }),
  kn = `<svg class="st-arrow" viewBox="0 0 48 28" aria-hidden="true"><path d="M3 9c9-5 19-4 27 2 4 3 7 5 12 6"/><path d="M33 9.5c3 3 6 5.5 9.5 7.5-4 .8-7.5 2.6-10.5 5"/></svg>`,
  An = `<svg viewBox="0 0 24 24" aria-hidden="true">${ue.find((e) => e.id === `telegram`).svg}</svg>`,
  jn = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 19.5c1.2-3.6 4-5.2 7-5.2s5.8 1.6 7 5.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  Mn = `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`,
  Nn = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4.5 7 7.5 6 7.5-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  Pn = {
    play: i(`Войди, чтобы играть. Это бесплатно`),
    pass: i(`Войди: Pass привяжется к твоему аккаунту`),
    desktop: i(`Войди, и аккаунт откроется в приложении CityRT.com`),
    vote: i(`Войди, чтобы проголосовать: один аккаунт, один голос`),
  };
u({
  id: `login`,
  title: i(`Вход`),
  icon: `heart`,
  layout: `narrow`,
  group: `hidden`,
  render(e, r, a) {
    let o = Ue() || a.next || ``;
    e.closest(`.mn-sheet`) &&
      e.closest(`.mn-sheet`).querySelector(`.mn-title small`);
    let s = x(`div.st-login`);
    ((s.innerHTML = `${o === `pass` ? `<div class="pz-strip st-for">${M()}<span>${i(`Весь CityRT`)}</span><em class="pr"></em></div>` : ``}
      <p class="st-lead">${P(Pn[o] || i(`Один аккаунт для игры и покупки`))}</p>
      ${Tn(`st-terms`, On)}
      <div class="st-lstep st-ways locked" data-step="pick">
        <div class="g locked" hidden><div class="gbtn"></div><button type="button" class="g-cover" aria-label="${i(`Сначала отметь согласие с соглашением`)}"></button></div>
        <button type="button" class="st-way st-gweb" hidden>${Mn}<span>${i(`Войти через Google`)}</span></button>
        <button type="button" class="st-way st-gtest" hidden><span class="gl">G</span><span>${i(`Войти через Google`)}</span><em>${i(`тест`)}</em></button>
        <a class="st-way st-tg" target="_blank" rel="noopener" hidden>${An}<span>${i(`Вход через Telegram`)}</span></a>
        <button type="button" class="st-way st-mailway" hidden>${Nn}<span>${i(`Вход по почте`)}</span></button>
      </div>
      <form class="st-lstep f-mail" data-step="mail" hidden novalidate>
        <label class="st-lbl" for="st-email">${i(`Почта`)}</label>
        <input id="st-email" class="mn-input" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required>
        <button class="mn-btn primary st-wide" type="submit"><span>${i(`Получить код`)}</span></button>
        <p class="st-hint">${i(`Пришлём на почту код из шести цифр. Пароль не нужен.`)}</p>
      </form>
      <form class="st-lstep f-code" data-step="code" hidden novalidate>
        <p class="sent"></p>
        <label class="st-lbl" for="st-code">${i(`Код из письма`)}</label>
        <input id="st-code" class="mn-input code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••">
        <button class="mn-btn primary st-wide" type="submit"><span>${i(`Войти`)}</span></button>
        <div class="st-links"><button type="button" class="st-link again" disabled>${i(`Отправить ещё раз`)}</button><button type="button" class="st-link other">${i(`Другая почта`)}</button></div>
      </form>
      <div class="st-lstep st-tgwait" data-step="tg" hidden>
        <div class="st-spin" aria-hidden="true"></div>
        <p>${i(`Открой Telegram и нажми <b>«Войти»</b> в сообщении бота CityRT. Эта страница сама увидит вход.`)}</p>
        <a class="st-link tgagain" target="_blank" rel="noopener">${i(`Открыть Telegram снова`)}</a>
      </div>
      <p class="st-msg" role="status" aria-live="polite"></p>
      <button type="button" class="st-link st-back" hidden>← ${i(`Другие способы входа`)}</button>
      <p class="st-devcode" hidden></p>`),
      e.append(s));
    let c = (e) => s.querySelector(e),
      l = (e, t) => {
        ((c(`.st-msg`).textContent = e || ``),
          (c(`.st-msg`).className = `st-msg` + (t ? ` ` + t : ``)));
      },
      u = ``,
      d = 0,
      f = 0,
      p = null,
      m = 0,
      h = !1,
      g = !0;
    function _(e) {
      for (let t of s.querySelectorAll(`.st-lstep`))
        t.hidden = t.dataset.step !== e;
      ((c(`.st-back`).hidden = e === `pick`),
        e !== `code` && clearInterval(d),
        e !== `tg` && ((h = !1), clearTimeout(f)),
        e !== `code` && (c(`.st-devcode`).hidden = !0),
        l(``));
      let t = { mail: `#st-email`, code: `#st-code` }[e];
      t && c(t).focus();
    }
    let v = () => c(`#st-terms`).checked,
      y = () =>
        !v() &&
        (En(c(`.st-agree`)),
        l(i(`Сначала отметь, что принимаешь соглашение`), `bad`),
        !0);
    (c(`.st-agree`).insertAdjacentHTML(`afterbegin`, kn),
      c(`#st-terms`).addEventListener(`change`, () => {
        (c(`.g`).classList.toggle(`locked`, !v()),
          c(`.st-ways`).classList.toggle(`locked`, !v()),
          s.classList.toggle(`agreed`, v()),
          v() && (l(``), c(`.st-agree`).classList.remove(`need`)));
      }),
      c(`.g-cover`).addEventListener(`click`, y),
      c(`.st-back`).addEventListener(`click`, () => {
        (_(`pick`), p && T().catch(() => {}));
      }),
      c(`.st-mailway`).addEventListener(`click`, () => {
        y() || _(`mail`);
      }));
    async function b() {
      await R();
      let e = He() || a.next || ``;
      if (e === `desktop` && qe()) return r.replace(`desktop`);
      if (a.room) return V(a.room);
      if (a.gift && /^[A-Za-z0-9]{12}$/.test(a.gift)) {
        location.href =
          `/play/?gift=` + encodeURIComponent(a.gift.toUpperCase());
        return;
      }
      if (e === `play` || e === `demo`) return r.replace(`home`);
      if (e === `pass` || e === `buy`) return r.replace(`pass`);
      if (e === `vote`) return r.replace(`home`);
      if (e === `admin`) {
        location.href = `/admin`;
        return;
      }
      r.replace(`account`);
    }
    function S(e) {
      clearInterval(d);
      let t = c(`.again`),
        n = e,
        r = () => {
          ((t.disabled = n > 0),
            (t.textContent =
              n > 0
                ? i(`Отправить ещё раз через {n} с`, { n })
                : i(`Отправить ещё раз`)),
            n--,
            n < -1 && clearInterval(d));
        };
      (r(), (d = setInterval(r, 1e3)));
    }
    function C(e) {
      let t = /^(.*?<\/b>[^.。!]*[.。!])\s*(.+)$/s.exec(e);
      return t ? `${t[1]}<span class="st-spam">${t[2]}</span>` : e;
    }
    async function w() {
      l(i(`Отправляем код…`));
      for (let e of s.querySelectorAll(`form button`)) e.disabled = !0;
      try {
        let e = await F(`/api/auth/email/start`, { email: u, agree: v() });
        (_(`code`),
          (c(`.sent`).innerHTML = C(
            i(`Мы отправили код на <b>{email}</b>. Проверь папку «Спам».`, {
              email: P(u),
            }),
          )),
          (c(`#st-code`).value = ``));
        let t = c(`.st-devcode`);
        ((t.hidden = !e.devCode),
          (t.textContent = e.devCode
            ? i(`Тестовый сервер, письма не уходят. Твой код: {code}`, {
                code: e.devCode,
              })
            : ``),
          S(45));
      } catch (e) {
        (e.data &&
          e.data.wait &&
          (_(`code`),
          (c(`.sent`).innerHTML = C(
            i(`Код уже отправлен на <b>{email}</b>. Проверь папку «Спам».`, {
              email: P(u),
            }),
          )),
          S(e.data.wait)),
          l(e.message, `bad`));
      } finally {
        for (let e of s.querySelectorAll(`form button:not(.again)`))
          e.disabled = !1;
      }
    }
    (c(`.f-mail`).addEventListener(`submit`, (e) => {
      if ((e.preventDefault(), (u = c(`#st-email`).value.trim()), !y())) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(u)) {
          (l(i(`Проверь адрес почты`), `bad`), c(`#st-email`).focus());
          return;
        }
        w();
      }
    }),
      c(`.f-code`).addEventListener(`submit`, async (e) => {
        e.preventDefault();
        let t = c(`#st-code`).value.replace(/\D/g, ``);
        if (t.length !== 6) {
          l(i(`В коде шесть цифр`), `bad`);
          return;
        }
        if (!y()) {
          l(i(`Входим…`));
          try {
            (await F(`/api/auth/email/verify`, {
              email: u,
              code: t,
              agree: v(),
            }),
              l(i(`Готово!`), `ok`),
              await b());
          } catch (e) {
            (l(e.message, `bad`), c(`#st-code`).select());
          }
        }
      }),
      c(`#st-code`).addEventListener(`input`, (e) => {
        let t = e.target.value.replace(/\D/g, ``).slice(0, 6);
        ((e.target.value = t), t.length === 6 && c(`.f-code`).requestSubmit());
      }),
      c(`.again`).addEventListener(`click`, w),
      c(`.other`).addEventListener(`click`, () => _(`mail`)));
    async function T() {
      let e = await F(`/api/auth/tg/start`, {});
      ((p = e.token),
        (m = Date.now()),
        (c(`.st-tg`).href = e.url),
        (c(`.tgagain`).href = e.url));
    }
    async function E(e) {
      if (g && h) {
        try {
          if (!(await F(`/api/auth/tg/check`, { token: p, agree: v() })).wait)
            return ((h = !1), l(i(`Готово!`), `ok`), b());
        } catch (e) {
          (_(`pick`), l(e.message, `bad`), T().catch(() => {}));
          return;
        }
        if (Date.now() - e > 6e5) {
          (_(`pick`), T().catch(() => {}));
          return;
        }
        f = setTimeout(() => E(e), 1500);
      }
    }
    c(`.st-tg`).addEventListener(`click`, async (e) => {
      if (y()) {
        e.preventDefault();
        return;
      }
      if (!p || Date.now() - m > 48e4) {
        e.preventDefault();
        let t = window.open(``, `_blank`);
        try {
          await T();
        } catch (e) {
          (t && t.close(), l(e.message, `bad`));
          return;
        }
        t
          ? (t.location.href = c(`.st-tg`).href)
          : (location.href = c(`.st-tg`).href);
      }
      (_(`tg`), (h = !0));
      let t = Date.now();
      f = setTimeout(() => E(t), 1500);
    });
    let D = () => {
      !document.hidden && h && (clearTimeout(f), E(Date.now()));
    };
    if (
      (document.addEventListener(`visibilitychange`, D),
      L().then((e) => {
        (e.telegramLogin &&
          T()
            .then(() => {
              g && (c(`.st-tg`).hidden = !1);
            })
            .catch(() => {}),
          (c(`.st-mailway`).hidden = !e.mailCodes));
        let r = s.querySelector(`.st-for .pr`);
        if (
          (r &&
            (r.textContent = i(`{price} в месяц`, {
              price: e.monthly || `$0.50`,
            })),
          e.googleRedirect)
        ) {
          let e = c(`.st-gweb`);
          ((e.hidden = !1),
            e.addEventListener(`click`, () => {
              y() ||
                (l(i(`Проверяем вход через Google…`)),
                location.assign(
                  `/api/auth/google/start?agree=1&next=` +
                    encodeURIComponent(location.pathname + location.search),
                ));
            }));
        } else if (e.googleClientId) {
          c(`.g`).hidden = !1;
          let r = () => {
            let r =
              window.google &&
              window.google.accounts &&
              window.google.accounts.id;
            if (!r) return !1;
            r.initialize({
              client_id: e.googleClientId,
              ux_mode: `popup`,
              callback: async ({ credential: e }) => {
                l(i(`Проверяем вход через Google…`));
                try {
                  (await F(`/api/auth/google`, { credential: e, agree: v() }),
                    await b());
                } catch (e) {
                  l(e.message, `bad`);
                }
              },
            });
            let a = Math.max(
              200,
              Math.min(400, Math.floor(c(`.st-ways`).clientWidth || 400)),
            );
            return (
              r.renderButton(c(`.gbtn`), {
                theme: `outline`,
                size: `large`,
                shape: `pill`,
                text: `signin_with`,
                logo_alignment: `center`,
                locale: t() === `ru` ? `ru` : n(),
                width: a,
              }),
              !0
            );
          };
          document.getElementById(`gsi`) ||
            document.head.append(
              Object.assign(document.createElement(`script`), {
                id: `gsi`,
                src: `https://accounts.google.com/gsi/client`,
                async: !0,
              }),
            );
          let a = 0,
            o = setInterval(() => {
              (r() || ++a > 80) && clearInterval(o);
            }, 100);
        } else if (e.devGoogle) {
          let e = c(`.st-gtest`);
          ((e.hidden = !1),
            e.addEventListener(`click`, async () => {
              if (!y()) {
                l(i(`Входим через Google (тест)…`));
                try {
                  (await F(`/api/auth/dev-google`, { agree: v() }), await b());
                } catch (e) {
                  l(e.message, `bad`);
                }
              }
            }));
        }
      }),
      a.gin || a.gerr)
    ) {
      let e = new URL(location.href);
      (e.searchParams.delete(`gin`),
        e.searchParams.delete(`gerr`),
        history.replaceState(history.state, ``, e.pathname + e.search),
        a.gin
          ? (l(i(`Проверяем вход через Google…`)),
            b().catch((e) => l(e.message, `bad`)))
          : l(i(`Google не подтвердил вход — попробуй ещё раз`), `bad`));
    }
    return (
      I().then(({ user: e }) => {
        e &&
          !e.terms &&
          (clearInterval(d),
          (h = !1),
          clearTimeout(f),
          (s.innerHTML = `<p class="st-lead">${i(`Мы обновили документы. Чтобы играть и покупать дальше, прими их.`)}</p>
        ${Tn(`st-terms`, On)}
        <button type="button" class="mn-btn primary st-accept"><span>${i(`Принять и продолжить`)}</span></button>
        <p class="st-msg" role="status" aria-live="polite"></p>`),
          c(`#st-terms`).addEventListener(`change`, () => {
            v() && l(``);
          }),
          c(`.st-accept`).addEventListener(`click`, async () => {
            if (!y()) {
              l(i(`Сохраняем…`));
              try {
                (await F(`/api/terms/accept`, { agree: !0 }), await b());
              } catch (e) {
                l(e.message, `bad`);
              }
            }
          }));
      }),
      () => {
        ((g = !1),
          clearInterval(d),
          clearTimeout(f),
          document.removeEventListener(`visibilitychange`, D));
      }
    );
  },
});
var Fn = {
    m1: i(`1 месяц`),
    m3: i(`3 месяца`),
    y1: i(`1 год`),
    life: i(`Навсегда`),
    up_m3: i(`Навсегда`),
    up_y1: i(`Навсегда`),
  },
  In = (e, t) => (e ? (t === `stars` ? `${e.stars} ⭐` : e.price) : ``),
  Ln = `crt.fromGame`;
function Rn(e, t) {
  try {
    t.from === `game` && sessionStorage.setItem(Ln, `1`);
  } catch {}
  let n = t.from === `game`;
  try {
    n ||= sessionStorage.getItem(Ln) === `1`;
  } catch {}
  if (!n && z() !== `app`) return;
  let r = e.parentElement && e.parentElement.querySelector(`.mn-head-r`);
  if (!r) return;
  let a = x(`button.mn-btn.st-togame`, {
    type: `button`,
    "data-nav": ``,
    html: `${v(`play`)}<span class="lb">${P(i(`Вернуться в игру`))}</span>`,
  });
  (a.addEventListener(`click`, () => {
    w(`pass:togame`);
    let e = (() => {
        try {
          return (
            /^\/play\//.test(new URL(document.referrer).pathname) &&
            new URL(document.referrer).origin === location.origin
          );
        } catch {
          return !1;
        }
      })(),
      t = z() === `app`;
    if (!t)
      try {
        window.close();
      } catch {}
    setTimeout(
      () => {
        e && history.length > 1 ? history.back() : (location.href = `/play/`);
      },
      t ? 0 : 250,
    );
  }),
    r.append(a));
}
(u({
  id: `pass`,
  title: `Anti-Bot Pass`,
  icon: `star`,
  layout: `wide`,
  group: `hidden`,
  sub: i(`Вся игра без ограничений. Без автопродления`),
  render(e, n, r) {
    let a = x(`div.st-gets.pz-ticket`);
    a.innerHTML = `<div class="st-gh">${M()}<span class="ok">${v(`check`)}${i(`живой игрок`)}</span></div><h2>${i(`Весь CityRT`)}</h2>
      <div class="st-gg">${oe([`cyberpunk`, `japanese`, `futurist`])}${ne()}</div>
      <p class="st-keep">${i(`<b>Бесплатная игра остаётся бесплатной.</b> Когда Pass закончится, города с ним не пропадут: они подождут в альбоме.`)}</p>`;
    let o = x(`div.st-buybox.mn-card`);
    (e.append(x(`div.st-buy`, {}, a, o)), Rn(e, r));
    let c = !0,
      l = 0,
      u = null,
      d = [`y1`, `life`, `up_m3`, `up_y1`].includes(r.plan) ? r.plan : `y1`;
    async function f(e = {}) {
      if (!c) return;
      clearTimeout(l);
      let [t, r] = await Promise.all([I(), L()]),
        i = t.user;
      if (!i || !i.terms) {
        (U(`pass`), n.replace(`login`, { next: `pass` }));
        return;
      }
      if ((o.replaceChildren(), e.order)) return m(e, r);
      if (e.receipt) return h(t, r, e.receipt);
      p(i, r, e.note);
    }
    function p(e, t, r) {
      let a = Ie(e),
        s = (t.pass && t.pass.plans) || [],
        c = (t.providers || []).filter((e) => !(e.id === `stars` && e.test)),
        l = bn.map((e) => ({
          id: e,
          on: c.some((t) => t.id === e),
          test: c.some((t) => t.id === e && t.test),
        }));
      if (
        (/^(life|up_)/.test(d || ``) &&
          (d = (s.find((e) => e.life) || {}).id || d),
        s.some((e) => e.id === d) ||
          (d = (s.find((e) => e.id === `y1`) || s[0] || {}).id || null),
        (!u || !c.some((e) => e.id === u)) &&
          (u = bn.find((e) => c.some((t) => t.id === e)) || null),
        a.lifetime)
      ) {
        o.innerHTML = `<span class="st-badge ok">${v(`check`)}Anti-Bot Pass</span><h3>${i(`Навсегда твой`)}</h3><p class="st-mute">${i(`На этом аккаунте Pass без срока. Ничего оплачивать не нужно.`)}</p>`;
        let e = x(`button.mn-btn.primary.big`, {
          type: `button`,
          html: v(`play`) + `<span class="lb">${i(`Играть`)}</span>`,
        });
        (e.addEventListener(`click`, () => V()), o.append(e));
        return;
      }
      o.innerHTML = `<div class="st-co"><div class="st-co-a">${a.active ? `<div class="st-have-now">${v(`check`)}<span>${i(`Pass включён до <b>{date}</b>. Новые дни добавятся к этой дате.`, { date: P(ze(a.until)) })}</span></div>` : ``}
        <div class="st-acct"><span>${i(`Pass для <b>{who}</b>`, { who: P(e.email || H(e)) })}</span><button type="button" class="st-link swap">${i(`сменить`)}</button></div>
        <h4 class="st-h">${i(`Срок`)}</h4><div class="st-plans-in"></div><div class="st-bill"></div>
        <h4 class="st-h">${i(`Оплата`)}</h4>
        <div class="st-meths pz-plans" role="radiogroup" aria-label="${i(`Способ оплаты`)}"></div></div><div class="st-co-b">
        ${Tn(`st-waiver`, i(`Pass включается сразу, <b>возврата нет</b>. Мне есть 18 лет. {terms}`, { terms: Dn(`refund`, i(`Условия оплаты`)) }))}
        <button type="button" class="pz-btn st-pay locked"><span class="lb">${i(`Оплатить`)}</span></button>
        <p class="st-until"></p>
        <p class="st-msg${r ? ` bad` : ``}" role="status">${P(r || ``)}</p>
        <div class="st-howpay"><span class="ic"></span><p></p></div></div></div>`;
      let p = o.querySelector(`.st-plans-in`);
      p.addEventListener(`click`, (e) => {
        let t = e.target.closest(`[data-pz="plan"]`);
        t && ((d = t.dataset.id), g());
      });
      let m = o.querySelector(`.st-meths`);
      c.length ||
        m.after(
          x(
            `p.st-msg.bad`,
            {},
            i(`Оплата временно недоступна, загляни чуть позже.`),
          ),
        );
      for (let e of l) {
        let t = x(`button.pz-plan.st-meth` + (e.on ? `` : `.off`), {
          type: `button`,
          role: `radio`,
          "aria-checked": String(e.id === u),
          "aria-disabled": String(!e.on),
          dataset: { id: e.id },
          html: `<i class="rd"></i>${v(Z[e.id].icon)}<span class="nm"><b>${P(Z[e.id].name)}</b></span>${e.on ? `` : `<em class="soon">${i(`скоро`)}</em>`}`,
        });
        (e.on &&
          t.addEventListener(`click`, () => {
            ((u = e.id), g());
          }),
          m.append(t));
      }
      c.some((e) => e.test) &&
        m.after(
          x(`p.st-testnote`, {}, i(`Тестовая касса: деньги не списываются.`)),
        );
      let h = o.querySelector(`.st-pay`);
      function g() {
        let e = s.find((e) => e.id === d),
          t = c.find((e) => e.id === u);
        p.innerHTML = j(s, d, (e) => In(e, u));
        let n = o.querySelector(`.st-bill`),
          r = !!(e && e.life && e.full);
        ((n.innerHTML = r ? A(e) : ``),
          (n.hidden = !r),
          (h.querySelector(`.lb`).textContent = r
            ? i(`Апгрейд за {price}`, { price: In(e, u) })
            : i(`Оплатить`)));
        for (let e of m.querySelectorAll(`.st-meth`)) {
          let t = e.dataset.id === u;
          (e.classList.toggle(`on`, t),
            e.setAttribute(`aria-checked`, String(t)));
        }
        h.disabled = !(e && t);
        let l = o.querySelector(`.st-howpay`),
          f = t && Z[t.id];
        ((l.hidden = !f),
          l.classList.toggle(`tg`, !!(f && f.tg)),
          f &&
            ((l.querySelector(`.ic`).innerHTML = f.tg ? An : v(f.icon)),
            (l.querySelector(`p`).innerHTML = f.how)),
          (o.querySelector(`.st-until`).innerHTML = e
            ? e.life
              ? i(`Pass навсегда.`)
              : i(`Pass до <b>{date}</b>. Без автопродления.`, {
                  date: P(te(se(e, a.active ? a.until : 0))),
                })
            : ``));
        let g = o.querySelector(`.st-have-now`);
        g && (g.hidden = !!(e && e.life));
      }
      (g(),
        p.addEventListener(`keydown`, (e) => {
          if (!/^Arrow(Up|Down|Left|Right)$/.test(e.key)) return;
          let t = s.findIndex((e) => e.id === d),
            n = /Up|Left/.test(e.key) ? -1 : 1,
            r = s[(t + n + s.length) % s.length];
          if (r) {
            (e.preventDefault(), (d = r.id), g());
            let t = p.querySelector(`[data-id="${r.id}"]`);
            t && t.focus();
          }
        }),
        o.querySelector(`.swap`).addEventListener(`click`, async () => {
          (await F(`/api/auth/logout`, {}).catch(() => {}),
            await R(),
            U(`pass`),
            n.replace(`login`, { next: `pass` }));
        }));
      let _ = o.querySelector(`#st-waiver`);
      (o.querySelector(`.st-agree`).insertAdjacentHTML(`afterbegin`, kn),
        _.addEventListener(`change`, () => {
          (h.classList.toggle(`locked`, !_.checked),
            o.classList.toggle(`agreed`, _.checked),
            _.checked && o.querySelector(`.st-agree`).classList.remove(`need`));
        }),
        h.addEventListener(`click`, async () => {
          let e = o.querySelector(`.st-msg`);
          if (!_.checked) {
            En(o.querySelector(`.st-agree`));
            return;
          }
          ((h.disabled = !0),
            (e.className = `st-msg`),
            (e.textContent = i(`Открываем оплату…`)));
          let t = u === `stars` ? window.open(``, `_blank`) : null;
          try {
            let e = await F(`/api/pay/start`, {
              provider: u,
              plan: d,
              waiver: !0,
            });
            u === `stars`
              ? (t
                  ? (t.location.href = e.url)
                  : window.open(e.url, `_blank`, `noopener`),
                history.replaceState(
                  history.state,
                  ``,
                  `/pass?order=` + encodeURIComponent(e.order.id),
                ),
                f({ order: e.order.id, resume: e.url, method: u }))
              : (location.href = e.url);
          } catch (n) {
            (t && t.close(),
              (h.disabled = !1),
              (e.className = `st-msg bad`),
              (e.textContent = n.message),
              n.status === 409 && (await R()));
          }
        }));
    }
    function m(e, n) {
      let r = Z[e.method]
        ? Z[e.method].wait
        : i(
            `Как только платёжный сервис подтвердит оплату, здесь появится «Играть».`,
          );
      ((o.innerHTML = `<span class="st-badge wait">${i(`Ждём оплату`)}</span><h3>${i(`Почти готово`)}</h3><p class="st-mute wt">${P(r)}</p>
        <div class="st-spin" aria-hidden="true"></div>
        <div class="st-links"><a class="st-link again" target="_blank" rel="noopener" ${e.resume ? `href="${P(e.resume)}"` : `hidden`}>${i(`Открыть оплату снова`)}</a>
        <button type="button" class="st-link other">${i(`Выбрать другой способ`)}</button></div>`),
        o.querySelector(`.other`).addEventListener(`click`, () => {
          (history.replaceState(history.state, ``, s(t(), `/pass`)), f());
        }));
      let a = Date.now(),
        u = async () => {
          if (c) {
            try {
              let n = await F(`/api/orders/` + encodeURIComponent(e.order));
              if (
                (!Z[e.method] &&
                  Z[n.order.provider] &&
                  ((e.method = n.order.provider),
                  (o.querySelector(`.wt`).textContent = Z[e.method].wait)),
                n.order.url && !e.resume)
              ) {
                let e = o.querySelector(`.again`);
                ((e.href = n.order.url), (e.hidden = !1));
              }
              if (n.order.status === `paid`)
                return (
                  history.replaceState(history.state, ``, s(t(), `/pass`)),
                  await R(),
                  f({ receipt: n.order })
                );
              if ([`expired`, `failed`, `refunded`].includes(n.order.status))
                return (
                  history.replaceState(history.state, ``, s(t(), `/pass`)),
                  f({
                    note: i(
                      `Оплата не прошла или счёт истёк. Попробуй ещё раз или другой способ.`,
                    ),
                  })
                );
            } catch (e) {
              if (e.status === 404)
                return (
                  history.replaceState(history.state, ``, s(t(), `/pass`)),
                  f({ note: i(`Этот заказ не найден.`) })
                );
            }
            l = setTimeout(u, Date.now() - a < 12e4 ? 2500 : 8e3);
          }
        };
      u();
    }
    function h(e, t, n) {
      let r = Ie(e.user);
      o.innerHTML = `<div class="st-okhead">${M()}<span class="ok">${v(`check`)}${i(`оплачено`)}</span></div><h3>${i(`Спасибо! Pass включён`)}</h3>
        <p class="st-mute">${r.lifetime ? i(`Навсегда на этом аккаунте.`) : r.until ? i(`Вся игра до <b>{date}</b>: все стили, карты, онлайн и прогулка.`, { date: P(ze(r.until)) }) : i(`Всё открыто.`)}</p>
        ${
          n
            ? `<dl class="st-receipt"><dt>${i(`Заказ`)}</dt><dd>${P(n.id)}</dd><dt>${i(`Срок`)}</dt><dd>${P(Fn[n.plan] || ``)}</dd><dt>${i(`Способ`)}</dt><dd>${P(xn[n.provider] || n.provider)}</dd>
          <dt>${i(`Сумма`)}</dt><dd>${P(Cn(n))}</dd><dt>${i(`Дата`)}</dt><dd>${P(wn(n.paid || n.created))}</dd></dl>`
            : ``
        }`;
      let a = x(`button.pz-btn.st-pay`, {
        type: `button`,
        html: `<span class="lb">${i(`Играть`)}</span>`,
      });
      (a.addEventListener(`click`, () => {
        ((a.querySelector(`.lb`).textContent = i(`Открываем…`)), V());
      }),
        o.append(a));
    }
    let g = String(r.status || ``).toLowerCase();
    return (
      r.order && (g === `canceled` || g === `cancelled` || g === `failed`)
        ? (history.replaceState(history.state, ``, s(t(), `/pass`)),
          f({
            note: i(
              g === `failed`
                ? `Оплата не прошла. Попробуй ещё раз или другой способ.`
                : `Оплата отменена, деньги не списаны. Можно выбрать другой способ.`,
            ),
          }))
        : f(r.order ? { order: r.order } : {}),
      () => {
        ((c = !1), clearTimeout(l));
      }
    );
  },
}),
  u({
    id: `account`,
    title: i(`Мой аккаунт`),
    icon: `heart`,
    layout: `narrow`,
    group: `hidden`,
    render(e, t) {
      let n = x(`div.st-acc`);
      e.append(n);
      let r = !0;
      async function a() {
        let [e, a] = await Promise.all([I(), L()]);
        if (!r) return;
        let o = e.user;
        if (!o) {
          t.replace(`login`);
          return;
        }
        let s = Ie(o),
          c = Re(o),
          l = H(o);
        n.innerHTML = `<div class="st-who"><span class="av">${c ? P(c) : jn}</span><div><b>${P(l)}</b>
          <small>${P(o.email && l !== o.email ? o.email + `, ` : ``)}${o.tg ? i(`вход через Telegram`) : o.google ? i(`вход через Google`) : i(`вход по почте`)}</small></div></div>
        <div class="st-have ${s.active ? `ok` : ``}"><div><span class="st-badge ${s.active ? `ok` : ``}">${s.active ? `Anti-Bot Pass` : i(`Бесплатная игра`)}</span>
          <p>${s.active ? (s.lifetime ? i(`Pass навсегда.`) : i(`Pass до {date}.`, { date: P(ze(s.until)) })) : s.until ? i(`Pass закончился {date}. Города с Pass ждут тебя в альбоме.`, { date: P(ze(s.until)) }) : i(`Три стиля, три карты, кампании и испытание дня.`)}</p></div></div>
        <div class="mn-row acts"></div>`;
        let u = n.querySelector(`.acts`),
          d = (e, t, n, r) => {
            let i = x(`button.mn-btn${e}`, {
              type: `button`,
              html: `${v(t)}<span>${P(n)}</span>`,
            });
            (i.addEventListener(`click`, r), u.append(i));
          };
        if (
          (d(`.primary`, `play`, i(`Играть`), () => V()),
          s.active &&
            !s.lifetime &&
            d(``, `star`, i(`Продлить Pass`), () => t.go(`pass`)),
          !s.active)
        ) {
          let e = x(`div.pz-ticket.st-accpass`, {
              html: `<div class="ap-top">${M()}</div><h3>${i(`Весь CityRT`)}</h3>${ae(4)}<div class="pz-perf"></div>
          <div class="ap-buy"><div class="pz-price"><b>${P(a.monthly || `$0.50`)}</b><span>${i(`в месяц`)}</span></div></div><p class="pz-fine">${i(`Без автопродления. Год вдвое выгоднее.`)}</p>`,
            }),
            n = x(`button.pz-btn`, { type: `button` }, i(`Открыть всё`));
          (n.addEventListener(`click`, () => t.go(`pass`)),
            e.querySelector(`.ap-buy`).append(n),
            u.after(e));
        }
        let f = (e) => e.status !== `pending` || Date.now() - e.created < 72e5,
          p = (e.orders || []).filter(
            (e) => f(e) && (e.status !== `pending` || e.url),
          );
        p.length &&
          n.append(
            x(`div.st-orders`, {
              html: `<b>${i(`Платежи`)}</b><table><tbody>${p.map((e) => `<tr><td>${P(wn(e.created))}</td><td>${P(Fn[e.plan] || i(`покупка`))}</td><td>${P(xn[e.provider] || e.provider)}</td><td>${P(Cn(e))}</td><td class="s ${P(e.status)}">${P(Sn[e.status] || e.status)}</td></tr>`).join(``)}</tbody></table>`,
            }),
          );
        let m = x(
          `button.st-link.out`,
          { type: `button` },
          i(`Выйти из аккаунта`),
        );
        (m.addEventListener(`click`, async () => {
          (await F(`/api/auth/logout`, {}).catch(() => {}),
            await R(),
            t.close());
        }),
          n.append(x(`div.st-accfoot`, {}, m)));
      }
      return (
        a(),
        () => {
          r = !1;
        }
      );
    },
  }),
  u({
    id: `desktop`,
    title: i(`Вход в приложение`),
    icon: `heart`,
    layout: `narrow`,
    group: `hidden`,
    render(e, t) {
      let n = x(`div.st-acc`);
      e.append(n);
      let r = !0;
      return (
        (async () => {
          let { user: e } = await I();
          if (!r) return;
          let a = qe();
          if (!a) {
            t.replace(e ? `account` : `home`);
            return;
          }
          if (!e) {
            (U(`desktop`), t.replace(`login`));
            return;
          }
          let o = H(e),
            s = Re(e);
          n.innerHTML = `<div class="st-who"><span class="av">${s ? P(s) : jn}</span><div><b>${P(o)}</b>
          <small>${e.tg ? i(`вход через Telegram`) : e.google ? i(`вход через Google`) : i(`вход по почте`)}</small></div></div>
        <p class="st-lead">${i(`Открыть этот аккаунт в приложении CityRT.com на этом компьютере?`)}</p>
        <div class="mn-row acts"></div>
        <p class="st-msg" role="status" aria-live="polite"></p>`;
          let c = (e, t) => {
              let r = n.querySelector(`.st-msg`);
              ((r.textContent = e || ``),
                (r.className = `st-msg` + (t ? ` ` + t : ``)));
            },
            l = x(`button.mn-btn.primary`, {
              type: `button`,
              html: `${v(`play`)}<span>${P(i(`Открыть в приложении`))}</span>`,
            });
          l.addEventListener(`click`, async () => {
            ((l.disabled = !0), c(``));
            try {
              (await F(`/api/auth/desktop/approve`, { challenge: a }),
                c(
                  i(`Готово: вернись в приложение. Эту вкладку можно закрыть.`),
                  `ok`,
                ));
            } catch (e) {
              (c(e.message, `bad`), (l.disabled = !1));
            }
          });
          let u = x(`button.st-link`, { type: `button` }, i(`Другой аккаунт`));
          (u.addEventListener(`click`, async () => {
            (await F(`/api/auth/logout`, {}).catch(() => {}),
              await R(),
              U(`desktop`),
              t.replace(`login`));
          }),
            n.querySelector(`.acts`).append(l, u));
        })().catch(() => {}),
        () => {
          r = !1;
        }
      );
    },
  }));
var zn = (e, t) =>
    t.getBoundingClientRect().top -
    e.getBoundingClientRect().top +
    e.scrollTop -
    8,
  Bn = [
    [`terms`, i(`Соглашение`)],
    [`refund`, i(`Оплата и возврат`)],
    [`privacy`, i(`Конфиденциальность`)],
    [`conduct`, i(`Правила поведения`)],
    [`contacts`, i(`Поддержка`)],
  ],
  Vn = (t) => {
    let n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t || ``);
    return n
      ? i(`{dm} {y} года`, {
          dm: e(new Date(+n[1], n[2] - 1, +n[3]), {
            day: `numeric`,
            month: `long`,
          }),
          y: n[1],
        })
      : ``;
  },
  Q = (e, t, n) =>
    `<h3>${e}. ${t}</h3>${n.map((t, n) => `<p><b class="n">${e}.${n + 1}.</b> ${t}</p>`).join(``)}`,
  Hn = (e) => {
    let t = e.seller || {},
      n = t.name
        ? P(t.name)
        : `<i>${i(`[продавец: заполните SELLER_NAME]`)}</i>`,
      r = t.email
        ? `<a href="mailto:${P(t.email)}">${P(t.email)}</a>`
        : `<i>${i(`[почта поддержки: заполните SUPPORT_EMAIL]`)}</i>`,
      a = P(location.host),
      o = Vn(e.terms && e.terms.ver),
      s = o
        ? `<p class="st-ed">${i(`Редакция от {date}`, { date: o })}</p>`
        : ``,
      c = `<h2 id="terms">${i(`Пользовательское соглашение`)}</h2>${s}
  <p>${i(`Это соглашение (далее «Соглашение») заключается между {seller} (далее «Продавец», «мы») и вами (далее «Пользователь», «вы») и определяет условия использования сайта {site} и игры CityRT (вместе — «Сервис»). Соглашение является публичной офертой.`, { seller: n, site: a })}</p>
  ${Q(1, i(`Принятие условий`), [i(`Вы принимаете Соглашение, отметив поле «Принимаю пользовательское соглашение, политику конфиденциальности и правила поведения» при входе или регистрации. Без этого пользоваться Сервисом нельзя. Если вы не согласны хотя бы с одним пунктом, не пользуйтесь Сервисом.`), i(`Частью Соглашения являются <a href="#refund">Условия оплаты и возврата</a>, <a href="#privacy">Политика конфиденциальности</a> и <a href="#conduct">Правила поведения</a>.`), i(`Покупая Anti-Bot Pass, вы дополнительно принимаете Условия оплаты и возврата, отметив поле согласия на странице оплаты. Оплата означает полное и безоговорочное принятие оферты.`), i(`Продавец вправе в любой момент изменить Соглашение и другие документы. Новая редакция действует с момента публикации на этой странице. При существенных изменениях Сервис попросит принять новую редакцию при следующем входе; без этого играть и покупать нельзя. Продолжая пользоваться Сервисом, вы соглашаетесь с действующей редакцией.`)])}
  ${Q(2, i(`Аккаунт`), [i(`Вход выполняется через Google или по одноразовому коду на почту. Один аккаунт на одного человека. Вы отвечаете за доступ к своей почте и Google-аккаунту; всё, что сделано с вашего аккаунта, считается сделанным вами.`), i(`Пользоваться Сервисом могут лица от 18 лет. Лицо младше 18 лет может пользоваться бесплатной частью Сервиса только с согласия законного представителя, который принимает Соглашение от его имени и отвечает за его действия. Покупать Anti-Bot Pass могут только совершеннолетние.`), i(`Аккаунт и Anti-Bot Pass нельзя передавать, продавать, сдавать в пользование или делить с другими людьми.`), i(`Продавец вправе по своему усмотрению, без предварительного уведомления, без объяснения причин и без какой-либо компенсации ограничить доступ к Сервису, снять Anti-Bot Pass, обнулить результаты, удалить города или заблокировать аккаунт, в том числе при нарушении Соглашения, оспаривании платежа, мошенничестве, попытках взлома или обхода ограничений, использовании ботов и программ, дающих преимущество.`)])}
  ${Q(3, i(`Сервис и Anti-Bot Pass`), [i(`Часть Сервиса бесплатна. Anti-Bot Pass открывает дополнительные возможности на оплаченный срок. Состав бесплатной части и Anti-Bot Pass описан на сайте в момент покупки.`), i(`Anti-Bot Pass предоставляет вам простое (неисключительное), непередаваемое, отзывное право пользоваться дополнительными возможностями Сервиса для личного некоммерческого использования на оплаченный срок. Anti-Bot Pass не является денежным средством, ценной бумагой или имуществом, не обменивается и не выкупается.`), i(`Срок Anti-Bot Pass считается со дня оплаты. Автопродления нет. Новая оплата добавляет дни к уже оплаченному сроку. После окончания срока остаётся бесплатная часть; города, построенные с Anti-Bot Pass, открываются снова только с ним.`), i(`Anti-Bot Pass «Навсегда» оплачивается один раз и действует без срока, пока работает Сервис и аккаунт не заблокирован. Тем, кто уже оплатил Anti-Bot Pass на срок, «Навсегда» может предлагаться как апгрейд по сниженной цене, указанной на странице оплаты; уже оплаченные дни при этом в деньги не пересчитываются.`), i(`Сервис постоянно меняется. Продавец вправе в любой момент добавлять, изменять и убирать стили, карты, режимы, здания и другие возможности, менять их распределение между бесплатной частью и Anti-Bot Pass, приостанавливать и прекращать работу Сервиса полностью или частично. Это не является нарушением Соглашения и не даёт права на возврат денег или компенсацию.`), i(`Результаты в игре (города, деньги в игре, ранги, места в таблицах) не имеют денежной стоимости и не принадлежат вам как имущество.`)])}
  ${Q(4, i(`Интеллектуальная собственность`), [i(`Игра, её код, графика, музыка, тексты, названия и логотипы принадлежат Продавцу или его лицензиарам. Соглашение не передаёт вам никаких прав на них, кроме права пользоваться Сервисом по Соглашению.`), i(`Запрещено: копировать, скачивать, распространять, выкладывать и перепродавать игру или её части; дизассемблировать, декомпилировать, исследовать и изменять код; обходить ограничения бесплатной части и защиту; создавать копии и зеркала Сервиса; автоматизировать игру, подделывать результаты, использовать ошибки; создавать нагрузку на сервер и мешать работе Сервиса.`), i(`Скриншоты, видео и трансляции игры можно делать и публиковать, в том числе с монетизацией, если это не нарушает пункт 4.2.`), i(`Города, названия и сообщения, которые вы создаёте, вы предоставляете Продавцу на безвозмездной основе, без ограничения территории и на весь срок хранения: Продавец вправе хранить, копировать, передавать другим игрокам комнаты и показывать их в Сервисе, чтобы Сервис работал.`)])}
  ${Q(5, i(`Игра вместе`), [i(`В совместной игре действуют <a href="#conduct">Правила поведения</a>. Хозяин комнаты сам решает, кого пускать, кто строит и кто смотрит, может выгнать и закрыть вход; игроки комнаты могут закрыть вход голосованием.`), i(`Продавец не проверяет комнаты, чат, названия и действия игроков и не отвечает за них, в том числе за изменения и разрушения в общем городе. Приглашайте только тех, кому доверяете.`)])}
  ${Q(6, i(`Отказ от гарантий`), [i(`Сервис предоставляется «как есть» и «как доступно». Продавец не даёт никаких гарантий, прямых или подразумеваемых, в том числе что Сервис будет работать без перерывов и ошибок, на вашем устройстве и в вашем браузере, с нужной скоростью, что он подойдёт для ваших целей и что города, сохранения и прогресс не будут потеряны.`), i(`Проверьте бесплатную игру на своём устройстве до покупки Anti-Bot Pass. Покупая его, вы подтверждаете, что сделали это.`), i(`Города хранятся в браузере и в облачной копии; Продавец не гарантирует их сохранность и не восстанавливает потерянные данные.`)])}
  ${Q(7, i(`Ограничение ответственности`), [i(`В максимальной степени, допустимой применимым правом, Продавец не несёт ответственности ни за какие убытки: прямые и косвенные, упущенную выгоду, потерю данных, городов, сохранений и прогресса, моральный вред; за перерывы и ошибки в работе Сервиса; за действия других игроков; за работу Google, почтовых, платёжных сервисов, хостинга и сетей связи; за невозможность пользоваться Сервисом по любой причине.`), i(`Если ответственность Продавца не может быть исключена по закону, её общий размер по всем требованиям ограничен суммой, которую вы заплатили Продавцу за Anti-Bot Pass за 3 месяца до события, ставшего основанием требования. За бесплатную часть Сервиса ответственность ограничена нулём.`), i(`Вы возмещаете Продавцу убытки, расходы и штрафы, возникшие из-за нарушения вами Соглашения или закона, в том числе из-за необоснованного оспаривания платежа.`), i(`Продавец не отвечает за неисполнение обязательств из-за обстоятельств вне его разумного контроля: сбоев оборудования и сетей, атак, действий властей, платёжных и иных сервисов, стихийных бедствий.`)])}
  ${Q(8, i(`Споры и применимое право`), [i(`К Соглашению применяется право страны регистрации Продавца, если обязательные нормы закона не требуют иного.`), i(`До обращения в суд или к платёжному сервису вы направляете претензию в <a href="#contacts">поддержку</a> с почты аккаунта. Срок ответа: 30 дней.`), i(`Споры рассматриваются судом по месту нахождения Продавца, если закон не устанавливает иную подсудность.`)])}
  ${Q(9, i(`Прочее`), [i(`Если какое-либо положение Соглашения признано недействительным, остальные продолжают действовать; недействительное положение применяется в максимально допустимом законом объёме.`), i(`Продавец может передать свои права и обязанности по Соглашению другому лицу. Вы не можете передать свои права без согласия Продавца.`), i(`Уведомления Продавец публикует на сайте или отправляет на почту аккаунта. Соглашение составлено на русском языке; переводы, если появятся, носят справочный характер.`)])}`,
      l = `<h2 id="refund">${i(`Условия оплаты и возврата`)}</h2>${s}
  <p class="st-key">${i(`<b>Возврата нет.</b> Anti-Bot Pass включается сразу после оплаты, поэтому деньги за него не возвращаются ни полностью, ни частично.`)}</p>
  ${Q(1, i(`Цена и оплата`), [i(`Цена и срок Anti-Bot Pass указаны на странице оплаты в момент покупки, в долларах США или в Telegram Stars. Платёжный сервис может добавить налог или комиссию вашей страны.`), i(`Оплата принимается через платёжные сервисы: Whop (банковская карта, Apple Pay, Google Pay), OxaPay (криптовалюта) и Telegram Stars, если способ включён. К оплате применяются и правила этих сервисов. Продавец не получает и не хранит данные карт и ключи кошельков.`), i(`Криптовалюта: счёт выставляется в долларах США и действует 60 минут; сеть и монету выбираете вы, комиссию сети платите вы. Anti-Bot Pass включается только при полной оплате счёта. Недоплата, оплата после истечения счёта, перевод в другой сети, на другой адрес или в другой монете не возвращаются.`)])}
  ${Q(2, i(`Предоставление доступа`), [i(`Anti-Bot Pass включается на вашем аккаунте автоматически, как только платёжный сервис подтвердит оплату: обычно сразу, для криптовалюты после подтверждений в сети.`), i(`Если оплата подтверждена, а Anti-Bot Pass не включился, напишите в <a href="#contacts">поддержку</a> с почтой аккаунта и номером заказа: мы включим его вручную. Это единственный способ решения такой проблемы; деньги при этом не возвращаются.`)])}
  ${Q(3, i(`Отказ от возврата`), [i(`Перед оплатой вы отмечаете поле «Pass включается сразу, возврата нет. Мне есть 18 лет». Этим вы: просите предоставить доступ к цифровому контенту сразу после оплаты; подтверждаете, что с этого момента теряете право отказаться от покупки, если такое право предусмотрено законом вашей страны; соглашаетесь, что возврата нет. Время согласия хранится вместе с заказом.`), i(`Деньги не возвращаются ни при каких обстоятельствах, в том числе если вы передумали; не играли или играли мало; срок Anti-Bot Pass истёк или не использован; аккаунт заблокирован или Anti-Bot Pass снят за нарушение; игра не работает или работает медленно на вашем устройстве; возможности игры изменились или убраны; Сервис приостановлен или прекращён; цена снизилась; вы выбрали не тот срок или способ оплаты; покупку сделал другой человек, в том числе несовершеннолетний, с вашего аккаунта или вашим платёжным средством.`), i(`Повторная оплата не возвращается: её дни добавляются к сроку Anti-Bot Pass.`), i(`Оплата Anti-Bot Pass «Навсегда», в том числе апгрейда, тоже не возвращается.`), i(`Если право на возврат прямо предусмотрено обязательной нормой закона, которую нельзя изменить договором, возврат возможен только в пределах этой нормы, по претензии в поддержку. Этот пункт не создаёт других оснований для возврата.`)])}
  ${Q(4, i(`Оспаривание платежа`), [i(`Если вы оспорите платёж через банк, платёжный сервис или Telegram (chargeback), Anti-Bot Pass снимается, а аккаунт может быть заблокирован навсегда.`), i(`Продавец вправе оспорить такое требование и передать платёжному сервису данные о покупке: заказ, время согласия с этими условиями, сведения о входах и использовании Сервиса.`)])}`,
      u = `<h2 id="privacy">${i(`Политика конфиденциальности`)}</h2>${s}
  <p>${i(`Политика описывает, какие данные Продавец ({seller}, оператор данных) обрабатывает в Сервисе, зачем и как долго. Принимая Соглашение, вы даёте согласие на такую обработку.`, { seller: n })}</p>
  ${Q(1, i(`Какие данные мы обрабатываем`), [i(`<b>Аккаунт:</b> адрес почты; при входе через Google также идентификатор и имя Google-аккаунта; дата создания аккаунта; редакция документов, которую вы приняли, и время согласия.`), i(`<b>Вход:</b> одноразовые коды хранятся в виде хеша 10 минут; ключ сессии хранится в виде хеша 60 дней.`), i(`<b>Покупки:</b> способ оплаты, срок, сумма, валюта, даты, номера заказа и платежа в платёжном сервисе, время согласия с условиями оплаты; для Telegram Stars также номер Telegram-аккаунта, с которого пришла оплата.`), i(`<b>Города:</b> облачные копии ваших городов (последние 3 версии каждого города), их названия и сведения для альбома.`), i(`<b>Статистика игры:</b> случайный номер браузера и, если вы вошли, аккаунт; открытые страницы и инструменты, длительность игры, размер и ранг города, частота кадров, время загрузки, тип устройства и браузера, тексты ошибок. Без IP-адреса и без содержимого городов.`), i(`<b>Испытание дня:</b> ваш результат и имя, которое показывается в таблице.`), i(`<b>IP-адрес:</b> в журналах сервера и в защите от перебора.`), i(`<b>Переписка</b> с поддержкой.`), i(`<b>Совместная игра:</b> сервер пересылает данные общего города, курсоры, метки и сообщения чата между игроками комнаты и не сохраняет их. Закрытия входа в комнату хранятся только пока существует комната.`)])}
  ${Q(2, i(`Что хранится на вашем устройстве`), [i(`Одна cookie <code>crt_sid</code>: держит вас в аккаунте, 60 дней. Других cookie Сервис не ставит, рекламы и сторонних трекеров нет.`), i(`В хранилище браузера: ваши города и настройки игры, случайный номер браузера для статистики, служебные ключи совместной игры.`), i(`На странице входа загружается кнопка Google; Google обрабатывает данные по своей политике конфиденциальности.`)])}
  ${Q(3, i(`Зачем`), [i(`Чтобы вы могли войти, играть, хранить города и пользоваться совместной игрой; чтобы принять оплату и включить Anti-Bot Pass; чтобы отвечать в поддержке.`), i(`Чтобы защищать Сервис от ботов, перебора, мошенничества и оспаривания платежей, и чтобы подтверждать ваше согласие с документами.`), i(`Чтобы улучшать игру по обобщённой статистике.`), i(`Чтобы исполнять требования закона.`)])}
  ${Q(4, i(`Кому передаются данные`), [i(`Только тем, кто делает свою часть работы: Google (вход), Resend (письма с кодом входа), Whop, OxaPay и Telegram (оплата), хостинг-провайдер, на серверах которого работает Сервис. Мы не продаём данные и не передаём их для рекламы.`), i(`Государственным органам по законному запросу, а также правопреемнику Продавца при передаче Сервиса.`), i(`Серверы Сервиса и указанных компаний могут находиться в другой стране, чем вы. Принимая Политику, вы соглашаетесь на такую трансграничную передачу.`)])}
  ${Q(5, i(`Сколько храним`), [i(`Аккаунт и города: пока существует аккаунт. Удалённый в альбоме город удаляется и из облака.`), i(`Статистика игры: до 180 дней. IP-адреса: до 30 дней. Ключи сессий: 60 дней.`), i(`Записи о платежах и согласиях: столько, сколько требует закон и сколько нужно для разрешения споров о платежах.`), i(`Резервные копии базы обновляются и удаляются по своему циклу.`)])}
  ${Q(6, i(`Ваши права`), [i(`Вы можете запросить копию своих данных, исправление или удаление аккаунта: напишите в <a href="#contacts">поддержку</a> с почты аккаунта. Срок ответа: 30 дней.`), i(`При удалении аккаунта удаляются почта, данные входа, имя, сессии, города в облаке, результаты испытания дня и статистика, связанная с аккаунтом. Записи о платежах сохраняются в объёме, нужном по закону и для споров о платежах, а Anti-Bot Pass не возвращается и не компенсируется.`), i(`Вы можете отозвать согласие, перестав пользоваться Сервисом и удалив аккаунт.`)])}
  ${Q(7, i(`Защита данных`), [i(`Соединение с сайтом шифруется (HTTPS), коды входа и ключи сессий хранятся только в виде хешей, доступ к базе ограничен. Ни одна система не защищена полностью; в максимальной степени, допустимой законом, Продавец не отвечает за неправомерный доступ третьих лиц.`), i(`Если вам меньше 18 лет и законный представитель не давал согласия, не пользуйтесь Сервисом. Законный представитель может потребовать удалить аккаунт через поддержку.`)])}`,
      d = `<h2 id="conduct">${i(`Правила поведения`)}</h2>${s}
  ${Q(1, i(`Нельзя`), [i(`Оскорблять, угрожать, травить, разжигать ненависть, публиковать сексуальные, жестокие и незаконные материалы, в том числе в именах, названиях городов, улиц и районов и в чате.`), i(`Спамить, рекламировать, выдавать себя за Продавца, поддержку или другого игрока.`), i(`Использовать читы, ботов, изменённые клиенты и ошибки игры; подделывать результаты испытания дня; мешать работе сервера.`), i(`Злоупотреблять голосованием за бан, продавать и передавать аккаунты и Anti-Bot Pass.`)])}
  ${Q(2, i(`Комнаты`), [i(`Хозяин комнаты решает, кто строит, а кто только смотрит, может выгнать игрока и закрыть ему вход в комнату, а также открыть вход снова.`), i(`Игроки комнаты могут закрыть вход голосованием: предложение действует 30 секунд, голос хозяина решает сразу, иначе нужно больше половины голосов. Бан действует только в этой комнате.`), i(`Ссылка-приглашение открывает доступ к вашему городу. Отправляйте её только тем, кому доверяете.`)])}
  ${Q(3, i(`Последствия`), [i(`За нарушение Продавец может без предупреждения и без компенсации ограничить доступ к совместной игре, обнулить результаты, снять Anti-Bot Pass и заблокировать аккаунт. Деньги при этом не возвращаются.`), i(`Сообщить о нарушении можно в <a href="#contacts">поддержку</a>: код комнаты, время, имя игрока.`)])}`,
      f = ce(e.social || {}, { dev: !!e.dev }),
      p = `<h2 id="contacts">${i(`Поддержка`)}</h2>
  <p>${i(`Поддержка: {mail}`, { mail: r })}</p>
  ${f ? `<p>${i(`Мы в соцсетях: там чаты игроков, новости и видео.`)}</p><div class="st-rsoc">${ce(e.social || {}, { big: !0, dev: !!e.dev })}</div>` : ``}`;
    return c + l + u + d + p;
  };
u({
  id: `rules`,
  title: i(`Правила`),
  icon: `help`,
  layout: `wide`,
  group: `hidden`,
  scroll: `inner`,
  sub: i(`Соглашение, оплата, конфиденциальность и правила поведения`),
  render(e) {
    let t = x(`nav.st-toc`, { "aria-label": i(`Документы`) }),
      n = x(`article.st-doc.st-legal.mn-scroll`),
      r = [],
      a = (e) => {
        for (let [t, n] of r) t.classList.toggle(`on`, n === e);
      };
    for (let [e, i] of Bn) {
      let o = x(`button.st-chip`, { type: `button` }, i);
      (o.addEventListener(`click`, () => {
        let t = n.querySelector(`#` + e);
        (t && n.scrollTo({ top: zn(n, t), behavior: `smooth` }),
          history.replaceState(history.state, ``, `#` + e),
          a(e));
      }),
        t.append(o),
        r.push([o, e]));
    }
    (e.append(t, n),
      n.addEventListener(
        `scroll`,
        () => {
          let e = Bn[0][0];
          for (let [t] of Bn) {
            let r = n.querySelector(`#` + t);
            r && zn(n, r) <= n.scrollTop + 40 && (e = t);
          }
          a(e);
        },
        { passive: !0 },
      ),
      L().then((e) => {
        n.innerHTML = Hn(e);
        let t = location.hash.slice(1),
          r = t && n.querySelector(`#` + CSS.escape(t));
        r
          ? requestAnimationFrame(() => {
              ((n.scrollTop = zn(n, r)), a(t));
            })
          : a(Bn[0][0]);
      }));
  },
});
var Un = (e) => e[t()] || e.en || e.ru || Object.values(e)[0] || ``,
  Wn = (t) => {
    let n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
    return n
      ? e(new Date(+n[1], n[2] - 1, +n[3]), {
          day: `numeric`,
          month: `long`,
          year: `numeric`,
        }).replace(/\s?г\.$/, ``)
      : t;
  },
  Gn = (e) =>
    Un(e || {})
      .split(
        `
`,
      )
      .map((e) => e.replace(/^\s*[-–—*•]\s*/, ``).trim())
      .filter(Boolean),
  Kn = new Map(),
  qn = (e) => (
    Kn.has(e) ||
      Kn.set(
        e,
        F(`/api/changes?page=` + e).catch((t) => {
          throw (Kn.delete(e), t);
        }),
      ),
    Kn.get(e)
  );
function Jn(e, t) {
  let n = new Set([1, t, e - 1, e, e + 1].filter((e) => e >= 1 && e <= t));
  for (let e of [...n]) n.has(e + 2) && !n.has(e + 1) && n.add(e + 1);
  let r = [];
  return (
    [...n]
      .sort((e, t) => e - t)
      .forEach((e, t, n) => {
        (t && e - n[t - 1] > 1 && r.push(0), r.push(e));
      }),
    r
  );
}
u({
  id: `changes`,
  title: i(`Изменения`),
  icon: `album`,
  layout: `wide`,
  group: `hidden`,
  sub: i(`Что нового в городе`),
  render(e, t, n = {}) {
    let r = x(`div.st-changes`),
      a = x(`nav.st-pager`, { "aria-label": i(`Страницы`) });
    e.append(r, a);
    let o = Math.max(1, parseInt(n.page, 10) || 1),
      s = 1,
      c = () => {
        (r.replaceChildren(
          ...Array.from({ length: 6 }, (e, t) =>
            x(`section.st-ghost`, {
              "aria-hidden": `true`,
              html: `<i class="d"></i>${`<i></i>`.repeat(2 + (t % 3))}`,
            }),
          ),
        ),
          r.setAttribute(`aria-busy`, `true`));
      };
    function l(e, t) {
      if ((a.replaceChildren(), t < 2)) return;
      let n = (t, n, r, a = !1) => {
        let o = x(`button.st-pg` + (t === e && !n ? `.on` : ``), {
          type: `button`,
          "aria-label": n || i(`Страница {n}`, { n: t }),
          ...(t === e && !n ? { "aria-current": `page` } : {}),
          html: r,
        });
        return (
          a ? (o.disabled = !0) : o.addEventListener(`click`, () => u(t)),
          o
        );
      };
      a.append(n(e - 1, i(`Предыдущая страница`), `‹`, e <= 1));
      for (let r of Jn(e, t))
        a.append(r ? n(r, null, String(r)) : x(`span.st-pg-gap`, {}, `…`));
      a.append(n(e + 1, i(`Следующая страница`), `›`, e >= t));
    }
    async function u(t) {
      ((o = t), Kn.has(t) || (c(), l(t, s)));
      let n;
      try {
        n = await qn(t);
      } catch (e) {
        o === t &&
          (r.replaceChildren(x(`p.st-note`, {}, e.message)),
          r.removeAttribute(`aria-busy`));
        return;
      }
      if (o !== t) return;
      r.removeAttribute(`aria-busy`);
      let a = (n.items || [])
        .map((e) => ({ day: e.day, lines: Gn(e.texts) }))
        .filter((e) => e.lines.length);
      (a.length
        ? r.replaceChildren(
            ...a.map((e) =>
              x(`section`, {
                html: `<h3>${P(Wn(e.day))}</h3><ul>${e.lines.map((e) => `<li>${P(e)}</li>`).join(``)}</ul>`,
              }),
            ),
          )
        : r.replaceChildren(
            x(`p.st-note`, {}, i(`Скоро здесь появятся первые записи`)),
          ),
        (s = n.pages),
        l(n.page, n.pages),
        n.page !== t && (o = n.page));
      let u = n.page > 1 ? `/changes?page=` + n.page : `/changes`;
      location.pathname + location.search !== u &&
        history.replaceState(history.state, ``, u);
      let d = e.closest(`.mn-body`);
      (d && (d.scrollTop = 0),
        n.page < n.pages && qn(n.page + 1).catch(() => {}));
    }
    u(o);
  },
});
var Yn = null,
  Xn = new Set(),
  Zn = (e = !1) => ((e || !Yn) && (Yn = F(`/api/vote`).catch(() => null)), Yn);
function Qn(e) {
  Yn = Promise.resolve(e);
  for (let t of Xn)
    try {
      t(e);
    } catch (e) {
      console.error(e);
    }
}
(De(() => Zn(!0).then(Qn)),
  u({
    id: `vote`,
    title: i(`Голосование`),
    icon: `people`,
    layout: `narrow`,
    group: `hidden`,
    sub: i(`Откроем стиль бесплатно для всех`),
    render(e, t) {
      t.replace(`home`);
    },
  }));
var $n = () => location.origin + `/app` + N(ye(location.search)),
  $ = {
    share: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 9.5H6.4v10.2h11.2V9.5H16"/><path d="M12 3.4v11.2M8.4 6.9 12 3.4l3.6 3.5"/></svg>`,
    dots: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="18.5" r="1.7"/></svg>`,
    dotsH: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18.5" cy="12" r="1.7"/></svg>`,
    burger: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"/></svg>`,
    home: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.4v7.2M8.4 12h7.2"/></svg>`,
    phoneAdd: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2.8" width="11" height="18.4" rx="2.4"/><path d="M12 8.6v6M9 11.6h6"/></svg>`,
    ok: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.6l4.4 4.4L19 7.4"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.8" width="10" height="18.4" rx="2.4"/><path d="M11 18h2"/></svg>`,
    link: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.6 13.9 14.3 9.9M7 14.6Q4.6 16.8 6.3 18.9q2.1 1.7 4.3-.7l1.8-1.9M17 9.4q2.4-2.2.7-4.3-2.1-1.7-4.3.7l-1.8 1.9"/></svg>`,
  },
  er = (e, t, n) =>
    `<li class="ap-st"><i class="ap-n">${e}</i><span class="ap-g">${t}</span><span class="ap-tx">${P(n)}</span></li>`,
  tr = (e, t, n = ``) =>
    x(`button.ap-btn${e}`, {
      type: `button`,
      html: `${n}<span>${P(t)}</span>`,
    });
function nr(
  e = navigator.userAgent || ``,
  t = /Macintosh/.test(e) && navigator.maxTouchPoints > 1,
) {
  let n = /iPad/.test(e) || t,
    r = /iPhone|iPod/.test(e) || n,
    a = i(`На экран «Домой»`),
    o = i(`Добавить`);
  if (r) {
    let t = [$.dotsH, i(`••• в меню «Поделиться»`)];
    return /CriOS/.test(e)
      ? {
          name: `Chrome`,
          steps: [
            [$.share, i(`«Поделиться» в адресной строке`)],
            t,
            [$.home, a],
            [$.ok, o],
          ],
        }
      : /FxiOS/.test(e)
        ? {
            name: `Firefox`,
            steps: [
              [$.share, i(`«Поделиться» в адресной строке`)],
              t,
              [$.home, a],
              [$.ok, o],
            ],
          }
        : /EdgiOS/.test(e)
          ? {
              name: `Edge`,
              steps: [
                [$.burger, i(`Меню ≡ внизу`)],
                [$.share, i(`Поделиться`)],
                t,
                [$.home, a],
              ],
            }
          : /YaBrowser/.test(e)
            ? {
                name: i(`Яндекс Браузер`),
                steps: [
                  [$.dotsH, i(`Меню ••• внизу`)],
                  [$.share, i(`Поделиться`)],
                  t,
                  [$.home, a],
                ],
              }
            : /OPiOS|OPT\//.test(e)
              ? {
                  name: `Opera`,
                  steps: [
                    [$.burger, i(`Меню ≡ внизу`)],
                    [$.share, i(`Поделиться`)],
                    t,
                    [$.home, a],
                  ],
                }
              : +((/Version\/(\d+)/.exec(e) || [])[1] || 0) >= 26
                ? {
                    name: `Safari`,
                    steps: [
                      [$.share, i(`Поделиться`)],
                      t,
                      [$.home, a],
                      [$.ok, i(`«Открыть как веб-приложение» → «Добавить»`)],
                    ],
                  }
                : {
                    name: `Safari`,
                    steps: [
                      [
                        $.share,
                        i(
                          n
                            ? `«Поделиться» вверху справа`
                            : `«Поделиться» внизу`,
                        ),
                      ],
                      [$.home, a],
                      [$.ok, o],
                    ],
                    arrow: n ? null : `bottom`,
                  };
  }
  let s = i(`Добавить на главный экран`),
    c = i(`Установить`);
  return /SamsungBrowser/.test(e)
    ? {
        name: `Samsung Internet`,
        steps: [
          [$.burger, i(`Меню ≡ внизу справа`)],
          [$.home, i(`Добавить страницу`)],
          [$.phoneAdd, i(`Главный экран`)],
        ],
      }
    : /EdgA\//.test(e)
      ? {
          name: `Edge`,
          steps: [
            [$.burger, i(`Меню ≡ внизу`)],
            [$.phoneAdd, i(`Добавить на телефон`)],
            [$.ok, c],
          ],
        }
      : /Firefox\//.test(e)
        ? {
            name: `Firefox`,
            steps: [
              [$.dots, i(`Меню ⋮`)],
              [$.home, i(`«Установить» или «На главный экран»`)],
              [$.ok, o],
            ],
          }
        : /OPR\/|OPT\//.test(e)
          ? {
              name: `Opera`,
              steps: [
                [$.dots, i(`Меню ⋮`)],
                [$.home, s],
                [$.ok, o],
              ],
            }
          : /YaBrowser|YaApp/.test(e)
            ? {
                name: i(`Яндекс Браузер`),
                steps: [
                  [$.dots, i(`Меню ⋮`)],
                  [$.home, i(`«Добавить ярлык» или «На главный экран»`)],
                  [$.ok, o],
                ],
              }
            : /MiuiBrowser|HuaweiBrowser|HeyTapBrowser|VivoBrowser|UCBrowser/.test(
                  e,
                )
              ? {
                  name: i(`Браузер`),
                  steps: [
                    [$.dots, i(`Меню браузера`)],
                    [$.home, s],
                    [$.ok, o],
                  ],
                }
              : {
                  name: `Chrome`,
                  steps: [
                    [$.dots, i(`Меню ⋮ вверху справа`)],
                    [
                      $.home,
                      i(
                        `«Установить приложение» или «Добавить на главный экран»`,
                      ),
                    ],
                    [$.ok, c],
                  ],
                };
}
function rr() {
  return x(`div.st-ph-pcwarn.ap-warn`, {
    role: `note`,
    html: `<b>${P(i(`Настоятельно советуем играть с ПК/ноутбука`))}</b>`,
  });
}
u({
  id: `app`,
  title: i(`Приложение`),
  icon: `district`,
  layout: `narrow`,
  group: `hidden`,
  render(e, t) {
    let n = z(),
      r = nr(),
      a = ye(location.search);
    if (a && n === `app`) {
      Ce(a)
        ? location.replace(`/play/`)
        : (Se(a), location.replace(`/play/` + N(a)));
      return;
    }
    (a && xe(a), w(`app:page:` + n + `:` + r.name));
    let o = x(`div.ap`),
      s = x(`button.ap-home`, {
        type: `button`,
        html: `${v(`chevLeft`)}<span>${P(i(`На главную`))}</span>`,
      });
    s.addEventListener(`click`, () => t.go(`home`));
    let c = x(`div.ap-bar`, {}, s),
      l = de();
    (l && c.append(l),
      o.append(
        c,
        x(`header.ap-hero`, {
          html: `<img class="ap-icon" src="/icon-192.png" alt="" width="64" height="64"><h2>cityrt<span>.com</span></h2>`,
        }),
        rr(),
      ));
    let u = x(`section.ap-box`);
    o.append(u);
    let d = null,
      f = () => {
        if (!d) return;
        let e = u.querySelector(`.ap-steps li:last-child`),
          t = d.getBoundingClientRect(),
          n = e ? e.getBoundingClientRect() : null;
        d.style.visibility = n && n.bottom > t.top - 4 ? `hidden` : ``;
      };
    (addEventListener(`scroll`, f, !0), addEventListener(`resize`, f));
    function p() {
      if (
        (u.replaceChildren(),
        u.classList.remove(`ok`),
        d?.remove(),
        (d = null),
        o.classList.remove(`arrowed`),
        n !== `desktop` && n !== `app` && !Pe())
      ) {
        u.append(x(`div.ap-k`, {}, i(`Пока только на компьютере`)));
        return;
      }
      if (n === `app` || Ne.done) {
        if (
          (u.classList.add(`ok`),
          u.append(
            x(`div.ap-k`, {
              html: `<span class="ap-gk">${$.ok}</span>${P(i(`Установлено`))}`,
            }),
          ),
          n === `app`)
        ) {
          let e = tr(`.go`, i(`Играть`), v(`play`));
          (e.addEventListener(`click`, () => V()), u.append(e));
        }
        return;
      }
      if (n === `desktop`) {
        let e = ``;
        try {
          e = nt(location.origin + `/app?from=qr`, { px: 6, quiet: 3 });
        } catch {}
        (u.classList.add(`qr`),
          u.append(
            x(`div.ap-k`, {
              html: `<span class="ap-gk">${$.phone}</span>${P(i(`Наведи камеру телефона`))}`,
            }),
            x(`div.ap-qr`, { html: e }),
            x(`b.ap-url`, {}, location.host + `/app`),
          ));
        return;
      }
      if (
        (u.append(
          x(`h3.ap-h`, {}, i(`Установка`)),
          x(`p.ap-why`, {}, i(`Полноценная игра на телефон`)),
        ),
        Ne.canPrompt)
      ) {
        let e = tr(`.go`, i(`Установить`), $.home);
        (e.addEventListener(`click`, async () => {
          e.disabled = !0;
          let t = await Ne.prompt();
          ((e.disabled = !1), t === `dismissed` && p());
        }),
          u.append(e));
        return;
      }
      if (n === `inapp`) {
        let e = /iPhone|iPad|iPod/.test(navigator.userAgent);
        if (
          (u.append(
            x(`div.ap-k`, {}, i(`Открой в браузере`)),
            x(`ol.ap-steps`, {
              html:
                er(1, $.dotsH, i(`••• в углу экрана`)) +
                er(
                  2,
                  $.link,
                  i(e ? `«Открыть в Safari»` : `«Открыть в браузере»`),
                ),
            }),
          ),
          /Android/i.test(navigator.userAgent))
        ) {
          let e = tr(`.go`, `Chrome`, $.link);
          (e.addEventListener(`click`, () => {
            location.href =
              `intent://` +
              location.host +
              `/app` +
              N(a) +
              `#Intent;scheme=https;package=com.android.chrome;end`;
          }),
            u.append(e));
        }
        let t = tr(``, i(`Скопировать ссылку`), $.link);
        (t.addEventListener(`click`, async () => {
          let e = t.querySelector(`span`);
          try {
            (await navigator.clipboard.writeText($n()),
              (e.textContent = i(`Ссылка скопирована`)));
          } catch {
            e.textContent = $n();
          }
        }),
          u.append(t));
        return;
      }
      (u.append(
        x(`div.ap-k`, {}, r.name),
        x(`ol.ap-steps`, {
          html: r.steps.map(([e, t], n) => er(n + 1, e, t)).join(``),
        }),
      ),
        r.arrow === `bottom` &&
          ((d = x(`div.ap-arrow`, {
            "aria-hidden": `true`,
            html: `<svg viewBox="0 0 24 40"><path d="M12 3v31M5 27l7 8 7-8"/></svg>`,
          })),
          document.body.append(d),
          o.classList.add(`arrowed`),
          requestAnimationFrame(f)));
    }
    p();
    let m = Ne.on(p);
    return (
      e.append(o),
      () => {
        (m(),
          d?.remove(),
          removeEventListener(`scroll`, f, !0),
          removeEventListener(`resize`, f));
      }
    );
  },
});
var ir = {
    home: `/`,
    styles: `/styles`,
    catalog: `/catalog`,
    how: `/how`,
    pass: `/pass`,
    login: `/login`,
    account: `/account`,
    rules: `/rules`,
    changes: `/changes`,
    vote: `/vote`,
    app: `/app`,
  },
  ar = () =>
    (
      o(location.pathname) || {
        rest: location.pathname.replace(/\/+$/, ``) || `/`,
      }
    ).rest,
  or = () => {
    let e = ar();
    return (e === `/account` && location.hash === `#buy`) || e === `/buy`
      ? `pass`
      : Object.keys(ir).find((t) => ir[t] === e) || `home`;
  },
  sr = () => Object.fromEntries(new URLSearchParams(location.search));
((window.__ctx = {
  front: !0,
  site: !0,
  params: new URLSearchParams(location.search),
}),
  D(),
  E(`src`, `site`),
  I()
    .then(({ user: e }) => {
      (E(`signed`, +!!e), e && E(`pass`, e.pass && e.pass.active ? 1 : 0));
    })
    .catch(() => {}),
  l(`change`, (e) => {
    e && e.id && w(`page:` + e.id);
  }),
  h(window.__ctx, {}));
var cr = me(y());
l(`change`, (e) => cr && cr.still(!e || e.id !== `home`));
var lr = !1;
l(`change`, (e) => {
  if (!e) {
    setTimeout(() => {
      c() || d(`home`);
    }, 0);
    return;
  }
  if (lr) return;
  let n = s(t(), ir[e.id] || `/`),
    r = new URLSearchParams(
      Object.entries(e.params || {}).filter(
        ([e, t]) =>
          [`style`, `order`, `next`, `status`, `room`, `page`, `gift`].includes(
            e,
          ) && typeof t == `string`,
      ),
    ),
    a = r.toString() ? `?` + r : ``;
  (location.pathname + location.search !== n + a &&
    history.pushState({ id: e.id }, ``, n + a),
    (document.title =
      e.id === `home`
        ? i(`CityRT — строй город сам или онлайн с друзьями`)
        : `${f(e.id)?.title || ``} — CityRT`));
});
function ur() {
  lr = !0;
  let e = or(),
    t = m();
  ((!t || t.id !== e) && (t && p(), d(`home`), e !== `home` && d(e, sr())),
    (lr = !1),
    (document.title =
      e === `home`
        ? i(`CityRT — строй город сам или онлайн с друзьями`)
        : `${f(e)?.title || ``} — CityRT`));
}
window.addEventListener(`popstate`, ur);
var dr = !1;
try {
  if (
    Fe() &&
    ar() === `/login` &&
    new URLSearchParams(location.search).get(`next`) === `play`
  ) {
    let e = ye(location.search);
    (xe(e), location.replace(`/app` + N(e)), (dr = !0));
  }
} catch {}
var fr = new URLSearchParams(location.search).get(`go`),
  pr = new URLSearchParams(location.search).get(`desktop`);
(dr ||
  (pr
    ? (Ke(pr),
      U(`desktop`),
      history.replaceState(null, ``, location.pathname),
      ur(),
      I()
        .then(({ user: e }) => {
          e && e.terms && qe() && (He(), d(`desktop`));
        })
        .catch(() => {}))
    : fr === `play` || fr === `demo`
      ? (history.replaceState(null, ``, s(t(), `/`)),
        I().then(({ user: e }) => {
          if (!e) {
            (U(`play`), ur(), d(`login`, { next: `play` }));
            return;
          }
          V();
        }))
      : ur()),
  I()
    .then(({ user: e }) => {
      let t = m();
      !e ||
        e.terms ||
        (t && (t.id === `login` || t.id === `rules`)) ||
        (t && t.id === `pass` && U(`pass`), d(`login`));
    })
    .catch(() => {}),
  (window.__menuReady = !0));
export { ir as PATHS };
