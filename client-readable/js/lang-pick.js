// Language picker UI.
// Renders a <select> dropdown that lets the user switch the site language.

import {
  currentLanguageCode as currentLang,
  setLanguage as setLang,
  availableLanguages as allLanguages,
  hasLanguage as hasLang,
} from "./i18n.js";

import { renderIcon as icon, translate as t } from "./shell.js";
import { createElement as el } from "./dom.js";

/**
 * Builds the language picker element.
 * @returns {HTMLElement | null} A <label> containing a <select> of languages,
 *   or null if fewer than 2 languages are available.
 */
function createLanguagePicker() {
  // Filter languages: keep those that have translations, plus the current one.
  const available = allLanguages.filter(
    (lang) => hasLang(lang.code) || lang.code === currentLang()
  );

  if (available.length < 2) {
    return null;
  }

  const current =
    available.find((lang) => lang.code === currentLang()) || available[0];

  const picker = el(`label.st-lang`, {
    html: `${icon(`globe`)}
      <span lang="${current.code}">${t(current.name)}</span>
      <i class="chev" aria-hidden="true"></i>
      <select aria-label="Language">
        ${available
          .map(
            (lang) =>
              `<option value="${lang.code}" lang="${lang.code}"${
                lang.code === current.code ? ` selected` : ``
              }>${t(lang.name)}</option>`
          )
          .join(``)}
      </select>`,
  });

  // When the user picks a different language, switch to it.
  picker
    .querySelector(`select`)
    .addEventListener(`change`, (event) => {
      const selected = event.target.value;
      if (selected !== currentLang()) {
        setLang(selected);
      }
    });

  return picker;
}

export { createLanguagePicker as createLanguagePicker };
