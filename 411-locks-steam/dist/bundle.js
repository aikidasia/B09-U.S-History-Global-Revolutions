(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-gT1Vp2/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-gT1Vp2/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/config.ts
  var GRID_COLS = 16;
  var GRID_ROWS = 9;
  var PALETTE = {
    parchment: 16051416,
    parchmentDark: 15128760,
    ink: 2826520,
    inkMuted: 6048571,
    water: 4877186,
    waterDeep: 3889261,
    canalWater: 5799833,
    ice: 13361388,
    sage3: 7833958,
    // 570ft Great Lakes plateau
    sage2: 9347194,
    // 420ft Genesee terrace
    sage1: 11187341,
    // 220ft Mohawk step
    sage0: 13158304,
    // 0ft Hudson valley
    brass: 13142582,
    brassDark: 10183965,
    wood: 8146987,
    crimson: 10367785,
    turnpike: 12230516
  };
  var ELEVATION_FEET = {
    3: 570,
    2: 420,
    1: 220,
    0: 0
  };
  var SEASONS = ["Spring", "Summer", "Fall", "Winter"];
  var SEASON_DURATION_SEC = 18;
  var TOOL_COSTS = {
    canal: 120,
    lock: 260,
    steamboat: 350,
    warehouse: 200,
    telegraph: 150,
    rail: 450,
    inspect: 0
  };
  var REPAIR_COST_BASE = 60;
  var TOOL_HINTS = {
    canal: "Dig flat canal segments across land ($120). Build Canal Locks on dashed elevation steps.",
    lock: "Construct a wooden stepped Canal Lock ($260) on dashed elevation steps (cols 6, 10, 13).",
    steamboat: "Deploy a paddle Steamboat fleet ($350) on Lake Erie or the Hudson River for fast $8/t transit.",
    warehouse: "Build a stone Grain Warehouse ($200) at or next to a hub to stockpile grain for Winter freezes.",
    telegraph: "Click an inland hub ($150) to string Morse telegraph lines east (+15% market price & early warnings).",
    rail: "Lay all-weather iron Railroad tracks ($450) \u2014 $12/t, 2-day transit, runs right through Winter!",
    inspect: "Click any tile to inspect elevation & route, or click a sabotaged lock to dispatch repairs ($60)."
  };
  var VICTORY_TARGETS = {
    maxFreightRate: 15,
    minBoomedHubs: 3,
    minGrainDelivered: 500
  };
  var STARTING_TREASURY = 2200;
  function getColumnElevation(col) {
    if (col <= 5) return 3;
    if (col <= 9) return 2;
    if (col <= 12) return 1;
    return 0;
  }
  function isEscarpmentCol(col) {
    return col === 6 || col === 10 || col === 13;
  }
  function createInitialHubs() {
    return [
      {
        id: "chicago",
        name: "Chicago",
        col: 1,
        row: 4,
        elevation: 3,
        role: "grain",
        tier: 1,
        population: 1200,
        grainDelivered: 0,
        warehouses: 0,
        telegraphEast: false,
        bestCostToNY: 100,
        bestDaysToNY: 14
      },
      {
        id: "detroit",
        name: "Detroit",
        col: 3,
        row: 2,
        elevation: 3,
        role: "grain",
        tier: 1,
        population: 1800,
        grainDelivered: 0,
        warehouses: 0,
        telegraphEast: false,
        bestCostToNY: 92,
        bestDaysToNY: 13
      },
      {
        id: "buffalo",
        name: "Buffalo",
        col: 5,
        row: 4,
        elevation: 3,
        role: "inland",
        tier: 1,
        population: 2400,
        grainDelivered: 0,
        warehouses: 1,
        telegraphEast: false,
        bestCostToNY: 76,
        bestDaysToNY: 11
      },
      {
        id: "syracuse",
        name: "Syracuse",
        col: 9,
        row: 4,
        elevation: 2,
        role: "inland",
        tier: 1,
        population: 1900,
        grainDelivered: 0,
        warehouses: 0,
        telegraphEast: false,
        bestCostToNY: 48,
        bestDaysToNY: 7
      },
      {
        id: "albany",
        name: "Albany",
        col: 12,
        row: 4,
        elevation: 1,
        role: "inland",
        tier: 1,
        population: 3800,
        grainDelivered: 0,
        warehouses: 1,
        telegraphEast: false,
        bestCostToNY: 26,
        bestDaysToNY: 4
      },
      {
        id: "newyork",
        name: "New York",
        col: 14,
        row: 7,
        elevation: 0,
        role: "atlantic",
        tier: 3,
        population: 166e3,
        grainDelivered: 0,
        warehouses: 2,
        telegraphEast: false,
        bestCostToNY: 0,
        bestDaysToNY: 0
      }
    ];
  }
  var TELEGRAPH_NEXT = {
    chicago: "detroit",
    detroit: "buffalo",
    buffalo: "syracuse",
    syracuse: "albany",
    albany: "newyork",
    newyork: null
  };
  function getTerrainType(col, row) {
    if (col === 0 && row >= 2 && row <= 6) return "lake";
    if (row === 3 && col >= 1 && col <= 4) return "lake";
    if (row === 2 && col === 4) return "lake";
    if (row === 4 && col >= 2 && col <= 4) return "lake";
    if (row === 5 && col >= 2 && col <= 4) return "lake";
    if (row === 3 && col === 5) return "lake";
    if (col === 14 && row >= 1 && row <= 8) return "river";
    if (col === 15 && row >= 7 && row <= 8) return "river";
    return "land";
  }
  function isInitialTurnpike(col, row) {
    if (col === 1 && (row === 4 || row === 5 || row === 6)) return true;
    if (row === 6 && col >= 1 && col <= 5) return true;
    if (col === 5 && (row === 4 || row === 5 || row === 6)) return true;
    if (col === 1 && (row === 2 || row === 3)) return true;
    if (row === 1 && col >= 1 && col <= 5) return true;
    if (col === 3 && (row === 1 || row === 2)) return true;
    if (col === 5 && (row === 1 || row === 2)) return true;
    if (row === 4 && col >= 5 && col <= 13) return true;
    if (col === 13 && row >= 4 && row <= 7) return true;
    if (col === 14 && row === 7) return true;
    return false;
  }

  // src/pathfinding.ts
  var DIRS = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1]
  ];
  var MODE_EDGE_COST = {
    wagon: 6.7,
    canal: 0.7,
    steamboat: 0.55,
    rail: 0.8
  };
  var MODE_EDGE_DAYS = {
    wagon: 0.94,
    canal: 0.34,
    steamboat: 0.21,
    rail: 0.14
  };
  function canUseWater(tile) {
    return tile.terrain === "lake" || tile.terrain === "river";
  }
  function canUseCanal(tile) {
    if (tile.hubId !== null) return true;
    return tile.hasCanal || tile.hasLock;
  }
  function getAvailableModes(from, to, lakeSteamboats, riverSteamboats, isWinter) {
    const modes = [];
    if ((from.hasRail || from.hubId !== null) && (to.hasRail || to.hubId !== null)) {
      if (from.hasRail || to.hasRail) {
        modes.push("rail");
      }
    }
    if (!isWinter) {
      const bothWaterOrHub = (canUseWater(from) || from.hubId !== null) && (canUseWater(to) || to.hubId !== null) && (canUseWater(from) || canUseWater(to));
      if (bothWaterOrHub && from.elevation === to.elevation) {
        const isRiverEdge = from.terrain === "river" || to.terrain === "river";
        const hasFleet = isRiverEdge ? riverSteamboats > 0 : lakeSteamboats > 0;
        if (hasFleet) {
          modes.push("steamboat");
        }
      }
    }
    if (!isWinter) {
      const fromWaterway = canUseCanal(from) || canUseWater(from);
      const toWaterway = canUseCanal(to) || canUseWater(to);
      const usesCanal = canUseCanal(from) || canUseCanal(to);
      if (fromWaterway && toWaterway && usesCanal) {
        if (from.elevation === to.elevation) {
          if (!(from.hasLock && from.lockDamaged) && !(to.hasLock && to.lockDamaged)) {
            modes.push("canal");
          }
        } else {
          const hasWorkingLock = from.hasLock && !from.lockDamaged || to.hasLock && !to.lockDamaged;
          if (hasWorkingLock) {
            modes.push("canal");
          }
        }
      }
    }
    if ((from.hasTurnpike || from.hubId !== null) && (to.hasTurnpike || to.hubId !== null)) {
      if (from.hasTurnpike || to.hasTurnpike) {
        modes.push("wagon");
      }
    }
    return modes;
  }
  function findBestFreightRoute(grid, startCol, startRow, endCol, endRow, lakeSteamboats, riverSteamboats, isWinter) {
    const total = GRID_COLS * GRID_ROWS;
    const dist = new Float64Array(total).fill(Infinity);
    const days = new Float64Array(total).fill(Infinity);
    const prevIdx = new Int32Array(total).fill(-1);
    const prevMode = new Array(total).fill(null);
    const visited = new Uint8Array(total);
    const startId = startRow * GRID_COLS + startCol;
    const endId = endRow * GRID_COLS + endCol;
    dist[startId] = 0;
    days[startId] = 0;
    for (let iter = 0; iter < total; iter++) {
      let u = -1;
      let bestD = Infinity;
      for (let i = 0; i < total; i++) {
        if (!visited[i] && dist[i] < bestD) {
          bestD = dist[i];
          u = i;
        }
      }
      if (u === -1 || u === endId) break;
      visited[u] = 1;
      const uCol = u % GRID_COLS;
      const uRow = Math.floor(u / GRID_COLS);
      const fromTile = grid[uRow][uCol];
      for (const [dc, dr] of DIRS) {
        const nCol = uCol + dc;
        const nRow = uRow + dr;
        if (nCol < 0 || nCol >= GRID_COLS || nRow < 0 || nRow >= GRID_ROWS) continue;
        const v = nRow * GRID_COLS + nCol;
        if (visited[v]) continue;
        const toTile = grid[nRow][nCol];
        const modes = getAvailableModes(fromTile, toTile, lakeSteamboats, riverSteamboats, isWinter);
        if (modes.length === 0) continue;
        let bestEdgeMode = modes[0];
        let bestEdgeCost = MODE_EDGE_COST[bestEdgeMode];
        for (let m = 1; m < modes.length; m++) {
          const c = MODE_EDGE_COST[modes[m]];
          if (c < bestEdgeCost) {
            bestEdgeCost = c;
            bestEdgeMode = modes[m];
          }
        }
        const switchPenalty = prevMode[u] && prevMode[u] !== bestEdgeMode && fromTile.hubId === null ? 0.45 : 0;
        const altCost = dist[u] + bestEdgeCost + switchPenalty;
        if (altCost < dist[v]) {
          dist[v] = altCost;
          days[v] = days[u] + MODE_EDGE_DAYS[bestEdgeMode];
          prevIdx[v] = u;
          prevMode[v] = bestEdgeMode;
        }
      }
    }
    if (!Number.isFinite(dist[endId])) {
      return {
        found: false,
        path: [],
        costPerTon: 100,
        transitDays: 14,
        dominantMode: "wagon"
      };
    }
    const revPath = [];
    const modeCounts = {
      wagon: 0,
      canal: 0,
      steamboat: 0,
      rail: 0
    };
    let cur = endId;
    while (cur !== -1) {
      const col = cur % GRID_COLS;
      const row = Math.floor(cur / GRID_COLS);
      const m = prevMode[cur] ?? "wagon";
      revPath.push({ col, row, mode: m });
      if (prevIdx[cur] !== -1) {
        modeCounts[m]++;
      }
      cur = prevIdx[cur];
    }
    revPath.reverse();
    if (revPath.length > 1) {
      revPath[0].mode = revPath[1].mode;
    }
    let dominantMode = "wagon";
    let maxCount = -1;
    for (const m of ["canal", "steamboat", "rail", "wagon"]) {
      if (modeCounts[m] > maxCount) {
        maxCount = modeCounts[m];
        dominantMode = m;
      }
    }
    const costPerTon = Math.max(8, Math.min(100, Math.round(dist[endId])));
    const transitDays = Math.max(2, Math.min(14, Math.round(days[endId])));
    return {
      found: true,
      path: revPath,
      costPerTon,
      transitDays,
      dominantMode
    };
  }

  // ../opt/pillowfort/web-kit/platform.ts
  var HOST_STORAGE_TIMEOUT_MS = 2e3;
  var timedOutStorages = /* @__PURE__ */ new WeakSet();
  function getPillowfort() {
    return globalThis.pillowfort;
  }
  function callHostStorage(storage, fn) {
    if (timedOutStorages.has(storage)) {
      return Promise.reject(new Error("Host storage timed out"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOutStorages.add(storage);
        console.warn(
          "[web-kit] host storage timed out; falling back to localStorage for this session."
        );
        reject(new Error("Host storage timed out"));
      }, HOST_STORAGE_TIMEOUT_MS);
      Promise.resolve().then(fn).then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      );
    });
  }
  function readLocalStorage(key, defaultValue) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      if (raw === null || raw === void 0) return defaultValue;
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  }
  function writeLocalStorage(key, value) {
    try {
      if (value === void 0) {
        globalThis.localStorage?.removeItem(key);
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized !== void 0) {
        globalThis.localStorage?.setItem(key, serialized);
      }
    } catch {
    }
  }
  async function loadState(key, defaultValue) {
    const storage = getPillowfort()?.storage;
    if (storage?.get) {
      try {
        const value = await callHostStorage(
          storage,
          () => storage.get(key, defaultValue)
        );
        return value === null || value === void 0 ? defaultValue : value;
      } catch {
      }
    }
    return readLocalStorage(key, defaultValue);
  }
  async function saveState(key, value) {
    const storage = getPillowfort()?.storage;
    if (storage?.set) {
      try {
        return await callHostStorage(storage, () => storage.set(key, value));
      } catch {
      }
    }
    writeLocalStorage(key, value);
    return value;
  }

  // ../opt/pillowfort/web-kit/audio.ts
  function clamp01(v) {
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
  }
  async function readSavedMute(key) {
    const val = await loadState(key, null);
    return typeof val === "boolean" ? val : null;
  }
  function writeSavedMute(key, muted) {
    void saveState(key, muted);
  }
  function createAudio(options = {}) {
    let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
    let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
    let muted = Boolean(options.muted ?? false);
    const muteStorageKey = options.muteStorageKey;
    const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
    const now = options.now ?? (() => performance.now());
    let ctx = null;
    let masterGain = null;
    let bgmGain = null;
    let sfxGain = null;
    let disposed = false;
    let muteExplicitlySet = false;
    const rawBytes = /* @__PURE__ */ new Map();
    const decoded = /* @__PURE__ */ new Map();
    const pendingLoads = /* @__PURE__ */ new Map();
    const registeredKeys = /* @__PURE__ */ new Set();
    const pendingDecodes = /* @__PURE__ */ new Map();
    const lastSfxAt = /* @__PURE__ */ new Map();
    let currentBgm = null;
    let pendingBgm = null;
    let loadingBgmKey = null;
    let bgmGeneration = 0;
    if (muteStorageKey) {
      void readSavedMute(muteStorageKey).then((saved) => {
        if (!disposed && !muteExplicitlySet && saved !== null) {
          muted = saved;
          syncGains();
        }
      });
    }
    function syncGains() {
      if (masterGain) masterGain.gain.value = muted ? 0 : 1;
      if (bgmGain) bgmGain.gain.value = bgmVolume;
      if (sfxGain) sfxGain.gain.value = sfxVolume;
    }
    function ensureContext() {
      if (disposed) return null;
      if (ctx) return ctx;
      const ctor = options.createContext ?? (() => {
        const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (!AudioCtx) throw new Error("AudioContext unavailable");
        return new AudioCtx();
      });
      try {
        ctx = ctor();
        masterGain = ctx.createGain();
        bgmGain = ctx.createGain();
        sfxGain = ctx.createGain();
        bgmGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(ctx.destination);
        syncGains();
        return ctx;
      } catch {
        ctx = null;
        return null;
      }
    }
    async function fetchBytes(url) {
      try {
        const res = await fetch(String(url));
        if (!res.ok) return null;
        return await res.arrayBuffer();
      } catch {
        return null;
      }
    }
    async function resolveBuffer(keyOrUrl) {
      if (disposed) return null;
      const cached = decoded.get(keyOrUrl);
      if (cached) return cached;
      const inflight = pendingDecodes.get(keyOrUrl);
      if (inflight) return inflight;
      const task = (async () => {
        try {
          const pendingLoad = pendingLoads.get(keyOrUrl);
          if (pendingLoad) {
            await pendingLoad;
            if (disposed) return null;
            const afterLoad = decoded.get(keyOrUrl);
            if (afterLoad) return afterLoad;
          }
          const audioCtx = ensureContext();
          if (!audioCtx) return null;
          let bytes = rawBytes.get(keyOrUrl);
          if (!bytes) {
            if (registeredKeys.has(keyOrUrl)) return null;
            const fetched = await fetchBytes(keyOrUrl);
            if (!fetched || disposed) return null;
            bytes = fetched;
          }
          const buf = await audioCtx.decodeAudioData(bytes.slice(0));
          if (disposed) return null;
          rawBytes.delete(keyOrUrl);
          decoded.set(keyOrUrl, buf);
          return buf;
        } catch {
          rawBytes.delete(keyOrUrl);
          return null;
        } finally {
          pendingDecodes.delete(keyOrUrl);
        }
      })();
      pendingDecodes.set(keyOrUrl, task);
      return task;
    }
    function stopBgm(fadeMs = 0) {
      bgmGeneration++;
      pendingBgm = null;
      loadingBgmKey = null;
      if (!currentBgm) return;
      const active = currentBgm;
      currentBgm = null;
      try {
        if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          active.gain.gain.cancelScheduledValues?.(t);
          active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
          active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
          active.source.stop(t + fadeMs / 1e3);
        } else {
          active.source.stop();
        }
      } catch {
      }
    }
    function startBgmNow(key, opts, gen) {
      loadingBgmKey = key;
      void resolveBuffer(key).then((buffer) => {
        if (gen === bgmGeneration && loadingBgmKey === key) {
          loadingBgmKey = null;
        }
        if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
          return;
        }
        if (ctx.state === "suspended") {
          pendingBgm = { key, opts };
          return;
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const targetVol = clamp01(opts.volume ?? 1);
        source.buffer = buffer;
        source.loop = opts.loop ?? true;
        source.connect(gain);
        gain.connect(bgmGain);
        const fadeMs = Math.max(0, opts.fadeMs ?? 0);
        if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          gain.gain.setValueAtTime?.(0, t);
          gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
        } else {
          gain.gain.value = targetVol;
        }
        source.onended = () => {
          if (currentBgm?.source === source) {
            currentBgm = null;
          }
        };
        source.start();
        currentBgm = { key, source, gain };
      });
    }
    function playBgm(keyOrUrl, opts = {}) {
      if (disposed) return;
      if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
      stopBgm(opts.fadeMs ?? 0);
      const gen = ++bgmGeneration;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended") {
        pendingBgm = { key: keyOrUrl, opts };
        return;
      }
      startBgmNow(keyOrUrl, opts, gen);
    }
    async function unlock() {
      if (disposed) return;
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          return;
        }
      }
      if (audioCtx.state === "running") {
        abort.abort();
        if (pendingBgm && !disposed) {
          const { key, opts } = pendingBgm;
          pendingBgm = null;
          startBgmNow(key, opts, bgmGeneration);
        }
      }
    }
    const abort = new AbortController();
    const win = globalThis.window;
    if (win?.addEventListener) {
      const onGesture = () => {
        void unlock();
      };
      win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
      win.addEventListener("keydown", onGesture, { signal: abort.signal });
    }
    return {
      get context() {
        return ctx;
      },
      get bgmGain() {
        return bgmGain;
      },
      get sfxGain() {
        return sfxGain;
      },
      unlock,
      async load(tracks) {
        if (disposed) return { loaded: [], failed: Object.keys(tracks) };
        const loaded = [];
        const failed = [];
        await Promise.all(
          Object.entries(tracks).map(([key, url]) => {
            registeredKeys.add(key);
            const task = (async () => {
              const bytes = await fetchBytes(url);
              if (!bytes || disposed) {
                failed.push(key);
                return;
              }
              if (ctx) {
                try {
                  const buf = await ctx.decodeAudioData(bytes.slice(0));
                  if (disposed) {
                    failed.push(key);
                    return;
                  }
                  decoded.set(key, buf);
                  loaded.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded.push(key);
            })();
            const tracked = task.finally(() => {
              if (pendingLoads.get(key) === tracked) {
                pendingLoads.delete(key);
              }
            });
            pendingLoads.set(key, tracked);
            return tracked;
          })
        );
        return { loaded, failed };
      },
      playBgm,
      stopBgm,
      playSfx(keyOrUrl, opts = {}) {
        if (disposed || muted) return;
        const audioCtx = ensureContext();
        if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
        const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
        const t = now();
        const prev = lastSfxAt.get(keyOrUrl);
        if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
        lastSfxAt.set(keyOrUrl, t);
        void resolveBuffer(keyOrUrl).then((buffer) => {
          if (disposed || muted || !buffer || !ctx || !sfxGain) return;
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          const baseRate = opts.rate ?? 1;
          const jitter = opts.jitter ?? 0;
          if (source.playbackRate) {
            source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
          }
          gain.gain.value = clamp01(opts.volume ?? 1);
          source.connect(gain);
          gain.connect(sfxGain);
          source.start();
        });
      },
      setMuted(next) {
        muteExplicitlySet = true;
        muted = Boolean(next);
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      },
      toggleMute() {
        muteExplicitlySet = true;
        muted = !muted;
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
        return muted;
      },
      isMuted: () => muted,
      setBgmVolume(volume) {
        bgmVolume = clamp01(volume);
        syncGains();
      },
      setSfxVolume(volume) {
        sfxVolume = clamp01(volume);
        syncGains();
      },
      dispose() {
        disposed = true;
        stopBgm();
        abort.abort();
        const toClose = ctx;
        ctx = null;
        masterGain = null;
        bgmGain = null;
        sfxGain = null;
        void toClose?.close?.().catch(() => {
        });
      }
    };
  }

  // src/audio.ts
  var SoundController = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "locks_and_steam_mute",
        defaultSfxMinGapMs: 65
      });
    }
    async initAndUnlock() {
      this.mgr.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.mgr.load({
          bgm: "assets/audio/bgm_canal.mp3",
          dig: "assets/audio/sfx_dig.wav",
          lock: "assets/audio/sfx_lock_gate.wav",
          coin: "assets/audio/sfx_coin.wav",
          telegraph: "assets/audio/sfx_telegraph.wav",
          repair: "assets/audio/sfx_repair.wav",
          steamboat: "assets/audio/sfx_steamboat.wav",
          boom: "assets/audio/sfx_boom.wav",
          alert: "assets/audio/sfx_alert.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.32, fadeMs: 600 });
      }
    }
    play(key, opts) {
      if (!this.loaded) return;
      this.mgr.playSfx(key, {
        volume: opts?.volume ?? 0.65,
        jitter: opts?.jitter ?? 0.06
      });
    }
    toggleMute() {
      this.mgr.toggleMute();
      return this.mgr.isMuted();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };
  var sound = new SoundController();

  // src/simulation.ts
  var GameSimulation = class extends eventemitter3_default {
    grid = [];
    hubs = [];
    vehicles = [];
    telegraphs = [];
    pops = [];
    screen = "title";
    selectedTool = "canal";
    treasury = STARTING_TREASURY;
    score = 0;
    year = 1825;
    seasonIndex = 0;
    seasonTimer = 0;
    activeRatePerTon = 100;
    activeTransitDays = 14;
    dominantMode = "wagon";
    grainDelivered = 0;
    stockpile = 20;
    stockpileCap = 80;
    lakeSteamboats = 0;
    riverSteamboats = 0;
    railUnlocked = false;
    paused = false;
    speed = 1;
    sandboxMode = false;
    hoveredTile = null;
    activeChicagoRoute = null;
    activeBuffaloRoute = null;
    activeDetroitRoute = null;
    nextVehicleId = 1;
    nextPopId = 1;
    spawnTimer = 0;
    winterSaleTimer = 0;
    saboteurTimer = 34;
    winterWarned = false;
    uiEmitTimer = 0;
    constructor() {
      super();
      this.reset("title");
    }
    get season() {
      return SEASONS[this.seasonIndex];
    }
    get isWinter() {
      return this.season === "Winter";
    }
    reset(initialScreen = "playing") {
      this.screen = initialScreen;
      this.selectedTool = "canal";
      this.treasury = STARTING_TREASURY;
      this.score = 0;
      this.year = 1825;
      this.seasonIndex = 0;
      this.seasonTimer = 0;
      this.grainDelivered = 0;
      this.stockpile = 24;
      this.lakeSteamboats = 0;
      this.riverSteamboats = 0;
      this.railUnlocked = false;
      this.paused = false;
      this.speed = 1;
      this.sandboxMode = false;
      this.vehicles = [];
      this.telegraphs = [];
      this.pops = [];
      this.spawnTimer = 1.2;
      this.winterSaleTimer = 0;
      this.saboteurTimer = 36;
      this.winterWarned = false;
      this.hubs = createInitialHubs();
      this.grid = [];
      for (let r = 0; r < GRID_ROWS; r++) {
        const row = [];
        for (let c = 0; c < GRID_COLS; c++) {
          const terrain = getTerrainType(c, r);
          const elevation = getColumnElevation(c);
          const hub = this.hubs.find((h) => h.col === c && h.row === r) ?? null;
          row.push({
            col: c,
            row: r,
            terrain,
            elevation,
            isStepBorder: isEscarpmentCol(c) && terrain === "land",
            hasTurnpike: isInitialTurnpike(c, r),
            hasCanal: false,
            hasLock: false,
            lockDamaged: false,
            lockGateOpen: 0,
            hasRail: false,
            hubId: hub ? hub.id : null
          });
        }
        this.grid.push(row);
      }
      this.recomputeStockpileCap();
      this.recomputeRoutes();
      this.spawnFreightVehicle("chicago");
      this.spawnFreightVehicle("buffalo");
      this.emit("gridChanged");
      this.emit("stateChanged", this.getSnapshot());
    }
    startGame() {
      if (this.screen === "title") {
        this.screen = "playing";
        this.paused = false;
        sound.initAndUnlock();
        this.emit("toast", "Survey begun! Dig canals from Buffalo to Albany and place Locks on dashed steps.");
        this.emit("stateChanged", this.getSnapshot());
      }
    }
    continueSandbox() {
      this.sandboxMode = true;
      this.screen = "playing";
      this.paused = false;
      this.emit("toast", "Sandbox mode active \u2014 expand your rail & steam network across the continent!");
      this.emit("stateChanged", this.getSnapshot());
    }
    setTool(tool) {
      if (tool === "rail" && !this.railUnlocked) {
        this.emit("toast", "Railroad unlocks once freight drops \u2264 $35/ton or by 1827!");
        return;
      }
      this.selectedTool = tool;
      this.emit("stateChanged", this.getSnapshot());
    }
    togglePause() {
      if (this.screen !== "playing") return;
      this.paused = !this.paused;
      this.emit("stateChanged", this.getSnapshot());
    }
    toggleSpeed() {
      this.speed = this.speed === 1 ? 2 : 1;
      this.emit("stateChanged", this.getSnapshot());
    }
    getDamagedLock() {
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          if (this.grid[r][c].hasLock && this.grid[r][c].lockDamaged) {
            return this.grid[r][c];
          }
        }
      }
      return null;
    }
    getRepairCost() {
      return this.telegraphs.length >= 2 ? Math.round(REPAIR_COST_BASE * 0.5) : REPAIR_COST_BASE;
    }
    repairDamagedLock() {
      const lock = this.getDamagedLock();
      if (!lock) return false;
      const cost = this.getRepairCost();
      if (this.treasury < cost) {
        this.emit("toast", `Need $${cost} to dispatch lock repair crew.`);
        return false;
      }
      this.treasury -= cost;
      lock.lockDamaged = false;
      sound.play("repair");
      this.addPop(lock.col, lock.row, "Lock Repaired!", "#2E6B3E");
      this.recomputeRoutes();
      this.emit("gridChanged");
      this.emit("stateChanged", this.getSnapshot());
      return true;
    }
    clickTile(col, row) {
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return false;
      const tile = this.grid[row][col];
      if (tile.hasLock && tile.lockDamaged) {
        return this.repairDamagedLock();
      }
      if (this.screen !== "playing") return false;
      const tool = this.selectedTool;
      const cost = TOOL_COSTS[tool];
      if (tool === "inspect") {
        const hub = tile.hubId ? this.hubs.find((h) => h.id === tile.hubId) : null;
        if (hub) {
          this.emit(
            "toast",
            `${hub.name} (Tier ${hub.tier}): Pop ${hub.population.toLocaleString()}, Rate $${hub.bestCostToNY}/t, Warehouses ${hub.warehouses}`
          );
        } else {
          this.emit(
            "toast",
            `Tile (${col},${row}) \u2014 Elev Tier ${tile.elevation}${tile.isStepBorder ? " (Escarpment Step \u2014 needs Canal Lock)" : ""}`
          );
        }
        return true;
      }
      if (tool === "canal") {
        if (tile.terrain !== "land" || tile.hubId !== null) {
          this.emit("toast", "Canals can only be dug on land tiles between hubs.");
          return false;
        }
        if (tile.hasCanal || tile.hasLock) {
          this.emit("toast", "Canal already dug here.");
          return false;
        }
        if (this.treasury < cost) {
          this.emit("toast", `Insufficient treasury (need $${cost}).`);
          return false;
        }
        this.treasury -= cost;
        tile.hasCanal = true;
        sound.play("dig");
        this.addPop(col, row, `-$${cost}`, "#5C4B3B");
        if (tile.isStepBorder) {
          this.emit("toast", "Elevation step! Upgrade this tile with a Canal Lock ($260) so barges can descend.");
        }
        this.recomputeRoutes();
        this.emit("gridChanged");
        this.emit("stateChanged", this.getSnapshot());
        return true;
      }
      if (tool === "lock") {
        if (tile.terrain !== "land" || tile.hubId !== null) {
          this.emit("toast", "Place Canal Locks on land tiles along dashed elevation steps.");
          return false;
        }
        if (tile.hasLock) {
          this.emit("toast", "Stepped wooden lock already built here.");
          return false;
        }
        if (!tile.isStepBorder) {
          this.emit("toast", "Locks belong on dashed escarpment steps (columns 6, 10, or 13).");
          return false;
        }
        const discount = tile.hasCanal ? 80 : 0;
        const finalCost = cost - discount;
        if (this.treasury < finalCost) {
          this.emit("toast", `Insufficient treasury (need $${finalCost}).`);
          return false;
        }
        this.treasury -= finalCost;
        tile.hasCanal = true;
        tile.hasLock = true;
        tile.lockDamaged = false;
        sound.play("lock");
        this.addPop(col, row, "Lock Built!", "#2E6B3E");
        this.recomputeRoutes();
        this.emit("gridChanged");
        this.emit("stateChanged", this.getSnapshot());
        return true;
      }
      if (tool === "steamboat") {
        if (tile.terrain !== "lake" && tile.terrain !== "river") {
          this.emit("toast", "Click Lake Erie (west) or the Hudson River (east) to deploy a Steamboat fleet.");
          return false;
        }
        const isRiver = tile.terrain === "river";
        if (isRiver && this.riverSteamboats >= 2) {
          this.emit("toast", "Hudson River already has maximum Steamboat fleets (2).");
          return false;
        }
        if (!isRiver && this.lakeSteamboats >= 2) {
          this.emit("toast", "Great Lakes already have maximum Steamboat fleets (2).");
          return false;
        }
        if (this.treasury < cost) {
          this.emit("toast", `Insufficient treasury (need $${cost}).`);
          return false;
        }
        this.treasury -= cost;
        if (isRiver) {
          this.riverSteamboats++;
          this.emit("toast", "Hudson River Steamboat fleet launched! Fast $8/t river transit active.");
        } else {
          this.lakeSteamboats++;
          this.emit("toast", "Lake Erie Steamboat fleet launched! Chicago & Detroit link to Buffalo at $8/t.");
        }
        sound.play("steamboat");
        this.addPop(col, row, "Steamboat!", "#4A6B82");
        this.recomputeRoutes();
        this.spawnFreightVehicle(isRiver ? "albany" : "chicago");
        this.emit("gridChanged");
        this.emit("stateChanged", this.getSnapshot());
        return true;
      }
      if (tool === "warehouse") {
        const hub = this.hubs.find(
          (h) => Math.abs(h.col - col) + Math.abs(h.row - row) <= 1
        );
        if (!hub) {
          this.emit("toast", "Build Stone Warehouses on or beside a hub city.");
          return false;
        }
        if (hub.warehouses >= 3) {
          this.emit("toast", `${hub.name} already has maximum stone warehouses (3).`);
          return false;
        }
        if (this.treasury < cost) {
          this.emit("toast", `Insufficient treasury (need $${cost}).`);
          return false;
        }
        this.treasury -= cost;
        hub.warehouses++;
        this.recomputeStockpileCap();
        sound.play("repair");
        this.addPop(hub.col, hub.row, "+120t Storage", "#9B651D");
        this.emit("toast", `Stone Warehouse built in ${hub.name}! Winter stockpile cap now ${this.stockpileCap}t.`);
        this.emit("gridChanged");
        this.emit("stateChanged", this.getSnapshot());
        return true;
      }
      if (tool === "telegraph") {
        const hub = this.hubs.find(
          (h) => Math.abs(h.col - col) + Math.abs(h.row - row) <= 1 && TELEGRAPH_NEXT[h.id] !== null
        );
        if (!hub) {
          this.emit("toast", "Click an inland hub (Chicago, Detroit, Buffalo, Syracuse, or Albany) to string Telegraph east.");
          return false;
        }
        if (hub.telegraphEast) {
          this.emit("toast", `${hub.name} already wired with Morse telegraph east.`);
          return false;
        }
        if (this.treasury < cost) {
          this.emit("toast", `Insufficient treasury (need $${cost}).`);
          return false;
        }
        const targetId = TELEGRAPH_NEXT[hub.id];
        const targetHub = this.hubs.find((h) => h.id === targetId);
        this.treasury -= cost;
        hub.telegraphEast = true;
        this.telegraphs.push({
          fromHubId: hub.id,
          toHubId: targetHub.id,
          zapTimer: 0.4,
          zapProgress: 0
        });
        sound.play("telegraph");
        this.addPop(hub.col, hub.row, "Morse Line!", "#C88A36");
        this.emit("toast", `Telegraph strung: ${hub.name} \u2192 ${targetHub.name}! Market intelligence & alerts boosted.`);
        this.emit("gridChanged");
        this.emit("stateChanged", this.getSnapshot());
        return true;
      }
      if (tool === "rail") {
        if (!this.railUnlocked) {
          this.emit("toast", "Railroad unlocks once freight rate drops \u2264 $35/t or in Year 1827.");
          return false;
        }
        if (tile.terrain !== "land" || tile.hubId !== null) {
          this.emit("toast", "Lay Railroad tracks on land tiles.");
          return false;
        }
        if (tile.hasRail) {
          this.emit("toast", "Railroad already laid here.");
          return false;
        }
        if (this.treasury < cost) {
          this.emit("toast", `Insufficient treasury (need $${cost}).`);
          return false;
        }
        this.treasury -= cost;
        tile.hasRail = true;
        sound.play("steamboat", { volume: 0.5 });
        this.addPop(col, row, "Rail Laid!", "#2B2118");
        this.recomputeRoutes();
        this.emit("gridChanged");
        this.emit("stateChanged", this.getSnapshot());
        return true;
      }
      return false;
    }
    recomputeStockpileCap() {
      const totalWh = this.hubs.reduce((sum, h) => sum + h.warehouses, 0);
      this.stockpileCap = 40 + totalWh * 120;
      if (this.stockpile > this.stockpileCap) {
        this.stockpile = this.stockpileCap;
      }
    }
    recomputeRoutes() {
      const ny = this.hubs.find((h) => h.id === "newyork");
      const winter = this.isWinter;
      for (const hub of this.hubs) {
        if (hub.id === "newyork") {
          hub.bestCostToNY = 0;
          hub.bestDaysToNY = 0;
          continue;
        }
        const res = findBestFreightRoute(
          this.grid,
          hub.col,
          hub.row,
          ny.col,
          ny.row,
          this.lakeSteamboats,
          this.riverSteamboats,
          winter
        );
        hub.bestCostToNY = res.costPerTon;
        hub.bestDaysToNY = res.transitDays;
        if (hub.id === "chicago") this.activeChicagoRoute = res;
        if (hub.id === "buffalo") this.activeBuffaloRoute = res;
        if (hub.id === "detroit") this.activeDetroitRoute = res;
      }
      const chicagoRoute = findBestFreightRoute(
        this.grid,
        1,
        4,
        ny.col,
        ny.row,
        this.lakeSteamboats,
        this.riverSteamboats,
        false
      );
      this.activeRatePerTon = chicagoRoute.costPerTon;
      this.activeTransitDays = chicagoRoute.transitDays;
      this.dominantMode = chicagoRoute.dominantMode;
      if (!this.railUnlocked && (this.activeRatePerTon <= 35 || this.year >= 1827)) {
        this.railUnlocked = true;
        this.emit("toast", "Iron Horse Unlocked! You can now build all-weather Railroad tracks ($450).");
        sound.play("boom", { volume: 0.55 });
      }
    }
    spawnFreightVehicle(originId) {
      if (this.vehicles.length >= 14) return;
      const ny = this.hubs.find((h) => h.id === "newyork");
      const origin = this.hubs.find((h) => h.id === originId);
      if (!origin) return;
      const route = findBestFreightRoute(
        this.grid,
        origin.col,
        origin.row,
        ny.col,
        ny.row,
        this.lakeSteamboats,
        this.riverSteamboats,
        this.isWinter
      );
      if (!route.found || route.path.length < 2) return;
      const firstMode = route.path[1].mode;
      const volumeScale = Math.max(1, Math.min(5, Math.round(100 / Math.max(10, route.costPerTon))));
      const cargoTons = 8 + volumeScale * 5;
      this.vehicles.push({
        id: this.nextVehicleId++,
        mode: firstMode,
        originHubId: origin.id,
        path: route.path,
        stepIndex: 0,
        progress: 0,
        lockWaitTimer: 0,
        cargoTons,
        ratePerTon: route.costPerTon,
        x: origin.col,
        y: origin.row,
        angle: 0,
        frozen: false
      });
    }
    addPop(col, row, text, color) {
      this.pops.push({
        id: this.nextPopId++,
        col,
        row,
        text,
        color,
        age: 0,
        duration: 1.4
      });
    }
    step(rawDt) {
      const dt = Math.min(0.1, rawDt) * (this.screen === "playing" ? this.speed : 1);
      for (const link of this.telegraphs) {
        link.zapTimer -= dt;
        if (link.zapTimer <= 0) {
          link.zapProgress += dt * 1.4;
          if (link.zapProgress >= 1) {
            link.zapProgress = 0;
            link.zapTimer = 1.6 + Math.random() * 1.8;
          }
        }
      }
      for (let i = this.pops.length - 1; i >= 0; i--) {
        this.pops[i].age += dt;
        if (this.pops[i].age >= this.pops[i].duration) {
          this.pops.splice(i, 1);
        }
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (t.hasLock && t.lockGateOpen > 0) {
            t.lockGateOpen = Math.max(0, t.lockGateOpen - dt * 1.1);
          }
        }
      }
      if (this.paused) return;
      if (this.screen === "title") {
        this.updateVehicles(dt * 0.6, true);
        return;
      }
      if (this.screen !== "playing") return;
      this.seasonTimer += dt;
      if (!this.winterWarned && this.season === "Fall" && this.seasonTimer >= (this.telegraphs.length > 0 ? 8 : 13)) {
        this.winterWarned = true;
        this.emit(
          "toast",
          this.telegraphs.length > 0 ? "Telegraph Dispatch: Winter freeze approaching! Stockpile grain in Stone Warehouses." : "Winter frost approaching soon \u2014 waterways will freeze!"
        );
      }
      if (this.seasonTimer >= SEASON_DURATION_SEC) {
        this.seasonTimer -= SEASON_DURATION_SEC;
        this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
        if (this.seasonIndex === 0) {
          this.year++;
          this.winterWarned = false;
        }
        this.recomputeRoutes();
        if (this.isWinter) {
          sound.play("alert", { volume: 0.45 });
          this.emit("toast", `Winter ${this.year}: Canals & lakes frozen! Selling stockpiled grain (+35% winter price).`);
        } else if (this.season === "Spring") {
          this.emit("toast", `Spring ${this.year}: Ice melts! Canal barges & steamboats resume full traffic.`);
        }
        this.emit("gridChanged");
      }
      if (this.isWinter && this.stockpile > 0) {
        this.winterSaleTimer += dt;
        if (this.winterSaleTimer >= 2.2) {
          this.winterSaleTimer = 0;
          const sold = Math.min(this.stockpile, 16);
          this.stockpile -= sold;
          const telegraphBonus = 1 + this.telegraphs.length * 0.06;
          const revenue = Math.round(sold * 7.5 * 1.35 * telegraphBonus);
          this.treasury += revenue;
          this.grainDelivered += sold;
          this.score += revenue;
          sound.play("coin", { volume: 0.45 });
          this.addPop(14, 7, `+$${revenue} (Winter)`, "#2E6B3E");
        }
      }
      if (!this.isWinter) {
        const locks = [];
        for (let r = 0; r < GRID_ROWS; r++) {
          for (let c = 0; c < GRID_COLS; c++) {
            if (this.grid[r][c].hasLock && !this.grid[r][c].lockDamaged) {
              locks.push(this.grid[r][c]);
            }
          }
        }
        if (locks.length > 0 && !this.getDamagedLock()) {
          this.saboteurTimer -= dt;
          if (this.saboteurTimer <= 0) {
            this.saboteurTimer = 38 + Math.random() * 14;
            const target = locks[Math.floor(Math.random() * locks.length)];
            target.lockDamaged = true;
            sound.play("alert");
            this.addPop(target.col, target.row, "Sabotaged!", "#9E3329");
            this.emit(
              "toast",
              this.telegraphs.length > 0 ? `Telegraph Warning! Rival turnpike saboteurs jammed Lock (${target.col},${target.row}). Repair half-price!` : `Rival turnpike saboteurs damaged a Canal Lock! Click it to repair ($${this.getRepairCost()}).`
            );
            this.recomputeRoutes();
            this.emit("gridChanged");
          }
        }
      }
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        const rateFactor = Math.max(0.45, this.activeRatePerTon / 100);
        this.spawnTimer = 1.9 + rateFactor * 2.4;
        const origins = ["chicago", "detroit", "buffalo"];
        const pick = origins[Math.floor(Math.random() * origins.length)];
        this.spawnFreightVehicle(pick);
      }
      this.updateVehicles(dt, false);
      if (!this.sandboxMode && this.checkVictory()) {
        this.screen = "victory";
        this.paused = true;
        sound.play("boom");
        this.emit("victory", this.getSnapshot());
      }
      this.uiEmitTimer += dt;
      if (this.uiEmitTimer >= 0.2) {
        this.uiEmitTimer = 0;
        this.emit("stateChanged", this.getSnapshot());
      }
    }
    updateVehicles(dt, ambientOnly) {
      const modeSpeeds = {
        wagon: 0.72,
        canal: 1.55,
        steamboat: 2.15,
        rail: 2.85
      };
      for (let i = this.vehicles.length - 1; i >= 0; i--) {
        const v = this.vehicles[i];
        const nextStep = v.path[v.stepIndex + 1];
        if (!nextStep) {
          if (!ambientOnly) {
            this.onVehicleArrived(v);
          } else {
            v.stepIndex = 0;
            v.progress = 0;
            continue;
          }
          this.vehicles.splice(i, 1);
          continue;
        }
        v.mode = nextStep.mode;
        const tile = this.grid[nextStep.row][nextStep.col];
        if (this.isWinter && (v.mode === "canal" || v.mode === "steamboat")) {
          v.frozen = true;
          continue;
        }
        v.frozen = false;
        if (v.lockWaitTimer > 0) {
          v.lockWaitTimer -= dt;
          const curTile = this.grid[v.path[v.stepIndex].row][v.path[v.stepIndex].col];
          if (curTile.hasLock) {
            curTile.lockGateOpen = Math.min(1, curTile.lockGateOpen + dt * 2.6);
          }
          continue;
        }
        if (v.mode === "canal" && tile.hasLock && tile.lockDamaged) {
          continue;
        }
        const spd = modeSpeeds[v.mode];
        v.progress += dt * spd;
        const from = v.path[v.stepIndex];
        const dx = nextStep.col - from.col;
        const dy = nextStep.row - from.row;
        v.angle = Math.atan2(dy, dx);
        if (v.progress >= 1) {
          v.progress -= 1;
          v.stepIndex++;
          v.x = nextStep.col;
          v.y = nextStep.row;
          if (v.mode === "canal" && tile.hasLock) {
            v.lockWaitTimer = 0.75;
            tile.lockGateOpen = 1;
            if (!ambientOnly) {
              sound.play("lock", { volume: 0.25 });
            }
          }
        } else {
          v.x = from.col + dx * v.progress;
          v.y = from.row + dy * v.progress;
        }
      }
    }
    onVehicleArrived(v) {
      const telegraphMult = 1 + this.telegraphs.length * 0.06;
      const marginPerTon = Math.max(3.5, (120 - v.ratePerTon) * 0.14);
      const revenue = Math.round(v.cargoTons * marginPerTon * telegraphMult);
      this.treasury += revenue;
      this.grainDelivered += v.cargoTons;
      this.score += revenue;
      if (!this.isWinter && this.stockpile < this.stockpileCap) {
        const stored = Math.min(this.stockpileCap - this.stockpile, Math.round(v.cargoTons * 0.35));
        this.stockpile += stored;
      }
      sound.play("coin", { volume: 0.38 });
      this.addPop(14, 7, `+$${revenue}`, "#2E6B3E");
      const touchedHubIds = /* @__PURE__ */ new Set();
      touchedHubIds.add(v.originHubId);
      for (const step of v.path) {
        const hid = this.grid[step.row][step.col].hubId;
        if (hid && hid !== "newyork") touchedHubIds.add(hid);
      }
      for (const hid of touchedHubIds) {
        const hub = this.hubs.find((h) => h.id === hid);
        if (!hub || hub.role === "atlantic") continue;
        hub.grainDelivered += Math.round(v.cargoTons * 0.5);
        const growthFactor = v.ratePerTon <= 20 ? 18 : v.ratePerTon <= 45 ? 8 : 2;
        hub.population += v.cargoTons * growthFactor;
        const prevTier = hub.tier;
        if (hub.tier === 1 && hub.grainDelivered >= 38 && hub.bestCostToNY <= 45) {
          hub.tier = 2;
        } else if (hub.tier === 2 && hub.grainDelivered >= 110 && hub.bestCostToNY <= 20) {
          hub.tier = 3;
        }
        if (hub.tier > prevTier) {
          sound.play("boom");
          this.addPop(hub.col, hub.row, `${hub.name} Booms!`, "#C88A36");
          this.emit(
            "toast",
            `${hub.name} boomed to Tier ${hub.tier} (${hub.tier === 2 ? "Canal Boomtown" : "Bustling Metropolis"})!`
          );
          this.emit("gridChanged");
        }
      }
    }
    getBoomedHubCount() {
      return this.hubs.filter((h) => h.role !== "atlantic" && h.tier >= 2).length;
    }
    checkVictory() {
      return this.activeRatePerTon <= VICTORY_TARGETS.maxFreightRate && this.getBoomedHubCount() >= VICTORY_TARGETS.minBoomedHubs && this.grainDelivered >= VICTORY_TARGETS.minGrainDelivered;
    }
    getSnapshot() {
      const damaged = this.getDamagedLock();
      return {
        screen: this.screen,
        treasury: this.treasury,
        score: this.score,
        year: this.year,
        season: this.season,
        seasonProgress: this.seasonTimer / SEASON_DURATION_SEC,
        activeRatePerTon: this.activeRatePerTon,
        activeTransitDays: this.activeTransitDays,
        dominantMode: this.dominantMode,
        grainDelivered: this.grainDelivered,
        stockpile: this.stockpile,
        stockpileCap: this.stockpileCap,
        boomedHubs: this.getBoomedHubCount(),
        lakeSteamboats: this.lakeSteamboats,
        riverSteamboats: this.riverSteamboats,
        railUnlocked: this.railUnlocked,
        telegraphCount: this.telegraphs.length,
        damagedLock: damaged ? { col: damaged.col, row: damaged.row } : null,
        paused: this.paused,
        speed: this.speed,
        sandboxMode: this.sandboxMode
      };
    }
  };

  // src/ui.ts
  var UIController = class {
    sim;
    ledgerCollapsed = false;
    elTreasury = document.getElementById("stat-treasury");
    elSeason = document.getElementById("stat-season");
    elRate = document.getElementById("stat-rate");
    elDays = document.getElementById("stat-days");
    elGrain = document.getElementById("stat-grain");
    elStockpile = document.getElementById("stat-stockpile");
    elObjRate = document.getElementById("obj-rate");
    elObjHubs = document.getElementById("obj-hubs");
    elObjGrain = document.getElementById("obj-grain");
    elAlertBanner = document.getElementById("alert-banner");
    elAlertText = document.getElementById("alert-text");
    elQuickRepair = document.getElementById("btn-quick-repair");
    elToastArea = document.getElementById("toast-area");
    elLedger = document.getElementById("ledger-panel");
    elLedgerBonus = document.getElementById("ledger-bonus");
    elHubList = document.getElementById("hub-list");
    elBoomedCount = document.getElementById("boomed-count");
    elCrossSvg = document.getElementById("cross-section-svg");
    elCrossCaption = document.getElementById("cross-section-caption");
    elElevReadout = document.getElementById("elev-readout");
    elToolHint = document.getElementById("tool-hint");
    elToolRail = document.getElementById("tool-rail");
    elTitleModal = document.getElementById("title-modal");
    elVictoryModal = document.getElementById("victory-modal");
    elVictorySummary = document.getElementById("victory-summary");
    elBtnSpeed = document.getElementById("btn-speed");
    elBtnPause = document.getElementById("btn-pause");
    elBtnMute = document.getElementById("btn-mute");
    constructor(sim) {
      this.sim = sim;
      this.bindEvents();
      this.autoCollapseLedgerIfNarrow();
      window.addEventListener("resize", () => this.autoCollapseLedgerIfNarrow());
    }
    autoCollapseLedgerIfNarrow() {
      const narrow = window.innerWidth <= 960;
      if (narrow && !this.ledgerCollapsed) {
        this.ledgerCollapsed = true;
        this.elLedger.classList.add("collapsed");
      } else if (!narrow && this.ledgerCollapsed) {
        this.ledgerCollapsed = false;
        this.elLedger.classList.remove("collapsed");
      }
    }
    bindEvents() {
      document.getElementById("btn-start-game").addEventListener("click", () => {
        this.sim.startGame();
        this.elTitleModal.classList.add("hidden");
      });
      document.getElementById("btn-sandbox").addEventListener("click", () => {
        this.elVictoryModal.classList.add("hidden");
        this.sim.continueSandbox();
      });
      document.getElementById("btn-restart").addEventListener("click", () => {
        this.elVictoryModal.classList.add("hidden");
        this.sim.reset("playing");
      });
      this.elBtnSpeed.addEventListener("click", () => this.sim.toggleSpeed());
      this.elBtnPause.addEventListener("click", () => this.sim.togglePause());
      this.elBtnMute.addEventListener("click", () => {
        const muted = sound.toggleMute();
        this.elBtnMute.textContent = muted ? "Muted" : "Sound";
        this.elBtnMute.classList.toggle("active", muted);
      });
      document.getElementById("ledger-toggle-btn").addEventListener("click", () => {
        this.ledgerCollapsed = !this.ledgerCollapsed;
        this.elLedger.classList.toggle("collapsed", this.ledgerCollapsed);
      });
      this.elQuickRepair.addEventListener("click", () => {
        this.sim.repairDamagedLock();
      });
      const toolBtns = document.querySelectorAll("#tool-buttons .tool-btn");
      toolBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const tool = btn.dataset.tool;
          this.sim.setTool(tool);
        });
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.sim.startGame();
          this.elTitleModal.classList.add("hidden");
          return;
        }
        if (this.sim.screen !== "playing") return;
        const map = {
          "1": "canal",
          "2": "lock",
          "3": "steamboat",
          "4": "warehouse",
          "5": "telegraph",
          "6": "rail",
          "7": "inspect"
        };
        if (map[e.key]) {
          this.sim.setTool(map[e.key]);
        } else if (e.key === " ") {
          e.preventDefault();
          this.sim.togglePause();
        } else if (e.key === "r" || e.key === "R") {
          this.sim.repairDamagedLock();
        }
      });
      this.sim.on("stateChanged", (snap) => this.render(snap));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.sim.on("victory", (snap) => this.showVictory(snap));
    }
    showToast(msg) {
      const el = document.createElement("div");
      el.className = "toast-msg";
      el.textContent = msg;
      this.elToastArea.appendChild(el);
      const maxToasts = window.innerHeight <= 480 ? 1 : 2;
      while (this.elToastArea.children.length > maxToasts) {
        this.elToastArea.firstChild?.remove();
      }
      setTimeout(() => {
        el.remove();
      }, 4200);
    }
    showVictory(snap) {
      this.elVictorySummary.innerHTML = `You slashed Great Lakes-to-Atlantic freight from <strong>$100/ton</strong> down to <strong>$${snap.activeRatePerTon}/ton</strong> (${snap.activeTransitDays} days), boomed <strong>${snap.boomedHubs} inland cities</strong>, and delivered <strong>${snap.grainDelivered} tons</strong> of grain by ${snap.season} ${snap.year}!`;
      this.elVictoryModal.classList.remove("hidden");
    }
    render(snap) {
      const isTitle = snap.screen === "title";
      this.elTitleModal.classList.toggle("hidden", !isTitle);
      document.getElementById("hud-layer").classList.toggle("hidden", isTitle);
      this.elTreasury.textContent = `$${snap.treasury.toLocaleString()}`;
      this.elSeason.textContent = `${snap.season} ${snap.year}`;
      this.elSeason.classList.toggle("winter", snap.season === "Winter");
      this.elRate.textContent = `$${snap.activeRatePerTon}/ton`;
      this.elRate.className = "stat-val " + (snap.activeRatePerTon <= 15 ? "highlight-good" : snap.activeRatePerTon <= 40 ? "highlight-brass" : "highlight-warn");
      this.elDays.textContent = `${snap.activeTransitDays}d`;
      this.elGrain.textContent = `${snap.grainDelivered}t`;
      this.elStockpile.textContent = `${snap.stockpile}/${snap.stockpileCap}t`;
      this.elBtnSpeed.textContent = `${snap.speed}\xD7`;
      this.elBtnPause.textContent = snap.paused ? "Resume" : "Pause";
      this.elBtnPause.classList.toggle("active", snap.paused);
      const rateDone = snap.activeRatePerTon <= VICTORY_TARGETS.maxFreightRate;
      const hubsDone = snap.boomedHubs >= VICTORY_TARGETS.minBoomedHubs;
      const grainDone = snap.grainDelivered >= VICTORY_TARGETS.minGrainDelivered;
      this.elObjRate.textContent = `${rateDone ? "\u2713" : "\u25CB"} Freight \u2264 $${VICTORY_TARGETS.maxFreightRate}/t`;
      this.elObjRate.classList.toggle("done", rateDone);
      this.elObjHubs.textContent = `${hubsDone ? "\u2713" : "\u25CB"} Boom ${VICTORY_TARGETS.minBoomedHubs} Hubs (${snap.boomedHubs}/${VICTORY_TARGETS.minBoomedHubs})`;
      this.elObjHubs.classList.toggle("done", hubsDone);
      this.elObjGrain.textContent = `${grainDone ? "\u2713" : "\u25CB"} ${VICTORY_TARGETS.minGrainDelivered}t Grain (${snap.grainDelivered}/${VICTORY_TARGETS.minGrainDelivered})`;
      this.elObjGrain.classList.toggle("done", grainDone);
      if (snap.damagedLock) {
        const repairCost = this.sim.getRepairCost();
        this.elAlertText.textContent = `Saboteurs jammed Lock (${snap.damagedLock.col},${snap.damagedLock.row})!`;
        this.elQuickRepair.textContent = `Repair ($${repairCost})`;
        this.elAlertBanner.classList.add("visible");
      } else {
        this.elAlertBanner.classList.remove("visible");
      }
      this.elToolRail.disabled = !snap.railUnlocked;
      const toolBtns = document.querySelectorAll("#tool-buttons .tool-btn");
      toolBtns.forEach((btn) => {
        btn.classList.toggle("selected", btn.dataset.tool === this.sim.selectedTool);
      });
      this.elToolHint.textContent = TOOL_HINTS[this.sim.selectedTool];
      const bonusPct = snap.telegraphCount * 6;
      this.elLedgerBonus.textContent = bonusPct > 0 ? `+${bonusPct}% Morse Bonus` : "";
      const modeIds = ["wagon", "canal", "steam", "rail"];
      const modeMap = {
        wagon: "wagon",
        canal: "canal",
        steamboat: "steam",
        rail: "rail"
      };
      for (const m of modeIds) {
        document.getElementById(`mode-row-${m}`)?.classList.toggle("active-mode", modeMap[snap.dominantMode] === m);
      }
      const canalCount = this.countLocks();
      document.getElementById("mode-st-wagon").textContent = "Turnpike";
      document.getElementById("mode-st-canal").textContent = snap.season === "Winter" ? "Frozen" : canalCount > 0 ? `${canalCount} Locks` : "Needs Locks";
      document.getElementById("mode-st-steam").textContent = snap.season === "Winter" ? "Frozen" : `${snap.lakeSteamboats + snap.riverSteamboats} Fleets`;
      document.getElementById("mode-st-rail").textContent = snap.railUnlocked ? "All-Weather" : "Locked";
      this.elBoomedCount.textContent = `${snap.boomedHubs} / ${VICTORY_TARGETS.minBoomedHubs} Boomed`;
      this.elHubList.innerHTML = this.sim.hubs.map((h) => {
        const stars = "\u2605".repeat(h.tier) + "\u2606".repeat(3 - h.tier);
        const boomed = h.role !== "atlantic" && h.tier >= 2;
        const rateStr = h.role === "atlantic" ? "Atlantic" : `$${h.bestCostToNY}/t`;
        return `<div class="hub-chip ${boomed ? "boomed" : ""}">
          <div class="hub-chip-name"><span>${h.name}</span><span>${stars}</span></div>
          <div class="hub-chip-sub">${rateStr} \u2022 WH:${h.warehouses}${h.telegraphEast ? " \u2022 \u26A1" : ""}</div>
        </div>`;
      }).join("");
      this.renderCrossSection();
    }
    countLocks() {
      let n = 0;
      for (const row of this.sim.grid) {
        for (const t of row) {
          if (t.hasLock) n++;
        }
      }
      return n;
    }
    renderCrossSection() {
      const hover = this.sim.hoveredTile;
      const row = hover ? hover.row : 4;
      const yForElev = (e) => 66 - e * 16;
      const colW = 240 / GRID_COLS;
      let terrainPath = `M 0 82 L 0 ${yForElev(3)} `;
      for (let c = 0; c < GRID_COLS; c++) {
        const e = this.sim.grid[row][c].elevation;
        const x1 = c * colW;
        const x2 = (c + 1) * colW;
        const y = yForElev(e);
        terrainPath += `L ${x1} ${y} L ${x2} ${y} `;
      }
      terrainPath += `L 240 82 Z`;
      let overlays = "";
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[row][c];
        const x = c * colW;
        const y = yForElev(tile.elevation);
        if (tile.terrain === "lake" || tile.terrain === "river" || tile.hasCanal || tile.hasLock) {
          const fill = this.sim.isWinter ? "#CBE0EC" : "#4A6B82";
          overlays += `<rect x="${x}" y="${y - 4}" width="${colW + 0.5}" height="6" fill="${fill}" />`;
        }
        if (tile.hasLock) {
          const lockColor = tile.lockDamaged ? "#9E3329" : "#7C502B";
          overlays += `<rect x="${x + 2}" y="${y - 12}" width="${colW - 4}" height="14" fill="${lockColor}" stroke="#2B2118" stroke-width="1"/>`;
          overlays += `<line x1="${x + colW / 2}" y1="${y - 12}" x2="${x + colW / 2}" y2="${y + 2}" stroke="#F4ECD8" stroke-width="1.2"/>`;
        } else if (tile.isStepBorder) {
          overlays += `<line x1="${x}" y1="${y - 16}" x2="${x}" y2="${y + 4}" stroke="#C88A36" stroke-width="1.2" stroke-dasharray="2,2"/>`;
        }
      }
      let cursor = "";
      if (hover) {
        const hx = hover.col * colW;
        const tile = this.sim.grid[hover.row][hover.col];
        cursor = `<rect x="${hx}" y="2" width="${colW}" height="78" fill="rgba(200,138,54,0.22)" stroke="#C88A36" stroke-width="1.2"/>`;
        const ft = ELEVATION_FEET[tile.elevation];
        this.elElevReadout.textContent = `Col ${hover.col} \u2022 ${ft} ft`;
        if (tile.hasLock) {
          this.elCrossCaption.textContent = tile.lockDamaged ? "Damaged Wooden Lock Gate \u2014 Click to repair!" : `Stepped Wooden Lock (${ft} ft): lifts/lowers barges safely.`;
        } else if (tile.isStepBorder) {
          this.elCrossCaption.textContent = `Escarpment Drop to ${ft} ft \u2014 Place a Canal Lock here!`;
        } else if (tile.terrain === "lake" || tile.terrain === "river") {
          this.elCrossCaption.textContent = `Navigable Waterway (${ft} ft) \u2014 Ideal for Steamboats.`;
        } else {
          this.elCrossCaption.textContent = `Elevation ${ft} ft \u2014 Dig flat Canal or lay Railroad.`;
        }
      } else {
        this.elElevReadout.textContent = "570ft \u2192 0ft";
        this.elCrossCaption.textContent = "Row 4 Erie Canal profile: 3 stepped drops from Lake Erie to Hudson.";
      }
      this.elCrossSvg.innerHTML = `
      <rect x="0" y="0" width="240" height="82" fill="#F4ECD8"/>
      <path d="${terrainPath}" fill="#9AA984" stroke="#2B2118" stroke-width="1.4"/>
      ${overlays}
      ${cursor}
      <text x="4" y="11" font-size="8" font-family="Spectral, serif" fill="#2B2118" font-weight="700">Lake Erie 570ft</text>
      <text x="176" y="36" font-size="8" font-family="Spectral, serif" fill="#2B2118" font-weight="700">Hudson 0ft</text>
    `;
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    ui;
    layout = {
      tileSize: 56,
      originX: 40,
      originY: 80,
      boardW: 896,
      boardH: 504
    };
    bgTile;
    staticGfx;
    dynamicGfx;
    hoverGfx;
    elevTexts = [];
    waterLabels = [];
    hubSprites = /* @__PURE__ */ new Map();
    hubLabels = /* @__PURE__ */ new Map();
    warehouseSprites = [];
    vehicleSprites = /* @__PURE__ */ new Map();
    popTexts = /* @__PURE__ */ new Map();
    gridDirty = true;
    pulseClock = 0;
    constructor() {
      super("MapScene");
    }
    init(data) {
      this.sim = data.sim;
      this.ui = data.ui;
      this.gridDirty = true;
    }
    preload() {
      this.load.image("parchment_tile", "assets/backgrounds/parchment_tile.png");
      this.load.spritesheet("town_tiers", "assets/sprites/town_tiers_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("canal_barge", "assets/sprites/canal_barge.png");
      this.load.image("steamboat", "assets/sprites/steamboat.png");
      this.load.image("wagon", "assets/sprites/wagon.png");
      this.load.image("locomotive", "assets/sprites/locomotive.png");
      this.load.image("warehouse", "assets/sprites/warehouse.png");
    }
    create() {
      this.bgTile = this.add.tileSprite(0, 0, this.scale.width, this.scale.height, "parchment_tile").setOrigin(0, 0).setDepth(0);
      this.staticGfx = this.add.graphics().setDepth(2);
      this.dynamicGfx = this.add.graphics().setDepth(12);
      this.hoverGfx = this.add.graphics().setDepth(24);
      const elevDefs = [
        { col: 2.5, label: "LAKE ERIE PLATEAU \u2022 570 FT" },
        { col: 7.5, label: "GENESEE TERRACE \u2022 420 FT" },
        { col: 11, label: "MOHAWK \u2022 220 FT" },
        { col: 14, label: "HUDSON \u2022 0 FT" }
      ];
      this.elevTexts = elevDefs.map(
        (d) => this.add.text(0, 0, d.label, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#2B2118",
          backgroundColor: "rgba(244,236,216,0.82)",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5, 0).setDepth(6).setData("col", d.col)
      );
      this.waterLabels = [
        this.add.text(0, 0, "LAKE ERIE", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "italic bold",
          color: "#F4ECD8"
        }).setOrigin(0.5, 0.5).setAlpha(0.75).setDepth(5).setData("gridPos", { col: 3.1, row: 4.1 }),
        this.add.text(0, 0, "HUDSON\nRIVER", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "10px",
          fontStyle: "italic bold",
          color: "#F4ECD8",
          align: "center"
        }).setOrigin(0.5, 0.5).setAlpha(0.78).setDepth(5).setData("gridPos", { col: 14.5, row: 3 })
      ];
      this.hubSprites.clear();
      this.hubLabels.clear();
      for (const hub of this.sim.hubs) {
        const spr = this.add.sprite(0, 0, "town_tiers", hub.tier - 1).setOrigin(0.5, 0.55).setDepth(10);
        this.hubSprites.set(hub.id, spr);
        const lbl = this.add.text(0, 0, hub.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#2B2118",
          backgroundColor: "rgba(244,236,216,0.9)",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5, 0).setDepth(20);
        this.hubLabels.set(hub.id, lbl);
      }
      this.computeBoardLayout(this.scale.width, this.scale.height);
      this.rebuildStaticMap();
      this.input.on("pointermove", (p) => {
        const cell = this.screenToGrid(p.x, p.y);
        const prev = this.sim.hoveredTile;
        if (cell?.col !== prev?.col || cell?.row !== prev?.row) {
          this.sim.hoveredTile = cell;
          this.ui.renderCrossSection();
        }
      });
      this.input.on("pointerdown", (p) => {
        const cell = this.screenToGrid(p.x, p.y);
        if (cell) {
          this.sim.hoveredTile = cell;
          this.sim.clickTile(cell.col, cell.row);
          this.ui.renderCrossSection();
        }
      });
      const onGridChanged = () => {
        this.gridDirty = true;
      };
      this.sim.on("gridChanged", onGridChanged);
      const onResize = (gameSize) => {
        this.computeBoardLayout(gameSize.width, gameSize.height);
        this.gridDirty = true;
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.sim.off("gridChanged", onGridChanged);
        this.scale.off("resize", onResize);
        this.vehicleSprites.forEach((s) => s.destroy());
        this.vehicleSprites.clear();
        this.popTexts.forEach((t) => t.destroy());
        this.popTexts.clear();
        this.warehouseSprites.forEach((w) => w.destroy());
        this.warehouseSprites = [];
      });
    }
    computeBoardLayout(w, h) {
      this.bgTile.setSize(w, h);
      const isDesktopWide = w > 960;
      const isShortPhone = h <= 480;
      const padLeft = 14;
      const padRight = isDesktopWide ? 286 : 14;
      const padTop = isShortPhone ? 72 : 100;
      const padBottom = isShortPhone ? 52 : 70;
      const availW = Math.max(240, w - padLeft - padRight);
      const availH = Math.max(160, h - padTop - padBottom);
      const tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
      const boardW = tileSize * GRID_COLS;
      const boardH = tileSize * GRID_ROWS;
      const originX = Math.floor(padLeft + (availW - boardW) / 2);
      const originY = Math.floor(padTop + (availH - boardH) / 2);
      this.layout = { tileSize, originX, originY, boardW, boardH };
      this.positionStaticLabels();
    }
    gridToWorld(col, row) {
      return {
        x: this.layout.originX + (col + 0.5) * this.layout.tileSize,
        y: this.layout.originY + (row + 0.5) * this.layout.tileSize
      };
    }
    screenToGrid(px, py) {
      const col = Math.floor((px - this.layout.originX) / this.layout.tileSize);
      const row = Math.floor((py - this.layout.originY) / this.layout.tileSize);
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
      return { col, row };
    }
    positionStaticLabels() {
      const { originX, originY, tileSize } = this.layout;
      for (const txt of this.elevTexts) {
        const col = txt.getData("col");
        txt.setPosition(originX + col * tileSize, originY + 4);
        txt.setFontSize(tileSize < 40 ? "9px" : "11px");
      }
      for (const txt of this.waterLabels) {
        const pos = txt.getData("gridPos");
        txt.setPosition(originX + pos.col * tileSize, originY + pos.row * tileSize);
      }
    }
    rebuildStaticMap() {
      this.gridDirty = false;
      const g = this.staticGfx;
      g.clear();
      const { originX, originY, tileSize, boardW, boardH } = this.layout;
      const isWinter = this.sim.isWinter;
      g.fillStyle(PALETTE.parchmentDark, 0.45);
      g.fillRect(originX - 5, originY - 5, boardW + 10, boardH + 10);
      g.lineStyle(2.5, PALETTE.ink, 1);
      g.strokeRect(originX - 4, originY - 4, boardW + 8, boardH + 8);
      g.lineStyle(1, PALETTE.brass, 0.9);
      g.strokeRect(originX - 1, originY - 1, boardW + 2, boardH + 2);
      const elevColors = {
        3: PALETTE.sage3,
        2: PALETTE.sage2,
        1: PALETTE.sage1,
        0: PALETTE.sage0
      };
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.grid[r][c];
          const x = originX + c * tileSize;
          const y = originY + r * tileSize;
          if (tile.terrain === "lake" || tile.terrain === "river") {
            g.fillStyle(isWinter ? PALETTE.ice : PALETTE.water, 0.95);
            g.fillRect(x, y, tileSize, tileSize);
            g.lineStyle(1, isWinter ? 9349562 : 3493988, 0.45);
            for (let wy = 8; wy < tileSize; wy += 12) {
              g.beginPath();
              g.moveTo(x + 5, y + wy);
              g.lineTo(x + tileSize - 6, y + wy);
              g.strokePath();
            }
          } else {
            g.fillStyle(elevColors[tile.elevation], isWinter ? 0.35 : 0.48);
            g.fillRect(x, y, tileSize, tileSize);
          }
          g.lineStyle(1, PALETTE.ink, 0.14);
          g.strokeRect(x, y, tileSize, tileSize);
          if (tile.isStepBorder) {
            g.lineStyle(2, PALETTE.ink, 0.6);
            g.beginPath();
            g.moveTo(x + 1, y);
            g.lineTo(x + 1, y + tileSize);
            g.strokePath();
            g.lineStyle(1.2, PALETTE.brassDark, 0.85);
            for (let hy = 6; hy < tileSize; hy += 10) {
              g.beginPath();
              g.moveTo(x + 1, y + hy);
              g.lineTo(x + 8, y + hy);
              g.strokePath();
            }
          }
        }
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.grid[r][c];
          if (!tile.hasTurnpike) continue;
          const cx = originX + (c + 0.5) * tileSize;
          const cy = originY + (r + 0.5) * tileSize;
          const neighbors = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
          ];
          g.lineStyle(Math.max(3, tileSize * 0.12), PALETTE.turnpike, 0.9);
          for (const [dc, dr] of neighbors) {
            const nc = c + dc;
            const nr = r + dr;
            if (nc >= 0 && nc < GRID_COLS && nr >= 0 && nr < GRID_ROWS) {
              const nt = this.sim.grid[nr][nc];
              if (nt.hasTurnpike || nt.hubId !== null) {
                g.beginPath();
                g.moveTo(cx, cy);
                g.lineTo(cx + dc * tileSize * 0.5, cy + dr * tileSize * 0.5);
                g.strokePath();
              }
            }
          }
        }
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.grid[r][c];
          if (!tile.hasCanal && !tile.hasLock) continue;
          const cx = originX + (c + 0.5) * tileSize;
          const cy = originY + (r + 0.5) * tileSize;
          const canalW = Math.max(10, tileSize * 0.34);
          const connect = (dc, dr) => {
            const nc = c + dc;
            const nr = r + dr;
            if (nc < 0 || nc >= GRID_COLS || nr < 0 || nr >= GRID_ROWS) return false;
            const nt = this.sim.grid[nr][nc];
            return nt.hasCanal || nt.hasLock || nt.hubId !== null || nt.terrain !== "land";
          };
          g.fillStyle(PALETTE.ink, 0.85);
          g.fillRect(cx - canalW / 2 - 2, cy - canalW / 2 - 2, canalW + 4, canalW + 4);
          if (connect(1, 0)) g.fillRect(cx, cy - canalW / 2 - 2, tileSize / 2, canalW + 4);
          if (connect(-1, 0)) g.fillRect(cx - tileSize / 2, cy - canalW / 2 - 2, tileSize / 2, canalW + 4);
          if (connect(0, 1)) g.fillRect(cx - canalW / 2 - 2, cy, canalW + 4, tileSize / 2);
          if (connect(0, -1)) g.fillRect(cx - canalW / 2 - 2, cy - tileSize / 2, canalW + 4, tileSize / 2);
          g.fillStyle(isWinter ? PALETTE.ice : PALETTE.canalWater, 1);
          g.fillRect(cx - canalW / 2, cy - canalW / 2, canalW, canalW);
          if (connect(1, 0)) g.fillRect(cx, cy - canalW / 2, tileSize / 2, canalW);
          if (connect(-1, 0)) g.fillRect(cx - tileSize / 2, cy - canalW / 2, tileSize / 2, canalW);
          if (connect(0, 1)) g.fillRect(cx - canalW / 2, cy, canalW, tileSize / 2);
          if (connect(0, -1)) g.fillRect(cx - canalW / 2, cy - tileSize / 2, canalW, tileSize / 2);
          if (tile.isStepBorder && !tile.hasLock) {
            g.lineStyle(2, PALETTE.crimson, 0.95);
            g.strokeRect(
              originX + c * tileSize + 4,
              originY + r * tileSize + 4,
              tileSize - 8,
              tileSize - 8
            );
          }
        }
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.grid[r][c];
          if (!tile.hasRail) continue;
          const cx = originX + (c + 0.5) * tileSize;
          const cy = originY + (r + 0.5) * tileSize;
          const offset = tileSize * 0.22;
          g.lineStyle(2.5, PALETTE.ink, 0.95);
          g.beginPath();
          g.moveTo(cx - tileSize * 0.5, cy + offset - 2);
          g.lineTo(cx + tileSize * 0.5, cy + offset - 2);
          g.moveTo(cx - tileSize * 0.5, cy + offset + 2);
          g.lineTo(cx + tileSize * 0.5, cy + offset + 2);
          g.strokePath();
          g.lineStyle(1.5, PALETTE.wood, 0.9);
          for (let tx = -tileSize * 0.45; tx <= tileSize * 0.45; tx += 7) {
            g.beginPath();
            g.moveTo(cx + tx, cy + offset - 5);
            g.lineTo(cx + tx, cy + offset + 5);
            g.strokePath();
          }
        }
      }
      this.warehouseSprites.forEach((w) => w.destroy());
      this.warehouseSprites = [];
      for (const hub of this.sim.hubs) {
        const pos = this.gridToWorld(hub.col, hub.row);
        const spr = this.hubSprites.get(hub.id);
        if (spr) {
          spr.setFrame(hub.tier - 1);
          spr.setPosition(pos.x, pos.y);
          const tierMult = hub.tier === 1 ? 0.96 : hub.tier === 2 ? 1.12 : 1.28;
          const targetPx = tileSize * tierMult;
          spr.setScale(targetPx / 512);
        }
        const lbl = this.hubLabels.get(hub.id);
        if (lbl) {
          const stars = "\u2605".repeat(hub.tier);
          const sub = hub.role === "atlantic" ? "Market" : `$${hub.bestCostToNY}/t`;
          lbl.setText(`${hub.name} ${stars}
${sub}`);
          lbl.setPosition(pos.x, pos.y + tileSize * 0.34);
          lbl.setFontSize(tileSize < 42 ? "9px" : "11px");
        }
        for (let i = 0; i < hub.warehouses; i++) {
          const wx = pos.x + (i - 0.8) * (tileSize * 0.34);
          const wy = pos.y - tileSize * 0.44;
          const wh = this.add.image(wx, wy, "warehouse").setOrigin(0.5, 0.5).setScale(tileSize * 0.42 / 256).setDepth(11);
          this.warehouseSprites.push(wh);
        }
      }
    }
    update(_time, delta) {
      const dt = delta / 1e3;
      this.pulseClock += dt;
      this.sim.step(dt);
      if (this.gridDirty) {
        this.rebuildStaticMap();
      }
      this.renderDynamicElements();
      this.renderHoverPreview();
      this.syncVehicles();
      this.syncFloatingPops();
    }
    renderDynamicElements() {
      const g = this.dynamicGfx;
      g.clear();
      const { originX, originY, tileSize } = this.layout;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.grid[r][c];
          if (!tile.hasLock) continue;
          const cx = originX + (c + 0.5) * tileSize;
          const cy = originY + (r + 0.5) * tileSize;
          const lockW = tileSize * 0.62;
          const lockH = tileSize * 0.5;
          g.fillStyle(tile.lockDamaged ? PALETTE.crimson : PALETTE.wood, 1);
          g.fillRect(cx - lockW / 2, cy - lockH / 2, lockW, 5);
          g.fillRect(cx - lockW / 2, cy + lockH / 2 - 5, lockW, 5);
          g.lineStyle(1.5, PALETTE.ink, 1);
          g.strokeRect(cx - lockW / 2, cy - lockH / 2, lockW, lockH);
          const openAngle = tile.lockGateOpen * 0.9;
          const gateLen = lockH * 0.44;
          const gx = cx;
          g.lineStyle(3, PALETTE.parchment, 1);
          g.beginPath();
          g.moveTo(gx, cy - lockH / 2 + 4);
          g.lineTo(gx - Math.sin(openAngle) * gateLen, cy - lockH / 2 + 4 + Math.cos(openAngle) * gateLen);
          g.strokePath();
          g.beginPath();
          g.moveTo(gx, cy + lockH / 2 - 4);
          g.lineTo(gx - Math.sin(openAngle) * gateLen, cy + lockH / 2 - 4 - Math.cos(openAngle) * gateLen);
          g.strokePath();
          if (tile.lockDamaged) {
            const pulse = 0.5 + 0.5 * Math.sin(this.pulseClock * 8);
            g.lineStyle(3, PALETTE.crimson, 0.45 + pulse * 0.55);
            g.strokeCircle(cx, cy, tileSize * (0.42 + pulse * 0.1));
          }
        }
      }
      for (const link of this.sim.telegraphs) {
        const from = this.sim.hubs.find((h) => h.id === link.fromHubId);
        const to = this.sim.hubs.find((h) => h.id === link.toHubId);
        if (!from || !to) continue;
        const p1 = this.gridToWorld(from.col, from.row);
        const p2 = this.gridToWorld(to.col, to.row);
        const yOff = -tileSize * 0.34;
        g.lineStyle(1.8, PALETTE.brassDark, 0.85);
        g.beginPath();
        g.moveTo(p1.x, p1.y + yOff);
        g.lineTo(p2.x, p2.y + yOff);
        g.strokePath();
        g.lineStyle(2, PALETTE.ink, 0.9);
        g.beginPath();
        g.moveTo(p1.x, p1.y + yOff - 5);
        g.lineTo(p1.x, p1.y + yOff + 6);
        g.moveTo(p2.x, p2.y + yOff - 5);
        g.lineTo(p2.x, p2.y + yOff + 6);
        g.strokePath();
        if (link.zapTimer <= 0) {
          const zx = import_phaser.default.Math.Linear(p1.x, p2.x, link.zapProgress);
          const zy = import_phaser.default.Math.Linear(p1.y + yOff, p2.y + yOff, link.zapProgress);
          g.fillStyle(16768890, 1);
          g.fillCircle(zx, zy, 4.5);
          g.lineStyle(1.5, PALETTE.brass, 0.9);
          g.strokeCircle(zx, zy, 7.5);
        }
      }
    }
    renderHoverPreview() {
      const g = this.hoverGfx;
      g.clear();
      const hover = this.sim.hoveredTile;
      if (!hover || this.sim.screen !== "playing") return;
      const { originX, originY, tileSize } = this.layout;
      const x = originX + hover.col * tileSize;
      const y = originY + hover.row * tileSize;
      const tile = this.sim.grid[hover.row][hover.col];
      const tool = this.sim.selectedTool;
      let valid = true;
      if (tool === "canal") valid = tile.terrain === "land" && tile.hubId === null && !tile.hasCanal && !tile.hasLock;
      if (tool === "lock") valid = tile.terrain === "land" && tile.hubId === null && tile.isStepBorder && !tile.hasLock;
      if (tool === "steamboat") valid = tile.terrain === "lake" || tile.terrain === "river";
      if (tool === "rail") valid = this.sim.railUnlocked && tile.terrain === "land" && tile.hubId === null && !tile.hasRail;
      if (tile.hasLock && tile.lockDamaged) valid = true;
      const strokeColor = valid ? PALETTE.brass : PALETTE.crimson;
      g.fillStyle(strokeColor, 0.16);
      g.fillRect(x + 1, y + 1, tileSize - 2, tileSize - 2);
      g.lineStyle(2.5, strokeColor, 0.95);
      g.strokeRect(x + 1, y + 1, tileSize - 2, tileSize - 2);
      if (tool === "lock") {
        g.lineStyle(1.5, PALETTE.brass, 0.55);
        for (let r = 0; r < GRID_ROWS; r++) {
          for (let c = 0; c < GRID_COLS; c++) {
            const t = this.sim.grid[r][c];
            if (t.isStepBorder && !t.hasLock && t.hubId === null) {
              g.strokeRect(originX + c * tileSize + 3, originY + r * tileSize + 3, tileSize - 6, tileSize - 6);
            }
          }
        }
      }
    }
    syncVehicles() {
      const { tileSize } = this.layout;
      const activeIds = /* @__PURE__ */ new Set();
      const textureForMode = {
        wagon: "wagon",
        canal: "canal_barge",
        steamboat: "steamboat",
        rail: "locomotive"
      };
      for (const v of this.sim.vehicles) {
        activeIds.add(v.id);
        const pos = this.gridToWorld(v.x, v.y);
        const tex = textureForMode[v.mode];
        let spr = this.vehicleSprites.get(v.id);
        if (!spr) {
          spr = this.add.image(pos.x, pos.y, tex).setOrigin(0.5, 0.5).setDepth(16);
          this.vehicleSprites.set(v.id, spr);
        } else if (spr.texture.key !== tex) {
          spr.setTexture(tex);
        }
        spr.setPosition(pos.x, pos.y);
        spr.setRotation(v.angle);
        const desiredW = v.mode === "steamboat" ? tileSize * 0.78 : tileSize * 0.68;
        spr.setScale(desiredW / 256);
        spr.setAlpha(v.frozen ? 0.55 : 1);
      }
      for (const [id, spr] of this.vehicleSprites.entries()) {
        if (!activeIds.has(id)) {
          spr.destroy();
          this.vehicleSprites.delete(id);
        }
      }
    }
    syncFloatingPops() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const p of this.sim.pops) {
        activeIds.add(p.id);
        const pos = this.gridToWorld(p.col, p.row);
        const lift = p.age / p.duration * 28;
        const alpha = Math.max(0, 1 - p.age / p.duration);
        let txt = this.popTexts.get(p.id);
        if (!txt) {
          txt = this.add.text(pos.x, pos.y - 12, p.text, {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "13px",
            fontStyle: "bold",
            color: p.color,
            backgroundColor: "rgba(244,236,216,0.88)",
            padding: { x: 4, y: 1 }
          }).setOrigin(0.5, 0.5).setDepth(28);
          this.popTexts.set(p.id, txt);
        }
        txt.setPosition(pos.x, pos.y - 14 - lift);
        txt.setAlpha(alpha);
      }
      for (const [id, txt] of this.popTexts.entries()) {
        if (!activeIds.has(id)) {
          txt.destroy();
          this.popTexts.delete(id);
        }
      }
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      submitter._renderOptions.wrapFrame = !hwRepeat;
      if (hwRepeat) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const sim = new GameSimulation();
    const ui = new UIController(sim);
    ui.render(sim.getSnapshot());
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#F4ECD8",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      },
      scene: [MapScene]
    };
    const game = new import_phaser2.default.Game(config);
    game.scene.start("MapScene", { sim, ui });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        const snap = sim.getSnapshot();
        return {
          ...snap,
          lives: 1,
          player: {
            tool: sim.selectedTool,
            treasury: sim.treasury
          }
        };
      },
      sim(seconds) {
        const stepDt = 1 / 30;
        let rem = Math.max(0, seconds);
        while (rem > 0) {
          const dt = Math.min(stepDt, rem);
          sim.step(dt);
          rem -= dt;
        }
        ui.render(sim.getSnapshot());
      },
      pause() {
        sim.paused = true;
        ui.render(sim.getSnapshot());
      },
      resume() {
        sim.paused = false;
        ui.render(sim.getSnapshot());
      },
      startGame() {
        sim.startGame();
        ui.render(sim.getSnapshot());
      },
      selectTool(tool) {
        sim.setTool(tool);
        ui.render(sim.getSnapshot());
      },
      clickTile(col, row) {
        return sim.clickTile(col, row);
      },
      repairDamagedLock() {
        return sim.repairDamagedLock();
      }
    };
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWdUMVZwMi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9jb25maWcudHMiLCAiLi4vc3JjL3BhdGhmaW5kaW5nLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3VpLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEdhbWVTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IFVJQ29udHJvbGxlciB9IGZyb20gJy4vdWknO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgdHlwZSB7IFRvb2xJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5mdW5jdGlvbiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZ2FtZTogUGhhc2VyLkdhbWUpOiB2b2lkIHtcbiAgY29uc3Qgbm9kZXMgPSAoZ2FtZS5yZW5kZXJlciBhcyB1bmtub3duIGFzIHsgcmVuZGVyTm9kZXM/OiB7IGdldE5vZGU/OiAoazogc3RyaW5nKSA9PiBhbnkgfSB9KT8ucmVuZGVyTm9kZXM7XG4gIGNvbnN0IHN1Ym1pdHRlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1N1Ym1pdHRlclRpbGVTcHJpdGUnKTtcbiAgY29uc3QgdGV4dHVyZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdUZXh0dXJlclRpbGVTcHJpdGUnKTtcbiAgaWYgKCFzdWJtaXR0ZXIgfHwgIXRleHR1cmVyIHx8IHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQpIHJldHVybjtcbiAgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCA9IHRydWU7XG4gIGNvbnN0IG9yaWdSdW4gPSB0ZXh0dXJlci5ydW47XG4gIHRleHR1cmVyLnJ1biA9IGZ1bmN0aW9uICh0aGlzOiBhbnksIGN0eDogYW55LCBnbzogYW55LCBlbDogYW55KSB7XG4gICAgb3JpZ1J1bi5jYWxsKHRoaXMsIGN0eCwgZ28sIGVsKTtcbiAgICBjb25zdCBmID0gdGhpcy5mcmFtZTtcbiAgICBjb25zdCBnbFRleCA9IGY/LnNvdXJjZT8uZ2xUZXh0dXJlO1xuICAgIGNvbnN0IGh3UmVwZWF0ID1cbiAgICAgICFnby5pc0Nyb3BwZWQgJiZcbiAgICAgIGdsVGV4Py53cmFwUyA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZ2xUZXg/LndyYXBUID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBmLnUwID09PSAwICYmXG4gICAgICBmLnYwID09PSAxICYmXG4gICAgICBmLnUxID09PSAxICYmXG4gICAgICBmLnYxID09PSAwO1xuICAgIHN1Ym1pdHRlci5fcmVuZGVyT3B0aW9ucy53cmFwRnJhbWUgPSAhaHdSZXBlYXQ7XG4gICAgaWYgKGh3UmVwZWF0KSB7XG4gICAgICBjb25zdCBxID0gdGhpcy51dk1hdHJpeC5xdWFkO1xuICAgICAgcVsxXSA9IDEgLSBxWzFdO1xuICAgICAgcVszXSA9IDEgLSBxWzNdO1xuICAgICAgcVs1XSA9IDEgLSBxWzVdO1xuICAgICAgcVs3XSA9IDEgLSBxWzddO1xuICAgIH1cbiAgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH1cblxuICBjb25zdCBzaW0gPSBuZXcgR2FtZVNpbXVsYXRpb24oKTtcbiAgY29uc3QgdWkgPSBuZXcgVUlDb250cm9sbGVyKHNpbSk7XG4gIHVpLnJlbmRlcihzaW0uZ2V0U25hcHNob3QoKSk7XG5cbiAgY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtcm9vdCcsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyNGNEVDRDgnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0LFxuICAgIH0sXG4gICAgc2NlbmU6IFtNYXBTY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuICBnYW1lLnNjZW5lLnN0YXJ0KCdNYXBTY2VuZScsIHsgc2ltLCB1aSB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwZi1wbGF5dGVzdCAmIGRlYnVnZ2luZ1xuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBzbmFwID0gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zbmFwLFxuICAgICAgICBsaXZlczogMSxcbiAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgdG9vbDogc2ltLnNlbGVjdGVkVG9vbCxcbiAgICAgICAgICB0cmVhc3VyeTogc2ltLnRyZWFzdXJ5LFxuICAgICAgICB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBEdCA9IDEgLyAzMDtcbiAgICAgIGxldCByZW0gPSBNYXRoLm1heCgwLCBzZWNvbmRzKTtcbiAgICAgIHdoaWxlIChyZW0gPiAwKSB7XG4gICAgICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oc3RlcER0LCByZW0pO1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICAgIHJlbSAtPSBkdDtcbiAgICAgIH1cbiAgICAgIHVpLnJlbmRlcihzaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSB0cnVlO1xuICAgICAgdWkucmVuZGVyKHNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIHVpLnJlbmRlcihzaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICBzaW0uc3RhcnRHYW1lKCk7XG4gICAgICB1aS5yZW5kZXIoc2ltLmdldFNuYXBzaG90KCkpO1xuICAgIH0sXG4gICAgc2VsZWN0VG9vbCh0b29sOiBUb29sSWQpIHtcbiAgICAgIHNpbS5zZXRUb29sKHRvb2wpO1xuICAgICAgdWkucmVuZGVyKHNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICB9LFxuICAgIGNsaWNrVGlsZShjb2w6IG51bWJlciwgcm93OiBudW1iZXIpIHtcbiAgICAgIHJldHVybiBzaW0uY2xpY2tUaWxlKGNvbCwgcm93KTtcbiAgICB9LFxuICAgIHJlcGFpckRhbWFnZWRMb2NrKCkge1xuICAgICAgcmV0dXJuIHNpbS5yZXBhaXJEYW1hZ2VkTG9jaygpO1xuICAgIH0sXG4gIH07XG59XG5cbmJvb3QoKTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgdHlwZSB7IEh1YkNpdHksIFNlYXNvbiwgVG9vbElkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBHUklEX0NPTFMgPSAxNjtcbmV4cG9ydCBjb25zdCBHUklEX1JPV1MgPSA5O1xuXG5leHBvcnQgY29uc3QgUEFMRVRURSA9IHtcbiAgcGFyY2htZW50OiAweGY0ZWNkOCxcbiAgcGFyY2htZW50RGFyazogMHhlNmQ4YjgsXG4gIGluazogMHgyYjIxMTgsXG4gIGlua011dGVkOiAweDVjNGIzYixcbiAgd2F0ZXI6IDB4NGE2YjgyLFxuICB3YXRlckRlZXA6IDB4M2I1ODZkLFxuICBjYW5hbFdhdGVyOiAweDU4N2Y5OSxcbiAgaWNlOiAweGNiZTBlYyxcbiAgc2FnZTM6IDB4Nzc4OTY2LCAvLyA1NzBmdCBHcmVhdCBMYWtlcyBwbGF0ZWF1XG4gIHNhZ2UyOiAweDhlYTA3YSwgLy8gNDIwZnQgR2VuZXNlZSB0ZXJyYWNlXG4gIHNhZ2UxOiAweGFhYjQ4ZCwgLy8gMjIwZnQgTW9oYXdrIHN0ZXBcbiAgc2FnZTA6IDB4YzhjN2EwLCAvLyAwZnQgSHVkc29uIHZhbGxleVxuICBicmFzczogMHhjODhhMzYsXG4gIGJyYXNzRGFyazogMHg5YjY1MWQsXG4gIHdvb2Q6IDB4N2M1MDJiLFxuICBjcmltc29uOiAweDllMzMyOSxcbiAgdHVybnBpa2U6IDB4YmE5Zjc0LFxufTtcblxuZXhwb3J0IGNvbnN0IEVMRVZBVElPTl9GRUVUOiBSZWNvcmQ8MCB8IDEgfCAyIHwgMywgbnVtYmVyPiA9IHtcbiAgMzogNTcwLFxuICAyOiA0MjAsXG4gIDE6IDIyMCxcbiAgMDogMCxcbn07XG5cbmV4cG9ydCBjb25zdCBFTEVWQVRJT05fTEFCRUxTOiBSZWNvcmQ8MCB8IDEgfCAyIHwgMywgc3RyaW5nPiA9IHtcbiAgMzogJ0xha2UgRXJpZSBQbGF0ZWF1ICg1NzAgZnQpJyxcbiAgMjogJ0dlbmVzZWUgVGVycmFjZSAoNDIwIGZ0KScsXG4gIDE6ICdNb2hhd2sgU3RlcCAoMjIwIGZ0KScsXG4gIDA6ICdIdWRzb24gVGlkZXdhdGVyICgwIGZ0KScsXG59O1xuXG5leHBvcnQgY29uc3QgU0VBU09OUzogU2Vhc29uW10gPSBbJ1NwcmluZycsICdTdW1tZXInLCAnRmFsbCcsICdXaW50ZXInXTtcbmV4cG9ydCBjb25zdCBTRUFTT05fRFVSQVRJT05fU0VDID0gMTg7XG5cbmV4cG9ydCBjb25zdCBUT09MX0NPU1RTOiBSZWNvcmQ8VG9vbElkLCBudW1iZXI+ID0ge1xuICBjYW5hbDogMTIwLFxuICBsb2NrOiAyNjAsXG4gIHN0ZWFtYm9hdDogMzUwLFxuICB3YXJlaG91c2U6IDIwMCxcbiAgdGVsZWdyYXBoOiAxNTAsXG4gIHJhaWw6IDQ1MCxcbiAgaW5zcGVjdDogMCxcbn07XG5cbmV4cG9ydCBjb25zdCBSRVBBSVJfQ09TVF9CQVNFID0gNjA7XG5cbmV4cG9ydCBjb25zdCBUT09MX0hJTlRTOiBSZWNvcmQ8VG9vbElkLCBzdHJpbmc+ID0ge1xuICBjYW5hbDogJ0RpZyBmbGF0IGNhbmFsIHNlZ21lbnRzIGFjcm9zcyBsYW5kICgkMTIwKS4gQnVpbGQgQ2FuYWwgTG9ja3Mgb24gZGFzaGVkIGVsZXZhdGlvbiBzdGVwcy4nLFxuICBsb2NrOiAnQ29uc3RydWN0IGEgd29vZGVuIHN0ZXBwZWQgQ2FuYWwgTG9jayAoJDI2MCkgb24gZGFzaGVkIGVsZXZhdGlvbiBzdGVwcyAoY29scyA2LCAxMCwgMTMpLicsXG4gIHN0ZWFtYm9hdDogJ0RlcGxveSBhIHBhZGRsZSBTdGVhbWJvYXQgZmxlZXQgKCQzNTApIG9uIExha2UgRXJpZSBvciB0aGUgSHVkc29uIFJpdmVyIGZvciBmYXN0ICQ4L3QgdHJhbnNpdC4nLFxuICB3YXJlaG91c2U6ICdCdWlsZCBhIHN0b25lIEdyYWluIFdhcmVob3VzZSAoJDIwMCkgYXQgb3IgbmV4dCB0byBhIGh1YiB0byBzdG9ja3BpbGUgZ3JhaW4gZm9yIFdpbnRlciBmcmVlemVzLicsXG4gIHRlbGVncmFwaDogJ0NsaWNrIGFuIGlubGFuZCBodWIgKCQxNTApIHRvIHN0cmluZyBNb3JzZSB0ZWxlZ3JhcGggbGluZXMgZWFzdCAoKzE1JSBtYXJrZXQgcHJpY2UgJiBlYXJseSB3YXJuaW5ncykuJyxcbiAgcmFpbDogJ0xheSBhbGwtd2VhdGhlciBpcm9uIFJhaWxyb2FkIHRyYWNrcyAoJDQ1MCkgXHUyMDE0ICQxMi90LCAyLWRheSB0cmFuc2l0LCBydW5zIHJpZ2h0IHRocm91Z2ggV2ludGVyIScsXG4gIGluc3BlY3Q6ICdDbGljayBhbnkgdGlsZSB0byBpbnNwZWN0IGVsZXZhdGlvbiAmIHJvdXRlLCBvciBjbGljayBhIHNhYm90YWdlZCBsb2NrIHRvIGRpc3BhdGNoIHJlcGFpcnMgKCQ2MCkuJyxcbn07XG5cbmV4cG9ydCBjb25zdCBWSUNUT1JZX1RBUkdFVFMgPSB7XG4gIG1heEZyZWlnaHRSYXRlOiAxNSxcbiAgbWluQm9vbWVkSHViczogMyxcbiAgbWluR3JhaW5EZWxpdmVyZWQ6IDUwMCxcbn07XG5cbmV4cG9ydCBjb25zdCBTVEFSVElOR19UUkVBU1VSWSA9IDIyMDA7XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRDb2x1bW5FbGV2YXRpb24oY29sOiBudW1iZXIpOiAwIHwgMSB8IDIgfCAzIHtcbiAgaWYgKGNvbCA8PSA1KSByZXR1cm4gMztcbiAgaWYgKGNvbCA8PSA5KSByZXR1cm4gMjtcbiAgaWYgKGNvbCA8PSAxMikgcmV0dXJuIDE7XG4gIHJldHVybiAwO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNFc2NhcnBtZW50Q29sKGNvbDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIHJldHVybiBjb2wgPT09IDYgfHwgY29sID09PSAxMCB8fCBjb2wgPT09IDEzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbEh1YnMoKTogSHViQ2l0eVtdIHtcbiAgcmV0dXJuIFtcbiAgICB7XG4gICAgICBpZDogJ2NoaWNhZ28nLFxuICAgICAgbmFtZTogJ0NoaWNhZ28nLFxuICAgICAgY29sOiAxLFxuICAgICAgcm93OiA0LFxuICAgICAgZWxldmF0aW9uOiAzLFxuICAgICAgcm9sZTogJ2dyYWluJyxcbiAgICAgIHRpZXI6IDEsXG4gICAgICBwb3B1bGF0aW9uOiAxMjAwLFxuICAgICAgZ3JhaW5EZWxpdmVyZWQ6IDAsXG4gICAgICB3YXJlaG91c2VzOiAwLFxuICAgICAgdGVsZWdyYXBoRWFzdDogZmFsc2UsXG4gICAgICBiZXN0Q29zdFRvTlk6IDEwMCxcbiAgICAgIGJlc3REYXlzVG9OWTogMTQsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2RldHJvaXQnLFxuICAgICAgbmFtZTogJ0RldHJvaXQnLFxuICAgICAgY29sOiAzLFxuICAgICAgcm93OiAyLFxuICAgICAgZWxldmF0aW9uOiAzLFxuICAgICAgcm9sZTogJ2dyYWluJyxcbiAgICAgIHRpZXI6IDEsXG4gICAgICBwb3B1bGF0aW9uOiAxODAwLFxuICAgICAgZ3JhaW5EZWxpdmVyZWQ6IDAsXG4gICAgICB3YXJlaG91c2VzOiAwLFxuICAgICAgdGVsZWdyYXBoRWFzdDogZmFsc2UsXG4gICAgICBiZXN0Q29zdFRvTlk6IDkyLFxuICAgICAgYmVzdERheXNUb05ZOiAxMyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnYnVmZmFsbycsXG4gICAgICBuYW1lOiAnQnVmZmFsbycsXG4gICAgICBjb2w6IDUsXG4gICAgICByb3c6IDQsXG4gICAgICBlbGV2YXRpb246IDMsXG4gICAgICByb2xlOiAnaW5sYW5kJyxcbiAgICAgIHRpZXI6IDEsXG4gICAgICBwb3B1bGF0aW9uOiAyNDAwLFxuICAgICAgZ3JhaW5EZWxpdmVyZWQ6IDAsXG4gICAgICB3YXJlaG91c2VzOiAxLFxuICAgICAgdGVsZWdyYXBoRWFzdDogZmFsc2UsXG4gICAgICBiZXN0Q29zdFRvTlk6IDc2LFxuICAgICAgYmVzdERheXNUb05ZOiAxMSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnc3lyYWN1c2UnLFxuICAgICAgbmFtZTogJ1N5cmFjdXNlJyxcbiAgICAgIGNvbDogOSxcbiAgICAgIHJvdzogNCxcbiAgICAgIGVsZXZhdGlvbjogMixcbiAgICAgIHJvbGU6ICdpbmxhbmQnLFxuICAgICAgdGllcjogMSxcbiAgICAgIHBvcHVsYXRpb246IDE5MDAsXG4gICAgICBncmFpbkRlbGl2ZXJlZDogMCxcbiAgICAgIHdhcmVob3VzZXM6IDAsXG4gICAgICB0ZWxlZ3JhcGhFYXN0OiBmYWxzZSxcbiAgICAgIGJlc3RDb3N0VG9OWTogNDgsXG4gICAgICBiZXN0RGF5c1RvTlk6IDcsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2FsYmFueScsXG4gICAgICBuYW1lOiAnQWxiYW55JyxcbiAgICAgIGNvbDogMTIsXG4gICAgICByb3c6IDQsXG4gICAgICBlbGV2YXRpb246IDEsXG4gICAgICByb2xlOiAnaW5sYW5kJyxcbiAgICAgIHRpZXI6IDEsXG4gICAgICBwb3B1bGF0aW9uOiAzODAwLFxuICAgICAgZ3JhaW5EZWxpdmVyZWQ6IDAsXG4gICAgICB3YXJlaG91c2VzOiAxLFxuICAgICAgdGVsZWdyYXBoRWFzdDogZmFsc2UsXG4gICAgICBiZXN0Q29zdFRvTlk6IDI2LFxuICAgICAgYmVzdERheXNUb05ZOiA0LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICduZXd5b3JrJyxcbiAgICAgIG5hbWU6ICdOZXcgWW9yaycsXG4gICAgICBjb2w6IDE0LFxuICAgICAgcm93OiA3LFxuICAgICAgZWxldmF0aW9uOiAwLFxuICAgICAgcm9sZTogJ2F0bGFudGljJyxcbiAgICAgIHRpZXI6IDMsXG4gICAgICBwb3B1bGF0aW9uOiAxNjYwMDAsXG4gICAgICBncmFpbkRlbGl2ZXJlZDogMCxcbiAgICAgIHdhcmVob3VzZXM6IDIsXG4gICAgICB0ZWxlZ3JhcGhFYXN0OiBmYWxzZSxcbiAgICAgIGJlc3RDb3N0VG9OWTogMCxcbiAgICAgIGJlc3REYXlzVG9OWTogMCxcbiAgICB9LFxuICBdO1xufVxuXG4vLyBUZWxlZ3JhcGggZWFzdGJvdW5kIGNoYWluIG9yZGVyXG5leHBvcnQgY29uc3QgVEVMRUdSQVBIX05FWFQ6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IG51bGw+ID0ge1xuICBjaGljYWdvOiAnZGV0cm9pdCcsXG4gIGRldHJvaXQ6ICdidWZmYWxvJyxcbiAgYnVmZmFsbzogJ3N5cmFjdXNlJyxcbiAgc3lyYWN1c2U6ICdhbGJhbnknLFxuICBhbGJhbnk6ICduZXd5b3JrJyxcbiAgbmV3eW9yazogbnVsbCxcbn07XG5cbi8vIE5hdHVyYWwgd2F0ZXIgdGlsZXM6IExha2UgTWljaGlnYW4vRXJpZSAod2VzdCkgYW5kIEh1ZHNvbiBSaXZlciAoZWFzdClcbmV4cG9ydCBmdW5jdGlvbiBnZXRUZXJyYWluVHlwZShjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiAnbGFuZCcgfCAnbGFrZScgfCAncml2ZXInIHtcbiAgLy8gTGFrZSBNaWNoaWdhbiBpbmxldCB3ZXN0IG9mIENoaWNhZ29cbiAgaWYgKGNvbCA9PT0gMCAmJiByb3cgPj0gMiAmJiByb3cgPD0gNikgcmV0dXJuICdsYWtlJztcbiAgLy8gTGFrZSBFcmllIHdhdGVyIGNvcnJpZG9yIGNvbm5lY3RpbmcgQ2hpY2FnbygxLDQpLCBEZXRyb2l0KDMsMiksIEJ1ZmZhbG8oNSw0KVxuICBpZiAocm93ID09PSAzICYmIGNvbCA+PSAxICYmIGNvbCA8PSA0KSByZXR1cm4gJ2xha2UnO1xuICBpZiAocm93ID09PSAyICYmIGNvbCA9PT0gNCkgcmV0dXJuICdsYWtlJztcbiAgaWYgKHJvdyA9PT0gNCAmJiBjb2wgPj0gMiAmJiBjb2wgPD0gNCkgcmV0dXJuICdsYWtlJztcbiAgaWYgKHJvdyA9PT0gNSAmJiBjb2wgPj0gMiAmJiBjb2wgPD0gNCkgcmV0dXJuICdsYWtlJztcbiAgaWYgKHJvdyA9PT0gMyAmJiBjb2wgPT09IDUpIHJldHVybiAnbGFrZSc7XG4gIC8vIEh1ZHNvbiBSaXZlciBydW5uaW5nIHNvdXRoIGZyb20gY29sIDE0LCByb3cgMS4uOCBkb3duIHBhc3QgQWxiYW55IGFwcHJvYWNoIHRvIE5ldyBZb3JrXG4gIGlmIChjb2wgPT09IDE0ICYmIHJvdyA+PSAxICYmIHJvdyA8PSA4KSByZXR1cm4gJ3JpdmVyJztcbiAgaWYgKGNvbCA9PT0gMTUgJiYgcm93ID49IDcgJiYgcm93IDw9IDgpIHJldHVybiAncml2ZXInOyAvLyBOWSBIYXJib3IgLyBBdGxhbnRpY1xuICByZXR1cm4gJ2xhbmQnO1xufVxuXG4vLyBQcmUtYnVpbHQgaW5pdGlhbCBXYWdvbiBUdXJucGlrZSB0aWxlcyBjb25uZWN0aW5nIGFsbCBodWJzXG5leHBvcnQgZnVuY3Rpb24gaXNJbml0aWFsVHVybnBpa2UoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogYm9vbGVhbiB7XG4gIC8vIE1haW4gZWFzdC13ZXN0IHR1cm5waWtlIGFsb25nIHJvdyA0IGZyb20gQ2hpY2FnbygxLDQpIHZpYSBsYW5kL2ZlcnJ5IHRvIEFsYmFueSgxMiw0KVxuICAvLyBBY3R1YWxseSBhcm91bmQgTGFrZSBFcmllIHNvdXRoIHNob3JlIChyb3cgNikgc28gQ2hpY2FnbyBjb25uZWN0cyBieSBsYW5kIHR1cm5waWtlIVxuICBpZiAoY29sID09PSAxICYmIChyb3cgPT09IDQgfHwgcm93ID09PSA1IHx8IHJvdyA9PT0gNikpIHJldHVybiB0cnVlO1xuICBpZiAocm93ID09PSA2ICYmIGNvbCA+PSAxICYmIGNvbCA8PSA1KSByZXR1cm4gdHJ1ZTtcbiAgaWYgKGNvbCA9PT0gNSAmJiAocm93ID09PSA0IHx8IHJvdyA9PT0gNSB8fCByb3cgPT09IDYpKSByZXR1cm4gdHJ1ZTtcbiAgLy8gQnJhbmNoIG5vcnRoIHRvIERldHJvaXQgKDMsMikgYWxvbmcgcm93IDEuLjJcbiAgaWYgKGNvbCA9PT0gMSAmJiAocm93ID09PSAyIHx8IHJvdyA9PT0gMykpIHJldHVybiB0cnVlO1xuICBpZiAocm93ID09PSAxICYmIGNvbCA+PSAxICYmIGNvbCA8PSA1KSByZXR1cm4gdHJ1ZTtcbiAgaWYgKGNvbCA9PT0gMyAmJiAocm93ID09PSAxIHx8IHJvdyA9PT0gMikpIHJldHVybiB0cnVlO1xuICBpZiAoY29sID09PSA1ICYmIChyb3cgPT09IDEgfHwgcm93ID09PSAyKSkgcmV0dXJuIHRydWU7XG4gIC8vIEJ1ZmZhbG8oNSw0KSAtPiBTeXJhY3VzZSg5LDQpIC0+IEFsYmFueSgxMiw0KSAtPiBjb2wgMTMgLT4gc291dGggdG8gTlkoMTQsNylcbiAgaWYgKHJvdyA9PT0gNCAmJiBjb2wgPj0gNSAmJiBjb2wgPD0gMTMpIHJldHVybiB0cnVlO1xuICBpZiAoY29sID09PSAxMyAmJiByb3cgPj0gNCAmJiByb3cgPD0gNykgcmV0dXJuIHRydWU7XG4gIGlmIChjb2wgPT09IDE0ICYmIHJvdyA9PT0gNykgcmV0dXJuIHRydWU7XG4gIHJldHVybiBmYWxzZTtcbn1cbiIsICJpbXBvcnQgeyBHUklEX0NPTFMsIEdSSURfUk9XUyB9IGZyb20gJy4vY29uZmlnJztcbmltcG9ydCB0eXBlIHsgR3JpZFRpbGUsIFJvdXRlU3RlcCwgVHJhbnNwb3J0TW9kZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFJvdXRlUmVzdWx0IHtcbiAgZm91bmQ6IGJvb2xlYW47XG4gIHBhdGg6IFJvdXRlU3RlcFtdO1xuICBjb3N0UGVyVG9uOiBudW1iZXI7XG4gIHRyYW5zaXREYXlzOiBudW1iZXI7XG4gIGRvbWluYW50TW9kZTogVHJhbnNwb3J0TW9kZTtcbn1cblxuY29uc3QgRElSUyA9IFtcbiAgWzEsIDBdLFxuICBbLTEsIDBdLFxuICBbMCwgMV0sXG4gIFswLCAtMV0sXG5dIGFzIGNvbnN0O1xuXG4vLyBQZXItdGlsZSBmcmVpZ2h0IGNvc3QgKCQvdG9uKSBhbmQgdHJhbnNpdCBkYXlzIGNhbGlicmF0ZWQgc28gYSBmdWxsIH4xNS10aWxlIENoaWNhZ28gLT4gTlkgcm91dGUgZXF1YWxzOlxuLy8gV2Fnb246IH4kMTAwL3QgKDE0ZCksIENhbmFsIEJhcmdlOiB+JDEwL3QgKDVkKSwgU3RlYW1ib2F0OiB+JDgvdCAoM2QpLCBSYWlsOiB+JDEyL3QgKDJkKVxuY29uc3QgTU9ERV9FREdFX0NPU1Q6IFJlY29yZDxUcmFuc3BvcnRNb2RlLCBudW1iZXI+ID0ge1xuICB3YWdvbjogNi43LFxuICBjYW5hbDogMC43LFxuICBzdGVhbWJvYXQ6IDAuNTUsXG4gIHJhaWw6IDAuOCxcbn07XG5cbmNvbnN0IE1PREVfRURHRV9EQVlTOiBSZWNvcmQ8VHJhbnNwb3J0TW9kZSwgbnVtYmVyPiA9IHtcbiAgd2Fnb246IDAuOTQsXG4gIGNhbmFsOiAwLjM0LFxuICBzdGVhbWJvYXQ6IDAuMjEsXG4gIHJhaWw6IDAuMTQsXG59O1xuXG5mdW5jdGlvbiBjYW5Vc2VXYXRlcih0aWxlOiBHcmlkVGlsZSk6IGJvb2xlYW4ge1xuICByZXR1cm4gdGlsZS50ZXJyYWluID09PSAnbGFrZScgfHwgdGlsZS50ZXJyYWluID09PSAncml2ZXInO1xufVxuXG5mdW5jdGlvbiBjYW5Vc2VDYW5hbCh0aWxlOiBHcmlkVGlsZSk6IGJvb2xlYW4ge1xuICBpZiAodGlsZS5odWJJZCAhPT0gbnVsbCkgcmV0dXJuIHRydWU7IC8vIEh1YnMgaGF2ZSBjYW5hbCBiYXNpbnMgLyBkb2Nrc1xuICByZXR1cm4gdGlsZS5oYXNDYW5hbCB8fCB0aWxlLmhhc0xvY2s7XG59XG5cbmZ1bmN0aW9uIGdldEF2YWlsYWJsZU1vZGVzKFxuICBmcm9tOiBHcmlkVGlsZSxcbiAgdG86IEdyaWRUaWxlLFxuICBsYWtlU3RlYW1ib2F0czogbnVtYmVyLFxuICByaXZlclN0ZWFtYm9hdHM6IG51bWJlcixcbiAgaXNXaW50ZXI6IGJvb2xlYW5cbik6IFRyYW5zcG9ydE1vZGVbXSB7XG4gIGNvbnN0IG1vZGVzOiBUcmFuc3BvcnRNb2RlW10gPSBbXTtcblxuICAvLyAxLiBSYWlscm9hZCAoYWxsLXdlYXRoZXIsIGlnbm9yZXMgZWxldmF0aW9uIGxvY2tzKVxuICBpZiAoKGZyb20uaGFzUmFpbCB8fCBmcm9tLmh1YklkICE9PSBudWxsKSAmJiAodG8uaGFzUmFpbCB8fCB0by5odWJJZCAhPT0gbnVsbCkpIHtcbiAgICBpZiAoZnJvbS5oYXNSYWlsIHx8IHRvLmhhc1JhaWwpIHtcbiAgICAgIG1vZGVzLnB1c2goJ3JhaWwnKTtcbiAgICB9XG4gIH1cblxuICAvLyAyLiBTdGVhbWJvYXQgb24gTGFrZXMgLyBIdWRzb24gUml2ZXIgKGZyb3plbiBpbiBXaW50ZXIpXG4gIGlmICghaXNXaW50ZXIpIHtcbiAgICBjb25zdCBib3RoV2F0ZXJPckh1YiA9XG4gICAgICAoY2FuVXNlV2F0ZXIoZnJvbSkgfHwgZnJvbS5odWJJZCAhPT0gbnVsbCkgJiZcbiAgICAgIChjYW5Vc2VXYXRlcih0bykgfHwgdG8uaHViSWQgIT09IG51bGwpICYmXG4gICAgICAoY2FuVXNlV2F0ZXIoZnJvbSkgfHwgY2FuVXNlV2F0ZXIodG8pKTtcbiAgICBpZiAoYm90aFdhdGVyT3JIdWIgJiYgZnJvbS5lbGV2YXRpb24gPT09IHRvLmVsZXZhdGlvbikge1xuICAgICAgY29uc3QgaXNSaXZlckVkZ2UgPSBmcm9tLnRlcnJhaW4gPT09ICdyaXZlcicgfHwgdG8udGVycmFpbiA9PT0gJ3JpdmVyJztcbiAgICAgIGNvbnN0IGhhc0ZsZWV0ID0gaXNSaXZlckVkZ2UgPyByaXZlclN0ZWFtYm9hdHMgPiAwIDogbGFrZVN0ZWFtYm9hdHMgPiAwO1xuICAgICAgaWYgKGhhc0ZsZWV0KSB7XG4gICAgICAgIG1vZGVzLnB1c2goJ3N0ZWFtYm9hdCcpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIDMuIENhbmFsIEJhcmdlIChmcm96ZW4gaW4gV2ludGVyOyByZXF1aXJlcyB1bmRhbWFnZWQgTG9jayB0byBjcm9zcyBlbGV2YXRpb24gY2hhbmdlISlcbiAgaWYgKCFpc1dpbnRlcikge1xuICAgIGNvbnN0IGZyb21XYXRlcndheSA9IGNhblVzZUNhbmFsKGZyb20pIHx8IGNhblVzZVdhdGVyKGZyb20pO1xuICAgIGNvbnN0IHRvV2F0ZXJ3YXkgPSBjYW5Vc2VDYW5hbCh0bykgfHwgY2FuVXNlV2F0ZXIodG8pO1xuICAgIGNvbnN0IHVzZXNDYW5hbCA9IGNhblVzZUNhbmFsKGZyb20pIHx8IGNhblVzZUNhbmFsKHRvKTtcbiAgICBpZiAoZnJvbVdhdGVyd2F5ICYmIHRvV2F0ZXJ3YXkgJiYgdXNlc0NhbmFsKSB7XG4gICAgICBpZiAoZnJvbS5lbGV2YXRpb24gPT09IHRvLmVsZXZhdGlvbikge1xuICAgICAgICAvLyBDaGVjayBuZWl0aGVyIHRpbGUgaXMgYSBkYW1hZ2VkIGxvY2sgYmxvY2tpbmcgcGFzc2FnZVxuICAgICAgICBpZiAoIShmcm9tLmhhc0xvY2sgJiYgZnJvbS5sb2NrRGFtYWdlZCkgJiYgISh0by5oYXNMb2NrICYmIHRvLmxvY2tEYW1hZ2VkKSkge1xuICAgICAgICAgIC8vIEFsc28gZGlzYWxsb3cgY3Jvc3NpbmcgaWYgYSB0aWxlIGlzIGFuIGVzY2FycG1lbnQgc3RlcCB3aXRob3V0IGEgbG9jayB3aGVuIGVudGVyaW5nIGZyb20gd2VzdC9lYXN0P1xuICAgICAgICAgIC8vIFNhbWUgZWxldmF0aW9uIG1lYW5zIG5vIGVsZXZhdGlvbiBzdGVwIGJldHdlZW4gZnJvbSAmIHRvLlxuICAgICAgICAgIG1vZGVzLnB1c2goJ2NhbmFsJyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIEVsZXZhdGlvbiBjaGFuZ2UhIE9uZSBvZiB0aGUgdHdvIHRpbGVzIE1VU1QgaGF2ZSBhbiB1bmRhbWFnZWQgd29vZGVuIGNhbmFsIGxvY2shXG4gICAgICAgIGNvbnN0IGhhc1dvcmtpbmdMb2NrID1cbiAgICAgICAgICAoZnJvbS5oYXNMb2NrICYmICFmcm9tLmxvY2tEYW1hZ2VkKSB8fCAodG8uaGFzTG9jayAmJiAhdG8ubG9ja0RhbWFnZWQpO1xuICAgICAgICBpZiAoaGFzV29ya2luZ0xvY2spIHtcbiAgICAgICAgICBtb2Rlcy5wdXNoKCdjYW5hbCcpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gNC4gV2Fnb24gVHVybnBpa2UgKGFsd2F5cyBhdmFpbGFibGUgb24gdHVybnBpa2UgdGlsZXMsIGV2ZW4gaW4gV2ludGVyKVxuICBpZiAoKGZyb20uaGFzVHVybnBpa2UgfHwgZnJvbS5odWJJZCAhPT0gbnVsbCkgJiYgKHRvLmhhc1R1cm5waWtlIHx8IHRvLmh1YklkICE9PSBudWxsKSkge1xuICAgIGlmIChmcm9tLmhhc1R1cm5waWtlIHx8IHRvLmhhc1R1cm5waWtlKSB7XG4gICAgICBtb2Rlcy5wdXNoKCd3YWdvbicpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBtb2Rlcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZpbmRCZXN0RnJlaWdodFJvdXRlKFxuICBncmlkOiBHcmlkVGlsZVtdW10sXG4gIHN0YXJ0Q29sOiBudW1iZXIsXG4gIHN0YXJ0Um93OiBudW1iZXIsXG4gIGVuZENvbDogbnVtYmVyLFxuICBlbmRSb3c6IG51bWJlcixcbiAgbGFrZVN0ZWFtYm9hdHM6IG51bWJlcixcbiAgcml2ZXJTdGVhbWJvYXRzOiBudW1iZXIsXG4gIGlzV2ludGVyOiBib29sZWFuXG4pOiBSb3V0ZVJlc3VsdCB7XG4gIGNvbnN0IHRvdGFsID0gR1JJRF9DT0xTICogR1JJRF9ST1dTO1xuICBjb25zdCBkaXN0ID0gbmV3IEZsb2F0NjRBcnJheSh0b3RhbCkuZmlsbChJbmZpbml0eSk7XG4gIGNvbnN0IGRheXMgPSBuZXcgRmxvYXQ2NEFycmF5KHRvdGFsKS5maWxsKEluZmluaXR5KTtcbiAgY29uc3QgcHJldklkeCA9IG5ldyBJbnQzMkFycmF5KHRvdGFsKS5maWxsKC0xKTtcbiAgY29uc3QgcHJldk1vZGU6IChUcmFuc3BvcnRNb2RlIHwgbnVsbClbXSA9IG5ldyBBcnJheSh0b3RhbCkuZmlsbChudWxsKTtcbiAgY29uc3QgdmlzaXRlZCA9IG5ldyBVaW50OEFycmF5KHRvdGFsKTtcblxuICBjb25zdCBzdGFydElkID0gc3RhcnRSb3cgKiBHUklEX0NPTFMgKyBzdGFydENvbDtcbiAgY29uc3QgZW5kSWQgPSBlbmRSb3cgKiBHUklEX0NPTFMgKyBlbmRDb2w7XG4gIGRpc3Rbc3RhcnRJZF0gPSAwO1xuICBkYXlzW3N0YXJ0SWRdID0gMDtcblxuICBmb3IgKGxldCBpdGVyID0gMDsgaXRlciA8IHRvdGFsOyBpdGVyKyspIHtcbiAgICBsZXQgdSA9IC0xO1xuICAgIGxldCBiZXN0RCA9IEluZmluaXR5O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdG90YWw7IGkrKykge1xuICAgICAgaWYgKCF2aXNpdGVkW2ldICYmIGRpc3RbaV0gPCBiZXN0RCkge1xuICAgICAgICBiZXN0RCA9IGRpc3RbaV07XG4gICAgICAgIHUgPSBpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodSA9PT0gLTEgfHwgdSA9PT0gZW5kSWQpIGJyZWFrO1xuICAgIHZpc2l0ZWRbdV0gPSAxO1xuXG4gICAgY29uc3QgdUNvbCA9IHUgJSBHUklEX0NPTFM7XG4gICAgY29uc3QgdVJvdyA9IE1hdGguZmxvb3IodSAvIEdSSURfQ09MUyk7XG4gICAgY29uc3QgZnJvbVRpbGUgPSBncmlkW3VSb3ddW3VDb2xdO1xuXG4gICAgZm9yIChjb25zdCBbZGMsIGRyXSBvZiBESVJTKSB7XG4gICAgICBjb25zdCBuQ29sID0gdUNvbCArIGRjO1xuICAgICAgY29uc3QgblJvdyA9IHVSb3cgKyBkcjtcbiAgICAgIGlmIChuQ29sIDwgMCB8fCBuQ29sID49IEdSSURfQ09MUyB8fCBuUm93IDwgMCB8fCBuUm93ID49IEdSSURfUk9XUykgY29udGludWU7XG4gICAgICBjb25zdCB2ID0gblJvdyAqIEdSSURfQ09MUyArIG5Db2w7XG4gICAgICBpZiAodmlzaXRlZFt2XSkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHRvVGlsZSA9IGdyaWRbblJvd11bbkNvbF07XG4gICAgICBjb25zdCBtb2RlcyA9IGdldEF2YWlsYWJsZU1vZGVzKGZyb21UaWxlLCB0b1RpbGUsIGxha2VTdGVhbWJvYXRzLCByaXZlclN0ZWFtYm9hdHMsIGlzV2ludGVyKTtcbiAgICAgIGlmIChtb2Rlcy5sZW5ndGggPT09IDApIGNvbnRpbnVlO1xuXG4gICAgICAvLyBDaG9vc2UgY2hlYXBlc3QgbW9kZSBmb3IgdGhpcyBlZGdlXG4gICAgICBsZXQgYmVzdEVkZ2VNb2RlOiBUcmFuc3BvcnRNb2RlID0gbW9kZXNbMF07XG4gICAgICBsZXQgYmVzdEVkZ2VDb3N0ID0gTU9ERV9FREdFX0NPU1RbYmVzdEVkZ2VNb2RlXTtcbiAgICAgIGZvciAobGV0IG0gPSAxOyBtIDwgbW9kZXMubGVuZ3RoOyBtKyspIHtcbiAgICAgICAgY29uc3QgYyA9IE1PREVfRURHRV9DT1NUW21vZGVzW21dXTtcbiAgICAgICAgaWYgKGMgPCBiZXN0RWRnZUNvc3QpIHtcbiAgICAgICAgICBiZXN0RWRnZUNvc3QgPSBjO1xuICAgICAgICAgIGJlc3RFZGdlTW9kZSA9IG1vZGVzW21dO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFNtYWxsIHRyYW5zc2hpcG1lbnQgY29zdCBpZiBzd2l0Y2hpbmcgbW9kZXMgKGV4Y2VwdCBhdCBodWJzKVxuICAgICAgY29uc3Qgc3dpdGNoUGVuYWx0eSA9XG4gICAgICAgIHByZXZNb2RlW3VdICYmIHByZXZNb2RlW3VdICE9PSBiZXN0RWRnZU1vZGUgJiYgZnJvbVRpbGUuaHViSWQgPT09IG51bGwgPyAwLjQ1IDogMDtcblxuICAgICAgY29uc3QgYWx0Q29zdCA9IGRpc3RbdV0gKyBiZXN0RWRnZUNvc3QgKyBzd2l0Y2hQZW5hbHR5O1xuICAgICAgaWYgKGFsdENvc3QgPCBkaXN0W3ZdKSB7XG4gICAgICAgIGRpc3Rbdl0gPSBhbHRDb3N0O1xuICAgICAgICBkYXlzW3ZdID0gZGF5c1t1XSArIE1PREVfRURHRV9EQVlTW2Jlc3RFZGdlTW9kZV07XG4gICAgICAgIHByZXZJZHhbdl0gPSB1O1xuICAgICAgICBwcmV2TW9kZVt2XSA9IGJlc3RFZGdlTW9kZTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBpZiAoIU51bWJlci5pc0Zpbml0ZShkaXN0W2VuZElkXSkpIHtcbiAgICByZXR1cm4ge1xuICAgICAgZm91bmQ6IGZhbHNlLFxuICAgICAgcGF0aDogW10sXG4gICAgICBjb3N0UGVyVG9uOiAxMDAsXG4gICAgICB0cmFuc2l0RGF5czogMTQsXG4gICAgICBkb21pbmFudE1vZGU6ICd3YWdvbicsXG4gICAgfTtcbiAgfVxuXG4gIC8vIFJlY29uc3RydWN0IHBhdGhcbiAgY29uc3QgcmV2UGF0aDogUm91dGVTdGVwW10gPSBbXTtcbiAgY29uc3QgbW9kZUNvdW50czogUmVjb3JkPFRyYW5zcG9ydE1vZGUsIG51bWJlcj4gPSB7XG4gICAgd2Fnb246IDAsXG4gICAgY2FuYWw6IDAsXG4gICAgc3RlYW1ib2F0OiAwLFxuICAgIHJhaWw6IDAsXG4gIH07XG5cbiAgbGV0IGN1ciA9IGVuZElkO1xuICB3aGlsZSAoY3VyICE9PSAtMSkge1xuICAgIGNvbnN0IGNvbCA9IGN1ciAlIEdSSURfQ09MUztcbiAgICBjb25zdCByb3cgPSBNYXRoLmZsb29yKGN1ciAvIEdSSURfQ09MUyk7XG4gICAgY29uc3QgbSA9IHByZXZNb2RlW2N1cl0gPz8gJ3dhZ29uJztcbiAgICByZXZQYXRoLnB1c2goeyBjb2wsIHJvdywgbW9kZTogbSB9KTtcbiAgICBpZiAocHJldklkeFtjdXJdICE9PSAtMSkge1xuICAgICAgbW9kZUNvdW50c1ttXSsrO1xuICAgIH1cbiAgICBjdXIgPSBwcmV2SWR4W2N1cl07XG4gIH1cbiAgcmV2UGF0aC5yZXZlcnNlKCk7XG4gIGlmIChyZXZQYXRoLmxlbmd0aCA+IDEpIHtcbiAgICByZXZQYXRoWzBdLm1vZGUgPSByZXZQYXRoWzFdLm1vZGU7XG4gIH1cblxuICAvLyBEZXRlcm1pbmUgZG9taW5hbnQgbW9kZVxuICBsZXQgZG9taW5hbnRNb2RlOiBUcmFuc3BvcnRNb2RlID0gJ3dhZ29uJztcbiAgbGV0IG1heENvdW50ID0gLTE7XG4gIGZvciAoY29uc3QgbSBvZiBbJ2NhbmFsJywgJ3N0ZWFtYm9hdCcsICdyYWlsJywgJ3dhZ29uJ10gYXMgVHJhbnNwb3J0TW9kZVtdKSB7XG4gICAgaWYgKG1vZGVDb3VudHNbbV0gPiBtYXhDb3VudCkge1xuICAgICAgbWF4Q291bnQgPSBtb2RlQ291bnRzW21dO1xuICAgICAgZG9taW5hbnRNb2RlID0gbTtcbiAgICB9XG4gIH1cblxuICAvLyBDbGFtcCBhbmQgcm91bmQgZnJlaWdodCByYXRlIGNsZWFubHkgdG8gcmVhbGlzdGljICQ4Li4kMTAwL3RvbiByYW5nZVxuICBjb25zdCBjb3N0UGVyVG9uID0gTWF0aC5tYXgoOCwgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKGRpc3RbZW5kSWRdKSkpO1xuICBjb25zdCB0cmFuc2l0RGF5cyA9IE1hdGgubWF4KDIsIE1hdGgubWluKDE0LCBNYXRoLnJvdW5kKGRheXNbZW5kSWRdKSkpO1xuXG4gIHJldHVybiB7XG4gICAgZm91bmQ6IHRydWUsXG4gICAgcGF0aDogcmV2UGF0aCxcbiAgICBjb3N0UGVyVG9uLFxuICAgIHRyYW5zaXREYXlzLFxuICAgIGRvbWluYW50TW9kZSxcbiAgfTtcbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ2RpZydcbiAgfCAnbG9jaydcbiAgfCAnY29pbidcbiAgfCAndGVsZWdyYXBoJ1xuICB8ICdyZXBhaXInXG4gIHwgJ3N0ZWFtYm9hdCdcbiAgfCAnYm9vbSdcbiAgfCAnYWxlcnQnO1xuXG5jbGFzcyBTb3VuZENvbnRyb2xsZXIge1xuICBwcml2YXRlIG1ncjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1nciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnbG9ja3NfYW5kX3N0ZWFtX211dGUnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXRBbmRVbmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkge1xuICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgYXdhaXQgdGhpcy5tZ3IubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fY2FuYWwubXAzJyxcbiAgICAgICAgZGlnOiAnYXNzZXRzL2F1ZGlvL3NmeF9kaWcud2F2JyxcbiAgICAgICAgbG9jazogJ2Fzc2V0cy9hdWRpby9zZnhfbG9ja19nYXRlLndhdicsXG4gICAgICAgIGNvaW46ICdhc3NldHMvYXVkaW8vc2Z4X2NvaW4ud2F2JyxcbiAgICAgICAgdGVsZWdyYXBoOiAnYXNzZXRzL2F1ZGlvL3NmeF90ZWxlZ3JhcGgud2F2JyxcbiAgICAgICAgcmVwYWlyOiAnYXNzZXRzL2F1ZGlvL3NmeF9yZXBhaXIud2F2JyxcbiAgICAgICAgc3RlYW1ib2F0OiAnYXNzZXRzL2F1ZGlvL3NmeF9zdGVhbWJvYXQud2F2JyxcbiAgICAgICAgYm9vbTogJ2Fzc2V0cy9hdWRpby9zZnhfYm9vbS53YXYnLFxuICAgICAgICBhbGVydDogJ2Fzc2V0cy9hdWRpby9zZnhfYWxlcnQud2F2JyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjMyLCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5LCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlciB9KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubWdyLnBsYXlTZngoa2V5LCB7XG4gICAgICB2b2x1bWU6IG9wdHM/LnZvbHVtZSA/PyAwLjY1LFxuICAgICAgaml0dGVyOiBvcHRzPy5qaXR0ZXIgPz8gMC4wNixcbiAgICB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IHNvdW5kID0gbmV3IFNvdW5kQ29udHJvbGxlcigpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBHUklEX0NPTFMsXG4gIEdSSURfUk9XUyxcbiAgUkVQQUlSX0NPU1RfQkFTRSxcbiAgU0VBU09OX0RVUkFUSU9OX1NFQyxcbiAgU0VBU09OUyxcbiAgU1RBUlRJTkdfVFJFQVNVUlksXG4gIFRFTEVHUkFQSF9ORVhULFxuICBUT09MX0NPU1RTLFxuICBWSUNUT1JZX1RBUkdFVFMsXG4gIGNyZWF0ZUluaXRpYWxIdWJzLFxuICBnZXRDb2x1bW5FbGV2YXRpb24sXG4gIGdldFRlcnJhaW5UeXBlLFxuICBpc0VzY2FycG1lbnRDb2wsXG4gIGlzSW5pdGlhbFR1cm5waWtlLFxufSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgeyBmaW5kQmVzdEZyZWlnaHRSb3V0ZSwgdHlwZSBSb3V0ZVJlc3VsdCB9IGZyb20gJy4vcGF0aGZpbmRpbmcnO1xuaW1wb3J0IHsgc291bmQgfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB0eXBlIHtcbiAgRmxvYXRpbmdQb3AsXG4gIEZyZWlnaHRWZWhpY2xlLFxuICBHYW1lU25hcHNob3QsXG4gIEdyaWRUaWxlLFxuICBIdWJDaXR5LFxuICBTZWFzb24sXG4gIFRlbGVncmFwaExpbmssXG4gIFRvb2xJZCxcbiAgVHJhbnNwb3J0TW9kZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc25hcHNob3Q6IEdhbWVTbmFwc2hvdCkgPT4gdm9pZDtcbiAgdG9hc3Q6IChtc2c6IHN0cmluZykgPT4gdm9pZDtcbiAgZ3JpZENoYW5nZWQ6ICgpID0+IHZvaWQ7XG4gIHZpY3Rvcnk6IChzbmFwc2hvdDogR2FtZVNuYXBzaG90KSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgR2FtZVNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBncmlkOiBHcmlkVGlsZVtdW10gPSBbXTtcbiAgcHVibGljIGh1YnM6IEh1YkNpdHlbXSA9IFtdO1xuICBwdWJsaWMgdmVoaWNsZXM6IEZyZWlnaHRWZWhpY2xlW10gPSBbXTtcbiAgcHVibGljIHRlbGVncmFwaHM6IFRlbGVncmFwaExpbmtbXSA9IFtdO1xuICBwdWJsaWMgcG9wczogRmxvYXRpbmdQb3BbXSA9IFtdO1xuXG4gIHB1YmxpYyBzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInIHwgJ3ZpY3RvcnknID0gJ3RpdGxlJztcbiAgcHVibGljIHNlbGVjdGVkVG9vbDogVG9vbElkID0gJ2NhbmFsJztcbiAgcHVibGljIHRyZWFzdXJ5ID0gU1RBUlRJTkdfVFJFQVNVUlk7XG4gIHB1YmxpYyBzY29yZSA9IDA7XG4gIHB1YmxpYyB5ZWFyID0gMTgyNTtcbiAgcHVibGljIHNlYXNvbkluZGV4ID0gMDtcbiAgcHVibGljIHNlYXNvblRpbWVyID0gMDtcblxuICBwdWJsaWMgYWN0aXZlUmF0ZVBlclRvbiA9IDEwMDtcbiAgcHVibGljIGFjdGl2ZVRyYW5zaXREYXlzID0gMTQ7XG4gIHB1YmxpYyBkb21pbmFudE1vZGU6IFRyYW5zcG9ydE1vZGUgPSAnd2Fnb24nO1xuICBwdWJsaWMgZ3JhaW5EZWxpdmVyZWQgPSAwO1xuICBwdWJsaWMgc3RvY2twaWxlID0gMjA7XG4gIHB1YmxpYyBzdG9ja3BpbGVDYXAgPSA4MDtcblxuICBwdWJsaWMgbGFrZVN0ZWFtYm9hdHMgPSAwO1xuICBwdWJsaWMgcml2ZXJTdGVhbWJvYXRzID0gMDtcbiAgcHVibGljIHJhaWxVbmxvY2tlZCA9IGZhbHNlO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG4gIHB1YmxpYyBzcGVlZDogMSB8IDIgPSAxO1xuICBwdWJsaWMgc2FuZGJveE1vZGUgPSBmYWxzZTtcblxuICBwdWJsaWMgaG92ZXJlZFRpbGU6IHsgY29sOiBudW1iZXI7IHJvdzogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGFjdGl2ZUNoaWNhZ29Sb3V0ZTogUm91dGVSZXN1bHQgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGFjdGl2ZUJ1ZmZhbG9Sb3V0ZTogUm91dGVSZXN1bHQgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGFjdGl2ZURldHJvaXRSb3V0ZTogUm91dGVSZXN1bHQgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIG5leHRWZWhpY2xlSWQgPSAxO1xuICBwcml2YXRlIG5leHRQb3BJZCA9IDE7XG4gIHByaXZhdGUgc3Bhd25UaW1lciA9IDA7XG4gIHByaXZhdGUgd2ludGVyU2FsZVRpbWVyID0gMDtcbiAgcHJpdmF0ZSBzYWJvdGV1clRpbWVyID0gMzQ7XG4gIHByaXZhdGUgd2ludGVyV2FybmVkID0gZmFsc2U7XG4gIHByaXZhdGUgdWlFbWl0VGltZXIgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5yZXNldCgndGl0bGUnKTtcbiAgfVxuXG4gIGdldCBzZWFzb24oKTogU2Vhc29uIHtcbiAgICByZXR1cm4gU0VBU09OU1t0aGlzLnNlYXNvbkluZGV4XTtcbiAgfVxuXG4gIGdldCBpc1dpbnRlcigpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5zZWFzb24gPT09ICdXaW50ZXInO1xuICB9XG5cbiAgcmVzZXQoaW5pdGlhbFNjcmVlbjogJ3RpdGxlJyB8ICdwbGF5aW5nJyA9ICdwbGF5aW5nJyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gaW5pdGlhbFNjcmVlbjtcbiAgICB0aGlzLnNlbGVjdGVkVG9vbCA9ICdjYW5hbCc7XG4gICAgdGhpcy50cmVhc3VyeSA9IFNUQVJUSU5HX1RSRUFTVVJZO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMueWVhciA9IDE4MjU7XG4gICAgdGhpcy5zZWFzb25JbmRleCA9IDA7XG4gICAgdGhpcy5zZWFzb25UaW1lciA9IDA7XG4gICAgdGhpcy5ncmFpbkRlbGl2ZXJlZCA9IDA7XG4gICAgdGhpcy5zdG9ja3BpbGUgPSAyNDtcbiAgICB0aGlzLmxha2VTdGVhbWJvYXRzID0gMDtcbiAgICB0aGlzLnJpdmVyU3RlYW1ib2F0cyA9IDA7XG4gICAgdGhpcy5yYWlsVW5sb2NrZWQgPSBmYWxzZTtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3BlZWQgPSAxO1xuICAgIHRoaXMuc2FuZGJveE1vZGUgPSBmYWxzZTtcbiAgICB0aGlzLnZlaGljbGVzID0gW107XG4gICAgdGhpcy50ZWxlZ3JhcGhzID0gW107XG4gICAgdGhpcy5wb3BzID0gW107XG4gICAgdGhpcy5zcGF3blRpbWVyID0gMS4yO1xuICAgIHRoaXMud2ludGVyU2FsZVRpbWVyID0gMDtcbiAgICB0aGlzLnNhYm90ZXVyVGltZXIgPSAzNjtcbiAgICB0aGlzLndpbnRlcldhcm5lZCA9IGZhbHNlO1xuXG4gICAgdGhpcy5odWJzID0gY3JlYXRlSW5pdGlhbEh1YnMoKTtcbiAgICB0aGlzLmdyaWQgPSBbXTtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBjb25zdCByb3c6IEdyaWRUaWxlW10gPSBbXTtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdGVycmFpbiA9IGdldFRlcnJhaW5UeXBlKGMsIHIpO1xuICAgICAgICBjb25zdCBlbGV2YXRpb24gPSBnZXRDb2x1bW5FbGV2YXRpb24oYyk7XG4gICAgICAgIGNvbnN0IGh1YiA9IHRoaXMuaHVicy5maW5kKChoKSA9PiBoLmNvbCA9PT0gYyAmJiBoLnJvdyA9PT0gcikgPz8gbnVsbDtcbiAgICAgICAgcm93LnB1c2goe1xuICAgICAgICAgIGNvbDogYyxcbiAgICAgICAgICByb3c6IHIsXG4gICAgICAgICAgdGVycmFpbixcbiAgICAgICAgICBlbGV2YXRpb24sXG4gICAgICAgICAgaXNTdGVwQm9yZGVyOiBpc0VzY2FycG1lbnRDb2woYykgJiYgdGVycmFpbiA9PT0gJ2xhbmQnLFxuICAgICAgICAgIGhhc1R1cm5waWtlOiBpc0luaXRpYWxUdXJucGlrZShjLCByKSxcbiAgICAgICAgICBoYXNDYW5hbDogZmFsc2UsXG4gICAgICAgICAgaGFzTG9jazogZmFsc2UsXG4gICAgICAgICAgbG9ja0RhbWFnZWQ6IGZhbHNlLFxuICAgICAgICAgIGxvY2tHYXRlT3BlbjogMCxcbiAgICAgICAgICBoYXNSYWlsOiBmYWxzZSxcbiAgICAgICAgICBodWJJZDogaHViID8gaHViLmlkIDogbnVsbCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICB0aGlzLmdyaWQucHVzaChyb3cpO1xuICAgIH1cblxuICAgIHRoaXMucmVjb21wdXRlU3RvY2twaWxlQ2FwKCk7XG4gICAgdGhpcy5yZWNvbXB1dGVSb3V0ZXMoKTtcbiAgICAvLyBTcGF3biAyIGluaXRpYWwgd2Fnb25zIHNvIHRoZSBtYXAgaXMgaW1tZWRpYXRlbHkgYWxpdmUgb24gdGl0bGUgc2NyZWVuIVxuICAgIHRoaXMuc3Bhd25GcmVpZ2h0VmVoaWNsZSgnY2hpY2FnbycpO1xuICAgIHRoaXMuc3Bhd25GcmVpZ2h0VmVoaWNsZSgnYnVmZmFsbycpO1xuICAgIHRoaXMuZW1pdCgnZ3JpZENoYW5nZWQnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICBzb3VuZC5pbml0QW5kVW5sb2NrKCk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1N1cnZleSBiZWd1biEgRGlnIGNhbmFscyBmcm9tIEJ1ZmZhbG8gdG8gQWxiYW55IGFuZCBwbGFjZSBMb2NrcyBvbiBkYXNoZWQgc3RlcHMuJyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgfVxuICB9XG5cbiAgY29udGludWVTYW5kYm94KCk6IHZvaWQge1xuICAgIHRoaXMuc2FuZGJveE1vZGUgPSB0cnVlO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsICdTYW5kYm94IG1vZGUgYWN0aXZlIFx1MjAxNCBleHBhbmQgeW91ciByYWlsICYgc3RlYW0gbmV0d29yayBhY3Jvc3MgdGhlIGNvbnRpbmVudCEnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBzZXRUb29sKHRvb2w6IFRvb2xJZCk6IHZvaWQge1xuICAgIGlmICh0b29sID09PSAncmFpbCcgJiYgIXRoaXMucmFpbFVubG9ja2VkKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1JhaWxyb2FkIHVubG9ja3Mgb25jZSBmcmVpZ2h0IGRyb3BzIFx1MjI2NCAkMzUvdG9uIG9yIGJ5IDE4MjchJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc2VsZWN0ZWRUb29sID0gdG9vbDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICB0b2dnbGVQYXVzZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMucGF1c2VkID0gIXRoaXMucGF1c2VkO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHRvZ2dsZVNwZWVkKCk6IHZvaWQge1xuICAgIHRoaXMuc3BlZWQgPSB0aGlzLnNwZWVkID09PSAxID8gMiA6IDE7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgZ2V0RGFtYWdlZExvY2soKTogR3JpZFRpbGUgfCBudWxsIHtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGlmICh0aGlzLmdyaWRbcl1bY10uaGFzTG9jayAmJiB0aGlzLmdyaWRbcl1bY10ubG9ja0RhbWFnZWQpIHtcbiAgICAgICAgICByZXR1cm4gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgZ2V0UmVwYWlyQ29zdCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLnRlbGVncmFwaHMubGVuZ3RoID49IDIgPyBNYXRoLnJvdW5kKFJFUEFJUl9DT1NUX0JBU0UgKiAwLjUpIDogUkVQQUlSX0NPU1RfQkFTRTtcbiAgfVxuXG4gIHJlcGFpckRhbWFnZWRMb2NrKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGxvY2sgPSB0aGlzLmdldERhbWFnZWRMb2NrKCk7XG4gICAgaWYgKCFsb2NrKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IHRoaXMuZ2V0UmVwYWlyQ29zdCgpO1xuICAgIGlmICh0aGlzLnRyZWFzdXJ5IDwgY29zdCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICQke2Nvc3R9IHRvIGRpc3BhdGNoIGxvY2sgcmVwYWlyIGNyZXcuYCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMudHJlYXN1cnkgLT0gY29zdDtcbiAgICBsb2NrLmxvY2tEYW1hZ2VkID0gZmFsc2U7XG4gICAgc291bmQucGxheSgncmVwYWlyJyk7XG4gICAgdGhpcy5hZGRQb3AobG9jay5jb2wsIGxvY2sucm93LCAnTG9jayBSZXBhaXJlZCEnLCAnIzJFNkIzRScpO1xuICAgIHRoaXMucmVjb21wdXRlUm91dGVzKCk7XG4gICAgdGhpcy5lbWl0KCdncmlkQ2hhbmdlZCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGNsaWNrVGlsZShjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAoY29sIDwgMCB8fCBjb2wgPj0gR1JJRF9DT0xTIHx8IHJvdyA8IDAgfHwgcm93ID49IEdSSURfUk9XUykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHRpbGUgPSB0aGlzLmdyaWRbcm93XVtjb2xdO1xuXG4gICAgLy8gQ2xpY2tpbmcgYSBkYW1hZ2VkIGxvY2sgd2l0aCBBTlkgdG9vbCBpbW1lZGlhdGVseSByZXBhaXJzIGl0IGZvciBjb252ZW5pZW5jZSFcbiAgICBpZiAodGlsZS5oYXNMb2NrICYmIHRpbGUubG9ja0RhbWFnZWQpIHtcbiAgICAgIHJldHVybiB0aGlzLnJlcGFpckRhbWFnZWRMb2NrKCk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IHRvb2wgPSB0aGlzLnNlbGVjdGVkVG9vbDtcbiAgICBjb25zdCBjb3N0ID0gVE9PTF9DT1NUU1t0b29sXTtcblxuICAgIGlmICh0b29sID09PSAnaW5zcGVjdCcpIHtcbiAgICAgIGNvbnN0IGh1YiA9IHRpbGUuaHViSWQgPyB0aGlzLmh1YnMuZmluZCgoaCkgPT4gaC5pZCA9PT0gdGlsZS5odWJJZCkgOiBudWxsO1xuICAgICAgaWYgKGh1Yikge1xuICAgICAgICB0aGlzLmVtaXQoXG4gICAgICAgICAgJ3RvYXN0JyxcbiAgICAgICAgICBgJHtodWIubmFtZX0gKFRpZXIgJHtodWIudGllcn0pOiBQb3AgJHtodWIucG9wdWxhdGlvbi50b0xvY2FsZVN0cmluZygpfSwgUmF0ZSAkJHtodWIuYmVzdENvc3RUb05ZfS90LCBXYXJlaG91c2VzICR7aHViLndhcmVob3VzZXN9YFxuICAgICAgICApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAgICd0b2FzdCcsXG4gICAgICAgICAgYFRpbGUgKCR7Y29sfSwke3Jvd30pIFx1MjAxNCBFbGV2IFRpZXIgJHt0aWxlLmVsZXZhdGlvbn0ke3RpbGUuaXNTdGVwQm9yZGVyID8gJyAoRXNjYXJwbWVudCBTdGVwIFx1MjAxNCBuZWVkcyBDYW5hbCBMb2NrKScgOiAnJ31gXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAodG9vbCA9PT0gJ2NhbmFsJykge1xuICAgICAgaWYgKHRpbGUudGVycmFpbiAhPT0gJ2xhbmQnIHx8IHRpbGUuaHViSWQgIT09IG51bGwpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdDYW5hbHMgY2FuIG9ubHkgYmUgZHVnIG9uIGxhbmQgdGlsZXMgYmV0d2VlbiBodWJzLicpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAodGlsZS5oYXNDYW5hbCB8fCB0aWxlLmhhc0xvY2spIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdDYW5hbCBhbHJlYWR5IGR1ZyBoZXJlLicpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy50cmVhc3VyeSA8IGNvc3QpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBJbnN1ZmZpY2llbnQgdHJlYXN1cnkgKG5lZWQgJCR7Y29zdH0pLmApO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgICB0aWxlLmhhc0NhbmFsID0gdHJ1ZTtcbiAgICAgIHNvdW5kLnBsYXkoJ2RpZycpO1xuICAgICAgdGhpcy5hZGRQb3AoY29sLCByb3csIGAtJCR7Y29zdH1gLCAnIzVDNEIzQicpO1xuICAgICAgaWYgKHRpbGUuaXNTdGVwQm9yZGVyKSB7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnRWxldmF0aW9uIHN0ZXAhIFVwZ3JhZGUgdGhpcyB0aWxlIHdpdGggYSBDYW5hbCBMb2NrICgkMjYwKSBzbyBiYXJnZXMgY2FuIGRlc2NlbmQuJyk7XG4gICAgICB9XG4gICAgICB0aGlzLnJlY29tcHV0ZVJvdXRlcygpO1xuICAgICAgdGhpcy5lbWl0KCdncmlkQ2hhbmdlZCcpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRvb2wgPT09ICdsb2NrJykge1xuICAgICAgaWYgKHRpbGUudGVycmFpbiAhPT0gJ2xhbmQnIHx8IHRpbGUuaHViSWQgIT09IG51bGwpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdQbGFjZSBDYW5hbCBMb2NrcyBvbiBsYW5kIHRpbGVzIGFsb25nIGRhc2hlZCBlbGV2YXRpb24gc3RlcHMuJyk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aWxlLmhhc0xvY2spIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdTdGVwcGVkIHdvb2RlbiBsb2NrIGFscmVhZHkgYnVpbHQgaGVyZS4nKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKCF0aWxlLmlzU3RlcEJvcmRlcikge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0xvY2tzIGJlbG9uZyBvbiBkYXNoZWQgZXNjYXJwbWVudCBzdGVwcyAoY29sdW1ucyA2LCAxMCwgb3IgMTMpLicpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBjb25zdCBkaXNjb3VudCA9IHRpbGUuaGFzQ2FuYWwgPyA4MCA6IDA7XG4gICAgICBjb25zdCBmaW5hbENvc3QgPSBjb3N0IC0gZGlzY291bnQ7XG4gICAgICBpZiAodGhpcy50cmVhc3VyeSA8IGZpbmFsQ29zdCkge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYEluc3VmZmljaWVudCB0cmVhc3VyeSAobmVlZCAkJHtmaW5hbENvc3R9KS5gKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy50cmVhc3VyeSAtPSBmaW5hbENvc3Q7XG4gICAgICB0aWxlLmhhc0NhbmFsID0gdHJ1ZTtcbiAgICAgIHRpbGUuaGFzTG9jayA9IHRydWU7XG4gICAgICB0aWxlLmxvY2tEYW1hZ2VkID0gZmFsc2U7XG4gICAgICBzb3VuZC5wbGF5KCdsb2NrJyk7XG4gICAgICB0aGlzLmFkZFBvcChjb2wsIHJvdywgJ0xvY2sgQnVpbHQhJywgJyMyRTZCM0UnKTtcbiAgICAgIHRoaXMucmVjb21wdXRlUm91dGVzKCk7XG4gICAgICB0aGlzLmVtaXQoJ2dyaWRDaGFuZ2VkJyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAodG9vbCA9PT0gJ3N0ZWFtYm9hdCcpIHtcbiAgICAgIGlmICh0aWxlLnRlcnJhaW4gIT09ICdsYWtlJyAmJiB0aWxlLnRlcnJhaW4gIT09ICdyaXZlcicpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdDbGljayBMYWtlIEVyaWUgKHdlc3QpIG9yIHRoZSBIdWRzb24gUml2ZXIgKGVhc3QpIHRvIGRlcGxveSBhIFN0ZWFtYm9hdCBmbGVldC4nKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgY29uc3QgaXNSaXZlciA9IHRpbGUudGVycmFpbiA9PT0gJ3JpdmVyJztcbiAgICAgIGlmIChpc1JpdmVyICYmIHRoaXMucml2ZXJTdGVhbWJvYXRzID49IDIpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdIdWRzb24gUml2ZXIgYWxyZWFkeSBoYXMgbWF4aW11bSBTdGVhbWJvYXQgZmxlZXRzICgyKS4nKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKCFpc1JpdmVyICYmIHRoaXMubGFrZVN0ZWFtYm9hdHMgPj0gMikge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0dyZWF0IExha2VzIGFscmVhZHkgaGF2ZSBtYXhpbXVtIFN0ZWFtYm9hdCBmbGVldHMgKDIpLicpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy50cmVhc3VyeSA8IGNvc3QpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBJbnN1ZmZpY2llbnQgdHJlYXN1cnkgKG5lZWQgJCR7Y29zdH0pLmApO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgICBpZiAoaXNSaXZlcikge1xuICAgICAgICB0aGlzLnJpdmVyU3RlYW1ib2F0cysrO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0h1ZHNvbiBSaXZlciBTdGVhbWJvYXQgZmxlZXQgbGF1bmNoZWQhIEZhc3QgJDgvdCByaXZlciB0cmFuc2l0IGFjdGl2ZS4nKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMubGFrZVN0ZWFtYm9hdHMrKztcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdMYWtlIEVyaWUgU3RlYW1ib2F0IGZsZWV0IGxhdW5jaGVkISBDaGljYWdvICYgRGV0cm9pdCBsaW5rIHRvIEJ1ZmZhbG8gYXQgJDgvdC4nKTtcbiAgICAgIH1cbiAgICAgIHNvdW5kLnBsYXkoJ3N0ZWFtYm9hdCcpO1xuICAgICAgdGhpcy5hZGRQb3AoY29sLCByb3csICdTdGVhbWJvYXQhJywgJyM0QTZCODInKTtcbiAgICAgIHRoaXMucmVjb21wdXRlUm91dGVzKCk7XG4gICAgICB0aGlzLnNwYXduRnJlaWdodFZlaGljbGUoaXNSaXZlciA/ICdhbGJhbnknIDogJ2NoaWNhZ28nKTtcbiAgICAgIHRoaXMuZW1pdCgnZ3JpZENoYW5nZWQnKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmICh0b29sID09PSAnd2FyZWhvdXNlJykge1xuICAgICAgLy8gRmluZCBodWIgb24gdGlsZSBvciBhZGphY2VudCAoTWFuaGF0dGFuIGRpc3RhbmNlIDw9IDEpXG4gICAgICBjb25zdCBodWIgPSB0aGlzLmh1YnMuZmluZChcbiAgICAgICAgKGgpID0+IE1hdGguYWJzKGguY29sIC0gY29sKSArIE1hdGguYWJzKGgucm93IC0gcm93KSA8PSAxXG4gICAgICApO1xuICAgICAgaWYgKCFodWIpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdCdWlsZCBTdG9uZSBXYXJlaG91c2VzIG9uIG9yIGJlc2lkZSBhIGh1YiBjaXR5LicpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAoaHViLndhcmVob3VzZXMgPj0gMykge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7aHViLm5hbWV9IGFscmVhZHkgaGFzIG1heGltdW0gc3RvbmUgd2FyZWhvdXNlcyAoMykuYCk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnRyZWFzdXJ5IDwgY29zdCkge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYEluc3VmZmljaWVudCB0cmVhc3VyeSAobmVlZCAkJHtjb3N0fSkuYCk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHRoaXMudHJlYXN1cnkgLT0gY29zdDtcbiAgICAgIGh1Yi53YXJlaG91c2VzKys7XG4gICAgICB0aGlzLnJlY29tcHV0ZVN0b2NrcGlsZUNhcCgpO1xuICAgICAgc291bmQucGxheSgncmVwYWlyJyk7XG4gICAgICB0aGlzLmFkZFBvcChodWIuY29sLCBodWIucm93LCAnKzEyMHQgU3RvcmFnZScsICcjOUI2NTFEJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYFN0b25lIFdhcmVob3VzZSBidWlsdCBpbiAke2h1Yi5uYW1lfSEgV2ludGVyIHN0b2NrcGlsZSBjYXAgbm93ICR7dGhpcy5zdG9ja3BpbGVDYXB9dC5gKTtcbiAgICAgIHRoaXMuZW1pdCgnZ3JpZENoYW5nZWQnKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmICh0b29sID09PSAndGVsZWdyYXBoJykge1xuICAgICAgLy8gRmluZCBuZWFyZXN0IGh1YiB3aXRoaW4gZGlzdGFuY2UgMVxuICAgICAgY29uc3QgaHViID0gdGhpcy5odWJzLmZpbmQoXG4gICAgICAgIChoKSA9PiBNYXRoLmFicyhoLmNvbCAtIGNvbCkgKyBNYXRoLmFicyhoLnJvdyAtIHJvdykgPD0gMSAmJiBURUxFR1JBUEhfTkVYVFtoLmlkXSAhPT0gbnVsbFxuICAgICAgKTtcbiAgICAgIGlmICghaHViKSB7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnQ2xpY2sgYW4gaW5sYW5kIGh1YiAoQ2hpY2FnbywgRGV0cm9pdCwgQnVmZmFsbywgU3lyYWN1c2UsIG9yIEFsYmFueSkgdG8gc3RyaW5nIFRlbGVncmFwaCBlYXN0LicpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAoaHViLnRlbGVncmFwaEVhc3QpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2h1Yi5uYW1lfSBhbHJlYWR5IHdpcmVkIHdpdGggTW9yc2UgdGVsZWdyYXBoIGVhc3QuYCk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnRyZWFzdXJ5IDwgY29zdCkge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYEluc3VmZmljaWVudCB0cmVhc3VyeSAobmVlZCAkJHtjb3N0fSkuYCk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHRhcmdldElkID0gVEVMRUdSQVBIX05FWFRbaHViLmlkXSE7XG4gICAgICBjb25zdCB0YXJnZXRIdWIgPSB0aGlzLmh1YnMuZmluZCgoaCkgPT4gaC5pZCA9PT0gdGFyZ2V0SWQpITtcbiAgICAgIHRoaXMudHJlYXN1cnkgLT0gY29zdDtcbiAgICAgIGh1Yi50ZWxlZ3JhcGhFYXN0ID0gdHJ1ZTtcbiAgICAgIHRoaXMudGVsZWdyYXBocy5wdXNoKHtcbiAgICAgICAgZnJvbUh1YklkOiBodWIuaWQsXG4gICAgICAgIHRvSHViSWQ6IHRhcmdldEh1Yi5pZCxcbiAgICAgICAgemFwVGltZXI6IDAuNCxcbiAgICAgICAgemFwUHJvZ3Jlc3M6IDAsXG4gICAgICB9KTtcbiAgICAgIHNvdW5kLnBsYXkoJ3RlbGVncmFwaCcpO1xuICAgICAgdGhpcy5hZGRQb3AoaHViLmNvbCwgaHViLnJvdywgJ01vcnNlIExpbmUhJywgJyNDODhBMzYnKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgVGVsZWdyYXBoIHN0cnVuZzogJHtodWIubmFtZX0gXHUyMTkyICR7dGFyZ2V0SHViLm5hbWV9ISBNYXJrZXQgaW50ZWxsaWdlbmNlICYgYWxlcnRzIGJvb3N0ZWQuYCk7XG4gICAgICB0aGlzLmVtaXQoJ2dyaWRDaGFuZ2VkJyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAodG9vbCA9PT0gJ3JhaWwnKSB7XG4gICAgICBpZiAoIXRoaXMucmFpbFVubG9ja2VkKSB7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnUmFpbHJvYWQgdW5sb2NrcyBvbmNlIGZyZWlnaHQgcmF0ZSBkcm9wcyBcdTIyNjQgJDM1L3Qgb3IgaW4gWWVhciAxODI3LicpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAodGlsZS50ZXJyYWluICE9PSAnbGFuZCcgfHwgdGlsZS5odWJJZCAhPT0gbnVsbCkge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0xheSBSYWlscm9hZCB0cmFja3Mgb24gbGFuZCB0aWxlcy4nKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKHRpbGUuaGFzUmFpbCkge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1JhaWxyb2FkIGFscmVhZHkgbGFpZCBoZXJlLicpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy50cmVhc3VyeSA8IGNvc3QpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBJbnN1ZmZpY2llbnQgdHJlYXN1cnkgKG5lZWQgJCR7Y29zdH0pLmApO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgICB0aWxlLmhhc1JhaWwgPSB0cnVlO1xuICAgICAgc291bmQucGxheSgnc3RlYW1ib2F0JywgeyB2b2x1bWU6IDAuNSB9KTtcbiAgICAgIHRoaXMuYWRkUG9wKGNvbCwgcm93LCAnUmFpbCBMYWlkIScsICcjMkIyMTE4Jyk7XG4gICAgICB0aGlzLnJlY29tcHV0ZVJvdXRlcygpO1xuICAgICAgdGhpcy5lbWl0KCdncmlkQ2hhbmdlZCcpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcmVjb21wdXRlU3RvY2twaWxlQ2FwKCk6IHZvaWQge1xuICAgIGNvbnN0IHRvdGFsV2ggPSB0aGlzLmh1YnMucmVkdWNlKChzdW0sIGgpID0+IHN1bSArIGgud2FyZWhvdXNlcywgMCk7XG4gICAgdGhpcy5zdG9ja3BpbGVDYXAgPSA0MCArIHRvdGFsV2ggKiAxMjA7XG4gICAgaWYgKHRoaXMuc3RvY2twaWxlID4gdGhpcy5zdG9ja3BpbGVDYXApIHtcbiAgICAgIHRoaXMuc3RvY2twaWxlID0gdGhpcy5zdG9ja3BpbGVDYXA7XG4gICAgfVxuICB9XG5cbiAgcmVjb21wdXRlUm91dGVzKCk6IHZvaWQge1xuICAgIGNvbnN0IG55ID0gdGhpcy5odWJzLmZpbmQoKGgpID0+IGguaWQgPT09ICduZXd5b3JrJykhO1xuICAgIGNvbnN0IHdpbnRlciA9IHRoaXMuaXNXaW50ZXI7XG5cbiAgICBmb3IgKGNvbnN0IGh1YiBvZiB0aGlzLmh1YnMpIHtcbiAgICAgIGlmIChodWIuaWQgPT09ICduZXd5b3JrJykge1xuICAgICAgICBodWIuYmVzdENvc3RUb05ZID0gMDtcbiAgICAgICAgaHViLmJlc3REYXlzVG9OWSA9IDA7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgcmVzID0gZmluZEJlc3RGcmVpZ2h0Um91dGUoXG4gICAgICAgIHRoaXMuZ3JpZCxcbiAgICAgICAgaHViLmNvbCxcbiAgICAgICAgaHViLnJvdyxcbiAgICAgICAgbnkuY29sLFxuICAgICAgICBueS5yb3csXG4gICAgICAgIHRoaXMubGFrZVN0ZWFtYm9hdHMsXG4gICAgICAgIHRoaXMucml2ZXJTdGVhbWJvYXRzLFxuICAgICAgICB3aW50ZXJcbiAgICAgICk7XG4gICAgICBodWIuYmVzdENvc3RUb05ZID0gcmVzLmNvc3RQZXJUb247XG4gICAgICBodWIuYmVzdERheXNUb05ZID0gcmVzLnRyYW5zaXREYXlzO1xuXG4gICAgICBpZiAoaHViLmlkID09PSAnY2hpY2FnbycpIHRoaXMuYWN0aXZlQ2hpY2Fnb1JvdXRlID0gcmVzO1xuICAgICAgaWYgKGh1Yi5pZCA9PT0gJ2J1ZmZhbG8nKSB0aGlzLmFjdGl2ZUJ1ZmZhbG9Sb3V0ZSA9IHJlcztcbiAgICAgIGlmIChodWIuaWQgPT09ICdkZXRyb2l0JykgdGhpcy5hY3RpdmVEZXRyb2l0Um91dGUgPSByZXM7XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIGNvcnJpZG9yIHJhdGUgcmVmbGVjdHMgQ2hpY2FnbyAtPiBOWSAob3Igbm9uLXdpbnRlciBzdHJ1Y3R1cmFsIHJhdGUgd2hlbiBjaGVja2luZyBwcm9ncmVzcylcbiAgICBjb25zdCBjaGljYWdvUm91dGUgPSBmaW5kQmVzdEZyZWlnaHRSb3V0ZShcbiAgICAgIHRoaXMuZ3JpZCxcbiAgICAgIDEsXG4gICAgICA0LFxuICAgICAgbnkuY29sLFxuICAgICAgbnkucm93LFxuICAgICAgdGhpcy5sYWtlU3RlYW1ib2F0cyxcbiAgICAgIHRoaXMucml2ZXJTdGVhbWJvYXRzLFxuICAgICAgZmFsc2VcbiAgICApO1xuICAgIHRoaXMuYWN0aXZlUmF0ZVBlclRvbiA9IGNoaWNhZ29Sb3V0ZS5jb3N0UGVyVG9uO1xuICAgIHRoaXMuYWN0aXZlVHJhbnNpdERheXMgPSBjaGljYWdvUm91dGUudHJhbnNpdERheXM7XG4gICAgdGhpcy5kb21pbmFudE1vZGUgPSBjaGljYWdvUm91dGUuZG9taW5hbnRNb2RlO1xuXG4gICAgLy8gVW5sb2NrIFJhaWxyb2FkIHdoZW4gZnJlaWdodCBkcm9wcyA8PSAkMzUvdCBvciBZZWFyID49IDE4MjdcbiAgICBpZiAoIXRoaXMucmFpbFVubG9ja2VkICYmICh0aGlzLmFjdGl2ZVJhdGVQZXJUb24gPD0gMzUgfHwgdGhpcy55ZWFyID49IDE4MjcpKSB7XG4gICAgICB0aGlzLnJhaWxVbmxvY2tlZCA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0lyb24gSG9yc2UgVW5sb2NrZWQhIFlvdSBjYW4gbm93IGJ1aWxkIGFsbC13ZWF0aGVyIFJhaWxyb2FkIHRyYWNrcyAoJDQ1MCkuJyk7XG4gICAgICBzb3VuZC5wbGF5KCdib29tJywgeyB2b2x1bWU6IDAuNTUgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZyZWlnaHRWZWhpY2xlKG9yaWdpbklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy52ZWhpY2xlcy5sZW5ndGggPj0gMTQpIHJldHVybjtcbiAgICBjb25zdCBueSA9IHRoaXMuaHVicy5maW5kKChoKSA9PiBoLmlkID09PSAnbmV3eW9yaycpITtcbiAgICBjb25zdCBvcmlnaW4gPSB0aGlzLmh1YnMuZmluZCgoaCkgPT4gaC5pZCA9PT0gb3JpZ2luSWQpO1xuICAgIGlmICghb3JpZ2luKSByZXR1cm47XG5cbiAgICBjb25zdCByb3V0ZSA9IGZpbmRCZXN0RnJlaWdodFJvdXRlKFxuICAgICAgdGhpcy5ncmlkLFxuICAgICAgb3JpZ2luLmNvbCxcbiAgICAgIG9yaWdpbi5yb3csXG4gICAgICBueS5jb2wsXG4gICAgICBueS5yb3csXG4gICAgICB0aGlzLmxha2VTdGVhbWJvYXRzLFxuICAgICAgdGhpcy5yaXZlclN0ZWFtYm9hdHMsXG4gICAgICB0aGlzLmlzV2ludGVyXG4gICAgKTtcbiAgICBpZiAoIXJvdXRlLmZvdW5kIHx8IHJvdXRlLnBhdGgubGVuZ3RoIDwgMikgcmV0dXJuO1xuXG4gICAgY29uc3QgZmlyc3RNb2RlID0gcm91dGUucGF0aFsxXS5tb2RlO1xuICAgIC8vIEhpZ2hlciBjYXJnbyB2b2x1bWUgd2hlbiBmcmVpZ2h0IGNvc3RzIGRyb3AhXG4gICAgY29uc3Qgdm9sdW1lU2NhbGUgPSBNYXRoLm1heCgxLCBNYXRoLm1pbig1LCBNYXRoLnJvdW5kKDEwMCAvIE1hdGgubWF4KDEwLCByb3V0ZS5jb3N0UGVyVG9uKSkpKTtcbiAgICBjb25zdCBjYXJnb1RvbnMgPSA4ICsgdm9sdW1lU2NhbGUgKiA1O1xuXG4gICAgdGhpcy52ZWhpY2xlcy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRWZWhpY2xlSWQrKyxcbiAgICAgIG1vZGU6IGZpcnN0TW9kZSxcbiAgICAgIG9yaWdpbkh1YklkOiBvcmlnaW4uaWQsXG4gICAgICBwYXRoOiByb3V0ZS5wYXRoLFxuICAgICAgc3RlcEluZGV4OiAwLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICBsb2NrV2FpdFRpbWVyOiAwLFxuICAgICAgY2FyZ29Ub25zLFxuICAgICAgcmF0ZVBlclRvbjogcm91dGUuY29zdFBlclRvbixcbiAgICAgIHg6IG9yaWdpbi5jb2wsXG4gICAgICB5OiBvcmlnaW4ucm93LFxuICAgICAgYW5nbGU6IDAsXG4gICAgICBmcm96ZW46IGZhbHNlLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRQb3AoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnBvcHMucHVzaCh7XG4gICAgICBpZDogdGhpcy5uZXh0UG9wSWQrKyxcbiAgICAgIGNvbCxcbiAgICAgIHJvdyxcbiAgICAgIHRleHQsXG4gICAgICBjb2xvcixcbiAgICAgIGFnZTogMCxcbiAgICAgIGR1cmF0aW9uOiAxLjQsXG4gICAgfSk7XG4gIH1cblxuICBzdGVwKHJhd0R0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMSwgcmF3RHQpICogKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgPyB0aGlzLnNwZWVkIDogMSk7XG5cbiAgICAvLyBBbmltYXRlIHRlbGVncmFwaCB6YXBzICYgbG9jayBnYXRlcyBldmVuIG9uIHRpdGxlIHNjcmVlblxuICAgIGZvciAoY29uc3QgbGluayBvZiB0aGlzLnRlbGVncmFwaHMpIHtcbiAgICAgIGxpbmsuemFwVGltZXIgLT0gZHQ7XG4gICAgICBpZiAobGluay56YXBUaW1lciA8PSAwKSB7XG4gICAgICAgIGxpbmsuemFwUHJvZ3Jlc3MgKz0gZHQgKiAxLjQ7XG4gICAgICAgIGlmIChsaW5rLnphcFByb2dyZXNzID49IDEpIHtcbiAgICAgICAgICBsaW5rLnphcFByb2dyZXNzID0gMDtcbiAgICAgICAgICBsaW5rLnphcFRpbWVyID0gMS42ICsgTWF0aC5yYW5kb20oKSAqIDEuODtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFuaW1hdGUgZmxvYXRpbmcgcG9wc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnBvcHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIHRoaXMucG9wc1tpXS5hZ2UgKz0gZHQ7XG4gICAgICBpZiAodGhpcy5wb3BzW2ldLmFnZSA+PSB0aGlzLnBvcHNbaV0uZHVyYXRpb24pIHtcbiAgICAgICAgdGhpcy5wb3BzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSZWxheCBsb2NrIGdhdGVzIHRvd2FyZCBjbG9zZWQgd2hlbiBubyBiYXJnZSBpcyB3YWl0aW5nXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICBpZiAodC5oYXNMb2NrICYmIHQubG9ja0dhdGVPcGVuID4gMCkge1xuICAgICAgICAgIHQubG9ja0dhdGVPcGVuID0gTWF0aC5tYXgoMCwgdC5sb2NrR2F0ZU9wZW4gLSBkdCAqIDEuMSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIC8vIE9uIHRpdGxlIHNjcmVlbiwganVzdCBrZWVwIGFtYmllbnQgd2Fnb25zIG1vdmluZyBzbG93bHlcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMudXBkYXRlVmVoaWNsZXMoZHQgKiAwLjYsIHRydWUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICAvLyAxLiBTZWFzb25hbCBDbG9ja1xuICAgIHRoaXMuc2Vhc29uVGltZXIgKz0gZHQ7XG4gICAgaWYgKCF0aGlzLndpbnRlcldhcm5lZCAmJiB0aGlzLnNlYXNvbiA9PT0gJ0ZhbGwnICYmIHRoaXMuc2Vhc29uVGltZXIgPj0gKHRoaXMudGVsZWdyYXBocy5sZW5ndGggPiAwID8gOCA6IDEzKSkge1xuICAgICAgdGhpcy53aW50ZXJXYXJuZWQgPSB0cnVlO1xuICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAndG9hc3QnLFxuICAgICAgICB0aGlzLnRlbGVncmFwaHMubGVuZ3RoID4gMFxuICAgICAgICAgID8gJ1RlbGVncmFwaCBEaXNwYXRjaDogV2ludGVyIGZyZWV6ZSBhcHByb2FjaGluZyEgU3RvY2twaWxlIGdyYWluIGluIFN0b25lIFdhcmVob3VzZXMuJ1xuICAgICAgICAgIDogJ1dpbnRlciBmcm9zdCBhcHByb2FjaGluZyBzb29uIFx1MjAxNCB3YXRlcndheXMgd2lsbCBmcmVlemUhJ1xuICAgICAgKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zZWFzb25UaW1lciA+PSBTRUFTT05fRFVSQVRJT05fU0VDKSB7XG4gICAgICB0aGlzLnNlYXNvblRpbWVyIC09IFNFQVNPTl9EVVJBVElPTl9TRUM7XG4gICAgICB0aGlzLnNlYXNvbkluZGV4ID0gKHRoaXMuc2Vhc29uSW5kZXggKyAxKSAlIFNFQVNPTlMubGVuZ3RoO1xuICAgICAgaWYgKHRoaXMuc2Vhc29uSW5kZXggPT09IDApIHtcbiAgICAgICAgdGhpcy55ZWFyKys7XG4gICAgICAgIHRoaXMud2ludGVyV2FybmVkID0gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLnJlY29tcHV0ZVJvdXRlcygpO1xuICAgICAgaWYgKHRoaXMuaXNXaW50ZXIpIHtcbiAgICAgICAgc291bmQucGxheSgnYWxlcnQnLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBXaW50ZXIgJHt0aGlzLnllYXJ9OiBDYW5hbHMgJiBsYWtlcyBmcm96ZW4hIFNlbGxpbmcgc3RvY2twaWxlZCBncmFpbiAoKzM1JSB3aW50ZXIgcHJpY2UpLmApO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnNlYXNvbiA9PT0gJ1NwcmluZycpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBTcHJpbmcgJHt0aGlzLnllYXJ9OiBJY2UgbWVsdHMhIENhbmFsIGJhcmdlcyAmIHN0ZWFtYm9hdHMgcmVzdW1lIGZ1bGwgdHJhZmZpYy5gKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZW1pdCgnZ3JpZENoYW5nZWQnKTtcbiAgICB9XG5cbiAgICAvLyAyLiBXaW50ZXIgV2FyZWhvdXNlIFN0b2NrcGlsZSBTYWxlc1xuICAgIGlmICh0aGlzLmlzV2ludGVyICYmIHRoaXMuc3RvY2twaWxlID4gMCkge1xuICAgICAgdGhpcy53aW50ZXJTYWxlVGltZXIgKz0gZHQ7XG4gICAgICBpZiAodGhpcy53aW50ZXJTYWxlVGltZXIgPj0gMi4yKSB7XG4gICAgICAgIHRoaXMud2ludGVyU2FsZVRpbWVyID0gMDtcbiAgICAgICAgY29uc3Qgc29sZCA9IE1hdGgubWluKHRoaXMuc3RvY2twaWxlLCAxNik7XG4gICAgICAgIHRoaXMuc3RvY2twaWxlIC09IHNvbGQ7XG4gICAgICAgIGNvbnN0IHRlbGVncmFwaEJvbnVzID0gMSArIHRoaXMudGVsZWdyYXBocy5sZW5ndGggKiAwLjA2O1xuICAgICAgICBjb25zdCByZXZlbnVlID0gTWF0aC5yb3VuZChzb2xkICogNy41ICogMS4zNSAqIHRlbGVncmFwaEJvbnVzKTtcbiAgICAgICAgdGhpcy50cmVhc3VyeSArPSByZXZlbnVlO1xuICAgICAgICB0aGlzLmdyYWluRGVsaXZlcmVkICs9IHNvbGQ7XG4gICAgICAgIHRoaXMuc2NvcmUgKz0gcmV2ZW51ZTtcbiAgICAgICAgc291bmQucGxheSgnY29pbicsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgICAgICB0aGlzLmFkZFBvcCgxNCwgNywgYCskJHtyZXZlbnVlfSAoV2ludGVyKWAsICcjMkU2QjNFJyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gUml2YWwgVG9sbCBTYWJvdGV1cnMgKG9ubHkgaWYgYXQgbGVhc3QgMSB1bmRhbWFnZWQgbG9jayBleGlzdHMgYW5kIG5vdCB3aW50ZXIpXG4gICAgaWYgKCF0aGlzLmlzV2ludGVyKSB7XG4gICAgICBjb25zdCBsb2NrczogR3JpZFRpbGVbXSA9IFtdO1xuICAgICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgICAgaWYgKHRoaXMuZ3JpZFtyXVtjXS5oYXNMb2NrICYmICF0aGlzLmdyaWRbcl1bY10ubG9ja0RhbWFnZWQpIHtcbiAgICAgICAgICAgIGxvY2tzLnB1c2godGhpcy5ncmlkW3JdW2NdKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChsb2Nrcy5sZW5ndGggPiAwICYmICF0aGlzLmdldERhbWFnZWRMb2NrKCkpIHtcbiAgICAgICAgdGhpcy5zYWJvdGV1clRpbWVyIC09IGR0O1xuICAgICAgICBpZiAodGhpcy5zYWJvdGV1clRpbWVyIDw9IDApIHtcbiAgICAgICAgICB0aGlzLnNhYm90ZXVyVGltZXIgPSAzOCArIE1hdGgucmFuZG9tKCkgKiAxNDtcbiAgICAgICAgICBjb25zdCB0YXJnZXQgPSBsb2Nrc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBsb2Nrcy5sZW5ndGgpXTtcbiAgICAgICAgICB0YXJnZXQubG9ja0RhbWFnZWQgPSB0cnVlO1xuICAgICAgICAgIHNvdW5kLnBsYXkoJ2FsZXJ0Jyk7XG4gICAgICAgICAgdGhpcy5hZGRQb3AodGFyZ2V0LmNvbCwgdGFyZ2V0LnJvdywgJ1NhYm90YWdlZCEnLCAnIzlFMzMyOScpO1xuICAgICAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgICAgICd0b2FzdCcsXG4gICAgICAgICAgICB0aGlzLnRlbGVncmFwaHMubGVuZ3RoID4gMFxuICAgICAgICAgICAgICA/IGBUZWxlZ3JhcGggV2FybmluZyEgUml2YWwgdHVybnBpa2Ugc2Fib3RldXJzIGphbW1lZCBMb2NrICgke3RhcmdldC5jb2x9LCR7dGFyZ2V0LnJvd30pLiBSZXBhaXIgaGFsZi1wcmljZSFgXG4gICAgICAgICAgICAgIDogYFJpdmFsIHR1cm5waWtlIHNhYm90ZXVycyBkYW1hZ2VkIGEgQ2FuYWwgTG9jayEgQ2xpY2sgaXQgdG8gcmVwYWlyICgkJHt0aGlzLmdldFJlcGFpckNvc3QoKX0pLmBcbiAgICAgICAgICApO1xuICAgICAgICAgIHRoaXMucmVjb21wdXRlUm91dGVzKCk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdncmlkQ2hhbmdlZCcpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNC4gU3Bhd24gRnJlaWdodCBWZWhpY2xlc1xuICAgIHRoaXMuc3Bhd25UaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5zcGF3blRpbWVyIDw9IDApIHtcbiAgICAgIC8vIExvd2VyIGZyZWlnaHQgY29zdHMgc3RpbXVsYXRlIGJvb21pbmcgc2hpcG1lbnQgZnJlcXVlbmN5IVxuICAgICAgY29uc3QgcmF0ZUZhY3RvciA9IE1hdGgubWF4KDAuNDUsIHRoaXMuYWN0aXZlUmF0ZVBlclRvbiAvIDEwMCk7XG4gICAgICB0aGlzLnNwYXduVGltZXIgPSAxLjkgKyByYXRlRmFjdG9yICogMi40O1xuICAgICAgY29uc3Qgb3JpZ2lucyA9IFsnY2hpY2FnbycsICdkZXRyb2l0JywgJ2J1ZmZhbG8nXTtcbiAgICAgIGNvbnN0IHBpY2sgPSBvcmlnaW5zW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIG9yaWdpbnMubGVuZ3RoKV07XG4gICAgICB0aGlzLnNwYXduRnJlaWdodFZlaGljbGUocGljayk7XG4gICAgfVxuXG4gICAgLy8gNS4gVXBkYXRlIFZlaGljbGVzXG4gICAgdGhpcy51cGRhdGVWZWhpY2xlcyhkdCwgZmFsc2UpO1xuXG4gICAgLy8gNi4gQ2hlY2sgVmljdG9yeVxuICAgIGlmICghdGhpcy5zYW5kYm94TW9kZSAmJiB0aGlzLmNoZWNrVmljdG9yeSgpKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgICAgIHNvdW5kLnBsYXkoJ2Jvb20nKTtcbiAgICAgIHRoaXMuZW1pdCgndmljdG9yeScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgfVxuXG4gICAgLy8gNy4gVGhyb3R0bGVkIEhVRCByZWZyZXNoXG4gICAgdGhpcy51aUVtaXRUaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy51aUVtaXRUaW1lciA+PSAwLjIpIHtcbiAgICAgIHRoaXMudWlFbWl0VGltZXIgPSAwO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlVmVoaWNsZXMoZHQ6IG51bWJlciwgYW1iaWVudE9ubHk6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBtb2RlU3BlZWRzOiBSZWNvcmQ8VHJhbnNwb3J0TW9kZSwgbnVtYmVyPiA9IHtcbiAgICAgIHdhZ29uOiAwLjcyLFxuICAgICAgY2FuYWw6IDEuNTUsXG4gICAgICBzdGVhbWJvYXQ6IDIuMTUsXG4gICAgICByYWlsOiAyLjg1LFxuICAgIH07XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy52ZWhpY2xlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgdiA9IHRoaXMudmVoaWNsZXNbaV07XG4gICAgICBjb25zdCBuZXh0U3RlcCA9IHYucGF0aFt2LnN0ZXBJbmRleCArIDFdO1xuICAgICAgaWYgKCFuZXh0U3RlcCkge1xuICAgICAgICBpZiAoIWFtYmllbnRPbmx5KSB7XG4gICAgICAgICAgdGhpcy5vblZlaGljbGVBcnJpdmVkKHYpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIExvb3AgYW1iaWVudCB2ZWhpY2xlIG9uIHRpdGxlIHNjcmVlblxuICAgICAgICAgIHYuc3RlcEluZGV4ID0gMDtcbiAgICAgICAgICB2LnByb2dyZXNzID0gMDtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnZlaGljbGVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIHYubW9kZSA9IG5leHRTdGVwLm1vZGU7XG4gICAgICBjb25zdCB0aWxlID0gdGhpcy5ncmlkW25leHRTdGVwLnJvd11bbmV4dFN0ZXAuY29sXTtcblxuICAgICAgLy8gRnJlZXplIHdhdGVyYm9ybmUgdmVoaWNsZXMgaW4gV2ludGVyXG4gICAgICBpZiAodGhpcy5pc1dpbnRlciAmJiAodi5tb2RlID09PSAnY2FuYWwnIHx8IHYubW9kZSA9PT0gJ3N0ZWFtYm9hdCcpKSB7XG4gICAgICAgIHYuZnJvemVuID0gdHJ1ZTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB2LmZyb3plbiA9IGZhbHNlO1xuXG4gICAgICAvLyBQYXVzZSBicmllZmx5IGF0IHdvb2RlbiBjYW5hbCBsb2NrcyBhcyBnYXRlcyBvcGVuL2Nsb3NlXG4gICAgICBpZiAodi5sb2NrV2FpdFRpbWVyID4gMCkge1xuICAgICAgICB2LmxvY2tXYWl0VGltZXIgLT0gZHQ7XG4gICAgICAgIGNvbnN0IGN1clRpbGUgPSB0aGlzLmdyaWRbdi5wYXRoW3Yuc3RlcEluZGV4XS5yb3ddW3YucGF0aFt2LnN0ZXBJbmRleF0uY29sXTtcbiAgICAgICAgaWYgKGN1clRpbGUuaGFzTG9jaykge1xuICAgICAgICAgIGN1clRpbGUubG9ja0dhdGVPcGVuID0gTWF0aC5taW4oMSwgY3VyVGlsZS5sb2NrR2F0ZU9wZW4gKyBkdCAqIDIuNik7XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIGFwcHJvYWNoaW5nIGEgZGFtYWdlZCBsb2NrLCBzdGFsbCB1bnRpbCByZXBhaXJlZFxuICAgICAgaWYgKHYubW9kZSA9PT0gJ2NhbmFsJyAmJiB0aWxlLmhhc0xvY2sgJiYgdGlsZS5sb2NrRGFtYWdlZCkge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3Qgc3BkID0gbW9kZVNwZWVkc1t2Lm1vZGVdO1xuICAgICAgdi5wcm9ncmVzcyArPSBkdCAqIHNwZDtcbiAgICAgIGNvbnN0IGZyb20gPSB2LnBhdGhbdi5zdGVwSW5kZXhdO1xuICAgICAgY29uc3QgZHggPSBuZXh0U3RlcC5jb2wgLSBmcm9tLmNvbDtcbiAgICAgIGNvbnN0IGR5ID0gbmV4dFN0ZXAucm93IC0gZnJvbS5yb3c7XG4gICAgICB2LmFuZ2xlID0gTWF0aC5hdGFuMihkeSwgZHgpO1xuXG4gICAgICBpZiAodi5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIHYucHJvZ3Jlc3MgLT0gMTtcbiAgICAgICAgdi5zdGVwSW5kZXgrKztcbiAgICAgICAgdi54ID0gbmV4dFN0ZXAuY29sO1xuICAgICAgICB2LnkgPSBuZXh0U3RlcC5yb3c7XG5cbiAgICAgICAgLy8gSWYgd2UganVzdCBlbnRlcmVkIGEgQ2FuYWwgTG9jaywgcGF1c2UgZm9yIGdhdGUgY3ljbGUhXG4gICAgICAgIGlmICh2Lm1vZGUgPT09ICdjYW5hbCcgJiYgdGlsZS5oYXNMb2NrKSB7XG4gICAgICAgICAgdi5sb2NrV2FpdFRpbWVyID0gMC43NTtcbiAgICAgICAgICB0aWxlLmxvY2tHYXRlT3BlbiA9IDE7XG4gICAgICAgICAgaWYgKCFhbWJpZW50T25seSkge1xuICAgICAgICAgICAgc291bmQucGxheSgnbG9jaycsIHsgdm9sdW1lOiAwLjI1IH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdi54ID0gZnJvbS5jb2wgKyBkeCAqIHYucHJvZ3Jlc3M7XG4gICAgICAgIHYueSA9IGZyb20ucm93ICsgZHkgKiB2LnByb2dyZXNzO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25WZWhpY2xlQXJyaXZlZCh2OiBGcmVpZ2h0VmVoaWNsZSk6IHZvaWQge1xuICAgIGNvbnN0IHRlbGVncmFwaE11bHQgPSAxICsgdGhpcy50ZWxlZ3JhcGhzLmxlbmd0aCAqIDAuMDY7XG4gICAgLy8gTG93ZXIgZnJlaWdodCBjb3N0cyBtZWFuIGRyYW1hdGljYWxseSBoaWdoZXIgbWFyZ2luICYgZmFybWVyIHN1cnBsdXMhXG4gICAgY29uc3QgbWFyZ2luUGVyVG9uID0gTWF0aC5tYXgoMy41LCAoMTIwIC0gdi5yYXRlUGVyVG9uKSAqIDAuMTQpO1xuICAgIGNvbnN0IHJldmVudWUgPSBNYXRoLnJvdW5kKHYuY2FyZ29Ub25zICogbWFyZ2luUGVyVG9uICogdGVsZWdyYXBoTXVsdCk7XG5cbiAgICB0aGlzLnRyZWFzdXJ5ICs9IHJldmVudWU7XG4gICAgdGhpcy5ncmFpbkRlbGl2ZXJlZCArPSB2LmNhcmdvVG9ucztcbiAgICB0aGlzLnNjb3JlICs9IHJldmVudWU7XG5cbiAgICAvLyBBdXRvbWF0aWNhbGx5IHN0b2NrcGlsZSAyNSUgb2Ygbm9uLXdpbnRlciBncmFpbiBpbnRvIHdhcmVob3VzZXMgdXAgdG8gY2FwXG4gICAgaWYgKCF0aGlzLmlzV2ludGVyICYmIHRoaXMuc3RvY2twaWxlIDwgdGhpcy5zdG9ja3BpbGVDYXApIHtcbiAgICAgIGNvbnN0IHN0b3JlZCA9IE1hdGgubWluKHRoaXMuc3RvY2twaWxlQ2FwIC0gdGhpcy5zdG9ja3BpbGUsIE1hdGgucm91bmQodi5jYXJnb1RvbnMgKiAwLjM1KSk7XG4gICAgICB0aGlzLnN0b2NrcGlsZSArPSBzdG9yZWQ7XG4gICAgfVxuXG4gICAgc291bmQucGxheSgnY29pbicsIHsgdm9sdW1lOiAwLjM4IH0pO1xuICAgIHRoaXMuYWRkUG9wKDE0LCA3LCBgKyQke3JldmVudWV9YCwgJyMyRTZCM0UnKTtcblxuICAgIC8vIEdyb3cgb3JpZ2luICYgaW50ZXJtZWRpYXRlIGlubGFuZCBodWJzIGFsb25nIHRoZSB2ZWhpY2xlJ3MgcGF0aCFcbiAgICBjb25zdCB0b3VjaGVkSHViSWRzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgdG91Y2hlZEh1Yklkcy5hZGQodi5vcmlnaW5IdWJJZCk7XG4gICAgZm9yIChjb25zdCBzdGVwIG9mIHYucGF0aCkge1xuICAgICAgY29uc3QgaGlkID0gdGhpcy5ncmlkW3N0ZXAucm93XVtzdGVwLmNvbF0uaHViSWQ7XG4gICAgICBpZiAoaGlkICYmIGhpZCAhPT0gJ25ld3lvcmsnKSB0b3VjaGVkSHViSWRzLmFkZChoaWQpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgaGlkIG9mIHRvdWNoZWRIdWJJZHMpIHtcbiAgICAgIGNvbnN0IGh1YiA9IHRoaXMuaHVicy5maW5kKChoKSA9PiBoLmlkID09PSBoaWQpO1xuICAgICAgaWYgKCFodWIgfHwgaHViLnJvbGUgPT09ICdhdGxhbnRpYycpIGNvbnRpbnVlO1xuICAgICAgaHViLmdyYWluRGVsaXZlcmVkICs9IE1hdGgucm91bmQodi5jYXJnb1RvbnMgKiAwLjUpO1xuICAgICAgLy8gQm9vbWluZyBwb3B1bGF0aW9uIGFjY2VsZXJhdGVzIHN0cm9uZ2x5IHdoZW4gZnJlaWdodCBjb3N0IGRyb3BzIVxuICAgICAgY29uc3QgZ3Jvd3RoRmFjdG9yID0gdi5yYXRlUGVyVG9uIDw9IDIwID8gMTggOiB2LnJhdGVQZXJUb24gPD0gNDUgPyA4IDogMjtcbiAgICAgIGh1Yi5wb3B1bGF0aW9uICs9IHYuY2FyZ29Ub25zICogZ3Jvd3RoRmFjdG9yO1xuXG4gICAgICBjb25zdCBwcmV2VGllciA9IGh1Yi50aWVyO1xuICAgICAgaWYgKGh1Yi50aWVyID09PSAxICYmIGh1Yi5ncmFpbkRlbGl2ZXJlZCA+PSAzOCAmJiBodWIuYmVzdENvc3RUb05ZIDw9IDQ1KSB7XG4gICAgICAgIGh1Yi50aWVyID0gMjtcbiAgICAgIH0gZWxzZSBpZiAoaHViLnRpZXIgPT09IDIgJiYgaHViLmdyYWluRGVsaXZlcmVkID49IDExMCAmJiBodWIuYmVzdENvc3RUb05ZIDw9IDIwKSB7XG4gICAgICAgIGh1Yi50aWVyID0gMztcbiAgICAgIH1cblxuICAgICAgaWYgKGh1Yi50aWVyID4gcHJldlRpZXIpIHtcbiAgICAgICAgc291bmQucGxheSgnYm9vbScpO1xuICAgICAgICB0aGlzLmFkZFBvcChodWIuY29sLCBodWIucm93LCBgJHtodWIubmFtZX0gQm9vbXMhYCwgJyNDODhBMzYnKTtcbiAgICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAgICd0b2FzdCcsXG4gICAgICAgICAgYCR7aHViLm5hbWV9IGJvb21lZCB0byBUaWVyICR7aHViLnRpZXJ9ICgke2h1Yi50aWVyID09PSAyID8gJ0NhbmFsIEJvb210b3duJyA6ICdCdXN0bGluZyBNZXRyb3BvbGlzJ30pIWBcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5lbWl0KCdncmlkQ2hhbmdlZCcpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGdldEJvb21lZEh1YkNvdW50KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuaHVicy5maWx0ZXIoKGgpID0+IGgucm9sZSAhPT0gJ2F0bGFudGljJyAmJiBoLnRpZXIgPj0gMikubGVuZ3RoO1xuICB9XG5cbiAgY2hlY2tWaWN0b3J5KCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiAoXG4gICAgICB0aGlzLmFjdGl2ZVJhdGVQZXJUb24gPD0gVklDVE9SWV9UQVJHRVRTLm1heEZyZWlnaHRSYXRlICYmXG4gICAgICB0aGlzLmdldEJvb21lZEh1YkNvdW50KCkgPj0gVklDVE9SWV9UQVJHRVRTLm1pbkJvb21lZEh1YnMgJiZcbiAgICAgIHRoaXMuZ3JhaW5EZWxpdmVyZWQgPj0gVklDVE9SWV9UQVJHRVRTLm1pbkdyYWluRGVsaXZlcmVkXG4gICAgKTtcbiAgfVxuXG4gIGdldFNuYXBzaG90KCk6IEdhbWVTbmFwc2hvdCB7XG4gICAgY29uc3QgZGFtYWdlZCA9IHRoaXMuZ2V0RGFtYWdlZExvY2soKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHRyZWFzdXJ5OiB0aGlzLnRyZWFzdXJ5LFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICB5ZWFyOiB0aGlzLnllYXIsXG4gICAgICBzZWFzb246IHRoaXMuc2Vhc29uLFxuICAgICAgc2Vhc29uUHJvZ3Jlc3M6IHRoaXMuc2Vhc29uVGltZXIgLyBTRUFTT05fRFVSQVRJT05fU0VDLFxuICAgICAgYWN0aXZlUmF0ZVBlclRvbjogdGhpcy5hY3RpdmVSYXRlUGVyVG9uLFxuICAgICAgYWN0aXZlVHJhbnNpdERheXM6IHRoaXMuYWN0aXZlVHJhbnNpdERheXMsXG4gICAgICBkb21pbmFudE1vZGU6IHRoaXMuZG9taW5hbnRNb2RlLFxuICAgICAgZ3JhaW5EZWxpdmVyZWQ6IHRoaXMuZ3JhaW5EZWxpdmVyZWQsXG4gICAgICBzdG9ja3BpbGU6IHRoaXMuc3RvY2twaWxlLFxuICAgICAgc3RvY2twaWxlQ2FwOiB0aGlzLnN0b2NrcGlsZUNhcCxcbiAgICAgIGJvb21lZEh1YnM6IHRoaXMuZ2V0Qm9vbWVkSHViQ291bnQoKSxcbiAgICAgIGxha2VTdGVhbWJvYXRzOiB0aGlzLmxha2VTdGVhbWJvYXRzLFxuICAgICAgcml2ZXJTdGVhbWJvYXRzOiB0aGlzLnJpdmVyU3RlYW1ib2F0cyxcbiAgICAgIHJhaWxVbmxvY2tlZDogdGhpcy5yYWlsVW5sb2NrZWQsXG4gICAgICB0ZWxlZ3JhcGhDb3VudDogdGhpcy50ZWxlZ3JhcGhzLmxlbmd0aCxcbiAgICAgIGRhbWFnZWRMb2NrOiBkYW1hZ2VkID8geyBjb2w6IGRhbWFnZWQuY29sLCByb3c6IGRhbWFnZWQucm93IH0gOiBudWxsLFxuICAgICAgcGF1c2VkOiB0aGlzLnBhdXNlZCxcbiAgICAgIHNwZWVkOiB0aGlzLnNwZWVkLFxuICAgICAgc2FuZGJveE1vZGU6IHRoaXMuc2FuZGJveE1vZGUsXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEVMRVZBVElPTl9GRUVULCBHUklEX0NPTFMsIFRPT0xfSElOVFMsIFZJQ1RPUllfVEFSR0VUUyB9IGZyb20gJy4vY29uZmlnJztcbmltcG9ydCB7IHNvdW5kIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IEdhbWVTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgR2FtZVNuYXBzaG90LCBUb29sSWQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIFVJQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBHYW1lU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBsZWRnZXJDb2xsYXBzZWQgPSBmYWxzZTtcblxuICBwcml2YXRlIGVsVHJlYXN1cnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC10cmVhc3VyeScpITtcbiAgcHJpdmF0ZSBlbFNlYXNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXNlYXNvbicpITtcbiAgcHJpdmF0ZSBlbFJhdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1yYXRlJykhO1xuICBwcml2YXRlIGVsRGF5cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWRheXMnKSE7XG4gIHByaXZhdGUgZWxHcmFpbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWdyYWluJykhO1xuICBwcml2YXRlIGVsU3RvY2twaWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtc3RvY2twaWxlJykhO1xuICBwcml2YXRlIGVsT2JqUmF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvYmotcmF0ZScpITtcbiAgcHJpdmF0ZSBlbE9iakh1YnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb2JqLWh1YnMnKSE7XG4gIHByaXZhdGUgZWxPYmpHcmFpbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvYmotZ3JhaW4nKSE7XG4gIHByaXZhdGUgZWxBbGVydEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbGVydC1iYW5uZXInKSE7XG4gIHByaXZhdGUgZWxBbGVydFRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWxlcnQtdGV4dCcpITtcbiAgcHJpdmF0ZSBlbFF1aWNrUmVwYWlyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1xdWljay1yZXBhaXInKSE7XG4gIHByaXZhdGUgZWxUb2FzdEFyZWEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtYXJlYScpITtcbiAgcHJpdmF0ZSBlbExlZGdlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWRnZXItcGFuZWwnKSE7XG4gIHByaXZhdGUgZWxMZWRnZXJCb251cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWRnZXItYm9udXMnKSE7XG4gIHByaXZhdGUgZWxIdWJMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1Yi1saXN0JykhO1xuICBwcml2YXRlIGVsQm9vbWVkQ291bnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm9vbWVkLWNvdW50JykhO1xuICBwcml2YXRlIGVsQ3Jvc3NTdmcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jvc3Mtc2VjdGlvbi1zdmcnKSE7XG4gIHByaXZhdGUgZWxDcm9zc0NhcHRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jvc3Mtc2VjdGlvbi1jYXB0aW9uJykhO1xuICBwcml2YXRlIGVsRWxldlJlYWRvdXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZWxldi1yZWFkb3V0JykhO1xuICBwcml2YXRlIGVsVG9vbEhpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9vbC1oaW50JykhO1xuICBwcml2YXRlIGVsVG9vbFJhaWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9vbC1yYWlsJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgZWxUaXRsZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW1vZGFsJykhO1xuICBwcml2YXRlIGVsVmljdG9yeU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZpY3RvcnktbW9kYWwnKSE7XG4gIHByaXZhdGUgZWxWaWN0b3J5U3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2aWN0b3J5LXN1bW1hcnknKSE7XG4gIHByaXZhdGUgZWxCdG5TcGVlZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQnKSE7XG4gIHByaXZhdGUgZWxCdG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSE7XG4gIHByaXZhdGUgZWxCdG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykhO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogR2FtZVNpbXVsYXRpb24pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLmF1dG9Db2xsYXBzZUxlZGdlcklmTmFycm93KCk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsICgpID0+IHRoaXMuYXV0b0NvbGxhcHNlTGVkZ2VySWZOYXJyb3coKSk7XG4gIH1cblxuICBwcml2YXRlIGF1dG9Db2xsYXBzZUxlZGdlcklmTmFycm93KCk6IHZvaWQge1xuICAgIGNvbnN0IG5hcnJvdyA9IHdpbmRvdy5pbm5lcldpZHRoIDw9IDk2MDtcbiAgICBpZiAobmFycm93ICYmICF0aGlzLmxlZGdlckNvbGxhcHNlZCkge1xuICAgICAgdGhpcy5sZWRnZXJDb2xsYXBzZWQgPSB0cnVlO1xuICAgICAgdGhpcy5lbExlZGdlci5jbGFzc0xpc3QuYWRkKCdjb2xsYXBzZWQnKTtcbiAgICB9IGVsc2UgaWYgKCFuYXJyb3cgJiYgdGhpcy5sZWRnZXJDb2xsYXBzZWQpIHtcbiAgICAgIHRoaXMubGVkZ2VyQ29sbGFwc2VkID0gZmFsc2U7XG4gICAgICB0aGlzLmVsTGVkZ2VyLmNsYXNzTGlzdC5yZW1vdmUoJ2NvbGxhcHNlZCcpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5zdGFydEdhbWUoKTtcbiAgICAgIHRoaXMuZWxUaXRsZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zYW5kYm94JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbFZpY3RvcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLmNvbnRpbnVlU2FuZGJveCgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbFZpY3RvcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLnJlc2V0KCdwbGF5aW5nJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmVsQnRuU3BlZWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS50b2dnbGVTcGVlZCgpKTtcbiAgICB0aGlzLmVsQnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS50b2dnbGVQYXVzZSgpKTtcbiAgICB0aGlzLmVsQnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5lbEJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdNdXRlZCcgOiAnU291bmQnO1xuICAgICAgdGhpcy5lbEJ0bk11dGUuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgbXV0ZWQpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci10b2dnbGUtYnRuJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5sZWRnZXJDb2xsYXBzZWQgPSAhdGhpcy5sZWRnZXJDb2xsYXBzZWQ7XG4gICAgICB0aGlzLmVsTGVkZ2VyLmNsYXNzTGlzdC50b2dnbGUoJ2NvbGxhcHNlZCcsIHRoaXMubGVkZ2VyQ29sbGFwc2VkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWxRdWlja1JlcGFpci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnJlcGFpckRhbWFnZWRMb2NrKCk7XG4gICAgfSk7XG5cbiAgICAvLyBUb29sIGJ1dHRvbnNcbiAgICBjb25zdCB0b29sQnRucyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcjdG9vbC1idXR0b25zIC50b29sLWJ0bicpO1xuICAgIHRvb2xCdG5zLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB0b29sID0gYnRuLmRhdGFzZXQudG9vbCBhcyBUb29sSWQ7XG4gICAgICAgIHRoaXMuc2ltLnNldFRvb2wodG9vbCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0cyAxLTcgJiBTcGFjZVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0uc3RhcnRHYW1lKCk7XG4gICAgICAgIHRoaXMuZWxUaXRsZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGNvbnN0IG1hcDogUmVjb3JkPHN0cmluZywgVG9vbElkPiA9IHtcbiAgICAgICAgJzEnOiAnY2FuYWwnLFxuICAgICAgICAnMic6ICdsb2NrJyxcbiAgICAgICAgJzMnOiAnc3RlYW1ib2F0JyxcbiAgICAgICAgJzQnOiAnd2FyZWhvdXNlJyxcbiAgICAgICAgJzUnOiAndGVsZWdyYXBoJyxcbiAgICAgICAgJzYnOiAncmFpbCcsXG4gICAgICAgICc3JzogJ2luc3BlY3QnLFxuICAgICAgfTtcbiAgICAgIGlmIChtYXBbZS5rZXldKSB7XG4gICAgICAgIHRoaXMuc2ltLnNldFRvb2wobWFwW2Uua2V5XSk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnICcpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ3InIHx8IGUua2V5ID09PSAnUicpIHtcbiAgICAgICAgdGhpcy5zaW0ucmVwYWlyRGFtYWdlZExvY2soKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoc25hcCkgPT4gdGhpcy5yZW5kZXIoc25hcCkpO1xuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChtc2cpID0+IHRoaXMuc2hvd1RvYXN0KG1zZykpO1xuICAgIHRoaXMuc2ltLm9uKCd2aWN0b3J5JywgKHNuYXApID0+IHRoaXMuc2hvd1ZpY3Rvcnkoc25hcCkpO1xuICB9XG5cbiAgc2hvd1RvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBlbC5jbGFzc05hbWUgPSAndG9hc3QtbXNnJztcbiAgICBlbC50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0aGlzLmVsVG9hc3RBcmVhLmFwcGVuZENoaWxkKGVsKTtcbiAgICBjb25zdCBtYXhUb2FzdHMgPSB3aW5kb3cuaW5uZXJIZWlnaHQgPD0gNDgwID8gMSA6IDI7XG4gICAgd2hpbGUgKHRoaXMuZWxUb2FzdEFyZWEuY2hpbGRyZW4ubGVuZ3RoID4gbWF4VG9hc3RzKSB7XG4gICAgICB0aGlzLmVsVG9hc3RBcmVhLmZpcnN0Q2hpbGQ/LnJlbW92ZSgpO1xuICAgIH1cbiAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGVsLnJlbW92ZSgpO1xuICAgIH0sIDQyMDApO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VmljdG9yeShzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLmVsVmljdG9yeVN1bW1hcnkuaW5uZXJIVE1MID1cbiAgICAgIGBZb3Ugc2xhc2hlZCBHcmVhdCBMYWtlcy10by1BdGxhbnRpYyBmcmVpZ2h0IGZyb20gPHN0cm9uZz4kMTAwL3Rvbjwvc3Ryb25nPiBkb3duIHRvIGAgK1xuICAgICAgYDxzdHJvbmc+JCR7c25hcC5hY3RpdmVSYXRlUGVyVG9ufS90b248L3N0cm9uZz4gKCR7c25hcC5hY3RpdmVUcmFuc2l0RGF5c30gZGF5cyksIGAgK1xuICAgICAgYGJvb21lZCA8c3Ryb25nPiR7c25hcC5ib29tZWRIdWJzfSBpbmxhbmQgY2l0aWVzPC9zdHJvbmc+LCBhbmQgZGVsaXZlcmVkIGAgK1xuICAgICAgYDxzdHJvbmc+JHtzbmFwLmdyYWluRGVsaXZlcmVkfSB0b25zPC9zdHJvbmc+IG9mIGdyYWluIGJ5ICR7c25hcC5zZWFzb259ICR7c25hcC55ZWFyfSFgO1xuICAgIHRoaXMuZWxWaWN0b3J5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICByZW5kZXIoc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgaXNUaXRsZSA9IHNuYXAuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIHRoaXMuZWxUaXRsZU1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1RpdGxlKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWxheWVyJykhLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGlzVGl0bGUpO1xuXG4gICAgdGhpcy5lbFRyZWFzdXJ5LnRleHRDb250ZW50ID0gYCQke3NuYXAudHJlYXN1cnkudG9Mb2NhbGVTdHJpbmcoKX1gO1xuICAgIHRoaXMuZWxTZWFzb24udGV4dENvbnRlbnQgPSBgJHtzbmFwLnNlYXNvbn0gJHtzbmFwLnllYXJ9YDtcbiAgICB0aGlzLmVsU2Vhc29uLmNsYXNzTGlzdC50b2dnbGUoJ3dpbnRlcicsIHNuYXAuc2Vhc29uID09PSAnV2ludGVyJyk7XG5cbiAgICB0aGlzLmVsUmF0ZS50ZXh0Q29udGVudCA9IGAkJHtzbmFwLmFjdGl2ZVJhdGVQZXJUb259L3RvbmA7XG4gICAgdGhpcy5lbFJhdGUuY2xhc3NOYW1lID1cbiAgICAgICdzdGF0LXZhbCAnICsgKHNuYXAuYWN0aXZlUmF0ZVBlclRvbiA8PSAxNSA/ICdoaWdobGlnaHQtZ29vZCcgOiBzbmFwLmFjdGl2ZVJhdGVQZXJUb24gPD0gNDAgPyAnaGlnaGxpZ2h0LWJyYXNzJyA6ICdoaWdobGlnaHQtd2FybicpO1xuICAgIHRoaXMuZWxEYXlzLnRleHRDb250ZW50ID0gYCR7c25hcC5hY3RpdmVUcmFuc2l0RGF5c31kYDtcbiAgICB0aGlzLmVsR3JhaW4udGV4dENvbnRlbnQgPSBgJHtzbmFwLmdyYWluRGVsaXZlcmVkfXRgO1xuICAgIHRoaXMuZWxTdG9ja3BpbGUudGV4dENvbnRlbnQgPSBgJHtzbmFwLnN0b2NrcGlsZX0vJHtzbmFwLnN0b2NrcGlsZUNhcH10YDtcblxuICAgIHRoaXMuZWxCdG5TcGVlZC50ZXh0Q29udGVudCA9IGAke3NuYXAuc3BlZWR9XHUwMEQ3YDtcbiAgICB0aGlzLmVsQnRuUGF1c2UudGV4dENvbnRlbnQgPSBzbmFwLnBhdXNlZCA/ICdSZXN1bWUnIDogJ1BhdXNlJztcbiAgICB0aGlzLmVsQnRuUGF1c2UuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5wYXVzZWQpO1xuXG4gICAgLy8gT2JqZWN0aXZlc1xuICAgIGNvbnN0IHJhdGVEb25lID0gc25hcC5hY3RpdmVSYXRlUGVyVG9uIDw9IFZJQ1RPUllfVEFSR0VUUy5tYXhGcmVpZ2h0UmF0ZTtcbiAgICBjb25zdCBodWJzRG9uZSA9IHNuYXAuYm9vbWVkSHVicyA+PSBWSUNUT1JZX1RBUkdFVFMubWluQm9vbWVkSHVicztcbiAgICBjb25zdCBncmFpbkRvbmUgPSBzbmFwLmdyYWluRGVsaXZlcmVkID49IFZJQ1RPUllfVEFSR0VUUy5taW5HcmFpbkRlbGl2ZXJlZDtcbiAgICB0aGlzLmVsT2JqUmF0ZS50ZXh0Q29udGVudCA9IGAke3JhdGVEb25lID8gJ1x1MjcxMycgOiAnXHUyNUNCJ30gRnJlaWdodCBcdTIyNjQgJCR7VklDVE9SWV9UQVJHRVRTLm1heEZyZWlnaHRSYXRlfS90YDtcbiAgICB0aGlzLmVsT2JqUmF0ZS5jbGFzc0xpc3QudG9nZ2xlKCdkb25lJywgcmF0ZURvbmUpO1xuICAgIHRoaXMuZWxPYmpIdWJzLnRleHRDb250ZW50ID0gYCR7aHVic0RvbmUgPyAnXHUyNzEzJyA6ICdcdTI1Q0InfSBCb29tICR7VklDVE9SWV9UQVJHRVRTLm1pbkJvb21lZEh1YnN9IEh1YnMgKCR7c25hcC5ib29tZWRIdWJzfS8ke1ZJQ1RPUllfVEFSR0VUUy5taW5Cb29tZWRIdWJzfSlgO1xuICAgIHRoaXMuZWxPYmpIdWJzLmNsYXNzTGlzdC50b2dnbGUoJ2RvbmUnLCBodWJzRG9uZSk7XG4gICAgdGhpcy5lbE9iakdyYWluLnRleHRDb250ZW50ID0gYCR7Z3JhaW5Eb25lID8gJ1x1MjcxMycgOiAnXHUyNUNCJ30gJHtWSUNUT1JZX1RBUkdFVFMubWluR3JhaW5EZWxpdmVyZWR9dCBHcmFpbiAoJHtzbmFwLmdyYWluRGVsaXZlcmVkfS8ke1ZJQ1RPUllfVEFSR0VUUy5taW5HcmFpbkRlbGl2ZXJlZH0pYDtcbiAgICB0aGlzLmVsT2JqR3JhaW4uY2xhc3NMaXN0LnRvZ2dsZSgnZG9uZScsIGdyYWluRG9uZSk7XG5cbiAgICAvLyBTYWJvdGV1ciBhbGVydCBiYW5uZXJcbiAgICBpZiAoc25hcC5kYW1hZ2VkTG9jaykge1xuICAgICAgY29uc3QgcmVwYWlyQ29zdCA9IHRoaXMuc2ltLmdldFJlcGFpckNvc3QoKTtcbiAgICAgIHRoaXMuZWxBbGVydFRleHQudGV4dENvbnRlbnQgPSBgU2Fib3RldXJzIGphbW1lZCBMb2NrICgke3NuYXAuZGFtYWdlZExvY2suY29sfSwke3NuYXAuZGFtYWdlZExvY2sucm93fSkhYDtcbiAgICAgIHRoaXMuZWxRdWlja1JlcGFpci50ZXh0Q29udGVudCA9IGBSZXBhaXIgKCQke3JlcGFpckNvc3R9KWA7XG4gICAgICB0aGlzLmVsQWxlcnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVsQWxlcnRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIH1cblxuICAgIC8vIFRvb2wgYnV0dG9ucyAmIGhpbnRcbiAgICB0aGlzLmVsVG9vbFJhaWwuZGlzYWJsZWQgPSAhc25hcC5yYWlsVW5sb2NrZWQ7XG4gICAgY29uc3QgdG9vbEJ0bnMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignI3Rvb2wtYnV0dG9ucyAudG9vbC1idG4nKTtcbiAgICB0b29sQnRucy5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdzZWxlY3RlZCcsIGJ0bi5kYXRhc2V0LnRvb2wgPT09IHRoaXMuc2ltLnNlbGVjdGVkVG9vbCk7XG4gICAgfSk7XG4gICAgdGhpcy5lbFRvb2xIaW50LnRleHRDb250ZW50ID0gVE9PTF9ISU5UU1t0aGlzLnNpbS5zZWxlY3RlZFRvb2xdO1xuXG4gICAgLy8gTGVkZ2VyIG1vZGUgY29tcGFyaXNvbiB0YWJsZVxuICAgIGNvbnN0IGJvbnVzUGN0ID0gc25hcC50ZWxlZ3JhcGhDb3VudCAqIDY7XG4gICAgdGhpcy5lbExlZGdlckJvbnVzLnRleHRDb250ZW50ID0gYm9udXNQY3QgPiAwID8gYCske2JvbnVzUGN0fSUgTW9yc2UgQm9udXNgIDogJyc7XG5cbiAgICBjb25zdCBtb2RlSWRzID0gWyd3YWdvbicsICdjYW5hbCcsICdzdGVhbScsICdyYWlsJ10gYXMgY29uc3Q7XG4gICAgY29uc3QgbW9kZU1hcDogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgICAgIHdhZ29uOiAnd2Fnb24nLFxuICAgICAgY2FuYWw6ICdjYW5hbCcsXG4gICAgICBzdGVhbWJvYXQ6ICdzdGVhbScsXG4gICAgICByYWlsOiAncmFpbCcsXG4gICAgfTtcbiAgICBmb3IgKGNvbnN0IG0gb2YgbW9kZUlkcykge1xuICAgICAgZG9jdW1lbnRcbiAgICAgICAgLmdldEVsZW1lbnRCeUlkKGBtb2RlLXJvdy0ke219YClcbiAgICAgICAgPy5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUtbW9kZScsIG1vZGVNYXBbc25hcC5kb21pbmFudE1vZGVdID09PSBtKTtcbiAgICB9XG4gICAgY29uc3QgY2FuYWxDb3VudCA9IHRoaXMuY291bnRMb2NrcygpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RlLXN0LXdhZ29uJykhLnRleHRDb250ZW50ID0gJ1R1cm5waWtlJztcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kZS1zdC1jYW5hbCcpIS50ZXh0Q29udGVudCA9XG4gICAgICBzbmFwLnNlYXNvbiA9PT0gJ1dpbnRlcicgPyAnRnJvemVuJyA6IGNhbmFsQ291bnQgPiAwID8gYCR7Y2FuYWxDb3VudH0gTG9ja3NgIDogJ05lZWRzIExvY2tzJztcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kZS1zdC1zdGVhbScpIS50ZXh0Q29udGVudCA9XG4gICAgICBzbmFwLnNlYXNvbiA9PT0gJ1dpbnRlcidcbiAgICAgICAgPyAnRnJvemVuJ1xuICAgICAgICA6IGAke3NuYXAubGFrZVN0ZWFtYm9hdHMgKyBzbmFwLnJpdmVyU3RlYW1ib2F0c30gRmxlZXRzYDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kZS1zdC1yYWlsJykhLnRleHRDb250ZW50ID0gc25hcC5yYWlsVW5sb2NrZWQgPyAnQWxsLVdlYXRoZXInIDogJ0xvY2tlZCc7XG5cbiAgICAvLyBIdWJzIGxpc3RcbiAgICB0aGlzLmVsQm9vbWVkQ291bnQudGV4dENvbnRlbnQgPSBgJHtzbmFwLmJvb21lZEh1YnN9IC8gJHtWSUNUT1JZX1RBUkdFVFMubWluQm9vbWVkSHVic30gQm9vbWVkYDtcbiAgICB0aGlzLmVsSHViTGlzdC5pbm5lckhUTUwgPSB0aGlzLnNpbS5odWJzXG4gICAgICAubWFwKChoKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0YXJzID0gJ1x1MjYwNScucmVwZWF0KGgudGllcikgKyAnXHUyNjA2Jy5yZXBlYXQoMyAtIGgudGllcik7XG4gICAgICAgIGNvbnN0IGJvb21lZCA9IGgucm9sZSAhPT0gJ2F0bGFudGljJyAmJiBoLnRpZXIgPj0gMjtcbiAgICAgICAgY29uc3QgcmF0ZVN0ciA9IGgucm9sZSA9PT0gJ2F0bGFudGljJyA/ICdBdGxhbnRpYycgOiBgJCR7aC5iZXN0Q29zdFRvTll9L3RgO1xuICAgICAgICByZXR1cm4gYDxkaXYgY2xhc3M9XCJodWItY2hpcCAke2Jvb21lZCA/ICdib29tZWQnIDogJyd9XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImh1Yi1jaGlwLW5hbWVcIj48c3Bhbj4ke2gubmFtZX08L3NwYW4+PHNwYW4+JHtzdGFyc308L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImh1Yi1jaGlwLXN1YlwiPiR7cmF0ZVN0cn0gXHUyMDIyIFdIOiR7aC53YXJlaG91c2VzfSR7aC50ZWxlZ3JhcGhFYXN0ID8gJyBcdTIwMjIgXHUyNkExJyA6ICcnfTwvZGl2PlxuICAgICAgICA8L2Rpdj5gO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcblxuICAgIHRoaXMucmVuZGVyQ3Jvc3NTZWN0aW9uKCk7XG4gIH1cblxuICBwcml2YXRlIGNvdW50TG9ja3MoKTogbnVtYmVyIHtcbiAgICBsZXQgbiA9IDA7XG4gICAgZm9yIChjb25zdCByb3cgb2YgdGhpcy5zaW0uZ3JpZCkge1xuICAgICAgZm9yIChjb25zdCB0IG9mIHJvdykge1xuICAgICAgICBpZiAodC5oYXNMb2NrKSBuKys7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBuO1xuICB9XG5cbiAgcmVuZGVyQ3Jvc3NTZWN0aW9uKCk6IHZvaWQge1xuICAgIGNvbnN0IGhvdmVyID0gdGhpcy5zaW0uaG92ZXJlZFRpbGU7XG4gICAgY29uc3Qgcm93ID0gaG92ZXIgPyBob3Zlci5yb3cgOiA0OyAvLyBEZWZhdWx0IHRvIG1haW4gRXJpZSBDYW5hbCBjb3JyaWRvciAocm93IDQpXG5cbiAgICAvLyBFbGV2YXRpb24gc3RlcHMgYWNyb3NzIGNvbHVtbnMgMC4uMTVcbiAgICAvLyBFbGV2IDMgKGNvbHMgMC01KTogeT0xOCwgRWxldiAyIChjb2xzIDYtOSk6IHk9MzQsIEVsZXYgMSAoY29scyAxMC0xMik6IHk9NTAsIEVsZXYgMCAoY29scyAxMy0xNSk6IHk9NjZcbiAgICBjb25zdCB5Rm9yRWxldiA9IChlOiBudW1iZXIpID0+IDY2IC0gZSAqIDE2O1xuICAgIGNvbnN0IGNvbFcgPSAyNDAgLyBHUklEX0NPTFM7XG5cbiAgICBsZXQgdGVycmFpblBhdGggPSBgTSAwIDgyIEwgMCAke3lGb3JFbGV2KDMpfSBgO1xuICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgIGNvbnN0IGUgPSB0aGlzLnNpbS5ncmlkW3Jvd11bY10uZWxldmF0aW9uO1xuICAgICAgY29uc3QgeDEgPSBjICogY29sVztcbiAgICAgIGNvbnN0IHgyID0gKGMgKyAxKSAqIGNvbFc7XG4gICAgICBjb25zdCB5ID0geUZvckVsZXYoZSk7XG4gICAgICB0ZXJyYWluUGF0aCArPSBgTCAke3gxfSAke3l9IEwgJHt4Mn0gJHt5fSBgO1xuICAgIH1cbiAgICB0ZXJyYWluUGF0aCArPSBgTCAyNDAgODIgWmA7XG5cbiAgICAvLyBXYXRlciAvIENhbmFsIC8gTG9jayBvdmVybGF5c1xuICAgIGxldCBvdmVybGF5cyA9ICcnO1xuICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLnNpbS5ncmlkW3Jvd11bY107XG4gICAgICBjb25zdCB4ID0gYyAqIGNvbFc7XG4gICAgICBjb25zdCB5ID0geUZvckVsZXYodGlsZS5lbGV2YXRpb24pO1xuICAgICAgaWYgKHRpbGUudGVycmFpbiA9PT0gJ2xha2UnIHx8IHRpbGUudGVycmFpbiA9PT0gJ3JpdmVyJyB8fCB0aWxlLmhhc0NhbmFsIHx8IHRpbGUuaGFzTG9jaykge1xuICAgICAgICBjb25zdCBmaWxsID0gdGhpcy5zaW0uaXNXaW50ZXIgPyAnI0NCRTBFQycgOiAnIzRBNkI4Mic7XG4gICAgICAgIG92ZXJsYXlzICs9IGA8cmVjdCB4PVwiJHt4fVwiIHk9XCIke3kgLSA0fVwiIHdpZHRoPVwiJHtjb2xXICsgMC41fVwiIGhlaWdodD1cIjZcIiBmaWxsPVwiJHtmaWxsfVwiIC8+YDtcbiAgICAgIH1cbiAgICAgIGlmICh0aWxlLmhhc0xvY2spIHtcbiAgICAgICAgY29uc3QgbG9ja0NvbG9yID0gdGlsZS5sb2NrRGFtYWdlZCA/ICcjOUUzMzI5JyA6ICcjN0M1MDJCJztcbiAgICAgICAgb3ZlcmxheXMgKz0gYDxyZWN0IHg9XCIke3ggKyAyfVwiIHk9XCIke3kgLSAxMn1cIiB3aWR0aD1cIiR7Y29sVyAtIDR9XCIgaGVpZ2h0PVwiMTRcIiBmaWxsPVwiJHtsb2NrQ29sb3J9XCIgc3Ryb2tlPVwiIzJCMjExOFwiIHN0cm9rZS13aWR0aD1cIjFcIi8+YDtcbiAgICAgICAgLy8gTWl0cmUgZ2F0ZSBWLWxpbmVcbiAgICAgICAgb3ZlcmxheXMgKz0gYDxsaW5lIHgxPVwiJHt4ICsgY29sVyAvIDJ9XCIgeTE9XCIke3kgLSAxMn1cIiB4Mj1cIiR7eCArIGNvbFcgLyAyfVwiIHkyPVwiJHt5ICsgMn1cIiBzdHJva2U9XCIjRjRFQ0Q4XCIgc3Ryb2tlLXdpZHRoPVwiMS4yXCIvPmA7XG4gICAgICB9IGVsc2UgaWYgKHRpbGUuaXNTdGVwQm9yZGVyKSB7XG4gICAgICAgIC8vIERhc2hlZCBsb2NrLW5lZWRlZCBtYXJrZXJcbiAgICAgICAgb3ZlcmxheXMgKz0gYDxsaW5lIHgxPVwiJHt4fVwiIHkxPVwiJHt5IC0gMTZ9XCIgeDI9XCIke3h9XCIgeTI9XCIke3kgKyA0fVwiIHN0cm9rZT1cIiNDODhBMzZcIiBzdHJva2Utd2lkdGg9XCIxLjJcIiBzdHJva2UtZGFzaGFycmF5PVwiMiwyXCIvPmA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gSG92ZXIgY29sdW1uIGN1cnNvclxuICAgIGxldCBjdXJzb3IgPSAnJztcbiAgICBpZiAoaG92ZXIpIHtcbiAgICAgIGNvbnN0IGh4ID0gaG92ZXIuY29sICogY29sVztcbiAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLnNpbS5ncmlkW2hvdmVyLnJvd11baG92ZXIuY29sXTtcbiAgICAgIGN1cnNvciA9IGA8cmVjdCB4PVwiJHtoeH1cIiB5PVwiMlwiIHdpZHRoPVwiJHtjb2xXfVwiIGhlaWdodD1cIjc4XCIgZmlsbD1cInJnYmEoMjAwLDEzOCw1NCwwLjIyKVwiIHN0cm9rZT1cIiNDODhBMzZcIiBzdHJva2Utd2lkdGg9XCIxLjJcIi8+YDtcbiAgICAgIGNvbnN0IGZ0ID0gRUxFVkFUSU9OX0ZFRVRbdGlsZS5lbGV2YXRpb25dO1xuICAgICAgdGhpcy5lbEVsZXZSZWFkb3V0LnRleHRDb250ZW50ID0gYENvbCAke2hvdmVyLmNvbH0gXHUyMDIyICR7ZnR9IGZ0YDtcbiAgICAgIGlmICh0aWxlLmhhc0xvY2spIHtcbiAgICAgICAgdGhpcy5lbENyb3NzQ2FwdGlvbi50ZXh0Q29udGVudCA9IHRpbGUubG9ja0RhbWFnZWRcbiAgICAgICAgICA/ICdEYW1hZ2VkIFdvb2RlbiBMb2NrIEdhdGUgXHUyMDE0IENsaWNrIHRvIHJlcGFpciEnXG4gICAgICAgICAgOiBgU3RlcHBlZCBXb29kZW4gTG9jayAoJHtmdH0gZnQpOiBsaWZ0cy9sb3dlcnMgYmFyZ2VzIHNhZmVseS5gO1xuICAgICAgfSBlbHNlIGlmICh0aWxlLmlzU3RlcEJvcmRlcikge1xuICAgICAgICB0aGlzLmVsQ3Jvc3NDYXB0aW9uLnRleHRDb250ZW50ID0gYEVzY2FycG1lbnQgRHJvcCB0byAke2Z0fSBmdCBcdTIwMTQgUGxhY2UgYSBDYW5hbCBMb2NrIGhlcmUhYDtcbiAgICAgIH0gZWxzZSBpZiAodGlsZS50ZXJyYWluID09PSAnbGFrZScgfHwgdGlsZS50ZXJyYWluID09PSAncml2ZXInKSB7XG4gICAgICAgIHRoaXMuZWxDcm9zc0NhcHRpb24udGV4dENvbnRlbnQgPSBgTmF2aWdhYmxlIFdhdGVyd2F5ICgke2Z0fSBmdCkgXHUyMDE0IElkZWFsIGZvciBTdGVhbWJvYXRzLmA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmVsQ3Jvc3NDYXB0aW9uLnRleHRDb250ZW50ID0gYEVsZXZhdGlvbiAke2Z0fSBmdCBcdTIwMTQgRGlnIGZsYXQgQ2FuYWwgb3IgbGF5IFJhaWxyb2FkLmA7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZWxFbGV2UmVhZG91dC50ZXh0Q29udGVudCA9ICc1NzBmdCBcdTIxOTIgMGZ0JztcbiAgICAgIHRoaXMuZWxDcm9zc0NhcHRpb24udGV4dENvbnRlbnQgPSAnUm93IDQgRXJpZSBDYW5hbCBwcm9maWxlOiAzIHN0ZXBwZWQgZHJvcHMgZnJvbSBMYWtlIEVyaWUgdG8gSHVkc29uLic7XG4gICAgfVxuXG4gICAgdGhpcy5lbENyb3NzU3ZnLmlubmVySFRNTCA9IGBcbiAgICAgIDxyZWN0IHg9XCIwXCIgeT1cIjBcIiB3aWR0aD1cIjI0MFwiIGhlaWdodD1cIjgyXCIgZmlsbD1cIiNGNEVDRDhcIi8+XG4gICAgICA8cGF0aCBkPVwiJHt0ZXJyYWluUGF0aH1cIiBmaWxsPVwiIzlBQTk4NFwiIHN0cm9rZT1cIiMyQjIxMThcIiBzdHJva2Utd2lkdGg9XCIxLjRcIi8+XG4gICAgICAke292ZXJsYXlzfVxuICAgICAgJHtjdXJzb3J9XG4gICAgICA8dGV4dCB4PVwiNFwiIHk9XCIxMVwiIGZvbnQtc2l6ZT1cIjhcIiBmb250LWZhbWlseT1cIlNwZWN0cmFsLCBzZXJpZlwiIGZpbGw9XCIjMkIyMTE4XCIgZm9udC13ZWlnaHQ9XCI3MDBcIj5MYWtlIEVyaWUgNTcwZnQ8L3RleHQ+XG4gICAgICA8dGV4dCB4PVwiMTc2XCIgeT1cIjM2XCIgZm9udC1zaXplPVwiOFwiIGZvbnQtZmFtaWx5PVwiU3BlY3RyYWwsIHNlcmlmXCIgZmlsbD1cIiMyQjIxMThcIiBmb250LXdlaWdodD1cIjcwMFwiPkh1ZHNvbiAwZnQ8L3RleHQ+XG4gICAgYDtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEVMRVZBVElPTl9GRUVULCBHUklEX0NPTFMsIEdSSURfUk9XUywgUEFMRVRURSB9IGZyb20gJy4uL2NvbmZpZyc7XG5pbXBvcnQgdHlwZSB7IEdhbWVTaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IFVJQ29udHJvbGxlciB9IGZyb20gJy4uL3VpJztcbmltcG9ydCB0eXBlIHsgSHViQ2l0eSwgVHJhbnNwb3J0TW9kZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIEJvYXJkTGF5b3V0IHtcbiAgdGlsZVNpemU6IG51bWJlcjtcbiAgb3JpZ2luWDogbnVtYmVyO1xuICBvcmlnaW5ZOiBudW1iZXI7XG4gIGJvYXJkVzogbnVtYmVyO1xuICBib2FyZEg6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBHYW1lU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSB1aSE6IFVJQ29udHJvbGxlcjtcblxuICBwcml2YXRlIGxheW91dDogQm9hcmRMYXlvdXQgPSB7XG4gICAgdGlsZVNpemU6IDU2LFxuICAgIG9yaWdpblg6IDQwLFxuICAgIG9yaWdpblk6IDgwLFxuICAgIGJvYXJkVzogODk2LFxuICAgIGJvYXJkSDogNTA0LFxuICB9O1xuXG4gIHByaXZhdGUgYmdUaWxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgc3RhdGljR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGR5bmFtaWNHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgaG92ZXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSBlbGV2VGV4dHM6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0W10gPSBbXTtcbiAgcHJpdmF0ZSB3YXRlckxhYmVsczogUGhhc2VyLkdhbWVPYmplY3RzLlRleHRbXSA9IFtdO1xuICBwcml2YXRlIGh1YlNwcml0ZXMgPSBuZXcgTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZT4oKTtcbiAgcHJpdmF0ZSBodWJMYWJlbHMgPSBuZXcgTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ+KCk7XG4gIHByaXZhdGUgd2FyZWhvdXNlU3ByaXRlczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSB2ZWhpY2xlU3ByaXRlcyA9IG5ldyBNYXA8bnVtYmVyLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgcG9wVGV4dHMgPSBuZXcgTWFwPG51bWJlciwgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ+KCk7XG5cbiAgcHJpdmF0ZSBncmlkRGlydHkgPSB0cnVlO1xuICBwcml2YXRlIHB1bHNlQ2xvY2sgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdNYXBTY2VuZScpO1xuICB9XG5cbiAgaW5pdChkYXRhOiB7IHNpbTogR2FtZVNpbXVsYXRpb247IHVpOiBVSUNvbnRyb2xsZXIgfSk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gZGF0YS5zaW07XG4gICAgdGhpcy51aSA9IGRhdGEudWk7XG4gICAgdGhpcy5ncmlkRGlydHkgPSB0cnVlO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BhcmNobWVudF90aWxlJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9wYXJjaG1lbnRfdGlsZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ3Rvd25fdGllcnMnLCAnYXNzZXRzL3Nwcml0ZXMvdG93bl90aWVyc180eDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICB9KTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NhbmFsX2JhcmdlJywgJ2Fzc2V0cy9zcHJpdGVzL2NhbmFsX2JhcmdlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RlYW1ib2F0JywgJ2Fzc2V0cy9zcHJpdGVzL3N0ZWFtYm9hdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dhZ29uJywgJ2Fzc2V0cy9zcHJpdGVzL3dhZ29uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbG9jb21vdGl2ZScsICdhc3NldHMvc3ByaXRlcy9sb2NvbW90aXZlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2FyZWhvdXNlJywgJ2Fzc2V0cy9zcHJpdGVzL3dhcmVob3VzZS5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICAvLyBTZWFtbGVzcyBwYXJjaG1lbnQgcGFwZXIgYmFja2Ryb3BcbiAgICB0aGlzLmJnVGlsZSA9IHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZSgwLCAwLCB0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCwgJ3BhcmNobWVudF90aWxlJylcbiAgICAgIC5zZXRPcmlnaW4oMCwgMClcbiAgICAgIC5zZXREZXB0aCgwKTtcblxuICAgIHRoaXMuc3RhdGljR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLmR5bmFtaWNHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEyKTtcbiAgICB0aGlzLmhvdmVyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyNCk7XG5cbiAgICAvLyBFbGV2YXRpb24gaGVhZGVyIGxhYmVscyAmIHdhdGVyIGJvZHkgY2FwdGlvbnNcbiAgICBjb25zdCBlbGV2RGVmczogQXJyYXk8eyBjb2w6IG51bWJlcjsgbGFiZWw6IHN0cmluZyB9PiA9IFtcbiAgICAgIHsgY29sOiAyLjUsIGxhYmVsOiAnTEFLRSBFUklFIFBMQVRFQVUgXHUyMDIyIDU3MCBGVCcgfSxcbiAgICAgIHsgY29sOiA3LjUsIGxhYmVsOiAnR0VORVNFRSBURVJSQUNFIFx1MjAyMiA0MjAgRlQnIH0sXG4gICAgICB7IGNvbDogMTEsIGxhYmVsOiAnTU9IQVdLIFx1MjAyMiAyMjAgRlQnIH0sXG4gICAgICB7IGNvbDogMTQsIGxhYmVsOiAnSFVEU09OIFx1MjAyMiAwIEZUJyB9LFxuICAgIF07XG4gICAgdGhpcy5lbGV2VGV4dHMgPSBlbGV2RGVmcy5tYXAoKGQpID0+XG4gICAgICB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBkLmxhYmVsLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMyQjIxMTgnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ0LDIzNiwyMTYsMC44MiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgICAgLnNldERlcHRoKDYpXG4gICAgICAgIC5zZXREYXRhKCdjb2wnLCBkLmNvbClcbiAgICApO1xuXG4gICAgdGhpcy53YXRlckxhYmVscyA9IFtcbiAgICAgIHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICdMQUtFIEVSSUUnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdpdGFsaWMgYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjRjRFQ0Q4JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldEFscGhhKDAuNzUpXG4gICAgICAgIC5zZXREZXB0aCg1KVxuICAgICAgICAuc2V0RGF0YSgnZ3JpZFBvcycsIHsgY29sOiAzLjEsIHJvdzogNC4xIH0pLFxuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgJ0hVRFNPTlxcblJJVkVSJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnaXRhbGljIGJvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI0Y0RUNEOCcsXG4gICAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgICAuc2V0QWxwaGEoMC43OClcbiAgICAgICAgLnNldERlcHRoKDUpXG4gICAgICAgIC5zZXREYXRhKCdncmlkUG9zJywgeyBjb2w6IDE0LjUsIHJvdzogMy4wIH0pLFxuICAgIF07XG5cbiAgICAvLyBIdWIgc3ByaXRlcyAmIGxhYmVsc1xuICAgIHRoaXMuaHViU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuaHViTGFiZWxzLmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBodWIgb2YgdGhpcy5zaW0uaHVicykge1xuICAgICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgICAgLnNwcml0ZSgwLCAwLCAndG93bl90aWVycycsIGh1Yi50aWVyIC0gMSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNTUpXG4gICAgICAgIC5zZXREZXB0aCgxMCk7XG4gICAgICB0aGlzLmh1YlNwcml0ZXMuc2V0KGh1Yi5pZCwgc3ByKTtcblxuICAgICAgY29uc3QgbGJsID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgaHViLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzJCMjExOCcsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDQsMjM2LDIxNiwwLjkpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDApXG4gICAgICAgIC5zZXREZXB0aCgyMCk7XG4gICAgICB0aGlzLmh1YkxhYmVscy5zZXQoaHViLmlkLCBsYmwpO1xuICAgIH1cblxuICAgIHRoaXMuY29tcHV0ZUJvYXJkTGF5b3V0KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnJlYnVpbGRTdGF0aWNNYXAoKTtcblxuICAgIC8vIFBvaW50ZXIgaW50ZXJhY3Rpb25zXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocDogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGNvbnN0IGNlbGwgPSB0aGlzLnNjcmVlblRvR3JpZChwLngsIHAueSk7XG4gICAgICBjb25zdCBwcmV2ID0gdGhpcy5zaW0uaG92ZXJlZFRpbGU7XG4gICAgICBpZiAoY2VsbD8uY29sICE9PSBwcmV2Py5jb2wgfHwgY2VsbD8ucm93ICE9PSBwcmV2Py5yb3cpIHtcbiAgICAgICAgdGhpcy5zaW0uaG92ZXJlZFRpbGUgPSBjZWxsO1xuICAgICAgICB0aGlzLnVpLnJlbmRlckNyb3NzU2VjdGlvbigpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocDogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGNvbnN0IGNlbGwgPSB0aGlzLnNjcmVlblRvR3JpZChwLngsIHAueSk7XG4gICAgICBpZiAoY2VsbCkge1xuICAgICAgICB0aGlzLnNpbS5ob3ZlcmVkVGlsZSA9IGNlbGw7XG4gICAgICAgIHRoaXMuc2ltLmNsaWNrVGlsZShjZWxsLmNvbCwgY2VsbC5yb3cpO1xuICAgICAgICB0aGlzLnVpLnJlbmRlckNyb3NzU2VjdGlvbigpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgY29uc3Qgb25HcmlkQ2hhbmdlZCA9ICgpID0+IHtcbiAgICAgIHRoaXMuZ3JpZERpcnR5ID0gdHJ1ZTtcbiAgICB9O1xuICAgIHRoaXMuc2ltLm9uKCdncmlkQ2hhbmdlZCcsIG9uR3JpZENoYW5nZWQpO1xuXG4gICAgY29uc3Qgb25SZXNpemUgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMuY29tcHV0ZUJvYXJkTGF5b3V0KGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgICAgdGhpcy5ncmlkRGlydHkgPSB0cnVlO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5vZmYoJ2dyaWRDaGFuZ2VkJywgb25HcmlkQ2hhbmdlZCk7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgb25SZXNpemUpO1xuICAgICAgdGhpcy52ZWhpY2xlU3ByaXRlcy5mb3JFYWNoKChzKSA9PiBzLmRlc3Ryb3koKSk7XG4gICAgICB0aGlzLnZlaGljbGVTcHJpdGVzLmNsZWFyKCk7XG4gICAgICB0aGlzLnBvcFRleHRzLmZvckVhY2goKHQpID0+IHQuZGVzdHJveSgpKTtcbiAgICAgIHRoaXMucG9wVGV4dHMuY2xlYXIoKTtcbiAgICAgIHRoaXMud2FyZWhvdXNlU3ByaXRlcy5mb3JFYWNoKCh3KSA9PiB3LmRlc3Ryb3koKSk7XG4gICAgICB0aGlzLndhcmVob3VzZVNwcml0ZXMgPSBbXTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZUJvYXJkTGF5b3V0KHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5iZ1RpbGUuc2V0U2l6ZSh3LCBoKTtcblxuICAgIC8vIFJlc2VydmUgc3BhY2UgZm9yIHRvcCBiYXIsIGJvdHRvbSB0b29sYmFyLCBhbmQgZGVza3RvcCByaWdodCBsZWRnZXJcbiAgICBjb25zdCBpc0Rlc2t0b3BXaWRlID0gdyA+IDk2MDtcbiAgICBjb25zdCBpc1Nob3J0UGhvbmUgPSBoIDw9IDQ4MDtcbiAgICBjb25zdCBwYWRMZWZ0ID0gMTQ7XG4gICAgY29uc3QgcGFkUmlnaHQgPSBpc0Rlc2t0b3BXaWRlID8gMjg2IDogMTQ7XG4gICAgY29uc3QgcGFkVG9wID0gaXNTaG9ydFBob25lID8gNzIgOiAxMDA7XG4gICAgY29uc3QgcGFkQm90dG9tID0gaXNTaG9ydFBob25lID8gNTIgOiA3MDtcblxuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDI0MCwgdyAtIHBhZExlZnQgLSBwYWRSaWdodCk7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMTYwLCBoIC0gcGFkVG9wIC0gcGFkQm90dG9tKTtcblxuICAgIGNvbnN0IHRpbGVTaXplID0gTWF0aC5mbG9vcihNYXRoLm1pbihhdmFpbFcgLyBHUklEX0NPTFMsIGF2YWlsSCAvIEdSSURfUk9XUykpO1xuICAgIGNvbnN0IGJvYXJkVyA9IHRpbGVTaXplICogR1JJRF9DT0xTO1xuICAgIGNvbnN0IGJvYXJkSCA9IHRpbGVTaXplICogR1JJRF9ST1dTO1xuICAgIGNvbnN0IG9yaWdpblggPSBNYXRoLmZsb29yKHBhZExlZnQgKyAoYXZhaWxXIC0gYm9hcmRXKSAvIDIpO1xuICAgIGNvbnN0IG9yaWdpblkgPSBNYXRoLmZsb29yKHBhZFRvcCArIChhdmFpbEggLSBib2FyZEgpIC8gMik7XG5cbiAgICB0aGlzLmxheW91dCA9IHsgdGlsZVNpemUsIG9yaWdpblgsIG9yaWdpblksIGJvYXJkVywgYm9hcmRIIH07XG4gICAgdGhpcy5wb3NpdGlvblN0YXRpY0xhYmVscygpO1xuICB9XG5cbiAgcHJpdmF0ZSBncmlkVG9Xb3JsZChjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLmxheW91dC5vcmlnaW5YICsgKGNvbCArIDAuNSkgKiB0aGlzLmxheW91dC50aWxlU2l6ZSxcbiAgICAgIHk6IHRoaXMubGF5b3V0Lm9yaWdpblkgKyAocm93ICsgMC41KSAqIHRoaXMubGF5b3V0LnRpbGVTaXplLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHNjcmVlblRvR3JpZChweDogbnVtYmVyLCBweTogbnVtYmVyKTogeyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXIgfSB8IG51bGwge1xuICAgIGNvbnN0IGNvbCA9IE1hdGguZmxvb3IoKHB4IC0gdGhpcy5sYXlvdXQub3JpZ2luWCkgLyB0aGlzLmxheW91dC50aWxlU2l6ZSk7XG4gICAgY29uc3Qgcm93ID0gTWF0aC5mbG9vcigocHkgLSB0aGlzLmxheW91dC5vcmlnaW5ZKSAvIHRoaXMubGF5b3V0LnRpbGVTaXplKTtcbiAgICBpZiAoY29sIDwgMCB8fCBjb2wgPj0gR1JJRF9DT0xTIHx8IHJvdyA8IDAgfHwgcm93ID49IEdSSURfUk9XUykgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHsgY29sLCByb3cgfTtcbiAgfVxuXG4gIHByaXZhdGUgcG9zaXRpb25TdGF0aWNMYWJlbHMoKTogdm9pZCB7XG4gICAgY29uc3QgeyBvcmlnaW5YLCBvcmlnaW5ZLCB0aWxlU2l6ZSB9ID0gdGhpcy5sYXlvdXQ7XG4gICAgZm9yIChjb25zdCB0eHQgb2YgdGhpcy5lbGV2VGV4dHMpIHtcbiAgICAgIGNvbnN0IGNvbCA9IHR4dC5nZXREYXRhKCdjb2wnKSBhcyBudW1iZXI7XG4gICAgICB0eHQuc2V0UG9zaXRpb24ob3JpZ2luWCArIGNvbCAqIHRpbGVTaXplLCBvcmlnaW5ZICsgNCk7XG4gICAgICB0eHQuc2V0Rm9udFNpemUodGlsZVNpemUgPCA0MCA/ICc5cHgnIDogJzExcHgnKTtcbiAgICB9XG4gICAgZm9yIChjb25zdCB0eHQgb2YgdGhpcy53YXRlckxhYmVscykge1xuICAgICAgY29uc3QgcG9zID0gdHh0LmdldERhdGEoJ2dyaWRQb3MnKSBhcyB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9O1xuICAgICAgdHh0LnNldFBvc2l0aW9uKG9yaWdpblggKyBwb3MuY29sICogdGlsZVNpemUsIG9yaWdpblkgKyBwb3Mucm93ICogdGlsZVNpemUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVidWlsZFN0YXRpY01hcCgpOiB2b2lkIHtcbiAgICB0aGlzLmdyaWREaXJ0eSA9IGZhbHNlO1xuICAgIGNvbnN0IGcgPSB0aGlzLnN0YXRpY0dmeDtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBjb25zdCB7IG9yaWdpblgsIG9yaWdpblksIHRpbGVTaXplLCBib2FyZFcsIGJvYXJkSCB9ID0gdGhpcy5sYXlvdXQ7XG4gICAgY29uc3QgaXNXaW50ZXIgPSB0aGlzLnNpbS5pc1dpbnRlcjtcblxuICAgIC8vIE91dGVyIGVuZ3JhdmVkIG1hcCBmcmFtZVxuICAgIGcuZmlsbFN0eWxlKFBBTEVUVEUucGFyY2htZW50RGFyaywgMC40NSk7XG4gICAgZy5maWxsUmVjdChvcmlnaW5YIC0gNSwgb3JpZ2luWSAtIDUsIGJvYXJkVyArIDEwLCBib2FyZEggKyAxMCk7XG4gICAgZy5saW5lU3R5bGUoMi41LCBQQUxFVFRFLmluaywgMSk7XG4gICAgZy5zdHJva2VSZWN0KG9yaWdpblggLSA0LCBvcmlnaW5ZIC0gNCwgYm9hcmRXICsgOCwgYm9hcmRIICsgOCk7XG4gICAgZy5saW5lU3R5bGUoMSwgUEFMRVRURS5icmFzcywgMC45KTtcbiAgICBnLnN0cm9rZVJlY3Qob3JpZ2luWCAtIDEsIG9yaWdpblkgLSAxLCBib2FyZFcgKyAyLCBib2FyZEggKyAyKTtcblxuICAgIGNvbnN0IGVsZXZDb2xvcnM6IFJlY29yZDwwIHwgMSB8IDIgfCAzLCBudW1iZXI+ID0ge1xuICAgICAgMzogUEFMRVRURS5zYWdlMyxcbiAgICAgIDI6IFBBTEVUVEUuc2FnZTIsXG4gICAgICAxOiBQQUxFVFRFLnNhZ2UxLFxuICAgICAgMDogUEFMRVRURS5zYWdlMCxcbiAgICB9O1xuXG4gICAgLy8gMS4gVGVycmFpbiB0aWxlcyAobGFuZCBlbGV2YXRpb24gYmFuZHMgKyBuYXR1cmFsIHdhdGVyd2F5cylcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLnNpbS5ncmlkW3JdW2NdO1xuICAgICAgICBjb25zdCB4ID0gb3JpZ2luWCArIGMgKiB0aWxlU2l6ZTtcbiAgICAgICAgY29uc3QgeSA9IG9yaWdpblkgKyByICogdGlsZVNpemU7XG5cbiAgICAgICAgaWYgKHRpbGUudGVycmFpbiA9PT0gJ2xha2UnIHx8IHRpbGUudGVycmFpbiA9PT0gJ3JpdmVyJykge1xuICAgICAgICAgIGcuZmlsbFN0eWxlKGlzV2ludGVyID8gUEFMRVRURS5pY2UgOiBQQUxFVFRFLndhdGVyLCAwLjk1KTtcbiAgICAgICAgICBnLmZpbGxSZWN0KHgsIHksIHRpbGVTaXplLCB0aWxlU2l6ZSk7XG4gICAgICAgICAgLy8gRW5ncmF2ZWQgaG9yaXpvbnRhbCB3YXRlciBoYXRjaGluZyAvIHdpbnRlciBpY2UgY3JhY2tzXG4gICAgICAgICAgZy5saW5lU3R5bGUoMSwgaXNXaW50ZXIgPyAweDhlYTliYSA6IDB4MzU1MDY0LCAwLjQ1KTtcbiAgICAgICAgICBmb3IgKGxldCB3eSA9IDg7IHd5IDwgdGlsZVNpemU7IHd5ICs9IDEyKSB7XG4gICAgICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICAgICAgZy5tb3ZlVG8oeCArIDUsIHkgKyB3eSk7XG4gICAgICAgICAgICBnLmxpbmVUbyh4ICsgdGlsZVNpemUgLSA2LCB5ICsgd3kpO1xuICAgICAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGcuZmlsbFN0eWxlKGVsZXZDb2xvcnNbdGlsZS5lbGV2YXRpb25dLCBpc1dpbnRlciA/IDAuMzUgOiAwLjQ4KTtcbiAgICAgICAgICBnLmZpbGxSZWN0KHgsIHksIHRpbGVTaXplLCB0aWxlU2l6ZSk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTdWJ0bGUgY2FydG9ncmFwaGljIGdyaWRcbiAgICAgICAgZy5saW5lU3R5bGUoMSwgUEFMRVRURS5pbmssIDAuMTQpO1xuICAgICAgICBnLnN0cm9rZVJlY3QoeCwgeSwgdGlsZVNpemUsIHRpbGVTaXplKTtcblxuICAgICAgICAvLyBFc2NhcnBtZW50IGVsZXZhdGlvbiBzdGVwIGhhdGNoaW5nIGFsb25nIHRoZSB3ZXN0IGVkZ2Ugb2YgY29sdW1ucyA2LCAxMCwgMTNcbiAgICAgICAgaWYgKHRpbGUuaXNTdGVwQm9yZGVyKSB7XG4gICAgICAgICAgZy5saW5lU3R5bGUoMiwgUEFMRVRURS5pbmssIDAuNik7XG4gICAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgICBnLm1vdmVUbyh4ICsgMSwgeSk7XG4gICAgICAgICAgZy5saW5lVG8oeCArIDEsIHkgKyB0aWxlU2l6ZSk7XG4gICAgICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgICAvLyBDb250b3VyIGhhY2h1cmUgdGlja3Mgc2hvd2luZyBkb3duaGlsbCBzbG9wZSBlYXN0XG4gICAgICAgICAgZy5saW5lU3R5bGUoMS4yLCBQQUxFVFRFLmJyYXNzRGFyaywgMC44NSk7XG4gICAgICAgICAgZm9yIChsZXQgaHkgPSA2OyBoeSA8IHRpbGVTaXplOyBoeSArPSAxMCkge1xuICAgICAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgICAgIGcubW92ZVRvKHggKyAxLCB5ICsgaHkpO1xuICAgICAgICAgICAgZy5saW5lVG8oeCArIDgsIHkgKyBoeSk7XG4gICAgICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBXYWdvbiBUdXJucGlrZXMgKGRhc2hlZCB3YXJtIHNlcGlhIHJvYWQpXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0aWxlID0gdGhpcy5zaW0uZ3JpZFtyXVtjXTtcbiAgICAgICAgaWYgKCF0aWxlLmhhc1R1cm5waWtlKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgY3ggPSBvcmlnaW5YICsgKGMgKyAwLjUpICogdGlsZVNpemU7XG4gICAgICAgIGNvbnN0IGN5ID0gb3JpZ2luWSArIChyICsgMC41KSAqIHRpbGVTaXplO1xuICAgICAgICBjb25zdCBuZWlnaGJvcnMgPSBbXG4gICAgICAgICAgWzEsIDBdLFxuICAgICAgICAgIFstMSwgMF0sXG4gICAgICAgICAgWzAsIDFdLFxuICAgICAgICAgIFswLCAtMV0sXG4gICAgICAgIF07XG4gICAgICAgIGcubGluZVN0eWxlKE1hdGgubWF4KDMsIHRpbGVTaXplICogMC4xMiksIFBBTEVUVEUudHVybnBpa2UsIDAuOSk7XG4gICAgICAgIGZvciAoY29uc3QgW2RjLCBkcl0gb2YgbmVpZ2hib3JzKSB7XG4gICAgICAgICAgY29uc3QgbmMgPSBjICsgZGM7XG4gICAgICAgICAgY29uc3QgbnIgPSByICsgZHI7XG4gICAgICAgICAgaWYgKG5jID49IDAgJiYgbmMgPCBHUklEX0NPTFMgJiYgbnIgPj0gMCAmJiBuciA8IEdSSURfUk9XUykge1xuICAgICAgICAgICAgY29uc3QgbnQgPSB0aGlzLnNpbS5ncmlkW25yXVtuY107XG4gICAgICAgICAgICBpZiAobnQuaGFzVHVybnBpa2UgfHwgbnQuaHViSWQgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgICAgICAgZy5tb3ZlVG8oY3gsIGN5KTtcbiAgICAgICAgICAgICAgZy5saW5lVG8oY3ggKyBkYyAqIHRpbGVTaXplICogMC41LCBjeSArIGRyICogdGlsZVNpemUgKiAwLjUpO1xuICAgICAgICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBDYW5hbHMgKHN0b25lLWJhbmtlZCBzbGF0ZS1ibHVlIGNoYW5uZWxzKVxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IHRoaXMuc2ltLmdyaWRbcl1bY107XG4gICAgICAgIGlmICghdGlsZS5oYXNDYW5hbCAmJiAhdGlsZS5oYXNMb2NrKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgY3ggPSBvcmlnaW5YICsgKGMgKyAwLjUpICogdGlsZVNpemU7XG4gICAgICAgIGNvbnN0IGN5ID0gb3JpZ2luWSArIChyICsgMC41KSAqIHRpbGVTaXplO1xuICAgICAgICBjb25zdCBjYW5hbFcgPSBNYXRoLm1heCgxMCwgdGlsZVNpemUgKiAwLjM0KTtcblxuICAgICAgICBjb25zdCBjb25uZWN0ID0gKGRjOiBudW1iZXIsIGRyOiBudW1iZXIpID0+IHtcbiAgICAgICAgICBjb25zdCBuYyA9IGMgKyBkYztcbiAgICAgICAgICBjb25zdCBuciA9IHIgKyBkcjtcbiAgICAgICAgICBpZiAobmMgPCAwIHx8IG5jID49IEdSSURfQ09MUyB8fCBuciA8IDAgfHwgbnIgPj0gR1JJRF9ST1dTKSByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgY29uc3QgbnQgPSB0aGlzLnNpbS5ncmlkW25yXVtuY107XG4gICAgICAgICAgcmV0dXJuIG50Lmhhc0NhbmFsIHx8IG50Lmhhc0xvY2sgfHwgbnQuaHViSWQgIT09IG51bGwgfHwgbnQudGVycmFpbiAhPT0gJ2xhbmQnO1xuICAgICAgICB9O1xuXG4gICAgICAgIC8vIFN0b25lIHRvd3BhdGggYm9yZGVyXG4gICAgICAgIGcuZmlsbFN0eWxlKFBBTEVUVEUuaW5rLCAwLjg1KTtcbiAgICAgICAgZy5maWxsUmVjdChjeCAtIGNhbmFsVyAvIDIgLSAyLCBjeSAtIGNhbmFsVyAvIDIgLSAyLCBjYW5hbFcgKyA0LCBjYW5hbFcgKyA0KTtcbiAgICAgICAgaWYgKGNvbm5lY3QoMSwgMCkpIGcuZmlsbFJlY3QoY3gsIGN5IC0gY2FuYWxXIC8gMiAtIDIsIHRpbGVTaXplIC8gMiwgY2FuYWxXICsgNCk7XG4gICAgICAgIGlmIChjb25uZWN0KC0xLCAwKSkgZy5maWxsUmVjdChjeCAtIHRpbGVTaXplIC8gMiwgY3kgLSBjYW5hbFcgLyAyIC0gMiwgdGlsZVNpemUgLyAyLCBjYW5hbFcgKyA0KTtcbiAgICAgICAgaWYgKGNvbm5lY3QoMCwgMSkpIGcuZmlsbFJlY3QoY3ggLSBjYW5hbFcgLyAyIC0gMiwgY3ksIGNhbmFsVyArIDQsIHRpbGVTaXplIC8gMik7XG4gICAgICAgIGlmIChjb25uZWN0KDAsIC0xKSkgZy5maWxsUmVjdChjeCAtIGNhbmFsVyAvIDIgLSAyLCBjeSAtIHRpbGVTaXplIC8gMiwgY2FuYWxXICsgNCwgdGlsZVNpemUgLyAyKTtcblxuICAgICAgICAvLyBDYW5hbCB3YXRlciBmaWxsXG4gICAgICAgIGcuZmlsbFN0eWxlKGlzV2ludGVyID8gUEFMRVRURS5pY2UgOiBQQUxFVFRFLmNhbmFsV2F0ZXIsIDEpO1xuICAgICAgICBnLmZpbGxSZWN0KGN4IC0gY2FuYWxXIC8gMiwgY3kgLSBjYW5hbFcgLyAyLCBjYW5hbFcsIGNhbmFsVyk7XG4gICAgICAgIGlmIChjb25uZWN0KDEsIDApKSBnLmZpbGxSZWN0KGN4LCBjeSAtIGNhbmFsVyAvIDIsIHRpbGVTaXplIC8gMiwgY2FuYWxXKTtcbiAgICAgICAgaWYgKGNvbm5lY3QoLTEsIDApKSBnLmZpbGxSZWN0KGN4IC0gdGlsZVNpemUgLyAyLCBjeSAtIGNhbmFsVyAvIDIsIHRpbGVTaXplIC8gMiwgY2FuYWxXKTtcbiAgICAgICAgaWYgKGNvbm5lY3QoMCwgMSkpIGcuZmlsbFJlY3QoY3ggLSBjYW5hbFcgLyAyLCBjeSwgY2FuYWxXLCB0aWxlU2l6ZSAvIDIpO1xuICAgICAgICBpZiAoY29ubmVjdCgwLCAtMSkpIGcuZmlsbFJlY3QoY3ggLSBjYW5hbFcgLyAyLCBjeSAtIHRpbGVTaXplIC8gMiwgY2FuYWxXLCB0aWxlU2l6ZSAvIDIpO1xuXG4gICAgICAgIC8vIElmIG9uIGFuIGVzY2FycG1lbnQgc3RlcCBXSVRIT1VUIGEgbG9jaywgZHJhdyBhbiBhbWJlciBcIm5lZWRzIGxvY2tcIiB3YXJuaW5nIG91dGxpbmVcbiAgICAgICAgaWYgKHRpbGUuaXNTdGVwQm9yZGVyICYmICF0aWxlLmhhc0xvY2spIHtcbiAgICAgICAgICBnLmxpbmVTdHlsZSgyLCBQQUxFVFRFLmNyaW1zb24sIDAuOTUpO1xuICAgICAgICAgIGcuc3Ryb2tlUmVjdChcbiAgICAgICAgICAgIG9yaWdpblggKyBjICogdGlsZVNpemUgKyA0LFxuICAgICAgICAgICAgb3JpZ2luWSArIHIgKiB0aWxlU2l6ZSArIDQsXG4gICAgICAgICAgICB0aWxlU2l6ZSAtIDgsXG4gICAgICAgICAgICB0aWxlU2l6ZSAtIDhcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNC4gUmFpbHJvYWRzIChpcm9uIHR3aW4gcmFpbHMgKyBzbGVlcGVycylcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLnNpbS5ncmlkW3JdW2NdO1xuICAgICAgICBpZiAoIXRpbGUuaGFzUmFpbCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGN4ID0gb3JpZ2luWCArIChjICsgMC41KSAqIHRpbGVTaXplO1xuICAgICAgICBjb25zdCBjeSA9IG9yaWdpblkgKyAociArIDAuNSkgKiB0aWxlU2l6ZTtcbiAgICAgICAgY29uc3Qgb2Zmc2V0ID0gdGlsZVNpemUgKiAwLjIyO1xuXG4gICAgICAgIGcubGluZVN0eWxlKDIuNSwgUEFMRVRURS5pbmssIDAuOTUpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhjeCAtIHRpbGVTaXplICogMC41LCBjeSArIG9mZnNldCAtIDIpO1xuICAgICAgICBnLmxpbmVUbyhjeCArIHRpbGVTaXplICogMC41LCBjeSArIG9mZnNldCAtIDIpO1xuICAgICAgICBnLm1vdmVUbyhjeCAtIHRpbGVTaXplICogMC41LCBjeSArIG9mZnNldCArIDIpO1xuICAgICAgICBnLmxpbmVUbyhjeCArIHRpbGVTaXplICogMC41LCBjeSArIG9mZnNldCArIDIpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgICAvLyBDcm9zcyB0aWVzXG4gICAgICAgIGcubGluZVN0eWxlKDEuNSwgUEFMRVRURS53b29kLCAwLjkpO1xuICAgICAgICBmb3IgKGxldCB0eCA9IC10aWxlU2l6ZSAqIDAuNDU7IHR4IDw9IHRpbGVTaXplICogMC40NTsgdHggKz0gNykge1xuICAgICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgICAgZy5tb3ZlVG8oY3ggKyB0eCwgY3kgKyBvZmZzZXQgLSA1KTtcbiAgICAgICAgICBnLmxpbmVUbyhjeCArIHR4LCBjeSArIG9mZnNldCArIDUpO1xuICAgICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNS4gVXBkYXRlIEh1YiBzcHJpdGVzLCBsYWJlbHMgJiBzdG9uZSB3YXJlaG91c2Ugc3ByaXRlc1xuICAgIHRoaXMud2FyZWhvdXNlU3ByaXRlcy5mb3JFYWNoKCh3KSA9PiB3LmRlc3Ryb3koKSk7XG4gICAgdGhpcy53YXJlaG91c2VTcHJpdGVzID0gW107XG5cbiAgICBmb3IgKGNvbnN0IGh1YiBvZiB0aGlzLnNpbS5odWJzKSB7XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb1dvcmxkKGh1Yi5jb2wsIGh1Yi5yb3cpO1xuICAgICAgY29uc3Qgc3ByID0gdGhpcy5odWJTcHJpdGVzLmdldChodWIuaWQpO1xuICAgICAgaWYgKHNwcikge1xuICAgICAgICBzcHIuc2V0RnJhbWUoaHViLnRpZXIgLSAxKTtcbiAgICAgICAgc3ByLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSk7XG4gICAgICAgIC8vIFNjYWxlIHByb3BvcnRpb25hbGx5IHRvIHRpbGVTaXplIGFuZCB2aXNpYmx5IGdyb3cgcGVyIHRpZXJcbiAgICAgICAgY29uc3QgdGllck11bHQgPSBodWIudGllciA9PT0gMSA/IDAuOTYgOiBodWIudGllciA9PT0gMiA/IDEuMTIgOiAxLjI4O1xuICAgICAgICBjb25zdCB0YXJnZXRQeCA9IHRpbGVTaXplICogdGllck11bHQ7XG4gICAgICAgIHNwci5zZXRTY2FsZSh0YXJnZXRQeCAvIDUxMik7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGxibCA9IHRoaXMuaHViTGFiZWxzLmdldChodWIuaWQpO1xuICAgICAgaWYgKGxibCkge1xuICAgICAgICBjb25zdCBzdGFycyA9ICdcdTI2MDUnLnJlcGVhdChodWIudGllcik7XG4gICAgICAgIGNvbnN0IHN1YiA9IGh1Yi5yb2xlID09PSAnYXRsYW50aWMnID8gJ01hcmtldCcgOiBgJCR7aHViLmJlc3RDb3N0VG9OWX0vdGA7XG4gICAgICAgIGxibC5zZXRUZXh0KGAke2h1Yi5uYW1lfSAke3N0YXJzfVxcbiR7c3VifWApO1xuICAgICAgICBsYmwuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55ICsgdGlsZVNpemUgKiAwLjM0KTtcbiAgICAgICAgbGJsLnNldEZvbnRTaXplKHRpbGVTaXplIDwgNDIgPyAnOXB4JyA6ICcxMXB4Jyk7XG4gICAgICB9XG5cbiAgICAgIC8vIERyYXcgZXhwYW5kaW5nIHN0b25lIHdhcmVob3VzZXMgbmVhdGx5IGJlc2lkZSBlYWNoIGh1YlxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBodWIud2FyZWhvdXNlczsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHd4ID0gcG9zLnggKyAoaSAtIDAuOCkgKiAodGlsZVNpemUgKiAwLjM0KTtcbiAgICAgICAgY29uc3Qgd3kgPSBwb3MueSAtIHRpbGVTaXplICogMC40NDtcbiAgICAgICAgY29uc3Qgd2ggPSB0aGlzLmFkZFxuICAgICAgICAgIC5pbWFnZSh3eCwgd3ksICd3YXJlaG91c2UnKVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgICAgLnNldFNjYWxlKCh0aWxlU2l6ZSAqIDAuNDIpIC8gMjU2KVxuICAgICAgICAgIC5zZXREZXB0aCgxMSk7XG4gICAgICAgIHRoaXMud2FyZWhvdXNlU3ByaXRlcy5wdXNoKHdoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gZGVsdGEgLyAxMDAwO1xuICAgIHRoaXMucHVsc2VDbG9jayArPSBkdDtcbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIGlmICh0aGlzLmdyaWREaXJ0eSkge1xuICAgICAgdGhpcy5yZWJ1aWxkU3RhdGljTWFwKCk7XG4gICAgfVxuXG4gICAgdGhpcy5yZW5kZXJEeW5hbWljRWxlbWVudHMoKTtcbiAgICB0aGlzLnJlbmRlckhvdmVyUHJldmlldygpO1xuICAgIHRoaXMuc3luY1ZlaGljbGVzKCk7XG4gICAgdGhpcy5zeW5jRmxvYXRpbmdQb3BzKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckR5bmFtaWNFbGVtZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5keW5hbWljR2Z4O1xuICAgIGcuY2xlYXIoKTtcbiAgICBjb25zdCB7IG9yaWdpblgsIG9yaWdpblksIHRpbGVTaXplIH0gPSB0aGlzLmxheW91dDtcblxuICAgIC8vIDEuIFdvb2RlbiBDYW5hbCBMb2NrcyAodGltYmVyIGNoYW1iZXIgKyBhbmltYXRlZCBtaXRyZSBnYXRlcyArIHNhYm90ZXVyIHdhcm5pbmcpXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0aWxlID0gdGhpcy5zaW0uZ3JpZFtyXVtjXTtcbiAgICAgICAgaWYgKCF0aWxlLmhhc0xvY2spIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBjeCA9IG9yaWdpblggKyAoYyArIDAuNSkgKiB0aWxlU2l6ZTtcbiAgICAgICAgY29uc3QgY3kgPSBvcmlnaW5ZICsgKHIgKyAwLjUpICogdGlsZVNpemU7XG4gICAgICAgIGNvbnN0IGxvY2tXID0gdGlsZVNpemUgKiAwLjYyO1xuICAgICAgICBjb25zdCBsb2NrSCA9IHRpbGVTaXplICogMC41O1xuXG4gICAgICAgIC8vIE1hc29ucnkvdGltYmVyIGxvY2sgd2FsbHNcbiAgICAgICAgZy5maWxsU3R5bGUodGlsZS5sb2NrRGFtYWdlZCA/IFBBTEVUVEUuY3JpbXNvbiA6IFBBTEVUVEUud29vZCwgMSk7XG4gICAgICAgIGcuZmlsbFJlY3QoY3ggLSBsb2NrVyAvIDIsIGN5IC0gbG9ja0ggLyAyLCBsb2NrVywgNSk7XG4gICAgICAgIGcuZmlsbFJlY3QoY3ggLSBsb2NrVyAvIDIsIGN5ICsgbG9ja0ggLyAyIC0gNSwgbG9ja1csIDUpO1xuICAgICAgICBnLmxpbmVTdHlsZSgxLjUsIFBBTEVUVEUuaW5rLCAxKTtcbiAgICAgICAgZy5zdHJva2VSZWN0KGN4IC0gbG9ja1cgLyAyLCBjeSAtIGxvY2tIIC8gMiwgbG9ja1csIGxvY2tIKTtcblxuICAgICAgICAvLyBBbmltYXRlZCB3b29kZW4gbWl0cmUgZ2F0ZXMgc3dpbmdpbmcgb3BlbiB3aGVuIGJhcmdlcyBwYXNzXG4gICAgICAgIGNvbnN0IG9wZW5BbmdsZSA9IHRpbGUubG9ja0dhdGVPcGVuICogMC45O1xuICAgICAgICBjb25zdCBnYXRlTGVuID0gbG9ja0ggKiAwLjQ0O1xuICAgICAgICBjb25zdCBneCA9IGN4O1xuICAgICAgICBnLmxpbmVTdHlsZSgzLCBQQUxFVFRFLnBhcmNobWVudCwgMSk7XG4gICAgICAgIC8vIFVwcGVyIGxlYWZcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8oZ3gsIGN5IC0gbG9ja0ggLyAyICsgNCk7XG4gICAgICAgIGcubGluZVRvKGd4IC0gTWF0aC5zaW4ob3BlbkFuZ2xlKSAqIGdhdGVMZW4sIGN5IC0gbG9ja0ggLyAyICsgNCArIE1hdGguY29zKG9wZW5BbmdsZSkgKiBnYXRlTGVuKTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICAgIC8vIExvd2VyIGxlYWZcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8oZ3gsIGN5ICsgbG9ja0ggLyAyIC0gNCk7XG4gICAgICAgIGcubGluZVRvKGd4IC0gTWF0aC5zaW4ob3BlbkFuZ2xlKSAqIGdhdGVMZW4sIGN5ICsgbG9ja0ggLyAyIC0gNCAtIE1hdGguY29zKG9wZW5BbmdsZSkgKiBnYXRlTGVuKTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgICAgLy8gRmxhc2hpbmcgY3JpbXNvbiBzYWJvdGV1ciByaW5nIGlmIGRhbWFnZWRcbiAgICAgICAgaWYgKHRpbGUubG9ja0RhbWFnZWQpIHtcbiAgICAgICAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMucHVsc2VDbG9jayAqIDgpO1xuICAgICAgICAgIGcubGluZVN0eWxlKDMsIFBBTEVUVEUuY3JpbXNvbiwgMC40NSArIHB1bHNlICogMC41NSk7XG4gICAgICAgICAgZy5zdHJva2VDaXJjbGUoY3gsIGN5LCB0aWxlU2l6ZSAqICgwLjQyICsgcHVsc2UgKiAwLjEpKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIE1vcnNlIFRlbGVncmFwaCBMaW5lcyArIEFuaW1hdGVkIEVsZWN0cmljYWwgWmFwcyFcbiAgICBmb3IgKGNvbnN0IGxpbmsgb2YgdGhpcy5zaW0udGVsZWdyYXBocykge1xuICAgICAgY29uc3QgZnJvbSA9IHRoaXMuc2ltLmh1YnMuZmluZCgoaCkgPT4gaC5pZCA9PT0gbGluay5mcm9tSHViSWQpO1xuICAgICAgY29uc3QgdG8gPSB0aGlzLnNpbS5odWJzLmZpbmQoKGgpID0+IGguaWQgPT09IGxpbmsudG9IdWJJZCk7XG4gICAgICBpZiAoIWZyb20gfHwgIXRvKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHAxID0gdGhpcy5ncmlkVG9Xb3JsZChmcm9tLmNvbCwgZnJvbS5yb3cpO1xuICAgICAgY29uc3QgcDIgPSB0aGlzLmdyaWRUb1dvcmxkKHRvLmNvbCwgdG8ucm93KTtcbiAgICAgIGNvbnN0IHlPZmYgPSAtdGlsZVNpemUgKiAwLjM0O1xuXG4gICAgICAvLyBCcmFzcyB3aXJlXG4gICAgICBnLmxpbmVTdHlsZSgxLjgsIFBBTEVUVEUuYnJhc3NEYXJrLCAwLjg1KTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyhwMS54LCBwMS55ICsgeU9mZik7XG4gICAgICBnLmxpbmVUbyhwMi54LCBwMi55ICsgeU9mZik7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gVGVsZWdyYXBoIHBvbGVzIGF0IGVuZHBvaW50c1xuICAgICAgZy5saW5lU3R5bGUoMiwgUEFMRVRURS5pbmssIDAuOSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8ocDEueCwgcDEueSArIHlPZmYgLSA1KTtcbiAgICAgIGcubGluZVRvKHAxLngsIHAxLnkgKyB5T2ZmICsgNik7XG4gICAgICBnLm1vdmVUbyhwMi54LCBwMi55ICsgeU9mZiAtIDUpO1xuICAgICAgZy5saW5lVG8ocDIueCwgcDIueSArIHlPZmYgKyA2KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBaYXBwaW5nIE1vcnNlIHB1bHNlIHRyYXZlbGluZyBhbG9uZyB0aGUgd2lyZVxuICAgICAgaWYgKGxpbmsuemFwVGltZXIgPD0gMCkge1xuICAgICAgICBjb25zdCB6eCA9IFBoYXNlci5NYXRoLkxpbmVhcihwMS54LCBwMi54LCBsaW5rLnphcFByb2dyZXNzKTtcbiAgICAgICAgY29uc3QgenkgPSBQaGFzZXIuTWF0aC5MaW5lYXIocDEueSArIHlPZmYsIHAyLnkgKyB5T2ZmLCBsaW5rLnphcFByb2dyZXNzKTtcbiAgICAgICAgZy5maWxsU3R5bGUoMHhmZmRmN2EsIDEpO1xuICAgICAgICBnLmZpbGxDaXJjbGUoengsIHp5LCA0LjUpO1xuICAgICAgICBnLmxpbmVTdHlsZSgxLjUsIFBBTEVUVEUuYnJhc3MsIDAuOSk7XG4gICAgICAgIGcuc3Ryb2tlQ2lyY2xlKHp4LCB6eSwgNy41KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckhvdmVyUHJldmlldygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5ob3ZlckdmeDtcbiAgICBnLmNsZWFyKCk7XG4gICAgY29uc3QgaG92ZXIgPSB0aGlzLnNpbS5ob3ZlcmVkVGlsZTtcbiAgICBpZiAoIWhvdmVyIHx8IHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICBjb25zdCB7IG9yaWdpblgsIG9yaWdpblksIHRpbGVTaXplIH0gPSB0aGlzLmxheW91dDtcbiAgICBjb25zdCB4ID0gb3JpZ2luWCArIGhvdmVyLmNvbCAqIHRpbGVTaXplO1xuICAgIGNvbnN0IHkgPSBvcmlnaW5ZICsgaG92ZXIucm93ICogdGlsZVNpemU7XG4gICAgY29uc3QgdGlsZSA9IHRoaXMuc2ltLmdyaWRbaG92ZXIucm93XVtob3Zlci5jb2xdO1xuICAgIGNvbnN0IHRvb2wgPSB0aGlzLnNpbS5zZWxlY3RlZFRvb2w7XG5cbiAgICBsZXQgdmFsaWQgPSB0cnVlO1xuICAgIGlmICh0b29sID09PSAnY2FuYWwnKSB2YWxpZCA9IHRpbGUudGVycmFpbiA9PT0gJ2xhbmQnICYmIHRpbGUuaHViSWQgPT09IG51bGwgJiYgIXRpbGUuaGFzQ2FuYWwgJiYgIXRpbGUuaGFzTG9jaztcbiAgICBpZiAodG9vbCA9PT0gJ2xvY2snKSB2YWxpZCA9IHRpbGUudGVycmFpbiA9PT0gJ2xhbmQnICYmIHRpbGUuaHViSWQgPT09IG51bGwgJiYgdGlsZS5pc1N0ZXBCb3JkZXIgJiYgIXRpbGUuaGFzTG9jaztcbiAgICBpZiAodG9vbCA9PT0gJ3N0ZWFtYm9hdCcpIHZhbGlkID0gdGlsZS50ZXJyYWluID09PSAnbGFrZScgfHwgdGlsZS50ZXJyYWluID09PSAncml2ZXInO1xuICAgIGlmICh0b29sID09PSAncmFpbCcpIHZhbGlkID0gdGhpcy5zaW0ucmFpbFVubG9ja2VkICYmIHRpbGUudGVycmFpbiA9PT0gJ2xhbmQnICYmIHRpbGUuaHViSWQgPT09IG51bGwgJiYgIXRpbGUuaGFzUmFpbDtcbiAgICBpZiAodGlsZS5oYXNMb2NrICYmIHRpbGUubG9ja0RhbWFnZWQpIHZhbGlkID0gdHJ1ZTtcblxuICAgIGNvbnN0IHN0cm9rZUNvbG9yID0gdmFsaWQgPyBQQUxFVFRFLmJyYXNzIDogUEFMRVRURS5jcmltc29uO1xuICAgIGcuZmlsbFN0eWxlKHN0cm9rZUNvbG9yLCAwLjE2KTtcbiAgICBnLmZpbGxSZWN0KHggKyAxLCB5ICsgMSwgdGlsZVNpemUgLSAyLCB0aWxlU2l6ZSAtIDIpO1xuICAgIGcubGluZVN0eWxlKDIuNSwgc3Ryb2tlQ29sb3IsIDAuOTUpO1xuICAgIGcuc3Ryb2tlUmVjdCh4ICsgMSwgeSArIDEsIHRpbGVTaXplIC0gMiwgdGlsZVNpemUgLSAyKTtcblxuICAgIC8vIEhpZ2hsaWdodCBhbGwgZXNjYXJwbWVudCBzdGVwIHRpbGVzIHN1YnRseSB3aGVuIExvY2sgdG9vbCBpcyBzZWxlY3RlZFxuICAgIGlmICh0b29sID09PSAnbG9jaycpIHtcbiAgICAgIGcubGluZVN0eWxlKDEuNSwgUEFMRVRURS5icmFzcywgMC41NSk7XG4gICAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgICBjb25zdCB0ID0gdGhpcy5zaW0uZ3JpZFtyXVtjXTtcbiAgICAgICAgICBpZiAodC5pc1N0ZXBCb3JkZXIgJiYgIXQuaGFzTG9jayAmJiB0Lmh1YklkID09PSBudWxsKSB7XG4gICAgICAgICAgICBnLnN0cm9rZVJlY3Qob3JpZ2luWCArIGMgKiB0aWxlU2l6ZSArIDMsIG9yaWdpblkgKyByICogdGlsZVNpemUgKyAzLCB0aWxlU2l6ZSAtIDYsIHRpbGVTaXplIC0gNik7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVmVoaWNsZXMoKTogdm9pZCB7XG4gICAgY29uc3QgeyB0aWxlU2l6ZSB9ID0gdGhpcy5sYXlvdXQ7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG5cbiAgICBjb25zdCB0ZXh0dXJlRm9yTW9kZTogUmVjb3JkPFRyYW5zcG9ydE1vZGUsIHN0cmluZz4gPSB7XG4gICAgICB3YWdvbjogJ3dhZ29uJyxcbiAgICAgIGNhbmFsOiAnY2FuYWxfYmFyZ2UnLFxuICAgICAgc3RlYW1ib2F0OiAnc3RlYW1ib2F0JyxcbiAgICAgIHJhaWw6ICdsb2NvbW90aXZlJyxcbiAgICB9O1xuXG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMuc2ltLnZlaGljbGVzKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKHYuaWQpO1xuICAgICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9Xb3JsZCh2LngsIHYueSk7XG4gICAgICBjb25zdCB0ZXggPSB0ZXh0dXJlRm9yTW9kZVt2Lm1vZGVdO1xuICAgICAgbGV0IHNwciA9IHRoaXMudmVoaWNsZVNwcml0ZXMuZ2V0KHYuaWQpO1xuICAgICAgaWYgKCFzcHIpIHtcbiAgICAgICAgc3ByID0gdGhpcy5hZGQuaW1hZ2UocG9zLngsIHBvcy55LCB0ZXgpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMTYpO1xuICAgICAgICB0aGlzLnZlaGljbGVTcHJpdGVzLnNldCh2LmlkLCBzcHIpO1xuICAgICAgfSBlbHNlIGlmIChzcHIudGV4dHVyZS5rZXkgIT09IHRleCkge1xuICAgICAgICBzcHIuc2V0VGV4dHVyZSh0ZXgpO1xuICAgICAgfVxuXG4gICAgICBzcHIuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KTtcbiAgICAgIHNwci5zZXRSb3RhdGlvbih2LmFuZ2xlKTtcbiAgICAgIGNvbnN0IGRlc2lyZWRXID0gdi5tb2RlID09PSAnc3RlYW1ib2F0JyA/IHRpbGVTaXplICogMC43OCA6IHRpbGVTaXplICogMC42ODtcbiAgICAgIHNwci5zZXRTY2FsZShkZXNpcmVkVyAvIDI1Nik7XG4gICAgICBzcHIuc2V0QWxwaGEodi5mcm96ZW4gPyAwLjU1IDogMSk7XG4gICAgfVxuXG4gICAgLy8gQ2xlYW51cCBkZXNwYXduZWQgdmVoaWNsZXNcbiAgICBmb3IgKGNvbnN0IFtpZCwgc3ByXSBvZiB0aGlzLnZlaGljbGVTcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICBzcHIuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnZlaGljbGVTcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jRmxvYXRpbmdQb3BzKCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnNpbS5wb3BzKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKHAuaWQpO1xuICAgICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9Xb3JsZChwLmNvbCwgcC5yb3cpO1xuICAgICAgY29uc3QgbGlmdCA9IChwLmFnZSAvIHAuZHVyYXRpb24pICogMjg7XG4gICAgICBjb25zdCBhbHBoYSA9IE1hdGgubWF4KDAsIDEgLSBwLmFnZSAvIHAuZHVyYXRpb24pO1xuICAgICAgbGV0IHR4dCA9IHRoaXMucG9wVGV4dHMuZ2V0KHAuaWQpO1xuICAgICAgaWYgKCF0eHQpIHtcbiAgICAgICAgdHh0ID0gdGhpcy5hZGRcbiAgICAgICAgICAudGV4dChwb3MueCwgcG9zLnkgLSAxMiwgcC50ZXh0LCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiBwLmNvbG9yLFxuICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDQsMjM2LDIxNiwwLjg4KScsXG4gICAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgICAgLnNldERlcHRoKDI4KTtcbiAgICAgICAgdGhpcy5wb3BUZXh0cy5zZXQocC5pZCwgdHh0KTtcbiAgICAgIH1cbiAgICAgIHR4dC5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkgLSAxNCAtIGxpZnQpO1xuICAgICAgdHh0LnNldEFscGhhKGFscGhhKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgdHh0XSBvZiB0aGlzLnBvcFRleHRzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICB0eHQuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnBvcFRleHRzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRFbGV2YXRpb25GZWV0TGFiZWwoZWxldjogMCB8IDEgfCAyIHwgMyk6IHN0cmluZyB7XG4gIHJldHVybiBgJHtFTEVWQVRJT05fRkVFVFtlbGV2XX0gZnRgO1xufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFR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QUFBLFFBQ1gsTUFBTTtBQUFBLFFBQ04sTUFBTTtBQUFBLFFBQ04sWUFBWTtBQUFBLFFBQ1osZ0JBQWdCO0FBQUEsUUFDaEIsWUFBWTtBQUFBLFFBQ1osZUFBZTtBQUFBLFFBQ2YsY0FBYztBQUFBLFFBQ2QsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQTtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsV0FBVztBQUFBLFFBQ1gsTUFBTTtBQUFBLFFBQ04sTUFBTTtBQUFBLFFBQ04sWUFBWTtBQUFBLFFBQ1osZ0JBQWdCO0FBQUEsUUFDaEIsWUFBWTtBQUFBLFFBQ1osZUFBZTtBQUFBLFFBQ2YsY0FBYztBQUFBLFFBQ2QsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQTtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsV0FBVztBQUFBLFFBQ1gsTUFBTTtBQUFBLFFBQ04sTUFBTTtBQUFBLFFBQ04sWUFBWTtBQUFBLFFBQ1osZ0JBQWdCO0FBQUEsUUFDaEIsWUFBWTtBQUFBLFFBQ1osZUFBZTtBQUFBLFFBQ2YsY0FBYztBQUFBLFFBQ2QsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQTtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsV0FBVztBQUFBLFFBQ1gsTUFBTTtBQUFBLFFBQ04sTUFBTTtBQUFBLFFBQ04sWUFBWTtBQUFBLFFBQ1osZ0JBQWdCO0FBQUEsUUFDaEIsWUFBWTtBQUFBLFFBQ1osZUFBZTtBQUFBLFFBQ2YsY0FBYztBQUFBLFFBQ2QsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQTtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsV0FBVztBQUFBLFFBQ1gsTUFBTTtBQUFBLFFBQ04sTUFBTTtBQUFBLFFBQ04sWUFBWTtBQUFBLFFBQ1osZ0JBQWdCO0FBQUEsUUFDaEIsWUFBWTtBQUFBLFFBQ1osZUFBZTtBQUFBLFFBQ2YsY0FBYztBQUFBLFFBQ2QsY0FBYztBQUFBLE1BQ2hCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFHTyxNQUFNLGlCQUFnRDtBQUFBLElBQzNELFNBQVM7QUFBQSxJQUNULFNBQVM7QUFBQSxJQUNULFNBQVM7QUFBQSxJQUNULFVBQVU7QUFBQSxJQUNWLFFBQVE7QUFBQSxJQUNSLFNBQVM7QUFBQSxFQUNYO0FBR08sV0FBUyxlQUFlLEtBQWEsS0FBd0M7QUFFbEYsUUFBSSxRQUFRLEtBQUssT0FBTyxLQUFLLE9BQU8sRUFBRyxRQUFPO0FBRTlDLFFBQUksUUFBUSxLQUFLLE9BQU8sS0FBSyxPQUFPLEVBQUcsUUFBTztBQUM5QyxRQUFJLFFBQVEsS0FBSyxRQUFRLEVBQUcsUUFBTztBQUNuQyxRQUFJLFFBQVEsS0FBSyxPQUFPLEtBQUssT0FBTyxFQUFHLFFBQU87QUFDOUMsUUFBSSxRQUFRLEtBQUssT0FBTyxLQUFLLE9BQU8sRUFBRyxRQUFPO0FBQzlDLFFBQUksUUFBUSxLQUFLLFFBQVEsRUFBRyxRQUFPO0FBRW5DLFFBQUksUUFBUSxNQUFNLE9BQU8sS0FBSyxPQUFPLEVBQUcsUUFBTztBQUMvQyxRQUFJLFFBQVEsTUFBTSxPQUFPLEtBQUssT0FBTyxFQUFHLFFBQU87QUFDL0MsV0FBTztBQUFBLEVBQ1Q7QUFHTyxXQUFTLGtCQUFrQixLQUFhLEtBQXNCO0FBR25FLFFBQUksUUFBUSxNQUFNLFFBQVEsS0FBSyxRQUFRLEtBQUssUUFBUSxHQUFJLFFBQU87QUFDL0QsUUFBSSxRQUFRLEtBQUssT0FBTyxLQUFLLE9BQU8sRUFBRyxRQUFPO0FBQzlDLFFBQUksUUFBUSxNQUFNLFFBQVEsS0FBSyxRQUFRLEtBQUssUUFBUSxHQUFJLFFBQU87QUFFL0QsUUFBSSxRQUFRLE1BQU0sUUFBUSxLQUFLLFFBQVEsR0FBSSxRQUFPO0FBQ2xELFFBQUksUUFBUSxLQUFLLE9BQU8sS0FBSyxPQUFPLEVBQUcsUUFBTztBQUM5QyxRQUFJLFFBQVEsTUFBTSxRQUFRLEtBQUssUUFBUSxHQUFJLFFBQU87QUFDbEQsUUFBSSxRQUFRLE1BQU0sUUFBUSxLQUFLLFFBQVEsR0FBSSxRQUFPO0FBRWxELFFBQUksUUFBUSxLQUFLLE9BQU8sS0FBSyxPQUFPLEdBQUksUUFBTztBQUMvQyxRQUFJLFFBQVEsTUFBTSxPQUFPLEtBQUssT0FBTyxFQUFHLFFBQU87QUFDL0MsUUFBSSxRQUFRLE1BQU0sUUFBUSxFQUFHLFFBQU87QUFDcEMsV0FBTztBQUFBLEVBQ1Q7OztBQ2xOQSxNQUFNLE9BQU87QUFBQSxJQUNYLENBQUMsR0FBRyxDQUFDO0FBQUEsSUFDTCxDQUFDLElBQUksQ0FBQztBQUFBLElBQ04sQ0FBQyxHQUFHLENBQUM7QUFBQSxJQUNMLENBQUMsR0FBRyxFQUFFO0FBQUEsRUFDUjtBQUlBLE1BQU0saUJBQWdEO0FBQUEsSUFDcEQsT0FBTztBQUFBLElBQ1AsT0FBTztBQUFBLElBQ1AsV0FBVztBQUFBLElBQ1gsTUFBTTtBQUFBLEVBQ1I7QUFFQSxNQUFNLGlCQUFnRDtBQUFBLElBQ3BELE9BQU87QUFBQSxJQUNQLE9BQU87QUFBQSxJQUNQLFdBQVc7QUFBQSxJQUNYLE1BQU07QUFBQSxFQUNSO0FBRUEsV0FBUyxZQUFZLE1BQXlCO0FBQzVDLFdBQU8sS0FBSyxZQUFZLFVBQVUsS0FBSyxZQUFZO0FBQUEsRUFDckQ7QUFFQSxXQUFTLFlBQVksTUFBeUI7QUFDNUMsUUFBSSxLQUFLLFVBQVUsS0FBTSxRQUFPO0FBQ2hDLFdBQU8sS0FBSyxZQUFZLEtBQUs7QUFBQSxFQUMvQjtBQUVBLFdBQVMsa0JBQ1AsTUFDQSxJQUNBLGdCQUNBLGlCQUNBLFVBQ2lCO0FBQ2pCLFVBQU0sUUFBeUIsQ0FBQztBQUdoQyxTQUFLLEtBQUssV0FBVyxLQUFLLFVBQVUsVUFBVSxHQUFHLFdBQVcsR0FBRyxVQUFVLE9BQU87QUFDOUUsVUFBSSxLQUFLLFdBQVcsR0FBRyxTQUFTO0FBQzlCLGNBQU0sS0FBSyxNQUFNO0FBQUEsTUFDbkI7QUFBQSxJQUNGO0FBR0EsUUFBSSxDQUFDLFVBQVU7QUFDYixZQUFNLGtCQUNILFlBQVksSUFBSSxLQUFLLEtBQUssVUFBVSxVQUNwQyxZQUFZLEVBQUUsS0FBSyxHQUFHLFVBQVUsVUFDaEMsWUFBWSxJQUFJLEtBQUssWUFBWSxFQUFFO0FBQ3RDLFVBQUksa0JBQWtCLEtBQUssY0FBYyxHQUFHLFdBQVc7QUFDckQsY0FBTSxjQUFjLEtBQUssWUFBWSxXQUFXLEdBQUcsWUFBWTtBQUMvRCxjQUFNLFdBQVcsY0FBYyxrQkFBa0IsSUFBSSxpQkFBaUI7QUFDdEUsWUFBSSxVQUFVO0FBQ1osZ0JBQU0sS0FBSyxXQUFXO0FBQUEsUUFDeEI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUdBLFFBQUksQ0FBQyxVQUFVO0FBQ2IsWUFBTSxlQUFlLFlBQVksSUFBSSxLQUFLLFlBQVksSUFBSTtBQUMxRCxZQUFNLGFBQWEsWUFBWSxFQUFFLEtBQUssWUFBWSxFQUFFO0FBQ3BELFlBQU0sWUFBWSxZQUFZLElBQUksS0FBSyxZQUFZLEVBQUU7QUFDckQsVUFBSSxnQkFBZ0IsY0FBYyxXQUFXO0FBQzNDLFlBQUksS0FBSyxjQUFjLEdBQUcsV0FBVztBQUVuQyxjQUFJLEVBQUUsS0FBSyxXQUFXLEtBQUssZ0JBQWdCLEVBQUUsR0FBRyxXQUFXLEdBQUcsY0FBYztBQUcxRSxrQkFBTSxLQUFLLE9BQU87QUFBQSxVQUNwQjtBQUFBLFFBQ0YsT0FBTztBQUVMLGdCQUFNLGlCQUNILEtBQUssV0FBVyxDQUFDLEtBQUssZUFBaUIsR0FBRyxXQUFXLENBQUMsR0FBRztBQUM1RCxjQUFJLGdCQUFnQjtBQUNsQixrQkFBTSxLQUFLLE9BQU87QUFBQSxVQUNwQjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUdBLFNBQUssS0FBSyxlQUFlLEtBQUssVUFBVSxVQUFVLEdBQUcsZUFBZSxHQUFHLFVBQVUsT0FBTztBQUN0RixVQUFJLEtBQUssZUFBZSxHQUFHLGFBQWE7QUFDdEMsY0FBTSxLQUFLLE9BQU87QUFBQSxNQUNwQjtBQUFBLElBQ0Y7QUFFQSxXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMscUJBQ2QsTUFDQSxVQUNBLFVBQ0EsUUFDQSxRQUNBLGdCQUNBLGlCQUNBLFVBQ2E7QUFDYixVQUFNLFFBQVEsWUFBWTtBQUMxQixVQUFNLE9BQU8sSUFBSSxhQUFhLEtBQUssRUFBRSxLQUFLLFFBQVE7QUFDbEQsVUFBTSxPQUFPLElBQUksYUFBYSxLQUFLLEVBQUUsS0FBSyxRQUFRO0FBQ2xELFVBQU0sVUFBVSxJQUFJLFdBQVcsS0FBSyxFQUFFLEtBQUssRUFBRTtBQUM3QyxVQUFNLFdBQXFDLElBQUksTUFBTSxLQUFLLEVBQUUsS0FBSyxJQUFJO0FBQ3JFLFVBQU0sVUFBVSxJQUFJLFdBQVcsS0FBSztBQUVwQyxVQUFNLFVBQVUsV0FBVyxZQUFZO0FBQ3ZDLFVBQU0sUUFBUSxTQUFTLFlBQVk7QUFDbkMsU0FBSyxPQUFPLElBQUk7QUFDaEIsU0FBSyxPQUFPLElBQUk7QUFFaEIsYUFBUyxPQUFPLEdBQUcsT0FBTyxPQUFPLFFBQVE7QUFDdkMsVUFBSSxJQUFJO0FBQ1IsVUFBSSxRQUFRO0FBQ1osZUFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsWUFBSSxDQUFDLFFBQVEsQ0FBQyxLQUFLLEtBQUssQ0FBQyxJQUFJLE9BQU87QUFDbEMsa0JBQVEsS0FBSyxDQUFDO0FBQ2QsY0FBSTtBQUFBLFFBQ047QUFBQSxNQUNGO0FBQ0EsVUFBSSxNQUFNLE1BQU0sTUFBTSxNQUFPO0FBQzdCLGNBQVEsQ0FBQyxJQUFJO0FBRWIsWUFBTSxPQUFPLElBQUk7QUFDakIsWUFBTSxPQUFPLEtBQUssTUFBTSxJQUFJLFNBQVM7QUFDckMsWUFBTSxXQUFXLEtBQUssSUFBSSxFQUFFLElBQUk7QUFFaEMsaUJBQVcsQ0FBQyxJQUFJLEVBQUUsS0FBSyxNQUFNO0FBQzNCLGNBQU0sT0FBTyxPQUFPO0FBQ3BCLGNBQU0sT0FBTyxPQUFPO0FBQ3BCLFlBQUksT0FBTyxLQUFLLFFBQVEsYUFBYSxPQUFPLEtBQUssUUFBUSxVQUFXO0FBQ3BFLGNBQU0sSUFBSSxPQUFPLFlBQVk7QUFDN0IsWUFBSSxRQUFRLENBQUMsRUFBRztBQUVoQixjQUFNLFNBQVMsS0FBSyxJQUFJLEVBQUUsSUFBSTtBQUM5QixjQUFNLFFBQVEsa0JBQWtCLFVBQVUsUUFBUSxnQkFBZ0IsaUJBQWlCLFFBQVE7QUFDM0YsWUFBSSxNQUFNLFdBQVcsRUFBRztBQUd4QixZQUFJLGVBQThCLE1BQU0sQ0FBQztBQUN6QyxZQUFJLGVBQWUsZUFBZSxZQUFZO0FBQzlDLGlCQUFTLElBQUksR0FBRyxJQUFJLE1BQU0sUUFBUSxLQUFLO0FBQ3JDLGdCQUFNLElBQUksZUFBZSxNQUFNLENBQUMsQ0FBQztBQUNqQyxjQUFJLElBQUksY0FBYztBQUNwQiwyQkFBZTtBQUNmLDJCQUFlLE1BQU0sQ0FBQztBQUFBLFVBQ3hCO0FBQUEsUUFDRjtBQUdBLGNBQU0sZ0JBQ0osU0FBUyxDQUFDLEtBQUssU0FBUyxDQUFDLE1BQU0sZ0JBQWdCLFNBQVMsVUFBVSxPQUFPLE9BQU87QUFFbEYsY0FBTSxVQUFVLEtBQUssQ0FBQyxJQUFJLGVBQWU7QUFDekMsWUFBSSxVQUFVLEtBQUssQ0FBQyxHQUFHO0FBQ3JCLGVBQUssQ0FBQyxJQUFJO0FBQ1YsZUFBSyxDQUFDLElBQUksS0FBSyxDQUFDLElBQUksZUFBZSxZQUFZO0FBQy9DLGtCQUFRLENBQUMsSUFBSTtBQUNiLG1CQUFTLENBQUMsSUFBSTtBQUFBLFFBQ2hCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxRQUFJLENBQUMsT0FBTyxTQUFTLEtBQUssS0FBSyxDQUFDLEdBQUc7QUFDakMsYUFBTztBQUFBLFFBQ0wsT0FBTztBQUFBLFFBQ1AsTUFBTSxDQUFDO0FBQUEsUUFDUCxZQUFZO0FBQUEsUUFDWixhQUFhO0FBQUEsUUFDYixjQUFjO0FBQUEsTUFDaEI7QUFBQSxJQUNGO0FBR0EsVUFBTSxVQUF1QixDQUFDO0FBQzlCLFVBQU0sYUFBNEM7QUFBQSxNQUNoRCxPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxXQUFXO0FBQUEsTUFDWCxNQUFNO0FBQUEsSUFDUjtBQUVBLFFBQUksTUFBTTtBQUNWLFdBQU8sUUFBUSxJQUFJO0FBQ2pCLFlBQU0sTUFBTSxNQUFNO0FBQ2xCLFlBQU0sTUFBTSxLQUFLLE1BQU0sTUFBTSxTQUFTO0FBQ3RDLFlBQU0sSUFBSSxTQUFTLEdBQUcsS0FBSztBQUMzQixjQUFRLEtBQUssRUFBRSxLQUFLLEtBQUssTUFBTSxFQUFFLENBQUM7QUFDbEMsVUFBSSxRQUFRLEdBQUcsTUFBTSxJQUFJO0FBQ3ZCLG1CQUFXLENBQUM7QUFBQSxNQUNkO0FBQ0EsWUFBTSxRQUFRLEdBQUc7QUFBQSxJQUNuQjtBQUNBLFlBQVEsUUFBUTtBQUNoQixRQUFJLFFBQVEsU0FBUyxHQUFHO0FBQ3RCLGNBQVEsQ0FBQyxFQUFFLE9BQU8sUUFBUSxDQUFDLEVBQUU7QUFBQSxJQUMvQjtBQUdBLFFBQUksZUFBOEI7QUFDbEMsUUFBSSxXQUFXO0FBQ2YsZUFBVyxLQUFLLENBQUMsU0FBUyxhQUFhLFFBQVEsT0FBTyxHQUFzQjtBQUMxRSxVQUFJLFdBQVcsQ0FBQyxJQUFJLFVBQVU7QUFDNUIsbUJBQVcsV0FBVyxDQUFDO0FBQ3ZCLHVCQUFlO0FBQUEsTUFDakI7QUFBQSxJQUNGO0FBR0EsVUFBTSxhQUFhLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTSxLQUFLLEtBQUssQ0FBQyxDQUFDLENBQUM7QUFDckUsVUFBTSxjQUFjLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxJQUFJLEtBQUssTUFBTSxLQUFLLEtBQUssQ0FBQyxDQUFDLENBQUM7QUFFckUsV0FBTztBQUFBLE1BQ0wsT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ047QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUNsTEEsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixvQkFBUSxLQUFLO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLENBQUMsUUFBUTtBQUNQLHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG1CQUFPLEdBQUc7QUFBQSxVQUNaO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNKLENBQUM7QUFBQSxFQUNIO0FBRUEsV0FBUyxpQkFBb0IsS0FBYSxjQUFvQjtBQUM1RCxRQUFJO0FBQ0YsWUFBTSxNQUFNLFdBQVcsY0FBYyxRQUFRLEdBQUc7QUFDaEQsVUFBSSxRQUFRLFFBQVEsUUFBUSxPQUFXLFFBQU87QUFDOUMsYUFBTyxLQUFLLE1BQU0sR0FBRztBQUFBLElBQ3ZCLFFBQVE7QUFDTixhQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Y7QUFFQSxXQUFTLGtCQUFrQixLQUFhLE9BQXNCO0FBQzVELFFBQUk7QUFDRixVQUFJLFVBQVUsUUFBVztBQUN2QixtQkFBVyxjQUFjLFdBQVcsR0FBRztBQUN2QztBQUFBLE1BQ0Y7QUFDQSxZQUFNLGFBQWEsS0FBSyxVQUFVLEtBQUs7QUFDdkMsVUFBSSxlQUFlLFFBQVc7QUFDNUIsbUJBQVcsY0FBYyxRQUFRLEtBQUssVUFBVTtBQUFBLE1BQ2xEO0FBQUEsSUFDRixRQUFRO0FBQUEsSUFFUjtBQUFBLEVBQ0Y7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLGNBQTZCO0FBQzNFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGNBQU0sUUFBUSxNQUFNO0FBQUEsVUFBZ0I7QUFBQSxVQUFTLE1BQzNDLFFBQVEsSUFBTyxLQUFLLFlBQVk7QUFBQSxRQUNsQztBQUNBLGVBQU8sVUFBVSxRQUFRLFVBQVUsU0FBWSxlQUFlO0FBQUEsTUFDaEUsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQ0EsV0FBTyxpQkFBaUIsS0FBSyxZQUFZO0FBQUEsRUFDM0M7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLE9BQXNCO0FBQ3BFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGVBQU8sTUFBTSxnQkFBZ0IsU0FBUyxNQUFNLFFBQVEsSUFBSSxLQUFLLEtBQUssQ0FBQztBQUFBLE1BQ3JFLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUNBLHNCQUFrQixLQUFLLEtBQUs7QUFDNUIsV0FBTztBQUFBLEVBQ1Q7OztBQ3hGQSxXQUFTLFFBQVEsR0FBbUI7QUFDbEMsV0FBTyxPQUFPLFNBQVMsQ0FBQyxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxHQUFHLENBQUMsQ0FBQyxJQUFJO0FBQUEsRUFDNUQ7QUFFQSxpQkFBZSxjQUFjLEtBQXNDO0FBQ2pFLFVBQU0sTUFBTSxNQUFNLFVBQTBCLEtBQUssSUFBSTtBQUNyRCxXQUFPLE9BQU8sUUFBUSxZQUFZLE1BQU07QUFBQSxFQUMxQztBQUVBLFdBQVMsZUFBZSxLQUFhLE9BQXNCO0FBQ3pELFNBQUssVUFBVSxLQUFLLEtBQUs7QUFBQSxFQUMzQjtBQUdPLFdBQVMsWUFBWSxVQUF3QixDQUFDLEdBQWlCO0FBQ3BFLFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksUUFBUSxRQUFRLFFBQVEsU0FBUyxLQUFLO0FBQzFDLFVBQU0saUJBQWlCLFFBQVE7QUFDL0IsVUFBTSxxQkFBcUIsS0FBSyxJQUFJLEdBQUcsUUFBUSxzQkFBc0IsRUFBRTtBQUN2RSxVQUFNLE1BQU0sUUFBUSxRQUFRLE1BQU0sWUFBWSxJQUFJO0FBRWxELFFBQUksTUFBMkI7QUFDL0IsUUFBSSxhQUE4QjtBQUNsQyxRQUFJLFVBQTJCO0FBQy9CLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxXQUFXO0FBQ2YsUUFBSSxvQkFBb0I7QUFFeEIsVUFBTSxXQUFXLG9CQUFJLElBQXlCO0FBQzlDLFVBQU0sVUFBVSxvQkFBSSxJQUF5QjtBQUM3QyxVQUFNLGVBQWUsb0JBQUksSUFBMkI7QUFDcEQsVUFBTSxpQkFBaUIsb0JBQUksSUFBWTtBQUN2QyxVQUFNLGlCQUFpQixvQkFBSSxJQUF5QztBQUNwRSxVQUFNLFlBQVksb0JBQUksSUFBb0I7QUFFMUMsUUFBSSxhQUlPO0FBQ1gsUUFBSSxhQUF5RDtBQUM3RCxRQUFJLGdCQUErQjtBQUNuQyxRQUFJLGdCQUFnQjtBQUVwQixRQUFJLGdCQUFnQjtBQUNsQixXQUFLLGNBQWMsY0FBYyxFQUFFLEtBQUssQ0FBQyxVQUFVO0FBQ2pELFlBQUksQ0FBQyxZQUFZLENBQUMscUJBQXFCLFVBQVUsTUFBTTtBQUNyRCxrQkFBUTtBQUNSLG9CQUFVO0FBQUEsUUFDWjtBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFlBQWtCO0FBQ3pCLFVBQUksV0FBWSxZQUFXLEtBQUssUUFBUSxRQUFRLElBQUk7QUFDcEQsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQ2xDLFVBQUksUUFBUyxTQUFRLEtBQUssUUFBUTtBQUFBLElBQ3BDO0FBRUEsYUFBUyxnQkFBcUM7QUFDNUMsVUFBSSxTQUFVLFFBQU87QUFDckIsVUFBSSxJQUFLLFFBQU87QUFDaEIsWUFBTSxPQUNKLFFBQVEsa0JBQ1AsTUFBTTtBQUNMLGNBQU0sV0FDSixXQUFXLGdCQUNWLFdBQ0U7QUFDTCxZQUFJLENBQUMsU0FBVSxPQUFNLElBQUksTUFBTSwwQkFBMEI7QUFDekQsZUFBTyxJQUFJLFNBQVM7QUFBQSxNQUN0QjtBQUNGLFVBQUk7QUFDRixjQUFNLEtBQUs7QUFDWCxxQkFBYSxJQUFJLFdBQVc7QUFDNUIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGtCQUFVLElBQUksV0FBVztBQUN6QixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsZ0JBQVEsUUFBUSxVQUFVO0FBQzFCLG1CQUFXLFFBQVEsSUFBSSxXQUFXO0FBQ2xDLGtCQUFVO0FBQ1YsZUFBTztBQUFBLE1BQ1QsUUFBUTtBQUNOLGNBQU07QUFDTixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFFQSxtQkFBZSxXQUFXLEtBQWdEO0FBQ3hFLFVBQUk7QUFFRixjQUFNLE1BQU0sTUFBTSxNQUFNLE9BQU8sR0FBRyxDQUFDO0FBQ25DLFlBQUksQ0FBQyxJQUFJLEdBQUksUUFBTztBQUNwQixlQUFPLE1BQU0sSUFBSSxZQUFZO0FBQUEsTUFDL0IsUUFBUTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLGNBQWMsVUFBK0M7QUFDMUUsVUFBSSxTQUFVLFFBQU87QUFDckIsWUFBTSxTQUFTLFFBQVEsSUFBSSxRQUFRO0FBQ25DLFVBQUksT0FBUSxRQUFPO0FBQ25CLFlBQU0sV0FBVyxlQUFlLElBQUksUUFBUTtBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUVyQixZQUFNLFFBQVEsWUFBWTtBQUN4QixZQUFJO0FBQ0YsZ0JBQU0sY0FBYyxhQUFhLElBQUksUUFBUTtBQUM3QyxjQUFJLGFBQWE7QUFDZixrQkFBTTtBQUNOLGdCQUFJLFNBQVUsUUFBTztBQUNyQixrQkFBTSxZQUFZLFFBQVEsSUFBSSxRQUFRO0FBQ3RDLGdCQUFJLFVBQVcsUUFBTztBQUFBLFVBQ3hCO0FBQ0EsZ0JBQU0sV0FBVyxjQUFjO0FBQy9CLGNBQUksQ0FBQyxTQUFVLFFBQU87QUFDdEIsY0FBSSxRQUFRLFNBQVMsSUFBSSxRQUFRO0FBQ2pDLGNBQUksQ0FBQyxPQUFPO0FBQ1YsZ0JBQUksZUFBZSxJQUFJLFFBQVEsRUFBRyxRQUFPO0FBQ3pDLGtCQUFNLFVBQVUsTUFBTSxXQUFXLFFBQVE7QUFDekMsZ0JBQUksQ0FBQyxXQUFXLFNBQVUsUUFBTztBQUNqQyxvQkFBUTtBQUFBLFVBQ1Y7QUFFQSxnQkFBTSxNQUFNLE1BQU0sU0FBUyxnQkFBZ0IsTUFBTSxNQUFNLENBQUMsQ0FBQztBQUN6RCxjQUFJLFNBQVUsUUFBTztBQUNyQixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsa0JBQVEsSUFBSSxVQUFVLEdBQUc7QUFDekIsaUJBQU87QUFBQSxRQUNULFFBQVE7QUFDTixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsaUJBQU87QUFBQSxRQUNULFVBQUU7QUFDQSx5QkFBZSxPQUFPLFFBQVE7QUFBQSxRQUNoQztBQUFBLE1BQ0YsR0FBRztBQUNILHFCQUFlLElBQUksVUFBVSxJQUFJO0FBQ2pDLGFBQU87QUFBQSxJQUNUO0FBRUEsYUFBUyxRQUFRLFNBQVMsR0FBUztBQUNqQztBQUNBLG1CQUFhO0FBQ2Isc0JBQWdCO0FBQ2hCLFVBQUksQ0FBQyxXQUFZO0FBQ2pCLFlBQU0sU0FBUztBQUNmLG1CQUFhO0FBQ2IsVUFBSTtBQUNGLFlBQUksU0FBUyxLQUFLLE9BQU8sT0FBTyxLQUFLLEtBQUsseUJBQXlCO0FBQ2pFLGdCQUFNLElBQUksSUFBSTtBQUNkLGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsQ0FBQztBQUMxQyxpQkFBTyxLQUFLLEtBQUssaUJBQWlCLE9BQU8sS0FBSyxLQUFLLE9BQU8sQ0FBQztBQUMzRCxpQkFBTyxLQUFLLEtBQUssd0JBQXdCLEdBQUcsSUFBSSxTQUFTLEdBQUk7QUFDN0QsaUJBQU8sT0FBTyxLQUFLLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDdEMsT0FBTztBQUNMLGlCQUFPLE9BQU8sS0FBSztBQUFBLFFBQ3JCO0FBQUEsTUFDRixRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFFQSxhQUFTLFlBQVksS0FBYSxNQUFzQixLQUFtQjtBQUN6RSxzQkFBZ0I7QUFDaEIsV0FBSyxjQUFjLEdBQUcsRUFBRSxLQUFLLENBQUMsV0FBVztBQUN2QyxZQUFJLFFBQVEsaUJBQWlCLGtCQUFrQixLQUFLO0FBQ2xELDBCQUFnQjtBQUFBLFFBQ2xCO0FBQ0EsWUFBSSxZQUFZLFFBQVEsaUJBQWlCLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxTQUFTO0FBQ3BFO0FBQUEsUUFDRjtBQUNBLFlBQUksSUFBSSxVQUFVLGFBQWE7QUFDN0IsdUJBQWEsRUFBQyxLQUFLLEtBQUk7QUFDdkI7QUFBQSxRQUNGO0FBQ0EsY0FBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGNBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsY0FBTSxZQUFZLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsZUFBTyxTQUFTO0FBQ2hCLGVBQU8sT0FBTyxLQUFLLFFBQVE7QUFDM0IsZUFBTyxRQUFRLElBQUk7QUFDbkIsYUFBSyxRQUFRLE9BQU87QUFDcEIsY0FBTSxTQUFTLEtBQUssSUFBSSxHQUFHLEtBQUssVUFBVSxDQUFDO0FBQzNDLFlBQUksU0FBUyxLQUFLLEtBQUssS0FBSyx5QkFBeUI7QUFDbkQsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsZUFBSyxLQUFLLGlCQUFpQixHQUFHLENBQUM7QUFDL0IsZUFBSyxLQUFLLHdCQUF3QixXQUFXLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDaEUsT0FBTztBQUNMLGVBQUssS0FBSyxRQUFRO0FBQUEsUUFDcEI7QUFDQSxlQUFPLFVBQVUsTUFBTTtBQUNyQixjQUFJLFlBQVksV0FBVyxRQUFRO0FBQ2pDLHlCQUFhO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLE1BQU07QUFDYixxQkFBYSxFQUFDLEtBQUssUUFBUSxLQUFJO0FBQUEsTUFDakMsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFFBQVEsVUFBa0IsT0FBdUIsQ0FBQyxHQUFTO0FBQ2xFLFVBQUksU0FBVTtBQUNkLFVBQUksWUFBWSxRQUFRLFlBQVksa0JBQWtCLFNBQVU7QUFDaEUsY0FBUSxLQUFLLFVBQVUsQ0FBQztBQUN4QixZQUFNLE1BQU0sRUFBRTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxhQUFhO0FBQy9DLHFCQUFhLEVBQUMsS0FBSyxVQUFVLEtBQUk7QUFDakM7QUFBQSxNQUNGO0FBQ0Esa0JBQVksVUFBVSxNQUFNLEdBQUc7QUFBQSxJQUNqQztBQUVBLG1CQUFlLFNBQXdCO0FBQ3JDLFVBQUksU0FBVTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxTQUFVO0FBQ2YsVUFBSSxTQUFTLFVBQVUsYUFBYTtBQUNsQyxZQUFJO0FBQ0YsZ0JBQU0sU0FBUyxPQUFPO0FBQUEsUUFDeEIsUUFBUTtBQUNOO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxVQUFJLFNBQVMsVUFBVSxXQUFXO0FBQ2hDLGNBQU0sTUFBTTtBQUNaLFlBQUksY0FBYyxDQUFDLFVBQVU7QUFDM0IsZ0JBQU0sRUFBQyxLQUFLLEtBQUksSUFBSTtBQUNwQix1QkFBYTtBQUNiLHNCQUFZLEtBQUssTUFBTSxhQUFhO0FBQUEsUUFDdEM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLFVBQU0sUUFBUSxJQUFJLGdCQUFnQjtBQUNsQyxVQUFNLE1BQU8sV0FBaUM7QUFDOUMsUUFBSSxLQUFLLGtCQUFrQjtBQUN6QixZQUFNLFlBQVksTUFBTTtBQUN0QixhQUFLLE9BQU87QUFBQSxNQUNkO0FBQ0EsVUFBSSxpQkFBaUIsZUFBZSxXQUFXLEVBQUMsUUFBUSxNQUFNLE9BQU0sQ0FBQztBQUNyRSxVQUFJLGlCQUFpQixXQUFXLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQUEsSUFDbkU7QUFFQSxXQUFPO0FBQUEsTUFDTCxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQTtBQUFBLE1BQ0EsTUFBTSxLQUFLLFFBQVE7QUFDakIsWUFBSSxTQUFVLFFBQU8sRUFBQyxRQUFRLENBQUMsR0FBRyxRQUFRLE9BQU8sS0FBSyxNQUFNLEVBQUM7QUFDN0QsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sU0FBbUIsQ0FBQztBQUMxQixjQUFNLFFBQVE7QUFBQSxVQUNaLE9BQU8sUUFBUSxNQUFNLEVBQUUsSUFBSSxDQUFDLENBQUMsS0FBSyxHQUFHLE1BQU07QUFDekMsMkJBQWUsSUFBSSxHQUFHO0FBQ3RCLGtCQUFNLFFBQVEsWUFBWTtBQUN4QixvQkFBTSxRQUFRLE1BQU0sV0FBVyxHQUFHO0FBQ2xDLGtCQUFJLENBQUMsU0FBUyxVQUFVO0FBQ3RCLHVCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsY0FDRjtBQUNBLGtCQUFJLEtBQUs7QUFDUCxvQkFBSTtBQUNGLHdCQUFNLE1BQU0sTUFBTSxJQUFJLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3BELHNCQUFJLFVBQVU7QUFDWiwyQkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGtCQUNGO0FBQ0EsMEJBQVEsSUFBSSxLQUFLLEdBQUc7QUFDcEIseUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRixRQUFRO0FBQ04seUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRjtBQUFBLGNBQ0Y7QUFDQSx1QkFBUyxJQUFJLEtBQUssS0FBSztBQUN2QixxQkFBTyxLQUFLLEdBQUc7QUFBQSxZQUNqQixHQUFHO0FBQ0gsa0JBQU0sVUFBVSxLQUFLLFFBQVEsTUFBTTtBQUNqQyxrQkFBSSxhQUFhLElBQUksR0FBRyxNQUFNLFNBQVM7QUFDckMsNkJBQWEsT0FBTyxHQUFHO0FBQUEsY0FDekI7QUFBQSxZQUNGLENBQUM7QUFDRCx5QkFBYSxJQUFJLEtBQUssT0FBTztBQUM3QixtQkFBTztBQUFBLFVBQ1QsQ0FBQztBQUFBLFFBQ0g7QUFDQSxlQUFPLEVBQUMsUUFBUSxPQUFNO0FBQUEsTUFDeEI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsUUFBUSxVQUFVLE9BQU8sQ0FBQyxHQUFHO0FBQzNCLFlBQUksWUFBWSxNQUFPO0FBQ3ZCLGNBQU0sV0FBVyxjQUFjO0FBQy9CLFlBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxlQUFlLENBQUMsUUFBUztBQUM3RCxjQUFNLFNBQVMsS0FBSyxZQUFZO0FBQ2hDLGNBQU0sSUFBSSxJQUFJO0FBQ2QsY0FBTSxPQUFPLFVBQVUsSUFBSSxRQUFRO0FBQ25DLFlBQUksU0FBUyxLQUFLLFNBQVMsVUFBYSxJQUFJLE9BQU8sT0FBUTtBQUMzRCxrQkFBVSxJQUFJLFVBQVUsQ0FBQztBQUV6QixhQUFLLGNBQWMsUUFBUSxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQzVDLGNBQUksWUFBWSxTQUFTLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxRQUFTO0FBQ3RELGdCQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsZ0JBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsaUJBQU8sU0FBUztBQUNoQixnQkFBTSxXQUFXLEtBQUssUUFBUTtBQUM5QixnQkFBTSxTQUFTLEtBQUssVUFBVTtBQUM5QixjQUFJLE9BQU8sY0FBYztBQUN2QixtQkFBTyxhQUFhLFFBQ2xCLFNBQVMsSUFDTCxLQUFLLElBQUksTUFBTSxZQUFZLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSyxNQUFNLElBQzFEO0FBQUEsVUFDUjtBQUNBLGVBQUssS0FBSyxRQUFRLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsaUJBQU8sUUFBUSxJQUFJO0FBQ25CLGVBQUssUUFBUSxPQUFPO0FBQ3BCLGlCQUFPLE1BQU07QUFBQSxRQUNmLENBQUM7QUFBQSxNQUNIO0FBQUEsTUFDQSxTQUFTLE1BQU07QUFDYiw0QkFBb0I7QUFDcEIsZ0JBQVEsUUFBUSxJQUFJO0FBQ3BCLGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUFBLE1BQzFEO0FBQUEsTUFDQSxhQUFhO0FBQ1gsNEJBQW9CO0FBQ3BCLGdCQUFRLENBQUM7QUFDVCxrQkFBVTtBQUNWLFlBQUksZUFBZ0IsZ0JBQWUsZ0JBQWdCLEtBQUs7QUFDeEQsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUFBLE1BQ2YsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLGFBQWEsUUFBUTtBQUNuQixvQkFBWSxRQUFRLE1BQU07QUFDMUIsa0JBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxVQUFVO0FBQ1IsbUJBQVc7QUFDWCxnQkFBUTtBQUNSLGNBQU0sTUFBTTtBQUNaLGNBQU0sVUFBVTtBQUNoQixjQUFNO0FBQ04scUJBQWE7QUFDYixrQkFBVTtBQUNWLGtCQUFVO0FBQ1YsYUFBSyxTQUFTLFFBQVEsRUFBRSxNQUFNLE1BQU07QUFBQSxRQUFDLENBQUM7QUFBQSxNQUN4QztBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUNoYkEsTUFBTSxrQkFBTixNQUFzQjtBQUFBLElBQ1o7QUFBQSxJQUNBLFNBQVM7QUFBQSxJQUNULGFBQWE7QUFBQSxJQUVyQixjQUFjO0FBQ1osV0FBSyxNQUFNLFlBQVk7QUFBQSxRQUNyQixXQUFXO0FBQUEsUUFDWCxXQUFXO0FBQUEsUUFDWCxnQkFBZ0I7QUFBQSxRQUNoQixvQkFBb0I7QUFBQSxNQUN0QixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRUEsTUFBTSxnQkFBK0I7QUFDbkMsV0FBSyxJQUFJLE9BQU87QUFDaEIsVUFBSSxDQUFDLEtBQUssUUFBUTtBQUNoQixhQUFLLFNBQVM7QUFDZCxjQUFNLEtBQUssSUFBSSxLQUFLO0FBQUEsVUFDbEIsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsTUFBTTtBQUFBLFVBQ04sTUFBTTtBQUFBLFVBQ04sV0FBVztBQUFBLFVBQ1gsUUFBUTtBQUFBLFVBQ1IsV0FBVztBQUFBLFVBQ1gsTUFBTTtBQUFBLFVBQ04sT0FBTztBQUFBLFFBQ1QsQ0FBQztBQUFBLE1BQ0g7QUFDQSxVQUFJLENBQUMsS0FBSyxZQUFZO0FBQ3BCLGFBQUssYUFBYTtBQUNsQixhQUFLLElBQUksUUFBUSxPQUFPLEVBQUUsTUFBTSxNQUFNLFFBQVEsTUFBTSxRQUFRLElBQUksQ0FBQztBQUFBLE1BQ25FO0FBQUEsSUFDRjtBQUFBLElBRUEsS0FBSyxLQUFhLE1BQW1EO0FBQ25FLFVBQUksQ0FBQyxLQUFLLE9BQVE7QUFDbEIsV0FBSyxJQUFJLFFBQVEsS0FBSztBQUFBLFFBQ3BCLFFBQVEsTUFBTSxVQUFVO0FBQUEsUUFDeEIsUUFBUSxNQUFNLFVBQVU7QUFBQSxNQUMxQixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRUEsYUFBc0I7QUFDcEIsV0FBSyxJQUFJLFdBQVc7QUFDcEIsYUFBTyxLQUFLLElBQUksUUFBUTtBQUFBLElBQzFCO0FBQUEsSUFFQSxVQUFtQjtBQUNqQixhQUFPLEtBQUssSUFBSSxRQUFRO0FBQUEsSUFDMUI7QUFBQSxFQUNGO0FBRU8sTUFBTSxRQUFRLElBQUksZ0JBQWdCOzs7QUM1QmxDLE1BQU0saUJBQU4sY0FBNkIsc0JBQXdCO0FBQUEsSUFDbkQsT0FBcUIsQ0FBQztBQUFBLElBQ3RCLE9BQWtCLENBQUM7QUFBQSxJQUNuQixXQUE2QixDQUFDO0FBQUEsSUFDOUIsYUFBOEIsQ0FBQztBQUFBLElBQy9CLE9BQXNCLENBQUM7QUFBQSxJQUV2QixTQUF1RDtBQUFBLElBQ3ZELGVBQXVCO0FBQUEsSUFDdkIsV0FBVztBQUFBLElBQ1gsUUFBUTtBQUFBLElBQ1IsT0FBTztBQUFBLElBQ1AsY0FBYztBQUFBLElBQ2QsY0FBYztBQUFBLElBRWQsbUJBQW1CO0FBQUEsSUFDbkIsb0JBQW9CO0FBQUEsSUFDcEIsZUFBOEI7QUFBQSxJQUM5QixpQkFBaUI7QUFBQSxJQUNqQixZQUFZO0FBQUEsSUFDWixlQUFlO0FBQUEsSUFFZixpQkFBaUI7QUFBQSxJQUNqQixrQkFBa0I7QUFBQSxJQUNsQixlQUFlO0FBQUEsSUFDZixTQUFTO0FBQUEsSUFDVCxRQUFlO0FBQUEsSUFDZixjQUFjO0FBQUEsSUFFZCxjQUFtRDtBQUFBLElBQ25ELHFCQUF5QztBQUFBLElBQ3pDLHFCQUF5QztBQUFBLElBQ3pDLHFCQUF5QztBQUFBLElBRXhDLGdCQUFnQjtBQUFBLElBQ2hCLFlBQVk7QUFBQSxJQUNaLGFBQWE7QUFBQSxJQUNiLGtCQUFrQjtBQUFBLElBQ2xCLGdCQUFnQjtBQUFBLElBQ2hCLGVBQWU7QUFBQSxJQUNmLGNBQWM7QUFBQSxJQUV0QixjQUFjO0FBQ1osWUFBTTtBQUNOLFdBQUssTUFBTSxPQUFPO0FBQUEsSUFDcEI7QUFBQSxJQUVBLElBQUksU0FBaUI7QUFDbkIsYUFBTyxRQUFRLEtBQUssV0FBVztBQUFBLElBQ2pDO0FBQUEsSUFFQSxJQUFJLFdBQW9CO0FBQ3RCLGFBQU8sS0FBSyxXQUFXO0FBQUEsSUFDekI7QUFBQSxJQUVBLE1BQU0sZ0JBQXFDLFdBQWlCO0FBQzFELFdBQUssU0FBUztBQUNkLFdBQUssZUFBZTtBQUNwQixXQUFLLFdBQVc7QUFDaEIsV0FBSyxRQUFRO0FBQ2IsV0FBSyxPQUFPO0FBQ1osV0FBSyxjQUFjO0FBQ25CLFdBQUssY0FBYztBQUNuQixXQUFLLGlCQUFpQjtBQUN0QixXQUFLLFlBQVk7QUFDakIsV0FBSyxpQkFBaUI7QUFDdEIsV0FBSyxrQkFBa0I7QUFDdkIsV0FBSyxlQUFlO0FBQ3BCLFdBQUssU0FBUztBQUNkLFdBQUssUUFBUTtBQUNiLFdBQUssY0FBYztBQUNuQixXQUFLLFdBQVcsQ0FBQztBQUNqQixXQUFLLGFBQWEsQ0FBQztBQUNuQixXQUFLLE9BQU8sQ0FBQztBQUNiLFdBQUssYUFBYTtBQUNsQixXQUFLLGtCQUFrQjtBQUN2QixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLGVBQWU7QUFFcEIsV0FBSyxPQUFPLGtCQUFrQjtBQUM5QixXQUFLLE9BQU8sQ0FBQztBQUNiLGVBQVMsSUFBSSxHQUFHLElBQUksV0FBVyxLQUFLO0FBQ2xDLGNBQU0sTUFBa0IsQ0FBQztBQUN6QixpQkFBUyxJQUFJLEdBQUcsSUFBSSxXQUFXLEtBQUs7QUFDbEMsZ0JBQU0sVUFBVSxlQUFlLEdBQUcsQ0FBQztBQUNuQyxnQkFBTSxZQUFZLG1CQUFtQixDQUFDO0FBQ3RDLGdCQUFNLE1BQU0sS0FBSyxLQUFLLEtBQUssQ0FBQyxNQUFNLEVBQUUsUUFBUSxLQUFLLEVBQUUsUUFBUSxDQUFDLEtBQUs7QUFDakUsY0FBSSxLQUFLO0FBQUEsWUFDUCxLQUFLO0FBQUEsWUFDTCxLQUFLO0FBQUEsWUFDTDtBQUFBLFlBQ0E7QUFBQSxZQUNBLGNBQWMsZ0JBQWdCLENBQUMsS0FBSyxZQUFZO0FBQUEsWUFDaEQsYUFBYSxrQkFBa0IsR0FBRyxDQUFDO0FBQUEsWUFDbkMsVUFBVTtBQUFBLFlBQ1YsU0FBUztBQUFBLFlBQ1QsYUFBYTtBQUFBLFlBQ2IsY0FBYztBQUFBLFlBQ2QsU0FBUztBQUFBLFlBQ1QsT0FBTyxNQUFNLElBQUksS0FBSztBQUFBLFVBQ3hCLENBQUM7QUFBQSxRQUNIO0FBQ0EsYUFBSyxLQUFLLEtBQUssR0FBRztBQUFBLE1BQ3BCO0FBRUEsV0FBSyxzQkFBc0I7QUFDM0IsV0FBSyxnQkFBZ0I7QUFFckIsV0FBSyxvQkFBb0IsU0FBUztBQUNsQyxXQUFLLG9CQUFvQixTQUFTO0FBQ2xDLFdBQUssS0FBSyxhQUFhO0FBQ3ZCLFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFBQSxJQUM5QztBQUFBLElBRUEsWUFBa0I7QUFDaEIsVUFBSSxLQUFLLFdBQVcsU0FBUztBQUMzQixhQUFLLFNBQVM7QUFDZCxhQUFLLFNBQVM7QUFDZCxjQUFNLGNBQWM7QUFDcEIsYUFBSyxLQUFLLFNBQVMsa0ZBQWtGO0FBQ3JHLGFBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFBQSxNQUM5QztBQUFBLElBQ0Y7QUFBQSxJQUVBLGtCQUF3QjtBQUN0QixXQUFLLGNBQWM7QUFDbkIsV0FBSyxTQUFTO0FBQ2QsV0FBSyxTQUFTO0FBQ2QsV0FBSyxLQUFLLFNBQVMsbUZBQThFO0FBQ2pHLFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFBQSxJQUM5QztBQUFBLElBRUEsUUFBUSxNQUFvQjtBQUMxQixVQUFJLFNBQVMsVUFBVSxDQUFDLEtBQUssY0FBYztBQUN6QyxhQUFLLEtBQUssU0FBUyxnRUFBMkQ7QUFDOUU7QUFBQSxNQUNGO0FBQ0EsV0FBSyxlQUFlO0FBQ3BCLFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFBQSxJQUM5QztBQUFBLElBRUEsY0FBb0I7QUFDbEIsVUFBSSxLQUFLLFdBQVcsVUFBVztBQUMvQixXQUFLLFNBQVMsQ0FBQyxLQUFLO0FBQ3BCLFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFBQSxJQUM5QztBQUFBLElBRUEsY0FBb0I7QUFDbEIsV0FBSyxRQUFRLEtBQUssVUFBVSxJQUFJLElBQUk7QUFDcEMsV0FBSyxLQUFLLGdCQUFnQixLQUFLLFlBQVksQ0FBQztBQUFBLElBQzlDO0FBQUEsSUFFQSxpQkFBa0M7QUFDaEMsZUFBUyxJQUFJLEdBQUcsSUFBSSxXQUFXLEtBQUs7QUFDbEMsaUJBQVMsSUFBSSxHQUFHLElBQUksV0FBVyxLQUFLO0FBQ2xDLGNBQUksS0FBSyxLQUFLLENBQUMsRUFBRSxDQUFDLEVBQUUsV0FBVyxLQUFLLEtBQUssQ0FBQyxFQUFFLENBQUMsRUFBRSxhQUFhO0FBQzFELG1CQUFPLEtBQUssS0FBSyxDQUFDLEVBQUUsQ0FBQztBQUFBLFVBQ3ZCO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRUEsZ0JBQXdCO0FBQ3RCLGFBQU8sS0FBSyxXQUFXLFVBQVUsSUFBSSxLQUFLLE1BQU0sbUJBQW1CLEdBQUcsSUFBSTtBQUFBLElBQzVFO0FBQUEsSUFFQSxvQkFBNkI7QUFDM0IsWUFBTSxPQUFPLEtBQUssZUFBZTtBQUNqQyxVQUFJLENBQUMsS0FBTSxRQUFPO0FBQ2xCLFlBQU0sT0FBTyxLQUFLLGNBQWM7QUFDaEMsVUFBSSxLQUFLLFdBQVcsTUFBTTtBQUN4QixhQUFLLEtBQUssU0FBUyxTQUFTLElBQUksZ0NBQWdDO0FBQ2hFLGVBQU87QUFBQSxNQUNUO0FBQ0EsV0FBSyxZQUFZO0FBQ2pCLFdBQUssY0FBYztBQUNuQixZQUFNLEtBQUssUUFBUTtBQUNuQixXQUFLLE9BQU8sS0FBSyxLQUFLLEtBQUssS0FBSyxrQkFBa0IsU0FBUztBQUMzRCxXQUFLLGdCQUFnQjtBQUNyQixXQUFLLEtBQUssYUFBYTtBQUN2QixXQUFLLEtBQUssZ0JBQWdCLEtBQUssWUFBWSxDQUFDO0FBQzVDLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFQSxVQUFVLEtBQWEsS0FBc0I7QUFDM0MsVUFBSSxNQUFNLEtBQUssT0FBTyxhQUFhLE1BQU0sS0FBSyxPQUFPLFVBQVcsUUFBTztBQUN2RSxZQUFNLE9BQU8sS0FBSyxLQUFLLEdBQUcsRUFBRSxHQUFHO0FBRy9CLFVBQUksS0FBSyxXQUFXLEtBQUssYUFBYTtBQUNwQyxlQUFPLEtBQUssa0JBQWtCO0FBQUEsTUFDaEM7QUFFQSxVQUFJLEtBQUssV0FBVyxVQUFXLFFBQU87QUFFdEMsWUFBTSxPQUFPLEtBQUs7QUFDbEIsWUFBTSxPQUFPLFdBQVcsSUFBSTtBQUU1QixVQUFJLFNBQVMsV0FBVztBQUN0QixjQUFNLE1BQU0sS0FBSyxRQUFRLEtBQUssS0FBSyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sS0FBSyxLQUFLLElBQUk7QUFDdEUsWUFBSSxLQUFLO0FBQ1AsZUFBSztBQUFBLFlBQ0g7QUFBQSxZQUNBLEdBQUcsSUFBSSxJQUFJLFVBQVUsSUFBSSxJQUFJLFVBQVUsSUFBSSxXQUFXLGVBQWUsQ0FBQyxXQUFXLElBQUksWUFBWSxrQkFBa0IsSUFBSSxVQUFVO0FBQUEsVUFDbkk7QUFBQSxRQUNGLE9BQU87QUFDTCxlQUFLO0FBQUEsWUFDSDtBQUFBLFlBQ0EsU0FBUyxHQUFHLElBQUksR0FBRyxzQkFBaUIsS0FBSyxTQUFTLEdBQUcsS0FBSyxlQUFlLCtDQUEwQyxFQUFFO0FBQUEsVUFDdkg7QUFBQSxRQUNGO0FBQ0EsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLFNBQVMsU0FBUztBQUNwQixZQUFJLEtBQUssWUFBWSxVQUFVLEtBQUssVUFBVSxNQUFNO0FBQ2xELGVBQUssS0FBSyxTQUFTLG9EQUFvRDtBQUN2RSxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxZQUFJLEtBQUssWUFBWSxLQUFLLFNBQVM7QUFDakMsZUFBSyxLQUFLLFNBQVMseUJBQXlCO0FBQzVDLGlCQUFPO0FBQUEsUUFDVDtBQUNBLFlBQUksS0FBSyxXQUFXLE1BQU07QUFDeEIsZUFBSyxLQUFLLFNBQVMsZ0NBQWdDLElBQUksSUFBSTtBQUMzRCxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxhQUFLLFlBQVk7QUFDakIsYUFBSyxXQUFXO0FBQ2hCLGNBQU0sS0FBSyxLQUFLO0FBQ2hCLGFBQUssT0FBTyxLQUFLLEtBQUssS0FBSyxJQUFJLElBQUksU0FBUztBQUM1QyxZQUFJLEtBQUssY0FBYztBQUNyQixlQUFLLEtBQUssU0FBUyxtRkFBbUY7QUFBQSxRQUN4RztBQUNBLGFBQUssZ0JBQWdCO0FBQ3JCLGFBQUssS0FBSyxhQUFhO0FBQ3ZCLGFBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFDNUMsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLFNBQVMsUUFBUTtBQUNuQixZQUFJLEtBQUssWUFBWSxVQUFVLEtBQUssVUFBVSxNQUFNO0FBQ2xELGVBQUssS0FBSyxTQUFTLCtEQUErRDtBQUNsRixpQkFBTztBQUFBLFFBQ1Q7QUFDQSxZQUFJLEtBQUssU0FBUztBQUNoQixlQUFLLEtBQUssU0FBUyx5Q0FBeUM7QUFDNUQsaUJBQU87QUFBQSxRQUNUO0FBQ0EsWUFBSSxDQUFDLEtBQUssY0FBYztBQUN0QixlQUFLLEtBQUssU0FBUyxpRUFBaUU7QUFDcEYsaUJBQU87QUFBQSxRQUNUO0FBQ0EsY0FBTSxXQUFXLEtBQUssV0FBVyxLQUFLO0FBQ3RDLGNBQU0sWUFBWSxPQUFPO0FBQ3pCLFlBQUksS0FBSyxXQUFXLFdBQVc7QUFDN0IsZUFBSyxLQUFLLFNBQVMsZ0NBQWdDLFNBQVMsSUFBSTtBQUNoRSxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxhQUFLLFlBQVk7QUFDakIsYUFBSyxXQUFXO0FBQ2hCLGFBQUssVUFBVTtBQUNmLGFBQUssY0FBYztBQUNuQixjQUFNLEtBQUssTUFBTTtBQUNqQixhQUFLLE9BQU8sS0FBSyxLQUFLLGVBQWUsU0FBUztBQUM5QyxhQUFLLGdCQUFnQjtBQUNyQixhQUFLLEtBQUssYUFBYTtBQUN2QixhQUFLLEtBQUssZ0JBQWdCLEtBQUssWUFBWSxDQUFDO0FBQzVDLGVBQU87QUFBQSxNQUNUO0FBRUEsVUFBSSxTQUFTLGFBQWE7QUFDeEIsWUFBSSxLQUFLLFlBQVksVUFBVSxLQUFLLFlBQVksU0FBUztBQUN2RCxlQUFLLEtBQUssU0FBUyxnRkFBZ0Y7QUFDbkcsaUJBQU87QUFBQSxRQUNUO0FBQ0EsY0FBTSxVQUFVLEtBQUssWUFBWTtBQUNqQyxZQUFJLFdBQVcsS0FBSyxtQkFBbUIsR0FBRztBQUN4QyxlQUFLLEtBQUssU0FBUyx3REFBd0Q7QUFDM0UsaUJBQU87QUFBQSxRQUNUO0FBQ0EsWUFBSSxDQUFDLFdBQVcsS0FBSyxrQkFBa0IsR0FBRztBQUN4QyxlQUFLLEtBQUssU0FBUyx3REFBd0Q7QUFDM0UsaUJBQU87QUFBQSxRQUNUO0FBQ0EsWUFBSSxLQUFLLFdBQVcsTUFBTTtBQUN4QixlQUFLLEtBQUssU0FBUyxnQ0FBZ0MsSUFBSSxJQUFJO0FBQzNELGlCQUFPO0FBQUEsUUFDVDtBQUNBLGFBQUssWUFBWTtBQUNqQixZQUFJLFNBQVM7QUFDWCxlQUFLO0FBQ0wsZUFBSyxLQUFLLFNBQVMsd0VBQXdFO0FBQUEsUUFDN0YsT0FBTztBQUNMLGVBQUs7QUFDTCxlQUFLLEtBQUssU0FBUyxnRkFBZ0Y7QUFBQSxRQUNyRztBQUNBLGNBQU0sS0FBSyxXQUFXO0FBQ3RCLGFBQUssT0FBTyxLQUFLLEtBQUssY0FBYyxTQUFTO0FBQzdDLGFBQUssZ0JBQWdCO0FBQ3JCLGFBQUssb0JBQW9CLFVBQVUsV0FBVyxTQUFTO0FBQ3ZELGFBQUssS0FBSyxhQUFhO0FBQ3ZCLGFBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFDNUMsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLFNBQVMsYUFBYTtBQUV4QixjQUFNLE1BQU0sS0FBSyxLQUFLO0FBQUEsVUFDcEIsQ0FBQyxNQUFNLEtBQUssSUFBSSxFQUFFLE1BQU0sR0FBRyxJQUFJLEtBQUssSUFBSSxFQUFFLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDMUQ7QUFDQSxZQUFJLENBQUMsS0FBSztBQUNSLGVBQUssS0FBSyxTQUFTLGlEQUFpRDtBQUNwRSxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxZQUFJLElBQUksY0FBYyxHQUFHO0FBQ3ZCLGVBQUssS0FBSyxTQUFTLEdBQUcsSUFBSSxJQUFJLDRDQUE0QztBQUMxRSxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxZQUFJLEtBQUssV0FBVyxNQUFNO0FBQ3hCLGVBQUssS0FBSyxTQUFTLGdDQUFnQyxJQUFJLElBQUk7QUFDM0QsaUJBQU87QUFBQSxRQUNUO0FBQ0EsYUFBSyxZQUFZO0FBQ2pCLFlBQUk7QUFDSixhQUFLLHNCQUFzQjtBQUMzQixjQUFNLEtBQUssUUFBUTtBQUNuQixhQUFLLE9BQU8sSUFBSSxLQUFLLElBQUksS0FBSyxpQkFBaUIsU0FBUztBQUN4RCxhQUFLLEtBQUssU0FBUyw0QkFBNEIsSUFBSSxJQUFJLDhCQUE4QixLQUFLLFlBQVksSUFBSTtBQUMxRyxhQUFLLEtBQUssYUFBYTtBQUN2QixhQUFLLEtBQUssZ0JBQWdCLEtBQUssWUFBWSxDQUFDO0FBQzVDLGVBQU87QUFBQSxNQUNUO0FBRUEsVUFBSSxTQUFTLGFBQWE7QUFFeEIsY0FBTSxNQUFNLEtBQUssS0FBSztBQUFBLFVBQ3BCLENBQUMsTUFBTSxLQUFLLElBQUksRUFBRSxNQUFNLEdBQUcsSUFBSSxLQUFLLElBQUksRUFBRSxNQUFNLEdBQUcsS0FBSyxLQUFLLGVBQWUsRUFBRSxFQUFFLE1BQU07QUFBQSxRQUN4RjtBQUNBLFlBQUksQ0FBQyxLQUFLO0FBQ1IsZUFBSyxLQUFLLFNBQVMsZ0dBQWdHO0FBQ25ILGlCQUFPO0FBQUEsUUFDVDtBQUNBLFlBQUksSUFBSSxlQUFlO0FBQ3JCLGVBQUssS0FBSyxTQUFTLEdBQUcsSUFBSSxJQUFJLDJDQUEyQztBQUN6RSxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxZQUFJLEtBQUssV0FBVyxNQUFNO0FBQ3hCLGVBQUssS0FBSyxTQUFTLGdDQUFnQyxJQUFJLElBQUk7QUFDM0QsaUJBQU87QUFBQSxRQUNUO0FBQ0EsY0FBTSxXQUFXLGVBQWUsSUFBSSxFQUFFO0FBQ3RDLGNBQU0sWUFBWSxLQUFLLEtBQUssS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLFFBQVE7QUFDekQsYUFBSyxZQUFZO0FBQ2pCLFlBQUksZ0JBQWdCO0FBQ3BCLGFBQUssV0FBVyxLQUFLO0FBQUEsVUFDbkIsV0FBVyxJQUFJO0FBQUEsVUFDZixTQUFTLFVBQVU7QUFBQSxVQUNuQixVQUFVO0FBQUEsVUFDVixhQUFhO0FBQUEsUUFDZixDQUFDO0FBQ0QsY0FBTSxLQUFLLFdBQVc7QUFDdEIsYUFBSyxPQUFPLElBQUksS0FBSyxJQUFJLEtBQUssZUFBZSxTQUFTO0FBQ3RELGFBQUssS0FBSyxTQUFTLHFCQUFxQixJQUFJLElBQUksV0FBTSxVQUFVLElBQUkseUNBQXlDO0FBQzdHLGFBQUssS0FBSyxhQUFhO0FBQ3ZCLGFBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFDNUMsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLFNBQVMsUUFBUTtBQUNuQixZQUFJLENBQUMsS0FBSyxjQUFjO0FBQ3RCLGVBQUssS0FBSyxTQUFTLHdFQUFtRTtBQUN0RixpQkFBTztBQUFBLFFBQ1Q7QUFDQSxZQUFJLEtBQUssWUFBWSxVQUFVLEtBQUssVUFBVSxNQUFNO0FBQ2xELGVBQUssS0FBSyxTQUFTLG9DQUFvQztBQUN2RCxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxZQUFJLEtBQUssU0FBUztBQUNoQixlQUFLLEtBQUssU0FBUyw2QkFBNkI7QUFDaEQsaUJBQU87QUFBQSxRQUNUO0FBQ0EsWUFBSSxLQUFLLFdBQVcsTUFBTTtBQUN4QixlQUFLLEtBQUssU0FBUyxnQ0FBZ0MsSUFBSSxJQUFJO0FBQzNELGlCQUFPO0FBQUEsUUFDVDtBQUNBLGFBQUssWUFBWTtBQUNqQixhQUFLLFVBQVU7QUFDZixjQUFNLEtBQUssYUFBYSxFQUFFLFFBQVEsSUFBSSxDQUFDO0FBQ3ZDLGFBQUssT0FBTyxLQUFLLEtBQUssY0FBYyxTQUFTO0FBQzdDLGFBQUssZ0JBQWdCO0FBQ3JCLGFBQUssS0FBSyxhQUFhO0FBQ3ZCLGFBQUssS0FBSyxnQkFBZ0IsS0FBSyxZQUFZLENBQUM7QUFDNUMsZUFBTztBQUFBLE1BQ1Q7QUFFQSxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRUEsd0JBQThCO0FBQzVCLFlBQU0sVUFBVSxLQUFLLEtBQUssT0FBTyxDQUFDLEtBQUssTUFBTSxNQUFNLEVBQUUsWUFBWSxDQUFDO0FBQ2xFLFdBQUssZUFBZSxLQUFLLFVBQVU7QUFDbkMsVUFBSSxLQUFLLFlBQVksS0FBSyxjQUFjO0FBQ3RDLGFBQUssWUFBWSxLQUFLO0FBQUEsTUFDeEI7QUFBQSxJQUNGO0FBQUEsSUFFQSxrQkFBd0I7QUFDdEIsWUFBTSxLQUFLLEtBQUssS0FBSyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sU0FBUztBQUNuRCxZQUFNLFNBQVMsS0FBSztBQUVwQixpQkFBVyxPQUFPLEtBQUssTUFBTTtBQUMzQixZQUFJLElBQUksT0FBTyxXQUFXO0FBQ3hCLGNBQUksZUFBZTtBQUNuQixjQUFJLGVBQWU7QUFDbkI7QUFBQSxRQUNGO0FBQ0EsY0FBTSxNQUFNO0FBQUEsVUFDVixLQUFLO0FBQUEsVUFDTCxJQUFJO0FBQUEsVUFDSixJQUFJO0FBQUEsVUFDSixHQUFHO0FBQUEsVUFDSCxHQUFHO0FBQUEsVUFDSCxLQUFLO0FBQUEsVUFDTCxLQUFLO0FBQUEsVUFDTDtBQUFBLFFBQ0Y7QUFDQSxZQUFJLGVBQWUsSUFBSTtBQUN2QixZQUFJLGVBQWUsSUFBSTtBQUV2QixZQUFJLElBQUksT0FBTyxVQUFXLE1BQUsscUJBQXFCO0FBQ3BELFlBQUksSUFBSSxPQUFPLFVBQVcsTUFBSyxxQkFBcUI7QUFDcEQsWUFBSSxJQUFJLE9BQU8sVUFBVyxNQUFLLHFCQUFxQjtBQUFBLE1BQ3REO0FBR0EsWUFBTSxlQUFlO0FBQUEsUUFDbkIsS0FBSztBQUFBLFFBQ0w7QUFBQSxRQUNBO0FBQUEsUUFDQSxHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxLQUFLO0FBQUEsUUFDTCxLQUFLO0FBQUEsUUFDTDtBQUFBLE1BQ0Y7QUFDQSxXQUFLLG1CQUFtQixhQUFhO0FBQ3JDLFdBQUssb0JBQW9CLGFBQWE7QUFDdEMsV0FBSyxlQUFlLGFBQWE7QUFHakMsVUFBSSxDQUFDLEtBQUssaUJBQWlCLEtBQUssb0JBQW9CLE1BQU0sS0FBSyxRQUFRLE9BQU87QUFDNUUsYUFBSyxlQUFlO0FBQ3BCLGFBQUssS0FBSyxTQUFTLDRFQUE0RTtBQUMvRixjQUFNLEtBQUssUUFBUSxFQUFFLFFBQVEsS0FBSyxDQUFDO0FBQUEsTUFDckM7QUFBQSxJQUNGO0FBQUEsSUFFUSxvQkFBb0IsVUFBd0I7QUFDbEQsVUFBSSxLQUFLLFNBQVMsVUFBVSxHQUFJO0FBQ2hDLFlBQU0sS0FBSyxLQUFLLEtBQUssS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLFNBQVM7QUFDbkQsWUFBTSxTQUFTLEtBQUssS0FBSyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sUUFBUTtBQUN0RCxVQUFJLENBQUMsT0FBUTtBQUViLFlBQU0sUUFBUTtBQUFBLFFBQ1osS0FBSztBQUFBLFFBQ0wsT0FBTztBQUFBLFFBQ1AsT0FBTztBQUFBLFFBQ1AsR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLFFBQ0gsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLE1BQ1A7QUFDQSxVQUFJLENBQUMsTUFBTSxTQUFTLE1BQU0sS0FBSyxTQUFTLEVBQUc7QUFFM0MsWUFBTSxZQUFZLE1BQU0sS0FBSyxDQUFDLEVBQUU7QUFFaEMsWUFBTSxjQUFjLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxNQUFNLEtBQUssSUFBSSxJQUFJLE1BQU0sVUFBVSxDQUFDLENBQUMsQ0FBQztBQUM3RixZQUFNLFlBQVksSUFBSSxjQUFjO0FBRXBDLFdBQUssU0FBUyxLQUFLO0FBQUEsUUFDakIsSUFBSSxLQUFLO0FBQUEsUUFDVCxNQUFNO0FBQUEsUUFDTixhQUFhLE9BQU87QUFBQSxRQUNwQixNQUFNLE1BQU07QUFBQSxRQUNaLFdBQVc7QUFBQSxRQUNYLFVBQVU7QUFBQSxRQUNWLGVBQWU7QUFBQSxRQUNmO0FBQUEsUUFDQSxZQUFZLE1BQU07QUFBQSxRQUNsQixHQUFHLE9BQU87QUFBQSxRQUNWLEdBQUcsT0FBTztBQUFBLFFBQ1YsT0FBTztBQUFBLFFBQ1AsUUFBUTtBQUFBLE1BQ1YsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLE9BQU8sS0FBYSxLQUFhLE1BQWMsT0FBcUI7QUFDMUUsV0FBSyxLQUFLLEtBQUs7QUFBQSxRQUNiLElBQUksS0FBSztBQUFBLFFBQ1Q7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBLEtBQUs7QUFBQSxRQUNMLFVBQVU7QUFBQSxNQUNaLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFQSxLQUFLLE9BQXFCO0FBQ3hCLFlBQU0sS0FBSyxLQUFLLElBQUksS0FBSyxLQUFLLEtBQUssS0FBSyxXQUFXLFlBQVksS0FBSyxRQUFRO0FBRzVFLGlCQUFXLFFBQVEsS0FBSyxZQUFZO0FBQ2xDLGFBQUssWUFBWTtBQUNqQixZQUFJLEtBQUssWUFBWSxHQUFHO0FBQ3RCLGVBQUssZUFBZSxLQUFLO0FBQ3pCLGNBQUksS0FBSyxlQUFlLEdBQUc7QUFDekIsaUJBQUssY0FBYztBQUNuQixpQkFBSyxXQUFXLE1BQU0sS0FBSyxPQUFPLElBQUk7QUFBQSxVQUN4QztBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBR0EsZUFBUyxJQUFJLEtBQUssS0FBSyxTQUFTLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFDOUMsYUFBSyxLQUFLLENBQUMsRUFBRSxPQUFPO0FBQ3BCLFlBQUksS0FBSyxLQUFLLENBQUMsRUFBRSxPQUFPLEtBQUssS0FBSyxDQUFDLEVBQUUsVUFBVTtBQUM3QyxlQUFLLEtBQUssT0FBTyxHQUFHLENBQUM7QUFBQSxRQUN2QjtBQUFBLE1BQ0Y7QUFHQSxlQUFTLElBQUksR0FBRyxJQUFJLFdBQVcsS0FBSztBQUNsQyxpQkFBUyxJQUFJLEdBQUcsSUFBSSxXQUFXLEtBQUs7QUFDbEMsZ0JBQU0sSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFLENBQUM7QUFDeEIsY0FBSSxFQUFFLFdBQVcsRUFBRSxlQUFlLEdBQUc7QUFDbkMsY0FBRSxlQUFlLEtBQUssSUFBSSxHQUFHLEVBQUUsZUFBZSxLQUFLLEdBQUc7QUFBQSxVQUN4RDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBRUEsVUFBSSxLQUFLLE9BQVE7QUFHakIsVUFBSSxLQUFLLFdBQVcsU0FBUztBQUMzQixhQUFLLGVBQWUsS0FBSyxLQUFLLElBQUk7QUFDbEM7QUFBQSxNQUNGO0FBRUEsVUFBSSxLQUFLLFdBQVcsVUFBVztBQUcvQixXQUFLLGVBQWU7QUFDcEIsVUFBSSxDQUFDLEtBQUssZ0JBQWdCLEtBQUssV0FBVyxVQUFVLEtBQUssZ0JBQWdCLEtBQUssV0FBVyxTQUFTLElBQUksSUFBSSxLQUFLO0FBQzdHLGFBQUssZUFBZTtBQUNwQixhQUFLO0FBQUEsVUFDSDtBQUFBLFVBQ0EsS0FBSyxXQUFXLFNBQVMsSUFDckIsd0ZBQ0E7QUFBQSxRQUNOO0FBQUEsTUFDRjtBQUVBLFVBQUksS0FBSyxlQUFlLHFCQUFxQjtBQUMzQyxhQUFLLGVBQWU7QUFDcEIsYUFBSyxlQUFlLEtBQUssY0FBYyxLQUFLLFFBQVE7QUFDcEQsWUFBSSxLQUFLLGdCQUFnQixHQUFHO0FBQzFCLGVBQUs7QUFDTCxlQUFLLGVBQWU7QUFBQSxRQUN0QjtBQUNBLGFBQUssZ0JBQWdCO0FBQ3JCLFlBQUksS0FBSyxVQUFVO0FBQ2pCLGdCQUFNLEtBQUssU0FBUyxFQUFFLFFBQVEsS0FBSyxDQUFDO0FBQ3BDLGVBQUssS0FBSyxTQUFTLFVBQVUsS0FBSyxJQUFJLHdFQUF3RTtBQUFBLFFBQ2hILFdBQVcsS0FBSyxXQUFXLFVBQVU7QUFDbkMsZUFBSyxLQUFLLFNBQVMsVUFBVSxLQUFLLElBQUksNkRBQTZEO0FBQUEsUUFDckc7QUFDQSxhQUFLLEtBQUssYUFBYTtBQUFBLE1BQ3pCO0FBR0EsVUFBSSxLQUFLLFlBQVksS0FBSyxZQUFZLEdBQUc7QUFDdkMsYUFBSyxtQkFBbUI7QUFDeEIsWUFBSSxLQUFLLG1CQUFtQixLQUFLO0FBQy9CLGVBQUssa0JBQWtCO0FBQ3ZCLGdCQUFNLE9BQU8sS0FBSyxJQUFJLEtBQUssV0FBVyxFQUFFO0FBQ3hDLGVBQUssYUFBYTtBQUNsQixnQkFBTSxpQkFBaUIsSUFBSSxLQUFLLFdBQVcsU0FBUztBQUNwRCxnQkFBTSxVQUFVLEtBQUssTUFBTSxPQUFPLE1BQU0sT0FBTyxjQUFjO0FBQzdELGVBQUssWUFBWTtBQUNqQixlQUFLLGtCQUFrQjtBQUN2QixlQUFLLFNBQVM7QUFDZCxnQkFBTSxLQUFLLFFBQVEsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUNuQyxlQUFLLE9BQU8sSUFBSSxHQUFHLEtBQUssT0FBTyxhQUFhLFNBQVM7QUFBQSxRQUN2RDtBQUFBLE1BQ0Y7QUFHQSxVQUFJLENBQUMsS0FBSyxVQUFVO0FBQ2xCLGNBQU0sUUFBb0IsQ0FBQztBQUMzQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxXQUFXLEtBQUs7QUFDbEMsbUJBQVMsSUFBSSxHQUFHLElBQUksV0FBVyxLQUFLO0FBQ2xDLGdCQUFJLEtBQUssS0FBSyxDQUFDLEVBQUUsQ0FBQyxFQUFFLFdBQVcsQ0FBQyxLQUFLLEtBQUssQ0FBQyxFQUFFLENBQUMsRUFBRSxhQUFhO0FBQzNELG9CQUFNLEtBQUssS0FBSyxLQUFLLENBQUMsRUFBRSxDQUFDLENBQUM7QUFBQSxZQUM1QjtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQ0EsWUFBSSxNQUFNLFNBQVMsS0FBSyxDQUFDLEtBQUssZUFBZSxHQUFHO0FBQzlDLGVBQUssaUJBQWlCO0FBQ3RCLGNBQUksS0FBSyxpQkFBaUIsR0FBRztBQUMzQixpQkFBSyxnQkFBZ0IsS0FBSyxLQUFLLE9BQU8sSUFBSTtBQUMxQyxrQkFBTSxTQUFTLE1BQU0sS0FBSyxNQUFNLEtBQUssT0FBTyxJQUFJLE1BQU0sTUFBTSxDQUFDO0FBQzdELG1CQUFPLGNBQWM7QUFDckIsa0JBQU0sS0FBSyxPQUFPO0FBQ2xCLGlCQUFLLE9BQU8sT0FBTyxLQUFLLE9BQU8sS0FBSyxjQUFjLFNBQVM7QUFDM0QsaUJBQUs7QUFBQSxjQUNIO0FBQUEsY0FDQSxLQUFLLFdBQVcsU0FBUyxJQUNyQiw0REFBNEQsT0FBTyxHQUFHLElBQUksT0FBTyxHQUFHLDBCQUNwRix1RUFBdUUsS0FBSyxjQUFjLENBQUM7QUFBQSxZQUNqRztBQUNBLGlCQUFLLGdCQUFnQjtBQUNyQixpQkFBSyxLQUFLLGFBQWE7QUFBQSxVQUN6QjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBR0EsV0FBSyxjQUFjO0FBQ25CLFVBQUksS0FBSyxjQUFjLEdBQUc7QUFFeEIsY0FBTSxhQUFhLEtBQUssSUFBSSxNQUFNLEtBQUssbUJBQW1CLEdBQUc7QUFDN0QsYUFBSyxhQUFhLE1BQU0sYUFBYTtBQUNyQyxjQUFNLFVBQVUsQ0FBQyxXQUFXLFdBQVcsU0FBUztBQUNoRCxjQUFNLE9BQU8sUUFBUSxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksUUFBUSxNQUFNLENBQUM7QUFDL0QsYUFBSyxvQkFBb0IsSUFBSTtBQUFBLE1BQy9CO0FBR0EsV0FBSyxlQUFlLElBQUksS0FBSztBQUc3QixVQUFJLENBQUMsS0FBSyxlQUFlLEtBQUssYUFBYSxHQUFHO0FBQzVDLGFBQUssU0FBUztBQUNkLGFBQUssU0FBUztBQUNkLGNBQU0sS0FBSyxNQUFNO0FBQ2pCLGFBQUssS0FBSyxXQUFXLEtBQUssWUFBWSxDQUFDO0FBQUEsTUFDekM7QUFHQSxXQUFLLGVBQWU7QUFDcEIsVUFBSSxLQUFLLGVBQWUsS0FBSztBQUMzQixhQUFLLGNBQWM7QUFDbkIsYUFBSyxLQUFLLGdCQUFnQixLQUFLLFlBQVksQ0FBQztBQUFBLE1BQzlDO0FBQUEsSUFDRjtBQUFBLElBRVEsZUFBZSxJQUFZLGFBQTRCO0FBQzdELFlBQU0sYUFBNEM7QUFBQSxRQUNoRCxPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxXQUFXO0FBQUEsUUFDWCxNQUFNO0FBQUEsTUFDUjtBQUVBLGVBQVMsSUFBSSxLQUFLLFNBQVMsU0FBUyxHQUFHLEtBQUssR0FBRyxLQUFLO0FBQ2xELGNBQU0sSUFBSSxLQUFLLFNBQVMsQ0FBQztBQUN6QixjQUFNLFdBQVcsRUFBRSxLQUFLLEVBQUUsWUFBWSxDQUFDO0FBQ3ZDLFlBQUksQ0FBQyxVQUFVO0FBQ2IsY0FBSSxDQUFDLGFBQWE7QUFDaEIsaUJBQUssaUJBQWlCLENBQUM7QUFBQSxVQUN6QixPQUFPO0FBRUwsY0FBRSxZQUFZO0FBQ2QsY0FBRSxXQUFXO0FBQ2I7QUFBQSxVQUNGO0FBQ0EsZUFBSyxTQUFTLE9BQU8sR0FBRyxDQUFDO0FBQ3pCO0FBQUEsUUFDRjtBQUVBLFVBQUUsT0FBTyxTQUFTO0FBQ2xCLGNBQU0sT0FBTyxLQUFLLEtBQUssU0FBUyxHQUFHLEVBQUUsU0FBUyxHQUFHO0FBR2pELFlBQUksS0FBSyxhQUFhLEVBQUUsU0FBUyxXQUFXLEVBQUUsU0FBUyxjQUFjO0FBQ25FLFlBQUUsU0FBUztBQUNYO0FBQUEsUUFDRjtBQUNBLFVBQUUsU0FBUztBQUdYLFlBQUksRUFBRSxnQkFBZ0IsR0FBRztBQUN2QixZQUFFLGlCQUFpQjtBQUNuQixnQkFBTSxVQUFVLEtBQUssS0FBSyxFQUFFLEtBQUssRUFBRSxTQUFTLEVBQUUsR0FBRyxFQUFFLEVBQUUsS0FBSyxFQUFFLFNBQVMsRUFBRSxHQUFHO0FBQzFFLGNBQUksUUFBUSxTQUFTO0FBQ25CLG9CQUFRLGVBQWUsS0FBSyxJQUFJLEdBQUcsUUFBUSxlQUFlLEtBQUssR0FBRztBQUFBLFVBQ3BFO0FBQ0E7QUFBQSxRQUNGO0FBR0EsWUFBSSxFQUFFLFNBQVMsV0FBVyxLQUFLLFdBQVcsS0FBSyxhQUFhO0FBQzFEO0FBQUEsUUFDRjtBQUVBLGNBQU0sTUFBTSxXQUFXLEVBQUUsSUFBSTtBQUM3QixVQUFFLFlBQVksS0FBSztBQUNuQixjQUFNLE9BQU8sRUFBRSxLQUFLLEVBQUUsU0FBUztBQUMvQixjQUFNLEtBQUssU0FBUyxNQUFNLEtBQUs7QUFDL0IsY0FBTSxLQUFLLFNBQVMsTUFBTSxLQUFLO0FBQy9CLFVBQUUsUUFBUSxLQUFLLE1BQU0sSUFBSSxFQUFFO0FBRTNCLFlBQUksRUFBRSxZQUFZLEdBQUc7QUFDbkIsWUFBRSxZQUFZO0FBQ2QsWUFBRTtBQUNGLFlBQUUsSUFBSSxTQUFTO0FBQ2YsWUFBRSxJQUFJLFNBQVM7QUFHZixjQUFJLEVBQUUsU0FBUyxXQUFXLEtBQUssU0FBUztBQUN0QyxjQUFFLGdCQUFnQjtBQUNsQixpQkFBSyxlQUFlO0FBQ3BCLGdCQUFJLENBQUMsYUFBYTtBQUNoQixvQkFBTSxLQUFLLFFBQVEsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUFBLFlBQ3JDO0FBQUEsVUFDRjtBQUFBLFFBQ0YsT0FBTztBQUNMLFlBQUUsSUFBSSxLQUFLLE1BQU0sS0FBSyxFQUFFO0FBQ3hCLFlBQUUsSUFBSSxLQUFLLE1BQU0sS0FBSyxFQUFFO0FBQUEsUUFDMUI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsaUJBQWlCLEdBQXlCO0FBQ2hELFlBQU0sZ0JBQWdCLElBQUksS0FBSyxXQUFXLFNBQVM7QUFFbkQsWUFBTSxlQUFlLEtBQUssSUFBSSxNQUFNLE1BQU0sRUFBRSxjQUFjLElBQUk7QUFDOUQsWUFBTSxVQUFVLEtBQUssTUFBTSxFQUFFLFlBQVksZUFBZSxhQUFhO0FBRXJFLFdBQUssWUFBWTtBQUNqQixXQUFLLGtCQUFrQixFQUFFO0FBQ3pCLFdBQUssU0FBUztBQUdkLFVBQUksQ0FBQyxLQUFLLFlBQVksS0FBSyxZQUFZLEtBQUssY0FBYztBQUN4RCxjQUFNLFNBQVMsS0FBSyxJQUFJLEtBQUssZUFBZSxLQUFLLFdBQVcsS0FBSyxNQUFNLEVBQUUsWUFBWSxJQUFJLENBQUM7QUFDMUYsYUFBSyxhQUFhO0FBQUEsTUFDcEI7QUFFQSxZQUFNLEtBQUssUUFBUSxFQUFFLFFBQVEsS0FBSyxDQUFDO0FBQ25DLFdBQUssT0FBTyxJQUFJLEdBQUcsS0FBSyxPQUFPLElBQUksU0FBUztBQUc1QyxZQUFNLGdCQUFnQixvQkFBSSxJQUFZO0FBQ3RDLG9CQUFjLElBQUksRUFBRSxXQUFXO0FBQy9CLGlCQUFXLFFBQVEsRUFBRSxNQUFNO0FBQ3pCLGNBQU0sTUFBTSxLQUFLLEtBQUssS0FBSyxHQUFHLEVBQUUsS0FBSyxHQUFHLEVBQUU7QUFDMUMsWUFBSSxPQUFPLFFBQVEsVUFBVyxlQUFjLElBQUksR0FBRztBQUFBLE1BQ3JEO0FBRUEsaUJBQVcsT0FBTyxlQUFlO0FBQy9CLGNBQU0sTUFBTSxLQUFLLEtBQUssS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLEdBQUc7QUFDOUMsWUFBSSxDQUFDLE9BQU8sSUFBSSxTQUFTLFdBQVk7QUFDckMsWUFBSSxrQkFBa0IsS0FBSyxNQUFNLEVBQUUsWUFBWSxHQUFHO0FBRWxELGNBQU0sZUFBZSxFQUFFLGNBQWMsS0FBSyxLQUFLLEVBQUUsY0FBYyxLQUFLLElBQUk7QUFDeEUsWUFBSSxjQUFjLEVBQUUsWUFBWTtBQUVoQyxjQUFNLFdBQVcsSUFBSTtBQUNyQixZQUFJLElBQUksU0FBUyxLQUFLLElBQUksa0JBQWtCLE1BQU0sSUFBSSxnQkFBZ0IsSUFBSTtBQUN4RSxjQUFJLE9BQU87QUFBQSxRQUNiLFdBQVcsSUFBSSxTQUFTLEtBQUssSUFBSSxrQkFBa0IsT0FBTyxJQUFJLGdCQUFnQixJQUFJO0FBQ2hGLGNBQUksT0FBTztBQUFBLFFBQ2I7QUFFQSxZQUFJLElBQUksT0FBTyxVQUFVO0FBQ3ZCLGdCQUFNLEtBQUssTUFBTTtBQUNqQixlQUFLLE9BQU8sSUFBSSxLQUFLLElBQUksS0FBSyxHQUFHLElBQUksSUFBSSxXQUFXLFNBQVM7QUFDN0QsZUFBSztBQUFBLFlBQ0g7QUFBQSxZQUNBLEdBQUcsSUFBSSxJQUFJLG1CQUFtQixJQUFJLElBQUksS0FBSyxJQUFJLFNBQVMsSUFBSSxtQkFBbUIscUJBQXFCO0FBQUEsVUFDdEc7QUFDQSxlQUFLLEtBQUssYUFBYTtBQUFBLFFBQ3pCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVBLG9CQUE0QjtBQUMxQixhQUFPLEtBQUssS0FBSyxPQUFPLENBQUMsTUFBTSxFQUFFLFNBQVMsY0FBYyxFQUFFLFFBQVEsQ0FBQyxFQUFFO0FBQUEsSUFDdkU7QUFBQSxJQUVBLGVBQXdCO0FBQ3RCLGFBQ0UsS0FBSyxvQkFBb0IsZ0JBQWdCLGtCQUN6QyxLQUFLLGtCQUFrQixLQUFLLGdCQUFnQixpQkFDNUMsS0FBSyxrQkFBa0IsZ0JBQWdCO0FBQUEsSUFFM0M7QUFBQSxJQUVBLGNBQTRCO0FBQzFCLFlBQU0sVUFBVSxLQUFLLGVBQWU7QUFDcEMsYUFBTztBQUFBLFFBQ0wsUUFBUSxLQUFLO0FBQUEsUUFDYixVQUFVLEtBQUs7QUFBQSxRQUNmLE9BQU8sS0FBSztBQUFBLFFBQ1osTUFBTSxLQUFLO0FBQUEsUUFDWCxRQUFRLEtBQUs7QUFBQSxRQUNiLGdCQUFnQixLQUFLLGNBQWM7QUFBQSxRQUNuQyxrQkFBa0IsS0FBSztBQUFBLFFBQ3ZCLG1CQUFtQixLQUFLO0FBQUEsUUFDeEIsY0FBYyxLQUFLO0FBQUEsUUFDbkIsZ0JBQWdCLEtBQUs7QUFBQSxRQUNyQixXQUFXLEtBQUs7QUFBQSxRQUNoQixjQUFjLEtBQUs7QUFBQSxRQUNuQixZQUFZLEtBQUssa0JBQWtCO0FBQUEsUUFDbkMsZ0JBQWdCLEtBQUs7QUFBQSxRQUNyQixpQkFBaUIsS0FBSztBQUFBLFFBQ3RCLGNBQWMsS0FBSztBQUFBLFFBQ25CLGdCQUFnQixLQUFLLFdBQVc7QUFBQSxRQUNoQyxhQUFhLFVBQVUsRUFBRSxLQUFLLFFBQVEsS0FBSyxLQUFLLFFBQVEsSUFBSSxJQUFJO0FBQUEsUUFDaEUsUUFBUSxLQUFLO0FBQUEsUUFDYixPQUFPLEtBQUs7QUFBQSxRQUNaLGFBQWEsS0FBSztBQUFBLE1BQ3BCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQzkxQk8sTUFBTSxlQUFOLE1BQW1CO0FBQUEsSUFDaEI7QUFBQSxJQUNBLGtCQUFrQjtBQUFBLElBRWxCLGFBQWEsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUNwRCxXQUFXLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDaEQsU0FBUyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzVDLFNBQVMsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM1QyxVQUFVLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDOUMsY0FBYyxTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDdEQsWUFBWSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzlDLFlBQVksU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM5QyxhQUFhLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDaEQsZ0JBQWdCLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDdEQsY0FBYyxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2xELGdCQUFnQixTQUFTLGVBQWUsa0JBQWtCO0FBQUEsSUFDMUQsY0FBYyxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2xELFdBQVcsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNqRCxnQkFBZ0IsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUN0RCxZQUFZLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDOUMsZ0JBQWdCLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDdEQsYUFBYSxTQUFTLGVBQWUsbUJBQW1CO0FBQUEsSUFDeEQsaUJBQWlCLFNBQVMsZUFBZSx1QkFBdUI7QUFBQSxJQUNoRSxnQkFBZ0IsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUN0RCxhQUFhLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDaEQsYUFBYSxTQUFTLGVBQWUsV0FBVztBQUFBLElBQ2hELGVBQWUsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNwRCxpQkFBaUIsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN4RCxtQkFBbUIsU0FBUyxlQUFlLGlCQUFpQjtBQUFBLElBQzVELGFBQWEsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUNoRCxhQUFhLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDaEQsWUFBWSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBRXRELFlBQVksS0FBcUI7QUFDL0IsV0FBSyxNQUFNO0FBQ1gsV0FBSyxXQUFXO0FBQ2hCLFdBQUssMkJBQTJCO0FBQ2hDLGFBQU8saUJBQWlCLFVBQVUsTUFBTSxLQUFLLDJCQUEyQixDQUFDO0FBQUEsSUFDM0U7QUFBQSxJQUVRLDZCQUFtQztBQUN6QyxZQUFNLFNBQVMsT0FBTyxjQUFjO0FBQ3BDLFVBQUksVUFBVSxDQUFDLEtBQUssaUJBQWlCO0FBQ25DLGFBQUssa0JBQWtCO0FBQ3ZCLGFBQUssU0FBUyxVQUFVLElBQUksV0FBVztBQUFBLE1BQ3pDLFdBQVcsQ0FBQyxVQUFVLEtBQUssaUJBQWlCO0FBQzFDLGFBQUssa0JBQWtCO0FBQ3ZCLGFBQUssU0FBUyxVQUFVLE9BQU8sV0FBVztBQUFBLE1BQzVDO0FBQUEsSUFDRjtBQUFBLElBRVEsYUFBbUI7QUFDekIsZUFBUyxlQUFlLGdCQUFnQixFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDekUsYUFBSyxJQUFJLFVBQVU7QUFDbkIsYUFBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQUEsTUFDMUMsQ0FBQztBQUVELGVBQVMsZUFBZSxhQUFhLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUN0RSxhQUFLLGVBQWUsVUFBVSxJQUFJLFFBQVE7QUFDMUMsYUFBSyxJQUFJLGdCQUFnQjtBQUFBLE1BQzNCLENBQUM7QUFFRCxlQUFTLGVBQWUsYUFBYSxFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDdEUsYUFBSyxlQUFlLFVBQVUsSUFBSSxRQUFRO0FBQzFDLGFBQUssSUFBSSxNQUFNLFNBQVM7QUFBQSxNQUMxQixDQUFDO0FBRUQsV0FBSyxXQUFXLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxJQUFJLFlBQVksQ0FBQztBQUN0RSxXQUFLLFdBQVcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLElBQUksWUFBWSxDQUFDO0FBQ3RFLFdBQUssVUFBVSxpQkFBaUIsU0FBUyxNQUFNO0FBQzdDLGNBQU0sUUFBUSxNQUFNLFdBQVc7QUFDL0IsYUFBSyxVQUFVLGNBQWMsUUFBUSxVQUFVO0FBQy9DLGFBQUssVUFBVSxVQUFVLE9BQU8sVUFBVSxLQUFLO0FBQUEsTUFDakQsQ0FBQztBQUVELGVBQVMsZUFBZSxtQkFBbUIsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQzVFLGFBQUssa0JBQWtCLENBQUMsS0FBSztBQUM3QixhQUFLLFNBQVMsVUFBVSxPQUFPLGFBQWEsS0FBSyxlQUFlO0FBQUEsTUFDbEUsQ0FBQztBQUVELFdBQUssY0FBYyxpQkFBaUIsU0FBUyxNQUFNO0FBQ2pELGFBQUssSUFBSSxrQkFBa0I7QUFBQSxNQUM3QixDQUFDO0FBR0QsWUFBTSxXQUFXLFNBQVMsaUJBQW9DLHlCQUF5QjtBQUN2RixlQUFTLFFBQVEsQ0FBQyxRQUFRO0FBQ3hCLFlBQUksaUJBQWlCLFNBQVMsTUFBTTtBQUNsQyxnQkFBTSxPQUFPLElBQUksUUFBUTtBQUN6QixlQUFLLElBQUksUUFBUSxJQUFJO0FBQUEsUUFDdkIsQ0FBQztBQUFBLE1BQ0gsQ0FBQztBQUdELGFBQU8saUJBQWlCLFdBQVcsQ0FBQyxNQUFNO0FBQ3hDLFlBQUksS0FBSyxJQUFJLFdBQVcsWUFBWSxFQUFFLFFBQVEsV0FBVyxFQUFFLFFBQVEsTUFBTTtBQUN2RSxZQUFFLGVBQWU7QUFDakIsZUFBSyxJQUFJLFVBQVU7QUFDbkIsZUFBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQ3hDO0FBQUEsUUFDRjtBQUNBLFlBQUksS0FBSyxJQUFJLFdBQVcsVUFBVztBQUNuQyxjQUFNLE1BQThCO0FBQUEsVUFDbEMsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFFBQ1A7QUFDQSxZQUFJLElBQUksRUFBRSxHQUFHLEdBQUc7QUFDZCxlQUFLLElBQUksUUFBUSxJQUFJLEVBQUUsR0FBRyxDQUFDO0FBQUEsUUFDN0IsV0FBVyxFQUFFLFFBQVEsS0FBSztBQUN4QixZQUFFLGVBQWU7QUFDakIsZUFBSyxJQUFJLFlBQVk7QUFBQSxRQUN2QixXQUFXLEVBQUUsUUFBUSxPQUFPLEVBQUUsUUFBUSxLQUFLO0FBQ3pDLGVBQUssSUFBSSxrQkFBa0I7QUFBQSxRQUM3QjtBQUFBLE1BQ0YsQ0FBQztBQUVELFdBQUssSUFBSSxHQUFHLGdCQUFnQixDQUFDLFNBQVMsS0FBSyxPQUFPLElBQUksQ0FBQztBQUN2RCxXQUFLLElBQUksR0FBRyxTQUFTLENBQUMsUUFBUSxLQUFLLFVBQVUsR0FBRyxDQUFDO0FBQ2pELFdBQUssSUFBSSxHQUFHLFdBQVcsQ0FBQyxTQUFTLEtBQUssWUFBWSxJQUFJLENBQUM7QUFBQSxJQUN6RDtBQUFBLElBRUEsVUFBVSxLQUFtQjtBQUMzQixZQUFNLEtBQUssU0FBUyxjQUFjLEtBQUs7QUFDdkMsU0FBRyxZQUFZO0FBQ2YsU0FBRyxjQUFjO0FBQ2pCLFdBQUssWUFBWSxZQUFZLEVBQUU7QUFDL0IsWUFBTSxZQUFZLE9BQU8sZUFBZSxNQUFNLElBQUk7QUFDbEQsYUFBTyxLQUFLLFlBQVksU0FBUyxTQUFTLFdBQVc7QUFDbkQsYUFBSyxZQUFZLFlBQVksT0FBTztBQUFBLE1BQ3RDO0FBQ0EsaUJBQVcsTUFBTTtBQUNmLFdBQUcsT0FBTztBQUFBLE1BQ1osR0FBRyxJQUFJO0FBQUEsSUFDVDtBQUFBLElBRVEsWUFBWSxNQUEwQjtBQUM1QyxXQUFLLGlCQUFpQixZQUNwQiwrRkFDWSxLQUFLLGdCQUFnQixrQkFBa0IsS0FBSyxpQkFBaUIsMEJBQ3ZELEtBQUssVUFBVSxrREFDdEIsS0FBSyxjQUFjLDhCQUE4QixLQUFLLE1BQU0sSUFBSSxLQUFLLElBQUk7QUFDdEYsV0FBSyxlQUFlLFVBQVUsT0FBTyxRQUFRO0FBQUEsSUFDL0M7QUFBQSxJQUVBLE9BQU8sTUFBMEI7QUFDL0IsWUFBTSxVQUFVLEtBQUssV0FBVztBQUNoQyxXQUFLLGFBQWEsVUFBVSxPQUFPLFVBQVUsQ0FBQyxPQUFPO0FBQ3JELGVBQVMsZUFBZSxXQUFXLEVBQUcsVUFBVSxPQUFPLFVBQVUsT0FBTztBQUV4RSxXQUFLLFdBQVcsY0FBYyxJQUFJLEtBQUssU0FBUyxlQUFlLENBQUM7QUFDaEUsV0FBSyxTQUFTLGNBQWMsR0FBRyxLQUFLLE1BQU0sSUFBSSxLQUFLLElBQUk7QUFDdkQsV0FBSyxTQUFTLFVBQVUsT0FBTyxVQUFVLEtBQUssV0FBVyxRQUFRO0FBRWpFLFdBQUssT0FBTyxjQUFjLElBQUksS0FBSyxnQkFBZ0I7QUFDbkQsV0FBSyxPQUFPLFlBQ1YsZUFBZSxLQUFLLG9CQUFvQixLQUFLLG1CQUFtQixLQUFLLG9CQUFvQixLQUFLLG9CQUFvQjtBQUNwSCxXQUFLLE9BQU8sY0FBYyxHQUFHLEtBQUssaUJBQWlCO0FBQ25ELFdBQUssUUFBUSxjQUFjLEdBQUcsS0FBSyxjQUFjO0FBQ2pELFdBQUssWUFBWSxjQUFjLEdBQUcsS0FBSyxTQUFTLElBQUksS0FBSyxZQUFZO0FBRXJFLFdBQUssV0FBVyxjQUFjLEdBQUcsS0FBSyxLQUFLO0FBQzNDLFdBQUssV0FBVyxjQUFjLEtBQUssU0FBUyxXQUFXO0FBQ3ZELFdBQUssV0FBVyxVQUFVLE9BQU8sVUFBVSxLQUFLLE1BQU07QUFHdEQsWUFBTSxXQUFXLEtBQUssb0JBQW9CLGdCQUFnQjtBQUMxRCxZQUFNLFdBQVcsS0FBSyxjQUFjLGdCQUFnQjtBQUNwRCxZQUFNLFlBQVksS0FBSyxrQkFBa0IsZ0JBQWdCO0FBQ3pELFdBQUssVUFBVSxjQUFjLEdBQUcsV0FBVyxXQUFNLFFBQUcsb0JBQWUsZ0JBQWdCLGNBQWM7QUFDakcsV0FBSyxVQUFVLFVBQVUsT0FBTyxRQUFRLFFBQVE7QUFDaEQsV0FBSyxVQUFVLGNBQWMsR0FBRyxXQUFXLFdBQU0sUUFBRyxTQUFTLGdCQUFnQixhQUFhLFVBQVUsS0FBSyxVQUFVLElBQUksZ0JBQWdCLGFBQWE7QUFDcEosV0FBSyxVQUFVLFVBQVUsT0FBTyxRQUFRLFFBQVE7QUFDaEQsV0FBSyxXQUFXLGNBQWMsR0FBRyxZQUFZLFdBQU0sUUFBRyxJQUFJLGdCQUFnQixpQkFBaUIsWUFBWSxLQUFLLGNBQWMsSUFBSSxnQkFBZ0IsaUJBQWlCO0FBQy9KLFdBQUssV0FBVyxVQUFVLE9BQU8sUUFBUSxTQUFTO0FBR2xELFVBQUksS0FBSyxhQUFhO0FBQ3BCLGNBQU0sYUFBYSxLQUFLLElBQUksY0FBYztBQUMxQyxhQUFLLFlBQVksY0FBYywwQkFBMEIsS0FBSyxZQUFZLEdBQUcsSUFBSSxLQUFLLFlBQVksR0FBRztBQUNyRyxhQUFLLGNBQWMsY0FBYyxZQUFZLFVBQVU7QUFDdkQsYUFBSyxjQUFjLFVBQVUsSUFBSSxTQUFTO0FBQUEsTUFDNUMsT0FBTztBQUNMLGFBQUssY0FBYyxVQUFVLE9BQU8sU0FBUztBQUFBLE1BQy9DO0FBR0EsV0FBSyxXQUFXLFdBQVcsQ0FBQyxLQUFLO0FBQ2pDLFlBQU0sV0FBVyxTQUFTLGlCQUFvQyx5QkFBeUI7QUFDdkYsZUFBUyxRQUFRLENBQUMsUUFBUTtBQUN4QixZQUFJLFVBQVUsT0FBTyxZQUFZLElBQUksUUFBUSxTQUFTLEtBQUssSUFBSSxZQUFZO0FBQUEsTUFDN0UsQ0FBQztBQUNELFdBQUssV0FBVyxjQUFjLFdBQVcsS0FBSyxJQUFJLFlBQVk7QUFHOUQsWUFBTSxXQUFXLEtBQUssaUJBQWlCO0FBQ3ZDLFdBQUssY0FBYyxjQUFjLFdBQVcsSUFBSSxJQUFJLFFBQVEsa0JBQWtCO0FBRTlFLFlBQU0sVUFBVSxDQUFDLFNBQVMsU0FBUyxTQUFTLE1BQU07QUFDbEQsWUFBTSxVQUFrQztBQUFBLFFBQ3RDLE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLFdBQVc7QUFBQSxRQUNYLE1BQU07QUFBQSxNQUNSO0FBQ0EsaUJBQVcsS0FBSyxTQUFTO0FBQ3ZCLGlCQUNHLGVBQWUsWUFBWSxDQUFDLEVBQUUsR0FDN0IsVUFBVSxPQUFPLGVBQWUsUUFBUSxLQUFLLFlBQVksTUFBTSxDQUFDO0FBQUEsTUFDdEU7QUFDQSxZQUFNLGFBQWEsS0FBSyxXQUFXO0FBQ25DLGVBQVMsZUFBZSxlQUFlLEVBQUcsY0FBYztBQUN4RCxlQUFTLGVBQWUsZUFBZSxFQUFHLGNBQ3hDLEtBQUssV0FBVyxXQUFXLFdBQVcsYUFBYSxJQUFJLEdBQUcsVUFBVSxXQUFXO0FBQ2pGLGVBQVMsZUFBZSxlQUFlLEVBQUcsY0FDeEMsS0FBSyxXQUFXLFdBQ1osV0FDQSxHQUFHLEtBQUssaUJBQWlCLEtBQUssZUFBZTtBQUNuRCxlQUFTLGVBQWUsY0FBYyxFQUFHLGNBQWMsS0FBSyxlQUFlLGdCQUFnQjtBQUczRixXQUFLLGNBQWMsY0FBYyxHQUFHLEtBQUssVUFBVSxNQUFNLGdCQUFnQixhQUFhO0FBQ3RGLFdBQUssVUFBVSxZQUFZLEtBQUssSUFBSSxLQUNqQyxJQUFJLENBQUMsTUFBTTtBQUNWLGNBQU0sUUFBUSxTQUFJLE9BQU8sRUFBRSxJQUFJLElBQUksU0FBSSxPQUFPLElBQUksRUFBRSxJQUFJO0FBQ3hELGNBQU0sU0FBUyxFQUFFLFNBQVMsY0FBYyxFQUFFLFFBQVE7QUFDbEQsY0FBTSxVQUFVLEVBQUUsU0FBUyxhQUFhLGFBQWEsSUFBSSxFQUFFLFlBQVk7QUFDdkUsZUFBTyx3QkFBd0IsU0FBUyxXQUFXLEVBQUU7QUFBQSw2Q0FDaEIsRUFBRSxJQUFJLGdCQUFnQixLQUFLO0FBQUEsc0NBQ2xDLE9BQU8sY0FBUyxFQUFFLFVBQVUsR0FBRyxFQUFFLGdCQUFnQixtQkFBUyxFQUFFO0FBQUE7QUFBQSxNQUU1RixDQUFDLEVBQ0EsS0FBSyxFQUFFO0FBRVYsV0FBSyxtQkFBbUI7QUFBQSxJQUMxQjtBQUFBLElBRVEsYUFBcUI7QUFDM0IsVUFBSSxJQUFJO0FBQ1IsaUJBQVcsT0FBTyxLQUFLLElBQUksTUFBTTtBQUMvQixtQkFBVyxLQUFLLEtBQUs7QUFDbkIsY0FBSSxFQUFFLFFBQVM7QUFBQSxRQUNqQjtBQUFBLE1BQ0Y7QUFDQSxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRUEscUJBQTJCO0FBQ3pCLFlBQU0sUUFBUSxLQUFLLElBQUk7QUFDdkIsWUFBTSxNQUFNLFFBQVEsTUFBTSxNQUFNO0FBSWhDLFlBQU0sV0FBVyxDQUFDLE1BQWMsS0FBSyxJQUFJO0FBQ3pDLFlBQU0sT0FBTyxNQUFNO0FBRW5CLFVBQUksY0FBYyxjQUFjLFNBQVMsQ0FBQyxDQUFDO0FBQzNDLGVBQVMsSUFBSSxHQUFHLElBQUksV0FBVyxLQUFLO0FBQ2xDLGNBQU0sSUFBSSxLQUFLLElBQUksS0FBSyxHQUFHLEVBQUUsQ0FBQyxFQUFFO0FBQ2hDLGNBQU0sS0FBSyxJQUFJO0FBQ2YsY0FBTSxNQUFNLElBQUksS0FBSztBQUNyQixjQUFNLElBQUksU0FBUyxDQUFDO0FBQ3BCLHVCQUFlLEtBQUssRUFBRSxJQUFJLENBQUMsTUFBTSxFQUFFLElBQUksQ0FBQztBQUFBLE1BQzFDO0FBQ0EscUJBQWU7QUFHZixVQUFJLFdBQVc7QUFDZixlQUFTLElBQUksR0FBRyxJQUFJLFdBQVcsS0FBSztBQUNsQyxjQUFNLE9BQU8sS0FBSyxJQUFJLEtBQUssR0FBRyxFQUFFLENBQUM7QUFDakMsY0FBTSxJQUFJLElBQUk7QUFDZCxjQUFNLElBQUksU0FBUyxLQUFLLFNBQVM7QUFDakMsWUFBSSxLQUFLLFlBQVksVUFBVSxLQUFLLFlBQVksV0FBVyxLQUFLLFlBQVksS0FBSyxTQUFTO0FBQ3hGLGdCQUFNLE9BQU8sS0FBSyxJQUFJLFdBQVcsWUFBWTtBQUM3QyxzQkFBWSxZQUFZLENBQUMsUUFBUSxJQUFJLENBQUMsWUFBWSxPQUFPLEdBQUcsc0JBQXNCLElBQUk7QUFBQSxRQUN4RjtBQUNBLFlBQUksS0FBSyxTQUFTO0FBQ2hCLGdCQUFNLFlBQVksS0FBSyxjQUFjLFlBQVk7QUFDakQsc0JBQVksWUFBWSxJQUFJLENBQUMsUUFBUSxJQUFJLEVBQUUsWUFBWSxPQUFPLENBQUMsdUJBQXVCLFNBQVM7QUFFL0Ysc0JBQVksYUFBYSxJQUFJLE9BQU8sQ0FBQyxTQUFTLElBQUksRUFBRSxTQUFTLElBQUksT0FBTyxDQUFDLFNBQVMsSUFBSSxDQUFDO0FBQUEsUUFDekYsV0FBVyxLQUFLLGNBQWM7QUFFNUIsc0JBQVksYUFBYSxDQUFDLFNBQVMsSUFBSSxFQUFFLFNBQVMsQ0FBQyxTQUFTLElBQUksQ0FBQztBQUFBLFFBQ25FO0FBQUEsTUFDRjtBQUdBLFVBQUksU0FBUztBQUNiLFVBQUksT0FBTztBQUNULGNBQU0sS0FBSyxNQUFNLE1BQU07QUFDdkIsY0FBTSxPQUFPLEtBQUssSUFBSSxLQUFLLE1BQU0sR0FBRyxFQUFFLE1BQU0sR0FBRztBQUMvQyxpQkFBUyxZQUFZLEVBQUUsa0JBQWtCLElBQUk7QUFDN0MsY0FBTSxLQUFLLGVBQWUsS0FBSyxTQUFTO0FBQ3hDLGFBQUssY0FBYyxjQUFjLE9BQU8sTUFBTSxHQUFHLFdBQU0sRUFBRTtBQUN6RCxZQUFJLEtBQUssU0FBUztBQUNoQixlQUFLLGVBQWUsY0FBYyxLQUFLLGNBQ25DLHFEQUNBLHdCQUF3QixFQUFFO0FBQUEsUUFDaEMsV0FBVyxLQUFLLGNBQWM7QUFDNUIsZUFBSyxlQUFlLGNBQWMsc0JBQXNCLEVBQUU7QUFBQSxRQUM1RCxXQUFXLEtBQUssWUFBWSxVQUFVLEtBQUssWUFBWSxTQUFTO0FBQzlELGVBQUssZUFBZSxjQUFjLHVCQUF1QixFQUFFO0FBQUEsUUFDN0QsT0FBTztBQUNMLGVBQUssZUFBZSxjQUFjLGFBQWEsRUFBRTtBQUFBLFFBQ25EO0FBQUEsTUFDRixPQUFPO0FBQ0wsYUFBSyxjQUFjLGNBQWM7QUFDakMsYUFBSyxlQUFlLGNBQWM7QUFBQSxNQUNwQztBQUVBLFdBQUssV0FBVyxZQUFZO0FBQUE7QUFBQSxpQkFFZixXQUFXO0FBQUEsUUFDcEIsUUFBUTtBQUFBLFFBQ1IsTUFBTTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBSVo7QUFBQSxFQUNGOzs7QUN6VUEsc0JBQW1CO0FBY1osTUFBTSxXQUFOLGNBQXVCLGNBQUFDLFFBQU8sTUFBTTtBQUFBLElBQ2pDO0FBQUEsSUFDQTtBQUFBLElBRUEsU0FBc0I7QUFBQSxNQUM1QixVQUFVO0FBQUEsTUFDVixTQUFTO0FBQUEsTUFDVCxTQUFTO0FBQUEsTUFDVCxRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsSUFDVjtBQUFBLElBRVE7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUVBLFlBQXVDLENBQUM7QUFBQSxJQUN4QyxjQUF5QyxDQUFDO0FBQUEsSUFDMUMsYUFBYSxvQkFBSSxJQUF1QztBQUFBLElBQ3hELFlBQVksb0JBQUksSUFBcUM7QUFBQSxJQUNyRCxtQkFBK0MsQ0FBQztBQUFBLElBQ2hELGlCQUFpQixvQkFBSSxJQUFzQztBQUFBLElBQzNELFdBQVcsb0JBQUksSUFBcUM7QUFBQSxJQUVwRCxZQUFZO0FBQUEsSUFDWixhQUFhO0FBQUEsSUFFckIsY0FBYztBQUNaLFlBQU0sVUFBVTtBQUFBLElBQ2xCO0FBQUEsSUFFQSxLQUFLLE1BQXVEO0FBQzFELFdBQUssTUFBTSxLQUFLO0FBQ2hCLFdBQUssS0FBSyxLQUFLO0FBQ2YsV0FBSyxZQUFZO0FBQUEsSUFDbkI7QUFBQSxJQUVBLFVBQWdCO0FBQ2QsV0FBSyxLQUFLLE1BQU0sa0JBQWtCLHVDQUF1QztBQUN6RSxXQUFLLEtBQUssWUFBWSxjQUFjLHFDQUFxQztBQUFBLFFBQ3ZFLFlBQVk7QUFBQSxRQUNaLGFBQWE7QUFBQSxNQUNmLENBQUM7QUFDRCxXQUFLLEtBQUssTUFBTSxlQUFlLGdDQUFnQztBQUMvRCxXQUFLLEtBQUssTUFBTSxhQUFhLDhCQUE4QjtBQUMzRCxXQUFLLEtBQUssTUFBTSxTQUFTLDBCQUEwQjtBQUNuRCxXQUFLLEtBQUssTUFBTSxjQUFjLCtCQUErQjtBQUM3RCxXQUFLLEtBQUssTUFBTSxhQUFhLDhCQUE4QjtBQUFBLElBQzdEO0FBQUEsSUFFQSxTQUFlO0FBRWIsV0FBSyxTQUFTLEtBQUssSUFDaEIsV0FBVyxHQUFHLEdBQUcsS0FBSyxNQUFNLE9BQU8sS0FBSyxNQUFNLFFBQVEsZ0JBQWdCLEVBQ3RFLFVBQVUsR0FBRyxDQUFDLEVBQ2QsU0FBUyxDQUFDO0FBRWIsV0FBSyxZQUFZLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxDQUFDO0FBQy9DLFdBQUssYUFBYSxLQUFLLElBQUksU0FBUyxFQUFFLFNBQVMsRUFBRTtBQUNqRCxXQUFLLFdBQVcsS0FBSyxJQUFJLFNBQVMsRUFBRSxTQUFTLEVBQUU7QUFHL0MsWUFBTSxXQUFrRDtBQUFBLFFBQ3RELEVBQUUsS0FBSyxLQUFLLE9BQU8sa0NBQTZCO0FBQUEsUUFDaEQsRUFBRSxLQUFLLEtBQUssT0FBTyxnQ0FBMkI7QUFBQSxRQUM5QyxFQUFFLEtBQUssSUFBSSxPQUFPLHVCQUFrQjtBQUFBLFFBQ3BDLEVBQUUsS0FBSyxJQUFJLE9BQU8scUJBQWdCO0FBQUEsTUFDcEM7QUFDQSxXQUFLLFlBQVksU0FBUztBQUFBLFFBQUksQ0FBQyxNQUM3QixLQUFLLElBQ0YsS0FBSyxHQUFHLEdBQUcsRUFBRSxPQUFPO0FBQUEsVUFDbkIsWUFBWTtBQUFBLFVBQ1osVUFBVTtBQUFBLFVBQ1YsV0FBVztBQUFBLFVBQ1gsT0FBTztBQUFBLFVBQ1AsaUJBQWlCO0FBQUEsVUFDakIsU0FBUyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxRQUN4QixDQUFDLEVBQ0EsVUFBVSxLQUFLLENBQUMsRUFDaEIsU0FBUyxDQUFDLEVBQ1YsUUFBUSxPQUFPLEVBQUUsR0FBRztBQUFBLE1BQ3pCO0FBRUEsV0FBSyxjQUFjO0FBQUEsUUFDakIsS0FBSyxJQUNGLEtBQUssR0FBRyxHQUFHLGFBQWE7QUFBQSxVQUN2QixZQUFZO0FBQUEsVUFDWixVQUFVO0FBQUEsVUFDVixXQUFXO0FBQUEsVUFDWCxPQUFPO0FBQUEsUUFDVCxDQUFDLEVBQ0EsVUFBVSxLQUFLLEdBQUcsRUFDbEIsU0FBUyxJQUFJLEVBQ2IsU0FBUyxDQUFDLEVBQ1YsUUFBUSxXQUFXLEVBQUUsS0FBSyxLQUFLLEtBQUssSUFBSSxDQUFDO0FBQUEsUUFDNUMsS0FBSyxJQUNGLEtBQUssR0FBRyxHQUFHLGlCQUFpQjtBQUFBLFVBQzNCLFlBQVk7QUFBQSxVQUNaLFVBQVU7QUFBQSxVQUNWLFdBQVc7QUFBQSxVQUNYLE9BQU87QUFBQSxVQUNQLE9BQU87QUFBQSxRQUNULENBQUMsRUFDQSxVQUFVLEtBQUssR0FBRyxFQUNsQixTQUFTLElBQUksRUFDYixTQUFTLENBQUMsRUFDVixRQUFRLFdBQVcsRUFBRSxLQUFLLE1BQU0sS0FBSyxFQUFJLENBQUM7QUFBQSxNQUMvQztBQUdBLFdBQUssV0FBVyxNQUFNO0FBQ3RCLFdBQUssVUFBVSxNQUFNO0FBQ3JCLGlCQUFXLE9BQU8sS0FBSyxJQUFJLE1BQU07QUFDL0IsY0FBTSxNQUFNLEtBQUssSUFDZCxPQUFPLEdBQUcsR0FBRyxjQUFjLElBQUksT0FBTyxDQUFDLEVBQ3ZDLFVBQVUsS0FBSyxJQUFJLEVBQ25CLFNBQVMsRUFBRTtBQUNkLGFBQUssV0FBVyxJQUFJLElBQUksSUFBSSxHQUFHO0FBRS9CLGNBQU0sTUFBTSxLQUFLLElBQ2QsS0FBSyxHQUFHLEdBQUcsSUFBSSxNQUFNO0FBQUEsVUFDcEIsWUFBWTtBQUFBLFVBQ1osVUFBVTtBQUFBLFVBQ1YsV0FBVztBQUFBLFVBQ1gsT0FBTztBQUFBLFVBQ1AsaUJBQWlCO0FBQUEsVUFDakIsU0FBUyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxRQUN4QixDQUFDLEVBQ0EsVUFBVSxLQUFLLENBQUMsRUFDaEIsU0FBUyxFQUFFO0FBQ2QsYUFBSyxVQUFVLElBQUksSUFBSSxJQUFJLEdBQUc7QUFBQSxNQUNoQztBQUVBLFdBQUssbUJBQW1CLEtBQUssTUFBTSxPQUFPLEtBQUssTUFBTSxNQUFNO0FBQzNELFdBQUssaUJBQWlCO0FBR3RCLFdBQUssTUFBTSxHQUFHLGVBQWUsQ0FBQyxNQUE0QjtBQUN4RCxjQUFNLE9BQU8sS0FBSyxhQUFhLEVBQUUsR0FBRyxFQUFFLENBQUM7QUFDdkMsY0FBTSxPQUFPLEtBQUssSUFBSTtBQUN0QixZQUFJLE1BQU0sUUFBUSxNQUFNLE9BQU8sTUFBTSxRQUFRLE1BQU0sS0FBSztBQUN0RCxlQUFLLElBQUksY0FBYztBQUN2QixlQUFLLEdBQUcsbUJBQW1CO0FBQUEsUUFDN0I7QUFBQSxNQUNGLENBQUM7QUFFRCxXQUFLLE1BQU0sR0FBRyxlQUFlLENBQUMsTUFBNEI7QUFDeEQsY0FBTSxPQUFPLEtBQUssYUFBYSxFQUFFLEdBQUcsRUFBRSxDQUFDO0FBQ3ZDLFlBQUksTUFBTTtBQUNSLGVBQUssSUFBSSxjQUFjO0FBQ3ZCLGVBQUssSUFBSSxVQUFVLEtBQUssS0FBSyxLQUFLLEdBQUc7QUFDckMsZUFBSyxHQUFHLG1CQUFtQjtBQUFBLFFBQzdCO0FBQUEsTUFDRixDQUFDO0FBRUQsWUFBTSxnQkFBZ0IsTUFBTTtBQUMxQixhQUFLLFlBQVk7QUFBQSxNQUNuQjtBQUNBLFdBQUssSUFBSSxHQUFHLGVBQWUsYUFBYTtBQUV4QyxZQUFNLFdBQVcsQ0FBQyxhQUFrQztBQUNsRCxhQUFLLG1CQUFtQixTQUFTLE9BQU8sU0FBUyxNQUFNO0FBQ3ZELGFBQUssWUFBWTtBQUFBLE1BQ25CO0FBQ0EsV0FBSyxNQUFNLEdBQUcsVUFBVSxRQUFRO0FBRWhDLFdBQUssT0FBTyxLQUFLLFlBQVksTUFBTTtBQUNqQyxhQUFLLElBQUksSUFBSSxlQUFlLGFBQWE7QUFDekMsYUFBSyxNQUFNLElBQUksVUFBVSxRQUFRO0FBQ2pDLGFBQUssZUFBZSxRQUFRLENBQUMsTUFBTSxFQUFFLFFBQVEsQ0FBQztBQUM5QyxhQUFLLGVBQWUsTUFBTTtBQUMxQixhQUFLLFNBQVMsUUFBUSxDQUFDLE1BQU0sRUFBRSxRQUFRLENBQUM7QUFDeEMsYUFBSyxTQUFTLE1BQU07QUFDcEIsYUFBSyxpQkFBaUIsUUFBUSxDQUFDLE1BQU0sRUFBRSxRQUFRLENBQUM7QUFDaEQsYUFBSyxtQkFBbUIsQ0FBQztBQUFBLE1BQzNCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxtQkFBbUIsR0FBVyxHQUFpQjtBQUNyRCxXQUFLLE9BQU8sUUFBUSxHQUFHLENBQUM7QUFHeEIsWUFBTSxnQkFBZ0IsSUFBSTtBQUMxQixZQUFNLGVBQWUsS0FBSztBQUMxQixZQUFNLFVBQVU7QUFDaEIsWUFBTSxXQUFXLGdCQUFnQixNQUFNO0FBQ3ZDLFlBQU0sU0FBUyxlQUFlLEtBQUs7QUFDbkMsWUFBTSxZQUFZLGVBQWUsS0FBSztBQUV0QyxZQUFNLFNBQVMsS0FBSyxJQUFJLEtBQUssSUFBSSxVQUFVLFFBQVE7QUFDbkQsWUFBTSxTQUFTLEtBQUssSUFBSSxLQUFLLElBQUksU0FBUyxTQUFTO0FBRW5ELFlBQU0sV0FBVyxLQUFLLE1BQU0sS0FBSyxJQUFJLFNBQVMsV0FBVyxTQUFTLFNBQVMsQ0FBQztBQUM1RSxZQUFNLFNBQVMsV0FBVztBQUMxQixZQUFNLFNBQVMsV0FBVztBQUMxQixZQUFNLFVBQVUsS0FBSyxNQUFNLFdBQVcsU0FBUyxVQUFVLENBQUM7QUFDMUQsWUFBTSxVQUFVLEtBQUssTUFBTSxVQUFVLFNBQVMsVUFBVSxDQUFDO0FBRXpELFdBQUssU0FBUyxFQUFFLFVBQVUsU0FBUyxTQUFTLFFBQVEsT0FBTztBQUMzRCxXQUFLLHFCQUFxQjtBQUFBLElBQzVCO0FBQUEsSUFFUSxZQUFZLEtBQWEsS0FBdUM7QUFDdEUsYUFBTztBQUFBLFFBQ0wsR0FBRyxLQUFLLE9BQU8sV0FBVyxNQUFNLE9BQU8sS0FBSyxPQUFPO0FBQUEsUUFDbkQsR0FBRyxLQUFLLE9BQU8sV0FBVyxNQUFNLE9BQU8sS0FBSyxPQUFPO0FBQUEsTUFDckQ7QUFBQSxJQUNGO0FBQUEsSUFFUSxhQUFhLElBQVksSUFBaUQ7QUFDaEYsWUFBTSxNQUFNLEtBQUssT0FBTyxLQUFLLEtBQUssT0FBTyxXQUFXLEtBQUssT0FBTyxRQUFRO0FBQ3hFLFlBQU0sTUFBTSxLQUFLLE9BQU8sS0FBSyxLQUFLLE9BQU8sV0FBVyxLQUFLLE9BQU8sUUFBUTtBQUN4RSxVQUFJLE1BQU0sS0FBSyxPQUFPLGFBQWEsTUFBTSxLQUFLLE9BQU8sVUFBVyxRQUFPO0FBQ3ZFLGFBQU8sRUFBRSxLQUFLLElBQUk7QUFBQSxJQUNwQjtBQUFBLElBRVEsdUJBQTZCO0FBQ25DLFlBQU0sRUFBRSxTQUFTLFNBQVMsU0FBUyxJQUFJLEtBQUs7QUFDNUMsaUJBQVcsT0FBTyxLQUFLLFdBQVc7QUFDaEMsY0FBTSxNQUFNLElBQUksUUFBUSxLQUFLO0FBQzdCLFlBQUksWUFBWSxVQUFVLE1BQU0sVUFBVSxVQUFVLENBQUM7QUFDckQsWUFBSSxZQUFZLFdBQVcsS0FBSyxRQUFRLE1BQU07QUFBQSxNQUNoRDtBQUNBLGlCQUFXLE9BQU8sS0FBSyxhQUFhO0FBQ2xDLGNBQU0sTUFBTSxJQUFJLFFBQVEsU0FBUztBQUNqQyxZQUFJLFlBQVksVUFBVSxJQUFJLE1BQU0sVUFBVSxVQUFVLElBQUksTUFBTSxRQUFRO0FBQUEsTUFDNUU7QUFBQSxJQUNGO0FBQUEsSUFFUSxtQkFBeUI7QUFDL0IsV0FBSyxZQUFZO0FBQ2pCLFlBQU0sSUFBSSxLQUFLO0FBQ2YsUUFBRSxNQUFNO0FBRVIsWUFBTSxFQUFFLFNBQVMsU0FBUyxVQUFVLFFBQVEsT0FBTyxJQUFJLEtBQUs7QUFDNUQsWUFBTSxXQUFXLEtBQUssSUFBSTtBQUcxQixRQUFFLFVBQVUsUUFBUSxlQUFlLElBQUk7QUFDdkMsUUFBRSxTQUFTLFVBQVUsR0FBRyxVQUFVLEdBQUcsU0FBUyxJQUFJLFNBQVMsRUFBRTtBQUM3RCxRQUFFLFVBQVUsS0FBSyxRQUFRLEtBQUssQ0FBQztBQUMvQixRQUFFLFdBQVcsVUFBVSxHQUFHLFVBQVUsR0FBRyxTQUFTLEdBQUcsU0FBUyxDQUFDO0FBQzdELFFBQUUsVUFBVSxHQUFHLFFBQVEsT0FBTyxHQUFHO0FBQ2pDLFFBQUUsV0FBVyxVQUFVLEdBQUcsVUFBVSxHQUFHLFNBQVMsR0FBRyxTQUFTLENBQUM7QUFFN0QsWUFBTSxhQUE0QztBQUFBLFFBQ2hELEdBQUcsUUFBUTtBQUFBLFFBQ1gsR0FBRyxRQUFRO0FBQUEsUUFDWCxHQUFHLFFBQVE7QUFBQSxRQUNYLEdBQUcsUUFBUTtBQUFBLE1BQ2I7QUFHQSxlQUFTLElBQUksR0FBRyxJQUFJLFdBQVcsS0FBSztBQUNsQyxpQkFBUyxJQUFJLEdBQUcsSUFBSSxXQUFXLEtBQUs7QUFDbEMsZ0JBQU0sT0FBTyxLQUFLLElBQUksS0FBSyxDQUFDLEVBQUUsQ0FBQztBQUMvQixnQkFBTSxJQUFJLFVBQVUsSUFBSTtBQUN4QixnQkFBTSxJQUFJLFVBQVUsSUFBSTtBQUV4QixjQUFJLEtBQUssWUFBWSxVQUFVLEtBQUssWUFBWSxTQUFTO0FBQ3ZELGNBQUUsVUFBVSxXQUFXLFFBQVEsTUFBTSxRQUFRLE9BQU8sSUFBSTtBQUN4RCxjQUFFLFNBQVMsR0FBRyxHQUFHLFVBQVUsUUFBUTtBQUVuQyxjQUFFLFVBQVUsR0FBRyxXQUFXLFVBQVcsU0FBVSxJQUFJO0FBQ25ELHFCQUFTLEtBQUssR0FBRyxLQUFLLFVBQVUsTUFBTSxJQUFJO0FBQ3hDLGdCQUFFLFVBQVU7QUFDWixnQkFBRSxPQUFPLElBQUksR0FBRyxJQUFJLEVBQUU7QUFDdEIsZ0JBQUUsT0FBTyxJQUFJLFdBQVcsR0FBRyxJQUFJLEVBQUU7QUFDakMsZ0JBQUUsV0FBVztBQUFBLFlBQ2Y7QUFBQSxVQUNGLE9BQU87QUFDTCxjQUFFLFVBQVUsV0FBVyxLQUFLLFNBQVMsR0FBRyxXQUFXLE9BQU8sSUFBSTtBQUM5RCxjQUFFLFNBQVMsR0FBRyxHQUFHLFVBQVUsUUFBUTtBQUFBLFVBQ3JDO0FBR0EsWUFBRSxVQUFVLEdBQUcsUUFBUSxLQUFLLElBQUk7QUFDaEMsWUFBRSxXQUFXLEdBQUcsR0FBRyxVQUFVLFFBQVE7QUFHckMsY0FBSSxLQUFLLGNBQWM7QUFDckIsY0FBRSxVQUFVLEdBQUcsUUFBUSxLQUFLLEdBQUc7QUFDL0IsY0FBRSxVQUFVO0FBQ1osY0FBRSxPQUFPLElBQUksR0FBRyxDQUFDO0FBQ2pCLGNBQUUsT0FBTyxJQUFJLEdBQUcsSUFBSSxRQUFRO0FBQzVCLGNBQUUsV0FBVztBQUdiLGNBQUUsVUFBVSxLQUFLLFFBQVEsV0FBVyxJQUFJO0FBQ3hDLHFCQUFTLEtBQUssR0FBRyxLQUFLLFVBQVUsTUFBTSxJQUFJO0FBQ3hDLGdCQUFFLFVBQVU7QUFDWixnQkFBRSxPQUFPLElBQUksR0FBRyxJQUFJLEVBQUU7QUFDdEIsZ0JBQUUsT0FBTyxJQUFJLEdBQUcsSUFBSSxFQUFFO0FBQ3RCLGdCQUFFLFdBQVc7QUFBQSxZQUNmO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBR0EsZUFBUyxJQUFJLEdBQUcsSUFBSSxXQUFXLEtBQUs7QUFDbEMsaUJBQVMsSUFBSSxHQUFHLElBQUksV0FBVyxLQUFLO0FBQ2xDLGdCQUFNLE9BQU8sS0FBSyxJQUFJLEtBQUssQ0FBQyxFQUFFLENBQUM7QUFDL0IsY0FBSSxDQUFDLEtBQUssWUFBYTtBQUN2QixnQkFBTSxLQUFLLFdBQVcsSUFBSSxPQUFPO0FBQ2pDLGdCQUFNLEtBQUssV0FBVyxJQUFJLE9BQU87QUFDakMsZ0JBQU0sWUFBWTtBQUFBLFlBQ2hCLENBQUMsR0FBRyxDQUFDO0FBQUEsWUFDTCxDQUFDLElBQUksQ0FBQztBQUFBLFlBQ04sQ0FBQyxHQUFHLENBQUM7QUFBQSxZQUNMLENBQUMsR0FBRyxFQUFFO0FBQUEsVUFDUjtBQUNBLFlBQUUsVUFBVSxLQUFLLElBQUksR0FBRyxXQUFXLElBQUksR0FBRyxRQUFRLFVBQVUsR0FBRztBQUMvRCxxQkFBVyxDQUFDLElBQUksRUFBRSxLQUFLLFdBQVc7QUFDaEMsa0JBQU0sS0FBSyxJQUFJO0FBQ2Ysa0JBQU0sS0FBSyxJQUFJO0FBQ2YsZ0JBQUksTUFBTSxLQUFLLEtBQUssYUFBYSxNQUFNLEtBQUssS0FBSyxXQUFXO0FBQzFELG9CQUFNLEtBQUssS0FBSyxJQUFJLEtBQUssRUFBRSxFQUFFLEVBQUU7QUFDL0Isa0JBQUksR0FBRyxlQUFlLEdBQUcsVUFBVSxNQUFNO0FBQ3ZDLGtCQUFFLFVBQVU7QUFDWixrQkFBRSxPQUFPLElBQUksRUFBRTtBQUNmLGtCQUFFLE9BQU8sS0FBSyxLQUFLLFdBQVcsS0FBSyxLQUFLLEtBQUssV0FBVyxHQUFHO0FBQzNELGtCQUFFLFdBQVc7QUFBQSxjQUNmO0FBQUEsWUFDRjtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUdBLGVBQVMsSUFBSSxHQUFHLElBQUksV0FBVyxLQUFLO0FBQ2xDLGlCQUFTLElBQUksR0FBRyxJQUFJLFdBQVcsS0FBSztBQUNsQyxnQkFBTSxPQUFPLEtBQUssSUFBSSxLQUFLLENBQUMsRUFBRSxDQUFDO0FBQy9CLGNBQUksQ0FBQyxLQUFLLFlBQVksQ0FBQyxLQUFLLFFBQVM7QUFDckMsZ0JBQU0sS0FBSyxXQUFXLElBQUksT0FBTztBQUNqQyxnQkFBTSxLQUFLLFdBQVcsSUFBSSxPQUFPO0FBQ2pDLGdCQUFNLFNBQVMsS0FBSyxJQUFJLElBQUksV0FBVyxJQUFJO0FBRTNDLGdCQUFNLFVBQVUsQ0FBQyxJQUFZLE9BQWU7QUFDMUMsa0JBQU0sS0FBSyxJQUFJO0FBQ2Ysa0JBQU0sS0FBSyxJQUFJO0FBQ2YsZ0JBQUksS0FBSyxLQUFLLE1BQU0sYUFBYSxLQUFLLEtBQUssTUFBTSxVQUFXLFFBQU87QUFDbkUsa0JBQU0sS0FBSyxLQUFLLElBQUksS0FBSyxFQUFFLEVBQUUsRUFBRTtBQUMvQixtQkFBTyxHQUFHLFlBQVksR0FBRyxXQUFXLEdBQUcsVUFBVSxRQUFRLEdBQUcsWUFBWTtBQUFBLFVBQzFFO0FBR0EsWUFBRSxVQUFVLFFBQVEsS0FBSyxJQUFJO0FBQzdCLFlBQUUsU0FBUyxLQUFLLFNBQVMsSUFBSSxHQUFHLEtBQUssU0FBUyxJQUFJLEdBQUcsU0FBUyxHQUFHLFNBQVMsQ0FBQztBQUMzRSxjQUFJLFFBQVEsR0FBRyxDQUFDLEVBQUcsR0FBRSxTQUFTLElBQUksS0FBSyxTQUFTLElBQUksR0FBRyxXQUFXLEdBQUcsU0FBUyxDQUFDO0FBQy9FLGNBQUksUUFBUSxJQUFJLENBQUMsRUFBRyxHQUFFLFNBQVMsS0FBSyxXQUFXLEdBQUcsS0FBSyxTQUFTLElBQUksR0FBRyxXQUFXLEdBQUcsU0FBUyxDQUFDO0FBQy9GLGNBQUksUUFBUSxHQUFHLENBQUMsRUFBRyxHQUFFLFNBQVMsS0FBSyxTQUFTLElBQUksR0FBRyxJQUFJLFNBQVMsR0FBRyxXQUFXLENBQUM7QUFDL0UsY0FBSSxRQUFRLEdBQUcsRUFBRSxFQUFHLEdBQUUsU0FBUyxLQUFLLFNBQVMsSUFBSSxHQUFHLEtBQUssV0FBVyxHQUFHLFNBQVMsR0FBRyxXQUFXLENBQUM7QUFHL0YsWUFBRSxVQUFVLFdBQVcsUUFBUSxNQUFNLFFBQVEsWUFBWSxDQUFDO0FBQzFELFlBQUUsU0FBUyxLQUFLLFNBQVMsR0FBRyxLQUFLLFNBQVMsR0FBRyxRQUFRLE1BQU07QUFDM0QsY0FBSSxRQUFRLEdBQUcsQ0FBQyxFQUFHLEdBQUUsU0FBUyxJQUFJLEtBQUssU0FBUyxHQUFHLFdBQVcsR0FBRyxNQUFNO0FBQ3ZFLGNBQUksUUFBUSxJQUFJLENBQUMsRUFBRyxHQUFFLFNBQVMsS0FBSyxXQUFXLEdBQUcsS0FBSyxTQUFTLEdBQUcsV0FBVyxHQUFHLE1BQU07QUFDdkYsY0FBSSxRQUFRLEdBQUcsQ0FBQyxFQUFHLEdBQUUsU0FBUyxLQUFLLFNBQVMsR0FBRyxJQUFJLFFBQVEsV0FBVyxDQUFDO0FBQ3ZFLGNBQUksUUFBUSxHQUFHLEVBQUUsRUFBRyxHQUFFLFNBQVMsS0FBSyxTQUFTLEdBQUcsS0FBSyxXQUFXLEdBQUcsUUFBUSxXQUFXLENBQUM7QUFHdkYsY0FBSSxLQUFLLGdCQUFnQixDQUFDLEtBQUssU0FBUztBQUN0QyxjQUFFLFVBQVUsR0FBRyxRQUFRLFNBQVMsSUFBSTtBQUNwQyxjQUFFO0FBQUEsY0FDQSxVQUFVLElBQUksV0FBVztBQUFBLGNBQ3pCLFVBQVUsSUFBSSxXQUFXO0FBQUEsY0FDekIsV0FBVztBQUFBLGNBQ1gsV0FBVztBQUFBLFlBQ2I7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFHQSxlQUFTLElBQUksR0FBRyxJQUFJLFdBQVcsS0FBSztBQUNsQyxpQkFBUyxJQUFJLEdBQUcsSUFBSSxXQUFXLEtBQUs7QUFDbEMsZ0JBQU0sT0FBTyxLQUFLLElBQUksS0FBSyxDQUFDLEVBQUUsQ0FBQztBQUMvQixjQUFJLENBQUMsS0FBSyxRQUFTO0FBQ25CLGdCQUFNLEtBQUssV0FBVyxJQUFJLE9BQU87QUFDakMsZ0JBQU0sS0FBSyxXQUFXLElBQUksT0FBTztBQUNqQyxnQkFBTSxTQUFTLFdBQVc7QUFFMUIsWUFBRSxVQUFVLEtBQUssUUFBUSxLQUFLLElBQUk7QUFDbEMsWUFBRSxVQUFVO0FBQ1osWUFBRSxPQUFPLEtBQUssV0FBVyxLQUFLLEtBQUssU0FBUyxDQUFDO0FBQzdDLFlBQUUsT0FBTyxLQUFLLFdBQVcsS0FBSyxLQUFLLFNBQVMsQ0FBQztBQUM3QyxZQUFFLE9BQU8sS0FBSyxXQUFXLEtBQUssS0FBSyxTQUFTLENBQUM7QUFDN0MsWUFBRSxPQUFPLEtBQUssV0FBVyxLQUFLLEtBQUssU0FBUyxDQUFDO0FBQzdDLFlBQUUsV0FBVztBQUdiLFlBQUUsVUFBVSxLQUFLLFFBQVEsTUFBTSxHQUFHO0FBQ2xDLG1CQUFTLEtBQUssQ0FBQyxXQUFXLE1BQU0sTUFBTSxXQUFXLE1BQU0sTUFBTSxHQUFHO0FBQzlELGNBQUUsVUFBVTtBQUNaLGNBQUUsT0FBTyxLQUFLLElBQUksS0FBSyxTQUFTLENBQUM7QUFDakMsY0FBRSxPQUFPLEtBQUssSUFBSSxLQUFLLFNBQVMsQ0FBQztBQUNqQyxjQUFFLFdBQVc7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFHQSxXQUFLLGlCQUFpQixRQUFRLENBQUMsTUFBTSxFQUFFLFFBQVEsQ0FBQztBQUNoRCxXQUFLLG1CQUFtQixDQUFDO0FBRXpCLGlCQUFXLE9BQU8sS0FBSyxJQUFJLE1BQU07QUFDL0IsY0FBTSxNQUFNLEtBQUssWUFBWSxJQUFJLEtBQUssSUFBSSxHQUFHO0FBQzdDLGNBQU0sTUFBTSxLQUFLLFdBQVcsSUFBSSxJQUFJLEVBQUU7QUFDdEMsWUFBSSxLQUFLO0FBQ1AsY0FBSSxTQUFTLElBQUksT0FBTyxDQUFDO0FBQ3pCLGNBQUksWUFBWSxJQUFJLEdBQUcsSUFBSSxDQUFDO0FBRTVCLGdCQUFNLFdBQVcsSUFBSSxTQUFTLElBQUksT0FBTyxJQUFJLFNBQVMsSUFBSSxPQUFPO0FBQ2pFLGdCQUFNLFdBQVcsV0FBVztBQUM1QixjQUFJLFNBQVMsV0FBVyxHQUFHO0FBQUEsUUFDN0I7QUFFQSxjQUFNLE1BQU0sS0FBSyxVQUFVLElBQUksSUFBSSxFQUFFO0FBQ3JDLFlBQUksS0FBSztBQUNQLGdCQUFNLFFBQVEsU0FBSSxPQUFPLElBQUksSUFBSTtBQUNqQyxnQkFBTSxNQUFNLElBQUksU0FBUyxhQUFhLFdBQVcsSUFBSSxJQUFJLFlBQVk7QUFDckUsY0FBSSxRQUFRLEdBQUcsSUFBSSxJQUFJLElBQUksS0FBSztBQUFBLEVBQUssR0FBRyxFQUFFO0FBQzFDLGNBQUksWUFBWSxJQUFJLEdBQUcsSUFBSSxJQUFJLFdBQVcsSUFBSTtBQUM5QyxjQUFJLFlBQVksV0FBVyxLQUFLLFFBQVEsTUFBTTtBQUFBLFFBQ2hEO0FBR0EsaUJBQVMsSUFBSSxHQUFHLElBQUksSUFBSSxZQUFZLEtBQUs7QUFDdkMsZ0JBQU0sS0FBSyxJQUFJLEtBQUssSUFBSSxRQUFRLFdBQVc7QUFDM0MsZ0JBQU0sS0FBSyxJQUFJLElBQUksV0FBVztBQUM5QixnQkFBTSxLQUFLLEtBQUssSUFDYixNQUFNLElBQUksSUFBSSxXQUFXLEVBQ3pCLFVBQVUsS0FBSyxHQUFHLEVBQ2xCLFNBQVUsV0FBVyxPQUFRLEdBQUcsRUFDaEMsU0FBUyxFQUFFO0FBQ2QsZUFBSyxpQkFBaUIsS0FBSyxFQUFFO0FBQUEsUUFDL0I7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRUEsT0FBTyxPQUFlLE9BQXFCO0FBQ3pDLFlBQU0sS0FBSyxRQUFRO0FBQ25CLFdBQUssY0FBYztBQUNuQixXQUFLLElBQUksS0FBSyxFQUFFO0FBRWhCLFVBQUksS0FBSyxXQUFXO0FBQ2xCLGFBQUssaUJBQWlCO0FBQUEsTUFDeEI7QUFFQSxXQUFLLHNCQUFzQjtBQUMzQixXQUFLLG1CQUFtQjtBQUN4QixXQUFLLGFBQWE7QUFDbEIsV0FBSyxpQkFBaUI7QUFBQSxJQUN4QjtBQUFBLElBRVEsd0JBQThCO0FBQ3BDLFlBQU0sSUFBSSxLQUFLO0FBQ2YsUUFBRSxNQUFNO0FBQ1IsWUFBTSxFQUFFLFNBQVMsU0FBUyxTQUFTLElBQUksS0FBSztBQUc1QyxlQUFTLElBQUksR0FBRyxJQUFJLFdBQVcsS0FBSztBQUNsQyxpQkFBUyxJQUFJLEdBQUcsSUFBSSxXQUFXLEtBQUs7QUFDbEMsZ0JBQU0sT0FBTyxLQUFLLElBQUksS0FBSyxDQUFDLEVBQUUsQ0FBQztBQUMvQixjQUFJLENBQUMsS0FBSyxRQUFTO0FBQ25CLGdCQUFNLEtBQUssV0FBVyxJQUFJLE9BQU87QUFDakMsZ0JBQU0sS0FBSyxXQUFXLElBQUksT0FBTztBQUNqQyxnQkFBTSxRQUFRLFdBQVc7QUFDekIsZ0JBQU0sUUFBUSxXQUFXO0FBR3pCLFlBQUUsVUFBVSxLQUFLLGNBQWMsUUFBUSxVQUFVLFFBQVEsTUFBTSxDQUFDO0FBQ2hFLFlBQUUsU0FBUyxLQUFLLFFBQVEsR0FBRyxLQUFLLFFBQVEsR0FBRyxPQUFPLENBQUM7QUFDbkQsWUFBRSxTQUFTLEtBQUssUUFBUSxHQUFHLEtBQUssUUFBUSxJQUFJLEdBQUcsT0FBTyxDQUFDO0FBQ3ZELFlBQUUsVUFBVSxLQUFLLFFBQVEsS0FBSyxDQUFDO0FBQy9CLFlBQUUsV0FBVyxLQUFLLFFBQVEsR0FBRyxLQUFLLFFBQVEsR0FBRyxPQUFPLEtBQUs7QUFHekQsZ0JBQU0sWUFBWSxLQUFLLGVBQWU7QUFDdEMsZ0JBQU0sVUFBVSxRQUFRO0FBQ3hCLGdCQUFNLEtBQUs7QUFDWCxZQUFFLFVBQVUsR0FBRyxRQUFRLFdBQVcsQ0FBQztBQUVuQyxZQUFFLFVBQVU7QUFDWixZQUFFLE9BQU8sSUFBSSxLQUFLLFFBQVEsSUFBSSxDQUFDO0FBQy9CLFlBQUUsT0FBTyxLQUFLLEtBQUssSUFBSSxTQUFTLElBQUksU0FBUyxLQUFLLFFBQVEsSUFBSSxJQUFJLEtBQUssSUFBSSxTQUFTLElBQUksT0FBTztBQUMvRixZQUFFLFdBQVc7QUFFYixZQUFFLFVBQVU7QUFDWixZQUFFLE9BQU8sSUFBSSxLQUFLLFFBQVEsSUFBSSxDQUFDO0FBQy9CLFlBQUUsT0FBTyxLQUFLLEtBQUssSUFBSSxTQUFTLElBQUksU0FBUyxLQUFLLFFBQVEsSUFBSSxJQUFJLEtBQUssSUFBSSxTQUFTLElBQUksT0FBTztBQUMvRixZQUFFLFdBQVc7QUFHYixjQUFJLEtBQUssYUFBYTtBQUNwQixrQkFBTSxRQUFRLE1BQU0sTUFBTSxLQUFLLElBQUksS0FBSyxhQUFhLENBQUM7QUFDdEQsY0FBRSxVQUFVLEdBQUcsUUFBUSxTQUFTLE9BQU8sUUFBUSxJQUFJO0FBQ25ELGNBQUUsYUFBYSxJQUFJLElBQUksWUFBWSxPQUFPLFFBQVEsSUFBSTtBQUFBLFVBQ3hEO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFHQSxpQkFBVyxRQUFRLEtBQUssSUFBSSxZQUFZO0FBQ3RDLGNBQU0sT0FBTyxLQUFLLElBQUksS0FBSyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sS0FBSyxTQUFTO0FBQzlELGNBQU0sS0FBSyxLQUFLLElBQUksS0FBSyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sS0FBSyxPQUFPO0FBQzFELFlBQUksQ0FBQyxRQUFRLENBQUMsR0FBSTtBQUNsQixjQUFNLEtBQUssS0FBSyxZQUFZLEtBQUssS0FBSyxLQUFLLEdBQUc7QUFDOUMsY0FBTSxLQUFLLEtBQUssWUFBWSxHQUFHLEtBQUssR0FBRyxHQUFHO0FBQzFDLGNBQU0sT0FBTyxDQUFDLFdBQVc7QUFHekIsVUFBRSxVQUFVLEtBQUssUUFBUSxXQUFXLElBQUk7QUFDeEMsVUFBRSxVQUFVO0FBQ1osVUFBRSxPQUFPLEdBQUcsR0FBRyxHQUFHLElBQUksSUFBSTtBQUMxQixVQUFFLE9BQU8sR0FBRyxHQUFHLEdBQUcsSUFBSSxJQUFJO0FBQzFCLFVBQUUsV0FBVztBQUdiLFVBQUUsVUFBVSxHQUFHLFFBQVEsS0FBSyxHQUFHO0FBQy9CLFVBQUUsVUFBVTtBQUNaLFVBQUUsT0FBTyxHQUFHLEdBQUcsR0FBRyxJQUFJLE9BQU8sQ0FBQztBQUM5QixVQUFFLE9BQU8sR0FBRyxHQUFHLEdBQUcsSUFBSSxPQUFPLENBQUM7QUFDOUIsVUFBRSxPQUFPLEdBQUcsR0FBRyxHQUFHLElBQUksT0FBTyxDQUFDO0FBQzlCLFVBQUUsT0FBTyxHQUFHLEdBQUcsR0FBRyxJQUFJLE9BQU8sQ0FBQztBQUM5QixVQUFFLFdBQVc7QUFHYixZQUFJLEtBQUssWUFBWSxHQUFHO0FBQ3RCLGdCQUFNLEtBQUssY0FBQUEsUUFBTyxLQUFLLE9BQU8sR0FBRyxHQUFHLEdBQUcsR0FBRyxLQUFLLFdBQVc7QUFDMUQsZ0JBQU0sS0FBSyxjQUFBQSxRQUFPLEtBQUssT0FBTyxHQUFHLElBQUksTUFBTSxHQUFHLElBQUksTUFBTSxLQUFLLFdBQVc7QUFDeEUsWUFBRSxVQUFVLFVBQVUsQ0FBQztBQUN2QixZQUFFLFdBQVcsSUFBSSxJQUFJLEdBQUc7QUFDeEIsWUFBRSxVQUFVLEtBQUssUUFBUSxPQUFPLEdBQUc7QUFDbkMsWUFBRSxhQUFhLElBQUksSUFBSSxHQUFHO0FBQUEsUUFDNUI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEscUJBQTJCO0FBQ2pDLFlBQU0sSUFBSSxLQUFLO0FBQ2YsUUFBRSxNQUFNO0FBQ1IsWUFBTSxRQUFRLEtBQUssSUFBSTtBQUN2QixVQUFJLENBQUMsU0FBUyxLQUFLLElBQUksV0FBVyxVQUFXO0FBRTdDLFlBQU0sRUFBRSxTQUFTLFNBQVMsU0FBUyxJQUFJLEtBQUs7QUFDNUMsWUFBTSxJQUFJLFVBQVUsTUFBTSxNQUFNO0FBQ2hDLFlBQU0sSUFBSSxVQUFVLE1BQU0sTUFBTTtBQUNoQyxZQUFNLE9BQU8sS0FBSyxJQUFJLEtBQUssTUFBTSxHQUFHLEVBQUUsTUFBTSxHQUFHO0FBQy9DLFlBQU0sT0FBTyxLQUFLLElBQUk7QUFFdEIsVUFBSSxRQUFRO0FBQ1osVUFBSSxTQUFTLFFBQVMsU0FBUSxLQUFLLFlBQVksVUFBVSxLQUFLLFVBQVUsUUFBUSxDQUFDLEtBQUssWUFBWSxDQUFDLEtBQUs7QUFDeEcsVUFBSSxTQUFTLE9BQVEsU0FBUSxLQUFLLFlBQVksVUFBVSxLQUFLLFVBQVUsUUFBUSxLQUFLLGdCQUFnQixDQUFDLEtBQUs7QUFDMUcsVUFBSSxTQUFTLFlBQWEsU0FBUSxLQUFLLFlBQVksVUFBVSxLQUFLLFlBQVk7QUFDOUUsVUFBSSxTQUFTLE9BQVEsU0FBUSxLQUFLLElBQUksZ0JBQWdCLEtBQUssWUFBWSxVQUFVLEtBQUssVUFBVSxRQUFRLENBQUMsS0FBSztBQUM5RyxVQUFJLEtBQUssV0FBVyxLQUFLLFlBQWEsU0FBUTtBQUU5QyxZQUFNLGNBQWMsUUFBUSxRQUFRLFFBQVEsUUFBUTtBQUNwRCxRQUFFLFVBQVUsYUFBYSxJQUFJO0FBQzdCLFFBQUUsU0FBUyxJQUFJLEdBQUcsSUFBSSxHQUFHLFdBQVcsR0FBRyxXQUFXLENBQUM7QUFDbkQsUUFBRSxVQUFVLEtBQUssYUFBYSxJQUFJO0FBQ2xDLFFBQUUsV0FBVyxJQUFJLEdBQUcsSUFBSSxHQUFHLFdBQVcsR0FBRyxXQUFXLENBQUM7QUFHckQsVUFBSSxTQUFTLFFBQVE7QUFDbkIsVUFBRSxVQUFVLEtBQUssUUFBUSxPQUFPLElBQUk7QUFDcEMsaUJBQVMsSUFBSSxHQUFHLElBQUksV0FBVyxLQUFLO0FBQ2xDLG1CQUFTLElBQUksR0FBRyxJQUFJLFdBQVcsS0FBSztBQUNsQyxrQkFBTSxJQUFJLEtBQUssSUFBSSxLQUFLLENBQUMsRUFBRSxDQUFDO0FBQzVCLGdCQUFJLEVBQUUsZ0JBQWdCLENBQUMsRUFBRSxXQUFXLEVBQUUsVUFBVSxNQUFNO0FBQ3BELGdCQUFFLFdBQVcsVUFBVSxJQUFJLFdBQVcsR0FBRyxVQUFVLElBQUksV0FBVyxHQUFHLFdBQVcsR0FBRyxXQUFXLENBQUM7QUFBQSxZQUNqRztBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGVBQXFCO0FBQzNCLFlBQU0sRUFBRSxTQUFTLElBQUksS0FBSztBQUMxQixZQUFNLFlBQVksb0JBQUksSUFBWTtBQUVsQyxZQUFNLGlCQUFnRDtBQUFBLFFBQ3BELE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLFdBQVc7QUFBQSxRQUNYLE1BQU07QUFBQSxNQUNSO0FBRUEsaUJBQVcsS0FBSyxLQUFLLElBQUksVUFBVTtBQUNqQyxrQkFBVSxJQUFJLEVBQUUsRUFBRTtBQUNsQixjQUFNLE1BQU0sS0FBSyxZQUFZLEVBQUUsR0FBRyxFQUFFLENBQUM7QUFDckMsY0FBTSxNQUFNLGVBQWUsRUFBRSxJQUFJO0FBQ2pDLFlBQUksTUFBTSxLQUFLLGVBQWUsSUFBSSxFQUFFLEVBQUU7QUFDdEMsWUFBSSxDQUFDLEtBQUs7QUFDUixnQkFBTSxLQUFLLElBQUksTUFBTSxJQUFJLEdBQUcsSUFBSSxHQUFHLEdBQUcsRUFBRSxVQUFVLEtBQUssR0FBRyxFQUFFLFNBQVMsRUFBRTtBQUN2RSxlQUFLLGVBQWUsSUFBSSxFQUFFLElBQUksR0FBRztBQUFBLFFBQ25DLFdBQVcsSUFBSSxRQUFRLFFBQVEsS0FBSztBQUNsQyxjQUFJLFdBQVcsR0FBRztBQUFBLFFBQ3BCO0FBRUEsWUFBSSxZQUFZLElBQUksR0FBRyxJQUFJLENBQUM7QUFDNUIsWUFBSSxZQUFZLEVBQUUsS0FBSztBQUN2QixjQUFNLFdBQVcsRUFBRSxTQUFTLGNBQWMsV0FBVyxPQUFPLFdBQVc7QUFDdkUsWUFBSSxTQUFTLFdBQVcsR0FBRztBQUMzQixZQUFJLFNBQVMsRUFBRSxTQUFTLE9BQU8sQ0FBQztBQUFBLE1BQ2xDO0FBR0EsaUJBQVcsQ0FBQyxJQUFJLEdBQUcsS0FBSyxLQUFLLGVBQWUsUUFBUSxHQUFHO0FBQ3JELFlBQUksQ0FBQyxVQUFVLElBQUksRUFBRSxHQUFHO0FBQ3RCLGNBQUksUUFBUTtBQUNaLGVBQUssZUFBZSxPQUFPLEVBQUU7QUFBQSxRQUMvQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxtQkFBeUI7QUFDL0IsWUFBTSxZQUFZLG9CQUFJLElBQVk7QUFDbEMsaUJBQVcsS0FBSyxLQUFLLElBQUksTUFBTTtBQUM3QixrQkFBVSxJQUFJLEVBQUUsRUFBRTtBQUNsQixjQUFNLE1BQU0sS0FBSyxZQUFZLEVBQUUsS0FBSyxFQUFFLEdBQUc7QUFDekMsY0FBTSxPQUFRLEVBQUUsTUFBTSxFQUFFLFdBQVk7QUFDcEMsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLElBQUksRUFBRSxNQUFNLEVBQUUsUUFBUTtBQUNoRCxZQUFJLE1BQU0sS0FBSyxTQUFTLElBQUksRUFBRSxFQUFFO0FBQ2hDLFlBQUksQ0FBQyxLQUFLO0FBQ1IsZ0JBQU0sS0FBSyxJQUNSLEtBQUssSUFBSSxHQUFHLElBQUksSUFBSSxJQUFJLEVBQUUsTUFBTTtBQUFBLFlBQy9CLFlBQVk7QUFBQSxZQUNaLFVBQVU7QUFBQSxZQUNWLFdBQVc7QUFBQSxZQUNYLE9BQU8sRUFBRTtBQUFBLFlBQ1QsaUJBQWlCO0FBQUEsWUFDakIsU0FBUyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxVQUN4QixDQUFDLEVBQ0EsVUFBVSxLQUFLLEdBQUcsRUFDbEIsU0FBUyxFQUFFO0FBQ2QsZUFBSyxTQUFTLElBQUksRUFBRSxJQUFJLEdBQUc7QUFBQSxRQUM3QjtBQUNBLFlBQUksWUFBWSxJQUFJLEdBQUcsSUFBSSxJQUFJLEtBQUssSUFBSTtBQUN4QyxZQUFJLFNBQVMsS0FBSztBQUFBLE1BQ3BCO0FBRUEsaUJBQVcsQ0FBQyxJQUFJLEdBQUcsS0FBSyxLQUFLLFNBQVMsUUFBUSxHQUFHO0FBQy9DLFlBQUksQ0FBQyxVQUFVLElBQUksRUFBRSxHQUFHO0FBQ3RCLGNBQUksUUFBUTtBQUNaLGVBQUssU0FBUyxPQUFPLEVBQUU7QUFBQSxRQUN6QjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FUcnBCQSxXQUFTLCtCQUErQixNQUF5QjtBQUMvRCxVQUFNLFFBQVMsS0FBSyxVQUE0RTtBQUNoRyxVQUFNLFlBQVksT0FBTyxVQUFVLHFCQUFxQjtBQUN4RCxVQUFNLFdBQVcsT0FBTyxVQUFVLG9CQUFvQjtBQUN0RCxRQUFJLENBQUMsYUFBYSxDQUFDLFlBQVksU0FBUyxpQkFBa0I7QUFDMUQsYUFBUyxtQkFBbUI7QUFDNUIsVUFBTSxVQUFVLFNBQVM7QUFDekIsYUFBUyxNQUFNLFNBQXFCLEtBQVUsSUFBUyxJQUFTO0FBQzlELGNBQVEsS0FBSyxNQUFNLEtBQUssSUFBSSxFQUFFO0FBQzlCLFlBQU0sSUFBSSxLQUFLO0FBQ2YsWUFBTSxRQUFRLEdBQUcsUUFBUTtBQUN6QixZQUFNLFdBQ0osQ0FBQyxHQUFHLGFBQ0osT0FBTyxVQUFVLGVBQUFDLFFBQU8sU0FBUyxTQUFTLFVBQzFDLE9BQU8sVUFBVSxlQUFBQSxRQUFPLFNBQVMsU0FBUyxVQUMxQyxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU87QUFDWCxnQkFBVSxlQUFlLFlBQVksQ0FBQztBQUN0QyxVQUFJLFVBQVU7QUFDWixjQUFNLElBQUksS0FBSyxTQUFTO0FBQ3hCLFVBQUUsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO0FBQ2QsVUFBRSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUM7QUFDZCxVQUFFLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztBQUNkLFVBQUUsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO0FBQUEsTUFDaEI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLGlCQUFlLE9BQXNCO0FBQ25DLFFBQUksU0FBUyxTQUFTLFNBQVMsTUFBTSxPQUFPO0FBQzFDLFlBQU0sU0FBUyxNQUFNO0FBQUEsSUFDdkI7QUFFQSxVQUFNLE1BQU0sSUFBSSxlQUFlO0FBQy9CLFVBQU0sS0FBSyxJQUFJLGFBQWEsR0FBRztBQUMvQixPQUFHLE9BQU8sSUFBSSxZQUFZLENBQUM7QUFFM0IsVUFBTSxTQUF1QztBQUFBLE1BQzNDLE1BQU0sZUFBQUEsUUFBTztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsT0FBTyxPQUFPO0FBQUEsTUFDZCxRQUFRLE9BQU87QUFBQSxNQUNmLGlCQUFpQjtBQUFBLE1BQ2pCLE9BQU87QUFBQSxRQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsUUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUMzQjtBQUFBLE1BQ0EsUUFBUTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxXQUFXO0FBQUEsUUFDVCxVQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsT0FBTyxDQUFDLFFBQVE7QUFBQSxJQUNsQjtBQUVBLFVBQU0sT0FBTyxJQUFJLGVBQUFBLFFBQU8sS0FBSyxNQUFNO0FBQ25DLFNBQUssTUFBTSxNQUFNLFlBQVksRUFBRSxLQUFLLEdBQUcsQ0FBQztBQUd4QyxTQUFLLFFBQVEsaUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDdkQsUUFBRSxlQUFlO0FBQUEsSUFDbkIsQ0FBQztBQUdELFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsY0FBTSxPQUFPLElBQUksWUFBWTtBQUM3QixlQUFPO0FBQUEsVUFDTCxHQUFHO0FBQUEsVUFDSCxPQUFPO0FBQUEsVUFDUCxRQUFRO0FBQUEsWUFDTixNQUFNLElBQUk7QUFBQSxZQUNWLFVBQVUsSUFBSTtBQUFBLFVBQ2hCO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxTQUFTLElBQUk7QUFDbkIsWUFBSSxNQUFNLEtBQUssSUFBSSxHQUFHLE9BQU87QUFDN0IsZUFBTyxNQUFNLEdBQUc7QUFDZCxnQkFBTSxLQUFLLEtBQUssSUFBSSxRQUFRLEdBQUc7QUFDL0IsY0FBSSxLQUFLLEVBQUU7QUFDWCxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxXQUFHLE9BQU8sSUFBSSxZQUFZLENBQUM7QUFBQSxNQUM3QjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksU0FBUztBQUNiLFdBQUcsT0FBTyxJQUFJLFlBQVksQ0FBQztBQUFBLE1BQzdCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxTQUFTO0FBQ2IsV0FBRyxPQUFPLElBQUksWUFBWSxDQUFDO0FBQUEsTUFDN0I7QUFBQSxNQUNBLFlBQVk7QUFDVixZQUFJLFVBQVU7QUFDZCxXQUFHLE9BQU8sSUFBSSxZQUFZLENBQUM7QUFBQSxNQUM3QjtBQUFBLE1BQ0EsV0FBVyxNQUFjO0FBQ3ZCLFlBQUksUUFBUSxJQUFJO0FBQ2hCLFdBQUcsT0FBTyxJQUFJLFlBQVksQ0FBQztBQUFBLE1BQzdCO0FBQUEsTUFDQSxVQUFVLEtBQWEsS0FBYTtBQUNsQyxlQUFPLElBQUksVUFBVSxLQUFLLEdBQUc7QUFBQSxNQUMvQjtBQUFBLE1BQ0Esb0JBQW9CO0FBQ2xCLGVBQU8sSUFBSSxrQkFBa0I7QUFBQSxNQUMvQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
