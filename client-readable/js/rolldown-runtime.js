// Rolldown bundler runtime helper.
// Creates an ES module namespace object from a record of getter functions.
// Each getter is exposed as an enumerable property on the returned object.
// Optionally tags the object as a "Module" via Symbol.toStringTag.

const defineProperty = Object.defineProperty;

function createModuleNamespace(getters, markAsModule = true) {
  const moduleExports = {};

  for (const key in getters) {
    defineProperty(moduleExports, key, {
      get: getters[key],
      enumerable: true,
    });
  }

  if (markAsModule) {
    defineProperty(moduleExports, Symbol.toStringTag, {
      value: "Module",
    });
  }

  return moduleExports;
}

export { createModuleNamespace };
