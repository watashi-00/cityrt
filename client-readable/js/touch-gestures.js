import { d as e, h as t } from "./i18n-DnqQ8hVZ.js";
import { n } from "./device-Cy-W0Lrf.js";
var r = (e) => !!e && (e.pointerType === `touch` || e.pointerType === `pen`),
  i = `
.sk-turn { position: fixed; inset: 0; z-index: 100000; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
  padding: 24px; text-align: center; background: #F3EDE0; color: #2A2320; touch-action: none; }
.sk-turn.on { display: flex; }
.sk-turn svg { width: 132px; height: 132px; overflow: visible; }
.sk-turn .pad { fill: #FAF9F5; stroke: #2A2320; stroke-width: 3.2; stroke-linejoin: round; transform-origin: 60px 58px; animation: sk-turn 2.6s ease-in-out infinite; }
.sk-turn .pad circle { fill: #2A2320; stroke: none; }
.sk-turn .arr { fill: none; stroke: #D97757; stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; }
.sk-turn b { font: 700 34px/1.1 "Pangolin", "Segoe Print", cursive; }
.sk-turn span { font: 500 16px/1.35 "Inter", "Segoe UI", system-ui, sans-serif; color: #4A403A; max-width: 320px; }
@keyframes sk-turn { 0%, 25% { transform: rotate(0); } 55%, 85% { transform: rotate(-90deg); } 100% { transform: rotate(0); } }`,
  a = {
    ru: [
      [/Щёлкни/g, `Тапни`],
      [/щёлкни/g, `тапни`],
      [/Щелчок/g, `Тап`],
      [/щелчок/g, `тап`],
      [/щелчком/g, `тапом`],
      [/щелчки/g, `тапы`],
      [/мышью/g, `пальцем`],
      [/(под|за) курсором/g, `$1 пальцем`],
    ],
    uk: [
      [/Клацни/g, `Тапни`],
      [/клацни/g, `тапни`],
      [/Клацання/g, `Тап`],
      [/клацання/g, `тап`],
      [/мишею/g, `пальцем`],
      [/(під|за) курсором/g, `$1 пальцем`],
    ],
    en: [
      [
        /\b[Dd]ouble-click/g,
        (e) => (e[0] === `D` ? `Double-tap` : `double-tap`),
      ],
      [/\bClick/g, `Tap`],
      [/\bclick/g, `tap`],
      [/with the mouse/g, `with your finger`],
      [/(under|follows) the cursor/g, `$1 your finger`],
    ],
    de: [
      [/Doppelklick/g, `Doppeltippen`],
      [/Klicke/g, `Tippe`],
      [/klicke/g, `tippe`],
      [/Klicken/g, `Tippen`],
      [/klicken/g, `tippen`],
      [/Klick/g, `Tipp`],
      [/mit der Maus/g, `mit dem Finger`],
      [/Mauszeiger/g, `Finger`],
    ],
    pl: [
      [/Kliknij/g, `Dotknij`],
      [/kliknij/g, `dotknij`],
      [/Klikaj/g, `Dotykaj`],
      [/klikaj/g, `dotykaj`],
      [/Kliknięcie/g, `Dotknięcie`],
      [/kliknięcie/g, `dotknięcie`],
      [/kliknięciu/g, `dotknięciu`],
      [/myszą/g, `palcem`],
      [/pod kursorem/g, `pod palcem`],
      [/do kursora/g, `do palca`],
    ],
    fr: [
      [/Double-clique/g, `Touche deux fois`],
      [/double-clique/g, `touche deux fois`],
      [/double[- ]clic/g, `double toucher`],
      [/Cliquer/g, `Toucher`],
      [/cliquer/g, `toucher`],
      [/Clique/g, `Touche`],
      [/clique/g, `touche`],
      [/\bClic\b/g, `Toucher`],
      [/\bclic\b/g, `toucher`],
      [/à la souris/g, `au doigt`],
      [/avec la souris/g, `avec le doigt`],
      [/(sous|vers) le curseur/g, `$1 le doigt`],
      [/suit le curseur/g, `suit le doigt`],
    ],
    it: [
      [/Clicca/g, `Tocca`],
      [/clicca/g, `tocca`],
      [/\bClic\b/g, `Tocco`],
      [/\bclic\b/g, `tocco`],
      [/con il mouse/g, `con il dito`],
      [/col mouse/g, `col dito`],
      [/sotto il cursore/g, `sotto il dito`],
    ],
    "es-419": [
      [/Haz clic/g, `Toca`],
      [/haz clic/g, `toca`],
      [/doble clic/g, `doble toque`],
      [/clic/g, `toque`],
      [/con el (mouse|ratón)/g, `con el dedo`],
      [/el cursor/g, `el dedo`],
    ],
    "pt-BR": [
      [/Clique duas vezes/g, `Toque duas vezes`],
      [/clique duas vezes/g, `toque duas vezes`],
      [
        /[Cc]lique duplo/g,
        (e) => (e[0] === `C` ? `Toque duplo` : `toque duplo`),
      ],
      [/Clique/g, `Toque`],
      [/clique/g, `toque`],
      [/Clicar/g, `Tocar`],
      [/clicar/g, `tocar`],
      [/Clica/g, `Toca`],
      [/clica/g, `toca`],
      [/com o mouse/g, `com o dedo`],
      [/(sob|segue) o cursor/g, `$1 o dedo`],
    ],
    "zh-Hans": [
      [/点击/g, `轻点`],
      [/鼠标/g, `手指`],
      [/光标/g, `手指`],
    ],
    ko: [
      [/클릭/g, `탭`],
      [/마우스로/g, `손가락으로`],
      [/커서/g, `손가락`],
    ],
  };
