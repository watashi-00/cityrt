// Anti-Bot Pass system.
// Determines whether the user is in "free" or "pass" mode, what content is
// unlocked, and exposes pass subscription plans.

// Placeholder values (try/catch blocks intentionally return empty strings;
// these are likely filled in by a build step or external script).
const passKey = (() => {
  try {
    return ``;
  } catch {
    return ``;
  }
})();

const passToken = (() => {
  try {
    return ``;
  } catch {
    return ``;
  }
})();

const windowRef = typeof window !== `undefined` ? window : {};

const urlParams = (() => {
  try {
    return new URLSearchParams(location.search);
  } catch {
    return new URLSearchParams();
  }
})();

const passMode = passKey === `free` ? `free` : `pass`;
const isFreeOrPass = passKey === `free` || passKey === `pass`;

const passObject =
  windowRef.__PASS__ && typeof windowRef.__PASS__ === `object`
    ? windowRef.__PASS__
    : null;

const freeModeFromUrl = passMode === `pass` && !isFreeOrPass && urlParams.has(`free`);

const PASS_TITLE = `Anti-Bot Pass`;

const hasPassObject = !!passObject;

const effectiveMode =
  passMode === `free` || freeModeFromUrl ? `free` : `pass`;

// Content limits per mode.
const freeLimits = {
  styles: [`slavic`, `european`, `american`],
  maps: [`classic`, `river`, `forest`],
  maxGrid: 128,
  skins: [`meadow`],
  scenarios: [
    `economy`,
    `utilities`,
    `style_slavic`,
    `style_european`,
    `style_american`,
  ],
  cities: 1,
};

// Pass subscription state.
const passState = {
  active:
    effectiveMode === `pass` &&
    (passObject ? !!passObject.active : !isFreeOrPass),
  until: passObject && passObject.until ? +passObject.until : null,
  lifetime: !!(passObject && passObject.lifetime),
  name: passObject && passObject.name ? String(passObject.name) : null,
  signedIn: passObject ? !!passObject.signedIn : null,
  plans:
    passObject &&
    Array.isArray(passObject.plans) &&
    passObject.plans.length
      ? passObject.plans
      : [
          { id: `y1`, price: `$5.99`, perMonth: `$0.50` },
          { id: `life`, price: `$10.99`, perMonth: ``, life: true },
        ],
};

// (Unused expression kept for parity with original: checks active pass.)
passMode === `pass` && passState.active;

const passPageUrl = passToken.replace(/\/$/, ``) + `/pass`;

/**
 * Returns the price of the first plan, or a default.
 * @returns {string}
 */
function firstPlanPrice() {
  return (passState.plans[0] && passState.plans[0].price) || `$5.99`;
}

/**
 * Returns the cheapest per-month price among plans, or a default.
 * @returns {string}
 */
function cheapestPerMonth() {
  return (
    passState.plans.reduce(
      (best, plan) =>
        plan.perMonth &&
        (!best || +plan.perMonth.slice(1) < +best.slice(1))
          ? plan.perMonth
          : best,
      ``
    ) || `$0.50`
  );
}

/**
 * Validates a scoped feature key against free limits.
 * Accepts keys like "style:american", "map:river", "size:64", "skin:meadow",
 * "scenario:economy".
 * @param {string} key
 * @returns {boolean}
 */
function isFeatureUnlocked(key) {
  const str = String(key);
  const colon = str.indexOf(`:`);
  const scope = colon < 0 ? str : str.slice(0, colon);
  const value = colon < 0 ? `` : str.slice(colon + 1);

  if (scope === `style`) {
    return (
      freeLimits.styles.includes(value) ||
      value === `shared` ||
      value === `legacy` ||
      !value
    );
  }
  if (scope === `map`) {
    return freeLimits.maps.includes(value);
  }
  if (scope === `size`) {
    return +value <= freeLimits.maxGrid;
  }
  if (scope === `skin`) {
    return freeLimits.skins.includes(value) || !value;
  }
  if (scope === `scenario`) {
    return isScenarioUnlocked(value);
  }

  return false;
}

/**
 * Validates a scenario key. Empty or known scenarios pass; "daily:*" always passes.
 * @param {string} scenario
 * @returns {boolean}
 */
function isScenarioUnlocked(scenario) {
  return (
    !scenario ||
    freeLimits.scenarios.includes(scenario) ||
    /^daily:/.test(scenario)
  );
}

/**
 * True if the pass is active OR the given feature key is unlocked for free.
 * @param {string} key
 * @returns {boolean}
 */
function isPassOrFeatureUnlocked(key) {
  return passState.active || isFeatureUnlocked(key);
}

/**
 * Validates a full content path, stripping difficulty suffixes
 * (@casual, @advanced). Supports career_, ch_, mix:, and scenario: prefixes.
 * @param {string} path
 * @returns {boolean}
 */
function isContentUnlocked(path) {
  let clean = String(path || ``).replace(/@(casual|advanced)$/, ``);

  if (!clean) {
    return true;
  }

  if (/^career_/.test(clean)) {
    return isPassOrFeatureUnlocked(`career`);
  }
  if (/^(ch_|mix:)/.test(clean)) {
    return isPassOrFeatureUnlocked(`challenges`);
  }
  return isPassOrFeatureUnlocked(`scenario:` + clean);
}

/**
 * True if the pass is active OR the given feature key is unlocked for free.
 * Alias-style check used elsewhere.
 * @param {string} key
 * @returns {boolean}
 */
function passOrUnlocked(key) {
  return effectiveMode === `pass` || isFeatureUnlocked(key);
}

export {
  passPageUrl as passPageUrl,
  isPassOrFeatureUnlocked as isPassOrFeatureUnlocked,
  isContentUnlocked as isContentUnlocked,
  passState as passState,
  cheapestPerMonth as cheapestPerMonth,
  freeLimits as freeLimits,
  isFeatureUnlocked as isFeatureUnlocked,
  PASS_TITLE as PASS_TITLE,
  passOrUnlocked as passOrUnlocked,
  effectiveMode as effectiveMode,
  firstPlanPrice as firstPlanPrice,
};
