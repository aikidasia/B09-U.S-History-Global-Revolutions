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

  // ../tmp/pf-build-phaser-shim-3vgrZQ/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-3vgrZQ/phaser-global-shim.cjs"(exports, module) {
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
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
  }

  // src/data.ts
  var START_YEAR = 1961;
  var START_MONTH_0_INDEXED = 4;
  var DEADLINE_MONTH_INDEX = 103;
  var MAX_RD_LEVEL = 5;
  var RD_LEVEL_COST = 40;
  var PILLAR_INFO = {
    heatShields: {
      name: "Heat Shields",
      short: "HEAT",
      role: "Ablative re-entry survival & thermal protection"
    },
    guidance: {
      name: "Guidance Computers",
      short: "GUID",
      role: "Orbital navigation, docking & lunar landing accuracy"
    },
    safety: {
      name: "Crew Safety Reviews",
      short: "SAFE",
      role: "Catches design flaws & cuts setback risk"
    }
  };
  var MISSIONS = [
    {
      id: "mercury-3",
      index: 0,
      name: "Mercury-Redstone 3",
      phase: "MERCURY",
      subtitle: "Suborbital Flight",
      description: "Prove human spaceflight and suborbital ablative heat-shield re-entry.",
      spriteKey: "mercury_rocket",
      flightProfile: "suborbital",
      baseMonths: 5,
      baseCost: 20,
      grantReward: 120,
      scoreReward: 500,
      reqHeat: 1,
      reqGuidance: 0,
      reqSafety: 1
    },
    {
      id: "mercury-6",
      index: 1,
      name: "Mercury-Atlas 6",
      phase: "MERCURY",
      subtitle: "Orbital Flight",
      description: "Achieve three Earth orbits and validate high-energy orbital heat shields.",
      spriteKey: "mercury_rocket",
      flightProfile: "leo",
      baseMonths: 8,
      baseCost: 30,
      grantReward: 150,
      scoreReward: 750,
      reqHeat: 2,
      reqGuidance: 1,
      reqSafety: 1
    },
    {
      id: "gemini-6",
      index: 2,
      name: "Gemini VI-A / VII",
      phase: "GEMINI",
      subtitle: "Orbital Rendezvous",
      description: "Execute precision orbital phasing and station-keeping with a target craft.",
      spriteKey: "gemini_capsule",
      flightProfile: "rendezvous",
      baseMonths: 10,
      baseCost: 40,
      grantReward: 180,
      scoreReward: 1e3,
      reqHeat: 2,
      reqGuidance: 2,
      reqSafety: 2
    },
    {
      id: "gemini-8",
      index: 3,
      name: "Gemini VIII",
      phase: "GEMINI",
      subtitle: "Orbital Docking",
      description: "Dock with the Agena target vehicle. Mastering docking unlocks Apollo 11 & LOR.",
      spriteKey: "gemini_capsule",
      flightProfile: "docking",
      baseMonths: 10,
      baseCost: 45,
      grantReward: 220,
      scoreReward: 1400,
      reqHeat: 2,
      reqGuidance: 3,
      reqSafety: 2
    },
    {
      id: "apollo-8",
      index: 4,
      name: "Apollo 8",
      phase: "APOLLO",
      subtitle: "Lunar Orbit Recon",
      description: "Fire Trans-Lunar Injection, orbit the Moon, and survive 11 km/s lunar re-entry.",
      spriteKey: "saturn_v",
      flightProfile: "lunar_orbit",
      baseMonths: 12,
      baseCost: 60,
      grantReward: 240,
      scoreReward: 1800,
      reqHeat: 4,
      reqGuidance: 4,
      reqSafety: 3
    },
    {
      id: "apollo-11",
      index: 5,
      name: "Apollo 11",
      phase: "APOLLO",
      subtitle: "Lunar Landing & Return",
      description: "Land the Lunar Module on the Sea of Tranquility and return the crew safely before 1970.",
      spriteKey: "saturn_v",
      flightProfile: "lunar_landing",
      baseMonths: 10,
      baseCost: 70,
      grantReward: 0,
      scoreReward: 3500,
      reqHeat: 4,
      reqGuidance: 5,
      reqSafety: 4
    }
  ];
  var ARCHITECTURES = [
    {
      id: "direct",
      name: "Direct Ascent",
      shortName: "DIRECT",
      tag: "NOVA SUPER-HEAVY",
      payloadTons: 180,
      devMonths: 18,
      rdCost: 110,
      reliabilityBonus: -6,
      recommended: false,
      description: "Launch one colossal Nova rocket straight to the Moon and land the entire return ship. Avoids docking, but demands immense mass and long delays."
    },
    {
      id: "eor",
      name: "Earth Orbit Rendezvous",
      shortName: "EOR",
      tag: "DUAL LAUNCH",
      payloadTons: 135,
      devMonths: 12,
      rdCost: 80,
      reliabilityBonus: 2,
      recommended: false,
      description: "Launch fuel tanker and spacecraft separately, then assemble and refuel in Earth orbit. Cuts rocket size, but requires two flawless launches."
    },
    {
      id: "lor",
      name: "Lunar Orbit Rendezvous",
      shortName: "LOR",
      tag: "OPTIMAL \u2022 GEMINI DOCKING",
      payloadTons: 45,
      devMonths: 6,
      rdCost: 50,
      reliabilityBonus: 10,
      recommended: true,
      description: "Send a single Saturn V with a lightweight Lunar Module that detaches in lunar orbit. Fastest, lowest mass, and unlocked at peak efficiency by Gemini docking."
    }
  ];
  var SPINOFFS = [
    {
      id: "freeze-dried",
      name: "Freeze-Dried Food",
      pillar: "safety",
      reqLevel: 1,
      yearNote: "Crew Life Support",
      description: "Vacuum-dehydrated rations preserved 98% of nutrients at 20% weight for long-duration flights and emergency relief."
    },
    {
      id: "thermal-foil",
      name: "Thermal Foil Insulation",
      pillar: "heatShields",
      reqLevel: 2,
      yearNote: "Cryogenic & Thermal",
      description: "Aluminized Mylar radiant barriers engineered for spacecraft became emergency space blankets and home insulation."
    },
    {
      id: "integrated-circuits",
      name: "Integrated Circuits",
      pillar: "guidance",
      reqLevel: 2,
      yearNote: "Apollo Guidance Computer",
      description: "NASA purchased over 60% of early U.S. microchips for the AGC, accelerating Silicon Valley and modern computing."
    },
    {
      id: "flame-textiles",
      name: "Flame-Resistant Textiles",
      pillar: "safety",
      reqLevel: 2,
      yearNote: "Cabin Safety Review",
      description: "Non-flammable Beta-cloth and PBI fabrics created after capsule fire-safety reviews now protect firefighters worldwide."
    },
    {
      id: "cordless-tools",
      name: "Cordless Power Tools",
      pillar: "guidance",
      reqLevel: 3,
      yearNote: "Lunar Surface Ops",
      description: "High-torque battery-powered lunar core drills led directly to modern cordless drills and surgical instruments."
    },
    {
      id: "memory-foam",
      name: "Memory Foam (Temper Foam)",
      pillar: "heatShields",
      reqLevel: 4,
      yearNote: "Crash & Re-entry Cushioning",
      description: "Viscoelastic shock-absorbing foam developed for astronaut impact seats became medical and consumer memory foam."
    }
  ];
  var SETBACKS = [
    {
      id: "heat-ablative",
      phase: "MERCURY",
      pillar: "heatShields",
      title: "Heat Shield Ablative Delamination",
      description: "Wind-tunnel arc-jet tests detected micro-fractures in the fiberglass heat-shield bonding resin under peak re-entry heating.",
      reviewMonths: 2,
      reviewCost: 25,
      skipFailChance: 0.62,
      redesignDelayMonths: 6
    },
    {
      id: "gemini-thruster",
      phase: "GEMINI",
      pillar: "guidance",
      title: "OAMS Docking Thruster Short Circuit",
      description: "A wiring harness fault in the attitude thruster ring caused an uncommanded roll rate during docking simulator trials.",
      reviewMonths: 3,
      reviewCost: 30,
      skipFailChance: 0.68,
      redesignDelayMonths: 6
    },
    {
      id: "apollo-wiring",
      phase: "APOLLO",
      pillar: "safety",
      title: "Pure-Oxygen Cabin Wiring Hazard",
      description: "Safety inspectors flagged frayed silver-plated copper wiring near combustible Velcro inside the pressurized command module.",
      reviewMonths: 3,
      reviewCost: 35,
      skipFailChance: 0.78,
      redesignDelayMonths: 8
    },
    {
      id: "apollo-agc",
      phase: "APOLLO",
      pillar: "guidance",
      title: "Guidance Radar Interrupt Overload",
      description: "Rendezvous radar telemetry flooded the Apollo Guidance Computer priority scheduler with 1202 executive overflow alarms.",
      reviewMonths: 2,
      reviewCost: 30,
      skipFailChance: 0.65,
      redesignDelayMonths: 7
    }
  ];
  var MONTH_NAMES = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  function formatProgramDate(monthIndex) {
    const totalMonths = START_YEAR * 12 + START_MONTH_0_INDEXED + monthIndex;
    const year = Math.floor(totalMonths / 12);
    const month = totalMonths % 12;
    return `${MONTH_NAMES[month]} ${year}`;
  }

  // src/simulation.ts
  var DEFAULT_LIFETIME = {
    highScore: 0,
    bestLandingDate: null
  };
  var ProgramSim = class extends eventemitter3_default {
    state;
    paused = false;
    stageCuePlayed = false;
    dockCuePlayed = false;
    rngSeed = 19610525;
    unsubAutoSave = null;
    constructor() {
      super();
      this.state = this.createInitialState(0, null);
    }
    createInitialState(highScore, bestLandingDate) {
      const initial = {
        screen: "title",
        monthIndex: 0,
        deadlineMonth: DEADLINE_MONTH_INDEX,
        budget: 120,
        score: 0,
        lives: 2,
        missionIndex: 0,
        completedMissions: [],
        geminiDockingMastered: false,
        architecture: null,
        rd: {
          heatShields: 0,
          guidance: 0,
          safety: 0
        },
        unlockedSpinoffs: [],
        activeSetback: null,
        lastSetbackResolvedSafetyBonus: 0,
        launch: null,
        debrief: null,
        victory: false,
        endReason: "",
        highScore,
        bestLandingDate,
        setbacksTriggeredCount: 0,
        player: {
          phase: "MERCURY",
          missionIndex: 0,
          reliability: 65
        }
      };
      initial.player.reliability = this.computeReliability(initial);
      return initial;
    }
    async hydrateLifetime() {
      try {
        const saved = await loadState("lunar_orbit_lifetime", DEFAULT_LIFETIME);
        if (saved && typeof saved === "object") {
          this.state.highScore = Number.isFinite(saved.highScore) ? saved.highScore : 0;
          this.state.bestLandingDate = typeof saved.bestLandingDate === "string" ? saved.bestLandingDate : null;
          this.emit("change", this.state);
        }
      } catch {
      }
      this.unsubAutoSave = registerAutoSave(
        () => ({
          lunar_orbit_lifetime: {
            highScore: this.state.highScore,
            bestLandingDate: this.state.bestLandingDate
          }
        }),
        { intervalMs: 15e3 }
      );
    }
    dispose() {
      this.unsubAutoSave?.();
      this.unsubAutoSave = null;
    }
    nextRandom() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    getCurrentMission() {
      return MISSIONS[Math.min(this.state.missionIndex, MISSIONS.length - 1)];
    }
    getArchitectureDef() {
      if (!this.state.architecture) return null;
      return ARCHITECTURES.find((a) => a.id === this.state.architecture) ?? null;
    }
    computeReliability(st = this.state) {
      const m = MISSIONS[Math.min(st.missionIndex, MISSIONS.length - 1)];
      let rel = 72;
      const heatDiff = st.rd.heatShields - m.reqHeat;
      const guidDiff = st.rd.guidance - m.reqGuidance;
      const safeDiff = st.rd.safety - m.reqSafety;
      rel += heatDiff >= 0 ? Math.min(heatDiff * 4, 8) : heatDiff * 14;
      rel += guidDiff >= 0 ? Math.min(guidDiff * 4, 8) : guidDiff * 14;
      rel += safeDiff >= 0 ? Math.min(safeDiff * 5, 10) : safeDiff * 12;
      if (m.phase === "APOLLO" && st.architecture) {
        const arch = ARCHITECTURES.find((a) => a.id === st.architecture);
        if (arch) {
          rel += arch.reliabilityBonus;
          if (arch.id === "lor" && st.geminiDockingMastered) {
            rel += 6;
          }
        }
      }
      rel += st.lastSetbackResolvedSafetyBonus;
      return Math.max(20, Math.min(98, Math.round(rel)));
    }
    syncPlayerSummary() {
      const m = this.getCurrentMission();
      this.state.player = {
        phase: m.phase,
        missionIndex: this.state.missionIndex,
        reliability: this.computeReliability()
      };
    }
    startGame() {
      const hs = this.state.highScore;
      const bestDate = this.state.bestLandingDate;
      this.rngSeed = 19610525 + Math.floor(Date.now() % 1e4);
      this.state = this.createInitialState(hs, bestDate);
      this.state.screen = "playing";
      this.syncPlayerSummary();
      this.emitSfx("beep");
      this.emit("change", this.state);
    }
    pause() {
      this.paused = true;
    }
    resume() {
      this.paused = false;
    }
    investPillar(pillar) {
      if (this.state.screen !== "playing") return false;
      const cur = this.state.rd[pillar];
      if (cur >= MAX_RD_LEVEL) return false;
      if (this.state.budget < RD_LEVEL_COST) {
        this.emitToast("INSUFFICIENT BUDGET \u2014 FUND A RESEARCH QUARTER");
        this.emitSfx("alarm");
        return false;
      }
      this.state.budget -= RD_LEVEL_COST;
      this.state.rd[pillar] = cur + 1;
      this.state.score += 120;
      this.emitSfx("click");
      const unlocked = this.checkSpinoffUnlocks();
      if (unlocked.length > 0) {
        this.emitToast(`SPIN-OFF UNLOCKED: ${unlocked[0].name.toUpperCase()}`);
        this.emitSfx("dock");
      }
      this.syncPlayerSummary();
      this.emit("change", this.state);
      return true;
    }
    advanceResearchQuarter() {
      if (this.state.screen !== "playing") return;
      this.state.monthIndex += 3;
      this.state.budget += 80;
      this.emitSfx("beep");
      if (this.state.monthIndex > this.state.deadlineMonth) {
        this.triggerGameOver(false, "The December 1969 lunar-landing deadline passed before Apollo 11 could launch.");
        return;
      }
      this.emitToast(`QUARTERLY APPROPRIATION RECEIVED: +$80M (${formatProgramDate(this.state.monthIndex)})`);
      this.syncPlayerSummary();
      this.emit("change", this.state);
    }
    selectArchitecture(archId) {
      if (this.state.screen !== "architecture") return;
      const arch = ARCHITECTURES.find((a) => a.id === archId);
      if (!arch) return;
      this.state.architecture = archId;
      this.state.monthIndex += arch.devMonths;
      this.state.budget = Math.max(0, this.state.budget - arch.rdCost);
      this.state.score += arch.id === "lor" ? 600 : arch.id === "eor" ? 350 : 200;
      this.emitSfx("dock");
      if (this.state.monthIndex > this.state.deadlineMonth) {
        this.triggerGameOver(false, `${arch.name} development pushed the program past December 1969.`);
        return;
      }
      this.state.screen = "playing";
      this.syncPlayerSummary();
      this.emitToast(`ARCHITECTURE LOCKED: ${arch.name.toUpperCase()} (+${arch.devMonths} MO)`);
      this.emit("change", this.state);
    }
    launchCurrentMission() {
      if (this.state.screen !== "playing") return;
      const mission = this.getCurrentMission();
      this.state.budget = Math.max(0, this.state.budget - mission.baseCost);
      const setback = this.maybePickSetback(mission);
      if (setback) {
        this.state.activeSetback = setback;
        this.state.setbacksTriggeredCount += 1;
        this.state.screen = "setback";
        this.emitSfx("alarm");
        this.emit("change", this.state);
        return;
      }
      this.beginFlightSequence(false, null);
    }
    maybePickSetback(mission) {
      const reliability = this.computeReliability();
      let chance = Math.max(0.18, (100 - reliability) / 110);
      if (mission.index === 1 && this.state.setbacksTriggeredCount === 0) {
        chance = 0.92;
      } else if (mission.index === 3 && this.state.setbacksTriggeredCount < 2) {
        chance = 0.85;
      } else if (mission.index === 4 && this.state.setbacksTriggeredCount < 2) {
        chance = 0.85;
      }
      if (this.nextRandom() > chance) return null;
      const phasePool = SETBACKS.filter((s) => s.phase === mission.phase);
      const pool = phasePool.length > 0 ? phasePool : SETBACKS;
      return pool[Math.floor(this.nextRandom() * pool.length)];
    }
    resolveSetback(runFullSafetyReview) {
      if (this.state.screen !== "setback" || !this.state.activeSetback) return;
      const sb = this.state.activeSetback;
      this.state.activeSetback = null;
      if (runFullSafetyReview) {
        this.state.monthIndex += sb.reviewMonths;
        this.state.budget = Math.max(0, this.state.budget - sb.reviewCost);
        this.state.lastSetbackResolvedSafetyBonus = 12;
        this.state.score += 250;
        this.emitSfx("beep");
        if (this.state.monthIndex > this.state.deadlineMonth) {
          this.triggerGameOver(false, "Safety review delays pushed the program past the December 1969 deadline.");
          return;
        }
        this.beginFlightSequence(false, null);
      } else {
        this.emitSfx("alarm");
        this.beginFlightSequence(true, sb);
      }
    }
    beginFlightSequence(skippedSafety, skippedSetback) {
      const mission = this.getCurrentMission();
      const reliability = this.computeReliability();
      let willSucceed;
      if (skippedSafety && skippedSetback) {
        willSucceed = this.nextRandom() > skippedSetback.skipFailChance;
      } else {
        willSucceed = this.nextRandom() * 100 <= reliability;
      }
      this.stageCuePlayed = false;
      this.dockCuePlayed = false;
      const launchState = {
        missionId: mission.id,
        profile: mission.flightProfile,
        progress: 0,
        durationSec: 4.8,
        elapsedSec: 0,
        willSucceed,
        skippedSafety,
        failAtProgress: willSucceed ? 1.1 : 0.62,
        stageLabel: "T+00:00 IGNITION & LIFTOFF",
        altitudeKm: 0,
        velocityMs: 0,
        downrangeKm: 0,
        statusText: skippedSafety ? "CAUTION: UNTESTED" : "NOMINAL",
        fastForward: false
      };
      this.state.launch = launchState;
      this.state.screen = "launching";
      this.state.lastSetbackResolvedSafetyBonus = 0;
      this.emitSfx("launch");
      this.emit("launchStart", launchState);
      this.emit("change", this.state);
    }
    fastForwardLaunch() {
      if (this.state.screen === "launching" && this.state.launch) {
        this.state.launch.fastForward = true;
        this.emitSfx("click");
      }
    }
    step(dtSeconds) {
      if (this.paused || dtSeconds <= 0) return;
      if (this.state.screen !== "launching" || !this.state.launch) return;
      const l = this.state.launch;
      const speedMult = l.fastForward ? 3.5 : 1;
      l.elapsedSec += dtSeconds * speedMult;
      l.progress = Math.min(1, l.elapsedSec / l.durationSec);
      this.updateTelemetryReadouts(l);
      if (!this.stageCuePlayed && l.progress >= 0.34) {
        this.stageCuePlayed = true;
        this.emitSfx("stage");
      }
      if (!l.willSucceed && l.progress >= l.failAtProgress) {
        l.statusText = "ANOMALY \u2014 ABORT";
        l.stageLabel = "FLIGHT TERMINATION / COMPONENT FAILURE";
        this.finishLaunch(false);
        return;
      }
      if (!this.dockCuePlayed && l.progress >= 0.68 && l.willSucceed) {
        this.dockCuePlayed = true;
        this.emitSfx("dock");
      }
      if (l.progress >= 1) {
        this.finishLaunch(true);
      } else {
        this.emit("telemetryTick", l);
      }
    }
    updateTelemetryReadouts(l) {
      const p = l.progress;
      switch (l.profile) {
        case "suborbital":
          l.altitudeKm = Math.round(Math.sin(p * Math.PI) * 187);
          l.velocityMs = Math.round(Math.sin(p * Math.PI * 0.85) * 2300);
          l.downrangeKm = Math.round(p * 488);
          l.stageLabel = p < 0.32 ? "REDSTONE BOOST PHASE" : p < 0.68 ? "APOGEE MICROGRAVITY" : "HEAT SHIELD RE-ENTRY";
          break;
        case "leo":
          l.altitudeKm = Math.round(Math.min(1, p * 2.2) * 260);
          l.velocityMs = Math.round(Math.min(1, p * 1.8) * 7840);
          l.downrangeKm = Math.round(p * 42e3);
          l.stageLabel = p < 0.34 ? "ATLAS BOOSTER STAGING" : p < 0.72 ? "ORBITAL INSERTION (3 ORBITS)" : "RETROFIRE & SPLASHDOWN";
          break;
        case "rendezvous":
          l.altitudeKm = Math.round(295 + Math.sin(p * Math.PI * 2) * 18);
          l.velocityMs = Math.round(7740 + Math.cos(p * Math.PI) * 45);
          l.downrangeKm = Math.round(p * 64e3);
          l.stageLabel = p < 0.34 ? "TITAN II ORBITAL ASCENT" : p < 0.68 ? "PHASING ORBIT TRANSFER" : "STATION-KEEPING LOCK (0.3m)";
          break;
        case "docking":
          l.altitudeKm = Math.round(298 + Math.sin(p * Math.PI) * 10);
          l.velocityMs = Math.round(7730);
          l.downrangeKm = Math.round(p * 72e3);
          l.stageLabel = p < 0.34 ? "TITAN II LIFTOFF & SEPARATION" : p < 0.68 ? "AGENA TARGET APPROACH" : "HARD DOCKING CAPTURE LOCK";
          break;
        case "lunar_orbit":
          l.altitudeKm = Math.round(Math.sin(p * Math.PI) * 384400);
          l.velocityMs = Math.round(10840 - Math.sin(p * Math.PI) * 8600);
          l.downrangeKm = Math.round(p * 768800);
          l.stageLabel = p < 0.34 ? "SATURN V TRANS-LUNAR INJECTION" : p < 0.7 ? "LUNAR ORBIT INSERTION" : "TRANS-EARTH RE-ENTRY";
          break;
        case "lunar_landing":
          l.altitudeKm = Math.round(Math.sin(p * Math.PI) * 384400);
          l.velocityMs = Math.round(10900 - Math.sin(p * Math.PI) * 9200);
          l.downrangeKm = Math.round(p * 775e3);
          l.stageLabel = p < 0.34 ? "SATURN V \u2014 TRANS-LUNAR INJECTION" : p < 0.66 ? "LUNAR ORBIT & LM SEPARATION" : p < 0.88 ? "POWERED DESCENT \u2014 TRANQUILITY BASE" : "ASCENT RENDEZVOUS & EARTH RETURN";
          break;
      }
    }
    finishLaunch(success) {
      const mission = this.getCurrentMission();
      const skippedSafety = this.state.launch?.skippedSafety ?? false;
      this.state.launch = null;
      if (success) {
        this.state.monthIndex += mission.baseMonths;
        this.state.budget += mission.grantReward;
        this.state.score += mission.scoreReward;
        if (!this.state.completedMissions.includes(mission.id)) {
          this.state.completedMissions.push(mission.id);
        }
        if (mission.id === "gemini-8") {
          this.state.geminiDockingMastered = true;
        }
        const newlyUnlocked = this.checkSpinoffUnlocks();
        this.emitSfx("success");
        if (this.state.monthIndex > this.state.deadlineMonth) {
          this.triggerGameOver(
            false,
            `${mission.name} succeeded, but the clock passed December 1969 before the lunar pledge was fulfilled.`
          );
          return;
        }
        if (mission.id === "apollo-11") {
          const monthsEarly = this.state.deadlineMonth - this.state.monthIndex;
          this.state.score += monthsEarly * 120 + this.state.unlockedSpinoffs.length * 300;
          this.triggerGameOver(
            true,
            `Apollo 11 landed safely on the Moon in ${formatProgramDate(this.state.monthIndex)}\u2014${monthsEarly} months ahead of the December 1969 pledge\u2014unlocking ${this.state.unlockedSpinoffs.length} civilian spin-off technologies!`
          );
          return;
        }
        this.state.debrief = {
          success: true,
          missionName: mission.name,
          title: `${mission.name.toUpperCase()} \u2014 SUCCESS`,
          summary: mission.id === "gemini-8" ? "Hard docking achieved! Mastering Gemini orbital docking unlocks Lunar Orbit Rendezvous (LOR) efficiency and opens the Apollo Program." : `${mission.subtitle} objectives completed cleanly. Congressional funding of $${mission.grantReward}M approved for the next milestone.`,
          monthsElapsed: mission.baseMonths,
          scoreDelta: mission.scoreReward,
          budgetGrant: mission.grantReward,
          newlyUnlockedSpinoffs: newlyUnlocked,
          redesignDelayMonths: 0
        };
        this.state.missionIndex += 1;
        this.state.screen = "debrief";
        this.syncPlayerSummary();
        this.emit("launchComplete", { success: true });
        this.emit("change", this.state);
      } else {
        const redesignDelay = skippedSafety ? 7 : 5;
        this.state.monthIndex += redesignDelay;
        this.state.budget += 50;
        if (skippedSafety) {
          this.state.lives = Math.max(0, this.state.lives - 1);
        }
        this.emitSfx("fail");
        if (this.state.lives <= 0) {
          this.triggerGameOver(
            false,
            "Repeated catastrophic failures from skipping safety reviews forced Congress to halt the lunar program."
          );
          return;
        }
        if (this.state.monthIndex > this.state.deadlineMonth) {
          this.triggerGameOver(
            false,
            `A ${redesignDelay}-month component redesign delay after ${mission.name} failed pushed the program past December 1969.`
          );
          return;
        }
        this.state.debrief = {
          success: false,
          missionName: mission.name,
          title: `${mission.name.toUpperCase()} \u2014 ABORT & DELAY`,
          summary: skippedSafety ? `Skipping the safety review led to an in-flight failure! Engineers lost ${redesignDelay} months redesigning the failed component and Crew Safety Margin dropped to ${this.state.lives}/2.` : `An unexpected telemetry anomaly forced an abort. Engineers spent ${redesignDelay} months redesigning the failed subsystem. Upgrade R&D before re-launching.`,
          monthsElapsed: redesignDelay,
          scoreDelta: 0,
          budgetGrant: 50,
          newlyUnlockedSpinoffs: [],
          redesignDelayMonths: redesignDelay
        };
        this.state.screen = "debrief";
        this.syncPlayerSummary();
        this.emit("launchComplete", { success: false });
        this.emit("change", this.state);
      }
    }
    continueDebrief() {
      if (this.state.screen !== "debrief") return;
      this.state.debrief = null;
      this.emitSfx("click");
      if (this.state.missionIndex === 4 && !this.state.architecture) {
        this.state.screen = "architecture";
      } else {
        this.state.screen = "playing";
      }
      this.syncPlayerSummary();
      this.emit("change", this.state);
    }
    checkSpinoffUnlocks() {
      const newly = [];
      for (const sp of SPINOFFS) {
        if (!this.state.unlockedSpinoffs.includes(sp.id) && this.state.rd[sp.pillar] >= sp.reqLevel) {
          this.state.unlockedSpinoffs.push(sp.id);
          this.state.score += 200;
          newly.push(sp);
        }
      }
      return newly;
    }
    triggerGameOver(victory, reason) {
      this.state.screen = "gameover";
      this.state.victory = victory;
      this.state.endReason = reason;
      if (this.state.score > this.state.highScore) {
        this.state.highScore = this.state.score;
      }
      if (victory) {
        this.state.bestLandingDate = formatProgramDate(this.state.monthIndex);
        this.emitSfx("success");
      } else {
        this.emitSfx("fail");
      }
      void saveState("lunar_orbit_lifetime", {
        highScore: this.state.highScore,
        bestLandingDate: this.state.bestLandingDate
      });
      this.syncPlayerSummary();
      this.emit("change", this.state);
    }
    emitSfx(name) {
      this.emit("sfx", name);
    }
    emitToast(msg) {
      this.emit("toast", msg);
    }
  };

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
  var RetroAudio = class {
    mgr;
    bgmLoaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.32,
        sfxVolume: 0.72,
        muteStorageKey: "lunar_orbit_director_muted",
        defaultSfxMinGapMs: 40
      });
    }
    async init() {
      try {
        const res = await this.mgr.load({
          bgm: "assets/audio/mission_control_bgm.mp3"
        });
        this.bgmLoaded = res.loaded.includes("bgm");
      } catch {
        this.bgmLoaded = false;
      }
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (this.bgmLoaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    toggleMute() {
      this.mgr.unlock();
      this.mgr.toggleMute();
      return this.mgr.isMuted();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    play(sfx) {
      if (this.mgr.isMuted()) return;
      this.mgr.unlock();
      const ctx = this.mgr.context;
      const bus = this.mgr.sfxGain;
      if (!ctx || !bus) return;
      const now = ctx.currentTime;
      switch (sfx) {
        case "click":
          this.playClick(ctx, bus, now);
          break;
        case "beep":
          this.playQuindarBeep(ctx, bus, now);
          break;
        case "launch":
          this.playLaunchRumble(ctx, bus, now);
          break;
        case "stage":
          this.playStageSep(ctx, bus, now);
          break;
        case "dock":
          this.playDockChime(ctx, bus, now);
          break;
        case "alarm":
          this.playMasterCaution(ctx, bus, now);
          break;
        case "success":
          this.playFanfare(ctx, bus, now);
          break;
        case "fail":
          this.playFailTone(ctx, bus, now);
          break;
      }
    }
    playClick(ctx, bus, now) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1100, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.045);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.05);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.055);
    }
    playQuindarBeep(ctx, bus, now) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(2525, now);
      gain.gain.setValueAtTime(1e-3, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.14);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.15);
    }
    playLaunchRumble(ctx, bus, now) {
      const duration = 1.6;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.9;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(160, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.7);
      filter.frequency.exponentialRampToValueAtTime(140, now + duration);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.45, now + 0.25);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + duration);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(bus);
      noise.start(now);
      noise.stop(now + duration);
    }
    playStageSep(ctx, bus, now) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.24);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.26);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.28);
    }
    playDockChime(ctx, bus, now) {
      const notes = [660, 880, 1320];
      notes.forEach((freq, i) => {
        const t = now + i * 0.09;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.25);
        osc.connect(gain);
        gain.connect(bus);
        osc.start(t);
        osc.stop(t + 0.26);
      });
    }
    playMasterCaution(ctx, bus, now) {
      for (let i = 0; i < 2; i++) {
        const t = now + i * 0.22;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(840, t);
        osc.frequency.setValueAtTime(620, t + 0.09);
        gain.gain.setValueAtTime(0.15, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.18);
        osc.connect(gain);
        gain.connect(bus);
        osc.start(t);
        osc.stop(t + 0.19);
      }
    }
    playFanfare(ctx, bus, now) {
      const chord = [523.25, 659.25, 783.99, 1046.5];
      chord.forEach((freq, idx) => {
        const t = now + idx * 0.08;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(1e-3, t);
        gain.gain.linearRampToValueAtTime(0.22, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.65);
        osc.connect(gain);
        gain.connect(bus);
        osc.start(t);
        osc.stop(t + 0.68);
      });
    }
    playFailTone(ctx, bus, now) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.55);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.58);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.6);
    }
  };

  // src/scene/TelemetryScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var TelemetryScene = class extends import_phaser.default.Scene {
    sim;
    bg;
    earth;
    moon;
    craft;
    lander;
    targetReticle;
    orbitGfx;
    fxGfx;
    starsGfx;
    earthLabel;
    moonLabel;
    blueprintLabel;
    stars = [];
    animTime = 0;
    earthPos = new import_phaser.default.Math.Vector2(300, 260);
    moonPos = new import_phaser.default.Math.Vector2(960, 220);
    earthRadius = 64;
    moonRadius = 38;
    boundOnResize;
    boundOnStateChange;
    constructor() {
      super({ key: "TelemetryScene" });
    }
    init(data) {
      this.sim = data.sim;
      this.animTime = 0;
    }
    preload() {
      this.load.image("mission_control_bg", "assets/backgrounds/mission_control_bg.png");
      this.load.image("mercury_rocket", "assets/sprites/mercury_rocket.png");
      this.load.image("gemini_capsule", "assets/sprites/gemini_capsule.png");
      this.load.image("saturn_v", "assets/sprites/saturn_v.png");
      this.load.image("lunar_module", "assets/sprites/lunar_module.png");
      this.load.image("earth_globe", "assets/sprites/earth_globe.png");
      this.load.image("moon_globe", "assets/sprites/moon_globe.png");
    }
    create() {
      this.stars = [];
      for (let i = 0; i < 65; i++) {
        this.stars.push({
          x: Math.random(),
          y: Math.random(),
          r: Math.random() * 1.4 + 0.5,
          phase: Math.random() * Math.PI * 2
        });
      }
      this.bg = this.add.image(0, 0, "mission_control_bg").setOrigin(0.5, 0.5).setDepth(0);
      this.starsGfx = this.add.graphics().setDepth(1);
      this.orbitGfx = this.add.graphics().setDepth(2);
      this.earth = this.add.image(0, 0, "earth_globe").setOrigin(0.5, 0.68).setDepth(3);
      this.moon = this.add.image(0, 0, "moon_globe").setOrigin(0.5, 0.5).setDepth(3);
      this.targetReticle = this.add.graphics().setDepth(4);
      this.craft = this.add.image(0, 0, "mercury_rocket").setOrigin(0.5, 0.5).setDepth(5);
      this.lander = this.add.image(0, 0, "lunar_module").setOrigin(0.5, 0.5).setDepth(6).setVisible(false);
      this.fxGfx = this.add.graphics().setDepth(7);
      const labelStyle = {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        color: "#33ff66",
        backgroundColor: "rgba(6, 12, 20, 0.72)",
        padding: { x: 6, y: 2 }
      };
      this.earthLabel = this.add.text(0, 0, "EARTH \u2022 CAPE CANAVERAL", labelStyle).setOrigin(0.5, 0).setDepth(8);
      this.moonLabel = this.add.text(0, 0, "MOON \u2022 384,400 KM", labelStyle).setOrigin(0.5, 0).setDepth(8);
      this.blueprintLabel = this.add.text(0, 0, "VEHICLE SCHEMATIC", {
        ...labelStyle,
        color: "#ffb833"
      }).setOrigin(0.5, 0).setDepth(8);
      this.relayout(this.scale.width, this.scale.height);
      this.boundOnResize = (gameSize) => {
        this.relayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.boundOnResize);
      this.boundOnStateChange = () => {
        this.syncCraftTexture();
      };
      this.sim.on("change", this.boundOnStateChange);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.boundOnResize);
        this.sim.off("change", this.boundOnStateChange);
      });
      this.syncCraftTexture();
    }
    syncCraftTexture() {
      const mission = this.sim.getCurrentMission();
      if (this.textures.exists(mission.spriteKey)) {
        this.craft.setTexture(mission.spriteKey);
      }
      this.blueprintLabel.setText(`${mission.name.toUpperCase()} \u2022 ${mission.subtitle.toUpperCase()}`);
    }
    relayout(w, h) {
      const scaleX = w / this.bg.width;
      const scaleY = h / this.bg.height;
      this.bg.setPosition(w / 2, h / 2).setScale(Math.max(scaleX, scaleY));
      const compact = h < 480;
      const topSafe = compact ? 52 : 76;
      const bottomReserve = compact ? 155 : 230;
      const stageCenterY = topSafe + Math.max(85, (h - topSafe - bottomReserve) * 0.52);
      this.earthPos.set(w * 0.25, stageCenterY + (compact ? 4 : 12));
      this.moonPos.set(w * 0.77, stageCenterY - (compact ? 6 : 16));
      const unit = Math.min(w, h);
      const earthTargetDiam = import_phaser.default.Math.Clamp(unit * (compact ? 0.28 : 0.24), 76, 170);
      const earthScale = earthTargetDiam / 318;
      this.earth.setPosition(this.earthPos.x, this.earthPos.y).setScale(earthScale);
      this.earthRadius = earthTargetDiam * 0.5;
      const moonTargetDiam = import_phaser.default.Math.Clamp(unit * (compact ? 0.17 : 0.145), 48, 108);
      const moonScale = moonTargetDiam / 248;
      this.moon.setPosition(this.moonPos.x, this.moonPos.y).setScale(moonScale);
      this.moonRadius = moonTargetDiam * 0.5;
      this.earthLabel.setPosition(this.earthPos.x, this.earthPos.y + this.earthRadius + 8);
      this.moonLabel.setPosition(this.moonPos.x, this.moonPos.y + this.moonRadius + 8);
      this.blueprintLabel.setPosition(w * 0.5, topSafe + 4);
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.animTime += dt;
      this.sim.step(dt);
      this.drawStars();
      this.drawOrbitalDisplay();
    }
    drawStars() {
      const w = this.scale.width;
      const h = this.scale.height;
      this.starsGfx.clear();
      for (const s of this.stars) {
        const alpha = 0.22 + 0.38 * (0.5 + 0.5 * Math.sin(this.animTime * 1.6 + s.phase));
        this.starsGfx.fillStyle(13170652, alpha);
        this.starsGfx.fillCircle(s.x * w, s.y * h, s.r);
      }
    }
    drawOrbitalDisplay() {
      const g = this.orbitGfx;
      const fx = this.fxGfx;
      const ret = this.targetReticle;
      g.clear();
      fx.clear();
      ret.clear();
      const ex = this.earthPos.x;
      const ey = this.earthPos.y;
      const mx = this.moonPos.x;
      const my = this.moonPos.y;
      g.lineStyle(1, 3407718, 0.28);
      g.strokeCircle(ex, ey, this.earthRadius + 14);
      g.strokeCircle(mx, my, this.moonRadius + 12);
      const sweepAngle = this.animTime * 0.65;
      g.lineStyle(2, 3407718, 0.55);
      g.beginPath();
      g.arc(ex, ey, this.earthRadius + 14, sweepAngle, sweepAngle + 0.8);
      g.strokePath();
      g.beginPath();
      g.arc(mx, my, this.moonRadius + 12, -sweepAngle, -sweepAngle + 0.9);
      g.strokePath();
      g.lineStyle(1, 3407718, 0.14);
      g.lineBetween(ex + this.earthRadius + 18, ey, mx - this.moonRadius - 16, my);
      const state = this.sim.state;
      const mission = this.sim.getCurrentMission();
      const profile = state.launch ? state.launch.profile : mission.flightProfile;
      const activeLaunch = state.screen === "launching" ? state.launch : null;
      const arcAlpha = activeLaunch ? 0.9 : 0.42;
      if (profile === "suborbital") {
        this.drawSuborbitalArc(g, ex, ey, arcAlpha);
      } else if (profile === "leo") {
        this.drawLeoOrbit(g, ex, ey, arcAlpha);
      } else if (profile === "rendezvous" || profile === "docking") {
        this.drawGeminiDockingOrbits(g, ret, ex, ey, arcAlpha, activeLaunch);
      } else {
        this.drawLunarTransferArc(g, ex, ey, mx, my, arcAlpha);
      }
      if (activeLaunch) {
        this.positionCraftOnLaunch(activeLaunch, fx, ret);
      } else {
        this.positionCraftPreview(mission.spriteKey);
      }
    }
    drawSuborbitalArc(g, ex, ey, alpha) {
      const curve = this.getSuborbitalCurve(ex, ey);
      g.lineStyle(2, 3407718, alpha);
      curve.draw(g, 36);
    }
    getSuborbitalCurve(ex, ey) {
      const start = new import_phaser.default.Math.Vector2(ex + this.earthRadius * 0.25, ey - this.earthRadius * 0.96);
      const ctrl = new import_phaser.default.Math.Vector2(ex + this.earthRadius * 1.45, ey - this.earthRadius * 2.1);
      const end = new import_phaser.default.Math.Vector2(ex + this.earthRadius * 0.96, ey - this.earthRadius * 0.2);
      return new import_phaser.default.Curves.QuadraticBezier(start, ctrl, end);
    }
    drawLeoOrbit(g, ex, ey, alpha) {
      g.lineStyle(2, 3407718, alpha);
      g.strokeCircle(ex, ey, this.earthRadius + 36);
    }
    drawGeminiDockingOrbits(g, ret, ex, ey, alpha, launch) {
      const rInner = this.earthRadius + 28;
      const rOuter = this.earthRadius + 52;
      g.lineStyle(1.5, 3407718, alpha * 0.85);
      g.strokeCircle(ex, ey, rInner);
      g.lineStyle(2, 16758835, alpha * 0.7);
      g.strokeCircle(ex, ey, rOuter);
      const tAngle = launch ? -Math.PI * 0.4 + launch.progress * Math.PI * 1.5 : -Math.PI * 0.25 + this.animTime * 0.55;
      const tx = ex + Math.cos(tAngle) * rOuter;
      const ty = ey + Math.sin(tAngle) * rOuter;
      ret.lineStyle(2, 16758835, 0.95);
      ret.strokeCircle(tx, ty, 9);
      ret.lineBetween(tx - 14, ty, tx - 6, ty);
      ret.lineBetween(tx + 6, ty, tx + 14, ty);
      ret.lineBetween(tx, ty - 14, tx, ty - 6);
      ret.lineBetween(tx, ty + 6, tx, ty + 14);
    }
    getLunarTransferCurves(ex, ey, mx, my) {
      const p0 = new import_phaser.default.Math.Vector2(ex + this.earthRadius + 16, ey - 10);
      const p1 = new import_phaser.default.Math.Vector2(ex + (mx - ex) * 0.35, Math.min(ey, my) - 96);
      const p2 = new import_phaser.default.Math.Vector2(ex + (mx - ex) * 0.72, Math.min(ey, my) - 72);
      const p3 = new import_phaser.default.Math.Vector2(mx, my - this.moonRadius - 18);
      const r0 = new import_phaser.default.Math.Vector2(mx, my + this.moonRadius + 18);
      const r1 = new import_phaser.default.Math.Vector2(ex + (mx - ex) * 0.68, Math.max(ey, my) + 74);
      const r2 = new import_phaser.default.Math.Vector2(ex + (mx - ex) * 0.32, Math.max(ey, my) + 86);
      const r3 = new import_phaser.default.Math.Vector2(ex + this.earthRadius + 14, ey + 14);
      return {
        outbound: new import_phaser.default.Curves.CubicBezier(p0, p1, p2, p3),
        inbound: new import_phaser.default.Curves.CubicBezier(r0, r1, r2, r3)
      };
    }
    drawLunarTransferArc(g, ex, ey, mx, my, alpha) {
      const { outbound, inbound } = this.getLunarTransferCurves(ex, ey, mx, my);
      g.lineStyle(2, 3407718, alpha);
      outbound.draw(g, 44);
      g.lineStyle(1.5, 6477055, alpha * 0.72);
      inbound.draw(g, 44);
      g.lineStyle(2, 3407718, alpha * 0.85);
      g.strokeCircle(mx, my, this.moonRadius + 18);
    }
    positionCraftPreview(spriteKey) {
      this.lander.setVisible(false);
      const w = this.scale.width;
      const compact = this.scale.height < 480;
      const midX = w * 0.51;
      const midY = (this.earthPos.y + this.moonPos.y) * 0.5 + Math.sin(this.animTime * 2) * 5;
      const targetH = spriteKey === "saturn_v" ? compact ? 105 : 148 : compact ? 86 : 122;
      const scale = targetH / Math.max(128, this.craft.height);
      this.craft.setVisible(true).setPosition(midX, midY).setScale(scale).setRotation(0);
      const fx = this.fxGfx;
      const boxW = compact ? 52 : 70;
      const boxH = targetH + 18;
      fx.lineStyle(1, 3407718, 0.28);
      fx.strokeRect(midX - boxW / 2, midY - boxH / 2, boxW, boxH);
    }
    positionCraftOnLaunch(l, fx, ret) {
      const ex = this.earthPos.x;
      const ey = this.earthPos.y;
      const mx = this.moonPos.x;
      const my = this.moonPos.y;
      const p = l.progress;
      const pos = new import_phaser.default.Math.Vector2();
      let angle = 0;
      this.lander.setVisible(false);
      if (l.profile === "suborbital") {
        const curve = this.getSuborbitalCurve(ex, ey);
        curve.getPoint(p, pos);
        const tan = curve.getTangent(p);
        angle = Math.atan2(tan.y, tan.x) + Math.PI / 2;
      } else if (l.profile === "leo") {
        const a = -Math.PI * 0.5 + p * Math.PI * 2.5;
        const r = this.earthRadius + 36;
        pos.set(ex + Math.cos(a) * r, ey + Math.sin(a) * r);
        angle = a + Math.PI;
      } else if (l.profile === "rendezvous" || l.profile === "docking") {
        const a = -Math.PI * 0.75 + p * Math.PI * 1.85;
        const r = import_phaser.default.Math.Linear(this.earthRadius + 28, this.earthRadius + 52, Math.min(1, p * 1.35));
        pos.set(ex + Math.cos(a) * r, ey + Math.sin(a) * r);
        angle = a + Math.PI;
        if (p > 0.68 && l.willSucceed) {
          ret.lineStyle(2, 3407718, 0.95);
          ret.strokeCircle(pos.x, pos.y, 18 + Math.sin(this.animTime * 12) * 3);
        }
      } else {
        const { outbound, inbound } = this.getLunarTransferCurves(ex, ey, mx, my);
        if (p < 0.48) {
          const t = p / 0.48;
          outbound.getPoint(t, pos);
          const tan = outbound.getTangent(t);
          angle = Math.atan2(tan.y, tan.x) + Math.PI / 2;
        } else if (p < 0.76) {
          const t = (p - 0.48) / 0.28;
          const a = -Math.PI / 2 + t * Math.PI;
          pos.set(mx + Math.cos(a) * (this.moonRadius + 18), my + Math.sin(a) * (this.moonRadius + 18));
          angle = a + Math.PI;
          if (l.profile === "lunar_landing" && l.willSucceed) {
            const descentT = Math.sin(t * Math.PI);
            const lmDist = import_phaser.default.Math.Linear(this.moonRadius + 16, this.moonRadius + 2, descentT);
            const lmX = mx + Math.cos(0) * lmDist;
            const lmY = my;
            this.lander.setVisible(true).setPosition(lmX, lmY).setScale(0.16);
            fx.lineStyle(2, 16758835, 0.9);
            fx.lineBetween(lmX - 4, lmY, mx + this.moonRadius * 0.85, my);
            if (descentT > 0.85) {
              fx.fillStyle(3407718, 0.45);
              fx.fillCircle(mx + this.moonRadius, my, 12);
            }
          }
        } else {
          const t = (p - 0.76) / 0.24;
          inbound.getPoint(t, pos);
          const tan = inbound.getTangent(t);
          angle = Math.atan2(tan.y, tan.x) + Math.PI / 2;
        }
      }
      const craftScale = 54 / Math.max(128, this.craft.height);
      this.craft.setVisible(true).setPosition(pos.x, pos.y).setScale(craftScale).setRotation(angle);
      const flameColor = l.willSucceed || p < l.failAtProgress - 0.08 ? 3407718 : 16731469;
      fx.fillStyle(flameColor, 0.35);
      fx.fillCircle(pos.x, pos.y, 14 + Math.sin(this.animTime * 18) * 3);
      fx.lineStyle(1.5, flameColor, 0.85);
      fx.strokeCircle(pos.x, pos.y, 20);
    }
  };

  // src/ui/ConsoleUI.ts
  var ConsoleUI = class {
    sim;
    audio;
    toastTimer = null;
    // Cached elements
    topHud = document.getElementById("top-hud");
    bottomConsole = document.getElementById("bottom-console");
    launchStrip = document.getElementById("launch-strip");
    toastBanner = document.getElementById("toast-banner");
    modalTitle = document.getElementById("modal-title");
    modalArch = document.getElementById("modal-arch");
    modalSetback = document.getElementById("modal-setback");
    modalDebrief = document.getElementById("modal-debrief");
    modalSpinoffs = document.getElementById("modal-spinoffs");
    modalEnd = document.getElementById("modal-end");
    hudDate = document.getElementById("hud-date");
    hudMonthsLeft = document.getElementById("hud-months-left");
    hudTimelineFill = document.getElementById("hud-timeline-fill");
    hudPhase = document.getElementById("hud-phase");
    hudBudget = document.getElementById("hud-budget");
    hudScore = document.getElementById("hud-score");
    btnSpinoffs = document.getElementById("btn-spinoffs");
    btnMute = document.getElementById("btn-mute");
    missionStepBadge = document.getElementById("mission-step-badge");
    missionName = document.getElementById("mission-name");
    missionDesc = document.getElementById("mission-desc");
    missionReqs = document.getElementById("mission-reqs");
    archSummary = document.getElementById("arch-summary");
    rdList = document.getElementById("rd-list");
    launchDurationBadge = document.getElementById("launch-duration-badge");
    reliabilityVal = document.getElementById("reliability-val");
    launchMeta = document.getElementById("launch-meta");
    btnLaunch = document.getElementById("btn-launch");
    btnResearchQ = document.getElementById("btn-research-q");
    telemPhase = document.getElementById("telem-phase");
    telemAlt = document.getElementById("telem-alt");
    telemVel = document.getElementById("telem-vel");
    telemRng = document.getElementById("telem-rng");
    telemStatus = document.getElementById("telem-status");
    titleBestRecord = document.getElementById("title-best-record");
    archGrid = document.getElementById("arch-grid");
    setbackTitle = document.getElementById("setback-title");
    setbackDesc = document.getElementById("setback-desc");
    setbackSafeInfo = document.getElementById("setback-safe-info");
    setbackRiskInfo = document.getElementById("setback-risk-info");
    debriefEyebrow = document.getElementById("debrief-eyebrow");
    debriefTitle = document.getElementById("debrief-title");
    debriefSummary = document.getElementById("debrief-summary");
    debriefStats = document.getElementById("debrief-stats");
    debriefSpinoffs = document.getElementById("debrief-spinoffs");
    spinoffGrid = document.getElementById("spinoff-grid");
    endEyebrow = document.getElementById("end-eyebrow");
    endTitle = document.getElementById("end-title");
    endSummary = document.getElementById("end-summary");
    endMetrics = document.getElementById("end-metrics");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindEvents();
      this.sim.on("change", (state) => this.render(state));
      this.sim.on("telemetryTick", (launch) => this.renderTelemetry(launch));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.render(this.sim.state);
    }
    bindEvents() {
      document.getElementById("btn-start-game").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.startGame();
      });
      this.btnLaunch.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.launchCurrentMission();
      });
      this.btnResearchQ.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.advanceResearchQuarter();
      });
      document.getElementById("btn-fast-forward").addEventListener("click", () => {
        this.sim.fastForwardLaunch();
      });
      document.getElementById("btn-safety-review").addEventListener("click", () => {
        this.sim.resolveSetback(true);
      });
      document.getElementById("btn-skip-safety").addEventListener("click", () => {
        this.sim.resolveSetback(false);
      });
      document.getElementById("btn-debrief-continue").addEventListener("click", () => {
        this.sim.continueDebrief();
      });
      this.btnSpinoffs.addEventListener("click", () => {
        this.audio.play("click");
        this.renderSpinoffsModal(this.sim.state);
        this.modalSpinoffs.classList.remove("hidden");
      });
      document.getElementById("btn-close-spinoffs").addEventListener("click", () => {
        this.audio.play("click");
        this.modalSpinoffs.classList.add("hidden");
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "AUDIO OFF" : "AUDIO ON";
      });
      document.getElementById("btn-restart").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.startGame();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "m" || e.key === "M") {
          const muted = this.audio.toggleMute();
          this.btnMute.textContent = muted ? "AUDIO OFF" : "AUDIO ON";
        } else if (e.key === "Enter" || e.key === " ") {
          if (this.sim.state.screen === "title") {
            e.preventDefault();
            this.audio.unlockAndStartBgm();
            this.sim.startGame();
          } else if (this.sim.state.screen === "debrief") {
            e.preventDefault();
            this.sim.continueDebrief();
          }
        } else if (e.key === "Escape") {
          this.modalSpinoffs.classList.add("hidden");
        }
      });
    }
    showToast(msg) {
      this.toastBanner.textContent = msg;
      this.toastBanner.classList.remove("hidden");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.classList.add("hidden");
      }, 3e3);
    }
    render(st) {
      this.btnMute.textContent = this.audio.isMuted() ? "AUDIO OFF" : "AUDIO ON";
      const isTitle = st.screen === "title";
      const isLaunching = st.screen === "launching";
      const isPlaying = st.screen === "playing";
      this.modalTitle.classList.toggle("hidden", !isTitle);
      this.topHud.classList.toggle("hidden", isTitle);
      this.bottomConsole.classList.toggle("hidden", !isPlaying);
      this.launchStrip.classList.toggle("hidden", !isLaunching);
      this.modalArch.classList.toggle("hidden", st.screen !== "architecture");
      this.modalSetback.classList.toggle("hidden", st.screen !== "setback");
      this.modalDebrief.classList.toggle("hidden", st.screen !== "debrief");
      this.modalEnd.classList.toggle("hidden", st.screen !== "gameover");
      if (isTitle) {
        if (st.highScore > 0) {
          const dateNote = st.bestLandingDate ? ` \u2022 BEST LANDING: ${st.bestLandingDate}` : "";
          this.titleBestRecord.textContent = `HIGH SCORE: ${st.highScore}${dateNote}`;
        } else {
          this.titleBestRecord.textContent = "PLEDGE: LAND A CREW ON THE MOON BEFORE DEC 1969";
        }
        return;
      }
      const mission = this.sim.getCurrentMission();
      const monthsLeft = Math.max(0, st.deadlineMonth - st.monthIndex);
      const pctElapsed = Math.min(100, Math.round(st.monthIndex / st.deadlineMonth * 100));
      this.hudDate.textContent = formatProgramDate(st.monthIndex);
      this.hudMonthsLeft.textContent = `${monthsLeft} MO LEFT`;
      this.hudMonthsLeft.style.color = monthsLeft <= 18 ? "var(--danger)" : "var(--amber)";
      this.hudTimelineFill.style.width = `${pctElapsed}%`;
      this.hudPhase.textContent = mission.phase;
      this.hudBudget.textContent = `$${st.budget}M`;
      this.hudScore.textContent = `${st.score}`;
      this.btnSpinoffs.textContent = `SPIN-OFFS (${st.unlockedSpinoffs.length}/${SPINOFFS.length})`;
      if (isPlaying) {
        this.renderPlanningConsole(st);
      } else if (isLaunching && st.launch) {
        this.renderTelemetry(st.launch);
      } else if (st.screen === "architecture") {
        this.renderArchitectureModal(st);
      } else if (st.screen === "setback" && st.activeSetback) {
        this.renderSetbackModal(st);
      } else if (st.screen === "debrief" && st.debrief) {
        this.renderDebriefModal(st);
      } else if (st.screen === "gameover") {
        this.renderEndModal(st);
      }
    }
    renderPlanningConsole(st) {
      const mission = this.sim.getCurrentMission();
      const reliability = this.sim.computeReliability();
      this.missionStepBadge.textContent = `MISSION ${mission.index + 1} / ${MISSIONS.length}`;
      this.missionName.textContent = `${mission.name} \u2014 ${mission.subtitle}`;
      this.missionDesc.textContent = mission.description;
      const reqs = [
        { label: "HEAT", cur: st.rd.heatShields, need: mission.reqHeat },
        { label: "GUID", cur: st.rd.guidance, need: mission.reqGuidance },
        { label: "SAFE", cur: st.rd.safety, need: mission.reqSafety }
      ];
      this.missionReqs.innerHTML = reqs.map((r) => {
        const cls = r.cur >= r.need ? "req-pill met" : "req-pill warn";
        return `<span class="${cls}">${r.label} LV ${r.cur}/${r.need}</span>`;
      }).join("");
      const arch = this.sim.getArchitectureDef();
      if (arch) {
        this.archSummary.classList.remove("hidden");
        this.archSummary.innerHTML = `<span class="req-pill met">ARCH: ${arch.shortName} (${arch.payloadTons}t)</span>`;
      } else {
        this.archSummary.classList.add("hidden");
      }
      const pillars = ["heatShields", "guidance", "safety"];
      this.rdList.innerHTML = "";
      for (const p of pillars) {
        const info = PILLAR_INFO[p];
        const lvl = st.rd[p];
        const canBuy = lvl < MAX_RD_LEVEL && st.budget >= RD_LEVEL_COST;
        const row = document.createElement("div");
        row.className = "rd-row";
        let pipsHtml = "";
        for (let i = 1; i <= MAX_RD_LEVEL; i++) {
          pipsHtml += `<span class="rd-pip ${i <= lvl ? "filled" : ""}"></span>`;
        }
        row.innerHTML = `
        <div class="rd-meta">
          <div class="rd-name-row">
            <span class="rd-name">${info.name}</span>
            <span class="rd-lvl">LV ${lvl} / ${MAX_RD_LEVEL}</span>
          </div>
          <div class="rd-pips">${pipsHtml}</div>
        </div>
        <div class="rd-controls">
          <button class="btn btn-step" type="button" ${canBuy ? "" : "disabled"}>
            ${lvl >= MAX_RD_LEVEL ? "MAX" : "+$40M"}
          </button>
        </div>
      `;
        const btn = row.querySelector("button");
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.sim.investPillar(p);
        });
        this.rdList.appendChild(row);
      }
      this.launchDurationBadge.textContent = `+${mission.baseMonths} MO \u2022 $${mission.baseCost}M`;
      this.reliabilityVal.textContent = `${reliability}%`;
      this.reliabilityVal.style.color = reliability >= 80 ? "var(--phosphor)" : reliability >= 60 ? "var(--amber)" : "var(--danger)";
      const dockingStr = st.geminiDockingMastered ? "MASTERED (APOLLO 11 READY)" : "PENDING GEMINI VIII";
      this.launchMeta.innerHTML = `Gemini Docking: <strong style="color:${st.geminiDockingMastered ? "var(--phosphor)" : "var(--amber)"}">${dockingStr}</strong><br/>Crew Safety Margin: ${st.lives} / 2`;
    }
    renderTelemetry(l) {
      this.telemPhase.textContent = l.stageLabel;
      this.telemAlt.textContent = `${l.altitudeKm.toLocaleString()} km`;
      this.telemVel.textContent = `${l.velocityMs.toLocaleString()} m/s`;
      this.telemRng.textContent = `${l.downrangeKm.toLocaleString()} km`;
      this.telemStatus.textContent = l.statusText;
      this.telemStatus.className = l.statusText.includes("ABORT") ? "hud-value danger" : l.statusText.includes("CAUTION") ? "hud-value amber" : "hud-value";
    }
    renderArchitectureModal(st) {
      this.archGrid.innerHTML = "";
      for (const arch of ARCHITECTURES) {
        const card = document.createElement("div");
        card.className = `arch-card ${arch.recommended ? "recommended" : ""}`;
        const lorNote = arch.id === "lor" && st.geminiDockingMastered ? '<li>Docking Bonus: <strong style="color:var(--phosphor);">+16% Reliability</strong></li>' : `<li>Reliability Mod: <strong>${arch.reliabilityBonus >= 0 ? "+" : ""}${arch.reliabilityBonus}%</strong></li>`;
        card.innerHTML = `
        <div>
          <h3 class="arch-title">${arch.name}</h3>
          <span class="arch-tag">${arch.tag}</span>
          <ul class="arch-stats" style="margin-top:8px;">
            <li>Payload Mass: <strong>${arch.payloadTons} metric tons</strong></li>
            <li>Dev Time: <strong style="color:var(--amber);">+${arch.devMonths} months</strong></li>
            <li>R&amp;D Cost: <strong>$${arch.rdCost}M</strong></li>
            ${lorNote}
          </ul>
          <p class="arch-desc" style="margin:8px 0 0;">${arch.description}</p>
        </div>
        <button class="btn ${arch.recommended ? "btn-primary" : ""}" type="button">
          SELECT ${arch.shortName}
        </button>
      `;
        card.querySelector("button").addEventListener("click", () => {
          this.sim.selectArchitecture(arch.id);
        });
        this.archGrid.appendChild(card);
      }
    }
    renderSetbackModal(st) {
      const sb = st.activeSetback;
      this.setbackTitle.textContent = sb.title.toUpperCase();
      this.setbackDesc.textContent = sb.description;
      this.setbackSafeInfo.textContent = `Costs +${sb.reviewMonths} months and $${sb.reviewCost}M to inspect and redesign before launch. Fixes the flaw and grants +12% launch reliability.`;
      this.setbackRiskInfo.textContent = `0 months delay now, but launches with the flaw active (${Math.round(
        sb.skipFailChance * 100
      )}% failure risk). Failure triggers a ${sb.redesignDelayMonths}-month redesign delay and costs 1 Crew Safety Margin.`;
    }
    renderDebriefModal(st) {
      const d = st.debrief;
      this.debriefEyebrow.textContent = d.success ? "MISSION ACCOMPLISHED" : "PROGRAM DELAY & REDESIGN";
      this.debriefTitle.textContent = d.title;
      this.debriefTitle.style.color = d.success ? "var(--phosphor)" : "var(--danger)";
      this.debriefSummary.textContent = d.summary;
      const pills = [
        `<span class="req-pill ${d.success ? "met" : "warn"}">+${d.monthsElapsed} MONTHS</span>`,
        `<span class="req-pill met">+$${d.budgetGrant}M FUNDING</span>`
      ];
      if (d.scoreDelta > 0) {
        pills.push(`<span class="req-pill met">+${d.scoreDelta} SCORE</span>`);
      }
      this.debriefStats.innerHTML = pills.join("");
      if (d.newlyUnlockedSpinoffs.length > 0) {
        this.debriefSpinoffs.classList.remove("hidden");
        this.debriefSpinoffs.innerHTML = d.newlyUnlockedSpinoffs.map(
          (sp) => `<div class="spinoff-item unlocked"><div class="spinoff-name"><span>NEW SPIN-OFF: ${sp.name}</span><span class="spinoff-status">UNLOCKED</span></div><div class="spinoff-note">${sp.description}</div></div>`
        ).join("");
      } else {
        this.debriefSpinoffs.classList.add("hidden");
        this.debriefSpinoffs.innerHTML = "";
      }
    }
    renderSpinoffsModal(st) {
      this.spinoffGrid.innerHTML = SPINOFFS.map((sp) => {
        const unlocked = st.unlockedSpinoffs.includes(sp.id);
        const pillarName = PILLAR_INFO[sp.pillar].name;
        return `
        <div class="spinoff-item ${unlocked ? "unlocked" : ""}">
          <div class="spinoff-name">
            <span>${sp.name}</span>
            <span class="spinoff-status">${unlocked ? "UNLOCKED" : `${pillarName.toUpperCase()} LV ${sp.reqLevel}`}</span>
          </div>
          <div class="spinoff-note">${sp.description}</div>
        </div>
      `;
      }).join("");
    }
    renderEndModal(st) {
      this.endEyebrow.textContent = st.victory ? "1961 LUNAR PLEDGE FULFILLED" : "PROGRAM TERMINATED";
      this.endTitle.textContent = st.victory ? "THE EAGLE HAS LANDED" : "MISSION OBJECTIVE MISSED";
      this.endTitle.style.color = st.victory ? "var(--phosphor)" : "var(--danger)";
      this.endSummary.textContent = st.endReason;
      const archName = this.sim.getArchitectureDef()?.shortName ?? "N/A";
      this.endMetrics.innerHTML = `
      <span class="badge-chip">FINAL DATE: ${formatProgramDate(st.monthIndex)}</span>
      <span class="badge-chip">SCORE: ${st.score}</span>
      <span class="badge-chip">ARCHITECTURE: ${archName}</span>
      <span class="badge-chip">SPIN-OFFS: ${st.unlockedSpinoffs.length}/${SPINOFFS.length}</span>
    `;
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new ProgramSim();
    const audio = new RetroAudio();
    await Promise.all([sim.hydrateLifetime(), audio.init()]);
    sim.on("sfx", (name) => {
      audio.play(name);
    });
    const onFirstGesture = () => {
      audio.unlockAndStartBgm();
    };
    window.addEventListener("pointerdown", onFirstGesture, { once: true });
    const ui = new ConsoleUI(sim, audio);
    void ui;
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#060b13",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [TelemetryScene]
    });
    game.scene.start("TelemetryScene", { sim });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    window.game = {
      get state() {
        return sim.state;
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
      },
      pause() {
        sim.pause();
      },
      resume() {
        sim.resume();
      },
      startGame() {
        sim.startGame();
      },
      selectArchitecture(id) {
        sim.selectArchitecture(id);
      },
      resolveSetback(runReview) {
        sim.resolveSetback(runReview);
      },
      launchCurrentMission() {
        sim.launchCurrentMission();
      },
      investPillar(pillar) {
        return sim.investPillar(pillar);
      },
      advanceResearchQuarter() {
        sim.advanceResearchQuarter();
      },
      continueDebrief() {
        sim.continueDebrief();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTN2Z3JaUS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vc3JjL2RhdGEudHMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lL1RlbGVtZXRyeVNjZW5lLnRzIiwgIi4uL3NyYy91aS9Db25zb2xlVUkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFByb2dyYW1TaW0gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgUmV0cm9BdWRpbywgU2Z4TmFtZSB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgVGVsZW1ldHJ5U2NlbmUgfSBmcm9tICcuL3NjZW5lL1RlbGVtZXRyeVNjZW5lJztcbmltcG9ydCB7IENvbnNvbGVVSSB9IGZyb20gJy4vdWkvQ29uc29sZVVJJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gcHJvY2VlZCB3aXRoIGZhbGxiYWNrIGZvbnRzXG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IFByb2dyYW1TaW0oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgUmV0cm9BdWRpbygpO1xuICBhd2FpdCBQcm9taXNlLmFsbChbc2ltLmh5ZHJhdGVMaWZldGltZSgpLCBhdWRpby5pbml0KCldKTtcblxuICBzaW0ub24oJ3NmeCcsIChuYW1lOiBTZnhOYW1lKSA9PiB7XG4gICAgYXVkaW8ucGxheShuYW1lKTtcbiAgfSk7XG5cbiAgLy8gVW5sb2NrIGF1ZGlvIG9uIGZpcnN0IHVzZXIgZ2VzdHVyZSBhbnl3aGVyZVxuICBjb25zdCBvbkZpcnN0R2VzdHVyZSA9ICgpID0+IHtcbiAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICB9O1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkZpcnN0R2VzdHVyZSwgeyBvbmNlOiB0cnVlIH0pO1xuXG4gIGNvbnN0IHVpID0gbmV3IENvbnNvbGVVSShzaW0sIGF1ZGlvKTtcbiAgdm9pZCB1aTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMwNjBiMTMnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtUZWxlbWV0cnlTY2VuZV0sXG4gIH0pO1xuXG4gIGdhbWUuc2NlbmUuc3RhcnQoJ1RlbGVtZXRyeVNjZW5lJywgeyBzaW0gfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBmLWluc3BlY3QgLyBwZi1wbGF5dGVzdFxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc2ltLnN0YXRlO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnBhdXNlKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0ucmVzdW1lKCk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICBzaW0uc3RhcnRHYW1lKCk7XG4gICAgfSxcbiAgICBzZWxlY3RBcmNoaXRlY3R1cmUoaWQpIHtcbiAgICAgIHNpbS5zZWxlY3RBcmNoaXRlY3R1cmUoaWQpO1xuICAgIH0sXG4gICAgcmVzb2x2ZVNldGJhY2socnVuUmV2aWV3KSB7XG4gICAgICBzaW0ucmVzb2x2ZVNldGJhY2socnVuUmV2aWV3KTtcbiAgICB9LFxuICAgIGxhdW5jaEN1cnJlbnRNaXNzaW9uKCkge1xuICAgICAgc2ltLmxhdW5jaEN1cnJlbnRNaXNzaW9uKCk7XG4gICAgfSxcbiAgICBpbnZlc3RQaWxsYXIocGlsbGFyKSB7XG4gICAgICByZXR1cm4gc2ltLmludmVzdFBpbGxhcihwaWxsYXIpO1xuICAgIH0sXG4gICAgYWR2YW5jZVJlc2VhcmNoUXVhcnRlcigpIHtcbiAgICAgIHNpbS5hZHZhbmNlUmVzZWFyY2hRdWFydGVyKCk7XG4gICAgfSxcbiAgICBjb250aW51ZURlYnJpZWYoKSB7XG4gICAgICBzaW0uY29udGludWVEZWJyaWVmKCk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQgeyBBcmNoaXRlY3R1cmVEZWYsIE1pc3Npb25EZWYsIFBpbGxhcklkLCBTZXRiYWNrRGVmLCBTcGlub2ZmRGVmIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBTVEFSVF9ZRUFSID0gMTk2MTtcbmV4cG9ydCBjb25zdCBTVEFSVF9NT05USF8wX0lOREVYRUQgPSA0OyAvLyBNYXkgKDA9SmFuLi40PU1heSlcbmV4cG9ydCBjb25zdCBERUFETElORV9NT05USF9JTkRFWCA9IDEwMzsgLy8gRGVjIDE5NjkgKE1heSAxOTYxICsgMTAzIG1vbnRocylcbmV4cG9ydCBjb25zdCBNQVhfUkRfTEVWRUwgPSA1O1xuZXhwb3J0IGNvbnN0IFJEX0xFVkVMX0NPU1QgPSA0MDsgLy8gJDQwTSBwZXIgbGV2ZWwgdXBncmFkZVxuXG5leHBvcnQgY29uc3QgUElMTEFSX0lORk86IFJlY29yZDxQaWxsYXJJZCwgeyBuYW1lOiBzdHJpbmc7IHNob3J0OiBzdHJpbmc7IHJvbGU6IHN0cmluZyB9PiA9IHtcbiAgaGVhdFNoaWVsZHM6IHtcbiAgICBuYW1lOiAnSGVhdCBTaGllbGRzJyxcbiAgICBzaG9ydDogJ0hFQVQnLFxuICAgIHJvbGU6ICdBYmxhdGl2ZSByZS1lbnRyeSBzdXJ2aXZhbCAmIHRoZXJtYWwgcHJvdGVjdGlvbicsXG4gIH0sXG4gIGd1aWRhbmNlOiB7XG4gICAgbmFtZTogJ0d1aWRhbmNlIENvbXB1dGVycycsXG4gICAgc2hvcnQ6ICdHVUlEJyxcbiAgICByb2xlOiAnT3JiaXRhbCBuYXZpZ2F0aW9uLCBkb2NraW5nICYgbHVuYXIgbGFuZGluZyBhY2N1cmFjeScsXG4gIH0sXG4gIHNhZmV0eToge1xuICAgIG5hbWU6ICdDcmV3IFNhZmV0eSBSZXZpZXdzJyxcbiAgICBzaG9ydDogJ1NBRkUnLFxuICAgIHJvbGU6ICdDYXRjaGVzIGRlc2lnbiBmbGF3cyAmIGN1dHMgc2V0YmFjayByaXNrJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBNSVNTSU9OUzogTWlzc2lvbkRlZltdID0gW1xuICB7XG4gICAgaWQ6ICdtZXJjdXJ5LTMnLFxuICAgIGluZGV4OiAwLFxuICAgIG5hbWU6ICdNZXJjdXJ5LVJlZHN0b25lIDMnLFxuICAgIHBoYXNlOiAnTUVSQ1VSWScsXG4gICAgc3VidGl0bGU6ICdTdWJvcmJpdGFsIEZsaWdodCcsXG4gICAgZGVzY3JpcHRpb246ICdQcm92ZSBodW1hbiBzcGFjZWZsaWdodCBhbmQgc3Vib3JiaXRhbCBhYmxhdGl2ZSBoZWF0LXNoaWVsZCByZS1lbnRyeS4nLFxuICAgIHNwcml0ZUtleTogJ21lcmN1cnlfcm9ja2V0JyxcbiAgICBmbGlnaHRQcm9maWxlOiAnc3Vib3JiaXRhbCcsXG4gICAgYmFzZU1vbnRoczogNSxcbiAgICBiYXNlQ29zdDogMjAsXG4gICAgZ3JhbnRSZXdhcmQ6IDEyMCxcbiAgICBzY29yZVJld2FyZDogNTAwLFxuICAgIHJlcUhlYXQ6IDEsXG4gICAgcmVxR3VpZGFuY2U6IDAsXG4gICAgcmVxU2FmZXR5OiAxLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtZXJjdXJ5LTYnLFxuICAgIGluZGV4OiAxLFxuICAgIG5hbWU6ICdNZXJjdXJ5LUF0bGFzIDYnLFxuICAgIHBoYXNlOiAnTUVSQ1VSWScsXG4gICAgc3VidGl0bGU6ICdPcmJpdGFsIEZsaWdodCcsXG4gICAgZGVzY3JpcHRpb246ICdBY2hpZXZlIHRocmVlIEVhcnRoIG9yYml0cyBhbmQgdmFsaWRhdGUgaGlnaC1lbmVyZ3kgb3JiaXRhbCBoZWF0IHNoaWVsZHMuJyxcbiAgICBzcHJpdGVLZXk6ICdtZXJjdXJ5X3JvY2tldCcsXG4gICAgZmxpZ2h0UHJvZmlsZTogJ2xlbycsXG4gICAgYmFzZU1vbnRoczogOCxcbiAgICBiYXNlQ29zdDogMzAsXG4gICAgZ3JhbnRSZXdhcmQ6IDE1MCxcbiAgICBzY29yZVJld2FyZDogNzUwLFxuICAgIHJlcUhlYXQ6IDIsXG4gICAgcmVxR3VpZGFuY2U6IDEsXG4gICAgcmVxU2FmZXR5OiAxLFxuICB9LFxuICB7XG4gICAgaWQ6ICdnZW1pbmktNicsXG4gICAgaW5kZXg6IDIsXG4gICAgbmFtZTogJ0dlbWluaSBWSS1BIC8gVklJJyxcbiAgICBwaGFzZTogJ0dFTUlOSScsXG4gICAgc3VidGl0bGU6ICdPcmJpdGFsIFJlbmRlenZvdXMnLFxuICAgIGRlc2NyaXB0aW9uOiAnRXhlY3V0ZSBwcmVjaXNpb24gb3JiaXRhbCBwaGFzaW5nIGFuZCBzdGF0aW9uLWtlZXBpbmcgd2l0aCBhIHRhcmdldCBjcmFmdC4nLFxuICAgIHNwcml0ZUtleTogJ2dlbWluaV9jYXBzdWxlJyxcbiAgICBmbGlnaHRQcm9maWxlOiAncmVuZGV6dm91cycsXG4gICAgYmFzZU1vbnRoczogMTAsXG4gICAgYmFzZUNvc3Q6IDQwLFxuICAgIGdyYW50UmV3YXJkOiAxODAsXG4gICAgc2NvcmVSZXdhcmQ6IDEwMDAsXG4gICAgcmVxSGVhdDogMixcbiAgICByZXFHdWlkYW5jZTogMixcbiAgICByZXFTYWZldHk6IDIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2dlbWluaS04JyxcbiAgICBpbmRleDogMyxcbiAgICBuYW1lOiAnR2VtaW5pIFZJSUknLFxuICAgIHBoYXNlOiAnR0VNSU5JJyxcbiAgICBzdWJ0aXRsZTogJ09yYml0YWwgRG9ja2luZycsXG4gICAgZGVzY3JpcHRpb246ICdEb2NrIHdpdGggdGhlIEFnZW5hIHRhcmdldCB2ZWhpY2xlLiBNYXN0ZXJpbmcgZG9ja2luZyB1bmxvY2tzIEFwb2xsbyAxMSAmIExPUi4nLFxuICAgIHNwcml0ZUtleTogJ2dlbWluaV9jYXBzdWxlJyxcbiAgICBmbGlnaHRQcm9maWxlOiAnZG9ja2luZycsXG4gICAgYmFzZU1vbnRoczogMTAsXG4gICAgYmFzZUNvc3Q6IDQ1LFxuICAgIGdyYW50UmV3YXJkOiAyMjAsXG4gICAgc2NvcmVSZXdhcmQ6IDE0MDAsXG4gICAgcmVxSGVhdDogMixcbiAgICByZXFHdWlkYW5jZTogMyxcbiAgICByZXFTYWZldHk6IDIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Fwb2xsby04JyxcbiAgICBpbmRleDogNCxcbiAgICBuYW1lOiAnQXBvbGxvIDgnLFxuICAgIHBoYXNlOiAnQVBPTExPJyxcbiAgICBzdWJ0aXRsZTogJ0x1bmFyIE9yYml0IFJlY29uJyxcbiAgICBkZXNjcmlwdGlvbjogJ0ZpcmUgVHJhbnMtTHVuYXIgSW5qZWN0aW9uLCBvcmJpdCB0aGUgTW9vbiwgYW5kIHN1cnZpdmUgMTEga20vcyBsdW5hciByZS1lbnRyeS4nLFxuICAgIHNwcml0ZUtleTogJ3NhdHVybl92JyxcbiAgICBmbGlnaHRQcm9maWxlOiAnbHVuYXJfb3JiaXQnLFxuICAgIGJhc2VNb250aHM6IDEyLFxuICAgIGJhc2VDb3N0OiA2MCxcbiAgICBncmFudFJld2FyZDogMjQwLFxuICAgIHNjb3JlUmV3YXJkOiAxODAwLFxuICAgIHJlcUhlYXQ6IDQsXG4gICAgcmVxR3VpZGFuY2U6IDQsXG4gICAgcmVxU2FmZXR5OiAzLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhcG9sbG8tMTEnLFxuICAgIGluZGV4OiA1LFxuICAgIG5hbWU6ICdBcG9sbG8gMTEnLFxuICAgIHBoYXNlOiAnQVBPTExPJyxcbiAgICBzdWJ0aXRsZTogJ0x1bmFyIExhbmRpbmcgJiBSZXR1cm4nLFxuICAgIGRlc2NyaXB0aW9uOiAnTGFuZCB0aGUgTHVuYXIgTW9kdWxlIG9uIHRoZSBTZWEgb2YgVHJhbnF1aWxpdHkgYW5kIHJldHVybiB0aGUgY3JldyBzYWZlbHkgYmVmb3JlIDE5NzAuJyxcbiAgICBzcHJpdGVLZXk6ICdzYXR1cm5fdicsXG4gICAgZmxpZ2h0UHJvZmlsZTogJ2x1bmFyX2xhbmRpbmcnLFxuICAgIGJhc2VNb250aHM6IDEwLFxuICAgIGJhc2VDb3N0OiA3MCxcbiAgICBncmFudFJld2FyZDogMCxcbiAgICBzY29yZVJld2FyZDogMzUwMCxcbiAgICByZXFIZWF0OiA0LFxuICAgIHJlcUd1aWRhbmNlOiA1LFxuICAgIHJlcVNhZmV0eTogNCxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBBUkNISVRFQ1RVUkVTOiBBcmNoaXRlY3R1cmVEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnZGlyZWN0JyxcbiAgICBuYW1lOiAnRGlyZWN0IEFzY2VudCcsXG4gICAgc2hvcnROYW1lOiAnRElSRUNUJyxcbiAgICB0YWc6ICdOT1ZBIFNVUEVSLUhFQVZZJyxcbiAgICBwYXlsb2FkVG9uczogMTgwLFxuICAgIGRldk1vbnRoczogMTgsXG4gICAgcmRDb3N0OiAxMTAsXG4gICAgcmVsaWFiaWxpdHlCb251czogLTYsXG4gICAgcmVjb21tZW5kZWQ6IGZhbHNlLFxuICAgIGRlc2NyaXB0aW9uOiAnTGF1bmNoIG9uZSBjb2xvc3NhbCBOb3ZhIHJvY2tldCBzdHJhaWdodCB0byB0aGUgTW9vbiBhbmQgbGFuZCB0aGUgZW50aXJlIHJldHVybiBzaGlwLiBBdm9pZHMgZG9ja2luZywgYnV0IGRlbWFuZHMgaW1tZW5zZSBtYXNzIGFuZCBsb25nIGRlbGF5cy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlb3InLFxuICAgIG5hbWU6ICdFYXJ0aCBPcmJpdCBSZW5kZXp2b3VzJyxcbiAgICBzaG9ydE5hbWU6ICdFT1InLFxuICAgIHRhZzogJ0RVQUwgTEFVTkNIJyxcbiAgICBwYXlsb2FkVG9uczogMTM1LFxuICAgIGRldk1vbnRoczogMTIsXG4gICAgcmRDb3N0OiA4MCxcbiAgICByZWxpYWJpbGl0eUJvbnVzOiAyLFxuICAgIHJlY29tbWVuZGVkOiBmYWxzZSxcbiAgICBkZXNjcmlwdGlvbjogJ0xhdW5jaCBmdWVsIHRhbmtlciBhbmQgc3BhY2VjcmFmdCBzZXBhcmF0ZWx5LCB0aGVuIGFzc2VtYmxlIGFuZCByZWZ1ZWwgaW4gRWFydGggb3JiaXQuIEN1dHMgcm9ja2V0IHNpemUsIGJ1dCByZXF1aXJlcyB0d28gZmxhd2xlc3MgbGF1bmNoZXMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbG9yJyxcbiAgICBuYW1lOiAnTHVuYXIgT3JiaXQgUmVuZGV6dm91cycsXG4gICAgc2hvcnROYW1lOiAnTE9SJyxcbiAgICB0YWc6ICdPUFRJTUFMIFx1MjAyMiBHRU1JTkkgRE9DS0lORycsXG4gICAgcGF5bG9hZFRvbnM6IDQ1LFxuICAgIGRldk1vbnRoczogNixcbiAgICByZENvc3Q6IDUwLFxuICAgIHJlbGlhYmlsaXR5Qm9udXM6IDEwLFxuICAgIHJlY29tbWVuZGVkOiB0cnVlLFxuICAgIGRlc2NyaXB0aW9uOiAnU2VuZCBhIHNpbmdsZSBTYXR1cm4gViB3aXRoIGEgbGlnaHR3ZWlnaHQgTHVuYXIgTW9kdWxlIHRoYXQgZGV0YWNoZXMgaW4gbHVuYXIgb3JiaXQuIEZhc3Rlc3QsIGxvd2VzdCBtYXNzLCBhbmQgdW5sb2NrZWQgYXQgcGVhayBlZmZpY2llbmN5IGJ5IEdlbWluaSBkb2NraW5nLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgU1BJTk9GRlM6IFNwaW5vZmZEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnZnJlZXplLWRyaWVkJyxcbiAgICBuYW1lOiAnRnJlZXplLURyaWVkIEZvb2QnLFxuICAgIHBpbGxhcjogJ3NhZmV0eScsXG4gICAgcmVxTGV2ZWw6IDEsXG4gICAgeWVhck5vdGU6ICdDcmV3IExpZmUgU3VwcG9ydCcsXG4gICAgZGVzY3JpcHRpb246ICdWYWN1dW0tZGVoeWRyYXRlZCByYXRpb25zIHByZXNlcnZlZCA5OCUgb2YgbnV0cmllbnRzIGF0IDIwJSB3ZWlnaHQgZm9yIGxvbmctZHVyYXRpb24gZmxpZ2h0cyBhbmQgZW1lcmdlbmN5IHJlbGllZi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0aGVybWFsLWZvaWwnLFxuICAgIG5hbWU6ICdUaGVybWFsIEZvaWwgSW5zdWxhdGlvbicsXG4gICAgcGlsbGFyOiAnaGVhdFNoaWVsZHMnLFxuICAgIHJlcUxldmVsOiAyLFxuICAgIHllYXJOb3RlOiAnQ3J5b2dlbmljICYgVGhlcm1hbCcsXG4gICAgZGVzY3JpcHRpb246ICdBbHVtaW5pemVkIE15bGFyIHJhZGlhbnQgYmFycmllcnMgZW5naW5lZXJlZCBmb3Igc3BhY2VjcmFmdCBiZWNhbWUgZW1lcmdlbmN5IHNwYWNlIGJsYW5rZXRzIGFuZCBob21lIGluc3VsYXRpb24uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnaW50ZWdyYXRlZC1jaXJjdWl0cycsXG4gICAgbmFtZTogJ0ludGVncmF0ZWQgQ2lyY3VpdHMnLFxuICAgIHBpbGxhcjogJ2d1aWRhbmNlJyxcbiAgICByZXFMZXZlbDogMixcbiAgICB5ZWFyTm90ZTogJ0Fwb2xsbyBHdWlkYW5jZSBDb21wdXRlcicsXG4gICAgZGVzY3JpcHRpb246ICdOQVNBIHB1cmNoYXNlZCBvdmVyIDYwJSBvZiBlYXJseSBVLlMuIG1pY3JvY2hpcHMgZm9yIHRoZSBBR0MsIGFjY2VsZXJhdGluZyBTaWxpY29uIFZhbGxleSBhbmQgbW9kZXJuIGNvbXB1dGluZy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmbGFtZS10ZXh0aWxlcycsXG4gICAgbmFtZTogJ0ZsYW1lLVJlc2lzdGFudCBUZXh0aWxlcycsXG4gICAgcGlsbGFyOiAnc2FmZXR5JyxcbiAgICByZXFMZXZlbDogMixcbiAgICB5ZWFyTm90ZTogJ0NhYmluIFNhZmV0eSBSZXZpZXcnLFxuICAgIGRlc2NyaXB0aW9uOiAnTm9uLWZsYW1tYWJsZSBCZXRhLWNsb3RoIGFuZCBQQkkgZmFicmljcyBjcmVhdGVkIGFmdGVyIGNhcHN1bGUgZmlyZS1zYWZldHkgcmV2aWV3cyBub3cgcHJvdGVjdCBmaXJlZmlnaHRlcnMgd29ybGR3aWRlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvcmRsZXNzLXRvb2xzJyxcbiAgICBuYW1lOiAnQ29yZGxlc3MgUG93ZXIgVG9vbHMnLFxuICAgIHBpbGxhcjogJ2d1aWRhbmNlJyxcbiAgICByZXFMZXZlbDogMyxcbiAgICB5ZWFyTm90ZTogJ0x1bmFyIFN1cmZhY2UgT3BzJyxcbiAgICBkZXNjcmlwdGlvbjogJ0hpZ2gtdG9ycXVlIGJhdHRlcnktcG93ZXJlZCBsdW5hciBjb3JlIGRyaWxscyBsZWQgZGlyZWN0bHkgdG8gbW9kZXJuIGNvcmRsZXNzIGRyaWxscyBhbmQgc3VyZ2ljYWwgaW5zdHJ1bWVudHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbWVtb3J5LWZvYW0nLFxuICAgIG5hbWU6ICdNZW1vcnkgRm9hbSAoVGVtcGVyIEZvYW0pJyxcbiAgICBwaWxsYXI6ICdoZWF0U2hpZWxkcycsXG4gICAgcmVxTGV2ZWw6IDQsXG4gICAgeWVhck5vdGU6ICdDcmFzaCAmIFJlLWVudHJ5IEN1c2hpb25pbmcnLFxuICAgIGRlc2NyaXB0aW9uOiAnVmlzY29lbGFzdGljIHNob2NrLWFic29yYmluZyBmb2FtIGRldmVsb3BlZCBmb3IgYXN0cm9uYXV0IGltcGFjdCBzZWF0cyBiZWNhbWUgbWVkaWNhbCBhbmQgY29uc3VtZXIgbWVtb3J5IGZvYW0uJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBTRVRCQUNLUzogU2V0YmFja0RlZltdID0gW1xuICB7XG4gICAgaWQ6ICdoZWF0LWFibGF0aXZlJyxcbiAgICBwaGFzZTogJ01FUkNVUlknLFxuICAgIHBpbGxhcjogJ2hlYXRTaGllbGRzJyxcbiAgICB0aXRsZTogJ0hlYXQgU2hpZWxkIEFibGF0aXZlIERlbGFtaW5hdGlvbicsXG4gICAgZGVzY3JpcHRpb246ICdXaW5kLXR1bm5lbCBhcmMtamV0IHRlc3RzIGRldGVjdGVkIG1pY3JvLWZyYWN0dXJlcyBpbiB0aGUgZmliZXJnbGFzcyBoZWF0LXNoaWVsZCBib25kaW5nIHJlc2luIHVuZGVyIHBlYWsgcmUtZW50cnkgaGVhdGluZy4nLFxuICAgIHJldmlld01vbnRoczogMixcbiAgICByZXZpZXdDb3N0OiAyNSxcbiAgICBza2lwRmFpbENoYW5jZTogMC42MixcbiAgICByZWRlc2lnbkRlbGF5TW9udGhzOiA2LFxuICB9LFxuICB7XG4gICAgaWQ6ICdnZW1pbmktdGhydXN0ZXInLFxuICAgIHBoYXNlOiAnR0VNSU5JJyxcbiAgICBwaWxsYXI6ICdndWlkYW5jZScsXG4gICAgdGl0bGU6ICdPQU1TIERvY2tpbmcgVGhydXN0ZXIgU2hvcnQgQ2lyY3VpdCcsXG4gICAgZGVzY3JpcHRpb246ICdBIHdpcmluZyBoYXJuZXNzIGZhdWx0IGluIHRoZSBhdHRpdHVkZSB0aHJ1c3RlciByaW5nIGNhdXNlZCBhbiB1bmNvbW1hbmRlZCByb2xsIHJhdGUgZHVyaW5nIGRvY2tpbmcgc2ltdWxhdG9yIHRyaWFscy4nLFxuICAgIHJldmlld01vbnRoczogMyxcbiAgICByZXZpZXdDb3N0OiAzMCxcbiAgICBza2lwRmFpbENoYW5jZTogMC42OCxcbiAgICByZWRlc2lnbkRlbGF5TW9udGhzOiA2LFxuICB9LFxuICB7XG4gICAgaWQ6ICdhcG9sbG8td2lyaW5nJyxcbiAgICBwaGFzZTogJ0FQT0xMTycsXG4gICAgcGlsbGFyOiAnc2FmZXR5JyxcbiAgICB0aXRsZTogJ1B1cmUtT3h5Z2VuIENhYmluIFdpcmluZyBIYXphcmQnLFxuICAgIGRlc2NyaXB0aW9uOiAnU2FmZXR5IGluc3BlY3RvcnMgZmxhZ2dlZCBmcmF5ZWQgc2lsdmVyLXBsYXRlZCBjb3BwZXIgd2lyaW5nIG5lYXIgY29tYnVzdGlibGUgVmVsY3JvIGluc2lkZSB0aGUgcHJlc3N1cml6ZWQgY29tbWFuZCBtb2R1bGUuJyxcbiAgICByZXZpZXdNb250aHM6IDMsXG4gICAgcmV2aWV3Q29zdDogMzUsXG4gICAgc2tpcEZhaWxDaGFuY2U6IDAuNzgsXG4gICAgcmVkZXNpZ25EZWxheU1vbnRoczogOCxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXBvbGxvLWFnYycsXG4gICAgcGhhc2U6ICdBUE9MTE8nLFxuICAgIHBpbGxhcjogJ2d1aWRhbmNlJyxcbiAgICB0aXRsZTogJ0d1aWRhbmNlIFJhZGFyIEludGVycnVwdCBPdmVybG9hZCcsXG4gICAgZGVzY3JpcHRpb246ICdSZW5kZXp2b3VzIHJhZGFyIHRlbGVtZXRyeSBmbG9vZGVkIHRoZSBBcG9sbG8gR3VpZGFuY2UgQ29tcHV0ZXIgcHJpb3JpdHkgc2NoZWR1bGVyIHdpdGggMTIwMiBleGVjdXRpdmUgb3ZlcmZsb3cgYWxhcm1zLicsXG4gICAgcmV2aWV3TW9udGhzOiAyLFxuICAgIHJldmlld0Nvc3Q6IDMwLFxuICAgIHNraXBGYWlsQ2hhbmNlOiAwLjY1LFxuICAgIHJlZGVzaWduRGVsYXlNb250aHM6IDcsXG4gIH0sXG5dO1xuXG5jb25zdCBNT05USF9OQU1FUyA9IFsnSkFOJywgJ0ZFQicsICdNQVInLCAnQVBSJywgJ01BWScsICdKVU4nLCAnSlVMJywgJ0FVRycsICdTRVAnLCAnT0NUJywgJ05PVicsICdERUMnXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGZvcm1hdFByb2dyYW1EYXRlKG1vbnRoSW5kZXg6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IHRvdGFsTW9udGhzID0gU1RBUlRfWUVBUiAqIDEyICsgU1RBUlRfTU9OVEhfMF9JTkRFWEVEICsgbW9udGhJbmRleDtcbiAgY29uc3QgeWVhciA9IE1hdGguZmxvb3IodG90YWxNb250aHMgLyAxMik7XG4gIGNvbnN0IG1vbnRoID0gdG90YWxNb250aHMgJSAxMjtcbiAgcmV0dXJuIGAke01PTlRIX05BTUVTW21vbnRoXX0gJHt5ZWFyfWA7XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlLCByZWdpc3RlckF1dG9TYXZlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQge1xuICBBUkNISVRFQ1RVUkVTLFxuICBERUFETElORV9NT05USF9JTkRFWCxcbiAgTUFYX1JEX0xFVkVMLFxuICBNSVNTSU9OUyxcbiAgUkRfTEVWRUxfQ09TVCxcbiAgU0VUQkFDS1MsXG4gIFNQSU5PRkZTLFxuICBmb3JtYXRQcm9ncmFtRGF0ZSxcbn0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7XG4gIEFyY2hpdGVjdHVyZURlZixcbiAgQXJjaGl0ZWN0dXJlSWQsXG4gIExhdW5jaFRlbGVtZXRyeVN0YXRlLFxuICBNaXNzaW9uRGVmLFxuICBQaWxsYXJJZCxcbiAgUHJvZ3JhbVN0YXRlLFxuICBTZXRiYWNrRGVmLFxuICBTcGlub2ZmRGVmLFxufSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IFNmeE5hbWUgfSBmcm9tICcuL2F1ZGlvJztcblxuaW50ZXJmYWNlIExpZmV0aW1lU2F2ZSB7XG4gIGhpZ2hTY29yZTogbnVtYmVyO1xuICBiZXN0TGFuZGluZ0RhdGU6IHN0cmluZyB8IG51bGw7XG59XG5cbmNvbnN0IERFRkFVTFRfTElGRVRJTUU6IExpZmV0aW1lU2F2ZSA9IHtcbiAgaGlnaFNjb3JlOiAwLFxuICBiZXN0TGFuZGluZ0RhdGU6IG51bGwsXG59O1xuXG5leHBvcnQgY2xhc3MgUHJvZ3JhbVNpbSBleHRlbmRzIEV2ZW50RW1pdHRlciB7XG4gIHB1YmxpYyBzdGF0ZTogUHJvZ3JhbVN0YXRlO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIHN0YWdlQ3VlUGxheWVkID0gZmFsc2U7XG4gIHByaXZhdGUgZG9ja0N1ZVBsYXllZCA9IGZhbHNlO1xuICBwcml2YXRlIHJuZ1NlZWQgPSAxOTYxMDUyNTtcbiAgcHJpdmF0ZSB1bnN1YkF1dG9TYXZlOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgwLCBudWxsKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRlKGhpZ2hTY29yZTogbnVtYmVyLCBiZXN0TGFuZGluZ0RhdGU6IHN0cmluZyB8IG51bGwpOiBQcm9ncmFtU3RhdGUge1xuICAgIGNvbnN0IGluaXRpYWw6IFByb2dyYW1TdGF0ZSA9IHtcbiAgICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICAgIG1vbnRoSW5kZXg6IDAsXG4gICAgICBkZWFkbGluZU1vbnRoOiBERUFETElORV9NT05USF9JTkRFWCxcbiAgICAgIGJ1ZGdldDogMTIwLFxuICAgICAgc2NvcmU6IDAsXG4gICAgICBsaXZlczogMixcbiAgICAgIG1pc3Npb25JbmRleDogMCxcbiAgICAgIGNvbXBsZXRlZE1pc3Npb25zOiBbXSxcbiAgICAgIGdlbWluaURvY2tpbmdNYXN0ZXJlZDogZmFsc2UsXG4gICAgICBhcmNoaXRlY3R1cmU6IG51bGwsXG4gICAgICByZDoge1xuICAgICAgICBoZWF0U2hpZWxkczogMCxcbiAgICAgICAgZ3VpZGFuY2U6IDAsXG4gICAgICAgIHNhZmV0eTogMCxcbiAgICAgIH0sXG4gICAgICB1bmxvY2tlZFNwaW5vZmZzOiBbXSxcbiAgICAgIGFjdGl2ZVNldGJhY2s6IG51bGwsXG4gICAgICBsYXN0U2V0YmFja1Jlc29sdmVkU2FmZXR5Qm9udXM6IDAsXG4gICAgICBsYXVuY2g6IG51bGwsXG4gICAgICBkZWJyaWVmOiBudWxsLFxuICAgICAgdmljdG9yeTogZmFsc2UsXG4gICAgICBlbmRSZWFzb246ICcnLFxuICAgICAgaGlnaFNjb3JlLFxuICAgICAgYmVzdExhbmRpbmdEYXRlLFxuICAgICAgc2V0YmFja3NUcmlnZ2VyZWRDb3VudDogMCxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBwaGFzZTogJ01FUkNVUlknLFxuICAgICAgICBtaXNzaW9uSW5kZXg6IDAsXG4gICAgICAgIHJlbGlhYmlsaXR5OiA2NSxcbiAgICAgIH0sXG4gICAgfTtcbiAgICBpbml0aWFsLnBsYXllci5yZWxpYWJpbGl0eSA9IHRoaXMuY29tcHV0ZVJlbGlhYmlsaXR5KGluaXRpYWwpO1xuICAgIHJldHVybiBpbml0aWFsO1xuICB9XG5cbiAgYXN5bmMgaHlkcmF0ZUxpZmV0aW1lKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzYXZlZCA9IGF3YWl0IGxvYWRTdGF0ZTxMaWZldGltZVNhdmU+KCdsdW5hcl9vcmJpdF9saWZldGltZScsIERFRkFVTFRfTElGRVRJTUUpO1xuICAgICAgaWYgKHNhdmVkICYmIHR5cGVvZiBzYXZlZCA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5oaWdoU2NvcmUgPSBOdW1iZXIuaXNGaW5pdGUoc2F2ZWQuaGlnaFNjb3JlKSA/IHNhdmVkLmhpZ2hTY29yZSA6IDA7XG4gICAgICAgIHRoaXMuc3RhdGUuYmVzdExhbmRpbmdEYXRlID0gdHlwZW9mIHNhdmVkLmJlc3RMYW5kaW5nRGF0ZSA9PT0gJ3N0cmluZycgPyBzYXZlZC5iZXN0TGFuZGluZ0RhdGUgOiBudWxsO1xuICAgICAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlIHN0b3JhZ2UgZXJyb3JzXG4gICAgfVxuXG4gICAgdGhpcy51bnN1YkF1dG9TYXZlID0gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgICAgICgpID0+ICh7XG4gICAgICAgIGx1bmFyX29yYml0X2xpZmV0aW1lOiB7XG4gICAgICAgICAgaGlnaFNjb3JlOiB0aGlzLnN0YXRlLmhpZ2hTY29yZSxcbiAgICAgICAgICBiZXN0TGFuZGluZ0RhdGU6IHRoaXMuc3RhdGUuYmVzdExhbmRpbmdEYXRlLFxuICAgICAgICB9LFxuICAgICAgfSksXG4gICAgICB7IGludGVydmFsTXM6IDE1MDAwIH1cbiAgICApO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLnVuc3ViQXV0b1NhdmU/LigpO1xuICAgIHRoaXMudW5zdWJBdXRvU2F2ZSA9IG51bGw7XG4gIH1cblxuICBwcml2YXRlIG5leHRSYW5kb20oKTogbnVtYmVyIHtcbiAgICAvLyBEZXRlcm1pbmlzdGljIExDRyBtaXhlZCBzbGlnaHRseSB3aXRoIG1pc3Npb24gc3RhdGVcbiAgICB0aGlzLnJuZ1NlZWQgPSAodGhpcy5ybmdTZWVkICogMTY2NDUyNSArIDEwMTM5MDQyMjMpID4+PiAwO1xuICAgIHJldHVybiB0aGlzLnJuZ1NlZWQgLyA0Mjk0OTY3Mjk2O1xuICB9XG5cbiAgZ2V0Q3VycmVudE1pc3Npb24oKTogTWlzc2lvbkRlZiB7XG4gICAgcmV0dXJuIE1JU1NJT05TW01hdGgubWluKHRoaXMuc3RhdGUubWlzc2lvbkluZGV4LCBNSVNTSU9OUy5sZW5ndGggLSAxKV07XG4gIH1cblxuICBnZXRBcmNoaXRlY3R1cmVEZWYoKTogQXJjaGl0ZWN0dXJlRGVmIHwgbnVsbCB7XG4gICAgaWYgKCF0aGlzLnN0YXRlLmFyY2hpdGVjdHVyZSkgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIEFSQ0hJVEVDVFVSRVMuZmluZCgoYSkgPT4gYS5pZCA9PT0gdGhpcy5zdGF0ZS5hcmNoaXRlY3R1cmUpID8/IG51bGw7XG4gIH1cblxuICBjb21wdXRlUmVsaWFiaWxpdHkoc3Q6IFByb2dyYW1TdGF0ZSA9IHRoaXMuc3RhdGUpOiBudW1iZXIge1xuICAgIGNvbnN0IG0gPSBNSVNTSU9OU1tNYXRoLm1pbihzdC5taXNzaW9uSW5kZXgsIE1JU1NJT05TLmxlbmd0aCAtIDEpXTtcbiAgICBsZXQgcmVsID0gNzI7XG5cbiAgICBjb25zdCBoZWF0RGlmZiA9IHN0LnJkLmhlYXRTaGllbGRzIC0gbS5yZXFIZWF0O1xuICAgIGNvbnN0IGd1aWREaWZmID0gc3QucmQuZ3VpZGFuY2UgLSBtLnJlcUd1aWRhbmNlO1xuICAgIGNvbnN0IHNhZmVEaWZmID0gc3QucmQuc2FmZXR5IC0gbS5yZXFTYWZldHk7XG5cbiAgICByZWwgKz0gaGVhdERpZmYgPj0gMCA/IE1hdGgubWluKGhlYXREaWZmICogNCwgOCkgOiBoZWF0RGlmZiAqIDE0O1xuICAgIHJlbCArPSBndWlkRGlmZiA+PSAwID8gTWF0aC5taW4oZ3VpZERpZmYgKiA0LCA4KSA6IGd1aWREaWZmICogMTQ7XG4gICAgcmVsICs9IHNhZmVEaWZmID49IDAgPyBNYXRoLm1pbihzYWZlRGlmZiAqIDUsIDEwKSA6IHNhZmVEaWZmICogMTI7XG5cbiAgICBpZiAobS5waGFzZSA9PT0gJ0FQT0xMTycgJiYgc3QuYXJjaGl0ZWN0dXJlKSB7XG4gICAgICBjb25zdCBhcmNoID0gQVJDSElURUNUVVJFUy5maW5kKChhKSA9PiBhLmlkID09PSBzdC5hcmNoaXRlY3R1cmUpO1xuICAgICAgaWYgKGFyY2gpIHtcbiAgICAgICAgcmVsICs9IGFyY2gucmVsaWFiaWxpdHlCb251cztcbiAgICAgICAgaWYgKGFyY2guaWQgPT09ICdsb3InICYmIHN0LmdlbWluaURvY2tpbmdNYXN0ZXJlZCkge1xuICAgICAgICAgIHJlbCArPSA2O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmVsICs9IHN0Lmxhc3RTZXRiYWNrUmVzb2x2ZWRTYWZldHlCb251cztcbiAgICByZXR1cm4gTWF0aC5tYXgoMjAsIE1hdGgubWluKDk4LCBNYXRoLnJvdW5kKHJlbCkpKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1BsYXllclN1bW1hcnkoKTogdm9pZCB7XG4gICAgY29uc3QgbSA9IHRoaXMuZ2V0Q3VycmVudE1pc3Npb24oKTtcbiAgICB0aGlzLnN0YXRlLnBsYXllciA9IHtcbiAgICAgIHBoYXNlOiBtLnBoYXNlLFxuICAgICAgbWlzc2lvbkluZGV4OiB0aGlzLnN0YXRlLm1pc3Npb25JbmRleCxcbiAgICAgIHJlbGlhYmlsaXR5OiB0aGlzLmNvbXB1dGVSZWxpYWJpbGl0eSgpLFxuICAgIH07XG4gIH1cblxuICBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgY29uc3QgaHMgPSB0aGlzLnN0YXRlLmhpZ2hTY29yZTtcbiAgICBjb25zdCBiZXN0RGF0ZSA9IHRoaXMuc3RhdGUuYmVzdExhbmRpbmdEYXRlO1xuICAgIHRoaXMucm5nU2VlZCA9IDE5NjEwNTI1ICsgTWF0aC5mbG9vcihEYXRlLm5vdygpICUgMTAwMDApO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZShocywgYmVzdERhdGUpO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc3luY1BsYXllclN1bW1hcnkoKTtcbiAgICB0aGlzLmVtaXRTZngoJ2JlZXAnKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcGF1c2UoKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICB9XG5cbiAgcmVzdW1lKCk6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gIH1cblxuICBpbnZlc3RQaWxsYXIocGlsbGFyOiBQaWxsYXJJZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY3VyID0gdGhpcy5zdGF0ZS5yZFtwaWxsYXJdO1xuICAgIGlmIChjdXIgPj0gTUFYX1JEX0xFVkVMKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuc3RhdGUuYnVkZ2V0IDwgUkRfTEVWRUxfQ09TVCkge1xuICAgICAgdGhpcy5lbWl0VG9hc3QoJ0lOU1VGRklDSUVOVCBCVURHRVQgXHUyMDE0IEZVTkQgQSBSRVNFQVJDSCBRVUFSVEVSJyk7XG4gICAgICB0aGlzLmVtaXRTZngoJ2FsYXJtJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5idWRnZXQgLT0gUkRfTEVWRUxfQ09TVDtcbiAgICB0aGlzLnN0YXRlLnJkW3BpbGxhcl0gPSBjdXIgKyAxO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMTIwO1xuICAgIHRoaXMuZW1pdFNmeCgnY2xpY2snKTtcblxuICAgIGNvbnN0IHVubG9ja2VkID0gdGhpcy5jaGVja1NwaW5vZmZVbmxvY2tzKCk7XG4gICAgaWYgKHVubG9ja2VkLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuZW1pdFRvYXN0KGBTUElOLU9GRiBVTkxPQ0tFRDogJHt1bmxvY2tlZFswXS5uYW1lLnRvVXBwZXJDYXNlKCl9YCk7XG4gICAgICB0aGlzLmVtaXRTZngoJ2RvY2snKTtcbiAgICB9XG5cbiAgICB0aGlzLnN5bmNQbGF5ZXJTdW1tYXJ5KCk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGFkdmFuY2VSZXNlYXJjaFF1YXJ0ZXIoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLm1vbnRoSW5kZXggKz0gMztcbiAgICB0aGlzLnN0YXRlLmJ1ZGdldCArPSA4MDtcbiAgICB0aGlzLmVtaXRTZngoJ2JlZXAnKTtcblxuICAgIGlmICh0aGlzLnN0YXRlLm1vbnRoSW5kZXggPiB0aGlzLnN0YXRlLmRlYWRsaW5lTW9udGgpIHtcbiAgICAgIHRoaXMudHJpZ2dlckdhbWVPdmVyKGZhbHNlLCAnVGhlIERlY2VtYmVyIDE5NjkgbHVuYXItbGFuZGluZyBkZWFkbGluZSBwYXNzZWQgYmVmb3JlIEFwb2xsbyAxMSBjb3VsZCBsYXVuY2guJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0VG9hc3QoYFFVQVJURVJMWSBBUFBST1BSSUFUSU9OIFJFQ0VJVkVEOiArJDgwTSAoJHtmb3JtYXRQcm9ncmFtRGF0ZSh0aGlzLnN0YXRlLm1vbnRoSW5kZXgpfSlgKTtcbiAgICB0aGlzLnN5bmNQbGF5ZXJTdW1tYXJ5KCk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHNlbGVjdEFyY2hpdGVjdHVyZShhcmNoSWQ6IEFyY2hpdGVjdHVyZUlkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAnYXJjaGl0ZWN0dXJlJykgcmV0dXJuO1xuICAgIGNvbnN0IGFyY2ggPSBBUkNISVRFQ1RVUkVTLmZpbmQoKGEpID0+IGEuaWQgPT09IGFyY2hJZCk7XG4gICAgaWYgKCFhcmNoKSByZXR1cm47XG5cbiAgICB0aGlzLnN0YXRlLmFyY2hpdGVjdHVyZSA9IGFyY2hJZDtcbiAgICB0aGlzLnN0YXRlLm1vbnRoSW5kZXggKz0gYXJjaC5kZXZNb250aHM7XG4gICAgdGhpcy5zdGF0ZS5idWRnZXQgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmJ1ZGdldCAtIGFyY2gucmRDb3N0KTtcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IGFyY2guaWQgPT09ICdsb3InID8gNjAwIDogYXJjaC5pZCA9PT0gJ2VvcicgPyAzNTAgOiAyMDA7XG4gICAgdGhpcy5lbWl0U2Z4KCdkb2NrJyk7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5tb250aEluZGV4ID4gdGhpcy5zdGF0ZS5kZWFkbGluZU1vbnRoKSB7XG4gICAgICB0aGlzLnRyaWdnZXJHYW1lT3ZlcihmYWxzZSwgYCR7YXJjaC5uYW1lfSBkZXZlbG9wbWVudCBwdXNoZWQgdGhlIHByb2dyYW0gcGFzdCBEZWNlbWJlciAxOTY5LmApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc3luY1BsYXllclN1bW1hcnkoKTtcbiAgICB0aGlzLmVtaXRUb2FzdChgQVJDSElURUNUVVJFIExPQ0tFRDogJHthcmNoLm5hbWUudG9VcHBlckNhc2UoKX0gKCske2FyY2guZGV2TW9udGhzfSBNTylgKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgbGF1bmNoQ3VycmVudE1pc3Npb24oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBtaXNzaW9uID0gdGhpcy5nZXRDdXJyZW50TWlzc2lvbigpO1xuXG4gICAgLy8gRGVkdWN0IGxhdW5jaCBvcGVyYXRpb25zIGNvc3QgKG5ldmVyIHNvZnQtbG9jayBpZiBzbGlnaHRseSBzaG9ydCwgY2xhbXAgdG8gMClcbiAgICB0aGlzLnN0YXRlLmJ1ZGdldCA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuYnVkZ2V0IC0gbWlzc2lvbi5iYXNlQ29zdCk7XG5cbiAgICAvLyBEZXRlcm1pbmUgaWYgYSB0ZWNobmljYWwgc2V0YmFjayBvY2N1cnMgYmVmb3JlIGxpZnRvZmZcbiAgICBjb25zdCBzZXRiYWNrID0gdGhpcy5tYXliZVBpY2tTZXRiYWNrKG1pc3Npb24pO1xuICAgIGlmIChzZXRiYWNrKSB7XG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZVNldGJhY2sgPSBzZXRiYWNrO1xuICAgICAgdGhpcy5zdGF0ZS5zZXRiYWNrc1RyaWdnZXJlZENvdW50ICs9IDE7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdzZXRiYWNrJztcbiAgICAgIHRoaXMuZW1pdFNmeCgnYWxhcm0nKTtcbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5iZWdpbkZsaWdodFNlcXVlbmNlKGZhbHNlLCBudWxsKTtcbiAgfVxuXG4gIHByaXZhdGUgbWF5YmVQaWNrU2V0YmFjayhtaXNzaW9uOiBNaXNzaW9uRGVmKTogU2V0YmFja0RlZiB8IG51bGwge1xuICAgIC8vIEd1YXJhbnRlZSBlZHVjYXRpb25hbCBzZXRiYWNrIGV4cGVyaWVuY2Ugb24gbWlzc2lvbiAxIChNZXJjdXJ5LTYpIG9yIG1pc3Npb24gMyAoR2VtaW5pLTgpIG9yIG1pc3Npb24gNCAoQXBvbGxvLTgpXG4gICAgY29uc3QgcmVsaWFiaWxpdHkgPSB0aGlzLmNvbXB1dGVSZWxpYWJpbGl0eSgpO1xuICAgIGxldCBjaGFuY2UgPSBNYXRoLm1heCgwLjE4LCAoMTAwIC0gcmVsaWFiaWxpdHkpIC8gMTEwKTtcbiAgICBpZiAobWlzc2lvbi5pbmRleCA9PT0gMSAmJiB0aGlzLnN0YXRlLnNldGJhY2tzVHJpZ2dlcmVkQ291bnQgPT09IDApIHtcbiAgICAgIGNoYW5jZSA9IDAuOTI7XG4gICAgfSBlbHNlIGlmIChtaXNzaW9uLmluZGV4ID09PSAzICYmIHRoaXMuc3RhdGUuc2V0YmFja3NUcmlnZ2VyZWRDb3VudCA8IDIpIHtcbiAgICAgIGNoYW5jZSA9IDAuODU7XG4gICAgfSBlbHNlIGlmIChtaXNzaW9uLmluZGV4ID09PSA0ICYmIHRoaXMuc3RhdGUuc2V0YmFja3NUcmlnZ2VyZWRDb3VudCA8IDIpIHtcbiAgICAgIGNoYW5jZSA9IDAuODU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubmV4dFJhbmRvbSgpID4gY2hhbmNlKSByZXR1cm4gbnVsbDtcblxuICAgIGNvbnN0IHBoYXNlUG9vbCA9IFNFVEJBQ0tTLmZpbHRlcigocykgPT4gcy5waGFzZSA9PT0gbWlzc2lvbi5waGFzZSk7XG4gICAgY29uc3QgcG9vbCA9IHBoYXNlUG9vbC5sZW5ndGggPiAwID8gcGhhc2VQb29sIDogU0VUQkFDS1M7XG4gICAgcmV0dXJuIHBvb2xbTWF0aC5mbG9vcih0aGlzLm5leHRSYW5kb20oKSAqIHBvb2wubGVuZ3RoKV07XG4gIH1cblxuICByZXNvbHZlU2V0YmFjayhydW5GdWxsU2FmZXR5UmV2aWV3OiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAnc2V0YmFjaycgfHwgIXRoaXMuc3RhdGUuYWN0aXZlU2V0YmFjaykgcmV0dXJuO1xuICAgIGNvbnN0IHNiID0gdGhpcy5zdGF0ZS5hY3RpdmVTZXRiYWNrO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlU2V0YmFjayA9IG51bGw7XG5cbiAgICBpZiAocnVuRnVsbFNhZmV0eVJldmlldykge1xuICAgICAgdGhpcy5zdGF0ZS5tb250aEluZGV4ICs9IHNiLnJldmlld01vbnRocztcbiAgICAgIHRoaXMuc3RhdGUuYnVkZ2V0ID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5idWRnZXQgLSBzYi5yZXZpZXdDb3N0KTtcbiAgICAgIHRoaXMuc3RhdGUubGFzdFNldGJhY2tSZXNvbHZlZFNhZmV0eUJvbnVzID0gMTI7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDI1MDtcbiAgICAgIHRoaXMuZW1pdFNmeCgnYmVlcCcpO1xuXG4gICAgICBpZiAodGhpcy5zdGF0ZS5tb250aEluZGV4ID4gdGhpcy5zdGF0ZS5kZWFkbGluZU1vbnRoKSB7XG4gICAgICAgIHRoaXMudHJpZ2dlckdhbWVPdmVyKGZhbHNlLCAnU2FmZXR5IHJldmlldyBkZWxheXMgcHVzaGVkIHRoZSBwcm9ncmFtIHBhc3QgdGhlIERlY2VtYmVyIDE5NjkgZGVhZGxpbmUuJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgdGhpcy5iZWdpbkZsaWdodFNlcXVlbmNlKGZhbHNlLCBudWxsKTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gU2tpcHBlZCBzYWZldHkgdGVzdCBcdTIwMTQgcHVzaCBsYXVuY2ggaW1tZWRpYXRlbHkgd2l0aCBoaWdoIGZhaWx1cmUgcmlza1xuICAgICAgdGhpcy5lbWl0U2Z4KCdhbGFybScpO1xuICAgICAgdGhpcy5iZWdpbkZsaWdodFNlcXVlbmNlKHRydWUsIHNiKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJlZ2luRmxpZ2h0U2VxdWVuY2Uoc2tpcHBlZFNhZmV0eTogYm9vbGVhbiwgc2tpcHBlZFNldGJhY2s6IFNldGJhY2tEZWYgfCBudWxsKTogdm9pZCB7XG4gICAgY29uc3QgbWlzc2lvbiA9IHRoaXMuZ2V0Q3VycmVudE1pc3Npb24oKTtcbiAgICBjb25zdCByZWxpYWJpbGl0eSA9IHRoaXMuY29tcHV0ZVJlbGlhYmlsaXR5KCk7XG5cbiAgICBsZXQgd2lsbFN1Y2NlZWQ6IGJvb2xlYW47XG4gICAgaWYgKHNraXBwZWRTYWZldHkgJiYgc2tpcHBlZFNldGJhY2spIHtcbiAgICAgIHdpbGxTdWNjZWVkID0gdGhpcy5uZXh0UmFuZG9tKCkgPiBza2lwcGVkU2V0YmFjay5za2lwRmFpbENoYW5jZTtcbiAgICB9IGVsc2Uge1xuICAgICAgd2lsbFN1Y2NlZWQgPSB0aGlzLm5leHRSYW5kb20oKSAqIDEwMCA8PSByZWxpYWJpbGl0eTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YWdlQ3VlUGxheWVkID0gZmFsc2U7XG4gICAgdGhpcy5kb2NrQ3VlUGxheWVkID0gZmFsc2U7XG5cbiAgICBjb25zdCBsYXVuY2hTdGF0ZTogTGF1bmNoVGVsZW1ldHJ5U3RhdGUgPSB7XG4gICAgICBtaXNzaW9uSWQ6IG1pc3Npb24uaWQsXG4gICAgICBwcm9maWxlOiBtaXNzaW9uLmZsaWdodFByb2ZpbGUsXG4gICAgICBwcm9ncmVzczogMCxcbiAgICAgIGR1cmF0aW9uU2VjOiA0LjgsXG4gICAgICBlbGFwc2VkU2VjOiAwLFxuICAgICAgd2lsbFN1Y2NlZWQsXG4gICAgICBza2lwcGVkU2FmZXR5LFxuICAgICAgZmFpbEF0UHJvZ3Jlc3M6IHdpbGxTdWNjZWVkID8gMS4xIDogMC42MixcbiAgICAgIHN0YWdlTGFiZWw6ICdUKzAwOjAwIElHTklUSU9OICYgTElGVE9GRicsXG4gICAgICBhbHRpdHVkZUttOiAwLFxuICAgICAgdmVsb2NpdHlNczogMCxcbiAgICAgIGRvd25yYW5nZUttOiAwLFxuICAgICAgc3RhdHVzVGV4dDogc2tpcHBlZFNhZmV0eSA/ICdDQVVUSU9OOiBVTlRFU1RFRCcgOiAnTk9NSU5BTCcsXG4gICAgICBmYXN0Rm9yd2FyZDogZmFsc2UsXG4gICAgfTtcblxuICAgIHRoaXMuc3RhdGUubGF1bmNoID0gbGF1bmNoU3RhdGU7XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnbGF1bmNoaW5nJztcbiAgICB0aGlzLnN0YXRlLmxhc3RTZXRiYWNrUmVzb2x2ZWRTYWZldHlCb251cyA9IDA7XG4gICAgdGhpcy5lbWl0U2Z4KCdsYXVuY2gnKTtcbiAgICB0aGlzLmVtaXQoJ2xhdW5jaFN0YXJ0JywgbGF1bmNoU3RhdGUpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBmYXN0Rm9yd2FyZExhdW5jaCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdsYXVuY2hpbmcnICYmIHRoaXMuc3RhdGUubGF1bmNoKSB7XG4gICAgICB0aGlzLnN0YXRlLmxhdW5jaC5mYXN0Rm9yd2FyZCA9IHRydWU7XG4gICAgICB0aGlzLmVtaXRTZngoJ2NsaWNrJyk7XG4gICAgfVxuICB9XG5cbiAgc3RlcChkdFNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBhdXNlZCB8fCBkdFNlY29uZHMgPD0gMCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ2xhdW5jaGluZycgfHwgIXRoaXMuc3RhdGUubGF1bmNoKSByZXR1cm47XG5cbiAgICBjb25zdCBsID0gdGhpcy5zdGF0ZS5sYXVuY2g7XG4gICAgY29uc3Qgc3BlZWRNdWx0ID0gbC5mYXN0Rm9yd2FyZCA/IDMuNSA6IDEuMDtcbiAgICBsLmVsYXBzZWRTZWMgKz0gZHRTZWNvbmRzICogc3BlZWRNdWx0O1xuICAgIGwucHJvZ3Jlc3MgPSBNYXRoLm1pbigxLCBsLmVsYXBzZWRTZWMgLyBsLmR1cmF0aW9uU2VjKTtcblxuICAgIHRoaXMudXBkYXRlVGVsZW1ldHJ5UmVhZG91dHMobCk7XG5cbiAgICBpZiAoIXRoaXMuc3RhZ2VDdWVQbGF5ZWQgJiYgbC5wcm9ncmVzcyA+PSAwLjM0KSB7XG4gICAgICB0aGlzLnN0YWdlQ3VlUGxheWVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW1pdFNmeCgnc3RhZ2UnKTtcbiAgICB9XG5cbiAgICBpZiAoIWwud2lsbFN1Y2NlZWQgJiYgbC5wcm9ncmVzcyA+PSBsLmZhaWxBdFByb2dyZXNzKSB7XG4gICAgICBsLnN0YXR1c1RleHQgPSAnQU5PTUFMWSBcdTIwMTQgQUJPUlQnO1xuICAgICAgbC5zdGFnZUxhYmVsID0gJ0ZMSUdIVCBURVJNSU5BVElPTiAvIENPTVBPTkVOVCBGQUlMVVJFJztcbiAgICAgIHRoaXMuZmluaXNoTGF1bmNoKGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMuZG9ja0N1ZVBsYXllZCAmJiBsLnByb2dyZXNzID49IDAuNjggJiYgbC53aWxsU3VjY2VlZCkge1xuICAgICAgdGhpcy5kb2NrQ3VlUGxheWVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW1pdFNmeCgnZG9jaycpO1xuICAgIH1cblxuICAgIGlmIChsLnByb2dyZXNzID49IDEpIHtcbiAgICAgIHRoaXMuZmluaXNoTGF1bmNoKHRydWUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ3RlbGVtZXRyeVRpY2snLCBsKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVRlbGVtZXRyeVJlYWRvdXRzKGw6IExhdW5jaFRlbGVtZXRyeVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgcCA9IGwucHJvZ3Jlc3M7XG4gICAgc3dpdGNoIChsLnByb2ZpbGUpIHtcbiAgICAgIGNhc2UgJ3N1Ym9yYml0YWwnOlxuICAgICAgICBsLmFsdGl0dWRlS20gPSBNYXRoLnJvdW5kKE1hdGguc2luKHAgKiBNYXRoLlBJKSAqIDE4Nyk7XG4gICAgICAgIGwudmVsb2NpdHlNcyA9IE1hdGgucm91bmQoTWF0aC5zaW4ocCAqIE1hdGguUEkgKiAwLjg1KSAqIDIzMDApO1xuICAgICAgICBsLmRvd25yYW5nZUttID0gTWF0aC5yb3VuZChwICogNDg4KTtcbiAgICAgICAgbC5zdGFnZUxhYmVsID1cbiAgICAgICAgICBwIDwgMC4zMiA/ICdSRURTVE9ORSBCT09TVCBQSEFTRScgOiBwIDwgMC42OCA/ICdBUE9HRUUgTUlDUk9HUkFWSVRZJyA6ICdIRUFUIFNISUVMRCBSRS1FTlRSWSc7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnbGVvJzpcbiAgICAgICAgbC5hbHRpdHVkZUttID0gTWF0aC5yb3VuZChNYXRoLm1pbigxLCBwICogMi4yKSAqIDI2MCk7XG4gICAgICAgIGwudmVsb2NpdHlNcyA9IE1hdGgucm91bmQoTWF0aC5taW4oMSwgcCAqIDEuOCkgKiA3ODQwKTtcbiAgICAgICAgbC5kb3ducmFuZ2VLbSA9IE1hdGgucm91bmQocCAqIDQyMDAwKTtcbiAgICAgICAgbC5zdGFnZUxhYmVsID1cbiAgICAgICAgICBwIDwgMC4zNCA/ICdBVExBUyBCT09TVEVSIFNUQUdJTkcnIDogcCA8IDAuNzIgPyAnT1JCSVRBTCBJTlNFUlRJT04gKDMgT1JCSVRTKScgOiAnUkVUUk9GSVJFICYgU1BMQVNIRE9XTic7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAncmVuZGV6dm91cyc6XG4gICAgICAgIGwuYWx0aXR1ZGVLbSA9IE1hdGgucm91bmQoMjk1ICsgTWF0aC5zaW4ocCAqIE1hdGguUEkgKiAyKSAqIDE4KTtcbiAgICAgICAgbC52ZWxvY2l0eU1zID0gTWF0aC5yb3VuZCg3NzQwICsgTWF0aC5jb3MocCAqIE1hdGguUEkpICogNDUpO1xuICAgICAgICBsLmRvd25yYW5nZUttID0gTWF0aC5yb3VuZChwICogNjQwMDApO1xuICAgICAgICBsLnN0YWdlTGFiZWwgPVxuICAgICAgICAgIHAgPCAwLjM0ID8gJ1RJVEFOIElJIE9SQklUQUwgQVNDRU5UJyA6IHAgPCAwLjY4ID8gJ1BIQVNJTkcgT1JCSVQgVFJBTlNGRVInIDogJ1NUQVRJT04tS0VFUElORyBMT0NLICgwLjNtKSc7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZG9ja2luZyc6XG4gICAgICAgIGwuYWx0aXR1ZGVLbSA9IE1hdGgucm91bmQoMjk4ICsgTWF0aC5zaW4ocCAqIE1hdGguUEkpICogMTApO1xuICAgICAgICBsLnZlbG9jaXR5TXMgPSBNYXRoLnJvdW5kKDc3MzApO1xuICAgICAgICBsLmRvd25yYW5nZUttID0gTWF0aC5yb3VuZChwICogNzIwMDApO1xuICAgICAgICBsLnN0YWdlTGFiZWwgPVxuICAgICAgICAgIHAgPCAwLjM0ID8gJ1RJVEFOIElJIExJRlRPRkYgJiBTRVBBUkFUSU9OJyA6IHAgPCAwLjY4ID8gJ0FHRU5BIFRBUkdFVCBBUFBST0FDSCcgOiAnSEFSRCBET0NLSU5HIENBUFRVUkUgTE9DSyc7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnbHVuYXJfb3JiaXQnOlxuICAgICAgICBsLmFsdGl0dWRlS20gPSBNYXRoLnJvdW5kKE1hdGguc2luKHAgKiBNYXRoLlBJKSAqIDM4NDQwMCk7XG4gICAgICAgIGwudmVsb2NpdHlNcyA9IE1hdGgucm91bmQoMTA4NDAgLSBNYXRoLnNpbihwICogTWF0aC5QSSkgKiA4NjAwKTtcbiAgICAgICAgbC5kb3ducmFuZ2VLbSA9IE1hdGgucm91bmQocCAqIDc2ODgwMCk7XG4gICAgICAgIGwuc3RhZ2VMYWJlbCA9XG4gICAgICAgICAgcCA8IDAuMzQgPyAnU0FUVVJOIFYgVFJBTlMtTFVOQVIgSU5KRUNUSU9OJyA6IHAgPCAwLjcgPyAnTFVOQVIgT1JCSVQgSU5TRVJUSU9OJyA6ICdUUkFOUy1FQVJUSCBSRS1FTlRSWSc7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnbHVuYXJfbGFuZGluZyc6XG4gICAgICAgIGwuYWx0aXR1ZGVLbSA9IE1hdGgucm91bmQoTWF0aC5zaW4ocCAqIE1hdGguUEkpICogMzg0NDAwKTtcbiAgICAgICAgbC52ZWxvY2l0eU1zID0gTWF0aC5yb3VuZCgxMDkwMCAtIE1hdGguc2luKHAgKiBNYXRoLlBJKSAqIDkyMDApO1xuICAgICAgICBsLmRvd25yYW5nZUttID0gTWF0aC5yb3VuZChwICogNzc1MDAwKTtcbiAgICAgICAgbC5zdGFnZUxhYmVsID1cbiAgICAgICAgICBwIDwgMC4zNFxuICAgICAgICAgICAgPyAnU0FUVVJOIFYgXHUyMDE0IFRSQU5TLUxVTkFSIElOSkVDVElPTidcbiAgICAgICAgICAgIDogcCA8IDAuNjZcbiAgICAgICAgICAgID8gJ0xVTkFSIE9SQklUICYgTE0gU0VQQVJBVElPTidcbiAgICAgICAgICAgIDogcCA8IDAuODhcbiAgICAgICAgICAgID8gJ1BPV0VSRUQgREVTQ0VOVCBcdTIwMTQgVFJBTlFVSUxJVFkgQkFTRSdcbiAgICAgICAgICAgIDogJ0FTQ0VOVCBSRU5ERVpWT1VTICYgRUFSVEggUkVUVVJOJztcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hMYXVuY2goc3VjY2VzczogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IG1pc3Npb24gPSB0aGlzLmdldEN1cnJlbnRNaXNzaW9uKCk7XG4gICAgY29uc3Qgc2tpcHBlZFNhZmV0eSA9IHRoaXMuc3RhdGUubGF1bmNoPy5za2lwcGVkU2FmZXR5ID8/IGZhbHNlO1xuICAgIHRoaXMuc3RhdGUubGF1bmNoID0gbnVsbDtcblxuICAgIGlmIChzdWNjZXNzKSB7XG4gICAgICB0aGlzLnN0YXRlLm1vbnRoSW5kZXggKz0gbWlzc2lvbi5iYXNlTW9udGhzO1xuICAgICAgdGhpcy5zdGF0ZS5idWRnZXQgKz0gbWlzc2lvbi5ncmFudFJld2FyZDtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gbWlzc2lvbi5zY29yZVJld2FyZDtcbiAgICAgIGlmICghdGhpcy5zdGF0ZS5jb21wbGV0ZWRNaXNzaW9ucy5pbmNsdWRlcyhtaXNzaW9uLmlkKSkge1xuICAgICAgICB0aGlzLnN0YXRlLmNvbXBsZXRlZE1pc3Npb25zLnB1c2gobWlzc2lvbi5pZCk7XG4gICAgICB9XG4gICAgICBpZiAobWlzc2lvbi5pZCA9PT0gJ2dlbWluaS04Jykge1xuICAgICAgICB0aGlzLnN0YXRlLmdlbWluaURvY2tpbmdNYXN0ZXJlZCA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IG5ld2x5VW5sb2NrZWQgPSB0aGlzLmNoZWNrU3Bpbm9mZlVubG9ja3MoKTtcbiAgICAgIHRoaXMuZW1pdFNmeCgnc3VjY2VzcycpO1xuXG4gICAgICBpZiAodGhpcy5zdGF0ZS5tb250aEluZGV4ID4gdGhpcy5zdGF0ZS5kZWFkbGluZU1vbnRoKSB7XG4gICAgICAgIHRoaXMudHJpZ2dlckdhbWVPdmVyKFxuICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgIGAke21pc3Npb24ubmFtZX0gc3VjY2VlZGVkLCBidXQgdGhlIGNsb2NrIHBhc3NlZCBEZWNlbWJlciAxOTY5IGJlZm9yZSB0aGUgbHVuYXIgcGxlZGdlIHdhcyBmdWxmaWxsZWQuYFxuICAgICAgICApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIENoZWNrIEFwb2xsbyAxMSBWaWN0b3J5IVxuICAgICAgaWYgKG1pc3Npb24uaWQgPT09ICdhcG9sbG8tMTEnKSB7XG4gICAgICAgIGNvbnN0IG1vbnRoc0Vhcmx5ID0gdGhpcy5zdGF0ZS5kZWFkbGluZU1vbnRoIC0gdGhpcy5zdGF0ZS5tb250aEluZGV4O1xuICAgICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IG1vbnRoc0Vhcmx5ICogMTIwICsgdGhpcy5zdGF0ZS51bmxvY2tlZFNwaW5vZmZzLmxlbmd0aCAqIDMwMDtcbiAgICAgICAgdGhpcy50cmlnZ2VyR2FtZU92ZXIoXG4gICAgICAgICAgdHJ1ZSxcbiAgICAgICAgICBgQXBvbGxvIDExIGxhbmRlZCBzYWZlbHkgb24gdGhlIE1vb24gaW4gJHtmb3JtYXRQcm9ncmFtRGF0ZSh0aGlzLnN0YXRlLm1vbnRoSW5kZXgpfVx1MjAxNCR7bW9udGhzRWFybHl9IG1vbnRocyBhaGVhZCBvZiB0aGUgRGVjZW1iZXIgMTk2OSBwbGVkZ2VcdTIwMTR1bmxvY2tpbmcgJHt0aGlzLnN0YXRlLnVubG9ja2VkU3Bpbm9mZnMubGVuZ3RofSBjaXZpbGlhbiBzcGluLW9mZiB0ZWNobm9sb2dpZXMhYFxuICAgICAgICApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIHRoaXMuc3RhdGUuZGVicmllZiA9IHtcbiAgICAgICAgc3VjY2VzczogdHJ1ZSxcbiAgICAgICAgbWlzc2lvbk5hbWU6IG1pc3Npb24ubmFtZSxcbiAgICAgICAgdGl0bGU6IGAke21pc3Npb24ubmFtZS50b1VwcGVyQ2FzZSgpfSBcdTIwMTQgU1VDQ0VTU2AsXG4gICAgICAgIHN1bW1hcnk6XG4gICAgICAgICAgbWlzc2lvbi5pZCA9PT0gJ2dlbWluaS04J1xuICAgICAgICAgICAgPyAnSGFyZCBkb2NraW5nIGFjaGlldmVkISBNYXN0ZXJpbmcgR2VtaW5pIG9yYml0YWwgZG9ja2luZyB1bmxvY2tzIEx1bmFyIE9yYml0IFJlbmRlenZvdXMgKExPUikgZWZmaWNpZW5jeSBhbmQgb3BlbnMgdGhlIEFwb2xsbyBQcm9ncmFtLidcbiAgICAgICAgICAgIDogYCR7bWlzc2lvbi5zdWJ0aXRsZX0gb2JqZWN0aXZlcyBjb21wbGV0ZWQgY2xlYW5seS4gQ29uZ3Jlc3Npb25hbCBmdW5kaW5nIG9mICQke21pc3Npb24uZ3JhbnRSZXdhcmR9TSBhcHByb3ZlZCBmb3IgdGhlIG5leHQgbWlsZXN0b25lLmAsXG4gICAgICAgIG1vbnRoc0VsYXBzZWQ6IG1pc3Npb24uYmFzZU1vbnRocyxcbiAgICAgICAgc2NvcmVEZWx0YTogbWlzc2lvbi5zY29yZVJld2FyZCxcbiAgICAgICAgYnVkZ2V0R3JhbnQ6IG1pc3Npb24uZ3JhbnRSZXdhcmQsXG4gICAgICAgIG5ld2x5VW5sb2NrZWRTcGlub2ZmczogbmV3bHlVbmxvY2tlZCxcbiAgICAgICAgcmVkZXNpZ25EZWxheU1vbnRoczogMCxcbiAgICAgIH07XG5cbiAgICAgIHRoaXMuc3RhdGUubWlzc2lvbkluZGV4ICs9IDE7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdkZWJyaWVmJztcbiAgICAgIHRoaXMuc3luY1BsYXllclN1bW1hcnkoKTtcbiAgICAgIHRoaXMuZW1pdCgnbGF1bmNoQ29tcGxldGUnLCB7IHN1Y2Nlc3M6IHRydWUgfSk7XG4gICAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBNaXNzaW9uIGZhaWx1cmUgXHUyMDE0IHByb2dyYW0gZGVsYXkgcmVkZXNpZ25pbmcgZmFpbGVkIGNvbXBvbmVudFxuICAgICAgY29uc3QgcmVkZXNpZ25EZWxheSA9IHNraXBwZWRTYWZldHkgPyA3IDogNTtcbiAgICAgIHRoaXMuc3RhdGUubW9udGhJbmRleCArPSByZWRlc2lnbkRlbGF5O1xuICAgICAgdGhpcy5zdGF0ZS5idWRnZXQgKz0gNTA7IC8vIEVtZXJnZW5jeSByZWNvdmVyeSBhcHByb3ByaWF0aW9uXG4gICAgICBpZiAoc2tpcHBlZFNhZmV0eSkge1xuICAgICAgICB0aGlzLnN0YXRlLmxpdmVzID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5saXZlcyAtIDEpO1xuICAgICAgfVxuICAgICAgdGhpcy5lbWl0U2Z4KCdmYWlsJyk7XG5cbiAgICAgIGlmICh0aGlzLnN0YXRlLmxpdmVzIDw9IDApIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyR2FtZU92ZXIoXG4gICAgICAgICAgZmFsc2UsXG4gICAgICAgICAgJ1JlcGVhdGVkIGNhdGFzdHJvcGhpYyBmYWlsdXJlcyBmcm9tIHNraXBwaW5nIHNhZmV0eSByZXZpZXdzIGZvcmNlZCBDb25ncmVzcyB0byBoYWx0IHRoZSBsdW5hciBwcm9ncmFtLidcbiAgICAgICAgKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5zdGF0ZS5tb250aEluZGV4ID4gdGhpcy5zdGF0ZS5kZWFkbGluZU1vbnRoKSB7XG4gICAgICAgIHRoaXMudHJpZ2dlckdhbWVPdmVyKFxuICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgIGBBICR7cmVkZXNpZ25EZWxheX0tbW9udGggY29tcG9uZW50IHJlZGVzaWduIGRlbGF5IGFmdGVyICR7bWlzc2lvbi5uYW1lfSBmYWlsZWQgcHVzaGVkIHRoZSBwcm9ncmFtIHBhc3QgRGVjZW1iZXIgMTk2OS5gXG4gICAgICAgICk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgdGhpcy5zdGF0ZS5kZWJyaWVmID0ge1xuICAgICAgICBzdWNjZXNzOiBmYWxzZSxcbiAgICAgICAgbWlzc2lvbk5hbWU6IG1pc3Npb24ubmFtZSxcbiAgICAgICAgdGl0bGU6IGAke21pc3Npb24ubmFtZS50b1VwcGVyQ2FzZSgpfSBcdTIwMTQgQUJPUlQgJiBERUxBWWAsXG4gICAgICAgIHN1bW1hcnk6IHNraXBwZWRTYWZldHlcbiAgICAgICAgICA/IGBTa2lwcGluZyB0aGUgc2FmZXR5IHJldmlldyBsZWQgdG8gYW4gaW4tZmxpZ2h0IGZhaWx1cmUhIEVuZ2luZWVycyBsb3N0ICR7cmVkZXNpZ25EZWxheX0gbW9udGhzIHJlZGVzaWduaW5nIHRoZSBmYWlsZWQgY29tcG9uZW50IGFuZCBDcmV3IFNhZmV0eSBNYXJnaW4gZHJvcHBlZCB0byAke3RoaXMuc3RhdGUubGl2ZXN9LzIuYFxuICAgICAgICAgIDogYEFuIHVuZXhwZWN0ZWQgdGVsZW1ldHJ5IGFub21hbHkgZm9yY2VkIGFuIGFib3J0LiBFbmdpbmVlcnMgc3BlbnQgJHtyZWRlc2lnbkRlbGF5fSBtb250aHMgcmVkZXNpZ25pbmcgdGhlIGZhaWxlZCBzdWJzeXN0ZW0uIFVwZ3JhZGUgUiZEIGJlZm9yZSByZS1sYXVuY2hpbmcuYCxcbiAgICAgICAgbW9udGhzRWxhcHNlZDogcmVkZXNpZ25EZWxheSxcbiAgICAgICAgc2NvcmVEZWx0YTogMCxcbiAgICAgICAgYnVkZ2V0R3JhbnQ6IDUwLFxuICAgICAgICBuZXdseVVubG9ja2VkU3Bpbm9mZnM6IFtdLFxuICAgICAgICByZWRlc2lnbkRlbGF5TW9udGhzOiByZWRlc2lnbkRlbGF5LFxuICAgICAgfTtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2RlYnJpZWYnO1xuICAgICAgdGhpcy5zeW5jUGxheWVyU3VtbWFyeSgpO1xuICAgICAgdGhpcy5lbWl0KCdsYXVuY2hDb21wbGV0ZScsIHsgc3VjY2VzczogZmFsc2UgfSk7XG4gICAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICAgIH1cbiAgfVxuXG4gIGNvbnRpbnVlRGVicmllZigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdkZWJyaWVmJykgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUuZGVicmllZiA9IG51bGw7XG4gICAgdGhpcy5lbWl0U2Z4KCdjbGljaycpO1xuXG4gICAgLy8gSWYgZW50ZXJpbmcgQXBvbGxvIFBoYXNlIChtaXNzaW9uSW5kZXggPT09IDQpIGFuZCBubyBhcmNoaXRlY3R1cmUgY2hvc2VuIHlldCwgb3BlbiBBcmNoaXRlY3R1cmUgRGVjaXNpb25cbiAgICBpZiAodGhpcy5zdGF0ZS5taXNzaW9uSW5kZXggPT09IDQgJiYgIXRoaXMuc3RhdGUuYXJjaGl0ZWN0dXJlKSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdhcmNoaXRlY3R1cmUnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB9XG4gICAgdGhpcy5zeW5jUGxheWVyU3VtbWFyeSgpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrU3Bpbm9mZlVubG9ja3MoKTogU3Bpbm9mZkRlZltdIHtcbiAgICBjb25zdCBuZXdseTogU3Bpbm9mZkRlZltdID0gW107XG4gICAgZm9yIChjb25zdCBzcCBvZiBTUElOT0ZGUykge1xuICAgICAgaWYgKCF0aGlzLnN0YXRlLnVubG9ja2VkU3Bpbm9mZnMuaW5jbHVkZXMoc3AuaWQpICYmIHRoaXMuc3RhdGUucmRbc3AucGlsbGFyXSA+PSBzcC5yZXFMZXZlbCkge1xuICAgICAgICB0aGlzLnN0YXRlLnVubG9ja2VkU3Bpbm9mZnMucHVzaChzcC5pZCk7XG4gICAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMjAwO1xuICAgICAgICBuZXdseS5wdXNoKHNwKTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG5ld2x5O1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyR2FtZU92ZXIodmljdG9yeTogYm9vbGVhbiwgcmVhc29uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5zdGF0ZS52aWN0b3J5ID0gdmljdG9yeTtcbiAgICB0aGlzLnN0YXRlLmVuZFJlYXNvbiA9IHJlYXNvbjtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY29yZSA+IHRoaXMuc3RhdGUuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLnN0YXRlLmhpZ2hTY29yZSA9IHRoaXMuc3RhdGUuc2NvcmU7XG4gICAgfVxuICAgIGlmICh2aWN0b3J5KSB7XG4gICAgICB0aGlzLnN0YXRlLmJlc3RMYW5kaW5nRGF0ZSA9IGZvcm1hdFByb2dyYW1EYXRlKHRoaXMuc3RhdGUubW9udGhJbmRleCk7XG4gICAgICB0aGlzLmVtaXRTZngoJ3N1Y2Nlc3MnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0U2Z4KCdmYWlsJyk7XG4gICAgfVxuXG4gICAgdm9pZCBzYXZlU3RhdGUoJ2x1bmFyX29yYml0X2xpZmV0aW1lJywge1xuICAgICAgaGlnaFNjb3JlOiB0aGlzLnN0YXRlLmhpZ2hTY29yZSxcbiAgICAgIGJlc3RMYW5kaW5nRGF0ZTogdGhpcy5zdGF0ZS5iZXN0TGFuZGluZ0RhdGUsXG4gICAgfSk7XG5cbiAgICB0aGlzLnN5bmNQbGF5ZXJTdW1tYXJ5KCk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdFNmeChuYW1lOiBTZnhOYW1lKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdzZngnLCBuYW1lKTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdFRvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIG1zZyk7XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeE5hbWUgPVxuICB8ICdjbGljaydcbiAgfCAnYmVlcCdcbiAgfCAnbGF1bmNoJ1xuICB8ICdzdGFnZSdcbiAgfCAnZG9jaydcbiAgfCAnYWxhcm0nXG4gIHwgJ3N1Y2Nlc3MnXG4gIHwgJ2ZhaWwnO1xuXG5leHBvcnQgY2xhc3MgUmV0cm9BdWRpbyB7XG4gIHByaXZhdGUgbWdyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgYmdtTG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjMyLFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdsdW5hcl9vcmJpdF9kaXJlY3Rvcl9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQwLFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgaW5pdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzID0gYXdhaXQgdGhpcy5tZ3IubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9taXNzaW9uX2NvbnRyb2xfYmdtLm1wMycsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuYmdtTG9hZGVkID0gcmVzLmxvYWRlZC5pbmNsdWRlcygnYmdtJyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aGlzLmJnbUxvYWRlZCA9IGZhbHNlO1xuICAgIH1cbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGlmICh0aGlzLmJnbUxvYWRlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBwbGF5KHNmeDogU2Z4TmFtZSk6IHZvaWQge1xuICAgIGlmICh0aGlzLm1nci5pc011dGVkKCkpIHJldHVybjtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICBjb25zdCBjdHggPSB0aGlzLm1nci5jb250ZXh0O1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMubWdyLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIWJ1cykgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIHN3aXRjaCAoc2Z4KSB7XG4gICAgICBjYXNlICdjbGljayc6XG4gICAgICAgIHRoaXMucGxheUNsaWNrKGN0eCwgYnVzLCBub3cpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2JlZXAnOlxuICAgICAgICB0aGlzLnBsYXlRdWluZGFyQmVlcChjdHgsIGJ1cywgbm93KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdsYXVuY2gnOlxuICAgICAgICB0aGlzLnBsYXlMYXVuY2hSdW1ibGUoY3R4LCBidXMsIG5vdyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnc3RhZ2UnOlxuICAgICAgICB0aGlzLnBsYXlTdGFnZVNlcChjdHgsIGJ1cywgbm93KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdkb2NrJzpcbiAgICAgICAgdGhpcy5wbGF5RG9ja0NoaW1lKGN0eCwgYnVzLCBub3cpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2FsYXJtJzpcbiAgICAgICAgdGhpcy5wbGF5TWFzdGVyQ2F1dGlvbihjdHgsIGJ1cywgbm93KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdzdWNjZXNzJzpcbiAgICAgICAgdGhpcy5wbGF5RmFuZmFyZShjdHgsIGJ1cywgbm93KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdmYWlsJzpcbiAgICAgICAgdGhpcy5wbGF5RmFpbFRvbmUoY3R4LCBidXMsIG5vdyk7XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGxheUNsaWNrKGN0eDogQXVkaW9Db250ZXh0LCBidXM6IEdhaW5Ob2RlLCBub3c6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTEwMCwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMzIwLCBub3cgKyAwLjA0NSk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMjQsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMDUpO1xuICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChidXMpO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMDU1KTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheVF1aW5kYXJCZWVwKGN0eDogQXVkaW9Db250ZXh0LCBidXM6IEdhaW5Ob2RlLCBub3c6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIENsYXNzaWMgQXBvbGxvIFF1aW5kYXIgaW50cm8gdG9uZSAofjI1MjUgSHogYnJpZWYgc2luZSBwaW5nKVxuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyNTI1LCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgbm93KTtcbiAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4xNiwgbm93ICsgMC4wMSk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMTQpO1xuICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChidXMpO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMTUpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5TGF1bmNoUnVtYmxlKGN0eDogQXVkaW9Db250ZXh0LCBidXM6IEdhaW5Ob2RlLCBub3c6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR1cmF0aW9uID0gMS42O1xuICAgIGNvbnN0IGJ1ZmZlclNpemUgPSBNYXRoLmZsb29yKGN0eC5zYW1wbGVSYXRlICogZHVyYXRpb24pO1xuICAgIGNvbnN0IGJ1ZmZlciA9IGN0eC5jcmVhdGVCdWZmZXIoMSwgYnVmZmVyU2l6ZSwgY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWZmZXIuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBidWZmZXJTaXplOyBpKyspIHtcbiAgICAgIGRhdGFbaV0gPSAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIDAuOTtcbiAgICB9XG4gICAgY29uc3Qgbm9pc2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgbm9pc2UuYnVmZmVyID0gYnVmZmVyO1xuXG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGZpbHRlci50eXBlID0gJ2xvd3Bhc3MnO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTYwLCBub3cpO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg1MjAsIG5vdyArIDAuNyk7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDE0MCwgbm93ICsgZHVyYXRpb24pO1xuXG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDEsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuNDUsIG5vdyArIDAuMjUpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyBkdXJhdGlvbik7XG5cbiAgICBub2lzZS5jb25uZWN0KGZpbHRlcik7XG4gICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgbm9pc2Uuc3RhcnQobm93KTtcbiAgICBub2lzZS5zdG9wKG5vdyArIGR1cmF0aW9uKTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheVN0YWdlU2VwKGN0eDogQXVkaW9Db250ZXh0LCBidXM6IEdhaW5Ob2RlLCBub3c6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTkwLCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg0OCwgbm93ICsgMC4yNCk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMzIsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMjYpO1xuICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChidXMpO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMjgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5RG9ja0NoaW1lKGN0eDogQXVkaW9Db250ZXh0LCBidXM6IEdhaW5Ob2RlLCBub3c6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG5vdGVzID0gWzY2MCwgODgwLCAxMzIwXTtcbiAgICBub3Rlcy5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBjb25zdCB0ID0gbm93ICsgaSAqIDAuMDk7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgdCk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xOCwgdCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMjUpO1xuICAgICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYnVzKTtcbiAgICAgIG9zYy5zdGFydCh0KTtcbiAgICAgIG9zYy5zdG9wKHQgKyAwLjI2KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheU1hc3RlckNhdXRpb24oY3R4OiBBdWRpb0NvbnRleHQsIGJ1czogR2Fpbk5vZGUsIG5vdzogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyOyBpKyspIHtcbiAgICAgIGNvbnN0IHQgPSBub3cgKyBpICogMC4yMjtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3NxdWFyZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDg0MCwgdCk7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDYyMCwgdCArIDAuMDkpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTUsIHQpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjE4KTtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgICBvc2Muc3RhcnQodCk7XG4gICAgICBvc2Muc3RvcCh0ICsgMC4xOSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBwbGF5RmFuZmFyZShjdHg6IEF1ZGlvQ29udGV4dCwgYnVzOiBHYWluTm9kZSwgbm93OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjaG9yZCA9IFs1MjMuMjUsIDY1OS4yNSwgNzgzLjk5LCAxMDQ2LjVdO1xuICAgIGNob3JkLmZvckVhY2goKGZyZXEsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgdCA9IG5vdyArIGlkeCAqIDAuMDg7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHQpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCB0KTtcbiAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjIyLCB0ICsgMC4wMyk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuNjUpO1xuICAgICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYnVzKTtcbiAgICAgIG9zYy5zdGFydCh0KTtcbiAgICAgIG9zYy5zdG9wKHQgKyAwLjY4KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheUZhaWxUb25lKGN0eDogQXVkaW9Db250ZXh0LCBidXM6IEdhaW5Ob2RlLCBub3c6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMzQwLCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMTEwLCBub3cgKyAwLjU1KTtcbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4yMiwgbm93KTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC41OCk7XG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC42KTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFByb2dyYW1TaW0gfSBmcm9tICcuLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IExhdW5jaFRlbGVtZXRyeVN0YXRlLCBQcm9ncmFtU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBTdGFyRG90IHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHI6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIFRlbGVtZXRyeVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBQcm9ncmFtU2ltO1xuICBwcml2YXRlIGJnITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGVhcnRoITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIG1vb24hOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY3JhZnQhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgbGFuZGVyITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHRhcmdldFJldGljbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgb3JiaXRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZnhHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc3RhcnNHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZWFydGhMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIG1vb25MYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGJsdWVwcmludExhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgcHJpdmF0ZSBzdGFyczogU3RhckRvdFtdID0gW107XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIGVhcnRoUG9zID0gbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoMzAwLCAyNjApO1xuICBwcml2YXRlIG1vb25Qb3MgPSBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMig5NjAsIDIyMCk7XG4gIHByaXZhdGUgZWFydGhSYWRpdXMgPSA2NDtcbiAgcHJpdmF0ZSBtb29uUmFkaXVzID0gMzg7XG4gIHByaXZhdGUgYm91bmRPblJlc2l6ZSE6IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZE9uU3RhdGVDaGFuZ2UhOiAoc3RhdGU6IFByb2dyYW1TdGF0ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1RlbGVtZXRyeVNjZW5lJyB9KTtcbiAgfVxuXG4gIGluaXQoZGF0YTogeyBzaW06IFByb2dyYW1TaW0gfSk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gZGF0YS5zaW07XG4gICAgdGhpcy5hbmltVGltZSA9IDA7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbWlzc2lvbl9jb250cm9sX2JnJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9taXNzaW9uX2NvbnRyb2xfYmcucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtZXJjdXJ5X3JvY2tldCcsICdhc3NldHMvc3ByaXRlcy9tZXJjdXJ5X3JvY2tldC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dlbWluaV9jYXBzdWxlJywgJ2Fzc2V0cy9zcHJpdGVzL2dlbWluaV9jYXBzdWxlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2F0dXJuX3YnLCAnYXNzZXRzL3Nwcml0ZXMvc2F0dXJuX3YucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdsdW5hcl9tb2R1bGUnLCAnYXNzZXRzL3Nwcml0ZXMvbHVuYXJfbW9kdWxlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZWFydGhfZ2xvYmUnLCAnYXNzZXRzL3Nwcml0ZXMvZWFydGhfZ2xvYmUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtb29uX2dsb2JlJywgJ2Fzc2V0cy9zcHJpdGVzL21vb25fZ2xvYmUucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5zdGFycyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjU7IGkrKykge1xuICAgICAgdGhpcy5zdGFycy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgeTogTWF0aC5yYW5kb20oKSxcbiAgICAgICAgcjogTWF0aC5yYW5kb20oKSAqIDEuNCArIDAuNSxcbiAgICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMuYmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbWlzc2lvbl9jb250cm9sX2JnJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLnN0YXJzR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxKTtcbiAgICB0aGlzLm9yYml0R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcblxuICAgIC8vIGVhcnRoX2dsb2JlLnBuZyBoYXMgaXRzIG9wYXF1ZSBnbG9iZSBjZW50ZXJlZCBhdCB5IH4gMC42OCBvZiB0aGUgNTEycHggY2FudmFzXG4gICAgdGhpcy5lYXJ0aCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdlYXJ0aF9nbG9iZScpLnNldE9yaWdpbigwLjUsIDAuNjgpLnNldERlcHRoKDMpO1xuICAgIHRoaXMubW9vbiA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdtb29uX2dsb2JlJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgzKTtcblxuICAgIHRoaXMudGFyZ2V0UmV0aWNsZSA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy5jcmFmdCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdtZXJjdXJ5X3JvY2tldCcpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoNSk7XG4gICAgdGhpcy5sYW5kZXIgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbHVuYXJfbW9kdWxlJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCg2KS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg3KTtcblxuICAgIGNvbnN0IGxhYmVsU3R5bGU6IFBoYXNlci5UeXBlcy5HYW1lT2JqZWN0cy5UZXh0LlRleHRTdHlsZSA9IHtcbiAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgY29sb3I6ICcjMzNmZjY2JyxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoNiwgMTIsIDIwLCAwLjcyKScsXG4gICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICB9O1xuICAgIHRoaXMuZWFydGhMYWJlbCA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJ0VBUlRIIFx1MjAyMiBDQVBFIENBTkFWRVJBTCcsIGxhYmVsU3R5bGUpLnNldE9yaWdpbigwLjUsIDApLnNldERlcHRoKDgpO1xuICAgIHRoaXMubW9vbkxhYmVsID0gdGhpcy5hZGQudGV4dCgwLCAwLCAnTU9PTiBcdTIwMjIgMzg0LDQwMCBLTScsIGxhYmVsU3R5bGUpLnNldE9yaWdpbigwLjUsIDApLnNldERlcHRoKDgpO1xuICAgIHRoaXMuYmx1ZXByaW50TGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1ZFSElDTEUgU0NIRU1BVElDJywge1xuICAgICAgICAuLi5sYWJlbFN0eWxlLFxuICAgICAgICBjb2xvcjogJyNmZmI4MzMnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwKVxuICAgICAgLnNldERlcHRoKDgpO1xuXG4gICAgdGhpcy5yZWxheW91dCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG5cbiAgICB0aGlzLmJvdW5kT25SZXNpemUgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMucmVsYXlvdXQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmJvdW5kT25SZXNpemUpO1xuXG4gICAgdGhpcy5ib3VuZE9uU3RhdGVDaGFuZ2UgPSAoKSA9PiB7XG4gICAgICB0aGlzLnN5bmNDcmFmdFRleHR1cmUoKTtcbiAgICB9O1xuICAgIHRoaXMuc2ltLm9uKCdjaGFuZ2UnLCB0aGlzLmJvdW5kT25TdGF0ZUNoYW5nZSk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmJvdW5kT25SZXNpemUpO1xuICAgICAgdGhpcy5zaW0ub2ZmKCdjaGFuZ2UnLCB0aGlzLmJvdW5kT25TdGF0ZUNoYW5nZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN5bmNDcmFmdFRleHR1cmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0NyYWZ0VGV4dHVyZSgpOiB2b2lkIHtcbiAgICBjb25zdCBtaXNzaW9uID0gdGhpcy5zaW0uZ2V0Q3VycmVudE1pc3Npb24oKTtcbiAgICBpZiAodGhpcy50ZXh0dXJlcy5leGlzdHMobWlzc2lvbi5zcHJpdGVLZXkpKSB7XG4gICAgICB0aGlzLmNyYWZ0LnNldFRleHR1cmUobWlzc2lvbi5zcHJpdGVLZXkpO1xuICAgIH1cbiAgICB0aGlzLmJsdWVwcmludExhYmVsLnNldFRleHQoYCR7bWlzc2lvbi5uYW1lLnRvVXBwZXJDYXNlKCl9IFx1MjAyMiAke21pc3Npb24uc3VidGl0bGUudG9VcHBlckNhc2UoKX1gKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVsYXlvdXQodzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBDb3ZlciBiYWNrZ3JvdW5kIGNsZWFubHlcbiAgICBjb25zdCBzY2FsZVggPSB3IC8gdGhpcy5iZy53aWR0aDtcbiAgICBjb25zdCBzY2FsZVkgPSBoIC8gdGhpcy5iZy5oZWlnaHQ7XG4gICAgdGhpcy5iZy5zZXRQb3NpdGlvbih3IC8gMiwgaCAvIDIpLnNldFNjYWxlKE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKSk7XG5cbiAgICBjb25zdCBjb21wYWN0ID0gaCA8IDQ4MDtcbiAgICBjb25zdCB0b3BTYWZlID0gY29tcGFjdCA/IDUyIDogNzY7XG4gICAgY29uc3QgYm90dG9tUmVzZXJ2ZSA9IGNvbXBhY3QgPyAxNTUgOiAyMzA7XG4gICAgY29uc3Qgc3RhZ2VDZW50ZXJZID0gdG9wU2FmZSArIE1hdGgubWF4KDg1LCAoaCAtIHRvcFNhZmUgLSBib3R0b21SZXNlcnZlKSAqIDAuNTIpO1xuXG4gICAgdGhpcy5lYXJ0aFBvcy5zZXQodyAqIDAuMjUsIHN0YWdlQ2VudGVyWSArIChjb21wYWN0ID8gNCA6IDEyKSk7XG4gICAgdGhpcy5tb29uUG9zLnNldCh3ICogMC43Nywgc3RhZ2VDZW50ZXJZIC0gKGNvbXBhY3QgPyA2IDogMTYpKTtcblxuICAgIGNvbnN0IHVuaXQgPSBNYXRoLm1pbih3LCBoKTtcbiAgICBjb25zdCBlYXJ0aFRhcmdldERpYW0gPSBQaGFzZXIuTWF0aC5DbGFtcCh1bml0ICogKGNvbXBhY3QgPyAwLjI4IDogMC4yNCksIDc2LCAxNzApO1xuICAgIC8vIGVhcnRoX2dsb2JlIG9wYXF1ZSBkaWFtZXRlciBpcyB+MzE4cHggb3V0IG9mIDUxMnB4XG4gICAgY29uc3QgZWFydGhTY2FsZSA9IGVhcnRoVGFyZ2V0RGlhbSAvIDMxODtcbiAgICB0aGlzLmVhcnRoLnNldFBvc2l0aW9uKHRoaXMuZWFydGhQb3MueCwgdGhpcy5lYXJ0aFBvcy55KS5zZXRTY2FsZShlYXJ0aFNjYWxlKTtcbiAgICB0aGlzLmVhcnRoUmFkaXVzID0gZWFydGhUYXJnZXREaWFtICogMC41O1xuXG4gICAgY29uc3QgbW9vblRhcmdldERpYW0gPSBQaGFzZXIuTWF0aC5DbGFtcCh1bml0ICogKGNvbXBhY3QgPyAwLjE3IDogMC4xNDUpLCA0OCwgMTA4KTtcbiAgICBjb25zdCBtb29uU2NhbGUgPSBtb29uVGFyZ2V0RGlhbSAvIDI0ODtcbiAgICB0aGlzLm1vb24uc2V0UG9zaXRpb24odGhpcy5tb29uUG9zLngsIHRoaXMubW9vblBvcy55KS5zZXRTY2FsZShtb29uU2NhbGUpO1xuICAgIHRoaXMubW9vblJhZGl1cyA9IG1vb25UYXJnZXREaWFtICogMC41O1xuXG4gICAgdGhpcy5lYXJ0aExhYmVsLnNldFBvc2l0aW9uKHRoaXMuZWFydGhQb3MueCwgdGhpcy5lYXJ0aFBvcy55ICsgdGhpcy5lYXJ0aFJhZGl1cyArIDgpO1xuICAgIHRoaXMubW9vbkxhYmVsLnNldFBvc2l0aW9uKHRoaXMubW9vblBvcy54LCB0aGlzLm1vb25Qb3MueSArIHRoaXMubW9vblJhZGl1cyArIDgpO1xuICAgIHRoaXMuYmx1ZXByaW50TGFiZWwuc2V0UG9zaXRpb24odyAqIDAuNSwgdG9wU2FmZSArIDQpO1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIHRoaXMuZHJhd1N0YXJzKCk7XG4gICAgdGhpcy5kcmF3T3JiaXRhbERpc3BsYXkoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1N0YXJzKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICB0aGlzLnN0YXJzR2Z4LmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc3RhcnMpIHtcbiAgICAgIGNvbnN0IGFscGhhID0gMC4yMiArIDAuMzggKiAoMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDEuNiArIHMucGhhc2UpKTtcbiAgICAgIHRoaXMuc3RhcnNHZnguZmlsbFN0eWxlKDB4YzhmN2RjLCBhbHBoYSk7XG4gICAgICB0aGlzLnN0YXJzR2Z4LmZpbGxDaXJjbGUocy54ICogdywgcy55ICogaCwgcy5yKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdPcmJpdGFsRGlzcGxheSgpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5vcmJpdEdmeDtcbiAgICBjb25zdCBmeCA9IHRoaXMuZnhHZng7XG4gICAgY29uc3QgcmV0ID0gdGhpcy50YXJnZXRSZXRpY2xlO1xuICAgIGcuY2xlYXIoKTtcbiAgICBmeC5jbGVhcigpO1xuICAgIHJldC5jbGVhcigpO1xuXG4gICAgY29uc3QgZXggPSB0aGlzLmVhcnRoUG9zLng7XG4gICAgY29uc3QgZXkgPSB0aGlzLmVhcnRoUG9zLnk7XG4gICAgY29uc3QgbXggPSB0aGlzLm1vb25Qb3MueDtcbiAgICBjb25zdCBteSA9IHRoaXMubW9vblBvcy55O1xuXG4gICAgLy8gUm90YXRpbmcgcGhvc3Bob3IgdGVsZW1ldHJ5IHJpbmdzIGFyb3VuZCBFYXJ0aCAmIE1vb25cbiAgICBnLmxpbmVTdHlsZSgxLCAweDMzZmY2NiwgMC4yOCk7XG4gICAgZy5zdHJva2VDaXJjbGUoZXgsIGV5LCB0aGlzLmVhcnRoUmFkaXVzICsgMTQpO1xuICAgIGcuc3Ryb2tlQ2lyY2xlKG14LCBteSwgdGhpcy5tb29uUmFkaXVzICsgMTIpO1xuXG4gICAgY29uc3Qgc3dlZXBBbmdsZSA9IHRoaXMuYW5pbVRpbWUgKiAwLjY1O1xuICAgIGcubGluZVN0eWxlKDIsIDB4MzNmZjY2LCAwLjU1KTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcuYXJjKGV4LCBleSwgdGhpcy5lYXJ0aFJhZGl1cyArIDE0LCBzd2VlcEFuZ2xlLCBzd2VlcEFuZ2xlICsgMC44KTtcbiAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcuYXJjKG14LCBteSwgdGhpcy5tb29uUmFkaXVzICsgMTIsIC1zd2VlcEFuZ2xlLCAtc3dlZXBBbmdsZSArIDAuOSk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBTdWJ0bGUgZGlzdGFuY2UgY2hvcmQgYmV0d2VlbiBFYXJ0aCBhbmQgTW9vblxuICAgIGcubGluZVN0eWxlKDEsIDB4MzNmZjY2LCAwLjE0KTtcbiAgICBnLmxpbmVCZXR3ZWVuKGV4ICsgdGhpcy5lYXJ0aFJhZGl1cyArIDE4LCBleSwgbXggLSB0aGlzLm1vb25SYWRpdXMgLSAxNiwgbXkpO1xuXG4gICAgY29uc3Qgc3RhdGUgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICBjb25zdCBtaXNzaW9uID0gdGhpcy5zaW0uZ2V0Q3VycmVudE1pc3Npb24oKTtcbiAgICBjb25zdCBwcm9maWxlID0gc3RhdGUubGF1bmNoID8gc3RhdGUubGF1bmNoLnByb2ZpbGUgOiBtaXNzaW9uLmZsaWdodFByb2ZpbGU7XG5cbiAgICAvLyBEcmF3IHRyYWplY3RvcnkgYXJjIGZvciBjdXJyZW50IG1pc3Npb24gcHJvZmlsZVxuICAgIGNvbnN0IGFjdGl2ZUxhdW5jaCA9IHN0YXRlLnNjcmVlbiA9PT0gJ2xhdW5jaGluZycgPyBzdGF0ZS5sYXVuY2ggOiBudWxsO1xuICAgIGNvbnN0IGFyY0FscGhhID0gYWN0aXZlTGF1bmNoID8gMC45IDogMC40MjtcblxuICAgIGlmIChwcm9maWxlID09PSAnc3Vib3JiaXRhbCcpIHtcbiAgICAgIHRoaXMuZHJhd1N1Ym9yYml0YWxBcmMoZywgZXgsIGV5LCBhcmNBbHBoYSk7XG4gICAgfSBlbHNlIGlmIChwcm9maWxlID09PSAnbGVvJykge1xuICAgICAgdGhpcy5kcmF3TGVvT3JiaXQoZywgZXgsIGV5LCBhcmNBbHBoYSk7XG4gICAgfSBlbHNlIGlmIChwcm9maWxlID09PSAncmVuZGV6dm91cycgfHwgcHJvZmlsZSA9PT0gJ2RvY2tpbmcnKSB7XG4gICAgICB0aGlzLmRyYXdHZW1pbmlEb2NraW5nT3JiaXRzKGcsIHJldCwgZXgsIGV5LCBhcmNBbHBoYSwgYWN0aXZlTGF1bmNoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5kcmF3THVuYXJUcmFuc2ZlckFyYyhnLCBleCwgZXksIG14LCBteSwgYXJjQWxwaGEpO1xuICAgIH1cblxuICAgIC8vIFBvc2l0aW9uIHNwYWNlY3JhZnRcbiAgICBpZiAoYWN0aXZlTGF1bmNoKSB7XG4gICAgICB0aGlzLnBvc2l0aW9uQ3JhZnRPbkxhdW5jaChhY3RpdmVMYXVuY2gsIGZ4LCByZXQpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnBvc2l0aW9uQ3JhZnRQcmV2aWV3KG1pc3Npb24uc3ByaXRlS2V5KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdTdWJvcmJpdGFsQXJjKGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgZXg6IG51bWJlciwgZXk6IG51bWJlciwgYWxwaGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGN1cnZlID0gdGhpcy5nZXRTdWJvcmJpdGFsQ3VydmUoZXgsIGV5KTtcbiAgICBnLmxpbmVTdHlsZSgyLCAweDMzZmY2NiwgYWxwaGEpO1xuICAgIGN1cnZlLmRyYXcoZywgMzYpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRTdWJvcmJpdGFsQ3VydmUoZXg6IG51bWJlciwgZXk6IG51bWJlcik6IFBoYXNlci5DdXJ2ZXMuUXVhZHJhdGljQmV6aWVyIHtcbiAgICBjb25zdCBzdGFydCA9IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKGV4ICsgdGhpcy5lYXJ0aFJhZGl1cyAqIDAuMjUsIGV5IC0gdGhpcy5lYXJ0aFJhZGl1cyAqIDAuOTYpO1xuICAgIGNvbnN0IGN0cmwgPSBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihleCArIHRoaXMuZWFydGhSYWRpdXMgKiAxLjQ1LCBleSAtIHRoaXMuZWFydGhSYWRpdXMgKiAyLjEpO1xuICAgIGNvbnN0IGVuZCA9IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKGV4ICsgdGhpcy5lYXJ0aFJhZGl1cyAqIDAuOTYsIGV5IC0gdGhpcy5lYXJ0aFJhZGl1cyAqIDAuMik7XG4gICAgcmV0dXJuIG5ldyBQaGFzZXIuQ3VydmVzLlF1YWRyYXRpY0JlemllcihzdGFydCwgY3RybCwgZW5kKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0xlb09yYml0KGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgZXg6IG51bWJlciwgZXk6IG51bWJlciwgYWxwaGE6IG51bWJlcik6IHZvaWQge1xuICAgIGcubGluZVN0eWxlKDIsIDB4MzNmZjY2LCBhbHBoYSk7XG4gICAgZy5zdHJva2VDaXJjbGUoZXgsIGV5LCB0aGlzLmVhcnRoUmFkaXVzICsgMzYpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3R2VtaW5pRG9ja2luZ09yYml0cyhcbiAgICBnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgcmV0OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgZXg6IG51bWJlcixcbiAgICBleTogbnVtYmVyLFxuICAgIGFscGhhOiBudW1iZXIsXG4gICAgbGF1bmNoOiBMYXVuY2hUZWxlbWV0cnlTdGF0ZSB8IG51bGxcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgcklubmVyID0gdGhpcy5lYXJ0aFJhZGl1cyArIDI4O1xuICAgIGNvbnN0IHJPdXRlciA9IHRoaXMuZWFydGhSYWRpdXMgKyA1MjtcbiAgICBnLmxpbmVTdHlsZSgxLjUsIDB4MzNmZjY2LCBhbHBoYSAqIDAuODUpO1xuICAgIGcuc3Ryb2tlQ2lyY2xlKGV4LCBleSwgcklubmVyKTtcbiAgICBnLmxpbmVTdHlsZSgyLCAweGZmYjgzMywgYWxwaGEgKiAwLjcpO1xuICAgIGcuc3Ryb2tlQ2lyY2xlKGV4LCBleSwgck91dGVyKTtcblxuICAgIC8vIEFnZW5hIHRhcmdldCByZXRpY2xlIG1vdmluZyBvbiBvdXRlciByaW5nXG4gICAgY29uc3QgdEFuZ2xlID0gbGF1bmNoID8gLU1hdGguUEkgKiAwLjQgKyBsYXVuY2gucHJvZ3Jlc3MgKiBNYXRoLlBJICogMS41IDogLU1hdGguUEkgKiAwLjI1ICsgdGhpcy5hbmltVGltZSAqIDAuNTU7XG4gICAgY29uc3QgdHggPSBleCArIE1hdGguY29zKHRBbmdsZSkgKiByT3V0ZXI7XG4gICAgY29uc3QgdHkgPSBleSArIE1hdGguc2luKHRBbmdsZSkgKiByT3V0ZXI7XG4gICAgcmV0LmxpbmVTdHlsZSgyLCAweGZmYjgzMywgMC45NSk7XG4gICAgcmV0LnN0cm9rZUNpcmNsZSh0eCwgdHksIDkpO1xuICAgIHJldC5saW5lQmV0d2Vlbih0eCAtIDE0LCB0eSwgdHggLSA2LCB0eSk7XG4gICAgcmV0LmxpbmVCZXR3ZWVuKHR4ICsgNiwgdHksIHR4ICsgMTQsIHR5KTtcbiAgICByZXQubGluZUJldHdlZW4odHgsIHR5IC0gMTQsIHR4LCB0eSAtIDYpO1xuICAgIHJldC5saW5lQmV0d2Vlbih0eCwgdHkgKyA2LCB0eCwgdHkgKyAxNCk7XG4gIH1cblxuICBwcml2YXRlIGdldEx1bmFyVHJhbnNmZXJDdXJ2ZXMoZXg6IG51bWJlciwgZXk6IG51bWJlciwgbXg6IG51bWJlciwgbXk6IG51bWJlcik6IHtcbiAgICBvdXRib3VuZDogUGhhc2VyLkN1cnZlcy5DdWJpY0JlemllcjtcbiAgICBpbmJvdW5kOiBQaGFzZXIuQ3VydmVzLkN1YmljQmV6aWVyO1xuICB9IHtcbiAgICBjb25zdCBwMCA9IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKGV4ICsgdGhpcy5lYXJ0aFJhZGl1cyArIDE2LCBleSAtIDEwKTtcbiAgICBjb25zdCBwMSA9IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKGV4ICsgKG14IC0gZXgpICogMC4zNSwgTWF0aC5taW4oZXksIG15KSAtIDk2KTtcbiAgICBjb25zdCBwMiA9IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKGV4ICsgKG14IC0gZXgpICogMC43MiwgTWF0aC5taW4oZXksIG15KSAtIDcyKTtcbiAgICBjb25zdCBwMyA9IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKG14LCBteSAtIHRoaXMubW9vblJhZGl1cyAtIDE4KTtcblxuICAgIGNvbnN0IHIwID0gbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIobXgsIG15ICsgdGhpcy5tb29uUmFkaXVzICsgMTgpO1xuICAgIGNvbnN0IHIxID0gbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoZXggKyAobXggLSBleCkgKiAwLjY4LCBNYXRoLm1heChleSwgbXkpICsgNzQpO1xuICAgIGNvbnN0IHIyID0gbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoZXggKyAobXggLSBleCkgKiAwLjMyLCBNYXRoLm1heChleSwgbXkpICsgODYpO1xuICAgIGNvbnN0IHIzID0gbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoZXggKyB0aGlzLmVhcnRoUmFkaXVzICsgMTQsIGV5ICsgMTQpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIG91dGJvdW5kOiBuZXcgUGhhc2VyLkN1cnZlcy5DdWJpY0JlemllcihwMCwgcDEsIHAyLCBwMyksXG4gICAgICBpbmJvdW5kOiBuZXcgUGhhc2VyLkN1cnZlcy5DdWJpY0JlemllcihyMCwgcjEsIHIyLCByMyksXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0x1bmFyVHJhbnNmZXJBcmMoXG4gICAgZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIGV4OiBudW1iZXIsXG4gICAgZXk6IG51bWJlcixcbiAgICBteDogbnVtYmVyLFxuICAgIG15OiBudW1iZXIsXG4gICAgYWxwaGE6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCB7IG91dGJvdW5kLCBpbmJvdW5kIH0gPSB0aGlzLmdldEx1bmFyVHJhbnNmZXJDdXJ2ZXMoZXgsIGV5LCBteCwgbXkpO1xuICAgIGcubGluZVN0eWxlKDIsIDB4MzNmZjY2LCBhbHBoYSk7XG4gICAgb3V0Ym91bmQuZHJhdyhnLCA0NCk7XG4gICAgZy5saW5lU3R5bGUoMS41LCAweDYyZDRmZiwgYWxwaGEgKiAwLjcyKTtcbiAgICBpbmJvdW5kLmRyYXcoZywgNDQpO1xuICAgIGcubGluZVN0eWxlKDIsIDB4MzNmZjY2LCBhbHBoYSAqIDAuODUpO1xuICAgIGcuc3Ryb2tlQ2lyY2xlKG14LCBteSwgdGhpcy5tb29uUmFkaXVzICsgMTgpO1xuICB9XG5cbiAgcHJpdmF0ZSBwb3NpdGlvbkNyYWZ0UHJldmlldyhzcHJpdGVLZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMubGFuZGVyLnNldFZpc2libGUoZmFsc2UpO1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGNvbXBhY3QgPSB0aGlzLnNjYWxlLmhlaWdodCA8IDQ4MDtcbiAgICBjb25zdCBtaWRYID0gdyAqIDAuNTE7XG4gICAgY29uc3QgbWlkWSA9ICh0aGlzLmVhcnRoUG9zLnkgKyB0aGlzLm1vb25Qb3MueSkgKiAwLjUgKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMi4wKSAqIDU7XG5cbiAgICBjb25zdCB0YXJnZXRIID0gc3ByaXRlS2V5ID09PSAnc2F0dXJuX3YnID8gKGNvbXBhY3QgPyAxMDUgOiAxNDgpIDogY29tcGFjdCA/IDg2IDogMTIyO1xuICAgIGNvbnN0IHNjYWxlID0gdGFyZ2V0SCAvIE1hdGgubWF4KDEyOCwgdGhpcy5jcmFmdC5oZWlnaHQpO1xuICAgIHRoaXMuY3JhZnQuc2V0VmlzaWJsZSh0cnVlKS5zZXRQb3NpdGlvbihtaWRYLCBtaWRZKS5zZXRTY2FsZShzY2FsZSkuc2V0Um90YXRpb24oMCk7XG5cbiAgICAvLyBTdWJ0bGUgYmx1ZXByaW50IHJldGljbGUgYm94IGJlaGluZCBwcmV2aWV3IGNyYWZ0XG4gICAgY29uc3QgZnggPSB0aGlzLmZ4R2Z4O1xuICAgIGNvbnN0IGJveFcgPSBjb21wYWN0ID8gNTIgOiA3MDtcbiAgICBjb25zdCBib3hIID0gdGFyZ2V0SCArIDE4O1xuICAgIGZ4LmxpbmVTdHlsZSgxLCAweDMzZmY2NiwgMC4yOCk7XG4gICAgZnguc3Ryb2tlUmVjdChtaWRYIC0gYm94VyAvIDIsIG1pZFkgLSBib3hIIC8gMiwgYm94VywgYm94SCk7XG4gIH1cblxuICBwcml2YXRlIHBvc2l0aW9uQ3JhZnRPbkxhdW5jaChcbiAgICBsOiBMYXVuY2hUZWxlbWV0cnlTdGF0ZSxcbiAgICBmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHJldDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGV4ID0gdGhpcy5lYXJ0aFBvcy54O1xuICAgIGNvbnN0IGV5ID0gdGhpcy5lYXJ0aFBvcy55O1xuICAgIGNvbnN0IG14ID0gdGhpcy5tb29uUG9zLng7XG4gICAgY29uc3QgbXkgPSB0aGlzLm1vb25Qb3MueTtcbiAgICBjb25zdCBwID0gbC5wcm9ncmVzcztcblxuICAgIGNvbnN0IHBvcyA9IG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKCk7XG4gICAgbGV0IGFuZ2xlID0gMDtcbiAgICB0aGlzLmxhbmRlci5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIGlmIChsLnByb2ZpbGUgPT09ICdzdWJvcmJpdGFsJykge1xuICAgICAgY29uc3QgY3VydmUgPSB0aGlzLmdldFN1Ym9yYml0YWxDdXJ2ZShleCwgZXkpO1xuICAgICAgY3VydmUuZ2V0UG9pbnQocCwgcG9zKTtcbiAgICAgIGNvbnN0IHRhbiA9IGN1cnZlLmdldFRhbmdlbnQocCk7XG4gICAgICBhbmdsZSA9IE1hdGguYXRhbjIodGFuLnksIHRhbi54KSArIE1hdGguUEkgLyAyO1xuICAgIH0gZWxzZSBpZiAobC5wcm9maWxlID09PSAnbGVvJykge1xuICAgICAgY29uc3QgYSA9IC1NYXRoLlBJICogMC41ICsgcCAqIE1hdGguUEkgKiAyLjU7XG4gICAgICBjb25zdCByID0gdGhpcy5lYXJ0aFJhZGl1cyArIDM2O1xuICAgICAgcG9zLnNldChleCArIE1hdGguY29zKGEpICogciwgZXkgKyBNYXRoLnNpbihhKSAqIHIpO1xuICAgICAgYW5nbGUgPSBhICsgTWF0aC5QSTtcbiAgICB9IGVsc2UgaWYgKGwucHJvZmlsZSA9PT0gJ3JlbmRlenZvdXMnIHx8IGwucHJvZmlsZSA9PT0gJ2RvY2tpbmcnKSB7XG4gICAgICBjb25zdCBhID0gLU1hdGguUEkgKiAwLjc1ICsgcCAqIE1hdGguUEkgKiAxLjg1O1xuICAgICAgY29uc3QgciA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLmVhcnRoUmFkaXVzICsgMjgsIHRoaXMuZWFydGhSYWRpdXMgKyA1MiwgTWF0aC5taW4oMSwgcCAqIDEuMzUpKTtcbiAgICAgIHBvcy5zZXQoZXggKyBNYXRoLmNvcyhhKSAqIHIsIGV5ICsgTWF0aC5zaW4oYSkgKiByKTtcbiAgICAgIGFuZ2xlID0gYSArIE1hdGguUEk7XG4gICAgICBpZiAocCA+IDAuNjggJiYgbC53aWxsU3VjY2VlZCkge1xuICAgICAgICByZXQubGluZVN0eWxlKDIsIDB4MzNmZjY2LCAwLjk1KTtcbiAgICAgICAgcmV0LnN0cm9rZUNpcmNsZShwb3MueCwgcG9zLnksIDE4ICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDEyKSAqIDMpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCB7IG91dGJvdW5kLCBpbmJvdW5kIH0gPSB0aGlzLmdldEx1bmFyVHJhbnNmZXJDdXJ2ZXMoZXgsIGV5LCBteCwgbXkpO1xuICAgICAgaWYgKHAgPCAwLjQ4KSB7XG4gICAgICAgIGNvbnN0IHQgPSBwIC8gMC40ODtcbiAgICAgICAgb3V0Ym91bmQuZ2V0UG9pbnQodCwgcG9zKTtcbiAgICAgICAgY29uc3QgdGFuID0gb3V0Ym91bmQuZ2V0VGFuZ2VudCh0KTtcbiAgICAgICAgYW5nbGUgPSBNYXRoLmF0YW4yKHRhbi55LCB0YW4ueCkgKyBNYXRoLlBJIC8gMjtcbiAgICAgIH0gZWxzZSBpZiAocCA8IDAuNzYpIHtcbiAgICAgICAgY29uc3QgdCA9IChwIC0gMC40OCkgLyAwLjI4O1xuICAgICAgICBjb25zdCBhID0gLU1hdGguUEkgLyAyICsgdCAqIE1hdGguUEk7XG4gICAgICAgIHBvcy5zZXQobXggKyBNYXRoLmNvcyhhKSAqICh0aGlzLm1vb25SYWRpdXMgKyAxOCksIG15ICsgTWF0aC5zaW4oYSkgKiAodGhpcy5tb29uUmFkaXVzICsgMTgpKTtcbiAgICAgICAgYW5nbGUgPSBhICsgTWF0aC5QSTtcblxuICAgICAgICAvLyBBcG9sbG8gMTEgTHVuYXIgTW9kdWxlIGRlc2NlbnQgYW5pbWF0aW9uIVxuICAgICAgICBpZiAobC5wcm9maWxlID09PSAnbHVuYXJfbGFuZGluZycgJiYgbC53aWxsU3VjY2VlZCkge1xuICAgICAgICAgIGNvbnN0IGRlc2NlbnRUID0gTWF0aC5zaW4odCAqIE1hdGguUEkpO1xuICAgICAgICAgIGNvbnN0IGxtRGlzdCA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLm1vb25SYWRpdXMgKyAxNiwgdGhpcy5tb29uUmFkaXVzICsgMiwgZGVzY2VudFQpO1xuICAgICAgICAgIGNvbnN0IGxtWCA9IG14ICsgTWF0aC5jb3MoMCkgKiBsbURpc3Q7XG4gICAgICAgICAgY29uc3QgbG1ZID0gbXk7XG4gICAgICAgICAgdGhpcy5sYW5kZXIuc2V0VmlzaWJsZSh0cnVlKS5zZXRQb3NpdGlvbihsbVgsIGxtWSkuc2V0U2NhbGUoMC4xNik7XG4gICAgICAgICAgZngubGluZVN0eWxlKDIsIDB4ZmZiODMzLCAwLjkpO1xuICAgICAgICAgIGZ4LmxpbmVCZXR3ZWVuKGxtWCAtIDQsIGxtWSwgbXggKyB0aGlzLm1vb25SYWRpdXMgKiAwLjg1LCBteSk7XG4gICAgICAgICAgaWYgKGRlc2NlbnRUID4gMC44NSkge1xuICAgICAgICAgICAgZnguZmlsbFN0eWxlKDB4MzNmZjY2LCAwLjQ1KTtcbiAgICAgICAgICAgIGZ4LmZpbGxDaXJjbGUobXggKyB0aGlzLm1vb25SYWRpdXMsIG15LCAxMik7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCB0ID0gKHAgLSAwLjc2KSAvIDAuMjQ7XG4gICAgICAgIGluYm91bmQuZ2V0UG9pbnQodCwgcG9zKTtcbiAgICAgICAgY29uc3QgdGFuID0gaW5ib3VuZC5nZXRUYW5nZW50KHQpO1xuICAgICAgICBhbmdsZSA9IE1hdGguYXRhbjIodGFuLnksIHRhbi54KSArIE1hdGguUEkgLyAyO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGNyYWZ0U2NhbGUgPSA1NCAvIE1hdGgubWF4KDEyOCwgdGhpcy5jcmFmdC5oZWlnaHQpO1xuICAgIHRoaXMuY3JhZnQuc2V0VmlzaWJsZSh0cnVlKS5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpLnNldFNjYWxlKGNyYWZ0U2NhbGUpLnNldFJvdGF0aW9uKGFuZ2xlKTtcblxuICAgIC8vIEV4aGF1c3QgcGx1bWUgJiB0ZWxlbWV0cnkgYmVhY29uIHB1bHNlXG4gICAgY29uc3QgZmxhbWVDb2xvciA9IGwud2lsbFN1Y2NlZWQgfHwgcCA8IGwuZmFpbEF0UHJvZ3Jlc3MgLSAwLjA4ID8gMHgzM2ZmNjYgOiAweGZmNGQ0ZDtcbiAgICBmeC5maWxsU3R5bGUoZmxhbWVDb2xvciwgMC4zNSk7XG4gICAgZnguZmlsbENpcmNsZShwb3MueCwgcG9zLnksIDE0ICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDE4KSAqIDMpO1xuICAgIGZ4LmxpbmVTdHlsZSgxLjUsIGZsYW1lQ29sb3IsIDAuODUpO1xuICAgIGZ4LnN0cm9rZUNpcmNsZShwb3MueCwgcG9zLnksIDIwKTtcbiAgfVxufVxuIiwgImltcG9ydCB7XG4gIEFSQ0hJVEVDVFVSRVMsXG4gIE1BWF9SRF9MRVZFTCxcbiAgTUlTU0lPTlMsXG4gIFBJTExBUl9JTkZPLFxuICBSRF9MRVZFTF9DT1NULFxuICBTUElOT0ZGUyxcbiAgZm9ybWF0UHJvZ3JhbURhdGUsXG59IGZyb20gJy4uL2RhdGEnO1xuaW1wb3J0IHsgUHJvZ3JhbVNpbSB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgUmV0cm9BdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IExhdW5jaFRlbGVtZXRyeVN0YXRlLCBQaWxsYXJJZCwgUHJvZ3JhbVN0YXRlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgQ29uc29sZVVJIHtcbiAgcHJpdmF0ZSBzaW06IFByb2dyYW1TaW07XG4gIHByaXZhdGUgYXVkaW86IFJldHJvQXVkaW87XG4gIHByaXZhdGUgdG9hc3RUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gQ2FjaGVkIGVsZW1lbnRzXG4gIHByaXZhdGUgdG9wSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1odWQnKSE7XG4gIHByaXZhdGUgYm90dG9tQ29uc29sZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3R0b20tY29uc29sZScpITtcbiAgcHJpdmF0ZSBsYXVuY2hTdHJpcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYXVuY2gtc3RyaXAnKSE7XG4gIHByaXZhdGUgdG9hc3RCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtYmFubmVyJykhO1xuXG4gIHByaXZhdGUgbW9kYWxUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC10aXRsZScpITtcbiAgcHJpdmF0ZSBtb2RhbEFyY2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtYXJjaCcpITtcbiAgcHJpdmF0ZSBtb2RhbFNldGJhY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtc2V0YmFjaycpITtcbiAgcHJpdmF0ZSBtb2RhbERlYnJpZWYgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtZGVicmllZicpITtcbiAgcHJpdmF0ZSBtb2RhbFNwaW5vZmZzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLXNwaW5vZmZzJykhO1xuICBwcml2YXRlIG1vZGFsRW5kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWVuZCcpITtcblxuICBwcml2YXRlIGh1ZERhdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRhdGUnKSE7XG4gIHByaXZhdGUgaHVkTW9udGhzTGVmdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbW9udGhzLWxlZnQnKSE7XG4gIHByaXZhdGUgaHVkVGltZWxpbmVGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10aW1lbGluZS1maWxsJykhO1xuICBwcml2YXRlIGh1ZFBoYXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1waGFzZScpITtcbiAgcHJpdmF0ZSBodWRCdWRnZXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJ1ZGdldCcpITtcbiAgcHJpdmF0ZSBodWRTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2NvcmUnKSE7XG4gIHByaXZhdGUgYnRuU3Bpbm9mZnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwaW5vZmZzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgbWlzc2lvblN0ZXBCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtaXNzaW9uLXN0ZXAtYmFkZ2UnKSE7XG4gIHByaXZhdGUgbWlzc2lvbk5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWlzc2lvbi1uYW1lJykhO1xuICBwcml2YXRlIG1pc3Npb25EZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21pc3Npb24tZGVzYycpITtcbiAgcHJpdmF0ZSBtaXNzaW9uUmVxcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtaXNzaW9uLXJlcXMnKSE7XG4gIHByaXZhdGUgYXJjaFN1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXJjaC1zdW1tYXJ5JykhO1xuICBwcml2YXRlIHJkTGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZC1saXN0JykhO1xuICBwcml2YXRlIGxhdW5jaER1cmF0aW9uQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGF1bmNoLWR1cmF0aW9uLWJhZGdlJykhO1xuICBwcml2YXRlIHJlbGlhYmlsaXR5VmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlbGlhYmlsaXR5LXZhbCcpITtcbiAgcHJpdmF0ZSBsYXVuY2hNZXRhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xhdW5jaC1tZXRhJykhO1xuICBwcml2YXRlIGJ0bkxhdW5jaCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbGF1bmNoJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmVzZWFyY2hRID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXNlYXJjaC1xJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0ZWxlbVBoYXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RlbGVtLXBoYXNlJykhO1xuICBwcml2YXRlIHRlbGVtQWx0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RlbGVtLWFsdCcpITtcbiAgcHJpdmF0ZSB0ZWxlbVZlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZWxlbS12ZWwnKSE7XG4gIHByaXZhdGUgdGVsZW1SbmcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGVsZW0tcm5nJykhO1xuICBwcml2YXRlIHRlbGVtU3RhdHVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RlbGVtLXN0YXR1cycpITtcblxuICBwcml2YXRlIHRpdGxlQmVzdFJlY29yZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1iZXN0LXJlY29yZCcpITtcbiAgcHJpdmF0ZSBhcmNoR3JpZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhcmNoLWdyaWQnKSE7XG4gIHByaXZhdGUgc2V0YmFja1RpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NldGJhY2stdGl0bGUnKSE7XG4gIHByaXZhdGUgc2V0YmFja0Rlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2V0YmFjay1kZXNjJykhO1xuICBwcml2YXRlIHNldGJhY2tTYWZlSW5mbyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZXRiYWNrLXNhZmUtaW5mbycpITtcbiAgcHJpdmF0ZSBzZXRiYWNrUmlza0luZm8gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2V0YmFjay1yaXNrLWluZm8nKSE7XG5cbiAgcHJpdmF0ZSBkZWJyaWVmRXllYnJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWJyaWVmLWV5ZWJyb3cnKSE7XG4gIHByaXZhdGUgZGVicmllZlRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlYnJpZWYtdGl0bGUnKSE7XG4gIHByaXZhdGUgZGVicmllZlN1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVicmllZi1zdW1tYXJ5JykhO1xuICBwcml2YXRlIGRlYnJpZWZTdGF0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWJyaWVmLXN0YXRzJykhO1xuICBwcml2YXRlIGRlYnJpZWZTcGlub2ZmcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWJyaWVmLXNwaW5vZmZzJykhO1xuXG4gIHByaXZhdGUgc3Bpbm9mZkdyaWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3Bpbm9mZi1ncmlkJykhO1xuXG4gIHByaXZhdGUgZW5kRXllYnJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZXllYnJvdycpITtcbiAgcHJpdmF0ZSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kU3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3VtbWFyeScpITtcbiAgcHJpdmF0ZSBlbmRNZXRyaWNzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tZXRyaWNzJykhO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogUHJvZ3JhbVNpbSwgYXVkaW86IFJldHJvQXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG5cbiAgICB0aGlzLnNpbS5vbignY2hhbmdlJywgKHN0YXRlOiBQcm9ncmFtU3RhdGUpID0+IHRoaXMucmVuZGVyKHN0YXRlKSk7XG4gICAgdGhpcy5zaW0ub24oJ3RlbGVtZXRyeVRpY2snLCAobGF1bmNoOiBMYXVuY2hUZWxlbWV0cnlTdGF0ZSkgPT4gdGhpcy5yZW5kZXJUZWxlbWV0cnkobGF1bmNoKSk7XG4gICAgdGhpcy5zaW0ub24oJ3RvYXN0JywgKG1zZzogc3RyaW5nKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcblxuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTGF1bmNoLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0ubGF1bmNoQ3VycmVudE1pc3Npb24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUmVzZWFyY2hRLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uYWR2YW5jZVJlc2VhcmNoUXVhcnRlcigpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1mYXN0LWZvcndhcmQnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5mYXN0Rm9yd2FyZExhdW5jaCgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zYWZldHktcmV2aWV3JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0ucmVzb2x2ZVNldGJhY2sodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNraXAtc2FmZXR5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0ucmVzb2x2ZVNldGJhY2soZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kZWJyaWVmLWNvbnRpbnVlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0uY29udGludWVEZWJyaWVmKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNwaW5vZmZzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5yZW5kZXJTcGlub2Zmc01vZGFsKHRoaXMuc2ltLnN0YXRlKTtcbiAgICAgIHRoaXMubW9kYWxTcGlub2Zmcy5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2Utc3Bpbm9mZnMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm1vZGFsU3Bpbm9mZnMuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnQVVESU8gT0ZGJyA6ICdBVURJTyBPTic7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmIChlLmtleSA9PT0gJ20nIHx8IGUua2V5ID09PSAnTScpIHtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnQVVESU8gT0ZGJyA6ICdBVURJTyBPTic7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpIHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgICAgdGhpcy5zaW0uc3RhcnRHYW1lKCk7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5zaW0uc3RhdGUuc2NyZWVuID09PSAnZGVicmllZicpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5zaW0uY29udGludWVEZWJyaWVmKCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgIHRoaXMubW9kYWxTcGlub2Zmcy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy50b2FzdEJhbm5lci50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZXIgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVyKTtcbiAgICB9XG4gICAgdGhpcy50b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9LCAzMDAwKTtcbiAgfVxuXG4gIHJlbmRlcihzdDogUHJvZ3JhbVN0YXRlKTogdm9pZCB7XG4gICAgLy8gTXV0ZSBidXR0b24gc3luY1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gJ0FVRElPIE9GRicgOiAnQVVESU8gT04nO1xuXG4gICAgLy8gVmlzaWJpbGl0eSBzd2l0Y2hlc1xuICAgIGNvbnN0IGlzVGl0bGUgPSBzdC5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgY29uc3QgaXNMYXVuY2hpbmcgPSBzdC5zY3JlZW4gPT09ICdsYXVuY2hpbmcnO1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHN0LnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuXG4gICAgdGhpcy5tb2RhbFRpdGxlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1RpdGxlKTtcbiAgICB0aGlzLnRvcEh1ZC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcbiAgICB0aGlzLmJvdHRvbUNvbnNvbGUuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5sYXVuY2hTdHJpcC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNMYXVuY2hpbmcpO1xuXG4gICAgdGhpcy5tb2RhbEFyY2guY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc3Quc2NyZWVuICE9PSAnYXJjaGl0ZWN0dXJlJyk7XG4gICAgdGhpcy5tb2RhbFNldGJhY2suY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc3Quc2NyZWVuICE9PSAnc2V0YmFjaycpO1xuICAgIHRoaXMubW9kYWxEZWJyaWVmLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0LnNjcmVlbiAhPT0gJ2RlYnJpZWYnKTtcbiAgICB0aGlzLm1vZGFsRW5kLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0LnNjcmVlbiAhPT0gJ2dhbWVvdmVyJyk7XG5cbiAgICBpZiAoaXNUaXRsZSkge1xuICAgICAgaWYgKHN0LmhpZ2hTY29yZSA+IDApIHtcbiAgICAgICAgY29uc3QgZGF0ZU5vdGUgPSBzdC5iZXN0TGFuZGluZ0RhdGUgPyBgIFx1MjAyMiBCRVNUIExBTkRJTkc6ICR7c3QuYmVzdExhbmRpbmdEYXRlfWAgOiAnJztcbiAgICAgICAgdGhpcy50aXRsZUJlc3RSZWNvcmQudGV4dENvbnRlbnQgPSBgSElHSCBTQ09SRTogJHtzdC5oaWdoU2NvcmV9JHtkYXRlTm90ZX1gO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy50aXRsZUJlc3RSZWNvcmQudGV4dENvbnRlbnQgPSAnUExFREdFOiBMQU5EIEEgQ1JFVyBPTiBUSEUgTU9PTiBCRUZPUkUgREVDIDE5NjknO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBUb3AgSFVEXG4gICAgY29uc3QgbWlzc2lvbiA9IHRoaXMuc2ltLmdldEN1cnJlbnRNaXNzaW9uKCk7XG4gICAgY29uc3QgbW9udGhzTGVmdCA9IE1hdGgubWF4KDAsIHN0LmRlYWRsaW5lTW9udGggLSBzdC5tb250aEluZGV4KTtcbiAgICBjb25zdCBwY3RFbGFwc2VkID0gTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKChzdC5tb250aEluZGV4IC8gc3QuZGVhZGxpbmVNb250aCkgKiAxMDApKTtcblxuICAgIHRoaXMuaHVkRGF0ZS50ZXh0Q29udGVudCA9IGZvcm1hdFByb2dyYW1EYXRlKHN0Lm1vbnRoSW5kZXgpO1xuICAgIHRoaXMuaHVkTW9udGhzTGVmdC50ZXh0Q29udGVudCA9IGAke21vbnRoc0xlZnR9IE1PIExFRlRgO1xuICAgIHRoaXMuaHVkTW9udGhzTGVmdC5zdHlsZS5jb2xvciA9IG1vbnRoc0xlZnQgPD0gMTggPyAndmFyKC0tZGFuZ2VyKScgOiAndmFyKC0tYW1iZXIpJztcbiAgICB0aGlzLmh1ZFRpbWVsaW5lRmlsbC5zdHlsZS53aWR0aCA9IGAke3BjdEVsYXBzZWR9JWA7XG4gICAgdGhpcy5odWRQaGFzZS50ZXh0Q29udGVudCA9IG1pc3Npb24ucGhhc2U7XG4gICAgdGhpcy5odWRCdWRnZXQudGV4dENvbnRlbnQgPSBgJCR7c3QuYnVkZ2V0fU1gO1xuICAgIHRoaXMuaHVkU2NvcmUudGV4dENvbnRlbnQgPSBgJHtzdC5zY29yZX1gO1xuICAgIHRoaXMuYnRuU3Bpbm9mZnMudGV4dENvbnRlbnQgPSBgU1BJTi1PRkZTICgke3N0LnVubG9ja2VkU3Bpbm9mZnMubGVuZ3RofS8ke1NQSU5PRkZTLmxlbmd0aH0pYDtcblxuICAgIGlmIChpc1BsYXlpbmcpIHtcbiAgICAgIHRoaXMucmVuZGVyUGxhbm5pbmdDb25zb2xlKHN0KTtcbiAgICB9IGVsc2UgaWYgKGlzTGF1bmNoaW5nICYmIHN0LmxhdW5jaCkge1xuICAgICAgdGhpcy5yZW5kZXJUZWxlbWV0cnkoc3QubGF1bmNoKTtcbiAgICB9IGVsc2UgaWYgKHN0LnNjcmVlbiA9PT0gJ2FyY2hpdGVjdHVyZScpIHtcbiAgICAgIHRoaXMucmVuZGVyQXJjaGl0ZWN0dXJlTW9kYWwoc3QpO1xuICAgIH0gZWxzZSBpZiAoc3Quc2NyZWVuID09PSAnc2V0YmFjaycgJiYgc3QuYWN0aXZlU2V0YmFjaykge1xuICAgICAgdGhpcy5yZW5kZXJTZXRiYWNrTW9kYWwoc3QpO1xuICAgIH0gZWxzZSBpZiAoc3Quc2NyZWVuID09PSAnZGVicmllZicgJiYgc3QuZGVicmllZikge1xuICAgICAgdGhpcy5yZW5kZXJEZWJyaWVmTW9kYWwoc3QpO1xuICAgIH0gZWxzZSBpZiAoc3Quc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLnJlbmRlckVuZE1vZGFsKHN0KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclBsYW5uaW5nQ29uc29sZShzdDogUHJvZ3JhbVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgbWlzc2lvbiA9IHRoaXMuc2ltLmdldEN1cnJlbnRNaXNzaW9uKCk7XG4gICAgY29uc3QgcmVsaWFiaWxpdHkgPSB0aGlzLnNpbS5jb21wdXRlUmVsaWFiaWxpdHkoKTtcblxuICAgIHRoaXMubWlzc2lvblN0ZXBCYWRnZS50ZXh0Q29udGVudCA9IGBNSVNTSU9OICR7bWlzc2lvbi5pbmRleCArIDF9IC8gJHtNSVNTSU9OUy5sZW5ndGh9YDtcbiAgICB0aGlzLm1pc3Npb25OYW1lLnRleHRDb250ZW50ID0gYCR7bWlzc2lvbi5uYW1lfSBcdTIwMTQgJHttaXNzaW9uLnN1YnRpdGxlfWA7XG4gICAgdGhpcy5taXNzaW9uRGVzYy50ZXh0Q29udGVudCA9IG1pc3Npb24uZGVzY3JpcHRpb247XG5cbiAgICAvLyBSZXF1aXJlbWVudHMgcGlsbHNcbiAgICBjb25zdCByZXFzOiBBcnJheTx7IGxhYmVsOiBzdHJpbmc7IGN1cjogbnVtYmVyOyBuZWVkOiBudW1iZXIgfT4gPSBbXG4gICAgICB7IGxhYmVsOiAnSEVBVCcsIGN1cjogc3QucmQuaGVhdFNoaWVsZHMsIG5lZWQ6IG1pc3Npb24ucmVxSGVhdCB9LFxuICAgICAgeyBsYWJlbDogJ0dVSUQnLCBjdXI6IHN0LnJkLmd1aWRhbmNlLCBuZWVkOiBtaXNzaW9uLnJlcUd1aWRhbmNlIH0sXG4gICAgICB7IGxhYmVsOiAnU0FGRScsIGN1cjogc3QucmQuc2FmZXR5LCBuZWVkOiBtaXNzaW9uLnJlcVNhZmV0eSB9LFxuICAgIF07XG4gICAgdGhpcy5taXNzaW9uUmVxcy5pbm5lckhUTUwgPSByZXFzXG4gICAgICAubWFwKChyKSA9PiB7XG4gICAgICAgIGNvbnN0IGNscyA9IHIuY3VyID49IHIubmVlZCA/ICdyZXEtcGlsbCBtZXQnIDogJ3JlcS1waWxsIHdhcm4nO1xuICAgICAgICByZXR1cm4gYDxzcGFuIGNsYXNzPVwiJHtjbHN9XCI+JHtyLmxhYmVsfSBMViAke3IuY3VyfS8ke3IubmVlZH08L3NwYW4+YDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICBjb25zdCBhcmNoID0gdGhpcy5zaW0uZ2V0QXJjaGl0ZWN0dXJlRGVmKCk7XG4gICAgaWYgKGFyY2gpIHtcbiAgICAgIHRoaXMuYXJjaFN1bW1hcnkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmFyY2hTdW1tYXJ5LmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cInJlcS1waWxsIG1ldFwiPkFSQ0g6ICR7YXJjaC5zaG9ydE5hbWV9ICgke2FyY2gucGF5bG9hZFRvbnN9dCk8L3NwYW4+YDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hcmNoU3VtbWFyeS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBSJkQgUGlsbGFyc1xuICAgIGNvbnN0IHBpbGxhcnM6IFBpbGxhcklkW10gPSBbJ2hlYXRTaGllbGRzJywgJ2d1aWRhbmNlJywgJ3NhZmV0eSddO1xuICAgIHRoaXMucmRMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgcCBvZiBwaWxsYXJzKSB7XG4gICAgICBjb25zdCBpbmZvID0gUElMTEFSX0lORk9bcF07XG4gICAgICBjb25zdCBsdmwgPSBzdC5yZFtwXTtcbiAgICAgIGNvbnN0IGNhbkJ1eSA9IGx2bCA8IE1BWF9SRF9MRVZFTCAmJiBzdC5idWRnZXQgPj0gUkRfTEVWRUxfQ09TVDtcblxuICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3cuY2xhc3NOYW1lID0gJ3JkLXJvdyc7XG5cbiAgICAgIGxldCBwaXBzSHRtbCA9ICcnO1xuICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPD0gTUFYX1JEX0xFVkVMOyBpKyspIHtcbiAgICAgICAgcGlwc0h0bWwgKz0gYDxzcGFuIGNsYXNzPVwicmQtcGlwICR7aSA8PSBsdmwgPyAnZmlsbGVkJyA6ICcnfVwiPjwvc3Bhbj5gO1xuICAgICAgfVxuXG4gICAgICByb3cuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwicmQtbWV0YVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZC1uYW1lLXJvd1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJyZC1uYW1lXCI+JHtpbmZvLm5hbWV9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJyZC1sdmxcIj5MViAke2x2bH0gLyAke01BWF9SRF9MRVZFTH08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJkLXBpcHNcIj4ke3BpcHNIdG1sfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJkLWNvbnRyb2xzXCI+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tc3RlcFwiIHR5cGU9XCJidXR0b25cIiAke2NhbkJ1eSA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICAke2x2bCA+PSBNQVhfUkRfTEVWRUwgPyAnTUFYJyA6ICcrJDQwTSd9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcblxuICAgICAgY29uc3QgYnRuID0gcm93LnF1ZXJ5U2VsZWN0b3IoJ2J1dHRvbicpITtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLnNpbS5pbnZlc3RQaWxsYXIocCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMucmRMaXN0LmFwcGVuZENoaWxkKHJvdyk7XG4gICAgfVxuXG4gICAgLy8gTGF1bmNoIHJlYWRpbmVzc1xuICAgIHRoaXMubGF1bmNoRHVyYXRpb25CYWRnZS50ZXh0Q29udGVudCA9IGArJHttaXNzaW9uLmJhc2VNb250aHN9IE1PIFx1MjAyMiAkJHttaXNzaW9uLmJhc2VDb3N0fU1gO1xuICAgIHRoaXMucmVsaWFiaWxpdHlWYWwudGV4dENvbnRlbnQgPSBgJHtyZWxpYWJpbGl0eX0lYDtcbiAgICB0aGlzLnJlbGlhYmlsaXR5VmFsLnN0eWxlLmNvbG9yID1cbiAgICAgIHJlbGlhYmlsaXR5ID49IDgwID8gJ3ZhcigtLXBob3NwaG9yKScgOiByZWxpYWJpbGl0eSA+PSA2MCA/ICd2YXIoLS1hbWJlciknIDogJ3ZhcigtLWRhbmdlciknO1xuXG4gICAgY29uc3QgZG9ja2luZ1N0ciA9IHN0LmdlbWluaURvY2tpbmdNYXN0ZXJlZCA/ICdNQVNURVJFRCAoQVBPTExPIDExIFJFQURZKScgOiAnUEVORElORyBHRU1JTkkgVklJSSc7XG4gICAgdGhpcy5sYXVuY2hNZXRhLmlubmVySFRNTCA9IGBHZW1pbmkgRG9ja2luZzogPHN0cm9uZyBzdHlsZT1cImNvbG9yOiR7XG4gICAgICBzdC5nZW1pbmlEb2NraW5nTWFzdGVyZWQgPyAndmFyKC0tcGhvc3Bob3IpJyA6ICd2YXIoLS1hbWJlciknXG4gICAgfVwiPiR7ZG9ja2luZ1N0cn08L3N0cm9uZz48YnIvPkNyZXcgU2FmZXR5IE1hcmdpbjogJHtzdC5saXZlc30gLyAyYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVGVsZW1ldHJ5KGw6IExhdW5jaFRlbGVtZXRyeVN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy50ZWxlbVBoYXNlLnRleHRDb250ZW50ID0gbC5zdGFnZUxhYmVsO1xuICAgIHRoaXMudGVsZW1BbHQudGV4dENvbnRlbnQgPSBgJHtsLmFsdGl0dWRlS20udG9Mb2NhbGVTdHJpbmcoKX0ga21gO1xuICAgIHRoaXMudGVsZW1WZWwudGV4dENvbnRlbnQgPSBgJHtsLnZlbG9jaXR5TXMudG9Mb2NhbGVTdHJpbmcoKX0gbS9zYDtcbiAgICB0aGlzLnRlbGVtUm5nLnRleHRDb250ZW50ID0gYCR7bC5kb3ducmFuZ2VLbS50b0xvY2FsZVN0cmluZygpfSBrbWA7XG4gICAgdGhpcy50ZWxlbVN0YXR1cy50ZXh0Q29udGVudCA9IGwuc3RhdHVzVGV4dDtcbiAgICB0aGlzLnRlbGVtU3RhdHVzLmNsYXNzTmFtZSA9IGwuc3RhdHVzVGV4dC5pbmNsdWRlcygnQUJPUlQnKVxuICAgICAgPyAnaHVkLXZhbHVlIGRhbmdlcidcbiAgICAgIDogbC5zdGF0dXNUZXh0LmluY2x1ZGVzKCdDQVVUSU9OJylcbiAgICAgID8gJ2h1ZC12YWx1ZSBhbWJlcidcbiAgICAgIDogJ2h1ZC12YWx1ZSc7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckFyY2hpdGVjdHVyZU1vZGFsKHN0OiBQcm9ncmFtU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLmFyY2hHcmlkLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgYXJjaCBvZiBBUkNISVRFQ1RVUkVTKSB7XG4gICAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjYXJkLmNsYXNzTmFtZSA9IGBhcmNoLWNhcmQgJHthcmNoLnJlY29tbWVuZGVkID8gJ3JlY29tbWVuZGVkJyA6ICcnfWA7XG4gICAgICBjb25zdCBsb3JOb3RlID1cbiAgICAgICAgYXJjaC5pZCA9PT0gJ2xvcicgJiYgc3QuZ2VtaW5pRG9ja2luZ01hc3RlcmVkXG4gICAgICAgICAgPyAnPGxpPkRvY2tpbmcgQm9udXM6IDxzdHJvbmcgc3R5bGU9XCJjb2xvcjp2YXIoLS1waG9zcGhvcik7XCI+KzE2JSBSZWxpYWJpbGl0eTwvc3Ryb25nPjwvbGk+J1xuICAgICAgICAgIDogYDxsaT5SZWxpYWJpbGl0eSBNb2Q6IDxzdHJvbmc+JHthcmNoLnJlbGlhYmlsaXR5Qm9udXMgPj0gMCA/ICcrJyA6ICcnfSR7YXJjaC5yZWxpYWJpbGl0eUJvbnVzfSU8L3N0cm9uZz48L2xpPmA7XG5cbiAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxoMyBjbGFzcz1cImFyY2gtdGl0bGVcIj4ke2FyY2gubmFtZX08L2gzPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYXJjaC10YWdcIj4ke2FyY2gudGFnfTwvc3Bhbj5cbiAgICAgICAgICA8dWwgY2xhc3M9XCJhcmNoLXN0YXRzXCIgc3R5bGU9XCJtYXJnaW4tdG9wOjhweDtcIj5cbiAgICAgICAgICAgIDxsaT5QYXlsb2FkIE1hc3M6IDxzdHJvbmc+JHthcmNoLnBheWxvYWRUb25zfSBtZXRyaWMgdG9uczwvc3Ryb25nPjwvbGk+XG4gICAgICAgICAgICA8bGk+RGV2IFRpbWU6IDxzdHJvbmcgc3R5bGU9XCJjb2xvcjp2YXIoLS1hbWJlcik7XCI+KyR7YXJjaC5kZXZNb250aHN9IG1vbnRoczwvc3Ryb25nPjwvbGk+XG4gICAgICAgICAgICA8bGk+UiZhbXA7RCBDb3N0OiA8c3Ryb25nPiQke2FyY2gucmRDb3N0fU08L3N0cm9uZz48L2xpPlxuICAgICAgICAgICAgJHtsb3JOb3RlfVxuICAgICAgICAgIDwvdWw+XG4gICAgICAgICAgPHAgY2xhc3M9XCJhcmNoLWRlc2NcIiBzdHlsZT1cIm1hcmdpbjo4cHggMCAwO1wiPiR7YXJjaC5kZXNjcmlwdGlvbn08L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuICR7YXJjaC5yZWNvbW1lbmRlZCA/ICdidG4tcHJpbWFyeScgOiAnJ31cIiB0eXBlPVwiYnV0dG9uXCI+XG4gICAgICAgICAgU0VMRUNUICR7YXJjaC5zaG9ydE5hbWV9XG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgYDtcblxuICAgICAgY2FyZC5xdWVyeVNlbGVjdG9yKCdidXR0b24nKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdEFyY2hpdGVjdHVyZShhcmNoLmlkKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5hcmNoR3JpZC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclNldGJhY2tNb2RhbChzdDogUHJvZ3JhbVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3Qgc2IgPSBzdC5hY3RpdmVTZXRiYWNrITtcbiAgICB0aGlzLnNldGJhY2tUaXRsZS50ZXh0Q29udGVudCA9IHNiLnRpdGxlLnRvVXBwZXJDYXNlKCk7XG4gICAgdGhpcy5zZXRiYWNrRGVzYy50ZXh0Q29udGVudCA9IHNiLmRlc2NyaXB0aW9uO1xuICAgIHRoaXMuc2V0YmFja1NhZmVJbmZvLnRleHRDb250ZW50ID0gYENvc3RzICske3NiLnJldmlld01vbnRoc30gbW9udGhzIGFuZCAkJHtzYi5yZXZpZXdDb3N0fU0gdG8gaW5zcGVjdCBhbmQgcmVkZXNpZ24gYmVmb3JlIGxhdW5jaC4gRml4ZXMgdGhlIGZsYXcgYW5kIGdyYW50cyArMTIlIGxhdW5jaCByZWxpYWJpbGl0eS5gO1xuICAgIHRoaXMuc2V0YmFja1Jpc2tJbmZvLnRleHRDb250ZW50ID0gYDAgbW9udGhzIGRlbGF5IG5vdywgYnV0IGxhdW5jaGVzIHdpdGggdGhlIGZsYXcgYWN0aXZlICgke01hdGgucm91bmQoXG4gICAgICBzYi5za2lwRmFpbENoYW5jZSAqIDEwMFxuICAgICl9JSBmYWlsdXJlIHJpc2spLiBGYWlsdXJlIHRyaWdnZXJzIGEgJHtzYi5yZWRlc2lnbkRlbGF5TW9udGhzfS1tb250aCByZWRlc2lnbiBkZWxheSBhbmQgY29zdHMgMSBDcmV3IFNhZmV0eSBNYXJnaW4uYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGVicmllZk1vZGFsKHN0OiBQcm9ncmFtU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBkID0gc3QuZGVicmllZiE7XG4gICAgdGhpcy5kZWJyaWVmRXllYnJvdy50ZXh0Q29udGVudCA9IGQuc3VjY2VzcyA/ICdNSVNTSU9OIEFDQ09NUExJU0hFRCcgOiAnUFJPR1JBTSBERUxBWSAmIFJFREVTSUdOJztcbiAgICB0aGlzLmRlYnJpZWZUaXRsZS50ZXh0Q29udGVudCA9IGQudGl0bGU7XG4gICAgdGhpcy5kZWJyaWVmVGl0bGUuc3R5bGUuY29sb3IgPSBkLnN1Y2Nlc3MgPyAndmFyKC0tcGhvc3Bob3IpJyA6ICd2YXIoLS1kYW5nZXIpJztcbiAgICB0aGlzLmRlYnJpZWZTdW1tYXJ5LnRleHRDb250ZW50ID0gZC5zdW1tYXJ5O1xuXG4gICAgY29uc3QgcGlsbHM6IHN0cmluZ1tdID0gW1xuICAgICAgYDxzcGFuIGNsYXNzPVwicmVxLXBpbGwgJHtkLnN1Y2Nlc3MgPyAnbWV0JyA6ICd3YXJuJ31cIj4rJHtkLm1vbnRoc0VsYXBzZWR9IE1PTlRIUzwvc3Bhbj5gLFxuICAgICAgYDxzcGFuIGNsYXNzPVwicmVxLXBpbGwgbWV0XCI+KyQke2QuYnVkZ2V0R3JhbnR9TSBGVU5ESU5HPC9zcGFuPmAsXG4gICAgXTtcbiAgICBpZiAoZC5zY29yZURlbHRhID4gMCkge1xuICAgICAgcGlsbHMucHVzaChgPHNwYW4gY2xhc3M9XCJyZXEtcGlsbCBtZXRcIj4rJHtkLnNjb3JlRGVsdGF9IFNDT1JFPC9zcGFuPmApO1xuICAgIH1cbiAgICB0aGlzLmRlYnJpZWZTdGF0cy5pbm5lckhUTUwgPSBwaWxscy5qb2luKCcnKTtcblxuICAgIGlmIChkLm5ld2x5VW5sb2NrZWRTcGlub2Zmcy5sZW5ndGggPiAwKSB7XG4gICAgICB0aGlzLmRlYnJpZWZTcGlub2Zmcy5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZGVicmllZlNwaW5vZmZzLmlubmVySFRNTCA9IGQubmV3bHlVbmxvY2tlZFNwaW5vZmZzXG4gICAgICAgIC5tYXAoXG4gICAgICAgICAgKHNwKSA9PlxuICAgICAgICAgICAgYDxkaXYgY2xhc3M9XCJzcGlub2ZmLWl0ZW0gdW5sb2NrZWRcIj48ZGl2IGNsYXNzPVwic3Bpbm9mZi1uYW1lXCI+PHNwYW4+TkVXIFNQSU4tT0ZGOiAke3NwLm5hbWV9PC9zcGFuPjxzcGFuIGNsYXNzPVwic3Bpbm9mZi1zdGF0dXNcIj5VTkxPQ0tFRDwvc3Bhbj48L2Rpdj48ZGl2IGNsYXNzPVwic3Bpbm9mZi1ub3RlXCI+JHtzcC5kZXNjcmlwdGlvbn08L2Rpdj48L2Rpdj5gXG4gICAgICAgIClcbiAgICAgICAgLmpvaW4oJycpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRlYnJpZWZTcGlub2Zmcy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZGVicmllZlNwaW5vZmZzLmlubmVySFRNTCA9ICcnO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3Bpbm9mZnNNb2RhbChzdDogUHJvZ3JhbVN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5zcGlub2ZmR3JpZC5pbm5lckhUTUwgPSBTUElOT0ZGUy5tYXAoKHNwKSA9PiB7XG4gICAgICBjb25zdCB1bmxvY2tlZCA9IHN0LnVubG9ja2VkU3Bpbm9mZnMuaW5jbHVkZXMoc3AuaWQpO1xuICAgICAgY29uc3QgcGlsbGFyTmFtZSA9IFBJTExBUl9JTkZPW3NwLnBpbGxhcl0ubmFtZTtcbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzcGlub2ZmLWl0ZW0gJHt1bmxvY2tlZCA/ICd1bmxvY2tlZCcgOiAnJ31cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3Bpbm9mZi1uYW1lXCI+XG4gICAgICAgICAgICA8c3Bhbj4ke3NwLm5hbWV9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzcGlub2ZmLXN0YXR1c1wiPiR7dW5sb2NrZWQgPyAnVU5MT0NLRUQnIDogYCR7cGlsbGFyTmFtZS50b1VwcGVyQ2FzZSgpfSBMViAke3NwLnJlcUxldmVsfWB9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzcGlub2ZmLW5vdGVcIj4ke3NwLmRlc2NyaXB0aW9ufTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfSkuam9pbignJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVuZE1vZGFsKHN0OiBQcm9ncmFtU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLmVuZEV5ZWJyb3cudGV4dENvbnRlbnQgPSBzdC52aWN0b3J5ID8gJzE5NjEgTFVOQVIgUExFREdFIEZVTEZJTExFRCcgOiAnUFJPR1JBTSBURVJNSU5BVEVEJztcbiAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gc3QudmljdG9yeSA/ICdUSEUgRUFHTEUgSEFTIExBTkRFRCcgOiAnTUlTU0lPTiBPQkpFQ1RJVkUgTUlTU0VEJztcbiAgICB0aGlzLmVuZFRpdGxlLnN0eWxlLmNvbG9yID0gc3QudmljdG9yeSA/ICd2YXIoLS1waG9zcGhvciknIDogJ3ZhcigtLWRhbmdlciknO1xuICAgIHRoaXMuZW5kU3VtbWFyeS50ZXh0Q29udGVudCA9IHN0LmVuZFJlYXNvbjtcblxuICAgIGNvbnN0IGFyY2hOYW1lID0gdGhpcy5zaW0uZ2V0QXJjaGl0ZWN0dXJlRGVmKCk/LnNob3J0TmFtZSA/PyAnTi9BJztcbiAgICB0aGlzLmVuZE1ldHJpY3MuaW5uZXJIVE1MID0gYFxuICAgICAgPHNwYW4gY2xhc3M9XCJiYWRnZS1jaGlwXCI+RklOQUwgREFURTogJHtmb3JtYXRQcm9ncmFtRGF0ZShzdC5tb250aEluZGV4KX08L3NwYW4+XG4gICAgICA8c3BhbiBjbGFzcz1cImJhZGdlLWNoaXBcIj5TQ09SRTogJHtzdC5zY29yZX08L3NwYW4+XG4gICAgICA8c3BhbiBjbGFzcz1cImJhZGdlLWNoaXBcIj5BUkNISVRFQ1RVUkU6ICR7YXJjaE5hbWV9PC9zcGFuPlxuICAgICAgPHNwYW4gY2xhc3M9XCJiYWRnZS1jaGlwXCI+U1BJTi1PRkZTOiAke3N0LnVubG9ja2VkU3Bpbm9mZnMubGVuZ3RofS8ke1NQSU5PRkZTLmxlbmd0aH08L3NwYW4+XG4gICAgYDtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxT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QU8sTUFBTTtBQUFBLE1BQzNCO0FBQUEsTUFDQSxRQUFRO0FBQUEsUUFDTixXQUFXO0FBQUEsUUFDWCxjQUFjO0FBQUEsTUFDaEI7QUFBQSxNQUNBLE9BQU8sQ0FBQyxjQUFjO0FBQUEsSUFDeEIsQ0FBQztBQUVELFNBQUssTUFBTSxNQUFNLGtCQUFrQixFQUFFLElBQUksQ0FBQztBQUcxQyxTQUFLLE9BQU8sS0FBSyxTQUFTLE1BQU07QUFDOUIsWUFBTSxTQUFTLEtBQUs7QUFDcEIsVUFBSSxRQUFRO0FBQ1YsZUFBTyxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUNqRCxZQUFFLGVBQWU7QUFBQSxRQUNuQixDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0YsQ0FBQztBQUdELFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxJQUFJO0FBQUEsTUFDYjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLFVBQVUsSUFBSSxDQUFDO0FBQ25ELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixjQUFJLEtBQUssRUFBRTtBQUFBLFFBQ2I7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxNQUFNO0FBQUEsTUFDWjtBQUFBLE1BQ0EsU0FBUztBQUNQLFlBQUksT0FBTztBQUFBLE1BQ2I7QUFBQSxNQUNBLFlBQVk7QUFDVixZQUFJLFVBQVU7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsbUJBQW1CLElBQUk7QUFDckIsWUFBSSxtQkFBbUIsRUFBRTtBQUFBLE1BQzNCO0FBQUEsTUFDQSxlQUFlLFdBQVc7QUFDeEIsWUFBSSxlQUFlLFNBQVM7QUFBQSxNQUM5QjtBQUFBLE1BQ0EsdUJBQXVCO0FBQ3JCLFlBQUkscUJBQXFCO0FBQUEsTUFDM0I7QUFBQSxNQUNBLGFBQWEsUUFBUTtBQUNuQixlQUFPLElBQUksYUFBYSxNQUFNO0FBQUEsTUFDaEM7QUFBQSxNQUNBLHlCQUF5QjtBQUN2QixZQUFJLHVCQUF1QjtBQUFBLE1BQzdCO0FBQUEsTUFDQSxrQkFBa0I7QUFDaEIsWUFBSSxnQkFBZ0I7QUFBQSxNQUN0QjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
