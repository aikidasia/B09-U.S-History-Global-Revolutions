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

  // ../tmp/pf-build-phaser-shim-7but4p/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-7but4p/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio.ts
  var AudioController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.72,
        muteStorageKey: "clear_skies_1970_muted",
        defaultSfxMinGapMs: 50
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_1970.mp3",
        stamp: "assets/audio/sfx_stamp.wav",
        fine: "assets/audio/sfx_fine.wav",
        alarm: "assets/audio/sfx_alarm.wav",
        splash: "assets/audio/sfx_splash.wav",
        shutdown: "assets/audio/sfx_shutdown.wav",
        click: "assets/audio/sfx_click.wav",
        victory: "assets/audio/sfx_victory.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    play(key, rate = 1) {
      this.audio.playSfx(key, { rate, jitter: 0.04 });
    }
    toggleMute() {
      return this.audio.toggleMute();
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/data/watershed.ts
  var MAP_WIDTH = 2048;
  var MAP_HEIGHT = 1024;
  var TOTAL_QUARTERS = 24;
  var QUARTER_DURATION_SEC = 8;
  var TARGET_AIR = 80;
  var TARGET_WATER = 80;
  var EMPLOYMENT_FLOOR = 40;
  var COSTS = {
    catalytic: 160,
    wastewater: 200,
    ddt: 140,
    retrofit: 220,
    fineRevenue: 140,
    containCrisis: 120
  };
  var INITIAL_NODES = [
    // 3 Polluting Industrial Factories placed on the concrete riverside pads
    {
      id: "fac_north",
      name: "North Bend Steelworks",
      type: "factory",
      nx: 0.34,
      ny: 0.17,
      description: "Heavy blast furnaces emitting sulfur smog and slag runoff.",
      airImpact: 17,
      waterImpact: 14,
      jobsWeight: 22
    },
    {
      id: "fac_refinery",
      name: "Valley Petro-Refinery",
      type: "factory",
      nx: 0.24,
      ny: 0.33,
      description: "Crude oil cracker releasing thick haze and chemical effluent.",
      airImpact: 18,
      waterImpact: 16,
      jobsWeight: 24
    },
    {
      id: "fac_chem",
      name: "Riverfront Chemical Mill",
      type: "factory",
      nx: 0.17,
      ny: 0.62,
      description: "Solvent plant discharging untreated dyes into the main channel.",
      airImpact: 14,
      waterImpact: 17,
      jobsWeight: 20
    },
    // 2 Highway Traffic Corridors (Catalytic Converters / Unleaded Gas)
    {
      id: "hwy_interchange",
      name: "Central Cloverleaf Hwy",
      type: "highway",
      nx: 0.61,
      ny: 0.42,
      description: "Dense commuter interchange choking the valley with leaded exhaust.",
      airImpact: 18,
      waterImpact: 0,
      jobsWeight: 0
    },
    {
      id: "hwy_bridge",
      name: "South Bridge Corridor",
      type: "highway",
      nx: 0.49,
      ny: 0.7,
      description: "Freight highway crossing the river with heavy leaded gasoline fumes.",
      airImpact: 15,
      waterImpact: 0,
      jobsWeight: 0
    },
    // 2 Farmland Zones (DDT / Pesticide Ban)
    {
      id: "farm_north",
      name: "East Ridge Orchards",
      type: "farmland",
      nx: 0.77,
      ny: 0.24,
      description: "Crop dusters spraying DDT that washes into valley tributaries.",
      airImpact: 0,
      waterImpact: 16,
      jobsWeight: 8
    },
    {
      id: "farm_south",
      name: "Estuary Terrace Farms",
      type: "farmland",
      nx: 0.84,
      ny: 0.5,
      description: "Intensive fields leaking persistent pesticides into the bay.",
      airImpact: 0,
      waterImpact: 16,
      jobsWeight: 8
    },
    // 2 Riverside Wastewater Treatment Pads
    {
      id: "pad_south",
      name: "Lower Bend Treatment Pad",
      type: "treatment_pad",
      nx: 0.31,
      ny: 0.79,
      description: "Open municipal riverside pad ready for a Wastewater Treatment Plant.",
      airImpact: 0,
      waterImpact: 0,
      jobsWeight: 0
    },
    {
      id: "pad_mid",
      name: "Upper Basin Treatment Pad",
      type: "treatment_pad",
      nx: 0.48,
      ny: 0.28,
      description: "Mid-river municipal pad ideal for filtering upstream discharge.",
      airImpact: 0,
      waterImpact: 0,
      jobsWeight: 0
    },
    // 2 Town Districts (Visual anchors showing community vitality)
    {
      id: "town_central",
      name: "Clearview Downtown",
      type: "town",
      nx: 0.46,
      ny: 0.47,
      description: "Metropolitan civic center monitoring smog levels and factory jobs.",
      airImpact: 0,
      waterImpact: 0,
      jobsWeight: 0
    },
    {
      id: "town_harbor",
      name: "Estuary Harbor District",
      type: "town",
      nx: 0.56,
      ny: 0.8,
      description: "Waterfront community hoping for clean water and returning trout.",
      airImpact: 0,
      waterImpact: 0,
      jobsWeight: 0
    }
  ];
  var CRISIS_SITES = [
    { id: "pipe_upper", name: "Upper Bend Trunk Pipeline", nx: 0.36, ny: 0.34 },
    { id: "pipe_mid", name: "Mid-River Crossing Pipe", nx: 0.3, ny: 0.54 },
    { id: "pipe_estuary", name: "Estuary Outfall Pipeline", nx: 0.67, ny: 0.67 }
  ];
  var RIVER_WAYPOINTS = [
    { nx: 0.2, ny: 0.09, width: 42 },
    { nx: 0.25, ny: 0.17, width: 48 },
    { nx: 0.36, ny: 0.24, width: 58 },
    { nx: 0.35, ny: 0.33, width: 62 },
    { nx: 0.27, ny: 0.42, width: 64 },
    { nx: 0.27, ny: 0.51, width: 70 },
    { nx: 0.36, ny: 0.57, width: 74 },
    { nx: 0.49, ny: 0.59, width: 76 },
    { nx: 0.62, ny: 0.63, width: 82 },
    { nx: 0.72, ny: 0.72, width: 96 },
    { nx: 0.85, ny: 0.77, width: 120 },
    { nx: 0.76, ny: 0.89, width: 115 }
  ];
  function formatQuarter(quarterIndex) {
    const clamped = Math.max(0, Math.min(TOTAL_QUARTERS - 1, quarterIndex));
    const year = 1970 + Math.floor(clamped / 4);
    const q = clamped % 4 + 1;
    return `Q${q} ${year}`;
  }

  // src/scenes/WatershedScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var WatershedScene = class extends import_phaser.default.Scene {
    sim;
    onNodeClick;
    onCrisisClick;
    onHoverNode;
    bgImage;
    murkyRiverGfx;
    rippleGfx;
    smogOverlay;
    nodeVisuals = /* @__PURE__ */ new Map();
    crisisContainer;
    crisisHalo;
    smogPuffs = [];
    fishPool = [];
    fishSpawnTimer = 0;
    smokeSpawnTimer = 0;
    animTime = 0;
    resizeHandler;
    simListeners = [];
    constructor(deps) {
      super({ key: "WatershedScene" });
      this.sim = deps.sim;
      this.onNodeClick = deps.onNodeClick;
      this.onCrisisClick = deps.onCrisisClick;
      this.onHoverNode = deps.onHoverNode;
    }
    init() {
      this.nodeVisuals.clear();
      this.smogPuffs = [];
      this.fishPool = [];
      this.fishSpawnTimer = 0;
      this.smokeSpawnTimer = 0;
      this.animTime = 0;
    }
    preload() {
      this.load.image("watershed_bg", "assets/backgrounds/watershed_clean.png");
      this.load.image("factory", "assets/sprites/factory.png");
      this.load.image("treatment_plant", "assets/sprites/treatment_plant.png");
      this.load.image("highway_node", "assets/sprites/highway_node.png");
      this.load.image("farmland_node", "assets/sprites/farmland_node.png");
      this.load.image("town_node", "assets/sprites/town_node.png");
      this.load.image("river_fish", "assets/sprites/river_fish.png");
      this.load.image("pipeline_rupture", "assets/sprites/pipeline_rupture.png");
    }
    create() {
      this.cameras.main.setBackgroundColor("#23332b");
      this.bgImage = this.add.image(MAP_WIDTH / 2, MAP_HEIGHT / 2, "watershed_bg");
      this.bgImage.setDepth(0);
      this.murkyRiverGfx = this.add.graphics();
      this.murkyRiverGfx.setDepth(2);
      this.rippleGfx = this.add.graphics();
      this.rippleGfx.setDepth(3);
      for (const node of this.sim.state.nodes) {
        this.createNodeVisual(node);
      }
      this.createCrisisVisual();
      this.smogOverlay = this.add.rectangle(
        MAP_WIDTH / 2,
        MAP_HEIGHT / 2,
        MAP_WIDTH,
        MAP_HEIGHT,
        13073192,
        0.34
      );
      this.smogOverlay.setDepth(40);
      const onState = () => this.syncFromState();
      const onFeedback = (ev) => this.spawnFloatingText(ev);
      this.sim.on("stateChanged", onState);
      this.sim.on("feedback", onFeedback);
      this.simListeners.push(
        () => this.sim.off("stateChanged", onState),
        () => this.sim.off("feedback", onFeedback)
      );
      this.fitCamera(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.fitCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
        for (const unsub of this.simListeners) unsub();
        this.simListeners = [];
      });
      this.syncFromState();
      this.game.events.emit("watershedReady");
    }
    fitCamera(viewW, viewH) {
      const cam = this.cameras.main;
      if (!cam || viewW <= 0 || viewH <= 0) return;
      const topReserve = viewH < 450 ? 48 : 66;
      const bottomReserve = viewH < 450 ? 60 : 88;
      const availH = Math.max(160, viewH - topReserve - bottomReserve);
      const zoomX = viewW / MAP_WIDTH;
      const zoomY = availH / MAP_HEIGHT;
      const zoom = Math.min(zoomX, zoomY);
      cam.setZoom(zoom);
      const verticalOffsetWorld = (bottomReserve - topReserve) / (2 * zoom);
      cam.centerOn(MAP_WIDTH / 2, MAP_HEIGHT / 2 + verticalOffsetWorld);
    }
    getSpriteKeyForNode(node) {
      if (node.type === "factory") return "factory";
      if (node.type === "highway") return "highway_node";
      if (node.type === "farmland") return "farmland_node";
      if (node.type === "treatment_pad") return "treatment_plant";
      return "town_node";
    }
    createNodeVisual(node) {
      const x = node.nx * MAP_WIDTH;
      const y = node.ny * MAP_HEIGHT;
      const container = this.add.container(x, y);
      container.setDepth(10 + Math.round(node.ny * 10));
      const halo = this.add.circle(0, 12, 86, 15119420, 0);
      halo.setStrokeStyle(5, 1911332, 0);
      container.add(halo);
      const key = this.getSpriteKeyForNode(node);
      const baseScale = node.type === "factory" ? 0.78 : node.type === "town" ? 0.84 : node.type === "farmland" ? 0.76 : node.type === "highway" ? 0.72 : 0.7;
      const sprite = this.add.image(0, 0, key);
      sprite.setScale(baseScale);
      container.add(sprite);
      const badgeBg = this.add.rectangle(0, 74, 152, 26, 16183264, 0.95);
      badgeBg.setStrokeStyle(2.5, 1911332, 1);
      const badgeText = this.add.text(0, 74, node.name.split(" ")[0].toUpperCase(), {
        fontFamily: "PosterMono, monospace",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#1d2a24"
      }).setOrigin(0.5);
      container.add([badgeBg, badgeText]);
      const alertGroup = this.add.container(0, -96);
      const alertBg = this.add.rectangle(0, 0, 134, 30, 13126449, 1);
      alertBg.setStrokeStyle(3, 1911332, 1);
      const alertTxt = this.add.text(0, 0, "! VIOLATION !", {
        fontFamily: "PosterDisplay, sans-serif",
        fontSize: "16px",
        color: "#f6efe0"
      }).setOrigin(0.5);
      alertGroup.add([alertBg, alertTxt]);
      alertGroup.setVisible(false);
      container.add(alertGroup);
      const hitZone = this.add.zone(0, 0, 175, 165).setInteractive({ useHandCursor: true });
      container.add(hitZone);
      hitZone.on("pointerover", (pointer) => {
        const current = this.sim.getNode(node.id);
        if (!current) return;
        sprite.setScale(baseScale * 1.07);
        this.onHoverNode(current, pointer.x, pointer.y);
      });
      hitZone.on("pointermove", (pointer) => {
        const current = this.sim.getNode(node.id);
        if (current) this.onHoverNode(current, pointer.x, pointer.y);
      });
      hitZone.on("pointerout", () => {
        sprite.setScale(baseScale);
        this.onHoverNode(null, 0, 0);
      });
      hitZone.on("pointerdown", () => {
        const current = this.sim.getNode(node.id);
        if (current) this.onNodeClick(current);
      });
      this.nodeVisuals.set(node.id, {
        nodeId: node.id,
        container,
        sprite,
        halo,
        badgeBg,
        badgeText,
        alertGroup,
        baseScale
      });
    }
    createCrisisVisual() {
      this.crisisContainer = this.add.container(0, 0);
      this.crisisContainer.setDepth(35);
      this.crisisContainer.setVisible(false);
      this.crisisHalo = this.add.circle(0, 0, 88, 13126449, 0.35);
      this.crisisHalo.setStrokeStyle(5, 15119420, 1);
      const pipeSprite = this.add.image(0, 0, "pipeline_rupture").setScale(0.68);
      const tagBg = this.add.rectangle(0, -82, 164, 32, 12071463, 1);
      tagBg.setStrokeStyle(3, 1911332, 1);
      const tagTxt = this.add.text(0, -82, "RUPTURE! CLICK", {
        fontFamily: "PosterDisplay, sans-serif",
        fontSize: "17px",
        color: "#f6efe0"
      }).setOrigin(0.5);
      const hitZone = this.add.zone(0, 0, 180, 180).setInteractive({ useHandCursor: true });
      hitZone.on("pointerdown", () => this.onCrisisClick());
      this.crisisContainer.add([this.crisisHalo, pipeSprite, tagBg, tagTxt, hitZone]);
    }
    isNodeEligibleForTool(node, tool) {
      if (!tool) return false;
      if (tool === "catalytic") return node.type === "highway" && node.level < node.maxLevel;
      if (tool === "wastewater") return node.type === "treatment_pad" && node.level < node.maxLevel;
      if (tool === "ddt") return node.type === "farmland" && node.level < node.maxLevel;
      return false;
    }
    syncFromState() {
      const st = this.sim.state;
      for (const node of st.nodes) {
        const vis = this.nodeVisuals.get(node.id);
        if (!vis) continue;
        const eligible = this.isNodeEligibleForTool(node, st.selectedTool);
        if (node.type === "treatment_pad") {
          if (node.level === 0) {
            vis.sprite.setAlpha(0.45);
            vis.sprite.setTint(14272419);
            vis.badgeText.setText("BUILD PAD");
            vis.badgeBg.setFillStyle(15391936, 0.96);
          } else {
            vis.sprite.setAlpha(1);
            vis.sprite.clearTint();
            vis.badgeText.setText("TREATMENT ON");
            vis.badgeBg.setFillStyle(13363927, 0.96);
          }
        } else if (node.type === "factory") {
          vis.alertGroup.setVisible(node.factoryStatus === "violating");
          if (node.factoryStatus === "shutdown") {
            vis.sprite.setTint(8160640);
            vis.sprite.setAlpha(0.75);
            vis.badgeText.setText("SHUT DOWN");
            vis.badgeBg.setFillStyle(14014678, 0.95);
          } else if (node.factoryStatus === "clean") {
            vis.sprite.clearTint();
            vis.sprite.setAlpha(1);
            vis.badgeText.setText("CLEAN TECH");
            vis.badgeBg.setFillStyle(13363927, 0.96);
          } else if (node.factoryStatus === "retrofitting") {
            vis.sprite.setTint(15267305);
            vis.sprite.setAlpha(1);
            vis.badgeText.setText(`RETROFIT (${node.statusTimerQuarters}Q)`);
            vis.badgeBg.setFillStyle(16310694, 0.96);
          } else if (node.factoryStatus === "fined") {
            vis.sprite.clearTint();
            vis.sprite.setAlpha(1);
            vis.badgeText.setText(`FINED (${node.statusTimerQuarters}Q)`);
            vis.badgeBg.setFillStyle(16310694, 0.96);
          } else if (node.factoryStatus === "violating") {
            vis.sprite.setTint(16763326);
            vis.sprite.setAlpha(1);
            vis.badgeText.setText("VIOLATING!");
            vis.badgeBg.setFillStyle(16172220, 0.98);
          } else {
            vis.sprite.clearTint();
            vis.sprite.setAlpha(1);
            vis.badgeText.setText(node.name.split(" ")[0].toUpperCase());
            vis.badgeBg.setFillStyle(16183264, 0.95);
          }
        } else if (node.type === "highway") {
          if (node.level === 0) {
            vis.badgeText.setText("LEADED HWY");
            vis.badgeBg.setFillStyle(16310694, 0.95);
          } else if (node.level === 1) {
            vis.badgeText.setText("UNLEADED I");
            vis.badgeBg.setFillStyle(13888242, 0.96);
          } else {
            vis.badgeText.setText("CATALYTIC II");
            vis.badgeBg.setFillStyle(13363927, 0.96);
          }
        } else if (node.type === "farmland") {
          if (node.level === 0) {
            vis.badgeText.setText("DDT RUNOFF");
            vis.badgeBg.setFillStyle(16310694, 0.95);
          } else {
            vis.badgeText.setText("DDT BANNED");
            vis.badgeBg.setFillStyle(13363927, 0.96);
          }
        } else if (node.type === "town") {
          vis.badgeText.setText(node.id === "town_central" ? "CLEARVIEW" : "HARBOR TOWN");
          vis.badgeBg.setFillStyle(16183264, 0.92);
        }
        if (eligible) {
          vis.halo.setFillStyle(15119420, 0.36);
          vis.halo.setStrokeStyle(5, 3046747, 1);
        } else if (node.type === "factory" && node.factoryStatus === "violating") {
          vis.halo.setFillStyle(13126449, 0.3);
          vis.halo.setStrokeStyle(5, 13126449, 1);
        } else if (node.type === "treatment_pad" && node.level === 0) {
          vis.halo.setFillStyle(2390944, 0.14);
          vis.halo.setStrokeStyle(3, 2390944, 0.75);
        } else {
          vis.halo.setFillStyle(15119420, 0);
          vis.halo.setStrokeStyle(0, 1911332, 0);
        }
      }
      if (st.activeCrisis) {
        this.crisisContainer.setVisible(true);
        this.crisisContainer.setPosition(
          st.activeCrisis.site.nx * MAP_WIDTH,
          st.activeCrisis.site.ny * MAP_HEIGHT
        );
      } else {
        this.crisisContainer.setVisible(false);
      }
      const smogFactor = import_phaser.default.Math.Clamp((86 - st.airQuality) / 68, 0, 1);
      this.smogOverlay.setAlpha(smogFactor * 0.36);
      this.drawMurkyRiver(st.riverClarity, Boolean(st.activeCrisis));
    }
    drawMurkyRiver(clarity, hasCrisis) {
      this.murkyRiverGfx.clear();
      const murkiness = import_phaser.default.Math.Clamp((84 - clarity) / 68, 0, 1);
      const alpha = Math.min(0.32, murkiness * 0.24 + (hasCrisis ? 0.09 : 0));
      if (alpha <= 0.015) return;
      const color = hasCrisis ? 6046243 : 7039532;
      this.murkyRiverGfx.fillStyle(color, alpha);
      for (let i = 0; i < RIVER_WAYPOINTS.length - 1; i++) {
        const a = RIVER_WAYPOINTS[i];
        const b = RIVER_WAYPOINTS[i + 1];
        const steps = 6;
        for (let s = 0; s < steps; s++) {
          const t = s / steps;
          const x = import_phaser.default.Math.Linear(a.nx, b.nx, t) * MAP_WIDTH;
          const y = import_phaser.default.Math.Linear(a.ny, b.ny, t) * MAP_HEIGHT;
          const r = import_phaser.default.Math.Linear(a.width, b.width, t) * 0.42;
          this.murkyRiverGfx.fillCircle(x, y, r);
        }
      }
    }
    spawnFloatingText(ev) {
      const x = ev.nx * MAP_WIDTH;
      const y = ev.ny * MAP_HEIGHT - 55;
      const txt = this.add.text(x, y, ev.text, {
        fontFamily: "PosterDisplay, sans-serif",
        fontSize: "26px",
        color: "#f6efe0",
        stroke: "#1d2a24",
        strokeThickness: 6,
        backgroundColor: ev.color,
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5).setDepth(50);
      this.tweens.add({
        targets: txt,
        y: y - 56,
        alpha: 0,
        duration: 1450,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(0.1, delta / 1e3);
      this.animTime += dt;
      this.sim.step(dt);
      const st = this.sim.state;
      for (const node of st.nodes) {
        const vis = this.nodeVisuals.get(node.id);
        if (!vis) continue;
        if (node.type === "factory" && node.factoryStatus === "violating") {
          vis.alertGroup.y = -98 + Math.sin(this.animTime * 7) * 6;
        }
        if (this.isNodeEligibleForTool(node, st.selectedTool)) {
          const pulse = 1 + Math.sin(this.animTime * 6) * 0.06;
          vis.halo.setScale(pulse);
        } else {
          vis.halo.setScale(1);
        }
      }
      if (st.activeCrisis) {
        const pulse = 1 + Math.sin(this.animTime * 8) * 0.14;
        this.crisisHalo.setScale(pulse);
      }
      this.rippleGfx.clear();
      if (st.riverClarity > 42) {
        const sparkleAlpha = import_phaser.default.Math.Clamp((st.riverClarity - 42) / 48, 0, 0.7);
        this.rippleGfx.lineStyle(3, 15268095, sparkleAlpha);
        for (let i = 1; i < RIVER_WAYPOINTS.length - 1; i += 2) {
          const wp = RIVER_WAYPOINTS[i];
          const rx = wp.nx * MAP_WIDTH + Math.sin(this.animTime * 2 + i) * 14;
          const ry = wp.ny * MAP_HEIGHT + Math.cos(this.animTime * 1.5 + i) * 6;
          this.rippleGfx.beginPath();
          this.rippleGfx.moveTo(rx - 14, ry);
          this.rippleGfx.lineTo(rx + 14, ry);
          this.rippleGfx.strokePath();
        }
      }
      this.smokeSpawnTimer += dt;
      if (this.smokeSpawnTimer >= 0.34 && this.smogPuffs.length < 36) {
        this.smokeSpawnTimer = 0;
        for (const node of st.nodes) {
          if (node.type === "factory" && node.factoryStatus !== "shutdown") {
            const isClean = node.factoryStatus === "clean";
            if (isClean && Math.random() > 0.35) continue;
            this.spawnSmokePuff(
              node.nx * MAP_WIDTH - 24 + (Math.random() - 0.5) * 18,
              node.ny * MAP_HEIGHT - 64,
              isClean
            );
          } else if (node.type === "highway" && node.level < 2 && Math.random() < 0.45) {
            this.spawnSmokePuff(
              node.nx * MAP_WIDTH + (Math.random() - 0.5) * 32,
              node.ny * MAP_HEIGHT - 16,
              false
            );
          }
        }
        if (st.activeCrisis) {
          this.spawnSmokePuff(
            st.activeCrisis.site.nx * MAP_WIDTH,
            st.activeCrisis.site.ny * MAP_HEIGHT + 12,
            false,
            4861717
          );
        }
      }
      for (let i = this.smogPuffs.length - 1; i >= 0; i--) {
        const p = this.smogPuffs[i];
        p.age += dt;
        if (p.age >= p.life) {
          p.gfx.destroy();
          this.smogPuffs.splice(i, 1);
          continue;
        }
        const t = p.age / p.life;
        p.gfx.x = p.originX + p.vx * p.age;
        p.gfx.y = p.originY + p.vy * p.age;
        p.gfx.setScale(0.7 + t * 1.6);
        p.gfx.setAlpha((1 - t) * (p.isSteam ? 0.38 : 0.56));
      }
      if (st.riverClarity >= 50 && !st.activeCrisis) {
        this.fishSpawnTimer += dt;
        const interval = import_phaser.default.Math.Linear(3.2, 0.9, import_phaser.default.Math.Clamp((st.riverClarity - 50) / 40, 0, 1));
        if (this.fishSpawnTimer >= interval && this.fishPool.length < 4) {
          this.fishSpawnTimer = 0;
          this.spawnLeapingFish();
        }
      }
      for (let i = this.fishPool.length - 1; i >= 0; i--) {
        const f = this.fishPool[i];
        f.age += dt;
        if (f.age >= f.duration) {
          f.sprite.destroy();
          this.fishPool.splice(i, 1);
          continue;
        }
        const t = f.age / f.duration;
        const arc = Math.sin(t * Math.PI);
        f.sprite.x = f.startX + f.dir * (t - 0.5) * 70;
        f.sprite.y = f.startY - arc * 48;
        f.sprite.setRotation(f.dir * ((t - 0.5) * 1.1));
        f.sprite.setAlpha(Math.sin(t * Math.PI));
      }
    }
    spawnSmokePuff(x, y, isSteam, overrideColor) {
      const color = overrideColor ?? (isSteam ? 16183264 : 6048309);
      const gfx = this.add.circle(x, y, 12, color, 0.5);
      gfx.setDepth(28);
      this.smogPuffs.push({
        gfx,
        originX: x,
        originY: y,
        age: 0,
        life: 2.1 + Math.random() * 0.9,
        vx: 18 + Math.random() * 14,
        vy: -(24 + Math.random() * 16),
        isSteam
      });
    }
    spawnLeapingFish() {
      const wp = RIVER_WAYPOINTS[2 + Math.floor(Math.random() * (RIVER_WAYPOINTS.length - 3))];
      const x = wp.nx * MAP_WIDTH + (Math.random() - 0.5) * 30;
      const y = wp.ny * MAP_HEIGHT + (Math.random() - 0.5) * 16;
      const dir = Math.random() < 0.5 ? 1 : -1;
      const sprite = this.add.image(x, y, "river_fish").setScale(0.24).setDepth(25);
      sprite.setFlipX(dir < 0);
      this.fishPool.push({
        sprite,
        startX: x,
        startY: y,
        age: 0,
        duration: 1.05,
        dir
      });
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim/simulation.ts
  var WatershedSim = class extends eventemitter3_default {
    state;
    violationCooldownQuarters = 1;
    triggeredCrises = /* @__PURE__ */ new Set();
    fishMilestoneAnnounced = false;
    airMilestoneAnnounced = false;
    waterMilestoneAnnounced = false;
    constructor() {
      super();
      this.state = this.createInitialState("title", 0);
    }
    async loadBestScore() {
      const saved = await loadState("clear_skies_1970_best", 0);
      if (Number.isFinite(saved) && saved > this.state.bestScore) {
        this.state.bestScore = saved;
        this.emit("stateChanged", this.state);
      }
    }
    createInitialState(screen, bestScore) {
      const nodes = INITIAL_NODES.map((cfg) => ({
        ...cfg,
        factoryStatus: "polluting",
        statusTimerQuarters: 0,
        level: 0,
        maxLevel: cfg.type === "highway" ? 2 : cfg.type === "farmland" || cfg.type === "treatment_pad" ? 1 : 0
      }));
      return {
        screen,
        won: false,
        endReason: "",
        airQuality: 34,
        riverClarity: 30,
        employment: 82,
        budget: 450,
        quarterIndex: 0,
        quarterProgress: 0,
        speed: 1,
        selectedTool: null,
        nodes,
        activeCrisis: null,
        crisesResolved: 0,
        violationsHandled: 0,
        standardsDeployed: 0,
        score: 0,
        bestScore
      };
    }
    startNewTerm() {
      this.violationCooldownQuarters = 1;
      this.triggeredCrises.clear();
      this.fishMilestoneAnnounced = false;
      this.airMilestoneAnnounced = false;
      this.waterMilestoneAnnounced = false;
      this.state = this.createInitialState("playing", this.state.bestScore);
      this.emit("termStarted", this.state);
      this.emit("stateChanged", this.state);
      this.emit("toast", "Welcome, Director! Reach 80% Air & River Clarity by Q4 1975.");
    }
    setSpeed(speed) {
      if (this.state.screen !== "playing") return;
      this.state.speed = speed;
      this.emit("stateChanged", this.state);
    }
    togglePause() {
      if (this.state.screen !== "playing") return;
      this.state.speed = this.state.speed === 0 ? 1 : 0;
      this.emit("stateChanged", this.state);
    }
    selectTool(tool) {
      if (this.state.screen !== "playing") return;
      this.state.selectedTool = this.state.selectedTool === tool ? null : tool;
      this.emit("stateChanged", this.state);
    }
    getNode(id) {
      return this.state.nodes.find((n) => n.id === id);
    }
    /** Compute target Air Quality & River Clarity equilibrium from current map state */
    computeEquilibrium() {
      let airPollution = 0;
      let waterPollution = 0;
      let treatmentBonus = 0;
      for (const node of this.state.nodes) {
        if (node.type === "factory") {
          let factor = 1;
          if (node.factoryStatus === "violating") factor = 1.25;
          else if (node.factoryStatus === "fined") factor = 0.65;
          else if (node.factoryStatus === "retrofitting") factor = 0.6;
          else if (node.factoryStatus === "clean") factor = 0.14;
          else if (node.factoryStatus === "shutdown") factor = 0;
          airPollution += node.airImpact * factor;
          waterPollution += node.waterImpact * factor;
        } else if (node.type === "highway") {
          const factor = node.level === 0 ? 1 : node.level === 1 ? 0.48 : 0.12;
          airPollution += node.airImpact * factor;
        } else if (node.type === "farmland") {
          const factor = node.level === 0 ? 1 : 0.12;
          waterPollution += node.waterImpact * factor;
        } else if (node.type === "treatment_pad" && node.level > 0) {
          treatmentBonus += 18;
        }
      }
      const targetAir = Math.max(8, Math.min(98, 98 - airPollution));
      const effectiveWaterPollution = Math.max(0, waterPollution - treatmentBonus);
      const targetWater = Math.max(8, Math.min(98, 98 - effectiveWaterPollution));
      return { targetAir, targetWater };
    }
    /** Advance simulation by dt real seconds */
    step(dt) {
      if (this.state.screen !== "playing" || this.state.speed === 0 || dt <= 0) return;
      const simDt = dt * this.state.speed;
      this.state.quarterProgress += simDt / QUARTER_DURATION_SEC;
      while (this.state.quarterProgress >= 1 - 1e-6) {
        this.state.quarterProgress = Math.max(0, this.state.quarterProgress - 1);
        this.onQuarterEnd();
        if (this.state.screen !== "playing") return;
      }
      const { targetAir, targetWater } = this.computeEquilibrium();
      const driftRate = 0.28 * simDt;
      this.state.airQuality += (targetAir - this.state.airQuality) * Math.min(1, driftRate);
      this.state.riverClarity += (targetWater - this.state.riverClarity) * Math.min(1, driftRate);
      if (this.state.activeCrisis) {
        this.state.activeCrisis.elapsedSec += simDt;
        this.state.riverClarity = Math.max(5, this.state.riverClarity - 3.4 * simDt);
      }
      if (!this.fishMilestoneAnnounced && this.state.riverClarity >= 55) {
        this.fishMilestoneAnnounced = true;
        this.emit("sfx", "splash");
        this.emit("toast", "River Clarity 55%+ \u2014 Silver trout are returning to the watershed!");
      }
      if (!this.airMilestoneAnnounced && this.state.airQuality >= TARGET_AIR) {
        this.airMilestoneAnnounced = true;
        this.emit("sfx", "splash");
        this.emit("toast", "Clean Air Standard Met (80%+)! Blue skies over Clearview!");
      }
      if (!this.waterMilestoneAnnounced && this.state.riverClarity >= TARGET_WATER) {
        this.waterMilestoneAnnounced = true;
        this.emit("sfx", "splash");
        this.emit("toast", "Clean Water Standard Met (80%+)! Thriving river ecosystem!");
      }
      this.state.score = this.computeScore();
      if (this.state.employment < EMPLOYMENT_FLOOR) {
        this.finishTerm(
          false,
          `Town employment collapsed to ${Math.round(this.state.employment)}% (below the ${EMPLOYMENT_FLOOR}% floor), triggering a regional economic revolt.`
        );
        return;
      }
      this.emit("stateChanged", this.state);
    }
    onQuarterEnd() {
      this.state.quarterIndex += 1;
      const grant = Math.round(95 + this.state.employment / 100 * 45);
      this.state.budget += grant;
      for (const node of this.state.nodes) {
        if (node.type === "factory" && node.statusTimerQuarters > 0) {
          node.statusTimerQuarters -= 1;
          if (node.statusTimerQuarters <= 0) {
            if (node.factoryStatus === "retrofitting") {
              node.factoryStatus = "clean";
              this.emit("sfx", "splash");
              this.emit("toast", `${node.name} retrofit complete! Clean scrubbers online.`);
              this.emit("feedback", {
                text: "CLEAN TECH!",
                color: "#2e7d5b",
                nx: node.nx,
                ny: node.ny
              });
            } else if (node.factoryStatus === "fined") {
              node.factoryStatus = "polluting";
            }
          }
        }
      }
      if (this.state.employment < 86 && this.state.employment >= 50) {
        const activeFactories = this.state.nodes.filter(
          (n) => n.type === "factory" && n.factoryStatus !== "shutdown"
        ).length;
        if (activeFactories >= 2) {
          this.state.employment = Math.min(92, this.state.employment + 1);
        }
      }
      if (this.state.quarterIndex >= TOTAL_QUARTERS) {
        const airOk = this.state.airQuality >= TARGET_AIR;
        const waterOk = this.state.riverClarity >= TARGET_WATER;
        const jobsOk = this.state.employment >= EMPLOYMENT_FLOOR;
        if (airOk && waterOk && jobsOk) {
          this.finishTerm(
            true,
            "You met the 1975 Clean Air & Clean Water Act standards while preserving a thriving local economy!"
          );
        } else {
          const missing = [];
          if (!airOk) missing.push(`Air Quality (${Math.round(this.state.airQuality)}% < ${TARGET_AIR}%)`);
          if (!waterOk) missing.push(`River Clarity (${Math.round(this.state.riverClarity)}% < ${TARGET_WATER}%)`);
          this.finishTerm(
            false,
            `Your 1975 compliance deadline expired before meeting ${missing.join(" and ")}.`
          );
        }
        return;
      }
      this.violationCooldownQuarters -= 1;
      if (this.violationCooldownQuarters <= 0) {
        const candidates = this.state.nodes.filter(
          (n) => n.type === "factory" && n.factoryStatus === "polluting"
        );
        if (candidates.length > 0) {
          const pick = candidates[this.state.quarterIndex % candidates.length];
          pick.factoryStatus = "violating";
          this.violationCooldownQuarters = 3;
          this.emit("sfx", "alarm", 1.15);
          this.emit("toast", `VIOLATION: ${pick.name} exceeded emissions! Click to enforce.`);
          this.emit("feedback", {
            text: "VIOLATION!",
            color: "#c84b31",
            nx: pick.nx,
            ny: pick.ny
          });
        }
      }
      if ((this.state.quarterIndex === 6 || this.state.quarterIndex === 13) && !this.triggeredCrises.has(this.state.quarterIndex)) {
        this.triggeredCrises.add(this.state.quarterIndex);
        this.triggerCrisis(this.state.quarterIndex === 6 ? 0 : 2);
      }
      this.emit("toast", `${formatQuarter(this.state.quarterIndex)} \u2014 Federal EPA Grant: +$${grant}K`);
      this.emit("stateChanged", this.state);
    }
    triggerCrisis(siteIndex) {
      if (this.state.activeCrisis || this.state.screen !== "playing") return;
      const idx = siteIndex !== void 0 ? siteIndex % CRISIS_SITES.length : this.state.crisesResolved % CRISIS_SITES.length;
      const site = CRISIS_SITES[idx];
      this.state.activeCrisis = {
        site,
        elapsedSec: 0,
        severity: 1
      };
      this.emit("sfx", "alarm");
      this.emit("toast", `CRISIS: Aging pipeline ruptured at ${site.name}! Contain immediately!`);
      this.emit("stateChanged", this.state);
    }
    containCrisis() {
      if (!this.state.activeCrisis || this.state.screen !== "playing") return false;
      const site = this.state.activeCrisis.site;
      const cost = COSTS.containCrisis;
      if (this.state.budget >= cost) {
        this.state.budget -= cost;
        this.emit("feedback", {
          text: `CONTAINED! -$${cost}K`,
          color: "#247ba0",
          nx: site.nx,
          ny: site.ny
        });
      } else {
        this.state.budget = 0;
        this.state.employment = Math.max(0, this.state.employment - 4);
        this.emit("feedback", {
          text: "EMERGENCY CONTAINMENT",
          color: "#d98a2b",
          nx: site.nx,
          ny: site.ny
        });
      }
      this.state.activeCrisis = null;
      this.state.crisesResolved += 1;
      this.state.riverClarity = Math.min(98, this.state.riverClarity + 6);
      this.emit("sfx", "splash");
      this.emit("toast", `Containment booms deployed at ${site.name}! Spill sealed.`);
      this.emit("stateChanged", this.state);
      return true;
    }
    /** Deploy Catalytic Mandate, Wastewater Plant, or DDT Ban on a map node */
    deployStandard(nodeId) {
      if (this.state.screen !== "playing") return { ok: false };
      const node = this.getNode(nodeId);
      if (!node) return { ok: false, reason: "Invalid node." };
      if (node.type === "highway") {
        if (node.level >= node.maxLevel) return { ok: false, reason: "Already at Phase II Catalytic Standard." };
        if (this.state.budget < COSTS.catalytic) {
          this.emit("toast", `Need $${COSTS.catalytic}K for Catalytic Mandate.`);
          return { ok: false, reason: "Insufficient EPA budget." };
        }
        this.state.budget -= COSTS.catalytic;
        node.level += 1;
        this.state.standardsDeployed += 1;
        const phaseLabel = node.level === 1 ? "UNLEADED PHASE I" : "CATALYTIC PHASE II";
        this.emit("sfx", "stamp");
        this.emit("toast", `${node.name}: ${phaseLabel} enacted!`);
        this.emit("feedback", {
          text: phaseLabel,
          color: "#247ba0",
          nx: node.nx,
          ny: node.ny
        });
        this.state.selectedTool = null;
        this.emit("stateChanged", this.state);
        return { ok: true };
      }
      if (node.type === "treatment_pad") {
        if (node.level >= node.maxLevel) return { ok: false, reason: "Wastewater Treatment Plant already built." };
        if (this.state.budget < COSTS.wastewater) {
          this.emit("toast", `Need $${COSTS.wastewater}K to build Wastewater Plant.`);
          return { ok: false, reason: "Insufficient EPA budget." };
        }
        this.state.budget -= COSTS.wastewater;
        node.level = 1;
        this.state.standardsDeployed += 1;
        this.state.employment = Math.min(96, this.state.employment + 3);
        this.emit("sfx", "splash");
        this.emit("toast", `Wastewater Treatment Plant built at ${node.name}! (+3% Jobs)`);
        this.emit("feedback", {
          text: "TREATMENT PLANT!",
          color: "#2e7d5b",
          nx: node.nx,
          ny: node.ny
        });
        this.state.selectedTool = null;
        this.emit("stateChanged", this.state);
        return { ok: true };
      }
      if (node.type === "farmland") {
        if (node.level >= node.maxLevel) return { ok: false, reason: "DDT Ban already active here." };
        if (this.state.budget < COSTS.ddt) {
          this.emit("toast", `Need $${COSTS.ddt}K to enact DDT Ban & Transition.`);
          return { ok: false, reason: "Insufficient EPA budget." };
        }
        this.state.budget -= COSTS.ddt;
        node.level = 1;
        this.state.standardsDeployed += 1;
        this.emit("sfx", "stamp");
        this.emit("toast", `DDT Pesticide Ban enacted at ${node.name}! Runoff halted.`);
        this.emit("feedback", {
          text: "DDT BANNED!",
          color: "#2e7d5b",
          nx: node.nx,
          ny: node.ny
        });
        this.state.selectedTool = null;
        this.emit("stateChanged", this.state);
        return { ok: true };
      }
      return { ok: false, reason: "Cannot deploy standard on this site." };
    }
    /** Execute one of the 3 strategic enforcement choices on a factory */
    enforceFactory(nodeId, action) {
      if (this.state.screen !== "playing") return false;
      const node = this.getNode(nodeId);
      if (!node || node.type !== "factory") return false;
      if (node.factoryStatus === "clean" || node.factoryStatus === "shutdown" || node.factoryStatus === "retrofitting") {
        return false;
      }
      if (action === "fine") {
        this.state.budget += COSTS.fineRevenue;
        this.state.employment = Math.max(0, this.state.employment - 3);
        node.factoryStatus = "fined";
        node.statusTimerQuarters = 2;
        this.state.violationsHandled += 1;
        this.emit("sfx", "fine");
        this.emit("toast", `Fined ${node.name} (+$${COSTS.fineRevenue}K, -3% Jobs).`);
        this.emit("feedback", {
          text: `FINED +$${COSTS.fineRevenue}K`,
          color: "#d98a2b",
          nx: node.nx,
          ny: node.ny
        });
      } else if (action === "shutdown") {
        this.state.employment = Math.max(0, this.state.employment - node.jobsWeight);
        node.factoryStatus = "shutdown";
        node.statusTimerQuarters = 0;
        this.state.violationsHandled += 1;
        this.emit("sfx", "shutdown");
        this.emit("toast", `Shut down ${node.name}! Pollution cleared, Jobs -${node.jobsWeight}%.`);
        this.emit("feedback", {
          text: `SHUTDOWN -${node.jobsWeight}% JOBS`,
          color: "#c84b31",
          nx: node.nx,
          ny: node.ny
        });
      } else if (action === "retrofit") {
        if (this.state.budget < COSTS.retrofit) {
          this.emit("toast", `Need $${COSTS.retrofit}K for Subsidized Retrofit.`);
          return false;
        }
        this.state.budget -= COSTS.retrofit;
        this.state.employment = Math.min(96, this.state.employment + 2);
        node.factoryStatus = "retrofitting";
        node.statusTimerQuarters = 2;
        this.state.violationsHandled += 1;
        this.emit("sfx", "stamp");
        this.emit("toast", `Subsidized Retrofit funded at ${node.name}! Clean tech in 2 quarters.`);
        this.emit("feedback", {
          text: "RETROFIT STARTED!",
          color: "#2e7d5b",
          nx: node.nx,
          ny: node.ny
        });
      }
      this.emit("stateChanged", this.state);
      return true;
    }
    computeScore() {
      const airPts = Math.round(this.state.airQuality * 10);
      const waterPts = Math.round(this.state.riverClarity * 10);
      const jobPts = Math.round(this.state.employment * 8);
      const bonus = this.state.standardsDeployed * 150 + this.state.crisesResolved * 250 + Math.round(this.state.budget * 0.5);
      return Math.max(0, airPts + waterPts + jobPts + bonus);
    }
    finishTerm(won, reason) {
      this.state.screen = "gameover";
      this.state.won = won;
      this.state.endReason = reason;
      this.state.speed = 0;
      this.state.score = this.computeScore() + (won ? 1e3 : 0);
      if (this.state.score > this.state.bestScore) {
        this.state.bestScore = this.state.score;
        void saveState("clear_skies_1970_best", this.state.bestScore);
      }
      this.emit("sfx", won ? "victory" : "shutdown");
      this.emit("gameOver", this.state);
      this.emit("stateChanged", this.state);
    }
  };

  // src/ui/hud.ts
  var HudController = class {
    sim;
    audio;
    activeModalNodeId = null;
    speedBeforeModal = 1;
    // Cached DOM references
    topBar = document.getElementById("top-bar");
    bottomDock = document.getElementById("bottom-dock");
    crisisBanner = document.getElementById("crisis-banner");
    crisisTitle = document.getElementById("crisis-title");
    crisisDesc = document.getElementById("crisis-desc");
    btnContainCrisis = document.getElementById("btn-contain-crisis");
    toastFeed = document.getElementById("toast-feed");
    tooltip = document.getElementById("map-tooltip");
    ttName = document.getElementById("tt-name");
    ttBody = document.getElementById("tt-body");
    valAir = document.getElementById("val-air");
    fillAir = document.getElementById("fill-air");
    valWater = document.getElementById("val-water");
    fillWater = document.getElementById("fill-water");
    valJobs = document.getElementById("val-jobs");
    fillJobs = document.getElementById("fill-jobs");
    valBudget = document.getElementById("val-budget");
    valQuarter = document.getElementById("val-quarter");
    btnPause = document.getElementById("btn-pause");
    btnSpeed1 = document.getElementById("btn-speed-1");
    btnSpeed2 = document.getElementById("btn-speed-2");
    btnMute = document.getElementById("btn-mute");
    toolButtons = {
      catalytic: document.getElementById("tool-catalytic"),
      wastewater: document.getElementById("tool-wastewater"),
      ddt: document.getElementById("tool-ddt")
    };
    titleModal = document.getElementById("title-modal");
    bestRecord = document.getElementById("best-record");
    btnStartTerm = document.getElementById("btn-start-term");
    enfModal = document.getElementById("enforcement-modal");
    enfKicker = document.getElementById("enf-kicker");
    enfTitle = document.getElementById("enf-title");
    enfBody = document.getElementById("enf-body");
    enfActions = document.getElementById("enf-actions");
    btnEnfClose = document.getElementById("btn-enf-close");
    sumModal = document.getElementById("summary-modal");
    sumKicker = document.getElementById("sum-kicker");
    sumTitle = document.getElementById("sum-title");
    sumBody = document.getElementById("sum-body");
    sumStats = document.getElementById("sum-stats");
    sumScore = document.getElementById("sum-score");
    btnPlayAgain = document.getElementById("btn-play-again");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindDomEvents();
      this.bindSimEvents();
      this.render();
    }
    bindDomEvents() {
      this.btnStartTerm.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("stamp");
        this.sim.startNewTerm();
      });
      this.btnPlayAgain.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("stamp");
        this.sim.startNewTerm();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.play("click");
        this.sim.togglePause();
      });
      this.btnSpeed1.addEventListener("click", () => {
        this.audio.play("click");
        this.sim.setSpeed(1);
      });
      this.btnSpeed2.addEventListener("click", () => {
        this.audio.play("click");
        this.sim.setSpeed(2);
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "MUTE" : "SFX";
        this.btnMute.classList.toggle("active", muted);
      });
      this.btnContainCrisis.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.containCrisis();
      });
      Object.keys(this.toolButtons).forEach((tool) => {
        this.toolButtons[tool].addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.play("click");
          this.sim.selectTool(tool);
        });
      });
      this.btnEnfClose.addEventListener("click", () => this.closeModal());
      window.addEventListener("keydown", (e) => {
        if (this.sim.state.screen !== "playing") return;
        if (e.code === "Space") {
          e.preventDefault();
          if (!this.activeModalNodeId) this.sim.togglePause();
        } else if (e.code === "Escape") {
          if (this.activeModalNodeId) this.closeModal();
          else if (this.sim.state.selectedTool) this.sim.selectTool(null);
        } else if (e.key === "1") {
          this.sim.selectTool("catalytic");
        } else if (e.key === "2") {
          this.sim.selectTool("wastewater");
        } else if (e.key === "3") {
          this.sim.selectTool("ddt");
        }
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", () => this.render());
      this.sim.on("toast", (msg) => this.pushToast(msg));
      this.sim.on("sfx", (key, rate) => this.audio.play(key, rate));
      this.sim.on("termStarted", () => {
        this.activeModalNodeId = null;
        this.enfModal.classList.add("ui-hidden");
        this.sumModal.classList.add("ui-hidden");
        this.render();
      });
      this.sim.on("gameOver", () => {
        this.activeModalNodeId = null;
        this.enfModal.classList.add("ui-hidden");
        this.renderSummary();
      });
    }
    handleNodeClick(node) {
      if (this.sim.state.screen !== "playing") return;
      this.audio.unlockAndStartBgm();
      this.hideTooltip();
      const tool = this.sim.state.selectedTool;
      if (tool === "catalytic" && node.type === "highway" || tool === "wastewater" && node.type === "treatment_pad" || tool === "ddt" && node.type === "farmland") {
        this.sim.deployStandard(node.id);
        return;
      }
      this.openNodeModal(node);
    }
    handleCrisisClick() {
      if (this.sim.state.screen !== "playing") return;
      this.audio.unlockAndStartBgm();
      this.sim.containCrisis();
    }
    handleHoverNode(node, screenX, screenY) {
      if (!node || this.sim.state.screen !== "playing" || this.activeModalNodeId) {
        this.hideTooltip();
        return;
      }
      this.ttName.textContent = node.name;
      let statusLine = node.description;
      if (node.type === "factory") {
        statusLine = node.factoryStatus === "violating" ? "VIOLATION! Click to Fine, Shut Down, or Retrofit." : node.factoryStatus === "clean" ? "Clean scrubbers active. Minimal emissions." : node.factoryStatus === "shutdown" ? "Permanently shut down. Zero emissions." : node.factoryStatus === "retrofitting" ? `Retrofitting (${node.statusTimerQuarters}Q left).` : "Polluting factory. Click to inspect or retrofit.";
      } else if (node.type === "highway") {
        statusLine = node.level === 0 ? `Leaded exhaust! Click to enact Catalytic Mandate ($${COSTS.catalytic}K).` : node.level === 1 ? `Phase I Unleaded. Click to upgrade to Phase II ($${COSTS.catalytic}K).` : "Phase II Catalytic Converters active!";
      } else if (node.type === "farmland") {
        statusLine = node.level === 0 ? `DDT runoff! Click to enact DDT Ban ($${COSTS.ddt}K).` : "DDT banned! Clean agricultural runoff.";
      } else if (node.type === "treatment_pad") {
        statusLine = node.level === 0 ? `Open riverside pad. Click to build Wastewater Plant ($${COSTS.wastewater}K).` : "Wastewater Treatment Plant filtering river discharge.";
      }
      this.ttBody.textContent = statusLine;
      this.tooltip.classList.remove("ui-hidden");
      const pad = 14;
      const rect = this.tooltip.getBoundingClientRect();
      let left = screenX + 16;
      let top = screenY - rect.height / 2;
      if (left + rect.width > window.innerWidth - pad) left = screenX - rect.width - 16;
      if (top < 64) top = 64;
      if (top + rect.height > window.innerHeight - 96) top = window.innerHeight - 96 - rect.height;
      this.tooltip.style.left = `${Math.max(pad, left)}px`;
      this.tooltip.style.top = `${Math.max(pad, top)}px`;
    }
    hideTooltip() {
      this.tooltip.classList.add("ui-hidden");
    }
    openNodeModal(node) {
      this.activeModalNodeId = node.id;
      this.speedBeforeModal = this.sim.state.speed === 0 ? 1 : this.sim.state.speed;
      this.sim.setSpeed(0);
      this.enfActions.innerHTML = "";
      if (node.type === "factory") {
        const isViolation = node.factoryStatus === "violating";
        this.enfKicker.textContent = isViolation ? "URGENT \xB7 EPA VIOLATION NOTICE" : "INDUSTRIAL SITE INSPECTION";
        this.enfTitle.textContent = node.name;
        this.enfBody.textContent = isViolation ? `${node.name} has exceeded Clean Air & Water limits! Choose your regional enforcement response:` : node.factoryStatus === "clean" ? `${node.name} is operating with clean engineering standards and protecting local jobs.` : node.factoryStatus === "shutdown" ? `${node.name} was shut down under EPA order. Emissions are zero.` : node.factoryStatus === "retrofitting" ? `${node.name} is installing modern scrubbers (${node.statusTimerQuarters} quarters remaining).` : `${node.description} You can take proactive enforcement action now:`;
        if (node.factoryStatus === "polluting" || node.factoryStatus === "violating" || node.factoryStatus === "fined") {
          const canAffordRetrofit = this.sim.state.budget >= COSTS.retrofit;
          this.addChoiceButton(
            "Fine Violator",
            `Collect +$${COSTS.fineRevenue}K EPA revenue, cut emissions temporarily (-35%), minor job dip (-3%).`,
            `+$${COSTS.fineRevenue}K`,
            "tag-amber",
            false,
            () => {
              this.sim.enforceFactory(node.id, "fine");
              this.closeModal();
            }
          );
          this.addChoiceButton(
            "Mandatory Shutdown",
            `Instantly clears 100% of this factory's smog & river discharge, but drops Town Employment by -${node.jobsWeight}%.`,
            `-${node.jobsWeight}% JOBS`,
            "tag-red",
            false,
            () => {
              this.sim.enforceFactory(node.id, "shutdown");
              this.closeModal();
            }
          );
          this.addChoiceButton(
            "Subsidized Retrofit",
            `Costs $${COSTS.retrofit}K. Installs clean scrubbers in 2 quarters (-85% pollution) and protects local jobs (+2%).`,
            `-$${COSTS.retrofit}K`,
            "tag-green",
            !canAffordRetrofit,
            () => {
              if (this.sim.enforceFactory(node.id, "retrofit")) this.closeModal();
            }
          );
        }
      } else if (node.type === "highway") {
        this.enfKicker.textContent = "CLEAN AIR ACT \xB7 TRAFFIC CORRIDOR";
        this.enfTitle.textContent = node.name;
        this.enfBody.textContent = node.level >= node.maxLevel ? `${node.name} meets Phase II Catalytic Converter standards. Air smog greatly reduced!` : `${node.description} Enact phased unleaded gasoline & catalytic converter standards here.`;
        if (node.level < node.maxLevel) {
          const canAfford = this.sim.state.budget >= COSTS.catalytic;
          const nextLabel = node.level === 0 ? "Phase I: Unleaded Fuel Mandate" : "Phase II: Catalytic Converters";
          this.addChoiceButton(
            nextLabel,
            "Substantially reduces highway exhaust and improves regional Air Quality.",
            `-$${COSTS.catalytic}K`,
            "tag-green",
            !canAfford,
            () => {
              if (this.sim.deployStandard(node.id).ok) this.closeModal();
            }
          );
        }
      } else if (node.type === "treatment_pad") {
        this.enfKicker.textContent = "CLEAN WATER ACT \xB7 MUNICIPAL INFRASTRUCTURE";
        this.enfTitle.textContent = node.name;
        this.enfBody.textContent = node.level >= node.maxLevel ? "Municipal Wastewater Treatment Plant is active, filtering industrial effluent before it reaches the estuary." : `${node.description} Construction also creates +3% municipal engineering jobs!`;
        if (node.level < node.maxLevel) {
          const canAfford = this.sim.state.budget >= COSTS.wastewater;
          this.addChoiceButton(
            "Build Wastewater Treatment Plant",
            "Filters factory river discharge, boosts River Clarity significantly, and adds +3% jobs.",
            `-$${COSTS.wastewater}K`,
            "tag-green",
            !canAfford,
            () => {
              if (this.sim.deployStandard(node.id).ok) this.closeModal();
            }
          );
        }
      } else if (node.type === "farmland") {
        this.enfKicker.textContent = "PESTICIDE REGULATION \xB7 WATERSHED RUNOFF";
        this.enfTitle.textContent = node.name;
        this.enfBody.textContent = node.level >= node.maxLevel ? "DDT is banned here. Ecological pest control protects river trout and local songbirds." : `${node.description} Fund a transition away from DDT to protect river wildlife.`;
        if (node.level < node.maxLevel) {
          const canAfford = this.sim.state.budget >= COSTS.ddt;
          this.addChoiceButton(
            "Enact DDT / Pesticide Ban",
            "Halts toxic agricultural runoff into the river, restoring River Clarity and silver trout.",
            `-$${COSTS.ddt}K`,
            "tag-green",
            !canAfford,
            () => {
              if (this.sim.deployStandard(node.id).ok) this.closeModal();
            }
          );
        }
      } else {
        this.enfKicker.textContent = "COMMUNITY DISTRICT";
        this.enfTitle.textContent = node.name;
        this.enfBody.textContent = `${node.description} Current Town Employment: ${Math.round(this.sim.state.employment)}%. Keep employment at ${EMPLOYMENT_FLOOR}% or higher while lifting Air & River gauges to 80%+.`;
      }
      this.enfModal.classList.remove("ui-hidden");
    }
    addChoiceButton(title, desc, tagText, tagClass, disabled, onClick) {
      const btn = document.createElement("button");
      btn.className = `choice-btn${disabled ? " disabled" : ""}`;
      btn.innerHTML = `
      <div>
        <span class="choice-title">${title}</span>
        <span class="choice-desc">${desc}</span>
      </div>
      <span class="choice-tag ${tagClass}">${tagText}</span>
    `;
      btn.addEventListener("click", () => {
        if (disabled) return;
        onClick();
      });
      this.enfActions.appendChild(btn);
    }
    closeModal() {
      this.activeModalNodeId = null;
      this.enfModal.classList.add("ui-hidden");
      if (this.sim.state.screen === "playing") {
        this.sim.setSpeed(this.speedBeforeModal || 1);
      }
    }
    pushToast(msg) {
      const el = document.createElement("div");
      el.className = "toast-msg";
      el.textContent = msg;
      this.toastFeed.appendChild(el);
      while (this.toastFeed.children.length > 2) {
        this.toastFeed.removeChild(this.toastFeed.firstChild);
      }
      window.setTimeout(() => {
        el.remove();
      }, 3600);
    }
    renderSummary() {
      const st = this.sim.state;
      this.sumKicker.textContent = st.won ? "1975 EPA REGIONAL COMMENDATION" : "1975 COMPLIANCE REVIEW FAILED";
      this.sumTitle.textContent = st.won ? "CLEAR SKIES ACHIEVED!" : "TERM ENDED EARLY";
      this.sumTitle.style.color = st.won ? "var(--emerald)" : "var(--terracotta)";
      this.sumBody.textContent = st.endReason;
      this.sumStats.innerHTML = `
      <div class="goal-box">
        <div class="g-val" style="color: var(--cerulean);">${Math.round(st.airQuality)}%</div>
        <div class="g-lbl">Final Air</div>
      </div>
      <div class="goal-box">
        <div class="g-val" style="color: var(--emerald);">${Math.round(st.riverClarity)}%</div>
        <div class="g-lbl">Final River</div>
      </div>
      <div class="goal-box">
        <div class="g-val" style="color: var(--ochre);">${Math.round(st.employment)}%</div>
        <div class="g-lbl">Employment</div>
      </div>
    `;
      this.sumScore.textContent = `Score: ${st.score} (Best: ${st.bestScore})`;
      this.sumModal.classList.remove("ui-hidden");
    }
    render() {
      const st = this.sim.state;
      const isPlaying = st.screen === "playing";
      this.titleModal.classList.toggle("ui-hidden", st.screen !== "title");
      this.topBar.classList.toggle("ui-hidden", !isPlaying);
      this.bottomDock.classList.toggle("ui-hidden", !isPlaying);
      this.bestRecord.textContent = st.bestScore > 0 ? `Best Term Score: ${st.bestScore}` : "1970\u20131975 Term";
      if (!isPlaying) {
        this.crisisBanner.classList.add("ui-hidden");
        this.hideTooltip();
        return;
      }
      const air = Math.round(st.airQuality);
      const water = Math.round(st.riverClarity);
      const jobs = Math.round(st.employment);
      this.valAir.textContent = `${air}%`;
      this.fillAir.style.width = `${air}%`;
      this.fillAir.style.backgroundColor = air >= TARGET_AIR ? "#247ba0" : air >= 55 ? "#d98a2b" : "#c84b31";
      this.valWater.textContent = `${water}%`;
      this.fillWater.style.width = `${water}%`;
      this.fillWater.style.backgroundColor = water >= TARGET_WATER ? "#2e7d5b" : water >= 55 ? "#5c946e" : "#8a6f33";
      this.valJobs.textContent = `${jobs}%`;
      this.fillJobs.style.width = `${jobs}%`;
      this.fillJobs.style.backgroundColor = jobs >= 60 ? "#2e7d5b" : jobs >= EMPLOYMENT_FLOOR + 10 ? "#d98a2b" : "#b83227";
      this.valBudget.textContent = `$${Math.round(st.budget)}K`;
      this.valQuarter.textContent = formatQuarter(st.quarterIndex);
      this.btnPause.classList.toggle("active", st.speed === 0);
      this.btnPause.textContent = st.speed === 0 ? ">" : "II";
      this.btnSpeed1.classList.toggle("active", st.speed === 1);
      this.btnSpeed2.classList.toggle("active", st.speed === 2);
      this.toolButtons.catalytic.classList.toggle("selected", st.selectedTool === "catalytic");
      this.toolButtons.catalytic.classList.toggle("disabled", st.budget < COSTS.catalytic);
      this.toolButtons.wastewater.classList.toggle("selected", st.selectedTool === "wastewater");
      this.toolButtons.wastewater.classList.toggle("disabled", st.budget < COSTS.wastewater);
      this.toolButtons.ddt.classList.toggle("selected", st.selectedTool === "ddt");
      this.toolButtons.ddt.classList.toggle("disabled", st.budget < COSTS.ddt);
      if (st.activeCrisis) {
        this.crisisBanner.classList.remove("ui-hidden");
        this.crisisTitle.textContent = `PIPELINE RUPTURE: ${st.activeCrisis.site.name.toUpperCase()}`;
        this.crisisDesc.textContent = "River clarity plummeting! Deploy containment booms immediately.";
        this.btnContainCrisis.textContent = st.budget >= COSTS.containCrisis ? `Contain ($${COSTS.containCrisis}K)` : "Emergency Contain";
      } else {
        this.crisisBanner.classList.add("ui-hidden");
      }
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
    const sim = new WatershedSim();
    const audio = new AudioController();
    const hud = new HudController(sim, audio);
    void audio.init();
    void sim.loadBestScore();
    const container = document.getElementById("game-container");
    const watershedScene = new WatershedScene({
      sim,
      onNodeClick: (node) => hud.handleNodeClick(node),
      onCrisisClick: () => hud.handleCrisisClick(),
      onHoverNode: (node, sx, sy) => hud.handleHoverNode(node, sx, sy)
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: container,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#23332b",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [watershedScene]
    });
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
        const s = sim.state;
        return {
          screen: s.screen,
          score: s.score,
          lives: s.employment >= 40 ? 1 : 0,
          airQuality: Math.round(s.airQuality),
          riverClarity: Math.round(s.riverClarity),
          employment: Math.round(s.employment),
          budget: Math.round(s.budget),
          quarter: formatQuarter(s.quarterIndex),
          activeCrisis: Boolean(s.activeCrisis),
          player: { x: 1024, y: 512 }
        };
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
      startTerm() {
        sim.startNewTerm();
      },
      selectTool(tool) {
        sim.selectTool(tool);
      },
      triggerCrisisNow() {
        sim.triggerCrisis();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTdidXQ0cC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9kYXRhL3dhdGVyc2hlZC50cyIsICIuLi9zcmMvc2NlbmVzL1dhdGVyc2hlZFNjZW5lLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3NpbS9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS9odWQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEF1ZGlvQ29udHJvbGxlciB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgZm9ybWF0UXVhcnRlciB9IGZyb20gJy4vZGF0YS93YXRlcnNoZWQnO1xuaW1wb3J0IHsgV2F0ZXJzaGVkU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9XYXRlcnNoZWRTY2VuZSc7XG5pbXBvcnQgeyBXYXRlcnNoZWRTaW0gfSBmcm9tICcuL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL2h1ZCc7XG5pbXBvcnQgeyBQb2xpY3lUb29sIH0gZnJvbSAnLi90eXBlcyc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3IgY3VyYXRlZCBvZmZsaW5lIDE5NzBzIHBvc3RlciBmb250cyBiZWZvcmUgcmVuZGVyaW5nIGNhbnZhcyBsYWJlbHNcbiAgaWYgKGRvY3VtZW50LmZvbnRzPy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgaWYgZm9udCBwcm9taXNlIHJlamVjdHNcbiAgICB9XG4gIH1cblxuICBjb25zdCBzaW0gPSBuZXcgV2F0ZXJzaGVkU2ltKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvQ29udHJvbGxlcigpO1xuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihzaW0sIGF1ZGlvKTtcblxuICB2b2lkIGF1ZGlvLmluaXQoKTtcbiAgdm9pZCBzaW0ubG9hZEJlc3RTY29yZSgpO1xuXG4gIGNvbnN0IGNvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLWNvbnRhaW5lcicpITtcblxuICBjb25zdCB3YXRlcnNoZWRTY2VuZSA9IG5ldyBXYXRlcnNoZWRTY2VuZSh7XG4gICAgc2ltLFxuICAgIG9uTm9kZUNsaWNrOiAobm9kZSkgPT4gaHVkLmhhbmRsZU5vZGVDbGljayhub2RlKSxcbiAgICBvbkNyaXNpc0NsaWNrOiAoKSA9PiBodWQuaGFuZGxlQ3Jpc2lzQ2xpY2soKSxcbiAgICBvbkhvdmVyTm9kZTogKG5vZGUsIHN4LCBzeSkgPT4gaHVkLmhhbmRsZUhvdmVyTm9kZShub2RlLCBzeCwgc3kpLFxuICB9KTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzIzMzMyYicsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW3dhdGVyc2hlZFNjZW5lXSxcbiAgfSk7XG5cbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGYtaW5zcGVjdCAvIHBmLXBsYXl0ZXN0XG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IHMgPSBzaW0uc3RhdGU7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBzY3JlZW46IHMuc2NyZWVuLFxuICAgICAgICBzY29yZTogcy5zY29yZSxcbiAgICAgICAgbGl2ZXM6IHMuZW1wbG95bWVudCA+PSA0MCA/IDEgOiAwLFxuICAgICAgICBhaXJRdWFsaXR5OiBNYXRoLnJvdW5kKHMuYWlyUXVhbGl0eSksXG4gICAgICAgIHJpdmVyQ2xhcml0eTogTWF0aC5yb3VuZChzLnJpdmVyQ2xhcml0eSksXG4gICAgICAgIGVtcGxveW1lbnQ6IE1hdGgucm91bmQocy5lbXBsb3ltZW50KSxcbiAgICAgICAgYnVkZ2V0OiBNYXRoLnJvdW5kKHMuYnVkZ2V0KSxcbiAgICAgICAgcXVhcnRlcjogZm9ybWF0UXVhcnRlcihzLnF1YXJ0ZXJJbmRleCksXG4gICAgICAgIGFjdGl2ZUNyaXNpczogQm9vbGVhbihzLmFjdGl2ZUNyaXNpcyksXG4gICAgICAgIHBsYXllcjogeyB4OiAxMDI0LCB5OiA1MTIgfSxcbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4xKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zZXRTcGVlZCgwKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRTcGVlZCgxKTtcbiAgICB9LFxuICAgIHN0YXJ0VGVybSgpIHtcbiAgICAgIHNpbS5zdGFydE5ld1Rlcm0oKTtcbiAgICB9LFxuICAgIHNlbGVjdFRvb2wodG9vbDogUG9saWN5VG9vbCkge1xuICAgICAgc2ltLnNlbGVjdFRvb2wodG9vbCk7XG4gICAgfSxcbiAgICB0cmlnZ2VyQ3Jpc2lzTm93KCkge1xuICAgICAgc2ltLnRyaWdnZXJDcmlzaXMoKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnc3RhbXAnXG4gIHwgJ2ZpbmUnXG4gIHwgJ2FsYXJtJ1xuICB8ICdzcGxhc2gnXG4gIHwgJ3NodXRkb3duJ1xuICB8ICdjbGljaydcbiAgfCAndmljdG9yeSc7XG5cbmV4cG9ydCBjbGFzcyBBdWRpb0NvbnRyb2xsZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzYsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2NsZWFyX3NraWVzXzE5NzBfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1MCxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtXzE5NzAubXAzJyxcbiAgICAgIHN0YW1wOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdGFtcC53YXYnLFxuICAgICAgZmluZTogJ2Fzc2V0cy9hdWRpby9zZnhfZmluZS53YXYnLFxuICAgICAgYWxhcm06ICdhc3NldHMvYXVkaW8vc2Z4X2FsYXJtLndhdicsXG4gICAgICBzcGxhc2g6ICdhc3NldHMvYXVkaW8vc2Z4X3NwbGFzaC53YXYnLFxuICAgICAgc2h1dGRvd246ICdhc3NldHMvYXVkaW8vc2Z4X3NodXRkb3duLndhdicsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICAgIHZpY3Rvcnk6ICdhc3NldHMvYXVkaW8vc2Z4X3ZpY3Rvcnkud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM2LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5LCByYXRlID0gMS4wKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyByYXRlLCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQ3Jpc2lzU2l0ZSwgTWFwTm9kZUNvbmZpZyB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IE1BUF9XSURUSCA9IDIwNDg7XG5leHBvcnQgY29uc3QgTUFQX0hFSUdIVCA9IDEwMjQ7XG5cbmV4cG9ydCBjb25zdCBUT1RBTF9RVUFSVEVSUyA9IDI0OyAvLyBRMSAxOTcwIC0+IFE0IDE5NzVcbmV4cG9ydCBjb25zdCBRVUFSVEVSX0RVUkFUSU9OX1NFQyA9IDguMDtcblxuZXhwb3J0IGNvbnN0IFRBUkdFVF9BSVIgPSA4MDtcbmV4cG9ydCBjb25zdCBUQVJHRVRfV0FURVIgPSA4MDtcbmV4cG9ydCBjb25zdCBFTVBMT1lNRU5UX0ZMT09SID0gNDA7XG5cbmV4cG9ydCBjb25zdCBDT1NUUyA9IHtcbiAgY2F0YWx5dGljOiAxNjAsXG4gIHdhc3Rld2F0ZXI6IDIwMCxcbiAgZGR0OiAxNDAsXG4gIHJldHJvZml0OiAyMjAsXG4gIGZpbmVSZXZlbnVlOiAxNDAsXG4gIGNvbnRhaW5DcmlzaXM6IDEyMCxcbn07XG5cbmV4cG9ydCBjb25zdCBJTklUSUFMX05PREVTOiBNYXBOb2RlQ29uZmlnW10gPSBbXG4gIC8vIDMgUG9sbHV0aW5nIEluZHVzdHJpYWwgRmFjdG9yaWVzIHBsYWNlZCBvbiB0aGUgY29uY3JldGUgcml2ZXJzaWRlIHBhZHNcbiAge1xuICAgIGlkOiAnZmFjX25vcnRoJyxcbiAgICBuYW1lOiAnTm9ydGggQmVuZCBTdGVlbHdvcmtzJyxcbiAgICB0eXBlOiAnZmFjdG9yeScsXG4gICAgbng6IDAuMzQsXG4gICAgbnk6IDAuMTcsXG4gICAgZGVzY3JpcHRpb246ICdIZWF2eSBibGFzdCBmdXJuYWNlcyBlbWl0dGluZyBzdWxmdXIgc21vZyBhbmQgc2xhZyBydW5vZmYuJyxcbiAgICBhaXJJbXBhY3Q6IDE3LFxuICAgIHdhdGVySW1wYWN0OiAxNCxcbiAgICBqb2JzV2VpZ2h0OiAyMixcbiAgfSxcbiAge1xuICAgIGlkOiAnZmFjX3JlZmluZXJ5JyxcbiAgICBuYW1lOiAnVmFsbGV5IFBldHJvLVJlZmluZXJ5JyxcbiAgICB0eXBlOiAnZmFjdG9yeScsXG4gICAgbng6IDAuMjQsXG4gICAgbnk6IDAuMzMsXG4gICAgZGVzY3JpcHRpb246ICdDcnVkZSBvaWwgY3JhY2tlciByZWxlYXNpbmcgdGhpY2sgaGF6ZSBhbmQgY2hlbWljYWwgZWZmbHVlbnQuJyxcbiAgICBhaXJJbXBhY3Q6IDE4LFxuICAgIHdhdGVySW1wYWN0OiAxNixcbiAgICBqb2JzV2VpZ2h0OiAyNCxcbiAgfSxcbiAge1xuICAgIGlkOiAnZmFjX2NoZW0nLFxuICAgIG5hbWU6ICdSaXZlcmZyb250IENoZW1pY2FsIE1pbGwnLFxuICAgIHR5cGU6ICdmYWN0b3J5JyxcbiAgICBueDogMC4xNyxcbiAgICBueTogMC42MixcbiAgICBkZXNjcmlwdGlvbjogJ1NvbHZlbnQgcGxhbnQgZGlzY2hhcmdpbmcgdW50cmVhdGVkIGR5ZXMgaW50byB0aGUgbWFpbiBjaGFubmVsLicsXG4gICAgYWlySW1wYWN0OiAxNCxcbiAgICB3YXRlckltcGFjdDogMTcsXG4gICAgam9ic1dlaWdodDogMjAsXG4gIH0sXG5cbiAgLy8gMiBIaWdod2F5IFRyYWZmaWMgQ29ycmlkb3JzIChDYXRhbHl0aWMgQ29udmVydGVycyAvIFVubGVhZGVkIEdhcylcbiAge1xuICAgIGlkOiAnaHd5X2ludGVyY2hhbmdlJyxcbiAgICBuYW1lOiAnQ2VudHJhbCBDbG92ZXJsZWFmIEh3eScsXG4gICAgdHlwZTogJ2hpZ2h3YXknLFxuICAgIG54OiAwLjYxLFxuICAgIG55OiAwLjQyLFxuICAgIGRlc2NyaXB0aW9uOiAnRGVuc2UgY29tbXV0ZXIgaW50ZXJjaGFuZ2UgY2hva2luZyB0aGUgdmFsbGV5IHdpdGggbGVhZGVkIGV4aGF1c3QuJyxcbiAgICBhaXJJbXBhY3Q6IDE4LFxuICAgIHdhdGVySW1wYWN0OiAwLFxuICAgIGpvYnNXZWlnaHQ6IDAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2h3eV9icmlkZ2UnLFxuICAgIG5hbWU6ICdTb3V0aCBCcmlkZ2UgQ29ycmlkb3InLFxuICAgIHR5cGU6ICdoaWdod2F5JyxcbiAgICBueDogMC40OSxcbiAgICBueTogMC43MCxcbiAgICBkZXNjcmlwdGlvbjogJ0ZyZWlnaHQgaGlnaHdheSBjcm9zc2luZyB0aGUgcml2ZXIgd2l0aCBoZWF2eSBsZWFkZWQgZ2Fzb2xpbmUgZnVtZXMuJyxcbiAgICBhaXJJbXBhY3Q6IDE1LFxuICAgIHdhdGVySW1wYWN0OiAwLFxuICAgIGpvYnNXZWlnaHQ6IDAsXG4gIH0sXG5cbiAgLy8gMiBGYXJtbGFuZCBab25lcyAoRERUIC8gUGVzdGljaWRlIEJhbilcbiAge1xuICAgIGlkOiAnZmFybV9ub3J0aCcsXG4gICAgbmFtZTogJ0Vhc3QgUmlkZ2UgT3JjaGFyZHMnLFxuICAgIHR5cGU6ICdmYXJtbGFuZCcsXG4gICAgbng6IDAuNzcsXG4gICAgbnk6IDAuMjQsXG4gICAgZGVzY3JpcHRpb246ICdDcm9wIGR1c3RlcnMgc3ByYXlpbmcgRERUIHRoYXQgd2FzaGVzIGludG8gdmFsbGV5IHRyaWJ1dGFyaWVzLicsXG4gICAgYWlySW1wYWN0OiAwLFxuICAgIHdhdGVySW1wYWN0OiAxNixcbiAgICBqb2JzV2VpZ2h0OiA4LFxuICB9LFxuICB7XG4gICAgaWQ6ICdmYXJtX3NvdXRoJyxcbiAgICBuYW1lOiAnRXN0dWFyeSBUZXJyYWNlIEZhcm1zJyxcbiAgICB0eXBlOiAnZmFybWxhbmQnLFxuICAgIG54OiAwLjg0LFxuICAgIG55OiAwLjUwLFxuICAgIGRlc2NyaXB0aW9uOiAnSW50ZW5zaXZlIGZpZWxkcyBsZWFraW5nIHBlcnNpc3RlbnQgcGVzdGljaWRlcyBpbnRvIHRoZSBiYXkuJyxcbiAgICBhaXJJbXBhY3Q6IDAsXG4gICAgd2F0ZXJJbXBhY3Q6IDE2LFxuICAgIGpvYnNXZWlnaHQ6IDgsXG4gIH0sXG5cbiAgLy8gMiBSaXZlcnNpZGUgV2FzdGV3YXRlciBUcmVhdG1lbnQgUGFkc1xuICB7XG4gICAgaWQ6ICdwYWRfc291dGgnLFxuICAgIG5hbWU6ICdMb3dlciBCZW5kIFRyZWF0bWVudCBQYWQnLFxuICAgIHR5cGU6ICd0cmVhdG1lbnRfcGFkJyxcbiAgICBueDogMC4zMSxcbiAgICBueTogMC43OSxcbiAgICBkZXNjcmlwdGlvbjogJ09wZW4gbXVuaWNpcGFsIHJpdmVyc2lkZSBwYWQgcmVhZHkgZm9yIGEgV2FzdGV3YXRlciBUcmVhdG1lbnQgUGxhbnQuJyxcbiAgICBhaXJJbXBhY3Q6IDAsXG4gICAgd2F0ZXJJbXBhY3Q6IDAsXG4gICAgam9ic1dlaWdodDogMCxcbiAgfSxcbiAge1xuICAgIGlkOiAncGFkX21pZCcsXG4gICAgbmFtZTogJ1VwcGVyIEJhc2luIFRyZWF0bWVudCBQYWQnLFxuICAgIHR5cGU6ICd0cmVhdG1lbnRfcGFkJyxcbiAgICBueDogMC40OCxcbiAgICBueTogMC4yOCxcbiAgICBkZXNjcmlwdGlvbjogJ01pZC1yaXZlciBtdW5pY2lwYWwgcGFkIGlkZWFsIGZvciBmaWx0ZXJpbmcgdXBzdHJlYW0gZGlzY2hhcmdlLicsXG4gICAgYWlySW1wYWN0OiAwLFxuICAgIHdhdGVySW1wYWN0OiAwLFxuICAgIGpvYnNXZWlnaHQ6IDAsXG4gIH0sXG5cbiAgLy8gMiBUb3duIERpc3RyaWN0cyAoVmlzdWFsIGFuY2hvcnMgc2hvd2luZyBjb21tdW5pdHkgdml0YWxpdHkpXG4gIHtcbiAgICBpZDogJ3Rvd25fY2VudHJhbCcsXG4gICAgbmFtZTogJ0NsZWFydmlldyBEb3dudG93bicsXG4gICAgdHlwZTogJ3Rvd24nLFxuICAgIG54OiAwLjQ2LFxuICAgIG55OiAwLjQ3LFxuICAgIGRlc2NyaXB0aW9uOiAnTWV0cm9wb2xpdGFuIGNpdmljIGNlbnRlciBtb25pdG9yaW5nIHNtb2cgbGV2ZWxzIGFuZCBmYWN0b3J5IGpvYnMuJyxcbiAgICBhaXJJbXBhY3Q6IDAsXG4gICAgd2F0ZXJJbXBhY3Q6IDAsXG4gICAgam9ic1dlaWdodDogMCxcbiAgfSxcbiAge1xuICAgIGlkOiAndG93bl9oYXJib3InLFxuICAgIG5hbWU6ICdFc3R1YXJ5IEhhcmJvciBEaXN0cmljdCcsXG4gICAgdHlwZTogJ3Rvd24nLFxuICAgIG54OiAwLjU2LFxuICAgIG55OiAwLjgwLFxuICAgIGRlc2NyaXB0aW9uOiAnV2F0ZXJmcm9udCBjb21tdW5pdHkgaG9waW5nIGZvciBjbGVhbiB3YXRlciBhbmQgcmV0dXJuaW5nIHRyb3V0LicsXG4gICAgYWlySW1wYWN0OiAwLFxuICAgIHdhdGVySW1wYWN0OiAwLFxuICAgIGpvYnNXZWlnaHQ6IDAsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgQ1JJU0lTX1NJVEVTOiBDcmlzaXNTaXRlW10gPSBbXG4gIHsgaWQ6ICdwaXBlX3VwcGVyJywgbmFtZTogJ1VwcGVyIEJlbmQgVHJ1bmsgUGlwZWxpbmUnLCBueDogMC4zNiwgbnk6IDAuMzQgfSxcbiAgeyBpZDogJ3BpcGVfbWlkJywgbmFtZTogJ01pZC1SaXZlciBDcm9zc2luZyBQaXBlJywgbng6IDAuMzAsIG55OiAwLjU0IH0sXG4gIHsgaWQ6ICdwaXBlX2VzdHVhcnknLCBuYW1lOiAnRXN0dWFyeSBPdXRmYWxsIFBpcGVsaW5lJywgbng6IDAuNjcsIG55OiAwLjY3IH0sXG5dO1xuXG4vKiogUml2ZXIgY2VudGVybGluZSB3YXlwb2ludHMgKG5vcm1hbGl6ZWQgMC4uMSkgZm9yIG11cmt5IG92ZXJsYXkgJiBsZWFwaW5nIHRyb3V0ICovXG5leHBvcnQgY29uc3QgUklWRVJfV0FZUE9JTlRTOiBBcnJheTx7IG54OiBudW1iZXI7IG55OiBudW1iZXI7IHdpZHRoOiBudW1iZXIgfT4gPSBbXG4gIHsgbng6IDAuMjAsIG55OiAwLjA5LCB3aWR0aDogNDIgfSxcbiAgeyBueDogMC4yNSwgbnk6IDAuMTcsIHdpZHRoOiA0OCB9LFxuICB7IG54OiAwLjM2LCBueTogMC4yNCwgd2lkdGg6IDU4IH0sXG4gIHsgbng6IDAuMzUsIG55OiAwLjMzLCB3aWR0aDogNjIgfSxcbiAgeyBueDogMC4yNywgbnk6IDAuNDIsIHdpZHRoOiA2NCB9LFxuICB7IG54OiAwLjI3LCBueTogMC41MSwgd2lkdGg6IDcwIH0sXG4gIHsgbng6IDAuMzYsIG55OiAwLjU3LCB3aWR0aDogNzQgfSxcbiAgeyBueDogMC40OSwgbnk6IDAuNTksIHdpZHRoOiA3NiB9LFxuICB7IG54OiAwLjYyLCBueTogMC42Mywgd2lkdGg6IDgyIH0sXG4gIHsgbng6IDAuNzIsIG55OiAwLjcyLCB3aWR0aDogOTYgfSxcbiAgeyBueDogMC44NSwgbnk6IDAuNzcsIHdpZHRoOiAxMjAgfSxcbiAgeyBueDogMC43Niwgbnk6IDAuODksIHdpZHRoOiAxMTUgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3JtYXRRdWFydGVyKHF1YXJ0ZXJJbmRleDogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKFRPVEFMX1FVQVJURVJTIC0gMSwgcXVhcnRlckluZGV4KSk7XG4gIGNvbnN0IHllYXIgPSAxOTcwICsgTWF0aC5mbG9vcihjbGFtcGVkIC8gNCk7XG4gIGNvbnN0IHEgPSAoY2xhbXBlZCAlIDQpICsgMTtcbiAgcmV0dXJuIGBRJHtxfSAke3llYXJ9YDtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQge1xuICBNQVBfSEVJR0hULFxuICBNQVBfV0lEVEgsXG4gIFJJVkVSX1dBWVBPSU5UUyxcbn0gZnJvbSAnLi4vZGF0YS93YXRlcnNoZWQnO1xuaW1wb3J0IHsgU2ltRmVlZGJhY2tFdmVudCwgV2F0ZXJzaGVkU2ltIH0gZnJvbSAnLi4vc2ltL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgTWFwTm9kZVN0YXRlLCBQb2xpY3lUb29sIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgTm9kZVZpc3VhbCB7XG4gIG5vZGVJZDogc3RyaW5nO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBoYWxvOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBiYWRnZUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBiYWRnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBhbGVydEdyb3VwOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBiYXNlU2NhbGU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNtb2dQdWZmIHtcbiAgZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBvcmlnaW5YOiBudW1iZXI7XG4gIG9yaWdpblk6IG51bWJlcjtcbiAgYWdlOiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgaXNTdGVhbTogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIExlYXBpbmdGaXNoIHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHN0YXJ0WDogbnVtYmVyO1xuICBzdGFydFk6IG51bWJlcjtcbiAgYWdlOiBudW1iZXI7XG4gIGR1cmF0aW9uOiBudW1iZXI7XG4gIGRpcjogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgV2F0ZXJzaGVkU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFdhdGVyc2hlZFNpbTtcbiAgcHJpdmF0ZSBvbk5vZGVDbGljayE6IChub2RlOiBNYXBOb2RlU3RhdGUpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25DcmlzaXNDbGljayE6ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25Ib3Zlck5vZGUhOiAobm9kZTogTWFwTm9kZVN0YXRlIHwgbnVsbCwgc2NyZWVuWDogbnVtYmVyLCBzY3JlZW5ZOiBudW1iZXIpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBiZ0ltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIG11cmt5Uml2ZXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcmlwcGxlR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNtb2dPdmVybGF5ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBub2RlVmlzdWFscyA9IG5ldyBNYXA8c3RyaW5nLCBOb2RlVmlzdWFsPigpO1xuICBwcml2YXRlIGNyaXNpc0NvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgY3Jpc2lzSGFsbyE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHByaXZhdGUgc21vZ1B1ZmZzOiBTbW9nUHVmZltdID0gW107XG4gIHByaXZhdGUgZmlzaFBvb2w6IExlYXBpbmdGaXNoW10gPSBbXTtcbiAgcHJpdmF0ZSBmaXNoU3Bhd25UaW1lciA9IDA7XG4gIHByaXZhdGUgc21va2VTcGF3blRpbWVyID0gMDtcbiAgcHJpdmF0ZSBhbmltVGltZSA9IDA7XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBzaW1MaXN0ZW5lcnM6IEFycmF5PCgpID0+IHZvaWQ+ID0gW107XG5cbiAgY29uc3RydWN0b3IoZGVwczoge1xuICAgIHNpbTogV2F0ZXJzaGVkU2ltO1xuICAgIG9uTm9kZUNsaWNrOiAobm9kZTogTWFwTm9kZVN0YXRlKSA9PiB2b2lkO1xuICAgIG9uQ3Jpc2lzQ2xpY2s6ICgpID0+IHZvaWQ7XG4gICAgb25Ib3Zlck5vZGU6IChub2RlOiBNYXBOb2RlU3RhdGUgfCBudWxsLCBzY3JlZW5YOiBudW1iZXIsIHNjcmVlblk6IG51bWJlcikgPT4gdm9pZDtcbiAgfSkge1xuICAgIHN1cGVyKHsga2V5OiAnV2F0ZXJzaGVkU2NlbmUnIH0pO1xuICAgIHRoaXMuc2ltID0gZGVwcy5zaW07XG4gICAgdGhpcy5vbk5vZGVDbGljayA9IGRlcHMub25Ob2RlQ2xpY2s7XG4gICAgdGhpcy5vbkNyaXNpc0NsaWNrID0gZGVwcy5vbkNyaXNpc0NsaWNrO1xuICAgIHRoaXMub25Ib3Zlck5vZGUgPSBkZXBzLm9uSG92ZXJOb2RlO1xuICB9XG5cbiAgaW5pdCgpOiB2b2lkIHtcbiAgICB0aGlzLm5vZGVWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5zbW9nUHVmZnMgPSBbXTtcbiAgICB0aGlzLmZpc2hQb29sID0gW107XG4gICAgdGhpcy5maXNoU3Bhd25UaW1lciA9IDA7XG4gICAgdGhpcy5zbW9rZVNwYXduVGltZXIgPSAwO1xuICAgIHRoaXMuYW5pbVRpbWUgPSAwO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dhdGVyc2hlZF9iZycsICdhc3NldHMvYmFja2dyb3VuZHMvd2F0ZXJzaGVkX2NsZWFuLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZmFjdG9yeScsICdhc3NldHMvc3ByaXRlcy9mYWN0b3J5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndHJlYXRtZW50X3BsYW50JywgJ2Fzc2V0cy9zcHJpdGVzL3RyZWF0bWVudF9wbGFudC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hpZ2h3YXlfbm9kZScsICdhc3NldHMvc3ByaXRlcy9oaWdod2F5X25vZGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdmYXJtbGFuZF9ub2RlJywgJ2Fzc2V0cy9zcHJpdGVzL2Zhcm1sYW5kX25vZGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0b3duX25vZGUnLCAnYXNzZXRzL3Nwcml0ZXMvdG93bl9ub2RlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncml2ZXJfZmlzaCcsICdhc3NldHMvc3ByaXRlcy9yaXZlcl9maXNoLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGlwZWxpbmVfcnVwdHVyZScsICdhc3NldHMvc3ByaXRlcy9waXBlbGluZV9ydXB0dXJlLnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcignIzIzMzMyYicpO1xuXG4gICAgLy8gMS4gV2F0ZXJzaGVkIG1hcCBiYWNrZ3JvdW5kICgyMDQ4eDEwMjQpXG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoTUFQX1dJRFRIIC8gMiwgTUFQX0hFSUdIVCAvIDIsICd3YXRlcnNoZWRfYmcnKTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBEeW5hbWljIG11cmt5IHJpdmVyIG92ZXJsYXkgKGZhZGVzIGF3YXkgYXMgUml2ZXIgQ2xhcml0eSByaXNlcylcbiAgICB0aGlzLm11cmt5Uml2ZXJHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMubXVya3lSaXZlckdmeC5zZXREZXB0aCgyKTtcblxuICAgIC8vIDMuIENsZWFuIHJpdmVyIHNoaW1tZXIgcmlwcGxlcyAoYnJpZ2h0ZW5zIGFzIFJpdmVyIENsYXJpdHkgcmlzZXMpXG4gICAgdGhpcy5yaXBwbGVHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMucmlwcGxlR2Z4LnNldERlcHRoKDMpO1xuXG4gICAgLy8gNC4gQ3JlYXRlIGludGVyYWN0aXZlIG1hcCBub2Rlc1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiB0aGlzLnNpbS5zdGF0ZS5ub2Rlcykge1xuICAgICAgdGhpcy5jcmVhdGVOb2RlVmlzdWFsKG5vZGUpO1xuICAgIH1cblxuICAgIC8vIDUuIFBpcGVsaW5lIFJ1cHR1cmUgQ3Jpc2lzIE1hcmtlciAoaGlkZGVuIHVudGlsIGFjdGl2ZSlcbiAgICB0aGlzLmNyZWF0ZUNyaXNpc1Zpc3VhbCgpO1xuXG4gICAgLy8gNi4gRHluYW1pYyBhbWJlci1vY2hyZSAxOTcwcyBzbW9nIGF0bW9zcGhlcmUgdmVpbCAoZmFkZXMgdG8gY2xlYXIgc2tpZXMgYXMgQWlyIFF1YWxpdHkgcmlzZXMpXG4gICAgdGhpcy5zbW9nT3ZlcmxheSA9IHRoaXMuYWRkLnJlY3RhbmdsZShcbiAgICAgIE1BUF9XSURUSCAvIDIsXG4gICAgICBNQVBfSEVJR0hUIC8gMixcbiAgICAgIE1BUF9XSURUSCxcbiAgICAgIE1BUF9IRUlHSFQsXG4gICAgICAweGM3N2IyOCxcbiAgICAgIDAuMzRcbiAgICApO1xuICAgIHRoaXMuc21vZ092ZXJsYXkuc2V0RGVwdGgoNDApO1xuXG4gICAgLy8gNy4gV2lyZSBzaW11bGF0aW9uIGV2ZW50c1xuICAgIGNvbnN0IG9uU3RhdGUgPSAoKSA9PiB0aGlzLnN5bmNGcm9tU3RhdGUoKTtcbiAgICBjb25zdCBvbkZlZWRiYWNrID0gKGV2OiBTaW1GZWVkYmFja0V2ZW50KSA9PiB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGV2KTtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgb25TdGF0ZSk7XG4gICAgdGhpcy5zaW0ub24oJ2ZlZWRiYWNrJywgb25GZWVkYmFjayk7XG4gICAgdGhpcy5zaW1MaXN0ZW5lcnMucHVzaChcbiAgICAgICgpID0+IHRoaXMuc2ltLm9mZignc3RhdGVDaGFuZ2VkJywgb25TdGF0ZSksXG4gICAgICAoKSA9PiB0aGlzLnNpbS5vZmYoJ2ZlZWRiYWNrJywgb25GZWVkYmFjaylcbiAgICApO1xuXG4gICAgLy8gOC4gUmVzcG9uc2l2ZSBjYW1lcmEgZml0IG9uIGNyZWF0ZSAmIHJlc2l6ZVxuICAgIHRoaXMuZml0Q2FtZXJhKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMuZml0Q2FtZXJhKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgICAgdGhpcy5yZXNpemVIYW5kbGVyID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgZm9yIChjb25zdCB1bnN1YiBvZiB0aGlzLnNpbUxpc3RlbmVycykgdW5zdWIoKTtcbiAgICAgIHRoaXMuc2ltTGlzdGVuZXJzID0gW107XG4gICAgfSk7XG5cbiAgICB0aGlzLnN5bmNGcm9tU3RhdGUoKTtcbiAgICB0aGlzLmdhbWUuZXZlbnRzLmVtaXQoJ3dhdGVyc2hlZFJlYWR5Jyk7XG4gIH1cblxuICBwcml2YXRlIGZpdENhbWVyYSh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0gfHwgdmlld1cgPD0gMCB8fCB2aWV3SCA8PSAwKSByZXR1cm47XG4gICAgLy8gUmVzZXJ2ZSBleGFjdCB2ZXJ0aWNhbCByb29tIGZvciB0b3AgZ2F1Z2UgYmFyIGFuZCBib3R0b20gcG9saWN5IGRvY2tcbiAgICBjb25zdCB0b3BSZXNlcnZlID0gdmlld0ggPCA0NTAgPyA0OCA6IDY2O1xuICAgIGNvbnN0IGJvdHRvbVJlc2VydmUgPSB2aWV3SCA8IDQ1MCA/IDYwIDogODg7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMTYwLCB2aWV3SCAtIHRvcFJlc2VydmUgLSBib3R0b21SZXNlcnZlKTtcbiAgICBjb25zdCB6b29tWCA9IHZpZXdXIC8gTUFQX1dJRFRIO1xuICAgIGNvbnN0IHpvb21ZID0gYXZhaWxIIC8gTUFQX0hFSUdIVDtcbiAgICBjb25zdCB6b29tID0gTWF0aC5taW4oem9vbVgsIHpvb21ZKTtcbiAgICBjYW0uc2V0Wm9vbSh6b29tKTtcbiAgICAvLyBPZmZzZXQgY2FtZXJhIHZlcnRpY2FsbHkgc28gdGhlIG1hcCBzaXRzIGNlbnRlcmVkIGJldHdlZW4gdG9wIGJhciBhbmQgYm90dG9tIGRvY2tcbiAgICBjb25zdCB2ZXJ0aWNhbE9mZnNldFdvcmxkID0gKGJvdHRvbVJlc2VydmUgLSB0b3BSZXNlcnZlKSAvICgyICogem9vbSk7XG4gICAgY2FtLmNlbnRlck9uKE1BUF9XSURUSCAvIDIsIE1BUF9IRUlHSFQgLyAyICsgdmVydGljYWxPZmZzZXRXb3JsZCk7XG4gIH1cblxuICBwcml2YXRlIGdldFNwcml0ZUtleUZvck5vZGUobm9kZTogTWFwTm9kZVN0YXRlKTogc3RyaW5nIHtcbiAgICBpZiAobm9kZS50eXBlID09PSAnZmFjdG9yeScpIHJldHVybiAnZmFjdG9yeSc7XG4gICAgaWYgKG5vZGUudHlwZSA9PT0gJ2hpZ2h3YXknKSByZXR1cm4gJ2hpZ2h3YXlfbm9kZSc7XG4gICAgaWYgKG5vZGUudHlwZSA9PT0gJ2Zhcm1sYW5kJykgcmV0dXJuICdmYXJtbGFuZF9ub2RlJztcbiAgICBpZiAobm9kZS50eXBlID09PSAndHJlYXRtZW50X3BhZCcpIHJldHVybiAndHJlYXRtZW50X3BsYW50JztcbiAgICByZXR1cm4gJ3Rvd25fbm9kZSc7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZU5vZGVWaXN1YWwobm9kZTogTWFwTm9kZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgeCA9IG5vZGUubnggKiBNQVBfV0lEVEg7XG4gICAgY29uc3QgeSA9IG5vZGUubnkgKiBNQVBfSEVJR0hUO1xuXG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHgsIHkpO1xuICAgIGNvbnRhaW5lci5zZXREZXB0aCgxMCArIE1hdGgucm91bmQobm9kZS5ueSAqIDEwKSk7XG5cbiAgICAvLyBTZWxlY3Rpb24gLyBlbGlnaWJpbGl0eSBoYWxvIHVuZGVybmVhdGggc3ByaXRlXG4gICAgY29uc3QgaGFsbyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAxMiwgODYsIDB4ZTZiNDNjLCAwLjApO1xuICAgIGhhbG8uc2V0U3Ryb2tlU3R5bGUoNSwgMHgxZDJhMjQsIDApO1xuICAgIGNvbnRhaW5lci5hZGQoaGFsbyk7XG5cbiAgICBjb25zdCBrZXkgPSB0aGlzLmdldFNwcml0ZUtleUZvck5vZGUobm9kZSk7XG4gICAgY29uc3QgYmFzZVNjYWxlID1cbiAgICAgIG5vZGUudHlwZSA9PT0gJ2ZhY3RvcnknXG4gICAgICAgID8gMC43OFxuICAgICAgICA6IG5vZGUudHlwZSA9PT0gJ3Rvd24nXG4gICAgICAgICAgPyAwLjg0XG4gICAgICAgICAgOiBub2RlLnR5cGUgPT09ICdmYXJtbGFuZCdcbiAgICAgICAgICAgID8gMC43NlxuICAgICAgICAgICAgOiBub2RlLnR5cGUgPT09ICdoaWdod2F5J1xuICAgICAgICAgICAgICA/IDAuNzJcbiAgICAgICAgICAgICAgOiAwLjcwO1xuXG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwga2V5KTtcbiAgICBzcHJpdGUuc2V0U2NhbGUoYmFzZVNjYWxlKTtcbiAgICBjb250YWluZXIuYWRkKHNwcml0ZSk7XG5cbiAgICAvLyBDb21wYWN0IHN0YXR1cyB0YWcgdW5kZXJuZWF0aCBub2RlXG4gICAgY29uc3QgYmFkZ2VCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCA3NCwgMTUyLCAyNiwgMHhmNmVmZTAsIDAuOTUpO1xuICAgIGJhZGdlQmcuc2V0U3Ryb2tlU3R5bGUoMi41LCAweDFkMmEyNCwgMSk7XG4gICAgY29uc3QgYmFkZ2VUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDc0LCBub2RlLm5hbWUuc3BsaXQoJyAnKVswXS50b1VwcGVyQ2FzZSgpLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdQb3N0ZXJNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjMWQyYTI0JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29udGFpbmVyLmFkZChbYmFkZ2VCZywgYmFkZ2VUZXh0XSk7XG5cbiAgICAvLyBQdWxzaW5nIHZpb2xhdGlvbiBhbGVydCBiYWRnZSAoYWJvdmUgZmFjdG9yaWVzKVxuICAgIGNvbnN0IGFsZXJ0R3JvdXAgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgLTk2KTtcbiAgICBjb25zdCBhbGVydEJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIDEzNCwgMzAsIDB4Yzg0YjMxLCAxKTtcbiAgICBhbGVydEJnLnNldFN0cm9rZVN0eWxlKDMsIDB4MWQyYTI0LCAxKTtcbiAgICBjb25zdCBhbGVydFR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnISBWSU9MQVRJT04gIScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1Bvc3RlckRpc3BsYXksIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICBjb2xvcjogJyNmNmVmZTAnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBhbGVydEdyb3VwLmFkZChbYWxlcnRCZywgYWxlcnRUeHRdKTtcbiAgICBhbGVydEdyb3VwLnNldFZpc2libGUoZmFsc2UpO1xuICAgIGNvbnRhaW5lci5hZGQoYWxlcnRHcm91cCk7XG5cbiAgICAvLyBJbnRlcmFjdGl2ZSBoaXQgYXJlYVxuICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZC56b25lKDAsIDAsIDE3NSwgMTY1KS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgY29udGFpbmVyLmFkZChoaXRab25lKTtcblxuICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdmVyJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBjb25zdCBjdXJyZW50ID0gdGhpcy5zaW0uZ2V0Tm9kZShub2RlLmlkKTtcbiAgICAgIGlmICghY3VycmVudCkgcmV0dXJuO1xuICAgICAgc3ByaXRlLnNldFNjYWxlKGJhc2VTY2FsZSAqIDEuMDcpO1xuICAgICAgdGhpcy5vbkhvdmVyTm9kZShjdXJyZW50LCBwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgfSk7XG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGNvbnN0IGN1cnJlbnQgPSB0aGlzLnNpbS5nZXROb2RlKG5vZGUuaWQpO1xuICAgICAgaWYgKGN1cnJlbnQpIHRoaXMub25Ib3Zlck5vZGUoY3VycmVudCwgcG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgIH0pO1xuICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICBzcHJpdGUuc2V0U2NhbGUoYmFzZVNjYWxlKTtcbiAgICAgIHRoaXMub25Ib3Zlck5vZGUobnVsbCwgMCwgMCk7XG4gICAgfSk7XG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBjb25zdCBjdXJyZW50ID0gdGhpcy5zaW0uZ2V0Tm9kZShub2RlLmlkKTtcbiAgICAgIGlmIChjdXJyZW50KSB0aGlzLm9uTm9kZUNsaWNrKGN1cnJlbnQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5ub2RlVmlzdWFscy5zZXQobm9kZS5pZCwge1xuICAgICAgbm9kZUlkOiBub2RlLmlkLFxuICAgICAgY29udGFpbmVyLFxuICAgICAgc3ByaXRlLFxuICAgICAgaGFsbyxcbiAgICAgIGJhZGdlQmcsXG4gICAgICBiYWRnZVRleHQsXG4gICAgICBhbGVydEdyb3VwLFxuICAgICAgYmFzZVNjYWxlLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVDcmlzaXNWaXN1YWwoKTogdm9pZCB7XG4gICAgdGhpcy5jcmlzaXNDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCk7XG4gICAgdGhpcy5jcmlzaXNDb250YWluZXIuc2V0RGVwdGgoMzUpO1xuICAgIHRoaXMuY3Jpc2lzQ29udGFpbmVyLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgdGhpcy5jcmlzaXNIYWxvID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDg4LCAweGM4NGIzMSwgMC4zNSk7XG4gICAgdGhpcy5jcmlzaXNIYWxvLnNldFN0cm9rZVN0eWxlKDUsIDB4ZTZiNDNjLCAxKTtcblxuICAgIGNvbnN0IHBpcGVTcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAncGlwZWxpbmVfcnVwdHVyZScpLnNldFNjYWxlKDAuNjgpO1xuXG4gICAgY29uc3QgdGFnQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgLTgyLCAxNjQsIDMyLCAweGI4MzIyNywgMSk7XG4gICAgdGFnQmcuc2V0U3Ryb2tlU3R5bGUoMywgMHgxZDJhMjQsIDEpO1xuICAgIGNvbnN0IHRhZ1R4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtODIsICdSVVBUVVJFISBDTElDSycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1Bvc3RlckRpc3BsYXksIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE3cHgnLFxuICAgICAgICBjb2xvcjogJyNmNmVmZTAnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZC56b25lKDAsIDAsIDE4MCwgMTgwKS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB0aGlzLm9uQ3Jpc2lzQ2xpY2soKSk7XG5cbiAgICB0aGlzLmNyaXNpc0NvbnRhaW5lci5hZGQoW3RoaXMuY3Jpc2lzSGFsbywgcGlwZVNwcml0ZSwgdGFnQmcsIHRhZ1R4dCwgaGl0Wm9uZV0pO1xuICB9XG5cbiAgcHJpdmF0ZSBpc05vZGVFbGlnaWJsZUZvclRvb2wobm9kZTogTWFwTm9kZVN0YXRlLCB0b29sOiBQb2xpY3lUb29sKTogYm9vbGVhbiB7XG4gICAgaWYgKCF0b29sKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRvb2wgPT09ICdjYXRhbHl0aWMnKSByZXR1cm4gbm9kZS50eXBlID09PSAnaGlnaHdheScgJiYgbm9kZS5sZXZlbCA8IG5vZGUubWF4TGV2ZWw7XG4gICAgaWYgKHRvb2wgPT09ICd3YXN0ZXdhdGVyJykgcmV0dXJuIG5vZGUudHlwZSA9PT0gJ3RyZWF0bWVudF9wYWQnICYmIG5vZGUubGV2ZWwgPCBub2RlLm1heExldmVsO1xuICAgIGlmICh0b29sID09PSAnZGR0JykgcmV0dXJuIG5vZGUudHlwZSA9PT0gJ2Zhcm1sYW5kJyAmJiBub2RlLmxldmVsIDwgbm9kZS5tYXhMZXZlbDtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwcml2YXRlIHN5bmNGcm9tU3RhdGUoKTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSB0aGlzLnNpbS5zdGF0ZTtcblxuICAgIC8vIDEuIFVwZGF0ZSBub2RlIHZpc3VhbHNcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2Ygc3Qubm9kZXMpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMubm9kZVZpc3VhbHMuZ2V0KG5vZGUuaWQpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBlbGlnaWJsZSA9IHRoaXMuaXNOb2RlRWxpZ2libGVGb3JUb29sKG5vZGUsIHN0LnNlbGVjdGVkVG9vbCk7XG5cbiAgICAgIGlmIChub2RlLnR5cGUgPT09ICd0cmVhdG1lbnRfcGFkJykge1xuICAgICAgICBpZiAobm9kZS5sZXZlbCA9PT0gMCkge1xuICAgICAgICAgIHZpcy5zcHJpdGUuc2V0QWxwaGEoMC40NSk7XG4gICAgICAgICAgdmlzLnNwcml0ZS5zZXRUaW50KDB4ZDljN2EzKTtcbiAgICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoJ0JVSUxEIFBBRCcpO1xuICAgICAgICAgIHZpcy5iYWRnZUJnLnNldEZpbGxTdHlsZSgweGVhZGNjMCwgMC45Nik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdmlzLnNwcml0ZS5zZXRBbHBoYSgxKTtcbiAgICAgICAgICB2aXMuc3ByaXRlLmNsZWFyVGludCgpO1xuICAgICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dCgnVFJFQVRNRU5UIE9OJyk7XG4gICAgICAgICAgdmlzLmJhZGdlQmcuc2V0RmlsbFN0eWxlKDB4Y2JlYWQ3LCAwLjk2KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChub2RlLnR5cGUgPT09ICdmYWN0b3J5Jykge1xuICAgICAgICB2aXMuYWxlcnRHcm91cC5zZXRWaXNpYmxlKG5vZGUuZmFjdG9yeVN0YXR1cyA9PT0gJ3Zpb2xhdGluZycpO1xuICAgICAgICBpZiAobm9kZS5mYWN0b3J5U3RhdHVzID09PSAnc2h1dGRvd24nKSB7XG4gICAgICAgICAgdmlzLnNwcml0ZS5zZXRUaW50KDB4N2M4NTgwKTtcbiAgICAgICAgICB2aXMuc3ByaXRlLnNldEFscGhhKDAuNzUpO1xuICAgICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dCgnU0hVVCBET1dOJyk7XG4gICAgICAgICAgdmlzLmJhZGdlQmcuc2V0RmlsbFN0eWxlKDB4ZDVkOGQ2LCAwLjk1KTtcbiAgICAgICAgfSBlbHNlIGlmIChub2RlLmZhY3RvcnlTdGF0dXMgPT09ICdjbGVhbicpIHtcbiAgICAgICAgICB2aXMuc3ByaXRlLmNsZWFyVGludCgpO1xuICAgICAgICAgIHZpcy5zcHJpdGUuc2V0QWxwaGEoMSk7XG4gICAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRUZXh0KCdDTEVBTiBURUNIJyk7XG4gICAgICAgICAgdmlzLmJhZGdlQmcuc2V0RmlsbFN0eWxlKDB4Y2JlYWQ3LCAwLjk2KTtcbiAgICAgICAgfSBlbHNlIGlmIChub2RlLmZhY3RvcnlTdGF0dXMgPT09ICdyZXRyb2ZpdHRpbmcnKSB7XG4gICAgICAgICAgdmlzLnNwcml0ZS5zZXRUaW50KDB4ZThmNWU5KTtcbiAgICAgICAgICB2aXMuc3ByaXRlLnNldEFscGhhKDEpO1xuICAgICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dChgUkVUUk9GSVQgKCR7bm9kZS5zdGF0dXNUaW1lclF1YXJ0ZXJzfVEpYCk7XG4gICAgICAgICAgdmlzLmJhZGdlQmcuc2V0RmlsbFN0eWxlKDB4ZjhlMWE2LCAwLjk2KTtcbiAgICAgICAgfSBlbHNlIGlmIChub2RlLmZhY3RvcnlTdGF0dXMgPT09ICdmaW5lZCcpIHtcbiAgICAgICAgICB2aXMuc3ByaXRlLmNsZWFyVGludCgpO1xuICAgICAgICAgIHZpcy5zcHJpdGUuc2V0QWxwaGEoMSk7XG4gICAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRUZXh0KGBGSU5FRCAoJHtub2RlLnN0YXR1c1RpbWVyUXVhcnRlcnN9USlgKTtcbiAgICAgICAgICB2aXMuYmFkZ2VCZy5zZXRGaWxsU3R5bGUoMHhmOGUxYTYsIDAuOTYpO1xuICAgICAgICB9IGVsc2UgaWYgKG5vZGUuZmFjdG9yeVN0YXR1cyA9PT0gJ3Zpb2xhdGluZycpIHtcbiAgICAgICAgICB2aXMuc3ByaXRlLnNldFRpbnQoMHhmZmM5YmUpO1xuICAgICAgICAgIHZpcy5zcHJpdGUuc2V0QWxwaGEoMSk7XG4gICAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRUZXh0KCdWSU9MQVRJTkchJyk7XG4gICAgICAgICAgdmlzLmJhZGdlQmcuc2V0RmlsbFN0eWxlKDB4ZjZjNGJjLCAwLjk4KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2aXMuc3ByaXRlLmNsZWFyVGludCgpO1xuICAgICAgICAgIHZpcy5zcHJpdGUuc2V0QWxwaGEoMSk7XG4gICAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRUZXh0KG5vZGUubmFtZS5zcGxpdCgnICcpWzBdLnRvVXBwZXJDYXNlKCkpO1xuICAgICAgICAgIHZpcy5iYWRnZUJnLnNldEZpbGxTdHlsZSgweGY2ZWZlMCwgMC45NSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAobm9kZS50eXBlID09PSAnaGlnaHdheScpIHtcbiAgICAgICAgaWYgKG5vZGUubGV2ZWwgPT09IDApIHtcbiAgICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoJ0xFQURFRCBIV1knKTtcbiAgICAgICAgICB2aXMuYmFkZ2VCZy5zZXRGaWxsU3R5bGUoMHhmOGUxYTYsIDAuOTUpO1xuICAgICAgICB9IGVsc2UgaWYgKG5vZGUubGV2ZWwgPT09IDEpIHtcbiAgICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoJ1VOTEVBREVEIEknKTtcbiAgICAgICAgICB2aXMuYmFkZ2VCZy5zZXRGaWxsU3R5bGUoMHhkM2VhZjIsIDAuOTYpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dCgnQ0FUQUxZVElDIElJJyk7XG4gICAgICAgICAgdmlzLmJhZGdlQmcuc2V0RmlsbFN0eWxlKDB4Y2JlYWQ3LCAwLjk2KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChub2RlLnR5cGUgPT09ICdmYXJtbGFuZCcpIHtcbiAgICAgICAgaWYgKG5vZGUubGV2ZWwgPT09IDApIHtcbiAgICAgICAgICB2aXMuYmFkZ2VUZXh0LnNldFRleHQoJ0REVCBSVU5PRkYnKTtcbiAgICAgICAgICB2aXMuYmFkZ2VCZy5zZXRGaWxsU3R5bGUoMHhmOGUxYTYsIDAuOTUpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHZpcy5iYWRnZVRleHQuc2V0VGV4dCgnRERUIEJBTk5FRCcpO1xuICAgICAgICAgIHZpcy5iYWRnZUJnLnNldEZpbGxTdHlsZSgweGNiZWFkNywgMC45Nik7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAobm9kZS50eXBlID09PSAndG93bicpIHtcbiAgICAgICAgdmlzLmJhZGdlVGV4dC5zZXRUZXh0KG5vZGUuaWQgPT09ICd0b3duX2NlbnRyYWwnID8gJ0NMRUFSVklFVycgOiAnSEFSQk9SIFRPV04nKTtcbiAgICAgICAgdmlzLmJhZGdlQmcuc2V0RmlsbFN0eWxlKDB4ZjZlZmUwLCAwLjkyKTtcbiAgICAgIH1cblxuICAgICAgLy8gSGlnaGxpZ2h0IGVsaWdpYmxlIG5vZGVzIHdoZW4gYSBwb2xpY3kgdG9vbCBpcyBzZWxlY3RlZFxuICAgICAgaWYgKGVsaWdpYmxlKSB7XG4gICAgICAgIHZpcy5oYWxvLnNldEZpbGxTdHlsZSgweGU2YjQzYywgMC4zNik7XG4gICAgICAgIHZpcy5oYWxvLnNldFN0cm9rZVN0eWxlKDUsIDB4MmU3ZDViLCAxKTtcbiAgICAgIH0gZWxzZSBpZiAobm9kZS50eXBlID09PSAnZmFjdG9yeScgJiYgbm9kZS5mYWN0b3J5U3RhdHVzID09PSAndmlvbGF0aW5nJykge1xuICAgICAgICB2aXMuaGFsby5zZXRGaWxsU3R5bGUoMHhjODRiMzEsIDAuMzApO1xuICAgICAgICB2aXMuaGFsby5zZXRTdHJva2VTdHlsZSg1LCAweGM4NGIzMSwgMSk7XG4gICAgICB9IGVsc2UgaWYgKG5vZGUudHlwZSA9PT0gJ3RyZWF0bWVudF9wYWQnICYmIG5vZGUubGV2ZWwgPT09IDApIHtcbiAgICAgICAgdmlzLmhhbG8uc2V0RmlsbFN0eWxlKDB4MjQ3YmEwLCAwLjE0KTtcbiAgICAgICAgdmlzLmhhbG8uc2V0U3Ryb2tlU3R5bGUoMywgMHgyNDdiYTAsIDAuNzUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLmhhbG8uc2V0RmlsbFN0eWxlKDB4ZTZiNDNjLCAwKTtcbiAgICAgICAgdmlzLmhhbG8uc2V0U3Ryb2tlU3R5bGUoMCwgMHgxZDJhMjQsIDApO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIFVwZGF0ZSBwaXBlbGluZSBydXB0dXJlIGNyaXNpcyBtYXJrZXJcbiAgICBpZiAoc3QuYWN0aXZlQ3Jpc2lzKSB7XG4gICAgICB0aGlzLmNyaXNpc0NvbnRhaW5lci5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy5jcmlzaXNDb250YWluZXIuc2V0UG9zaXRpb24oXG4gICAgICAgIHN0LmFjdGl2ZUNyaXNpcy5zaXRlLm54ICogTUFQX1dJRFRILFxuICAgICAgICBzdC5hY3RpdmVDcmlzaXMuc2l0ZS5ueSAqIE1BUF9IRUlHSFRcbiAgICAgICk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY3Jpc2lzQ29udGFpbmVyLnNldFZpc2libGUoZmFsc2UpO1xuICAgIH1cblxuICAgIC8vIDMuIER5bmFtaWMgYW1iZXIgc21vZyB2ZWlsIGJhc2VkIG9uIEFpciBRdWFsaXR5ICgzNCUgLT4gfjAuMzQgYWxwaGEsIDg1JSsgLT4gMC4wKVxuICAgIGNvbnN0IHNtb2dGYWN0b3IgPSBQaGFzZXIuTWF0aC5DbGFtcCgoODYgLSBzdC5haXJRdWFsaXR5KSAvIDY4LCAwLCAxKTtcbiAgICB0aGlzLnNtb2dPdmVybGF5LnNldEFscGhhKHNtb2dGYWN0b3IgKiAwLjM2KTtcblxuICAgIC8vIDQuIFJlZHJhdyBtdXJreSBicm93bi1ncmVlbiByaXZlciB0aW50IGJhc2VkIG9uIFJpdmVyIENsYXJpdHlcbiAgICB0aGlzLmRyYXdNdXJreVJpdmVyKHN0LnJpdmVyQ2xhcml0eSwgQm9vbGVhbihzdC5hY3RpdmVDcmlzaXMpKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd011cmt5Uml2ZXIoY2xhcml0eTogbnVtYmVyLCBoYXNDcmlzaXM6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11cmt5Uml2ZXJHZnguY2xlYXIoKTtcbiAgICBjb25zdCBtdXJraW5lc3MgPSBQaGFzZXIuTWF0aC5DbGFtcCgoODQgLSBjbGFyaXR5KSAvIDY4LCAwLCAxKTtcbiAgICBjb25zdCBhbHBoYSA9IE1hdGgubWluKDAuMzIsIG11cmtpbmVzcyAqIDAuMjQgKyAoaGFzQ3Jpc2lzID8gMC4wOSA6IDApKTtcbiAgICBpZiAoYWxwaGEgPD0gMC4wMTUpIHJldHVybjtcblxuICAgIGNvbnN0IGNvbG9yID0gaGFzQ3Jpc2lzID8gMHg1YzQyMjMgOiAweDZiNmEyYztcbiAgICB0aGlzLm11cmt5Uml2ZXJHZnguZmlsbFN0eWxlKGNvbG9yLCBhbHBoYSk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBSSVZFUl9XQVlQT0lOVFMubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgICBjb25zdCBhID0gUklWRVJfV0FZUE9JTlRTW2ldO1xuICAgICAgY29uc3QgYiA9IFJJVkVSX1dBWVBPSU5UU1tpICsgMV07XG4gICAgICBjb25zdCBzdGVwcyA9IDY7XG4gICAgICBmb3IgKGxldCBzID0gMDsgcyA8IHN0ZXBzOyBzKyspIHtcbiAgICAgICAgY29uc3QgdCA9IHMgLyBzdGVwcztcbiAgICAgICAgY29uc3QgeCA9IFBoYXNlci5NYXRoLkxpbmVhcihhLm54LCBiLm54LCB0KSAqIE1BUF9XSURUSDtcbiAgICAgICAgY29uc3QgeSA9IFBoYXNlci5NYXRoLkxpbmVhcihhLm55LCBiLm55LCB0KSAqIE1BUF9IRUlHSFQ7XG4gICAgICAgIGNvbnN0IHIgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYS53aWR0aCwgYi53aWR0aCwgdCkgKiAwLjQyO1xuICAgICAgICB0aGlzLm11cmt5Uml2ZXJHZnguZmlsbENpcmNsZSh4LCB5LCByKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KGV2OiBTaW1GZWVkYmFja0V2ZW50KTogdm9pZCB7XG4gICAgY29uc3QgeCA9IGV2Lm54ICogTUFQX1dJRFRIO1xuICAgIGNvbnN0IHkgPSBldi5ueSAqIE1BUF9IRUlHSFQgLSA1NTtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgZXYudGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnUG9zdGVyRGlzcGxheSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjZweCcsXG4gICAgICAgIGNvbG9yOiAnI2Y2ZWZlMCcsXG4gICAgICAgIHN0cm9rZTogJyMxZDJhMjQnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDYsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogZXYuY29sb3IsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogNCB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDUwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiB5IC0gNTYsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxNDUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjEsIGRlbHRhIC8gMTAwMCk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcblxuICAgIC8vIFN0ZXAgc2ltdWxhdGlvblxuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuXG4gICAgY29uc3Qgc3QgPSB0aGlzLnNpbS5zdGF0ZTtcblxuICAgIC8vIEFuaW1hdGUgdmlvbGF0aW9uIGJvdW5jZSAmIGNyaXNpcyBoYWxvIHB1bHNlXG4gICAgZm9yIChjb25zdCBub2RlIG9mIHN0Lm5vZGVzKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLm5vZGVWaXN1YWxzLmdldChub2RlLmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIGlmIChub2RlLnR5cGUgPT09ICdmYWN0b3J5JyAmJiBub2RlLmZhY3RvcnlTdGF0dXMgPT09ICd2aW9sYXRpbmcnKSB7XG4gICAgICAgIHZpcy5hbGVydEdyb3VwLnkgPSAtOTggKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNykgKiA2O1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuaXNOb2RlRWxpZ2libGVGb3JUb29sKG5vZGUsIHN0LnNlbGVjdGVkVG9vbCkpIHtcbiAgICAgICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDYpICogMC4wNjtcbiAgICAgICAgdmlzLmhhbG8uc2V0U2NhbGUocHVsc2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLmhhbG8uc2V0U2NhbGUoMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHN0LmFjdGl2ZUNyaXNpcykge1xuICAgICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDgpICogMC4xNDtcbiAgICAgIHRoaXMuY3Jpc2lzSGFsby5zZXRTY2FsZShwdWxzZSk7XG4gICAgfVxuXG4gICAgLy8gRHJhdyBzdWJ0bGUgc3BhcmtsaW5nIHJpdmVyIHJpcHBsZXMgd2hlbiBjbGFyaXR5ID4gNDUlXG4gICAgdGhpcy5yaXBwbGVHZnguY2xlYXIoKTtcbiAgICBpZiAoc3Qucml2ZXJDbGFyaXR5ID4gNDIpIHtcbiAgICAgIGNvbnN0IHNwYXJrbGVBbHBoYSA9IFBoYXNlci5NYXRoLkNsYW1wKChzdC5yaXZlckNsYXJpdHkgLSA0MikgLyA0OCwgMCwgMC43KTtcbiAgICAgIHRoaXMucmlwcGxlR2Z4LmxpbmVTdHlsZSgzLCAweGU4ZjhmZiwgc3BhcmtsZUFscGhhKTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDwgUklWRVJfV0FZUE9JTlRTLmxlbmd0aCAtIDE7IGkgKz0gMikge1xuICAgICAgICBjb25zdCB3cCA9IFJJVkVSX1dBWVBPSU5UU1tpXTtcbiAgICAgICAgY29uc3QgcnggPSB3cC5ueCAqIE1BUF9XSURUSCArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAyICsgaSkgKiAxNDtcbiAgICAgICAgY29uc3QgcnkgPSB3cC5ueSAqIE1BUF9IRUlHSFQgKyBNYXRoLmNvcyh0aGlzLmFuaW1UaW1lICogMS41ICsgaSkgKiA2O1xuICAgICAgICB0aGlzLnJpcHBsZUdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy5yaXBwbGVHZngubW92ZVRvKHJ4IC0gMTQsIHJ5KTtcbiAgICAgICAgdGhpcy5yaXBwbGVHZngubGluZVRvKHJ4ICsgMTQsIHJ5KTtcbiAgICAgICAgdGhpcy5yaXBwbGVHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNwYXduIGZhY3Rvcnkgc21vZyAvIGhpZ2h3YXkgZXhoYXVzdCAvIG9pbCBzbGljayBwYXJ0aWNsZXNcbiAgICB0aGlzLnNtb2tlU3Bhd25UaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy5zbW9rZVNwYXduVGltZXIgPj0gMC4zNCAmJiB0aGlzLnNtb2dQdWZmcy5sZW5ndGggPCAzNikge1xuICAgICAgdGhpcy5zbW9rZVNwYXduVGltZXIgPSAwO1xuICAgICAgZm9yIChjb25zdCBub2RlIG9mIHN0Lm5vZGVzKSB7XG4gICAgICAgIGlmIChub2RlLnR5cGUgPT09ICdmYWN0b3J5JyAmJiBub2RlLmZhY3RvcnlTdGF0dXMgIT09ICdzaHV0ZG93bicpIHtcbiAgICAgICAgICBjb25zdCBpc0NsZWFuID0gbm9kZS5mYWN0b3J5U3RhdHVzID09PSAnY2xlYW4nO1xuICAgICAgICAgIGlmIChpc0NsZWFuICYmIE1hdGgucmFuZG9tKCkgPiAwLjM1KSBjb250aW51ZTtcbiAgICAgICAgICB0aGlzLnNwYXduU21va2VQdWZmKFxuICAgICAgICAgICAgbm9kZS5ueCAqIE1BUF9XSURUSCAtIDI0ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTgsXG4gICAgICAgICAgICBub2RlLm55ICogTUFQX0hFSUdIVCAtIDY0LFxuICAgICAgICAgICAgaXNDbGVhblxuICAgICAgICAgICk7XG4gICAgICAgIH0gZWxzZSBpZiAobm9kZS50eXBlID09PSAnaGlnaHdheScgJiYgbm9kZS5sZXZlbCA8IDIgJiYgTWF0aC5yYW5kb20oKSA8IDAuNDUpIHtcbiAgICAgICAgICB0aGlzLnNwYXduU21va2VQdWZmKFxuICAgICAgICAgICAgbm9kZS5ueCAqIE1BUF9XSURUSCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDMyLFxuICAgICAgICAgICAgbm9kZS5ueSAqIE1BUF9IRUlHSFQgLSAxNixcbiAgICAgICAgICAgIGZhbHNlXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKHN0LmFjdGl2ZUNyaXNpcykge1xuICAgICAgICB0aGlzLnNwYXduU21va2VQdWZmKFxuICAgICAgICAgIHN0LmFjdGl2ZUNyaXNpcy5zaXRlLm54ICogTUFQX1dJRFRILFxuICAgICAgICAgIHN0LmFjdGl2ZUNyaXNpcy5zaXRlLm55ICogTUFQX0hFSUdIVCArIDEyLFxuICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgIDB4NGEyZjE1XG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHNtb2tlIHB1ZmZzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc21vZ1B1ZmZzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5zbW9nUHVmZnNbaV07XG4gICAgICBwLmFnZSArPSBkdDtcbiAgICAgIGlmIChwLmFnZSA+PSBwLmxpZmUpIHtcbiAgICAgICAgcC5nZnguZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnNtb2dQdWZmcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgdCA9IHAuYWdlIC8gcC5saWZlO1xuICAgICAgcC5nZngueCA9IHAub3JpZ2luWCArIHAudnggKiBwLmFnZTtcbiAgICAgIHAuZ2Z4LnkgPSBwLm9yaWdpblkgKyBwLnZ5ICogcC5hZ2U7XG4gICAgICBwLmdmeC5zZXRTY2FsZSgwLjcgKyB0ICogMS42KTtcbiAgICAgIHAuZ2Z4LnNldEFscGhhKCgxIC0gdCkgKiAocC5pc1N0ZWFtID8gMC4zOCA6IDAuNTYpKTtcbiAgICB9XG5cbiAgICAvLyBTcGF3biBsZWFwaW5nIHNpbHZlciByaXZlciBmaXNoIGFzIFJpdmVyIENsYXJpdHkgY2xpbWJzIGFib3ZlIDUwJVxuICAgIGlmIChzdC5yaXZlckNsYXJpdHkgPj0gNTAgJiYgIXN0LmFjdGl2ZUNyaXNpcykge1xuICAgICAgdGhpcy5maXNoU3Bhd25UaW1lciArPSBkdDtcbiAgICAgIGNvbnN0IGludGVydmFsID0gUGhhc2VyLk1hdGguTGluZWFyKDMuMiwgMC45LCBQaGFzZXIuTWF0aC5DbGFtcCgoc3Qucml2ZXJDbGFyaXR5IC0gNTApIC8gNDAsIDAsIDEpKTtcbiAgICAgIGlmICh0aGlzLmZpc2hTcGF3blRpbWVyID49IGludGVydmFsICYmIHRoaXMuZmlzaFBvb2wubGVuZ3RoIDwgNCkge1xuICAgICAgICB0aGlzLmZpc2hTcGF3blRpbWVyID0gMDtcbiAgICAgICAgdGhpcy5zcGF3bkxlYXBpbmdGaXNoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQW5pbWF0ZSBsZWFwaW5nIGZpc2ggYWxvbmcgcGFyYWJvbGljIHdhdGVyIGp1bXAgYXJjXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuZmlzaFBvb2wubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGYgPSB0aGlzLmZpc2hQb29sW2ldO1xuICAgICAgZi5hZ2UgKz0gZHQ7XG4gICAgICBpZiAoZi5hZ2UgPj0gZi5kdXJhdGlvbikge1xuICAgICAgICBmLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuZmlzaFBvb2wuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHQgPSBmLmFnZSAvIGYuZHVyYXRpb247XG4gICAgICBjb25zdCBhcmMgPSBNYXRoLnNpbih0ICogTWF0aC5QSSk7XG4gICAgICBmLnNwcml0ZS54ID0gZi5zdGFydFggKyBmLmRpciAqICh0IC0gMC41KSAqIDcwO1xuICAgICAgZi5zcHJpdGUueSA9IGYuc3RhcnRZIC0gYXJjICogNDg7XG4gICAgICBmLnNwcml0ZS5zZXRSb3RhdGlvbihmLmRpciAqICgodCAtIDAuNSkgKiAxLjEpKTtcbiAgICAgIGYuc3ByaXRlLnNldEFscGhhKE1hdGguc2luKHQgKiBNYXRoLlBJKSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blNtb2tlUHVmZih4OiBudW1iZXIsIHk6IG51bWJlciwgaXNTdGVhbTogYm9vbGVhbiwgb3ZlcnJpZGVDb2xvcj86IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNvbG9yID0gb3ZlcnJpZGVDb2xvciA/PyAoaXNTdGVhbSA/IDB4ZjZlZmUwIDogMHg1YzRhMzUpO1xuICAgIGNvbnN0IGdmeCA9IHRoaXMuYWRkLmNpcmNsZSh4LCB5LCAxMiwgY29sb3IsIDAuNSk7XG4gICAgZ2Z4LnNldERlcHRoKDI4KTtcbiAgICB0aGlzLnNtb2dQdWZmcy5wdXNoKHtcbiAgICAgIGdmeCxcbiAgICAgIG9yaWdpblg6IHgsXG4gICAgICBvcmlnaW5ZOiB5LFxuICAgICAgYWdlOiAwLFxuICAgICAgbGlmZTogMi4xICsgTWF0aC5yYW5kb20oKSAqIDAuOSxcbiAgICAgIHZ4OiAxOCArIE1hdGgucmFuZG9tKCkgKiAxNCxcbiAgICAgIHZ5OiAtKDI0ICsgTWF0aC5yYW5kb20oKSAqIDE2KSxcbiAgICAgIGlzU3RlYW0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduTGVhcGluZ0Zpc2goKTogdm9pZCB7XG4gICAgY29uc3Qgd3AgPSBSSVZFUl9XQVlQT0lOVFNbMiArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIChSSVZFUl9XQVlQT0lOVFMubGVuZ3RoIC0gMykpXTtcbiAgICBjb25zdCB4ID0gd3AubnggKiBNQVBfV0lEVEggKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAzMDtcbiAgICBjb25zdCB5ID0gd3AubnkgKiBNQVBfSEVJR0hUICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTY7XG4gICAgY29uc3QgZGlyID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/IDEgOiAtMTtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSh4LCB5LCAncml2ZXJfZmlzaCcpLnNldFNjYWxlKDAuMjQpLnNldERlcHRoKDI1KTtcbiAgICBzcHJpdGUuc2V0RmxpcFgoZGlyIDwgMCk7XG4gICAgdGhpcy5maXNoUG9vbC5wdXNoKHtcbiAgICAgIHNwcml0ZSxcbiAgICAgIHN0YXJ0WDogeCxcbiAgICAgIHN0YXJ0WTogeSxcbiAgICAgIGFnZTogMCxcbiAgICAgIGR1cmF0aW9uOiAxLjA1LFxuICAgICAgZGlyLFxuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQge1xuICBDT1NUUyxcbiAgQ1JJU0lTX1NJVEVTLFxuICBFTVBMT1lNRU5UX0ZMT09SLFxuICBJTklUSUFMX05PREVTLFxuICBRVUFSVEVSX0RVUkFUSU9OX1NFQyxcbiAgVEFSR0VUX0FJUixcbiAgVEFSR0VUX1dBVEVSLFxuICBUT1RBTF9RVUFSVEVSUyxcbiAgZm9ybWF0UXVhcnRlcixcbn0gZnJvbSAnLi4vZGF0YS93YXRlcnNoZWQnO1xuaW1wb3J0IHtcbiAgTWFwTm9kZVN0YXRlLFxuICBQb2xpY3lUb29sLFxuICBTaW11bGF0aW9uU3RhdGUsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW1GZWVkYmFja0V2ZW50IHtcbiAgdGV4dDogc3RyaW5nO1xuICBjb2xvcjogc3RyaW5nO1xuICBueDogbnVtYmVyO1xuICBueTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgV2F0ZXJzaGVkU2ltIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgcHVibGljIHN0YXRlOiBTaW11bGF0aW9uU3RhdGU7XG4gIHByaXZhdGUgdmlvbGF0aW9uQ29vbGRvd25RdWFydGVycyA9IDE7XG4gIHByaXZhdGUgdHJpZ2dlcmVkQ3Jpc2VzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gIHByaXZhdGUgZmlzaE1pbGVzdG9uZUFubm91bmNlZCA9IGZhbHNlO1xuICBwcml2YXRlIGFpck1pbGVzdG9uZUFubm91bmNlZCA9IGZhbHNlO1xuICBwcml2YXRlIHdhdGVyTWlsZXN0b25lQW5ub3VuY2VkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUoJ3RpdGxlJywgMCk7XG4gIH1cblxuICBhc3luYyBsb2FkQmVzdFNjb3JlKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IHNhdmVkID0gYXdhaXQgbG9hZFN0YXRlPG51bWJlcj4oJ2NsZWFyX3NraWVzXzE5NzBfYmVzdCcsIDApO1xuICAgIGlmIChOdW1iZXIuaXNGaW5pdGUoc2F2ZWQpICYmIHNhdmVkID4gdGhpcy5zdGF0ZS5iZXN0U2NvcmUpIHtcbiAgICAgIHRoaXMuc3RhdGUuYmVzdFNjb3JlID0gc2F2ZWQ7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRlKHNjcmVlbjogJ3RpdGxlJyB8ICdwbGF5aW5nJywgYmVzdFNjb3JlOiBudW1iZXIpOiBTaW11bGF0aW9uU3RhdGUge1xuICAgIGNvbnN0IG5vZGVzOiBNYXBOb2RlU3RhdGVbXSA9IElOSVRJQUxfTk9ERVMubWFwKChjZmcpID0+ICh7XG4gICAgICAuLi5jZmcsXG4gICAgICBmYWN0b3J5U3RhdHVzOiAncG9sbHV0aW5nJyxcbiAgICAgIHN0YXR1c1RpbWVyUXVhcnRlcnM6IDAsXG4gICAgICBsZXZlbDogMCxcbiAgICAgIG1heExldmVsOiBjZmcudHlwZSA9PT0gJ2hpZ2h3YXknID8gMiA6IGNmZy50eXBlID09PSAnZmFybWxhbmQnIHx8IGNmZy50eXBlID09PSAndHJlYXRtZW50X3BhZCcgPyAxIDogMCxcbiAgICB9KSk7XG5cbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuLFxuICAgICAgd29uOiBmYWxzZSxcbiAgICAgIGVuZFJlYXNvbjogJycsXG4gICAgICBhaXJRdWFsaXR5OiAzNCxcbiAgICAgIHJpdmVyQ2xhcml0eTogMzAsXG4gICAgICBlbXBsb3ltZW50OiA4MixcbiAgICAgIGJ1ZGdldDogNDUwLFxuICAgICAgcXVhcnRlckluZGV4OiAwLFxuICAgICAgcXVhcnRlclByb2dyZXNzOiAwLFxuICAgICAgc3BlZWQ6IDEsXG4gICAgICBzZWxlY3RlZFRvb2w6IG51bGwsXG4gICAgICBub2RlcyxcbiAgICAgIGFjdGl2ZUNyaXNpczogbnVsbCxcbiAgICAgIGNyaXNlc1Jlc29sdmVkOiAwLFxuICAgICAgdmlvbGF0aW9uc0hhbmRsZWQ6IDAsXG4gICAgICBzdGFuZGFyZHNEZXBsb3llZDogMCxcbiAgICAgIHNjb3JlOiAwLFxuICAgICAgYmVzdFNjb3JlLFxuICAgIH07XG4gIH1cblxuICBzdGFydE5ld1Rlcm0oKTogdm9pZCB7XG4gICAgdGhpcy52aW9sYXRpb25Db29sZG93blF1YXJ0ZXJzID0gMTtcbiAgICB0aGlzLnRyaWdnZXJlZENyaXNlcy5jbGVhcigpO1xuICAgIHRoaXMuZmlzaE1pbGVzdG9uZUFubm91bmNlZCA9IGZhbHNlO1xuICAgIHRoaXMuYWlyTWlsZXN0b25lQW5ub3VuY2VkID0gZmFsc2U7XG4gICAgdGhpcy53YXRlck1pbGVzdG9uZUFubm91bmNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgncGxheWluZycsIHRoaXMuc3RhdGUuYmVzdFNjb3JlKTtcbiAgICB0aGlzLmVtaXQoJ3Rlcm1TdGFydGVkJywgdGhpcy5zdGF0ZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1dlbGNvbWUsIERpcmVjdG9yISBSZWFjaCA4MCUgQWlyICYgUml2ZXIgQ2xhcml0eSBieSBRNCAxOTc1LicpO1xuICB9XG5cbiAgc2V0U3BlZWQoc3BlZWQ6IDAgfCAxIHwgMik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5zcGVlZCA9IHNwZWVkO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICB0b2dnbGVQYXVzZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUuc3BlZWQgPSB0aGlzLnN0YXRlLnNwZWVkID09PSAwID8gMSA6IDA7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHNlbGVjdFRvb2wodG9vbDogUG9saWN5VG9vbCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZFRvb2wgPSB0aGlzLnN0YXRlLnNlbGVjdGVkVG9vbCA9PT0gdG9vbCA/IG51bGwgOiB0b29sO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBnZXROb2RlKGlkOiBzdHJpbmcpOiBNYXBOb2RlU3RhdGUgfCB1bmRlZmluZWQge1xuICAgIHJldHVybiB0aGlzLnN0YXRlLm5vZGVzLmZpbmQoKG4pID0+IG4uaWQgPT09IGlkKTtcbiAgfVxuXG4gIC8qKiBDb21wdXRlIHRhcmdldCBBaXIgUXVhbGl0eSAmIFJpdmVyIENsYXJpdHkgZXF1aWxpYnJpdW0gZnJvbSBjdXJyZW50IG1hcCBzdGF0ZSAqL1xuICBjb21wdXRlRXF1aWxpYnJpdW0oKTogeyB0YXJnZXRBaXI6IG51bWJlcjsgdGFyZ2V0V2F0ZXI6IG51bWJlciB9IHtcbiAgICBsZXQgYWlyUG9sbHV0aW9uID0gMDtcbiAgICBsZXQgd2F0ZXJQb2xsdXRpb24gPSAwO1xuICAgIGxldCB0cmVhdG1lbnRCb251cyA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5zdGF0ZS5ub2Rlcykge1xuICAgICAgaWYgKG5vZGUudHlwZSA9PT0gJ2ZhY3RvcnknKSB7XG4gICAgICAgIGxldCBmYWN0b3IgPSAxLjA7XG4gICAgICAgIGlmIChub2RlLmZhY3RvcnlTdGF0dXMgPT09ICd2aW9sYXRpbmcnKSBmYWN0b3IgPSAxLjI1O1xuICAgICAgICBlbHNlIGlmIChub2RlLmZhY3RvcnlTdGF0dXMgPT09ICdmaW5lZCcpIGZhY3RvciA9IDAuNjU7XG4gICAgICAgIGVsc2UgaWYgKG5vZGUuZmFjdG9yeVN0YXR1cyA9PT0gJ3JldHJvZml0dGluZycpIGZhY3RvciA9IDAuNjtcbiAgICAgICAgZWxzZSBpZiAobm9kZS5mYWN0b3J5U3RhdHVzID09PSAnY2xlYW4nKSBmYWN0b3IgPSAwLjE0O1xuICAgICAgICBlbHNlIGlmIChub2RlLmZhY3RvcnlTdGF0dXMgPT09ICdzaHV0ZG93bicpIGZhY3RvciA9IDA7XG5cbiAgICAgICAgYWlyUG9sbHV0aW9uICs9IG5vZGUuYWlySW1wYWN0ICogZmFjdG9yO1xuICAgICAgICB3YXRlclBvbGx1dGlvbiArPSBub2RlLndhdGVySW1wYWN0ICogZmFjdG9yO1xuICAgICAgfSBlbHNlIGlmIChub2RlLnR5cGUgPT09ICdoaWdod2F5Jykge1xuICAgICAgICBjb25zdCBmYWN0b3IgPSBub2RlLmxldmVsID09PSAwID8gMS4wIDogbm9kZS5sZXZlbCA9PT0gMSA/IDAuNDggOiAwLjEyO1xuICAgICAgICBhaXJQb2xsdXRpb24gKz0gbm9kZS5haXJJbXBhY3QgKiBmYWN0b3I7XG4gICAgICB9IGVsc2UgaWYgKG5vZGUudHlwZSA9PT0gJ2Zhcm1sYW5kJykge1xuICAgICAgICBjb25zdCBmYWN0b3IgPSBub2RlLmxldmVsID09PSAwID8gMS4wIDogMC4xMjtcbiAgICAgICAgd2F0ZXJQb2xsdXRpb24gKz0gbm9kZS53YXRlckltcGFjdCAqIGZhY3RvcjtcbiAgICAgIH0gZWxzZSBpZiAobm9kZS50eXBlID09PSAndHJlYXRtZW50X3BhZCcgJiYgbm9kZS5sZXZlbCA+IDApIHtcbiAgICAgICAgdHJlYXRtZW50Qm9udXMgKz0gMTg7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUmF3IGNsZWFuIGJhc2VsaW5lIGlzIDk4OyBzdWJ0cmFjdCBhY3RpdmUgcG9sbHV0aW9uLCBhZGQgdHJlYXRtZW50IGZpbHRyYXRpb25cbiAgICBjb25zdCB0YXJnZXRBaXIgPSBNYXRoLm1heCg4LCBNYXRoLm1pbig5OCwgOTggLSBhaXJQb2xsdXRpb24pKTtcbiAgICBjb25zdCBlZmZlY3RpdmVXYXRlclBvbGx1dGlvbiA9IE1hdGgubWF4KDAsIHdhdGVyUG9sbHV0aW9uIC0gdHJlYXRtZW50Qm9udXMpO1xuICAgIGNvbnN0IHRhcmdldFdhdGVyID0gTWF0aC5tYXgoOCwgTWF0aC5taW4oOTgsIDk4IC0gZWZmZWN0aXZlV2F0ZXJQb2xsdXRpb24pKTtcbiAgICByZXR1cm4geyB0YXJnZXRBaXIsIHRhcmdldFdhdGVyIH07XG4gIH1cblxuICAvKiogQWR2YW5jZSBzaW11bGF0aW9uIGJ5IGR0IHJlYWwgc2Vjb25kcyAqL1xuICBzdGVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnNwZWVkID09PSAwIHx8IGR0IDw9IDApIHJldHVybjtcblxuICAgIGNvbnN0IHNpbUR0ID0gZHQgKiB0aGlzLnN0YXRlLnNwZWVkO1xuXG4gICAgLy8gMS4gQWR2YW5jZSBxdWFydGVyIGNsb2NrXG4gICAgdGhpcy5zdGF0ZS5xdWFydGVyUHJvZ3Jlc3MgKz0gc2ltRHQgLyBRVUFSVEVSX0RVUkFUSU9OX1NFQztcbiAgICB3aGlsZSAodGhpcy5zdGF0ZS5xdWFydGVyUHJvZ3Jlc3MgPj0gMSAtIDFlLTYpIHtcbiAgICAgIHRoaXMuc3RhdGUucXVhcnRlclByb2dyZXNzID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5xdWFydGVyUHJvZ3Jlc3MgLSAxKTtcbiAgICAgIHRoaXMub25RdWFydGVyRW5kKCk7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDIuIFNtb290aGx5IGRyaWZ0IEFpciBRdWFsaXR5IGFuZCBSaXZlciBDbGFyaXR5IHRvd2FyZCBlcXVpbGlicml1bVxuICAgIGNvbnN0IHsgdGFyZ2V0QWlyLCB0YXJnZXRXYXRlciB9ID0gdGhpcy5jb21wdXRlRXF1aWxpYnJpdW0oKTtcbiAgICBjb25zdCBkcmlmdFJhdGUgPSAwLjI4ICogc2ltRHQ7XG4gICAgdGhpcy5zdGF0ZS5haXJRdWFsaXR5ICs9ICh0YXJnZXRBaXIgLSB0aGlzLnN0YXRlLmFpclF1YWxpdHkpICogTWF0aC5taW4oMSwgZHJpZnRSYXRlKTtcbiAgICB0aGlzLnN0YXRlLnJpdmVyQ2xhcml0eSArPSAodGFyZ2V0V2F0ZXIgLSB0aGlzLnN0YXRlLnJpdmVyQ2xhcml0eSkgKiBNYXRoLm1pbigxLCBkcmlmdFJhdGUpO1xuXG4gICAgLy8gMy4gQWN0aXZlIFBpcGVsaW5lIFJ1cHR1cmUgZHJhaW5zIFJpdmVyIENsYXJpdHkgcmFwaWRseVxuICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpcykge1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMuZWxhcHNlZFNlYyArPSBzaW1EdDtcbiAgICAgIHRoaXMuc3RhdGUucml2ZXJDbGFyaXR5ID0gTWF0aC5tYXgoNSwgdGhpcy5zdGF0ZS5yaXZlckNsYXJpdHkgLSAzLjQgKiBzaW1EdCk7XG4gICAgfVxuXG4gICAgLy8gNC4gTWlsZXN0b25lc1xuICAgIGlmICghdGhpcy5maXNoTWlsZXN0b25lQW5ub3VuY2VkICYmIHRoaXMuc3RhdGUucml2ZXJDbGFyaXR5ID49IDU1KSB7XG4gICAgICB0aGlzLmZpc2hNaWxlc3RvbmVBbm5vdW5jZWQgPSB0cnVlO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3BsYXNoJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1JpdmVyIENsYXJpdHkgNTUlKyBcdTIwMTQgU2lsdmVyIHRyb3V0IGFyZSByZXR1cm5pbmcgdG8gdGhlIHdhdGVyc2hlZCEnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmFpck1pbGVzdG9uZUFubm91bmNlZCAmJiB0aGlzLnN0YXRlLmFpclF1YWxpdHkgPj0gVEFSR0VUX0FJUikge1xuICAgICAgdGhpcy5haXJNaWxlc3RvbmVBbm5vdW5jZWQgPSB0cnVlO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3BsYXNoJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0NsZWFuIEFpciBTdGFuZGFyZCBNZXQgKDgwJSspISBCbHVlIHNraWVzIG92ZXIgQ2xlYXJ2aWV3IScpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMud2F0ZXJNaWxlc3RvbmVBbm5vdW5jZWQgJiYgdGhpcy5zdGF0ZS5yaXZlckNsYXJpdHkgPj0gVEFSR0VUX1dBVEVSKSB7XG4gICAgICB0aGlzLndhdGVyTWlsZXN0b25lQW5ub3VuY2VkID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NwbGFzaCcpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdDbGVhbiBXYXRlciBTdGFuZGFyZCBNZXQgKDgwJSspISBUaHJpdmluZyByaXZlciBlY29zeXN0ZW0hJyk7XG4gICAgfVxuXG4gICAgLy8gNS4gVXBkYXRlIHJ1bm5pbmcgc2NvcmVcbiAgICB0aGlzLnN0YXRlLnNjb3JlID0gdGhpcy5jb21wdXRlU2NvcmUoKTtcblxuICAgIC8vIDYuIENoZWNrIGNvbGxhcHNlIGNvbmRpdGlvblxuICAgIGlmICh0aGlzLnN0YXRlLmVtcGxveW1lbnQgPCBFTVBMT1lNRU5UX0ZMT09SKSB7XG4gICAgICB0aGlzLmZpbmlzaFRlcm0oXG4gICAgICAgIGZhbHNlLFxuICAgICAgICBgVG93biBlbXBsb3ltZW50IGNvbGxhcHNlZCB0byAke01hdGgucm91bmQodGhpcy5zdGF0ZS5lbXBsb3ltZW50KX0lIChiZWxvdyB0aGUgJHtFTVBMT1lNRU5UX0ZMT09SfSUgZmxvb3IpLCB0cmlnZ2VyaW5nIGEgcmVnaW9uYWwgZWNvbm9taWMgcmV2b2x0LmBcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgb25RdWFydGVyRW5kKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUucXVhcnRlckluZGV4ICs9IDE7XG5cbiAgICAvLyBRdWFydGVybHkgRVBBIGZlZGVyYWwgZ3JhbnQgc2NhbGVkIG1vZGVzdGx5IGJ5IHRvd24gZWNvbm9taWMgaGVhbHRoXG4gICAgY29uc3QgZ3JhbnQgPSBNYXRoLnJvdW5kKDk1ICsgKHRoaXMuc3RhdGUuZW1wbG95bWVudCAvIDEwMCkgKiA0NSk7XG4gICAgdGhpcy5zdGF0ZS5idWRnZXQgKz0gZ3JhbnQ7XG5cbiAgICAvLyBBZHZhbmNlIGZhY3RvcnkgdGltZXJzIChyZXRyb2ZpdHMgZmluaXNoaW5nLCBmaW5lcyBleHBpcmluZylcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5zdGF0ZS5ub2Rlcykge1xuICAgICAgaWYgKG5vZGUudHlwZSA9PT0gJ2ZhY3RvcnknICYmIG5vZGUuc3RhdHVzVGltZXJRdWFydGVycyA+IDApIHtcbiAgICAgICAgbm9kZS5zdGF0dXNUaW1lclF1YXJ0ZXJzIC09IDE7XG4gICAgICAgIGlmIChub2RlLnN0YXR1c1RpbWVyUXVhcnRlcnMgPD0gMCkge1xuICAgICAgICAgIGlmIChub2RlLmZhY3RvcnlTdGF0dXMgPT09ICdyZXRyb2ZpdHRpbmcnKSB7XG4gICAgICAgICAgICBub2RlLmZhY3RvcnlTdGF0dXMgPSAnY2xlYW4nO1xuICAgICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3BsYXNoJyk7XG4gICAgICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7bm9kZS5uYW1lfSByZXRyb2ZpdCBjb21wbGV0ZSEgQ2xlYW4gc2NydWJiZXJzIG9ubGluZS5gKTtcbiAgICAgICAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7XG4gICAgICAgICAgICAgIHRleHQ6ICdDTEVBTiBURUNIIScsXG4gICAgICAgICAgICAgIGNvbG9yOiAnIzJlN2Q1YicsXG4gICAgICAgICAgICAgIG54OiBub2RlLm54LFxuICAgICAgICAgICAgICBueTogbm9kZS5ueSxcbiAgICAgICAgICAgIH0gc2F0aXNmaWVzIFNpbUZlZWRiYWNrRXZlbnQpO1xuICAgICAgICAgIH0gZWxzZSBpZiAobm9kZS5mYWN0b3J5U3RhdHVzID09PSAnZmluZWQnKSB7XG4gICAgICAgICAgICBub2RlLmZhY3RvcnlTdGF0dXMgPSAncG9sbHV0aW5nJztcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBOYXR1cmFsIGdlbnRsZSBlbXBsb3ltZW50IHJlY292ZXJ5ICgrMSUgcGVyIHF1YXJ0ZXIgaWYgPj0gNTAlKVxuICAgIGlmICh0aGlzLnN0YXRlLmVtcGxveW1lbnQgPCA4NiAmJiB0aGlzLnN0YXRlLmVtcGxveW1lbnQgPj0gNTApIHtcbiAgICAgIGNvbnN0IGFjdGl2ZUZhY3RvcmllcyA9IHRoaXMuc3RhdGUubm9kZXMuZmlsdGVyKFxuICAgICAgICAobikgPT4gbi50eXBlID09PSAnZmFjdG9yeScgJiYgbi5mYWN0b3J5U3RhdHVzICE9PSAnc2h1dGRvd24nXG4gICAgICApLmxlbmd0aDtcbiAgICAgIGlmIChhY3RpdmVGYWN0b3JpZXMgPj0gMikge1xuICAgICAgICB0aGlzLnN0YXRlLmVtcGxveW1lbnQgPSBNYXRoLm1pbig5MiwgdGhpcy5zdGF0ZS5lbXBsb3ltZW50ICsgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgZW5kIG9mIDE5NzUgZGVhZGxpbmVcbiAgICBpZiAodGhpcy5zdGF0ZS5xdWFydGVySW5kZXggPj0gVE9UQUxfUVVBUlRFUlMpIHtcbiAgICAgIGNvbnN0IGFpck9rID0gdGhpcy5zdGF0ZS5haXJRdWFsaXR5ID49IFRBUkdFVF9BSVI7XG4gICAgICBjb25zdCB3YXRlck9rID0gdGhpcy5zdGF0ZS5yaXZlckNsYXJpdHkgPj0gVEFSR0VUX1dBVEVSO1xuICAgICAgY29uc3Qgam9ic09rID0gdGhpcy5zdGF0ZS5lbXBsb3ltZW50ID49IEVNUExPWU1FTlRfRkxPT1I7XG4gICAgICBpZiAoYWlyT2sgJiYgd2F0ZXJPayAmJiBqb2JzT2spIHtcbiAgICAgICAgdGhpcy5maW5pc2hUZXJtKFxuICAgICAgICAgIHRydWUsXG4gICAgICAgICAgJ1lvdSBtZXQgdGhlIDE5NzUgQ2xlYW4gQWlyICYgQ2xlYW4gV2F0ZXIgQWN0IHN0YW5kYXJkcyB3aGlsZSBwcmVzZXJ2aW5nIGEgdGhyaXZpbmcgbG9jYWwgZWNvbm9teSEnXG4gICAgICAgICk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBtaXNzaW5nOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgICBpZiAoIWFpck9rKSBtaXNzaW5nLnB1c2goYEFpciBRdWFsaXR5ICgke01hdGgucm91bmQodGhpcy5zdGF0ZS5haXJRdWFsaXR5KX0lIDwgJHtUQVJHRVRfQUlSfSUpYCk7XG4gICAgICAgIGlmICghd2F0ZXJPaykgbWlzc2luZy5wdXNoKGBSaXZlciBDbGFyaXR5ICgke01hdGgucm91bmQodGhpcy5zdGF0ZS5yaXZlckNsYXJpdHkpfSUgPCAke1RBUkdFVF9XQVRFUn0lKWApO1xuICAgICAgICB0aGlzLmZpbmlzaFRlcm0oXG4gICAgICAgICAgZmFsc2UsXG4gICAgICAgICAgYFlvdXIgMTk3NSBjb21wbGlhbmNlIGRlYWRsaW5lIGV4cGlyZWQgYmVmb3JlIG1lZXRpbmcgJHttaXNzaW5nLmpvaW4oJyBhbmQgJyl9LmBcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBTY2hlZHVsZSBGYWN0b3J5IFZpb2xhdGlvbnMgcGVyaW9kaWNhbGx5IG9uIHBvbGx1dGluZyBmYWN0b3JpZXNcbiAgICB0aGlzLnZpb2xhdGlvbkNvb2xkb3duUXVhcnRlcnMgLT0gMTtcbiAgICBpZiAodGhpcy52aW9sYXRpb25Db29sZG93blF1YXJ0ZXJzIDw9IDApIHtcbiAgICAgIGNvbnN0IGNhbmRpZGF0ZXMgPSB0aGlzLnN0YXRlLm5vZGVzLmZpbHRlcihcbiAgICAgICAgKG4pID0+IG4udHlwZSA9PT0gJ2ZhY3RvcnknICYmIG4uZmFjdG9yeVN0YXR1cyA9PT0gJ3BvbGx1dGluZydcbiAgICAgICk7XG4gICAgICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IHBpY2sgPSBjYW5kaWRhdGVzW3RoaXMuc3RhdGUucXVhcnRlckluZGV4ICUgY2FuZGlkYXRlcy5sZW5ndGhdO1xuICAgICAgICBwaWNrLmZhY3RvcnlTdGF0dXMgPSAndmlvbGF0aW5nJztcbiAgICAgICAgdGhpcy52aW9sYXRpb25Db29sZG93blF1YXJ0ZXJzID0gMztcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxhcm0nLCAxLjE1KTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBWSU9MQVRJT046ICR7cGljay5uYW1lfSBleGNlZWRlZCBlbWlzc2lvbnMhIENsaWNrIHRvIGVuZm9yY2UuYCk7XG4gICAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7XG4gICAgICAgICAgdGV4dDogJ1ZJT0xBVElPTiEnLFxuICAgICAgICAgIGNvbG9yOiAnI2M4NGIzMScsXG4gICAgICAgICAgbng6IHBpY2subngsXG4gICAgICAgICAgbnk6IHBpY2subnksXG4gICAgICAgIH0gc2F0aXNmaWVzIFNpbUZlZWRiYWNrRXZlbnQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFRyaWdnZXIgQWdpbmcgUGlwZWxpbmUgUnVwdHVyZSBDcmlzZXMgYXQgUTMgMTk3MSAocT02KSBhbmQgUTIgMTk3MyAocT0xMylcbiAgICBpZiAoKHRoaXMuc3RhdGUucXVhcnRlckluZGV4ID09PSA2IHx8IHRoaXMuc3RhdGUucXVhcnRlckluZGV4ID09PSAxMykgJiYgIXRoaXMudHJpZ2dlcmVkQ3Jpc2VzLmhhcyh0aGlzLnN0YXRlLnF1YXJ0ZXJJbmRleCkpIHtcbiAgICAgIHRoaXMudHJpZ2dlcmVkQ3Jpc2VzLmFkZCh0aGlzLnN0YXRlLnF1YXJ0ZXJJbmRleCk7XG4gICAgICB0aGlzLnRyaWdnZXJDcmlzaXModGhpcy5zdGF0ZS5xdWFydGVySW5kZXggPT09IDYgPyAwIDogMik7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2Zvcm1hdFF1YXJ0ZXIodGhpcy5zdGF0ZS5xdWFydGVySW5kZXgpfSBcdTIwMTQgRmVkZXJhbCBFUEEgR3JhbnQ6ICskJHtncmFudH1LYCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHRyaWdnZXJDcmlzaXMoc2l0ZUluZGV4PzogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzIHx8IHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCBpZHggPSBzaXRlSW5kZXggIT09IHVuZGVmaW5lZFxuICAgICAgPyBzaXRlSW5kZXggJSBDUklTSVNfU0lURVMubGVuZ3RoXG4gICAgICA6IHRoaXMuc3RhdGUuY3Jpc2VzUmVzb2x2ZWQgJSBDUklTSVNfU0lURVMubGVuZ3RoO1xuICAgIGNvbnN0IHNpdGUgPSBDUklTSVNfU0lURVNbaWR4XTtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpcyA9IHtcbiAgICAgIHNpdGUsXG4gICAgICBlbGFwc2VkU2VjOiAwLFxuICAgICAgc2V2ZXJpdHk6IDEsXG4gICAgfTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGFybScpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgQ1JJU0lTOiBBZ2luZyBwaXBlbGluZSBydXB0dXJlZCBhdCAke3NpdGUubmFtZX0hIENvbnRhaW4gaW1tZWRpYXRlbHkhYCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIGNvbnRhaW5DcmlzaXMoKTogYm9vbGVhbiB7XG4gICAgaWYgKCF0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpcyB8fCB0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgc2l0ZSA9IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzLnNpdGU7XG4gICAgY29uc3QgY29zdCA9IENPU1RTLmNvbnRhaW5DcmlzaXM7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5idWRnZXQgPj0gY29zdCkge1xuICAgICAgdGhpcy5zdGF0ZS5idWRnZXQgLT0gY29zdDtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7XG4gICAgICAgIHRleHQ6IGBDT05UQUlORUQhIC0kJHtjb3N0fUtgLFxuICAgICAgICBjb2xvcjogJyMyNDdiYTAnLFxuICAgICAgICBueDogc2l0ZS5ueCxcbiAgICAgICAgbnk6IHNpdGUubnksXG4gICAgICB9IHNhdGlzZmllcyBTaW1GZWVkYmFja0V2ZW50KTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gRW1lcmdlbmN5IEZlZGVyYWwgUmVzZXJ2ZSBmYWxsYmFjayBzbyBwbGF5ZXIgaXMgbmV2ZXIgc29mdC1sb2NrZWRcbiAgICAgIHRoaXMuc3RhdGUuYnVkZ2V0ID0gMDtcbiAgICAgIHRoaXMuc3RhdGUuZW1wbG95bWVudCA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuZW1wbG95bWVudCAtIDQpO1xuICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgICAgdGV4dDogJ0VNRVJHRU5DWSBDT05UQUlOTUVOVCcsXG4gICAgICAgIGNvbG9yOiAnI2Q5OGEyYicsXG4gICAgICAgIG54OiBzaXRlLm54LFxuICAgICAgICBueTogc2l0ZS5ueSxcbiAgICAgIH0gc2F0aXNmaWVzIFNpbUZlZWRiYWNrRXZlbnQpO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzID0gbnVsbDtcbiAgICB0aGlzLnN0YXRlLmNyaXNlc1Jlc29sdmVkICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5yaXZlckNsYXJpdHkgPSBNYXRoLm1pbig5OCwgdGhpcy5zdGF0ZS5yaXZlckNsYXJpdHkgKyA2KTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzcGxhc2gnKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYENvbnRhaW5tZW50IGJvb21zIGRlcGxveWVkIGF0ICR7c2l0ZS5uYW1lfSEgU3BpbGwgc2VhbGVkLmApO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICAvKiogRGVwbG95IENhdGFseXRpYyBNYW5kYXRlLCBXYXN0ZXdhdGVyIFBsYW50LCBvciBERFQgQmFuIG9uIGEgbWFwIG5vZGUgKi9cbiAgZGVwbG95U3RhbmRhcmQobm9kZUlkOiBzdHJpbmcpOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB7IG9rOiBmYWxzZSB9O1xuICAgIGNvbnN0IG5vZGUgPSB0aGlzLmdldE5vZGUobm9kZUlkKTtcbiAgICBpZiAoIW5vZGUpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnSW52YWxpZCBub2RlLicgfTtcblxuICAgIGlmIChub2RlLnR5cGUgPT09ICdoaWdod2F5Jykge1xuICAgICAgaWYgKG5vZGUubGV2ZWwgPj0gbm9kZS5tYXhMZXZlbCkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdBbHJlYWR5IGF0IFBoYXNlIElJIENhdGFseXRpYyBTdGFuZGFyZC4nIH07XG4gICAgICBpZiAodGhpcy5zdGF0ZS5idWRnZXQgPCBDT1NUUy5jYXRhbHl0aWMpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICQke0NPU1RTLmNhdGFseXRpY31LIGZvciBDYXRhbHl0aWMgTWFuZGF0ZS5gKTtcbiAgICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdJbnN1ZmZpY2llbnQgRVBBIGJ1ZGdldC4nIH07XG4gICAgICB9XG4gICAgICB0aGlzLnN0YXRlLmJ1ZGdldCAtPSBDT1NUUy5jYXRhbHl0aWM7XG4gICAgICBub2RlLmxldmVsICs9IDE7XG4gICAgICB0aGlzLnN0YXRlLnN0YW5kYXJkc0RlcGxveWVkICs9IDE7XG4gICAgICBjb25zdCBwaGFzZUxhYmVsID0gbm9kZS5sZXZlbCA9PT0gMSA/ICdVTkxFQURFRCBQSEFTRSBJJyA6ICdDQVRBTFlUSUMgUEhBU0UgSUknO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3RhbXAnKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtub2RlLm5hbWV9OiAke3BoYXNlTGFiZWx9IGVuYWN0ZWQhYCk7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgICB0ZXh0OiBwaGFzZUxhYmVsLFxuICAgICAgICBjb2xvcjogJyMyNDdiYTAnLFxuICAgICAgICBueDogbm9kZS5ueCxcbiAgICAgICAgbnk6IG5vZGUubnksXG4gICAgICB9IHNhdGlzZmllcyBTaW1GZWVkYmFja0V2ZW50KTtcbiAgICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRUb29sID0gbnVsbDtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICAgIH1cblxuICAgIGlmIChub2RlLnR5cGUgPT09ICd0cmVhdG1lbnRfcGFkJykge1xuICAgICAgaWYgKG5vZGUubGV2ZWwgPj0gbm9kZS5tYXhMZXZlbCkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdXYXN0ZXdhdGVyIFRyZWF0bWVudCBQbGFudCBhbHJlYWR5IGJ1aWx0LicgfTtcbiAgICAgIGlmICh0aGlzLnN0YXRlLmJ1ZGdldCA8IENPU1RTLndhc3Rld2F0ZXIpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICQke0NPU1RTLndhc3Rld2F0ZXJ9SyB0byBidWlsZCBXYXN0ZXdhdGVyIFBsYW50LmApO1xuICAgICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0luc3VmZmljaWVudCBFUEEgYnVkZ2V0LicgfTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3RhdGUuYnVkZ2V0IC09IENPU1RTLndhc3Rld2F0ZXI7XG4gICAgICBub2RlLmxldmVsID0gMTtcbiAgICAgIHRoaXMuc3RhdGUuc3RhbmRhcmRzRGVwbG95ZWQgKz0gMTtcbiAgICAgIHRoaXMuc3RhdGUuZW1wbG95bWVudCA9IE1hdGgubWluKDk2LCB0aGlzLnN0YXRlLmVtcGxveW1lbnQgKyAzKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NwbGFzaCcpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBXYXN0ZXdhdGVyIFRyZWF0bWVudCBQbGFudCBidWlsdCBhdCAke25vZGUubmFtZX0hICgrMyUgSm9icylgKTtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7XG4gICAgICAgIHRleHQ6ICdUUkVBVE1FTlQgUExBTlQhJyxcbiAgICAgICAgY29sb3I6ICcjMmU3ZDViJyxcbiAgICAgICAgbng6IG5vZGUubngsXG4gICAgICAgIG55OiBub2RlLm55LFxuICAgICAgfSBzYXRpc2ZpZXMgU2ltRmVlZGJhY2tFdmVudCk7XG4gICAgICB0aGlzLnN0YXRlLnNlbGVjdGVkVG9vbCA9IG51bGw7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgICB9XG5cbiAgICBpZiAobm9kZS50eXBlID09PSAnZmFybWxhbmQnKSB7XG4gICAgICBpZiAobm9kZS5sZXZlbCA+PSBub2RlLm1heExldmVsKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0REVCBCYW4gYWxyZWFkeSBhY3RpdmUgaGVyZS4nIH07XG4gICAgICBpZiAodGhpcy5zdGF0ZS5idWRnZXQgPCBDT1NUUy5kZHQpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICQke0NPU1RTLmRkdH1LIHRvIGVuYWN0IEREVCBCYW4gJiBUcmFuc2l0aW9uLmApO1xuICAgICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0luc3VmZmljaWVudCBFUEEgYnVkZ2V0LicgfTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3RhdGUuYnVkZ2V0IC09IENPU1RTLmRkdDtcbiAgICAgIG5vZGUubGV2ZWwgPSAxO1xuICAgICAgdGhpcy5zdGF0ZS5zdGFuZGFyZHNEZXBsb3llZCArPSAxO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3RhbXAnKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgRERUIFBlc3RpY2lkZSBCYW4gZW5hY3RlZCBhdCAke25vZGUubmFtZX0hIFJ1bm9mZiBoYWx0ZWQuYCk7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgICB0ZXh0OiAnRERUIEJBTk5FRCEnLFxuICAgICAgICBjb2xvcjogJyMyZTdkNWInLFxuICAgICAgICBueDogbm9kZS5ueCxcbiAgICAgICAgbnk6IG5vZGUubnksXG4gICAgICB9IHNhdGlzZmllcyBTaW1GZWVkYmFja0V2ZW50KTtcbiAgICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRUb29sID0gbnVsbDtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICAgIH1cblxuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnQ2Fubm90IGRlcGxveSBzdGFuZGFyZCBvbiB0aGlzIHNpdGUuJyB9O1xuICB9XG5cbiAgLyoqIEV4ZWN1dGUgb25lIG9mIHRoZSAzIHN0cmF0ZWdpYyBlbmZvcmNlbWVudCBjaG9pY2VzIG9uIGEgZmFjdG9yeSAqL1xuICBlbmZvcmNlRmFjdG9yeShub2RlSWQ6IHN0cmluZywgYWN0aW9uOiAnZmluZScgfCAnc2h1dGRvd24nIHwgJ3JldHJvZml0Jyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgbm9kZSA9IHRoaXMuZ2V0Tm9kZShub2RlSWQpO1xuICAgIGlmICghbm9kZSB8fCBub2RlLnR5cGUgIT09ICdmYWN0b3J5JykgcmV0dXJuIGZhbHNlO1xuICAgIGlmIChub2RlLmZhY3RvcnlTdGF0dXMgPT09ICdjbGVhbicgfHwgbm9kZS5mYWN0b3J5U3RhdHVzID09PSAnc2h1dGRvd24nIHx8IG5vZGUuZmFjdG9yeVN0YXR1cyA9PT0gJ3JldHJvZml0dGluZycpIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBpZiAoYWN0aW9uID09PSAnZmluZScpIHtcbiAgICAgIHRoaXMuc3RhdGUuYnVkZ2V0ICs9IENPU1RTLmZpbmVSZXZlbnVlO1xuICAgICAgdGhpcy5zdGF0ZS5lbXBsb3ltZW50ID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5lbXBsb3ltZW50IC0gMyk7XG4gICAgICBub2RlLmZhY3RvcnlTdGF0dXMgPSAnZmluZWQnO1xuICAgICAgbm9kZS5zdGF0dXNUaW1lclF1YXJ0ZXJzID0gMjtcbiAgICAgIHRoaXMuc3RhdGUudmlvbGF0aW9uc0hhbmRsZWQgKz0gMTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2ZpbmUnKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgRmluZWQgJHtub2RlLm5hbWV9ICgrJCR7Q09TVFMuZmluZVJldmVudWV9SywgLTMlIEpvYnMpLmApO1xuICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgICAgdGV4dDogYEZJTkVEICskJHtDT1NUUy5maW5lUmV2ZW51ZX1LYCxcbiAgICAgICAgY29sb3I6ICcjZDk4YTJiJyxcbiAgICAgICAgbng6IG5vZGUubngsXG4gICAgICAgIG55OiBub2RlLm55LFxuICAgICAgfSBzYXRpc2ZpZXMgU2ltRmVlZGJhY2tFdmVudCk7XG4gICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdzaHV0ZG93bicpIHtcbiAgICAgIHRoaXMuc3RhdGUuZW1wbG95bWVudCA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuZW1wbG95bWVudCAtIG5vZGUuam9ic1dlaWdodCk7XG4gICAgICBub2RlLmZhY3RvcnlTdGF0dXMgPSAnc2h1dGRvd24nO1xuICAgICAgbm9kZS5zdGF0dXNUaW1lclF1YXJ0ZXJzID0gMDtcbiAgICAgIHRoaXMuc3RhdGUudmlvbGF0aW9uc0hhbmRsZWQgKz0gMTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NodXRkb3duJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYFNodXQgZG93biAke25vZGUubmFtZX0hIFBvbGx1dGlvbiBjbGVhcmVkLCBKb2JzIC0ke25vZGUuam9ic1dlaWdodH0lLmApO1xuICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgICAgdGV4dDogYFNIVVRET1dOIC0ke25vZGUuam9ic1dlaWdodH0lIEpPQlNgLFxuICAgICAgICBjb2xvcjogJyNjODRiMzEnLFxuICAgICAgICBueDogbm9kZS5ueCxcbiAgICAgICAgbnk6IG5vZGUubnksXG4gICAgICB9IHNhdGlzZmllcyBTaW1GZWVkYmFja0V2ZW50KTtcbiAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ3JldHJvZml0Jykge1xuICAgICAgaWYgKHRoaXMuc3RhdGUuYnVkZ2V0IDwgQ09TVFMucmV0cm9maXQpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICQke0NPU1RTLnJldHJvZml0fUsgZm9yIFN1YnNpZGl6ZWQgUmV0cm9maXQuYCk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3RhdGUuYnVkZ2V0IC09IENPU1RTLnJldHJvZml0O1xuICAgICAgdGhpcy5zdGF0ZS5lbXBsb3ltZW50ID0gTWF0aC5taW4oOTYsIHRoaXMuc3RhdGUuZW1wbG95bWVudCArIDIpO1xuICAgICAgbm9kZS5mYWN0b3J5U3RhdHVzID0gJ3JldHJvZml0dGluZyc7XG4gICAgICBub2RlLnN0YXR1c1RpbWVyUXVhcnRlcnMgPSAyO1xuICAgICAgdGhpcy5zdGF0ZS52aW9sYXRpb25zSGFuZGxlZCArPSAxO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3RhbXAnKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgU3Vic2lkaXplZCBSZXRyb2ZpdCBmdW5kZWQgYXQgJHtub2RlLm5hbWV9ISBDbGVhbiB0ZWNoIGluIDIgcXVhcnRlcnMuYCk7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgICB0ZXh0OiAnUkVUUk9GSVQgU1RBUlRFRCEnLFxuICAgICAgICBjb2xvcjogJyMyZTdkNWInLFxuICAgICAgICBueDogbm9kZS5ueCxcbiAgICAgICAgbnk6IG5vZGUubnksXG4gICAgICB9IHNhdGlzZmllcyBTaW1GZWVkYmFja0V2ZW50KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlU2NvcmUoKTogbnVtYmVyIHtcbiAgICBjb25zdCBhaXJQdHMgPSBNYXRoLnJvdW5kKHRoaXMuc3RhdGUuYWlyUXVhbGl0eSAqIDEwKTtcbiAgICBjb25zdCB3YXRlclB0cyA9IE1hdGgucm91bmQodGhpcy5zdGF0ZS5yaXZlckNsYXJpdHkgKiAxMCk7XG4gICAgY29uc3Qgam9iUHRzID0gTWF0aC5yb3VuZCh0aGlzLnN0YXRlLmVtcGxveW1lbnQgKiA4KTtcbiAgICBjb25zdCBib251cyA9IHRoaXMuc3RhdGUuc3RhbmRhcmRzRGVwbG95ZWQgKiAxNTAgKyB0aGlzLnN0YXRlLmNyaXNlc1Jlc29sdmVkICogMjUwICsgTWF0aC5yb3VuZCh0aGlzLnN0YXRlLmJ1ZGdldCAqIDAuNSk7XG4gICAgcmV0dXJuIE1hdGgubWF4KDAsIGFpclB0cyArIHdhdGVyUHRzICsgam9iUHRzICsgYm9udXMpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hUZXJtKHdvbjogYm9vbGVhbiwgcmVhc29uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5zdGF0ZS53b24gPSB3b247XG4gICAgdGhpcy5zdGF0ZS5lbmRSZWFzb24gPSByZWFzb247XG4gICAgdGhpcy5zdGF0ZS5zcGVlZCA9IDA7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSA9IHRoaXMuY29tcHV0ZVNjb3JlKCkgKyAod29uID8gMTAwMCA6IDApO1xuICAgIGlmICh0aGlzLnN0YXRlLnNjb3JlID4gdGhpcy5zdGF0ZS5iZXN0U2NvcmUpIHtcbiAgICAgIHRoaXMuc3RhdGUuYmVzdFNjb3JlID0gdGhpcy5zdGF0ZS5zY29yZTtcbiAgICAgIHZvaWQgc2F2ZVN0YXRlKCdjbGVhcl9za2llc18xOTcwX2Jlc3QnLCB0aGlzLnN0YXRlLmJlc3RTY29yZSk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnc2Z4Jywgd29uID8gJ3ZpY3RvcnknIDogJ3NodXRkb3duJyk7XG4gICAgdGhpcy5lbWl0KCdnYW1lT3ZlcicsIHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBBdWRpb0NvbnRyb2xsZXIgfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQge1xuICBDT1NUUyxcbiAgRU1QTE9ZTUVOVF9GTE9PUixcbiAgVEFSR0VUX0FJUixcbiAgVEFSR0VUX1dBVEVSLFxuICBmb3JtYXRRdWFydGVyLFxufSBmcm9tICcuLi9kYXRhL3dhdGVyc2hlZCc7XG5pbXBvcnQgeyBXYXRlcnNoZWRTaW0gfSBmcm9tICcuLi9zaW0vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBNYXBOb2RlU3RhdGUsIFBvbGljeVRvb2wgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IFdhdGVyc2hlZFNpbTtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9Db250cm9sbGVyO1xuICBwcml2YXRlIGFjdGl2ZU1vZGFsTm9kZUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzcGVlZEJlZm9yZU1vZGFsOiAwIHwgMSB8IDIgPSAxO1xuXG4gIC8vIENhY2hlZCBET00gcmVmZXJlbmNlc1xuICBwcml2YXRlIHRvcEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtYmFyJykhO1xuICBwcml2YXRlIGJvdHRvbURvY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLWRvY2snKSE7XG4gIHByaXZhdGUgY3Jpc2lzQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NyaXNpcy1iYW5uZXInKSE7XG4gIHByaXZhdGUgY3Jpc2lzVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLXRpdGxlJykhO1xuICBwcml2YXRlIGNyaXNpc0Rlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLWRlc2MnKSE7XG4gIHByaXZhdGUgYnRuQ29udGFpbkNyaXNpcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29udGFpbi1jcmlzaXMnKSE7XG4gIHByaXZhdGUgdG9hc3RGZWVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LWZlZWQnKSE7XG4gIHByaXZhdGUgdG9vbHRpcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYXAtdG9vbHRpcCcpITtcbiAgcHJpdmF0ZSB0dE5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHQtbmFtZScpITtcbiAgcHJpdmF0ZSB0dEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHQtYm9keScpITtcblxuICBwcml2YXRlIHZhbEFpciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtYWlyJykhO1xuICBwcml2YXRlIGZpbGxBaXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmlsbC1haXInKSE7XG4gIHByaXZhdGUgdmFsV2F0ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXdhdGVyJykhO1xuICBwcml2YXRlIGZpbGxXYXRlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmaWxsLXdhdGVyJykhO1xuICBwcml2YXRlIHZhbEpvYnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWpvYnMnKSE7XG4gIHByaXZhdGUgZmlsbEpvYnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmlsbC1qb2JzJykhO1xuICBwcml2YXRlIHZhbEJ1ZGdldCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtYnVkZ2V0JykhO1xuICBwcml2YXRlIHZhbFF1YXJ0ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXF1YXJ0ZXInKSE7XG5cbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSE7XG4gIHByaXZhdGUgYnRuU3BlZWQxID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZC0xJykhO1xuICBwcml2YXRlIGJ0blNwZWVkMiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQtMicpITtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykhO1xuXG4gIHByaXZhdGUgdG9vbEJ1dHRvbnM6IFJlY29yZDxFeGNsdWRlPFBvbGljeVRvb2wsIG51bGw+LCBIVE1MRWxlbWVudD4gPSB7XG4gICAgY2F0YWx5dGljOiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9vbC1jYXRhbHl0aWMnKSEsXG4gICAgd2FzdGV3YXRlcjogZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rvb2wtd2FzdGV3YXRlcicpISxcbiAgICBkZHQ6IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b29sLWRkdCcpISxcbiAgfTtcblxuICBwcml2YXRlIHRpdGxlTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtbW9kYWwnKSE7XG4gIHByaXZhdGUgYmVzdFJlY29yZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiZXN0LXJlY29yZCcpITtcbiAgcHJpdmF0ZSBidG5TdGFydFRlcm0gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LXRlcm0nKSE7XG5cbiAgcHJpdmF0ZSBlbmZNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmZvcmNlbWVudC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbmZLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5mLWtpY2tlcicpITtcbiAgcHJpdmF0ZSBlbmZUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmYtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5mQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmYtYm9keScpITtcbiAgcHJpdmF0ZSBlbmZBY3Rpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZi1hY3Rpb25zJykhO1xuICBwcml2YXRlIGJ0bkVuZkNsb3NlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmYtY2xvc2UnKSE7XG5cbiAgcHJpdmF0ZSBzdW1Nb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LW1vZGFsJykhO1xuICBwcml2YXRlIHN1bUtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0ta2lja2VyJykhO1xuICBwcml2YXRlIHN1bVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS10aXRsZScpITtcbiAgcHJpdmF0ZSBzdW1Cb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1ib2R5JykhO1xuICBwcml2YXRlIHN1bVN0YXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1zdGF0cycpITtcbiAgcHJpdmF0ZSBzdW1TY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tc2NvcmUnKSE7XG4gIHByaXZhdGUgYnRuUGxheUFnYWluID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWFnYWluJykhO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogV2F0ZXJzaGVkU2ltLCBhdWRpbzogQXVkaW9Db250cm9sbGVyKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuXG4gICAgdGhpcy5iaW5kRG9tRXZlbnRzKCk7XG4gICAgdGhpcy5iaW5kU2ltRXZlbnRzKCk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZERvbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0VGVybS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnc3RhbXAnKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3VGVybSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5QbGF5QWdhaW4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3N0YW1wJyk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld1Rlcm0oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZDEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5zZXRTcGVlZCgxKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU3BlZWQyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0uc2V0U3BlZWQoMik7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTVVURScgOiAnU0ZYJztcbiAgICAgIHRoaXMuYnRuTXV0ZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBtdXRlZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNvbnRhaW5DcmlzaXMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5jb250YWluQ3Jpc2lzKCk7XG4gICAgfSk7XG5cbiAgICAoT2JqZWN0LmtleXModGhpcy50b29sQnV0dG9ucykgYXMgQXJyYXk8RXhjbHVkZTxQb2xpY3lUb29sLCBudWxsPj4pLmZvckVhY2goKHRvb2wpID0+IHtcbiAgICAgIHRoaXMudG9vbEJ1dHRvbnNbdG9vbF0uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RUb29sKHRvb2wpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkVuZkNsb3NlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZU1vZGFsKCkpO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgaWYgKCF0aGlzLmFjdGl2ZU1vZGFsTm9kZUlkKSB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgIGlmICh0aGlzLmFjdGl2ZU1vZGFsTm9kZUlkKSB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgICAgZWxzZSBpZiAodGhpcy5zaW0uc3RhdGUuc2VsZWN0ZWRUb29sKSB0aGlzLnNpbS5zZWxlY3RUb29sKG51bGwpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzEnKSB7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdFRvb2woJ2NhdGFseXRpYycpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzInKSB7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdFRvb2woJ3dhc3Rld2F0ZXInKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICczJykge1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RUb29sKCdkZHQnKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgKCkgPT4gdGhpcy5yZW5kZXIoKSk7XG4gICAgdGhpcy5zaW0ub24oJ3RvYXN0JywgKG1zZzogc3RyaW5nKSA9PiB0aGlzLnB1c2hUb2FzdChtc2cpKTtcbiAgICB0aGlzLnNpbS5vbignc2Z4JywgKGtleTogYW55LCByYXRlPzogbnVtYmVyKSA9PiB0aGlzLmF1ZGlvLnBsYXkoa2V5LCByYXRlKSk7XG4gICAgdGhpcy5zaW0ub24oJ3Rlcm1TdGFydGVkJywgKCkgPT4ge1xuICAgICAgdGhpcy5hY3RpdmVNb2RhbE5vZGVJZCA9IG51bGw7XG4gICAgICB0aGlzLmVuZk1vZGFsLmNsYXNzTGlzdC5hZGQoJ3VpLWhpZGRlbicpO1xuICAgICAgdGhpcy5zdW1Nb2RhbC5jbGFzc0xpc3QuYWRkKCd1aS1oaWRkZW4nKTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG4gICAgdGhpcy5zaW0ub24oJ2dhbWVPdmVyJywgKCkgPT4ge1xuICAgICAgdGhpcy5hY3RpdmVNb2RhbE5vZGVJZCA9IG51bGw7XG4gICAgICB0aGlzLmVuZk1vZGFsLmNsYXNzTGlzdC5hZGQoJ3VpLWhpZGRlbicpO1xuICAgICAgdGhpcy5yZW5kZXJTdW1tYXJ5KCk7XG4gICAgfSk7XG4gIH1cblxuICBoYW5kbGVOb2RlQ2xpY2sobm9kZTogTWFwTm9kZVN0YXRlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuaGlkZVRvb2x0aXAoKTtcblxuICAgIGNvbnN0IHRvb2wgPSB0aGlzLnNpbS5zdGF0ZS5zZWxlY3RlZFRvb2w7XG4gICAgLy8gSWYgYSBtYXRjaGluZyBwb2xpY3kgdG9vbCBpcyBzZWxlY3RlZCwgZGVwbG95IGRpcmVjdGx5IVxuICAgIGlmIChcbiAgICAgICh0b29sID09PSAnY2F0YWx5dGljJyAmJiBub2RlLnR5cGUgPT09ICdoaWdod2F5JykgfHxcbiAgICAgICh0b29sID09PSAnd2FzdGV3YXRlcicgJiYgbm9kZS50eXBlID09PSAndHJlYXRtZW50X3BhZCcpIHx8XG4gICAgICAodG9vbCA9PT0gJ2RkdCcgJiYgbm9kZS50eXBlID09PSAnZmFybWxhbmQnKVxuICAgICkge1xuICAgICAgdGhpcy5zaW0uZGVwbG95U3RhbmRhcmQobm9kZS5pZCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gT3RoZXJ3aXNlIG9wZW4gdGhlIGNyaXNwIGNvbnRleHR1YWwgZW5mb3JjZW1lbnQgLyBpbnNwZWN0aW9uIGNhcmRcbiAgICB0aGlzLm9wZW5Ob2RlTW9kYWwobm9kZSk7XG4gIH1cblxuICBoYW5kbGVDcmlzaXNDbGljaygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zaW0uc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5zaW0uY29udGFpbkNyaXNpcygpO1xuICB9XG5cbiAgaGFuZGxlSG92ZXJOb2RlKG5vZGU6IE1hcE5vZGVTdGF0ZSB8IG51bGwsIHNjcmVlblg6IG51bWJlciwgc2NyZWVuWTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCFub2RlIHx8IHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuYWN0aXZlTW9kYWxOb2RlSWQpIHtcbiAgICAgIHRoaXMuaGlkZVRvb2x0aXAoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy50dE5hbWUudGV4dENvbnRlbnQgPSBub2RlLm5hbWU7XG4gICAgbGV0IHN0YXR1c0xpbmUgPSBub2RlLmRlc2NyaXB0aW9uO1xuICAgIGlmIChub2RlLnR5cGUgPT09ICdmYWN0b3J5Jykge1xuICAgICAgc3RhdHVzTGluZSA9XG4gICAgICAgIG5vZGUuZmFjdG9yeVN0YXR1cyA9PT0gJ3Zpb2xhdGluZydcbiAgICAgICAgICA/ICdWSU9MQVRJT04hIENsaWNrIHRvIEZpbmUsIFNodXQgRG93biwgb3IgUmV0cm9maXQuJ1xuICAgICAgICAgIDogbm9kZS5mYWN0b3J5U3RhdHVzID09PSAnY2xlYW4nXG4gICAgICAgICAgICA/ICdDbGVhbiBzY3J1YmJlcnMgYWN0aXZlLiBNaW5pbWFsIGVtaXNzaW9ucy4nXG4gICAgICAgICAgICA6IG5vZGUuZmFjdG9yeVN0YXR1cyA9PT0gJ3NodXRkb3duJ1xuICAgICAgICAgICAgICA/ICdQZXJtYW5lbnRseSBzaHV0IGRvd24uIFplcm8gZW1pc3Npb25zLidcbiAgICAgICAgICAgICAgOiBub2RlLmZhY3RvcnlTdGF0dXMgPT09ICdyZXRyb2ZpdHRpbmcnXG4gICAgICAgICAgICAgICAgPyBgUmV0cm9maXR0aW5nICgke25vZGUuc3RhdHVzVGltZXJRdWFydGVyc31RIGxlZnQpLmBcbiAgICAgICAgICAgICAgICA6ICdQb2xsdXRpbmcgZmFjdG9yeS4gQ2xpY2sgdG8gaW5zcGVjdCBvciByZXRyb2ZpdC4nO1xuICAgIH0gZWxzZSBpZiAobm9kZS50eXBlID09PSAnaGlnaHdheScpIHtcbiAgICAgIHN0YXR1c0xpbmUgPVxuICAgICAgICBub2RlLmxldmVsID09PSAwXG4gICAgICAgICAgPyBgTGVhZGVkIGV4aGF1c3QhIENsaWNrIHRvIGVuYWN0IENhdGFseXRpYyBNYW5kYXRlICgkJHtDT1NUUy5jYXRhbHl0aWN9SykuYFxuICAgICAgICAgIDogbm9kZS5sZXZlbCA9PT0gMVxuICAgICAgICAgICAgPyBgUGhhc2UgSSBVbmxlYWRlZC4gQ2xpY2sgdG8gdXBncmFkZSB0byBQaGFzZSBJSSAoJCR7Q09TVFMuY2F0YWx5dGljfUspLmBcbiAgICAgICAgICAgIDogJ1BoYXNlIElJIENhdGFseXRpYyBDb252ZXJ0ZXJzIGFjdGl2ZSEnO1xuICAgIH0gZWxzZSBpZiAobm9kZS50eXBlID09PSAnZmFybWxhbmQnKSB7XG4gICAgICBzdGF0dXNMaW5lID1cbiAgICAgICAgbm9kZS5sZXZlbCA9PT0gMFxuICAgICAgICAgID8gYEREVCBydW5vZmYhIENsaWNrIHRvIGVuYWN0IEREVCBCYW4gKCQke0NPU1RTLmRkdH1LKS5gXG4gICAgICAgICAgOiAnRERUIGJhbm5lZCEgQ2xlYW4gYWdyaWN1bHR1cmFsIHJ1bm9mZi4nO1xuICAgIH0gZWxzZSBpZiAobm9kZS50eXBlID09PSAndHJlYXRtZW50X3BhZCcpIHtcbiAgICAgIHN0YXR1c0xpbmUgPVxuICAgICAgICBub2RlLmxldmVsID09PSAwXG4gICAgICAgICAgPyBgT3BlbiByaXZlcnNpZGUgcGFkLiBDbGljayB0byBidWlsZCBXYXN0ZXdhdGVyIFBsYW50ICgkJHtDT1NUUy53YXN0ZXdhdGVyfUspLmBcbiAgICAgICAgICA6ICdXYXN0ZXdhdGVyIFRyZWF0bWVudCBQbGFudCBmaWx0ZXJpbmcgcml2ZXIgZGlzY2hhcmdlLic7XG4gICAgfVxuICAgIHRoaXMudHRCb2R5LnRleHRDb250ZW50ID0gc3RhdHVzTGluZTtcbiAgICB0aGlzLnRvb2x0aXAuY2xhc3NMaXN0LnJlbW92ZSgndWktaGlkZGVuJyk7XG5cbiAgICBjb25zdCBwYWQgPSAxNDtcbiAgICBjb25zdCByZWN0ID0gdGhpcy50b29sdGlwLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGxldCBsZWZ0ID0gc2NyZWVuWCArIDE2O1xuICAgIGxldCB0b3AgPSBzY3JlZW5ZIC0gcmVjdC5oZWlnaHQgLyAyO1xuICAgIGlmIChsZWZ0ICsgcmVjdC53aWR0aCA+IHdpbmRvdy5pbm5lcldpZHRoIC0gcGFkKSBsZWZ0ID0gc2NyZWVuWCAtIHJlY3Qud2lkdGggLSAxNjtcbiAgICBpZiAodG9wIDwgNjQpIHRvcCA9IDY0O1xuICAgIGlmICh0b3AgKyByZWN0LmhlaWdodCA+IHdpbmRvdy5pbm5lckhlaWdodCAtIDk2KSB0b3AgPSB3aW5kb3cuaW5uZXJIZWlnaHQgLSA5NiAtIHJlY3QuaGVpZ2h0O1xuICAgIHRoaXMudG9vbHRpcC5zdHlsZS5sZWZ0ID0gYCR7TWF0aC5tYXgocGFkLCBsZWZ0KX1weGA7XG4gICAgdGhpcy50b29sdGlwLnN0eWxlLnRvcCA9IGAke01hdGgubWF4KHBhZCwgdG9wKX1weGA7XG4gIH1cblxuICBwcml2YXRlIGhpZGVUb29sdGlwKCk6IHZvaWQge1xuICAgIHRoaXMudG9vbHRpcC5jbGFzc0xpc3QuYWRkKCd1aS1oaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgb3Blbk5vZGVNb2RhbChub2RlOiBNYXBOb2RlU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZU1vZGFsTm9kZUlkID0gbm9kZS5pZDtcbiAgICB0aGlzLnNwZWVkQmVmb3JlTW9kYWwgPSB0aGlzLnNpbS5zdGF0ZS5zcGVlZCA9PT0gMCA/IDEgOiB0aGlzLnNpbS5zdGF0ZS5zcGVlZDtcbiAgICB0aGlzLnNpbS5zZXRTcGVlZCgwKTtcblxuICAgIHRoaXMuZW5mQWN0aW9ucy5pbm5lckhUTUwgPSAnJztcblxuICAgIGlmIChub2RlLnR5cGUgPT09ICdmYWN0b3J5Jykge1xuICAgICAgY29uc3QgaXNWaW9sYXRpb24gPSBub2RlLmZhY3RvcnlTdGF0dXMgPT09ICd2aW9sYXRpbmcnO1xuICAgICAgdGhpcy5lbmZLaWNrZXIudGV4dENvbnRlbnQgPSBpc1Zpb2xhdGlvblxuICAgICAgICA/ICdVUkdFTlQgXHUwMEI3IEVQQSBWSU9MQVRJT04gTk9USUNFJ1xuICAgICAgICA6ICdJTkRVU1RSSUFMIFNJVEUgSU5TUEVDVElPTic7XG4gICAgICB0aGlzLmVuZlRpdGxlLnRleHRDb250ZW50ID0gbm9kZS5uYW1lO1xuICAgICAgdGhpcy5lbmZCb2R5LnRleHRDb250ZW50ID0gaXNWaW9sYXRpb25cbiAgICAgICAgPyBgJHtub2RlLm5hbWV9IGhhcyBleGNlZWRlZCBDbGVhbiBBaXIgJiBXYXRlciBsaW1pdHMhIENob29zZSB5b3VyIHJlZ2lvbmFsIGVuZm9yY2VtZW50IHJlc3BvbnNlOmBcbiAgICAgICAgOiBub2RlLmZhY3RvcnlTdGF0dXMgPT09ICdjbGVhbidcbiAgICAgICAgICA/IGAke25vZGUubmFtZX0gaXMgb3BlcmF0aW5nIHdpdGggY2xlYW4gZW5naW5lZXJpbmcgc3RhbmRhcmRzIGFuZCBwcm90ZWN0aW5nIGxvY2FsIGpvYnMuYFxuICAgICAgICAgIDogbm9kZS5mYWN0b3J5U3RhdHVzID09PSAnc2h1dGRvd24nXG4gICAgICAgICAgICA/IGAke25vZGUubmFtZX0gd2FzIHNodXQgZG93biB1bmRlciBFUEEgb3JkZXIuIEVtaXNzaW9ucyBhcmUgemVyby5gXG4gICAgICAgICAgICA6IG5vZGUuZmFjdG9yeVN0YXR1cyA9PT0gJ3JldHJvZml0dGluZydcbiAgICAgICAgICAgICAgPyBgJHtub2RlLm5hbWV9IGlzIGluc3RhbGxpbmcgbW9kZXJuIHNjcnViYmVycyAoJHtub2RlLnN0YXR1c1RpbWVyUXVhcnRlcnN9IHF1YXJ0ZXJzIHJlbWFpbmluZykuYFxuICAgICAgICAgICAgICA6IGAke25vZGUuZGVzY3JpcHRpb259IFlvdSBjYW4gdGFrZSBwcm9hY3RpdmUgZW5mb3JjZW1lbnQgYWN0aW9uIG5vdzpgO1xuXG4gICAgICBpZiAoXG4gICAgICAgIG5vZGUuZmFjdG9yeVN0YXR1cyA9PT0gJ3BvbGx1dGluZycgfHxcbiAgICAgICAgbm9kZS5mYWN0b3J5U3RhdHVzID09PSAndmlvbGF0aW5nJyB8fFxuICAgICAgICBub2RlLmZhY3RvcnlTdGF0dXMgPT09ICdmaW5lZCdcbiAgICAgICkge1xuICAgICAgICBjb25zdCBjYW5BZmZvcmRSZXRyb2ZpdCA9IHRoaXMuc2ltLnN0YXRlLmJ1ZGdldCA+PSBDT1NUUy5yZXRyb2ZpdDtcbiAgICAgICAgdGhpcy5hZGRDaG9pY2VCdXR0b24oXG4gICAgICAgICAgJ0ZpbmUgVmlvbGF0b3InLFxuICAgICAgICAgIGBDb2xsZWN0ICskJHtDT1NUUy5maW5lUmV2ZW51ZX1LIEVQQSByZXZlbnVlLCBjdXQgZW1pc3Npb25zIHRlbXBvcmFyaWx5ICgtMzUlKSwgbWlub3Igam9iIGRpcCAoLTMlKS5gLFxuICAgICAgICAgIGArJCR7Q09TVFMuZmluZVJldmVudWV9S2AsXG4gICAgICAgICAgJ3RhZy1hbWJlcicsXG4gICAgICAgICAgZmFsc2UsXG4gICAgICAgICAgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5zaW0uZW5mb3JjZUZhY3Rvcnkobm9kZS5pZCwgJ2ZpbmUnKTtcbiAgICAgICAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgICAgIH1cbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5hZGRDaG9pY2VCdXR0b24oXG4gICAgICAgICAgJ01hbmRhdG9yeSBTaHV0ZG93bicsXG4gICAgICAgICAgYEluc3RhbnRseSBjbGVhcnMgMTAwJSBvZiB0aGlzIGZhY3RvcnkncyBzbW9nICYgcml2ZXIgZGlzY2hhcmdlLCBidXQgZHJvcHMgVG93biBFbXBsb3ltZW50IGJ5IC0ke25vZGUuam9ic1dlaWdodH0lLmAsXG4gICAgICAgICAgYC0ke25vZGUuam9ic1dlaWdodH0lIEpPQlNgLFxuICAgICAgICAgICd0YWctcmVkJyxcbiAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnNpbS5lbmZvcmNlRmFjdG9yeShub2RlLmlkLCAnc2h1dGRvd24nKTtcbiAgICAgICAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgICAgIH1cbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5hZGRDaG9pY2VCdXR0b24oXG4gICAgICAgICAgJ1N1YnNpZGl6ZWQgUmV0cm9maXQnLFxuICAgICAgICAgIGBDb3N0cyAkJHtDT1NUUy5yZXRyb2ZpdH1LLiBJbnN0YWxscyBjbGVhbiBzY3J1YmJlcnMgaW4gMiBxdWFydGVycyAoLTg1JSBwb2xsdXRpb24pIGFuZCBwcm90ZWN0cyBsb2NhbCBqb2JzICgrMiUpLmAsXG4gICAgICAgICAgYC0kJHtDT1NUUy5yZXRyb2ZpdH1LYCxcbiAgICAgICAgICAndGFnLWdyZWVuJyxcbiAgICAgICAgICAhY2FuQWZmb3JkUmV0cm9maXQsXG4gICAgICAgICAgKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHRoaXMuc2ltLmVuZm9yY2VGYWN0b3J5KG5vZGUuaWQsICdyZXRyb2ZpdCcpKSB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgICAgICB9XG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChub2RlLnR5cGUgPT09ICdoaWdod2F5Jykge1xuICAgICAgdGhpcy5lbmZLaWNrZXIudGV4dENvbnRlbnQgPSAnQ0xFQU4gQUlSIEFDVCBcdTAwQjcgVFJBRkZJQyBDT1JSSURPUic7XG4gICAgICB0aGlzLmVuZlRpdGxlLnRleHRDb250ZW50ID0gbm9kZS5uYW1lO1xuICAgICAgdGhpcy5lbmZCb2R5LnRleHRDb250ZW50ID1cbiAgICAgICAgbm9kZS5sZXZlbCA+PSBub2RlLm1heExldmVsXG4gICAgICAgICAgPyBgJHtub2RlLm5hbWV9IG1lZXRzIFBoYXNlIElJIENhdGFseXRpYyBDb252ZXJ0ZXIgc3RhbmRhcmRzLiBBaXIgc21vZyBncmVhdGx5IHJlZHVjZWQhYFxuICAgICAgICAgIDogYCR7bm9kZS5kZXNjcmlwdGlvbn0gRW5hY3QgcGhhc2VkIHVubGVhZGVkIGdhc29saW5lICYgY2F0YWx5dGljIGNvbnZlcnRlciBzdGFuZGFyZHMgaGVyZS5gO1xuICAgICAgaWYgKG5vZGUubGV2ZWwgPCBub2RlLm1heExldmVsKSB7XG4gICAgICAgIGNvbnN0IGNhbkFmZm9yZCA9IHRoaXMuc2ltLnN0YXRlLmJ1ZGdldCA+PSBDT1NUUy5jYXRhbHl0aWM7XG4gICAgICAgIGNvbnN0IG5leHRMYWJlbCA9IG5vZGUubGV2ZWwgPT09IDAgPyAnUGhhc2UgSTogVW5sZWFkZWQgRnVlbCBNYW5kYXRlJyA6ICdQaGFzZSBJSTogQ2F0YWx5dGljIENvbnZlcnRlcnMnO1xuICAgICAgICB0aGlzLmFkZENob2ljZUJ1dHRvbihcbiAgICAgICAgICBuZXh0TGFiZWwsXG4gICAgICAgICAgJ1N1YnN0YW50aWFsbHkgcmVkdWNlcyBoaWdod2F5IGV4aGF1c3QgYW5kIGltcHJvdmVzIHJlZ2lvbmFsIEFpciBRdWFsaXR5LicsXG4gICAgICAgICAgYC0kJHtDT1NUUy5jYXRhbHl0aWN9S2AsXG4gICAgICAgICAgJ3RhZy1ncmVlbicsXG4gICAgICAgICAgIWNhbkFmZm9yZCxcbiAgICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgICBpZiAodGhpcy5zaW0uZGVwbG95U3RhbmRhcmQobm9kZS5pZCkub2spIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgICAgIH1cbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKG5vZGUudHlwZSA9PT0gJ3RyZWF0bWVudF9wYWQnKSB7XG4gICAgICB0aGlzLmVuZktpY2tlci50ZXh0Q29udGVudCA9ICdDTEVBTiBXQVRFUiBBQ1QgXHUwMEI3IE1VTklDSVBBTCBJTkZSQVNUUlVDVFVSRSc7XG4gICAgICB0aGlzLmVuZlRpdGxlLnRleHRDb250ZW50ID0gbm9kZS5uYW1lO1xuICAgICAgdGhpcy5lbmZCb2R5LnRleHRDb250ZW50ID1cbiAgICAgICAgbm9kZS5sZXZlbCA+PSBub2RlLm1heExldmVsXG4gICAgICAgICAgPyAnTXVuaWNpcGFsIFdhc3Rld2F0ZXIgVHJlYXRtZW50IFBsYW50IGlzIGFjdGl2ZSwgZmlsdGVyaW5nIGluZHVzdHJpYWwgZWZmbHVlbnQgYmVmb3JlIGl0IHJlYWNoZXMgdGhlIGVzdHVhcnkuJ1xuICAgICAgICAgIDogYCR7bm9kZS5kZXNjcmlwdGlvbn0gQ29uc3RydWN0aW9uIGFsc28gY3JlYXRlcyArMyUgbXVuaWNpcGFsIGVuZ2luZWVyaW5nIGpvYnMhYDtcbiAgICAgIGlmIChub2RlLmxldmVsIDwgbm9kZS5tYXhMZXZlbCkge1xuICAgICAgICBjb25zdCBjYW5BZmZvcmQgPSB0aGlzLnNpbS5zdGF0ZS5idWRnZXQgPj0gQ09TVFMud2FzdGV3YXRlcjtcbiAgICAgICAgdGhpcy5hZGRDaG9pY2VCdXR0b24oXG4gICAgICAgICAgJ0J1aWxkIFdhc3Rld2F0ZXIgVHJlYXRtZW50IFBsYW50JyxcbiAgICAgICAgICAnRmlsdGVycyBmYWN0b3J5IHJpdmVyIGRpc2NoYXJnZSwgYm9vc3RzIFJpdmVyIENsYXJpdHkgc2lnbmlmaWNhbnRseSwgYW5kIGFkZHMgKzMlIGpvYnMuJyxcbiAgICAgICAgICBgLSQke0NPU1RTLndhc3Rld2F0ZXJ9S2AsXG4gICAgICAgICAgJ3RhZy1ncmVlbicsXG4gICAgICAgICAgIWNhbkFmZm9yZCxcbiAgICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgICBpZiAodGhpcy5zaW0uZGVwbG95U3RhbmRhcmQobm9kZS5pZCkub2spIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgICAgIH1cbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKG5vZGUudHlwZSA9PT0gJ2Zhcm1sYW5kJykge1xuICAgICAgdGhpcy5lbmZLaWNrZXIudGV4dENvbnRlbnQgPSAnUEVTVElDSURFIFJFR1VMQVRJT04gXHUwMEI3IFdBVEVSU0hFRCBSVU5PRkYnO1xuICAgICAgdGhpcy5lbmZUaXRsZS50ZXh0Q29udGVudCA9IG5vZGUubmFtZTtcbiAgICAgIHRoaXMuZW5mQm9keS50ZXh0Q29udGVudCA9XG4gICAgICAgIG5vZGUubGV2ZWwgPj0gbm9kZS5tYXhMZXZlbFxuICAgICAgICAgID8gJ0REVCBpcyBiYW5uZWQgaGVyZS4gRWNvbG9naWNhbCBwZXN0IGNvbnRyb2wgcHJvdGVjdHMgcml2ZXIgdHJvdXQgYW5kIGxvY2FsIHNvbmdiaXJkcy4nXG4gICAgICAgICAgOiBgJHtub2RlLmRlc2NyaXB0aW9ufSBGdW5kIGEgdHJhbnNpdGlvbiBhd2F5IGZyb20gRERUIHRvIHByb3RlY3Qgcml2ZXIgd2lsZGxpZmUuYDtcbiAgICAgIGlmIChub2RlLmxldmVsIDwgbm9kZS5tYXhMZXZlbCkge1xuICAgICAgICBjb25zdCBjYW5BZmZvcmQgPSB0aGlzLnNpbS5zdGF0ZS5idWRnZXQgPj0gQ09TVFMuZGR0O1xuICAgICAgICB0aGlzLmFkZENob2ljZUJ1dHRvbihcbiAgICAgICAgICAnRW5hY3QgRERUIC8gUGVzdGljaWRlIEJhbicsXG4gICAgICAgICAgJ0hhbHRzIHRveGljIGFncmljdWx0dXJhbCBydW5vZmYgaW50byB0aGUgcml2ZXIsIHJlc3RvcmluZyBSaXZlciBDbGFyaXR5IGFuZCBzaWx2ZXIgdHJvdXQuJyxcbiAgICAgICAgICBgLSQke0NPU1RTLmRkdH1LYCxcbiAgICAgICAgICAndGFnLWdyZWVuJyxcbiAgICAgICAgICAhY2FuQWZmb3JkLFxuICAgICAgICAgICgpID0+IHtcbiAgICAgICAgICAgIGlmICh0aGlzLnNpbS5kZXBsb3lTdGFuZGFyZChub2RlLmlkKS5vaykgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICAgICAgfVxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZktpY2tlci50ZXh0Q29udGVudCA9ICdDT01NVU5JVFkgRElTVFJJQ1QnO1xuICAgICAgdGhpcy5lbmZUaXRsZS50ZXh0Q29udGVudCA9IG5vZGUubmFtZTtcbiAgICAgIHRoaXMuZW5mQm9keS50ZXh0Q29udGVudCA9IGAke25vZGUuZGVzY3JpcHRpb259IEN1cnJlbnQgVG93biBFbXBsb3ltZW50OiAke01hdGgucm91bmQodGhpcy5zaW0uc3RhdGUuZW1wbG95bWVudCl9JS4gS2VlcCBlbXBsb3ltZW50IGF0ICR7RU1QTE9ZTUVOVF9GTE9PUn0lIG9yIGhpZ2hlciB3aGlsZSBsaWZ0aW5nIEFpciAmIFJpdmVyIGdhdWdlcyB0byA4MCUrLmA7XG4gICAgfVxuXG4gICAgdGhpcy5lbmZNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCd1aS1oaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgYWRkQ2hvaWNlQnV0dG9uKFxuICAgIHRpdGxlOiBzdHJpbmcsXG4gICAgZGVzYzogc3RyaW5nLFxuICAgIHRhZ1RleHQ6IHN0cmluZyxcbiAgICB0YWdDbGFzczogc3RyaW5nLFxuICAgIGRpc2FibGVkOiBib29sZWFuLFxuICAgIG9uQ2xpY2s6ICgpID0+IHZvaWRcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgYnRuLmNsYXNzTmFtZSA9IGBjaG9pY2UtYnRuJHtkaXNhYmxlZCA/ICcgZGlzYWJsZWQnIDogJyd9YDtcbiAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJjaG9pY2UtdGl0bGVcIj4ke3RpdGxlfTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJjaG9pY2UtZGVzY1wiPiR7ZGVzY308L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLXRhZyAke3RhZ0NsYXNzfVwiPiR7dGFnVGV4dH08L3NwYW4+XG4gICAgYDtcbiAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoZGlzYWJsZWQpIHJldHVybjtcbiAgICAgIG9uQ2xpY2soKTtcbiAgICB9KTtcbiAgICB0aGlzLmVuZkFjdGlvbnMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgfVxuXG4gIHByaXZhdGUgY2xvc2VNb2RhbCgpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZU1vZGFsTm9kZUlkID0gbnVsbDtcbiAgICB0aGlzLmVuZk1vZGFsLmNsYXNzTGlzdC5hZGQoJ3VpLWhpZGRlbicpO1xuICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zaW0uc2V0U3BlZWQodGhpcy5zcGVlZEJlZm9yZU1vZGFsIHx8IDEpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcHVzaFRvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBlbC5jbGFzc05hbWUgPSAndG9hc3QtbXNnJztcbiAgICBlbC50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0aGlzLnRvYXN0RmVlZC5hcHBlbmRDaGlsZChlbCk7XG4gICAgd2hpbGUgKHRoaXMudG9hc3RGZWVkLmNoaWxkcmVuLmxlbmd0aCA+IDIpIHtcbiAgICAgIHRoaXMudG9hc3RGZWVkLnJlbW92ZUNoaWxkKHRoaXMudG9hc3RGZWVkLmZpcnN0Q2hpbGQhKTtcbiAgICB9XG4gICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgZWwucmVtb3ZlKCk7XG4gICAgfSwgMzYwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclN1bW1hcnkoKTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICB0aGlzLnN1bUtpY2tlci50ZXh0Q29udGVudCA9IHN0LndvblxuICAgICAgPyAnMTk3NSBFUEEgUkVHSU9OQUwgQ09NTUVOREFUSU9OJ1xuICAgICAgOiAnMTk3NSBDT01QTElBTkNFIFJFVklFVyBGQUlMRUQnO1xuICAgIHRoaXMuc3VtVGl0bGUudGV4dENvbnRlbnQgPSBzdC53b24gPyAnQ0xFQVIgU0tJRVMgQUNISUVWRUQhJyA6ICdURVJNIEVOREVEIEVBUkxZJztcbiAgICB0aGlzLnN1bVRpdGxlLnN0eWxlLmNvbG9yID0gc3Qud29uID8gJ3ZhcigtLWVtZXJhbGQpJyA6ICd2YXIoLS10ZXJyYWNvdHRhKSc7XG4gICAgdGhpcy5zdW1Cb2R5LnRleHRDb250ZW50ID0gc3QuZW5kUmVhc29uO1xuXG4gICAgdGhpcy5zdW1TdGF0cy5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZ29hbC1ib3hcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImctdmFsXCIgc3R5bGU9XCJjb2xvcjogdmFyKC0tY2VydWxlYW4pO1wiPiR7TWF0aC5yb3VuZChzdC5haXJRdWFsaXR5KX0lPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJnLWxibFwiPkZpbmFsIEFpcjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZ29hbC1ib3hcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImctdmFsXCIgc3R5bGU9XCJjb2xvcjogdmFyKC0tZW1lcmFsZCk7XCI+JHtNYXRoLnJvdW5kKHN0LnJpdmVyQ2xhcml0eSl9JTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZy1sYmxcIj5GaW5hbCBSaXZlcjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZ29hbC1ib3hcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImctdmFsXCIgc3R5bGU9XCJjb2xvcjogdmFyKC0tb2NocmUpO1wiPiR7TWF0aC5yb3VuZChzdC5lbXBsb3ltZW50KX0lPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJnLWxibFwiPkVtcGxveW1lbnQ8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gICAgdGhpcy5zdW1TY29yZS50ZXh0Q29udGVudCA9IGBTY29yZTogJHtzdC5zY29yZX0gKEJlc3Q6ICR7c3QuYmVzdFNjb3JlfSlgO1xuICAgIHRoaXMuc3VtTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndWktaGlkZGVuJyk7XG4gIH1cblxuICByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzdC5zY3JlZW4gPT09ICdwbGF5aW5nJztcblxuICAgIHRoaXMudGl0bGVNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCd1aS1oaWRkZW4nLCBzdC5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMudG9wQmFyLmNsYXNzTGlzdC50b2dnbGUoJ3VpLWhpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuYm90dG9tRG9jay5jbGFzc0xpc3QudG9nZ2xlKCd1aS1oaWRkZW4nLCAhaXNQbGF5aW5nKTtcblxuICAgIHRoaXMuYmVzdFJlY29yZC50ZXh0Q29udGVudCA9IHN0LmJlc3RTY29yZSA+IDAgPyBgQmVzdCBUZXJtIFNjb3JlOiAke3N0LmJlc3RTY29yZX1gIDogJzE5NzBcdTIwMTMxOTc1IFRlcm0nO1xuXG4gICAgaWYgKCFpc1BsYXlpbmcpIHtcbiAgICAgIHRoaXMuY3Jpc2lzQmFubmVyLmNsYXNzTGlzdC5hZGQoJ3VpLWhpZGRlbicpO1xuICAgICAgdGhpcy5oaWRlVG9vbHRpcCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIEdhdWdlc1xuICAgIGNvbnN0IGFpciA9IE1hdGgucm91bmQoc3QuYWlyUXVhbGl0eSk7XG4gICAgY29uc3Qgd2F0ZXIgPSBNYXRoLnJvdW5kKHN0LnJpdmVyQ2xhcml0eSk7XG4gICAgY29uc3Qgam9icyA9IE1hdGgucm91bmQoc3QuZW1wbG95bWVudCk7XG5cbiAgICB0aGlzLnZhbEFpci50ZXh0Q29udGVudCA9IGAke2Fpcn0lYDtcbiAgICB0aGlzLmZpbGxBaXIuc3R5bGUud2lkdGggPSBgJHthaXJ9JWA7XG4gICAgdGhpcy5maWxsQWlyLnN0eWxlLmJhY2tncm91bmRDb2xvciA9IGFpciA+PSBUQVJHRVRfQUlSID8gJyMyNDdiYTAnIDogYWlyID49IDU1ID8gJyNkOThhMmInIDogJyNjODRiMzEnO1xuXG4gICAgdGhpcy52YWxXYXRlci50ZXh0Q29udGVudCA9IGAke3dhdGVyfSVgO1xuICAgIHRoaXMuZmlsbFdhdGVyLnN0eWxlLndpZHRoID0gYCR7d2F0ZXJ9JWA7XG4gICAgdGhpcy5maWxsV2F0ZXIuc3R5bGUuYmFja2dyb3VuZENvbG9yID0gd2F0ZXIgPj0gVEFSR0VUX1dBVEVSID8gJyMyZTdkNWInIDogd2F0ZXIgPj0gNTUgPyAnIzVjOTQ2ZScgOiAnIzhhNmYzMyc7XG5cbiAgICB0aGlzLnZhbEpvYnMudGV4dENvbnRlbnQgPSBgJHtqb2JzfSVgO1xuICAgIHRoaXMuZmlsbEpvYnMuc3R5bGUud2lkdGggPSBgJHtqb2JzfSVgO1xuICAgIHRoaXMuZmlsbEpvYnMuc3R5bGUuYmFja2dyb3VuZENvbG9yID0gam9icyA+PSA2MCA/ICcjMmU3ZDViJyA6IGpvYnMgPj0gRU1QTE9ZTUVOVF9GTE9PUiArIDEwID8gJyNkOThhMmInIDogJyNiODMyMjcnO1xuXG4gICAgdGhpcy52YWxCdWRnZXQudGV4dENvbnRlbnQgPSBgJCR7TWF0aC5yb3VuZChzdC5idWRnZXQpfUtgO1xuICAgIHRoaXMudmFsUXVhcnRlci50ZXh0Q29udGVudCA9IGZvcm1hdFF1YXJ0ZXIoc3QucXVhcnRlckluZGV4KTtcblxuICAgIC8vIFNwZWVkIGJ1dHRvbnNcbiAgICB0aGlzLmJ0blBhdXNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHN0LnNwZWVkID09PSAwKTtcbiAgICB0aGlzLmJ0blBhdXNlLnRleHRDb250ZW50ID0gc3Quc3BlZWQgPT09IDAgPyAnPicgOiAnSUknO1xuICAgIHRoaXMuYnRuU3BlZWQxLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHN0LnNwZWVkID09PSAxKTtcbiAgICB0aGlzLmJ0blNwZWVkMi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzdC5zcGVlZCA9PT0gMik7XG5cbiAgICAvLyBQb2xpY3kgYnV0dG9uc1xuICAgIHRoaXMudG9vbEJ1dHRvbnMuY2F0YWx5dGljLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgc3Quc2VsZWN0ZWRUb29sID09PSAnY2F0YWx5dGljJyk7XG4gICAgdGhpcy50b29sQnV0dG9ucy5jYXRhbHl0aWMuY2xhc3NMaXN0LnRvZ2dsZSgnZGlzYWJsZWQnLCBzdC5idWRnZXQgPCBDT1NUUy5jYXRhbHl0aWMpO1xuXG4gICAgdGhpcy50b29sQnV0dG9ucy53YXN0ZXdhdGVyLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgc3Quc2VsZWN0ZWRUb29sID09PSAnd2FzdGV3YXRlcicpO1xuICAgIHRoaXMudG9vbEJ1dHRvbnMud2FzdGV3YXRlci5jbGFzc0xpc3QudG9nZ2xlKCdkaXNhYmxlZCcsIHN0LmJ1ZGdldCA8IENPU1RTLndhc3Rld2F0ZXIpO1xuXG4gICAgdGhpcy50b29sQnV0dG9ucy5kZHQuY2xhc3NMaXN0LnRvZ2dsZSgnc2VsZWN0ZWQnLCBzdC5zZWxlY3RlZFRvb2wgPT09ICdkZHQnKTtcbiAgICB0aGlzLnRvb2xCdXR0b25zLmRkdC5jbGFzc0xpc3QudG9nZ2xlKCdkaXNhYmxlZCcsIHN0LmJ1ZGdldCA8IENPU1RTLmRkdCk7XG5cbiAgICAvLyBDcmlzaXMgQmFubmVyXG4gICAgaWYgKHN0LmFjdGl2ZUNyaXNpcykge1xuICAgICAgdGhpcy5jcmlzaXNCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndWktaGlkZGVuJyk7XG4gICAgICB0aGlzLmNyaXNpc1RpdGxlLnRleHRDb250ZW50ID0gYFBJUEVMSU5FIFJVUFRVUkU6ICR7c3QuYWN0aXZlQ3Jpc2lzLnNpdGUubmFtZS50b1VwcGVyQ2FzZSgpfWA7XG4gICAgICB0aGlzLmNyaXNpc0Rlc2MudGV4dENvbnRlbnQgPSAnUml2ZXIgY2xhcml0eSBwbHVtbWV0aW5nISBEZXBsb3kgY29udGFpbm1lbnQgYm9vbXMgaW1tZWRpYXRlbHkuJztcbiAgICAgIHRoaXMuYnRuQ29udGFpbkNyaXNpcy50ZXh0Q29udGVudCA9XG4gICAgICAgIHN0LmJ1ZGdldCA+PSBDT1NUUy5jb250YWluQ3Jpc2lzID8gYENvbnRhaW4gKCQke0NPU1RTLmNvbnRhaW5DcmlzaXN9SylgIDogJ0VtZXJnZW5jeSBDb250YWluJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jcmlzaXNCYW5uZXIuY2xhc3NMaXN0LmFkZCgndWktaGlkZGVuJyk7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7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QUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixhQUFhO0FBQUEsTUFDYixXQUFXO0FBQUEsTUFDWCxhQUFhO0FBQUEsTUFDYixZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGFBQWE7QUFBQSxNQUNiLFdBQVc7QUFBQSxNQUNYLGFBQWE7QUFBQSxNQUNiLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osYUFBYTtBQUFBLE1BQ2IsV0FBVztBQUFBLE1BQ1gsYUFBYTtBQUFBLE1BQ2IsWUFBWTtBQUFBLElBQ2Q7QUFBQTtBQUFBLElBR0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGFBQWE7QUFBQSxNQUNiLFdBQVc7QUFBQSxNQUNYLGFBQWE7QUFBQSxNQUNiLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osYUFBYTtBQUFBLE1BQ2IsV0FBVztBQUFBLE1BQ1gsYUFBYTtBQUFBLE1BQ2IsWUFBWTtBQUFBLElBQ2Q7QUFBQTtBQUFBLElBR0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLGFBQWE7QUFBQSxNQUNiLFdBQVc7QUFBQSxNQUNYLGFBQWE7QUFBQSxNQUNiLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtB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TUFBTSxHQUFHLElBQUk7QUFBQSxRQUM1QjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLEdBQUcsQ0FBQztBQUNsRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFBQSxRQUNiO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksU0FBUyxDQUFDO0FBQUEsTUFDaEI7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFNBQVMsQ0FBQztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxZQUFZO0FBQ1YsWUFBSSxhQUFhO0FBQUEsTUFDbkI7QUFBQSxNQUNBLFdBQVcsTUFBa0I7QUFDM0IsWUFBSSxXQUFXLElBQUk7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsbUJBQW1CO0FBQ2pCLFlBQUksY0FBYztBQUFBLE1BQ3BCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
