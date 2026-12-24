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

  // ../tmp/pf-build-phaser-shim-juQRZ3/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-juQRZ3/phaser-global-shim.cjs"(exports, module) {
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

  // src/game/data.ts
  var TOTAL_QUARTERS = 10;
  var NATIONAL_BILLS = [
    {
      id: "impost",
      title: "5% Continental Impost Tariff",
      shortTitle: "5% Impost",
      summary: "Seek 9/13 consent for a 5% customs duty (+$6M Treasury, -10 Gridlock)."
    },
    {
      id: "debt_plan",
      title: "War Debt Retirement Act",
      shortTitle: "Debt Plan",
      summary: "Restructure foreign & soldier debt (-$8M War Debt, -10 Unrest)."
    },
    {
      id: "militia_act",
      title: "Frontier Militia Charter",
      shortTitle: "Militia Call",
      summary: "Authorize interstate militia quotas (-22 Frontier Unrest, -6 Gridlock)."
    },
    {
      id: "currency_act",
      title: "Uniform Specie Standard",
      shortTitle: "Uniform Coin",
      summary: "Curb rival state scrip & tariffs (+8 Compliance all, -12 Gridlock)."
    }
  ];
  var WEAKNESS_METADATA = {
    ZERO_TAXING_POWER: {
      heading: "Zero Taxing Power: Requisition Ignored",
      philadelphiaLink: "Why Philadelphia 1787: Led to Article I, Section 8, granting Congress the direct power to lay and collect taxes to pay war debts."
    },
    SUPERMAJORITY_GRIDLOCK: {
      heading: "9-of-13 Supermajority Gridlock",
      philadelphiaLink: "Why Philadelphia 1787: Replaced the paralyzing 9-of-13 state supermajority with simple majority rule in a bicameral Congress."
    },
    INTERSTATE_TARIFFS: {
      heading: "Interstate Tariff Retaliation & Smuggling",
      philadelphiaLink: "Why Philadelphia 1787: Produced the Commerce Clause, giving Congress sole power to regulate interstate and foreign trade."
    },
    RIVAL_CURRENCIES: {
      heading: "Conflicting State Currencies & Scrip Chaos",
      philadelphiaLink: "Why Philadelphia 1787: Led to Article I, Section 10, barring states from coining money or emitting paper bills of credit."
    },
    NO_STANDING_ARMY: {
      heading: "No Standing Army / Frontier & Shays\u2019 Unrest",
      philadelphiaLink: "Why Philadelphia 1787: Shays\u2019 Rebellion convinced delegates that the national government needed federal troops and an executive to enforce laws."
    }
  };
  function createInitialStates() {
    return [
      {
        id: "NH",
        name: "New Hampshire",
        region: "New England",
        sealColor: "#2c4f6e",
        currencyName: "NH Paper Notes",
        currencyType: "paper",
        compliance: 56,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: null,
        shamed: false,
        billBias: { impost: 4, debt_plan: 6, militia_act: 10, currency_act: -4 }
      },
      {
        id: "MA",
        name: "Massachusetts",
        region: "New England",
        sealColor: "#36583d",
        currencyName: "Hard Specie",
        currencyType: "specie",
        compliance: 52,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: null,
        shamed: false,
        billBias: { impost: 10, debt_plan: 12, militia_act: 14, currency_act: 10 }
      },
      {
        id: "RI",
        name: "Rhode Island",
        region: "New England",
        sealColor: "#7a2c2c",
        currencyName: "\u201CKnow Ye\u201D Paper",
        currencyType: "paper",
        compliance: 24,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: "CT",
        shamed: false,
        billBias: { impost: -28, debt_plan: -18, militia_act: -12, currency_act: -26 }
      },
      {
        id: "CT",
        name: "Connecticut",
        region: "New England",
        sealColor: "#3c4c78",
        currencyName: "CT State Scrip",
        currencyType: "mixed",
        compliance: 60,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: "NY",
        shamed: false,
        billBias: { impost: 8, debt_plan: 6, militia_act: 8, currency_act: 6 }
      },
      {
        id: "NY",
        name: "New York",
        region: "Mid-Atlantic",
        sealColor: "#8c5319",
        currencyName: "York Shillings",
        currencyType: "mixed",
        compliance: 34,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: "NJ",
        shamed: false,
        billBias: { impost: -22, debt_plan: -4, militia_act: 4, currency_act: -8 }
      },
      {
        id: "NJ",
        name: "New Jersey",
        region: "Mid-Atlantic",
        sealColor: "#6b446e",
        currencyName: "NJ State Bills",
        currencyType: "paper",
        compliance: 48,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: "NY",
        shamed: false,
        billBias: { impost: 14, debt_plan: 10, militia_act: 6, currency_act: 12 }
      },
      {
        id: "PA",
        name: "Pennsylvania",
        region: "Mid-Atlantic",
        sealColor: "#2b5e63",
        currencyName: "PA Pounds",
        currencyType: "specie",
        compliance: 68,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: null,
        shamed: false,
        billBias: { impost: 14, debt_plan: 14, militia_act: 8, currency_act: 12 }
      },
      {
        id: "DE",
        name: "Delaware",
        region: "Mid-Atlantic",
        sealColor: "#48685c",
        currencyName: "Specie & Bills",
        currencyType: "specie",
        compliance: 70,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: null,
        shamed: false,
        billBias: { impost: 12, debt_plan: 10, militia_act: 6, currency_act: 10 }
      },
      {
        id: "MD",
        name: "Maryland",
        region: "Southern",
        sealColor: "#8c332b",
        currencyName: "Tobacco Notes",
        currencyType: "mixed",
        compliance: 58,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: "VA",
        shamed: false,
        billBias: { impost: 8, debt_plan: 8, militia_act: 4, currency_act: 6 }
      },
      {
        id: "VA",
        name: "Virginia",
        region: "Southern",
        sealColor: "#563c70",
        currencyName: "Tobacco & Coin",
        currencyType: "specie",
        compliance: 62,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: "MD",
        shamed: false,
        billBias: { impost: 6, debt_plan: 10, militia_act: 8, currency_act: 8 }
      },
      {
        id: "NC",
        name: "North Carolina",
        region: "Southern",
        sealColor: "#7a4d22",
        currencyName: "NC Paper Scrip",
        currencyType: "paper",
        compliance: 38,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: null,
        shamed: false,
        billBias: { impost: -10, debt_plan: -12, militia_act: 6, currency_act: -16 }
      },
      {
        id: "SC",
        name: "South Carolina",
        region: "Southern",
        sealColor: "#2d576e",
        currencyName: "Indigo Bills",
        currencyType: "mixed",
        compliance: 54,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: null,
        shamed: false,
        billBias: { impost: 4, debt_plan: 4, militia_act: 10, currency_act: -4 }
      },
      {
        id: "GA",
        name: "Georgia",
        region: "Southern",
        sealColor: "#665027",
        currencyName: "Frontier Scrip",
        currencyType: "paper",
        compliance: 44,
        lastContribution: "none",
        lastVote: "none",
        tariffRival: null,
        shamed: false,
        billBias: { impost: -4, debt_plan: -6, militia_act: 18, currency_act: -10 }
      }
    ];
  }
  var QUARTER_EVENTS = [
    {
      quarterIndex: 0,
      title: "1785 Q1: The Empty Confederation Chest",
      description: "Dutch & French war creditors demand specie interest. Under the Articles, Congress can only beg the 13 states for voluntary requisitions.",
      effectSummary: "Send your first requisition and test a 9-of-13 bill."
    },
    {
      quarterIndex: 1,
      title: "1785 Q2: New York Port Tariff Retaliation",
      description: "New York taxes firewood and vegetables arriving from New Jersey and Connecticut. Smugglers cross the Hudson by night.",
      effectSummary: "NY, NJ & CT compliance drops; host a Compromise Summit."
    },
    {
      quarterIndex: 2,
      title: "1785 Q3: Rhode Island Floods the Paper Press",
      description: "Rhode Island issues depreciated \u201CKnow Ye\u201D paper notes and forces creditors to accept them at face value, rattling neighboring merchants.",
      effectSummary: "Paper-currency chaos raises Gridlock and erodes requisitions."
    },
    {
      quarterIndex: 3,
      title: "1785 Q4: Potomac Trade Standoff",
      description: "Maryland and Virginia bicker over Chesapeake shipping duties while western settlers demand protection on the frontier.",
      effectSummary: "MD & VA tariff tension escalates; Frontier Unrest climbs."
    },
    {
      quarterIndex: 4,
      title: "1786 Q1: Foreign Creditors Issue Ultimatum",
      description: "Amsterdam bankers warn American credit will collapse unless Congress pays down its Revolutionary War debt in hard gold specie.",
      effectSummary: "War Debt pressure intensifies; Gridlock +6."
    },
    {
      quarterIndex: 5,
      title: "1786 Q2: Massachusetts Tax Squeeze",
      description: "To pay its war bonds, Massachusetts demands hard specie taxes from indebted western farmers\u2014seizing farms and cattle at auction.",
      effectSummary: "Frontier Unrest surges (+12) as petitions flood courthouses."
    },
    {
      quarterIndex: 6,
      title: "1786 Q3: Shays\u2019 Regulators Close the Courts!",
      description: "Armed Revolutionary veterans led by Daniel Shays march on county courthouses in western Massachusetts to halt farm foreclosures.",
      effectSummary: "Frontier Unrest +16! Congress lacks a standing army to intervene."
    },
    {
      quarterIndex: 7,
      title: "1786 Q4: Annapolis Trade Delegates Sound the Alarm",
      description: "Only five states attend the Annapolis trade summit. Delegates urge a wider convention to fix the Articles\u2019 structural paralysis.",
      effectSummary: "Interstate tariff deadlock adds +8 Gridlock."
    },
    {
      quarterIndex: 8,
      title: "1787 Q1: Springfield Armory Standoff",
      description: "Shays\u2019 insurgents march toward the federal arsenal at Springfield while Congress scrambles for voluntary state militia funds.",
      effectSummary: "Frontier Unrest +14! Hold the Confederation together one more quarter."
    },
    {
      quarterIndex: 9,
      title: "1787 Q2: The Road to Philadelphia",
      description: "Twelve states appoint delegates to Philadelphia to revise the Articles. Complete this final quarter to seal your Reform Dossier.",
      effectSummary: "Final Quarter! Conclude Congress and present the 1787 Dossier."
    }
  ];
  function formatQuarterLabel(quarterIndex) {
    const year = 1785 + Math.floor(quarterIndex / 4);
    const quarter = quarterIndex % 4 + 1;
    return { year, quarter, label: `${year} Q${quarter}` };
  }
  function estimateBillSupport(states, billId) {
    let ayes = 0;
    for (const s of states) {
      const score = s.compliance + s.billBias[billId] - (s.tariffRival ? 6 : 0);
      if (score >= 54) ayes++;
    }
    return ayes;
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

  // src/game/audio.ts
  var GameAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "confederation_gridlock_mute",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/bgm_chamber.mp3",
        quill: "assets/audio/sfx_quill.wav",
        seal: "assets/audio/sfx_seal.wav",
        clink: "assets/audio/sfx_clink.wav",
        gavel: "assets/audio/sfx_gavel.wav",
        drum: "assets/audio/sfx_drum.wav",
        paper: "assets/audio/sfx_paper.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key, rate = 1) {
      this.manager.playSfx(key, { rate, jitter: 0.05 });
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };
  var gameAudio = new GameAudio();

  // src/game/simulation.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  function round1(v) {
    return Math.round(v * 10) / 10;
  }
  var ConfederationSim = class {
    events = new eventemitter3_default();
    state;
    dossierCounter = 0;
    constructor() {
      this.state = this.buildInitialState("title");
    }
    buildInitialState(screen) {
      const q = formatQuarterLabel(0);
      return {
        screen,
        quarterIndex: 0,
        year: q.year,
        quarter: q.quarter,
        quarterLabel: q.label,
        warDebt: 42,
        treasury: 3.5,
        frontierUnrest: 18,
        gridlock: 16,
        actionsLeft: 2,
        maxActions: 2,
        bonusNextQuarterActions: 0,
        requisitionSentThisQuarter: false,
        billVotedThisQuarter: false,
        debtMoratoriumActive: false,
        selectedStateId: "NY",
        activeEvent: QUARTER_EVENTS[0],
        lastOutcomeBanner: "Select any state seal on the left or right, send a Voluntary Requisition, or propose a 9-of-13 National Bill.",
        states: createInitialStates(),
        dossier: [],
        billsPassed: 0,
        billsFailed: 0,
        requisitionsIgnored: 0,
        tariffsResolved: 0,
        endingReason: "",
        score: 0,
        lives: 3,
        player: {
          quarter: 1,
          actionsLeft: 2,
          selectedState: "NY"
        }
      };
    }
    startNewGame() {
      this.dossierCounter = 0;
      this.state = this.buildInitialState("playing");
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx("gavel");
      this.emitChange();
    }
    selectState(id) {
      if (this.state.screen !== "playing") return;
      if (this.state.selectedStateId === id) return;
      this.state.selectedStateId = id;
      this.state.player.selectedState = id;
      gameAudio.playSfx("paper");
      this.emitChange();
    }
    getState(id) {
      return this.state.states.find((s) => s.id === id) ?? this.state.states[0];
    }
    logFailure(weaknessType, detail) {
      const meta = WEAKNESS_METADATA[weaknessType];
      const entry = {
        id: `d_${++this.dossierCounter}`,
        quarterLabel: this.state.quarterLabel,
        weaknessType,
        title: meta.heading,
        detail,
        philadelphiaLink: meta.philadelphiaLink
      };
      this.state.dossier.unshift(entry);
      this.events.emit("fxDossierLogged", { entry });
    }
    sendRequisition() {
      if (this.state.screen !== "playing" || this.state.requisitionSentThisQuarter) return;
      this.state.requisitionSentThisQuarter = true;
      let specieCount = 0;
      let paperCount = 0;
      let refusedCount = 0;
      let raised = 0;
      const refusers = [];
      const paperPayers = [];
      for (const st of this.state.states) {
        const effectiveCompliance = st.compliance - (st.tariffRival ? 7 : 0);
        if (st.shamed) {
          st.lastContribution = "specie";
          st.shamed = false;
          specieCount++;
          raised += 0.65;
        } else if (effectiveCompliance >= 62 && st.currencyType !== "paper") {
          st.lastContribution = "specie";
          specieCount++;
          raised += 0.9;
        } else if (effectiveCompliance >= 38) {
          st.lastContribution = "paper";
          paperCount++;
          paperPayers.push(st.id);
          raised += 0.25;
        } else {
          st.lastContribution = "refused";
          refusedCount++;
          refusers.push(st.id);
        }
      }
      this.state.treasury = round1(this.state.treasury + raised);
      this.state.requisitionsIgnored += refusedCount;
      if (refusedCount > 0) {
        this.state.gridlock = clamp(this.state.gridlock + refusedCount * 3, 0, 100);
        this.logFailure(
          "ZERO_TAXING_POWER",
          `${refusedCount} state(s) (${refusers.join(", ")}) ignored Congress\u2019s voluntary requisition. Only $${round1(raised)}M raised.`
        );
      }
      if (paperCount >= 4) {
        this.state.gridlock = clamp(this.state.gridlock + 5, 0, 100);
        this.logFailure(
          "RIVAL_CURRENCIES",
          `${paperCount} states (${paperPayers.slice(0, 4).join(", ")}\u2026) remitted depreciated state paper scrip instead of gold specie.`
        );
      }
      this.state.lastOutcomeBanner = `Requisition Returns: ${specieCount} paid Specie, ${paperCount} sent Depreciated Scrip, ${refusedCount} Ignored (+$${round1(raised)}M Treasury).`;
      gameAudio.playSfx(refusedCount >= 3 ? "drum" : "clink");
      this.events.emit("fxRequisition", { specieCount, paperCount, refusedCount });
      this.checkCollapse();
      this.emitChange();
    }
    payWarDebt() {
      if (this.state.screen !== "playing") return;
      if (this.state.treasury < 1 || this.state.warDebt <= 0) return;
      const payment = round1(Math.min(this.state.treasury, this.state.warDebt, 6));
      this.state.treasury = round1(this.state.treasury - payment);
      this.state.warDebt = round1(Math.max(0, this.state.warDebt - payment));
      this.state.gridlock = clamp(this.state.gridlock - 5, 0, 100);
      this.state.frontierUnrest = clamp(this.state.frontierUnrest - 4, 0, 100);
      this.state.lastOutcomeBanner = `Paid $${payment.toFixed(1)}M in hard specie to war creditors. War Debt reduced to $${this.state.warDebt.toFixed(1)}M.`;
      gameAudio.playSfx("clink");
      this.events.emit("fxAction", { actionId: "debt_moratorium", positive: true });
      this.emitChange();
    }
    proposeBill(billId) {
      if (this.state.screen !== "playing" || this.state.billVotedThisQuarter) return;
      const bill = NATIONAL_BILLS.find((b) => b.id === billId);
      if (!bill) return;
      this.state.billVotedThisQuarter = true;
      let ayes = 0;
      const nays = [];
      for (const st of this.state.states) {
        const score = st.compliance + st.billBias[billId] - (st.tariffRival ? 6 : 0);
        if (score >= 54) {
          st.lastVote = "aye";
          ayes++;
        } else {
          st.lastVote = "nay";
          nays.push(st.id);
        }
      }
      const passed = ayes >= 9;
      if (passed) {
        this.state.billsPassed++;
        if (billId === "impost") {
          this.state.treasury = round1(this.state.treasury + 6);
          this.state.gridlock = clamp(this.state.gridlock - 10, 0, 100);
        } else if (billId === "debt_plan") {
          this.state.warDebt = round1(Math.max(0, this.state.warDebt - 8));
          this.state.frontierUnrest = clamp(this.state.frontierUnrest - 10, 0, 100);
        } else if (billId === "militia_act") {
          this.state.frontierUnrest = clamp(this.state.frontierUnrest - 22, 0, 100);
          this.state.gridlock = clamp(this.state.gridlock - 6, 0, 100);
        } else if (billId === "currency_act") {
          for (const st of this.state.states) {
            st.compliance = clamp(st.compliance + 8, 0, 100);
          }
          this.state.gridlock = clamp(this.state.gridlock - 12, 0, 100);
        }
        this.state.lastOutcomeBanner = `PASSED (${ayes}/13 Aye): ${bill.title} cleared the 9-state supermajority!`;
        gameAudio.playSfx("gavel");
      } else {
        this.state.billsFailed++;
        this.state.gridlock = clamp(this.state.gridlock + 12, 0, 100);
        this.logFailure(
          "SUPERMAJORITY_GRIDLOCK",
          `"${bill.title}" failed ${ayes}\u2013${13 - ayes} (9 of 13 required). Blocked by ${nays.join(", ")}.`
        );
        this.state.lastOutcomeBanner = `GRIDLOCK (${ayes}/13 Aye): ${bill.title} failed to reach 9 states! Logged to Reform Dossier.`;
        gameAudio.playSfx("seal");
      }
      this.events.emit("fxBillVote", { passed, ayes, billTitle: bill.shortTitle });
      this.checkCollapse();
      this.emitChange();
    }
    performAction(actionId) {
      if (this.state.screen !== "playing" || this.state.actionsLeft <= 0) return;
      const target = this.getState(this.state.selectedStateId);
      this.state.actionsLeft--;
      let positive = true;
      switch (actionId) {
        case "moral_appeal": {
          target.compliance = clamp(target.compliance + 18, 0, 100);
          this.state.gridlock = clamp(this.state.gridlock - 3, 0, 100);
          this.state.lastOutcomeBanner = `Moral Appeal sent to ${target.name}: compliance rose to ${target.compliance}%.`;
          gameAudio.playSfx("quill");
          break;
        }
        case "public_shaming": {
          target.shamed = true;
          target.compliance = clamp(target.compliance - 12, 0, 100);
          this.state.frontierUnrest = clamp(this.state.frontierUnrest + 5, 0, 100);
          this.state.lastOutcomeBanner = `Publicly shamed ${target.name} in gazettes: forced partial specie next requisition, but compliance fell.`;
          gameAudio.playSfx("seal");
          positive = false;
          break;
        }
        case "compromise_summit": {
          let pairA = target.tariffRival ? target : void 0;
          if (!pairA) {
            pairA = this.state.states.find((s) => s.tariffRival !== null);
          }
          if (pairA && pairA.tariffRival) {
            const pairB = this.getState(pairA.tariffRival);
            pairA.tariffRival = null;
            if (pairB.tariffRival === pairA.id) {
              pairB.tariffRival = null;
            }
            pairA.compliance = clamp(pairA.compliance + 10, 0, 100);
            pairB.compliance = clamp(pairB.compliance + 10, 0, 100);
            this.state.gridlock = clamp(this.state.gridlock - 8, 0, 100);
            this.state.tariffsResolved++;
            this.state.lastOutcomeBanner = `Compromise Summit eased the ${pairA.name}\u2013${pairB.name} border tariff dispute! (-8 Gridlock)`;
            gameAudio.playSfx("gavel");
          } else {
            target.compliance = clamp(target.compliance + 10, 0, 100);
            this.state.gridlock = clamp(this.state.gridlock - 5, 0, 100);
            this.state.lastOutcomeBanner = `Interstate Summit boosted goodwill with ${target.name} (+10% compliance, -5 Gridlock).`;
            gameAudio.playSfx("quill");
          }
          break;
        }
        case "debt_moratorium": {
          this.state.debtMoratoriumActive = true;
          this.state.frontierUnrest = clamp(this.state.frontierUnrest - 14, 0, 100);
          this.state.gridlock = clamp(this.state.gridlock + 8, 0, 100);
          this.state.lastOutcomeBanner = `Declared temporary Debt Moratorium: War Debt interest paused & Frontier Unrest -14, but Gridlock +8.`;
          gameAudio.playSfx("paper");
          break;
        }
        case "emergency_militia": {
          const willing = this.state.states.filter((s) => s.compliance >= 52).length;
          if (willing >= 7) {
            this.state.frontierUnrest = clamp(this.state.frontierUnrest - 18, 0, 100);
            this.state.lastOutcomeBanner = `${willing} states volunteered militia detachments! Frontier Unrest reduced by 18.`;
            gameAudio.playSfx("drum");
          } else {
            this.state.frontierUnrest = clamp(this.state.frontierUnrest - 6, 0, 100);
            this.state.gridlock = clamp(this.state.gridlock + 8, 0, 100);
            this.logFailure(
              "NO_STANDING_ARMY",
              `Only ${willing} states answered the Emergency Militia Request. Congress lacks a standing army to suppress frontier unrest.`
            );
            this.state.lastOutcomeBanner = `Only ${willing} states sent militia! Unrest barely slowed (-6) and weakness logged to Dossier.`;
            gameAudio.playSfx("drum");
            positive = false;
          }
          break;
        }
        case "stall_adjourn": {
          this.state.bonusNextQuarterActions = Math.min(2, this.state.bonusNextQuarterActions + 1);
          this.state.gridlock = clamp(this.state.gridlock + 7, 0, 100);
          this.state.lastOutcomeBanner = `Stalled debate to buy time: +1 Tactical Action next quarter, but Gridlock +7.`;
          gameAudio.playSfx("paper");
          positive = false;
          break;
        }
      }
      this.state.player.actionsLeft = this.state.actionsLeft;
      this.events.emit("fxAction", { actionId, positive });
      this.checkCollapse();
      this.emitChange();
    }
    advanceQuarter() {
      if (this.state.screen !== "playing") return;
      if (!this.state.debtMoratoriumActive && this.state.warDebt > 0) {
        this.state.warDebt = round1(this.state.warDebt + 2.4);
      }
      const tariffStates = this.state.states.filter((s) => s.tariffRival !== null);
      if (tariffStates.length >= 2) {
        this.state.gridlock = clamp(this.state.gridlock + 6, 0, 100);
        this.state.frontierUnrest = clamp(this.state.frontierUnrest + 4, 0, 100);
        this.logFailure(
          "INTERSTATE_TARIFFS",
          `Border tariff retaliation & smuggling persisted among ${tariffStates.map((s) => s.id).join(", ")}, draining trade.`
        );
      }
      if (this.state.quarterIndex >= TOTAL_QUARTERS - 1) {
        this.finishGame(
          "Philadelphia Convention Convened (1787): You held the Confederation together until May 1787, proving why a stronger Constitution was urgently needed."
        );
        return;
      }
      this.state.quarterIndex++;
      const q = formatQuarterLabel(this.state.quarterIndex);
      this.state.year = q.year;
      this.state.quarter = q.quarter;
      this.state.quarterLabel = q.label;
      this.state.player.quarter = this.state.quarterIndex + 1;
      this.state.actionsLeft = this.state.maxActions + this.state.bonusNextQuarterActions;
      this.state.bonusNextQuarterActions = 0;
      this.state.player.actionsLeft = this.state.actionsLeft;
      this.state.requisitionSentThisQuarter = false;
      this.state.billVotedThisQuarter = false;
      this.state.debtMoratoriumActive = false;
      for (const st of this.state.states) {
        st.lastContribution = "none";
        st.lastVote = "none";
      }
      const ev = QUARTER_EVENTS[this.state.quarterIndex];
      this.state.activeEvent = ev;
      let unrestSpike = false;
      switch (this.state.quarterIndex) {
        case 1: {
          this.getState("NY").tariffRival = "NJ";
          this.getState("NJ").tariffRival = "NY";
          this.getState("CT").tariffRival = "NY";
          this.getState("NJ").compliance = clamp(this.getState("NJ").compliance - 8, 0, 100);
          break;
        }
        case 2: {
          this.getState("RI").compliance = clamp(this.getState("RI").compliance - 10, 0, 100);
          this.state.gridlock = clamp(this.state.gridlock + 6, 0, 100);
          break;
        }
        case 3: {
          this.getState("MD").tariffRival = "VA";
          this.getState("VA").tariffRival = "MD";
          this.state.frontierUnrest = clamp(this.state.frontierUnrest + 8, 0, 100);
          break;
        }
        case 4: {
          this.state.gridlock = clamp(this.state.gridlock + 6, 0, 100);
          break;
        }
        case 5: {
          this.state.frontierUnrest = clamp(this.state.frontierUnrest + 12, 0, 100);
          this.getState("MA").compliance = clamp(this.getState("MA").compliance - 8, 0, 100);
          unrestSpike = true;
          break;
        }
        case 6: {
          this.state.frontierUnrest = clamp(this.state.frontierUnrest + 16, 0, 100);
          this.logFailure(
            "NO_STANDING_ARMY",
            "Shays\u2019 Rebellion erupted in western Massachusetts. Indebted farmers closed county courts while Congress had no federal army to respond."
          );
          unrestSpike = true;
          break;
        }
        case 7: {
          this.state.gridlock = clamp(this.state.gridlock + 8, 0, 100);
          break;
        }
        case 8: {
          this.state.frontierUnrest = clamp(this.state.frontierUnrest + 14, 0, 100);
          unrestSpike = true;
          break;
        }
        case 9: {
          break;
        }
      }
      this.state.lastOutcomeBanner = `${ev.title} \u2014 ${ev.effectSummary}`;
      gameAudio.playSfx(unrestSpike ? "drum" : "paper");
      this.events.emit("fxQuarterAdvance", { quarterLabel: q.label, unrestSpike });
      this.checkCollapse();
      this.emitChange();
    }
    checkCollapse() {
      if (this.state.screen !== "playing") return;
      if (this.state.frontierUnrest >= 100) {
        this.logFailure(
          "NO_STANDING_ARMY",
          "Shays\u2019 Rebellion overwhelmed state militias. Panic over anarchy accelerated demands for a stronger federal Constitution."
        );
        this.finishGame(
          "Shays\u2019 Rebellion Collapse: Frontier & debtor uprisings overwhelmed the Confederation, proving the Articles could not preserve domestic order."
        );
        return;
      }
      if (this.state.gridlock >= 100) {
        this.logFailure(
          "SUPERMAJORITY_GRIDLOCK",
          "Total legislative paralysis halted Congress. States stopped sending delegates and demanded a Constitutional Convention."
        );
        this.finishGame(
          "Total Legislative Gridlock: Paralysis under the 9-of-13 rule and voluntary requisitions collapsed the Confederation Congress."
        );
      }
    }
    finishGame(reason) {
      this.state.screen = "gameover";
      this.state.endingReason = reason;
      this.updateScoreAndLives();
      gameAudio.playSfx("gavel");
      this.emitChange();
    }
    updateScoreAndLives() {
      const survivedBonus = (this.state.quarterIndex + 1) * 100;
      const debtPaidBonus = Math.max(0, Math.round((42 - this.state.warDebt) * 20));
      const billsBonus = this.state.billsPassed * 120;
      const tariffsBonus = this.state.tariffsResolved * 80;
      const stabilityBonus = Math.max(
        0,
        Math.round(100 - this.state.gridlock + (100 - this.state.frontierUnrest))
      );
      this.state.score = survivedBonus + debtPaidBonus + billsBonus + tariffsBonus + stabilityBonus;
      const worst = Math.max(this.state.gridlock, this.state.frontierUnrest);
      if (this.state.screen === "gameover" && worst >= 100) {
        this.state.lives = 0;
      } else if (worst >= 75) {
        this.state.lives = 1;
      } else if (worst >= 45) {
        this.state.lives = 2;
      } else {
        this.state.lives = 3;
      }
    }
    emitChange() {
      this.updateScoreAndLives();
      this.events.emit("stateChanged", this.state);
    }
  };

  // src/scenes/DeskScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var DeskScene = class extends import_phaser.default.Scene {
    sim;
    deskBg;
    clerkSprite;
    scalesSprite;
    chestSprite;
    sealSprite;
    candleGlow;
    dustParticles = [];
    targetScaleAngle = 0;
    elapsed = 0;
    boundOnResize;
    unsubSimListeners = [];
    constructor(sim) {
      super({ key: "DeskScene" });
      if (sim) this.sim = sim;
    }
    init(data) {
      if (data?.sim) {
        this.sim = data.sim;
      }
      this.dustParticles = [];
      this.unsubSimListeners = [];
      this.elapsed = 0;
      this.targetScaleAngle = 0;
    }
    preload() {
      this.load.image("desk_parchment", "assets/backgrounds/desk_parchment.png");
      this.load.image("clerk", "assets/sprites/clerk.png");
      this.load.image("brass_scales", "assets/sprites/brass_scales.png");
      this.load.image("currency_chest", "assets/sprites/currency_chest.png");
      this.load.image("wax_seal", "assets/sprites/wax_seal.png");
    }
    create() {
      this.deskBg = this.add.image(0, 0, "desk_parchment").setOrigin(0.5, 0.5);
      this.candleGlow = this.add.graphics();
      this.candleGlow.setDepth(2);
      this.clerkSprite = this.add.image(0, 0, "clerk").setOrigin(0.5, 0.5).setDepth(4);
      this.scalesSprite = this.add.image(0, 0, "brass_scales").setOrigin(0.5, 0.5).setDepth(4);
      this.chestSprite = this.add.image(0, 0, "currency_chest").setOrigin(0.5, 0.5).setDepth(4);
      this.sealSprite = this.add.image(0, 0, "wax_seal").setOrigin(0.5, 0.5).setDepth(6).setAlpha(0);
      for (let i = 0; i < 18; i++) {
        const dot = this.add.circle(
          import_phaser.default.Math.Between(0, this.scale.width),
          import_phaser.default.Math.Between(0, this.scale.height),
          import_phaser.default.Math.FloatBetween(1.2, 2.8),
          16243872,
          import_phaser.default.Math.FloatBetween(0.12, 0.32)
        ).setDepth(5);
        this.dustParticles.push({
          dot,
          vx: import_phaser.default.Math.FloatBetween(-6, 6),
          vy: import_phaser.default.Math.FloatBetween(-10, -3),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      this.layoutScene(this.scale.width, this.scale.height);
      this.boundOnResize = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.boundOnResize);
      const onState = () => this.syncBalanceAngle();
      const onReq = (p) => {
        this.pulseProp(this.chestSprite, 1.14);
        this.spawnBurst(
          this.chestSprite?.x ?? this.scale.width * 0.5,
          this.chestSprite?.y ?? this.scale.height * 0.5,
          p.refusedCount >= 3 ? 10166818 : 14728562,
          14
        );
        if (p.refusedCount > 0) this.stampWaxSeal();
      };
      const onVote = (p) => {
        this.pulseProp(this.scalesSprite, 1.12);
        if (p.passed) {
          this.spawnBurst(this.scale.width * 0.5, this.scale.height * 0.45, 3899464, 18);
        } else {
          this.stampWaxSeal();
          this.cameras.main.shake(180, 4e-3);
        }
      };
      const onAction = (p) => {
        this.pulseProp(this.clerkSprite, 1.08);
        this.spawnBurst(
          this.clerkSprite?.x ?? this.scale.width * 0.4,
          this.clerkSprite?.y ?? this.scale.height * 0.46,
          p.positive ? 14266459 : 10166818,
          10
        );
      };
      const onQtr = (p) => {
        this.syncBalanceAngle();
        if (p.unrestSpike) {
          this.cameras.main.shake(240, 6e-3);
          this.stampWaxSeal();
        }
      };
      this.sim.events.on("stateChanged", onState);
      this.sim.events.on("fxRequisition", onReq);
      this.sim.events.on("fxBillVote", onVote);
      this.sim.events.on("fxAction", onAction);
      this.sim.events.on("fxQuarterAdvance", onQtr);
      this.unsubSimListeners.push(
        () => this.sim.events.off("stateChanged", onState),
        () => this.sim.events.off("fxRequisition", onReq),
        () => this.sim.events.off("fxBillVote", onVote),
        () => this.sim.events.off("fxAction", onAction),
        () => this.sim.events.off("fxQuarterAdvance", onQtr)
      );
      this.events.once("shutdown", () => {
        if (this.boundOnResize) {
          this.scale.off("resize", this.boundOnResize);
        }
        for (const unsub of this.unsubSimListeners) unsub();
        this.unsubSimListeners = [];
      });
      this.syncBalanceAngle();
    }
    layoutScene(width, height) {
      const cx = width * 0.5;
      const cy = height * 0.5;
      if (this.deskBg) {
        this.deskBg.setPosition(cx, cy);
        const scaleX = width / this.deskBg.width;
        const scaleY = height / this.deskBg.height;
        this.deskBg.setScale(Math.max(scaleX, scaleY));
      }
      const centerY = height * 0.47;
      const propUnit = Math.min(width * 0.14, height * 0.24, 155);
      const spread = Math.min(width * 0.14, 150);
      if (this.clerkSprite) {
        this.clerkSprite.setPosition(cx - spread, centerY);
        this.clerkSprite.setScale(propUnit / 512);
      }
      if (this.scalesSprite) {
        this.scalesSprite.setPosition(cx, centerY + 4);
        this.scalesSprite.setScale(propUnit * 1.08 / 512);
      }
      if (this.chestSprite) {
        this.chestSprite.setPosition(cx + spread, centerY + 6);
        this.chestSprite.setScale(propUnit / 512);
      }
      if (this.sealSprite) {
        this.sealSprite.setPosition(cx, centerY);
        this.sealSprite.setScale(propUnit * 0.65 / 256);
      }
      this.drawCandleGlow(width, height, 0.14);
    }
    drawCandleGlow(width, height, alpha) {
      if (!this.candleGlow) return;
      this.candleGlow.clear();
      this.candleGlow.fillStyle(16763256, alpha);
      this.candleGlow.fillCircle(width * 0.5, height * 0.45, Math.max(width, height) * 0.34);
    }
    syncBalanceAngle() {
      const s = this.sim.state;
      const distress = (s.gridlock + s.frontierUnrest) / 200;
      const relief = Math.min(1, s.treasury / 14);
      this.targetScaleAngle = import_phaser.default.Math.Clamp((distress - relief * 0.45) * 16, -10, 14);
    }
    pulseProp(sprite, factor) {
      if (!sprite) return;
      const baseScale = sprite.scaleX;
      this.tweens.killTweensOf(sprite);
      this.tweens.add({
        targets: sprite,
        scaleX: baseScale * factor,
        scaleY: baseScale * factor,
        duration: 140,
        yoyo: true,
        ease: "Quad.easeOut"
      });
    }
    stampWaxSeal() {
      if (!this.sealSprite) return;
      const baseScale = Math.min(this.scale.width * 0.14, this.scale.height * 0.24, 155) * 0.65 / 256;
      this.tweens.killTweensOf(this.sealSprite);
      this.sealSprite.setAlpha(0.95).setScale(baseScale * 1.45).setAngle(import_phaser.default.Math.Between(-14, 14));
      this.tweens.add({
        targets: this.sealSprite,
        scaleX: baseScale,
        scaleY: baseScale,
        duration: 160,
        ease: "Back.easeOut",
        onComplete: () => {
          if (!this.sealSprite) return;
          this.tweens.add({
            targets: this.sealSprite,
            alpha: 0,
            delay: 480,
            duration: 380,
            ease: "Sine.easeIn"
          });
        }
      });
    }
    spawnBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const p = this.add.circle(x, y, import_phaser.default.Math.Between(3, 6), color, 0.9).setDepth(7);
        const angle = Math.PI * 2 * i / count + import_phaser.default.Math.FloatBetween(-0.2, 0.2);
        const dist = import_phaser.default.Math.FloatBetween(36, 92);
        this.tweens.add({
          targets: p,
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist,
          alpha: 0,
          scale: 0.25,
          duration: import_phaser.default.Math.Between(420, 680),
          ease: "Cubic.easeOut",
          onComplete: () => p.destroy()
        });
      }
    }
    update(_time, delta) {
      const dt = delta / 1e3;
      this.elapsed += dt;
      if (this.clerkSprite) {
        this.clerkSprite.angle = Math.sin(this.elapsed * 1.3) * 1.4;
      }
      if (this.scalesSprite) {
        const sway = Math.sin(this.elapsed * 1.9) * 1.2;
        this.scalesSprite.angle = import_phaser.default.Math.Linear(
          this.scalesSprite.angle,
          this.targetScaleAngle + sway,
          Math.min(1, dt * 4)
        );
      }
      if (Math.floor(this.elapsed * 8) !== Math.floor((this.elapsed - dt) * 8)) {
        const flicker = 0.11 + Math.sin(this.elapsed * 5.3) * 0.02 + Math.cos(this.elapsed * 11.7) * 0.01;
        this.drawCandleGlow(this.scale.width, this.scale.height, flicker);
      }
      for (const m of this.dustParticles) {
        m.dot.x += (m.vx + Math.sin(this.elapsed + m.phase) * 4) * dt;
        m.dot.y += m.vy * dt;
        if (m.dot.y < -10) {
          m.dot.y = this.scale.height + 10;
          m.dot.x = import_phaser.default.Math.Between(0, this.scale.width);
        }
        if (m.dot.x < -10) m.dot.x = this.scale.width + 10;
        if (m.dot.x > this.scale.width + 10) m.dot.x = -10;
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    root;
    sim;
    dossierOpen = false;
    constructor(root, sim) {
      this.root = root;
      this.sim = sim;
      this.sim.events.on("stateChanged", (state) => {
        if (state.screen === "gameover") {
          this.dossierOpen = true;
        }
        this.render(state);
      });
      this.render(this.sim.state);
    }
    toggleDossier(force) {
      this.dossierOpen = typeof force === "boolean" ? force : !this.dossierOpen;
      gameAudio.playSfx("paper");
      this.render(this.sim.state);
    }
    render(state) {
      if (state.screen === "title") {
        this.root.innerHTML = this.renderTitleScreen();
        this.bindTitleEvents();
        return;
      }
      const leftStates = state.states.slice(0, 7);
      const rightStates = state.states.slice(7, 13);
      const selectedState = state.states.find((s) => s.id === state.selectedStateId) ?? state.states[0];
      const hasActiveTariff = state.states.some((s) => s.tariffRival !== null);
      const muted = gameAudio.isMuted();
      this.root.innerHTML = `
      <!-- Top Ledger HUD -->
      <header class="top-hud interactive">
        <div class="hud-group">
          <div class="hud-date">
            <span class="quarter">${state.quarterLabel}</span>
            <span class="sub">Confederation Congress</span>
          </div>
          <div class="hud-stat">
            <span class="label">War Debt</span>
            <span class="val debt">$${state.warDebt.toFixed(1)}M</span>
          </div>
          <div class="hud-stat">
            <span class="label">Treasury Specie</span>
            <span class="val gold">$${state.treasury.toFixed(1)}M</span>
          </div>
          <div class="meter-box">
            <div class="meter-header">
              <span>Frontier Unrest</span>
              <span>${state.frontierUnrest}%</span>
            </div>
            <div class="meter-track">
              <div class="meter-fill unrest" style="width:${state.frontierUnrest}%"></div>
            </div>
          </div>
          <div class="meter-box">
            <div class="meter-header">
              <span>Gridlock Warning</span>
              <span>${state.gridlock}%</span>
            </div>
            <div class="meter-track">
              <div class="meter-fill gridlock" style="width:${state.gridlock}%"></div>
            </div>
          </div>
        </div>
        <div class="hud-controls">
          <button class="dossier-btn" id="btn-open-dossier" title="View Need for Constitutional Reform Dossier">
            <span>Reform Dossier</span>
            <span class="dossier-badge">${state.dossier.length}</span>
          </button>
          <button class="icon-btn" id="btn-mute" title="Toggle Chamber Music & SFX">${muted ? "\u{1F507} Muted" : "\u{1F50A} Audio"}</button>
        </div>
      </header>

      <!-- Middle Area: 13 State Seal Cards flanking the live animated Phaser Desk -->
      <main class="workspace-middle">
        <section class="states-column interactive" aria-label="Northern and Mid-Atlantic States">
          ${leftStates.map((s) => this.renderStateCard(s, s.id === state.selectedStateId)).join("")}
        </section>

        <section class="center-stage">
          <div class="dispatch-banner interactive">
            <div class="dispatch-title">${state.activeEvent.title}</div>
            <div class="dispatch-body">${state.activeEvent.description}</div>
          </div>
          <div class="outcome-toast interactive">${state.lastOutcomeBanner}</div>
        </section>

        <section class="states-column interactive" aria-label="Southern States">
          ${rightStates.map((s) => this.renderStateCard(s, s.id === state.selectedStateId)).join("")}
        </section>
      </main>

      <!-- Bottom Congress Command Desk -->
      <footer class="bottom-desk interactive">
        <!-- Zone 1: Voluntary Requisition & Creditors -->
        <div class="desk-section">
          <div class="section-hdr">
            <span>Treasury (Zero Tax Power)</span>
            <span>Target: ${selectedState.id}</span>
          </div>
          <div class="btn-grid-2">
            <button class="cmd-btn primary" id="btn-requisition" ${state.requisitionSentThisQuarter ? "disabled" : ""}>
              <span class="btn-title">${state.requisitionSentThisQuarter ? "Requisition Sent" : "Send Requisition"}</span>
              <span class="btn-sub">Ask 13 states for funds</span>
            </button>
            <button class="cmd-btn gold-btn" id="btn-pay-debt" ${state.treasury < 1 || state.warDebt <= 0 ? "disabled" : ""}>
              <span class="btn-title">Pay War Debt</span>
              <span class="btn-sub">Up to $6M Specie</span>
            </button>
          </div>
          <button class="cmd-btn end-qtr" id="btn-next-quarter">
            <span class="btn-title">${state.quarterIndex >= 9 ? "Conclude 1787 Congress \u2192" : "End Quarter & Advance \u2192"}</span>
            <span class="btn-sub">Accrue interest & next dispatch</span>
          </button>
        </div>

        <!-- Zone 2: 9-of-13 Supermajority Bills -->
        <div class="desk-section">
          <div class="section-hdr">
            <span>9-of-13 National Bills</span>
            <span>${state.billVotedThisQuarter ? "Voted" : "1 Vote / Qtr"}</span>
          </div>
          <div class="btn-grid-2">
            ${NATIONAL_BILLS.map((bill) => {
        const est = estimateBillSupport(state.states, bill.id);
        const estColor = est >= 9 ? "#2c6236" : "#8f2424";
        return `
                <button class="cmd-btn" data-bill="${bill.id}" ${state.billVotedThisQuarter ? "disabled" : ""} title="${bill.summary}">
                  <span class="btn-title">${bill.shortTitle}</span>
                  <span class="btn-sub" style="color:${estColor};font-weight:700;">Est. ${est}/13 Aye</span>
                </button>
              `;
      }).join("")}
          </div>
        </div>

        <!-- Zone 3: Clerk's Tactical Actions -->
        <div class="desk-section">
          <div class="section-hdr">
            <span>Clerk Actions (${selectedState.name})</span>
            <span>AP: ${state.actionsLeft}</span>
          </div>
          <div class="btn-grid-3">
            <button class="cmd-btn" data-action="moral_appeal" ${state.actionsLeft <= 0 ? "disabled" : ""} title="Boost selected state compliance (+18%)">
              <span class="btn-title">Moral Appeal</span>
              <span class="btn-sub">${selectedState.id} +18% Comp.</span>
            </button>
            <button class="cmd-btn" data-action="public_shaming" ${state.actionsLeft <= 0 ? "disabled" : ""} title="Force partial Specie next requisition, but lowers compliance">
              <span class="btn-title">Public Shame</span>
              <span class="btn-sub">Force ${selectedState.id} Pay</span>
            </button>
            <button class="cmd-btn" data-action="compromise_summit" ${state.actionsLeft <= 0 ? "disabled" : ""} title="Mediate active interstate border tariff dispute">
              <span class="btn-title">Tariff Summit</span>
              <span class="btn-sub">${hasActiveTariff ? "Ease Tariff War" : "Boost Goodwill"}</span>
            </button>
            <button class="cmd-btn" data-action="debt_moratorium" ${state.actionsLeft <= 0 ? "disabled" : ""} title="Pause War Debt interest & calm frontier unrest (-14), +8 Gridlock">
              <span class="btn-title">Moratorium</span>
              <span class="btn-sub">-14 Unrest, +8 Grid</span>
            </button>
            <button class="cmd-btn" data-action="emergency_militia" ${state.actionsLeft <= 0 ? "disabled" : ""} title="Request voluntary state militias to quell Shays' Rebellion unrest">
              <span class="btn-title">Militia Req.</span>
              <span class="btn-sub">Quell Unrest</span>
            </button>
            <button class="cmd-btn" data-action="stall_adjourn" ${state.actionsLeft <= 0 ? "disabled" : ""} title="Gain +1 Action next quarter, +7 Gridlock">
              <span class="btn-title">Stall Debate</span>
              <span class="btn-sub">+1 AP Next Qtr</span>
            </button>
          </div>
        </div>
      </footer>

      ${this.dossierOpen || state.screen === "gameover" ? this.renderDossierModal(state) : ""}
    `;
      this.bindPlayingEvents();
    }
    renderStateCard(s, selected) {
      const compColor = s.compliance >= 62 ? "#2c6236" : s.compliance >= 38 ? "#b8761d" : "#9b2222";
      const tags = [];
      if (s.lastVote === "aye") tags.push(`<span class="tag-pill tag-aye">AYE</span>`);
      if (s.lastVote === "nay") tags.push(`<span class="tag-pill tag-nay">NAY</span>`);
      if (s.lastContribution === "specie") tags.push(`<span class="tag-pill tag-specie">SPECIE</span>`);
      if (s.lastContribution === "paper") tags.push(`<span class="tag-pill tag-paper">SCRIP</span>`);
      if (s.lastContribution === "refused") tags.push(`<span class="tag-pill tag-refused">IGNORED</span>`);
      const tariffBadge = s.tariffRival ? `<span class="tag-pill tag-tariff" title="Tariff dispute with ${s.tariffRival}">\u2694 ${s.tariffRival}</span>` : "";
      return `
      <div class="state-card ${selected ? "selected" : ""}" data-state="${s.id}" role="button" tabindex="0">
        <div class="state-seal" style="background:${s.sealColor}">${s.id}</div>
        <div class="state-info">
          <div class="state-top-row">
            <span class="state-name">${s.name}</span>
            <div class="state-tags">${tags.join("")}</div>
          </div>
          <div class="state-meta-row">
            <span style="display:flex;align-items:center;gap:4px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              ${tariffBadge}
              <span>${s.currencyName}</span>
            </span>
            <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
              <span>${s.compliance}%</span>
              <div class="compliance-bar">
                <div class="compliance-fill" style="width:${s.compliance}%;background:${compColor}"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    }
    renderTitleScreen() {
      return `
      <div class="overlay-backdrop" id="title-overlay">
        <div class="title-card">
          <img class="title-seal-img" src="assets/sprites/wax_seal.png" alt="Confederation Wax Seal" />
          <div class="title-eyebrow">New York City \xB7 1785 \u2014 1787</div>
          <h1 class="title-main">Confederation Gridlock</h1>
          <p class="title-desc">
            You are President of the Confederation Congress\u2014a weary clerk juggling 13 rival state currency chests under the Articles of Confederation.
          </p>
          <div class="title-rules">
            <div class="rule-pill">
              <strong>Zero Taxing Power</strong>
              <span>Send voluntary requisitions. States may pay gold, worthless paper, or ignore you.</span>
            </div>
            <div class="rule-pill">
              <strong>9-of-13 Supermajority</strong>
              <span>Every national bill requires 9 state votes\u2014or triggers legislative Gridlock.</span>
            </div>
            <div class="rule-pill">
              <strong>Shays\u2019 Rebellion</strong>
              <span>Unpaid war debt & tariff wars spark frontier unrest with no standing army.</span>
            </div>
          </div>
          <button class="start-cta" id="btn-start-game">Convene Congress</button>
        </div>
      </div>
    `;
    }
    renderDossierModal(state) {
      const isGameOver = state.screen === "gameover";
      const entriesHtml = state.dossier.length === 0 ? `<div class="dossier-entry">
             <div class="dossier-entry-title">No Structural Failures Logged Yet</div>
             <div class="dossier-entry-detail">As states ignore requisitions, block 9-of-13 bills, or wage interstate tariff wars, each structural flaw of the Articles of Confederation will be recorded here.</div>
           </div>` : state.dossier.map(
        (entry) => `
          <div class="dossier-entry">
            <div class="dossier-entry-head">
              <span class="dossier-entry-title">${entry.title}</span>
              <span class="dossier-entry-qtr">${entry.quarterLabel}</span>
            </div>
            <div class="dossier-entry-detail">${entry.detail}</div>
            <div class="dossier-entry-1787">${entry.philadelphiaLink}</div>
          </div>
        `
      ).join("");
      return `
      <div class="overlay-backdrop" id="dossier-backdrop">
        <div class="dossier-modal">
          <div class="dossier-header">
            <div>
              <h2>${isGameOver ? "1787 Philadelphia Reform Dossier" : "Need for Constitutional Reform Dossier"}</h2>
              <p>${isGameOver ? state.endingReason : "Structural weaknesses of the Articles of Confederation logged during your tenure."}</p>
            </div>
            ${isGameOver ? "" : `<button class="icon-btn" id="btn-close-dossier">\u2715 Close</button>`}
          </div>

          <div class="dossier-body">
            <div class="summary-grid">
              <div class="summary-cell">
                <div class="s-lbl">Reached</div>
                <div class="s-val">${state.quarterLabel}</div>
              </div>
              <div class="summary-cell">
                <div class="s-lbl">Bills Passed / Failed</div>
                <div class="s-val">${state.billsPassed} / ${state.billsFailed}</div>
              </div>
              <div class="summary-cell">
                <div class="s-lbl">Ignored Requisitions</div>
                <div class="s-val">${state.requisitionsIgnored}</div>
              </div>
              <div class="summary-cell">
                <div class="s-lbl">Failures Logged</div>
                <div class="s-val">${state.dossier.length}</div>
              </div>
            </div>

            ${entriesHtml}
          </div>

          <div class="dossier-footer">
            <span style="font-size:12px;color:var(--ink-muted);">
              Historical Note: These exact weaknesses led 55 delegates to draft the U.S. Constitution in Philadelphia (May 1787).
            </span>
            ${isGameOver ? `<button class="start-cta" id="btn-restart" style="padding:8px 20px;font-size:15px;min-height:40px;">Convene Again</button>` : `<button class="dossier-btn" id="btn-close-dossier-foot">Return to Congress</button>`}
          </div>
        </div>
      </div>
    `;
    }
    bindTitleEvents() {
      const startBtn = this.root.querySelector("#btn-start-game");
      startBtn?.addEventListener("click", () => {
        this.sim.startNewGame();
      });
    }
    bindPlayingEvents() {
      this.root.querySelectorAll(".state-card").forEach((card) => {
        card.addEventListener("click", () => {
          const id = card.dataset.state;
          if (id) this.sim.selectState(id);
        });
      });
      this.root.querySelector("#btn-requisition")?.addEventListener("click", () => {
        this.sim.sendRequisition();
      });
      this.root.querySelector("#btn-pay-debt")?.addEventListener("click", () => {
        this.sim.payWarDebt();
      });
      this.root.querySelector("#btn-next-quarter")?.addEventListener("click", () => {
        this.sim.advanceQuarter();
      });
      this.root.querySelectorAll("[data-bill]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const billId = btn.dataset.bill;
          if (billId) this.sim.proposeBill(billId);
        });
      });
      this.root.querySelectorAll("[data-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const actionId = btn.dataset.action;
          if (actionId) this.sim.performAction(actionId);
        });
      });
      this.root.querySelector("#btn-open-dossier")?.addEventListener("click", () => {
        this.toggleDossier(true);
      });
      this.root.querySelector("#btn-close-dossier")?.addEventListener("click", () => {
        this.toggleDossier(false);
      });
      this.root.querySelector("#btn-close-dossier-foot")?.addEventListener("click", () => {
        this.toggleDossier(false);
      });
      this.root.querySelector("#btn-restart")?.addEventListener("click", () => {
        this.dossierOpen = false;
        this.sim.startNewGame();
      });
      this.root.querySelector("#btn-mute")?.addEventListener("click", () => {
        gameAudio.toggleMute();
        this.render(this.sim.state);
      });
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new ConfederationSim();
    void gameAudio.preload();
    const container = document.getElementById("game-container");
    const uiRoot = document.getElementById("ui-root");
    if (!container || !uiRoot) {
      throw new Error("Missing #game-container or #ui-root");
    }
    const hud = new HudController(uiRoot, sim);
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: container,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#241309",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER,
        width: window.innerWidth,
        height: window.innerHeight
      },
      scene: [new DeskScene(sim)]
    });
    phaserGame.canvas?.addEventListener("webglcontextlost", (ev) => {
      ev.preventDefault();
    });
    window.addEventListener("keydown", (e) => {
      if (sim.state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        sim.startNewGame();
        return;
      }
      if (sim.state.screen === "playing") {
        if (e.key === "d" || e.key === "D") {
          hud.toggleDossier();
        } else if (e.key === "m" || e.key === "M") {
          gameAudio.toggleMute();
          sim.events.emit("stateChanged", sim.state);
        }
      }
    });
    window.addEventListener(
      "pointerdown",
      () => {
        gameAudio.unlockAndStartBgm();
      },
      { once: true }
    );
    window.game = {
      get state() {
        return sim.state;
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const scene = phaserGame.scene.getScene("DeskScene");
        if (scene && scene.scene.isActive()) {
          for (let i = 0; i < steps; i++) {
            scene.update(i * 16.67, 16.67);
          }
        }
      },
      pause() {
        phaserGame.scene.pause("DeskScene");
      },
      resume() {
        phaserGame.scene.resume("DeskScene");
      },
      startGame() {
        sim.startNewGame();
      },
      sendRequisition() {
        sim.sendRequisition();
      },
      proposeBill(billId) {
        sim.proposeBill(billId);
      },
      performAction(actionId) {
        sim.performAction(actionId);
      },
      payWarDebt() {
        sim.payWarDebt();
      },
      advanceQuarter() {
        sim.advanceQuarter();
      },
      toggleDossier(open) {
        hud.toggleDossier(open);
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWp1UVJaMy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9nYW1lL2RhdGEudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9nYW1lL2F1ZGlvLnRzIiwgIi4uL3NyYy9nYW1lL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3NjZW5lcy9EZXNrU2NlbmUudHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IENvbmZlZGVyYXRpb25TaW0gfSBmcm9tICcuL2dhbWUvc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuL2dhbWUvYXVkaW8nO1xuaW1wb3J0IHsgRGVza1NjZW5lIH0gZnJvbSAnLi9zY2VuZXMvRGVza1NjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuaW1wb3J0IHR5cGUgeyBCaWxsSWQsIFRhY3RpY2FsQWN0aW9uSWQgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBTcGVjdHJhbCBvZmZsaW5lIGZvbnRzIHNvIHR5cG9ncmFwaHkgcmVuZGVycyBjbGVhbmx5XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZSBmb250IGxvYWRpbmcgdGltZW91dFxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBDb25mZWRlcmF0aW9uU2ltKCk7XG4gIHZvaWQgZ2FtZUF1ZGlvLnByZWxvYWQoKTtcblxuICBjb25zdCBjb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1jb250YWluZXInKTtcbiAgY29uc3QgdWlSb290ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLXJvb3QnKTtcbiAgaWYgKCFjb250YWluZXIgfHwgIXVpUm9vdCkge1xuICAgIHRocm93IG5ldyBFcnJvcignTWlzc2luZyAjZ2FtZS1jb250YWluZXIgb3IgI3VpLXJvb3QnKTtcbiAgfVxuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHVpUm9vdCwgc2ltKTtcblxuICBjb25zdCBwaGFzZXJHYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzI0MTMwOScsXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHNjZW5lOiBbbmV3IERlc2tTY2VuZShzaW0pXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIHBoYXNlckdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGV2KSA9PiB7XG4gICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBjb252ZW5pZW5jZSAoRW50ZXIvU3BhY2UgdG8gc3RhcnQsIEQgZm9yIERvc3NpZXIsIE0gZm9yIE11dGUpXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICBpZiAoc2ltLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHNpbS5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgaWYgKGUua2V5ID09PSAnZCcgfHwgZS5rZXkgPT09ICdEJykge1xuICAgICAgICBodWQudG9nZ2xlRG9zc2llcigpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ20nIHx8IGUua2V5ID09PSAnTScpIHtcbiAgICAgICAgZ2FtZUF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgc2ltLmV2ZW50cy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCBzaW0uc3RhdGUpO1xuICAgICAgfVxuICAgIH1cbiAgfSk7XG5cbiAgLy8gVW5sb2NrIFdlYkF1ZGlvIG9uIGZpcnN0IHBvaW50ZXIgZ2VzdHVyZSBhbnl3aGVyZVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAncG9pbnRlcmRvd24nLFxuICAgICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIH0sXG4gICAgeyBvbmNlOiB0cnVlIH1cbiAgKTtcblxuICAvLyBSZWdpc3RlciBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uc3RhdGU7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBjb25zdCBzY2VuZSA9IHBoYXNlckdhbWUuc2NlbmUuZ2V0U2NlbmUoJ0Rlc2tTY2VuZScpIGFzIERlc2tTY2VuZSB8IG51bGw7XG4gICAgICBpZiAoc2NlbmUgJiYgc2NlbmUuc2NlbmUuaXNBY3RpdmUoKSkge1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICBzY2VuZS51cGRhdGUoaSAqIDE2LjY3LCAxNi42Nyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgcGhhc2VyR2FtZS5zY2VuZS5wYXVzZSgnRGVza1NjZW5lJyk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBwaGFzZXJHYW1lLnNjZW5lLnJlc3VtZSgnRGVza1NjZW5lJyk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICBzaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSxcbiAgICBzZW5kUmVxdWlzaXRpb24oKSB7XG4gICAgICBzaW0uc2VuZFJlcXVpc2l0aW9uKCk7XG4gICAgfSxcbiAgICBwcm9wb3NlQmlsbChiaWxsSWQ6IEJpbGxJZCkge1xuICAgICAgc2ltLnByb3Bvc2VCaWxsKGJpbGxJZCk7XG4gICAgfSxcbiAgICBwZXJmb3JtQWN0aW9uKGFjdGlvbklkOiBUYWN0aWNhbEFjdGlvbklkKSB7XG4gICAgICBzaW0ucGVyZm9ybUFjdGlvbihhY3Rpb25JZCk7XG4gICAgfSxcbiAgICBwYXlXYXJEZWJ0KCkge1xuICAgICAgc2ltLnBheVdhckRlYnQoKTtcbiAgICB9LFxuICAgIGFkdmFuY2VRdWFydGVyKCkge1xuICAgICAgc2ltLmFkdmFuY2VRdWFydGVyKCk7XG4gICAgfSxcbiAgICB0b2dnbGVEb3NzaWVyKG9wZW4/OiBib29sZWFuKSB7XG4gICAgICBodWQudG9nZ2xlRG9zc2llcihvcGVuKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB0eXBlIHsgQmlsbElkLCBOYXRpb25hbEJpbGwsIFF1YXJ0ZXJFdmVudCwgU3RhdGVEYXRhLCBXZWFrbmVzc1R5cGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBUT1RBTF9RVUFSVEVSUyA9IDEwOyAvLyAxNzg1IFExIHRocm91Z2ggMTc4NyBRMlxuXG5leHBvcnQgY29uc3QgTkFUSU9OQUxfQklMTFM6IE5hdGlvbmFsQmlsbFtdID0gW1xuICB7XG4gICAgaWQ6ICdpbXBvc3QnLFxuICAgIHRpdGxlOiAnNSUgQ29udGluZW50YWwgSW1wb3N0IFRhcmlmZicsXG4gICAgc2hvcnRUaXRsZTogJzUlIEltcG9zdCcsXG4gICAgc3VtbWFyeTogJ1NlZWsgOS8xMyBjb25zZW50IGZvciBhIDUlIGN1c3RvbXMgZHV0eSAoKyQ2TSBUcmVhc3VyeSwgLTEwIEdyaWRsb2NrKS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkZWJ0X3BsYW4nLFxuICAgIHRpdGxlOiAnV2FyIERlYnQgUmV0aXJlbWVudCBBY3QnLFxuICAgIHNob3J0VGl0bGU6ICdEZWJ0IFBsYW4nLFxuICAgIHN1bW1hcnk6ICdSZXN0cnVjdHVyZSBmb3JlaWduICYgc29sZGllciBkZWJ0ICgtJDhNIFdhciBEZWJ0LCAtMTAgVW5yZXN0KS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtaWxpdGlhX2FjdCcsXG4gICAgdGl0bGU6ICdGcm9udGllciBNaWxpdGlhIENoYXJ0ZXInLFxuICAgIHNob3J0VGl0bGU6ICdNaWxpdGlhIENhbGwnLFxuICAgIHN1bW1hcnk6ICdBdXRob3JpemUgaW50ZXJzdGF0ZSBtaWxpdGlhIHF1b3RhcyAoLTIyIEZyb250aWVyIFVucmVzdCwgLTYgR3JpZGxvY2spLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2N1cnJlbmN5X2FjdCcsXG4gICAgdGl0bGU6ICdVbmlmb3JtIFNwZWNpZSBTdGFuZGFyZCcsXG4gICAgc2hvcnRUaXRsZTogJ1VuaWZvcm0gQ29pbicsXG4gICAgc3VtbWFyeTogJ0N1cmIgcml2YWwgc3RhdGUgc2NyaXAgJiB0YXJpZmZzICgrOCBDb21wbGlhbmNlIGFsbCwgLTEyIEdyaWRsb2NrKS4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFdFQUtORVNTX01FVEFEQVRBOiBSZWNvcmQ8XG4gIFdlYWtuZXNzVHlwZSxcbiAgeyBoZWFkaW5nOiBzdHJpbmc7IHBoaWxhZGVscGhpYUxpbms6IHN0cmluZyB9XG4+ID0ge1xuICBaRVJPX1RBWElOR19QT1dFUjoge1xuICAgIGhlYWRpbmc6ICdaZXJvIFRheGluZyBQb3dlcjogUmVxdWlzaXRpb24gSWdub3JlZCcsXG4gICAgcGhpbGFkZWxwaGlhTGluazpcbiAgICAgICdXaHkgUGhpbGFkZWxwaGlhIDE3ODc6IExlZCB0byBBcnRpY2xlIEksIFNlY3Rpb24gOCwgZ3JhbnRpbmcgQ29uZ3Jlc3MgdGhlIGRpcmVjdCBwb3dlciB0byBsYXkgYW5kIGNvbGxlY3QgdGF4ZXMgdG8gcGF5IHdhciBkZWJ0cy4nLFxuICB9LFxuICBTVVBFUk1BSk9SSVRZX0dSSURMT0NLOiB7XG4gICAgaGVhZGluZzogJzktb2YtMTMgU3VwZXJtYWpvcml0eSBHcmlkbG9jaycsXG4gICAgcGhpbGFkZWxwaGlhTGluazpcbiAgICAgICdXaHkgUGhpbGFkZWxwaGlhIDE3ODc6IFJlcGxhY2VkIHRoZSBwYXJhbHl6aW5nIDktb2YtMTMgc3RhdGUgc3VwZXJtYWpvcml0eSB3aXRoIHNpbXBsZSBtYWpvcml0eSBydWxlIGluIGEgYmljYW1lcmFsIENvbmdyZXNzLicsXG4gIH0sXG4gIElOVEVSU1RBVEVfVEFSSUZGUzoge1xuICAgIGhlYWRpbmc6ICdJbnRlcnN0YXRlIFRhcmlmZiBSZXRhbGlhdGlvbiAmIFNtdWdnbGluZycsXG4gICAgcGhpbGFkZWxwaGlhTGluazpcbiAgICAgICdXaHkgUGhpbGFkZWxwaGlhIDE3ODc6IFByb2R1Y2VkIHRoZSBDb21tZXJjZSBDbGF1c2UsIGdpdmluZyBDb25ncmVzcyBzb2xlIHBvd2VyIHRvIHJlZ3VsYXRlIGludGVyc3RhdGUgYW5kIGZvcmVpZ24gdHJhZGUuJyxcbiAgfSxcbiAgUklWQUxfQ1VSUkVOQ0lFUzoge1xuICAgIGhlYWRpbmc6ICdDb25mbGljdGluZyBTdGF0ZSBDdXJyZW5jaWVzICYgU2NyaXAgQ2hhb3MnLFxuICAgIHBoaWxhZGVscGhpYUxpbms6XG4gICAgICAnV2h5IFBoaWxhZGVscGhpYSAxNzg3OiBMZWQgdG8gQXJ0aWNsZSBJLCBTZWN0aW9uIDEwLCBiYXJyaW5nIHN0YXRlcyBmcm9tIGNvaW5pbmcgbW9uZXkgb3IgZW1pdHRpbmcgcGFwZXIgYmlsbHMgb2YgY3JlZGl0LicsXG4gIH0sXG4gIE5PX1NUQU5ESU5HX0FSTVk6IHtcbiAgICBoZWFkaW5nOiAnTm8gU3RhbmRpbmcgQXJteSAvIEZyb250aWVyICYgU2hheXNcdTIwMTkgVW5yZXN0JyxcbiAgICBwaGlsYWRlbHBoaWFMaW5rOlxuICAgICAgJ1doeSBQaGlsYWRlbHBoaWEgMTc4NzogU2hheXNcdTIwMTkgUmViZWxsaW9uIGNvbnZpbmNlZCBkZWxlZ2F0ZXMgdGhhdCB0aGUgbmF0aW9uYWwgZ292ZXJubWVudCBuZWVkZWQgZmVkZXJhbCB0cm9vcHMgYW5kIGFuIGV4ZWN1dGl2ZSB0byBlbmZvcmNlIGxhd3MuJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsU3RhdGVzKCk6IFN0YXRlRGF0YVtdIHtcbiAgcmV0dXJuIFtcbiAgICB7XG4gICAgICBpZDogJ05IJyxcbiAgICAgIG5hbWU6ICdOZXcgSGFtcHNoaXJlJyxcbiAgICAgIHJlZ2lvbjogJ05ldyBFbmdsYW5kJyxcbiAgICAgIHNlYWxDb2xvcjogJyMyYzRmNmUnLFxuICAgICAgY3VycmVuY3lOYW1lOiAnTkggUGFwZXIgTm90ZXMnLFxuICAgICAgY3VycmVuY3lUeXBlOiAncGFwZXInLFxuICAgICAgY29tcGxpYW5jZTogNTYsXG4gICAgICBsYXN0Q29udHJpYnV0aW9uOiAnbm9uZScsXG4gICAgICBsYXN0Vm90ZTogJ25vbmUnLFxuICAgICAgdGFyaWZmUml2YWw6IG51bGwsXG4gICAgICBzaGFtZWQ6IGZhbHNlLFxuICAgICAgYmlsbEJpYXM6IHsgaW1wb3N0OiA0LCBkZWJ0X3BsYW46IDYsIG1pbGl0aWFfYWN0OiAxMCwgY3VycmVuY3lfYWN0OiAtNCB9LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdNQScsXG4gICAgICBuYW1lOiAnTWFzc2FjaHVzZXR0cycsXG4gICAgICByZWdpb246ICdOZXcgRW5nbGFuZCcsXG4gICAgICBzZWFsQ29sb3I6ICcjMzY1ODNkJyxcbiAgICAgIGN1cnJlbmN5TmFtZTogJ0hhcmQgU3BlY2llJyxcbiAgICAgIGN1cnJlbmN5VHlwZTogJ3NwZWNpZScsXG4gICAgICBjb21wbGlhbmNlOiA1MixcbiAgICAgIGxhc3RDb250cmlidXRpb246ICdub25lJyxcbiAgICAgIGxhc3RWb3RlOiAnbm9uZScsXG4gICAgICB0YXJpZmZSaXZhbDogbnVsbCxcbiAgICAgIHNoYW1lZDogZmFsc2UsXG4gICAgICBiaWxsQmlhczogeyBpbXBvc3Q6IDEwLCBkZWJ0X3BsYW46IDEyLCBtaWxpdGlhX2FjdDogMTQsIGN1cnJlbmN5X2FjdDogMTAgfSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnUkknLFxuICAgICAgbmFtZTogJ1Job2RlIElzbGFuZCcsXG4gICAgICByZWdpb246ICdOZXcgRW5nbGFuZCcsXG4gICAgICBzZWFsQ29sb3I6ICcjN2EyYzJjJyxcbiAgICAgIGN1cnJlbmN5TmFtZTogJ1x1MjAxQ0tub3cgWWVcdTIwMUQgUGFwZXInLFxuICAgICAgY3VycmVuY3lUeXBlOiAncGFwZXInLFxuICAgICAgY29tcGxpYW5jZTogMjQsXG4gICAgICBsYXN0Q29udHJpYnV0aW9uOiAnbm9uZScsXG4gICAgICBsYXN0Vm90ZTogJ25vbmUnLFxuICAgICAgdGFyaWZmUml2YWw6ICdDVCcsXG4gICAgICBzaGFtZWQ6IGZhbHNlLFxuICAgICAgYmlsbEJpYXM6IHsgaW1wb3N0OiAtMjgsIGRlYnRfcGxhbjogLTE4LCBtaWxpdGlhX2FjdDogLTEyLCBjdXJyZW5jeV9hY3Q6IC0yNiB9LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdDVCcsXG4gICAgICBuYW1lOiAnQ29ubmVjdGljdXQnLFxuICAgICAgcmVnaW9uOiAnTmV3IEVuZ2xhbmQnLFxuICAgICAgc2VhbENvbG9yOiAnIzNjNGM3OCcsXG4gICAgICBjdXJyZW5jeU5hbWU6ICdDVCBTdGF0ZSBTY3JpcCcsXG4gICAgICBjdXJyZW5jeVR5cGU6ICdtaXhlZCcsXG4gICAgICBjb21wbGlhbmNlOiA2MCxcbiAgICAgIGxhc3RDb250cmlidXRpb246ICdub25lJyxcbiAgICAgIGxhc3RWb3RlOiAnbm9uZScsXG4gICAgICB0YXJpZmZSaXZhbDogJ05ZJyxcbiAgICAgIHNoYW1lZDogZmFsc2UsXG4gICAgICBiaWxsQmlhczogeyBpbXBvc3Q6IDgsIGRlYnRfcGxhbjogNiwgbWlsaXRpYV9hY3Q6IDgsIGN1cnJlbmN5X2FjdDogNiB9LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdOWScsXG4gICAgICBuYW1lOiAnTmV3IFlvcmsnLFxuICAgICAgcmVnaW9uOiAnTWlkLUF0bGFudGljJyxcbiAgICAgIHNlYWxDb2xvcjogJyM4YzUzMTknLFxuICAgICAgY3VycmVuY3lOYW1lOiAnWW9yayBTaGlsbGluZ3MnLFxuICAgICAgY3VycmVuY3lUeXBlOiAnbWl4ZWQnLFxuICAgICAgY29tcGxpYW5jZTogMzQsXG4gICAgICBsYXN0Q29udHJpYnV0aW9uOiAnbm9uZScsXG4gICAgICBsYXN0Vm90ZTogJ25vbmUnLFxuICAgICAgdGFyaWZmUml2YWw6ICdOSicsXG4gICAgICBzaGFtZWQ6IGZhbHNlLFxuICAgICAgYmlsbEJpYXM6IHsgaW1wb3N0OiAtMjIsIGRlYnRfcGxhbjogLTQsIG1pbGl0aWFfYWN0OiA0LCBjdXJyZW5jeV9hY3Q6IC04IH0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ05KJyxcbiAgICAgIG5hbWU6ICdOZXcgSmVyc2V5JyxcbiAgICAgIHJlZ2lvbjogJ01pZC1BdGxhbnRpYycsXG4gICAgICBzZWFsQ29sb3I6ICcjNmI0NDZlJyxcbiAgICAgIGN1cnJlbmN5TmFtZTogJ05KIFN0YXRlIEJpbGxzJyxcbiAgICAgIGN1cnJlbmN5VHlwZTogJ3BhcGVyJyxcbiAgICAgIGNvbXBsaWFuY2U6IDQ4LFxuICAgICAgbGFzdENvbnRyaWJ1dGlvbjogJ25vbmUnLFxuICAgICAgbGFzdFZvdGU6ICdub25lJyxcbiAgICAgIHRhcmlmZlJpdmFsOiAnTlknLFxuICAgICAgc2hhbWVkOiBmYWxzZSxcbiAgICAgIGJpbGxCaWFzOiB7IGltcG9zdDogMTQsIGRlYnRfcGxhbjogMTAsIG1pbGl0aWFfYWN0OiA2LCBjdXJyZW5jeV9hY3Q6IDEyIH0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ1BBJyxcbiAgICAgIG5hbWU6ICdQZW5uc3lsdmFuaWEnLFxuICAgICAgcmVnaW9uOiAnTWlkLUF0bGFudGljJyxcbiAgICAgIHNlYWxDb2xvcjogJyMyYjVlNjMnLFxuICAgICAgY3VycmVuY3lOYW1lOiAnUEEgUG91bmRzJyxcbiAgICAgIGN1cnJlbmN5VHlwZTogJ3NwZWNpZScsXG4gICAgICBjb21wbGlhbmNlOiA2OCxcbiAgICAgIGxhc3RDb250cmlidXRpb246ICdub25lJyxcbiAgICAgIGxhc3RWb3RlOiAnbm9uZScsXG4gICAgICB0YXJpZmZSaXZhbDogbnVsbCxcbiAgICAgIHNoYW1lZDogZmFsc2UsXG4gICAgICBiaWxsQmlhczogeyBpbXBvc3Q6IDE0LCBkZWJ0X3BsYW46IDE0LCBtaWxpdGlhX2FjdDogOCwgY3VycmVuY3lfYWN0OiAxMiB9LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdERScsXG4gICAgICBuYW1lOiAnRGVsYXdhcmUnLFxuICAgICAgcmVnaW9uOiAnTWlkLUF0bGFudGljJyxcbiAgICAgIHNlYWxDb2xvcjogJyM0ODY4NWMnLFxuICAgICAgY3VycmVuY3lOYW1lOiAnU3BlY2llICYgQmlsbHMnLFxuICAgICAgY3VycmVuY3lUeXBlOiAnc3BlY2llJyxcbiAgICAgIGNvbXBsaWFuY2U6IDcwLFxuICAgICAgbGFzdENvbnRyaWJ1dGlvbjogJ25vbmUnLFxuICAgICAgbGFzdFZvdGU6ICdub25lJyxcbiAgICAgIHRhcmlmZlJpdmFsOiBudWxsLFxuICAgICAgc2hhbWVkOiBmYWxzZSxcbiAgICAgIGJpbGxCaWFzOiB7IGltcG9zdDogMTIsIGRlYnRfcGxhbjogMTAsIG1pbGl0aWFfYWN0OiA2LCBjdXJyZW5jeV9hY3Q6IDEwIH0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ01EJyxcbiAgICAgIG5hbWU6ICdNYXJ5bGFuZCcsXG4gICAgICByZWdpb246ICdTb3V0aGVybicsXG4gICAgICBzZWFsQ29sb3I6ICcjOGMzMzJiJyxcbiAgICAgIGN1cnJlbmN5TmFtZTogJ1RvYmFjY28gTm90ZXMnLFxuICAgICAgY3VycmVuY3lUeXBlOiAnbWl4ZWQnLFxuICAgICAgY29tcGxpYW5jZTogNTgsXG4gICAgICBsYXN0Q29udHJpYnV0aW9uOiAnbm9uZScsXG4gICAgICBsYXN0Vm90ZTogJ25vbmUnLFxuICAgICAgdGFyaWZmUml2YWw6ICdWQScsXG4gICAgICBzaGFtZWQ6IGZhbHNlLFxuICAgICAgYmlsbEJpYXM6IHsgaW1wb3N0OiA4LCBkZWJ0X3BsYW46IDgsIG1pbGl0aWFfYWN0OiA0LCBjdXJyZW5jeV9hY3Q6IDYgfSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnVkEnLFxuICAgICAgbmFtZTogJ1ZpcmdpbmlhJyxcbiAgICAgIHJlZ2lvbjogJ1NvdXRoZXJuJyxcbiAgICAgIHNlYWxDb2xvcjogJyM1NjNjNzAnLFxuICAgICAgY3VycmVuY3lOYW1lOiAnVG9iYWNjbyAmIENvaW4nLFxuICAgICAgY3VycmVuY3lUeXBlOiAnc3BlY2llJyxcbiAgICAgIGNvbXBsaWFuY2U6IDYyLFxuICAgICAgbGFzdENvbnRyaWJ1dGlvbjogJ25vbmUnLFxuICAgICAgbGFzdFZvdGU6ICdub25lJyxcbiAgICAgIHRhcmlmZlJpdmFsOiAnTUQnLFxuICAgICAgc2hhbWVkOiBmYWxzZSxcbiAgICAgIGJpbGxCaWFzOiB7IGltcG9zdDogNiwgZGVidF9wbGFuOiAxMCwgbWlsaXRpYV9hY3Q6IDgsIGN1cnJlbmN5X2FjdDogOCB9LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdOQycsXG4gICAgICBuYW1lOiAnTm9ydGggQ2Fyb2xpbmEnLFxuICAgICAgcmVnaW9uOiAnU291dGhlcm4nLFxuICAgICAgc2VhbENvbG9yOiAnIzdhNGQyMicsXG4gICAgICBjdXJyZW5jeU5hbWU6ICdOQyBQYXBlciBTY3JpcCcsXG4gICAgICBjdXJyZW5jeVR5cGU6ICdwYXBlcicsXG4gICAgICBjb21wbGlhbmNlOiAzOCxcbiAgICAgIGxhc3RDb250cmlidXRpb246ICdub25lJyxcbiAgICAgIGxhc3RWb3RlOiAnbm9uZScsXG4gICAgICB0YXJpZmZSaXZhbDogbnVsbCxcbiAgICAgIHNoYW1lZDogZmFsc2UsXG4gICAgICBiaWxsQmlhczogeyBpbXBvc3Q6IC0xMCwgZGVidF9wbGFuOiAtMTIsIG1pbGl0aWFfYWN0OiA2LCBjdXJyZW5jeV9hY3Q6IC0xNiB9LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdTQycsXG4gICAgICBuYW1lOiAnU291dGggQ2Fyb2xpbmEnLFxuICAgICAgcmVnaW9uOiAnU291dGhlcm4nLFxuICAgICAgc2VhbENvbG9yOiAnIzJkNTc2ZScsXG4gICAgICBjdXJyZW5jeU5hbWU6ICdJbmRpZ28gQmlsbHMnLFxuICAgICAgY3VycmVuY3lUeXBlOiAnbWl4ZWQnLFxuICAgICAgY29tcGxpYW5jZTogNTQsXG4gICAgICBsYXN0Q29udHJpYnV0aW9uOiAnbm9uZScsXG4gICAgICBsYXN0Vm90ZTogJ25vbmUnLFxuICAgICAgdGFyaWZmUml2YWw6IG51bGwsXG4gICAgICBzaGFtZWQ6IGZhbHNlLFxuICAgICAgYmlsbEJpYXM6IHsgaW1wb3N0OiA0LCBkZWJ0X3BsYW46IDQsIG1pbGl0aWFfYWN0OiAxMCwgY3VycmVuY3lfYWN0OiAtNCB9LFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdHQScsXG4gICAgICBuYW1lOiAnR2VvcmdpYScsXG4gICAgICByZWdpb246ICdTb3V0aGVybicsXG4gICAgICBzZWFsQ29sb3I6ICcjNjY1MDI3JyxcbiAgICAgIGN1cnJlbmN5TmFtZTogJ0Zyb250aWVyIFNjcmlwJyxcbiAgICAgIGN1cnJlbmN5VHlwZTogJ3BhcGVyJyxcbiAgICAgIGNvbXBsaWFuY2U6IDQ0LFxuICAgICAgbGFzdENvbnRyaWJ1dGlvbjogJ25vbmUnLFxuICAgICAgbGFzdFZvdGU6ICdub25lJyxcbiAgICAgIHRhcmlmZlJpdmFsOiBudWxsLFxuICAgICAgc2hhbWVkOiBmYWxzZSxcbiAgICAgIGJpbGxCaWFzOiB7IGltcG9zdDogLTQsIGRlYnRfcGxhbjogLTYsIG1pbGl0aWFfYWN0OiAxOCwgY3VycmVuY3lfYWN0OiAtMTAgfSxcbiAgICB9LFxuICBdO1xufVxuXG5leHBvcnQgY29uc3QgUVVBUlRFUl9FVkVOVFM6IFF1YXJ0ZXJFdmVudFtdID0gW1xuICB7XG4gICAgcXVhcnRlckluZGV4OiAwLFxuICAgIHRpdGxlOiAnMTc4NSBRMTogVGhlIEVtcHR5IENvbmZlZGVyYXRpb24gQ2hlc3QnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0R1dGNoICYgRnJlbmNoIHdhciBjcmVkaXRvcnMgZGVtYW5kIHNwZWNpZSBpbnRlcmVzdC4gVW5kZXIgdGhlIEFydGljbGVzLCBDb25ncmVzcyBjYW4gb25seSBiZWcgdGhlIDEzIHN0YXRlcyBmb3Igdm9sdW50YXJ5IHJlcXVpc2l0aW9ucy4nLFxuICAgIGVmZmVjdFN1bW1hcnk6ICdTZW5kIHlvdXIgZmlyc3QgcmVxdWlzaXRpb24gYW5kIHRlc3QgYSA5LW9mLTEzIGJpbGwuJyxcbiAgfSxcbiAge1xuICAgIHF1YXJ0ZXJJbmRleDogMSxcbiAgICB0aXRsZTogJzE3ODUgUTI6IE5ldyBZb3JrIFBvcnQgVGFyaWZmIFJldGFsaWF0aW9uJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdOZXcgWW9yayB0YXhlcyBmaXJld29vZCBhbmQgdmVnZXRhYmxlcyBhcnJpdmluZyBmcm9tIE5ldyBKZXJzZXkgYW5kIENvbm5lY3RpY3V0LiBTbXVnZ2xlcnMgY3Jvc3MgdGhlIEh1ZHNvbiBieSBuaWdodC4nLFxuICAgIGVmZmVjdFN1bW1hcnk6ICdOWSwgTkogJiBDVCBjb21wbGlhbmNlIGRyb3BzOyBob3N0IGEgQ29tcHJvbWlzZSBTdW1taXQuJyxcbiAgfSxcbiAge1xuICAgIHF1YXJ0ZXJJbmRleDogMixcbiAgICB0aXRsZTogJzE3ODUgUTM6IFJob2RlIElzbGFuZCBGbG9vZHMgdGhlIFBhcGVyIFByZXNzJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdSaG9kZSBJc2xhbmQgaXNzdWVzIGRlcHJlY2lhdGVkIFx1MjAxQ0tub3cgWWVcdTIwMUQgcGFwZXIgbm90ZXMgYW5kIGZvcmNlcyBjcmVkaXRvcnMgdG8gYWNjZXB0IHRoZW0gYXQgZmFjZSB2YWx1ZSwgcmF0dGxpbmcgbmVpZ2hib3JpbmcgbWVyY2hhbnRzLicsXG4gICAgZWZmZWN0U3VtbWFyeTogJ1BhcGVyLWN1cnJlbmN5IGNoYW9zIHJhaXNlcyBHcmlkbG9jayBhbmQgZXJvZGVzIHJlcXVpc2l0aW9ucy4nLFxuICB9LFxuICB7XG4gICAgcXVhcnRlckluZGV4OiAzLFxuICAgIHRpdGxlOiAnMTc4NSBRNDogUG90b21hYyBUcmFkZSBTdGFuZG9mZicsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnTWFyeWxhbmQgYW5kIFZpcmdpbmlhIGJpY2tlciBvdmVyIENoZXNhcGVha2Ugc2hpcHBpbmcgZHV0aWVzIHdoaWxlIHdlc3Rlcm4gc2V0dGxlcnMgZGVtYW5kIHByb3RlY3Rpb24gb24gdGhlIGZyb250aWVyLicsXG4gICAgZWZmZWN0U3VtbWFyeTogJ01EICYgVkEgdGFyaWZmIHRlbnNpb24gZXNjYWxhdGVzOyBGcm9udGllciBVbnJlc3QgY2xpbWJzLicsXG4gIH0sXG4gIHtcbiAgICBxdWFydGVySW5kZXg6IDQsXG4gICAgdGl0bGU6ICcxNzg2IFExOiBGb3JlaWduIENyZWRpdG9ycyBJc3N1ZSBVbHRpbWF0dW0nLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0Ftc3RlcmRhbSBiYW5rZXJzIHdhcm4gQW1lcmljYW4gY3JlZGl0IHdpbGwgY29sbGFwc2UgdW5sZXNzIENvbmdyZXNzIHBheXMgZG93biBpdHMgUmV2b2x1dGlvbmFyeSBXYXIgZGVidCBpbiBoYXJkIGdvbGQgc3BlY2llLicsXG4gICAgZWZmZWN0U3VtbWFyeTogJ1dhciBEZWJ0IHByZXNzdXJlIGludGVuc2lmaWVzOyBHcmlkbG9jayArNi4nLFxuICB9LFxuICB7XG4gICAgcXVhcnRlckluZGV4OiA1LFxuICAgIHRpdGxlOiAnMTc4NiBRMjogTWFzc2FjaHVzZXR0cyBUYXggU3F1ZWV6ZScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnVG8gcGF5IGl0cyB3YXIgYm9uZHMsIE1hc3NhY2h1c2V0dHMgZGVtYW5kcyBoYXJkIHNwZWNpZSB0YXhlcyBmcm9tIGluZGVidGVkIHdlc3Rlcm4gZmFybWVyc1x1MjAxNHNlaXppbmcgZmFybXMgYW5kIGNhdHRsZSBhdCBhdWN0aW9uLicsXG4gICAgZWZmZWN0U3VtbWFyeTogJ0Zyb250aWVyIFVucmVzdCBzdXJnZXMgKCsxMikgYXMgcGV0aXRpb25zIGZsb29kIGNvdXJ0aG91c2VzLicsXG4gIH0sXG4gIHtcbiAgICBxdWFydGVySW5kZXg6IDYsXG4gICAgdGl0bGU6ICcxNzg2IFEzOiBTaGF5c1x1MjAxOSBSZWd1bGF0b3JzIENsb3NlIHRoZSBDb3VydHMhJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdBcm1lZCBSZXZvbHV0aW9uYXJ5IHZldGVyYW5zIGxlZCBieSBEYW5pZWwgU2hheXMgbWFyY2ggb24gY291bnR5IGNvdXJ0aG91c2VzIGluIHdlc3Rlcm4gTWFzc2FjaHVzZXR0cyB0byBoYWx0IGZhcm0gZm9yZWNsb3N1cmVzLicsXG4gICAgZWZmZWN0U3VtbWFyeTogJ0Zyb250aWVyIFVucmVzdCArMTYhIENvbmdyZXNzIGxhY2tzIGEgc3RhbmRpbmcgYXJteSB0byBpbnRlcnZlbmUuJyxcbiAgfSxcbiAge1xuICAgIHF1YXJ0ZXJJbmRleDogNyxcbiAgICB0aXRsZTogJzE3ODYgUTQ6IEFubmFwb2xpcyBUcmFkZSBEZWxlZ2F0ZXMgU291bmQgdGhlIEFsYXJtJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdPbmx5IGZpdmUgc3RhdGVzIGF0dGVuZCB0aGUgQW5uYXBvbGlzIHRyYWRlIHN1bW1pdC4gRGVsZWdhdGVzIHVyZ2UgYSB3aWRlciBjb252ZW50aW9uIHRvIGZpeCB0aGUgQXJ0aWNsZXNcdTIwMTkgc3RydWN0dXJhbCBwYXJhbHlzaXMuJyxcbiAgICBlZmZlY3RTdW1tYXJ5OiAnSW50ZXJzdGF0ZSB0YXJpZmYgZGVhZGxvY2sgYWRkcyArOCBHcmlkbG9jay4nLFxuICB9LFxuICB7XG4gICAgcXVhcnRlckluZGV4OiA4LFxuICAgIHRpdGxlOiAnMTc4NyBRMTogU3ByaW5nZmllbGQgQXJtb3J5IFN0YW5kb2ZmJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdTaGF5c1x1MjAxOSBpbnN1cmdlbnRzIG1hcmNoIHRvd2FyZCB0aGUgZmVkZXJhbCBhcnNlbmFsIGF0IFNwcmluZ2ZpZWxkIHdoaWxlIENvbmdyZXNzIHNjcmFtYmxlcyBmb3Igdm9sdW50YXJ5IHN0YXRlIG1pbGl0aWEgZnVuZHMuJyxcbiAgICBlZmZlY3RTdW1tYXJ5OiAnRnJvbnRpZXIgVW5yZXN0ICsxNCEgSG9sZCB0aGUgQ29uZmVkZXJhdGlvbiB0b2dldGhlciBvbmUgbW9yZSBxdWFydGVyLicsXG4gIH0sXG4gIHtcbiAgICBxdWFydGVySW5kZXg6IDksXG4gICAgdGl0bGU6ICcxNzg3IFEyOiBUaGUgUm9hZCB0byBQaGlsYWRlbHBoaWEnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1R3ZWx2ZSBzdGF0ZXMgYXBwb2ludCBkZWxlZ2F0ZXMgdG8gUGhpbGFkZWxwaGlhIHRvIHJldmlzZSB0aGUgQXJ0aWNsZXMuIENvbXBsZXRlIHRoaXMgZmluYWwgcXVhcnRlciB0byBzZWFsIHlvdXIgUmVmb3JtIERvc3NpZXIuJyxcbiAgICBlZmZlY3RTdW1tYXJ5OiAnRmluYWwgUXVhcnRlciEgQ29uY2x1ZGUgQ29uZ3Jlc3MgYW5kIHByZXNlbnQgdGhlIDE3ODcgRG9zc2llci4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGZvcm1hdFF1YXJ0ZXJMYWJlbChxdWFydGVySW5kZXg6IG51bWJlcik6IHtcbiAgeWVhcjogbnVtYmVyO1xuICBxdWFydGVyOiBudW1iZXI7XG4gIGxhYmVsOiBzdHJpbmc7XG59IHtcbiAgY29uc3QgeWVhciA9IDE3ODUgKyBNYXRoLmZsb29yKHF1YXJ0ZXJJbmRleCAvIDQpO1xuICBjb25zdCBxdWFydGVyID0gKHF1YXJ0ZXJJbmRleCAlIDQpICsgMTtcbiAgcmV0dXJuIHsgeWVhciwgcXVhcnRlciwgbGFiZWw6IGAke3llYXJ9IFEke3F1YXJ0ZXJ9YCB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZXN0aW1hdGVCaWxsU3VwcG9ydChzdGF0ZXM6IFN0YXRlRGF0YVtdLCBiaWxsSWQ6IEJpbGxJZCk6IG51bWJlciB7XG4gIGxldCBheWVzID0gMDtcbiAgZm9yIChjb25zdCBzIG9mIHN0YXRlcykge1xuICAgIGNvbnN0IHNjb3JlID0gcy5jb21wbGlhbmNlICsgcy5iaWxsQmlhc1tiaWxsSWRdIC0gKHMudGFyaWZmUml2YWwgPyA2IDogMCk7XG4gICAgaWYgKHNjb3JlID49IDU0KSBheWVzKys7XG4gIH1cbiAgcmV0dXJuIGF5ZXM7XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPSAncXVpbGwnIHwgJ3NlYWwnIHwgJ2NsaW5rJyB8ICdnYXZlbCcgfCAnZHJ1bScgfCAncGFwZXInO1xuXG5jbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdjb25mZWRlcmF0aW9uX2dyaWRsb2NrX211dGUnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1NSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2NoYW1iZXIubXAzJyxcbiAgICAgIHF1aWxsOiAnYXNzZXRzL2F1ZGlvL3NmeF9xdWlsbC53YXYnLFxuICAgICAgc2VhbDogJ2Fzc2V0cy9hdWRpby9zZnhfc2VhbC53YXYnLFxuICAgICAgY2xpbms6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaW5rLndhdicsXG4gICAgICBnYXZlbDogJ2Fzc2V0cy9hdWRpby9zZnhfZ2F2ZWwud2F2JyxcbiAgICAgIGRydW06ICdhc3NldHMvYXVkaW8vc2Z4X2RydW0ud2F2JyxcbiAgICAgIHBhcGVyOiAnYXNzZXRzL2F1ZGlvL3NmeF9wYXBlci53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiBTZnhLZXksIHJhdGUgPSAxKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoa2V5LCB7IHJhdGUsIGppdHRlcjogMC4wNSB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IGdhbWVBdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHR5cGUge1xuICBCaWxsSWQsXG4gIERvc3NpZXJFbnRyeSxcbiAgR2FtZVN0YXRlLFxuICBTdGF0ZURhdGEsXG4gIFN0YXRlSWQsXG4gIFRhY3RpY2FsQWN0aW9uSWQsXG4gIFdlYWtuZXNzVHlwZSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgY3JlYXRlSW5pdGlhbFN0YXRlcyxcbiAgZm9ybWF0UXVhcnRlckxhYmVsLFxuICBOQVRJT05BTF9CSUxMUyxcbiAgUVVBUlRFUl9FVkVOVFMsXG4gIFRPVEFMX1FVQVJURVJTLFxuICBXRUFLTkVTU19NRVRBREFUQSxcbn0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7IGdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50UGF5bG9hZHMge1xuICBzdGF0ZUNoYW5nZWQ6IFtHYW1lU3RhdGVdO1xuICBmeFJlcXVpc2l0aW9uOiBbeyBzcGVjaWVDb3VudDogbnVtYmVyOyBwYXBlckNvdW50OiBudW1iZXI7IHJlZnVzZWRDb3VudDogbnVtYmVyIH1dO1xuICBmeEJpbGxWb3RlOiBbeyBwYXNzZWQ6IGJvb2xlYW47IGF5ZXM6IG51bWJlcjsgYmlsbFRpdGxlOiBzdHJpbmcgfV07XG4gIGZ4RG9zc2llckxvZ2dlZDogW3sgZW50cnk6IERvc3NpZXJFbnRyeSB9XTtcbiAgZnhBY3Rpb246IFt7IGFjdGlvbklkOiBUYWN0aWNhbEFjdGlvbklkOyBwb3NpdGl2ZTogYm9vbGVhbiB9XTtcbiAgZnhRdWFydGVyQWR2YW5jZTogW3sgcXVhcnRlckxhYmVsOiBzdHJpbmc7IHVucmVzdFNwaWtlOiBib29sZWFuIH1dO1xufVxuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgdikpO1xufVxuXG5mdW5jdGlvbiByb3VuZDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgucm91bmQodiAqIDEwKSAvIDEwO1xufVxuXG5leHBvcnQgY2xhc3MgQ29uZmVkZXJhdGlvblNpbSB7XG4gIHB1YmxpYyBldmVudHMgPSBuZXcgRXZlbnRFbWl0dGVyPFNpbUV2ZW50UGF5bG9hZHM+KCk7XG4gIHB1YmxpYyBzdGF0ZTogR2FtZVN0YXRlO1xuICBwcml2YXRlIGRvc3NpZXJDb3VudGVyID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5idWlsZEluaXRpYWxTdGF0ZSgndGl0bGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRJbml0aWFsU3RhdGUoc2NyZWVuOiAndGl0bGUnIHwgJ3BsYXlpbmcnKTogR2FtZVN0YXRlIHtcbiAgICBjb25zdCBxID0gZm9ybWF0UXVhcnRlckxhYmVsKDApO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW4sXG4gICAgICBxdWFydGVySW5kZXg6IDAsXG4gICAgICB5ZWFyOiBxLnllYXIsXG4gICAgICBxdWFydGVyOiBxLnF1YXJ0ZXIsXG4gICAgICBxdWFydGVyTGFiZWw6IHEubGFiZWwsXG4gICAgICB3YXJEZWJ0OiA0Mi4wLFxuICAgICAgdHJlYXN1cnk6IDMuNSxcbiAgICAgIGZyb250aWVyVW5yZXN0OiAxOCxcbiAgICAgIGdyaWRsb2NrOiAxNixcbiAgICAgIGFjdGlvbnNMZWZ0OiAyLFxuICAgICAgbWF4QWN0aW9uczogMixcbiAgICAgIGJvbnVzTmV4dFF1YXJ0ZXJBY3Rpb25zOiAwLFxuICAgICAgcmVxdWlzaXRpb25TZW50VGhpc1F1YXJ0ZXI6IGZhbHNlLFxuICAgICAgYmlsbFZvdGVkVGhpc1F1YXJ0ZXI6IGZhbHNlLFxuICAgICAgZGVidE1vcmF0b3JpdW1BY3RpdmU6IGZhbHNlLFxuICAgICAgc2VsZWN0ZWRTdGF0ZUlkOiAnTlknLFxuICAgICAgYWN0aXZlRXZlbnQ6IFFVQVJURVJfRVZFTlRTWzBdLFxuICAgICAgbGFzdE91dGNvbWVCYW5uZXI6XG4gICAgICAgICdTZWxlY3QgYW55IHN0YXRlIHNlYWwgb24gdGhlIGxlZnQgb3IgcmlnaHQsIHNlbmQgYSBWb2x1bnRhcnkgUmVxdWlzaXRpb24sIG9yIHByb3Bvc2UgYSA5LW9mLTEzIE5hdGlvbmFsIEJpbGwuJyxcbiAgICAgIHN0YXRlczogY3JlYXRlSW5pdGlhbFN0YXRlcygpLFxuICAgICAgZG9zc2llcjogW10sXG4gICAgICBiaWxsc1Bhc3NlZDogMCxcbiAgICAgIGJpbGxzRmFpbGVkOiAwLFxuICAgICAgcmVxdWlzaXRpb25zSWdub3JlZDogMCxcbiAgICAgIHRhcmlmZnNSZXNvbHZlZDogMCxcbiAgICAgIGVuZGluZ1JlYXNvbjogJycsXG4gICAgICBzY29yZTogMCxcbiAgICAgIGxpdmVzOiAzLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHF1YXJ0ZXI6IDEsXG4gICAgICAgIGFjdGlvbnNMZWZ0OiAyLFxuICAgICAgICBzZWxlY3RlZFN0YXRlOiAnTlknLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLmRvc3NpZXJDb3VudGVyID0gMDtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5idWlsZEluaXRpYWxTdGF0ZSgncGxheWluZycpO1xuICAgIGdhbWVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdnYXZlbCcpO1xuICAgIHRoaXMuZW1pdENoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdFN0YXRlKGlkOiBTdGF0ZUlkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5zZWxlY3RlZFN0YXRlSWQgPT09IGlkKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZFN0YXRlSWQgPSBpZDtcbiAgICB0aGlzLnN0YXRlLnBsYXllci5zZWxlY3RlZFN0YXRlID0gaWQ7XG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ3BhcGVyJyk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwcml2YXRlIGdldFN0YXRlKGlkOiBTdGF0ZUlkKTogU3RhdGVEYXRhIHtcbiAgICByZXR1cm4gdGhpcy5zdGF0ZS5zdGF0ZXMuZmluZCgocykgPT4gcy5pZCA9PT0gaWQpID8/IHRoaXMuc3RhdGUuc3RhdGVzWzBdO1xuICB9XG5cbiAgcHJpdmF0ZSBsb2dGYWlsdXJlKHdlYWtuZXNzVHlwZTogV2Vha25lc3NUeXBlLCBkZXRhaWw6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IG1ldGEgPSBXRUFLTkVTU19NRVRBREFUQVt3ZWFrbmVzc1R5cGVdO1xuICAgIGNvbnN0IGVudHJ5OiBEb3NzaWVyRW50cnkgPSB7XG4gICAgICBpZDogYGRfJHsrK3RoaXMuZG9zc2llckNvdW50ZXJ9YCxcbiAgICAgIHF1YXJ0ZXJMYWJlbDogdGhpcy5zdGF0ZS5xdWFydGVyTGFiZWwsXG4gICAgICB3ZWFrbmVzc1R5cGUsXG4gICAgICB0aXRsZTogbWV0YS5oZWFkaW5nLFxuICAgICAgZGV0YWlsLFxuICAgICAgcGhpbGFkZWxwaGlhTGluazogbWV0YS5waGlsYWRlbHBoaWFMaW5rLFxuICAgIH07XG4gICAgdGhpcy5zdGF0ZS5kb3NzaWVyLnVuc2hpZnQoZW50cnkpO1xuICAgIHRoaXMuZXZlbnRzLmVtaXQoJ2Z4RG9zc2llckxvZ2dlZCcsIHsgZW50cnkgfSk7XG4gIH1cblxuICBwdWJsaWMgc2VuZFJlcXVpc2l0aW9uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucmVxdWlzaXRpb25TZW50VGhpc1F1YXJ0ZXIpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnJlcXVpc2l0aW9uU2VudFRoaXNRdWFydGVyID0gdHJ1ZTtcblxuICAgIGxldCBzcGVjaWVDb3VudCA9IDA7XG4gICAgbGV0IHBhcGVyQ291bnQgPSAwO1xuICAgIGxldCByZWZ1c2VkQ291bnQgPSAwO1xuICAgIGxldCByYWlzZWQgPSAwO1xuICAgIGNvbnN0IHJlZnVzZXJzOiBTdGF0ZUlkW10gPSBbXTtcbiAgICBjb25zdCBwYXBlclBheWVyczogU3RhdGVJZFtdID0gW107XG5cbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGUuc3RhdGVzKSB7XG4gICAgICBjb25zdCBlZmZlY3RpdmVDb21wbGlhbmNlID0gc3QuY29tcGxpYW5jZSAtIChzdC50YXJpZmZSaXZhbCA/IDcgOiAwKTtcbiAgICAgIGlmIChzdC5zaGFtZWQpIHtcbiAgICAgICAgLy8gUHVibGljIHNoYW1pbmcgZm9yY2VzIGEgcmVsdWN0YW50IHBhcnRpYWwgc3BlY2llIHBheW1lbnRcbiAgICAgICAgc3QubGFzdENvbnRyaWJ1dGlvbiA9ICdzcGVjaWUnO1xuICAgICAgICBzdC5zaGFtZWQgPSBmYWxzZTtcbiAgICAgICAgc3BlY2llQ291bnQrKztcbiAgICAgICAgcmFpc2VkICs9IDAuNjU7XG4gICAgICB9IGVsc2UgaWYgKGVmZmVjdGl2ZUNvbXBsaWFuY2UgPj0gNjIgJiYgc3QuY3VycmVuY3lUeXBlICE9PSAncGFwZXInKSB7XG4gICAgICAgIHN0Lmxhc3RDb250cmlidXRpb24gPSAnc3BlY2llJztcbiAgICAgICAgc3BlY2llQ291bnQrKztcbiAgICAgICAgcmFpc2VkICs9IDAuOTtcbiAgICAgIH0gZWxzZSBpZiAoZWZmZWN0aXZlQ29tcGxpYW5jZSA+PSAzOCkge1xuICAgICAgICBzdC5sYXN0Q29udHJpYnV0aW9uID0gJ3BhcGVyJztcbiAgICAgICAgcGFwZXJDb3VudCsrO1xuICAgICAgICBwYXBlclBheWVycy5wdXNoKHN0LmlkKTtcbiAgICAgICAgcmFpc2VkICs9IDAuMjU7IC8vIERlcHJlY2lhdGVkIHBhcGVyIHNjcmlwIHdvcnRoIGEgcXVhcnRlciBvZiBmYWNlIHZhbHVlXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzdC5sYXN0Q29udHJpYnV0aW9uID0gJ3JlZnVzZWQnO1xuICAgICAgICByZWZ1c2VkQ291bnQrKztcbiAgICAgICAgcmVmdXNlcnMucHVzaChzdC5pZCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSA9IHJvdW5kMSh0aGlzLnN0YXRlLnRyZWFzdXJ5ICsgcmFpc2VkKTtcbiAgICB0aGlzLnN0YXRlLnJlcXVpc2l0aW9uc0lnbm9yZWQgKz0gcmVmdXNlZENvdW50O1xuXG4gICAgaWYgKHJlZnVzZWRDb3VudCA+IDApIHtcbiAgICAgIHRoaXMuc3RhdGUuZ3JpZGxvY2sgPSBjbGFtcCh0aGlzLnN0YXRlLmdyaWRsb2NrICsgcmVmdXNlZENvdW50ICogMywgMCwgMTAwKTtcbiAgICAgIHRoaXMubG9nRmFpbHVyZShcbiAgICAgICAgJ1pFUk9fVEFYSU5HX1BPV0VSJyxcbiAgICAgICAgYCR7cmVmdXNlZENvdW50fSBzdGF0ZShzKSAoJHtyZWZ1c2Vycy5qb2luKCcsICcpfSkgaWdub3JlZCBDb25ncmVzc1x1MjAxOXMgdm9sdW50YXJ5IHJlcXVpc2l0aW9uLiBPbmx5ICQke3JvdW5kMShyYWlzZWQpfU0gcmFpc2VkLmBcbiAgICAgICk7XG4gICAgfVxuXG4gICAgaWYgKHBhcGVyQ291bnQgPj0gNCkge1xuICAgICAgdGhpcy5zdGF0ZS5ncmlkbG9jayA9IGNsYW1wKHRoaXMuc3RhdGUuZ3JpZGxvY2sgKyA1LCAwLCAxMDApO1xuICAgICAgdGhpcy5sb2dGYWlsdXJlKFxuICAgICAgICAnUklWQUxfQ1VSUkVOQ0lFUycsXG4gICAgICAgIGAke3BhcGVyQ291bnR9IHN0YXRlcyAoJHtwYXBlclBheWVycy5zbGljZSgwLCA0KS5qb2luKCcsICcpfVx1MjAyNikgcmVtaXR0ZWQgZGVwcmVjaWF0ZWQgc3RhdGUgcGFwZXIgc2NyaXAgaW5zdGVhZCBvZiBnb2xkIHNwZWNpZS5gXG4gICAgICApO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUubGFzdE91dGNvbWVCYW5uZXIgPSBgUmVxdWlzaXRpb24gUmV0dXJuczogJHtzcGVjaWVDb3VudH0gcGFpZCBTcGVjaWUsICR7cGFwZXJDb3VudH0gc2VudCBEZXByZWNpYXRlZCBTY3JpcCwgJHtyZWZ1c2VkQ291bnR9IElnbm9yZWQgKCskJHtyb3VuZDEocmFpc2VkKX1NIFRyZWFzdXJ5KS5gO1xuICAgIGdhbWVBdWRpby5wbGF5U2Z4KHJlZnVzZWRDb3VudCA+PSAzID8gJ2RydW0nIDogJ2NsaW5rJyk7XG4gICAgdGhpcy5ldmVudHMuZW1pdCgnZnhSZXF1aXNpdGlvbicsIHsgc3BlY2llQ291bnQsIHBhcGVyQ291bnQsIHJlZnVzZWRDb3VudCB9KTtcbiAgICB0aGlzLmNoZWNrQ29sbGFwc2UoKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBwYXlXYXJEZWJ0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUudHJlYXN1cnkgPCAxLjAgfHwgdGhpcy5zdGF0ZS53YXJEZWJ0IDw9IDApIHJldHVybjtcblxuICAgIGNvbnN0IHBheW1lbnQgPSByb3VuZDEoTWF0aC5taW4odGhpcy5zdGF0ZS50cmVhc3VyeSwgdGhpcy5zdGF0ZS53YXJEZWJ0LCA2LjApKTtcbiAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5ID0gcm91bmQxKHRoaXMuc3RhdGUudHJlYXN1cnkgLSBwYXltZW50KTtcbiAgICB0aGlzLnN0YXRlLndhckRlYnQgPSByb3VuZDEoTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS53YXJEZWJ0IC0gcGF5bWVudCkpO1xuICAgIHRoaXMuc3RhdGUuZ3JpZGxvY2sgPSBjbGFtcCh0aGlzLnN0YXRlLmdyaWRsb2NrIC0gNSwgMCwgMTAwKTtcbiAgICB0aGlzLnN0YXRlLmZyb250aWVyVW5yZXN0ID0gY2xhbXAodGhpcy5zdGF0ZS5mcm9udGllclVucmVzdCAtIDQsIDAsIDEwMCk7XG5cbiAgICB0aGlzLnN0YXRlLmxhc3RPdXRjb21lQmFubmVyID0gYFBhaWQgJCR7cGF5bWVudC50b0ZpeGVkKDEpfU0gaW4gaGFyZCBzcGVjaWUgdG8gd2FyIGNyZWRpdG9ycy4gV2FyIERlYnQgcmVkdWNlZCB0byAkJHt0aGlzLnN0YXRlLndhckRlYnQudG9GaXhlZCgxKX1NLmA7XG4gICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2NsaW5rJyk7XG4gICAgdGhpcy5ldmVudHMuZW1pdCgnZnhBY3Rpb24nLCB7IGFjdGlvbklkOiAnZGVidF9tb3JhdG9yaXVtJywgcG9zaXRpdmU6IHRydWUgfSk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgcHJvcG9zZUJpbGwoYmlsbElkOiBCaWxsSWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmJpbGxWb3RlZFRoaXNRdWFydGVyKSByZXR1cm47XG4gICAgY29uc3QgYmlsbCA9IE5BVElPTkFMX0JJTExTLmZpbmQoKGIpID0+IGIuaWQgPT09IGJpbGxJZCk7XG4gICAgaWYgKCFiaWxsKSByZXR1cm47XG5cbiAgICB0aGlzLnN0YXRlLmJpbGxWb3RlZFRoaXNRdWFydGVyID0gdHJ1ZTtcbiAgICBsZXQgYXllcyA9IDA7XG4gICAgY29uc3QgbmF5czogU3RhdGVJZFtdID0gW107XG5cbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGUuc3RhdGVzKSB7XG4gICAgICBjb25zdCBzY29yZSA9IHN0LmNvbXBsaWFuY2UgKyBzdC5iaWxsQmlhc1tiaWxsSWRdIC0gKHN0LnRhcmlmZlJpdmFsID8gNiA6IDApO1xuICAgICAgaWYgKHNjb3JlID49IDU0KSB7XG4gICAgICAgIHN0Lmxhc3RWb3RlID0gJ2F5ZSc7XG4gICAgICAgIGF5ZXMrKztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHN0Lmxhc3RWb3RlID0gJ25heSc7XG4gICAgICAgIG5heXMucHVzaChzdC5pZCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgcGFzc2VkID0gYXllcyA+PSA5O1xuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIHRoaXMuc3RhdGUuYmlsbHNQYXNzZWQrKztcbiAgICAgIGlmIChiaWxsSWQgPT09ICdpbXBvc3QnKSB7XG4gICAgICAgIHRoaXMuc3RhdGUudHJlYXN1cnkgPSByb3VuZDEodGhpcy5zdGF0ZS50cmVhc3VyeSArIDYuMCk7XG4gICAgICAgIHRoaXMuc3RhdGUuZ3JpZGxvY2sgPSBjbGFtcCh0aGlzLnN0YXRlLmdyaWRsb2NrIC0gMTAsIDAsIDEwMCk7XG4gICAgICB9IGVsc2UgaWYgKGJpbGxJZCA9PT0gJ2RlYnRfcGxhbicpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS53YXJEZWJ0ID0gcm91bmQxKE1hdGgubWF4KDAsIHRoaXMuc3RhdGUud2FyRGVidCAtIDguMCkpO1xuICAgICAgICB0aGlzLnN0YXRlLmZyb250aWVyVW5yZXN0ID0gY2xhbXAodGhpcy5zdGF0ZS5mcm9udGllclVucmVzdCAtIDEwLCAwLCAxMDApO1xuICAgICAgfSBlbHNlIGlmIChiaWxsSWQgPT09ICdtaWxpdGlhX2FjdCcpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5mcm9udGllclVucmVzdCA9IGNsYW1wKHRoaXMuc3RhdGUuZnJvbnRpZXJVbnJlc3QgLSAyMiwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5ncmlkbG9jayA9IGNsYW1wKHRoaXMuc3RhdGUuZ3JpZGxvY2sgLSA2LCAwLCAxMDApO1xuICAgICAgfSBlbHNlIGlmIChiaWxsSWQgPT09ICdjdXJyZW5jeV9hY3QnKSB7XG4gICAgICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zdGF0ZS5zdGF0ZXMpIHtcbiAgICAgICAgICBzdC5jb21wbGlhbmNlID0gY2xhbXAoc3QuY29tcGxpYW5jZSArIDgsIDAsIDEwMCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zdGF0ZS5ncmlkbG9jayA9IGNsYW1wKHRoaXMuc3RhdGUuZ3JpZGxvY2sgLSAxMiwgMCwgMTAwKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3RhdGUubGFzdE91dGNvbWVCYW5uZXIgPSBgUEFTU0VEICgke2F5ZXN9LzEzIEF5ZSk6ICR7YmlsbC50aXRsZX0gY2xlYXJlZCB0aGUgOS1zdGF0ZSBzdXBlcm1ham9yaXR5IWA7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnZ2F2ZWwnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5iaWxsc0ZhaWxlZCsrO1xuICAgICAgdGhpcy5zdGF0ZS5ncmlkbG9jayA9IGNsYW1wKHRoaXMuc3RhdGUuZ3JpZGxvY2sgKyAxMiwgMCwgMTAwKTtcbiAgICAgIHRoaXMubG9nRmFpbHVyZShcbiAgICAgICAgJ1NVUEVSTUFKT1JJVFlfR1JJRExPQ0snLFxuICAgICAgICBgXCIke2JpbGwudGl0bGV9XCIgZmFpbGVkICR7YXllc31cdTIwMTMkezEzIC0gYXllc30gKDkgb2YgMTMgcmVxdWlyZWQpLiBCbG9ja2VkIGJ5ICR7bmF5cy5qb2luKCcsICcpfS5gXG4gICAgICApO1xuICAgICAgdGhpcy5zdGF0ZS5sYXN0T3V0Y29tZUJhbm5lciA9IGBHUklETE9DSyAoJHtheWVzfS8xMyBBeWUpOiAke2JpbGwudGl0bGV9IGZhaWxlZCB0byByZWFjaCA5IHN0YXRlcyEgTG9nZ2VkIHRvIFJlZm9ybSBEb3NzaWVyLmA7XG4gICAgICBnYW1lQXVkaW8ucGxheVNmeCgnc2VhbCcpO1xuICAgIH1cblxuICAgIHRoaXMuZXZlbnRzLmVtaXQoJ2Z4QmlsbFZvdGUnLCB7IHBhc3NlZCwgYXllcywgYmlsbFRpdGxlOiBiaWxsLnNob3J0VGl0bGUgfSk7XG4gICAgdGhpcy5jaGVja0NvbGxhcHNlKCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgcGVyZm9ybUFjdGlvbihhY3Rpb25JZDogVGFjdGljYWxBY3Rpb25JZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aW9uc0xlZnQgPD0gMCkgcmV0dXJuO1xuXG4gICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5nZXRTdGF0ZSh0aGlzLnN0YXRlLnNlbGVjdGVkU3RhdGVJZCk7XG4gICAgdGhpcy5zdGF0ZS5hY3Rpb25zTGVmdC0tO1xuICAgIGxldCBwb3NpdGl2ZSA9IHRydWU7XG5cbiAgICBzd2l0Y2ggKGFjdGlvbklkKSB7XG4gICAgICBjYXNlICdtb3JhbF9hcHBlYWwnOiB7XG4gICAgICAgIHRhcmdldC5jb21wbGlhbmNlID0gY2xhbXAodGFyZ2V0LmNvbXBsaWFuY2UgKyAxOCwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5ncmlkbG9jayA9IGNsYW1wKHRoaXMuc3RhdGUuZ3JpZGxvY2sgLSAzLCAwLCAxMDApO1xuICAgICAgICB0aGlzLnN0YXRlLmxhc3RPdXRjb21lQmFubmVyID0gYE1vcmFsIEFwcGVhbCBzZW50IHRvICR7dGFyZ2V0Lm5hbWV9OiBjb21wbGlhbmNlIHJvc2UgdG8gJHt0YXJnZXQuY29tcGxpYW5jZX0lLmA7XG4gICAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdxdWlsbCcpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ3B1YmxpY19zaGFtaW5nJzoge1xuICAgICAgICB0YXJnZXQuc2hhbWVkID0gdHJ1ZTtcbiAgICAgICAgdGFyZ2V0LmNvbXBsaWFuY2UgPSBjbGFtcCh0YXJnZXQuY29tcGxpYW5jZSAtIDEyLCAwLCAxMDApO1xuICAgICAgICB0aGlzLnN0YXRlLmZyb250aWVyVW5yZXN0ID0gY2xhbXAodGhpcy5zdGF0ZS5mcm9udGllclVucmVzdCArIDUsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuc3RhdGUubGFzdE91dGNvbWVCYW5uZXIgPSBgUHVibGljbHkgc2hhbWVkICR7dGFyZ2V0Lm5hbWV9IGluIGdhemV0dGVzOiBmb3JjZWQgcGFydGlhbCBzcGVjaWUgbmV4dCByZXF1aXNpdGlvbiwgYnV0IGNvbXBsaWFuY2UgZmVsbC5gO1xuICAgICAgICBnYW1lQXVkaW8ucGxheVNmeCgnc2VhbCcpO1xuICAgICAgICBwb3NpdGl2ZSA9IGZhbHNlO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2NvbXByb21pc2Vfc3VtbWl0Jzoge1xuICAgICAgICAvLyBNZWRpYXRlIHNlbGVjdGVkIHN0YXRlJ3MgdGFyaWZmIHJpdmFsLCBvciBhbnkgYWN0aXZlIHRhcmlmZiB3YXJcbiAgICAgICAgbGV0IHBhaXJBOiBTdGF0ZURhdGEgfCB1bmRlZmluZWQgPSB0YXJnZXQudGFyaWZmUml2YWwgPyB0YXJnZXQgOiB1bmRlZmluZWQ7XG4gICAgICAgIGlmICghcGFpckEpIHtcbiAgICAgICAgICBwYWlyQSA9IHRoaXMuc3RhdGUuc3RhdGVzLmZpbmQoKHMpID0+IHMudGFyaWZmUml2YWwgIT09IG51bGwpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwYWlyQSAmJiBwYWlyQS50YXJpZmZSaXZhbCkge1xuICAgICAgICAgIGNvbnN0IHBhaXJCID0gdGhpcy5nZXRTdGF0ZShwYWlyQS50YXJpZmZSaXZhbCk7XG4gICAgICAgICAgcGFpckEudGFyaWZmUml2YWwgPSBudWxsO1xuICAgICAgICAgIGlmIChwYWlyQi50YXJpZmZSaXZhbCA9PT0gcGFpckEuaWQpIHtcbiAgICAgICAgICAgIHBhaXJCLnRhcmlmZlJpdmFsID0gbnVsbDtcbiAgICAgICAgICB9XG4gICAgICAgICAgcGFpckEuY29tcGxpYW5jZSA9IGNsYW1wKHBhaXJBLmNvbXBsaWFuY2UgKyAxMCwgMCwgMTAwKTtcbiAgICAgICAgICBwYWlyQi5jb21wbGlhbmNlID0gY2xhbXAocGFpckIuY29tcGxpYW5jZSArIDEwLCAwLCAxMDApO1xuICAgICAgICAgIHRoaXMuc3RhdGUuZ3JpZGxvY2sgPSBjbGFtcCh0aGlzLnN0YXRlLmdyaWRsb2NrIC0gOCwgMCwgMTAwKTtcbiAgICAgICAgICB0aGlzLnN0YXRlLnRhcmlmZnNSZXNvbHZlZCsrO1xuICAgICAgICAgIHRoaXMuc3RhdGUubGFzdE91dGNvbWVCYW5uZXIgPSBgQ29tcHJvbWlzZSBTdW1taXQgZWFzZWQgdGhlICR7cGFpckEubmFtZX1cdTIwMTMke3BhaXJCLm5hbWV9IGJvcmRlciB0YXJpZmYgZGlzcHV0ZSEgKC04IEdyaWRsb2NrKWA7XG4gICAgICAgICAgZ2FtZUF1ZGlvLnBsYXlTZngoJ2dhdmVsJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gR2VuZXJhbCBnb29kd2lsbCBzdW1taXRcbiAgICAgICAgICB0YXJnZXQuY29tcGxpYW5jZSA9IGNsYW1wKHRhcmdldC5jb21wbGlhbmNlICsgMTAsIDAsIDEwMCk7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5ncmlkbG9jayA9IGNsYW1wKHRoaXMuc3RhdGUuZ3JpZGxvY2sgLSA1LCAwLCAxMDApO1xuICAgICAgICAgIHRoaXMuc3RhdGUubGFzdE91dGNvbWVCYW5uZXIgPSBgSW50ZXJzdGF0ZSBTdW1taXQgYm9vc3RlZCBnb29kd2lsbCB3aXRoICR7dGFyZ2V0Lm5hbWV9ICgrMTAlIGNvbXBsaWFuY2UsIC01IEdyaWRsb2NrKS5gO1xuICAgICAgICAgIGdhbWVBdWRpby5wbGF5U2Z4KCdxdWlsbCcpO1xuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnZGVidF9tb3JhdG9yaXVtJzoge1xuICAgICAgICB0aGlzLnN0YXRlLmRlYnRNb3JhdG9yaXVtQWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5zdGF0ZS5mcm9udGllclVucmVzdCA9IGNsYW1wKHRoaXMuc3RhdGUuZnJvbnRpZXJVbnJlc3QgLSAxNCwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5ncmlkbG9jayA9IGNsYW1wKHRoaXMuc3RhdGUuZ3JpZGxvY2sgKyA4LCAwLCAxMDApO1xuICAgICAgICB0aGlzLnN0YXRlLmxhc3RPdXRjb21lQmFubmVyID0gYERlY2xhcmVkIHRlbXBvcmFyeSBEZWJ0IE1vcmF0b3JpdW06IFdhciBEZWJ0IGludGVyZXN0IHBhdXNlZCAmIEZyb250aWVyIFVucmVzdCAtMTQsIGJ1dCBHcmlkbG9jayArOC5gO1xuICAgICAgICBnYW1lQXVkaW8ucGxheVNmeCgncGFwZXInKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdlbWVyZ2VuY3lfbWlsaXRpYSc6IHtcbiAgICAgICAgY29uc3Qgd2lsbGluZyA9IHRoaXMuc3RhdGUuc3RhdGVzLmZpbHRlcigocykgPT4gcy5jb21wbGlhbmNlID49IDUyKS5sZW5ndGg7XG4gICAgICAgIGlmICh3aWxsaW5nID49IDcpIHtcbiAgICAgICAgICB0aGlzLnN0YXRlLmZyb250aWVyVW5yZXN0ID0gY2xhbXAodGhpcy5zdGF0ZS5mcm9udGllclVucmVzdCAtIDE4LCAwLCAxMDApO1xuICAgICAgICAgIHRoaXMuc3RhdGUubGFzdE91dGNvbWVCYW5uZXIgPSBgJHt3aWxsaW5nfSBzdGF0ZXMgdm9sdW50ZWVyZWQgbWlsaXRpYSBkZXRhY2htZW50cyEgRnJvbnRpZXIgVW5yZXN0IHJlZHVjZWQgYnkgMTguYDtcbiAgICAgICAgICBnYW1lQXVkaW8ucGxheVNmeCgnZHJ1bScpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc3RhdGUuZnJvbnRpZXJVbnJlc3QgPSBjbGFtcCh0aGlzLnN0YXRlLmZyb250aWVyVW5yZXN0IC0gNiwgMCwgMTAwKTtcbiAgICAgICAgICB0aGlzLnN0YXRlLmdyaWRsb2NrID0gY2xhbXAodGhpcy5zdGF0ZS5ncmlkbG9jayArIDgsIDAsIDEwMCk7XG4gICAgICAgICAgdGhpcy5sb2dGYWlsdXJlKFxuICAgICAgICAgICAgJ05PX1NUQU5ESU5HX0FSTVknLFxuICAgICAgICAgICAgYE9ubHkgJHt3aWxsaW5nfSBzdGF0ZXMgYW5zd2VyZWQgdGhlIEVtZXJnZW5jeSBNaWxpdGlhIFJlcXVlc3QuIENvbmdyZXNzIGxhY2tzIGEgc3RhbmRpbmcgYXJteSB0byBzdXBwcmVzcyBmcm9udGllciB1bnJlc3QuYFxuICAgICAgICAgICk7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5sYXN0T3V0Y29tZUJhbm5lciA9IGBPbmx5ICR7d2lsbGluZ30gc3RhdGVzIHNlbnQgbWlsaXRpYSEgVW5yZXN0IGJhcmVseSBzbG93ZWQgKC02KSBhbmQgd2Vha25lc3MgbG9nZ2VkIHRvIERvc3NpZXIuYDtcbiAgICAgICAgICBnYW1lQXVkaW8ucGxheVNmeCgnZHJ1bScpO1xuICAgICAgICAgIHBvc2l0aXZlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdzdGFsbF9hZGpvdXJuJzoge1xuICAgICAgICB0aGlzLnN0YXRlLmJvbnVzTmV4dFF1YXJ0ZXJBY3Rpb25zID0gTWF0aC5taW4oMiwgdGhpcy5zdGF0ZS5ib251c05leHRRdWFydGVyQWN0aW9ucyArIDEpO1xuICAgICAgICB0aGlzLnN0YXRlLmdyaWRsb2NrID0gY2xhbXAodGhpcy5zdGF0ZS5ncmlkbG9jayArIDcsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuc3RhdGUubGFzdE91dGNvbWVCYW5uZXIgPSBgU3RhbGxlZCBkZWJhdGUgdG8gYnV5IHRpbWU6ICsxIFRhY3RpY2FsIEFjdGlvbiBuZXh0IHF1YXJ0ZXIsIGJ1dCBHcmlkbG9jayArNy5gO1xuICAgICAgICBnYW1lQXVkaW8ucGxheVNmeCgncGFwZXInKTtcbiAgICAgICAgcG9zaXRpdmUgPSBmYWxzZTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5wbGF5ZXIuYWN0aW9uc0xlZnQgPSB0aGlzLnN0YXRlLmFjdGlvbnNMZWZ0O1xuICAgIHRoaXMuZXZlbnRzLmVtaXQoJ2Z4QWN0aW9uJywgeyBhY3Rpb25JZCwgcG9zaXRpdmUgfSk7XG4gICAgdGhpcy5jaGVja0NvbGxhcHNlKCk7XG4gICAgdGhpcy5lbWl0Q2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVF1YXJ0ZXIoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIC8vIDEuIEFwcGx5IHF1YXJ0ZXJseSBXYXIgRGVidCBpbnRlcmVzdCB1bmxlc3MgbW9yYXRvcml1bSBhY3RpdmVcbiAgICBpZiAoIXRoaXMuc3RhdGUuZGVidE1vcmF0b3JpdW1BY3RpdmUgJiYgdGhpcy5zdGF0ZS53YXJEZWJ0ID4gMCkge1xuICAgICAgdGhpcy5zdGF0ZS53YXJEZWJ0ID0gcm91bmQxKHRoaXMuc3RhdGUud2FyRGVidCArIDIuNCk7XG4gICAgfVxuXG4gICAgLy8gMi4gQWN0aXZlIGludGVyc3RhdGUgdGFyaWZmIHdhcnMgY2F1c2UgcmV0YWxpYXRpb24gJiBzbXVnZ2xpbmcgbG9vcHNcbiAgICBjb25zdCB0YXJpZmZTdGF0ZXMgPSB0aGlzLnN0YXRlLnN0YXRlcy5maWx0ZXIoKHMpID0+IHMudGFyaWZmUml2YWwgIT09IG51bGwpO1xuICAgIGlmICh0YXJpZmZTdGF0ZXMubGVuZ3RoID49IDIpIHtcbiAgICAgIHRoaXMuc3RhdGUuZ3JpZGxvY2sgPSBjbGFtcCh0aGlzLnN0YXRlLmdyaWRsb2NrICsgNiwgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUuZnJvbnRpZXJVbnJlc3QgPSBjbGFtcCh0aGlzLnN0YXRlLmZyb250aWVyVW5yZXN0ICsgNCwgMCwgMTAwKTtcbiAgICAgIHRoaXMubG9nRmFpbHVyZShcbiAgICAgICAgJ0lOVEVSU1RBVEVfVEFSSUZGUycsXG4gICAgICAgIGBCb3JkZXIgdGFyaWZmIHJldGFsaWF0aW9uICYgc211Z2dsaW5nIHBlcnNpc3RlZCBhbW9uZyAke3RhcmlmZlN0YXRlcy5tYXAoKHMpID0+IHMuaWQpLmpvaW4oJywgJyl9LCBkcmFpbmluZyB0cmFkZS5gXG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIDMuIENoZWNrIGlmIGZpbmFsIHF1YXJ0ZXIgZmluaXNoZWQgLT4gUGhpbGFkZWxwaGlhIENvbnZlbnRpb24gMTc4NyFcbiAgICBpZiAodGhpcy5zdGF0ZS5xdWFydGVySW5kZXggPj0gVE9UQUxfUVVBUlRFUlMgLSAxKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgICdQaGlsYWRlbHBoaWEgQ29udmVudGlvbiBDb252ZW5lZCAoMTc4Nyk6IFlvdSBoZWxkIHRoZSBDb25mZWRlcmF0aW9uIHRvZ2V0aGVyIHVudGlsIE1heSAxNzg3LCBwcm92aW5nIHdoeSBhIHN0cm9uZ2VyIENvbnN0aXR1dGlvbiB3YXMgdXJnZW50bHkgbmVlZGVkLidcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gNC4gQWR2YW5jZSB0byBuZXh0IHF1YXJ0ZXJcbiAgICB0aGlzLnN0YXRlLnF1YXJ0ZXJJbmRleCsrO1xuICAgIGNvbnN0IHEgPSBmb3JtYXRRdWFydGVyTGFiZWwodGhpcy5zdGF0ZS5xdWFydGVySW5kZXgpO1xuICAgIHRoaXMuc3RhdGUueWVhciA9IHEueWVhcjtcbiAgICB0aGlzLnN0YXRlLnF1YXJ0ZXIgPSBxLnF1YXJ0ZXI7XG4gICAgdGhpcy5zdGF0ZS5xdWFydGVyTGFiZWwgPSBxLmxhYmVsO1xuICAgIHRoaXMuc3RhdGUucGxheWVyLnF1YXJ0ZXIgPSB0aGlzLnN0YXRlLnF1YXJ0ZXJJbmRleCArIDE7XG5cbiAgICB0aGlzLnN0YXRlLmFjdGlvbnNMZWZ0ID0gdGhpcy5zdGF0ZS5tYXhBY3Rpb25zICsgdGhpcy5zdGF0ZS5ib251c05leHRRdWFydGVyQWN0aW9ucztcbiAgICB0aGlzLnN0YXRlLmJvbnVzTmV4dFF1YXJ0ZXJBY3Rpb25zID0gMDtcbiAgICB0aGlzLnN0YXRlLnBsYXllci5hY3Rpb25zTGVmdCA9IHRoaXMuc3RhdGUuYWN0aW9uc0xlZnQ7XG4gICAgdGhpcy5zdGF0ZS5yZXF1aXNpdGlvblNlbnRUaGlzUXVhcnRlciA9IGZhbHNlO1xuICAgIHRoaXMuc3RhdGUuYmlsbFZvdGVkVGhpc1F1YXJ0ZXIgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRlLmRlYnRNb3JhdG9yaXVtQWN0aXZlID0gZmFsc2U7XG5cbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhdGUuc3RhdGVzKSB7XG4gICAgICBzdC5sYXN0Q29udHJpYnV0aW9uID0gJ25vbmUnO1xuICAgICAgc3QubGFzdFZvdGUgPSAnbm9uZSc7XG4gICAgfVxuXG4gICAgLy8gNS4gVHJpZ2dlciBzY3JpcHRlZCBoaXN0b3JpY2FsIGV2ZW50IGZvciB0aGUgbmV3IHF1YXJ0ZXJcbiAgICBjb25zdCBldiA9IFFVQVJURVJfRVZFTlRTW3RoaXMuc3RhdGUucXVhcnRlckluZGV4XTtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50ID0gZXY7XG4gICAgbGV0IHVucmVzdFNwaWtlID0gZmFsc2U7XG5cbiAgICBzd2l0Y2ggKHRoaXMuc3RhdGUucXVhcnRlckluZGV4KSB7XG4gICAgICBjYXNlIDE6IHtcbiAgICAgICAgLy8gTlkgUG9ydCBUYXJpZmYgUmV0YWxpYXRpb25cbiAgICAgICAgdGhpcy5nZXRTdGF0ZSgnTlknKS50YXJpZmZSaXZhbCA9ICdOSic7XG4gICAgICAgIHRoaXMuZ2V0U3RhdGUoJ05KJykudGFyaWZmUml2YWwgPSAnTlknO1xuICAgICAgICB0aGlzLmdldFN0YXRlKCdDVCcpLnRhcmlmZlJpdmFsID0gJ05ZJztcbiAgICAgICAgdGhpcy5nZXRTdGF0ZSgnTkonKS5jb21wbGlhbmNlID0gY2xhbXAodGhpcy5nZXRTdGF0ZSgnTkonKS5jb21wbGlhbmNlIC0gOCwgMCwgMTAwKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlIDI6IHtcbiAgICAgICAgLy8gUkkgUGFwZXIgUHJlc3NcbiAgICAgICAgdGhpcy5nZXRTdGF0ZSgnUkknKS5jb21wbGlhbmNlID0gY2xhbXAodGhpcy5nZXRTdGF0ZSgnUkknKS5jb21wbGlhbmNlIC0gMTAsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuc3RhdGUuZ3JpZGxvY2sgPSBjbGFtcCh0aGlzLnN0YXRlLmdyaWRsb2NrICsgNiwgMCwgMTAwKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlIDM6IHtcbiAgICAgICAgLy8gUG90b21hYyBUcmFkZSBTdGFuZG9mZlxuICAgICAgICB0aGlzLmdldFN0YXRlKCdNRCcpLnRhcmlmZlJpdmFsID0gJ1ZBJztcbiAgICAgICAgdGhpcy5nZXRTdGF0ZSgnVkEnKS50YXJpZmZSaXZhbCA9ICdNRCc7XG4gICAgICAgIHRoaXMuc3RhdGUuZnJvbnRpZXJVbnJlc3QgPSBjbGFtcCh0aGlzLnN0YXRlLmZyb250aWVyVW5yZXN0ICsgOCwgMCwgMTAwKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlIDQ6IHtcbiAgICAgICAgLy8gRm9yZWlnbiBDcmVkaXRvcnMgVWx0aW1hdHVtXG4gICAgICAgIHRoaXMuc3RhdGUuZ3JpZGxvY2sgPSBjbGFtcCh0aGlzLnN0YXRlLmdyaWRsb2NrICsgNiwgMCwgMTAwKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlIDU6IHtcbiAgICAgICAgLy8gTWFzc2FjaHVzZXR0cyBUYXggU3F1ZWV6ZVxuICAgICAgICB0aGlzLnN0YXRlLmZyb250aWVyVW5yZXN0ID0gY2xhbXAodGhpcy5zdGF0ZS5mcm9udGllclVucmVzdCArIDEyLCAwLCAxMDApO1xuICAgICAgICB0aGlzLmdldFN0YXRlKCdNQScpLmNvbXBsaWFuY2UgPSBjbGFtcCh0aGlzLmdldFN0YXRlKCdNQScpLmNvbXBsaWFuY2UgLSA4LCAwLCAxMDApO1xuICAgICAgICB1bnJlc3RTcGlrZSA9IHRydWU7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSA2OiB7XG4gICAgICAgIC8vIFNoYXlzJyBSZWJlbGxpb24hXG4gICAgICAgIHRoaXMuc3RhdGUuZnJvbnRpZXJVbnJlc3QgPSBjbGFtcCh0aGlzLnN0YXRlLmZyb250aWVyVW5yZXN0ICsgMTYsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMubG9nRmFpbHVyZShcbiAgICAgICAgICAnTk9fU1RBTkRJTkdfQVJNWScsXG4gICAgICAgICAgJ1NoYXlzXHUyMDE5IFJlYmVsbGlvbiBlcnVwdGVkIGluIHdlc3Rlcm4gTWFzc2FjaHVzZXR0cy4gSW5kZWJ0ZWQgZmFybWVycyBjbG9zZWQgY291bnR5IGNvdXJ0cyB3aGlsZSBDb25ncmVzcyBoYWQgbm8gZmVkZXJhbCBhcm15IHRvIHJlc3BvbmQuJ1xuICAgICAgICApO1xuICAgICAgICB1bnJlc3RTcGlrZSA9IHRydWU7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSA3OiB7XG4gICAgICAgIC8vIEFubmFwb2xpcyBDb252ZW50aW9uIGFsYXJtXG4gICAgICAgIHRoaXMuc3RhdGUuZ3JpZGxvY2sgPSBjbGFtcCh0aGlzLnN0YXRlLmdyaWRsb2NrICsgOCwgMCwgMTAwKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlIDg6IHtcbiAgICAgICAgLy8gU3ByaW5nZmllbGQgQXJtb3J5IHN0YW5kb2ZmXG4gICAgICAgIHRoaXMuc3RhdGUuZnJvbnRpZXJVbnJlc3QgPSBjbGFtcCh0aGlzLnN0YXRlLmZyb250aWVyVW5yZXN0ICsgMTQsIDAsIDEwMCk7XG4gICAgICAgIHVucmVzdFNwaWtlID0gdHJ1ZTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlIDk6IHtcbiAgICAgICAgLy8gRmluYWwgcXVhcnRlciAxNzg3IFEyXG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3RhdGUubGFzdE91dGNvbWVCYW5uZXIgPSBgJHtldi50aXRsZX0gXHUyMDE0ICR7ZXYuZWZmZWN0U3VtbWFyeX1gO1xuICAgIGdhbWVBdWRpby5wbGF5U2Z4KHVucmVzdFNwaWtlID8gJ2RydW0nIDogJ3BhcGVyJyk7XG4gICAgdGhpcy5ldmVudHMuZW1pdCgnZnhRdWFydGVyQWR2YW5jZScsIHsgcXVhcnRlckxhYmVsOiBxLmxhYmVsLCB1bnJlc3RTcGlrZSB9KTtcbiAgICB0aGlzLmNoZWNrQ29sbGFwc2UoKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tDb2xsYXBzZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMuc3RhdGUuZnJvbnRpZXJVbnJlc3QgPj0gMTAwKSB7XG4gICAgICB0aGlzLmxvZ0ZhaWx1cmUoXG4gICAgICAgICdOT19TVEFORElOR19BUk1ZJyxcbiAgICAgICAgJ1NoYXlzXHUyMDE5IFJlYmVsbGlvbiBvdmVyd2hlbG1lZCBzdGF0ZSBtaWxpdGlhcy4gUGFuaWMgb3ZlciBhbmFyY2h5IGFjY2VsZXJhdGVkIGRlbWFuZHMgZm9yIGEgc3Ryb25nZXIgZmVkZXJhbCBDb25zdGl0dXRpb24uJ1xuICAgICAgKTtcbiAgICAgIHRoaXMuZmluaXNoR2FtZShcbiAgICAgICAgJ1NoYXlzXHUyMDE5IFJlYmVsbGlvbiBDb2xsYXBzZTogRnJvbnRpZXIgJiBkZWJ0b3IgdXByaXNpbmdzIG92ZXJ3aGVsbWVkIHRoZSBDb25mZWRlcmF0aW9uLCBwcm92aW5nIHRoZSBBcnRpY2xlcyBjb3VsZCBub3QgcHJlc2VydmUgZG9tZXN0aWMgb3JkZXIuJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5ncmlkbG9jayA+PSAxMDApIHtcbiAgICAgIHRoaXMubG9nRmFpbHVyZShcbiAgICAgICAgJ1NVUEVSTUFKT1JJVFlfR1JJRExPQ0snLFxuICAgICAgICAnVG90YWwgbGVnaXNsYXRpdmUgcGFyYWx5c2lzIGhhbHRlZCBDb25ncmVzcy4gU3RhdGVzIHN0b3BwZWQgc2VuZGluZyBkZWxlZ2F0ZXMgYW5kIGRlbWFuZGVkIGEgQ29uc3RpdHV0aW9uYWwgQ29udmVudGlvbi4nXG4gICAgICApO1xuICAgICAgdGhpcy5maW5pc2hHYW1lKFxuICAgICAgICAnVG90YWwgTGVnaXNsYXRpdmUgR3JpZGxvY2s6IFBhcmFseXNpcyB1bmRlciB0aGUgOS1vZi0xMyBydWxlIGFuZCB2b2x1bnRhcnkgcmVxdWlzaXRpb25zIGNvbGxhcHNlZCB0aGUgQ29uZmVkZXJhdGlvbiBDb25ncmVzcy4nXG4gICAgICApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoR2FtZShyZWFzb246IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLnN0YXRlLmVuZGluZ1JlYXNvbiA9IHJlYXNvbjtcbiAgICB0aGlzLnVwZGF0ZVNjb3JlQW5kTGl2ZXMoKTtcbiAgICBnYW1lQXVkaW8ucGxheVNmeCgnZ2F2ZWwnKTtcbiAgICB0aGlzLmVtaXRDaGFuZ2UoKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2NvcmVBbmRMaXZlcygpOiB2b2lkIHtcbiAgICBjb25zdCBzdXJ2aXZlZEJvbnVzID0gKHRoaXMuc3RhdGUucXVhcnRlckluZGV4ICsgMSkgKiAxMDA7XG4gICAgY29uc3QgZGVidFBhaWRCb251cyA9IE1hdGgubWF4KDAsIE1hdGgucm91bmQoKDQyIC0gdGhpcy5zdGF0ZS53YXJEZWJ0KSAqIDIwKSk7XG4gICAgY29uc3QgYmlsbHNCb251cyA9IHRoaXMuc3RhdGUuYmlsbHNQYXNzZWQgKiAxMjA7XG4gICAgY29uc3QgdGFyaWZmc0JvbnVzID0gdGhpcy5zdGF0ZS50YXJpZmZzUmVzb2x2ZWQgKiA4MDtcbiAgICBjb25zdCBzdGFiaWxpdHlCb251cyA9IE1hdGgubWF4KFxuICAgICAgMCxcbiAgICAgIE1hdGgucm91bmQoKDEwMCAtIHRoaXMuc3RhdGUuZ3JpZGxvY2spICsgKDEwMCAtIHRoaXMuc3RhdGUuZnJvbnRpZXJVbnJlc3QpKVxuICAgICk7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSA9IHN1cnZpdmVkQm9udXMgKyBkZWJ0UGFpZEJvbnVzICsgYmlsbHNCb251cyArIHRhcmlmZnNCb251cyArIHN0YWJpbGl0eUJvbnVzO1xuXG4gICAgLy8gRGVyaXZlIGxpdmVzIGluZGljYXRvciAoMyBkb3duIHRvIDApIGZyb20gd29yc3QgY3Jpc2lzIG1ldGVyXG4gICAgY29uc3Qgd29yc3QgPSBNYXRoLm1heCh0aGlzLnN0YXRlLmdyaWRsb2NrLCB0aGlzLnN0YXRlLmZyb250aWVyVW5yZXN0KTtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicgJiYgd29yc3QgPj0gMTAwKSB7XG4gICAgICB0aGlzLnN0YXRlLmxpdmVzID0gMDtcbiAgICB9IGVsc2UgaWYgKHdvcnN0ID49IDc1KSB7XG4gICAgICB0aGlzLnN0YXRlLmxpdmVzID0gMTtcbiAgICB9IGVsc2UgaWYgKHdvcnN0ID49IDQ1KSB7XG4gICAgICB0aGlzLnN0YXRlLmxpdmVzID0gMjtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5saXZlcyA9IDM7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBlbWl0Q2hhbmdlKCk6IHZvaWQge1xuICAgIHRoaXMudXBkYXRlU2NvcmVBbmRMaXZlcygpO1xuICAgIHRoaXMuZXZlbnRzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHR5cGUgeyBDb25mZWRlcmF0aW9uU2ltIH0gZnJvbSAnLi4vZ2FtZS9zaW11bGF0aW9uJztcblxuZXhwb3J0IGNsYXNzIERlc2tTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogQ29uZmVkZXJhdGlvblNpbTtcbiAgcHJpdmF0ZSBkZXNrQmc/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY2xlcmtTcHJpdGU/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgc2NhbGVzU3ByaXRlPzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGNoZXN0U3ByaXRlPzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHNlYWxTcHJpdGU/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY2FuZGxlR2xvdz86IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBkdXN0UGFydGljbGVzOiBBcnJheTx7XG4gICAgZG90OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICAgIHZ4OiBudW1iZXI7XG4gICAgdnk6IG51bWJlcjtcbiAgICBwaGFzZTogbnVtYmVyO1xuICB9PiA9IFtdO1xuXG4gIHByaXZhdGUgdGFyZ2V0U2NhbGVBbmdsZSA9IDA7XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgYm91bmRPblJlc2l6ZT86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSB1bnN1YlNpbUxpc3RlbmVyczogQXJyYXk8KCkgPT4gdm9pZD4gPSBbXTtcblxuICBjb25zdHJ1Y3RvcihzaW0/OiBDb25mZWRlcmF0aW9uU2ltKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdEZXNrU2NlbmUnIH0pO1xuICAgIGlmIChzaW0pIHRoaXMuc2ltID0gc2ltO1xuICB9XG5cbiAgcHVibGljIGluaXQoZGF0YT86IHsgc2ltPzogQ29uZmVkZXJhdGlvblNpbSB9KTogdm9pZCB7XG4gICAgaWYgKGRhdGE/LnNpbSkge1xuICAgICAgdGhpcy5zaW0gPSBkYXRhLnNpbTtcbiAgICB9XG4gICAgdGhpcy5kdXN0UGFydGljbGVzID0gW107XG4gICAgdGhpcy51bnN1YlNpbUxpc3RlbmVycyA9IFtdO1xuICAgIHRoaXMuZWxhcHNlZCA9IDA7XG4gICAgdGhpcy50YXJnZXRTY2FsZUFuZ2xlID0gMDtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZGVza19wYXJjaG1lbnQnLCAnYXNzZXRzL2JhY2tncm91bmRzL2Rlc2tfcGFyY2htZW50LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2xlcmsnLCAnYXNzZXRzL3Nwcml0ZXMvY2xlcmsucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdicmFzc19zY2FsZXMnLCAnYXNzZXRzL3Nwcml0ZXMvYnJhc3Nfc2NhbGVzLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY3VycmVuY3lfY2hlc3QnLCAnYXNzZXRzL3Nwcml0ZXMvY3VycmVuY3lfY2hlc3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YXhfc2VhbCcsICdhc3NldHMvc3ByaXRlcy93YXhfc2VhbC5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5kZXNrQmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnZGVza19wYXJjaG1lbnQnKS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgLy8gU3VidGxlIHdhcm0gY2FuZGxlbGlnaHQgY29ybmVyIGdsb3dcbiAgICB0aGlzLmNhbmRsZUdsb3cgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuY2FuZGxlR2xvdy5zZXREZXB0aCgyKTtcblxuICAgIC8vIERlc2sgY2VudGVycGllY2Ugc3ByaXRlc1xuICAgIHRoaXMuY2xlcmtTcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY2xlcmsnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDQpO1xuICAgIHRoaXMuc2NhbGVzU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2JyYXNzX3NjYWxlcycpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy5jaGVzdFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjdXJyZW5jeV9jaGVzdCcpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy5zZWFsU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnd2F4X3NlYWwnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCg2KVxuICAgICAgLnNldEFscGhhKDApO1xuXG4gICAgLy8gRmxvYXRpbmcgd2FybSBkdXN0IG1vdGVzIG92ZXIgdGhlIGRlc2tcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE4OyBpKyspIHtcbiAgICAgIGNvbnN0IGRvdCA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCB0aGlzLnNjYWxlLndpZHRoKSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIHRoaXMuc2NhbGUuaGVpZ2h0KSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMS4yLCAyLjgpLFxuICAgICAgICAgIDB4ZjdkY2EwLFxuICAgICAgICAgIFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLjEyLCAwLjMyKVxuICAgICAgICApXG4gICAgICAgIC5zZXREZXB0aCg1KTtcbiAgICAgIHRoaXMuZHVzdFBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgZG90LFxuICAgICAgICB2eDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC02LCA2KSxcbiAgICAgICAgdnk6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtMTAsIC0zKSxcbiAgICAgICAgcGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmxheW91dFNjZW5lKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcblxuICAgIHRoaXMuYm91bmRPblJlc2l6ZSA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRTY2VuZShnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuYm91bmRPblJlc2l6ZSk7XG5cbiAgICAvLyBDb25uZWN0IHNpbXVsYXRpb24gZXZlbnRzIHRvIGp1aWN5IGNhbnZhcyBhbmltYXRpb25zXG4gICAgY29uc3Qgb25TdGF0ZSA9ICgpID0+IHRoaXMuc3luY0JhbGFuY2VBbmdsZSgpO1xuICAgIGNvbnN0IG9uUmVxID0gKHA6IHsgc3BlY2llQ291bnQ6IG51bWJlcjsgcGFwZXJDb3VudDogbnVtYmVyOyByZWZ1c2VkQ291bnQ6IG51bWJlciB9KSA9PiB7XG4gICAgICB0aGlzLnB1bHNlUHJvcCh0aGlzLmNoZXN0U3ByaXRlLCAxLjE0KTtcbiAgICAgIHRoaXMuc3Bhd25CdXJzdChcbiAgICAgICAgdGhpcy5jaGVzdFNwcml0ZT8ueCA/PyB0aGlzLnNjYWxlLndpZHRoICogMC41LFxuICAgICAgICB0aGlzLmNoZXN0U3ByaXRlPy55ID8/IHRoaXMuc2NhbGUuaGVpZ2h0ICogMC41LFxuICAgICAgICBwLnJlZnVzZWRDb3VudCA+PSAzID8gMHg5YjIyMjIgOiAweGUwYmQ3MixcbiAgICAgICAgMTRcbiAgICAgICk7XG4gICAgICBpZiAocC5yZWZ1c2VkQ291bnQgPiAwKSB0aGlzLnN0YW1wV2F4U2VhbCgpO1xuICAgIH07XG4gICAgY29uc3Qgb25Wb3RlID0gKHA6IHsgcGFzc2VkOiBib29sZWFuIH0pID0+IHtcbiAgICAgIHRoaXMucHVsc2VQcm9wKHRoaXMuc2NhbGVzU3ByaXRlLCAxLjEyKTtcbiAgICAgIGlmIChwLnBhc3NlZCkge1xuICAgICAgICB0aGlzLnNwYXduQnVyc3QodGhpcy5zY2FsZS53aWR0aCAqIDAuNSwgdGhpcy5zY2FsZS5oZWlnaHQgKiAwLjQ1LCAweDNiODA0OCwgMTgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zdGFtcFdheFNlYWwoKTtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTgwLCAwLjAwNCk7XG4gICAgICB9XG4gICAgfTtcbiAgICBjb25zdCBvbkFjdGlvbiA9IChwOiB7IHBvc2l0aXZlOiBib29sZWFuIH0pID0+IHtcbiAgICAgIHRoaXMucHVsc2VQcm9wKHRoaXMuY2xlcmtTcHJpdGUsIDEuMDgpO1xuICAgICAgdGhpcy5zcGF3bkJ1cnN0KFxuICAgICAgICB0aGlzLmNsZXJrU3ByaXRlPy54ID8/IHRoaXMuc2NhbGUud2lkdGggKiAwLjQsXG4gICAgICAgIHRoaXMuY2xlcmtTcHJpdGU/LnkgPz8gdGhpcy5zY2FsZS5oZWlnaHQgKiAwLjQ2LFxuICAgICAgICBwLnBvc2l0aXZlID8gMHhkOWIwNWIgOiAweDliMjIyMixcbiAgICAgICAgMTBcbiAgICAgICk7XG4gICAgfTtcbiAgICBjb25zdCBvblF0ciA9IChwOiB7IHVucmVzdFNwaWtlOiBib29sZWFuIH0pID0+IHtcbiAgICAgIHRoaXMuc3luY0JhbGFuY2VBbmdsZSgpO1xuICAgICAgaWYgKHAudW5yZXN0U3Bpa2UpIHtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjQwLCAwLjAwNik7XG4gICAgICAgIHRoaXMuc3RhbXBXYXhTZWFsKCk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIHRoaXMuc2ltLmV2ZW50cy5vbignc3RhdGVDaGFuZ2VkJywgb25TdGF0ZSk7XG4gICAgdGhpcy5zaW0uZXZlbnRzLm9uKCdmeFJlcXVpc2l0aW9uJywgb25SZXEpO1xuICAgIHRoaXMuc2ltLmV2ZW50cy5vbignZnhCaWxsVm90ZScsIG9uVm90ZSk7XG4gICAgdGhpcy5zaW0uZXZlbnRzLm9uKCdmeEFjdGlvbicsIG9uQWN0aW9uKTtcbiAgICB0aGlzLnNpbS5ldmVudHMub24oJ2Z4UXVhcnRlckFkdmFuY2UnLCBvblF0cik7XG5cbiAgICB0aGlzLnVuc3ViU2ltTGlzdGVuZXJzLnB1c2goXG4gICAgICAoKSA9PiB0aGlzLnNpbS5ldmVudHMub2ZmKCdzdGF0ZUNoYW5nZWQnLCBvblN0YXRlKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLmV2ZW50cy5vZmYoJ2Z4UmVxdWlzaXRpb24nLCBvblJlcSksXG4gICAgICAoKSA9PiB0aGlzLnNpbS5ldmVudHMub2ZmKCdmeEJpbGxWb3RlJywgb25Wb3RlKSxcbiAgICAgICgpID0+IHRoaXMuc2ltLmV2ZW50cy5vZmYoJ2Z4QWN0aW9uJywgb25BY3Rpb24pLFxuICAgICAgKCkgPT4gdGhpcy5zaW0uZXZlbnRzLm9mZignZnhRdWFydGVyQWR2YW5jZScsIG9uUXRyKVxuICAgICk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmJvdW5kT25SZXNpemUpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMuYm91bmRPblJlc2l6ZSk7XG4gICAgICB9XG4gICAgICBmb3IgKGNvbnN0IHVuc3ViIG9mIHRoaXMudW5zdWJTaW1MaXN0ZW5lcnMpIHVuc3ViKCk7XG4gICAgICB0aGlzLnVuc3ViU2ltTGlzdGVuZXJzID0gW107XG4gICAgfSk7XG5cbiAgICB0aGlzLnN5bmNCYWxhbmNlQW5nbGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0U2NlbmUod2lkdGg6IG51bWJlciwgaGVpZ2h0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjeCA9IHdpZHRoICogMC41O1xuICAgIGNvbnN0IGN5ID0gaGVpZ2h0ICogMC41O1xuXG4gICAgaWYgKHRoaXMuZGVza0JnKSB7XG4gICAgICB0aGlzLmRlc2tCZy5zZXRQb3NpdGlvbihjeCwgY3kpO1xuICAgICAgY29uc3Qgc2NhbGVYID0gd2lkdGggLyB0aGlzLmRlc2tCZy53aWR0aDtcbiAgICAgIGNvbnN0IHNjYWxlWSA9IGhlaWdodCAvIHRoaXMuZGVza0JnLmhlaWdodDtcbiAgICAgIHRoaXMuZGVza0JnLnNldFNjYWxlKE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKSk7XG4gICAgfVxuXG4gICAgLy8gQ2VudGVyLXN0YWdlIGRlc2sgcHJvcHMgZnJhbWVkIGNsZWFubHkgYmV0d2VlbiBsZWZ0L3JpZ2h0IHN0YXRlIGNvbHVtbnMgYW5kIHRvcC9ib3R0b20gSFVEXG4gICAgY29uc3QgY2VudGVyWSA9IGhlaWdodCAqIDAuNDc7XG4gICAgY29uc3QgcHJvcFVuaXQgPSBNYXRoLm1pbih3aWR0aCAqIDAuMTQsIGhlaWdodCAqIDAuMjQsIDE1NSk7XG4gICAgY29uc3Qgc3ByZWFkID0gTWF0aC5taW4od2lkdGggKiAwLjE0LCAxNTApO1xuXG4gICAgaWYgKHRoaXMuY2xlcmtTcHJpdGUpIHtcbiAgICAgIHRoaXMuY2xlcmtTcHJpdGUuc2V0UG9zaXRpb24oY3ggLSBzcHJlYWQsIGNlbnRlclkpO1xuICAgICAgdGhpcy5jbGVya1Nwcml0ZS5zZXRTY2FsZShwcm9wVW5pdCAvIDUxMik7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NhbGVzU3ByaXRlKSB7XG4gICAgICB0aGlzLnNjYWxlc1Nwcml0ZS5zZXRQb3NpdGlvbihjeCwgY2VudGVyWSArIDQpO1xuICAgICAgdGhpcy5zY2FsZXNTcHJpdGUuc2V0U2NhbGUoKHByb3BVbml0ICogMS4wOCkgLyA1MTIpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmNoZXN0U3ByaXRlKSB7XG4gICAgICB0aGlzLmNoZXN0U3ByaXRlLnNldFBvc2l0aW9uKGN4ICsgc3ByZWFkLCBjZW50ZXJZICsgNik7XG4gICAgICB0aGlzLmNoZXN0U3ByaXRlLnNldFNjYWxlKHByb3BVbml0IC8gNTEyKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zZWFsU3ByaXRlKSB7XG4gICAgICB0aGlzLnNlYWxTcHJpdGUuc2V0UG9zaXRpb24oY3gsIGNlbnRlclkpO1xuICAgICAgdGhpcy5zZWFsU3ByaXRlLnNldFNjYWxlKChwcm9wVW5pdCAqIDAuNjUpIC8gMjU2KTtcbiAgICB9XG5cbiAgICB0aGlzLmRyYXdDYW5kbGVHbG93KHdpZHRoLCBoZWlnaHQsIDAuMTQpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Q2FuZGxlR2xvdyh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlciwgYWxwaGE6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5jYW5kbGVHbG93KSByZXR1cm47XG4gICAgdGhpcy5jYW5kbGVHbG93LmNsZWFyKCk7XG4gICAgdGhpcy5jYW5kbGVHbG93LmZpbGxTdHlsZSgweGZmYzk3OCwgYWxwaGEpO1xuICAgIHRoaXMuY2FuZGxlR2xvdy5maWxsQ2lyY2xlKHdpZHRoICogMC41LCBoZWlnaHQgKiAwLjQ1LCBNYXRoLm1heCh3aWR0aCwgaGVpZ2h0KSAqIDAuMzQpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jQmFsYW5jZUFuZ2xlKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICAvLyBUaWx0IGJyYXNzIHNjYWxlcyB0b3dhcmQgZGlzdHJlc3MgYXMgZGVidC91bnJlc3QvZ3JpZGxvY2sgcmlzZVxuICAgIGNvbnN0IGRpc3RyZXNzID0gKHMuZ3JpZGxvY2sgKyBzLmZyb250aWVyVW5yZXN0KSAvIDIwMDsgLy8gMC4uMVxuICAgIGNvbnN0IHJlbGllZiA9IE1hdGgubWluKDEsIHMudHJlYXN1cnkgLyAxNCk7XG4gICAgdGhpcy50YXJnZXRTY2FsZUFuZ2xlID0gUGhhc2VyLk1hdGguQ2xhbXAoKGRpc3RyZXNzIC0gcmVsaWVmICogMC40NSkgKiAxNiwgLTEwLCAxNCk7XG4gIH1cblxuICBwcml2YXRlIHB1bHNlUHJvcChzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IHVuZGVmaW5lZCwgZmFjdG9yOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXNwcml0ZSkgcmV0dXJuO1xuICAgIGNvbnN0IGJhc2VTY2FsZSA9IHNwcml0ZS5zY2FsZVg7XG4gICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKHNwcml0ZSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHNwcml0ZSxcbiAgICAgIHNjYWxlWDogYmFzZVNjYWxlICogZmFjdG9yLFxuICAgICAgc2NhbGVZOiBiYXNlU2NhbGUgKiBmYWN0b3IsXG4gICAgICBkdXJhdGlvbjogMTQwLFxuICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGFtcFdheFNlYWwoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNlYWxTcHJpdGUpIHJldHVybjtcbiAgICBjb25zdCBiYXNlU2NhbGUgPSBNYXRoLm1pbih0aGlzLnNjYWxlLndpZHRoICogMC4xNCwgdGhpcy5zY2FsZS5oZWlnaHQgKiAwLjI0LCAxNTUpICogMC42NSAvIDI1NjtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy5zZWFsU3ByaXRlKTtcbiAgICB0aGlzLnNlYWxTcHJpdGUuc2V0QWxwaGEoMC45NSkuc2V0U2NhbGUoYmFzZVNjYWxlICogMS40NSkuc2V0QW5nbGUoUGhhc2VyLk1hdGguQmV0d2VlbigtMTQsIDE0KSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuc2VhbFNwcml0ZSxcbiAgICAgIHNjYWxlWDogYmFzZVNjYWxlLFxuICAgICAgc2NhbGVZOiBiYXNlU2NhbGUsXG4gICAgICBkdXJhdGlvbjogMTYwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIGlmICghdGhpcy5zZWFsU3ByaXRlKSByZXR1cm47XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogdGhpcy5zZWFsU3ByaXRlLFxuICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgIGRlbGF5OiA0ODAsXG4gICAgICAgICAgZHVyYXRpb246IDM4MCxcbiAgICAgICAgICBlYXNlOiAnU2luZS5lYXNlSW4nLFxuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduQnVyc3QoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvbG9yOiBudW1iZXIsIGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmFkZC5jaXJjbGUoeCwgeSwgUGhhc2VyLk1hdGguQmV0d2VlbigzLCA2KSwgY29sb3IsIDAuOSkuc2V0RGVwdGgoNyk7XG4gICAgICBjb25zdCBhbmdsZSA9IChNYXRoLlBJICogMiAqIGkpIC8gY291bnQgKyBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTAuMiwgMC4yKTtcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMzYsIDkyKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHAsXG4gICAgICAgIHg6IHggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0LFxuICAgICAgICB5OiB5ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCxcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIHNjYWxlOiAwLjI1LFxuICAgICAgICBkdXJhdGlvbjogUGhhc2VyLk1hdGguQmV0d2Vlbig0MjAsIDY4MCksXG4gICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gcC5kZXN0cm95KCksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IGRlbHRhIC8gMTAwMDtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG5cbiAgICAvLyBHZW50bGUgd2VhcnkgYnJlYXRoaW5nIHN3YXkgb24gdGhlIGNsZXJrXG4gICAgaWYgKHRoaXMuY2xlcmtTcHJpdGUpIHtcbiAgICAgIHRoaXMuY2xlcmtTcHJpdGUuYW5nbGUgPSBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAxLjMpICogMS40O1xuICAgIH1cblxuICAgIC8vIFNtb290aGx5IGxlcnAgYnJhc3Mgc2NhbGVzIHRpbHQgKyBzdWJ0bGUgc3dheVxuICAgIGlmICh0aGlzLnNjYWxlc1Nwcml0ZSkge1xuICAgICAgY29uc3Qgc3dheSA9IE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDEuOSkgKiAxLjI7XG4gICAgICB0aGlzLnNjYWxlc1Nwcml0ZS5hbmdsZSA9IFBoYXNlci5NYXRoLkxpbmVhcihcbiAgICAgICAgdGhpcy5zY2FsZXNTcHJpdGUuYW5nbGUsXG4gICAgICAgIHRoaXMudGFyZ2V0U2NhbGVBbmdsZSArIHN3YXksXG4gICAgICAgIE1hdGgubWluKDEsIGR0ICogNClcbiAgICAgICk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIGNhbmRsZWxpZ2h0IGZsaWNrZXJcbiAgICBpZiAoTWF0aC5mbG9vcih0aGlzLmVsYXBzZWQgKiA4KSAhPT0gTWF0aC5mbG9vcigodGhpcy5lbGFwc2VkIC0gZHQpICogOCkpIHtcbiAgICAgIGNvbnN0IGZsaWNrZXIgPSAwLjExICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNS4zKSAqIDAuMDIgKyBNYXRoLmNvcyh0aGlzLmVsYXBzZWQgKiAxMS43KSAqIDAuMDE7XG4gICAgICB0aGlzLmRyYXdDYW5kbGVHbG93KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0LCBmbGlja2VyKTtcbiAgICB9XG5cbiAgICAvLyBEcmlmdCBkdXN0IG1vdGVzXG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuZHVzdFBhcnRpY2xlcykge1xuICAgICAgbS5kb3QueCArPSAobS52eCArIE1hdGguc2luKHRoaXMuZWxhcHNlZCArIG0ucGhhc2UpICogNCkgKiBkdDtcbiAgICAgIG0uZG90LnkgKz0gbS52eSAqIGR0O1xuICAgICAgaWYgKG0uZG90LnkgPCAtMTApIHtcbiAgICAgICAgbS5kb3QueSA9IHRoaXMuc2NhbGUuaGVpZ2h0ICsgMTA7XG4gICAgICAgIG0uZG90LnggPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIHRoaXMuc2NhbGUud2lkdGgpO1xuICAgICAgfVxuICAgICAgaWYgKG0uZG90LnggPCAtMTApIG0uZG90LnggPSB0aGlzLnNjYWxlLndpZHRoICsgMTA7XG4gICAgICBpZiAobS5kb3QueCA+IHRoaXMuc2NhbGUud2lkdGggKyAxMCkgbS5kb3QueCA9IC0xMDtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IENvbmZlZGVyYXRpb25TaW0gfSBmcm9tICcuLi9nYW1lL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgZXN0aW1hdGVCaWxsU3VwcG9ydCwgTkFUSU9OQUxfQklMTFMgfSBmcm9tICcuLi9nYW1lL2RhdGEnO1xuaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi4vZ2FtZS9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IEJpbGxJZCwgR2FtZVN0YXRlLCBTdGF0ZURhdGEsIFRhY3RpY2FsQWN0aW9uSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSByb290OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzaW06IENvbmZlZGVyYXRpb25TaW07XG4gIHByaXZhdGUgZG9zc2llck9wZW4gPSBmYWxzZTtcblxuICBjb25zdHJ1Y3Rvcihyb290OiBIVE1MRWxlbWVudCwgc2ltOiBDb25mZWRlcmF0aW9uU2ltKSB7XG4gICAgdGhpcy5yb290ID0gcm9vdDtcbiAgICB0aGlzLnNpbSA9IHNpbTtcblxuICAgIHRoaXMuc2ltLmV2ZW50cy5vbignc3RhdGVDaGFuZ2VkJywgKHN0YXRlKSA9PiB7XG4gICAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICAgIHRoaXMuZG9zc2llck9wZW4gPSB0cnVlO1xuICAgICAgfVxuICAgICAgdGhpcy5yZW5kZXIoc3RhdGUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZURvc3NpZXIoZm9yY2U/OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5kb3NzaWVyT3BlbiA9IHR5cGVvZiBmb3JjZSA9PT0gJ2Jvb2xlYW4nID8gZm9yY2UgOiAhdGhpcy5kb3NzaWVyT3BlbjtcbiAgICBnYW1lQXVkaW8ucGxheVNmeCgncGFwZXInKTtcbiAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcihzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5yb290LmlubmVySFRNTCA9IHRoaXMucmVuZGVyVGl0bGVTY3JlZW4oKTtcbiAgICAgIHRoaXMuYmluZFRpdGxlRXZlbnRzKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgbGVmdFN0YXRlcyA9IHN0YXRlLnN0YXRlcy5zbGljZSgwLCA3KTtcbiAgICBjb25zdCByaWdodFN0YXRlcyA9IHN0YXRlLnN0YXRlcy5zbGljZSg3LCAxMyk7XG4gICAgY29uc3Qgc2VsZWN0ZWRTdGF0ZSA9XG4gICAgICBzdGF0ZS5zdGF0ZXMuZmluZCgocykgPT4gcy5pZCA9PT0gc3RhdGUuc2VsZWN0ZWRTdGF0ZUlkKSA/PyBzdGF0ZS5zdGF0ZXNbMF07XG4gICAgY29uc3QgaGFzQWN0aXZlVGFyaWZmID0gc3RhdGUuc3RhdGVzLnNvbWUoKHMpID0+IHMudGFyaWZmUml2YWwgIT09IG51bGwpO1xuICAgIGNvbnN0IG11dGVkID0gZ2FtZUF1ZGlvLmlzTXV0ZWQoKTtcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8IS0tIFRvcCBMZWRnZXIgSFVEIC0tPlxuICAgICAgPGhlYWRlciBjbGFzcz1cInRvcC1odWQgaW50ZXJhY3RpdmVcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1ncm91cFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtZGF0ZVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJxdWFydGVyXCI+JHtzdGF0ZS5xdWFydGVyTGFiZWx9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdWJcIj5Db25mZWRlcmF0aW9uIENvbmdyZXNzPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtc3RhdFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJsYWJlbFwiPldhciBEZWJ0PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ2YWwgZGVidFwiPiQke3N0YXRlLndhckRlYnQudG9GaXhlZCgxKX1NPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJodWQtc3RhdFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJsYWJlbFwiPlRyZWFzdXJ5IFNwZWNpZTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidmFsIGdvbGRcIj4kJHtzdGF0ZS50cmVhc3VyeS50b0ZpeGVkKDEpfU08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWJveFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWhlYWRlclwiPlxuICAgICAgICAgICAgICA8c3Bhbj5Gcm9udGllciBVbnJlc3Q8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuPiR7c3RhdGUuZnJvbnRpZXJVbnJlc3R9JTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRyYWNrXCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1maWxsIHVucmVzdFwiIHN0eWxlPVwid2lkdGg6JHtzdGF0ZS5mcm9udGllclVucmVzdH0lXCI+PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItYm94XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItaGVhZGVyXCI+XG4gICAgICAgICAgICAgIDxzcGFuPkdyaWRsb2NrIFdhcm5pbmc8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuPiR7c3RhdGUuZ3JpZGxvY2t9JTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRyYWNrXCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1maWxsIGdyaWRsb2NrXCIgc3R5bGU9XCJ3aWR0aDoke3N0YXRlLmdyaWRsb2NrfSVcIj48L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1jb250cm9sc1wiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJkb3NzaWVyLWJ0blwiIGlkPVwiYnRuLW9wZW4tZG9zc2llclwiIHRpdGxlPVwiVmlldyBOZWVkIGZvciBDb25zdGl0dXRpb25hbCBSZWZvcm0gRG9zc2llclwiPlxuICAgICAgICAgICAgPHNwYW4+UmVmb3JtIERvc3NpZXI8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImRvc3NpZXItYmFkZ2VcIj4ke3N0YXRlLmRvc3NpZXIubGVuZ3RofTwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaWNvbi1idG5cIiBpZD1cImJ0bi1tdXRlXCIgdGl0bGU9XCJUb2dnbGUgQ2hhbWJlciBNdXNpYyAmIFNGWFwiPiR7bXV0ZWQgPyAnXHVEODNEXHVERDA3IE11dGVkJyA6ICdcdUQ4M0RcdUREMEEgQXVkaW8nfTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvaGVhZGVyPlxuXG4gICAgICA8IS0tIE1pZGRsZSBBcmVhOiAxMyBTdGF0ZSBTZWFsIENhcmRzIGZsYW5raW5nIHRoZSBsaXZlIGFuaW1hdGVkIFBoYXNlciBEZXNrIC0tPlxuICAgICAgPG1haW4gY2xhc3M9XCJ3b3Jrc3BhY2UtbWlkZGxlXCI+XG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwic3RhdGVzLWNvbHVtbiBpbnRlcmFjdGl2ZVwiIGFyaWEtbGFiZWw9XCJOb3J0aGVybiBhbmQgTWlkLUF0bGFudGljIFN0YXRlc1wiPlxuICAgICAgICAgICR7bGVmdFN0YXRlcy5tYXAoKHMpID0+IHRoaXMucmVuZGVyU3RhdGVDYXJkKHMsIHMuaWQgPT09IHN0YXRlLnNlbGVjdGVkU3RhdGVJZCkpLmpvaW4oJycpfVxuICAgICAgICA8L3NlY3Rpb24+XG5cbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJjZW50ZXItc3RhZ2VcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGlzcGF0Y2gtYmFubmVyIGludGVyYWN0aXZlXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGlzcGF0Y2gtdGl0bGVcIj4ke3N0YXRlLmFjdGl2ZUV2ZW50LnRpdGxlfTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRpc3BhdGNoLWJvZHlcIj4ke3N0YXRlLmFjdGl2ZUV2ZW50LmRlc2NyaXB0aW9ufTwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJvdXRjb21lLXRvYXN0IGludGVyYWN0aXZlXCI+JHtzdGF0ZS5sYXN0T3V0Y29tZUJhbm5lcn08L2Rpdj5cbiAgICAgICAgPC9zZWN0aW9uPlxuXG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwic3RhdGVzLWNvbHVtbiBpbnRlcmFjdGl2ZVwiIGFyaWEtbGFiZWw9XCJTb3V0aGVybiBTdGF0ZXNcIj5cbiAgICAgICAgICAke3JpZ2h0U3RhdGVzLm1hcCgocykgPT4gdGhpcy5yZW5kZXJTdGF0ZUNhcmQocywgcy5pZCA9PT0gc3RhdGUuc2VsZWN0ZWRTdGF0ZUlkKSkuam9pbignJyl9XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIDwvbWFpbj5cblxuICAgICAgPCEtLSBCb3R0b20gQ29uZ3Jlc3MgQ29tbWFuZCBEZXNrIC0tPlxuICAgICAgPGZvb3RlciBjbGFzcz1cImJvdHRvbS1kZXNrIGludGVyYWN0aXZlXCI+XG4gICAgICAgIDwhLS0gWm9uZSAxOiBWb2x1bnRhcnkgUmVxdWlzaXRpb24gJiBDcmVkaXRvcnMgLS0+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkZXNrLXNlY3Rpb25cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1oZHJcIj5cbiAgICAgICAgICAgIDxzcGFuPlRyZWFzdXJ5IChaZXJvIFRheCBQb3dlcik8L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj5UYXJnZXQ6ICR7c2VsZWN0ZWRTdGF0ZS5pZH08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImJ0bi1ncmlkLTJcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjbWQtYnRuIHByaW1hcnlcIiBpZD1cImJ0bi1yZXF1aXNpdGlvblwiICR7c3RhdGUucmVxdWlzaXRpb25TZW50VGhpc1F1YXJ0ZXIgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi10aXRsZVwiPiR7c3RhdGUucmVxdWlzaXRpb25TZW50VGhpc1F1YXJ0ZXIgPyAnUmVxdWlzaXRpb24gU2VudCcgOiAnU2VuZCBSZXF1aXNpdGlvbid9PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1zdWJcIj5Bc2sgMTMgc3RhdGVzIGZvciBmdW5kczwvc3Bhbj5cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNtZC1idG4gZ29sZC1idG5cIiBpZD1cImJ0bi1wYXktZGVidFwiICR7c3RhdGUudHJlYXN1cnkgPCAxLjAgfHwgc3RhdGUud2FyRGVidCA8PSAwID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tdGl0bGVcIj5QYXkgV2FyIERlYnQ8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYnRuLXN1YlwiPlVwIHRvICQ2TSBTcGVjaWU8L3NwYW4+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY21kLWJ0biBlbmQtcXRyXCIgaWQ9XCJidG4tbmV4dC1xdWFydGVyXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi10aXRsZVwiPiR7c3RhdGUucXVhcnRlckluZGV4ID49IDkgPyAnQ29uY2x1ZGUgMTc4NyBDb25ncmVzcyBcdTIxOTInIDogJ0VuZCBRdWFydGVyICYgQWR2YW5jZSBcdTIxOTInfTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYnRuLXN1YlwiPkFjY3J1ZSBpbnRlcmVzdCAmIG5leHQgZGlzcGF0Y2g8L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDwhLS0gWm9uZSAyOiA5LW9mLTEzIFN1cGVybWFqb3JpdHkgQmlsbHMgLS0+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkZXNrLXNlY3Rpb25cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1oZHJcIj5cbiAgICAgICAgICAgIDxzcGFuPjktb2YtMTMgTmF0aW9uYWwgQmlsbHM8L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj4ke3N0YXRlLmJpbGxWb3RlZFRoaXNRdWFydGVyID8gJ1ZvdGVkJyA6ICcxIFZvdGUgLyBRdHInfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYnRuLWdyaWQtMlwiPlxuICAgICAgICAgICAgJHtOQVRJT05BTF9CSUxMUy5tYXAoKGJpbGwpID0+IHtcbiAgICAgICAgICAgICAgY29uc3QgZXN0ID0gZXN0aW1hdGVCaWxsU3VwcG9ydChzdGF0ZS5zdGF0ZXMsIGJpbGwuaWQpO1xuICAgICAgICAgICAgICBjb25zdCBlc3RDb2xvciA9IGVzdCA+PSA5ID8gJyMyYzYyMzYnIDogJyM4ZjI0MjQnO1xuICAgICAgICAgICAgICByZXR1cm4gYFxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjbWQtYnRuXCIgZGF0YS1iaWxsPVwiJHtiaWxsLmlkfVwiICR7c3RhdGUuYmlsbFZvdGVkVGhpc1F1YXJ0ZXIgPyAnZGlzYWJsZWQnIDogJyd9IHRpdGxlPVwiJHtiaWxsLnN1bW1hcnl9XCI+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi10aXRsZVwiPiR7YmlsbC5zaG9ydFRpdGxlfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYnRuLXN1YlwiIHN0eWxlPVwiY29sb3I6JHtlc3RDb2xvcn07Zm9udC13ZWlnaHQ6NzAwO1wiPkVzdC4gJHtlc3R9LzEzIEF5ZTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgYDtcbiAgICAgICAgICAgIH0pLmpvaW4oJycpfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8IS0tIFpvbmUgMzogQ2xlcmsncyBUYWN0aWNhbCBBY3Rpb25zIC0tPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVzay1zZWN0aW9uXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24taGRyXCI+XG4gICAgICAgICAgICA8c3Bhbj5DbGVyayBBY3Rpb25zICgke3NlbGVjdGVkU3RhdGUubmFtZX0pPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4+QVA6ICR7c3RhdGUuYWN0aW9uc0xlZnR9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJidG4tZ3JpZC0zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY21kLWJ0blwiIGRhdGEtYWN0aW9uPVwibW9yYWxfYXBwZWFsXCIgJHtzdGF0ZS5hY3Rpb25zTGVmdCA8PSAwID8gJ2Rpc2FibGVkJyA6ICcnfSB0aXRsZT1cIkJvb3N0IHNlbGVjdGVkIHN0YXRlIGNvbXBsaWFuY2UgKCsxOCUpXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYnRuLXRpdGxlXCI+TW9yYWwgQXBwZWFsPC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1zdWJcIj4ke3NlbGVjdGVkU3RhdGUuaWR9ICsxOCUgQ29tcC48L3NwYW4+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjbWQtYnRuXCIgZGF0YS1hY3Rpb249XCJwdWJsaWNfc2hhbWluZ1wiICR7c3RhdGUuYWN0aW9uc0xlZnQgPD0gMCA/ICdkaXNhYmxlZCcgOiAnJ30gdGl0bGU9XCJGb3JjZSBwYXJ0aWFsIFNwZWNpZSBuZXh0IHJlcXVpc2l0aW9uLCBidXQgbG93ZXJzIGNvbXBsaWFuY2VcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tdGl0bGVcIj5QdWJsaWMgU2hhbWU8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYnRuLXN1YlwiPkZvcmNlICR7c2VsZWN0ZWRTdGF0ZS5pZH0gUGF5PC9zcGFuPlxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY21kLWJ0blwiIGRhdGEtYWN0aW9uPVwiY29tcHJvbWlzZV9zdW1taXRcIiAke3N0YXRlLmFjdGlvbnNMZWZ0IDw9IDAgPyAnZGlzYWJsZWQnIDogJyd9IHRpdGxlPVwiTWVkaWF0ZSBhY3RpdmUgaW50ZXJzdGF0ZSBib3JkZXIgdGFyaWZmIGRpc3B1dGVcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tdGl0bGVcIj5UYXJpZmYgU3VtbWl0PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1zdWJcIj4ke2hhc0FjdGl2ZVRhcmlmZiA/ICdFYXNlIFRhcmlmZiBXYXInIDogJ0Jvb3N0IEdvb2R3aWxsJ308L3NwYW4+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjbWQtYnRuXCIgZGF0YS1hY3Rpb249XCJkZWJ0X21vcmF0b3JpdW1cIiAke3N0YXRlLmFjdGlvbnNMZWZ0IDw9IDAgPyAnZGlzYWJsZWQnIDogJyd9IHRpdGxlPVwiUGF1c2UgV2FyIERlYnQgaW50ZXJlc3QgJiBjYWxtIGZyb250aWVyIHVucmVzdCAoLTE0KSwgKzggR3JpZGxvY2tcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tdGl0bGVcIj5Nb3JhdG9yaXVtPC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1zdWJcIj4tMTQgVW5yZXN0LCArOCBHcmlkPC9zcGFuPlxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY21kLWJ0blwiIGRhdGEtYWN0aW9uPVwiZW1lcmdlbmN5X21pbGl0aWFcIiAke3N0YXRlLmFjdGlvbnNMZWZ0IDw9IDAgPyAnZGlzYWJsZWQnIDogJyd9IHRpdGxlPVwiUmVxdWVzdCB2b2x1bnRhcnkgc3RhdGUgbWlsaXRpYXMgdG8gcXVlbGwgU2hheXMnIFJlYmVsbGlvbiB1bnJlc3RcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tdGl0bGVcIj5NaWxpdGlhIFJlcS48L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYnRuLXN1YlwiPlF1ZWxsIFVucmVzdDwvc3Bhbj5cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNtZC1idG5cIiBkYXRhLWFjdGlvbj1cInN0YWxsX2Fkam91cm5cIiAke3N0YXRlLmFjdGlvbnNMZWZ0IDw9IDAgPyAnZGlzYWJsZWQnIDogJyd9IHRpdGxlPVwiR2FpbiArMSBBY3Rpb24gbmV4dCBxdWFydGVyLCArNyBHcmlkbG9ja1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi10aXRsZVwiPlN0YWxsIERlYmF0ZTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tc3ViXCI+KzEgQVAgTmV4dCBRdHI8L3NwYW4+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Zvb3Rlcj5cblxuICAgICAgJHt0aGlzLmRvc3NpZXJPcGVuIHx8IHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyA/IHRoaXMucmVuZGVyRG9zc2llck1vZGFsKHN0YXRlKSA6ICcnfVxuICAgIGA7XG5cbiAgICB0aGlzLmJpbmRQbGF5aW5nRXZlbnRzKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclN0YXRlQ2FyZChzOiBTdGF0ZURhdGEsIHNlbGVjdGVkOiBib29sZWFuKTogc3RyaW5nIHtcbiAgICBjb25zdCBjb21wQ29sb3IgPSBzLmNvbXBsaWFuY2UgPj0gNjIgPyAnIzJjNjIzNicgOiBzLmNvbXBsaWFuY2UgPj0gMzggPyAnI2I4NzYxZCcgOiAnIzliMjIyMic7XG5cbiAgICBjb25zdCB0YWdzOiBzdHJpbmdbXSA9IFtdO1xuICAgIGlmIChzLmxhc3RWb3RlID09PSAnYXllJykgdGFncy5wdXNoKGA8c3BhbiBjbGFzcz1cInRhZy1waWxsIHRhZy1heWVcIj5BWUU8L3NwYW4+YCk7XG4gICAgaWYgKHMubGFzdFZvdGUgPT09ICduYXknKSB0YWdzLnB1c2goYDxzcGFuIGNsYXNzPVwidGFnLXBpbGwgdGFnLW5heVwiPk5BWTwvc3Bhbj5gKTtcbiAgICBpZiAocy5sYXN0Q29udHJpYnV0aW9uID09PSAnc3BlY2llJykgdGFncy5wdXNoKGA8c3BhbiBjbGFzcz1cInRhZy1waWxsIHRhZy1zcGVjaWVcIj5TUEVDSUU8L3NwYW4+YCk7XG4gICAgaWYgKHMubGFzdENvbnRyaWJ1dGlvbiA9PT0gJ3BhcGVyJykgdGFncy5wdXNoKGA8c3BhbiBjbGFzcz1cInRhZy1waWxsIHRhZy1wYXBlclwiPlNDUklQPC9zcGFuPmApO1xuICAgIGlmIChzLmxhc3RDb250cmlidXRpb24gPT09ICdyZWZ1c2VkJykgdGFncy5wdXNoKGA8c3BhbiBjbGFzcz1cInRhZy1waWxsIHRhZy1yZWZ1c2VkXCI+SUdOT1JFRDwvc3Bhbj5gKTtcblxuICAgIGNvbnN0IHRhcmlmZkJhZGdlID0gcy50YXJpZmZSaXZhbFxuICAgICAgPyBgPHNwYW4gY2xhc3M9XCJ0YWctcGlsbCB0YWctdGFyaWZmXCIgdGl0bGU9XCJUYXJpZmYgZGlzcHV0ZSB3aXRoICR7cy50YXJpZmZSaXZhbH1cIj5cdTI2OTQgJHtzLnRhcmlmZlJpdmFsfTwvc3Bhbj5gXG4gICAgICA6ICcnO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJzdGF0ZS1jYXJkICR7c2VsZWN0ZWQgPyAnc2VsZWN0ZWQnIDogJyd9XCIgZGF0YS1zdGF0ZT1cIiR7cy5pZH1cIiByb2xlPVwiYnV0dG9uXCIgdGFiaW5kZXg9XCIwXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0ZS1zZWFsXCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiR7cy5zZWFsQ29sb3J9XCI+JHtzLmlkfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdGUtaW5mb1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0ZS10b3Atcm93XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXRlLW5hbWVcIj4ke3MubmFtZX08L3NwYW4+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdGUtdGFnc1wiPiR7dGFncy5qb2luKCcnKX08L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdGUtbWV0YS1yb3dcIj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPVwiZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6NHB4O21pbi13aWR0aDowO292ZXJmbG93OmhpZGRlbjt0ZXh0LW92ZXJmbG93OmVsbGlwc2lzO3doaXRlLXNwYWNlOm5vd3JhcDtcIj5cbiAgICAgICAgICAgICAgJHt0YXJpZmZCYWRnZX1cbiAgICAgICAgICAgICAgPHNwYW4+JHtzLmN1cnJlbmN5TmFtZX08L3NwYW4+XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6NHB4O2ZsZXgtc2hyaW5rOjA7XCI+XG4gICAgICAgICAgICAgIDxzcGFuPiR7cy5jb21wbGlhbmNlfSU8L3NwYW4+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb21wbGlhbmNlLWJhclwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb21wbGlhbmNlLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7cy5jb21wbGlhbmNlfSU7YmFja2dyb3VuZDoke2NvbXBDb2xvcn1cIj48L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUaXRsZVNjcmVlbigpOiBzdHJpbmcge1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwib3ZlcmxheS1iYWNrZHJvcFwiIGlkPVwidGl0bGUtb3ZlcmxheVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtY2FyZFwiPlxuICAgICAgICAgIDxpbWcgY2xhc3M9XCJ0aXRsZS1zZWFsLWltZ1wiIHNyYz1cImFzc2V0cy9zcHJpdGVzL3dheF9zZWFsLnBuZ1wiIGFsdD1cIkNvbmZlZGVyYXRpb24gV2F4IFNlYWxcIiAvPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1leWVicm93XCI+TmV3IFlvcmsgQ2l0eSBcdTAwQjcgMTc4NSBcdTIwMTQgMTc4NzwvZGl2PlxuICAgICAgICAgIDxoMSBjbGFzcz1cInRpdGxlLW1haW5cIj5Db25mZWRlcmF0aW9uIEdyaWRsb2NrPC9oMT5cbiAgICAgICAgICA8cCBjbGFzcz1cInRpdGxlLWRlc2NcIj5cbiAgICAgICAgICAgIFlvdSBhcmUgUHJlc2lkZW50IG9mIHRoZSBDb25mZWRlcmF0aW9uIENvbmdyZXNzXHUyMDE0YSB3ZWFyeSBjbGVyayBqdWdnbGluZyAxMyByaXZhbCBzdGF0ZSBjdXJyZW5jeSBjaGVzdHMgdW5kZXIgdGhlIEFydGljbGVzIG9mIENvbmZlZGVyYXRpb24uXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1ydWxlc1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJ1bGUtcGlsbFwiPlxuICAgICAgICAgICAgICA8c3Ryb25nPlplcm8gVGF4aW5nIFBvd2VyPC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxzcGFuPlNlbmQgdm9sdW50YXJ5IHJlcXVpc2l0aW9ucy4gU3RhdGVzIG1heSBwYXkgZ29sZCwgd29ydGhsZXNzIHBhcGVyLCBvciBpZ25vcmUgeW91Ljwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJ1bGUtcGlsbFwiPlxuICAgICAgICAgICAgICA8c3Ryb25nPjktb2YtMTMgU3VwZXJtYWpvcml0eTwvc3Ryb25nPlxuICAgICAgICAgICAgICA8c3Bhbj5FdmVyeSBuYXRpb25hbCBiaWxsIHJlcXVpcmVzIDkgc3RhdGUgdm90ZXNcdTIwMTRvciB0cmlnZ2VycyBsZWdpc2xhdGl2ZSBHcmlkbG9jay48L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJydWxlLXBpbGxcIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz5TaGF5c1x1MjAxOSBSZWJlbGxpb248L3N0cm9uZz5cbiAgICAgICAgICAgICAgPHNwYW4+VW5wYWlkIHdhciBkZWJ0ICYgdGFyaWZmIHdhcnMgc3BhcmsgZnJvbnRpZXIgdW5yZXN0IHdpdGggbm8gc3RhbmRpbmcgYXJteS48L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwic3RhcnQtY3RhXCIgaWQ9XCJidG4tc3RhcnQtZ2FtZVwiPkNvbnZlbmUgQ29uZ3Jlc3M8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEb3NzaWVyTW9kYWwoc3RhdGU6IEdhbWVTdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3QgaXNHYW1lT3ZlciA9IHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcbiAgICBjb25zdCBlbnRyaWVzSHRtbCA9XG4gICAgICBzdGF0ZS5kb3NzaWVyLmxlbmd0aCA9PT0gMFxuICAgICAgICA/IGA8ZGl2IGNsYXNzPVwiZG9zc2llci1lbnRyeVwiPlxuICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJkb3NzaWVyLWVudHJ5LXRpdGxlXCI+Tm8gU3RydWN0dXJhbCBGYWlsdXJlcyBMb2dnZWQgWWV0PC9kaXY+XG4gICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRvc3NpZXItZW50cnktZGV0YWlsXCI+QXMgc3RhdGVzIGlnbm9yZSByZXF1aXNpdGlvbnMsIGJsb2NrIDktb2YtMTMgYmlsbHMsIG9yIHdhZ2UgaW50ZXJzdGF0ZSB0YXJpZmYgd2FycywgZWFjaCBzdHJ1Y3R1cmFsIGZsYXcgb2YgdGhlIEFydGljbGVzIG9mIENvbmZlZGVyYXRpb24gd2lsbCBiZSByZWNvcmRlZCBoZXJlLjwvZGl2PlxuICAgICAgICAgICA8L2Rpdj5gXG4gICAgICAgIDogc3RhdGUuZG9zc2llclxuICAgICAgICAgICAgLm1hcChcbiAgICAgICAgICAgICAgKGVudHJ5KSA9PiBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRvc3NpZXItZW50cnlcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJkb3NzaWVyLWVudHJ5LWhlYWRcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJkb3NzaWVyLWVudHJ5LXRpdGxlXCI+JHtlbnRyeS50aXRsZX08L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZG9zc2llci1lbnRyeS1xdHJcIj4ke2VudHJ5LnF1YXJ0ZXJMYWJlbH08L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJkb3NzaWVyLWVudHJ5LWRldGFpbFwiPiR7ZW50cnkuZGV0YWlsfTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRvc3NpZXItZW50cnktMTc4N1wiPiR7ZW50cnkucGhpbGFkZWxwaGlhTGlua308L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYFxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgLmpvaW4oJycpO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJvdmVybGF5LWJhY2tkcm9wXCIgaWQ9XCJkb3NzaWVyLWJhY2tkcm9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkb3NzaWVyLW1vZGFsXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRvc3NpZXItaGVhZGVyXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8aDI+JHtpc0dhbWVPdmVyID8gJzE3ODcgUGhpbGFkZWxwaGlhIFJlZm9ybSBEb3NzaWVyJyA6ICdOZWVkIGZvciBDb25zdGl0dXRpb25hbCBSZWZvcm0gRG9zc2llcid9PC9oMj5cbiAgICAgICAgICAgICAgPHA+JHtcbiAgICAgICAgICAgICAgICBpc0dhbWVPdmVyXG4gICAgICAgICAgICAgICAgICA/IHN0YXRlLmVuZGluZ1JlYXNvblxuICAgICAgICAgICAgICAgICAgOiAnU3RydWN0dXJhbCB3ZWFrbmVzc2VzIG9mIHRoZSBBcnRpY2xlcyBvZiBDb25mZWRlcmF0aW9uIGxvZ2dlZCBkdXJpbmcgeW91ciB0ZW51cmUuJ1xuICAgICAgICAgICAgICB9PC9wPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAke1xuICAgICAgICAgICAgICBpc0dhbWVPdmVyXG4gICAgICAgICAgICAgICAgPyAnJ1xuICAgICAgICAgICAgICAgIDogYDxidXR0b24gY2xhc3M9XCJpY29uLWJ0blwiIGlkPVwiYnRuLWNsb3NlLWRvc3NpZXJcIj5cdTI3MTUgQ2xvc2U8L2J1dHRvbj5gXG4gICAgICAgICAgICB9XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZG9zc2llci1ib2R5XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1ncmlkXCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWNlbGxcIj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicy1sYmxcIj5SZWFjaGVkPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInMtdmFsXCI+JHtzdGF0ZS5xdWFydGVyTGFiZWx9PC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1jZWxsXCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInMtbGJsXCI+QmlsbHMgUGFzc2VkIC8gRmFpbGVkPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInMtdmFsXCI+JHtzdGF0ZS5iaWxsc1Bhc3NlZH0gLyAke3N0YXRlLmJpbGxzRmFpbGVkfTwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktY2VsbFwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzLWxibFwiPklnbm9yZWQgUmVxdWlzaXRpb25zPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInMtdmFsXCI+JHtzdGF0ZS5yZXF1aXNpdGlvbnNJZ25vcmVkfTwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktY2VsbFwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzLWxibFwiPkZhaWx1cmVzIExvZ2dlZDwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzLXZhbFwiPiR7c3RhdGUuZG9zc2llci5sZW5ndGh9PC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICR7ZW50cmllc0h0bWx9XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZG9zc2llci1mb290ZXJcIj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEycHg7Y29sb3I6dmFyKC0taW5rLW11dGVkKTtcIj5cbiAgICAgICAgICAgICAgSGlzdG9yaWNhbCBOb3RlOiBUaGVzZSBleGFjdCB3ZWFrbmVzc2VzIGxlZCA1NSBkZWxlZ2F0ZXMgdG8gZHJhZnQgdGhlIFUuUy4gQ29uc3RpdHV0aW9uIGluIFBoaWxhZGVscGhpYSAoTWF5IDE3ODcpLlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgaXNHYW1lT3ZlclxuICAgICAgICAgICAgICAgID8gYDxidXR0b24gY2xhc3M9XCJzdGFydC1jdGFcIiBpZD1cImJ0bi1yZXN0YXJ0XCIgc3R5bGU9XCJwYWRkaW5nOjhweCAyMHB4O2ZvbnQtc2l6ZToxNXB4O21pbi1oZWlnaHQ6NDBweDtcIj5Db252ZW5lIEFnYWluPC9idXR0b24+YFxuICAgICAgICAgICAgICAgIDogYDxidXR0b24gY2xhc3M9XCJkb3NzaWVyLWJ0blwiIGlkPVwiYnRuLWNsb3NlLWRvc3NpZXItZm9vdFwiPlJldHVybiB0byBDb25ncmVzczwvYnV0dG9uPmBcbiAgICAgICAgICAgIH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kVGl0bGVFdmVudHMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRCdG4gPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1zdGFydC1nYW1lJyk7XG4gICAgc3RhcnRCdG4/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRQbGF5aW5nRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignLnN0YXRlLWNhcmQnKS5mb3JFYWNoKChjYXJkKSA9PiB7XG4gICAgICBjYXJkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBpZCA9IGNhcmQuZGF0YXNldC5zdGF0ZSBhcyBTdGF0ZURhdGFbJ2lkJ10gfCB1bmRlZmluZWQ7XG4gICAgICAgIGlmIChpZCkgdGhpcy5zaW0uc2VsZWN0U3RhdGUoaWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1yZXF1aXNpdGlvbicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnNlbmRSZXF1aXNpdGlvbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tcGF5LWRlYnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5wYXlXYXJEZWJ0KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1uZXh0LXF1YXJ0ZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5hZHZhbmNlUXVhcnRlcigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1iaWxsXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBiaWxsSWQgPSBidG4uZGF0YXNldC5iaWxsIGFzIEJpbGxJZCB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKGJpbGxJZCkgdGhpcy5zaW0ucHJvcG9zZUJpbGwoYmlsbElkKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1hY3Rpb25dJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGFjdGlvbklkID0gYnRuLmRhdGFzZXQuYWN0aW9uIGFzIFRhY3RpY2FsQWN0aW9uSWQgfCB1bmRlZmluZWQ7XG4gICAgICAgIGlmIChhY3Rpb25JZCkgdGhpcy5zaW0ucGVyZm9ybUFjdGlvbihhY3Rpb25JZCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLW9wZW4tZG9zc2llcicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMudG9nZ2xlRG9zc2llcih0cnVlKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLWNsb3NlLWRvc3NpZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnRvZ2dsZURvc3NpZXIoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tY2xvc2UtZG9zc2llci1mb290Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy50b2dnbGVEb3NzaWVyKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXJlc3RhcnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmRvc3NpZXJPcGVuID0gZmFsc2U7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLW11dGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBnYW1lQXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uc3RhdGUpO1xuICAgIH0pO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFRLFFBQVEsR0FBRyxFQUFFLEtBQUssUUFBUTtBQUFBLFlBQ2hFLFNBQVEsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxHQUFHLFFBQVE7QUFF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QUFJLGNBQWM7QUFBQSxRQUNwQixXQUFXLEVBQUUsUUFBUSxPQUFPLEVBQUUsUUFBUSxLQUFLO0FBQ3pDLG9CQUFVLFdBQVc7QUFDckIsY0FBSSxPQUFPLEtBQUssZ0JBQWdCLElBQUksS0FBSztBQUFBLFFBQzNDO0FBQUEsTUFDRjtBQUFBLElBQ0YsQ0FBQztBQUdELFdBQU87QUFBQSxNQUNMO0FBQUEsTUFDQSxNQUFNO0FBQ0osa0JBQVUsa0JBQWtCO0FBQUEsTUFDOUI7QUFBQSxNQUNBLEVBQUUsTUFBTSxLQUFLO0FBQUEsSUFDZjtBQUdBLFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxJQUFJO0FBQUEsTUFDYjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGNBQU0sUUFBUSxXQUFXLE1BQU0sU0FBUyxXQUFXO0FBQ25ELFlBQUksU0FBUyxNQUFNLE1BQU0sU0FBUyxHQUFHO0FBQ25DLG1CQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixrQkFBTSxPQUFPLElBQUksT0FBTyxLQUFLO0FBQUEsVUFDL0I7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLG1CQUFXLE1BQU0sTUFBTSxXQUFXO0FBQUEsTUFDcEM7QUFBQSxNQUNBLFNBQVM7QUFDUCxtQkFBVyxNQUFNLE9BQU8sV0FBVztBQUFBLE1BQ3JDO0FBQUEsTUFDQSxZQUFZO0FBQ1YsWUFBSSxhQUFhO0FBQUEsTUFDbkI7QUFBQSxNQUNBLGtCQUFrQjtBQUNoQixZQUFJLGdCQUFnQjtBQUFBLE1BQ3RCO0FBQUEsTUFDQSxZQUFZLFFBQWdCO0FBQzFCLFlBQUksWUFBWSxNQUFNO0FBQUEsTUFDeEI7QUFBQSxNQUNBLGNBQWMsVUFBNEI7QUFDeEMsWUFBSSxjQUFjLFFBQVE7QUFBQSxNQUM1QjtBQUFBLE1BQ0EsYUFBYTtBQUNYLFlBQUksV0FBVztBQUFBLE1BQ2pCO0FBQUEsTUFDQSxpQkFBaUI7QUFDZixZQUFJLGVBQWU7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsY0FBYyxNQUFnQjtBQUM1QixZQUFJLGNBQWMsSUFBSTtBQUFBLE1BQ3hCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