function o(t) {
  if (!c.on || typeof t != `string`) return t;
  t = t
    .replace(/\s?[(（](?:[A-Z]|(?:Ctrl|Strg)\s*\+\s*F5)[)）]/g, ``)
    .replace(/(?:Ctrl|Strg)\s*\+\s*Z/g, `↶`);
  for (let [n, r] of a[e()] || []) t = t.replace(n, r);
  return t;
}
var s = new Set(),
  c = {
    on: !1,
    phone: !1,
    onChange(e) {
      return (s.add(e), () => s.delete(e));
    },
  };
function l(e) {
  let t =
    e &&
    !n() &&
    Math.min(window.innerWidth || 1e4, window.innerHeight || 1e4) < 560;
  if (e !== c.on || t !== c.phone) {
    ((c.on = e),
      (c.phone = t),
      document.documentElement.classList.toggle(`sk-touch`, e),
      document.documentElement.classList.toggle(`sk-phone`, t));
    for (let t of s)
      try {
        t(e);
      } catch (e) {
        console.warn(`[touch] listener failed`, e);
      }
  }
}
if (typeof window < `u`) {
  try {
    l(!!window.matchMedia?.(`(pointer: coarse)`).matches);
  } catch {}
  window.addEventListener(
    `pointerdown`,
    (e) => {
      r(e) ? l(!0) : e.pointerType === `mouse` && l(!1);
    },
    !0,
  );
  let e = null,
    a = () => {
      let r =
        c.on &&
        !n() &&
        window.innerHeight > window.innerWidth &&
        window.innerWidth < 1300 &&
        !!document.getElementById(`app`);
      if (r && !e) {
        let t = document.createElement(`style`);
        ((t.textContent = i),
          document.head.append(t),
          (e = document.createElement(`div`)),
          (e.className = `sk-turn`),
          (e.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true"><g class="pad"><rect x="38" y="22" width="44" height="72" rx="7"/><circle cx="60" cy="86" r="2.6"/></g><path class="arr" d="M100 70A42 42 0 0 1 64 104"/><path class="arr" d="M70 97L63 104L71 110"/></svg><b></b><span></span>`),
          document.body.append(e));
      }
      e &&
        (r &&
          ((e.querySelector(`b`).textContent =
            Math.min(window.innerWidth, window.innerHeight) < 560
              ? t(`Поверни телефон`)
              : t(`Поверни планшет`)),
          (e.querySelector(`span`).textContent = t(
            `Город строится на широком экране`,
          ))),
        e.classList.toggle(`on`, r));
    };
  (window.addEventListener(`resize`, () => {
    (l(c.on), a());
  }),
    c.onChange(a),
    document.readyState === `loading`
      ? document.addEventListener(`DOMContentLoaded`, a, { once: !0 })
      : a());
  for (let e of [`gesturestart`, `gesturechange`])
    document.addEventListener(e, (e) => e.preventDefault(), { passive: !1 });
}
export { c as n, o as t };
