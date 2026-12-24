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

  // ../tmp/pf-build-phaser-shim-NaXkD4/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-NaXkD4/phaser-global-shim.cjs"(exports, module) {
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

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/mapData.ts
  var HUB_DEFINITIONS = [
    {
      id: "st_louis",
      name: "St. Louis",
      nx: 0.325,
      ny: 0.255,
      initialFaction: "union",
      isDepot: true,
      isTurningPoint: false,
      isPort: false,
      roleLabel: "Western Coal & Rail Depot",
      initialSupply: 95
    },
    {
      id: "cincinnati",
      name: "Cincinnati",
      nx: 0.515,
      ny: 0.225,
      initialFaction: "union",
      isDepot: true,
      isTurningPoint: false,
      isPort: false,
      roleLabel: "Ohio Foundry & Rail Hub",
      initialSupply: 95
    },
    {
      id: "washington",
      name: "Washington",
      nx: 0.712,
      ny: 0.268,
      initialFaction: "union",
      isDepot: true,
      isTurningPoint: false,
      isCapital: true,
      isPort: false,
      roleLabel: "Union Capital & Telegraph HQ",
      initialSupply: 100
    },
    {
      id: "cairo",
      name: "Cairo",
      nx: 0.378,
      ny: 0.372,
      initialFaction: "union",
      isDepot: false,
      isTurningPoint: false,
      isPort: false,
      roleLabel: "Ohio\u2013Mississippi Confluence",
      initialSupply: 80
    },
    {
      id: "nashville",
      name: "Nashville",
      nx: 0.486,
      ny: 0.442,
      initialFaction: "confederate",
      isDepot: false,
      isTurningPoint: false,
      isPort: false,
      roleLabel: "Tennessee Rail Junction",
      initialSupply: 52
    },
    {
      id: "chattanooga",
      name: "Chattanooga",
      nx: 0.548,
      ny: 0.525,
      initialFaction: "confederate",
      isDepot: false,
      isTurningPoint: false,
      isPort: false,
      roleLabel: "Gateway to the Deep South",
      initialSupply: 64
    },
    {
      id: "richmond",
      name: "Richmond",
      nx: 0.692,
      ny: 0.368,
      initialFaction: "confederate",
      isDepot: false,
      isTurningPoint: false,
      isCapital: true,
      isPort: false,
      roleLabel: "Confederate Capital",
      initialSupply: 92
    },
    {
      id: "vicksburg",
      name: "Vicksburg",
      nx: 0.346,
      ny: 0.612,
      initialFaction: "confederate",
      isDepot: false,
      isTurningPoint: true,
      isPort: false,
      roleLabel: "Key Turning Point \xB7 Mississippi River",
      initialSupply: 76
    },
    {
      id: "atlanta",
      name: "Atlanta",
      nx: 0.576,
      ny: 0.622,
      initialFaction: "confederate",
      isDepot: false,
      isTurningPoint: true,
      isPort: false,
      roleLabel: "Key Turning Point \xB7 Rail Heartland",
      initialSupply: 82
    },
    {
      id: "new_orleans",
      name: "New Orleans",
      nx: 0.362,
      ny: 0.775,
      initialFaction: "confederate",
      isDepot: false,
      isTurningPoint: false,
      isPort: true,
      portShipOffset: { dx: 0, dy: 0.068 },
      roleLabel: "Gulf Cotton Port (Blockade)",
      initialSupply: 68
    },
    {
      id: "savannah",
      name: "Savannah",
      nx: 0.652,
      ny: 0.682,
      initialFaction: "confederate",
      isDepot: false,
      isTurningPoint: false,
      isPort: true,
      portShipOffset: { dx: 0.056, dy: 0.032 },
      roleLabel: "Atlantic Port (Blockade)",
      initialSupply: 70
    },
    {
      id: "charleston",
      name: "Charleston",
      nx: 0.696,
      ny: 0.585,
      initialFaction: "confederate",
      isDepot: false,
      isTurningPoint: false,
      isPort: true,
      portShipOffset: { dx: 0.062, dy: 0.028 },
      roleLabel: "Atlantic Port (Blockade)",
      initialSupply: 74
    }
  ];
  var RAIL_EDGE_DEFINITIONS = [
    { id: "st_louis-cairo", from: "st_louis", to: "cairo", isNorthern: true },
    { id: "st_louis-cincinnati", from: "st_louis", to: "cincinnati", isNorthern: true },
    { id: "cincinnati-washington", from: "cincinnati", to: "washington", isNorthern: true },
    { id: "cincinnati-nashville", from: "cincinnati", to: "nashville", isNorthern: true, riverCrossing: "Ohio" },
    { id: "cairo-nashville", from: "cairo", to: "nashville", isNorthern: false, riverCrossing: "Tennessee" },
    { id: "cairo-vicksburg", from: "cairo", to: "vicksburg", isNorthern: false, riverCrossing: "Mississippi" },
    { id: "washington-richmond", from: "washington", to: "richmond", isNorthern: true, riverCrossing: "Potomac" },
    { id: "nashville-chattanooga", from: "nashville", to: "chattanooga", isNorthern: false },
    { id: "chattanooga-atlanta", from: "chattanooga", to: "atlanta", isNorthern: false },
    { id: "chattanooga-richmond", from: "chattanooga", to: "richmond", isNorthern: false },
    { id: "vicksburg-new_orleans", from: "vicksburg", to: "new_orleans", isNorthern: false, riverCrossing: "Mississippi" },
    { id: "vicksburg-atlanta", from: "vicksburg", to: "atlanta", isNorthern: false },
    { id: "atlanta-savannah", from: "atlanta", to: "savannah", isNorthern: false },
    { id: "atlanta-charleston", from: "atlanta", to: "charleston", isNorthern: false },
    { id: "richmond-charleston", from: "richmond", to: "charleston", isNorthern: false },
    { id: "savannah-charleston", from: "savannah", to: "charleston", isNorthern: false }
  ];
  var RIVER_OVERLAYS = [
    {
      name: "Mississippi River",
      points: [
        { nx: 0.312, ny: 0.09 },
        { nx: 0.325, ny: 0.255 },
        { nx: 0.355, ny: 0.32 },
        { nx: 0.378, ny: 0.372 },
        { nx: 0.352, ny: 0.49 },
        { nx: 0.346, ny: 0.612 },
        { nx: 0.344, ny: 0.7 },
        { nx: 0.362, ny: 0.775 }
      ]
    },
    {
      name: "Ohio River",
      points: [
        { nx: 0.615, ny: 0.165 },
        { nx: 0.56, ny: 0.195 },
        { nx: 0.515, ny: 0.225 },
        { nx: 0.455, ny: 0.295 },
        { nx: 0.415, ny: 0.34 },
        { nx: 0.378, ny: 0.372 }
      ]
    },
    {
      name: "Tennessee River",
      points: [
        { nx: 0.378, ny: 0.372 },
        { nx: 0.43, ny: 0.465 },
        { nx: 0.485, ny: 0.535 },
        { nx: 0.548, ny: 0.525 },
        { nx: 0.595, ny: 0.455 }
      ]
    },
    {
      name: "Potomac River",
      points: [
        { nx: 0.655, ny: 0.215 },
        { nx: 0.712, ny: 0.268 },
        { nx: 0.736, ny: 0.312 }
      ]
    }
  ];
  var HISTORICAL_EVENTS = [
    {
      monthIndex: 0,
      title: "APR 1861 \xB7 ANACONDA PLAN",
      text: "Union industry boasts 22,000 miles of railroad and 90% of U.S. manufacturing. Maintain port blockades to choke Confederate cotton diplomacy."
    },
    {
      monthIndex: 4,
      title: "AUG 1861 \xB7 INTERIOR LINES",
      text: "The Confederacy uses shorter interior rail lines to shift troops rapidly\u2014but mismatched track gauges and partisan raids strain both sides."
    },
    {
      monthIndex: 9,
      title: "JAN 1862 \xB7 U.S. MILITARY RAILROADS",
      text: "Congress authorizes the U.S. Military Railroad & Telegraph Corps. A 3rd Union ironclad squadron joins the coastal blockade!"
    },
    {
      monthIndex: 15,
      title: "JUL 1862 \xB7 WESTERN RIVER DRIVE",
      text: "Control of Cairo, Nashville, and the Mississippi River corridor is vital to split the Confederacy in two."
    },
    {
      monthIndex: 26,
      title: "JUN 1863 \xB7 VICKSBURG CAMPAIGN",
      text: 'Vicksburg is the "Gibraltar of the Mississippi." Severing it halves Confederate reinforcement speed across the theater.'
    },
    {
      monthIndex: 36,
      title: "APR 1864 \xB7 ATLANTA RAIL HEART",
      text: "Four major rail lines converge at Atlanta. Capturing this junction collapses Southern supply distribution."
    },
    {
      monthIndex: 44,
      title: "DEC 1864 \xB7 FINAL LOGISTICAL PUSH",
      text: "With Southern ports strangled and rail junctions severed, press supply lines toward Richmond to end the war."
    }
  ];
  var MONTH_NAMES = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC"
  ];

  // src/simulation/LogisticsSim.ts
  var SECONDS_PER_MONTH = 4.6;
  var MAX_MONTHS = 48;
  var LogisticsSim = class extends eventemitter3_default {
    screen = "title";
    outcome = "none";
    outcomeReason = "";
    speed = 1;
    score = 0;
    hubs = /* @__PURE__ */ new Map();
    edges = /* @__PURE__ */ new Map();
    trains = [];
    repairCrews = [];
    selectedHub = null;
    coal = 85;
    coalShortage = false;
    priorityRailTimer = 0;
    maxSquadrons = 2;
    monthElapsed = 0;
    monthIndex = 0;
    trainsDelivered = 0;
    railsRepaired = 0;
    cooldowns = {
      boost_readiness: 0,
      priority_coal: 0,
      coordinate_offensive: 0
    };
    maxCooldowns = {
      boost_readiness: 9,
      priority_coal: 12,
      coordinate_offensive: 15
    };
    nextUnitId = 1;
    raidTimer = 11;
    floodTimer = 6.5;
    triggeredEvents = /* @__PURE__ */ new Set();
    rngState = 18610412;
    constructor() {
      super();
      this.reset(false);
    }
    rand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967295;
    }
    reset(startPlaying = false) {
      this.screen = startPlaying ? "playing" : "title";
      this.outcome = "none";
      this.outcomeReason = "";
      this.speed = 1;
      this.score = 0;
      this.coal = 85;
      this.coalShortage = false;
      this.priorityRailTimer = 0;
      this.maxSquadrons = 2;
      this.monthElapsed = 0;
      this.monthIndex = 0;
      this.trainsDelivered = 0;
      this.railsRepaired = 0;
      this.selectedHub = null;
      this.trains = [];
      this.repairCrews = [];
      this.nextUnitId = 1;
      this.raidTimer = 11;
      this.floodTimer = 6.5;
      this.triggeredEvents.clear();
      this.rngState = 18610412;
      this.cooldowns = {
        boost_readiness: 0,
        priority_coal: 0,
        coordinate_offensive: 0
      };
      this.hubs.clear();
      for (const def of HUB_DEFINITIONS) {
        this.hubs.set(def.id, {
          ...def,
          faction: def.initialFaction,
          supply: def.initialSupply,
          blockaded: def.id === "new_orleans" || def.id === "charleston",
          raidWarningTimer: 0,
          highlightTimer: 0
        });
      }
      this.edges.clear();
      for (const def of RAIL_EDGE_DEFINITIONS) {
        this.edges.set(def.id, {
          ...def,
          sabotaged: false,
          floodedTimer: 0,
          repairProgress: 0,
          beingRepaired: false
        });
      }
      this.triggeredEvents.add(0);
      if (startPlaying) {
        this.emit("historical_dispatch", {
          title: HISTORICAL_EVENTS[0].title,
          text: HISTORICAL_EVENTS[0].text
        });
      }
      this.emit("state_changed", this.getSnapshot());
    }
    startGame() {
      if (this.screen !== "playing") {
        this.reset(true);
      }
    }
    setSpeed(speed) {
      this.speed = speed;
      this.emit("state_changed", this.getSnapshot());
    }
    getSeason(monthIdx = this.monthIndex) {
      const calMonth = (3 + monthIdx) % 12;
      if (calMonth >= 2 && calMonth <= 4) return "spring";
      if (calMonth >= 5 && calMonth <= 7) return "summer";
      if (calMonth >= 8 && calMonth <= 10) return "autumn";
      return "winter";
    }
    getDateLabel(monthIdx = this.monthIndex) {
      const totalMonths = 3 + monthIdx;
      const year = 1861 + Math.floor(totalMonths / 12);
      const calMonth = totalMonths % 12;
      return `${MONTH_NAMES[calMonth]} ${year}`;
    }
    getActiveBlockades() {
      let count = 0;
      for (const h of this.hubs.values()) {
        if (h.isPort && (h.blockaded || h.faction === "union")) {
          count++;
        }
      }
      return count;
    }
    getCsaReinforceRate() {
      let rate = 1;
      const vicksburg = this.hubs.get("vicksburg");
      const atlanta = this.hubs.get("atlanta");
      if (vicksburg && vicksburg.faction === "union") rate *= 0.5;
      if (atlanta && atlanta.faction === "union") rate *= 0.5;
      const blockades = this.getActiveBlockades();
      const blockadePenalty = 1 - blockades * 0.1;
      return Math.max(0.15, rate * blockadePenalty);
    }
    getEdgeBetween(a, b) {
      for (const edge of this.edges.values()) {
        if (edge.from === a && edge.to === b || edge.from === b && edge.to === a) {
          return edge;
        }
      }
      return void 0;
    }
    findRailPath(from, to) {
      if (from === to) return null;
      const queue = [[from]];
      const visited = /* @__PURE__ */ new Set([from]);
      while (queue.length > 0) {
        const path = queue.shift();
        const curr = path[path.length - 1];
        if (curr === to) return path;
        const currHub = this.hubs.get(curr);
        if (curr !== from && currHub && currHub.faction !== "union") {
          continue;
        }
        for (const edge of this.edges.values()) {
          if (edge.sabotaged) continue;
          let next = null;
          if (edge.from === curr) next = edge.to;
          else if (edge.to === curr) next = edge.from;
          if (!next || visited.has(next)) continue;
          const nextHub = this.hubs.get(next);
          if (!nextHub) continue;
          if (nextHub.faction === "union" || next === to) {
            visited.add(next);
            queue.push([...path, next]);
          }
        }
      }
      return null;
    }
    selectHub(hubId) {
      this.selectedHub = hubId;
      this.emit("state_changed", this.getSnapshot());
    }
    handleHubClick(hubId) {
      if (this.screen !== "playing") return { action: "ignored", ok: false };
      const clicked = this.hubs.get(hubId);
      if (!clicked) return { action: "none", ok: false };
      if (this.selectedHub && this.selectedHub !== hubId) {
        const origin = this.hubs.get(this.selectedHub);
        if (origin && origin.faction === "union") {
          const sent = this.dispatchTrain(this.selectedHub, hubId);
          if (sent) {
            return { action: "dispatch", ok: true };
          }
        }
      }
      if (clicked.faction === "confederate") {
        if (clicked.isPort && this.selectedHub === hubId) {
          const ok = this.toggleBlockade(hubId);
          return { action: "blockade", ok };
        }
        const bestOrigin = this.findNearestUnionOrigin(hubId);
        if (bestOrigin) {
          const sent = this.dispatchTrain(bestOrigin, hubId);
          if (sent) {
            this.selectedHub = bestOrigin;
            return { action: "auto_dispatch", ok: true };
          }
        }
        this.selectedHub = hubId;
        this.emit("state_changed", this.getSnapshot());
        return { action: "select", ok: true };
      }
      this.selectedHub = hubId;
      this.emit("state_changed", this.getSnapshot());
      return { action: "select", ok: true };
    }
    findNearestUnionOrigin(target) {
      let bestHub = null;
      let bestLen = Infinity;
      for (const h of this.hubs.values()) {
        if (h.faction !== "union" || h.supply < 20) continue;
        const path = this.findRailPath(h.id, target);
        if (path && path.length < bestLen) {
          bestLen = path.length;
          bestHub = h.id;
        }
      }
      return bestHub;
    }
    dispatchTrain(from, to) {
      if (this.screen !== "playing") return false;
      const origin = this.hubs.get(from);
      const target = this.hubs.get(to);
      if (!origin || !target || origin.faction !== "union") return false;
      const path = this.findRailPath(from, to);
      if (!path || path.length < 2) {
        this.emit("telegraph_sent", {
          type: "boost_readiness",
          message: `No intact rail route from ${origin.name} to ${target.name} \u2014 repair sabotaged rails first!`
        });
        return false;
      }
      const coalCost = 12;
      if (this.coal < coalCost) {
        this.coalShortage = true;
        this.emit("coal_shortage", true);
        this.emit("telegraph_sent", {
          type: "priority_coal",
          message: "Coal reserve too low to dispatch! Use [2] Coal Surge or wait for Northern depots."
        });
        return false;
      }
      if (this.trains.length >= 10) return false;
      this.coal = Math.max(0, this.coal - coalCost);
      const cargo = target.faction === "confederate" ? "munitions" : origin.isDepot ? "coal" : "supply";
      const train = {
        id: this.nextUnitId++,
        path,
        segmentIndex: 0,
        progress: 0,
        cargo,
        haltedByCoal: false,
        originHub: from,
        targetHub: to
      };
      this.trains.push(train);
      origin.highlightTimer = 0.6;
      this.emit("train_dispatched", train);
      this.emit("state_changed", this.getSnapshot());
      return true;
    }
    repairEdge(edgeId) {
      if (this.screen !== "playing") return false;
      const edge = this.edges.get(edgeId);
      if (!edge || !edge.sabotaged || edge.beingRepaired) return false;
      edge.beingRepaired = true;
      edge.repairProgress = 0;
      this.repairCrews.push({
        id: this.nextUnitId++,
        edgeId,
        progress: 0
      });
      this.emit("state_changed", this.getSnapshot());
      return true;
    }
    toggleBlockade(portId) {
      if (this.screen !== "playing") return false;
      const port = this.hubs.get(portId);
      if (!port || !port.isPort || port.faction === "union") return false;
      if (port.blockaded) {
        port.blockaded = false;
        this.emit("blockade_changed", port);
        this.emit("state_changed", this.getSnapshot());
        return true;
      }
      let used = 0;
      for (const h of this.hubs.values()) {
        if (h.isPort && h.faction === "confederate" && h.blockaded) used++;
      }
      if (used >= this.maxSquadrons) {
        this.emit("telegraph_sent", {
          type: "boost_readiness",
          message: `All ${this.maxSquadrons} Ironclad Squadrons deployed! Unassign another port or wait for 1862 naval expansion.`
        });
        return false;
      }
      port.blockaded = true;
      this.emit("blockade_changed", port);
      this.emit("state_changed", this.getSnapshot());
      return true;
    }
    sendTelegraph(type) {
      if (this.screen !== "playing") return false;
      if (this.cooldowns[type] > 0) return false;
      this.cooldowns[type] = this.maxCooldowns[type];
      let message = "";
      if (type === "boost_readiness") {
        const selected = this.selectedHub ? this.hubs.get(this.selectedHub) : null;
        if (selected && selected.faction === "union") {
          selected.supply = Math.min(100, selected.supply + 28);
          selected.highlightTimer = 1.2;
          message = `Telegraph to ${selected.name}: Garrison readiness surged (+28%).`;
        } else {
          for (const h of this.hubs.values()) {
            if (h.faction === "union") {
              h.supply = Math.min(100, h.supply + 15);
              h.highlightTimer = 1;
            }
          }
          message = "Telegraph to all Union depots: General readiness boosted (+15%).";
        }
        this.score += 20;
      } else if (type === "priority_coal") {
        this.coal = Math.min(100, this.coal + 36);
        this.priorityRailTimer = 10;
        if (this.coalShortage && this.coal >= 10) {
          this.coalShortage = false;
          this.emit("coal_shortage", false);
        }
        for (const t of this.trains) t.haltedByCoal = false;
        message = "Priority Rail Telegraph: +36 Coal delivered & 1.45\xD7 train/repair speed for 10s!";
        this.score += 25;
      } else if (type === "coordinate_offensive") {
        const blockadeBonus = this.getActiveBlockades() * 4;
        const struck = [];
        for (const h of this.hubs.values()) {
          if (h.faction !== "confederate") continue;
          const connectedToUnion = Array.from(this.edges.values()).some((e) => {
            if (e.sabotaged) return false;
            const otherId = e.from === h.id ? e.to : e.to === h.id ? e.from : null;
            if (!otherId) return false;
            return this.hubs.get(otherId)?.faction === "union";
          });
          if (connectedToUnion) {
            const dmg = 18 + blockadeBonus;
            h.supply = Math.max(0, h.supply - dmg);
            h.highlightTimer = 1.1;
            struck.push(h.name);
            if (h.supply <= 0) {
              this.captureHub(h);
            }
          }
        }
        message = struck.length > 0 ? `Coordinated Offensive Telegram! Frontline pressure on ${struck.join(", ")}.` : "No intact frontline rail connection for offensive \u2014 repair tracks first!";
        this.score += 35;
      }
      this.emit("telegraph_sent", { type, message });
      this.emit("state_changed", this.getSnapshot());
      return true;
    }
    step(dtSeconds) {
      if (this.screen !== "playing" || this.speed === 0) return;
      const dt = Math.min(dtSeconds, 0.25) * this.speed;
      if (dt <= 0) return;
      this.monthElapsed += dt;
      while (this.monthElapsed >= SECONDS_PER_MONTH) {
        this.monthElapsed -= SECONDS_PER_MONTH;
        this.monthIndex++;
        this.onMonthAdvance();
        if (this.screen !== "playing") return;
      }
      const season = this.getSeason();
      for (const key of Object.keys(this.cooldowns)) {
        if (this.cooldowns[key] > 0) {
          this.cooldowns[key] = Math.max(0, this.cooldowns[key] - dt);
        }
      }
      if (this.priorityRailTimer > 0) {
        this.priorityRailTimer = Math.max(0, this.priorityRailTimer - dt);
      }
      for (const h of this.hubs.values()) {
        if (h.raidWarningTimer > 0) h.raidWarningTimer = Math.max(0, h.raidWarningTimer - dt);
        if (h.highlightTimer > 0) h.highlightTimer = Math.max(0, h.highlightTimer - dt);
      }
      const winterFactor = season === "winter" ? 0.65 : 1;
      let coalIncome = 0;
      for (const h of this.hubs.values()) {
        if (h.faction === "union" && h.isDepot) {
          coalIncome += 1.35 * winterFactor;
        }
      }
      const activeTrainBurn = this.trains.length * 0.75 * (season === "winter" ? 1.3 : 1);
      this.coal = Math.max(0, Math.min(100, this.coal + (coalIncome - activeTrainBurn) * dt));
      if (this.coal <= 0.5 && !this.coalShortage) {
        this.coalShortage = true;
        for (const t of this.trains) t.haltedByCoal = true;
        this.emit("coal_shortage", true);
      } else if (this.coalShortage && this.coal >= 10) {
        this.coalShortage = false;
        for (const t of this.trains) t.haltedByCoal = false;
        this.emit("coal_shortage", false);
      }
      const csaRate = this.getCsaReinforceRate();
      for (const h of this.hubs.values()) {
        if (h.faction === "union") {
          const regen = h.isDepot ? 2.4 : 0.6;
          h.supply = Math.min(100, h.supply + regen * dt);
        } else {
          const portBoost = h.isPort && !h.blockaded ? 1.5 : 1;
          const regen = 1.65 * csaRate * portBoost;
          h.supply = Math.min(100, h.supply + regen * dt);
        }
      }
      for (const edge of this.edges.values()) {
        if (edge.floodedTimer > 0) {
          edge.floodedTimer = Math.max(0, edge.floodedTimer - dt);
        }
      }
      if (season === "spring") {
        this.floodTimer -= dt;
        if (this.floodTimer <= 0) {
          this.floodTimer = 7.5 + this.rand() * 4;
          const riverEdges = Array.from(this.edges.values()).filter(
            (e) => e.riverCrossing && e.floodedTimer <= 0 && !e.sabotaged
          );
          if (riverEdges.length > 0) {
            const picked = riverEdges[Math.floor(this.rand() * riverEdges.length)];
            picked.floodedTimer = 7.5;
            this.emit("bridge_flooded", picked);
          }
        }
      }
      this.raidTimer -= dt * (season === "summer" ? 1.25 : 1);
      if (this.raidTimer <= 0) {
        this.raidTimer = 12.5 + this.rand() * 5;
        this.triggerPartisanRaid();
      }
      const repairSpeedMult = this.priorityRailTimer > 0 ? 1.5 : 1;
      for (let i = this.repairCrews.length - 1; i >= 0; i--) {
        const crew = this.repairCrews[i];
        const edge = this.edges.get(crew.edgeId);
        if (!edge) {
          this.repairCrews.splice(i, 1);
          continue;
        }
        crew.progress += dt * 0.32 * repairSpeedMult;
        edge.repairProgress = Math.min(1, crew.progress);
        if (crew.progress >= 1) {
          edge.sabotaged = false;
          edge.beingRepaired = false;
          edge.repairProgress = 0;
          this.railsRepaired++;
          this.score += 40;
          this.repairCrews.splice(i, 1);
          this.emit("rail_repaired", edge);
        }
      }
      const priorityMult = this.priorityRailTimer > 0 ? 1.45 : 1;
      for (let i = this.trains.length - 1; i >= 0; i--) {
        const train = this.trains[i];
        if (this.coalShortage) {
          train.haltedByCoal = true;
          continue;
        }
        train.haltedByCoal = false;
        const a = train.path[train.segmentIndex];
        const b = train.path[train.segmentIndex + 1];
        const edge = this.getEdgeBetween(a, b);
        if (!edge || edge.sabotaged) {
          this.trains.splice(i, 1);
          this.emit("cargo_lost", { edgeId: edge?.id ?? "", hubId: b });
          continue;
        }
        let segSpeed = 0.42 * priorityMult;
        if (season === "winter" && edge.isNorthern) segSpeed *= 0.52;
        if (edge.floodedTimer > 0) segSpeed *= 0.16;
        train.progress += dt * segSpeed;
        if (train.progress >= 1) {
          train.progress -= 1;
          train.segmentIndex++;
          if (train.segmentIndex >= train.path.length - 1) {
            this.trains.splice(i, 1);
            this.onTrainArrived(train);
          }
        }
      }
      this.checkWinLoss();
      this.emit("state_changed", this.getSnapshot());
    }
    onMonthAdvance() {
      if (this.monthIndex === 9) {
        this.maxSquadrons = 3;
      }
      for (const ev of HISTORICAL_EVENTS) {
        if (ev.monthIndex === this.monthIndex && !this.triggeredEvents.has(ev.monthIndex)) {
          this.triggeredEvents.add(ev.monthIndex);
          this.emit("historical_dispatch", { title: ev.title, text: ev.text });
        }
      }
      if (this.monthIndex >= MAX_MONTHS) {
        this.checkWinLoss(true);
      }
    }
    triggerPartisanRaid() {
      let currentSabotaged = 0;
      for (const e of this.edges.values()) {
        if (e.sabotaged) currentSabotaged++;
      }
      if (currentSabotaged >= 2) return;
      const candidates = Array.from(this.edges.values()).filter((e) => {
        if (e.sabotaged || e.beingRepaired) return false;
        const ha2 = this.hubs.get(e.from);
        const hb2 = this.hubs.get(e.to);
        if (!ha2 || !hb2) return false;
        return ha2.faction === "union" || hb2.faction === "union";
      });
      if (candidates.length === 0) return;
      const targetEdge = candidates[Math.floor(this.rand() * candidates.length)];
      targetEdge.sabotaged = true;
      targetEdge.repairProgress = 0;
      const ha = this.hubs.get(targetEdge.from);
      const hb = this.hubs.get(targetEdge.to);
      if (ha) ha.raidWarningTimer = 3;
      if (hb) hb.raidWarningTimer = 3;
      for (let i = this.trains.length - 1; i >= 0; i--) {
        const t = this.trains[i];
        const ta = t.path[t.segmentIndex];
        const tb = t.path[t.segmentIndex + 1];
        if (ta === targetEdge.from && tb === targetEdge.to || ta === targetEdge.to && tb === targetEdge.from) {
          this.trains.splice(i, 1);
          this.emit("cargo_lost", { edgeId: targetEdge.id, hubId: tb });
        }
      }
      this.emit("rail_sabotaged", targetEdge);
    }
    onTrainArrived(train) {
      const dest = this.hubs.get(train.targetHub);
      if (!dest) return;
      this.trainsDelivered++;
      let captured = false;
      let delta = 0;
      if (dest.faction === "union") {
        delta = 24;
        dest.supply = Math.min(100, dest.supply + delta);
        if (train.cargo === "coal") {
          this.coal = Math.min(100, this.coal + 12);
        }
        this.score += 45;
      } else {
        const blockadeBonus = this.getActiveBlockades() * 4;
        delta = -(28 + blockadeBonus);
        dest.supply = Math.max(0, dest.supply + delta);
        this.score += 65;
        if (dest.supply <= 0) {
          this.captureHub(dest);
          captured = true;
        }
      }
      dest.highlightTimer = 1;
      this.emit("train_arrived", { train, captured, hubId: dest.id, delta });
    }
    captureHub(hub) {
      hub.faction = "union";
      hub.supply = 60;
      hub.blockaded = false;
      this.score += hub.isTurningPoint || hub.isCapital ? 500 : 220;
      this.emit("hub_captured", hub);
      if (hub.id === "vicksburg") {
        this.emit("turning_point", {
          hub,
          title: "TURNING POINT: VICKSBURG FALLS!",
          body: "The Mississippi River corridor is severed! Confederate reinforcement speed drops by 50%."
        });
      } else if (hub.id === "atlanta") {
        this.emit("turning_point", {
          hub,
          title: "TURNING POINT: ATLANTA CAPTURED!",
          body: "The Southern rail heartland collapses! Confederate reinforcement speed drops by 50%."
        });
      } else if (hub.id === "richmond") {
        this.emit("turning_point", {
          hub,
          title: "RICHMOND FALLS!",
          body: "The Confederate capital is secured by Union rail and telegraph logistics."
        });
      }
    }
    checkWinLoss(timeUp = false) {
      if (this.screen !== "playing") return;
      let unionCount = 0;
      for (const h of this.hubs.values()) {
        if (h.faction === "union") unionCount++;
      }
      const vicksburg = this.hubs.get("vicksburg")?.faction === "union";
      const atlanta = this.hubs.get("atlanta")?.faction === "union";
      const richmond = this.hubs.get("richmond")?.faction === "union";
      if (richmond || vicksburg && atlanta && unionCount >= 8) {
        this.screen = "gameover";
        this.outcome = "victory";
        this.outcomeReason = richmond ? "Richmond has fallen! Superior Union rail networks, telegraph command, and the Anaconda blockade ended the war." : "Both Vicksburg and Atlanta have fallen, triggering a total Confederate supply collapse across the theater!";
        this.score += (MAX_MONTHS - this.monthIndex) * 20;
        this.emit("game_over", this.getSnapshot());
        return;
      }
      if (timeUp) {
        if (unionCount >= 8 && (vicksburg || atlanta)) {
          this.screen = "gameover";
          this.outcome = "victory";
          this.outcomeReason = "By April 1865, Union industrial capacity and secured rail junctions overwhelmed Confederate interior lines.";
        } else {
          this.screen = "gameover";
          this.outcome = "defeat";
          this.outcomeReason = "April 1865 arrived with key Confederate rail junctions still intact. Sever Vicksburg and Atlanta earlier to collapse enemy supply!";
        }
        this.emit("game_over", this.getSnapshot());
      }
    }
    getSnapshot() {
      let unionHubsCount = 0;
      for (const h of this.hubs.values()) {
        if (h.faction === "union") unionHubsCount++;
      }
      let sabotagedEdges = 0;
      for (const e of this.edges.values()) {
        if (e.sabotaged) sabotagedEdges++;
      }
      const activeBlockades = this.getActiveBlockades();
      const blockadePercent = Math.round(activeBlockades / 3 * 100);
      const vicksburgCaptured = this.hubs.get("vicksburg")?.faction === "union";
      const atlantaCaptured = this.hubs.get("atlanta")?.faction === "union";
      const richmondCaptured = this.hubs.get("richmond")?.faction === "union";
      const capturedSouthern = Math.max(0, unionHubsCount - 4);
      const unionRailMiles = 22e3 + capturedSouthern * 950;
      const csaRailMiles = Math.max(1200, 9e3 - capturedSouthern * 950);
      return {
        screen: this.screen,
        outcome: this.outcome,
        outcomeReason: this.outcomeReason,
        score: Math.round(this.score),
        lives: Math.round(this.coal),
        monthIndex: this.monthIndex,
        dateLabel: this.getDateLabel(),
        season: this.getSeason(),
        speed: this.speed,
        coal: Math.round(this.coal),
        coalShortage: this.coalShortage,
        priorityRailTimer: Number(this.priorityRailTimer.toFixed(1)),
        maxSquadrons: this.maxSquadrons,
        activeBlockades,
        blockadePercent,
        unionRailMiles,
        csaRailMiles,
        csaReinforceRate: Math.round(this.getCsaReinforceRate() * 100),
        vicksburgCaptured,
        atlantaCaptured,
        richmondCaptured,
        unionHubsCount,
        totalHubsCount: this.hubs.size,
        trainsDelivered: this.trainsDelivered,
        railsRepaired: this.railsRepaired,
        activeTrains: this.trains.length,
        sabotagedEdges,
        selectedHub: this.selectedHub,
        player: {
          selectedHub: this.selectedHub,
          coal: Math.round(this.coal),
          trainsDelivered: this.trainsDelivered
        }
      };
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onAudioSfx;
    mapImage;
    mapRect = { x: 0, y: 0, width: 1280, height: 640 };
    riverGfx;
    railGfx;
    fxGfx;
    hubVisuals = /* @__PURE__ */ new Map();
    edgeHitZones = /* @__PURE__ */ new Map();
    trainSprites = /* @__PURE__ */ new Map();
    trainWarnings = /* @__PURE__ */ new Map();
    repairSprites = /* @__PURE__ */ new Map();
    raiderMarkers = /* @__PURE__ */ new Map();
    floatingNotices = [];
    animTime = 0;
    boundResize;
    constructor() {
      super({ key: "MapScene" });
    }
    bindSim(sim, onAudioSfx) {
      this.sim = sim;
      this.onAudioSfx = onAudioSfx;
    }
    preload() {
      this.load.image("map_desk", "assets/backgrounds/map_desk.png");
      this.load.image("locomotive_union", "assets/sprites/locomotive_union.png");
      this.load.image("ironclad_ship", "assets/sprites/ironclad_ship.png");
      this.load.image("repair_crew", "assets/sprites/repair_crew.png");
      this.load.image("raider_marker", "assets/sprites/raider_marker.png");
    }
    create() {
      this.cameras.main.setBackgroundColor("#1b110b");
      this.hubVisuals.clear();
      this.edgeHitZones.clear();
      this.trainSprites.clear();
      this.trainWarnings.clear();
      this.repairSprites.clear();
      this.raiderMarkers.clear();
      this.floatingNotices = [];
      this.mapImage = this.add.image(0, 0, "map_desk").setOrigin(0, 0).setDepth(0);
      this.riverGfx = this.add.graphics().setDepth(2);
      this.railGfx = this.add.graphics().setDepth(4);
      this.fxGfx = this.add.graphics().setDepth(14);
      this.mapImage.setInteractive();
      this.mapImage.on("pointerdown", () => {
        if (this.sim && this.sim.screen === "playing" && this.sim.selectedHub) {
          this.sim.selectHub(null);
        }
      });
      this.createEdgeHitZones();
      this.createHubVisuals();
      this.bindSimEvents();
      this.layoutMap(this.scale.width, this.scale.height);
      this.boundResize = (gameSize) => {
        this.layoutMap(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.boundResize);
      this.events.once("shutdown", () => {
        if (this.boundResize) {
          this.scale.off("resize", this.boundResize);
        }
        this.unbindSimEvents();
      });
    }
    simListeners = [];
    addSimListener(event, fn) {
      if (!this.sim) return;
      this.sim.on(event, fn);
      this.simListeners.push({ event, fn });
    }
    unbindSimEvents() {
      if (!this.sim) return;
      for (const item of this.simListeners) {
        this.sim.off(item.event, item.fn);
      }
      this.simListeners = [];
    }
    bindSimEvents() {
      this.unbindSimEvents();
      this.addSimListener("train_dispatched", (train) => {
        this.onAudioSfx?.("whistle");
        const hub = this.sim.hubs.get(train.originHub);
        if (hub) {
          const pt = this.normToWorld(hub.nx, hub.ny);
          this.spawnNotice(pt.x, pt.y - 26, "TRAIN DISPATCHED", "#f5cf7a");
        }
      });
      this.addSimListener("train_arrived", ({ hubId, captured, delta }) => {
        const hub = this.sim.hubs.get(hubId);
        if (!hub) return;
        const pt = this.normToWorld(hub.nx, hub.ny);
        if (captured) {
          this.onAudioSfx?.("capture");
          this.spawnNotice(pt.x, pt.y - 34, `${hub.name.toUpperCase()} SECURED!`, "#8ee884");
        } else if (delta > 0) {
          this.onAudioSfx?.("ui");
          this.spawnNotice(pt.x, pt.y - 26, `+${delta} SUPPLY`, "#94d0ff");
        } else {
          this.onAudioSfx?.("blockade");
          this.spawnNotice(pt.x, pt.y - 26, `${delta} CSA GARRISON`, "#ff9c7a");
        }
      });
      this.addSimListener("rail_sabotaged", (edge) => {
        this.onAudioSfx?.("raid");
        const mid = this.getEdgeMidpoint(edge);
        this.spawnNotice(mid.x, mid.y - 22, "PARTISAN RAID! CLICK TO REPAIR", "#ff6e5c");
      });
      this.addSimListener("cargo_lost", ({ hubId }) => {
        const hub = this.sim.hubs.get(hubId);
        if (hub) {
          const pt = this.normToWorld(hub.nx, hub.ny);
          this.spawnNotice(pt.x, pt.y - 28, "CARGO LOST!", "#ff5747");
        }
      });
      this.addSimListener("rail_repaired", (edge) => {
        this.onAudioSfx?.("repair");
        const mid = this.getEdgeMidpoint(edge);
        this.spawnNotice(mid.x, mid.y - 20, "GAUGE REPAIRED!", "#95e08d");
      });
      this.addSimListener("bridge_flooded", (edge) => {
        const mid = this.getEdgeMidpoint(edge);
        this.spawnNotice(mid.x, mid.y - 20, `${edge.riverCrossing?.toUpperCase()} FLOOD!`, "#87d8ff");
      });
      this.addSimListener("blockade_changed", (hub) => {
        this.onAudioSfx?.("blockade");
        const pt = this.normToWorld(hub.nx, hub.ny);
        this.spawnNotice(
          pt.x,
          pt.y - 26,
          hub.blockaded ? "BLOCKADE ACTIVE" : "SQUADRON RECALLED",
          hub.blockaded ? "#8cc9ff" : "#e0b878"
        );
      });
      this.addSimListener("coal_shortage", (active) => {
        if (active) {
          this.onAudioSfx?.("raid");
          this.spawnNotice(
            this.mapRect.x + this.mapRect.width * 0.5,
            this.mapRect.y + this.mapRect.height * 0.25,
            "COAL SHORTAGE! TRAINS HALTED",
            "#ff6e5c"
          );
        }
      });
    }
    createEdgeHitZones() {
      if (!this.sim) return;
      for (const edge of this.sim.edges.values()) {
        const zone = this.add.zone(0, 0, 56, 56).setDepth(9).setInteractive({ useHandCursor: true });
        zone.on("pointerdown", (pointer) => {
          pointer.event.stopPropagation();
          if (edge.sabotaged && !edge.beingRepaired) {
            const ok = this.sim.repairEdge(edge.id);
            if (ok) {
              this.onAudioSfx?.("repair");
              const mid = this.getEdgeMidpoint(edge);
              this.spawnNotice(mid.x, mid.y - 18, "REPAIR CREW SENT", "#f0cb78");
            }
          }
        });
        this.edgeHitZones.set(edge.id, zone);
      }
    }
    createHubVisuals() {
      if (!this.sim) return;
      for (const hub of this.sim.hubs.values()) {
        const container = this.add.container(0, 0).setDepth(10);
        const selectRing = this.add.circle(0, 0, 22, 16103746, 0).setStrokeStyle(3, 16109434, 0);
        const outerRing = this.add.circle(0, 0, 15, 2233869, 0.95).setStrokeStyle(2.5, 13936210, 1);
        const innerCore = this.add.circle(0, 0, 10, 3896232, 1);
        const supplyArc = this.add.graphics();
        const badgeChar = hub.isTurningPoint ? "\u2605" : hub.isCapital ? "\u25C6" : hub.isPort ? "\u2693" : hub.isDepot ? "\u2699" : "";
        const badgeText = this.add.text(0, 0, badgeChar, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#fff6dc"
        }).setOrigin(0.5);
        const labelText = this.add.text(0, 22, hub.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#f7ebd2"
        }).setOrigin(0.5);
        const labelBg = this.add.rectangle(0, 22, labelText.width + 12, 18, 1970955, 0.88).setStrokeStyle(1, 10253879, 0.85).setOrigin(0.5);
        container.add([selectRing, outerRing, innerCore, supplyArc, badgeText, labelBg, labelText]);
        const hitArea = new import_phaser.default.Geom.Circle(0, 0, 24);
        container.setInteractive(hitArea, import_phaser.default.Geom.Circle.Contains);
        if (container.input) container.input.cursor = "pointer";
        container.on("pointerdown", (pointer) => {
          pointer.event.stopPropagation();
          const res = this.sim.handleHubClick(hub.id);
          if (res.action === "select") {
            this.onAudioSfx?.("ui");
          }
        });
        let shipSprite;
        let shipZone;
        if (hub.isPort) {
          shipSprite = this.add.image(0, 0, "ironclad_ship").setDepth(11).setScale(0.24);
          shipZone = this.add.zone(0, 0, 52, 52).setDepth(12).setInteractive({ useHandCursor: true });
          shipZone.on("pointerdown", (pointer) => {
            pointer.event.stopPropagation();
            this.sim.toggleBlockade(hub.id);
          });
        }
        this.hubVisuals.set(hub.id, {
          id: hub.id,
          container,
          outerRing,
          innerCore,
          selectRing,
          supplyArc,
          badgeText,
          labelBg,
          labelText,
          shipSprite,
          shipZone
        });
      }
    }
    layoutMap(viewW, viewH) {
      const topReserve = viewH < 450 ? 48 : 60;
      const bottomReserve = viewH < 450 ? 64 : 88;
      const availW = Math.max(320, viewW);
      const availH = Math.max(220, viewH - topReserve - bottomReserve);
      const mapAspect = 2048 / 1024;
      let drawW = availW;
      let drawH = drawW / mapAspect;
      if (drawH > availH) {
        drawH = availH;
        drawW = drawH * mapAspect;
      }
      const zoomFill = Math.min(availW / drawW, availH / drawH);
      drawW *= zoomFill;
      drawH *= zoomFill;
      const mapX = Math.round((viewW - drawW) * 0.5);
      const mapY = Math.round(topReserve + (availH - drawH) * 0.5);
      this.mapRect = { x: mapX, y: mapY, width: drawW, height: drawH };
      this.mapImage.setPosition(mapX, mapY).setDisplaySize(drawW, drawH);
      const hubScale = import_phaser.default.Math.Clamp(drawH / 560, 0.72, 1.15);
      for (const vis of this.hubVisuals.values()) {
        const hub = this.sim.hubs.get(vis.id);
        if (!hub) continue;
        const pt = this.normToWorld(hub.nx, hub.ny);
        vis.container.setPosition(pt.x, pt.y).setScale(hubScale);
        if (vis.shipSprite && vis.shipZone && hub.portShipOffset) {
          const spt = this.normToWorld(
            hub.nx + hub.portShipOffset.dx,
            hub.ny + hub.portShipOffset.dy
          );
          vis.shipSprite.setPosition(spt.x, spt.y).setScale(0.22 * hubScale);
          vis.shipZone.setPosition(spt.x, spt.y);
        }
      }
      for (const edge of this.sim.edges.values()) {
        const zone = this.edgeHitZones.get(edge.id);
        if (!zone) continue;
        const mid = this.getEdgeMidpoint(edge);
        zone.setPosition(mid.x, mid.y);
      }
    }
    normToWorld(nx, ny) {
      return {
        x: this.mapRect.x + nx * this.mapRect.width,
        y: this.mapRect.y + ny * this.mapRect.height
      };
    }
    getEdgeMidpoint(edge) {
      const ha = this.sim.hubs.get(edge.from);
      const hb = this.sim.hubs.get(edge.to);
      const pa = this.normToWorld(ha.nx, ha.ny);
      const pb = this.normToWorld(hb.nx, hb.ny);
      return { x: (pa.x + pb.x) * 0.5, y: (pa.y + pb.y) * 0.5 };
    }
    spawnNotice(x, y, text, color) {
      const t = this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color,
        stroke: "#1b110b",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(20);
      this.floatingNotices.push({ text: t, life: 0, maxLife: 1.8 });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      if (this.sim) {
        this.sim.step(dt);
        this.renderRivers();
        this.renderRails();
        this.renderHubs();
        this.renderTrains();
        this.renderRepairCrews();
        this.renderRaiders();
      }
      for (let i = this.floatingNotices.length - 1; i >= 0; i--) {
        const n = this.floatingNotices[i];
        n.life += dt;
        n.text.y -= dt * 22;
        n.text.setAlpha(Math.max(0, 1 - n.life / n.maxLife));
        if (n.life >= n.maxLife) {
          n.text.destroy();
          this.floatingNotices.splice(i, 1);
        }
      }
    }
    renderRivers() {
      this.riverGfx.clear();
      const isSpring = this.sim.getSeason() === "spring";
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 2.5);
      for (const river of RIVER_OVERLAYS) {
        this.riverGfx.lineStyle(isSpring ? 7.5 : 5.5, 3894924, isSpring ? 0.42 + pulse * 0.12 : 0.34);
        this.riverGfx.beginPath();
        river.points.forEach((p, idx) => {
          const w = this.normToWorld(p.nx, p.ny);
          if (idx === 0) this.riverGfx.moveTo(w.x, w.y);
          else this.riverGfx.lineTo(w.x, w.y);
        });
        this.riverGfx.strokePath();
        this.riverGfx.lineStyle(2, 8304345, 0.45);
        this.riverGfx.beginPath();
        river.points.forEach((p, idx) => {
          const w = this.normToWorld(p.nx, p.ny);
          if (idx === 0) this.riverGfx.moveTo(w.x, w.y);
          else this.riverGfx.lineTo(w.x, w.y);
        });
        this.riverGfx.strokePath();
      }
    }
    renderRails() {
      this.railGfx.clear();
      this.fxGfx.clear();
      const season = this.sim.getSeason();
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 5);
      const dashOffset = this.animTime * 28 % 16;
      for (const edge of this.sim.edges.values()) {
        const ha = this.sim.hubs.get(edge.from);
        const hb = this.sim.hubs.get(edge.to);
        const pa = this.normToWorld(ha.nx, ha.ny);
        const pb = this.normToWorld(hb.nx, hb.ny);
        const bothUnion = ha.faction === "union" && hb.faction === "union";
        const frontline = ha.faction !== hb.faction;
        if (season === "winter" && edge.isNorthern) {
          this.railGfx.lineStyle(11, 13428991, 0.36);
          this.railGfx.lineBetween(pa.x, pa.y, pb.x, pb.y);
        }
        if (edge.sabotaged) {
          this.railGfx.lineStyle(5, 3871246, 0.85);
          this.railGfx.lineBetween(pa.x, pa.y, pb.x, pb.y);
          this.drawDashedLine(this.railGfx, pa.x, pa.y, pb.x, pb.y, 15223356, 3, 8, 8, 0);
          const mx = (pa.x + pb.x) * 0.5;
          const my = (pa.y + pb.y) * 0.5;
          this.fxGfx.fillStyle(2822669, 0.92);
          this.fxGfx.fillCircle(mx, my, 13 + pulse * 3);
          this.fxGfx.lineStyle(2.5, edge.beingRepaired ? 16109434 : 16735821, 0.95);
          this.fxGfx.strokeCircle(mx, my, 13 + pulse * 3);
          if (!edge.beingRepaired) {
            this.fxGfx.lineStyle(2.5, 16743275, 1);
            this.fxGfx.lineBetween(mx - 6, my - 6, mx + 6, my + 6);
            this.fxGfx.lineBetween(mx + 6, my - 6, mx - 6, my + 6);
          } else {
            this.fxGfx.lineStyle(3, 9822349, 1);
            this.fxGfx.beginPath();
            this.fxGfx.arc(
              mx,
              my,
              15,
              -Math.PI / 2,
              -Math.PI / 2 + Math.PI * 2 * edge.repairProgress,
              false
            );
            this.fxGfx.strokePath();
          }
        } else {
          const trackColor = bothUnion ? 2907274 : frontline ? 10713142 : 8205874;
          this.railGfx.lineStyle(5.5, 2365198, 0.78);
          this.railGfx.lineBetween(pa.x, pa.y, pb.x, pb.y);
          this.railGfx.lineStyle(2.6, trackColor, 0.95);
          this.railGfx.lineBetween(pa.x, pa.y, pb.x, pb.y);
          const isFromSelected = this.sim.selectedHub && (edge.from === this.sim.selectedHub || edge.to === this.sim.selectedHub);
          if (isFromSelected || bothUnion && this.sim.priorityRailTimer > 0) {
            this.drawDashedLine(
              this.railGfx,
              pa.x,
              pa.y,
              pb.x,
              pb.y,
              16239723,
              2.6,
              8,
              8,
              dashOffset
            );
          }
        }
        if (edge.floodedTimer > 0) {
          const mx = (pa.x + pb.x) * 0.5;
          const my = (pa.y + pb.y) * 0.5;
          this.fxGfx.fillStyle(2051438, 0.9);
          this.fxGfx.fillCircle(mx, my, 12 + pulse * 2);
          this.fxGfx.lineStyle(2, 9230591, 1);
          this.fxGfx.strokeCircle(mx, my, 12 + pulse * 2);
          this.fxGfx.lineBetween(mx - 6, my - 2, mx + 6, my - 2);
          this.fxGfx.lineBetween(mx - 5, my + 3, mx + 5, my + 3);
        }
      }
    }
    drawDashedLine(gfx, x1, y1, x2, y2, color, width, dashLen, gapLen, offset) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) return;
      const ux = dx / dist;
      const uy = dy / dist;
      const step = dashLen + gapLen;
      gfx.lineStyle(width, color, 0.95);
      for (let d = offset % step; d < dist; d += step) {
        const end = Math.min(d + dashLen, dist);
        gfx.lineBetween(x1 + ux * d, y1 + uy * d, x1 + ux * end, y1 + uy * end);
      }
    }
    renderHubs() {
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 4.5);
      for (const vis of this.hubVisuals.values()) {
        const hub = this.sim.hubs.get(vis.id);
        if (!hub) continue;
        const isSelected = this.sim.selectedHub === hub.id;
        const isUnion = hub.faction === "union";
        vis.innerCore.setFillStyle(isUnion ? 3633835 : 11024436, 1);
        vis.outerRing.setStrokeStyle(
          hub.isTurningPoint ? 3 : 2.2,
          hub.isTurningPoint ? 16109434 : isUnion ? 9159927 : 13936210,
          1
        );
        if (isSelected || hub.highlightTimer > 0) {
          vis.selectRing.setStrokeStyle(3, 16240493, 0.75 + pulse * 0.25);
          vis.selectRing.setScale(1 + pulse * 0.12);
        } else {
          vis.selectRing.setStrokeStyle(3, 16240493, 0);
        }
        vis.supplyArc.clear();
        const arcColor = isUnion ? 9365636 : 16745589;
        vis.supplyArc.lineStyle(3, arcColor, 0.95);
        vis.supplyArc.beginPath();
        vis.supplyArc.arc(
          0,
          0,
          17.5,
          -Math.PI / 2,
          -Math.PI / 2 + Math.PI * 2 * (hub.supply / 100),
          false
        );
        vis.supplyArc.strokePath();
        if (vis.shipSprite && hub.portShipOffset) {
          const showShip = hub.faction === "confederate";
          vis.shipSprite.setVisible(showShip);
          if (vis.shipZone) vis.shipZone.setActive(showShip);
          if (showShip) {
            const spt = this.normToWorld(
              hub.nx + hub.portShipOffset.dx,
              hub.ny + hub.portShipOffset.dy
            );
            const bob = Math.sin(this.animTime * 2.2 + hub.nx * 10) * 2.5;
            vis.shipSprite.setPosition(spt.x, spt.y + bob);
            vis.shipSprite.setAlpha(hub.blockaded ? 1 : 0.32);
            if (hub.blockaded) {
              this.fxGfx.lineStyle(2, 8110847, 0.75);
              this.fxGfx.strokeCircle(spt.x, spt.y + bob, 19 + pulse * 2);
            }
          }
        }
      }
    }
    renderTrains() {
      const activeIds = /* @__PURE__ */ new Set();
      const mapScale = import_phaser.default.Math.Clamp(this.mapRect.height / 560, 0.72, 1.15);
      for (const train of this.sim.trains) {
        activeIds.add(train.id);
        let sprite = this.trainSprites.get(train.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, "locomotive_union").setDepth(13);
          this.trainSprites.set(train.id, sprite);
        }
        const ha = this.sim.hubs.get(train.path[train.segmentIndex]);
        const hb = this.sim.hubs.get(train.path[train.segmentIndex + 1]);
        const pa = this.normToWorld(ha.nx, ha.ny);
        const pb = this.normToWorld(hb.nx, hb.ny);
        const x = import_phaser.default.Math.Linear(pa.x, pb.x, train.progress);
        const y = import_phaser.default.Math.Linear(pa.y, pb.y, train.progress);
        const angle = Math.atan2(pb.y - pa.y, pb.x - pa.x);
        sprite.setPosition(x, y).setRotation(angle).setScale(0.2 * mapScale);
        let warn = this.trainWarnings.get(train.id);
        if (train.haltedByCoal) {
          if (!warn) {
            warn = this.add.text(x, y - 16, "NO COAL", {
              fontFamily: "Spectral, Georgia, serif",
              fontSize: "11px",
              fontStyle: "bold",
              color: "#ff705e",
              stroke: "#1b110b",
              strokeThickness: 3
            }).setOrigin(0.5).setDepth(16);
            this.trainWarnings.set(train.id, warn);
          }
          warn.setPosition(x, y - 16).setVisible(true);
        } else if (warn) {
          warn.setVisible(false);
        }
      }
      for (const [id, sprite] of this.trainSprites.entries()) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.trainSprites.delete(id);
          const warn = this.trainWarnings.get(id);
          if (warn) {
            warn.destroy();
            this.trainWarnings.delete(id);
          }
        }
      }
    }
    renderRepairCrews() {
      const activeIds = /* @__PURE__ */ new Set();
      const mapScale = import_phaser.default.Math.Clamp(this.mapRect.height / 560, 0.72, 1.15);
      for (const crew of this.sim.repairCrews) {
        activeIds.add(crew.id);
        const edge = this.sim.edges.get(crew.edgeId);
        if (!edge) continue;
        let sprite = this.repairSprites.get(crew.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, "repair_crew").setDepth(15);
          this.repairSprites.set(crew.id, sprite);
        }
        const mid = this.getEdgeMidpoint(edge);
        const wobble = Math.sin(this.animTime * 14) * 3;
        sprite.setPosition(mid.x + wobble, mid.y).setScale(0.14 * mapScale);
      }
      for (const [id, sprite] of this.repairSprites.entries()) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.repairSprites.delete(id);
        }
      }
    }
    renderRaiders() {
      const mapScale = import_phaser.default.Math.Clamp(this.mapRect.height / 560, 0.72, 1.15);
      for (const edge of this.sim.edges.values()) {
        let marker = this.raiderMarkers.get(edge.id);
        if (edge.sabotaged && !edge.beingRepaired) {
          if (!marker) {
            marker = this.add.image(0, 0, "raider_marker").setDepth(12);
            this.raiderMarkers.set(edge.id, marker);
          }
          const mid = this.getEdgeMidpoint(edge);
          const pulse = 1 + 0.08 * Math.sin(this.animTime * 6);
          marker.setPosition(mid.x, mid.y - 24 * mapScale).setScale(0.11 * mapScale * pulse).setVisible(true);
        } else if (marker) {
          marker.setVisible(false);
        }
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    onUnlockAudio;
    onPlaySfx;
    onToggleMute;
    uiLayer;
    titleOverlay;
    gameoverOverlay;
    turningBanner;
    hudDate;
    hudSeason;
    hudRail;
    hudCoal;
    hudBlockade;
    hudCsaRate;
    hudHubs;
    btnPause;
    btn1x;
    btn2x;
    btnMute;
    telegraphKeyBtn;
    dispatchText;
    hintLine;
    tpTitle;
    tpBody;
    contextCard;
    ctxName;
    ctxDetail;
    ctxActionBtn;
    bannerTimer = null;
    constructor(sim, opts) {
      this.sim = sim;
      this.onUnlockAudio = opts.onUnlockAudio;
      this.onPlaySfx = opts.onPlaySfx;
      this.onToggleMute = opts.onToggleMute;
      this.uiLayer = document.getElementById("ui-layer");
      this.titleOverlay = document.getElementById("title-overlay");
      this.gameoverOverlay = document.getElementById("gameover-overlay");
      this.turningBanner = document.getElementById("turning-point-banner");
      this.hudDate = document.getElementById("hud-date");
      this.hudSeason = document.getElementById("hud-season");
      this.hudRail = document.getElementById("hud-rail");
      this.hudCoal = document.getElementById("hud-coal");
      this.hudBlockade = document.getElementById("hud-blockade");
      this.hudCsaRate = document.getElementById("hud-csa-rate");
      this.hudHubs = document.getElementById("hud-hubs");
      this.btnPause = document.getElementById("btn-pause");
      this.btn1x = document.getElementById("btn-1x");
      this.btn2x = document.getElementById("btn-2x");
      this.btnMute = document.getElementById("btn-mute");
      this.telegraphKeyBtn = document.getElementById("telegraph-key-btn");
      this.dispatchText = document.getElementById("dispatch-text");
      this.hintLine = document.getElementById("hint-line");
      this.tpTitle = document.getElementById("tp-title");
      this.tpBody = document.getElementById("tp-body");
      this.contextCard = document.getElementById("context-card");
      this.ctxName = document.getElementById("ctx-name");
      this.ctxDetail = document.getElementById("ctx-detail");
      this.ctxActionBtn = document.getElementById("ctx-action-btn");
      this.bindControls();
      this.bindSimEvents();
      this.render(this.sim.getSnapshot());
    }
    bindControls() {
      const startBtn = document.getElementById("btn-start");
      startBtn.addEventListener("click", () => {
        this.onUnlockAudio();
        this.onPlaySfx("telegraph");
        this.sim.startGame();
      });
      const restartBtn = document.getElementById("btn-restart");
      restartBtn.addEventListener("click", () => {
        this.onUnlockAudio();
        this.onPlaySfx("telegraph");
        this.sim.reset(true);
      });
      this.btnPause.addEventListener("click", () => {
        this.onPlaySfx("ui");
        this.sim.setSpeed(this.sim.speed === 0 ? 1 : 0);
      });
      this.btn1x.addEventListener("click", () => {
        this.onPlaySfx("ui");
        this.sim.setSpeed(1);
      });
      this.btn2x.addEventListener("click", () => {
        this.onPlaySfx("ui");
        this.sim.setSpeed(2);
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.onToggleMute();
        this.btnMute.textContent = muted ? "MUTED" : "AUDIO";
      });
      this.telegraphKeyBtn.addEventListener("click", () => {
        this.animateTelegraphKey();
        this.onPlaySfx("telegraph");
        if (this.sim.coal < 35 && this.sim.cooldowns.priority_coal <= 0) {
          this.sim.sendTelegraph("priority_coal");
        } else if (this.sim.cooldowns.boost_readiness <= 0) {
          this.sim.sendTelegraph("boost_readiness");
        } else if (this.sim.cooldowns.coordinate_offensive <= 0) {
          this.sim.sendTelegraph("coordinate_offensive");
        }
      });
      document.querySelectorAll(".tg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const type = btn.dataset.dispatch;
          if (this.sim.sendTelegraph(type)) {
            this.animateTelegraphKey();
            this.onPlaySfx("telegraph");
          }
        });
      });
      this.ctxActionBtn.addEventListener("click", () => {
        if (this.sim.selectedHub) {
          this.sim.toggleBlockade(this.sim.selectedHub);
        }
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing") return;
        if (e.code === "KeyP") {
          this.sim.setSpeed(this.sim.speed === 0 ? 1 : 0);
        } else if (e.code === "Digit1") {
          if (this.sim.sendTelegraph("boost_readiness")) {
            this.animateTelegraphKey();
            this.onPlaySfx("telegraph");
          }
        } else if (e.code === "Digit2") {
          if (this.sim.sendTelegraph("priority_coal")) {
            this.animateTelegraphKey();
            this.onPlaySfx("telegraph");
          }
        } else if (e.code === "Digit3") {
          if (this.sim.sendTelegraph("coordinate_offensive")) {
            this.animateTelegraphKey();
            this.onPlaySfx("telegraph");
          }
        } else if (e.code === "Space") {
          e.preventDefault();
          this.telegraphKeyBtn.click();
        }
      });
    }
    animateTelegraphKey() {
      this.telegraphKeyBtn.classList.add("pressed");
      window.setTimeout(() => this.telegraphKeyBtn.classList.remove("pressed"), 140);
    }
    bindSimEvents() {
      this.sim.on("state_changed", (snap) => this.render(snap));
      this.sim.on("historical_dispatch", ({ title, text }) => {
        this.dispatchText.textContent = `${title}: ${text}`;
      });
      this.sim.on("telegraph_sent", ({ message }) => {
        this.dispatchText.textContent = message;
      });
      this.sim.on("turning_point", ({ title, body }) => {
        this.showTurningPointBanner(title, body);
        this.dispatchText.textContent = `${title} ${body}`;
      });
      this.sim.on("game_over", (snap) => {
        this.showGameOver(snap);
      });
    }
    showTurningPointBanner(title, body) {
      this.tpTitle.textContent = title;
      this.tpBody.textContent = body;
      this.turningBanner.classList.add("visible");
      if (this.bannerTimer !== null) window.clearTimeout(this.bannerTimer);
      this.bannerTimer = window.setTimeout(() => {
        this.turningBanner.classList.remove("visible");
      }, 5200);
    }
    showGameOver(snap) {
      const kicker = document.getElementById("go-kicker");
      const title = document.getElementById("go-title");
      const summary = document.getElementById("go-summary");
      const goHubs = document.getElementById("go-hubs");
      const goTrains = document.getElementById("go-trains");
      const goTurning = document.getElementById("go-turning");
      const goScore = document.getElementById("go-score");
      kicker.textContent = `CAMPAIGN DISPATCH \xB7 ${snap.dateLabel}`;
      title.textContent = snap.outcome === "victory" ? "Union Victory" : "Confederate Stalemate";
      summary.textContent = snap.outcomeReason;
      goHubs.textContent = `${snap.unionHubsCount} / ${snap.totalHubsCount}`;
      goTrains.textContent = `${snap.trainsDelivered}`;
      const tps = [];
      if (snap.vicksburgCaptured) tps.push("Vicksburg");
      if (snap.atlantaCaptured) tps.push("Atlanta");
      if (snap.richmondCaptured) tps.push("Richmond");
      goTurning.textContent = tps.length > 0 ? tps.join(" & ") : "None";
      goScore.textContent = `${snap.score}`;
    }
    render(snap) {
      const isPlaying = snap.screen === "playing";
      const isTitle = snap.screen === "title";
      const isOver = snap.screen === "gameover";
      this.titleOverlay.classList.toggle("hud-hidden", !isTitle);
      this.uiLayer.classList.toggle("hud-hidden", !isPlaying);
      this.gameoverOverlay.classList.toggle("hud-hidden", !isOver);
      if (!isPlaying) return;
      this.hudDate.textContent = snap.dateLabel;
      this.hudSeason.textContent = snap.season === "winter" ? "WINTER \xB7 SNOW" : snap.season === "spring" ? "SPRING \xB7 FLOODS" : snap.season === "summer" ? "SUMMER \xB7 RAIDS" : "AUTUMN";
      this.hudSeason.className = `season-badge season-${snap.season}`;
      this.btnPause.classList.toggle("active", snap.speed === 0);
      this.btn1x.classList.toggle("active", snap.speed === 1);
      this.btn2x.classList.toggle("active", snap.speed === 2);
      this.hudRail.textContent = `${(snap.unionRailMiles / 1e3).toFixed(1)}k vs ${(snap.csaRailMiles / 1e3).toFixed(1)}k mi`;
      this.hudCoal.textContent = snap.coalShortage ? "SHORTAGE!" : `${snap.coal} / 100`;
      this.hudCoal.className = `metric-value ${snap.coalShortage || snap.coal < 22 ? "warn" : "good"}`;
      this.hudBlockade.textContent = `${snap.blockadePercent}% (${snap.activeBlockades}/3)`;
      this.hudCsaRate.textContent = `${snap.csaReinforceRate}%`;
      this.hudCsaRate.className = `metric-value ${snap.csaReinforceRate <= 50 ? "good" : "csa"}`;
      this.hudHubs.textContent = `${snap.unionHubsCount} / ${snap.totalHubsCount}`;
      ["boost_readiness", "priority_coal", "coordinate_offensive"].forEach((type) => {
        const btn = document.querySelector(`.tg-btn[data-dispatch="${type}"]`);
        const bar = document.getElementById(`cd-${type}`);
        const cd = this.sim.cooldowns[type];
        const maxCd = this.sim.maxCooldowns[type];
        if (btn) btn.disabled = cd > 0;
        if (bar) bar.style.width = `${cd / maxCd * 100}%`;
      });
      const isCoarse = window.matchMedia?.("(pointer: coarse)").matches;
      const verb = isCoarse ? "Tap" : "Click";
      if (snap.sabotagedEdges > 0) {
        this.hintLine.textContent = `${verb} broken red rails to dispatch a Repair Crew!`;
      } else if (snap.selectedHub) {
        const hub = this.sim.hubs.get(snap.selectedHub);
        if (hub) {
          this.contextCard.classList.add("visible");
          this.ctxName.textContent = `${hub.name} (${hub.faction === "union" ? "Union" : "CSA"})`;
          this.ctxDetail.textContent = `${hub.roleLabel} \xB7 ${hub.faction === "union" ? "Readiness" : "Garrison"} ${Math.round(hub.supply)}%`;
          if (hub.isPort && hub.faction === "confederate") {
            this.ctxActionBtn.style.display = "inline-block";
            this.ctxActionBtn.textContent = hub.blockaded ? "RECALL SHIP" : "BLOCKADE PORT";
          } else {
            this.ctxActionBtn.style.display = "none";
          }
          this.hintLine.textContent = hub.faction === "union" ? `${verb} any connected hub to dispatch a supply train from ${hub.name}` : `${verb} a Union depot first, or ${verb} ${hub.name} to auto-route an offensive`;
        }
      } else {
        this.contextCard.classList.remove("visible");
        this.hintLine.textContent = `${verb} a Union hub, then a target hub to route a train`;
      }
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => window.setTimeout(resolve, 1200))
        ]);
      } catch {
      }
    }
    const audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: "iron_telegraph_muted",
      defaultSfxMinGapMs: 70
    });
    let audioLoaded = false;
    let bgmStarted = false;
    const ensureAudioReady = () => {
      audio.unlock();
      if (!audioLoaded) {
        audioLoaded = true;
        audio.load({
          bgm: "assets/audio/bgm_command.mp3",
          telegraph: "assets/audio/sfx_telegraph.wav",
          whistle: "assets/audio/sfx_whistle.wav",
          repair: "assets/audio/sfx_repair.wav",
          raid: "assets/audio/sfx_raid.wav",
          capture: "assets/audio/sfx_capture.wav",
          blockade: "assets/audio/sfx_blockade.wav",
          ui: "assets/audio/sfx_ui.wav"
        }).then(() => {
          if (!bgmStarted) {
            bgmStarted = true;
            audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
          }
        }).catch(() => {
        });
      } else if (!bgmStarted) {
        bgmStarted = true;
        audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 400 });
      }
    };
    const playSfx = (key) => {
      audio.playSfx(key, { jitter: 0.04 });
    };
    const sim = new LogisticsSim();
    const mapScene = new MapScene();
    mapScene.bindSim(sim, playSfx);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#1b110b",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    new HudController(sim, {
      onUnlockAudio: ensureAudioReady,
      onPlaySfx: playSfx,
      onToggleMute: () => {
        ensureAudioReady();
        return audio.toggleMute();
      }
    });
    window.addEventListener("pointerdown", ensureAudioReady, { once: true });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
      },
      pause() {
        sim.setSpeed(0);
      },
      resume() {
        sim.setSpeed(1);
      },
      startGame() {
        ensureAudioReady();
        sim.startGame();
      },
      restart() {
        sim.reset(true);
      },
      selectHub(id) {
        sim.selectHub(id);
      },
      dispatchTrain(from, to) {
        return sim.dispatchTrain(from, to);
      },
      sendTelegraph(type) {
        return sim.sendTelegraph(type);
      },
      toggleBlockade(portId) {
        return sim.toggleBlockade(portId);
      },
      repairEdge(edgeId) {
        return sim.repairEdge(edgeId);
      }
    };
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLU5hWGtENC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZGF0YS9tYXBEYXRhLnRzIiwgIi4uL3NyYy9zaW11bGF0aW9uL0xvZ2lzdGljc1NpbS50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBjcmVhdGVBdWRpbyB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuaW1wb3J0IHsgTG9naXN0aWNzU2ltIH0gZnJvbSAnLi9zaW11bGF0aW9uL0xvZ2lzdGljc1NpbSc7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgRGlzcGF0Y2hUeXBlLCBIdWJJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBsb2NhbCBPRkwgU3BlY3RyYWwgZm9udHMgYmVmb3JlIHJlbmRlcmluZyBDYW52YXMgdGV4dFxuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICAgIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB3aW5kb3cuc2V0VGltZW91dChyZXNvbHZlLCAxMjAwKSksXG4gICAgICBdKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgZXZlbiBpZiBmb250IHJlYWRpbmVzcyByZWplY3RzXG4gICAgfVxuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICBtdXRlU3RvcmFnZUtleTogJ2lyb25fdGVsZWdyYXBoX211dGVkJyxcbiAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDcwLFxuICB9KTtcblxuICBsZXQgYXVkaW9Mb2FkZWQgPSBmYWxzZTtcbiAgbGV0IGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdCBlbnN1cmVBdWRpb1JlYWR5ID0gKCkgPT4ge1xuICAgIGF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghYXVkaW9Mb2FkZWQpIHtcbiAgICAgIGF1ZGlvTG9hZGVkID0gdHJ1ZTtcbiAgICAgIGF1ZGlvXG4gICAgICAgIC5sb2FkKHtcbiAgICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2NvbW1hbmQubXAzJyxcbiAgICAgICAgICB0ZWxlZ3JhcGg6ICdhc3NldHMvYXVkaW8vc2Z4X3RlbGVncmFwaC53YXYnLFxuICAgICAgICAgIHdoaXN0bGU6ICdhc3NldHMvYXVkaW8vc2Z4X3doaXN0bGUud2F2JyxcbiAgICAgICAgICByZXBhaXI6ICdhc3NldHMvYXVkaW8vc2Z4X3JlcGFpci53YXYnLFxuICAgICAgICAgIHJhaWQ6ICdhc3NldHMvYXVkaW8vc2Z4X3JhaWQud2F2JyxcbiAgICAgICAgICBjYXB0dXJlOiAnYXNzZXRzL2F1ZGlvL3NmeF9jYXB0dXJlLndhdicsXG4gICAgICAgICAgYmxvY2thZGU6ICdhc3NldHMvYXVkaW8vc2Z4X2Jsb2NrYWRlLndhdicsXG4gICAgICAgICAgdWk6ICdhc3NldHMvYXVkaW8vc2Z4X3VpLndhdicsXG4gICAgICAgIH0pXG4gICAgICAgIC50aGVuKCgpID0+IHtcbiAgICAgICAgICBpZiAoIWJnbVN0YXJ0ZWQpIHtcbiAgICAgICAgICAgIGJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgICAgICAgYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgICAgLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9IGVsc2UgaWYgKCFiZ21TdGFydGVkKSB7XG4gICAgICBiZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIGF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDQwMCB9KTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgcGxheVNmeCA9IChrZXk6IHN0cmluZykgPT4ge1xuICAgIGF1ZGlvLnBsYXlTZngoa2V5LCB7IGppdHRlcjogMC4wNCB9KTtcbiAgfTtcblxuICBjb25zdCBzaW0gPSBuZXcgTG9naXN0aWNzU2ltKCk7XG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG4gIG1hcFNjZW5lLmJpbmRTaW0oc2ltLCBwbGF5U2Z4KTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzFiMTEwYicsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBJbml0aWFsaXplIGRpZWdldGljIGJyYXNzIEhVRFxuICBuZXcgSHVkQ29udHJvbGxlcihzaW0sIHtcbiAgICBvblVubG9ja0F1ZGlvOiBlbnN1cmVBdWRpb1JlYWR5LFxuICAgIG9uUGxheVNmeDogcGxheVNmeCxcbiAgICBvblRvZ2dsZU11dGU6ICgpID0+IHtcbiAgICAgIGVuc3VyZUF1ZGlvUmVhZHkoKTtcbiAgICAgIHJldHVybiBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgfSxcbiAgfSk7XG5cbiAgLy8gVW5sb2NrIGF1ZGlvIG9uIGFueSBmaXJzdCBwb2ludGVyZG93biBnZXN0dXJlXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIGVuc3VyZUF1ZGlvUmVhZHksIHsgb25jZTogdHJ1ZSB9KTtcblxuICAvLyBSZWdpc3RlciBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGRlYnVnICYgcGxheXRlc3QgaGFuZGxlXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjEpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFNwZWVkKDApO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnNldFNwZWVkKDEpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgZW5zdXJlQXVkaW9SZWFkeSgpO1xuICAgICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0sXG4gICAgcmVzdGFydCgpIHtcbiAgICAgIHNpbS5yZXNldCh0cnVlKTtcbiAgICB9LFxuICAgIHNlbGVjdEh1YihpZDogSHViSWQgfCBudWxsKSB7XG4gICAgICBzaW0uc2VsZWN0SHViKGlkKTtcbiAgICB9LFxuICAgIGRpc3BhdGNoVHJhaW4oZnJvbTogSHViSWQsIHRvOiBIdWJJZCkge1xuICAgICAgcmV0dXJuIHNpbS5kaXNwYXRjaFRyYWluKGZyb20sIHRvKTtcbiAgICB9LFxuICAgIHNlbmRUZWxlZ3JhcGgodHlwZTogRGlzcGF0Y2hUeXBlKSB7XG4gICAgICByZXR1cm4gc2ltLnNlbmRUZWxlZ3JhcGgodHlwZSk7XG4gICAgfSxcbiAgICB0b2dnbGVCbG9ja2FkZShwb3J0SWQ6IEh1YklkKSB7XG4gICAgICByZXR1cm4gc2ltLnRvZ2dsZUJsb2NrYWRlKHBvcnRJZCk7XG4gICAgfSxcbiAgICByZXBhaXJFZGdlKGVkZ2VJZDogc3RyaW5nKSB7XG4gICAgICByZXR1cm4gc2ltLnJlcGFpckVkZ2UoZWRnZUlkKTtcbiAgICB9LFxuICB9O1xufVxuXG5ib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB7IEh1YkRlZmluaXRpb24sIFJhaWxFZGdlRGVmaW5pdGlvbiwgSGlzdG9yaWNhbEV2ZW50IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgSFVCX0RFRklOSVRJT05TOiBIdWJEZWZpbml0aW9uW10gPSBbXG4gIHtcbiAgICBpZDogJ3N0X2xvdWlzJyxcbiAgICBuYW1lOiAnU3QuIExvdWlzJyxcbiAgICBueDogMC4zMjUsXG4gICAgbnk6IDAuMjU1LFxuICAgIGluaXRpYWxGYWN0aW9uOiAndW5pb24nLFxuICAgIGlzRGVwb3Q6IHRydWUsXG4gICAgaXNUdXJuaW5nUG9pbnQ6IGZhbHNlLFxuICAgIGlzUG9ydDogZmFsc2UsXG4gICAgcm9sZUxhYmVsOiAnV2VzdGVybiBDb2FsICYgUmFpbCBEZXBvdCcsXG4gICAgaW5pdGlhbFN1cHBseTogOTUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NpbmNpbm5hdGknLFxuICAgIG5hbWU6ICdDaW5jaW5uYXRpJyxcbiAgICBueDogMC41MTUsXG4gICAgbnk6IDAuMjI1LFxuICAgIGluaXRpYWxGYWN0aW9uOiAndW5pb24nLFxuICAgIGlzRGVwb3Q6IHRydWUsXG4gICAgaXNUdXJuaW5nUG9pbnQ6IGZhbHNlLFxuICAgIGlzUG9ydDogZmFsc2UsXG4gICAgcm9sZUxhYmVsOiAnT2hpbyBGb3VuZHJ5ICYgUmFpbCBIdWInLFxuICAgIGluaXRpYWxTdXBwbHk6IDk1LFxuICB9LFxuICB7XG4gICAgaWQ6ICd3YXNoaW5ndG9uJyxcbiAgICBuYW1lOiAnV2FzaGluZ3RvbicsXG4gICAgbng6IDAuNzEyLFxuICAgIG55OiAwLjI2OCxcbiAgICBpbml0aWFsRmFjdGlvbjogJ3VuaW9uJyxcbiAgICBpc0RlcG90OiB0cnVlLFxuICAgIGlzVHVybmluZ1BvaW50OiBmYWxzZSxcbiAgICBpc0NhcGl0YWw6IHRydWUsXG4gICAgaXNQb3J0OiBmYWxzZSxcbiAgICByb2xlTGFiZWw6ICdVbmlvbiBDYXBpdGFsICYgVGVsZWdyYXBoIEhRJyxcbiAgICBpbml0aWFsU3VwcGx5OiAxMDAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NhaXJvJyxcbiAgICBuYW1lOiAnQ2Fpcm8nLFxuICAgIG54OiAwLjM3OCxcbiAgICBueTogMC4zNzIsXG4gICAgaW5pdGlhbEZhY3Rpb246ICd1bmlvbicsXG4gICAgaXNEZXBvdDogZmFsc2UsXG4gICAgaXNUdXJuaW5nUG9pbnQ6IGZhbHNlLFxuICAgIGlzUG9ydDogZmFsc2UsXG4gICAgcm9sZUxhYmVsOiAnT2hpb1x1MjAxM01pc3Npc3NpcHBpIENvbmZsdWVuY2UnLFxuICAgIGluaXRpYWxTdXBwbHk6IDgwLFxuICB9LFxuICB7XG4gICAgaWQ6ICduYXNodmlsbGUnLFxuICAgIG5hbWU6ICdOYXNodmlsbGUnLFxuICAgIG54OiAwLjQ4NixcbiAgICBueTogMC40NDIsXG4gICAgaW5pdGlhbEZhY3Rpb246ICdjb25mZWRlcmF0ZScsXG4gICAgaXNEZXBvdDogZmFsc2UsXG4gICAgaXNUdXJuaW5nUG9pbnQ6IGZhbHNlLFxuICAgIGlzUG9ydDogZmFsc2UsXG4gICAgcm9sZUxhYmVsOiAnVGVubmVzc2VlIFJhaWwgSnVuY3Rpb24nLFxuICAgIGluaXRpYWxTdXBwbHk6IDUyLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjaGF0dGFub29nYScsXG4gICAgbmFtZTogJ0NoYXR0YW5vb2dhJyxcbiAgICBueDogMC41NDgsXG4gICAgbnk6IDAuNTI1LFxuICAgIGluaXRpYWxGYWN0aW9uOiAnY29uZmVkZXJhdGUnLFxuICAgIGlzRGVwb3Q6IGZhbHNlLFxuICAgIGlzVHVybmluZ1BvaW50OiBmYWxzZSxcbiAgICBpc1BvcnQ6IGZhbHNlLFxuICAgIHJvbGVMYWJlbDogJ0dhdGV3YXkgdG8gdGhlIERlZXAgU291dGgnLFxuICAgIGluaXRpYWxTdXBwbHk6IDY0LFxuICB9LFxuICB7XG4gICAgaWQ6ICdyaWNobW9uZCcsXG4gICAgbmFtZTogJ1JpY2htb25kJyxcbiAgICBueDogMC42OTIsXG4gICAgbnk6IDAuMzY4LFxuICAgIGluaXRpYWxGYWN0aW9uOiAnY29uZmVkZXJhdGUnLFxuICAgIGlzRGVwb3Q6IGZhbHNlLFxuICAgIGlzVHVybmluZ1BvaW50OiBmYWxzZSxcbiAgICBpc0NhcGl0YWw6IHRydWUsXG4gICAgaXNQb3J0OiBmYWxzZSxcbiAgICByb2xlTGFiZWw6ICdDb25mZWRlcmF0ZSBDYXBpdGFsJyxcbiAgICBpbml0aWFsU3VwcGx5OiA5MixcbiAgfSxcbiAge1xuICAgIGlkOiAndmlja3NidXJnJyxcbiAgICBuYW1lOiAnVmlja3NidXJnJyxcbiAgICBueDogMC4zNDYsXG4gICAgbnk6IDAuNjEyLFxuICAgIGluaXRpYWxGYWN0aW9uOiAnY29uZmVkZXJhdGUnLFxuICAgIGlzRGVwb3Q6IGZhbHNlLFxuICAgIGlzVHVybmluZ1BvaW50OiB0cnVlLFxuICAgIGlzUG9ydDogZmFsc2UsXG4gICAgcm9sZUxhYmVsOiAnS2V5IFR1cm5pbmcgUG9pbnQgXHUwMEI3IE1pc3Npc3NpcHBpIFJpdmVyJyxcbiAgICBpbml0aWFsU3VwcGx5OiA3NixcbiAgfSxcbiAge1xuICAgIGlkOiAnYXRsYW50YScsXG4gICAgbmFtZTogJ0F0bGFudGEnLFxuICAgIG54OiAwLjU3NixcbiAgICBueTogMC42MjIsXG4gICAgaW5pdGlhbEZhY3Rpb246ICdjb25mZWRlcmF0ZScsXG4gICAgaXNEZXBvdDogZmFsc2UsXG4gICAgaXNUdXJuaW5nUG9pbnQ6IHRydWUsXG4gICAgaXNQb3J0OiBmYWxzZSxcbiAgICByb2xlTGFiZWw6ICdLZXkgVHVybmluZyBQb2ludCBcdTAwQjcgUmFpbCBIZWFydGxhbmQnLFxuICAgIGluaXRpYWxTdXBwbHk6IDgyLFxuICB9LFxuICB7XG4gICAgaWQ6ICduZXdfb3JsZWFucycsXG4gICAgbmFtZTogJ05ldyBPcmxlYW5zJyxcbiAgICBueDogMC4zNjIsXG4gICAgbnk6IDAuNzc1LFxuICAgIGluaXRpYWxGYWN0aW9uOiAnY29uZmVkZXJhdGUnLFxuICAgIGlzRGVwb3Q6IGZhbHNlLFxuICAgIGlzVHVybmluZ1BvaW50OiBmYWxzZSxcbiAgICBpc1BvcnQ6IHRydWUsXG4gICAgcG9ydFNoaXBPZmZzZXQ6IHsgZHg6IDAuMCwgZHk6IDAuMDY4IH0sXG4gICAgcm9sZUxhYmVsOiAnR3VsZiBDb3R0b24gUG9ydCAoQmxvY2thZGUpJyxcbiAgICBpbml0aWFsU3VwcGx5OiA2OCxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2F2YW5uYWgnLFxuICAgIG5hbWU6ICdTYXZhbm5haCcsXG4gICAgbng6IDAuNjUyLFxuICAgIG55OiAwLjY4MixcbiAgICBpbml0aWFsRmFjdGlvbjogJ2NvbmZlZGVyYXRlJyxcbiAgICBpc0RlcG90OiBmYWxzZSxcbiAgICBpc1R1cm5pbmdQb2ludDogZmFsc2UsXG4gICAgaXNQb3J0OiB0cnVlLFxuICAgIHBvcnRTaGlwT2Zmc2V0OiB7IGR4OiAwLjA1NiwgZHk6IDAuMDMyIH0sXG4gICAgcm9sZUxhYmVsOiAnQXRsYW50aWMgUG9ydCAoQmxvY2thZGUpJyxcbiAgICBpbml0aWFsU3VwcGx5OiA3MCxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2hhcmxlc3RvbicsXG4gICAgbmFtZTogJ0NoYXJsZXN0b24nLFxuICAgIG54OiAwLjY5NixcbiAgICBueTogMC41ODUsXG4gICAgaW5pdGlhbEZhY3Rpb246ICdjb25mZWRlcmF0ZScsXG4gICAgaXNEZXBvdDogZmFsc2UsXG4gICAgaXNUdXJuaW5nUG9pbnQ6IGZhbHNlLFxuICAgIGlzUG9ydDogdHJ1ZSxcbiAgICBwb3J0U2hpcE9mZnNldDogeyBkeDogMC4wNjIsIGR5OiAwLjAyOCB9LFxuICAgIHJvbGVMYWJlbDogJ0F0bGFudGljIFBvcnQgKEJsb2NrYWRlKScsXG4gICAgaW5pdGlhbFN1cHBseTogNzQsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgUkFJTF9FREdFX0RFRklOSVRJT05TOiBSYWlsRWRnZURlZmluaXRpb25bXSA9IFtcbiAgeyBpZDogJ3N0X2xvdWlzLWNhaXJvJywgZnJvbTogJ3N0X2xvdWlzJywgdG86ICdjYWlybycsIGlzTm9ydGhlcm46IHRydWUgfSxcbiAgeyBpZDogJ3N0X2xvdWlzLWNpbmNpbm5hdGknLCBmcm9tOiAnc3RfbG91aXMnLCB0bzogJ2NpbmNpbm5hdGknLCBpc05vcnRoZXJuOiB0cnVlIH0sXG4gIHsgaWQ6ICdjaW5jaW5uYXRpLXdhc2hpbmd0b24nLCBmcm9tOiAnY2luY2lubmF0aScsIHRvOiAnd2FzaGluZ3RvbicsIGlzTm9ydGhlcm46IHRydWUgfSxcbiAgeyBpZDogJ2NpbmNpbm5hdGktbmFzaHZpbGxlJywgZnJvbTogJ2NpbmNpbm5hdGknLCB0bzogJ25hc2h2aWxsZScsIGlzTm9ydGhlcm46IHRydWUsIHJpdmVyQ3Jvc3Npbmc6ICdPaGlvJyB9LFxuICB7IGlkOiAnY2Fpcm8tbmFzaHZpbGxlJywgZnJvbTogJ2NhaXJvJywgdG86ICduYXNodmlsbGUnLCBpc05vcnRoZXJuOiBmYWxzZSwgcml2ZXJDcm9zc2luZzogJ1Rlbm5lc3NlZScgfSxcbiAgeyBpZDogJ2NhaXJvLXZpY2tzYnVyZycsIGZyb206ICdjYWlybycsIHRvOiAndmlja3NidXJnJywgaXNOb3J0aGVybjogZmFsc2UsIHJpdmVyQ3Jvc3Npbmc6ICdNaXNzaXNzaXBwaScgfSxcbiAgeyBpZDogJ3dhc2hpbmd0b24tcmljaG1vbmQnLCBmcm9tOiAnd2FzaGluZ3RvbicsIHRvOiAncmljaG1vbmQnLCBpc05vcnRoZXJuOiB0cnVlLCByaXZlckNyb3NzaW5nOiAnUG90b21hYycgfSxcbiAgeyBpZDogJ25hc2h2aWxsZS1jaGF0dGFub29nYScsIGZyb206ICduYXNodmlsbGUnLCB0bzogJ2NoYXR0YW5vb2dhJywgaXNOb3J0aGVybjogZmFsc2UgfSxcbiAgeyBpZDogJ2NoYXR0YW5vb2dhLWF0bGFudGEnLCBmcm9tOiAnY2hhdHRhbm9vZ2EnLCB0bzogJ2F0bGFudGEnLCBpc05vcnRoZXJuOiBmYWxzZSB9LFxuICB7IGlkOiAnY2hhdHRhbm9vZ2EtcmljaG1vbmQnLCBmcm9tOiAnY2hhdHRhbm9vZ2EnLCB0bzogJ3JpY2htb25kJywgaXNOb3J0aGVybjogZmFsc2UgfSxcbiAgeyBpZDogJ3ZpY2tzYnVyZy1uZXdfb3JsZWFucycsIGZyb206ICd2aWNrc2J1cmcnLCB0bzogJ25ld19vcmxlYW5zJywgaXNOb3J0aGVybjogZmFsc2UsIHJpdmVyQ3Jvc3Npbmc6ICdNaXNzaXNzaXBwaScgfSxcbiAgeyBpZDogJ3ZpY2tzYnVyZy1hdGxhbnRhJywgZnJvbTogJ3ZpY2tzYnVyZycsIHRvOiAnYXRsYW50YScsIGlzTm9ydGhlcm46IGZhbHNlIH0sXG4gIHsgaWQ6ICdhdGxhbnRhLXNhdmFubmFoJywgZnJvbTogJ2F0bGFudGEnLCB0bzogJ3NhdmFubmFoJywgaXNOb3J0aGVybjogZmFsc2UgfSxcbiAgeyBpZDogJ2F0bGFudGEtY2hhcmxlc3RvbicsIGZyb206ICdhdGxhbnRhJywgdG86ICdjaGFybGVzdG9uJywgaXNOb3J0aGVybjogZmFsc2UgfSxcbiAgeyBpZDogJ3JpY2htb25kLWNoYXJsZXN0b24nLCBmcm9tOiAncmljaG1vbmQnLCB0bzogJ2NoYXJsZXN0b24nLCBpc05vcnRoZXJuOiBmYWxzZSB9LFxuICB7IGlkOiAnc2F2YW5uYWgtY2hhcmxlc3RvbicsIGZyb206ICdzYXZhbm5haCcsIHRvOiAnY2hhcmxlc3RvbicsIGlzTm9ydGhlcm46IGZhbHNlIH0sXG5dO1xuXG5leHBvcnQgaW50ZXJmYWNlIFJpdmVyT3ZlcmxheSB7XG4gIG5hbWU6IHN0cmluZztcbiAgcG9pbnRzOiBBcnJheTx7IG54OiBudW1iZXI7IG55OiBudW1iZXIgfT47XG59XG5cbmV4cG9ydCBjb25zdCBSSVZFUl9PVkVSTEFZUzogUml2ZXJPdmVybGF5W10gPSBbXG4gIHtcbiAgICBuYW1lOiAnTWlzc2lzc2lwcGkgUml2ZXInLFxuICAgIHBvaW50czogW1xuICAgICAgeyBueDogMC4zMTIsIG55OiAwLjA5IH0sXG4gICAgICB7IG54OiAwLjMyNSwgbnk6IDAuMjU1IH0sXG4gICAgICB7IG54OiAwLjM1NSwgbnk6IDAuMzIgfSxcbiAgICAgIHsgbng6IDAuMzc4LCBueTogMC4zNzIgfSxcbiAgICAgIHsgbng6IDAuMzUyLCBueTogMC40OSB9LFxuICAgICAgeyBueDogMC4zNDYsIG55OiAwLjYxMiB9LFxuICAgICAgeyBueDogMC4zNDQsIG55OiAwLjcwIH0sXG4gICAgICB7IG54OiAwLjM2Miwgbnk6IDAuNzc1IH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdPaGlvIFJpdmVyJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgbng6IDAuNjE1LCBueTogMC4xNjUgfSxcbiAgICAgIHsgbng6IDAuNTYsIG55OiAwLjE5NSB9LFxuICAgICAgeyBueDogMC41MTUsIG55OiAwLjIyNSB9LFxuICAgICAgeyBueDogMC40NTUsIG55OiAwLjI5NSB9LFxuICAgICAgeyBueDogMC40MTUsIG55OiAwLjM0IH0sXG4gICAgICB7IG54OiAwLjM3OCwgbnk6IDAuMzcyIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdUZW5uZXNzZWUgUml2ZXInLFxuICAgIHBvaW50czogW1xuICAgICAgeyBueDogMC4zNzgsIG55OiAwLjM3MiB9LFxuICAgICAgeyBueDogMC40Mywgbnk6IDAuNDY1IH0sXG4gICAgICB7IG54OiAwLjQ4NSwgbnk6IDAuNTM1IH0sXG4gICAgICB7IG54OiAwLjU0OCwgbnk6IDAuNTI1IH0sXG4gICAgICB7IG54OiAwLjU5NSwgbnk6IDAuNDU1IH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdQb3RvbWFjIFJpdmVyJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgbng6IDAuNjU1LCBueTogMC4yMTUgfSxcbiAgICAgIHsgbng6IDAuNzEyLCBueTogMC4yNjggfSxcbiAgICAgIHsgbng6IDAuNzM2LCBueTogMC4zMTIgfSxcbiAgICBdLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEhJU1RPUklDQUxfRVZFTlRTOiBIaXN0b3JpY2FsRXZlbnRbXSA9IFtcbiAge1xuICAgIG1vbnRoSW5kZXg6IDAsXG4gICAgdGl0bGU6ICdBUFIgMTg2MSBcdTAwQjcgQU5BQ09OREEgUExBTicsXG4gICAgdGV4dDogJ1VuaW9uIGluZHVzdHJ5IGJvYXN0cyAyMiwwMDAgbWlsZXMgb2YgcmFpbHJvYWQgYW5kIDkwJSBvZiBVLlMuIG1hbnVmYWN0dXJpbmcuIE1haW50YWluIHBvcnQgYmxvY2thZGVzIHRvIGNob2tlIENvbmZlZGVyYXRlIGNvdHRvbiBkaXBsb21hY3kuJyxcbiAgfSxcbiAge1xuICAgIG1vbnRoSW5kZXg6IDQsXG4gICAgdGl0bGU6ICdBVUcgMTg2MSBcdTAwQjcgSU5URVJJT1IgTElORVMnLFxuICAgIHRleHQ6ICdUaGUgQ29uZmVkZXJhY3kgdXNlcyBzaG9ydGVyIGludGVyaW9yIHJhaWwgbGluZXMgdG8gc2hpZnQgdHJvb3BzIHJhcGlkbHlcdTIwMTRidXQgbWlzbWF0Y2hlZCB0cmFjayBnYXVnZXMgYW5kIHBhcnRpc2FuIHJhaWRzIHN0cmFpbiBib3RoIHNpZGVzLicsXG4gIH0sXG4gIHtcbiAgICBtb250aEluZGV4OiA5LFxuICAgIHRpdGxlOiAnSkFOIDE4NjIgXHUwMEI3IFUuUy4gTUlMSVRBUlkgUkFJTFJPQURTJyxcbiAgICB0ZXh0OiAnQ29uZ3Jlc3MgYXV0aG9yaXplcyB0aGUgVS5TLiBNaWxpdGFyeSBSYWlscm9hZCAmIFRlbGVncmFwaCBDb3Jwcy4gQSAzcmQgVW5pb24gaXJvbmNsYWQgc3F1YWRyb24gam9pbnMgdGhlIGNvYXN0YWwgYmxvY2thZGUhJyxcbiAgfSxcbiAge1xuICAgIG1vbnRoSW5kZXg6IDE1LFxuICAgIHRpdGxlOiAnSlVMIDE4NjIgXHUwMEI3IFdFU1RFUk4gUklWRVIgRFJJVkUnLFxuICAgIHRleHQ6ICdDb250cm9sIG9mIENhaXJvLCBOYXNodmlsbGUsIGFuZCB0aGUgTWlzc2lzc2lwcGkgUml2ZXIgY29ycmlkb3IgaXMgdml0YWwgdG8gc3BsaXQgdGhlIENvbmZlZGVyYWN5IGluIHR3by4nLFxuICB9LFxuICB7XG4gICAgbW9udGhJbmRleDogMjYsXG4gICAgdGl0bGU6ICdKVU4gMTg2MyBcdTAwQjcgVklDS1NCVVJHIENBTVBBSUdOJyxcbiAgICB0ZXh0OiAnVmlja3NidXJnIGlzIHRoZSBcIkdpYnJhbHRhciBvZiB0aGUgTWlzc2lzc2lwcGkuXCIgU2V2ZXJpbmcgaXQgaGFsdmVzIENvbmZlZGVyYXRlIHJlaW5mb3JjZW1lbnQgc3BlZWQgYWNyb3NzIHRoZSB0aGVhdGVyLicsXG4gIH0sXG4gIHtcbiAgICBtb250aEluZGV4OiAzNixcbiAgICB0aXRsZTogJ0FQUiAxODY0IFx1MDBCNyBBVExBTlRBIFJBSUwgSEVBUlQnLFxuICAgIHRleHQ6ICdGb3VyIG1ham9yIHJhaWwgbGluZXMgY29udmVyZ2UgYXQgQXRsYW50YS4gQ2FwdHVyaW5nIHRoaXMganVuY3Rpb24gY29sbGFwc2VzIFNvdXRoZXJuIHN1cHBseSBkaXN0cmlidXRpb24uJyxcbiAgfSxcbiAge1xuICAgIG1vbnRoSW5kZXg6IDQ0LFxuICAgIHRpdGxlOiAnREVDIDE4NjQgXHUwMEI3IEZJTkFMIExPR0lTVElDQUwgUFVTSCcsXG4gICAgdGV4dDogJ1dpdGggU291dGhlcm4gcG9ydHMgc3RyYW5nbGVkIGFuZCByYWlsIGp1bmN0aW9ucyBzZXZlcmVkLCBwcmVzcyBzdXBwbHkgbGluZXMgdG93YXJkIFJpY2htb25kIHRvIGVuZCB0aGUgd2FyLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgTU9OVEhfTkFNRVMgPSBbXG4gICdKQU4nLCAnRkVCJywgJ01BUicsICdBUFInLCAnTUFZJywgJ0pVTicsXG4gICdKVUwnLCAnQVVHJywgJ1NFUCcsICdPQ1QnLCAnTk9WJywgJ0RFQycsXG5dO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBIVUJfREVGSU5JVElPTlMsXG4gIFJBSUxfRURHRV9ERUZJTklUSU9OUyxcbiAgSElTVE9SSUNBTF9FVkVOVFMsXG4gIE1PTlRIX05BTUVTLFxufSBmcm9tICcuLi9kYXRhL21hcERhdGEnO1xuaW1wb3J0IHtcbiAgRGlzcGF0Y2hUeXBlLFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgSHViSWQsXG4gIEh1YlN0YXRlLFxuICBSYWlsRWRnZVN0YXRlLFxuICBSZXBhaXJDcmV3VW5pdCxcbiAgU2Vhc29uLFxuICBUcmFpblVuaXQsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW1FdmVudHMge1xuICBzdGF0ZV9jaGFuZ2VkOiAoc25hcHNob3Q6IEdhbWVTdGF0ZVNuYXBzaG90KSA9PiB2b2lkO1xuICB0cmFpbl9kaXNwYXRjaGVkOiAodHJhaW46IFRyYWluVW5pdCkgPT4gdm9pZDtcbiAgdHJhaW5fYXJyaXZlZDogKGRhdGE6IHsgdHJhaW46IFRyYWluVW5pdDsgY2FwdHVyZWQ6IGJvb2xlYW47IGh1YklkOiBIdWJJZDsgZGVsdGE6IG51bWJlciB9KSA9PiB2b2lkO1xuICBjYXJnb19sb3N0OiAoZGF0YTogeyBlZGdlSWQ6IHN0cmluZzsgaHViSWQ6IEh1YklkIH0pID0+IHZvaWQ7XG4gIHJhaWxfc2Fib3RhZ2VkOiAoZWRnZTogUmFpbEVkZ2VTdGF0ZSkgPT4gdm9pZDtcbiAgcmFpbF9yZXBhaXJlZDogKGVkZ2U6IFJhaWxFZGdlU3RhdGUpID0+IHZvaWQ7XG4gIGJyaWRnZV9mbG9vZGVkOiAoZWRnZTogUmFpbEVkZ2VTdGF0ZSkgPT4gdm9pZDtcbiAgaHViX2NhcHR1cmVkOiAoaHViOiBIdWJTdGF0ZSkgPT4gdm9pZDtcbiAgdHVybmluZ19wb2ludDogKGRhdGE6IHsgaHViOiBIdWJTdGF0ZTsgdGl0bGU6IHN0cmluZzsgYm9keTogc3RyaW5nIH0pID0+IHZvaWQ7XG4gIGhpc3RvcmljYWxfZGlzcGF0Y2g6IChkYXRhOiB7IHRpdGxlOiBzdHJpbmc7IHRleHQ6IHN0cmluZyB9KSA9PiB2b2lkO1xuICB0ZWxlZ3JhcGhfc2VudDogKGRhdGE6IHsgdHlwZTogRGlzcGF0Y2hUeXBlOyBtZXNzYWdlOiBzdHJpbmcgfSkgPT4gdm9pZDtcbiAgYmxvY2thZGVfY2hhbmdlZDogKGh1YjogSHViU3RhdGUpID0+IHZvaWQ7XG4gIGNvYWxfc2hvcnRhZ2U6IChhY3RpdmU6IGJvb2xlYW4pID0+IHZvaWQ7XG4gIGdhbWVfb3ZlcjogKHNuYXBzaG90OiBHYW1lU3RhdGVTbmFwc2hvdCkgPT4gdm9pZDtcbn1cblxuY29uc3QgU0VDT05EU19QRVJfTU9OVEggPSA0LjY7XG5jb25zdCBNQVhfTU9OVEhTID0gNDg7IC8vIEFwciAxODYxICgwKSAtPiBBcHIgMTg2NSAoNDgpXG5cbmV4cG9ydCBjbGFzcyBMb2dpc3RpY3NTaW0gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInID0gJ3RpdGxlJztcbiAgcHVibGljIG91dGNvbWU6ICdub25lJyB8ICd2aWN0b3J5JyB8ICdkZWZlYXQnID0gJ25vbmUnO1xuICBwdWJsaWMgb3V0Y29tZVJlYXNvbiA9ICcnO1xuICBwdWJsaWMgc3BlZWQ6IDAgfCAxIHwgMiA9IDE7XG4gIHB1YmxpYyBzY29yZSA9IDA7XG5cbiAgcHVibGljIGh1YnM6IE1hcDxIdWJJZCwgSHViU3RhdGU+ID0gbmV3IE1hcCgpO1xuICBwdWJsaWMgZWRnZXM6IE1hcDxzdHJpbmcsIFJhaWxFZGdlU3RhdGU+ID0gbmV3IE1hcCgpO1xuICBwdWJsaWMgdHJhaW5zOiBUcmFpblVuaXRbXSA9IFtdO1xuICBwdWJsaWMgcmVwYWlyQ3Jld3M6IFJlcGFpckNyZXdVbml0W10gPSBbXTtcblxuICBwdWJsaWMgc2VsZWN0ZWRIdWI6IEh1YklkIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBjb2FsID0gODU7XG4gIHB1YmxpYyBjb2FsU2hvcnRhZ2UgPSBmYWxzZTtcbiAgcHVibGljIHByaW9yaXR5UmFpbFRpbWVyID0gMDtcbiAgcHVibGljIG1heFNxdWFkcm9ucyA9IDI7XG5cbiAgcHVibGljIG1vbnRoRWxhcHNlZCA9IDA7XG4gIHB1YmxpYyBtb250aEluZGV4ID0gMDtcbiAgcHVibGljIHRyYWluc0RlbGl2ZXJlZCA9IDA7XG4gIHB1YmxpYyByYWlsc1JlcGFpcmVkID0gMDtcblxuICBwdWJsaWMgY29vbGRvd25zOiBSZWNvcmQ8RGlzcGF0Y2hUeXBlLCBudW1iZXI+ID0ge1xuICAgIGJvb3N0X3JlYWRpbmVzczogMCxcbiAgICBwcmlvcml0eV9jb2FsOiAwLFxuICAgIGNvb3JkaW5hdGVfb2ZmZW5zaXZlOiAwLFxuICB9O1xuICBwdWJsaWMgcmVhZG9ubHkgbWF4Q29vbGRvd25zOiBSZWNvcmQ8RGlzcGF0Y2hUeXBlLCBudW1iZXI+ID0ge1xuICAgIGJvb3N0X3JlYWRpbmVzczogOSxcbiAgICBwcmlvcml0eV9jb2FsOiAxMixcbiAgICBjb29yZGluYXRlX29mZmVuc2l2ZTogMTUsXG4gIH07XG5cbiAgcHJpdmF0ZSBuZXh0VW5pdElkID0gMTtcbiAgcHJpdmF0ZSByYWlkVGltZXIgPSAxMTtcbiAgcHJpdmF0ZSBmbG9vZFRpbWVyID0gNi41O1xuICBwcml2YXRlIHRyaWdnZXJlZEV2ZW50czogU2V0PG51bWJlcj4gPSBuZXcgU2V0KCk7XG4gIHByaXZhdGUgcm5nU3RhdGUgPSAxODYxMDQxMjtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMucmVzZXQoZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSByYW5kKCk6IG51bWJlciB7XG4gICAgLy8gRGV0ZXJtaW5pc3RpYyBMQ0cgZm9yIHJlcHJvZHVjaWJsZSBwbGF5dGVzdCBzaW11bGF0aW9uc1xuICAgIHRoaXMucm5nU3RhdGUgPSAodGhpcy5ybmdTdGF0ZSAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gdGhpcy5ybmdTdGF0ZSAvIDB4ZmZmZmZmZmY7XG4gIH1cblxuICBwdWJsaWMgcmVzZXQoc3RhcnRQbGF5aW5nID0gZmFsc2UpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9IHN0YXJ0UGxheWluZyA/ICdwbGF5aW5nJyA6ICd0aXRsZSc7XG4gICAgdGhpcy5vdXRjb21lID0gJ25vbmUnO1xuICAgIHRoaXMub3V0Y29tZVJlYXNvbiA9ICcnO1xuICAgIHRoaXMuc3BlZWQgPSAxO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuY29hbCA9IDg1O1xuICAgIHRoaXMuY29hbFNob3J0YWdlID0gZmFsc2U7XG4gICAgdGhpcy5wcmlvcml0eVJhaWxUaW1lciA9IDA7XG4gICAgdGhpcy5tYXhTcXVhZHJvbnMgPSAyO1xuICAgIHRoaXMubW9udGhFbGFwc2VkID0gMDtcbiAgICB0aGlzLm1vbnRoSW5kZXggPSAwO1xuICAgIHRoaXMudHJhaW5zRGVsaXZlcmVkID0gMDtcbiAgICB0aGlzLnJhaWxzUmVwYWlyZWQgPSAwO1xuICAgIHRoaXMuc2VsZWN0ZWRIdWIgPSBudWxsO1xuICAgIHRoaXMudHJhaW5zID0gW107XG4gICAgdGhpcy5yZXBhaXJDcmV3cyA9IFtdO1xuICAgIHRoaXMubmV4dFVuaXRJZCA9IDE7XG4gICAgdGhpcy5yYWlkVGltZXIgPSAxMTtcbiAgICB0aGlzLmZsb29kVGltZXIgPSA2LjU7XG4gICAgdGhpcy50cmlnZ2VyZWRFdmVudHMuY2xlYXIoKTtcbiAgICB0aGlzLnJuZ1N0YXRlID0gMTg2MTA0MTI7XG5cbiAgICB0aGlzLmNvb2xkb3ducyA9IHtcbiAgICAgIGJvb3N0X3JlYWRpbmVzczogMCxcbiAgICAgIHByaW9yaXR5X2NvYWw6IDAsXG4gICAgICBjb29yZGluYXRlX29mZmVuc2l2ZTogMCxcbiAgICB9O1xuXG4gICAgdGhpcy5odWJzLmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCBkZWYgb2YgSFVCX0RFRklOSVRJT05TKSB7XG4gICAgICB0aGlzLmh1YnMuc2V0KGRlZi5pZCwge1xuICAgICAgICAuLi5kZWYsXG4gICAgICAgIGZhY3Rpb246IGRlZi5pbml0aWFsRmFjdGlvbixcbiAgICAgICAgc3VwcGx5OiBkZWYuaW5pdGlhbFN1cHBseSxcbiAgICAgICAgYmxvY2thZGVkOiBkZWYuaWQgPT09ICduZXdfb3JsZWFucycgfHwgZGVmLmlkID09PSAnY2hhcmxlc3RvbicsXG4gICAgICAgIHJhaWRXYXJuaW5nVGltZXI6IDAsXG4gICAgICAgIGhpZ2hsaWdodFRpbWVyOiAwLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5lZGdlcy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgZGVmIG9mIFJBSUxfRURHRV9ERUZJTklUSU9OUykge1xuICAgICAgdGhpcy5lZGdlcy5zZXQoZGVmLmlkLCB7XG4gICAgICAgIC4uLmRlZixcbiAgICAgICAgc2Fib3RhZ2VkOiBmYWxzZSxcbiAgICAgICAgZmxvb2RlZFRpbWVyOiAwLFxuICAgICAgICByZXBhaXJQcm9ncmVzczogMCxcbiAgICAgICAgYmVpbmdSZXBhaXJlZDogZmFsc2UsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBUcmlnZ2VyIEFwcmlsIDE4NjEgb3BlbmluZyBkaXNwYXRjaFxuICAgIHRoaXMudHJpZ2dlcmVkRXZlbnRzLmFkZCgwKTtcbiAgICBpZiAoc3RhcnRQbGF5aW5nKSB7XG4gICAgICB0aGlzLmVtaXQoJ2hpc3RvcmljYWxfZGlzcGF0Y2gnLCB7XG4gICAgICAgIHRpdGxlOiBISVNUT1JJQ0FMX0VWRU5UU1swXS50aXRsZSxcbiAgICAgICAgdGV4dDogSElTVE9SSUNBTF9FVkVOVFNbMF0udGV4dCxcbiAgICAgIH0pO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5yZXNldCh0cnVlKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0U3BlZWQoc3BlZWQ6IDAgfCAxIHwgMik6IHZvaWQge1xuICAgIHRoaXMuc3BlZWQgPSBzcGVlZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIGdldFNlYXNvbihtb250aElkeCA9IHRoaXMubW9udGhJbmRleCk6IFNlYXNvbiB7XG4gICAgLy8gbW9udGhJZHggMCA9IEFwciAoaW5kZXggMylcbiAgICBjb25zdCBjYWxNb250aCA9ICgzICsgbW9udGhJZHgpICUgMTI7IC8vIDA9SmFuLi4xMT1EZWNcbiAgICBpZiAoY2FsTW9udGggPj0gMiAmJiBjYWxNb250aCA8PSA0KSByZXR1cm4gJ3NwcmluZyc7XG4gICAgaWYgKGNhbE1vbnRoID49IDUgJiYgY2FsTW9udGggPD0gNykgcmV0dXJuICdzdW1tZXInO1xuICAgIGlmIChjYWxNb250aCA+PSA4ICYmIGNhbE1vbnRoIDw9IDEwKSByZXR1cm4gJ2F1dHVtbic7XG4gICAgcmV0dXJuICd3aW50ZXInO1xuICB9XG5cbiAgcHVibGljIGdldERhdGVMYWJlbChtb250aElkeCA9IHRoaXMubW9udGhJbmRleCk6IHN0cmluZyB7XG4gICAgY29uc3QgdG90YWxNb250aHMgPSAzICsgbW9udGhJZHg7XG4gICAgY29uc3QgeWVhciA9IDE4NjEgKyBNYXRoLmZsb29yKHRvdGFsTW9udGhzIC8gMTIpO1xuICAgIGNvbnN0IGNhbE1vbnRoID0gdG90YWxNb250aHMgJSAxMjtcbiAgICByZXR1cm4gYCR7TU9OVEhfTkFNRVNbY2FsTW9udGhdfSAke3llYXJ9YDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRBY3RpdmVCbG9ja2FkZXMoKTogbnVtYmVyIHtcbiAgICBsZXQgY291bnQgPSAwO1xuICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLmh1YnMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChoLmlzUG9ydCAmJiAoaC5ibG9ja2FkZWQgfHwgaC5mYWN0aW9uID09PSAndW5pb24nKSkge1xuICAgICAgICBjb3VudCsrO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gY291bnQ7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q3NhUmVpbmZvcmNlUmF0ZSgpOiBudW1iZXIge1xuICAgIGxldCByYXRlID0gMS4wO1xuICAgIGNvbnN0IHZpY2tzYnVyZyA9IHRoaXMuaHVicy5nZXQoJ3ZpY2tzYnVyZycpO1xuICAgIGNvbnN0IGF0bGFudGEgPSB0aGlzLmh1YnMuZ2V0KCdhdGxhbnRhJyk7XG4gICAgLy8gU3RyYXRlZ2ljIHR1cm5pbmcgcG9pbnRzIGN1dCBvcHBvc2luZyByZWluZm9yY2VtZW50IHNwZWVkIGJ5IDUwJSBlYWNoXG4gICAgaWYgKHZpY2tzYnVyZyAmJiB2aWNrc2J1cmcuZmFjdGlvbiA9PT0gJ3VuaW9uJykgcmF0ZSAqPSAwLjU7XG4gICAgaWYgKGF0bGFudGEgJiYgYXRsYW50YS5mYWN0aW9uID09PSAndW5pb24nKSByYXRlICo9IDAuNTtcbiAgICAvLyBCbG9ja2FkZSBjaG9rZXMgY290dG9uIGRpcGxvbWFjeSBpbXBvcnRzXG4gICAgY29uc3QgYmxvY2thZGVzID0gdGhpcy5nZXRBY3RpdmVCbG9ja2FkZXMoKTtcbiAgICBjb25zdCBibG9ja2FkZVBlbmFsdHkgPSAxLjAgLSBibG9ja2FkZXMgKiAwLjE7IC8vIHVwIHRvIC0zMCUgYWRkaXRpb25hbCBjaG9rZVxuICAgIHJldHVybiBNYXRoLm1heCgwLjE1LCByYXRlICogYmxvY2thZGVQZW5hbHR5KTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRFZGdlQmV0d2VlbihhOiBIdWJJZCwgYjogSHViSWQpOiBSYWlsRWRnZVN0YXRlIHwgdW5kZWZpbmVkIHtcbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgdGhpcy5lZGdlcy52YWx1ZXMoKSkge1xuICAgICAgaWYgKChlZGdlLmZyb20gPT09IGEgJiYgZWRnZS50byA9PT0gYikgfHwgKGVkZ2UuZnJvbSA9PT0gYiAmJiBlZGdlLnRvID09PSBhKSkge1xuICAgICAgICByZXR1cm4gZWRnZTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgfVxuXG4gIHB1YmxpYyBmaW5kUmFpbFBhdGgoZnJvbTogSHViSWQsIHRvOiBIdWJJZCk6IEh1YklkW10gfCBudWxsIHtcbiAgICBpZiAoZnJvbSA9PT0gdG8pIHJldHVybiBudWxsO1xuICAgIGNvbnN0IHF1ZXVlOiBIdWJJZFtdW10gPSBbW2Zyb21dXTtcbiAgICBjb25zdCB2aXNpdGVkID0gbmV3IFNldDxIdWJJZD4oW2Zyb21dKTtcblxuICAgIHdoaWxlIChxdWV1ZS5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBwYXRoID0gcXVldWUuc2hpZnQoKSE7XG4gICAgICBjb25zdCBjdXJyID0gcGF0aFtwYXRoLmxlbmd0aCAtIDFdO1xuICAgICAgaWYgKGN1cnIgPT09IHRvKSByZXR1cm4gcGF0aDtcblxuICAgICAgLy8gQ2Fubm90IHRyYXZlcnNlIHRocm91Z2ggYW4gZW5lbXkgaHViIHVubGVzcyBpdCBpcyB0aGUgZmluYWwgZGVzdGluYXRpb25cbiAgICAgIGNvbnN0IGN1cnJIdWIgPSB0aGlzLmh1YnMuZ2V0KGN1cnIpO1xuICAgICAgaWYgKGN1cnIgIT09IGZyb20gJiYgY3Vyckh1YiAmJiBjdXJySHViLmZhY3Rpb24gIT09ICd1bmlvbicpIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGZvciAoY29uc3QgZWRnZSBvZiB0aGlzLmVkZ2VzLnZhbHVlcygpKSB7XG4gICAgICAgIGlmIChlZGdlLnNhYm90YWdlZCkgY29udGludWU7XG4gICAgICAgIGxldCBuZXh0OiBIdWJJZCB8IG51bGwgPSBudWxsO1xuICAgICAgICBpZiAoZWRnZS5mcm9tID09PSBjdXJyKSBuZXh0ID0gZWRnZS50bztcbiAgICAgICAgZWxzZSBpZiAoZWRnZS50byA9PT0gY3VycikgbmV4dCA9IGVkZ2UuZnJvbTtcbiAgICAgICAgaWYgKCFuZXh0IHx8IHZpc2l0ZWQuaGFzKG5leHQpKSBjb250aW51ZTtcblxuICAgICAgICBjb25zdCBuZXh0SHViID0gdGhpcy5odWJzLmdldChuZXh0KTtcbiAgICAgICAgaWYgKCFuZXh0SHViKSBjb250aW51ZTtcbiAgICAgICAgLy8gQWxsb3cgc3RlcHBpbmcgaW50byBVbmlvbiBodWJzIG9yIHRoZSB0YXJnZXQgQ29uZmVkZXJhdGUgaHViXG4gICAgICAgIGlmIChuZXh0SHViLmZhY3Rpb24gPT09ICd1bmlvbicgfHwgbmV4dCA9PT0gdG8pIHtcbiAgICAgICAgICB2aXNpdGVkLmFkZChuZXh0KTtcbiAgICAgICAgICBxdWV1ZS5wdXNoKFsuLi5wYXRoLCBuZXh0XSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0SHViKGh1YklkOiBIdWJJZCB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkSHViID0gaHViSWQ7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZV9jaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBoYW5kbGVIdWJDbGljayhodWJJZDogSHViSWQpOiB7IGFjdGlvbjogc3RyaW5nOyBvazogYm9vbGVhbiB9IHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIHsgYWN0aW9uOiAnaWdub3JlZCcsIG9rOiBmYWxzZSB9O1xuICAgIGNvbnN0IGNsaWNrZWQgPSB0aGlzLmh1YnMuZ2V0KGh1YklkKTtcbiAgICBpZiAoIWNsaWNrZWQpIHJldHVybiB7IGFjdGlvbjogJ25vbmUnLCBvazogZmFsc2UgfTtcblxuICAgIC8vIElmIGEgVW5pb24gaHViIGlzIGFscmVhZHkgc2VsZWN0ZWQgYW5kIHdlIGNsaWNrIGFub3RoZXIgaHViLCB0cnkgdG8gZGlzcGF0Y2ggYSB0cmFpbiFcbiAgICBpZiAodGhpcy5zZWxlY3RlZEh1YiAmJiB0aGlzLnNlbGVjdGVkSHViICE9PSBodWJJZCkge1xuICAgICAgY29uc3Qgb3JpZ2luID0gdGhpcy5odWJzLmdldCh0aGlzLnNlbGVjdGVkSHViKTtcbiAgICAgIGlmIChvcmlnaW4gJiYgb3JpZ2luLmZhY3Rpb24gPT09ICd1bmlvbicpIHtcbiAgICAgICAgY29uc3Qgc2VudCA9IHRoaXMuZGlzcGF0Y2hUcmFpbih0aGlzLnNlbGVjdGVkSHViLCBodWJJZCk7XG4gICAgICAgIGlmIChzZW50KSB7XG4gICAgICAgICAgcmV0dXJuIHsgYWN0aW9uOiAnZGlzcGF0Y2gnLCBvazogdHJ1ZSB9O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gSWYgY2xpY2tpbmcgYSBDb25mZWRlcmF0ZSBodWIgd2l0aG91dCBhIHNlbGVjdGVkIG9yaWdpbiwgYXV0by1yb3V0ZSBmcm9tIG5lYXJlc3QgY29ubmVjdGVkIFVuaW9uIGh1YlxuICAgIGlmIChjbGlja2VkLmZhY3Rpb24gPT09ICdjb25mZWRlcmF0ZScpIHtcbiAgICAgIGlmIChjbGlja2VkLmlzUG9ydCAmJiB0aGlzLnNlbGVjdGVkSHViID09PSBodWJJZCkge1xuICAgICAgICAvLyBDbGlja2luZyBhbiBhbHJlYWR5LXNlbGVjdGVkIHBvcnQgdG9nZ2xlcyBibG9ja2FkZVxuICAgICAgICBjb25zdCBvayA9IHRoaXMudG9nZ2xlQmxvY2thZGUoaHViSWQpO1xuICAgICAgICByZXR1cm4geyBhY3Rpb246ICdibG9ja2FkZScsIG9rIH07XG4gICAgICB9XG4gICAgICBjb25zdCBiZXN0T3JpZ2luID0gdGhpcy5maW5kTmVhcmVzdFVuaW9uT3JpZ2luKGh1YklkKTtcbiAgICAgIGlmIChiZXN0T3JpZ2luKSB7XG4gICAgICAgIGNvbnN0IHNlbnQgPSB0aGlzLmRpc3BhdGNoVHJhaW4oYmVzdE9yaWdpbiwgaHViSWQpO1xuICAgICAgICBpZiAoc2VudCkge1xuICAgICAgICAgIHRoaXMuc2VsZWN0ZWRIdWIgPSBiZXN0T3JpZ2luO1xuICAgICAgICAgIHJldHVybiB7IGFjdGlvbjogJ2F1dG9fZGlzcGF0Y2gnLCBvazogdHJ1ZSB9O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICB0aGlzLnNlbGVjdGVkSHViID0gaHViSWQ7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgICAgcmV0dXJuIHsgYWN0aW9uOiAnc2VsZWN0Jywgb2s6IHRydWUgfTtcbiAgICB9XG5cbiAgICAvLyBTZWxlY3QgVW5pb24gaHViXG4gICAgdGhpcy5zZWxlY3RlZEh1YiA9IGh1YklkO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVfY2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgcmV0dXJuIHsgYWN0aW9uOiAnc2VsZWN0Jywgb2s6IHRydWUgfTtcbiAgfVxuXG4gIHByaXZhdGUgZmluZE5lYXJlc3RVbmlvbk9yaWdpbih0YXJnZXQ6IEh1YklkKTogSHViSWQgfCBudWxsIHtcbiAgICBsZXQgYmVzdEh1YjogSHViSWQgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdExlbiA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLmh1YnMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChoLmZhY3Rpb24gIT09ICd1bmlvbicgfHwgaC5zdXBwbHkgPCAyMCkgY29udGludWU7XG4gICAgICBjb25zdCBwYXRoID0gdGhpcy5maW5kUmFpbFBhdGgoaC5pZCwgdGFyZ2V0KTtcbiAgICAgIGlmIChwYXRoICYmIHBhdGgubGVuZ3RoIDwgYmVzdExlbikge1xuICAgICAgICBiZXN0TGVuID0gcGF0aC5sZW5ndGg7XG4gICAgICAgIGJlc3RIdWIgPSBoLmlkO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYmVzdEh1YjtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaFRyYWluKGZyb206IEh1YklkLCB0bzogSHViSWQpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IG9yaWdpbiA9IHRoaXMuaHVicy5nZXQoZnJvbSk7XG4gICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5odWJzLmdldCh0byk7XG4gICAgaWYgKCFvcmlnaW4gfHwgIXRhcmdldCB8fCBvcmlnaW4uZmFjdGlvbiAhPT0gJ3VuaW9uJykgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgcGF0aCA9IHRoaXMuZmluZFJhaWxQYXRoKGZyb20sIHRvKTtcbiAgICBpZiAoIXBhdGggfHwgcGF0aC5sZW5ndGggPCAyKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RlbGVncmFwaF9zZW50Jywge1xuICAgICAgICB0eXBlOiAnYm9vc3RfcmVhZGluZXNzJyxcbiAgICAgICAgbWVzc2FnZTogYE5vIGludGFjdCByYWlsIHJvdXRlIGZyb20gJHtvcmlnaW4ubmFtZX0gdG8gJHt0YXJnZXQubmFtZX0gXHUyMDE0IHJlcGFpciBzYWJvdGFnZWQgcmFpbHMgZmlyc3QhYCxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGNvbnN0IGNvYWxDb3N0ID0gMTI7XG4gICAgaWYgKHRoaXMuY29hbCA8IGNvYWxDb3N0KSB7XG4gICAgICB0aGlzLmNvYWxTaG9ydGFnZSA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ2NvYWxfc2hvcnRhZ2UnLCB0cnVlKTtcbiAgICAgIHRoaXMuZW1pdCgndGVsZWdyYXBoX3NlbnQnLCB7XG4gICAgICAgIHR5cGU6ICdwcmlvcml0eV9jb2FsJyxcbiAgICAgICAgbWVzc2FnZTogJ0NvYWwgcmVzZXJ2ZSB0b28gbG93IHRvIGRpc3BhdGNoISBVc2UgWzJdIENvYWwgU3VyZ2Ugb3Igd2FpdCBmb3IgTm9ydGhlcm4gZGVwb3RzLicsXG4gICAgICB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy50cmFpbnMubGVuZ3RoID49IDEwKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLmNvYWwgPSBNYXRoLm1heCgwLCB0aGlzLmNvYWwgLSBjb2FsQ29zdCk7XG4gICAgY29uc3QgY2FyZ286IFRyYWluVW5pdFsnY2FyZ28nXSA9XG4gICAgICB0YXJnZXQuZmFjdGlvbiA9PT0gJ2NvbmZlZGVyYXRlJyA/ICdtdW5pdGlvbnMnIDogb3JpZ2luLmlzRGVwb3QgPyAnY29hbCcgOiAnc3VwcGx5JztcblxuICAgIGNvbnN0IHRyYWluOiBUcmFpblVuaXQgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0VW5pdElkKyssXG4gICAgICBwYXRoLFxuICAgICAgc2VnbWVudEluZGV4OiAwLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICBjYXJnbyxcbiAgICAgIGhhbHRlZEJ5Q29hbDogZmFsc2UsXG4gICAgICBvcmlnaW5IdWI6IGZyb20sXG4gICAgICB0YXJnZXRIdWI6IHRvLFxuICAgIH07XG4gICAgdGhpcy50cmFpbnMucHVzaCh0cmFpbik7XG4gICAgb3JpZ2luLmhpZ2hsaWdodFRpbWVyID0gMC42O1xuICAgIHRoaXMuZW1pdCgndHJhaW5fZGlzcGF0Y2hlZCcsIHRyYWluKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJlcGFpckVkZ2UoZWRnZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGVkZ2UgPSB0aGlzLmVkZ2VzLmdldChlZGdlSWQpO1xuICAgIGlmICghZWRnZSB8fCAhZWRnZS5zYWJvdGFnZWQgfHwgZWRnZS5iZWluZ1JlcGFpcmVkKSByZXR1cm4gZmFsc2U7XG5cbiAgICBlZGdlLmJlaW5nUmVwYWlyZWQgPSB0cnVlO1xuICAgIGVkZ2UucmVwYWlyUHJvZ3Jlc3MgPSAwO1xuICAgIHRoaXMucmVwYWlyQ3Jld3MucHVzaCh7XG4gICAgICBpZDogdGhpcy5uZXh0VW5pdElkKyssXG4gICAgICBlZGdlSWQsXG4gICAgICBwcm9ncmVzczogMCxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZUJsb2NrYWRlKHBvcnRJZDogSHViSWQpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHBvcnQgPSB0aGlzLmh1YnMuZ2V0KHBvcnRJZCk7XG4gICAgaWYgKCFwb3J0IHx8ICFwb3J0LmlzUG9ydCB8fCBwb3J0LmZhY3Rpb24gPT09ICd1bmlvbicpIHJldHVybiBmYWxzZTtcblxuICAgIGlmIChwb3J0LmJsb2NrYWRlZCkge1xuICAgICAgcG9ydC5ibG9ja2FkZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuZW1pdCgnYmxvY2thZGVfY2hhbmdlZCcsIHBvcnQpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZV9jaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIC8vIENvdW50IGN1cnJlbnRseSBhc3NpZ25lZCBzcXVhZHJvbnMgb24gQ1NBIHBvcnRzXG4gICAgbGV0IHVzZWQgPSAwO1xuICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLmh1YnMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChoLmlzUG9ydCAmJiBoLmZhY3Rpb24gPT09ICdjb25mZWRlcmF0ZScgJiYgaC5ibG9ja2FkZWQpIHVzZWQrKztcbiAgICB9XG4gICAgaWYgKHVzZWQgPj0gdGhpcy5tYXhTcXVhZHJvbnMpIHtcbiAgICAgIHRoaXMuZW1pdCgndGVsZWdyYXBoX3NlbnQnLCB7XG4gICAgICAgIHR5cGU6ICdib29zdF9yZWFkaW5lc3MnLFxuICAgICAgICBtZXNzYWdlOiBgQWxsICR7dGhpcy5tYXhTcXVhZHJvbnN9IElyb25jbGFkIFNxdWFkcm9ucyBkZXBsb3llZCEgVW5hc3NpZ24gYW5vdGhlciBwb3J0IG9yIHdhaXQgZm9yIDE4NjIgbmF2YWwgZXhwYW5zaW9uLmAsXG4gICAgICB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBwb3J0LmJsb2NrYWRlZCA9IHRydWU7XG4gICAgdGhpcy5lbWl0KCdibG9ja2FkZV9jaGFuZ2VkJywgcG9ydCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZV9jaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzZW5kVGVsZWdyYXBoKHR5cGU6IERpc3BhdGNoVHlwZSk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuY29vbGRvd25zW3R5cGVdID4gMCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5jb29sZG93bnNbdHlwZV0gPSB0aGlzLm1heENvb2xkb3duc1t0eXBlXTtcbiAgICBsZXQgbWVzc2FnZSA9ICcnO1xuXG4gICAgaWYgKHR5cGUgPT09ICdib29zdF9yZWFkaW5lc3MnKSB7XG4gICAgICBjb25zdCBzZWxlY3RlZCA9IHRoaXMuc2VsZWN0ZWRIdWIgPyB0aGlzLmh1YnMuZ2V0KHRoaXMuc2VsZWN0ZWRIdWIpIDogbnVsbDtcbiAgICAgIGlmIChzZWxlY3RlZCAmJiBzZWxlY3RlZC5mYWN0aW9uID09PSAndW5pb24nKSB7XG4gICAgICAgIHNlbGVjdGVkLnN1cHBseSA9IE1hdGgubWluKDEwMCwgc2VsZWN0ZWQuc3VwcGx5ICsgMjgpO1xuICAgICAgICBzZWxlY3RlZC5oaWdobGlnaHRUaW1lciA9IDEuMjtcbiAgICAgICAgbWVzc2FnZSA9IGBUZWxlZ3JhcGggdG8gJHtzZWxlY3RlZC5uYW1lfTogR2Fycmlzb24gcmVhZGluZXNzIHN1cmdlZCAoKzI4JSkuYDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLmh1YnMudmFsdWVzKCkpIHtcbiAgICAgICAgICBpZiAoaC5mYWN0aW9uID09PSAndW5pb24nKSB7XG4gICAgICAgICAgICBoLnN1cHBseSA9IE1hdGgubWluKDEwMCwgaC5zdXBwbHkgKyAxNSk7XG4gICAgICAgICAgICBoLmhpZ2hsaWdodFRpbWVyID0gMS4wO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBtZXNzYWdlID0gJ1RlbGVncmFwaCB0byBhbGwgVW5pb24gZGVwb3RzOiBHZW5lcmFsIHJlYWRpbmVzcyBib29zdGVkICgrMTUlKS4nO1xuICAgICAgfVxuICAgICAgdGhpcy5zY29yZSArPSAyMDtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09ICdwcmlvcml0eV9jb2FsJykge1xuICAgICAgdGhpcy5jb2FsID0gTWF0aC5taW4oMTAwLCB0aGlzLmNvYWwgKyAzNik7XG4gICAgICB0aGlzLnByaW9yaXR5UmFpbFRpbWVyID0gMTA7XG4gICAgICBpZiAodGhpcy5jb2FsU2hvcnRhZ2UgJiYgdGhpcy5jb2FsID49IDEwKSB7XG4gICAgICAgIHRoaXMuY29hbFNob3J0YWdlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZW1pdCgnY29hbF9zaG9ydGFnZScsIGZhbHNlKTtcbiAgICAgIH1cbiAgICAgIGZvciAoY29uc3QgdCBvZiB0aGlzLnRyYWlucykgdC5oYWx0ZWRCeUNvYWwgPSBmYWxzZTtcbiAgICAgIG1lc3NhZ2UgPSAnUHJpb3JpdHkgUmFpbCBUZWxlZ3JhcGg6ICszNiBDb2FsIGRlbGl2ZXJlZCAmIDEuNDVcdTAwRDcgdHJhaW4vcmVwYWlyIHNwZWVkIGZvciAxMHMhJztcbiAgICAgIHRoaXMuc2NvcmUgKz0gMjU7XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSAnY29vcmRpbmF0ZV9vZmZlbnNpdmUnKSB7XG4gICAgICAvLyBTdHJpa2UgYWxsIENvbmZlZGVyYXRlIGh1YnMgYWRqYWNlbnQgdG8gYW4gaW50YWN0IFVuaW9uIHJhaWwgbGluZVxuICAgICAgY29uc3QgYmxvY2thZGVCb251cyA9IHRoaXMuZ2V0QWN0aXZlQmxvY2thZGVzKCkgKiA0O1xuICAgICAgY29uc3Qgc3RydWNrOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgZm9yIChjb25zdCBoIG9mIHRoaXMuaHVicy52YWx1ZXMoKSkge1xuICAgICAgICBpZiAoaC5mYWN0aW9uICE9PSAnY29uZmVkZXJhdGUnKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgY29ubmVjdGVkVG9VbmlvbiA9IEFycmF5LmZyb20odGhpcy5lZGdlcy52YWx1ZXMoKSkuc29tZSgoZSkgPT4ge1xuICAgICAgICAgIGlmIChlLnNhYm90YWdlZCkgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgIGNvbnN0IG90aGVySWQgPSBlLmZyb20gPT09IGguaWQgPyBlLnRvIDogZS50byA9PT0gaC5pZCA/IGUuZnJvbSA6IG51bGw7XG4gICAgICAgICAgaWYgKCFvdGhlcklkKSByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgcmV0dXJuIHRoaXMuaHVicy5nZXQob3RoZXJJZCk/LmZhY3Rpb24gPT09ICd1bmlvbic7XG4gICAgICAgIH0pO1xuICAgICAgICBpZiAoY29ubmVjdGVkVG9Vbmlvbikge1xuICAgICAgICAgIGNvbnN0IGRtZyA9IDE4ICsgYmxvY2thZGVCb251cztcbiAgICAgICAgICBoLnN1cHBseSA9IE1hdGgubWF4KDAsIGguc3VwcGx5IC0gZG1nKTtcbiAgICAgICAgICBoLmhpZ2hsaWdodFRpbWVyID0gMS4xO1xuICAgICAgICAgIHN0cnVjay5wdXNoKGgubmFtZSk7XG4gICAgICAgICAgaWYgKGguc3VwcGx5IDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMuY2FwdHVyZUh1YihoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIG1lc3NhZ2UgPVxuICAgICAgICBzdHJ1Y2subGVuZ3RoID4gMFxuICAgICAgICAgID8gYENvb3JkaW5hdGVkIE9mZmVuc2l2ZSBUZWxlZ3JhbSEgRnJvbnRsaW5lIHByZXNzdXJlIG9uICR7c3RydWNrLmpvaW4oJywgJyl9LmBcbiAgICAgICAgICA6ICdObyBpbnRhY3QgZnJvbnRsaW5lIHJhaWwgY29ubmVjdGlvbiBmb3Igb2ZmZW5zaXZlIFx1MjAxNCByZXBhaXIgdHJhY2tzIGZpcnN0ISc7XG4gICAgICB0aGlzLnNjb3JlICs9IDM1O1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgndGVsZWdyYXBoX3NlbnQnLCB7IHR5cGUsIG1lc3NhZ2UgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZV9jaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zcGVlZCA9PT0gMCkgcmV0dXJuO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZHRTZWNvbmRzLCAwLjI1KSAqIHRoaXMuc3BlZWQ7XG4gICAgaWYgKGR0IDw9IDApIHJldHVybjtcblxuICAgIC8vIDEuIEFkdmFuY2UgdGltZWxpbmUgJiBoaXN0b3JpY2FsIGV2ZW50c1xuICAgIHRoaXMubW9udGhFbGFwc2VkICs9IGR0O1xuICAgIHdoaWxlICh0aGlzLm1vbnRoRWxhcHNlZCA+PSBTRUNPTkRTX1BFUl9NT05USCkge1xuICAgICAgdGhpcy5tb250aEVsYXBzZWQgLT0gU0VDT05EU19QRVJfTU9OVEg7XG4gICAgICB0aGlzLm1vbnRoSW5kZXgrKztcbiAgICAgIHRoaXMub25Nb250aEFkdmFuY2UoKTtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc2Vhc29uID0gdGhpcy5nZXRTZWFzb24oKTtcblxuICAgIC8vIDIuIENvb2xkb3ducyAmIHRpbWVyc1xuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKHRoaXMuY29vbGRvd25zKSBhcyBEaXNwYXRjaFR5cGVbXSkge1xuICAgICAgaWYgKHRoaXMuY29vbGRvd25zW2tleV0gPiAwKSB7XG4gICAgICAgIHRoaXMuY29vbGRvd25zW2tleV0gPSBNYXRoLm1heCgwLCB0aGlzLmNvb2xkb3duc1trZXldIC0gZHQpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5wcmlvcml0eVJhaWxUaW1lciA+IDApIHtcbiAgICAgIHRoaXMucHJpb3JpdHlSYWlsVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLnByaW9yaXR5UmFpbFRpbWVyIC0gZHQpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLmh1YnMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChoLnJhaWRXYXJuaW5nVGltZXIgPiAwKSBoLnJhaWRXYXJuaW5nVGltZXIgPSBNYXRoLm1heCgwLCBoLnJhaWRXYXJuaW5nVGltZXIgLSBkdCk7XG4gICAgICBpZiAoaC5oaWdobGlnaHRUaW1lciA+IDApIGguaGlnaGxpZ2h0VGltZXIgPSBNYXRoLm1heCgwLCBoLmhpZ2hsaWdodFRpbWVyIC0gZHQpO1xuICAgIH1cblxuICAgIC8vIDMuIENvYWwgZWNvbm9teSAmIHNob3J0YWdlIGxvZ2ljXG4gICAgY29uc3Qgd2ludGVyRmFjdG9yID0gc2Vhc29uID09PSAnd2ludGVyJyA/IDAuNjUgOiAxLjA7XG4gICAgbGV0IGNvYWxJbmNvbWUgPSAwO1xuICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLmh1YnMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChoLmZhY3Rpb24gPT09ICd1bmlvbicgJiYgaC5pc0RlcG90KSB7XG4gICAgICAgIGNvYWxJbmNvbWUgKz0gMS4zNSAqIHdpbnRlckZhY3RvcjtcbiAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgYWN0aXZlVHJhaW5CdXJuID0gdGhpcy50cmFpbnMubGVuZ3RoICogMC43NSAqIChzZWFzb24gPT09ICd3aW50ZXInID8gMS4zIDogMS4wKTtcbiAgICB0aGlzLmNvYWwgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHRoaXMuY29hbCArIChjb2FsSW5jb21lIC0gYWN0aXZlVHJhaW5CdXJuKSAqIGR0KSk7XG5cbiAgICBpZiAodGhpcy5jb2FsIDw9IDAuNSAmJiAhdGhpcy5jb2FsU2hvcnRhZ2UpIHtcbiAgICAgIHRoaXMuY29hbFNob3J0YWdlID0gdHJ1ZTtcbiAgICAgIGZvciAoY29uc3QgdCBvZiB0aGlzLnRyYWlucykgdC5oYWx0ZWRCeUNvYWwgPSB0cnVlO1xuICAgICAgdGhpcy5lbWl0KCdjb2FsX3Nob3J0YWdlJywgdHJ1ZSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmNvYWxTaG9ydGFnZSAmJiB0aGlzLmNvYWwgPj0gMTApIHtcbiAgICAgIHRoaXMuY29hbFNob3J0YWdlID0gZmFsc2U7XG4gICAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy50cmFpbnMpIHQuaGFsdGVkQnlDb2FsID0gZmFsc2U7XG4gICAgICB0aGlzLmVtaXQoJ2NvYWxfc2hvcnRhZ2UnLCBmYWxzZSk7XG4gICAgfVxuXG4gICAgLy8gNC4gSHViIHBhc3NpdmUgc3VwcGx5ICYgQ29uZmVkZXJhdGUgcmVpbmZvcmNlbWVudFxuICAgIGNvbnN0IGNzYVJhdGUgPSB0aGlzLmdldENzYVJlaW5mb3JjZVJhdGUoKTtcbiAgICBmb3IgKGNvbnN0IGggb2YgdGhpcy5odWJzLnZhbHVlcygpKSB7XG4gICAgICBpZiAoaC5mYWN0aW9uID09PSAndW5pb24nKSB7XG4gICAgICAgIGNvbnN0IHJlZ2VuID0gaC5pc0RlcG90ID8gMi40IDogMC42O1xuICAgICAgICBoLnN1cHBseSA9IE1hdGgubWluKDEwMCwgaC5zdXBwbHkgKyByZWdlbiAqIGR0KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIENvbmZlZGVyYXRlIGh1YnMgcmVpbmZvcmNlIGZhc3RlciBpZiB1bmJsb2NrYWRlZCBwb3J0cyBrZWVwIGNvdHRvbiBkaXBsb21hY3kgZmxvd2luZ1xuICAgICAgICBjb25zdCBwb3J0Qm9vc3QgPSBoLmlzUG9ydCAmJiAhaC5ibG9ja2FkZWQgPyAxLjUgOiAxLjA7XG4gICAgICAgIGNvbnN0IHJlZ2VuID0gMS42NSAqIGNzYVJhdGUgKiBwb3J0Qm9vc3Q7XG4gICAgICAgIGguc3VwcGx5ID0gTWF0aC5taW4oMTAwLCBoLnN1cHBseSArIHJlZ2VuICogZHQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDUuIEZsb29kZWQgYnJpZGdlIHRpbWVycyAmIFNwcmluZyBGbG9vZHNcbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgdGhpcy5lZGdlcy52YWx1ZXMoKSkge1xuICAgICAgaWYgKGVkZ2UuZmxvb2RlZFRpbWVyID4gMCkge1xuICAgICAgICBlZGdlLmZsb29kZWRUaW1lciA9IE1hdGgubWF4KDAsIGVkZ2UuZmxvb2RlZFRpbWVyIC0gZHQpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoc2Vhc29uID09PSAnc3ByaW5nJykge1xuICAgICAgdGhpcy5mbG9vZFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuZmxvb2RUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuZmxvb2RUaW1lciA9IDcuNSArIHRoaXMucmFuZCgpICogNC4wO1xuICAgICAgICBjb25zdCByaXZlckVkZ2VzID0gQXJyYXkuZnJvbSh0aGlzLmVkZ2VzLnZhbHVlcygpKS5maWx0ZXIoXG4gICAgICAgICAgKGUpID0+IGUucml2ZXJDcm9zc2luZyAmJiBlLmZsb29kZWRUaW1lciA8PSAwICYmICFlLnNhYm90YWdlZFxuICAgICAgICApO1xuICAgICAgICBpZiAocml2ZXJFZGdlcy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgY29uc3QgcGlja2VkID0gcml2ZXJFZGdlc1tNYXRoLmZsb29yKHRoaXMucmFuZCgpICogcml2ZXJFZGdlcy5sZW5ndGgpXTtcbiAgICAgICAgICBwaWNrZWQuZmxvb2RlZFRpbWVyID0gNy41O1xuICAgICAgICAgIHRoaXMuZW1pdCgnYnJpZGdlX2Zsb29kZWQnLCBwaWNrZWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNi4gUGFydGlzYW4gUmFpZHMgb24gaXNvbGF0ZWQgLyBmcm9udGxpbmUgcmFpbCBzZWdtZW50c1xuICAgIHRoaXMucmFpZFRpbWVyIC09IGR0ICogKHNlYXNvbiA9PT0gJ3N1bW1lcicgPyAxLjI1IDogMS4wKTtcbiAgICBpZiAodGhpcy5yYWlkVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5yYWlkVGltZXIgPSAxMi41ICsgdGhpcy5yYW5kKCkgKiA1LjA7XG4gICAgICB0aGlzLnRyaWdnZXJQYXJ0aXNhblJhaWQoKTtcbiAgICB9XG5cbiAgICAvLyA3LiBSZXBhaXIgY3Jld3NcbiAgICBjb25zdCByZXBhaXJTcGVlZE11bHQgPSB0aGlzLnByaW9yaXR5UmFpbFRpbWVyID4gMCA/IDEuNSA6IDEuMDtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5yZXBhaXJDcmV3cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgY3JldyA9IHRoaXMucmVwYWlyQ3Jld3NbaV07XG4gICAgICBjb25zdCBlZGdlID0gdGhpcy5lZGdlcy5nZXQoY3Jldy5lZGdlSWQpO1xuICAgICAgaWYgKCFlZGdlKSB7XG4gICAgICAgIHRoaXMucmVwYWlyQ3Jld3Muc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNyZXcucHJvZ3Jlc3MgKz0gZHQgKiAwLjMyICogcmVwYWlyU3BlZWRNdWx0O1xuICAgICAgZWRnZS5yZXBhaXJQcm9ncmVzcyA9IE1hdGgubWluKDEsIGNyZXcucHJvZ3Jlc3MpO1xuICAgICAgaWYgKGNyZXcucHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICBlZGdlLnNhYm90YWdlZCA9IGZhbHNlO1xuICAgICAgICBlZGdlLmJlaW5nUmVwYWlyZWQgPSBmYWxzZTtcbiAgICAgICAgZWRnZS5yZXBhaXJQcm9ncmVzcyA9IDA7XG4gICAgICAgIHRoaXMucmFpbHNSZXBhaXJlZCsrO1xuICAgICAgICB0aGlzLnNjb3JlICs9IDQwO1xuICAgICAgICB0aGlzLnJlcGFpckNyZXdzLnNwbGljZShpLCAxKTtcbiAgICAgICAgdGhpcy5lbWl0KCdyYWlsX3JlcGFpcmVkJywgZWRnZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gOC4gTW92ZSBhY3RpdmUgc3VwcGx5IHRyYWluc1xuICAgIGNvbnN0IHByaW9yaXR5TXVsdCA9IHRoaXMucHJpb3JpdHlSYWlsVGltZXIgPiAwID8gMS40NSA6IDEuMDtcbiAgICBmb3IgKGxldCBpID0gdGhpcy50cmFpbnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHRyYWluID0gdGhpcy50cmFpbnNbaV07XG4gICAgICBpZiAodGhpcy5jb2FsU2hvcnRhZ2UpIHtcbiAgICAgICAgdHJhaW4uaGFsdGVkQnlDb2FsID0gdHJ1ZTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB0cmFpbi5oYWx0ZWRCeUNvYWwgPSBmYWxzZTtcblxuICAgICAgY29uc3QgYSA9IHRyYWluLnBhdGhbdHJhaW4uc2VnbWVudEluZGV4XTtcbiAgICAgIGNvbnN0IGIgPSB0cmFpbi5wYXRoW3RyYWluLnNlZ21lbnRJbmRleCArIDFdO1xuICAgICAgY29uc3QgZWRnZSA9IHRoaXMuZ2V0RWRnZUJldHdlZW4oYSwgYik7XG4gICAgICBpZiAoIWVkZ2UgfHwgZWRnZS5zYWJvdGFnZWQpIHtcbiAgICAgICAgLy8gU2Fib3RhZ2VkIG1pZC1yb3V0ZSAtPiBjYXJnbyBsb3NzIVxuICAgICAgICB0aGlzLnRyYWlucy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIHRoaXMuZW1pdCgnY2FyZ29fbG9zdCcsIHsgZWRnZUlkOiBlZGdlPy5pZCA/PyAnJywgaHViSWQ6IGIgfSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBsZXQgc2VnU3BlZWQgPSAwLjQyICogcHJpb3JpdHlNdWx0O1xuICAgICAgaWYgKHNlYXNvbiA9PT0gJ3dpbnRlcicgJiYgZWRnZS5pc05vcnRoZXJuKSBzZWdTcGVlZCAqPSAwLjUyOyAvLyBXaW50ZXIgc25vdyBzbG93cyBub3J0aGVybiByYWlsXG4gICAgICBpZiAoZWRnZS5mbG9vZGVkVGltZXIgPiAwKSBzZWdTcGVlZCAqPSAwLjE2OyAvLyBTcHJpbmcgZmxvb2QgY3V0cyBvZmYgLyBjcmF3bHMgYnJpZGdlIGNyb3NzaW5nc1xuXG4gICAgICB0cmFpbi5wcm9ncmVzcyArPSBkdCAqIHNlZ1NwZWVkO1xuICAgICAgaWYgKHRyYWluLnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgdHJhaW4ucHJvZ3Jlc3MgLT0gMTtcbiAgICAgICAgdHJhaW4uc2VnbWVudEluZGV4Kys7XG4gICAgICAgIGlmICh0cmFpbi5zZWdtZW50SW5kZXggPj0gdHJhaW4ucGF0aC5sZW5ndGggLSAxKSB7XG4gICAgICAgICAgdGhpcy50cmFpbnMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgIHRoaXMub25UcmFpbkFycml2ZWQodHJhaW4pO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5jaGVja1dpbkxvc3MoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlX2NoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBvbk1vbnRoQWR2YW5jZSgpOiB2b2lkIHtcbiAgICAvLyBKYW4gMTg2MiAobW9udGhJbmRleCA5KTogdW5sb2NrIDNyZCBpcm9uY2xhZCBzcXVhZHJvblxuICAgIGlmICh0aGlzLm1vbnRoSW5kZXggPT09IDkpIHtcbiAgICAgIHRoaXMubWF4U3F1YWRyb25zID0gMztcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGV2IG9mIEhJU1RPUklDQUxfRVZFTlRTKSB7XG4gICAgICBpZiAoZXYubW9udGhJbmRleCA9PT0gdGhpcy5tb250aEluZGV4ICYmICF0aGlzLnRyaWdnZXJlZEV2ZW50cy5oYXMoZXYubW9udGhJbmRleCkpIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyZWRFdmVudHMuYWRkKGV2Lm1vbnRoSW5kZXgpO1xuICAgICAgICB0aGlzLmVtaXQoJ2hpc3RvcmljYWxfZGlzcGF0Y2gnLCB7IHRpdGxlOiBldi50aXRsZSwgdGV4dDogZXYudGV4dCB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5tb250aEluZGV4ID49IE1BWF9NT05USFMpIHtcbiAgICAgIHRoaXMuY2hlY2tXaW5Mb3NzKHRydWUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlclBhcnRpc2FuUmFpZCgpOiB2b2lkIHtcbiAgICAvLyBMaW1pdCBzaW11bHRhbmVvdXMgc2Fib3RhZ2VzIHRvIDIgc28gcGxheWVyIGlzIG5ldmVyIG92ZXJ3aGVsbWVkXG4gICAgbGV0IGN1cnJlbnRTYWJvdGFnZWQgPSAwO1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVkZ2VzLnZhbHVlcygpKSB7XG4gICAgICBpZiAoZS5zYWJvdGFnZWQpIGN1cnJlbnRTYWJvdGFnZWQrKztcbiAgICB9XG4gICAgaWYgKGN1cnJlbnRTYWJvdGFnZWQgPj0gMikgcmV0dXJuO1xuXG4gICAgLy8gUGljayBhbiBpbnRhY3QgZWRnZSB0b3VjaGluZyBhdCBsZWFzdCBvbmUgVW5pb24gaHViIChleGNsdWRpbmcgY29yZSBXYXNoaW5ndG9uLUNpbmNpbm5hdGkgbGluZSBlYXJseSlcbiAgICBjb25zdCBjYW5kaWRhdGVzID0gQXJyYXkuZnJvbSh0aGlzLmVkZ2VzLnZhbHVlcygpKS5maWx0ZXIoKGUpID0+IHtcbiAgICAgIGlmIChlLnNhYm90YWdlZCB8fCBlLmJlaW5nUmVwYWlyZWQpIHJldHVybiBmYWxzZTtcbiAgICAgIGNvbnN0IGhhID0gdGhpcy5odWJzLmdldChlLmZyb20pO1xuICAgICAgY29uc3QgaGIgPSB0aGlzLmh1YnMuZ2V0KGUudG8pO1xuICAgICAgaWYgKCFoYSB8fCAhaGIpIHJldHVybiBmYWxzZTtcbiAgICAgIHJldHVybiBoYS5mYWN0aW9uID09PSAndW5pb24nIHx8IGhiLmZhY3Rpb24gPT09ICd1bmlvbic7XG4gICAgfSk7XG5cbiAgICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBjb25zdCB0YXJnZXRFZGdlID0gY2FuZGlkYXRlc1tNYXRoLmZsb29yKHRoaXMucmFuZCgpICogY2FuZGlkYXRlcy5sZW5ndGgpXTtcbiAgICB0YXJnZXRFZGdlLnNhYm90YWdlZCA9IHRydWU7XG4gICAgdGFyZ2V0RWRnZS5yZXBhaXJQcm9ncmVzcyA9IDA7XG5cbiAgICBjb25zdCBoYSA9IHRoaXMuaHVicy5nZXQodGFyZ2V0RWRnZS5mcm9tKTtcbiAgICBjb25zdCBoYiA9IHRoaXMuaHVicy5nZXQodGFyZ2V0RWRnZS50byk7XG4gICAgaWYgKGhhKSBoYS5yYWlkV2FybmluZ1RpbWVyID0gMy4wO1xuICAgIGlmIChoYikgaGIucmFpZFdhcm5pbmdUaW1lciA9IDMuMDtcblxuICAgIC8vIENoZWNrIGlmIGFueSB0cmFpbiBpcyBjdXJyZW50bHkgb24gdGhpcyBzYWJvdGFnZWQgc2VnbWVudCAtPiBjYXJnbyBsb3NzIVxuICAgIGZvciAobGV0IGkgPSB0aGlzLnRyYWlucy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgdCA9IHRoaXMudHJhaW5zW2ldO1xuICAgICAgY29uc3QgdGEgPSB0LnBhdGhbdC5zZWdtZW50SW5kZXhdO1xuICAgICAgY29uc3QgdGIgPSB0LnBhdGhbdC5zZWdtZW50SW5kZXggKyAxXTtcbiAgICAgIGlmIChcbiAgICAgICAgKHRhID09PSB0YXJnZXRFZGdlLmZyb20gJiYgdGIgPT09IHRhcmdldEVkZ2UudG8pIHx8XG4gICAgICAgICh0YSA9PT0gdGFyZ2V0RWRnZS50byAmJiB0YiA9PT0gdGFyZ2V0RWRnZS5mcm9tKVxuICAgICAgKSB7XG4gICAgICAgIHRoaXMudHJhaW5zLnNwbGljZShpLCAxKTtcbiAgICAgICAgdGhpcy5lbWl0KCdjYXJnb19sb3N0JywgeyBlZGdlSWQ6IHRhcmdldEVkZ2UuaWQsIGh1YklkOiB0YiB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3JhaWxfc2Fib3RhZ2VkJywgdGFyZ2V0RWRnZSk7XG4gIH1cblxuICBwcml2YXRlIG9uVHJhaW5BcnJpdmVkKHRyYWluOiBUcmFpblVuaXQpOiB2b2lkIHtcbiAgICBjb25zdCBkZXN0ID0gdGhpcy5odWJzLmdldCh0cmFpbi50YXJnZXRIdWIpO1xuICAgIGlmICghZGVzdCkgcmV0dXJuO1xuXG4gICAgdGhpcy50cmFpbnNEZWxpdmVyZWQrKztcbiAgICBsZXQgY2FwdHVyZWQgPSBmYWxzZTtcbiAgICBsZXQgZGVsdGEgPSAwO1xuXG4gICAgaWYgKGRlc3QuZmFjdGlvbiA9PT0gJ3VuaW9uJykge1xuICAgICAgZGVsdGEgPSAyNDtcbiAgICAgIGRlc3Quc3VwcGx5ID0gTWF0aC5taW4oMTAwLCBkZXN0LnN1cHBseSArIGRlbHRhKTtcbiAgICAgIGlmICh0cmFpbi5jYXJnbyA9PT0gJ2NvYWwnKSB7XG4gICAgICAgIHRoaXMuY29hbCA9IE1hdGgubWluKDEwMCwgdGhpcy5jb2FsICsgMTIpO1xuICAgICAgfVxuICAgICAgdGhpcy5zY29yZSArPSA0NTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gTG9naXN0aWNhbCBvZmZlbnNpdmUgZGVsaXZlcnkgd2Vha2VucyBDb25mZWRlcmF0ZSBnYXJyaXNvblxuICAgICAgY29uc3QgYmxvY2thZGVCb251cyA9IHRoaXMuZ2V0QWN0aXZlQmxvY2thZGVzKCkgKiA0O1xuICAgICAgZGVsdGEgPSAtKDI4ICsgYmxvY2thZGVCb251cyk7XG4gICAgICBkZXN0LnN1cHBseSA9IE1hdGgubWF4KDAsIGRlc3Quc3VwcGx5ICsgZGVsdGEpO1xuICAgICAgdGhpcy5zY29yZSArPSA2NTtcbiAgICAgIGlmIChkZXN0LnN1cHBseSA8PSAwKSB7XG4gICAgICAgIHRoaXMuY2FwdHVyZUh1YihkZXN0KTtcbiAgICAgICAgY2FwdHVyZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH1cblxuICAgIGRlc3QuaGlnaGxpZ2h0VGltZXIgPSAxLjA7XG4gICAgdGhpcy5lbWl0KCd0cmFpbl9hcnJpdmVkJywgeyB0cmFpbiwgY2FwdHVyZWQsIGh1YklkOiBkZXN0LmlkLCBkZWx0YSB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY2FwdHVyZUh1YihodWI6IEh1YlN0YXRlKTogdm9pZCB7XG4gICAgaHViLmZhY3Rpb24gPSAndW5pb24nO1xuICAgIGh1Yi5zdXBwbHkgPSA2MDtcbiAgICBodWIuYmxvY2thZGVkID0gZmFsc2U7XG4gICAgdGhpcy5zY29yZSArPSBodWIuaXNUdXJuaW5nUG9pbnQgfHwgaHViLmlzQ2FwaXRhbCA/IDUwMCA6IDIyMDtcbiAgICB0aGlzLmVtaXQoJ2h1Yl9jYXB0dXJlZCcsIGh1Yik7XG5cbiAgICBpZiAoaHViLmlkID09PSAndmlja3NidXJnJykge1xuICAgICAgdGhpcy5lbWl0KCd0dXJuaW5nX3BvaW50Jywge1xuICAgICAgICBodWIsXG4gICAgICAgIHRpdGxlOiAnVFVSTklORyBQT0lOVDogVklDS1NCVVJHIEZBTExTIScsXG4gICAgICAgIGJvZHk6ICdUaGUgTWlzc2lzc2lwcGkgUml2ZXIgY29ycmlkb3IgaXMgc2V2ZXJlZCEgQ29uZmVkZXJhdGUgcmVpbmZvcmNlbWVudCBzcGVlZCBkcm9wcyBieSA1MCUuJyxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAoaHViLmlkID09PSAnYXRsYW50YScpIHtcbiAgICAgIHRoaXMuZW1pdCgndHVybmluZ19wb2ludCcsIHtcbiAgICAgICAgaHViLFxuICAgICAgICB0aXRsZTogJ1RVUk5JTkcgUE9JTlQ6IEFUTEFOVEEgQ0FQVFVSRUQhJyxcbiAgICAgICAgYm9keTogJ1RoZSBTb3V0aGVybiByYWlsIGhlYXJ0bGFuZCBjb2xsYXBzZXMhIENvbmZlZGVyYXRlIHJlaW5mb3JjZW1lbnQgc3BlZWQgZHJvcHMgYnkgNTAlLicsXG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKGh1Yi5pZCA9PT0gJ3JpY2htb25kJykge1xuICAgICAgdGhpcy5lbWl0KCd0dXJuaW5nX3BvaW50Jywge1xuICAgICAgICBodWIsXG4gICAgICAgIHRpdGxlOiAnUklDSE1PTkQgRkFMTFMhJyxcbiAgICAgICAgYm9keTogJ1RoZSBDb25mZWRlcmF0ZSBjYXBpdGFsIGlzIHNlY3VyZWQgYnkgVW5pb24gcmFpbCBhbmQgdGVsZWdyYXBoIGxvZ2lzdGljcy4nLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja1dpbkxvc3ModGltZVVwID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgbGV0IHVuaW9uQ291bnQgPSAwO1xuICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLmh1YnMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChoLmZhY3Rpb24gPT09ICd1bmlvbicpIHVuaW9uQ291bnQrKztcbiAgICB9XG5cbiAgICBjb25zdCB2aWNrc2J1cmcgPSB0aGlzLmh1YnMuZ2V0KCd2aWNrc2J1cmcnKT8uZmFjdGlvbiA9PT0gJ3VuaW9uJztcbiAgICBjb25zdCBhdGxhbnRhID0gdGhpcy5odWJzLmdldCgnYXRsYW50YScpPy5mYWN0aW9uID09PSAndW5pb24nO1xuICAgIGNvbnN0IHJpY2htb25kID0gdGhpcy5odWJzLmdldCgncmljaG1vbmQnKT8uZmFjdGlvbiA9PT0gJ3VuaW9uJztcblxuICAgIC8vIEltbWVkaWF0ZSB2aWN0b3J5OiBjYXB0dXJlIFJpY2htb25kIE9SIHNlY3VyZSBib3RoIFR1cm5pbmcgUG9pbnRzICsgOCB0b3RhbCBodWJzXG4gICAgaWYgKHJpY2htb25kIHx8ICh2aWNrc2J1cmcgJiYgYXRsYW50YSAmJiB1bmlvbkNvdW50ID49IDgpKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLm91dGNvbWUgPSAndmljdG9yeSc7XG4gICAgICB0aGlzLm91dGNvbWVSZWFzb24gPSByaWNobW9uZFxuICAgICAgICA/ICdSaWNobW9uZCBoYXMgZmFsbGVuISBTdXBlcmlvciBVbmlvbiByYWlsIG5ldHdvcmtzLCB0ZWxlZ3JhcGggY29tbWFuZCwgYW5kIHRoZSBBbmFjb25kYSBibG9ja2FkZSBlbmRlZCB0aGUgd2FyLidcbiAgICAgICAgOiAnQm90aCBWaWNrc2J1cmcgYW5kIEF0bGFudGEgaGF2ZSBmYWxsZW4sIHRyaWdnZXJpbmcgYSB0b3RhbCBDb25mZWRlcmF0ZSBzdXBwbHkgY29sbGFwc2UgYWNyb3NzIHRoZSB0aGVhdGVyISc7XG4gICAgICB0aGlzLnNjb3JlICs9IChNQVhfTU9OVEhTIC0gdGhpcy5tb250aEluZGV4KSAqIDIwO1xuICAgICAgdGhpcy5lbWl0KCdnYW1lX292ZXInLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aW1lVXApIHtcbiAgICAgIGlmICh1bmlvbkNvdW50ID49IDggJiYgKHZpY2tzYnVyZyB8fCBhdGxhbnRhKSkge1xuICAgICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICAgIHRoaXMub3V0Y29tZSA9ICd2aWN0b3J5JztcbiAgICAgICAgdGhpcy5vdXRjb21lUmVhc29uID1cbiAgICAgICAgICAnQnkgQXByaWwgMTg2NSwgVW5pb24gaW5kdXN0cmlhbCBjYXBhY2l0eSBhbmQgc2VjdXJlZCByYWlsIGp1bmN0aW9ucyBvdmVyd2hlbG1lZCBDb25mZWRlcmF0ZSBpbnRlcmlvciBsaW5lcy4nO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgICB0aGlzLm91dGNvbWUgPSAnZGVmZWF0JztcbiAgICAgICAgdGhpcy5vdXRjb21lUmVhc29uID1cbiAgICAgICAgICAnQXByaWwgMTg2NSBhcnJpdmVkIHdpdGgga2V5IENvbmZlZGVyYXRlIHJhaWwganVuY3Rpb25zIHN0aWxsIGludGFjdC4gU2V2ZXIgVmlja3NidXJnIGFuZCBBdGxhbnRhIGVhcmxpZXIgdG8gY29sbGFwc2UgZW5lbXkgc3VwcGx5ISc7XG4gICAgICB9XG4gICAgICB0aGlzLmVtaXQoJ2dhbWVfb3ZlcicsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBsZXQgdW5pb25IdWJzQ291bnQgPSAwO1xuICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLmh1YnMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChoLmZhY3Rpb24gPT09ICd1bmlvbicpIHVuaW9uSHVic0NvdW50Kys7XG4gICAgfVxuICAgIGxldCBzYWJvdGFnZWRFZGdlcyA9IDA7XG4gICAgZm9yIChjb25zdCBlIG9mIHRoaXMuZWRnZXMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChlLnNhYm90YWdlZCkgc2Fib3RhZ2VkRWRnZXMrKztcbiAgICB9XG5cbiAgICBjb25zdCBhY3RpdmVCbG9ja2FkZXMgPSB0aGlzLmdldEFjdGl2ZUJsb2NrYWRlcygpO1xuICAgIGNvbnN0IGJsb2NrYWRlUGVyY2VudCA9IE1hdGgucm91bmQoKGFjdGl2ZUJsb2NrYWRlcyAvIDMpICogMTAwKTtcbiAgICBjb25zdCB2aWNrc2J1cmdDYXB0dXJlZCA9IHRoaXMuaHVicy5nZXQoJ3ZpY2tzYnVyZycpPy5mYWN0aW9uID09PSAndW5pb24nO1xuICAgIGNvbnN0IGF0bGFudGFDYXB0dXJlZCA9IHRoaXMuaHVicy5nZXQoJ2F0bGFudGEnKT8uZmFjdGlvbiA9PT0gJ3VuaW9uJztcbiAgICBjb25zdCByaWNobW9uZENhcHR1cmVkID0gdGhpcy5odWJzLmdldCgncmljaG1vbmQnKT8uZmFjdGlvbiA9PT0gJ3VuaW9uJztcblxuICAgIC8vIEhpc3RvcmljYWwgcmFpbCBtaWxlYWdlIHNjYWxlcyBkeW5hbWljYWxseSBhcyBVbmlvbiBjYXB0dXJlcyBTb3V0aGVybiByYWlsIGh1YnNcbiAgICBjb25zdCBjYXB0dXJlZFNvdXRoZXJuID0gTWF0aC5tYXgoMCwgdW5pb25IdWJzQ291bnQgLSA0KTtcbiAgICBjb25zdCB1bmlvblJhaWxNaWxlcyA9IDIyMDAwICsgY2FwdHVyZWRTb3V0aGVybiAqIDk1MDtcbiAgICBjb25zdCBjc2FSYWlsTWlsZXMgPSBNYXRoLm1heCgxMjAwLCA5MDAwIC0gY2FwdHVyZWRTb3V0aGVybiAqIDk1MCk7XG5cbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIG91dGNvbWU6IHRoaXMub3V0Y29tZSxcbiAgICAgIG91dGNvbWVSZWFzb246IHRoaXMub3V0Y29tZVJlYXNvbixcbiAgICAgIHNjb3JlOiBNYXRoLnJvdW5kKHRoaXMuc2NvcmUpLFxuICAgICAgbGl2ZXM6IE1hdGgucm91bmQodGhpcy5jb2FsKSxcbiAgICAgIG1vbnRoSW5kZXg6IHRoaXMubW9udGhJbmRleCxcbiAgICAgIGRhdGVMYWJlbDogdGhpcy5nZXREYXRlTGFiZWwoKSxcbiAgICAgIHNlYXNvbjogdGhpcy5nZXRTZWFzb24oKSxcbiAgICAgIHNwZWVkOiB0aGlzLnNwZWVkLFxuICAgICAgY29hbDogTWF0aC5yb3VuZCh0aGlzLmNvYWwpLFxuICAgICAgY29hbFNob3J0YWdlOiB0aGlzLmNvYWxTaG9ydGFnZSxcbiAgICAgIHByaW9yaXR5UmFpbFRpbWVyOiBOdW1iZXIodGhpcy5wcmlvcml0eVJhaWxUaW1lci50b0ZpeGVkKDEpKSxcbiAgICAgIG1heFNxdWFkcm9uczogdGhpcy5tYXhTcXVhZHJvbnMsXG4gICAgICBhY3RpdmVCbG9ja2FkZXMsXG4gICAgICBibG9ja2FkZVBlcmNlbnQsXG4gICAgICB1bmlvblJhaWxNaWxlcyxcbiAgICAgIGNzYVJhaWxNaWxlcyxcbiAgICAgIGNzYVJlaW5mb3JjZVJhdGU6IE1hdGgucm91bmQodGhpcy5nZXRDc2FSZWluZm9yY2VSYXRlKCkgKiAxMDApLFxuICAgICAgdmlja3NidXJnQ2FwdHVyZWQsXG4gICAgICBhdGxhbnRhQ2FwdHVyZWQsXG4gICAgICByaWNobW9uZENhcHR1cmVkLFxuICAgICAgdW5pb25IdWJzQ291bnQsXG4gICAgICB0b3RhbEh1YnNDb3VudDogdGhpcy5odWJzLnNpemUsXG4gICAgICB0cmFpbnNEZWxpdmVyZWQ6IHRoaXMudHJhaW5zRGVsaXZlcmVkLFxuICAgICAgcmFpbHNSZXBhaXJlZDogdGhpcy5yYWlsc1JlcGFpcmVkLFxuICAgICAgYWN0aXZlVHJhaW5zOiB0aGlzLnRyYWlucy5sZW5ndGgsXG4gICAgICBzYWJvdGFnZWRFZGdlcyxcbiAgICAgIHNlbGVjdGVkSHViOiB0aGlzLnNlbGVjdGVkSHViLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHNlbGVjdGVkSHViOiB0aGlzLnNlbGVjdGVkSHViLFxuICAgICAgICBjb2FsOiBNYXRoLnJvdW5kKHRoaXMuY29hbCksXG4gICAgICAgIHRyYWluc0RlbGl2ZXJlZDogdGhpcy50cmFpbnNEZWxpdmVyZWQsXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBSSVZFUl9PVkVSTEFZUyB9IGZyb20gJy4uL2RhdGEvbWFwRGF0YSc7XG5pbXBvcnQgeyBMb2dpc3RpY3NTaW0gfSBmcm9tICcuLi9zaW11bGF0aW9uL0xvZ2lzdGljc1NpbSc7XG5pbXBvcnQgeyBIdWJJZCwgSHViU3RhdGUsIFJhaWxFZGdlU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBNYXBUcmFuc2Zvcm0ge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgd2lkdGg6IG51bWJlcjtcbiAgaGVpZ2h0OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBIdWJWaXN1YWwge1xuICBpZDogSHViSWQ7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgb3V0ZXJSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBpbm5lckNvcmU6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHNlbGVjdFJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHN1cHBseUFyYzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBiYWRnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBsYWJlbEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBsYWJlbFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzaGlwU3ByaXRlPzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBzaGlwWm9uZT86IFBoYXNlci5HYW1lT2JqZWN0cy5ab25lO1xufVxuXG5pbnRlcmZhY2UgRmxvYXRpbmdOb3RpY2Uge1xuICB0ZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogTG9naXN0aWNzU2ltO1xuICBwcml2YXRlIG9uQXVkaW9TZng/OiAoa2V5OiBzdHJpbmcpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBtYXBJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBtYXBSZWN0OiBNYXBUcmFuc2Zvcm0gPSB7IHg6IDAsIHk6IDAsIHdpZHRoOiAxMjgwLCBoZWlnaHQ6IDY0MCB9O1xuXG4gIHByaXZhdGUgcml2ZXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcmFpbEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBmeEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIGh1YlZpc3VhbHM6IE1hcDxIdWJJZCwgSHViVmlzdWFsPiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSBlZGdlSGl0Wm9uZXM6IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5ab25lPiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSB0cmFpblNwcml0ZXM6IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgdHJhaW5XYXJuaW5nczogTWFwPG51bWJlciwgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIHJlcGFpclNwcml0ZXM6IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgcmFpZGVyTWFya2VyczogTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlPiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSBmbG9hdGluZ05vdGljZXM6IEZsb2F0aW5nTm90aWNlW10gPSBbXTtcblxuICBwcml2YXRlIGFuaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSBib3VuZFJlc2l6ZT86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ01hcFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kU2ltKHNpbTogTG9naXN0aWNzU2ltLCBvbkF1ZGlvU2Z4OiAoa2V5OiBzdHJpbmcpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uQXVkaW9TZnggPSBvbkF1ZGlvU2Z4O1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYXBfZGVzaycsICdhc3NldHMvYmFja2dyb3VuZHMvbWFwX2Rlc2sucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdsb2NvbW90aXZlX3VuaW9uJywgJ2Fzc2V0cy9zcHJpdGVzL2xvY29tb3RpdmVfdW5pb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdpcm9uY2xhZF9zaGlwJywgJ2Fzc2V0cy9zcHJpdGVzL2lyb25jbGFkX3NoaXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyZXBhaXJfY3JldycsICdhc3NldHMvc3ByaXRlcy9yZXBhaXJfY3Jldy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3JhaWRlcl9tYXJrZXInLCAnYXNzZXRzL3Nwcml0ZXMvcmFpZGVyX21hcmtlci5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjMWIxMTBiJyk7XG5cbiAgICAvLyBDbGVhciBwZXItcnVuIGRpc3BsYXkgY29sbGVjdGlvbnMgb24gc2NlbmUgcmVzdGFydFxuICAgIHRoaXMuaHViVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuZWRnZUhpdFpvbmVzLmNsZWFyKCk7XG4gICAgdGhpcy50cmFpblNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLnRyYWluV2FybmluZ3MuY2xlYXIoKTtcbiAgICB0aGlzLnJlcGFpclNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLnJhaWRlck1hcmtlcnMuY2xlYXIoKTtcbiAgICB0aGlzLmZsb2F0aW5nTm90aWNlcyA9IFtdO1xuXG4gICAgdGhpcy5tYXBJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdtYXBfZGVzaycpLnNldE9yaWdpbigwLCAwKS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLnJpdmVyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLnJhaWxHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQpO1xuICAgIHRoaXMuZnhHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE0KTtcblxuICAgIC8vIENsaWNraW5nIGVtcHR5IG1hcCBjbGVhcnMgaHViIHNlbGVjdGlvblxuICAgIHRoaXMubWFwSW1hZ2Uuc2V0SW50ZXJhY3RpdmUoKTtcbiAgICB0aGlzLm1hcEltYWdlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbSAmJiB0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLnNpbS5zZWxlY3RlZEh1Yikge1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RIdWIobnVsbCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmNyZWF0ZUVkZ2VIaXRab25lcygpO1xuICAgIHRoaXMuY3JlYXRlSHViVmlzdWFscygpO1xuICAgIHRoaXMuYmluZFNpbUV2ZW50cygpO1xuXG4gICAgdGhpcy5sYXlvdXRNYXAodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuXG4gICAgdGhpcy5ib3VuZFJlc2l6ZSA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRNYXAoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuYm91bmRSZXNpemUpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMuYm91bmRSZXNpemUpO1xuICAgICAgfVxuICAgICAgdGhpcy51bmJpbmRTaW1FdmVudHMoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2ltTGlzdGVuZXJzOiBBcnJheTx7IGV2ZW50OiBrZXlvZiBpbXBvcnQoJy4uL3NpbXVsYXRpb24vTG9naXN0aWNzU2ltJykuU2ltRXZlbnRzOyBmbjogKC4uLmFyZ3M6IGFueVtdKSA9PiB2b2lkIH0+ID0gW107XG5cbiAgcHJpdmF0ZSBhZGRTaW1MaXN0ZW5lcjxLIGV4dGVuZHMga2V5b2YgaW1wb3J0KCcuLi9zaW11bGF0aW9uL0xvZ2lzdGljc1NpbScpLlNpbUV2ZW50cz4oXG4gICAgZXZlbnQ6IEssXG4gICAgZm46IGltcG9ydCgnLi4vc2ltdWxhdGlvbi9Mb2dpc3RpY3NTaW0nKS5TaW1FdmVudHNbS11cbiAgKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIHRoaXMuc2ltLm9uKGV2ZW50LCBmbiBhcyBhbnkpO1xuICAgIHRoaXMuc2ltTGlzdGVuZXJzLnB1c2goeyBldmVudCwgZm46IGZuIGFzIGFueSB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdW5iaW5kU2ltRXZlbnRzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zaW0pIHJldHVybjtcbiAgICBmb3IgKGNvbnN0IGl0ZW0gb2YgdGhpcy5zaW1MaXN0ZW5lcnMpIHtcbiAgICAgIHRoaXMuc2ltLm9mZihpdGVtLmV2ZW50LCBpdGVtLmZuIGFzIGFueSk7XG4gICAgfVxuICAgIHRoaXMuc2ltTGlzdGVuZXJzID0gW107XG4gIH1cblxuICBwcml2YXRlIGJpbmRTaW1FdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy51bmJpbmRTaW1FdmVudHMoKTtcbiAgICB0aGlzLmFkZFNpbUxpc3RlbmVyKCd0cmFpbl9kaXNwYXRjaGVkJywgKHRyYWluKSA9PiB7XG4gICAgICB0aGlzLm9uQXVkaW9TZng/Lignd2hpc3RsZScpO1xuICAgICAgY29uc3QgaHViID0gdGhpcy5zaW0uaHVicy5nZXQodHJhaW4ub3JpZ2luSHViKTtcbiAgICAgIGlmIChodWIpIHtcbiAgICAgICAgY29uc3QgcHQgPSB0aGlzLm5vcm1Ub1dvcmxkKGh1Yi5ueCwgaHViLm55KTtcbiAgICAgICAgdGhpcy5zcGF3bk5vdGljZShwdC54LCBwdC55IC0gMjYsICdUUkFJTiBESVNQQVRDSEVEJywgJyNmNWNmN2EnKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuYWRkU2ltTGlzdGVuZXIoJ3RyYWluX2Fycml2ZWQnLCAoeyBodWJJZCwgY2FwdHVyZWQsIGRlbHRhIH0pID0+IHtcbiAgICAgIGNvbnN0IGh1YiA9IHRoaXMuc2ltLmh1YnMuZ2V0KGh1YklkKTtcbiAgICAgIGlmICghaHViKSByZXR1cm47XG4gICAgICBjb25zdCBwdCA9IHRoaXMubm9ybVRvV29ybGQoaHViLm54LCBodWIubnkpO1xuICAgICAgaWYgKGNhcHR1cmVkKSB7XG4gICAgICAgIHRoaXMub25BdWRpb1NmeD8uKCdjYXB0dXJlJyk7XG4gICAgICAgIHRoaXMuc3Bhd25Ob3RpY2UocHQueCwgcHQueSAtIDM0LCBgJHtodWIubmFtZS50b1VwcGVyQ2FzZSgpfSBTRUNVUkVEIWAsICcjOGVlODg0Jyk7XG4gICAgICB9IGVsc2UgaWYgKGRlbHRhID4gMCkge1xuICAgICAgICB0aGlzLm9uQXVkaW9TZng/LigndWknKTtcbiAgICAgICAgdGhpcy5zcGF3bk5vdGljZShwdC54LCBwdC55IC0gMjYsIGArJHtkZWx0YX0gU1VQUExZYCwgJyM5NGQwZmYnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMub25BdWRpb1NmeD8uKCdibG9ja2FkZScpO1xuICAgICAgICB0aGlzLnNwYXduTm90aWNlKHB0LngsIHB0LnkgLSAyNiwgYCR7ZGVsdGF9IENTQSBHQVJSSVNPTmAsICcjZmY5YzdhJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmFkZFNpbUxpc3RlbmVyKCdyYWlsX3NhYm90YWdlZCcsIChlZGdlKSA9PiB7XG4gICAgICB0aGlzLm9uQXVkaW9TZng/LigncmFpZCcpO1xuICAgICAgY29uc3QgbWlkID0gdGhpcy5nZXRFZGdlTWlkcG9pbnQoZWRnZSk7XG4gICAgICB0aGlzLnNwYXduTm90aWNlKG1pZC54LCBtaWQueSAtIDIyLCAnUEFSVElTQU4gUkFJRCEgQ0xJQ0sgVE8gUkVQQUlSJywgJyNmZjZlNWMnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYWRkU2ltTGlzdGVuZXIoJ2NhcmdvX2xvc3QnLCAoeyBodWJJZCB9KSA9PiB7XG4gICAgICBjb25zdCBodWIgPSB0aGlzLnNpbS5odWJzLmdldChodWJJZCk7XG4gICAgICBpZiAoaHViKSB7XG4gICAgICAgIGNvbnN0IHB0ID0gdGhpcy5ub3JtVG9Xb3JsZChodWIubngsIGh1Yi5ueSk7XG4gICAgICAgIHRoaXMuc3Bhd25Ob3RpY2UocHQueCwgcHQueSAtIDI4LCAnQ0FSR08gTE9TVCEnLCAnI2ZmNTc0NycpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5hZGRTaW1MaXN0ZW5lcigncmFpbF9yZXBhaXJlZCcsIChlZGdlKSA9PiB7XG4gICAgICB0aGlzLm9uQXVkaW9TZng/LigncmVwYWlyJyk7XG4gICAgICBjb25zdCBtaWQgPSB0aGlzLmdldEVkZ2VNaWRwb2ludChlZGdlKTtcbiAgICAgIHRoaXMuc3Bhd25Ob3RpY2UobWlkLngsIG1pZC55IC0gMjAsICdHQVVHRSBSRVBBSVJFRCEnLCAnIzk1ZTA4ZCcpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5hZGRTaW1MaXN0ZW5lcignYnJpZGdlX2Zsb29kZWQnLCAoZWRnZSkgPT4ge1xuICAgICAgY29uc3QgbWlkID0gdGhpcy5nZXRFZGdlTWlkcG9pbnQoZWRnZSk7XG4gICAgICB0aGlzLnNwYXduTm90aWNlKG1pZC54LCBtaWQueSAtIDIwLCBgJHtlZGdlLnJpdmVyQ3Jvc3Npbmc/LnRvVXBwZXJDYXNlKCl9IEZMT09EIWAsICcjODdkOGZmJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmFkZFNpbUxpc3RlbmVyKCdibG9ja2FkZV9jaGFuZ2VkJywgKGh1YikgPT4ge1xuICAgICAgdGhpcy5vbkF1ZGlvU2Z4Py4oJ2Jsb2NrYWRlJyk7XG4gICAgICBjb25zdCBwdCA9IHRoaXMubm9ybVRvV29ybGQoaHViLm54LCBodWIubnkpO1xuICAgICAgdGhpcy5zcGF3bk5vdGljZShcbiAgICAgICAgcHQueCxcbiAgICAgICAgcHQueSAtIDI2LFxuICAgICAgICBodWIuYmxvY2thZGVkID8gJ0JMT0NLQURFIEFDVElWRScgOiAnU1FVQURST04gUkVDQUxMRUQnLFxuICAgICAgICBodWIuYmxvY2thZGVkID8gJyM4Y2M5ZmYnIDogJyNlMGI4NzgnXG4gICAgICApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5hZGRTaW1MaXN0ZW5lcignY29hbF9zaG9ydGFnZScsIChhY3RpdmUpID0+IHtcbiAgICAgIGlmIChhY3RpdmUpIHtcbiAgICAgICAgdGhpcy5vbkF1ZGlvU2Z4Py4oJ3JhaWQnKTtcbiAgICAgICAgdGhpcy5zcGF3bk5vdGljZShcbiAgICAgICAgICB0aGlzLm1hcFJlY3QueCArIHRoaXMubWFwUmVjdC53aWR0aCAqIDAuNSxcbiAgICAgICAgICB0aGlzLm1hcFJlY3QueSArIHRoaXMubWFwUmVjdC5oZWlnaHQgKiAwLjI1LFxuICAgICAgICAgICdDT0FMIFNIT1JUQUdFISBUUkFJTlMgSEFMVEVEJyxcbiAgICAgICAgICAnI2ZmNmU1YydcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRWRnZUhpdFpvbmVzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zaW0pIHJldHVybjtcbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgdGhpcy5zaW0uZWRnZXMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHpvbmUgPSB0aGlzLmFkZC56b25lKDAsIDAsIDU2LCA1Nikuc2V0RGVwdGgoOSkuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgem9uZS5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgICAgcG9pbnRlci5ldmVudC5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgaWYgKGVkZ2Uuc2Fib3RhZ2VkICYmICFlZGdlLmJlaW5nUmVwYWlyZWQpIHtcbiAgICAgICAgICBjb25zdCBvayA9IHRoaXMuc2ltLnJlcGFpckVkZ2UoZWRnZS5pZCk7XG4gICAgICAgICAgaWYgKG9rKSB7XG4gICAgICAgICAgICB0aGlzLm9uQXVkaW9TZng/LigncmVwYWlyJyk7XG4gICAgICAgICAgICBjb25zdCBtaWQgPSB0aGlzLmdldEVkZ2VNaWRwb2ludChlZGdlKTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Ob3RpY2UobWlkLngsIG1pZC55IC0gMTgsICdSRVBBSVIgQ1JFVyBTRU5UJywgJyNmMGNiNzgnKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgdGhpcy5lZGdlSGl0Wm9uZXMuc2V0KGVkZ2UuaWQsIHpvbmUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSHViVmlzdWFscygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2ltKSByZXR1cm47XG4gICAgZm9yIChjb25zdCBodWIgb2YgdGhpcy5zaW0uaHVicy52YWx1ZXMoKSkge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEwKTtcblxuICAgICAgY29uc3Qgc2VsZWN0UmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyMiwgMHhmNWI5NDIsIDApLnNldFN0cm9rZVN0eWxlKDMsIDB4ZjVjZjdhLCAwKTtcbiAgICAgIGNvbnN0IG91dGVyUmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxNSwgMHgyMjE2MGQsIDAuOTUpLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhkNGE2NTIsIDEpO1xuICAgICAgY29uc3QgaW5uZXJDb3JlID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDEwLCAweDNiNzNhOCwgMSk7XG4gICAgICBjb25zdCBzdXBwbHlBcmMgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuXG4gICAgICBjb25zdCBiYWRnZUNoYXIgPSBodWIuaXNUdXJuaW5nUG9pbnQgPyAnXHUyNjA1JyA6IGh1Yi5pc0NhcGl0YWwgPyAnXHUyNUM2JyA6IGh1Yi5pc1BvcnQgPyAnXHUyNjkzJyA6IGh1Yi5pc0RlcG90ID8gJ1x1MjY5OScgOiAnJztcbiAgICAgIGNvbnN0IGJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsIGJhZGdlQ2hhciwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZmNmRjJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb25zdCBsYWJlbFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAyMiwgaHViLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2Y3ZWJkMicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29uc3QgbGFiZWxCZyA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoMCwgMjIsIGxhYmVsVGV4dC53aWR0aCArIDEyLCAxOCwgMHgxZTEzMGIsIDAuODgpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLCAweDljNzYzNywgMC44NSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtzZWxlY3RSaW5nLCBvdXRlclJpbmcsIGlubmVyQ29yZSwgc3VwcGx5QXJjLCBiYWRnZVRleHQsIGxhYmVsQmcsIGxhYmVsVGV4dF0pO1xuXG4gICAgICAvLyBHZW5lcm91cyA0OHg0OCBoaXQgdGFyZ2V0IGZvciBjb21mb3J0YWJsZSBtb2JpbGUgdGFwICYgZGVza3RvcCBjbGlja1xuICAgICAgY29uc3QgaGl0QXJlYSA9IG5ldyBQaGFzZXIuR2VvbS5DaXJjbGUoMCwgMCwgMjQpO1xuICAgICAgY29udGFpbmVyLnNldEludGVyYWN0aXZlKGhpdEFyZWEsIFBoYXNlci5HZW9tLkNpcmNsZS5Db250YWlucyk7XG4gICAgICBpZiAoY29udGFpbmVyLmlucHV0KSBjb250YWluZXIuaW5wdXQuY3Vyc29yID0gJ3BvaW50ZXInO1xuXG4gICAgICBjb250YWluZXIub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICAgIHBvaW50ZXIuZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLmhhbmRsZUh1YkNsaWNrKGh1Yi5pZCk7XG4gICAgICAgIGlmIChyZXMuYWN0aW9uID09PSAnc2VsZWN0Jykge1xuICAgICAgICAgIHRoaXMub25BdWRpb1NmeD8uKCd1aScpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgbGV0IHNoaXBTcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IHVuZGVmaW5lZDtcbiAgICAgIGxldCBzaGlwWm9uZTogUGhhc2VyLkdhbWVPYmplY3RzLlpvbmUgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoaHViLmlzUG9ydCkge1xuICAgICAgICBzaGlwU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2lyb25jbGFkX3NoaXAnKS5zZXREZXB0aCgxMSkuc2V0U2NhbGUoMC4yNCk7XG4gICAgICAgIHNoaXBab25lID0gdGhpcy5hZGQuem9uZSgwLCAwLCA1MiwgNTIpLnNldERlcHRoKDEyKS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICAgIHNoaXBab25lLm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgICAgIHBvaW50ZXIuZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgdGhpcy5zaW0udG9nZ2xlQmxvY2thZGUoaHViLmlkKTtcbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuaHViVmlzdWFscy5zZXQoaHViLmlkLCB7XG4gICAgICAgIGlkOiBodWIuaWQsXG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgb3V0ZXJSaW5nLFxuICAgICAgICBpbm5lckNvcmUsXG4gICAgICAgIHNlbGVjdFJpbmcsXG4gICAgICAgIHN1cHBseUFyYyxcbiAgICAgICAgYmFkZ2VUZXh0LFxuICAgICAgICBsYWJlbEJnLFxuICAgICAgICBsYWJlbFRleHQsXG4gICAgICAgIHNoaXBTcHJpdGUsXG4gICAgICAgIHNoaXBab25lLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRNYXAodmlld1c6IG51bWJlciwgdmlld0g6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIFJlc2VydmUgYnJlYXRoaW5nIHJvb20gZm9yIHRvcCBicmFzcyBsZWRnZXIgYW5kIGJvdHRvbSB0ZWxlZ3JhcGggZGVza1xuICAgIGNvbnN0IHRvcFJlc2VydmUgPSB2aWV3SCA8IDQ1MCA/IDQ4IDogNjA7XG4gICAgY29uc3QgYm90dG9tUmVzZXJ2ZSA9IHZpZXdIIDwgNDUwID8gNjQgOiA4ODtcbiAgICBjb25zdCBhdmFpbFcgPSBNYXRoLm1heCgzMjAsIHZpZXdXKTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgyMjAsIHZpZXdIIC0gdG9wUmVzZXJ2ZSAtIGJvdHRvbVJlc2VydmUpO1xuXG4gICAgY29uc3QgbWFwQXNwZWN0ID0gMjA0OCAvIDEwMjQ7IC8vIDI6MVxuICAgIGxldCBkcmF3VyA9IGF2YWlsVztcbiAgICBsZXQgZHJhd0ggPSBkcmF3VyAvIG1hcEFzcGVjdDtcblxuICAgIGlmIChkcmF3SCA+IGF2YWlsSCkge1xuICAgICAgZHJhd0ggPSBhdmFpbEg7XG4gICAgICBkcmF3VyA9IGRyYXdIICogbWFwQXNwZWN0O1xuICAgIH1cblxuICAgIC8vIFNsaWdodGx5IGV4cGFuZCB0byBmaWxsIG5pY2VseSB3aXRob3V0IGNsaXBwaW5nIGh1YnMgKGFsbCBodWJzIHNpdCBpbiBueDogMC4zMC4uMC43Niwgbnk6IDAuMjAuLjAuODUpXG4gICAgY29uc3Qgem9vbUZpbGwgPSBNYXRoLm1pbihhdmFpbFcgLyBkcmF3VywgYXZhaWxIIC8gZHJhd0gpO1xuICAgIGRyYXdXICo9IHpvb21GaWxsO1xuICAgIGRyYXdIICo9IHpvb21GaWxsO1xuXG4gICAgY29uc3QgbWFwWCA9IE1hdGgucm91bmQoKHZpZXdXIC0gZHJhd1cpICogMC41KTtcbiAgICBjb25zdCBtYXBZID0gTWF0aC5yb3VuZCh0b3BSZXNlcnZlICsgKGF2YWlsSCAtIGRyYXdIKSAqIDAuNSk7XG5cbiAgICB0aGlzLm1hcFJlY3QgPSB7IHg6IG1hcFgsIHk6IG1hcFksIHdpZHRoOiBkcmF3VywgaGVpZ2h0OiBkcmF3SCB9O1xuICAgIHRoaXMubWFwSW1hZ2Uuc2V0UG9zaXRpb24obWFwWCwgbWFwWSkuc2V0RGlzcGxheVNpemUoZHJhd1csIGRyYXdIKTtcblxuICAgIC8vIFJlcG9zaXRpb24gaHVicyAmIGVkZ2Ugem9uZXNcbiAgICBjb25zdCBodWJTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKGRyYXdIIC8gNTYwLCAwLjcyLCAxLjE1KTtcbiAgICBmb3IgKGNvbnN0IHZpcyBvZiB0aGlzLmh1YlZpc3VhbHMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IGh1YiA9IHRoaXMuc2ltLmh1YnMuZ2V0KHZpcy5pZCk7XG4gICAgICBpZiAoIWh1YikgY29udGludWU7XG4gICAgICBjb25zdCBwdCA9IHRoaXMubm9ybVRvV29ybGQoaHViLm54LCBodWIubnkpO1xuICAgICAgdmlzLmNvbnRhaW5lci5zZXRQb3NpdGlvbihwdC54LCBwdC55KS5zZXRTY2FsZShodWJTY2FsZSk7XG5cbiAgICAgIGlmICh2aXMuc2hpcFNwcml0ZSAmJiB2aXMuc2hpcFpvbmUgJiYgaHViLnBvcnRTaGlwT2Zmc2V0KSB7XG4gICAgICAgIGNvbnN0IHNwdCA9IHRoaXMubm9ybVRvV29ybGQoXG4gICAgICAgICAgaHViLm54ICsgaHViLnBvcnRTaGlwT2Zmc2V0LmR4LFxuICAgICAgICAgIGh1Yi5ueSArIGh1Yi5wb3J0U2hpcE9mZnNldC5keVxuICAgICAgICApO1xuICAgICAgICB2aXMuc2hpcFNwcml0ZS5zZXRQb3NpdGlvbihzcHQueCwgc3B0LnkpLnNldFNjYWxlKDAuMjIgKiBodWJTY2FsZSk7XG4gICAgICAgIHZpcy5zaGlwWm9uZS5zZXRQb3NpdGlvbihzcHQueCwgc3B0LnkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgZWRnZSBvZiB0aGlzLnNpbS5lZGdlcy52YWx1ZXMoKSkge1xuICAgICAgY29uc3Qgem9uZSA9IHRoaXMuZWRnZUhpdFpvbmVzLmdldChlZGdlLmlkKTtcbiAgICAgIGlmICghem9uZSkgY29udGludWU7XG4gICAgICBjb25zdCBtaWQgPSB0aGlzLmdldEVkZ2VNaWRwb2ludChlZGdlKTtcbiAgICAgIHpvbmUuc2V0UG9zaXRpb24obWlkLngsIG1pZC55KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG5vcm1Ub1dvcmxkKG54OiBudW1iZXIsIG55OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLm1hcFJlY3QueCArIG54ICogdGhpcy5tYXBSZWN0LndpZHRoLFxuICAgICAgeTogdGhpcy5tYXBSZWN0LnkgKyBueSAqIHRoaXMubWFwUmVjdC5oZWlnaHQsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0RWRnZU1pZHBvaW50KGVkZ2U6IFJhaWxFZGdlU3RhdGUpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IGhhID0gdGhpcy5zaW0uaHVicy5nZXQoZWRnZS5mcm9tKSE7XG4gICAgY29uc3QgaGIgPSB0aGlzLnNpbS5odWJzLmdldChlZGdlLnRvKSE7XG4gICAgY29uc3QgcGEgPSB0aGlzLm5vcm1Ub1dvcmxkKGhhLm54LCBoYS5ueSk7XG4gICAgY29uc3QgcGIgPSB0aGlzLm5vcm1Ub1dvcmxkKGhiLm54LCBoYi5ueSk7XG4gICAgcmV0dXJuIHsgeDogKHBhLnggKyBwYi54KSAqIDAuNSwgeTogKHBhLnkgKyBwYi55KSAqIDAuNSB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bk5vdGljZSh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCB0ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIHN0cm9rZTogJyMxYjExMGInLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjApO1xuICAgIHRoaXMuZmxvYXRpbmdOb3RpY2VzLnB1c2goeyB0ZXh0OiB0LCBsaWZlOiAwLCBtYXhMaWZlOiAxLjggfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLmFuaW1UaW1lICs9IGR0O1xuXG4gICAgaWYgKHRoaXMuc2ltKSB7XG4gICAgICB0aGlzLnNpbS5zdGVwKGR0KTtcbiAgICAgIHRoaXMucmVuZGVyUml2ZXJzKCk7XG4gICAgICB0aGlzLnJlbmRlclJhaWxzKCk7XG4gICAgICB0aGlzLnJlbmRlckh1YnMoKTtcbiAgICAgIHRoaXMucmVuZGVyVHJhaW5zKCk7XG4gICAgICB0aGlzLnJlbmRlclJlcGFpckNyZXdzKCk7XG4gICAgICB0aGlzLnJlbmRlclJhaWRlcnMoKTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgZmxvYXRpbmcgbm90aWNlc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmZsb2F0aW5nTm90aWNlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgbiA9IHRoaXMuZmxvYXRpbmdOb3RpY2VzW2ldO1xuICAgICAgbi5saWZlICs9IGR0O1xuICAgICAgbi50ZXh0LnkgLT0gZHQgKiAyMjtcbiAgICAgIG4udGV4dC5zZXRBbHBoYShNYXRoLm1heCgwLCAxIC0gbi5saWZlIC8gbi5tYXhMaWZlKSk7XG4gICAgICBpZiAobi5saWZlID49IG4ubWF4TGlmZSkge1xuICAgICAgICBuLnRleHQuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmZsb2F0aW5nTm90aWNlcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSaXZlcnMoKTogdm9pZCB7XG4gICAgdGhpcy5yaXZlckdmeC5jbGVhcigpO1xuICAgIGNvbnN0IGlzU3ByaW5nID0gdGhpcy5zaW0uZ2V0U2Vhc29uKCkgPT09ICdzcHJpbmcnO1xuICAgIGNvbnN0IHB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDIuNSk7XG5cbiAgICBmb3IgKGNvbnN0IHJpdmVyIG9mIFJJVkVSX09WRVJMQVlTKSB7XG4gICAgICAvLyBTb2Z0IGVuZ3JhdmVkIGJsdWUtaW5kaWdvIHJpdmVyIGNvcnJpZG9yIHJpYmJvblxuICAgICAgdGhpcy5yaXZlckdmeC5saW5lU3R5bGUoaXNTcHJpbmcgPyA3LjUgOiA1LjUsIDB4M2I2ZThjLCBpc1NwcmluZyA/IDAuNDIgKyBwdWxzZSAqIDAuMTIgOiAwLjM0KTtcbiAgICAgIHRoaXMucml2ZXJHZnguYmVnaW5QYXRoKCk7XG4gICAgICByaXZlci5wb2ludHMuZm9yRWFjaCgocCwgaWR4KSA9PiB7XG4gICAgICAgIGNvbnN0IHcgPSB0aGlzLm5vcm1Ub1dvcmxkKHAubngsIHAubnkpO1xuICAgICAgICBpZiAoaWR4ID09PSAwKSB0aGlzLnJpdmVyR2Z4Lm1vdmVUbyh3LngsIHcueSk7XG4gICAgICAgIGVsc2UgdGhpcy5yaXZlckdmeC5saW5lVG8ody54LCB3LnkpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLnJpdmVyR2Z4LnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gSW5uZXIgYnJpZ2h0IHdhdGVyIGdsaW50XG4gICAgICB0aGlzLnJpdmVyR2Z4LmxpbmVTdHlsZSgyLCAweDdlYjZkOSwgMC40NSk7XG4gICAgICB0aGlzLnJpdmVyR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgcml2ZXIucG9pbnRzLmZvckVhY2goKHAsIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCB3ID0gdGhpcy5ub3JtVG9Xb3JsZChwLm54LCBwLm55KTtcbiAgICAgICAgaWYgKGlkeCA9PT0gMCkgdGhpcy5yaXZlckdmeC5tb3ZlVG8ody54LCB3LnkpO1xuICAgICAgICBlbHNlIHRoaXMucml2ZXJHZngubGluZVRvKHcueCwgdy55KTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5yaXZlckdmeC5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSYWlscygpOiB2b2lkIHtcbiAgICB0aGlzLnJhaWxHZnguY2xlYXIoKTtcbiAgICB0aGlzLmZ4R2Z4LmNsZWFyKCk7XG5cbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLnNpbS5nZXRTZWFzb24oKTtcbiAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA1LjApO1xuICAgIGNvbnN0IGRhc2hPZmZzZXQgPSAodGhpcy5hbmltVGltZSAqIDI4KSAlIDE2O1xuXG4gICAgZm9yIChjb25zdCBlZGdlIG9mIHRoaXMuc2ltLmVkZ2VzLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCBoYSA9IHRoaXMuc2ltLmh1YnMuZ2V0KGVkZ2UuZnJvbSkhO1xuICAgICAgY29uc3QgaGIgPSB0aGlzLnNpbS5odWJzLmdldChlZGdlLnRvKSE7XG4gICAgICBjb25zdCBwYSA9IHRoaXMubm9ybVRvV29ybGQoaGEubngsIGhhLm55KTtcbiAgICAgIGNvbnN0IHBiID0gdGhpcy5ub3JtVG9Xb3JsZChoYi5ueCwgaGIubnkpO1xuXG4gICAgICBjb25zdCBib3RoVW5pb24gPSBoYS5mYWN0aW9uID09PSAndW5pb24nICYmIGhiLmZhY3Rpb24gPT09ICd1bmlvbic7XG4gICAgICBjb25zdCBmcm9udGxpbmUgPSBoYS5mYWN0aW9uICE9PSBoYi5mYWN0aW9uO1xuXG4gICAgICAvLyBXaW50ZXIgc25vdyBmcm9zdCBhdXJhIG9uIG5vcnRoZXJuIHJvdXRlc1xuICAgICAgaWYgKHNlYXNvbiA9PT0gJ3dpbnRlcicgJiYgZWRnZS5pc05vcnRoZXJuKSB7XG4gICAgICAgIHRoaXMucmFpbEdmeC5saW5lU3R5bGUoMTEsIDB4Y2NlOGZmLCAwLjM2KTtcbiAgICAgICAgdGhpcy5yYWlsR2Z4LmxpbmVCZXR3ZWVuKHBhLngsIHBhLnksIHBiLngsIHBiLnkpO1xuICAgICAgfVxuXG4gICAgICAvLyBCYXNlIHRyYWNrIGJlZFxuICAgICAgaWYgKGVkZ2Uuc2Fib3RhZ2VkKSB7XG4gICAgICAgIC8vIEJyb2tlbiBjcmltc29uIHNhYm90YWdlZCBsaW5lXG4gICAgICAgIHRoaXMucmFpbEdmeC5saW5lU3R5bGUoNSwgMHgzYjEyMGUsIDAuODUpO1xuICAgICAgICB0aGlzLnJhaWxHZngubGluZUJldHdlZW4ocGEueCwgcGEueSwgcGIueCwgcGIueSk7XG4gICAgICAgIHRoaXMuZHJhd0Rhc2hlZExpbmUodGhpcy5yYWlsR2Z4LCBwYS54LCBwYS55LCBwYi54LCBwYi55LCAweGU4NGEzYywgMywgOCwgOCwgMCk7XG5cbiAgICAgICAgLy8gUHVsc2luZyBYIHJlcGFpciB0YXJnZXQgYXQgbWlkcG9pbnRcbiAgICAgICAgY29uc3QgbXggPSAocGEueCArIHBiLngpICogMC41O1xuICAgICAgICBjb25zdCBteSA9IChwYS55ICsgcGIueSkgKiAwLjU7XG4gICAgICAgIHRoaXMuZnhHZnguZmlsbFN0eWxlKDB4MmIxMjBkLCAwLjkyKTtcbiAgICAgICAgdGhpcy5meEdmeC5maWxsQ2lyY2xlKG14LCBteSwgMTMgKyBwdWxzZSAqIDMpO1xuICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVTdHlsZSgyLjUsIGVkZ2UuYmVpbmdSZXBhaXJlZCA/IDB4ZjVjZjdhIDogMHhmZjVlNGQsIDAuOTUpO1xuICAgICAgICB0aGlzLmZ4R2Z4LnN0cm9rZUNpcmNsZShteCwgbXksIDEzICsgcHVsc2UgKiAzKTtcbiAgICAgICAgaWYgKCFlZGdlLmJlaW5nUmVwYWlyZWQpIHtcbiAgICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVTdHlsZSgyLjUsIDB4ZmY3YjZiLCAxKTtcbiAgICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVCZXR3ZWVuKG14IC0gNiwgbXkgLSA2LCBteCArIDYsIG15ICsgNik7XG4gICAgICAgICAgdGhpcy5meEdmeC5saW5lQmV0d2VlbihteCArIDYsIG15IC0gNiwgbXggLSA2LCBteSArIDYpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIFJlcGFpciBwcm9ncmVzcyBhcmNcbiAgICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVTdHlsZSgzLCAweDk1ZTA4ZCwgMSk7XG4gICAgICAgICAgdGhpcy5meEdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgICB0aGlzLmZ4R2Z4LmFyYyhcbiAgICAgICAgICAgIG14LFxuICAgICAgICAgICAgbXksXG4gICAgICAgICAgICAxNSxcbiAgICAgICAgICAgIC1NYXRoLlBJIC8gMixcbiAgICAgICAgICAgIC1NYXRoLlBJIC8gMiArIE1hdGguUEkgKiAyICogZWRnZS5yZXBhaXJQcm9ncmVzcyxcbiAgICAgICAgICAgIGZhbHNlXG4gICAgICAgICAgKTtcbiAgICAgICAgICB0aGlzLmZ4R2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gSW50YWN0IGVuZ3JhdmVkIGRvdWJsZSByYWlsIGdhdWdlXG4gICAgICAgIGNvbnN0IHRyYWNrQ29sb3IgPSBib3RoVW5pb24gPyAweDJjNWM4YSA6IGZyb250bGluZSA/IDB4YTM3ODM2IDogMHg3ZDM2MzI7XG4gICAgICAgIHRoaXMucmFpbEdmeC5saW5lU3R5bGUoNS41LCAweDI0MTcwZSwgMC43OCk7XG4gICAgICAgIHRoaXMucmFpbEdmeC5saW5lQmV0d2VlbihwYS54LCBwYS55LCBwYi54LCBwYi55KTtcbiAgICAgICAgdGhpcy5yYWlsR2Z4LmxpbmVTdHlsZSgyLjYsIHRyYWNrQ29sb3IsIDAuOTUpO1xuICAgICAgICB0aGlzLnJhaWxHZngubGluZUJldHdlZW4ocGEueCwgcGEueSwgcGIueCwgcGIueSk7XG5cbiAgICAgICAgLy8gQW5pbWF0ZWQgZ2xvd2luZyBhbWJlciBkYXNoZXMgYWxvbmcgVW5pb24gb3Igc2VsZWN0ZWQgcm91dGVzXG4gICAgICAgIGNvbnN0IGlzRnJvbVNlbGVjdGVkID1cbiAgICAgICAgICB0aGlzLnNpbS5zZWxlY3RlZEh1YiAmJlxuICAgICAgICAgIChlZGdlLmZyb20gPT09IHRoaXMuc2ltLnNlbGVjdGVkSHViIHx8IGVkZ2UudG8gPT09IHRoaXMuc2ltLnNlbGVjdGVkSHViKTtcbiAgICAgICAgaWYgKGlzRnJvbVNlbGVjdGVkIHx8IChib3RoVW5pb24gJiYgdGhpcy5zaW0ucHJpb3JpdHlSYWlsVGltZXIgPiAwKSkge1xuICAgICAgICAgIHRoaXMuZHJhd0Rhc2hlZExpbmUoXG4gICAgICAgICAgICB0aGlzLnJhaWxHZngsXG4gICAgICAgICAgICBwYS54LFxuICAgICAgICAgICAgcGEueSxcbiAgICAgICAgICAgIHBiLngsXG4gICAgICAgICAgICBwYi55LFxuICAgICAgICAgICAgMHhmN2NjNmIsXG4gICAgICAgICAgICAyLjYsXG4gICAgICAgICAgICA4LFxuICAgICAgICAgICAgOCxcbiAgICAgICAgICAgIGRhc2hPZmZzZXRcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFNwcmluZyBmbG9vZCBicmlkZ2UgbWFya2VyXG4gICAgICBpZiAoZWRnZS5mbG9vZGVkVGltZXIgPiAwKSB7XG4gICAgICAgIGNvbnN0IG14ID0gKHBhLnggKyBwYi54KSAqIDAuNTtcbiAgICAgICAgY29uc3QgbXkgPSAocGEueSArIHBiLnkpICogMC41O1xuICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxTdHlsZSgweDFmNGQ2ZSwgMC45KTtcbiAgICAgICAgdGhpcy5meEdmeC5maWxsQ2lyY2xlKG14LCBteSwgMTIgKyBwdWxzZSAqIDIpO1xuICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVTdHlsZSgyLCAweDhjZDhmZiwgMSk7XG4gICAgICAgIHRoaXMuZnhHZnguc3Ryb2tlQ2lyY2xlKG14LCBteSwgMTIgKyBwdWxzZSAqIDIpO1xuICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVCZXR3ZWVuKG14IC0gNiwgbXkgLSAyLCBteCArIDYsIG15IC0gMik7XG4gICAgICAgIHRoaXMuZnhHZngubGluZUJldHdlZW4obXggLSA1LCBteSArIDMsIG14ICsgNSwgbXkgKyAzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdEYXNoZWRMaW5lKFxuICAgIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHgxOiBudW1iZXIsXG4gICAgeTE6IG51bWJlcixcbiAgICB4MjogbnVtYmVyLFxuICAgIHkyOiBudW1iZXIsXG4gICAgY29sb3I6IG51bWJlcixcbiAgICB3aWR0aDogbnVtYmVyLFxuICAgIGRhc2hMZW46IG51bWJlcixcbiAgICBnYXBMZW46IG51bWJlcixcbiAgICBvZmZzZXQ6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBkeCA9IHgyIC0geDE7XG4gICAgY29uc3QgZHkgPSB5MiAtIHkxO1xuICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgaWYgKGRpc3QgPCAxKSByZXR1cm47XG4gICAgY29uc3QgdXggPSBkeCAvIGRpc3Q7XG4gICAgY29uc3QgdXkgPSBkeSAvIGRpc3Q7XG4gICAgY29uc3Qgc3RlcCA9IGRhc2hMZW4gKyBnYXBMZW47XG5cbiAgICBnZngubGluZVN0eWxlKHdpZHRoLCBjb2xvciwgMC45NSk7XG4gICAgZm9yIChsZXQgZCA9IG9mZnNldCAlIHN0ZXA7IGQgPCBkaXN0OyBkICs9IHN0ZXApIHtcbiAgICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKGQgKyBkYXNoTGVuLCBkaXN0KTtcbiAgICAgIGdmeC5saW5lQmV0d2Vlbih4MSArIHV4ICogZCwgeTEgKyB1eSAqIGQsIHgxICsgdXggKiBlbmQsIHkxICsgdXkgKiBlbmQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySHVicygpOiB2b2lkIHtcbiAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA0LjUpO1xuXG4gICAgZm9yIChjb25zdCB2aXMgb2YgdGhpcy5odWJWaXN1YWxzLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCBodWIgPSB0aGlzLnNpbS5odWJzLmdldCh2aXMuaWQpO1xuICAgICAgaWYgKCFodWIpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gdGhpcy5zaW0uc2VsZWN0ZWRIdWIgPT09IGh1Yi5pZDtcbiAgICAgIGNvbnN0IGlzVW5pb24gPSBodWIuZmFjdGlvbiA9PT0gJ3VuaW9uJztcblxuICAgICAgdmlzLmlubmVyQ29yZS5zZXRGaWxsU3R5bGUoaXNVbmlvbiA/IDB4Mzc3MmFiIDogMHhhODM4MzQsIDEpO1xuICAgICAgdmlzLm91dGVyUmluZy5zZXRTdHJva2VTdHlsZShcbiAgICAgICAgaHViLmlzVHVybmluZ1BvaW50ID8gMyA6IDIuMixcbiAgICAgICAgaHViLmlzVHVybmluZ1BvaW50ID8gMHhmNWNmN2EgOiBpc1VuaW9uID8gMHg4YmM0ZjcgOiAweGQ0YTY1MixcbiAgICAgICAgMVxuICAgICAgKTtcblxuICAgICAgaWYgKGlzU2VsZWN0ZWQgfHwgaHViLmhpZ2hsaWdodFRpbWVyID4gMCkge1xuICAgICAgICB2aXMuc2VsZWN0UmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGY3Y2Y2ZCwgMC43NSArIHB1bHNlICogMC4yNSk7XG4gICAgICAgIHZpcy5zZWxlY3RSaW5nLnNldFNjYWxlKDEgKyBwdWxzZSAqIDAuMTIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLnNlbGVjdFJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgMHhmN2NmNmQsIDApO1xuICAgICAgfVxuXG4gICAgICAvLyBEcmF3IHJlYWRpbmVzcyAvIGdhcnJpc29uIGNpcmN1bGFyIHByb2dyZXNzIGFyY1xuICAgICAgdmlzLnN1cHBseUFyYy5jbGVhcigpO1xuICAgICAgY29uc3QgYXJjQ29sb3IgPSBpc1VuaW9uID8gMHg4ZWU4ODQgOiAweGZmODQ3NTtcbiAgICAgIHZpcy5zdXBwbHlBcmMubGluZVN0eWxlKDMsIGFyY0NvbG9yLCAwLjk1KTtcbiAgICAgIHZpcy5zdXBwbHlBcmMuYmVnaW5QYXRoKCk7XG4gICAgICB2aXMuc3VwcGx5QXJjLmFyYyhcbiAgICAgICAgMCxcbiAgICAgICAgMCxcbiAgICAgICAgMTcuNSxcbiAgICAgICAgLU1hdGguUEkgLyAyLFxuICAgICAgICAtTWF0aC5QSSAvIDIgKyBNYXRoLlBJICogMiAqIChodWIuc3VwcGx5IC8gMTAwKSxcbiAgICAgICAgZmFsc2VcbiAgICAgICk7XG4gICAgICB2aXMuc3VwcGx5QXJjLnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gVXBkYXRlIGlyb25jbGFkIGJsb2NrYWRlIHNoaXAgdmlzdWFsc1xuICAgICAgaWYgKHZpcy5zaGlwU3ByaXRlICYmIGh1Yi5wb3J0U2hpcE9mZnNldCkge1xuICAgICAgICBjb25zdCBzaG93U2hpcCA9IGh1Yi5mYWN0aW9uID09PSAnY29uZmVkZXJhdGUnO1xuICAgICAgICB2aXMuc2hpcFNwcml0ZS5zZXRWaXNpYmxlKHNob3dTaGlwKTtcbiAgICAgICAgaWYgKHZpcy5zaGlwWm9uZSkgdmlzLnNoaXBab25lLnNldEFjdGl2ZShzaG93U2hpcCk7XG5cbiAgICAgICAgaWYgKHNob3dTaGlwKSB7XG4gICAgICAgICAgY29uc3Qgc3B0ID0gdGhpcy5ub3JtVG9Xb3JsZChcbiAgICAgICAgICAgIGh1Yi5ueCArIGh1Yi5wb3J0U2hpcE9mZnNldC5keCxcbiAgICAgICAgICAgIGh1Yi5ueSArIGh1Yi5wb3J0U2hpcE9mZnNldC5keVxuICAgICAgICAgICk7XG4gICAgICAgICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDIuMiArIGh1Yi5ueCAqIDEwKSAqIDIuNTtcbiAgICAgICAgICB2aXMuc2hpcFNwcml0ZS5zZXRQb3NpdGlvbihzcHQueCwgc3B0LnkgKyBib2IpO1xuICAgICAgICAgIHZpcy5zaGlwU3ByaXRlLnNldEFscGhhKGh1Yi5ibG9ja2FkZWQgPyAxLjAgOiAwLjMyKTtcblxuICAgICAgICAgIGlmIChodWIuYmxvY2thZGVkKSB7XG4gICAgICAgICAgICB0aGlzLmZ4R2Z4LmxpbmVTdHlsZSgyLCAweDdiYzJmZiwgMC43NSk7XG4gICAgICAgICAgICB0aGlzLmZ4R2Z4LnN0cm9rZUNpcmNsZShzcHQueCwgc3B0LnkgKyBib2IsIDE5ICsgcHVsc2UgKiAyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRyYWlucygpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBjb25zdCBtYXBTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMubWFwUmVjdC5oZWlnaHQgLyA1NjAsIDAuNzIsIDEuMTUpO1xuXG4gICAgZm9yIChjb25zdCB0cmFpbiBvZiB0aGlzLnNpbS50cmFpbnMpIHtcbiAgICAgIGFjdGl2ZUlkcy5hZGQodHJhaW4uaWQpO1xuICAgICAgbGV0IHNwcml0ZSA9IHRoaXMudHJhaW5TcHJpdGVzLmdldCh0cmFpbi5pZCk7XG4gICAgICBpZiAoIXNwcml0ZSkge1xuICAgICAgICBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbG9jb21vdGl2ZV91bmlvbicpLnNldERlcHRoKDEzKTtcbiAgICAgICAgdGhpcy50cmFpblNwcml0ZXMuc2V0KHRyYWluLmlkLCBzcHJpdGUpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBoYSA9IHRoaXMuc2ltLmh1YnMuZ2V0KHRyYWluLnBhdGhbdHJhaW4uc2VnbWVudEluZGV4XSkhO1xuICAgICAgY29uc3QgaGIgPSB0aGlzLnNpbS5odWJzLmdldCh0cmFpbi5wYXRoW3RyYWluLnNlZ21lbnRJbmRleCArIDFdKSE7XG4gICAgICBjb25zdCBwYSA9IHRoaXMubm9ybVRvV29ybGQoaGEubngsIGhhLm55KTtcbiAgICAgIGNvbnN0IHBiID0gdGhpcy5ub3JtVG9Xb3JsZChoYi5ueCwgaGIubnkpO1xuXG4gICAgICBjb25zdCB4ID0gUGhhc2VyLk1hdGguTGluZWFyKHBhLngsIHBiLngsIHRyYWluLnByb2dyZXNzKTtcbiAgICAgIGNvbnN0IHkgPSBQaGFzZXIuTWF0aC5MaW5lYXIocGEueSwgcGIueSwgdHJhaW4ucHJvZ3Jlc3MpO1xuICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKHBiLnkgLSBwYS55LCBwYi54IC0gcGEueCk7XG5cbiAgICAgIHNwcml0ZS5zZXRQb3NpdGlvbih4LCB5KS5zZXRSb3RhdGlvbihhbmdsZSkuc2V0U2NhbGUoMC4yICogbWFwU2NhbGUpO1xuXG4gICAgICAvLyBIYWx0ZWQgYnkgY29hbCBzaG9ydGFnZSBiYWRnZVxuICAgICAgbGV0IHdhcm4gPSB0aGlzLnRyYWluV2FybmluZ3MuZ2V0KHRyYWluLmlkKTtcbiAgICAgIGlmICh0cmFpbi5oYWx0ZWRCeUNvYWwpIHtcbiAgICAgICAgaWYgKCF3YXJuKSB7XG4gICAgICAgICAgd2FybiA9IHRoaXMuYWRkXG4gICAgICAgICAgICAudGV4dCh4LCB5IC0gMTYsICdOTyBDT0FMJywge1xuICAgICAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgICAgIGNvbG9yOiAnI2ZmNzA1ZScsXG4gICAgICAgICAgICAgIHN0cm9rZTogJyMxYjExMGInLFxuICAgICAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgICAgICAuc2V0RGVwdGgoMTYpO1xuICAgICAgICAgIHRoaXMudHJhaW5XYXJuaW5ncy5zZXQodHJhaW4uaWQsIHdhcm4pO1xuICAgICAgICB9XG4gICAgICAgIHdhcm4uc2V0UG9zaXRpb24oeCwgeSAtIDE2KS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgfSBlbHNlIGlmICh3YXJuKSB7XG4gICAgICAgIHdhcm4uc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBbaWQsIHNwcml0ZV0gb2YgdGhpcy50cmFpblNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMudHJhaW5TcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICAgIGNvbnN0IHdhcm4gPSB0aGlzLnRyYWluV2FybmluZ3MuZ2V0KGlkKTtcbiAgICAgICAgaWYgKHdhcm4pIHtcbiAgICAgICAgICB3YXJuLmRlc3Ryb3koKTtcbiAgICAgICAgICB0aGlzLnRyYWluV2FybmluZ3MuZGVsZXRlKGlkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUmVwYWlyQ3Jld3MoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgY29uc3QgbWFwU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm1hcFJlY3QuaGVpZ2h0IC8gNTYwLCAwLjcyLCAxLjE1KTtcblxuICAgIGZvciAoY29uc3QgY3JldyBvZiB0aGlzLnNpbS5yZXBhaXJDcmV3cykge1xuICAgICAgYWN0aXZlSWRzLmFkZChjcmV3LmlkKTtcbiAgICAgIGNvbnN0IGVkZ2UgPSB0aGlzLnNpbS5lZGdlcy5nZXQoY3Jldy5lZGdlSWQpO1xuICAgICAgaWYgKCFlZGdlKSBjb250aW51ZTtcblxuICAgICAgbGV0IHNwcml0ZSA9IHRoaXMucmVwYWlyU3ByaXRlcy5nZXQoY3Jldy5pZCk7XG4gICAgICBpZiAoIXNwcml0ZSkge1xuICAgICAgICBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAncmVwYWlyX2NyZXcnKS5zZXREZXB0aCgxNSk7XG4gICAgICAgIHRoaXMucmVwYWlyU3ByaXRlcy5zZXQoY3Jldy5pZCwgc3ByaXRlKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IG1pZCA9IHRoaXMuZ2V0RWRnZU1pZHBvaW50KGVkZ2UpO1xuICAgICAgY29uc3Qgd29iYmxlID0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDE0KSAqIDM7XG4gICAgICBzcHJpdGUuc2V0UG9zaXRpb24obWlkLnggKyB3b2JibGUsIG1pZC55KS5zZXRTY2FsZSgwLjE0ICogbWFwU2NhbGUpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCBzcHJpdGVdIG9mIHRoaXMucmVwYWlyU3ByaXRlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWN0aXZlSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5yZXBhaXJTcHJpdGVzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSYWlkZXJzKCk6IHZvaWQge1xuICAgIGNvbnN0IG1hcFNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5tYXBSZWN0LmhlaWdodCAvIDU2MCwgMC43MiwgMS4xNSk7XG4gICAgZm9yIChjb25zdCBlZGdlIG9mIHRoaXMuc2ltLmVkZ2VzLnZhbHVlcygpKSB7XG4gICAgICBsZXQgbWFya2VyID0gdGhpcy5yYWlkZXJNYXJrZXJzLmdldChlZGdlLmlkKTtcbiAgICAgIGlmIChlZGdlLnNhYm90YWdlZCAmJiAhZWRnZS5iZWluZ1JlcGFpcmVkKSB7XG4gICAgICAgIGlmICghbWFya2VyKSB7XG4gICAgICAgICAgbWFya2VyID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3JhaWRlcl9tYXJrZXInKS5zZXREZXB0aCgxMik7XG4gICAgICAgICAgdGhpcy5yYWlkZXJNYXJrZXJzLnNldChlZGdlLmlkLCBtYXJrZXIpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IG1pZCA9IHRoaXMuZ2V0RWRnZU1pZHBvaW50KGVkZ2UpO1xuICAgICAgICBjb25zdCBwdWxzZSA9IDEgKyAwLjA4ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDYpO1xuICAgICAgICBtYXJrZXIuc2V0UG9zaXRpb24obWlkLngsIG1pZC55IC0gMjQgKiBtYXBTY2FsZSkuc2V0U2NhbGUoMC4xMSAqIG1hcFNjYWxlICogcHVsc2UpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9IGVsc2UgaWYgKG1hcmtlcikge1xuICAgICAgICBtYXJrZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgTG9naXN0aWNzU2ltIH0gZnJvbSAnLi4vc2ltdWxhdGlvbi9Mb2dpc3RpY3NTaW0nO1xuaW1wb3J0IHsgRGlzcGF0Y2hUeXBlLCBHYW1lU3RhdGVTbmFwc2hvdCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogTG9naXN0aWNzU2ltO1xuICBwcml2YXRlIG9uVW5sb2NrQXVkaW86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25QbGF5U2Z4OiAoa2V5OiBzdHJpbmcpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25Ub2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xuXG4gIHByaXZhdGUgdWlMYXllcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdGl0bGVPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBnYW1lb3Zlck92ZXJsYXk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHR1cm5pbmdCYW5uZXI6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgaHVkRGF0ZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkU2Vhc29uOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRSYWlsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRDb2FsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRCbG9ja2FkZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkQ3NhUmF0ZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkSHViczogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5QYXVzZTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuMXg6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bjJ4OiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSB0ZWxlZ3JhcGhLZXlCdG46IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZGlzcGF0Y2hUZXh0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBoaW50TGluZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdHBUaXRsZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdHBCb2R5OiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGNvbnRleHRDYXJkOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjdHhOYW1lOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjdHhEZXRhaWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGN0eEFjdGlvbkJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBiYW5uZXJUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgc2ltOiBMb2dpc3RpY3NTaW0sXG4gICAgb3B0czoge1xuICAgICAgb25VbmxvY2tBdWRpbzogKCkgPT4gdm9pZDtcbiAgICAgIG9uUGxheVNmeDogKGtleTogc3RyaW5nKSA9PiB2b2lkO1xuICAgICAgb25Ub2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xuICAgIH1cbiAgKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5vblVubG9ja0F1ZGlvID0gb3B0cy5vblVubG9ja0F1ZGlvO1xuICAgIHRoaXMub25QbGF5U2Z4ID0gb3B0cy5vblBsYXlTZng7XG4gICAgdGhpcy5vblRvZ2dsZU11dGUgPSBvcHRzLm9uVG9nZ2xlTXV0ZTtcblxuICAgIHRoaXMudWlMYXllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1sYXllcicpITtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICAgIHRoaXMuZ2FtZW92ZXJPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLW92ZXJsYXknKSE7XG4gICAgdGhpcy50dXJuaW5nQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1cm5pbmctcG9pbnQtYmFubmVyJykhO1xuXG4gICAgdGhpcy5odWREYXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kYXRlJykhO1xuICAgIHRoaXMuaHVkU2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zZWFzb24nKSE7XG4gICAgdGhpcy5odWRSYWlsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1yYWlsJykhO1xuICAgIHRoaXMuaHVkQ29hbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY29hbCcpITtcbiAgICB0aGlzLmh1ZEJsb2NrYWRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ibG9ja2FkZScpITtcbiAgICB0aGlzLmh1ZENzYVJhdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNzYS1yYXRlJykhO1xuICAgIHRoaXMuaHVkSHVicyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtaHVicycpITtcblxuICAgIHRoaXMuYnRuUGF1c2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG4xeCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tMXgnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmJ0bjJ4ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi0yeCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMudGVsZWdyYXBoS2V5QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RlbGVncmFwaC1rZXktYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLmRpc3BhdGNoVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNwYXRjaC10ZXh0JykhO1xuICAgIHRoaXMuaGludExpbmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGludC1saW5lJykhO1xuICAgIHRoaXMudHBUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0cC10aXRsZScpITtcbiAgICB0aGlzLnRwQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0cC1ib2R5JykhO1xuXG4gICAgdGhpcy5jb250ZXh0Q2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb250ZXh0LWNhcmQnKSE7XG4gICAgdGhpcy5jdHhOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2N0eC1uYW1lJykhO1xuICAgIHRoaXMuY3R4RGV0YWlsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2N0eC1kZXRhaWwnKSE7XG4gICAgdGhpcy5jdHhBY3Rpb25CdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3R4LWFjdGlvbi1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMuYmluZENvbnRyb2xzKCk7XG4gICAgdGhpcy5iaW5kU2ltRXZlbnRzKCk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRDb250cm9scygpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSE7XG4gICAgc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLm9uVW5sb2NrQXVkaW8oKTtcbiAgICAgIHRoaXMub25QbGF5U2Z4KCd0ZWxlZ3JhcGgnKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgY29uc3QgcmVzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpITtcbiAgICByZXN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5vblVubG9ja0F1ZGlvKCk7XG4gICAgICB0aGlzLm9uUGxheVNmeCgndGVsZWdyYXBoJyk7XG4gICAgICB0aGlzLnNpbS5yZXNldCh0cnVlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLm9uUGxheVNmeCgndWknKTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKHRoaXMuc2ltLnNwZWVkID09PSAwID8gMSA6IDApO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuMXguYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLm9uUGxheVNmeCgndWknKTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDEpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuMnguYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLm9uUGxheVNmeCgndWknKTtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDIpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLm9uVG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTVVURUQnIDogJ0FVRElPJztcbiAgICB9KTtcblxuICAgIC8vIEludGVyYWN0aXZlIEJyYXNzIFRlbGVncmFwaCBLZXkgdGFwcyBzZW5kIE1vcnNlIGNsaWNrcyAmIHRyaWdnZXIgcmVhZGluZXNzIG9yIGNvYWwgc3VyZ2VcbiAgICB0aGlzLnRlbGVncmFwaEtleUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYW5pbWF0ZVRlbGVncmFwaEtleSgpO1xuICAgICAgdGhpcy5vblBsYXlTZngoJ3RlbGVncmFwaCcpO1xuICAgICAgaWYgKHRoaXMuc2ltLmNvYWwgPCAzNSAmJiB0aGlzLnNpbS5jb29sZG93bnMucHJpb3JpdHlfY29hbCA8PSAwKSB7XG4gICAgICAgIHRoaXMuc2ltLnNlbmRUZWxlZ3JhcGgoJ3ByaW9yaXR5X2NvYWwnKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zaW0uY29vbGRvd25zLmJvb3N0X3JlYWRpbmVzcyA8PSAwKSB7XG4gICAgICAgIHRoaXMuc2ltLnNlbmRUZWxlZ3JhcGgoJ2Jvb3N0X3JlYWRpbmVzcycpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnNpbS5jb29sZG93bnMuY29vcmRpbmF0ZV9vZmZlbnNpdmUgPD0gMCkge1xuICAgICAgICB0aGlzLnNpbS5zZW5kVGVsZWdyYXBoKCdjb29yZGluYXRlX29mZmVuc2l2ZScpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy50Zy1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgdHlwZSA9IGJ0bi5kYXRhc2V0LmRpc3BhdGNoIGFzIERpc3BhdGNoVHlwZTtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnNlbmRUZWxlZ3JhcGgodHlwZSkpIHtcbiAgICAgICAgICB0aGlzLmFuaW1hdGVUZWxlZ3JhcGhLZXkoKTtcbiAgICAgICAgICB0aGlzLm9uUGxheVNmeCgndGVsZWdyYXBoJyk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jdHhBY3Rpb25CdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2VsZWN0ZWRIdWIpIHtcbiAgICAgICAgdGhpcy5zaW0udG9nZ2xlQmxvY2thZGUodGhpcy5zaW0uc2VsZWN0ZWRIdWIpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoZS5jb2RlID09PSAnS2V5UCcpIHtcbiAgICAgICAgdGhpcy5zaW0uc2V0U3BlZWQodGhpcy5zaW0uc3BlZWQgPT09IDAgPyAxIDogMCk7XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0RpZ2l0MScpIHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnNlbmRUZWxlZ3JhcGgoJ2Jvb3N0X3JlYWRpbmVzcycpKSB7XG4gICAgICAgICAgdGhpcy5hbmltYXRlVGVsZWdyYXBoS2V5KCk7XG4gICAgICAgICAgdGhpcy5vblBsYXlTZngoJ3RlbGVncmFwaCcpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0RpZ2l0MicpIHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnNlbmRUZWxlZ3JhcGgoJ3ByaW9yaXR5X2NvYWwnKSkge1xuICAgICAgICAgIHRoaXMuYW5pbWF0ZVRlbGVncmFwaEtleSgpO1xuICAgICAgICAgIHRoaXMub25QbGF5U2Z4KCd0ZWxlZ3JhcGgnKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdEaWdpdDMnKSB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zZW5kVGVsZWdyYXBoKCdjb29yZGluYXRlX29mZmVuc2l2ZScpKSB7XG4gICAgICAgICAgdGhpcy5hbmltYXRlVGVsZWdyYXBoS2V5KCk7XG4gICAgICAgICAgdGhpcy5vblBsYXlTZngoJ3RlbGVncmFwaCcpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ1NwYWNlJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMudGVsZWdyYXBoS2V5QnRuLmNsaWNrKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGFuaW1hdGVUZWxlZ3JhcGhLZXkoKTogdm9pZCB7XG4gICAgdGhpcy50ZWxlZ3JhcGhLZXlCdG4uY2xhc3NMaXN0LmFkZCgncHJlc3NlZCcpO1xuICAgIHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHRoaXMudGVsZWdyYXBoS2V5QnRuLmNsYXNzTGlzdC5yZW1vdmUoJ3ByZXNzZWQnKSwgMTQwKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVfY2hhbmdlZCcsIChzbmFwKSA9PiB0aGlzLnJlbmRlcihzbmFwKSk7XG5cbiAgICB0aGlzLnNpbS5vbignaGlzdG9yaWNhbF9kaXNwYXRjaCcsICh7IHRpdGxlLCB0ZXh0IH0pID0+IHtcbiAgICAgIHRoaXMuZGlzcGF0Y2hUZXh0LnRleHRDb250ZW50ID0gYCR7dGl0bGV9OiAke3RleHR9YDtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCd0ZWxlZ3JhcGhfc2VudCcsICh7IG1lc3NhZ2UgfSkgPT4ge1xuICAgICAgdGhpcy5kaXNwYXRjaFRleHQudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ3R1cm5pbmdfcG9pbnQnLCAoeyB0aXRsZSwgYm9keSB9KSA9PiB7XG4gICAgICB0aGlzLnNob3dUdXJuaW5nUG9pbnRCYW5uZXIodGl0bGUsIGJvZHkpO1xuICAgICAgdGhpcy5kaXNwYXRjaFRleHQudGV4dENvbnRlbnQgPSBgJHt0aXRsZX0gJHtib2R5fWA7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignZ2FtZV9vdmVyJywgKHNuYXApID0+IHtcbiAgICAgIHRoaXMuc2hvd0dhbWVPdmVyKHNuYXApO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VHVybmluZ1BvaW50QmFubmVyKHRpdGxlOiBzdHJpbmcsIGJvZHk6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMudHBUaXRsZS50ZXh0Q29udGVudCA9IHRpdGxlO1xuICAgIHRoaXMudHBCb2R5LnRleHRDb250ZW50ID0gYm9keTtcbiAgICB0aGlzLnR1cm5pbmdCYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIGlmICh0aGlzLmJhbm5lclRpbWVyICE9PSBudWxsKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuYmFubmVyVGltZXIpO1xuICAgIHRoaXMuYmFubmVyVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnR1cm5pbmdCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIH0sIDUyMDApO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93R2FtZU92ZXIoc25hcDogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBraWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28ta2lja2VyJykhO1xuICAgIGNvbnN0IHRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLXRpdGxlJykhO1xuICAgIGNvbnN0IHN1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tc3VtbWFyeScpITtcbiAgICBjb25zdCBnb0h1YnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28taHVicycpITtcbiAgICBjb25zdCBnb1RyYWlucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby10cmFpbnMnKSE7XG4gICAgY29uc3QgZ29UdXJuaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLXR1cm5pbmcnKSE7XG4gICAgY29uc3QgZ29TY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1zY29yZScpITtcblxuICAgIGtpY2tlci50ZXh0Q29udGVudCA9IGBDQU1QQUlHTiBESVNQQVRDSCBcdTAwQjcgJHtzbmFwLmRhdGVMYWJlbH1gO1xuICAgIHRpdGxlLnRleHRDb250ZW50ID0gc25hcC5vdXRjb21lID09PSAndmljdG9yeScgPyAnVW5pb24gVmljdG9yeScgOiAnQ29uZmVkZXJhdGUgU3RhbGVtYXRlJztcbiAgICBzdW1tYXJ5LnRleHRDb250ZW50ID0gc25hcC5vdXRjb21lUmVhc29uO1xuICAgIGdvSHVicy50ZXh0Q29udGVudCA9IGAke3NuYXAudW5pb25IdWJzQ291bnR9IC8gJHtzbmFwLnRvdGFsSHVic0NvdW50fWA7XG4gICAgZ29UcmFpbnMudGV4dENvbnRlbnQgPSBgJHtzbmFwLnRyYWluc0RlbGl2ZXJlZH1gO1xuXG4gICAgY29uc3QgdHBzOiBzdHJpbmdbXSA9IFtdO1xuICAgIGlmIChzbmFwLnZpY2tzYnVyZ0NhcHR1cmVkKSB0cHMucHVzaCgnVmlja3NidXJnJyk7XG4gICAgaWYgKHNuYXAuYXRsYW50YUNhcHR1cmVkKSB0cHMucHVzaCgnQXRsYW50YScpO1xuICAgIGlmIChzbmFwLnJpY2htb25kQ2FwdHVyZWQpIHRwcy5wdXNoKCdSaWNobW9uZCcpO1xuICAgIGdvVHVybmluZy50ZXh0Q29udGVudCA9IHRwcy5sZW5ndGggPiAwID8gdHBzLmpvaW4oJyAmICcpIDogJ05vbmUnO1xuICAgIGdvU2NvcmUudGV4dENvbnRlbnQgPSBgJHtzbmFwLnNjb3JlfWA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcihzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHNuYXAuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgaXNUaXRsZSA9IHNuYXAuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIGNvbnN0IGlzT3ZlciA9IHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFpc1RpdGxlKTtcbiAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuZ2FtZW92ZXJPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2h1ZC1oaWRkZW4nLCAhaXNPdmVyKTtcblxuICAgIGlmICghaXNQbGF5aW5nKSByZXR1cm47XG5cbiAgICB0aGlzLmh1ZERhdGUudGV4dENvbnRlbnQgPSBzbmFwLmRhdGVMYWJlbDtcbiAgICB0aGlzLmh1ZFNlYXNvbi50ZXh0Q29udGVudCA9XG4gICAgICBzbmFwLnNlYXNvbiA9PT0gJ3dpbnRlcidcbiAgICAgICAgPyAnV0lOVEVSIFx1MDBCNyBTTk9XJ1xuICAgICAgICA6IHNuYXAuc2Vhc29uID09PSAnc3ByaW5nJ1xuICAgICAgICA/ICdTUFJJTkcgXHUwMEI3IEZMT09EUydcbiAgICAgICAgOiBzbmFwLnNlYXNvbiA9PT0gJ3N1bW1lcidcbiAgICAgICAgPyAnU1VNTUVSIFx1MDBCNyBSQUlEUydcbiAgICAgICAgOiAnQVVUVU1OJztcbiAgICB0aGlzLmh1ZFNlYXNvbi5jbGFzc05hbWUgPSBgc2Vhc29uLWJhZGdlIHNlYXNvbi0ke3NuYXAuc2Vhc29ufWA7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAuc3BlZWQgPT09IDApO1xuICAgIHRoaXMuYnRuMXguY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5zcGVlZCA9PT0gMSk7XG4gICAgdGhpcy5idG4yeC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnNwZWVkID09PSAyKTtcblxuICAgIHRoaXMuaHVkUmFpbC50ZXh0Q29udGVudCA9IGAkeyhzbmFwLnVuaW9uUmFpbE1pbGVzIC8gMTAwMCkudG9GaXhlZCgxKX1rIHZzICR7KHNuYXAuY3NhUmFpbE1pbGVzIC8gMTAwMCkudG9GaXhlZCgxKX1rIG1pYDtcbiAgICB0aGlzLmh1ZENvYWwudGV4dENvbnRlbnQgPSBzbmFwLmNvYWxTaG9ydGFnZSA/ICdTSE9SVEFHRSEnIDogYCR7c25hcC5jb2FsfSAvIDEwMGA7XG4gICAgdGhpcy5odWRDb2FsLmNsYXNzTmFtZSA9IGBtZXRyaWMtdmFsdWUgJHtzbmFwLmNvYWxTaG9ydGFnZSB8fCBzbmFwLmNvYWwgPCAyMiA/ICd3YXJuJyA6ICdnb29kJ31gO1xuXG4gICAgdGhpcy5odWRCbG9ja2FkZS50ZXh0Q29udGVudCA9IGAke3NuYXAuYmxvY2thZGVQZXJjZW50fSUgKCR7c25hcC5hY3RpdmVCbG9ja2FkZXN9LzMpYDtcbiAgICB0aGlzLmh1ZENzYVJhdGUudGV4dENvbnRlbnQgPSBgJHtzbmFwLmNzYVJlaW5mb3JjZVJhdGV9JWA7XG4gICAgdGhpcy5odWRDc2FSYXRlLmNsYXNzTmFtZSA9IGBtZXRyaWMtdmFsdWUgJHtzbmFwLmNzYVJlaW5mb3JjZVJhdGUgPD0gNTAgPyAnZ29vZCcgOiAnY3NhJ31gO1xuICAgIHRoaXMuaHVkSHVicy50ZXh0Q29udGVudCA9IGAke3NuYXAudW5pb25IdWJzQ291bnR9IC8gJHtzbmFwLnRvdGFsSHVic0NvdW50fWA7XG5cbiAgICAvLyBDb29sZG93biBiYXJzIG9uIHRlbGVncmFwaCBidXR0b25zXG4gICAgKFsnYm9vc3RfcmVhZGluZXNzJywgJ3ByaW9yaXR5X2NvYWwnLCAnY29vcmRpbmF0ZV9vZmZlbnNpdmUnXSBhcyBEaXNwYXRjaFR5cGVbXSkuZm9yRWFjaCgodHlwZSkgPT4ge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcjxIVE1MQnV0dG9uRWxlbWVudD4oYC50Zy1idG5bZGF0YS1kaXNwYXRjaD1cIiR7dHlwZX1cIl1gKTtcbiAgICAgIGNvbnN0IGJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBjZC0ke3R5cGV9YCk7XG4gICAgICBjb25zdCBjZCA9IHRoaXMuc2ltLmNvb2xkb3duc1t0eXBlXTtcbiAgICAgIGNvbnN0IG1heENkID0gdGhpcy5zaW0ubWF4Q29vbGRvd25zW3R5cGVdO1xuICAgICAgaWYgKGJ0bikgYnRuLmRpc2FibGVkID0gY2QgPiAwO1xuICAgICAgaWYgKGJhcikgYmFyLnN0eWxlLndpZHRoID0gYCR7KGNkIC8gbWF4Q2QpICogMTAwfSVgO1xuICAgIH0pO1xuXG4gICAgLy8gQ29udGV4dCBoaW50ICYgc2VsZWN0ZWQgaHViIGNhcmRcbiAgICBjb25zdCBpc0NvYXJzZSA9IHdpbmRvdy5tYXRjaE1lZGlhPy4oJyhwb2ludGVyOiBjb2Fyc2UpJykubWF0Y2hlcztcbiAgICBjb25zdCB2ZXJiID0gaXNDb2Fyc2UgPyAnVGFwJyA6ICdDbGljayc7XG5cbiAgICBpZiAoc25hcC5zYWJvdGFnZWRFZGdlcyA+IDApIHtcbiAgICAgIHRoaXMuaGludExpbmUudGV4dENvbnRlbnQgPSBgJHt2ZXJifSBicm9rZW4gcmVkIHJhaWxzIHRvIGRpc3BhdGNoIGEgUmVwYWlyIENyZXchYDtcbiAgICB9IGVsc2UgaWYgKHNuYXAuc2VsZWN0ZWRIdWIpIHtcbiAgICAgIGNvbnN0IGh1YiA9IHRoaXMuc2ltLmh1YnMuZ2V0KHNuYXAuc2VsZWN0ZWRIdWIpO1xuICAgICAgaWYgKGh1Yikge1xuICAgICAgICB0aGlzLmNvbnRleHRDYXJkLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICAgICAgdGhpcy5jdHhOYW1lLnRleHRDb250ZW50ID0gYCR7aHViLm5hbWV9ICgke2h1Yi5mYWN0aW9uID09PSAndW5pb24nID8gJ1VuaW9uJyA6ICdDU0EnfSlgO1xuICAgICAgICB0aGlzLmN0eERldGFpbC50ZXh0Q29udGVudCA9IGAke2h1Yi5yb2xlTGFiZWx9IFx1MDBCNyAke2h1Yi5mYWN0aW9uID09PSAndW5pb24nID8gJ1JlYWRpbmVzcycgOiAnR2Fycmlzb24nfSAke01hdGgucm91bmQoaHViLnN1cHBseSl9JWA7XG4gICAgICAgIGlmIChodWIuaXNQb3J0ICYmIGh1Yi5mYWN0aW9uID09PSAnY29uZmVkZXJhdGUnKSB7XG4gICAgICAgICAgdGhpcy5jdHhBY3Rpb25CdG4uc3R5bGUuZGlzcGxheSA9ICdpbmxpbmUtYmxvY2snO1xuICAgICAgICAgIHRoaXMuY3R4QWN0aW9uQnRuLnRleHRDb250ZW50ID0gaHViLmJsb2NrYWRlZCA/ICdSRUNBTEwgU0hJUCcgOiAnQkxPQ0tBREUgUE9SVCc7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5jdHhBY3Rpb25CdG4uc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmhpbnRMaW5lLnRleHRDb250ZW50ID1cbiAgICAgICAgICBodWIuZmFjdGlvbiA9PT0gJ3VuaW9uJ1xuICAgICAgICAgICAgPyBgJHt2ZXJifSBhbnkgY29ubmVjdGVkIGh1YiB0byBkaXNwYXRjaCBhIHN1cHBseSB0cmFpbiBmcm9tICR7aHViLm5hbWV9YFxuICAgICAgICAgICAgOiBgJHt2ZXJifSBhIFVuaW9uIGRlcG90IGZpcnN0LCBvciAke3ZlcmJ9ICR7aHViLm5hbWV9IHRvIGF1dG8tcm91dGUgYW4gb2ZmZW5zaXZlYDtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jb250ZXh0Q2FyZC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLmhpbnRMaW5lLnRleHRDb250ZW50ID0gYCR7dmVyYn0gYSBVbmlvbiBodWIsIHRoZW4gYSB0YXJnZXQgaHViIHRvIHJvdXRlIGEgdHJhaW5gO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFRO0FBRTNELGVBQU87QUFBQSxNQUNUO0FBU0EsZUFBUyxXQUFXLFNBQVMsS0FBSztBQUNoQyxZQUFJLEVBQUUsUUFBUSxpQkFBaUIsRUFBRyxTQUFRLFVBQVUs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OztBQ0RSLE1BQU0sa0JBQW1DO0FBQUEsSUFDOUM7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGdCQUFnQjtBQUFBLE1BQ2hCLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxJQUNqQjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGdCQUFnQjtBQUFBLE1BQ2hCLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxJQUNqQjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGdCQUFnQjtBQUFBLE1BQ2hCLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLFdBQVc7QUFBQSxNQUNYLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxJQUNqQjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGdCQUFnQjtBQUFBLE1BQ2hCLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxJQUNqQjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGdCQUFnQjtBQUFBLE1BQ2hCLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxJQUNqQjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGdCQUFnQjtBQUFBLE1BQ2hCLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxJQUNqQjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGdCQUFnQjtBQUFBLE1BQ2hCLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLFdBQVc7QUFBQSxNQUNYLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxJQUNqQjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGdCQUFnQjtBQUFBLE1BQ2hCLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxJQUNqQjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGdCQUFnQjtBQUFBLE1BQ2hCLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLFFBQVE7QUFBQSxNQUNSLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxJQUNqQjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGdCQUFnQjtBQUFBLE1BQ2hCLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLFFBQVE7QUFBQSxNQUNSLGdCQUFnQixFQUFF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dkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxJQUFLO0FBQUEsUUFDdEIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsTUFDekI7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLFFBQ04sRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDdkIsRUFBRSxJQUFJLE1BQU0sSUFBSSxNQUFNO0FBQUEsUUFDdEIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxLQUFLO0FBQUEsUUFDdEIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsTUFDekI7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLFFBQ04sRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDdkIsRUFBRSxJQUFJLE1BQU0sSUFBSSxNQUFNO0FBQUEsUUFDdEIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsTUFDekI7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLFFBQ04sRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsTUFDekI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVPLE1BQU0sb0JBQXVDO0FBQUEsSUFDbEQ7QUFBQSxNQUNFLFlBQVk7QUFBQSxNQUNaLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsWUFBWTtBQUFBLE1BQ1osT0FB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T0FBTztBQUFBLFFBQ2QsUUFBUSxPQUFPO0FBQUEsTUFDakI7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLFdBQVc7QUFBQSxRQUNYLGNBQWM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsT0FBTyxDQUFDLFFBQVE7QUFBQSxJQUNsQixDQUFDO0FBR0QsU0FBSyxRQUFRLGlCQUFpQixvQkFBb0IsQ0FBQyxNQUFNO0FBQ3ZELFFBQUUsZUFBZTtBQUFBLElBQ25CLENBQUM7QUFHRCxRQUFJLGNBQWMsS0FBSztBQUFBLE1BQ3JCLGVBQWU7QUFBQSxNQUNmLFdBQVc7QUFBQSxNQUNYLGNBQWMsTUFBTTtBQUNsQix5QkFBaUI7QUFDakIsZUFBTyxNQUFNLFdBQVc7QUFBQSxNQUMxQjtBQUFBLElBQ0YsQ0FBQztBQUdELFdBQU8saUJBQWlCLGVBQWUsa0JBQWtCLEVBQUUsTUFBTSxLQUFLLENBQUM7QUFHdkUsV0FBTyxPQUFPO0FBQUEsTUFDWixJQUFJLFFBQVE7QUFDVixlQUFPLElBQUksWUFBWTtBQUFBLE1BQ3pCO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxHQUFHLENBQUM7QUFDbEQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGNBQUksS0FBSyxFQUFFO0FBQUEsUUFDYjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFNBQVMsQ0FBQztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxTQUFTLENBQUM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsWUFBWTtBQUNWLHlCQUFpQjtBQUNqQixZQUFJLFVBQVU7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsVUFBVTtBQUNSLFlBQUksTUFBTSxJQUFJO0FBQUEsTUFDaEI7QUFBQSxNQUNBLFVBQVUsSUFBa0I7QUFDMUIsWUFBSSxVQUFVLEVBQUU7QUFBQSxNQUNsQjtBQUFBLE1BQ0EsY0FBYyxNQUFhLElBQVc7QUFDcEMsZUFBTyxJQUFJLGNBQWMsTUFBTSxFQUFFO0FBQUEsTUFDbkM7QUFBQSxNQUNBLGNBQWMsTUFBb0I7QUFDaEMsZUFBTyxJQUFJLGNBQWMsSUFBSTtBQUFBLE1BQy9CO0FBQUEsTUFDQSxlQUFlLFFBQWU7QUFDNUIsZUFBTyxJQUFJLGVBQWUsTUFBTTtBQUFBLE1BQ2xDO0FBQUEsTUFDQSxXQUFXLFFBQWdCO0FBQ3pCLGVBQU8sSUFBSSxXQUFXLE1BQU07QUFBQSxNQUM5QjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgImhhIiwgImhiIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
