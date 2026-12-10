import { d as e, m as t, n, t as r } from "./i18n-DnqQ8hVZ.js";
import { o as i, s as a } from "./shell-VWT1Wd1L.js";
import { n as o } from "./dom-B3iil6EL.js";
function s() {
  let s = r.filter((t) => n.has(t.code) || t.code === e());
  if (s.length < 2) return null;
  let c = s.find((t) => t.code === e()) || s[0],
    l = o(`label.st-lang`, {
      html: `${a(`globe`)}<span lang="${c.code}">${i(c.name)}</span><i class="chev" aria-hidden="true"></i>
    <select aria-label="Language">${s.map((e) => `<option value="${e.code}" lang="${e.code}"${e.code === c.code ? ` selected` : ``}>${i(e.name)}</option>`).join(``)}</select>`,
    });
  return (
    l.querySelector(`select`).addEventListener(`change`, (n) => {
      n.target.value !== e() && t(n.target.value);
    }),
    l
  );
}
export { s as t };
