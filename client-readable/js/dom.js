// DOM utilities.
// Creates elements from a concise selector string, formats numbers, and
// draws a stylized city mascot SVG.

import { formatNumber as formatNum } from "./i18n.js";
import { drawMascotPath as drawPath } from "./canvas-engine.js";

// Default accent colors used by the mascot SVG.
const mascotColors = [`#F4F1E8`, `#C95B4B`, `#5C7FA3`, `#7FA65A`, `#E9C164`];

// Tick counter attribute on <html> while the page is visible.
// Stops when the tab is hidden.
if (
  typeof document !== `undefined` &&
  document.documentElement &&
  !window.__skTick
) {
  let tick = 0;
  window.__skTick = setInterval(() => {
    if (!document.hidden) {
      document.documentElement.dataset.tk = String((tick = (tick + 1) & 3));
    }
  }, 140);
}

/**
 * Creates a DOM element from a selector-like string.
 * @param {string} selector - e.g. "div.btn.primary" or "span"
 * @param {object} [attrs={}] - Attributes, styles, dataset, event handlers,
 *   or innerHTML.
 * @param {...(Node|string)} children - Child nodes or strings.
 * @returns {HTMLElement}
 *
 * Example:
 *   createElement("button.btn.primary", { onClick: handler }, "Click me")
 */
function createElement(selector, attrs = {}, ...children) {
  const [tag, ...classes] = selector.split(`.`);
  const element = document.createElement(tag || `div`);

  if (classes.length) {
    element.className = classes.join(` `);
  }

  for (const [key, value] of Object.entries(attrs || {})) {
    if (value == null || value === false) {
      continue;
    }

    if (key === `html`) {
      element.innerHTML = value;
    } else if (key === `style` && typeof value === `object`) {
      for (const [prop, val] of Object.entries(value)) {
        if (prop.startsWith(`--`)) {
          element.style.setProperty(prop, val);
        } else {
          element.style[prop] = val;
        }
      }
    } else if (key === `dataset`) {
      for (const [prop, val] of Object.entries(value)) {
        if (val != null) {
          element.dataset[prop] = val;
        }
      }
    } else if (key.startsWith(`on`) && typeof value === `function`) {
      element.addEventListener(key.slice(2), value);
    } else if (key === `class`) {
      element.className += ` ` + value;
    } else {
      element.setAttribute(key, value === true ? `` : value);
    }
  }

  for (const child of children.flat()) {
    if (child == null || child === false) {
      continue;
    }
    element.append(
      child instanceof Node ? child : document.createTextNode(String(child))
    );
  }

  return element;
}

/**
 * Formats a number using the i18n number formatter.
 * @param {number} value - Number to format.
 * @param {number} [precision=11] - Precision passed to the formatter.
 * @returns {string}
 */
function formatNumber(value, precision = 11) {
  return formatNum(Math.round(value || 0));
}

// Mascot SVG colors and geometry.
const mascotDefaultColor = `#2B2724`;
const mascotBezierSegments = [
  [[8, 9], [12, -6], [12, 6], 0],
  [[8, 9], [12, 6], [0, 14.5], 1],
  [[20, 15], [12, -6], [0, 14.5], 2],
];

/**
 * Draws the city mascot SVG using cubic Bezier curves and a seeded random
 * color palette.
 * @param {string} [className=""] - Extra CSS class for the SVG.
 * @param {number} [seed=11] - Seed for the pseudo-random color variation.
 * @returns {string} HTML string of an <svg> element.
 */
function drawMascot(className = ``, seed = 11) {
  const rand = ([x, y], [cx1, cy1], [cx2, cy2], t1, t2) => [
    x + cx1 * t1 + cx2 * t2,
    y + cy1 * t1 + cy2 * t2,
  ];

  const pathCommands = [];
  const rng = seed >>> 0;

  for (const [start, cp1, cp2, colorIndex] of mascotBezierSegments) {
    pathCommands.push([
      `p`,
      [rand(start, cp1, cp2, 0, 0), rand(start, cp1, cp2, 1, 0)],
      mascotDefaultColor,
      { w: 1.5 },
    ]);

    for (let a = 0; a < 3; a++) {
      for (let b = 0; b < 3; b++) {
        const nextSeed = (Math.imul(rng, 1103515245) + 12345) >>> 0;
        const color =
          (nextSeed >>> 16) % 7 < 4
            ? mascotColors[colorIndex]
            : mascotColors[(nextSeed >>> 8) % mascotColors.length];

        const ax = a / 3 + 0.05;
        const ay = (a + 1) / 3 - 0.05;
        const bx = b / 3 + 0.05;
        const by = (b + 1) / 3 - 0.05;

        pathCommands.push([
          `p`,
          [rand(start, cp1, cp2, ax, bx), rand(start, cp1, cp2, ay, bx)],
          color,
          { w: 0.5 },
        ]);
      }
    }
  }

  return `
    <svg class="sk-mascot ${className}"
         viewBox="0 0 40 32"
         aria-hidden="true"
         stroke-linecap="round"
         stroke-linejoin="round">
      <g class="cl-body">${drawPath(pathCommands, mascotDefaultColor, 0.18)}</g>
    </svg>
  `;
}

export { createElement as createElement, drawMascot as drawMascot, formatNumber as formatNumber };
