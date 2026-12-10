import { a as e, h as t } from "./i18n-DnqQ8hVZ.js";
import { r as n } from "./sketch-BVFKUE40.js";
import { t as r } from "./pass-Ch_fMtX-.js";
import { n as i } from "./pass-BPbSD3Zj.js";
import { r as a } from "./styles-Dxaoz1hf.js";
import { n as o } from "./registry-DSgAPuQj.js";
import { n as s } from "./_skins-CisHijTP.js";
var c = (e) =>
    String(e ?? ``).replace(
      /[&<>"]/g,
      (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;` })[e],
    ),
  l = {
    m1: t(`1 месяц`),
    m3: t(`3 месяца`),
    y1: t(`1 год`),
    life: t(`Навсегда`),
    up_m3: t(`Навсегда`),
    up_y1: t(`Навсегда`),
  },
  u = {
    japanese: t(`Японский`),
    futurist: t(`Футуризм`),
    cyberpunk: t(`Киберпанк`),
    italian: t(`Итальянский`),
    arabic: t(`Арабский`),
    scandinavian: t(`Скандинавский`),
    fantasy: t(`Фэнтези`),
    medieval: t(`Средневековье`),
    metropolis: t(`Мегаполис`),
    british: t(`Британия`),
  },
  d = (e = `Anti-Bot Pass`) =>
    `<span class="pz-tag">${n(`star`)}<span>${c(e)}</span></span>`;
function f(e = [`cyberpunk`, `japanese`, `futurist`], t = null) {
  let n = (e, t) => {
      let n =
        e && e.startsWith && /^(data:|\/|https?:|blob:)/.test(e) ? e : r(e);
      return n
        ? `<figure class="${t}"><img alt="" src="${c(n)}" decoding="async">${u[e] ? `<figcaption>${u[e]}</figcaption>` : ``}</figure>`
        : ``;
    },
    [i, a, o] = t ? [t, ...e.filter((e) => e !== t)] : e;
  return `<div class="pz-col">${n(i, `a`)}${n(a, `b`)}${n(o, `c`)}</div>`;
}
var p = { styles: i.styles.length, maps: i.maps.length },
  m = a.length,
  h = [
    [`styles`, t(`<b>{all} стилей</b> вместо {n}`, { all: m, n: p.styles })],
    [`pin`, t(`<b>7 карт</b> до 384×384 и 10 покрытий`)],
    [`album`, t(`<b>Сколько угодно городов</b>`)],
    [`people`, t(`<b>Своя комната</b> для друзей`)],
    [`eye`, t(`<b>Прогулка и зомби</b> в твоём городе`)],
  ],
  g = (e = h.length) =>
    `<ul class="pz-perks">${h
      .slice(0, e)
      .map(([e, t]) => `<li>${n(`check`)}<span>${t}</span></li>`)
      .join(``)}</ul>`,
  _ = `<i class="y">${n(`check`)}</i>`,
  v = `<i class="n">—</i>`,
  y = [
    [t(`Стили`), String(p.styles), String(m)],
    [t(`Карты`), String(p.maps), `7`],
    [t(`Размер карты`), t(`до {n}`, { n: i.maxGrid }), t(`до {n}`, { n: 256 })],
    [t(`Покрытие карты`), String(i.skins.length), String(s.length)],
    [t(`Города`), `1`, t(`без лимита`)],
    [t(`Своя комната онлайн`), v, _],
    [t(`Прогулка, зомби`), v, _],
    [t(`Карьера, испытания`), v, _],
    [t(`Рейтинг дня`), t(`вне зачёта`), _],
  ],
  b = () =>
    `<table class="pz-cmp"><thead><tr><th></th><th>${t(`Бесплатно`)}</th><th class="p">${n(`star`)}Pass</th></tr></thead><tbody>${y.map(([e, t, n]) => `<tr><td>${c(e)}</td><td>${t}</td><td class="p">${n}</td></tr>`).join(``)}</tbody></table>`,
  x = { m1: 30, m3: 90, y1: 365 },
  S = (e, t = Date.now()) =>
    Math.max(Date.now(), t || 0) + (e.days || x[e.id] || 30) * 864e5;
function C(e, n, r = (e) => e.price) {
  return `<div class="pz-plans" role="radiogroup" aria-label="${t(`Срок Pass`)}">${e
    .map(
      (
        e,
      ) => `<button type="button" class="pz-plan${e.id === n ? ` on` : ``}" role="radio" aria-checked="${e.id === n}" data-pz="plan" data-id="${c(e.id)}">
      <i class="rd"></i><span class="nm"><b>${c(l[e.id] || e.id)}</b><small>${e.life ? (e.full ? t(`полная цена {price}`, { price: c(r({ ...e, price: e.full, stars: e.fullStars })) }) : t(`Один платёж`)) : t(`{price} в месяц`, { price: c(e.perMonth) })}</small></span>
      ${e.full ? `<em class="sv up">${t(`апгрейд`)}</em>` : ``}<span class="pr">${c(r(e))}</span></button>`,
    )
    .join(``)}</div>`;
}
var w = { m3: t(`3 месяца`), y1: t(`1 год`) },
  T = (e) => `<span class="st-bang" aria-hidden="true">!</span>
  <div class="st-ask">${n(`people`)}<span><b>${c(t(`По просьбе игроков`))}</b>${c(t(`Многие просили купить игру один раз и навсегда. Теперь так можно.`))}</span></div>
  <h2>${c(t(`Pass навсегда`))}</h2>
  <div class="st-up"><span class="a">${c(t(`Pass на {plan}`, { plan: w[e.from] || `` }))}</span><i aria-hidden="true">→</i><span class="b">${n(`star`)}${c(t(`Pass навсегда`))}</span></div>
  <div class="st-price"><div class="v"><small>${c(t(`Цена апгрейда`))}</small><b>${c(e.price)}</b></div>
    <p>${c(t(`Полная цена {full}.`, { full: e.full }))}<br>${c(t(`Твой Pass на {plan} засчитан.`, { plan: w[e.from] || `` }))}</p></div>`,
  E = (e) =>
    e && e.life && e.full
      ? `<p class="pz-lifenote">${n(`check`)}<span>${t(`Твой Pass на {plan} засчитан в цену`, { plan: c(w[e.from] || ``) })}</span></p>`
      : ``,
  D = (t) =>
    e(t, { day: `numeric`, month: `long`, year: `numeric` }).replace(
      /\s*г\.?$/,
      ``,
    ),
  O = 4;
function k() {
  let e = o().filter((e) => !e.demo).length;
  return {
    styles: a.length,
    freeStyles: i.styles.length,
    maps: e || i.maps.length + O,
    freeMaps: i.maps.length,
    grid: 256,
    freeGrid: i.maxGrid,
    freeScen: i.scenarios.length,
  };
}
export {
  E as a,
  C as c,
  D as i,
  d as l,
  b as n,
  T as o,
  k as r,
  g as s,
  f as t,
  S as u,
};
