// Building / scenario / room registry.
// Manages registries of buildings, zones/scenarios, and rooms, plus
// URL query-param state for starting games.

import { hasPass as hasHostPass, checkScenario as checkScenario } from "./pass.js";

const SESSION_GO_KEY = `cityrt.go`;
const SESSION_PLAY_KEY = `cityrt.play`;

/**
 * Records a "go" timestamp in session storage (game started marker).
 */
function recordGoTimestamp() {
  try {
    sessionStorage.setItem(SESSION_GO_KEY, String(Date.now()));
  } catch {}
}

// --- Registries ---

const buildings = new Map();   // id -> building definition
const scenarios = new Map();   // id -> scenario definition
const rooms = new Map();       // id -> room definition

/**
 * Registers a building definition.
 * @param {object} building - { id, ... }
 * @returns {object} The same building object.
 */
function registerBuilding(building) {
  buildings.set(building.id, building);
  return building;
}

/**
 * Gets all registered buildings.
 * @returns {object[]}
 */
function getAllBuildings() {
  return [...buildings.values()];
}

/**
 * Gets a building by id.
 * @param {string} id
 * @returns {object | null}
 */
function getBuilding(id) {
  return buildings.get(id) || null;
}

/**
 * Registers a scenario definition.
 * @param {object} scenario - { id, kind?, order?, ... }
 * @returns {object} The same scenario object.
 */
function registerScenario(scenario) {
  scenarios.set(scenario.id, scenario);
  return scenario;
}

/**
 * Gets all scenarios, optionally filtered by kind, sorted by order.
 * @param {string} [kind] - e.g. "residential"
 * @returns {object[]}
 */
function getScenarios(kind) {
  return [...scenarios.values()]
    .filter((s) => !kind || s.kind === kind)
    .sort((a, b) => (a.order ?? 50) - (b.order ?? 50));
}

/**
 * Gets a scenario by id.
 * @param {string} id
 * @returns {object | null}
 */
function getScenario(id) {
  return scenarios.get(id) || null;
}

/**
 * Registers a room definition.
 * @param {object} room - { id, ... }
 * @returns {object} The same room object.
 */
function registerRoom(room) {
  rooms.set(room.id, room);
  return room;
}

/**
 * Gets all rooms sorted by order.
 * @returns {object[]}
 */
function getAllRooms() {
  return [...rooms.values()].sort(
    (a, b) => (a.order ?? 50) - (b.order ?? 50)
  );
}

// --- URL query state ---

let parsedQuery = null;

/**
 * Parses and caches game-start query parameters from the URL.
 * @returns {{map: string|null, scenario: string|null, room: string|null, host: boolean}}
 */
function getGameParams() {
  if (parsedQuery) {
    return parsedQuery;
  }

  let params;
  try {
    params = new URLSearchParams(location.search);
  } catch {
    params = new URLSearchParams();
  }

  parsedQuery = {
    map: params.get(`map`) || null,
    scenario: params.get(`scenario`) || null,
    room: params.get(`room`) || null,
    host: params.has(`host`),
  };

  // Validate scenario against pass system.
  if (parsedQuery.scenario && !checkScenario(parsedQuery.scenario)) {
    parsedQuery.scenario = null;
  }

  // Host requires host pass.
  if (parsedQuery.host && !hasHostPass(`host`)) {
    parsedQuery.room = null;
    parsedQuery.host = false;
  }

  return parsedQuery;
}

/**
 * Updates the browser URL with game-start parameters (new game, map, scenario,
 * room, host, found town). Removes old game-related keys first.
 * @param {object} opts
 * @param {string|null} [opts.map]
 * @param {string|null} [opts.scenario]
 * @param {string|null} [opts.room]
 * @param {boolean} [opts.host]
 * @param {any} [opts.found]
 */
function setGameUrl({
  map: mapId = null,
  scenario: scenarioId = null,
  room: roomId = null,
  host: isHost = false,
  found: foundTown = null,
} = {}) {
  const params = new URLSearchParams(location.search);

  // Remove old game-related keys.
  for (const key of [
    `load`,
    `map`,
    `scenario`,
    `room`,
    `host`,
    `newgame`,
    `found`,
    `tqtown`,
  ]) {
    params.delete(key);
  }

  // Set new values.
  params.set(`new`, ``);
  if (foundTown != null) {
    params.set(`found`, String(foundTown));
  }
  if (mapId) {
    params.set(`map`, mapId);
  }
  if (scenarioId) {
    params.set(`scenario`, scenarioId);
  }
  if (roomId) {
    params.set(`room`, roomId);
  }
  if (isHost) {
    params.set(`host`, ``);
  }

  recordGoTimestamp();

  // Clean up empty = values (e.g. "host=&" -> "&").
  const query = params.toString().replace(/=(&|$)/g, `$1`);
  location.href = `${location.pathname}?${query}`;
}

export {
  registerBuilding as registerBuilding,
  getScenarios as getScenarios,
  getScenario as getScenario,
  getGameParams as getGameParams,
  registerRoom as registerRoom,
  setGameUrl as setGameUrl,
  getBuilding as getBuilding,
  getAllBuildings as getAllBuildings,
  registerScenario as registerScenario,
  getAllRooms as getAllRooms,
};
