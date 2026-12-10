// Page router.
// Manages a stack of pages/modals rendered in a fixed overlay.
// Supports go / back / close / replace, page registration, and change listeners.

const pagesById = new Map();
const changeListeners = new Set();
let pageStack = [];
let renderer = null;
let activeOverlay = null;

/**
 * Registers a page component by id.
 * @param {object} page - { id, render, group?, order? }
 * @returns {object} The same page object.
 */
function registerPage(page) {
  pagesById.set(page.id, page);
  return page;
}

/**
 * Gets all pages, optionally filtered by group, sorted by order.
 * @param {string} [group] - e.g. "main"
 * @returns {object[]}
 */
function getPages(group) {
  return [...pagesById.values()]
    .filter((page) => !group || (page.group || `main`) === group)
    .sort((a, b) => (a.order ?? 50) - (b.order ?? 50));
}

/**
 * Gets a registered page by id.
 * @param {string} id
 * @returns {object | null}
 */
function getPage(id) {
  return pagesById.get(id) || null;
}

/**
 * Returns the top page on the stack, or null if empty.
 * @returns {object | null}
 */
function currentPage() {
  return pageStack.length ? pageStack[pageStack.length - 1] : null;
}

/**
 * True if a page overlay is currently open.
 * @returns {boolean}
 */
function isOpen() {
  return !!activeOverlay;
}

/**
 * Subscribes to page stack changes.
 * @param {function} callback - Called with the new current page (or null).
 * @returns {function} Unsubscribe function.
 */
function onChange(callback) {
  changeListeners.add(callback);
  return () => changeListeners.delete(callback);
}

/**
 * Sets a custom renderer function for pages.
 * @param {function} fn - (page, container, params) => cleanup?
 */
function setRenderer(fn) {
  renderer = fn;
}

/**
 * Creates a fixed full-screen overlay and renders a page inside it.
 * @param {object} page - Registered page component.
 * @param {object} params - Route parameters.
 * @returns {{el: HTMLElement, close: function}}
 */
function createOverlay(page, params) {
  const container = document.createElement(`div`);
  container.style.cssText =
    `position:fixed;inset:0;z-index:5000;overflow:auto;background:#F3EDE0;color:#2A2320;font:15px system-ui;padding:24px`;
  document.body.appendChild(container);

  const cleanup = renderer
    ? renderer(page, container, params)
    : page.render(container, navigate, params);

  return {
    el: container,
    close() {
      try {
        if (typeof cleanup === `function`) {
          cleanup();
        }
      } catch {}
      container.remove();
    },
  };
}

/**
 * Opens or closes a page on the stack.
 * @param {object | null} page - Page object to open, or null to close all.
 */
function setActivePage(page) {
  // Close the current overlay if any.
  if (activeOverlay) {
    try {
      activeOverlay.close();
    } catch {}
    activeOverlay = null;
  }

  if (page) {
    const registered = pagesById.get(page.id);
    if (!registered) {
      console.warn(`[router] no page registered for id`, page.id);
      return;
    }
    activeOverlay = (renderer || createOverlay)(registered, page.params || {});
  }

  // Notify all change listeners.
  for (const listener of changeListeners) {
    try {
      listener(page);
    } catch (error) {
      console.error(error);
    }
  }
}

/**
 * Sets a custom before-enter hook that can redirect a route.
 * @param {function} fn - (id, params) => { id, params } or null
 */
function setBeforeEnter(fn) {
  renderer = fn;
}

/**
 * Pushes a new page onto the stack and opens it.
 * @param {string} id - Page id.
 * @param {object} [params={}] - Route parameters.
 */
function go(id, params = {}) {
  const redirect = renderer && renderer(id, params);
  if (redirect) {
    id = redirect.id;
    params = redirect.params || {};
  }
  pageStack.push({ id, params });
  setActivePage(currentPage());
}

/**
 * Pops the current page and opens the previous one.
 */
function back() {
  pageStack.pop();
  setActivePage(currentPage());
}

/**
 * Closes all pages and clears the stack.
 */
function closeAll() {
  pageStack = [];
  setActivePage(null);
}

/**
 * Replaces the current page with a new one (no history entry).
 * @param {string} id
 * @param {object} [params={}]
 */
function replace(id, params = {}) {
  pageStack.pop();
  go(id, params);
}

// Navigation API exposed to page components.
const navigate = {
  go,
  back,
  close: closeAll,
  replace,
  current: currentPage,
  isOpen,
};

export {
  isOpen as isOpen,
  onChange as onChange,
  registerPage as registerPage,
  setBeforeEnter as setBeforeEnter,
  go as go,
  getPage as getPage,
  setRenderer as setRenderer,
  closeAll as closeAll,
  currentPage as currentPage,
  navigate as navigate,
  back as back,
  getPages as getPages,
};
