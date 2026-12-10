// Language URL utilities.
// Builds and parses URL paths that include a language prefix (e.g. /pt-BR/sobre).

import { hasLanguage as hasLang, languageMap as langMap } from "./i18n.js";

// Map from language code (e.g. "pt-BR") to URL path prefix (e.g. "pt").
const codeToPath = Object.fromEntries(
  Object.entries(langMap).filter(([code]) => hasLang(code))
);

// Map from URL path prefix (e.g. "pt") back to language code (e.g. "pt-BR").
const pathToCode = Object.fromEntries(
  Object.entries(codeToPath).map(([code, path]) => [path, code])
);

/**
 * Extracts the language code and remaining path from a localized URL.
 * @param {string} urlPath - e.g. "/pt-BR/sobre" or "/en/"
 * @returns {{code: string, rest: string} | null}
 *   Returns null if the path does not start with a known language prefix.
 *   Otherwise returns { code: "pt-BR", rest: "/sobre" }.
 */
function extractLanguageFromUrl(urlPath) {
  const match = /^\/([a-z]{2}(?:-[a-z]{2})?)(\/.*)?$/.exec(urlPath || ``);

  if (!match || !pathToCode[match[1]]) {
    return null;
  }

  const languageCode = pathToCode[match[1]];
  const restPath =
    match[2] && match[2] !== `/`
      ? match[2].replace(/\/+$/, ``)
      : `/`;

  return {
    code: languageCode,
    rest: restPath,
  };
}

/**
 * Builds a localized URL path for a given language code.
 * @param {string} languageCode - e.g. "pt-BR"
 * @param {string} [path="/"] - e.g. "/sobre"
 * @returns {string} e.g. "/pt-BR/sobre"
 */
function buildLocalizedUrl(languageCode, path = `/`) {
  const prefix = codeToPath[languageCode] || `en`;
  const normalizedPath = path === `/` ? `/` : path;
  return `/${prefix}${normalizedPath}`;
}

export { extractLanguageFromUrl as extractLanguageFromUrl, buildLocalizedUrl as buildLocalizedUrl };
