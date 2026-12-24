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

  // ../tmp/pf-build-phaser-shim-ba7ZeZ/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-ba7ZeZ/phaser-global-shim.cjs"(exports, module) {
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
  var TRACKS = {
    bgm: "assets/audio/bgm_1930s.mp3",
    dial: "assets/audio/sfx_dial_click.wav",
    snap: "assets/audio/sfx_needle_snap.wav",
    stamp: "assets/audio/sfx_enact_stamp.wav",
    telegraph: "assets/audio/sfx_telegraph.wav",
    bankrun: "assets/audio/sfx_bank_run.wav",
    power: "assets/audio/sfx_power_on.wav",
    victory: "assets/audio/sfx_victory.wav"
  };
  var CabinetAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.28,
        sfxVolume: 0.72,
        muteStorageKey: "new_deal_cabinet_muted",
        defaultSfxMinGapMs: 35
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load(TRACKS);
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        void this.init().then(() => {
          this.mgr.playBgm("bgm", { loop: true, volume: 0.28, fadeMs: 600 });
        });
      }
    }
    toggleMute() {
      this.mgr.unlock();
      const muted = this.mgr.toggleMute();
      if (!muted && this.bgmStarted) {
        this.mgr.playBgm("bgm", { loop: true, volume: 0.28, fadeMs: 250 });
      }
      return muted;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    playDialClick(level) {
      this.mgr.playSfx("dial", { volume: 0.65, rate: 0.92 + level * 0.06, jitter: 0.02 });
    }
    playNeedleSnap() {
      this.mgr.playSfx("snap", { volume: 0.72, rate: 1, jitter: 0.03 });
    }
    playEnactStamp() {
      this.mgr.playSfx("stamp", { volume: 0.78, rate: 1 });
    }
    playTelegraph() {
      this.mgr.playSfx("telegraph", { volume: 0.7, rate: 1 });
    }
    playBankRun() {
      this.mgr.playSfx("bankrun", { volume: 0.85, rate: 1 });
    }
    playPowerOn() {
      this.mgr.playSfx("power", { volume: 0.7, rate: 1 });
    }
    playVictory() {
      this.mgr.playSfx("victory", { volume: 0.8, rate: 1 });
    }
  };

  // src/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    mapBg;
    gridGfx;
    dustGfx;
    vignetteGfx;
    nodes = [];
    dustMotes = [];
    simTime = 0;
    currentState = null;
    mapRect = { x: 0, y: 0, w: 1280, h: 640 };
    flashRedTimer = 0;
    powerPulseTimer = 0;
    onResizeBound;
    constructor() {
      super("MapScene");
    }
    init() {
      this.simTime = 0;
      this.flashRedTimer = 0;
      this.powerPulseTimer = 0;
      this.nodes = [
        // Tennessee Valley Hydroelectric Dam (Southeast/Appalachia)
        { id: "tva_dam", texture: "dam_hydro", nx: 0.65, ny: 0.57, baseScale: 0.34, role: "dam" },
        // WPA / Hoover-style Western Steel Bridge (West/Midwest corridor)
        { id: "wpa_bridge", texture: "bridge_steel", nx: 0.32, ny: 0.44, baseScale: 0.32, role: "bridge" },
        // Federal Reserve / FDIC Banking Center (Northeast)
        { id: "fdic_bank", texture: "bank_reserve", nx: 0.78, ny: 0.36, baseScale: 0.32, role: "bank" },
        // Great Plains CCC & Rural Power Pylon (Central Plains)
        { id: "plains_tower", texture: "farm_tower", nx: 0.49, ny: 0.48, baseScale: 0.34, role: "farm" },
        // Upper Midwest / Pacific Rural Tower
        { id: "west_tower", texture: "farm_tower", nx: 0.21, ny: 0.31, baseScale: 0.27, role: "farm" }
      ];
      this.dustMotes = [];
      for (let i = 0; i < 42; i++) {
        this.dustMotes.push({
          x: Math.random(),
          y: 0.22 + Math.random() * 0.48,
          vx: 0.16 + Math.random() * 0.22,
          vy: -0.02 + Math.random() * 0.04,
          len: 18 + Math.random() * 34,
          alpha: 0.2 + Math.random() * 0.35
        });
      }
    }
    preload() {
      if (!this.textures.exists("cabinet_map_bg")) {
        this.load.image("cabinet_map_bg", "assets/backgrounds/cabinet_map_bg.png");
      }
      if (!this.textures.exists("dam_hydro")) {
        this.load.image("dam_hydro", "assets/sprites/dam_hydro.png");
      }
      if (!this.textures.exists("bridge_steel")) {
        this.load.image("bridge_steel", "assets/sprites/bridge_steel.png");
      }
      if (!this.textures.exists("bank_reserve")) {
        this.load.image("bank_reserve", "assets/sprites/bank_reserve.png");
      }
      if (!this.textures.exists("farm_tower")) {
        this.load.image("farm_tower", "assets/sprites/farm_tower.png");
      }
    }
    create() {
      this.cameras.main.setBackgroundColor("#0C1520");
      this.mapBg = this.add.image(0, 0, "cabinet_map_bg").setOrigin(0.5, 0.5);
      this.gridGfx = this.add.graphics();
      this.dustGfx = this.add.graphics();
      this.vignetteGfx = this.add.graphics();
      for (const node of this.nodes) {
        node.halo = this.add.circle(0, 0, 38, 15977058, 0.22);
        node.ring = this.add.circle(0, 0, 44, 0, 0).setStrokeStyle(2.5, 15977058, 0.75);
        node.sprite = this.add.image(0, 0, node.texture).setOrigin(0.5, 0.5);
      }
      this.layout(this.scale.width, this.scale.height);
      this.onResizeBound = (size) => {
        this.layout(size.width, size.height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
      });
      this.game.events.emit("map-scene-ready");
    }
    setGameState(state) {
      this.currentState = state;
    }
    triggerBankRunFlash() {
      this.flashRedTimer = 1.4;
      this.cameras.main.shake(260, 4e-3);
    }
    triggerPowerPulse() {
      this.powerPulseTimer = 1.2;
    }
    stepSim(dtSec) {
      this.simTime += dtSec;
      if (this.flashRedTimer > 0) this.flashRedTimer = Math.max(0, this.flashRedTimer - dtSec);
      if (this.powerPulseTimer > 0) this.powerPulseTimer = Math.max(0, this.powerPulseTimer - dtSec);
      if (this.currentState?.dustBowlActive) {
        for (const m of this.dustMotes) {
          m.x += m.vx * dtSec;
          m.y += m.vy * dtSec;
          if (m.x > 0.78) {
            m.x = 0.22;
            m.y = 0.26 + Math.random() * 0.42;
          }
        }
      }
      this.renderDynamicLayers();
    }
    update(_time, delta) {
      const dtSec = Math.min(delta / 1e3, 0.05);
      this.stepSim(dtSec);
    }
    layout(w, h) {
      if (!this.mapBg) return;
      const topReserve = Math.min(48, h * 0.09);
      const bottomReserve = h < 460 ? h * 0.44 : Math.min(248, h * 0.36);
      const availH = Math.max(160, h - topReserve - bottomReserve);
      const imgW = 2048;
      const imgH = 1024;
      const coverScale = Math.max(w / imgW, h / imgH);
      const fitTopScale = Math.min(w * 0.98 / imgW, availH * 1.38 / imgH);
      const chosenScale = Math.max(coverScale * 0.92, fitTopScale);
      const dispW = imgW * chosenScale;
      const dispH = imgH * chosenScale;
      const centerX = w * 0.5;
      const centerY = topReserve + availH * 0.52;
      this.mapBg.setPosition(centerX, centerY).setDisplaySize(dispW, dispH);
      this.mapRect = {
        x: centerX - dispW * 0.5,
        y: centerY - dispH * 0.5,
        w: dispW,
        h: dispH
      };
      const landmarkUnit = Math.min(w, h) / 720;
      for (const node of this.nodes) {
        const px = this.mapRect.x + node.nx * this.mapRect.w;
        const py = this.mapRect.y + node.ny * this.mapRect.h;
        const s = Math.max(0.18, node.baseScale * landmarkUnit);
        node.sprite?.setPosition(px, py).setScale(s);
        node.halo?.setPosition(px, py).setRadius(Math.max(22, 118 * s));
        node.ring?.setPosition(px, py).setRadius(Math.max(26, 134 * s));
      }
      if (this.vignetteGfx) {
        this.vignetteGfx.clear();
        this.vignetteGfx.fillStyle(791840, 0.38);
        this.vignetteGfx.fillRect(0, 0, w, topReserve + 8);
        this.vignetteGfx.fillStyle(791840, 0.48);
        this.vignetteGfx.fillRect(0, h - bottomReserve, w, bottomReserve);
      }
      this.renderDynamicLayers();
    }
    renderDynamicLayers() {
      if (!this.gridGfx || !this.dustGfx) return;
      this.gridGfx.clear();
      this.dustGfx.clear();
      const st = this.currentState;
      const powerPct = st ? st.metrics.ruralPower / 100 : 0.15;
      const bankPct = st ? st.metrics.bankStability / 100 : 0.32;
      const tvaLvl = st ? st.allocations.tva : 2;
      const fdicLvl = st ? st.allocations.fdic : 2;
      const bankDanger = Boolean(st?.bankRunAlert) || fdicLvl === 0 || this.flashRedTimer > 0;
      const byId = /* @__PURE__ */ new Map();
      for (const n of this.nodes) {
        if (n.sprite) byId.set(n.id, { x: n.sprite.x, y: n.sprite.y });
      }
      const corridors = [
        ["tva_dam", "plains_tower", 0.15],
        ["tva_dam", "fdic_bank", 0.25],
        ["plains_tower", "wpa_bridge", 0.4],
        ["wpa_bridge", "west_tower", 0.55],
        ["plains_tower", "fdic_bank", 0.65]
      ];
      for (let i = 0; i < corridors.length; i++) {
        const [aKey, bKey, threshold] = corridors[i];
        const a = byId.get(aKey);
        const b = byId.get(bKey);
        if (!a || !b) continue;
        const energized = powerPct >= threshold || tvaLvl >= 3 && i === 0;
        const baseAlpha = energized ? 0.85 : 0.22;
        const color = energized ? 15977058 : 6124168;
        if (energized) {
          const pulseGlow = 0.2 + 0.12 * Math.sin(this.simTime * 4 + i);
          this.gridGfx.lineStyle(7, 15977058, pulseGlow + this.powerPulseTimer * 0.25);
          this.gridGfx.beginPath();
          this.gridGfx.moveTo(a.x, a.y);
          this.gridGfx.lineTo(b.x, b.y);
          this.gridGfx.strokePath();
        }
        this.gridGfx.lineStyle(energized ? 2.5 : 1.5, color, baseAlpha);
        this.gridGfx.beginPath();
        this.gridGfx.moveTo(a.x, a.y);
        this.gridGfx.lineTo(b.x, b.y);
        this.gridGfx.strokePath();
        if (energized) {
          const prog = (this.simTime * (0.45 + tvaLvl * 0.12) + i * 0.31) % 1;
          const sx = import_phaser.default.Math.Linear(a.x, b.x, prog);
          const sy = import_phaser.default.Math.Linear(a.y, b.y, prog);
          this.gridGfx.fillStyle(16774604, 0.95);
          this.gridGfx.fillCircle(sx, sy, 3.8);
        }
      }
      for (let i = 0; i < this.nodes.length; i++) {
        const n = this.nodes[i];
        if (!n.halo || !n.ring || !n.sprite) continue;
        const bob = Math.sin(this.simTime * 2.4 + i * 1.1);
        if (n.role === "bank") {
          if (bankDanger) {
            const flash = 0.5 + 0.5 * Math.sin(this.simTime * 9.5);
            n.halo.setFillStyle(14235689, 0.18 + flash * 0.32);
            n.ring.setStrokeStyle(3, 16739171, 0.5 + flash * 0.5);
          } else {
            n.halo.setFillStyle(4564600, 0.14 + bankPct * 0.22);
            n.ring.setStrokeStyle(2.5, 8315054, 0.55 + bob * 0.2);
          }
        } else if (n.role === "dam" || n.role === "farm") {
          const glow = 0.12 + powerPct * 0.28 + this.powerPulseTimer * 0.2;
          n.halo.setFillStyle(15977058, Math.min(0.65, glow));
          n.ring.setStrokeStyle(2.5, 15977058, 0.35 + powerPct * 0.55);
        } else {
          const reliefGlow = st ? (st.allocations.wpa + st.allocations.ccc) / 8 : 0.4;
          n.halo.setFillStyle(14047784, 0.12 + reliefGlow * 0.25);
          n.ring.setStrokeStyle(2.5, 16096627, 0.4 + reliefGlow * 0.45);
        }
        n.ring.setScale(1 + bob * 0.045);
      }
      if (st?.dustBowlActive) {
        for (const m of this.dustMotes) {
          const px = this.mapRect.x + m.x * this.mapRect.w;
          const py = this.mapRect.y + m.y * this.mapRect.h;
          this.dustGfx.lineStyle(3, 12088888, m.alpha);
          this.dustGfx.beginPath();
          this.dustGfx.moveTo(px, py);
          this.dustGfx.lineTo(px - m.len, py + 4);
          this.dustGfx.strokePath();
        }
      }
      if (this.flashRedTimer > 0) {
        this.dustGfx.fillStyle(12136746, Math.min(0.28, this.flashRedTimer * 0.22));
        this.dustGfx.fillRect(0, 0, this.scale.width, this.scale.height);
      }
    }
  };

  // src/data.ts
  var PROGRAMS = [
    {
      id: "ccc",
      acronym: "CCC",
      fullName: "Civilian Conservation Corps",
      category: "RELIEF",
      shortRole: "Jobs & Dust Bowl defense",
      historicalNote: "Created in March 1933, the CCC employed over 3 million young men to plant 3 billion trees, halt Dust Bowl soil erosion, and build national parks.",
      mechanicalNote: "Lowers Unemployment quickly at low debt cost, calms rural protests, and shields the Great Plains against Dust Bowl storms.",
      maxLevel: 4
    },
    {
      id: "wpa",
      acronym: "WPA",
      fullName: "Works Progress Administration",
      category: "RELIEF",
      shortRole: "Mass jobs & public works",
      historicalNote: "Established in 1935, the WPA put 8.5 million Americans to work building bridges, roads, schools, airports, and iconic modernist civic art.",
      mechanicalNote: "Delivers the strongest immediate Unemployment drop and eases urban protests, but carries a higher federal debt cost.",
      maxLevel: 4
    },
    {
      id: "tva",
      acronym: "TVA",
      fullName: "Tennessee Valley Authority",
      category: "RECOVERY",
      shortRole: "Hydro dams & rural power",
      historicalNote: "Chartered in May 1933, the TVA built hydroelectric dams and steel bridges to tame floods and bring affordable electricity to rural farms.",
      mechanicalNote: "Rapidly increases Rural Electrification and builds lasting structural job recovery every quarter thereafter.",
      maxLevel: 4
    },
    {
      id: "fdic",
      acronym: "FDIC",
      fullName: "Federal Deposit Insurance Corp.",
      category: "REFORM",
      shortRole: "Insures deposits; halts runs",
      historicalNote: "Created by the Glass-Steagall Banking Act of 1933, the FDIC guaranteed citizen savings deposits, ending the panic of nationwide bank runs.",
      mechanicalNote: "Boosts and protects Bank Stability. CRITICAL: Leaving FDIC at 0 (or underfunded while banks are fragile) risks fresh Bank Runs that wipe out recovery gains!",
      maxLevel: 4
    },
    {
      id: "ssa",
      acronym: "SSA",
      fullName: "Social Security Act",
      category: "REFORM",
      shortRole: "Pensions & Court standing",
      historicalNote: "Signed in August 1935, Social Security created old-age pensions and unemployment insurance, forming a permanent economic safety net.",
      mechanicalNote: "Strengthens Political Capital, cushions Supreme Court reviews, and stabilizes public confidence against protests and municipal defaults.",
      maxLevel: 4
    }
  ];
  var PROGRAM_MAP = {
    ccc: PROGRAMS[0],
    wpa: PROGRAMS[1],
    tva: PROGRAMS[2],
    fdic: PROGRAMS[3],
    ssa: PROGRAMS[4]
  };
  var SCRIPTED_EVENTS = [
    {
      id: "court_nira",
      seal: "SUPREME COURT CHECK",
      tone: "court",
      title: "High Court Reviews Recovery Codes",
      body: "In a tense constitutional review, the Supreme Court warns that sweeping federal industrial codes exceed Congress\u2019s interstate commerce authority unless paired with careful statutory reform.",
      choices: [
        {
          label: "Redraft Narrower Statutes",
          description: "Preserve core jobs programs with tighter legal language. (+8 Political Capital, +4% Debt, +0.6% Unemployment)",
          effects: { politicalCapital: 8, publicDebt: 4, unemployment: 0.6 },
          newsline: "Cabinet redrafts recovery statutes to satisfy constitutional review."
        },
        {
          label: "Shift Weight to Reform & TVA",
          description: "Anchor recovery in public hydroelectric power and deposit insurance. (+5 Rural Power, +6 Political Capital, +3% Debt)",
          effects: { ruralPower: 5, politicalCapital: 6, publicDebt: 3 },
          newsline: "Administration pivots recovery authority toward TVA and banking reform."
        },
        {
          label: "Press Emergency Executive Mandate",
          description: "Hold unemployment down immediately, but trigger fierce judicial backlash. (-16 Political Capital, -1.0% Unemployment)",
          effects: { politicalCapital: -16, unemployment: -1 },
          newsline: "Executive challenge sparks heated Supreme Court constitutional standoff!"
        }
      ]
    },
    {
      id: "dust_bowl_34",
      seal: "DUST BOWL CRISIS",
      tone: "dust",
      title: "Black Blizzard Sweeps the Plains",
      body: "Towering walls of topsoil darken Kansas, Oklahoma, and the Texas Panhandle. Farms are failing, rural lines are downed, and displaced families are migrating west.",
      choices: [
        {
          label: "Deploy CCC Shelterbelt & Relief",
          description: "Rush conservation crews to plant windbreaks and aid plains towns. (+5% Debt, -0.5% Unemployment, -3% Rural Power)",
          effects: { publicDebt: 5, unemployment: -0.5, ruralPower: -3, politicalCapital: 4 },
          newsline: "CCC shelterbelt crews battle Dust Bowl erosion across the Great Plains."
        },
        {
          label: "Prioritize Rural Grid Repair",
          description: "Protect regional substations and water pumps; farms absorb job losses. (+4% Rural Power, +1.8% Unemployment, +3% Debt)",
          effects: { ruralPower: 4, unemployment: 1.8, publicDebt: 3 },
          newsline: "Emergency crews keep plains power lines running through the dust storms."
        },
        {
          label: "Hold Federal Line (Austerity)",
          description: "Avoid new debt, leaving plains counties to weather the storm alone. (-3% Debt, +2.6% Unemployment, -10 Political Capital)",
          effects: { publicDebt: -3, unemployment: 2.6, politicalCapital: -10 },
          newsline: "Dust Bowl devastates plains employment amid federal budget restraint."
        }
      ]
    },
    {
      id: "municipal_default",
      seal: "FISCAL EMERGENCY",
      tone: "crisis",
      title: "Industrial Cities Face Bond Default",
      body: "Tax revenues have collapsed in three major industrial cities. Mayors telegraph Washington warning that police, schools, and local relief funds will run dry by Friday.",
      choices: [
        {
          label: "Emergency Federal Bridge Loans",
          description: "Backstop municipal bonds through the Treasury. (+8% Debt, +6% Bank Stability, +5 Political Capital)",
          effects: { publicDebt: 8, bankStability: 6, politicalCapital: 5 },
          newsline: "Treasury bridge loans avert municipal bond defaults across industrial cities."
        },
        {
          label: "Require Balanced-Budget Cuts",
          description: "Insist cities trim payrolls before receiving aid. (-2% Debt, +2.0% Unemployment, -6% Bank Stability)",
          effects: { publicDebt: -2, unemployment: 2, bankStability: -6, politicalCapital: -6 },
          newsline: "City austerity cuts swell local jobless rolls and rattle regional banks."
        }
      ]
    },
    {
      id: "economic_protests",
      seal: "CIVIL UNREST",
      tone: "crisis",
      title: "Nationwide Relief Marches",
      body: "Jobless workers and veterans rally outside state capitols demanding faster public-works hiring and guaranteed winter relief.",
      choices: [
        {
          label: "Authorize Rapid WPA Hiring Wave",
          description: "Open immediate municipal bridge and road projects. (-1.8% Unemployment, +7% Debt, +6 Political Capital)",
          effects: { unemployment: -1.8, publicDebt: 7, politicalCapital: 6 },
          newsline: "Emergency WPA bridge and road crews answer nationwide relief marches."
        },
        {
          label: "Address Nation by Radio",
          description: "Appeal for patience while steady structural recovery builds. (-6 Political Capital, +2% Bank Stability)",
          effects: { politicalCapital: -6, bankStability: 2 },
          newsline: "Fireside radio address calms depositors, though jobless marches persist."
        }
      ]
    },
    {
      id: "court_tva_challenge",
      seal: "SUPREME COURT CHECK",
      tone: "court",
      title: "Private Utilities Challenge TVA Dams",
      body: "Power syndicates sue to halt federal hydroelectric sales, arguing the Tennessee Valley Authority unconstitutionally competes with private utilities.",
      choices: [
        {
          label: "Defend Navigation & Flood Mandate",
          description: "Present TVA dams as constitutional river-control infrastructure. (+8% Rural Power, +4 Political Capital, +3% Debt)",
          effects: { ruralPower: 8, politicalCapital: 4, publicDebt: 3 },
          structuralBonus: 0.25,
          newsline: "Court upholds TVA hydroelectric authority under river navigation powers!"
        },
        {
          label: "Broker Grid-Sharing Accord",
          description: "Split wholesale distribution with regional power firms. (+5% Bank Stability, +3% Rural Power, +6 Political Capital)",
          effects: { bankStability: 5, ruralPower: 3, politicalCapital: 6 },
          newsline: "Utilities sign TVA grid-sharing accord, lifting markets and rural power."
        }
      ]
    },
    {
      id: "faction_split",
      seal: "CONGRESSIONAL DIVIDE",
      tone: "crisis",
      title: "Factions Clash Over Deficit & Reform",
      body: "Fiscal conservatives demand an immediate spending freeze as public debt rises, while populist lawmakers push for broader old-age pensions and public works.",
      choices: [
        {
          label: "Trim Overhead & Reassure Markets",
          description: "Signal fiscal discipline to bondholders. (-7% Debt, +6% Bank Stability, +1.0% Unemployment, -4 Political Capital)",
          effects: { publicDebt: -7, bankStability: 6, unemployment: 1, politicalCapital: -4 },
          newsline: "Cabinet trims overhead, reassuring bond markets and lowering deficit."
        },
        {
          label: "Back Social Security Coalition",
          description: "Unite reform allies around permanent worker protections. (+10 Political Capital, +5% Debt, -0.6% Unemployment)",
          effects: { politicalCapital: 10, publicDebt: 5, unemployment: -0.6 },
          newsline: "Bipartisan coalition advances Social Security safeguards through Congress."
        }
      ]
    },
    {
      id: "rural_coop_surge",
      seal: "INFRASTRUCTURE BOOM",
      tone: "opportunity",
      title: "Rural Electric Cooperatives Organize",
      body: "Farm counties across the Midwest and South are forming electric cooperatives ready to string distribution wires from new federal substations.",
      choices: [
        {
          label: "Fund Cooperative Line Loans",
          description: "Accelerate rural farm electrification and steel pylon manufacturing. (+11% Rural Power, -0.9% Unemployment, +5% Debt)",
          effects: { ruralPower: 11, unemployment: -0.9, publicDebt: 5 },
          structuralBonus: 0.2,
          newsline: "Rural electric cooperatives light up thousands of farms ahead of schedule!"
        },
        {
          label: "Phase In Gradually",
          description: "Keep Treasury outlays modest while steady grid work continues. (+5% Rural Power, +1% Debt, +4 Political Capital)",
          effects: { ruralPower: 5, publicDebt: 1, politicalCapital: 4 },
          newsline: "Phased rural grid expansion keeps federal outlays tightly balanced."
        }
      ]
    }
  ];

  // src/simulation.ts
  var MAX_TURNS = 12;
  var BUDGET_CAP = 12;
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  function round1(v) {
    return Math.round(v * 10) / 10;
  }
  function getSpentBudget(alloc) {
    return alloc.ccc + alloc.wpa + alloc.tva + alloc.fdic + alloc.ssa;
  }
  function createInitialState(bestScore = 0) {
    return {
      screen: "title",
      turn: 1,
      maxTurns: MAX_TURNS,
      year: 1933,
      quarter: 1,
      budgetCap: BUDGET_CAP,
      allocations: {
        ccc: 2,
        wpa: 2,
        tva: 2,
        fdic: 2,
        ssa: 1
      },
      metrics: {
        bankStability: 32,
        unemployment: 25,
        ruralPower: 10,
        publicDebt: 22,
        politicalCapital: 60
      },
      tvaMomentum: 0,
      fdicNeglectStreak: 0,
      dustBowlActive: false,
      bankRunAlert: true,
      courtPressure: false,
      activeEvent: null,
      seenEvents: [],
      ticker: "MARCH 1933: Unemployment stands at 25.0% as bank runs grip the nation. Dial in the 3 R\u2019s and enact Q1.",
      tickerTone: "alert",
      score: 0,
      lives: 3,
      victory: false,
      endTitle: "",
      endReason: "",
      grade: "C",
      bestScore
    };
  }
  function assessBankRunRisk(alloc, metrics) {
    if (alloc.fdic === 0) {
      return metrics.bankStability < 78 ? "CRITICAL" : "ELEVATED";
    }
    if (alloc.fdic === 1 && metrics.bankStability < 62) {
      return "ELEVATED";
    }
    return "SAFE";
  }
  function computeProjection(state) {
    const { ccc, wpa, tva, fdic, ssa } = state.allocations;
    const m = state.metrics;
    const spentBudget = getSpentBudget(state.allocations);
    const bankRunRisk = assessBankRunRisk(state.allocations, m);
    let dBank = fdic * 8.5 + ssa * 1.5 - 5.5;
    if (fdic === 0) {
      dBank -= 9;
    }
    if (m.publicDebt > 78) {
      dBank -= (m.publicDebt - 78) * 0.25;
    }
    const reliefDrop = ccc * 0.85 + wpa * 1.25;
    const recoveryDrop = tva * 0.35 + state.tvaMomentum * 0.45;
    const baselineDrag = m.bankStability < 45 ? 1.45 : m.bankStability < 65 ? 0.75 : 0.35;
    const dustPenalty = state.dustBowlActive ? Math.max(0, 1.3 - ccc * 0.35) : 0;
    let dUnemp = baselineDrag + dustPenalty - reliefDrop - recoveryDrop;
    let dPower = tva * 4.6 + wpa * 0.6 + ccc * 0.4 - 0.5;
    if (state.dustBowlActive && ccc < 2) {
      dPower -= 1.5;
    }
    const weightedCost = wpa * 2.2 + ccc * 1.35 + tva * 1.6 + fdic * 0.9 + ssa * 1.1;
    const taxRevenueOffset = (25 - m.unemployment) * 0.32 + m.ruralPower * 0.045 + 3.2;
    const overBudgetSurcharge = spentBudget > 10 ? (spentBudget - 10) * 1.6 : 0;
    let dDebt = weightedCost + overBudgetSurcharge - taxRevenueOffset;
    let dPol = ssa * 3 + fdic * 1 + ccc * 0.8 - 4.2;
    if (m.unemployment > 20 && ccc + wpa < 3) {
      dPol -= 4.5;
    }
    if (m.publicDebt > 72) {
      dPol -= 3.5;
    }
    if (tva >= 3 && ssa === 0) {
      dPol -= 3;
    }
    const deltas = {
      bankStability: Math.round(dBank),
      unemployment: round1(dUnemp),
      ruralPower: Math.round(dPower),
      publicDebt: Math.round(dDebt),
      politicalCapital: Math.round(dPol)
    };
    const next = {
      bankStability: clamp(Math.round(m.bankStability + deltas.bankStability), 0, 100),
      unemployment: clamp(round1(m.unemployment + deltas.unemployment), 2.5, 35),
      ruralPower: clamp(Math.round(m.ruralPower + deltas.ruralPower), 0, 100),
      publicDebt: clamp(Math.round(m.publicDebt + deltas.publicDebt), 5, 100),
      politicalCapital: clamp(Math.round(m.politicalCapital + deltas.politicalCapital), 0, 100)
    };
    return { deltas, next, spentBudget, bankRunRisk };
  }
  function calculateScore(state) {
    const m = state.metrics;
    const unempScore = Math.max(0, (25 - m.unemployment) * 45);
    const bankScore = m.bankStability * 5;
    const powerScore = m.ruralPower * 5.5;
    const debtBonus = Math.max(0, (90 - m.publicDebt) * 4);
    const polBonus = m.politicalCapital * 3;
    const turnBonus = state.turn * 25;
    return Math.round(unempScore + bankScore + powerScore + debtBonus + polBonus + turnBonus);
  }
  function setProgramLevel(state, id, level) {
    const clamped = clamp(Math.round(level), 0, 4);
    if (state.allocations[id] === clamped) return false;
    const currentTotal = getSpentBudget(state.allocations);
    const delta = clamped - state.allocations[id];
    if (currentTotal + delta > state.budgetCap) {
      return false;
    }
    state.allocations[id] = clamped;
    return true;
  }
  function pickNextEvent(state) {
    const unseen = SCRIPTED_EVENTS.filter((e) => !state.seenEvents.includes(e.id));
    if (unseen.length === 0) return null;
    if (state.turn === 3 && unseen.some((e) => e.id === "court_nira")) {
      return unseen.find((e) => e.id === "court_nira");
    }
    if (state.turn === 5 && unseen.some((e) => e.id === "dust_bowl_34")) {
      state.dustBowlActive = true;
      return unseen.find((e) => e.id === "dust_bowl_34");
    }
    if (state.metrics.unemployment >= 18.5 && state.allocations.ccc + state.allocations.wpa <= 3) {
      const prot = unseen.find((e) => e.id === "economic_protests");
      if (prot) return prot;
    }
    if (state.turn === 7 && unseen.some((e) => e.id === "court_tva_challenge")) {
      return unseen.find((e) => e.id === "court_tva_challenge");
    }
    if (state.turn === 9 && unseen.some((e) => e.id === "municipal_default")) {
      return unseen.find((e) => e.id === "municipal_default");
    }
    if (state.turn === 10 && unseen.some((e) => e.id === "faction_split")) {
      return unseen.find((e) => e.id === "faction_split");
    }
    if (state.turn === 11 && unseen.some((e) => e.id === "rural_coop_surge")) {
      return unseen.find((e) => e.id === "rural_coop_surge");
    }
    return null;
  }
  function evaluateEndState(state) {
    const m = state.metrics;
    if (m.bankStability <= 0) {
      state.screen = "gameover";
      state.victory = false;
      state.grade = "F";
      state.endTitle = "TOTAL BANKING COLLAPSE";
      state.endReason = "Without sustained FDIC deposit insurance, cascading bank runs froze credit nationwide and wiped out federal recovery.";
      return true;
    }
    if (m.publicDebt >= 100) {
      state.screen = "gameover";
      state.victory = false;
      state.grade = "F";
      state.endTitle = "TREASURY FISCAL DEFAULT";
      state.endReason = "Runaway federal deficits exhausted Treasury credit before structural recovery could generate sufficient tax revenue.";
      return true;
    }
    if (m.politicalCapital <= 0) {
      state.screen = "gameover";
      state.victory = false;
      state.grade = "F";
      state.endTitle = "CONSTITUTIONAL GRIDLOCK";
      state.endReason = "Repeated Supreme Court clashes and fractured Congressional coalitions paralyzed the New Deal cabinet.";
      return true;
    }
    if (state.turn > state.maxTurns) {
      state.screen = "gameover";
      const unempGoal = m.unemployment <= 12.5;
      const bankGoal = m.bankStability >= 60;
      const powerGoal = m.ruralPower >= 55;
      if (unempGoal && bankGoal) {
        state.victory = true;
        if (m.unemployment <= 9 && m.bankStability >= 80 && m.ruralPower >= 70 && m.publicDebt <= 65) {
          state.grade = "S";
          state.endTitle = "HISTORIC NEW DEAL TRIUMPH";
        } else if (m.unemployment <= 10.5 && powerGoal && m.publicDebt <= 75) {
          state.grade = "A";
          state.endTitle = "LANDSLIDE RECOVERY MANDATE";
        } else {
          state.grade = "B";
          state.endTitle = "RECOVERY SECURED";
        }
        state.endReason = `By Q4 1936, you cut unemployment to ${m.unemployment.toFixed(1)}%, stabilized banks at ${m.bankStability}%, and electrified ${m.ruralPower}% of rural America.`;
      } else {
        state.victory = false;
        state.grade = "C";
        state.endTitle = "RECOVERY STALLED";
        state.endReason = `You survived to 1936, but missed key recovery targets (Unemployment ${m.unemployment.toFixed(1)}% vs \u226412.5% goal; Bank Stability ${m.bankStability}% vs \u226560% goal).`;
      }
      return true;
    }
    return false;
  }
  function advanceQuarter(state) {
    const prev = { ...state.metrics };
    const proj = computeProjection(state);
    state.metrics = { ...proj.next };
    if (state.allocations.tva >= 2) {
      state.tvaMomentum = clamp(round1(state.tvaMomentum + state.allocations.tva * 0.28), 0, 4);
    }
    let bankRunTriggered = false;
    if (state.allocations.fdic === 0) {
      state.fdicNeglectStreak += 1;
      if (state.metrics.bankStability < 78 || state.fdicNeglectStreak >= 2) {
        bankRunTriggered = true;
      }
    } else if (state.allocations.fdic === 1 && state.metrics.bankStability < 52) {
      state.fdicNeglectStreak += 1;
      if (state.fdicNeglectStreak >= 2) {
        bankRunTriggered = true;
      }
    } else {
      state.fdicNeglectStreak = 0;
    }
    if (bankRunTriggered) {
      state.metrics.bankStability = clamp(state.metrics.bankStability - 22, 0, 100);
      state.metrics.unemployment = clamp(round1(state.metrics.unemployment + 3.4), 2.5, 35);
      state.metrics.politicalCapital = clamp(state.metrics.politicalCapital - 8, 0, 100);
      state.tvaMomentum = Math.max(0, round1(state.tvaMomentum - 0.6));
      state.bankRunAlert = true;
      state.ticker = "BANK RUN PANIC! Uninsured depositors emptied regional vaults \u2014 Bank Stability -22%, Unemployment +3.4%!";
      state.tickerTone = "alert";
    } else {
      state.bankRunAlert = state.metrics.bankStability < 45;
    }
    if (state.dustBowlActive && state.allocations.ccc >= 2 && state.turn >= 7) {
      state.dustBowlActive = false;
    }
    let greenSnaps = 0;
    if (prev.bankStability < 65 && state.metrics.bankStability >= 65) greenSnaps++;
    if (prev.unemployment > 12 && state.metrics.unemployment <= 12) greenSnaps++;
    if (prev.ruralPower < 60 && state.metrics.ruralPower >= 60) greenSnaps++;
    const powerSurged = state.metrics.ruralPower - prev.ruralPower >= 8;
    state.turn += 1;
    if (state.turn <= state.maxTurns) {
      state.year = 1933 + Math.floor((state.turn - 1) / 4);
      state.quarter = (state.turn - 1) % 4 + 1;
    }
    state.lives = (state.metrics.bankStability > 20 ? 1 : 0) + (state.metrics.publicDebt < 85 ? 1 : 0) + (state.metrics.politicalCapital > 20 ? 1 : 0);
    state.score = calculateScore(state);
    if (state.score > state.bestScore) {
      state.bestScore = state.score;
    }
    if (!bankRunTriggered) {
      if (greenSnaps > 0) {
        state.ticker = `Q${state.quarter} ${state.year}: Federal indicator snapped into the GREEN ZONE! Keep momentum steady.`;
        state.tickerTone = "good";
      } else if (powerSurged) {
        state.ticker = `Q${state.quarter} ${state.year}: TVA hydroelectric turbines energized new rural corridors (+${state.metrics.ruralPower - prev.ruralPower}% Power).`;
        state.tickerTone = "good";
      } else {
        const uDiff = round1(state.metrics.unemployment - prev.unemployment);
        const uStr = uDiff <= 0 ? `Unemployment fell to ${state.metrics.unemployment.toFixed(1)}%` : `Unemployment rose to ${state.metrics.unemployment.toFixed(1)}%`;
        state.ticker = `Q${state.quarter} ${state.year}: ${uStr} \u2022 Banks ${state.metrics.bankStability}% \u2022 Rural Power ${state.metrics.ruralPower}%.`;
        state.tickerTone = uDiff <= 0 ? "neutral" : "alert";
      }
    }
    const gameEnded = evaluateEndState(state);
    let eventTriggered = null;
    if (!gameEnded) {
      eventTriggered = pickNextEvent(state);
      if (eventTriggered) {
        state.activeEvent = eventTriggered;
        state.seenEvents.push(eventTriggered.id);
        state.courtPressure = eventTriggered.tone === "court";
      } else {
        state.courtPressure = false;
      }
    }
    return {
      bankRunTriggered,
      greenSnaps,
      powerSurged,
      eventTriggered,
      gameEnded
    };
  }
  function resolveEventChoice(state, choiceIndex) {
    const ev = state.activeEvent;
    if (!ev) return false;
    const choice = ev.choices[choiceIndex];
    if (!choice) return false;
    const ef = choice.effects;
    if (ef.bankStability) state.metrics.bankStability = clamp(Math.round(state.metrics.bankStability + ef.bankStability), 0, 100);
    if (ef.unemployment) state.metrics.unemployment = clamp(round1(state.metrics.unemployment + ef.unemployment), 2.5, 35);
    if (ef.ruralPower) state.metrics.ruralPower = clamp(Math.round(state.metrics.ruralPower + ef.ruralPower), 0, 100);
    if (ef.publicDebt) state.metrics.publicDebt = clamp(Math.round(state.metrics.publicDebt + ef.publicDebt), 5, 100);
    if (ef.politicalCapital) state.metrics.politicalCapital = clamp(Math.round(state.metrics.politicalCapital + ef.politicalCapital), 0, 100);
    if (choice.structuralBonus) {
      state.tvaMomentum = clamp(round1(state.tvaMomentum + choice.structuralBonus), 0, 4);
    }
    state.ticker = choice.newsline;
    state.tickerTone = (ef.politicalCapital ?? 0) < -8 || (ef.unemployment ?? 0) > 1.5 ? "alert" : "good";
    state.activeEvent = null;
    state.courtPressure = false;
    state.bankRunAlert = state.metrics.bankStability < 45;
    state.score = calculateScore(state);
    if (state.score > state.bestScore) {
      state.bestScore = state.score;
    }
    evaluateEndState(state);
    return true;
  }

  // src/ui.ts
  var GAUGES = [
    { id: "bank", label: "BANK STABILITY", arcOrder: "lowBad" },
    { id: "unemp", label: "UNEMPLOYMENT", arcOrder: "highBad" },
    { id: "power", label: "RURAL POWER", arcOrder: "lowBad" },
    { id: "debt", label: "PUBLIC DEBT", arcOrder: "highBad" }
  ];
  function buildGaugeSvg(arcOrder, id) {
    const cLeft = arcOrder === "lowBad" ? "#B9312A" : "#2E6B4F";
    const cMid = "#D4A13A";
    const cRight = arcOrder === "lowBad" ? "#2E6B4F" : "#B9312A";
    return `
    <svg class="gauge-svg" viewBox="0 0 120 64" aria-hidden="true">
      <path d="M 16 56 A 44 44 0 0 1 40 16.8" fill="none" stroke="${cLeft}" stroke-width="9" />
      <path d="M 40 16.8 A 44 44 0 0 1 80 16.8" fill="none" stroke="${cMid}" stroke-width="9" />
      <path d="M 80 16.8 A 44 44 0 0 1 104 56" fill="none" stroke="${cRight}" stroke-width="9" />
      <path d="M 16 56 A 44 44 0 0 1 104 56" fill="none" stroke="#142233" stroke-width="1.5" />
      <line x1="60" y1="12" x2="60" y2="18" stroke="#142233" stroke-width="2" />
      <line x1="25" y1="36" x2="30" y2="39" stroke="#142233" stroke-width="1.5" />
      <line x1="95" y1="36" x2="90" y2="39" stroke="#142233" stroke-width="1.5" />
      <g class="gauge-needle" id="needle-${id}" style="transform: rotate(0deg);">
        <polygon points="57.8,56 62.2,56 60,15" fill="#142233" />
        <circle cx="60" cy="56" r="5.5" fill="#D4A13A" stroke="#142233" stroke-width="2" />
      </g>
    </svg>
  `;
  }
  var BoardUI = class {
    root;
    cb;
    openDossierId = null;
    isMuted = false;
    isTouch = false;
    constructor(root, cb, initialMuted) {
      this.root = root;
      this.cb = cb;
      this.isMuted = initialMuted;
      this.isTouch = window.matchMedia?.("(pointer: coarse)").matches ?? false;
      this.mountSkeleton();
    }
    mountSkeleton() {
      this.root.innerHTML = `
      <header id="top-bar" class="interactive hidden">
        <div class="brand-cluster">
          <div class="quarter-badge" id="ui-quarter">Q1 1933</div>
          <div class="term-sub" id="ui-turn-sub">TURN 1 / 12</div>
        </div>
        <div class="status-strip">
          <div class="pill-meter">
            <span class="pill-label">COURT &amp; TRUST</span>
            <span id="ui-pol-val">60%</span>
          </div>
          <div class="fdic-badge danger" id="ui-fdic-badge">FDIC RISK: HIGH</div>
        </div>
        <div class="header-actions">
          <button type="button" class="icon-btn" id="btn-guide" title="Cabinet Briefing">BRIEF</button>
          <button type="button" class="icon-btn" id="btn-mute" title="Toggle Sound">${this.isMuted ? "SOUND: OFF" : "SOUND: ON"}</button>
        </div>
      </header>

      <div id="middle-stage" class="hidden">
        <div id="ticker-banner"></div>
      </div>

      <section id="cabinet-console" class="hidden">
        <div id="gauges-row">
          ${GAUGES.map(
        (g) => `
            <div class="gauge-card interactive" data-gauge="${g.id}">
              <div class="gauge-header">
                <span class="gauge-title">${g.label}</span>
                <span class="gauge-lamp" id="lamp-${g.id}"></span>
              </div>
              <div class="gauge-svg-wrap">
                ${buildGaugeSvg(g.arcOrder, g.id)}
              </div>
              <div class="gauge-readout-row">
                <span class="gauge-val" id="val-${g.id}">0%</span>
                <span class="gauge-delta flat" id="delta-${g.id}">+0%</span>
              </div>
            </div>
          `
      ).join("")}
        </div>

        <div id="allocator-deck" class="interactive">
          ${PROGRAMS.map(
        (p) => `
            <div class="program-card cat-${p.category}" id="card-${p.id}">
              <div class="prog-top">
                <span class="prog-r-tag">${p.category}</span>
                <button type="button" class="prog-info-btn" data-info="${p.id}" aria-label="Info about ${p.acronym}">?</button>
              </div>
              <div class="prog-name-row">
                <span class="prog-acronym">${p.acronym}</span>
                <span class="prog-cost" id="lvl-${p.id}">LVL 0/4</span>
              </div>
              <div class="prog-role">${p.shortRole}</div>
              <div class="dial-controls">
                <button type="button" class="dial-step-btn" data-dec="${p.id}" aria-label="Decrease ${p.acronym}">\u2212</button>
                <div class="notch-bar" id="notches-${p.id}">
                  ${[1, 2, 3, 4].map(
          (n) => `<button type="button" class="notch-seg" data-set="${p.id}" data-val="${n}" aria-label="Set ${p.acronym} to ${n}"></button>`
        ).join("")}
                </div>
                <button type="button" class="dial-step-btn" data-inc="${p.id}" aria-label="Increase ${p.acronym}">+</button>
              </div>
            </div>
          `
      ).join("")}

          <div class="enact-panel">
            <div class="budget-readout">
              <div class="budget-label">FEDERAL BUDGET</div>
              <div class="budget-num" id="ui-budget-num">9 / 12</div>
              <div class="budget-sub" id="ui-budget-sub">3 units reserve</div>
            </div>
            <button type="button" id="enact-btn">ENACT QUARTER</button>
          </div>
        </div>
      </section>

      <div id="title-modal" class="modal-backdrop">
        <div class="poster-card">
          <div class="poster-kicker">WASHINGTON, D.C. \u2022 MARCH 1933</div>
          <h1 class="poster-title">NEW DEAL CABINET</h1>
          <p class="poster-lead">
            Take command of the Federal Recovery Board across 12 quarters (1933\u20131936).
            Balance <strong>Relief</strong> (CCC, WPA), <strong>Recovery</strong> (TVA), and
            <strong>Reform</strong> (FDIC, Social Security) while navigating Supreme Court checks and Dust Bowl crises.
          </p>
          <div class="crisis-chips">
            <div class="crisis-chip">
              <div class="c-val">25.0%</div>
              <div class="c-lbl">Unemployment</div>
            </div>
            <div class="crisis-chip">
              <div class="c-val">32%</div>
              <div class="c-lbl">Bank Stability</div>
            </div>
            <div class="crisis-chip">
              <div class="c-val">10%</div>
              <div class="c-lbl">Rural Power</div>
            </div>
          </div>
          <button type="button" class="cta-primary" id="btn-start-game">ENTER CABINET</button>
          <div class="best-score-line" id="ui-best-score"></div>
        </div>
      </div>

      <div id="event-modal" class="modal-backdrop hidden">
        <div class="poster-card" id="event-card-inner"></div>
      </div>

      <div id="dossier-modal" class="modal-backdrop hidden">
        <div class="poster-card" id="dossier-card-inner"></div>
      </div>

      <div id="gameover-modal" class="modal-backdrop hidden">
        <div class="poster-card" id="gameover-card-inner"></div>
      </div>
    `;
      this.bindEvents();
    }
    bindEvents() {
      this.root.addEventListener("click", (e) => {
        const target = e.target;
        if (!target) return;
        if (target.closest("#btn-start-game")) {
          this.cb.onStartGame();
          return;
        }
        if (target.closest("#btn-restart-game")) {
          this.cb.onRestartGame();
          return;
        }
        if (target.closest("#enact-btn")) {
          this.cb.onEnactQuarter();
          return;
        }
        if (target.closest("#btn-mute")) {
          this.isMuted = this.cb.onToggleMute();
          const btn = this.root.querySelector("#btn-mute");
          if (btn) btn.textContent = this.isMuted ? "SOUND: OFF" : "SOUND: ON";
          return;
        }
        if (target.closest("#btn-guide")) {
          this.openDossierId = "guide";
          this.renderDossierModal();
          return;
        }
        if (target.closest("#btn-close-dossier")) {
          this.openDossierId = null;
          this.renderDossierModal();
          return;
        }
        const infoBtn = target.closest("[data-info]");
        if (infoBtn) {
          this.openDossierId = infoBtn.dataset.info;
          this.renderDossierModal();
          return;
        }
        const decBtn = target.closest("[data-dec]");
        if (decBtn) {
          const id = decBtn.dataset.dec;
          const cur = Number(decBtn.dataset.cur ?? "0");
          this.cb.onSetAllocation(id, cur - 1);
          return;
        }
        const incBtn = target.closest("[data-inc]");
        if (incBtn) {
          const id = incBtn.dataset.inc;
          const cur = Number(incBtn.dataset.cur ?? "0");
          this.cb.onSetAllocation(id, cur + 1);
          return;
        }
        const segBtn = target.closest("[data-set]");
        if (segBtn) {
          const id = segBtn.dataset.set;
          const val = Number(segBtn.dataset.val ?? "0");
          const cur = Number(segBtn.dataset.cur ?? "0");
          this.cb.onSetAllocation(id, val === cur ? val - 1 : val);
          return;
        }
        const choiceBtn = target.closest("[data-choice]");
        if (choiceBtn) {
          const idx = Number(choiceBtn.dataset.choice ?? "0");
          this.cb.onResolveEvent(idx);
          return;
        }
      });
    }
    lastState = null;
    syncHudVisibility() {
      const topBar = this.root.querySelector("#top-bar");
      const middleStage = this.root.querySelector("#middle-stage");
      const consoleEl = this.root.querySelector("#cabinet-console");
      if (!topBar || !middleStage || !consoleEl) return;
      const modalOpen = !this.lastState || this.lastState.screen !== "playing" || Boolean(this.lastState.activeEvent) || Boolean(this.openDossierId);
      topBar.classList.toggle("hidden", modalOpen);
      middleStage.classList.toggle("hidden", modalOpen);
      consoleEl.classList.toggle("hidden", modalOpen);
    }
    renderDossierModal() {
      const modal = this.root.querySelector("#dossier-modal");
      const inner = this.root.querySelector("#dossier-card-inner");
      if (!this.openDossierId) {
        modal.classList.add("hidden");
        this.syncHudVisibility();
        return;
      }
      if (this.openDossierId === "guide") {
        const ctrlHint = this.isTouch ? "Tap \u2212 / + or dial notches to allocate the 3 R\u2019s, then tap ENACT QUARTER." : "Click \u2212 / + or notches (or press keys 1\u20135 & Left/Right, Enter to Enact).";
        inner.innerHTML = `
        <div class="poster-kicker">FEDERAL RECOVERY DIRECTIVE</div>
        <h2 class="dispatch-title">THE 3 R\u2019S CABINET BRIEFING</h2>
        <div class="dossier-grid">
          <div class="dossier-box">
            <strong>RELIEF (CCC &amp; WPA):</strong> Immediate jobs &amp; Dust Bowl conservation. Cuts Unemployment rapidly and calms protests.
          </div>
          <div class="dossier-box">
            <strong>RECOVERY (TVA):</strong> Hydroelectric dams &amp; steel bridges. Drives Rural Electrification and builds lasting structural job gains.
          </div>
          <div class="dossier-box">
            <strong>REFORM (FDIC &amp; SSA):</strong> Deposit insurance &amp; Social Security. <em>Skipping FDIC risks fresh Bank Runs that wipe out recovery gains!</em>
          </div>
          <div class="dossier-box">
            <strong>GOAL (Q4 1936):</strong> Finish all 12 quarters with Unemployment \u2264 12.5% and Bank Stability \u2265 60% without hitting 0% Banks, 100% Debt, or 0% Court Standing.
          </div>
        </div>
        <p class="dispatch-body" style="font-size:13px; margin-bottom:12px;">${ctrlHint}</p>
        <button type="button" class="cta-primary" id="btn-close-dossier">RETURN TO BOARD</button>
      `;
      } else {
        const prog = PROGRAM_MAP[this.openDossierId];
        inner.innerHTML = `
        <div class="poster-kicker">${prog.category} AGENCY DOSSIER</div>
        <h2 class="dispatch-title">${prog.acronym} \u2014 ${prog.fullName}</h2>
        <div class="dossier-grid">
          <div class="dossier-box">
            <strong>1930s HISTORY:</strong> ${prog.historicalNote}
          </div>
          <div class="dossier-box">
            <strong>BOARD EFFECT:</strong> ${prog.mechanicalNote}
          </div>
        </div>
        <button type="button" class="cta-primary" id="btn-close-dossier">CLOSE DOSSIER</button>
      `;
      }
      modal.classList.remove("hidden");
      this.syncHudVisibility();
    }
    render(state) {
      this.lastState = state;
      const titleModal = this.root.querySelector("#title-modal");
      const eventModal = this.root.querySelector("#event-modal");
      const gameoverModal = this.root.querySelector("#gameover-modal");
      const isTitle = state.screen === "title";
      const isGameover = state.screen === "gameover";
      titleModal.classList.toggle("hidden", !isTitle);
      gameoverModal.classList.toggle("hidden", !isGameover);
      this.syncHudVisibility();
      const bestEl = this.root.querySelector("#ui-best-score");
      if (bestEl) {
        bestEl.textContent = state.bestScore > 0 ? `BEST CABINET SCORE: ${state.bestScore}` : "SURVIVE 1933\u20131936 \u2022 PROTECT BANKS & JOBS";
      }
      if (isTitle) return;
      const proj = computeProjection(state);
      const spent = getSpentBudget(state.allocations);
      const remaining = state.budgetCap - spent;
      const qEl = this.root.querySelector("#ui-quarter");
      const tEl = this.root.querySelector("#ui-turn-sub");
      const polEl = this.root.querySelector("#ui-pol-val");
      const fdicBadge = this.root.querySelector("#ui-fdic-badge");
      if (qEl) qEl.textContent = `Q${state.quarter} ${state.year}`;
      if (tEl) tEl.textContent = `TURN ${Math.min(state.turn, state.maxTurns)} / ${state.maxTurns}`;
      if (polEl) {
        const pd = proj.deltas.politicalCapital;
        const sign = pd >= 0 ? `+${pd}` : `${pd}`;
        polEl.textContent = `${state.metrics.politicalCapital}% (${sign})`;
      }
      if (fdicBadge) {
        fdicBadge.className = "fdic-badge";
        if (proj.bankRunRisk === "CRITICAL") {
          fdicBadge.classList.add("danger");
          fdicBadge.textContent = "BANK RUN RISK: CRITICAL";
        } else if (proj.bankRunRisk === "ELEVATED") {
          fdicBadge.classList.add("warn");
          fdicBadge.textContent = "BANK RUN RISK: ELEVATED";
        } else {
          fdicBadge.classList.add("safe");
          fdicBadge.textContent = "FDIC DEPOSITS INSURED";
        }
      }
      const tickerEl = this.root.querySelector("#ticker-banner");
      if (tickerEl) {
        tickerEl.textContent = state.ticker;
        tickerEl.className = state.tickerTone === "alert" ? "alert" : state.tickerTone === "good" ? "good" : "";
      }
      this.updateGauge(
        "bank",
        state.metrics.bankStability,
        `${state.metrics.bankStability}%`,
        proj.deltas.bankStability,
        (v) => -88 + v / 100 * 176,
        state.metrics.bankStability >= 65 ? "green" : state.metrics.bankStability < 35 ? "danger" : "warn",
        proj.deltas.bankStability > 0 ? "pos" : proj.deltas.bankStability < 0 ? "neg" : "flat",
        "%"
      );
      this.updateGauge(
        "unemp",
        state.metrics.unemployment,
        `${state.metrics.unemployment.toFixed(1)}%`,
        proj.deltas.unemployment,
        (v) => -88 + Math.min(30, v) / 30 * 176,
        state.metrics.unemployment <= 12 ? "green" : state.metrics.unemployment >= 20 ? "danger" : "warn",
        proj.deltas.unemployment < 0 ? "pos" : proj.deltas.unemployment > 0 ? "neg" : "flat",
        "%",
        true
      );
      this.updateGauge(
        "power",
        state.metrics.ruralPower,
        `${state.metrics.ruralPower}%`,
        proj.deltas.ruralPower,
        (v) => -88 + v / 100 * 176,
        state.metrics.ruralPower >= 60 ? "green" : state.metrics.ruralPower < 25 ? "danger" : "warn",
        proj.deltas.ruralPower > 0 ? "pos" : proj.deltas.ruralPower < 0 ? "neg" : "flat",
        "%"
      );
      this.updateGauge(
        "debt",
        state.metrics.publicDebt,
        `${state.metrics.publicDebt}%`,
        proj.deltas.publicDebt,
        (v) => -88 + v / 100 * 176,
        state.metrics.publicDebt <= 60 ? "green" : state.metrics.publicDebt >= 80 ? "danger" : "warn",
        proj.deltas.publicDebt <= 0 ? "pos" : proj.deltas.publicDebt >= 6 ? "neg" : "flat",
        "%"
      );
      for (const p of PROGRAMS) {
        const lvl = state.allocations[p.id];
        const card = this.root.querySelector(`#card-${p.id}`);
        const lvlEl = this.root.querySelector(`#lvl-${p.id}`);
        const decBtn = this.root.querySelector(`[data-dec="${p.id}"]`);
        const incBtn = this.root.querySelector(`[data-inc="${p.id}"]`);
        if (lvlEl) lvlEl.textContent = `LVL ${lvl}/4`;
        if (card) {
          card.classList.toggle("fdic-warning", p.id === "fdic" && proj.bankRunRisk === "CRITICAL");
        }
        if (decBtn) {
          decBtn.dataset.cur = String(lvl);
          decBtn.disabled = lvl <= 0 || Boolean(state.activeEvent) || isGameover;
        }
        if (incBtn) {
          incBtn.dataset.cur = String(lvl);
          incBtn.disabled = lvl >= p.maxLevel || remaining <= 0 || Boolean(state.activeEvent) || isGameover;
        }
        const segs = this.root.querySelectorAll(`[data-set="${p.id}"]`);
        segs.forEach((seg) => {
          const el = seg;
          const segVal = Number(el.dataset.val ?? "0");
          el.dataset.cur = String(lvl);
          el.classList.toggle("active", segVal <= lvl);
          el.disabled = Boolean(state.activeEvent) || isGameover;
        });
      }
      const bNum = this.root.querySelector("#ui-budget-num");
      const bSub = this.root.querySelector("#ui-budget-sub");
      const enactBtn = this.root.querySelector("#enact-btn");
      if (bNum) bNum.textContent = `${spent} / ${state.budgetCap}`;
      if (bSub) {
        bSub.textContent = remaining === 0 ? "Full allocation active" : `${remaining} reserve (eases debt)`;
      }
      if (enactBtn) {
        enactBtn.disabled = Boolean(state.activeEvent) || isGameover;
        enactBtn.textContent = state.turn === state.maxTurns ? "FINAL QUARTER" : `ENACT Q${state.quarter}`;
      }
      if (state.activeEvent && !isGameover) {
        const ev = state.activeEvent;
        const evInner = this.root.querySelector("#event-card-inner");
        const sealClass = ev.tone === "court" ? "court" : ev.tone === "dust" ? "dust" : ev.tone === "opportunity" ? "opportunity" : "";
        evInner.innerHTML = `
        <div class="dispatch-seal ${sealClass}">${ev.seal}</div>
        <h2 class="dispatch-title">${ev.title}</h2>
        <p class="dispatch-body">${ev.body}</p>
        <div class="dispatch-choices">
          ${ev.choices.map(
          (c, idx) => `
            <button type="button" class="choice-btn" data-choice="${idx}">
              <div class="choice-title">${c.label}</div>
              <div class="choice-desc">${c.description}</div>
            </button>
          `
        ).join("")}
        </div>
      `;
        eventModal.classList.remove("hidden");
      } else {
        eventModal.classList.add("hidden");
      }
      if (isGameover) {
        const goInner = this.root.querySelector("#gameover-card-inner");
        goInner.innerHTML = `
        <div class="poster-kicker">${state.victory ? "1936 TERM COMPLETE" : "FEDERAL EMERGENCY REPORT"}</div>
        <div class="grade-circle">${state.grade}</div>
        <h2 class="poster-title" style="font-size:28px;">${state.endTitle}</h2>
        <p class="poster-lead">${state.endReason}</p>
        <div class="summary-stats">
          <div class="summary-stat"><span>Unemployment</span><span>${state.metrics.unemployment.toFixed(1)}%</span></div>
          <div class="summary-stat"><span>Bank Stability</span><span>${state.metrics.bankStability}%</span></div>
          <div class="summary-stat"><span>Rural Power</span><span>${state.metrics.ruralPower}%</span></div>
          <div class="summary-stat"><span>Public Debt</span><span>${state.metrics.publicDebt}%</span></div>
          <div class="summary-stat"><span>Cabinet Score</span><span>${state.score}</span></div>
          <div class="summary-stat"><span>Best Score</span><span>${state.bestScore}</span></div>
        </div>
        <button type="button" class="cta-primary" id="btn-restart-game">NEW TERM (1933)</button>
      `;
      }
    }
    updateGauge(id, val, displayVal, delta, angleFn, lampState, deltaClass, unit, isDecimal = false) {
      const needle = this.root.querySelector(`#needle-${id}`);
      const lamp = this.root.querySelector(`#lamp-${id}`);
      const valEl = this.root.querySelector(`#val-${id}`);
      const deltaEl = this.root.querySelector(`#delta-${id}`);
      const deg = Math.max(-88, Math.min(88, angleFn(val)));
      if (needle) needle.style.transform = `rotate(${deg.toFixed(1)}deg)`;
      if (lamp) lamp.className = `gauge-lamp ${lampState}`;
      if (valEl) valEl.textContent = displayVal;
      if (deltaEl) {
        const sign = delta > 0 ? "+" : "";
        const formatted = isDecimal ? `${sign}${delta.toFixed(1)}${unit}` : `${sign}${delta}${unit}`;
        deltaEl.textContent = formatted;
        deltaEl.className = `gauge-delta ${deltaClass}`;
      }
    }
  };

  // src/main.ts
  var SAVE_KEY = "new_deal_cabinet_v1";
  var NewDealApp = class {
    state;
    audio;
    ui;
    bus = new eventemitter3_default();
    phaserGame = null;
    mapScene = null;
    paused = false;
    selectedProgIdx = 0;
    lastPadButtons = [];
    constructor() {
      this.state = createInitialState(0);
      this.audio = new CabinetAudio();
      const uiRoot = document.getElementById("ui-root");
      this.ui = new BoardUI(
        uiRoot,
        {
          onStartGame: () => this.startGame(),
          onRestartGame: () => this.restartGame(),
          onSetAllocation: (id, lvl) => this.handleSetAllocation(id, lvl),
          onEnactQuarter: () => this.handleEnactQuarter(),
          onResolveEvent: (idx) => this.handleResolveEvent(idx),
          onToggleMute: () => this.audio.toggleMute()
        },
        this.audio.isMuted()
      );
      this.registerWindowHandle();
      this.bindKeyboard();
      this.startGamepadLoop();
    }
    async boot() {
      try {
        await document.fonts.ready;
      } catch {
      }
      const saved = await loadState(SAVE_KEY, { bestScore: 0 });
      if (saved && typeof saved.bestScore === "number") {
        this.state.bestScore = saved.bestScore;
      }
      this.phaserGame = new import_phaser2.default.Game({
        type: import_phaser2.default.AUTO,
        parent: "game-container",
        width: window.innerWidth,
        height: window.innerHeight,
        backgroundColor: "#0C1520",
        scale: {
          mode: import_phaser2.default.Scale.RESIZE,
          autoCenter: import_phaser2.default.Scale.NO_CENTER
        },
        render: {
          mipmapFilter: "LINEAR_MIPMAP_LINEAR",
          antialias: true
        },
        scene: [MapScene]
      });
      this.phaserGame.events.once("map-scene-ready", () => {
        this.mapScene = this.phaserGame?.scene.getScene("MapScene");
        this.mapScene?.setGameState(this.state);
      });
      const container = document.getElementById("game-container");
      container?.addEventListener(
        "webglcontextlost",
        (ev) => {
          ev.preventDefault();
        },
        false
      );
      this.syncAll();
    }
    startGame() {
      this.audio.unlockAndStartBgm();
      this.audio.playEnactStamp();
      this.state.screen = "playing";
      this.syncAll();
    }
    restartGame() {
      this.audio.unlockAndStartBgm();
      this.audio.playEnactStamp();
      const best = this.state.bestScore;
      this.state = createInitialState(best);
      this.state.screen = "playing";
      this.syncAll();
    }
    handleSetAllocation(id, level) {
      if (this.state.screen !== "playing" || this.state.activeEvent) return;
      this.audio.unlockAndStartBgm();
      const changed = setProgramLevel(this.state, id, level);
      if (changed) {
        this.audio.playDialClick(this.state.allocations[id]);
        this.syncAll();
      }
    }
    handleEnactQuarter() {
      if (this.state.screen !== "playing" || this.state.activeEvent) return;
      this.audio.unlockAndStartBgm();
      const result = advanceQuarter(this.state);
      if (result.bankRunTriggered) {
        this.audio.playBankRun();
        this.mapScene?.triggerBankRunFlash();
      } else if (result.greenSnaps > 0) {
        this.audio.playNeedleSnap();
      } else if (result.powerSurged) {
        this.audio.playPowerOn();
        this.mapScene?.triggerPowerPulse();
      } else {
        this.audio.playEnactStamp();
      }
      if (result.eventTriggered) {
        setTimeout(() => this.audio.playTelegraph(), 220);
      }
      if (result.gameEnded) {
        if (this.state.victory) {
          this.audio.playVictory();
        }
        void saveState(SAVE_KEY, { bestScore: this.state.bestScore });
      }
      this.syncAll();
    }
    handleResolveEvent(choiceIndex) {
      if (!this.state.activeEvent) return;
      this.audio.unlockAndStartBgm();
      const ok = resolveEventChoice(this.state, choiceIndex);
      if (ok) {
        this.audio.playEnactStamp();
        if (this.state.screen === "gameover") {
          if (this.state.victory) this.audio.playVictory();
          void saveState(SAVE_KEY, { bestScore: this.state.bestScore });
        }
        this.syncAll();
      }
    }
    syncAll() {
      this.mapScene?.setGameState(this.state);
      this.ui.render(this.state);
      this.syncWindowHandle();
      this.bus.emit("state-changed", this.state);
    }
    syncWindowHandle() {
      if (!window.game) return;
      window.game.state = {
        screen: this.state.screen,
        score: this.state.score,
        lives: this.state.lives,
        turn: this.state.turn,
        year: this.state.year,
        quarter: this.state.quarter,
        metrics: { ...this.state.metrics },
        allocations: { ...this.state.allocations },
        activeEventId: this.state.activeEvent?.id ?? null,
        player: { x: 640, y: 360 }
      };
    }
    registerWindowHandle() {
      window.game = {
        state: {
          screen: this.state.screen,
          score: this.state.score,
          lives: this.state.lives,
          turn: this.state.turn,
          year: this.state.year,
          quarter: this.state.quarter,
          metrics: { ...this.state.metrics },
          allocations: { ...this.state.allocations },
          activeEventId: null,
          player: { x: 640, y: 360 }
        },
        sim: (seconds) => {
          const steps = Math.max(1, Math.round(seconds * 60));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            if (!this.paused) {
              this.mapScene?.stepSim(dt);
            }
          }
          this.syncWindowHandle();
        },
        pause: () => {
          this.paused = true;
        },
        resume: () => {
          this.paused = false;
        },
        startNewTerm: () => this.restartGame(),
        setAllocation: (id, level) => this.handleSetAllocation(id, level),
        enactQuarter: () => this.handleEnactQuarter(),
        resolveEvent: (choiceIndex) => this.handleResolveEvent(choiceIndex)
      };
    }
    bindKeyboard() {
      const order = ["ccc", "wpa", "tva", "fdic", "ssa"];
      window.addEventListener("keydown", (e) => {
        if (this.state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.startGame();
          return;
        }
        if (this.state.screen === "gameover" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.restartGame();
          return;
        }
        if (this.state.screen !== "playing") return;
        if (e.key === "m" || e.key === "M") {
          const muted = this.audio.toggleMute();
          const btn = document.getElementById("btn-mute");
          if (btn) btn.textContent = muted ? "SOUND: OFF" : "SOUND: ON";
          return;
        }
        if (this.state.activeEvent) {
          if (e.key === "1") this.handleResolveEvent(0);
          if (e.key === "2") this.handleResolveEvent(1);
          if (e.key === "3") this.handleResolveEvent(2);
          return;
        }
        if (e.key >= "1" && e.key <= "5") {
          this.selectedProgIdx = Number(e.key) - 1;
          return;
        }
        if (e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "+") {
          const id = order[this.selectedProgIdx];
          this.handleSetAllocation(id, this.state.allocations[id] + 1);
          return;
        }
        if (e.key === "ArrowLeft" || e.key === "ArrowDown" || e.key === "-") {
          const id = order[this.selectedProgIdx];
          this.handleSetAllocation(id, this.state.allocations[id] - 1);
          return;
        }
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.handleEnactQuarter();
        }
      });
    }
    startGamepadLoop() {
      const order = ["ccc", "wpa", "tva", "fdic", "ssa"];
      const poll = () => {
        const pads = navigator.getGamepads?.() ?? [];
        const pad = pads[0];
        if (pad) {
          const pressed = pad.buttons.map((b) => b.pressed);
          const justPressed = (idx) => Boolean(pressed[idx] && !this.lastPadButtons[idx]);
          if (this.state.screen === "title" && (justPressed(0) || justPressed(9))) {
            this.startGame();
          } else if (this.state.screen === "gameover" && (justPressed(0) || justPressed(9))) {
            this.restartGame();
          } else if (this.state.screen === "playing") {
            if (this.state.activeEvent) {
              if (justPressed(0)) this.handleResolveEvent(0);
              else if (justPressed(1)) this.handleResolveEvent(1);
              else if (justPressed(2)) this.handleResolveEvent(2);
            } else {
              if (justPressed(14)) this.selectedProgIdx = (this.selectedProgIdx + 4) % 5;
              if (justPressed(15)) this.selectedProgIdx = (this.selectedProgIdx + 1) % 5;
              const id = order[this.selectedProgIdx];
              if (justPressed(12)) this.handleSetAllocation(id, this.state.allocations[id] + 1);
              if (justPressed(13)) this.handleSetAllocation(id, this.state.allocations[id] - 1);
              if (justPressed(0) || justPressed(9)) this.handleEnactQuarter();
            }
          }
          this.lastPadButtons = pressed;
        }
        requestAnimationFrame(poll);
      };
      requestAnimationFrame(poll);
    }
  };
  var app = new NewDealApp();
  void app.boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWJhN1plWi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL01hcFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhLnRzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBDYWJpbmV0QXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9NYXBTY2VuZSc7XG5pbXBvcnQge1xuICBhZHZhbmNlUXVhcnRlcixcbiAgY3JlYXRlSW5pdGlhbFN0YXRlLFxuICByZXNvbHZlRXZlbnRDaG9pY2UsXG4gIHNldFByb2dyYW1MZXZlbCxcbn0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgR2FtZVN0YXRlLCBQcm9ncmFtSWQgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEJvYXJkVUkgfSBmcm9tICcuL3VpJztcblxuY29uc3QgU0FWRV9LRVkgPSAnbmV3X2RlYWxfY2FiaW5ldF92MSc7XG5cbmludGVyZmFjZSBTYXZlZFJlY29yZCB7XG4gIGJlc3RTY29yZTogbnVtYmVyO1xufVxuXG5jbGFzcyBOZXdEZWFsQXBwIHtcbiAgcHJpdmF0ZSBzdGF0ZTogR2FtZVN0YXRlO1xuICBwcml2YXRlIGF1ZGlvOiBDYWJpbmV0QXVkaW87XG4gIHByaXZhdGUgdWk6IEJvYXJkVUk7XG4gIHByaXZhdGUgYnVzID0gbmV3IEV2ZW50RW1pdHRlcigpO1xuICBwcml2YXRlIHBoYXNlckdhbWU6IFBoYXNlci5HYW1lIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbWFwU2NlbmU6IE1hcFNjZW5lIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgc2VsZWN0ZWRQcm9nSWR4ID0gMDtcbiAgcHJpdmF0ZSBsYXN0UGFkQnV0dG9uczogYm9vbGVhbltdID0gW107XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5zdGF0ZSA9IGNyZWF0ZUluaXRpYWxTdGF0ZSgwKTtcbiAgICB0aGlzLmF1ZGlvID0gbmV3IENhYmluZXRBdWRpbygpO1xuICAgIGNvbnN0IHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290JykhO1xuICAgIHRoaXMudWkgPSBuZXcgQm9hcmRVSShcbiAgICAgIHVpUm9vdCxcbiAgICAgIHtcbiAgICAgICAgb25TdGFydEdhbWU6ICgpID0+IHRoaXMuc3RhcnRHYW1lKCksXG4gICAgICAgIG9uUmVzdGFydEdhbWU6ICgpID0+IHRoaXMucmVzdGFydEdhbWUoKSxcbiAgICAgICAgb25TZXRBbGxvY2F0aW9uOiAoaWQsIGx2bCkgPT4gdGhpcy5oYW5kbGVTZXRBbGxvY2F0aW9uKGlkLCBsdmwpLFxuICAgICAgICBvbkVuYWN0UXVhcnRlcjogKCkgPT4gdGhpcy5oYW5kbGVFbmFjdFF1YXJ0ZXIoKSxcbiAgICAgICAgb25SZXNvbHZlRXZlbnQ6IChpZHgpID0+IHRoaXMuaGFuZGxlUmVzb2x2ZUV2ZW50KGlkeCksXG4gICAgICAgIG9uVG9nZ2xlTXV0ZTogKCkgPT4gdGhpcy5hdWRpby50b2dnbGVNdXRlKCksXG4gICAgICB9LFxuICAgICAgdGhpcy5hdWRpby5pc011dGVkKClcbiAgICApO1xuXG4gICAgdGhpcy5yZWdpc3RlcldpbmRvd0hhbmRsZSgpO1xuICAgIHRoaXMuYmluZEtleWJvYXJkKCk7XG4gICAgdGhpcy5zdGFydEdhbWVwYWRMb29wKCk7XG4gIH1cblxuICBhc3luYyBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIENvbnRpbnVlIGV2ZW4gaWYgZm9udCBBUEkgaXMgdW5hdmFpbGFibGVcbiAgICB9XG5cbiAgICBjb25zdCBzYXZlZCA9IGF3YWl0IGxvYWRTdGF0ZTxTYXZlZFJlY29yZD4oU0FWRV9LRVksIHsgYmVzdFNjb3JlOiAwIH0pO1xuICAgIGlmIChzYXZlZCAmJiB0eXBlb2Ygc2F2ZWQuYmVzdFNjb3JlID09PSAnbnVtYmVyJykge1xuICAgICAgdGhpcy5zdGF0ZS5iZXN0U2NvcmUgPSBzYXZlZC5iZXN0U2NvcmU7XG4gICAgfVxuXG4gICAgdGhpcy5waGFzZXJHYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMEMxNTIwJyxcbiAgICAgIHNjYWxlOiB7XG4gICAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgICB9LFxuICAgICAgcmVuZGVyOiB7XG4gICAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgfSxcbiAgICAgIHNjZW5lOiBbTWFwU2NlbmVdLFxuICAgIH0pO1xuXG4gICAgdGhpcy5waGFzZXJHYW1lLmV2ZW50cy5vbmNlKCdtYXAtc2NlbmUtcmVhZHknLCAoKSA9PiB7XG4gICAgICB0aGlzLm1hcFNjZW5lID0gdGhpcy5waGFzZXJHYW1lPy5zY2VuZS5nZXRTY2VuZSgnTWFwU2NlbmUnKSBhcyBNYXBTY2VuZTtcbiAgICAgIHRoaXMubWFwU2NlbmU/LnNldEdhbWVTdGF0ZSh0aGlzLnN0YXRlKTtcbiAgICB9KTtcblxuICAgIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICAgIGNvbnN0IGNvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLWNvbnRhaW5lcicpO1xuICAgIGNvbnRhaW5lcj8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAgICd3ZWJnbGNvbnRleHRsb3N0JyxcbiAgICAgIChldikgPT4ge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgfSxcbiAgICAgIGZhbHNlXG4gICAgKTtcblxuICAgIHRoaXMuc3luY0FsbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8ucGxheUVuYWN0U3RhbXAoKTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnN5bmNBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8ucGxheUVuYWN0U3RhbXAoKTtcbiAgICBjb25zdCBiZXN0ID0gdGhpcy5zdGF0ZS5iZXN0U2NvcmU7XG4gICAgdGhpcy5zdGF0ZSA9IGNyZWF0ZUluaXRpYWxTdGF0ZShiZXN0KTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnN5bmNBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlU2V0QWxsb2NhdGlvbihpZDogUHJvZ3JhbUlkLCBsZXZlbDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVFdmVudCkgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBjb25zdCBjaGFuZ2VkID0gc2V0UHJvZ3JhbUxldmVsKHRoaXMuc3RhdGUsIGlkLCBsZXZlbCk7XG4gICAgaWYgKGNoYW5nZWQpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheURpYWxDbGljayh0aGlzLnN0YXRlLmFsbG9jYXRpb25zW2lkXSk7XG4gICAgICB0aGlzLnN5bmNBbGwoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUVuYWN0UXVhcnRlcigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50KSByZXR1cm47XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuXG4gICAgY29uc3QgcmVzdWx0ID0gYWR2YW5jZVF1YXJ0ZXIodGhpcy5zdGF0ZSk7XG5cbiAgICBpZiAocmVzdWx0LmJhbmtSdW5UcmlnZ2VyZWQpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJhbmtSdW4oKTtcbiAgICAgIHRoaXMubWFwU2NlbmU/LnRyaWdnZXJCYW5rUnVuRmxhc2goKTtcbiAgICB9IGVsc2UgaWYgKHJlc3VsdC5ncmVlblNuYXBzID4gMCkge1xuICAgICAgdGhpcy5hdWRpby5wbGF5TmVlZGxlU25hcCgpO1xuICAgIH0gZWxzZSBpZiAocmVzdWx0LnBvd2VyU3VyZ2VkKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlQb3dlck9uKCk7XG4gICAgICB0aGlzLm1hcFNjZW5lPy50cmlnZ2VyUG93ZXJQdWxzZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlFbmFjdFN0YW1wKCk7XG4gICAgfVxuXG4gICAgaWYgKHJlc3VsdC5ldmVudFRyaWdnZXJlZCkge1xuICAgICAgc2V0VGltZW91dCgoKSA9PiB0aGlzLmF1ZGlvLnBsYXlUZWxlZ3JhcGgoKSwgMjIwKTtcbiAgICB9XG5cbiAgICBpZiAocmVzdWx0LmdhbWVFbmRlZCkge1xuICAgICAgaWYgKHRoaXMuc3RhdGUudmljdG9yeSkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlWaWN0b3J5KCk7XG4gICAgICB9XG4gICAgICB2b2lkIHNhdmVTdGF0ZTxTYXZlZFJlY29yZD4oU0FWRV9LRVksIHsgYmVzdFNjb3JlOiB0aGlzLnN0YXRlLmJlc3RTY29yZSB9KTtcbiAgICB9XG5cbiAgICB0aGlzLnN5bmNBbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlUmVzb2x2ZUV2ZW50KGNob2ljZUluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHJldHVybjtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgY29uc3Qgb2sgPSByZXNvbHZlRXZlbnRDaG9pY2UodGhpcy5zdGF0ZSwgY2hvaWNlSW5kZXgpO1xuICAgIGlmIChvaykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5RW5hY3RTdGFtcCgpO1xuICAgICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICAgIGlmICh0aGlzLnN0YXRlLnZpY3RvcnkpIHRoaXMuYXVkaW8ucGxheVZpY3RvcnkoKTtcbiAgICAgICAgdm9pZCBzYXZlU3RhdGU8U2F2ZWRSZWNvcmQ+KFNBVkVfS0VZLCB7IGJlc3RTY29yZTogdGhpcy5zdGF0ZS5iZXN0U2NvcmUgfSk7XG4gICAgICB9XG4gICAgICB0aGlzLnN5bmNBbGwoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNBbGwoKTogdm9pZCB7XG4gICAgdGhpcy5tYXBTY2VuZT8uc2V0R2FtZVN0YXRlKHRoaXMuc3RhdGUpO1xuICAgIHRoaXMudWkucmVuZGVyKHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuc3luY1dpbmRvd0hhbmRsZSgpO1xuICAgIHRoaXMuYnVzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1dpbmRvd0hhbmRsZSgpOiB2b2lkIHtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgd2luZG93LmdhbWUuc3RhdGUgPSB7XG4gICAgICBzY3JlZW46IHRoaXMuc3RhdGUuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc3RhdGUuc2NvcmUsXG4gICAgICBsaXZlczogdGhpcy5zdGF0ZS5saXZlcyxcbiAgICAgIHR1cm46IHRoaXMuc3RhdGUudHVybixcbiAgICAgIHllYXI6IHRoaXMuc3RhdGUueWVhcixcbiAgICAgIHF1YXJ0ZXI6IHRoaXMuc3RhdGUucXVhcnRlcixcbiAgICAgIG1ldHJpY3M6IHsgLi4udGhpcy5zdGF0ZS5tZXRyaWNzIH0sXG4gICAgICBhbGxvY2F0aW9uczogeyAuLi50aGlzLnN0YXRlLmFsbG9jYXRpb25zIH0sXG4gICAgICBhY3RpdmVFdmVudElkOiB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50Py5pZCA/PyBudWxsLFxuICAgICAgcGxheWVyOiB7IHg6IDY0MCwgeTogMzYwIH0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgcmVnaXN0ZXJXaW5kb3dIYW5kbGUoKTogdm9pZCB7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZToge1xuICAgICAgICBzY3JlZW46IHRoaXMuc3RhdGUuc2NyZWVuLFxuICAgICAgICBzY29yZTogdGhpcy5zdGF0ZS5zY29yZSxcbiAgICAgICAgbGl2ZXM6IHRoaXMuc3RhdGUubGl2ZXMsXG4gICAgICAgIHR1cm46IHRoaXMuc3RhdGUudHVybixcbiAgICAgICAgeWVhcjogdGhpcy5zdGF0ZS55ZWFyLFxuICAgICAgICBxdWFydGVyOiB0aGlzLnN0YXRlLnF1YXJ0ZXIsXG4gICAgICAgIG1ldHJpY3M6IHsgLi4udGhpcy5zdGF0ZS5tZXRyaWNzIH0sXG4gICAgICAgIGFsbG9jYXRpb25zOiB7IC4uLnRoaXMuc3RhdGUuYWxsb2NhdGlvbnMgfSxcbiAgICAgICAgYWN0aXZlRXZlbnRJZDogbnVsbCxcbiAgICAgICAgcGxheWVyOiB7IHg6IDY0MCwgeTogMzYwIH0sXG4gICAgICB9LFxuICAgICAgc2ltOiAoc2Vjb25kczogbnVtYmVyKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIGlmICghdGhpcy5wYXVzZWQpIHtcbiAgICAgICAgICAgIHRoaXMubWFwU2NlbmU/LnN0ZXBTaW0oZHQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLnN5bmNXaW5kb3dIYW5kbGUoKTtcbiAgICAgIH0sXG4gICAgICBwYXVzZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgICB9LFxuICAgICAgcmVzdW1lOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICB9LFxuICAgICAgc3RhcnROZXdUZXJtOiAoKSA9PiB0aGlzLnJlc3RhcnRHYW1lKCksXG4gICAgICBzZXRBbGxvY2F0aW9uOiAoaWQ6IFByb2dyYW1JZCwgbGV2ZWw6IG51bWJlcikgPT4gdGhpcy5oYW5kbGVTZXRBbGxvY2F0aW9uKGlkLCBsZXZlbCksXG4gICAgICBlbmFjdFF1YXJ0ZXI6ICgpID0+IHRoaXMuaGFuZGxlRW5hY3RRdWFydGVyKCksXG4gICAgICByZXNvbHZlRXZlbnQ6IChjaG9pY2VJbmRleDogbnVtYmVyKSA9PiB0aGlzLmhhbmRsZVJlc29sdmVFdmVudChjaG9pY2VJbmRleCksXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEtleWJvYXJkKCk6IHZvaWQge1xuICAgIGNvbnN0IG9yZGVyOiBQcm9ncmFtSWRbXSA9IFsnY2NjJywgJ3dwYScsICd0dmEnLCAnZmRpYycsICdzc2EnXTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zdGFydEdhbWUoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInICYmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMucmVzdGFydEdhbWUoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgICAgaWYgKGUua2V5ID09PSAnbScgfHwgZS5rZXkgPT09ICdNJykge1xuICAgICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKTtcbiAgICAgICAgaWYgKGJ0bikgYnRuLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnU09VTkQ6IE9GRicgOiAnU09VTkQ6IE9OJztcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5zdGF0ZS5hY3RpdmVFdmVudCkge1xuICAgICAgICBpZiAoZS5rZXkgPT09ICcxJykgdGhpcy5oYW5kbGVSZXNvbHZlRXZlbnQoMCk7XG4gICAgICAgIGlmIChlLmtleSA9PT0gJzInKSB0aGlzLmhhbmRsZVJlc29sdmVFdmVudCgxKTtcbiAgICAgICAgaWYgKGUua2V5ID09PSAnMycpIHRoaXMuaGFuZGxlUmVzb2x2ZUV2ZW50KDIpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmIChlLmtleSA+PSAnMScgJiYgZS5rZXkgPD0gJzUnKSB7XG4gICAgICAgIHRoaXMuc2VsZWN0ZWRQcm9nSWR4ID0gTnVtYmVyKGUua2V5KSAtIDE7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChlLmtleSA9PT0gJ0Fycm93UmlnaHQnIHx8IGUua2V5ID09PSAnQXJyb3dVcCcgfHwgZS5rZXkgPT09ICcrJykge1xuICAgICAgICBjb25zdCBpZCA9IG9yZGVyW3RoaXMuc2VsZWN0ZWRQcm9nSWR4XTtcbiAgICAgICAgdGhpcy5oYW5kbGVTZXRBbGxvY2F0aW9uKGlkLCB0aGlzLnN0YXRlLmFsbG9jYXRpb25zW2lkXSArIDEpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZS5rZXkgPT09ICdBcnJvd0xlZnQnIHx8IGUua2V5ID09PSAnQXJyb3dEb3duJyB8fCBlLmtleSA9PT0gJy0nKSB7XG4gICAgICAgIGNvbnN0IGlkID0gb3JkZXJbdGhpcy5zZWxlY3RlZFByb2dJZHhdO1xuICAgICAgICB0aGlzLmhhbmRsZVNldEFsbG9jYXRpb24oaWQsIHRoaXMuc3RhdGUuYWxsb2NhdGlvbnNbaWRdIC0gMSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5oYW5kbGVFbmFjdFF1YXJ0ZXIoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRHYW1lcGFkTG9vcCgpOiB2b2lkIHtcbiAgICBjb25zdCBvcmRlcjogUHJvZ3JhbUlkW10gPSBbJ2NjYycsICd3cGEnLCAndHZhJywgJ2ZkaWMnLCAnc3NhJ107XG4gICAgY29uc3QgcG9sbCA9ICgpID0+IHtcbiAgICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHM/LigpID8/IFtdO1xuICAgICAgY29uc3QgcGFkID0gcGFkc1swXTtcbiAgICAgIGlmIChwYWQpIHtcbiAgICAgICAgY29uc3QgcHJlc3NlZCA9IHBhZC5idXR0b25zLm1hcCgoYikgPT4gYi5wcmVzc2VkKTtcbiAgICAgICAgY29uc3QganVzdFByZXNzZWQgPSAoaWR4OiBudW1iZXIpID0+IEJvb2xlYW4ocHJlc3NlZFtpZHhdICYmICF0aGlzLmxhc3RQYWRCdXR0b25zW2lkeF0pO1xuXG4gICAgICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoanVzdFByZXNzZWQoMCkgfHwganVzdFByZXNzZWQoOSkpKSB7XG4gICAgICAgICAgdGhpcy5zdGFydEdhbWUoKTtcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyAmJiAoanVzdFByZXNzZWQoMCkgfHwganVzdFByZXNzZWQoOSkpKSB7XG4gICAgICAgICAgdGhpcy5yZXN0YXJ0R2FtZSgpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICBpZiAodGhpcy5zdGF0ZS5hY3RpdmVFdmVudCkge1xuICAgICAgICAgICAgaWYgKGp1c3RQcmVzc2VkKDApKSB0aGlzLmhhbmRsZVJlc29sdmVFdmVudCgwKTtcbiAgICAgICAgICAgIGVsc2UgaWYgKGp1c3RQcmVzc2VkKDEpKSB0aGlzLmhhbmRsZVJlc29sdmVFdmVudCgxKTtcbiAgICAgICAgICAgIGVsc2UgaWYgKGp1c3RQcmVzc2VkKDIpKSB0aGlzLmhhbmRsZVJlc29sdmVFdmVudCgyKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKGp1c3RQcmVzc2VkKDE0KSkgdGhpcy5zZWxlY3RlZFByb2dJZHggPSAodGhpcy5zZWxlY3RlZFByb2dJZHggKyA0KSAlIDU7XG4gICAgICAgICAgICBpZiAoanVzdFByZXNzZWQoMTUpKSB0aGlzLnNlbGVjdGVkUHJvZ0lkeCA9ICh0aGlzLnNlbGVjdGVkUHJvZ0lkeCArIDEpICUgNTtcbiAgICAgICAgICAgIGNvbnN0IGlkID0gb3JkZXJbdGhpcy5zZWxlY3RlZFByb2dJZHhdO1xuICAgICAgICAgICAgaWYgKGp1c3RQcmVzc2VkKDEyKSkgdGhpcy5oYW5kbGVTZXRBbGxvY2F0aW9uKGlkLCB0aGlzLnN0YXRlLmFsbG9jYXRpb25zW2lkXSArIDEpO1xuICAgICAgICAgICAgaWYgKGp1c3RQcmVzc2VkKDEzKSkgdGhpcy5oYW5kbGVTZXRBbGxvY2F0aW9uKGlkLCB0aGlzLnN0YXRlLmFsbG9jYXRpb25zW2lkXSAtIDEpO1xuICAgICAgICAgICAgaWYgKGp1c3RQcmVzc2VkKDApIHx8IGp1c3RQcmVzc2VkKDkpKSB0aGlzLmhhbmRsZUVuYWN0UXVhcnRlcigpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLmxhc3RQYWRCdXR0b25zID0gcHJlc3NlZDtcbiAgICAgIH1cbiAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZShwb2xsKTtcbiAgICB9O1xuICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZShwb2xsKTtcbiAgfVxufVxuXG5jb25zdCBhcHAgPSBuZXcgTmV3RGVhbEFwcCgpO1xudm9pZCBhcHAuYm9vdCgpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuY29uc3QgVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vYmdtXzE5MzBzLm1wMycsXG4gIGRpYWw6ICdhc3NldHMvYXVkaW8vc2Z4X2RpYWxfY2xpY2sud2F2JyxcbiAgc25hcDogJ2Fzc2V0cy9hdWRpby9zZnhfbmVlZGxlX3NuYXAud2F2JyxcbiAgc3RhbXA6ICdhc3NldHMvYXVkaW8vc2Z4X2VuYWN0X3N0YW1wLndhdicsXG4gIHRlbGVncmFwaDogJ2Fzc2V0cy9hdWRpby9zZnhfdGVsZWdyYXBoLndhdicsXG4gIGJhbmtydW46ICdhc3NldHMvYXVkaW8vc2Z4X2JhbmtfcnVuLndhdicsXG4gIHBvd2VyOiAnYXNzZXRzL2F1ZGlvL3NmeF9wb3dlcl9vbi53YXYnLFxuICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgQ2FiaW5ldEF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMjgsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ25ld19kZWFsX2NhYmluZXRfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiAzNSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMubWdyLmxvYWQoVFJBQ0tTKTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdm9pZCB0aGlzLmluaXQoKS50aGVuKCgpID0+IHtcbiAgICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMjgsIGZhZGVNczogNjAwIH0pO1xuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMubWdyLnRvZ2dsZU11dGUoKTtcbiAgICBpZiAoIW11dGVkICYmIHRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMjgsIGZhZGVNczogMjUwIH0pO1xuICAgIH1cbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBwbGF5RGlhbENsaWNrKGxldmVsOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdkaWFsJywgeyB2b2x1bWU6IDAuNjUsIHJhdGU6IDAuOTIgKyBsZXZlbCAqIDAuMDYsIGppdHRlcjogMC4wMiB9KTtcbiAgfVxuXG4gIHBsYXlOZWVkbGVTbmFwKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ3NuYXAnLCB7IHZvbHVtZTogMC43MiwgcmF0ZTogMS4wLCBqaXR0ZXI6IDAuMDMgfSk7XG4gIH1cblxuICBwbGF5RW5hY3RTdGFtcCgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCdzdGFtcCcsIHsgdm9sdW1lOiAwLjc4LCByYXRlOiAxLjAgfSk7XG4gIH1cblxuICBwbGF5VGVsZWdyYXBoKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ3RlbGVncmFwaCcsIHsgdm9sdW1lOiAwLjcsIHJhdGU6IDEuMCB9KTtcbiAgfVxuXG4gIHBsYXlCYW5rUnVuKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnBsYXlTZngoJ2JhbmtydW4nLCB7IHZvbHVtZTogMC44NSwgcmF0ZTogMS4wIH0pO1xuICB9XG5cbiAgcGxheVBvd2VyT24oKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IucGxheVNmeCgncG93ZXInLCB7IHZvbHVtZTogMC43LCByYXRlOiAxLjAgfSk7XG4gIH1cblxuICBwbGF5VmljdG9yeSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KCd2aWN0b3J5JywgeyB2b2x1bWU6IDAuOCwgcmF0ZTogMS4wIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHR5cGUgeyBHYW1lU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuaW50ZXJmYWNlIExhbmRtYXJrTm9kZSB7XG4gIGlkOiBzdHJpbmc7XG4gIHRleHR1cmU6IHN0cmluZztcbiAgLyoqIE5vcm1hbGl6ZWQgY29vcmRpbmF0ZXMgKDAuLjEpIG9uIHRoZSAyMDQ4eDEwMjQgbWFwIGltYWdlICovXG4gIG54OiBudW1iZXI7XG4gIG55OiBudW1iZXI7XG4gIGJhc2VTY2FsZTogbnVtYmVyO1xuICByb2xlOiAnZGFtJyB8ICdicmlkZ2UnIHwgJ2JhbmsnIHwgJ2Zhcm0nO1xuICBzcHJpdGU/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGhhbG8/OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICByaW5nPzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbn1cblxuaW50ZXJmYWNlIER1c3RNb3RlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGxlbjogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIG1hcEJnPzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGdyaWRHZng/OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZHVzdEdmeD86IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB2aWduZXR0ZUdmeD86IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIG5vZGVzOiBMYW5kbWFya05vZGVbXSA9IFtdO1xuICBwcml2YXRlIGR1c3RNb3RlczogRHVzdE1vdGVbXSA9IFtdO1xuICBwcml2YXRlIHNpbVRpbWUgPSAwO1xuICBwcml2YXRlIGN1cnJlbnRTdGF0ZTogR2FtZVN0YXRlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbWFwUmVjdCA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNjQwIH07XG4gIHByaXZhdGUgZmxhc2hSZWRUaW1lciA9IDA7XG4gIHByaXZhdGUgcG93ZXJQdWxzZVRpbWVyID0gMDtcbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kPzogKHNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ01hcFNjZW5lJyk7XG4gIH1cblxuICBpbml0KCk6IHZvaWQge1xuICAgIHRoaXMuc2ltVGltZSA9IDA7XG4gICAgdGhpcy5mbGFzaFJlZFRpbWVyID0gMDtcbiAgICB0aGlzLnBvd2VyUHVsc2VUaW1lciA9IDA7XG4gICAgdGhpcy5ub2RlcyA9IFtcbiAgICAgIC8vIFRlbm5lc3NlZSBWYWxsZXkgSHlkcm9lbGVjdHJpYyBEYW0gKFNvdXRoZWFzdC9BcHBhbGFjaGlhKVxuICAgICAgeyBpZDogJ3R2YV9kYW0nLCB0ZXh0dXJlOiAnZGFtX2h5ZHJvJywgbng6IDAuNjUsIG55OiAwLjU3LCBiYXNlU2NhbGU6IDAuMzQsIHJvbGU6ICdkYW0nIH0sXG4gICAgICAvLyBXUEEgLyBIb292ZXItc3R5bGUgV2VzdGVybiBTdGVlbCBCcmlkZ2UgKFdlc3QvTWlkd2VzdCBjb3JyaWRvcilcbiAgICAgIHsgaWQ6ICd3cGFfYnJpZGdlJywgdGV4dHVyZTogJ2JyaWRnZV9zdGVlbCcsIG54OiAwLjMyLCBueTogMC40NCwgYmFzZVNjYWxlOiAwLjMyLCByb2xlOiAnYnJpZGdlJyB9LFxuICAgICAgLy8gRmVkZXJhbCBSZXNlcnZlIC8gRkRJQyBCYW5raW5nIENlbnRlciAoTm9ydGhlYXN0KVxuICAgICAgeyBpZDogJ2ZkaWNfYmFuaycsIHRleHR1cmU6ICdiYW5rX3Jlc2VydmUnLCBueDogMC43OCwgbnk6IDAuMzYsIGJhc2VTY2FsZTogMC4zMiwgcm9sZTogJ2JhbmsnIH0sXG4gICAgICAvLyBHcmVhdCBQbGFpbnMgQ0NDICYgUnVyYWwgUG93ZXIgUHlsb24gKENlbnRyYWwgUGxhaW5zKVxuICAgICAgeyBpZDogJ3BsYWluc190b3dlcicsIHRleHR1cmU6ICdmYXJtX3Rvd2VyJywgbng6IDAuNDksIG55OiAwLjQ4LCBiYXNlU2NhbGU6IDAuMzQsIHJvbGU6ICdmYXJtJyB9LFxuICAgICAgLy8gVXBwZXIgTWlkd2VzdCAvIFBhY2lmaWMgUnVyYWwgVG93ZXJcbiAgICAgIHsgaWQ6ICd3ZXN0X3Rvd2VyJywgdGV4dHVyZTogJ2Zhcm1fdG93ZXInLCBueDogMC4yMSwgbnk6IDAuMzEsIGJhc2VTY2FsZTogMC4yNywgcm9sZTogJ2Zhcm0nIH0sXG4gICAgXTtcbiAgICB0aGlzLmR1c3RNb3RlcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDI7IGkrKykge1xuICAgICAgdGhpcy5kdXN0TW90ZXMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCksXG4gICAgICAgIHk6IDAuMjIgKyBNYXRoLnJhbmRvbSgpICogMC40OCxcbiAgICAgICAgdng6IDAuMTYgKyBNYXRoLnJhbmRvbSgpICogMC4yMixcbiAgICAgICAgdnk6IC0wLjAyICsgTWF0aC5yYW5kb20oKSAqIDAuMDQsXG4gICAgICAgIGxlbjogMTggKyBNYXRoLnJhbmRvbSgpICogMzQsXG4gICAgICAgIGFscGhhOiAwLjIgKyBNYXRoLnJhbmRvbSgpICogMC4zNSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnY2FiaW5ldF9tYXBfYmcnKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdjYWJpbmV0X21hcF9iZycsICdhc3NldHMvYmFja2dyb3VuZHMvY2FiaW5ldF9tYXBfYmcucG5nJyk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2RhbV9oeWRybycpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ2RhbV9oeWRybycsICdhc3NldHMvc3ByaXRlcy9kYW1faHlkcm8ucG5nJyk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2JyaWRnZV9zdGVlbCcpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JyaWRnZV9zdGVlbCcsICdhc3NldHMvc3ByaXRlcy9icmlkZ2Vfc3RlZWwucG5nJyk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2JhbmtfcmVzZXJ2ZScpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JhbmtfcmVzZXJ2ZScsICdhc3NldHMvc3ByaXRlcy9iYW5rX3Jlc2VydmUucG5nJyk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2Zhcm1fdG93ZXInKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdmYXJtX3Rvd2VyJywgJ2Fzc2V0cy9zcHJpdGVzL2Zhcm1fdG93ZXIucG5nJyk7XG4gICAgfVxuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcignIzBDMTUyMCcpO1xuXG4gICAgdGhpcy5tYXBCZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjYWJpbmV0X21hcF9iZycpLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgdGhpcy5ncmlkR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmR1c3RHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMudmlnbmV0dGVHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuXG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMubm9kZXMpIHtcbiAgICAgIG5vZGUuaGFsbyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAzOCwgMHhmM2NhNjIsIDAuMjIpO1xuICAgICAgbm9kZS5yaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDQ0LCAweDAwMDAwMCwgMCkuc2V0U3Ryb2tlU3R5bGUoMi41LCAweGYzY2E2MiwgMC43NSk7XG4gICAgICBub2RlLnNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsIG5vZGUudGV4dHVyZSkuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICB9XG5cbiAgICB0aGlzLmxheW91dCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG5cbiAgICB0aGlzLm9uUmVzaXplQm91bmQgPSAoc2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXQoc2l6ZS53aWR0aCwgc2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMub25SZXNpemVCb3VuZCkge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuZ2FtZS5ldmVudHMuZW1pdCgnbWFwLXNjZW5lLXJlYWR5Jyk7XG4gIH1cblxuICBzZXRHYW1lU3RhdGUoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuY3VycmVudFN0YXRlID0gc3RhdGU7XG4gIH1cblxuICB0cmlnZ2VyQmFua1J1bkZsYXNoKCk6IHZvaWQge1xuICAgIHRoaXMuZmxhc2hSZWRUaW1lciA9IDEuNDtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyNjAsIDAuMDA0KTtcbiAgfVxuXG4gIHRyaWdnZXJQb3dlclB1bHNlKCk6IHZvaWQge1xuICAgIHRoaXMucG93ZXJQdWxzZVRpbWVyID0gMS4yO1xuICB9XG5cbiAgc3RlcFNpbShkdFNlYzogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zaW1UaW1lICs9IGR0U2VjO1xuICAgIGlmICh0aGlzLmZsYXNoUmVkVGltZXIgPiAwKSB0aGlzLmZsYXNoUmVkVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmZsYXNoUmVkVGltZXIgLSBkdFNlYyk7XG4gICAgaWYgKHRoaXMucG93ZXJQdWxzZVRpbWVyID4gMCkgdGhpcy5wb3dlclB1bHNlVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLnBvd2VyUHVsc2VUaW1lciAtIGR0U2VjKTtcblxuICAgIGlmICh0aGlzLmN1cnJlbnRTdGF0ZT8uZHVzdEJvd2xBY3RpdmUpIHtcbiAgICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLmR1c3RNb3Rlcykge1xuICAgICAgICBtLnggKz0gbS52eCAqIGR0U2VjO1xuICAgICAgICBtLnkgKz0gbS52eSAqIGR0U2VjO1xuICAgICAgICBpZiAobS54ID4gMC43OCkge1xuICAgICAgICAgIG0ueCA9IDAuMjI7XG4gICAgICAgICAgbS55ID0gMC4yNiArIE1hdGgucmFuZG9tKCkgKiAwLjQyO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMucmVuZGVyRHluYW1pY0xheWVycygpO1xuICB9XG5cbiAgb3ZlcnJpZGUgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdFNlYyA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5zdGVwU2ltKGR0U2VjKTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0KHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLm1hcEJnKSByZXR1cm47XG5cbiAgICAvLyBSZXNlcnZlIGxvd2VyIHpvbmUgZm9yIHRoZSBhbmFsb2cgZ2F1Z2VzICsgMyBSJ3MgY2FiaW5ldCBjb25zb2xlIG9uIHRhbGwgdmlld3BvcnRzLFxuICAgIC8vIHdoaWxlIGtlZXBpbmcgdGhlIGZ1bGwgbWFwIGx1c2ggYW5kIHZpc2libGUgYmVoaW5kIHRoZSBlbnRpcmUgYm9hcmQuXG4gICAgY29uc3QgdG9wUmVzZXJ2ZSA9IE1hdGgubWluKDQ4LCBoICogMC4wOSk7XG4gICAgY29uc3QgYm90dG9tUmVzZXJ2ZSA9IGggPCA0NjAgPyBoICogMC40NCA6IE1hdGgubWluKDI0OCwgaCAqIDAuMzYpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDE2MCwgaCAtIHRvcFJlc2VydmUgLSBib3R0b21SZXNlcnZlKTtcblxuICAgIGNvbnN0IGltZ1cgPSAyMDQ4O1xuICAgIGNvbnN0IGltZ0ggPSAxMDI0O1xuICAgIGNvbnN0IGNvdmVyU2NhbGUgPSBNYXRoLm1heCh3IC8gaW1nVywgaCAvIGltZ0gpO1xuICAgIGNvbnN0IGZpdFRvcFNjYWxlID0gTWF0aC5taW4oKHcgKiAwLjk4KSAvIGltZ1csIChhdmFpbEggKiAxLjM4KSAvIGltZ0gpO1xuICAgIGNvbnN0IGNob3NlblNjYWxlID0gTWF0aC5tYXgoY292ZXJTY2FsZSAqIDAuOTIsIGZpdFRvcFNjYWxlKTtcblxuICAgIGNvbnN0IGRpc3BXID0gaW1nVyAqIGNob3NlblNjYWxlO1xuICAgIGNvbnN0IGRpc3BIID0gaW1nSCAqIGNob3NlblNjYWxlO1xuICAgIGNvbnN0IGNlbnRlclggPSB3ICogMC41O1xuICAgIC8vIFNoaWZ0IG1hcCBjZW50ZXIgc2xpZ2h0bHkgdXAgc28gdGhlIGNvbnRpZ3VvdXMgVS5TLiBzaXRzIHNxdWFyZWx5IGluIHRoZSBvcGVuIHdpbmRvd1xuICAgIGNvbnN0IGNlbnRlclkgPSB0b3BSZXNlcnZlICsgYXZhaWxIICogMC41MjtcblxuICAgIHRoaXMubWFwQmcuc2V0UG9zaXRpb24oY2VudGVyWCwgY2VudGVyWSkuc2V0RGlzcGxheVNpemUoZGlzcFcsIGRpc3BIKTtcblxuICAgIHRoaXMubWFwUmVjdCA9IHtcbiAgICAgIHg6IGNlbnRlclggLSBkaXNwVyAqIDAuNSxcbiAgICAgIHk6IGNlbnRlclkgLSBkaXNwSCAqIDAuNSxcbiAgICAgIHc6IGRpc3BXLFxuICAgICAgaDogZGlzcEgsXG4gICAgfTtcblxuICAgIGNvbnN0IGxhbmRtYXJrVW5pdCA9IE1hdGgubWluKHcsIGgpIC8gNzIwO1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiB0aGlzLm5vZGVzKSB7XG4gICAgICBjb25zdCBweCA9IHRoaXMubWFwUmVjdC54ICsgbm9kZS5ueCAqIHRoaXMubWFwUmVjdC53O1xuICAgICAgY29uc3QgcHkgPSB0aGlzLm1hcFJlY3QueSArIG5vZGUubnkgKiB0aGlzLm1hcFJlY3QuaDtcbiAgICAgIGNvbnN0IHMgPSBNYXRoLm1heCgwLjE4LCBub2RlLmJhc2VTY2FsZSAqIGxhbmRtYXJrVW5pdCk7XG4gICAgICBub2RlLnNwcml0ZT8uc2V0UG9zaXRpb24ocHgsIHB5KS5zZXRTY2FsZShzKTtcbiAgICAgIG5vZGUuaGFsbz8uc2V0UG9zaXRpb24ocHgsIHB5KS5zZXRSYWRpdXMoTWF0aC5tYXgoMjIsIDExOCAqIHMpKTtcbiAgICAgIG5vZGUucmluZz8uc2V0UG9zaXRpb24ocHgsIHB5KS5zZXRSYWRpdXMoTWF0aC5tYXgoMjYsIDEzNCAqIHMpKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy52aWduZXR0ZUdmeCkge1xuICAgICAgdGhpcy52aWduZXR0ZUdmeC5jbGVhcigpO1xuICAgICAgLy8gU3VidGxlIHRvcCAmIGJvdHRvbSBmcmFtaW5nIHNjcmltcyBzbyBIVUQgcGxhdGVzIHBvcCBjbGVhbmx5XG4gICAgICB0aGlzLnZpZ25ldHRlR2Z4LmZpbGxTdHlsZSgweDBjMTUyMCwgMC4zOCk7XG4gICAgICB0aGlzLnZpZ25ldHRlR2Z4LmZpbGxSZWN0KDAsIDAsIHcsIHRvcFJlc2VydmUgKyA4KTtcbiAgICAgIHRoaXMudmlnbmV0dGVHZnguZmlsbFN0eWxlKDB4MGMxNTIwLCAwLjQ4KTtcbiAgICAgIHRoaXMudmlnbmV0dGVHZnguZmlsbFJlY3QoMCwgaCAtIGJvdHRvbVJlc2VydmUsIHcsIGJvdHRvbVJlc2VydmUpO1xuICAgIH1cblxuICAgIHRoaXMucmVuZGVyRHluYW1pY0xheWVycygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEeW5hbWljTGF5ZXJzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5ncmlkR2Z4IHx8ICF0aGlzLmR1c3RHZngpIHJldHVybjtcbiAgICB0aGlzLmdyaWRHZnguY2xlYXIoKTtcbiAgICB0aGlzLmR1c3RHZnguY2xlYXIoKTtcblxuICAgIGNvbnN0IHN0ID0gdGhpcy5jdXJyZW50U3RhdGU7XG4gICAgY29uc3QgcG93ZXJQY3QgPSBzdCA/IHN0Lm1ldHJpY3MucnVyYWxQb3dlciAvIDEwMCA6IDAuMTU7XG4gICAgY29uc3QgYmFua1BjdCA9IHN0ID8gc3QubWV0cmljcy5iYW5rU3RhYmlsaXR5IC8gMTAwIDogMC4zMjtcbiAgICBjb25zdCB0dmFMdmwgPSBzdCA/IHN0LmFsbG9jYXRpb25zLnR2YSA6IDI7XG4gICAgY29uc3QgZmRpY0x2bCA9IHN0ID8gc3QuYWxsb2NhdGlvbnMuZmRpYyA6IDI7XG4gICAgY29uc3QgYmFua0RhbmdlciA9IEJvb2xlYW4oc3Q/LmJhbmtSdW5BbGVydCkgfHwgZmRpY0x2bCA9PT0gMCB8fCB0aGlzLmZsYXNoUmVkVGltZXIgPiAwO1xuXG4gICAgLy8gMS4gRHJhdyBnbG93aW5nIDE5MzBzIHJlZ2lvbmFsIHBvd2VyIHRyYW5zbWlzc2lvbiBjb3JyaWRvcnMgYmV0d2VlbiBsYW5kbWFya3NcbiAgICBjb25zdCBieUlkID0gbmV3IE1hcDxzdHJpbmcsIHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT4oKTtcbiAgICBmb3IgKGNvbnN0IG4gb2YgdGhpcy5ub2Rlcykge1xuICAgICAgaWYgKG4uc3ByaXRlKSBieUlkLnNldChuLmlkLCB7IHg6IG4uc3ByaXRlLngsIHk6IG4uc3ByaXRlLnkgfSk7XG4gICAgfVxuXG4gICAgY29uc3QgY29ycmlkb3JzOiBBcnJheTxbc3RyaW5nLCBzdHJpbmcsIG51bWJlcl0+ID0gW1xuICAgICAgWyd0dmFfZGFtJywgJ3BsYWluc190b3dlcicsIDAuMTVdLFxuICAgICAgWyd0dmFfZGFtJywgJ2ZkaWNfYmFuaycsIDAuMjVdLFxuICAgICAgWydwbGFpbnNfdG93ZXInLCAnd3BhX2JyaWRnZScsIDAuNF0sXG4gICAgICBbJ3dwYV9icmlkZ2UnLCAnd2VzdF90b3dlcicsIDAuNTVdLFxuICAgICAgWydwbGFpbnNfdG93ZXInLCAnZmRpY19iYW5rJywgMC42NV0sXG4gICAgXTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY29ycmlkb3JzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBbYUtleSwgYktleSwgdGhyZXNob2xkXSA9IGNvcnJpZG9yc1tpXTtcbiAgICAgIGNvbnN0IGEgPSBieUlkLmdldChhS2V5KTtcbiAgICAgIGNvbnN0IGIgPSBieUlkLmdldChiS2V5KTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGVuZXJnaXplZCA9IHBvd2VyUGN0ID49IHRocmVzaG9sZCB8fCAodHZhTHZsID49IDMgJiYgaSA9PT0gMCk7XG4gICAgICBjb25zdCBiYXNlQWxwaGEgPSBlbmVyZ2l6ZWQgPyAwLjg1IDogMC4yMjtcbiAgICAgIGNvbnN0IGNvbG9yID0gZW5lcmdpemVkID8gMHhmM2NhNjIgOiAweDVkNzI4ODtcblxuICAgICAgLy8gT3V0ZXIgZ2xvdyBmb3IgZW5lcmdpemVkIGdyaWQgbGluZXNcbiAgICAgIGlmIChlbmVyZ2l6ZWQpIHtcbiAgICAgICAgY29uc3QgcHVsc2VHbG93ID0gMC4yICsgMC4xMiAqIE1hdGguc2luKHRoaXMuc2ltVGltZSAqIDQgKyBpKTtcbiAgICAgICAgdGhpcy5ncmlkR2Z4LmxpbmVTdHlsZSg3LCAweGYzY2E2MiwgcHVsc2VHbG93ICsgdGhpcy5wb3dlclB1bHNlVGltZXIgKiAwLjI1KTtcbiAgICAgICAgdGhpcy5ncmlkR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLmdyaWRHZngubW92ZVRvKGEueCwgYS55KTtcbiAgICAgICAgdGhpcy5ncmlkR2Z4LmxpbmVUbyhiLngsIGIueSk7XG4gICAgICAgIHRoaXMuZ3JpZEdmeC5zdHJva2VQYXRoKCk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuZ3JpZEdmeC5saW5lU3R5bGUoZW5lcmdpemVkID8gMi41IDogMS41LCBjb2xvciwgYmFzZUFscGhhKTtcbiAgICAgIHRoaXMuZ3JpZEdmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMuZ3JpZEdmeC5tb3ZlVG8oYS54LCBhLnkpO1xuICAgICAgdGhpcy5ncmlkR2Z4LmxpbmVUbyhiLngsIGIueSk7XG4gICAgICB0aGlzLmdyaWRHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBBbmltYXRlZCBlbGVjdHJpYyBzcGFyayB0cmF2ZWxpbmcgYWxvbmcgZW5lcmdpemVkIHRyYW5zbWlzc2lvbiBsaW5lXG4gICAgICBpZiAoZW5lcmdpemVkKSB7XG4gICAgICAgIGNvbnN0IHByb2cgPSAodGhpcy5zaW1UaW1lICogKDAuNDUgKyB0dmFMdmwgKiAwLjEyKSArIGkgKiAwLjMxKSAlIDE7XG4gICAgICAgIGNvbnN0IHN4ID0gUGhhc2VyLk1hdGguTGluZWFyKGEueCwgYi54LCBwcm9nKTtcbiAgICAgICAgY29uc3Qgc3kgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYS55LCBiLnksIHByb2cpO1xuICAgICAgICB0aGlzLmdyaWRHZnguZmlsbFN0eWxlKDB4ZmZmNWNjLCAwLjk1KTtcbiAgICAgICAgdGhpcy5ncmlkR2Z4LmZpbGxDaXJjbGUoc3gsIHN5LCAzLjgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIFVwZGF0ZSBsYW5kbWFyayBoYWxvcyAmIHB1bHNlc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5ub2Rlcy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgbiA9IHRoaXMubm9kZXNbaV07XG4gICAgICBpZiAoIW4uaGFsbyB8fCAhbi5yaW5nIHx8ICFuLnNwcml0ZSkgY29udGludWU7XG4gICAgICBjb25zdCBib2IgPSBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiAyLjQgKyBpICogMS4xKTtcblxuICAgICAgaWYgKG4ucm9sZSA9PT0gJ2JhbmsnKSB7XG4gICAgICAgIGlmIChiYW5rRGFuZ2VyKSB7XG4gICAgICAgICAgY29uc3QgZmxhc2ggPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiA5LjUpO1xuICAgICAgICAgIG4uaGFsby5zZXRGaWxsU3R5bGUoMHhkOTM4MjksIDAuMTggKyBmbGFzaCAqIDAuMzIpO1xuICAgICAgICAgIG4ucmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGZmNmI2MywgMC41ICsgZmxhc2ggKiAwLjUpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIG4uaGFsby5zZXRGaWxsU3R5bGUoMHg0NWE2NzgsIDAuMTQgKyBiYW5rUGN0ICogMC4yMik7XG4gICAgICAgICAgbi5yaW5nLnNldFN0cm9rZVN0eWxlKDIuNSwgMHg3ZWUwYWUsIDAuNTUgKyBib2IgKiAwLjIpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKG4ucm9sZSA9PT0gJ2RhbScgfHwgbi5yb2xlID09PSAnZmFybScpIHtcbiAgICAgICAgY29uc3QgZ2xvdyA9IDAuMTIgKyBwb3dlclBjdCAqIDAuMjggKyB0aGlzLnBvd2VyUHVsc2VUaW1lciAqIDAuMjtcbiAgICAgICAgbi5oYWxvLnNldEZpbGxTdHlsZSgweGYzY2E2MiwgTWF0aC5taW4oMC42NSwgZ2xvdykpO1xuICAgICAgICBuLnJpbmcuc2V0U3Ryb2tlU3R5bGUoMi41LCAweGYzY2E2MiwgMC4zNSArIHBvd2VyUGN0ICogMC41NSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCByZWxpZWZHbG93ID0gc3QgPyAoc3QuYWxsb2NhdGlvbnMud3BhICsgc3QuYWxsb2NhdGlvbnMuY2NjKSAvIDggOiAwLjQ7XG4gICAgICAgIG4uaGFsby5zZXRGaWxsU3R5bGUoMHhkNjVhMjgsIDAuMTIgKyByZWxpZWZHbG93ICogMC4yNSk7XG4gICAgICAgIG4ucmluZy5zZXRTdHJva2VTdHlsZSgyLjUsIDB4ZjU5ZDczLCAwLjQgKyByZWxpZWZHbG93ICogMC40NSk7XG4gICAgICB9XG5cbiAgICAgIG4ucmluZy5zZXRTY2FsZSgxICsgYm9iICogMC4wNDUpO1xuICAgIH1cblxuICAgIC8vIDMuIER1c3QgQm93bCBzdG9ybSBzdHJlYWtzIGFjcm9zcyB0aGUgR3JlYXQgUGxhaW5zXG4gICAgaWYgKHN0Py5kdXN0Qm93bEFjdGl2ZSkge1xuICAgICAgZm9yIChjb25zdCBtIG9mIHRoaXMuZHVzdE1vdGVzKSB7XG4gICAgICAgIGNvbnN0IHB4ID0gdGhpcy5tYXBSZWN0LnggKyBtLnggKiB0aGlzLm1hcFJlY3QudztcbiAgICAgICAgY29uc3QgcHkgPSB0aGlzLm1hcFJlY3QueSArIG0ueSAqIHRoaXMubWFwUmVjdC5oO1xuICAgICAgICB0aGlzLmR1c3RHZngubGluZVN0eWxlKDMsIDB4Yjg3NjM4LCBtLmFscGhhKTtcbiAgICAgICAgdGhpcy5kdXN0R2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLmR1c3RHZngubW92ZVRvKHB4LCBweSk7XG4gICAgICAgIHRoaXMuZHVzdEdmeC5saW5lVG8ocHggLSBtLmxlbiwgcHkgKyA0KTtcbiAgICAgICAgdGhpcy5kdXN0R2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA0LiBCYW5rIFJ1biByZWQgc2NyZWVuIGZsYXNoIG92ZXJsYXlcbiAgICBpZiAodGhpcy5mbGFzaFJlZFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5kdXN0R2Z4LmZpbGxTdHlsZSgweGI5MzEyYSwgTWF0aC5taW4oMC4yOCwgdGhpcy5mbGFzaFJlZFRpbWVyICogMC4yMikpO1xuICAgICAgdGhpcy5kdXN0R2Z4LmZpbGxSZWN0KDAsIDAsIHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IERpc3BhdGNoRXZlbnQsIFByb2dyYW1Db25maWcsIFByb2dyYW1JZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgUFJPR1JBTVM6IFByb2dyYW1Db25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnY2NjJyxcbiAgICBhY3JvbnltOiAnQ0NDJyxcbiAgICBmdWxsTmFtZTogJ0NpdmlsaWFuIENvbnNlcnZhdGlvbiBDb3JwcycsXG4gICAgY2F0ZWdvcnk6ICdSRUxJRUYnLFxuICAgIHNob3J0Um9sZTogJ0pvYnMgJiBEdXN0IEJvd2wgZGVmZW5zZScsXG4gICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAnQ3JlYXRlZCBpbiBNYXJjaCAxOTMzLCB0aGUgQ0NDIGVtcGxveWVkIG92ZXIgMyBtaWxsaW9uIHlvdW5nIG1lbiB0byBwbGFudCAzIGJpbGxpb24gdHJlZXMsIGhhbHQgRHVzdCBCb3dsIHNvaWwgZXJvc2lvbiwgYW5kIGJ1aWxkIG5hdGlvbmFsIHBhcmtzLicsXG4gICAgbWVjaGFuaWNhbE5vdGU6XG4gICAgICAnTG93ZXJzIFVuZW1wbG95bWVudCBxdWlja2x5IGF0IGxvdyBkZWJ0IGNvc3QsIGNhbG1zIHJ1cmFsIHByb3Rlc3RzLCBhbmQgc2hpZWxkcyB0aGUgR3JlYXQgUGxhaW5zIGFnYWluc3QgRHVzdCBCb3dsIHN0b3Jtcy4nLFxuICAgIG1heExldmVsOiA0LFxuICB9LFxuICB7XG4gICAgaWQ6ICd3cGEnLFxuICAgIGFjcm9ueW06ICdXUEEnLFxuICAgIGZ1bGxOYW1lOiAnV29ya3MgUHJvZ3Jlc3MgQWRtaW5pc3RyYXRpb24nLFxuICAgIGNhdGVnb3J5OiAnUkVMSUVGJyxcbiAgICBzaG9ydFJvbGU6ICdNYXNzIGpvYnMgJiBwdWJsaWMgd29ya3MnLFxuICAgIGhpc3RvcmljYWxOb3RlOlxuICAgICAgJ0VzdGFibGlzaGVkIGluIDE5MzUsIHRoZSBXUEEgcHV0IDguNSBtaWxsaW9uIEFtZXJpY2FucyB0byB3b3JrIGJ1aWxkaW5nIGJyaWRnZXMsIHJvYWRzLCBzY2hvb2xzLCBhaXJwb3J0cywgYW5kIGljb25pYyBtb2Rlcm5pc3QgY2l2aWMgYXJ0LicsXG4gICAgbWVjaGFuaWNhbE5vdGU6XG4gICAgICAnRGVsaXZlcnMgdGhlIHN0cm9uZ2VzdCBpbW1lZGlhdGUgVW5lbXBsb3ltZW50IGRyb3AgYW5kIGVhc2VzIHVyYmFuIHByb3Rlc3RzLCBidXQgY2FycmllcyBhIGhpZ2hlciBmZWRlcmFsIGRlYnQgY29zdC4nLFxuICAgIG1heExldmVsOiA0LFxuICB9LFxuICB7XG4gICAgaWQ6ICd0dmEnLFxuICAgIGFjcm9ueW06ICdUVkEnLFxuICAgIGZ1bGxOYW1lOiAnVGVubmVzc2VlIFZhbGxleSBBdXRob3JpdHknLFxuICAgIGNhdGVnb3J5OiAnUkVDT1ZFUlknLFxuICAgIHNob3J0Um9sZTogJ0h5ZHJvIGRhbXMgJiBydXJhbCBwb3dlcicsXG4gICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAnQ2hhcnRlcmVkIGluIE1heSAxOTMzLCB0aGUgVFZBIGJ1aWx0IGh5ZHJvZWxlY3RyaWMgZGFtcyBhbmQgc3RlZWwgYnJpZGdlcyB0byB0YW1lIGZsb29kcyBhbmQgYnJpbmcgYWZmb3JkYWJsZSBlbGVjdHJpY2l0eSB0byBydXJhbCBmYXJtcy4nLFxuICAgIG1lY2hhbmljYWxOb3RlOlxuICAgICAgJ1JhcGlkbHkgaW5jcmVhc2VzIFJ1cmFsIEVsZWN0cmlmaWNhdGlvbiBhbmQgYnVpbGRzIGxhc3Rpbmcgc3RydWN0dXJhbCBqb2IgcmVjb3ZlcnkgZXZlcnkgcXVhcnRlciB0aGVyZWFmdGVyLicsXG4gICAgbWF4TGV2ZWw6IDQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ZkaWMnLFxuICAgIGFjcm9ueW06ICdGRElDJyxcbiAgICBmdWxsTmFtZTogJ0ZlZGVyYWwgRGVwb3NpdCBJbnN1cmFuY2UgQ29ycC4nLFxuICAgIGNhdGVnb3J5OiAnUkVGT1JNJyxcbiAgICBzaG9ydFJvbGU6ICdJbnN1cmVzIGRlcG9zaXRzOyBoYWx0cyBydW5zJyxcbiAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICdDcmVhdGVkIGJ5IHRoZSBHbGFzcy1TdGVhZ2FsbCBCYW5raW5nIEFjdCBvZiAxOTMzLCB0aGUgRkRJQyBndWFyYW50ZWVkIGNpdGl6ZW4gc2F2aW5ncyBkZXBvc2l0cywgZW5kaW5nIHRoZSBwYW5pYyBvZiBuYXRpb253aWRlIGJhbmsgcnVucy4nLFxuICAgIG1lY2hhbmljYWxOb3RlOlxuICAgICAgJ0Jvb3N0cyBhbmQgcHJvdGVjdHMgQmFuayBTdGFiaWxpdHkuIENSSVRJQ0FMOiBMZWF2aW5nIEZESUMgYXQgMCAob3IgdW5kZXJmdW5kZWQgd2hpbGUgYmFua3MgYXJlIGZyYWdpbGUpIHJpc2tzIGZyZXNoIEJhbmsgUnVucyB0aGF0IHdpcGUgb3V0IHJlY292ZXJ5IGdhaW5zIScsXG4gICAgbWF4TGV2ZWw6IDQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NzYScsXG4gICAgYWNyb255bTogJ1NTQScsXG4gICAgZnVsbE5hbWU6ICdTb2NpYWwgU2VjdXJpdHkgQWN0JyxcbiAgICBjYXRlZ29yeTogJ1JFRk9STScsXG4gICAgc2hvcnRSb2xlOiAnUGVuc2lvbnMgJiBDb3VydCBzdGFuZGluZycsXG4gICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAnU2lnbmVkIGluIEF1Z3VzdCAxOTM1LCBTb2NpYWwgU2VjdXJpdHkgY3JlYXRlZCBvbGQtYWdlIHBlbnNpb25zIGFuZCB1bmVtcGxveW1lbnQgaW5zdXJhbmNlLCBmb3JtaW5nIGEgcGVybWFuZW50IGVjb25vbWljIHNhZmV0eSBuZXQuJyxcbiAgICBtZWNoYW5pY2FsTm90ZTpcbiAgICAgICdTdHJlbmd0aGVucyBQb2xpdGljYWwgQ2FwaXRhbCwgY3VzaGlvbnMgU3VwcmVtZSBDb3VydCByZXZpZXdzLCBhbmQgc3RhYmlsaXplcyBwdWJsaWMgY29uZmlkZW5jZSBhZ2FpbnN0IHByb3Rlc3RzIGFuZCBtdW5pY2lwYWwgZGVmYXVsdHMuJyxcbiAgICBtYXhMZXZlbDogNCxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBQUk9HUkFNX01BUDogUmVjb3JkPFByb2dyYW1JZCwgUHJvZ3JhbUNvbmZpZz4gPSB7XG4gIGNjYzogUFJPR1JBTVNbMF0sXG4gIHdwYTogUFJPR1JBTVNbMV0sXG4gIHR2YTogUFJPR1JBTVNbMl0sXG4gIGZkaWM6IFBST0dSQU1TWzNdLFxuICBzc2E6IFBST0dSQU1TWzRdLFxufTtcblxuZXhwb3J0IGNvbnN0IFNDUklQVEVEX0VWRU5UUzogRGlzcGF0Y2hFdmVudFtdID0gW1xuICB7XG4gICAgaWQ6ICdjb3VydF9uaXJhJyxcbiAgICBzZWFsOiAnU1VQUkVNRSBDT1VSVCBDSEVDSycsXG4gICAgdG9uZTogJ2NvdXJ0JyxcbiAgICB0aXRsZTogJ0hpZ2ggQ291cnQgUmV2aWV3cyBSZWNvdmVyeSBDb2RlcycsXG4gICAgYm9keTogJ0luIGEgdGVuc2UgY29uc3RpdHV0aW9uYWwgcmV2aWV3LCB0aGUgU3VwcmVtZSBDb3VydCB3YXJucyB0aGF0IHN3ZWVwaW5nIGZlZGVyYWwgaW5kdXN0cmlhbCBjb2RlcyBleGNlZWQgQ29uZ3Jlc3NcdTIwMTlzIGludGVyc3RhdGUgY29tbWVyY2UgYXV0aG9yaXR5IHVubGVzcyBwYWlyZWQgd2l0aCBjYXJlZnVsIHN0YXR1dG9yeSByZWZvcm0uJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnUmVkcmFmdCBOYXJyb3dlciBTdGF0dXRlcycsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnUHJlc2VydmUgY29yZSBqb2JzIHByb2dyYW1zIHdpdGggdGlnaHRlciBsZWdhbCBsYW5ndWFnZS4gKCs4IFBvbGl0aWNhbCBDYXBpdGFsLCArNCUgRGVidCwgKzAuNiUgVW5lbXBsb3ltZW50KScsXG4gICAgICAgIGVmZmVjdHM6IHsgcG9saXRpY2FsQ2FwaXRhbDogOCwgcHVibGljRGVidDogNCwgdW5lbXBsb3ltZW50OiAwLjYgfSxcbiAgICAgICAgbmV3c2xpbmU6ICdDYWJpbmV0IHJlZHJhZnRzIHJlY292ZXJ5IHN0YXR1dGVzIHRvIHNhdGlzZnkgY29uc3RpdHV0aW9uYWwgcmV2aWV3LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1NoaWZ0IFdlaWdodCB0byBSZWZvcm0gJiBUVkEnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0FuY2hvciByZWNvdmVyeSBpbiBwdWJsaWMgaHlkcm9lbGVjdHJpYyBwb3dlciBhbmQgZGVwb3NpdCBpbnN1cmFuY2UuICgrNSBSdXJhbCBQb3dlciwgKzYgUG9saXRpY2FsIENhcGl0YWwsICszJSBEZWJ0KScsXG4gICAgICAgIGVmZmVjdHM6IHsgcnVyYWxQb3dlcjogNSwgcG9saXRpY2FsQ2FwaXRhbDogNiwgcHVibGljRGVidDogMyB9LFxuICAgICAgICBuZXdzbGluZTogJ0FkbWluaXN0cmF0aW9uIHBpdm90cyByZWNvdmVyeSBhdXRob3JpdHkgdG93YXJkIFRWQSBhbmQgYmFua2luZyByZWZvcm0uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnUHJlc3MgRW1lcmdlbmN5IEV4ZWN1dGl2ZSBNYW5kYXRlJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdIb2xkIHVuZW1wbG95bWVudCBkb3duIGltbWVkaWF0ZWx5LCBidXQgdHJpZ2dlciBmaWVyY2UganVkaWNpYWwgYmFja2xhc2guICgtMTYgUG9saXRpY2FsIENhcGl0YWwsIC0xLjAlIFVuZW1wbG95bWVudCknLFxuICAgICAgICBlZmZlY3RzOiB7IHBvbGl0aWNhbENhcGl0YWw6IC0xNiwgdW5lbXBsb3ltZW50OiAtMS4wIH0sXG4gICAgICAgIG5ld3NsaW5lOiAnRXhlY3V0aXZlIGNoYWxsZW5nZSBzcGFya3MgaGVhdGVkIFN1cHJlbWUgQ291cnQgY29uc3RpdHV0aW9uYWwgc3RhbmRvZmYhJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZHVzdF9ib3dsXzM0JyxcbiAgICBzZWFsOiAnRFVTVCBCT1dMIENSSVNJUycsXG4gICAgdG9uZTogJ2R1c3QnLFxuICAgIHRpdGxlOiAnQmxhY2sgQmxpenphcmQgU3dlZXBzIHRoZSBQbGFpbnMnLFxuICAgIGJvZHk6ICdUb3dlcmluZyB3YWxscyBvZiB0b3Bzb2lsIGRhcmtlbiBLYW5zYXMsIE9rbGFob21hLCBhbmQgdGhlIFRleGFzIFBhbmhhbmRsZS4gRmFybXMgYXJlIGZhaWxpbmcsIHJ1cmFsIGxpbmVzIGFyZSBkb3duZWQsIGFuZCBkaXNwbGFjZWQgZmFtaWxpZXMgYXJlIG1pZ3JhdGluZyB3ZXN0LicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ0RlcGxveSBDQ0MgU2hlbHRlcmJlbHQgJiBSZWxpZWYnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1J1c2ggY29uc2VydmF0aW9uIGNyZXdzIHRvIHBsYW50IHdpbmRicmVha3MgYW5kIGFpZCBwbGFpbnMgdG93bnMuICgrNSUgRGVidCwgLTAuNSUgVW5lbXBsb3ltZW50LCAtMyUgUnVyYWwgUG93ZXIpJyxcbiAgICAgICAgZWZmZWN0czogeyBwdWJsaWNEZWJ0OiA1LCB1bmVtcGxveW1lbnQ6IC0wLjUsIHJ1cmFsUG93ZXI6IC0zLCBwb2xpdGljYWxDYXBpdGFsOiA0IH0sXG4gICAgICAgIG5ld3NsaW5lOiAnQ0NDIHNoZWx0ZXJiZWx0IGNyZXdzIGJhdHRsZSBEdXN0IEJvd2wgZXJvc2lvbiBhY3Jvc3MgdGhlIEdyZWF0IFBsYWlucy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdQcmlvcml0aXplIFJ1cmFsIEdyaWQgUmVwYWlyJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdQcm90ZWN0IHJlZ2lvbmFsIHN1YnN0YXRpb25zIGFuZCB3YXRlciBwdW1wczsgZmFybXMgYWJzb3JiIGpvYiBsb3NzZXMuICgrNCUgUnVyYWwgUG93ZXIsICsxLjglIFVuZW1wbG95bWVudCwgKzMlIERlYnQpJyxcbiAgICAgICAgZWZmZWN0czogeyBydXJhbFBvd2VyOiA0LCB1bmVtcGxveW1lbnQ6IDEuOCwgcHVibGljRGVidDogMyB9LFxuICAgICAgICBuZXdzbGluZTogJ0VtZXJnZW5jeSBjcmV3cyBrZWVwIHBsYWlucyBwb3dlciBsaW5lcyBydW5uaW5nIHRocm91Z2ggdGhlIGR1c3Qgc3Rvcm1zLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0hvbGQgRmVkZXJhbCBMaW5lIChBdXN0ZXJpdHkpJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdBdm9pZCBuZXcgZGVidCwgbGVhdmluZyBwbGFpbnMgY291bnRpZXMgdG8gd2VhdGhlciB0aGUgc3Rvcm0gYWxvbmUuICgtMyUgRGVidCwgKzIuNiUgVW5lbXBsb3ltZW50LCAtMTAgUG9saXRpY2FsIENhcGl0YWwpJyxcbiAgICAgICAgZWZmZWN0czogeyBwdWJsaWNEZWJ0OiAtMywgdW5lbXBsb3ltZW50OiAyLjYsIHBvbGl0aWNhbENhcGl0YWw6IC0xMCB9LFxuICAgICAgICBuZXdzbGluZTogJ0R1c3QgQm93bCBkZXZhc3RhdGVzIHBsYWlucyBlbXBsb3ltZW50IGFtaWQgZmVkZXJhbCBidWRnZXQgcmVzdHJhaW50LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ211bmljaXBhbF9kZWZhdWx0JyxcbiAgICBzZWFsOiAnRklTQ0FMIEVNRVJHRU5DWScsXG4gICAgdG9uZTogJ2NyaXNpcycsXG4gICAgdGl0bGU6ICdJbmR1c3RyaWFsIENpdGllcyBGYWNlIEJvbmQgRGVmYXVsdCcsXG4gICAgYm9keTogJ1RheCByZXZlbnVlcyBoYXZlIGNvbGxhcHNlZCBpbiB0aHJlZSBtYWpvciBpbmR1c3RyaWFsIGNpdGllcy4gTWF5b3JzIHRlbGVncmFwaCBXYXNoaW5ndG9uIHdhcm5pbmcgdGhhdCBwb2xpY2UsIHNjaG9vbHMsIGFuZCBsb2NhbCByZWxpZWYgZnVuZHMgd2lsbCBydW4gZHJ5IGJ5IEZyaWRheS4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdFbWVyZ2VuY3kgRmVkZXJhbCBCcmlkZ2UgTG9hbnMnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0JhY2tzdG9wIG11bmljaXBhbCBib25kcyB0aHJvdWdoIHRoZSBUcmVhc3VyeS4gKCs4JSBEZWJ0LCArNiUgQmFuayBTdGFiaWxpdHksICs1IFBvbGl0aWNhbCBDYXBpdGFsKScsXG4gICAgICAgIGVmZmVjdHM6IHsgcHVibGljRGVidDogOCwgYmFua1N0YWJpbGl0eTogNiwgcG9saXRpY2FsQ2FwaXRhbDogNSB9LFxuICAgICAgICBuZXdzbGluZTogJ1RyZWFzdXJ5IGJyaWRnZSBsb2FucyBhdmVydCBtdW5pY2lwYWwgYm9uZCBkZWZhdWx0cyBhY3Jvc3MgaW5kdXN0cmlhbCBjaXRpZXMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnUmVxdWlyZSBCYWxhbmNlZC1CdWRnZXQgQ3V0cycsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnSW5zaXN0IGNpdGllcyB0cmltIHBheXJvbGxzIGJlZm9yZSByZWNlaXZpbmcgYWlkLiAoLTIlIERlYnQsICsyLjAlIFVuZW1wbG95bWVudCwgLTYlIEJhbmsgU3RhYmlsaXR5KScsXG4gICAgICAgIGVmZmVjdHM6IHsgcHVibGljRGVidDogLTIsIHVuZW1wbG95bWVudDogMi4wLCBiYW5rU3RhYmlsaXR5OiAtNiwgcG9saXRpY2FsQ2FwaXRhbDogLTYgfSxcbiAgICAgICAgbmV3c2xpbmU6ICdDaXR5IGF1c3Rlcml0eSBjdXRzIHN3ZWxsIGxvY2FsIGpvYmxlc3Mgcm9sbHMgYW5kIHJhdHRsZSByZWdpb25hbCBiYW5rcy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlY29ub21pY19wcm90ZXN0cycsXG4gICAgc2VhbDogJ0NJVklMIFVOUkVTVCcsXG4gICAgdG9uZTogJ2NyaXNpcycsXG4gICAgdGl0bGU6ICdOYXRpb253aWRlIFJlbGllZiBNYXJjaGVzJyxcbiAgICBib2R5OiAnSm9ibGVzcyB3b3JrZXJzIGFuZCB2ZXRlcmFucyByYWxseSBvdXRzaWRlIHN0YXRlIGNhcGl0b2xzIGRlbWFuZGluZyBmYXN0ZXIgcHVibGljLXdvcmtzIGhpcmluZyBhbmQgZ3VhcmFudGVlZCB3aW50ZXIgcmVsaWVmLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ0F1dGhvcml6ZSBSYXBpZCBXUEEgSGlyaW5nIFdhdmUnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ09wZW4gaW1tZWRpYXRlIG11bmljaXBhbCBicmlkZ2UgYW5kIHJvYWQgcHJvamVjdHMuICgtMS44JSBVbmVtcGxveW1lbnQsICs3JSBEZWJ0LCArNiBQb2xpdGljYWwgQ2FwaXRhbCknLFxuICAgICAgICBlZmZlY3RzOiB7IHVuZW1wbG95bWVudDogLTEuOCwgcHVibGljRGVidDogNywgcG9saXRpY2FsQ2FwaXRhbDogNiB9LFxuICAgICAgICBuZXdzbGluZTogJ0VtZXJnZW5jeSBXUEEgYnJpZGdlIGFuZCByb2FkIGNyZXdzIGFuc3dlciBuYXRpb253aWRlIHJlbGllZiBtYXJjaGVzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0FkZHJlc3MgTmF0aW9uIGJ5IFJhZGlvJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdBcHBlYWwgZm9yIHBhdGllbmNlIHdoaWxlIHN0ZWFkeSBzdHJ1Y3R1cmFsIHJlY292ZXJ5IGJ1aWxkcy4gKC02IFBvbGl0aWNhbCBDYXBpdGFsLCArMiUgQmFuayBTdGFiaWxpdHkpJyxcbiAgICAgICAgZWZmZWN0czogeyBwb2xpdGljYWxDYXBpdGFsOiAtNiwgYmFua1N0YWJpbGl0eTogMiB9LFxuICAgICAgICBuZXdzbGluZTogJ0ZpcmVzaWRlIHJhZGlvIGFkZHJlc3MgY2FsbXMgZGVwb3NpdG9ycywgdGhvdWdoIGpvYmxlc3MgbWFyY2hlcyBwZXJzaXN0LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvdXJ0X3R2YV9jaGFsbGVuZ2UnLFxuICAgIHNlYWw6ICdTVVBSRU1FIENPVVJUIENIRUNLJyxcbiAgICB0b25lOiAnY291cnQnLFxuICAgIHRpdGxlOiAnUHJpdmF0ZSBVdGlsaXRpZXMgQ2hhbGxlbmdlIFRWQSBEYW1zJyxcbiAgICBib2R5OiAnUG93ZXIgc3luZGljYXRlcyBzdWUgdG8gaGFsdCBmZWRlcmFsIGh5ZHJvZWxlY3RyaWMgc2FsZXMsIGFyZ3VpbmcgdGhlIFRlbm5lc3NlZSBWYWxsZXkgQXV0aG9yaXR5IHVuY29uc3RpdHV0aW9uYWxseSBjb21wZXRlcyB3aXRoIHByaXZhdGUgdXRpbGl0aWVzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ0RlZmVuZCBOYXZpZ2F0aW9uICYgRmxvb2QgTWFuZGF0ZScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnUHJlc2VudCBUVkEgZGFtcyBhcyBjb25zdGl0dXRpb25hbCByaXZlci1jb250cm9sIGluZnJhc3RydWN0dXJlLiAoKzglIFJ1cmFsIFBvd2VyLCArNCBQb2xpdGljYWwgQ2FwaXRhbCwgKzMlIERlYnQpJyxcbiAgICAgICAgZWZmZWN0czogeyBydXJhbFBvd2VyOiA4LCBwb2xpdGljYWxDYXBpdGFsOiA0LCBwdWJsaWNEZWJ0OiAzIH0sXG4gICAgICAgIHN0cnVjdHVyYWxCb251czogMC4yNSxcbiAgICAgICAgbmV3c2xpbmU6ICdDb3VydCB1cGhvbGRzIFRWQSBoeWRyb2VsZWN0cmljIGF1dGhvcml0eSB1bmRlciByaXZlciBuYXZpZ2F0aW9uIHBvd2VycyEnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdCcm9rZXIgR3JpZC1TaGFyaW5nIEFjY29yZCcsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU3BsaXQgd2hvbGVzYWxlIGRpc3RyaWJ1dGlvbiB3aXRoIHJlZ2lvbmFsIHBvd2VyIGZpcm1zLiAoKzUlIEJhbmsgU3RhYmlsaXR5LCArMyUgUnVyYWwgUG93ZXIsICs2IFBvbGl0aWNhbCBDYXBpdGFsKScsXG4gICAgICAgIGVmZmVjdHM6IHsgYmFua1N0YWJpbGl0eTogNSwgcnVyYWxQb3dlcjogMywgcG9saXRpY2FsQ2FwaXRhbDogNiB9LFxuICAgICAgICBuZXdzbGluZTogJ1V0aWxpdGllcyBzaWduIFRWQSBncmlkLXNoYXJpbmcgYWNjb3JkLCBsaWZ0aW5nIG1hcmtldHMgYW5kIHJ1cmFsIHBvd2VyLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2ZhY3Rpb25fc3BsaXQnLFxuICAgIHNlYWw6ICdDT05HUkVTU0lPTkFMIERJVklERScsXG4gICAgdG9uZTogJ2NyaXNpcycsXG4gICAgdGl0bGU6ICdGYWN0aW9ucyBDbGFzaCBPdmVyIERlZmljaXQgJiBSZWZvcm0nLFxuICAgIGJvZHk6ICdGaXNjYWwgY29uc2VydmF0aXZlcyBkZW1hbmQgYW4gaW1tZWRpYXRlIHNwZW5kaW5nIGZyZWV6ZSBhcyBwdWJsaWMgZGVidCByaXNlcywgd2hpbGUgcG9wdWxpc3QgbGF3bWFrZXJzIHB1c2ggZm9yIGJyb2FkZXIgb2xkLWFnZSBwZW5zaW9ucyBhbmQgcHVibGljIHdvcmtzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ1RyaW0gT3ZlcmhlYWQgJiBSZWFzc3VyZSBNYXJrZXRzJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdTaWduYWwgZmlzY2FsIGRpc2NpcGxpbmUgdG8gYm9uZGhvbGRlcnMuICgtNyUgRGVidCwgKzYlIEJhbmsgU3RhYmlsaXR5LCArMS4wJSBVbmVtcGxveW1lbnQsIC00IFBvbGl0aWNhbCBDYXBpdGFsKScsXG4gICAgICAgIGVmZmVjdHM6IHsgcHVibGljRGVidDogLTcsIGJhbmtTdGFiaWxpdHk6IDYsIHVuZW1wbG95bWVudDogMS4wLCBwb2xpdGljYWxDYXBpdGFsOiAtNCB9LFxuICAgICAgICBuZXdzbGluZTogJ0NhYmluZXQgdHJpbXMgb3ZlcmhlYWQsIHJlYXNzdXJpbmcgYm9uZCBtYXJrZXRzIGFuZCBsb3dlcmluZyBkZWZpY2l0LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0JhY2sgU29jaWFsIFNlY3VyaXR5IENvYWxpdGlvbicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnVW5pdGUgcmVmb3JtIGFsbGllcyBhcm91bmQgcGVybWFuZW50IHdvcmtlciBwcm90ZWN0aW9ucy4gKCsxMCBQb2xpdGljYWwgQ2FwaXRhbCwgKzUlIERlYnQsIC0wLjYlIFVuZW1wbG95bWVudCknLFxuICAgICAgICBlZmZlY3RzOiB7IHBvbGl0aWNhbENhcGl0YWw6IDEwLCBwdWJsaWNEZWJ0OiA1LCB1bmVtcGxveW1lbnQ6IC0wLjYgfSxcbiAgICAgICAgbmV3c2xpbmU6ICdCaXBhcnRpc2FuIGNvYWxpdGlvbiBhZHZhbmNlcyBTb2NpYWwgU2VjdXJpdHkgc2FmZWd1YXJkcyB0aHJvdWdoIENvbmdyZXNzLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3J1cmFsX2Nvb3Bfc3VyZ2UnLFxuICAgIHNlYWw6ICdJTkZSQVNUUlVDVFVSRSBCT09NJyxcbiAgICB0b25lOiAnb3Bwb3J0dW5pdHknLFxuICAgIHRpdGxlOiAnUnVyYWwgRWxlY3RyaWMgQ29vcGVyYXRpdmVzIE9yZ2FuaXplJyxcbiAgICBib2R5OiAnRmFybSBjb3VudGllcyBhY3Jvc3MgdGhlIE1pZHdlc3QgYW5kIFNvdXRoIGFyZSBmb3JtaW5nIGVsZWN0cmljIGNvb3BlcmF0aXZlcyByZWFkeSB0byBzdHJpbmcgZGlzdHJpYnV0aW9uIHdpcmVzIGZyb20gbmV3IGZlZGVyYWwgc3Vic3RhdGlvbnMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRnVuZCBDb29wZXJhdGl2ZSBMaW5lIExvYW5zJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdBY2NlbGVyYXRlIHJ1cmFsIGZhcm0gZWxlY3RyaWZpY2F0aW9uIGFuZCBzdGVlbCBweWxvbiBtYW51ZmFjdHVyaW5nLiAoKzExJSBSdXJhbCBQb3dlciwgLTAuOSUgVW5lbXBsb3ltZW50LCArNSUgRGVidCknLFxuICAgICAgICBlZmZlY3RzOiB7IHJ1cmFsUG93ZXI6IDExLCB1bmVtcGxveW1lbnQ6IC0wLjksIHB1YmxpY0RlYnQ6IDUgfSxcbiAgICAgICAgc3RydWN0dXJhbEJvbnVzOiAwLjIsXG4gICAgICAgIG5ld3NsaW5lOiAnUnVyYWwgZWxlY3RyaWMgY29vcGVyYXRpdmVzIGxpZ2h0IHVwIHRob3VzYW5kcyBvZiBmYXJtcyBhaGVhZCBvZiBzY2hlZHVsZSEnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdQaGFzZSBJbiBHcmFkdWFsbHknLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0tlZXAgVHJlYXN1cnkgb3V0bGF5cyBtb2Rlc3Qgd2hpbGUgc3RlYWR5IGdyaWQgd29yayBjb250aW51ZXMuICgrNSUgUnVyYWwgUG93ZXIsICsxJSBEZWJ0LCArNCBQb2xpdGljYWwgQ2FwaXRhbCknLFxuICAgICAgICBlZmZlY3RzOiB7IHJ1cmFsUG93ZXI6IDUsIHB1YmxpY0RlYnQ6IDEsIHBvbGl0aWNhbENhcGl0YWw6IDQgfSxcbiAgICAgICAgbmV3c2xpbmU6ICdQaGFzZWQgcnVyYWwgZ3JpZCBleHBhbnNpb24ga2VlcHMgZmVkZXJhbCBvdXRsYXlzIHRpZ2h0bHkgYmFsYW5jZWQuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IHsgU0NSSVBURURfRVZFTlRTIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB0eXBlIHtcbiAgQWxsb2NhdGlvbnMsXG4gIEJhbmtSdW5SaXNrLFxuICBEaXNwYXRjaEV2ZW50LFxuICBFY29ub215TWV0cmljcyxcbiAgR2FtZVN0YXRlLFxuICBNZXRyaWNEZWx0YXMsXG4gIFByb2dyYW1JZCxcbiAgUHJvamVjdGlvbixcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBNQVhfVFVSTlMgPSAxMjsgLy8gUTEgMTkzMyAtPiBRNCAxOTM2XG5leHBvcnQgY29uc3QgQlVER0VUX0NBUCA9IDEyO1xuXG5leHBvcnQgZnVuY3Rpb24gY2xhbXAodjogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIHYpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJvdW5kMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5yb3VuZCh2ICogMTApIC8gMTA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTcGVudEJ1ZGdldChhbGxvYzogQWxsb2NhdGlvbnMpOiBudW1iZXIge1xuICByZXR1cm4gYWxsb2MuY2NjICsgYWxsb2Mud3BhICsgYWxsb2MudHZhICsgYWxsb2MuZmRpYyArIGFsbG9jLnNzYTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxTdGF0ZShiZXN0U2NvcmUgPSAwKTogR2FtZVN0YXRlIHtcbiAgcmV0dXJuIHtcbiAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgdHVybjogMSxcbiAgICBtYXhUdXJuczogTUFYX1RVUk5TLFxuICAgIHllYXI6IDE5MzMsXG4gICAgcXVhcnRlcjogMSxcbiAgICBidWRnZXRDYXA6IEJVREdFVF9DQVAsXG4gICAgYWxsb2NhdGlvbnM6IHtcbiAgICAgIGNjYzogMixcbiAgICAgIHdwYTogMixcbiAgICAgIHR2YTogMixcbiAgICAgIGZkaWM6IDIsXG4gICAgICBzc2E6IDEsXG4gICAgfSxcbiAgICBtZXRyaWNzOiB7XG4gICAgICBiYW5rU3RhYmlsaXR5OiAzMixcbiAgICAgIHVuZW1wbG95bWVudDogMjUuMCxcbiAgICAgIHJ1cmFsUG93ZXI6IDEwLFxuICAgICAgcHVibGljRGVidDogMjIsXG4gICAgICBwb2xpdGljYWxDYXBpdGFsOiA2MCxcbiAgICB9LFxuICAgIHR2YU1vbWVudHVtOiAwLFxuICAgIGZkaWNOZWdsZWN0U3RyZWFrOiAwLFxuICAgIGR1c3RCb3dsQWN0aXZlOiBmYWxzZSxcbiAgICBiYW5rUnVuQWxlcnQ6IHRydWUsXG4gICAgY291cnRQcmVzc3VyZTogZmFsc2UsXG4gICAgYWN0aXZlRXZlbnQ6IG51bGwsXG4gICAgc2VlbkV2ZW50czogW10sXG4gICAgdGlja2VyOiAnTUFSQ0ggMTkzMzogVW5lbXBsb3ltZW50IHN0YW5kcyBhdCAyNS4wJSBhcyBiYW5rIHJ1bnMgZ3JpcCB0aGUgbmF0aW9uLiBEaWFsIGluIHRoZSAzIFJcdTIwMTlzIGFuZCBlbmFjdCBRMS4nLFxuICAgIHRpY2tlclRvbmU6ICdhbGVydCcsXG4gICAgc2NvcmU6IDAsXG4gICAgbGl2ZXM6IDMsXG4gICAgdmljdG9yeTogZmFsc2UsXG4gICAgZW5kVGl0bGU6ICcnLFxuICAgIGVuZFJlYXNvbjogJycsXG4gICAgZ3JhZGU6ICdDJyxcbiAgICBiZXN0U2NvcmUsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhc3Nlc3NCYW5rUnVuUmlzayhhbGxvYzogQWxsb2NhdGlvbnMsIG1ldHJpY3M6IEVjb25vbXlNZXRyaWNzKTogQmFua1J1blJpc2sge1xuICBpZiAoYWxsb2MuZmRpYyA9PT0gMCkge1xuICAgIHJldHVybiBtZXRyaWNzLmJhbmtTdGFiaWxpdHkgPCA3OCA/ICdDUklUSUNBTCcgOiAnRUxFVkFURUQnO1xuICB9XG4gIGlmIChhbGxvYy5mZGljID09PSAxICYmIG1ldHJpY3MuYmFua1N0YWJpbGl0eSA8IDYyKSB7XG4gICAgcmV0dXJuICdFTEVWQVRFRCc7XG4gIH1cbiAgcmV0dXJuICdTQUZFJztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVQcm9qZWN0aW9uKHN0YXRlOiBHYW1lU3RhdGUpOiBQcm9qZWN0aW9uIHtcbiAgY29uc3QgeyBjY2MsIHdwYSwgdHZhLCBmZGljLCBzc2EgfSA9IHN0YXRlLmFsbG9jYXRpb25zO1xuICBjb25zdCBtID0gc3RhdGUubWV0cmljcztcbiAgY29uc3Qgc3BlbnRCdWRnZXQgPSBnZXRTcGVudEJ1ZGdldChzdGF0ZS5hbGxvY2F0aW9ucyk7XG4gIGNvbnN0IGJhbmtSdW5SaXNrID0gYXNzZXNzQmFua1J1blJpc2soc3RhdGUuYWxsb2NhdGlvbnMsIG0pO1xuXG4gIC8vIDEuIEJhbmsgU3RhYmlsaXR5IGRlbHRhXG4gIGxldCBkQmFuayA9IGZkaWMgKiA4LjUgKyBzc2EgKiAxLjUgLSA1LjU7XG4gIGlmIChmZGljID09PSAwKSB7XG4gICAgLy8gU2tpcHBpbmcgRkRJQyBjYXVzZXMgbmF0dXJhbCBkZXBvc2l0b3IgZXJvc2lvbiBldmVuIGJlZm9yZSBhIGZ1bGwgcnVuXG4gICAgZEJhbmsgLT0gOTtcbiAgfVxuICBpZiAobS5wdWJsaWNEZWJ0ID4gNzgpIHtcbiAgICBkQmFuayAtPSAobS5wdWJsaWNEZWJ0IC0gNzgpICogMC4yNTtcbiAgfVxuXG4gIC8vIDIuIFVuZW1wbG95bWVudCBkZWx0YSAobmVnYXRpdmUgaXMgZ29vZCEpXG4gIGNvbnN0IHJlbGllZkRyb3AgPSBjY2MgKiAwLjg1ICsgd3BhICogMS4yNTtcbiAgY29uc3QgcmVjb3ZlcnlEcm9wID0gdHZhICogMC4zNSArIHN0YXRlLnR2YU1vbWVudHVtICogMC40NTtcbiAgY29uc3QgYmFzZWxpbmVEcmFnID0gbS5iYW5rU3RhYmlsaXR5IDwgNDUgPyAxLjQ1IDogbS5iYW5rU3RhYmlsaXR5IDwgNjUgPyAwLjc1IDogMC4zNTtcbiAgY29uc3QgZHVzdFBlbmFsdHkgPSBzdGF0ZS5kdXN0Qm93bEFjdGl2ZSA/IE1hdGgubWF4KDAsIDEuMyAtIGNjYyAqIDAuMzUpIDogMDtcbiAgbGV0IGRVbmVtcCA9IGJhc2VsaW5lRHJhZyArIGR1c3RQZW5hbHR5IC0gcmVsaWVmRHJvcCAtIHJlY292ZXJ5RHJvcDtcblxuICAvLyAzLiBSdXJhbCBFbGVjdHJpZmljYXRpb24gZGVsdGFcbiAgbGV0IGRQb3dlciA9IHR2YSAqIDQuNiArIHdwYSAqIDAuNiArIGNjYyAqIDAuNCAtIDAuNTtcbiAgaWYgKHN0YXRlLmR1c3RCb3dsQWN0aXZlICYmIGNjYyA8IDIpIHtcbiAgICBkUG93ZXIgLT0gMS41O1xuICB9XG5cbiAgLy8gNC4gUHVibGljIERlYnQgZGVsdGFcbiAgLy8gV1BBIGlzIHRoZSBoZWF2aWVzdCBzcGVuZGVyOyBUVkEgJiBDQ0MgbW9kZXJhdGU7IEZESUMvU1NBIGxvd2VyIG5ldCBkZWZpY2l0LlxuICBjb25zdCB3ZWlnaHRlZENvc3QgPSB3cGEgKiAyLjIgKyBjY2MgKiAxLjM1ICsgdHZhICogMS42ICsgZmRpYyAqIDAuOSArIHNzYSAqIDEuMTtcbiAgLy8gR3Jvd2luZyBlY29ub215IChsb3dlciB1bmVtcGxveW1lbnQgKyBoaWdoZXIgcnVyYWwgcG93ZXIpIGJvb3N0cyB0YXggcmV2ZW51ZSFcbiAgY29uc3QgdGF4UmV2ZW51ZU9mZnNldCA9ICgyNSAtIG0udW5lbXBsb3ltZW50KSAqIDAuMzIgKyBtLnJ1cmFsUG93ZXIgKiAwLjA0NSArIDMuMjtcbiAgY29uc3Qgb3ZlckJ1ZGdldFN1cmNoYXJnZSA9IHNwZW50QnVkZ2V0ID4gMTAgPyAoc3BlbnRCdWRnZXQgLSAxMCkgKiAxLjYgOiAwO1xuICBsZXQgZERlYnQgPSB3ZWlnaHRlZENvc3QgKyBvdmVyQnVkZ2V0U3VyY2hhcmdlIC0gdGF4UmV2ZW51ZU9mZnNldDtcblxuICAvLyA1LiBQb2xpdGljYWwgJiBTdXByZW1lIENvdXJ0IHN0YW5kaW5nIGRlbHRhXG4gIGxldCBkUG9sID0gc3NhICogMy4wICsgZmRpYyAqIDEuMCArIGNjYyAqIDAuOCAtIDQuMjtcbiAgaWYgKG0udW5lbXBsb3ltZW50ID4gMjAgJiYgY2NjICsgd3BhIDwgMykge1xuICAgIGRQb2wgLT0gNC41O1xuICB9XG4gIGlmIChtLnB1YmxpY0RlYnQgPiA3Mikge1xuICAgIGRQb2wgLT0gMy41O1xuICB9XG4gIGlmICh0dmEgPj0gMyAmJiBzc2EgPT09IDApIHtcbiAgICAvLyBBZ2dyZXNzaXZlIGV4cGFuc2lvbiB3aXRob3V0IHJlZm9ybSB0cmlnZ2VycyBTdXByZW1lIENvdXJ0IGZyaWN0aW9uXG4gICAgZFBvbCAtPSAzLjA7XG4gIH1cblxuICBjb25zdCBkZWx0YXM6IE1ldHJpY0RlbHRhcyA9IHtcbiAgICBiYW5rU3RhYmlsaXR5OiBNYXRoLnJvdW5kKGRCYW5rKSxcbiAgICB1bmVtcGxveW1lbnQ6IHJvdW5kMShkVW5lbXApLFxuICAgIHJ1cmFsUG93ZXI6IE1hdGgucm91bmQoZFBvd2VyKSxcbiAgICBwdWJsaWNEZWJ0OiBNYXRoLnJvdW5kKGREZWJ0KSxcbiAgICBwb2xpdGljYWxDYXBpdGFsOiBNYXRoLnJvdW5kKGRQb2wpLFxuICB9O1xuXG4gIGNvbnN0IG5leHQ6IEVjb25vbXlNZXRyaWNzID0ge1xuICAgIGJhbmtTdGFiaWxpdHk6IGNsYW1wKE1hdGgucm91bmQobS5iYW5rU3RhYmlsaXR5ICsgZGVsdGFzLmJhbmtTdGFiaWxpdHkpLCAwLCAxMDApLFxuICAgIHVuZW1wbG95bWVudDogY2xhbXAocm91bmQxKG0udW5lbXBsb3ltZW50ICsgZGVsdGFzLnVuZW1wbG95bWVudCksIDIuNSwgMzUuMCksXG4gICAgcnVyYWxQb3dlcjogY2xhbXAoTWF0aC5yb3VuZChtLnJ1cmFsUG93ZXIgKyBkZWx0YXMucnVyYWxQb3dlciksIDAsIDEwMCksXG4gICAgcHVibGljRGVidDogY2xhbXAoTWF0aC5yb3VuZChtLnB1YmxpY0RlYnQgKyBkZWx0YXMucHVibGljRGVidCksIDUsIDEwMCksXG4gICAgcG9saXRpY2FsQ2FwaXRhbDogY2xhbXAoTWF0aC5yb3VuZChtLnBvbGl0aWNhbENhcGl0YWwgKyBkZWx0YXMucG9saXRpY2FsQ2FwaXRhbCksIDAsIDEwMCksXG4gIH07XG5cbiAgcmV0dXJuIHsgZGVsdGFzLCBuZXh0LCBzcGVudEJ1ZGdldCwgYmFua1J1blJpc2sgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGN1bGF0ZVNjb3JlKHN0YXRlOiBHYW1lU3RhdGUpOiBudW1iZXIge1xuICBjb25zdCBtID0gc3RhdGUubWV0cmljcztcbiAgY29uc3QgdW5lbXBTY29yZSA9IE1hdGgubWF4KDAsICgyNSAtIG0udW5lbXBsb3ltZW50KSAqIDQ1KTtcbiAgY29uc3QgYmFua1Njb3JlID0gbS5iYW5rU3RhYmlsaXR5ICogNTtcbiAgY29uc3QgcG93ZXJTY29yZSA9IG0ucnVyYWxQb3dlciAqIDUuNTtcbiAgY29uc3QgZGVidEJvbnVzID0gTWF0aC5tYXgoMCwgKDkwIC0gbS5wdWJsaWNEZWJ0KSAqIDQpO1xuICBjb25zdCBwb2xCb251cyA9IG0ucG9saXRpY2FsQ2FwaXRhbCAqIDM7XG4gIGNvbnN0IHR1cm5Cb251cyA9IHN0YXRlLnR1cm4gKiAyNTtcbiAgcmV0dXJuIE1hdGgucm91bmQodW5lbXBTY29yZSArIGJhbmtTY29yZSArIHBvd2VyU2NvcmUgKyBkZWJ0Qm9udXMgKyBwb2xCb251cyArIHR1cm5Cb251cyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRQcm9ncmFtTGV2ZWwoc3RhdGU6IEdhbWVTdGF0ZSwgaWQ6IFByb2dyYW1JZCwgbGV2ZWw6IG51bWJlcik6IGJvb2xlYW4ge1xuICBjb25zdCBjbGFtcGVkID0gY2xhbXAoTWF0aC5yb3VuZChsZXZlbCksIDAsIDQpO1xuICBpZiAoc3RhdGUuYWxsb2NhdGlvbnNbaWRdID09PSBjbGFtcGVkKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IGN1cnJlbnRUb3RhbCA9IGdldFNwZW50QnVkZ2V0KHN0YXRlLmFsbG9jYXRpb25zKTtcbiAgY29uc3QgZGVsdGEgPSBjbGFtcGVkIC0gc3RhdGUuYWxsb2NhdGlvbnNbaWRdO1xuICBpZiAoY3VycmVudFRvdGFsICsgZGVsdGEgPiBzdGF0ZS5idWRnZXRDYXApIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgc3RhdGUuYWxsb2NhdGlvbnNbaWRdID0gY2xhbXBlZDtcbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQWR2YW5jZVJlc3VsdCB7XG4gIGJhbmtSdW5UcmlnZ2VyZWQ6IGJvb2xlYW47XG4gIGdyZWVuU25hcHM6IG51bWJlcjtcbiAgcG93ZXJTdXJnZWQ6IGJvb2xlYW47XG4gIGV2ZW50VHJpZ2dlcmVkOiBEaXNwYXRjaEV2ZW50IHwgbnVsbDtcbiAgZ2FtZUVuZGVkOiBib29sZWFuO1xufVxuXG5mdW5jdGlvbiBwaWNrTmV4dEV2ZW50KHN0YXRlOiBHYW1lU3RhdGUpOiBEaXNwYXRjaEV2ZW50IHwgbnVsbCB7XG4gIGNvbnN0IHVuc2VlbiA9IFNDUklQVEVEX0VWRU5UUy5maWx0ZXIoKGUpID0+ICFzdGF0ZS5zZWVuRXZlbnRzLmluY2x1ZGVzKGUuaWQpKTtcbiAgaWYgKHVuc2Vlbi5sZW5ndGggPT09IDApIHJldHVybiBudWxsO1xuXG4gIC8vIENvbnRleHR1YWwgcHJpb3JpdHkgdHJpZ2dlcnMgc28gaGlzdG9yaWNhbCBldmVudHMgbWF0Y2ggdGhlIHBsYXllcidzIHNpdHVhdGlvblxuICBpZiAoc3RhdGUudHVybiA9PT0gMyAmJiB1bnNlZW4uc29tZSgoZSkgPT4gZS5pZCA9PT0gJ2NvdXJ0X25pcmEnKSkge1xuICAgIHJldHVybiB1bnNlZW4uZmluZCgoZSkgPT4gZS5pZCA9PT0gJ2NvdXJ0X25pcmEnKSE7XG4gIH1cbiAgaWYgKHN0YXRlLnR1cm4gPT09IDUgJiYgdW5zZWVuLnNvbWUoKGUpID0+IGUuaWQgPT09ICdkdXN0X2Jvd2xfMzQnKSkge1xuICAgIHN0YXRlLmR1c3RCb3dsQWN0aXZlID0gdHJ1ZTtcbiAgICByZXR1cm4gdW5zZWVuLmZpbmQoKGUpID0+IGUuaWQgPT09ICdkdXN0X2Jvd2xfMzQnKSE7XG4gIH1cbiAgaWYgKHN0YXRlLm1ldHJpY3MudW5lbXBsb3ltZW50ID49IDE4LjUgJiYgc3RhdGUuYWxsb2NhdGlvbnMuY2NjICsgc3RhdGUuYWxsb2NhdGlvbnMud3BhIDw9IDMpIHtcbiAgICBjb25zdCBwcm90ID0gdW5zZWVuLmZpbmQoKGUpID0+IGUuaWQgPT09ICdlY29ub21pY19wcm90ZXN0cycpO1xuICAgIGlmIChwcm90KSByZXR1cm4gcHJvdDtcbiAgfVxuICBpZiAoc3RhdGUudHVybiA9PT0gNyAmJiB1bnNlZW4uc29tZSgoZSkgPT4gZS5pZCA9PT0gJ2NvdXJ0X3R2YV9jaGFsbGVuZ2UnKSkge1xuICAgIHJldHVybiB1bnNlZW4uZmluZCgoZSkgPT4gZS5pZCA9PT0gJ2NvdXJ0X3R2YV9jaGFsbGVuZ2UnKSE7XG4gIH1cbiAgaWYgKHN0YXRlLnR1cm4gPT09IDkgJiYgdW5zZWVuLnNvbWUoKGUpID0+IGUuaWQgPT09ICdtdW5pY2lwYWxfZGVmYXVsdCcpKSB7XG4gICAgcmV0dXJuIHVuc2Vlbi5maW5kKChlKSA9PiBlLmlkID09PSAnbXVuaWNpcGFsX2RlZmF1bHQnKSE7XG4gIH1cbiAgaWYgKHN0YXRlLnR1cm4gPT09IDEwICYmIHVuc2Vlbi5zb21lKChlKSA9PiBlLmlkID09PSAnZmFjdGlvbl9zcGxpdCcpKSB7XG4gICAgcmV0dXJuIHVuc2Vlbi5maW5kKChlKSA9PiBlLmlkID09PSAnZmFjdGlvbl9zcGxpdCcpITtcbiAgfVxuICBpZiAoc3RhdGUudHVybiA9PT0gMTEgJiYgdW5zZWVuLnNvbWUoKGUpID0+IGUuaWQgPT09ICdydXJhbF9jb29wX3N1cmdlJykpIHtcbiAgICByZXR1cm4gdW5zZWVuLmZpbmQoKGUpID0+IGUuaWQgPT09ICdydXJhbF9jb29wX3N1cmdlJykhO1xuICB9XG5cbiAgcmV0dXJuIG51bGw7XG59XG5cbmZ1bmN0aW9uIGV2YWx1YXRlRW5kU3RhdGUoc3RhdGU6IEdhbWVTdGF0ZSk6IGJvb2xlYW4ge1xuICBjb25zdCBtID0gc3RhdGUubWV0cmljcztcblxuICBpZiAobS5iYW5rU3RhYmlsaXR5IDw9IDApIHtcbiAgICBzdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHN0YXRlLnZpY3RvcnkgPSBmYWxzZTtcbiAgICBzdGF0ZS5ncmFkZSA9ICdGJztcbiAgICBzdGF0ZS5lbmRUaXRsZSA9ICdUT1RBTCBCQU5LSU5HIENPTExBUFNFJztcbiAgICBzdGF0ZS5lbmRSZWFzb24gPVxuICAgICAgJ1dpdGhvdXQgc3VzdGFpbmVkIEZESUMgZGVwb3NpdCBpbnN1cmFuY2UsIGNhc2NhZGluZyBiYW5rIHJ1bnMgZnJvemUgY3JlZGl0IG5hdGlvbndpZGUgYW5kIHdpcGVkIG91dCBmZWRlcmFsIHJlY292ZXJ5Lic7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBpZiAobS5wdWJsaWNEZWJ0ID49IDEwMCkge1xuICAgIHN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgc3RhdGUudmljdG9yeSA9IGZhbHNlO1xuICAgIHN0YXRlLmdyYWRlID0gJ0YnO1xuICAgIHN0YXRlLmVuZFRpdGxlID0gJ1RSRUFTVVJZIEZJU0NBTCBERUZBVUxUJztcbiAgICBzdGF0ZS5lbmRSZWFzb24gPVxuICAgICAgJ1J1bmF3YXkgZmVkZXJhbCBkZWZpY2l0cyBleGhhdXN0ZWQgVHJlYXN1cnkgY3JlZGl0IGJlZm9yZSBzdHJ1Y3R1cmFsIHJlY292ZXJ5IGNvdWxkIGdlbmVyYXRlIHN1ZmZpY2llbnQgdGF4IHJldmVudWUuJztcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGlmIChtLnBvbGl0aWNhbENhcGl0YWwgPD0gMCkge1xuICAgIHN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgc3RhdGUudmljdG9yeSA9IGZhbHNlO1xuICAgIHN0YXRlLmdyYWRlID0gJ0YnO1xuICAgIHN0YXRlLmVuZFRpdGxlID0gJ0NPTlNUSVRVVElPTkFMIEdSSURMT0NLJztcbiAgICBzdGF0ZS5lbmRSZWFzb24gPVxuICAgICAgJ1JlcGVhdGVkIFN1cHJlbWUgQ291cnQgY2xhc2hlcyBhbmQgZnJhY3R1cmVkIENvbmdyZXNzaW9uYWwgY29hbGl0aW9ucyBwYXJhbHl6ZWQgdGhlIE5ldyBEZWFsIGNhYmluZXQuJztcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGlmIChzdGF0ZS50dXJuID4gc3RhdGUubWF4VHVybnMpIHtcbiAgICBzdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIGNvbnN0IHVuZW1wR29hbCA9IG0udW5lbXBsb3ltZW50IDw9IDEyLjU7XG4gICAgY29uc3QgYmFua0dvYWwgPSBtLmJhbmtTdGFiaWxpdHkgPj0gNjA7XG4gICAgY29uc3QgcG93ZXJHb2FsID0gbS5ydXJhbFBvd2VyID49IDU1O1xuXG4gICAgaWYgKHVuZW1wR29hbCAmJiBiYW5rR29hbCkge1xuICAgICAgc3RhdGUudmljdG9yeSA9IHRydWU7XG4gICAgICBpZiAobS51bmVtcGxveW1lbnQgPD0gOS4wICYmIG0uYmFua1N0YWJpbGl0eSA+PSA4MCAmJiBtLnJ1cmFsUG93ZXIgPj0gNzAgJiYgbS5wdWJsaWNEZWJ0IDw9IDY1KSB7XG4gICAgICAgIHN0YXRlLmdyYWRlID0gJ1MnO1xuICAgICAgICBzdGF0ZS5lbmRUaXRsZSA9ICdISVNUT1JJQyBORVcgREVBTCBUUklVTVBIJztcbiAgICAgIH0gZWxzZSBpZiAobS51bmVtcGxveW1lbnQgPD0gMTAuNSAmJiBwb3dlckdvYWwgJiYgbS5wdWJsaWNEZWJ0IDw9IDc1KSB7XG4gICAgICAgIHN0YXRlLmdyYWRlID0gJ0EnO1xuICAgICAgICBzdGF0ZS5lbmRUaXRsZSA9ICdMQU5EU0xJREUgUkVDT1ZFUlkgTUFOREFURSc7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzdGF0ZS5ncmFkZSA9ICdCJztcbiAgICAgICAgc3RhdGUuZW5kVGl0bGUgPSAnUkVDT1ZFUlkgU0VDVVJFRCc7XG4gICAgICB9XG4gICAgICBzdGF0ZS5lbmRSZWFzb24gPSBgQnkgUTQgMTkzNiwgeW91IGN1dCB1bmVtcGxveW1lbnQgdG8gJHttLnVuZW1wbG95bWVudC50b0ZpeGVkKDEpfSUsIHN0YWJpbGl6ZWQgYmFua3MgYXQgJHttLmJhbmtTdGFiaWxpdHl9JSwgYW5kIGVsZWN0cmlmaWVkICR7bS5ydXJhbFBvd2VyfSUgb2YgcnVyYWwgQW1lcmljYS5gO1xuICAgIH0gZWxzZSB7XG4gICAgICBzdGF0ZS52aWN0b3J5ID0gZmFsc2U7XG4gICAgICBzdGF0ZS5ncmFkZSA9ICdDJztcbiAgICAgIHN0YXRlLmVuZFRpdGxlID0gJ1JFQ09WRVJZIFNUQUxMRUQnO1xuICAgICAgc3RhdGUuZW5kUmVhc29uID0gYFlvdSBzdXJ2aXZlZCB0byAxOTM2LCBidXQgbWlzc2VkIGtleSByZWNvdmVyeSB0YXJnZXRzIChVbmVtcGxveW1lbnQgJHttLnVuZW1wbG95bWVudC50b0ZpeGVkKDEpfSUgdnMgXHUyMjY0MTIuNSUgZ29hbDsgQmFuayBTdGFiaWxpdHkgJHttLmJhbmtTdGFiaWxpdHl9JSB2cyBcdTIyNjU2MCUgZ29hbCkuYDtcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICByZXR1cm4gZmFsc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZHZhbmNlUXVhcnRlcihzdGF0ZTogR2FtZVN0YXRlKTogQWR2YW5jZVJlc3VsdCB7XG4gIGNvbnN0IHByZXYgPSB7IC4uLnN0YXRlLm1ldHJpY3MgfTtcbiAgY29uc3QgcHJvaiA9IGNvbXB1dGVQcm9qZWN0aW9uKHN0YXRlKTtcblxuICBzdGF0ZS5tZXRyaWNzID0geyAuLi5wcm9qLm5leHQgfTtcblxuICAvLyBBY2N1bXVsYXRlIGxhc3RpbmcgVFZBIHN0cnVjdHVyYWwgbW9tZW50dW1cbiAgaWYgKHN0YXRlLmFsbG9jYXRpb25zLnR2YSA+PSAyKSB7XG4gICAgc3RhdGUudHZhTW9tZW50dW0gPSBjbGFtcChyb3VuZDEoc3RhdGUudHZhTW9tZW50dW0gKyBzdGF0ZS5hbGxvY2F0aW9ucy50dmEgKiAwLjI4KSwgMCwgNC4wKTtcbiAgfVxuXG4gIC8vIENoZWNrIEZESUMgQmFuayBSdW4gbWVjaGFuaWMhXG4gIGxldCBiYW5rUnVuVHJpZ2dlcmVkID0gZmFsc2U7XG4gIGlmIChzdGF0ZS5hbGxvY2F0aW9ucy5mZGljID09PSAwKSB7XG4gICAgc3RhdGUuZmRpY05lZ2xlY3RTdHJlYWsgKz0gMTtcbiAgICAvLyBTa2lwcGluZyBGRElDIHRyaWdnZXJzIGEgZnJlc2ggYmFuayBydW4gd2hlbiBiYW5rcyBhcmVuJ3Qgcm9jay1zb2xpZCAob3Igb24gMm5kIHNraXBwZWQgcXVhcnRlcilcbiAgICBpZiAoc3RhdGUubWV0cmljcy5iYW5rU3RhYmlsaXR5IDwgNzggfHwgc3RhdGUuZmRpY05lZ2xlY3RTdHJlYWsgPj0gMikge1xuICAgICAgYmFua1J1blRyaWdnZXJlZCA9IHRydWU7XG4gICAgfVxuICB9IGVsc2UgaWYgKHN0YXRlLmFsbG9jYXRpb25zLmZkaWMgPT09IDEgJiYgc3RhdGUubWV0cmljcy5iYW5rU3RhYmlsaXR5IDwgNTIpIHtcbiAgICBzdGF0ZS5mZGljTmVnbGVjdFN0cmVhayArPSAxO1xuICAgIGlmIChzdGF0ZS5mZGljTmVnbGVjdFN0cmVhayA+PSAyKSB7XG4gICAgICBiYW5rUnVuVHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgc3RhdGUuZmRpY05lZ2xlY3RTdHJlYWsgPSAwO1xuICB9XG5cbiAgaWYgKGJhbmtSdW5UcmlnZ2VyZWQpIHtcbiAgICAvLyBCYW5rIHJ1biB3aXBlcyBvdXQgcmVjb3ZlcnkgZ2FpbnMhXG4gICAgc3RhdGUubWV0cmljcy5iYW5rU3RhYmlsaXR5ID0gY2xhbXAoc3RhdGUubWV0cmljcy5iYW5rU3RhYmlsaXR5IC0gMjIsIDAsIDEwMCk7XG4gICAgc3RhdGUubWV0cmljcy51bmVtcGxveW1lbnQgPSBjbGFtcChyb3VuZDEoc3RhdGUubWV0cmljcy51bmVtcGxveW1lbnQgKyAzLjQpLCAyLjUsIDM1LjApO1xuICAgIHN0YXRlLm1ldHJpY3MucG9saXRpY2FsQ2FwaXRhbCA9IGNsYW1wKHN0YXRlLm1ldHJpY3MucG9saXRpY2FsQ2FwaXRhbCAtIDgsIDAsIDEwMCk7XG4gICAgc3RhdGUudHZhTW9tZW50dW0gPSBNYXRoLm1heCgwLCByb3VuZDEoc3RhdGUudHZhTW9tZW50dW0gLSAwLjYpKTtcbiAgICBzdGF0ZS5iYW5rUnVuQWxlcnQgPSB0cnVlO1xuICAgIHN0YXRlLnRpY2tlciA9XG4gICAgICAnQkFOSyBSVU4gUEFOSUMhIFVuaW5zdXJlZCBkZXBvc2l0b3JzIGVtcHRpZWQgcmVnaW9uYWwgdmF1bHRzIFx1MjAxNCBCYW5rIFN0YWJpbGl0eSAtMjIlLCBVbmVtcGxveW1lbnQgKzMuNCUhJztcbiAgICBzdGF0ZS50aWNrZXJUb25lID0gJ2FsZXJ0JztcbiAgfSBlbHNlIHtcbiAgICBzdGF0ZS5iYW5rUnVuQWxlcnQgPSBzdGF0ZS5tZXRyaWNzLmJhbmtTdGFiaWxpdHkgPCA0NTtcbiAgfVxuXG4gIC8vIENsZWFyIER1c3QgQm93bCBhdXRvbWF0aWNhbGx5IGFmdGVyIDIgcXVhcnRlcnMgaWYgQ0NDIGlzIGZ1bmRlZFxuICBpZiAoc3RhdGUuZHVzdEJvd2xBY3RpdmUgJiYgc3RhdGUuYWxsb2NhdGlvbnMuY2NjID49IDIgJiYgc3RhdGUudHVybiA+PSA3KSB7XG4gICAgc3RhdGUuZHVzdEJvd2xBY3RpdmUgPSBmYWxzZTtcbiAgfVxuXG4gIC8vIENvdW50IGhvdyBtYW55IGdhdWdlcyBuZXdseSBzbmFwcGVkIGludG8gdGhlIGdyZWVuIHpvbmUhXG4gIGxldCBncmVlblNuYXBzID0gMDtcbiAgaWYgKHByZXYuYmFua1N0YWJpbGl0eSA8IDY1ICYmIHN0YXRlLm1ldHJpY3MuYmFua1N0YWJpbGl0eSA+PSA2NSkgZ3JlZW5TbmFwcysrO1xuICBpZiAocHJldi51bmVtcGxveW1lbnQgPiAxMiAmJiBzdGF0ZS5tZXRyaWNzLnVuZW1wbG95bWVudCA8PSAxMikgZ3JlZW5TbmFwcysrO1xuICBpZiAocHJldi5ydXJhbFBvd2VyIDwgNjAgJiYgc3RhdGUubWV0cmljcy5ydXJhbFBvd2VyID49IDYwKSBncmVlblNuYXBzKys7XG5cbiAgY29uc3QgcG93ZXJTdXJnZWQgPSBzdGF0ZS5tZXRyaWNzLnJ1cmFsUG93ZXIgLSBwcmV2LnJ1cmFsUG93ZXIgPj0gODtcblxuICAvLyBBZHZhbmNlIGNhbGVuZGFyXG4gIHN0YXRlLnR1cm4gKz0gMTtcbiAgaWYgKHN0YXRlLnR1cm4gPD0gc3RhdGUubWF4VHVybnMpIHtcbiAgICBzdGF0ZS55ZWFyID0gMTkzMyArIE1hdGguZmxvb3IoKHN0YXRlLnR1cm4gLSAxKSAvIDQpO1xuICAgIHN0YXRlLnF1YXJ0ZXIgPSAoKHN0YXRlLnR1cm4gLSAxKSAlIDQpICsgMTtcbiAgfVxuXG4gIC8vIFVwZGF0ZSBsaXZlcyBpbmRpY2F0b3IgKHZpc3VhbCBzdGFiaWxpdHkgaGVhcnRzL3NoaWVsZHMgZm9yIHdpbmRvdy5nYW1lIGNvbXBhdGliaWxpdHkpXG4gIHN0YXRlLmxpdmVzID1cbiAgICAoc3RhdGUubWV0cmljcy5iYW5rU3RhYmlsaXR5ID4gMjAgPyAxIDogMCkgK1xuICAgIChzdGF0ZS5tZXRyaWNzLnB1YmxpY0RlYnQgPCA4NSA/IDEgOiAwKSArXG4gICAgKHN0YXRlLm1ldHJpY3MucG9saXRpY2FsQ2FwaXRhbCA+IDIwID8gMSA6IDApO1xuXG4gIHN0YXRlLnNjb3JlID0gY2FsY3VsYXRlU2NvcmUoc3RhdGUpO1xuICBpZiAoc3RhdGUuc2NvcmUgPiBzdGF0ZS5iZXN0U2NvcmUpIHtcbiAgICBzdGF0ZS5iZXN0U2NvcmUgPSBzdGF0ZS5zY29yZTtcbiAgfVxuXG4gIC8vIERlZmF1bHQgdGlja2VyIGlmIG5vIGJhbmsgcnVuIGhhcHBlbmVkXG4gIGlmICghYmFua1J1blRyaWdnZXJlZCkge1xuICAgIGlmIChncmVlblNuYXBzID4gMCkge1xuICAgICAgc3RhdGUudGlja2VyID0gYFEke3N0YXRlLnF1YXJ0ZXJ9ICR7c3RhdGUueWVhcn06IEZlZGVyYWwgaW5kaWNhdG9yIHNuYXBwZWQgaW50byB0aGUgR1JFRU4gWk9ORSEgS2VlcCBtb21lbnR1bSBzdGVhZHkuYDtcbiAgICAgIHN0YXRlLnRpY2tlclRvbmUgPSAnZ29vZCc7XG4gICAgfSBlbHNlIGlmIChwb3dlclN1cmdlZCkge1xuICAgICAgc3RhdGUudGlja2VyID0gYFEke3N0YXRlLnF1YXJ0ZXJ9ICR7c3RhdGUueWVhcn06IFRWQSBoeWRyb2VsZWN0cmljIHR1cmJpbmVzIGVuZXJnaXplZCBuZXcgcnVyYWwgY29ycmlkb3JzICgrJHtzdGF0ZS5tZXRyaWNzLnJ1cmFsUG93ZXIgLSBwcmV2LnJ1cmFsUG93ZXJ9JSBQb3dlcikuYDtcbiAgICAgIHN0YXRlLnRpY2tlclRvbmUgPSAnZ29vZCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHVEaWZmID0gcm91bmQxKHN0YXRlLm1ldHJpY3MudW5lbXBsb3ltZW50IC0gcHJldi51bmVtcGxveW1lbnQpO1xuICAgICAgY29uc3QgdVN0ciA9IHVEaWZmIDw9IDAgPyBgVW5lbXBsb3ltZW50IGZlbGwgdG8gJHtzdGF0ZS5tZXRyaWNzLnVuZW1wbG95bWVudC50b0ZpeGVkKDEpfSVgIDogYFVuZW1wbG95bWVudCByb3NlIHRvICR7c3RhdGUubWV0cmljcy51bmVtcGxveW1lbnQudG9GaXhlZCgxKX0lYDtcbiAgICAgIHN0YXRlLnRpY2tlciA9IGBRJHtzdGF0ZS5xdWFydGVyfSAke3N0YXRlLnllYXJ9OiAke3VTdHJ9IFx1MjAyMiBCYW5rcyAke3N0YXRlLm1ldHJpY3MuYmFua1N0YWJpbGl0eX0lIFx1MjAyMiBSdXJhbCBQb3dlciAke3N0YXRlLm1ldHJpY3MucnVyYWxQb3dlcn0lLmA7XG4gICAgICBzdGF0ZS50aWNrZXJUb25lID0gdURpZmYgPD0gMCA/ICduZXV0cmFsJyA6ICdhbGVydCc7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgZ2FtZUVuZGVkID0gZXZhbHVhdGVFbmRTdGF0ZShzdGF0ZSk7XG4gIGxldCBldmVudFRyaWdnZXJlZDogRGlzcGF0Y2hFdmVudCB8IG51bGwgPSBudWxsO1xuICBpZiAoIWdhbWVFbmRlZCkge1xuICAgIGV2ZW50VHJpZ2dlcmVkID0gcGlja05leHRFdmVudChzdGF0ZSk7XG4gICAgaWYgKGV2ZW50VHJpZ2dlcmVkKSB7XG4gICAgICBzdGF0ZS5hY3RpdmVFdmVudCA9IGV2ZW50VHJpZ2dlcmVkO1xuICAgICAgc3RhdGUuc2VlbkV2ZW50cy5wdXNoKGV2ZW50VHJpZ2dlcmVkLmlkKTtcbiAgICAgIHN0YXRlLmNvdXJ0UHJlc3N1cmUgPSBldmVudFRyaWdnZXJlZC50b25lID09PSAnY291cnQnO1xuICAgIH0gZWxzZSB7XG4gICAgICBzdGF0ZS5jb3VydFByZXNzdXJlID0gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBiYW5rUnVuVHJpZ2dlcmVkLFxuICAgIGdyZWVuU25hcHMsXG4gICAgcG93ZXJTdXJnZWQsXG4gICAgZXZlbnRUcmlnZ2VyZWQsXG4gICAgZ2FtZUVuZGVkLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVzb2x2ZUV2ZW50Q2hvaWNlKHN0YXRlOiBHYW1lU3RhdGUsIGNob2ljZUluZGV4OiBudW1iZXIpOiBib29sZWFuIHtcbiAgY29uc3QgZXYgPSBzdGF0ZS5hY3RpdmVFdmVudDtcbiAgaWYgKCFldikgcmV0dXJuIGZhbHNlO1xuICBjb25zdCBjaG9pY2UgPSBldi5jaG9pY2VzW2Nob2ljZUluZGV4XTtcbiAgaWYgKCFjaG9pY2UpIHJldHVybiBmYWxzZTtcblxuICBjb25zdCBlZiA9IGNob2ljZS5lZmZlY3RzO1xuICBpZiAoZWYuYmFua1N0YWJpbGl0eSkgc3RhdGUubWV0cmljcy5iYW5rU3RhYmlsaXR5ID0gY2xhbXAoTWF0aC5yb3VuZChzdGF0ZS5tZXRyaWNzLmJhbmtTdGFiaWxpdHkgKyBlZi5iYW5rU3RhYmlsaXR5KSwgMCwgMTAwKTtcbiAgaWYgKGVmLnVuZW1wbG95bWVudCkgc3RhdGUubWV0cmljcy51bmVtcGxveW1lbnQgPSBjbGFtcChyb3VuZDEoc3RhdGUubWV0cmljcy51bmVtcGxveW1lbnQgKyBlZi51bmVtcGxveW1lbnQpLCAyLjUsIDM1LjApO1xuICBpZiAoZWYucnVyYWxQb3dlcikgc3RhdGUubWV0cmljcy5ydXJhbFBvd2VyID0gY2xhbXAoTWF0aC5yb3VuZChzdGF0ZS5tZXRyaWNzLnJ1cmFsUG93ZXIgKyBlZi5ydXJhbFBvd2VyKSwgMCwgMTAwKTtcbiAgaWYgKGVmLnB1YmxpY0RlYnQpIHN0YXRlLm1ldHJpY3MucHVibGljRGVidCA9IGNsYW1wKE1hdGgucm91bmQoc3RhdGUubWV0cmljcy5wdWJsaWNEZWJ0ICsgZWYucHVibGljRGVidCksIDUsIDEwMCk7XG4gIGlmIChlZi5wb2xpdGljYWxDYXBpdGFsKSBzdGF0ZS5tZXRyaWNzLnBvbGl0aWNhbENhcGl0YWwgPSBjbGFtcChNYXRoLnJvdW5kKHN0YXRlLm1ldHJpY3MucG9saXRpY2FsQ2FwaXRhbCArIGVmLnBvbGl0aWNhbENhcGl0YWwpLCAwLCAxMDApO1xuICBpZiAoY2hvaWNlLnN0cnVjdHVyYWxCb251cykge1xuICAgIHN0YXRlLnR2YU1vbWVudHVtID0gY2xhbXAocm91bmQxKHN0YXRlLnR2YU1vbWVudHVtICsgY2hvaWNlLnN0cnVjdHVyYWxCb251cyksIDAsIDQuMCk7XG4gIH1cblxuICBzdGF0ZS50aWNrZXIgPSBjaG9pY2UubmV3c2xpbmU7XG4gIHN0YXRlLnRpY2tlclRvbmUgPSAoZWYucG9saXRpY2FsQ2FwaXRhbCA/PyAwKSA8IC04IHx8IChlZi51bmVtcGxveW1lbnQgPz8gMCkgPiAxLjUgPyAnYWxlcnQnIDogJ2dvb2QnO1xuICBzdGF0ZS5hY3RpdmVFdmVudCA9IG51bGw7XG4gIHN0YXRlLmNvdXJ0UHJlc3N1cmUgPSBmYWxzZTtcbiAgc3RhdGUuYmFua1J1bkFsZXJ0ID0gc3RhdGUubWV0cmljcy5iYW5rU3RhYmlsaXR5IDwgNDU7XG4gIHN0YXRlLnNjb3JlID0gY2FsY3VsYXRlU2NvcmUoc3RhdGUpO1xuICBpZiAoc3RhdGUuc2NvcmUgPiBzdGF0ZS5iZXN0U2NvcmUpIHtcbiAgICBzdGF0ZS5iZXN0U2NvcmUgPSBzdGF0ZS5zY29yZTtcbiAgfVxuXG4gIGV2YWx1YXRlRW5kU3RhdGUoc3RhdGUpO1xuICByZXR1cm4gdHJ1ZTtcbn1cbiIsICJpbXBvcnQgeyBQUk9HUkFNX01BUCwgUFJPR1JBTVMgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgY29tcHV0ZVByb2plY3Rpb24sIGdldFNwZW50QnVkZ2V0IH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgR2FtZVN0YXRlLCBQcm9ncmFtSWQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBVSUNhbGxiYWNrcyB7XG4gIG9uU3RhcnRHYW1lOiAoKSA9PiB2b2lkO1xuICBvblJlc3RhcnRHYW1lOiAoKSA9PiB2b2lkO1xuICBvblNldEFsbG9jYXRpb246IChpZDogUHJvZ3JhbUlkLCBsZXZlbDogbnVtYmVyKSA9PiB2b2lkO1xuICBvbkVuYWN0UXVhcnRlcjogKCkgPT4gdm9pZDtcbiAgb25SZXNvbHZlRXZlbnQ6IChjaG9pY2VJbmRleDogbnVtYmVyKSA9PiB2b2lkO1xuICBvblRvZ2dsZU11dGU6ICgpID0+IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBHYXVnZURlZiB7XG4gIGlkOiAnYmFuaycgfCAndW5lbXAnIHwgJ3Bvd2VyJyB8ICdkZWJ0JztcbiAgbGFiZWw6IHN0cmluZztcbiAgLyoqIEFyYyBTVkcgc2VnbWVudHMgKHJlZCwgZ29sZCwgZ3JlZW4pIGxlZnQtdG8tcmlnaHQgZnJvbSAtOTBkZWcgdG8gKzkwZGVnICovXG4gIGFyY09yZGVyOiAnbG93QmFkJyB8ICdoaWdoQmFkJztcbn1cblxuY29uc3QgR0FVR0VTOiBHYXVnZURlZltdID0gW1xuICB7IGlkOiAnYmFuaycsIGxhYmVsOiAnQkFOSyBTVEFCSUxJVFknLCBhcmNPcmRlcjogJ2xvd0JhZCcgfSxcbiAgeyBpZDogJ3VuZW1wJywgbGFiZWw6ICdVTkVNUExPWU1FTlQnLCBhcmNPcmRlcjogJ2hpZ2hCYWQnIH0sXG4gIHsgaWQ6ICdwb3dlcicsIGxhYmVsOiAnUlVSQUwgUE9XRVInLCBhcmNPcmRlcjogJ2xvd0JhZCcgfSxcbiAgeyBpZDogJ2RlYnQnLCBsYWJlbDogJ1BVQkxJQyBERUJUJywgYXJjT3JkZXI6ICdoaWdoQmFkJyB9LFxuXTtcblxuZnVuY3Rpb24gYnVpbGRHYXVnZVN2ZyhhcmNPcmRlcjogJ2xvd0JhZCcgfCAnaGlnaEJhZCcsIGlkOiBzdHJpbmcpOiBzdHJpbmcge1xuICAvLyBTZW1pY2lyY2xlIGNlbnRlciAoNjAsIDU2KSwgcmFkaXVzIDQ0LCBmcm9tICgtOTBkZWcgLT4geD0xNix5PTU2KSB0byAoKzkwZGVnIC0+IHg9MTA0LHk9NTYpXG4gIC8vIFNwbGl0IGludG8gMyBjb2xvcmVkIHpvbmVzOiBsZWZ0IDM1JSwgbWlkZGxlIDMwJSwgcmlnaHQgMzUlXG4gIC8vIEFuZ2xlcyBpbiBtYXRoIHJhZGlhbnMgZnJvbSBsZWZ0IChQSSkgdG8gcmlnaHQgKDApOlxuICAvLyBQMCA9ICgxNiwgNTYpIFsxODAgZGVnXVxuICAvLyBQMSA9IDE4MCAtIDYzID0gMTE3IGRlZyAtPiB4ID0gNjAgKyA0NCpjb3MoMTE3KSA9IDQwLjAsIHkgPSA1NiAtIDQ0KnNpbigxMTcpID0gMTYuOFxuICAvLyBQMiA9IDE4MCAtIDExNyA9IDYzIGRlZyAtPiB4ID0gNjAgKyA0NCpjb3MoNjMpID0gODAuMCwgeSA9IDU2IC0gNDQqc2luKDYzKSA9IDE2LjhcbiAgLy8gUDMgPSAoMTA0LCA1NikgWzAgZGVnXVxuICBjb25zdCBjTGVmdCA9IGFyY09yZGVyID09PSAnbG93QmFkJyA/ICcjQjkzMTJBJyA6ICcjMkU2QjRGJztcbiAgY29uc3QgY01pZCA9ICcjRDRBMTNBJztcbiAgY29uc3QgY1JpZ2h0ID0gYXJjT3JkZXIgPT09ICdsb3dCYWQnID8gJyMyRTZCNEYnIDogJyNCOTMxMkEnO1xuXG4gIHJldHVybiBgXG4gICAgPHN2ZyBjbGFzcz1cImdhdWdlLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMTIwIDY0XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG4gICAgICA8cGF0aCBkPVwiTSAxNiA1NiBBIDQ0IDQ0IDAgMCAxIDQwIDE2LjhcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiR7Y0xlZnR9XCIgc3Ryb2tlLXdpZHRoPVwiOVwiIC8+XG4gICAgICA8cGF0aCBkPVwiTSA0MCAxNi44IEEgNDQgNDQgMCAwIDEgODAgMTYuOFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiJHtjTWlkfVwiIHN0cm9rZS13aWR0aD1cIjlcIiAvPlxuICAgICAgPHBhdGggZD1cIk0gODAgMTYuOCBBIDQ0IDQ0IDAgMCAxIDEwNCA1NlwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiJHtjUmlnaHR9XCIgc3Ryb2tlLXdpZHRoPVwiOVwiIC8+XG4gICAgICA8cGF0aCBkPVwiTSAxNiA1NiBBIDQ0IDQ0IDAgMCAxIDEwNCA1NlwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzE0MjIzM1wiIHN0cm9rZS13aWR0aD1cIjEuNVwiIC8+XG4gICAgICA8bGluZSB4MT1cIjYwXCIgeTE9XCIxMlwiIHgyPVwiNjBcIiB5Mj1cIjE4XCIgc3Ryb2tlPVwiIzE0MjIzM1wiIHN0cm9rZS13aWR0aD1cIjJcIiAvPlxuICAgICAgPGxpbmUgeDE9XCIyNVwiIHkxPVwiMzZcIiB4Mj1cIjMwXCIgeTI9XCIzOVwiIHN0cm9rZT1cIiMxNDIyMzNcIiBzdHJva2Utd2lkdGg9XCIxLjVcIiAvPlxuICAgICAgPGxpbmUgeDE9XCI5NVwiIHkxPVwiMzZcIiB4Mj1cIjkwXCIgeTI9XCIzOVwiIHN0cm9rZT1cIiMxNDIyMzNcIiBzdHJva2Utd2lkdGg9XCIxLjVcIiAvPlxuICAgICAgPGcgY2xhc3M9XCJnYXVnZS1uZWVkbGVcIiBpZD1cIm5lZWRsZS0ke2lkfVwiIHN0eWxlPVwidHJhbnNmb3JtOiByb3RhdGUoMGRlZyk7XCI+XG4gICAgICAgIDxwb2x5Z29uIHBvaW50cz1cIjU3LjgsNTYgNjIuMiw1NiA2MCwxNVwiIGZpbGw9XCIjMTQyMjMzXCIgLz5cbiAgICAgICAgPGNpcmNsZSBjeD1cIjYwXCIgY3k9XCI1NlwiIHI9XCI1LjVcIiBmaWxsPVwiI0Q0QTEzQVwiIHN0cm9rZT1cIiMxNDIyMzNcIiBzdHJva2Utd2lkdGg9XCIyXCIgLz5cbiAgICAgIDwvZz5cbiAgICA8L3N2Zz5cbiAgYDtcbn1cblxuZXhwb3J0IGNsYXNzIEJvYXJkVUkge1xuICBwcml2YXRlIHJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNiOiBVSUNhbGxiYWNrcztcbiAgcHJpdmF0ZSBvcGVuRG9zc2llcklkOiBQcm9ncmFtSWQgfCAnZ3VpZGUnIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgaXNNdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGlzVG91Y2ggPSBmYWxzZTtcblxuICBjb25zdHJ1Y3Rvcihyb290OiBIVE1MRWxlbWVudCwgY2I6IFVJQ2FsbGJhY2tzLCBpbml0aWFsTXV0ZWQ6IGJvb2xlYW4pIHtcbiAgICB0aGlzLnJvb3QgPSByb290O1xuICAgIHRoaXMuY2IgPSBjYjtcbiAgICB0aGlzLmlzTXV0ZWQgPSBpbml0aWFsTXV0ZWQ7XG4gICAgdGhpcy5pc1RvdWNoID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzID8/IGZhbHNlO1xuICAgIHRoaXMubW91bnRTa2VsZXRvbigpO1xuICB9XG5cbiAgcHJpdmF0ZSBtb3VudFNrZWxldG9uKCk6IHZvaWQge1xuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8aGVhZGVyIGlkPVwidG9wLWJhclwiIGNsYXNzPVwiaW50ZXJhY3RpdmUgaGlkZGVuXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJicmFuZC1jbHVzdGVyXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInF1YXJ0ZXItYmFkZ2VcIiBpZD1cInVpLXF1YXJ0ZXJcIj5RMSAxOTMzPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRlcm0tc3ViXCIgaWQ9XCJ1aS10dXJuLXN1YlwiPlRVUk4gMSAvIDEyPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdHVzLXN0cmlwXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBpbGwtbWV0ZXJcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicGlsbC1sYWJlbFwiPkNPVVJUICZhbXA7IFRSVVNUPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gaWQ9XCJ1aS1wb2wtdmFsXCI+NjAlPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmZGljLWJhZGdlIGRhbmdlclwiIGlkPVwidWktZmRpYy1iYWRnZVwiPkZESUMgUklTSzogSElHSDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImhlYWRlci1hY3Rpb25zXCI+XG4gICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJpY29uLWJ0blwiIGlkPVwiYnRuLWd1aWRlXCIgdGl0bGU9XCJDYWJpbmV0IEJyaWVmaW5nXCI+QlJJRUY8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImljb24tYnRuXCIgaWQ9XCJidG4tbXV0ZVwiIHRpdGxlPVwiVG9nZ2xlIFNvdW5kXCI+JHt0aGlzLmlzTXV0ZWQgPyAnU09VTkQ6IE9GRicgOiAnU09VTkQ6IE9OJ308L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2hlYWRlcj5cblxuICAgICAgPGRpdiBpZD1cIm1pZGRsZS1zdGFnZVwiIGNsYXNzPVwiaGlkZGVuXCI+XG4gICAgICAgIDxkaXYgaWQ9XCJ0aWNrZXItYmFubmVyXCI+PC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPHNlY3Rpb24gaWQ9XCJjYWJpbmV0LWNvbnNvbGVcIiBjbGFzcz1cImhpZGRlblwiPlxuICAgICAgICA8ZGl2IGlkPVwiZ2F1Z2VzLXJvd1wiPlxuICAgICAgICAgICR7R0FVR0VTLm1hcChcbiAgICAgICAgICAgIChnKSA9PiBgXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2F1Z2UtY2FyZCBpbnRlcmFjdGl2ZVwiIGRhdGEtZ2F1Z2U9XCIke2cuaWR9XCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnYXVnZS1oZWFkZXJcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImdhdWdlLXRpdGxlXCI+JHtnLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImdhdWdlLWxhbXBcIiBpZD1cImxhbXAtJHtnLmlkfVwiPjwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnYXVnZS1zdmctd3JhcFwiPlxuICAgICAgICAgICAgICAgICR7YnVpbGRHYXVnZVN2ZyhnLmFyY09yZGVyLCBnLmlkKX1cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnYXVnZS1yZWFkb3V0LXJvd1wiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ2F1Z2UtdmFsXCIgaWQ9XCJ2YWwtJHtnLmlkfVwiPjAlPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ2F1Z2UtZGVsdGEgZmxhdFwiIGlkPVwiZGVsdGEtJHtnLmlkfVwiPiswJTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICBgXG4gICAgICAgICAgKS5qb2luKCcnKX1cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBpZD1cImFsbG9jYXRvci1kZWNrXCIgY2xhc3M9XCJpbnRlcmFjdGl2ZVwiPlxuICAgICAgICAgICR7UFJPR1JBTVMubWFwKFxuICAgICAgICAgICAgKHApID0+IGBcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwcm9ncmFtLWNhcmQgY2F0LSR7cC5jYXRlZ29yeX1cIiBpZD1cImNhcmQtJHtwLmlkfVwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZy10b3BcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInByb2ctci10YWdcIj4ke3AuY2F0ZWdvcnl9PC9zcGFuPlxuICAgICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwicHJvZy1pbmZvLWJ0blwiIGRhdGEtaW5mbz1cIiR7cC5pZH1cIiBhcmlhLWxhYmVsPVwiSW5mbyBhYm91dCAke3AuYWNyb255bX1cIj4/PC9idXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZy1uYW1lLXJvd1wiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicHJvZy1hY3JvbnltXCI+JHtwLmFjcm9ueW19PC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicHJvZy1jb3N0XCIgaWQ9XCJsdmwtJHtwLmlkfVwiPkxWTCAwLzQ8L3NwYW4+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZy1yb2xlXCI+JHtwLnNob3J0Um9sZX08L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRpYWwtY29udHJvbHNcIj5cbiAgICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImRpYWwtc3RlcC1idG5cIiBkYXRhLWRlYz1cIiR7cC5pZH1cIiBhcmlhLWxhYmVsPVwiRGVjcmVhc2UgJHtwLmFjcm9ueW19XCI+XHUyMjEyPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm5vdGNoLWJhclwiIGlkPVwibm90Y2hlcy0ke3AuaWR9XCI+XG4gICAgICAgICAgICAgICAgICAke1sxLCAyLCAzLCA0XVxuICAgICAgICAgICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAgICAgICAgIChuKSA9PlxuICAgICAgICAgICAgICAgICAgICAgICAgYDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwibm90Y2gtc2VnXCIgZGF0YS1zZXQ9XCIke3AuaWR9XCIgZGF0YS12YWw9XCIke259XCIgYXJpYS1sYWJlbD1cIlNldCAke3AuYWNyb255bX0gdG8gJHtufVwiPjwvYnV0dG9uPmBcbiAgICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJkaWFsLXN0ZXAtYnRuXCIgZGF0YS1pbmM9XCIke3AuaWR9XCIgYXJpYS1sYWJlbD1cIkluY3JlYXNlICR7cC5hY3JvbnltfVwiPis8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICBgXG4gICAgICAgICAgKS5qb2luKCcnKX1cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJlbmFjdC1wYW5lbFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJ1ZGdldC1yZWFkb3V0XCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJidWRnZXQtbGFiZWxcIj5GRURFUkFMIEJVREdFVDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYnVkZ2V0LW51bVwiIGlkPVwidWktYnVkZ2V0LW51bVwiPjkgLyAxMjwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYnVkZ2V0LXN1YlwiIGlkPVwidWktYnVkZ2V0LXN1YlwiPjMgdW5pdHMgcmVzZXJ2ZTwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBpZD1cImVuYWN0LWJ0blwiPkVOQUNUIFFVQVJURVI8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L3NlY3Rpb24+XG5cbiAgICAgIDxkaXYgaWQ9XCJ0aXRsZS1tb2RhbFwiIGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBvc3Rlci1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBvc3Rlci1raWNrZXJcIj5XQVNISU5HVE9OLCBELkMuIFx1MjAyMiBNQVJDSCAxOTMzPC9kaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwicG9zdGVyLXRpdGxlXCI+TkVXIERFQUwgQ0FCSU5FVDwvaDE+XG4gICAgICAgICAgPHAgY2xhc3M9XCJwb3N0ZXItbGVhZFwiPlxuICAgICAgICAgICAgVGFrZSBjb21tYW5kIG9mIHRoZSBGZWRlcmFsIFJlY292ZXJ5IEJvYXJkIGFjcm9zcyAxMiBxdWFydGVycyAoMTkzM1x1MjAxMzE5MzYpLlxuICAgICAgICAgICAgQmFsYW5jZSA8c3Ryb25nPlJlbGllZjwvc3Ryb25nPiAoQ0NDLCBXUEEpLCA8c3Ryb25nPlJlY292ZXJ5PC9zdHJvbmc+IChUVkEpLCBhbmRcbiAgICAgICAgICAgIDxzdHJvbmc+UmVmb3JtPC9zdHJvbmc+IChGRElDLCBTb2NpYWwgU2VjdXJpdHkpIHdoaWxlIG5hdmlnYXRpbmcgU3VwcmVtZSBDb3VydCBjaGVja3MgYW5kIER1c3QgQm93bCBjcmlzZXMuXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjcmlzaXMtY2hpcHNcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjcmlzaXMtY2hpcFwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYy12YWxcIj4yNS4wJTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYy1sYmxcIj5VbmVtcGxveW1lbnQ8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNyaXNpcy1jaGlwXCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjLXZhbFwiPjMyJTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYy1sYmxcIj5CYW5rIFN0YWJpbGl0eTwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY3Jpc2lzLWNoaXBcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImMtdmFsXCI+MTAlPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjLWxibFwiPlJ1cmFsIFBvd2VyPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImN0YS1wcmltYXJ5XCIgaWQ9XCJidG4tc3RhcnQtZ2FtZVwiPkVOVEVSIENBQklORVQ8L2J1dHRvbj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYmVzdC1zY29yZS1saW5lXCIgaWQ9XCJ1aS1iZXN0LXNjb3JlXCI+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgaWQ9XCJldmVudC1tb2RhbFwiIGNsYXNzPVwibW9kYWwtYmFja2Ryb3AgaGlkZGVuXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwb3N0ZXItY2FyZFwiIGlkPVwiZXZlbnQtY2FyZC1pbm5lclwiPjwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgaWQ9XCJkb3NzaWVyLW1vZGFsXCIgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcCBoaWRkZW5cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBvc3Rlci1jYXJkXCIgaWQ9XCJkb3NzaWVyLWNhcmQtaW5uZXJcIj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGlkPVwiZ2FtZW92ZXItbW9kYWxcIiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wIGhpZGRlblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicG9zdGVyLWNhcmRcIiBpZD1cImdhbWVvdmVyLWNhcmQtaW5uZXJcIj48L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnJvb3QuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gZS50YXJnZXQgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICAgICAgaWYgKCF0YXJnZXQpIHJldHVybjtcblxuICAgICAgaWYgKHRhcmdldC5jbG9zZXN0KCcjYnRuLXN0YXJ0LWdhbWUnKSkge1xuICAgICAgICB0aGlzLmNiLm9uU3RhcnRHYW1lKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0YXJnZXQuY2xvc2VzdCgnI2J0bi1yZXN0YXJ0LWdhbWUnKSkge1xuICAgICAgICB0aGlzLmNiLm9uUmVzdGFydEdhbWUoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRhcmdldC5jbG9zZXN0KCcjZW5hY3QtYnRuJykpIHtcbiAgICAgICAgdGhpcy5jYi5vbkVuYWN0UXVhcnRlcigpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGFyZ2V0LmNsb3Nlc3QoJyNidG4tbXV0ZScpKSB7XG4gICAgICAgIHRoaXMuaXNNdXRlZCA9IHRoaXMuY2Iub25Ub2dnbGVNdXRlKCk7XG4gICAgICAgIGNvbnN0IGJ0biA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLW11dGUnKTtcbiAgICAgICAgaWYgKGJ0bikgYnRuLnRleHRDb250ZW50ID0gdGhpcy5pc011dGVkID8gJ1NPVU5EOiBPRkYnIDogJ1NPVU5EOiBPTic7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0YXJnZXQuY2xvc2VzdCgnI2J0bi1ndWlkZScpKSB7XG4gICAgICAgIHRoaXMub3BlbkRvc3NpZXJJZCA9ICdndWlkZSc7XG4gICAgICAgIHRoaXMucmVuZGVyRG9zc2llck1vZGFsKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0YXJnZXQuY2xvc2VzdCgnI2J0bi1jbG9zZS1kb3NzaWVyJykpIHtcbiAgICAgICAgdGhpcy5vcGVuRG9zc2llcklkID0gbnVsbDtcbiAgICAgICAgdGhpcy5yZW5kZXJEb3NzaWVyTW9kYWwoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBpbmZvQnRuID0gdGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLWluZm9dJykgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICAgICAgaWYgKGluZm9CdG4pIHtcbiAgICAgICAgdGhpcy5vcGVuRG9zc2llcklkID0gaW5mb0J0bi5kYXRhc2V0LmluZm8gYXMgUHJvZ3JhbUlkO1xuICAgICAgICB0aGlzLnJlbmRlckRvc3NpZXJNb2RhbCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGRlY0J0biA9IHRhcmdldC5jbG9zZXN0KCdbZGF0YS1kZWNdJykgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICAgICAgaWYgKGRlY0J0bikge1xuICAgICAgICBjb25zdCBpZCA9IGRlY0J0bi5kYXRhc2V0LmRlYyBhcyBQcm9ncmFtSWQ7XG4gICAgICAgIGNvbnN0IGN1ciA9IE51bWJlcihkZWNCdG4uZGF0YXNldC5jdXIgPz8gJzAnKTtcbiAgICAgICAgdGhpcy5jYi5vblNldEFsbG9jYXRpb24oaWQsIGN1ciAtIDEpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGluY0J0biA9IHRhcmdldC5jbG9zZXN0KCdbZGF0YS1pbmNdJykgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICAgICAgaWYgKGluY0J0bikge1xuICAgICAgICBjb25zdCBpZCA9IGluY0J0bi5kYXRhc2V0LmluYyBhcyBQcm9ncmFtSWQ7XG4gICAgICAgIGNvbnN0IGN1ciA9IE51bWJlcihpbmNCdG4uZGF0YXNldC5jdXIgPz8gJzAnKTtcbiAgICAgICAgdGhpcy5jYi5vblNldEFsbG9jYXRpb24oaWQsIGN1ciArIDEpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHNlZ0J0biA9IHRhcmdldC5jbG9zZXN0KCdbZGF0YS1zZXRdJykgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICAgICAgaWYgKHNlZ0J0bikge1xuICAgICAgICBjb25zdCBpZCA9IHNlZ0J0bi5kYXRhc2V0LnNldCBhcyBQcm9ncmFtSWQ7XG4gICAgICAgIGNvbnN0IHZhbCA9IE51bWJlcihzZWdCdG4uZGF0YXNldC52YWwgPz8gJzAnKTtcbiAgICAgICAgY29uc3QgY3VyID0gTnVtYmVyKHNlZ0J0bi5kYXRhc2V0LmN1ciA/PyAnMCcpO1xuICAgICAgICAvLyBUYXBwaW5nIHRoZSBjdXJyZW50bHkgc2VsZWN0ZWQgaGlnaGVzdCBub3RjaCBkcm9wcyBpdCBieSAxIHNvIDAgaXMgZWFzeSB0byByZWFjaFxuICAgICAgICB0aGlzLmNiLm9uU2V0QWxsb2NhdGlvbihpZCwgdmFsID09PSBjdXIgPyB2YWwgLSAxIDogdmFsKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBjaG9pY2VCdG4gPSB0YXJnZXQuY2xvc2VzdCgnW2RhdGEtY2hvaWNlXScpIGFzIEhUTUxFbGVtZW50IHwgbnVsbDtcbiAgICAgIGlmIChjaG9pY2VCdG4pIHtcbiAgICAgICAgY29uc3QgaWR4ID0gTnVtYmVyKGNob2ljZUJ0bi5kYXRhc2V0LmNob2ljZSA/PyAnMCcpO1xuICAgICAgICB0aGlzLmNiLm9uUmVzb2x2ZUV2ZW50KGlkeCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgbGFzdFN0YXRlOiBHYW1lU3RhdGUgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIHN5bmNIdWRWaXNpYmlsaXR5KCk6IHZvaWQge1xuICAgIGNvbnN0IHRvcEJhciA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdG9wLWJhcicpIGFzIEhUTUxFbGVtZW50IHwgbnVsbDtcbiAgICBjb25zdCBtaWRkbGVTdGFnZSA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjbWlkZGxlLXN0YWdlJykgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICAgIGNvbnN0IGNvbnNvbGVFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjY2FiaW5ldC1jb25zb2xlJykgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICAgIGlmICghdG9wQmFyIHx8ICFtaWRkbGVTdGFnZSB8fCAhY29uc29sZUVsKSByZXR1cm47XG5cbiAgICBjb25zdCBtb2RhbE9wZW4gPVxuICAgICAgIXRoaXMubGFzdFN0YXRlIHx8XG4gICAgICB0aGlzLmxhc3RTdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fFxuICAgICAgQm9vbGVhbih0aGlzLmxhc3RTdGF0ZS5hY3RpdmVFdmVudCkgfHxcbiAgICAgIEJvb2xlYW4odGhpcy5vcGVuRG9zc2llcklkKTtcblxuICAgIHRvcEJhci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBtb2RhbE9wZW4pO1xuICAgIG1pZGRsZVN0YWdlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIG1vZGFsT3Blbik7XG4gICAgY29uc29sZUVsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIG1vZGFsT3Blbik7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRvc3NpZXJNb2RhbCgpOiB2b2lkIHtcbiAgICBjb25zdCBtb2RhbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjZG9zc2llci1tb2RhbCcpIGFzIEhUTUxFbGVtZW50O1xuICAgIGNvbnN0IGlubmVyID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNkb3NzaWVyLWNhcmQtaW5uZXInKSBhcyBIVE1MRWxlbWVudDtcbiAgICBpZiAoIXRoaXMub3BlbkRvc3NpZXJJZCkge1xuICAgICAgbW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnN5bmNIdWRWaXNpYmlsaXR5KCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMub3BlbkRvc3NpZXJJZCA9PT0gJ2d1aWRlJykge1xuICAgICAgY29uc3QgY3RybEhpbnQgPSB0aGlzLmlzVG91Y2hcbiAgICAgICAgPyAnVGFwIFx1MjIxMiAvICsgb3IgZGlhbCBub3RjaGVzIHRvIGFsbG9jYXRlIHRoZSAzIFJcdTIwMTlzLCB0aGVuIHRhcCBFTkFDVCBRVUFSVEVSLidcbiAgICAgICAgOiAnQ2xpY2sgXHUyMjEyIC8gKyBvciBub3RjaGVzIChvciBwcmVzcyBrZXlzIDFcdTIwMTM1ICYgTGVmdC9SaWdodCwgRW50ZXIgdG8gRW5hY3QpLic7XG4gICAgICBpbm5lci5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJwb3N0ZXIta2lja2VyXCI+RkVERVJBTCBSRUNPVkVSWSBESVJFQ1RJVkU8L2Rpdj5cbiAgICAgICAgPGgyIGNsYXNzPVwiZGlzcGF0Y2gtdGl0bGVcIj5USEUgMyBSXHUyMDE5UyBDQUJJTkVUIEJSSUVGSU5HPC9oMj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRvc3NpZXItZ3JpZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkb3NzaWVyLWJveFwiPlxuICAgICAgICAgICAgPHN0cm9uZz5SRUxJRUYgKENDQyAmYW1wOyBXUEEpOjwvc3Ryb25nPiBJbW1lZGlhdGUgam9icyAmYW1wOyBEdXN0IEJvd2wgY29uc2VydmF0aW9uLiBDdXRzIFVuZW1wbG95bWVudCByYXBpZGx5IGFuZCBjYWxtcyBwcm90ZXN0cy5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZG9zc2llci1ib3hcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+UkVDT1ZFUlkgKFRWQSk6PC9zdHJvbmc+IEh5ZHJvZWxlY3RyaWMgZGFtcyAmYW1wOyBzdGVlbCBicmlkZ2VzLiBEcml2ZXMgUnVyYWwgRWxlY3RyaWZpY2F0aW9uIGFuZCBidWlsZHMgbGFzdGluZyBzdHJ1Y3R1cmFsIGpvYiBnYWlucy5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZG9zc2llci1ib3hcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+UkVGT1JNIChGRElDICZhbXA7IFNTQSk6PC9zdHJvbmc+IERlcG9zaXQgaW5zdXJhbmNlICZhbXA7IFNvY2lhbCBTZWN1cml0eS4gPGVtPlNraXBwaW5nIEZESUMgcmlza3MgZnJlc2ggQmFuayBSdW5zIHRoYXQgd2lwZSBvdXQgcmVjb3ZlcnkgZ2FpbnMhPC9lbT5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZG9zc2llci1ib3hcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+R09BTCAoUTQgMTkzNik6PC9zdHJvbmc+IEZpbmlzaCBhbGwgMTIgcXVhcnRlcnMgd2l0aCBVbmVtcGxveW1lbnQgXHUyMjY0IDEyLjUlIGFuZCBCYW5rIFN0YWJpbGl0eSBcdTIyNjUgNjAlIHdpdGhvdXQgaGl0dGluZyAwJSBCYW5rcywgMTAwJSBEZWJ0LCBvciAwJSBDb3VydCBTdGFuZGluZy5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxwIGNsYXNzPVwiZGlzcGF0Y2gtYm9keVwiIHN0eWxlPVwiZm9udC1zaXplOjEzcHg7IG1hcmdpbi1ib3R0b206MTJweDtcIj4ke2N0cmxIaW50fTwvcD5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJjdGEtcHJpbWFyeVwiIGlkPVwiYnRuLWNsb3NlLWRvc3NpZXJcIj5SRVRVUk4gVE8gQk9BUkQ8L2J1dHRvbj5cbiAgICAgIGA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHByb2cgPSBQUk9HUkFNX01BUFt0aGlzLm9wZW5Eb3NzaWVySWRdO1xuICAgICAgaW5uZXIuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwicG9zdGVyLWtpY2tlclwiPiR7cHJvZy5jYXRlZ29yeX0gQUdFTkNZIERPU1NJRVI8L2Rpdj5cbiAgICAgICAgPGgyIGNsYXNzPVwiZGlzcGF0Y2gtdGl0bGVcIj4ke3Byb2cuYWNyb255bX0gXHUyMDE0ICR7cHJvZy5mdWxsTmFtZX08L2gyPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZG9zc2llci1ncmlkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRvc3NpZXItYm94XCI+XG4gICAgICAgICAgICA8c3Ryb25nPjE5MzBzIEhJU1RPUlk6PC9zdHJvbmc+ICR7cHJvZy5oaXN0b3JpY2FsTm90ZX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZG9zc2llci1ib3hcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+Qk9BUkQgRUZGRUNUOjwvc3Ryb25nPiAke3Byb2cubWVjaGFuaWNhbE5vdGV9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cImN0YS1wcmltYXJ5XCIgaWQ9XCJidG4tY2xvc2UtZG9zc2llclwiPkNMT1NFIERPU1NJRVI8L2J1dHRvbj5cbiAgICAgIGA7XG4gICAgfVxuICAgIG1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuc3luY0h1ZFZpc2liaWxpdHkoKTtcbiAgfVxuXG4gIHJlbmRlcihzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5sYXN0U3RhdGUgPSBzdGF0ZTtcbiAgICBjb25zdCB0aXRsZU1vZGFsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyN0aXRsZS1tb2RhbCcpIGFzIEhUTUxFbGVtZW50O1xuICAgIGNvbnN0IGV2ZW50TW9kYWwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2V2ZW50LW1vZGFsJykgYXMgSFRNTEVsZW1lbnQ7XG4gICAgY29uc3QgZ2FtZW92ZXJNb2RhbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjZ2FtZW92ZXItbW9kYWwnKSBhcyBIVE1MRWxlbWVudDtcblxuICAgIGNvbnN0IGlzVGl0bGUgPSBzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgY29uc3QgaXNHYW1lb3ZlciA9IHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcblxuICAgIHRpdGxlTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIGdhbWVvdmVyTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzR2FtZW92ZXIpO1xuICAgIHRoaXMuc3luY0h1ZFZpc2liaWxpdHkoKTtcblxuICAgIGNvbnN0IGJlc3RFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdWktYmVzdC1zY29yZScpO1xuICAgIGlmIChiZXN0RWwpIHtcbiAgICAgIGJlc3RFbC50ZXh0Q29udGVudCA9IHN0YXRlLmJlc3RTY29yZSA+IDAgPyBgQkVTVCBDQUJJTkVUIFNDT1JFOiAke3N0YXRlLmJlc3RTY29yZX1gIDogJ1NVUlZJVkUgMTkzM1x1MjAxMzE5MzYgXHUyMDIyIFBST1RFQ1QgQkFOS1MgJiBKT0JTJztcbiAgICB9XG5cbiAgICBpZiAoaXNUaXRsZSkgcmV0dXJuO1xuXG4gICAgY29uc3QgcHJvaiA9IGNvbXB1dGVQcm9qZWN0aW9uKHN0YXRlKTtcbiAgICBjb25zdCBzcGVudCA9IGdldFNwZW50QnVkZ2V0KHN0YXRlLmFsbG9jYXRpb25zKTtcbiAgICBjb25zdCByZW1haW5pbmcgPSBzdGF0ZS5idWRnZXRDYXAgLSBzcGVudDtcblxuICAgIC8vIEhlYWRlclxuICAgIGNvbnN0IHFFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdWktcXVhcnRlcicpO1xuICAgIGNvbnN0IHRFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdWktdHVybi1zdWInKTtcbiAgICBjb25zdCBwb2xFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdWktcG9sLXZhbCcpO1xuICAgIGNvbnN0IGZkaWNCYWRnZSA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdWktZmRpYy1iYWRnZScpIGFzIEhUTUxFbGVtZW50O1xuXG4gICAgaWYgKHFFbCkgcUVsLnRleHRDb250ZW50ID0gYFEke3N0YXRlLnF1YXJ0ZXJ9ICR7c3RhdGUueWVhcn1gO1xuICAgIGlmICh0RWwpIHRFbC50ZXh0Q29udGVudCA9IGBUVVJOICR7TWF0aC5taW4oc3RhdGUudHVybiwgc3RhdGUubWF4VHVybnMpfSAvICR7c3RhdGUubWF4VHVybnN9YDtcbiAgICBpZiAocG9sRWwpIHtcbiAgICAgIGNvbnN0IHBkID0gcHJvai5kZWx0YXMucG9saXRpY2FsQ2FwaXRhbDtcbiAgICAgIGNvbnN0IHNpZ24gPSBwZCA+PSAwID8gYCske3BkfWAgOiBgJHtwZH1gO1xuICAgICAgcG9sRWwudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5tZXRyaWNzLnBvbGl0aWNhbENhcGl0YWx9JSAoJHtzaWdufSlgO1xuICAgIH1cbiAgICBpZiAoZmRpY0JhZGdlKSB7XG4gICAgICBmZGljQmFkZ2UuY2xhc3NOYW1lID0gJ2ZkaWMtYmFkZ2UnO1xuICAgICAgaWYgKHByb2ouYmFua1J1blJpc2sgPT09ICdDUklUSUNBTCcpIHtcbiAgICAgICAgZmRpY0JhZGdlLmNsYXNzTGlzdC5hZGQoJ2RhbmdlcicpO1xuICAgICAgICBmZGljQmFkZ2UudGV4dENvbnRlbnQgPSAnQkFOSyBSVU4gUklTSzogQ1JJVElDQUwnO1xuICAgICAgfSBlbHNlIGlmIChwcm9qLmJhbmtSdW5SaXNrID09PSAnRUxFVkFURUQnKSB7XG4gICAgICAgIGZkaWNCYWRnZS5jbGFzc0xpc3QuYWRkKCd3YXJuJyk7XG4gICAgICAgIGZkaWNCYWRnZS50ZXh0Q29udGVudCA9ICdCQU5LIFJVTiBSSVNLOiBFTEVWQVRFRCc7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBmZGljQmFkZ2UuY2xhc3NMaXN0LmFkZCgnc2FmZScpO1xuICAgICAgICBmZGljQmFkZ2UudGV4dENvbnRlbnQgPSAnRkRJQyBERVBPU0lUUyBJTlNVUkVEJztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUaWNrZXJcbiAgICBjb25zdCB0aWNrZXJFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdGlja2VyLWJhbm5lcicpIGFzIEhUTUxFbGVtZW50O1xuICAgIGlmICh0aWNrZXJFbCkge1xuICAgICAgdGlja2VyRWwudGV4dENvbnRlbnQgPSBzdGF0ZS50aWNrZXI7XG4gICAgICB0aWNrZXJFbC5jbGFzc05hbWUgPSBzdGF0ZS50aWNrZXJUb25lID09PSAnYWxlcnQnID8gJ2FsZXJ0JyA6IHN0YXRlLnRpY2tlclRvbmUgPT09ICdnb29kJyA/ICdnb29kJyA6ICcnO1xuICAgIH1cblxuICAgIC8vIDQgQW5hbG9nIEdhdWdlcyAobmVlZGxlIGFuZ2xlIGZyb20gLTg4ZGVnIHRvICs4OGRlZylcbiAgICB0aGlzLnVwZGF0ZUdhdWdlKFxuICAgICAgJ2JhbmsnLFxuICAgICAgc3RhdGUubWV0cmljcy5iYW5rU3RhYmlsaXR5LFxuICAgICAgYCR7c3RhdGUubWV0cmljcy5iYW5rU3RhYmlsaXR5fSVgLFxuICAgICAgcHJvai5kZWx0YXMuYmFua1N0YWJpbGl0eSxcbiAgICAgICh2KSA9PiAtODggKyAodiAvIDEwMCkgKiAxNzYsXG4gICAgICBzdGF0ZS5tZXRyaWNzLmJhbmtTdGFiaWxpdHkgPj0gNjUgPyAnZ3JlZW4nIDogc3RhdGUubWV0cmljcy5iYW5rU3RhYmlsaXR5IDwgMzUgPyAnZGFuZ2VyJyA6ICd3YXJuJyxcbiAgICAgIHByb2ouZGVsdGFzLmJhbmtTdGFiaWxpdHkgPiAwID8gJ3BvcycgOiBwcm9qLmRlbHRhcy5iYW5rU3RhYmlsaXR5IDwgMCA/ICduZWcnIDogJ2ZsYXQnLFxuICAgICAgJyUnXG4gICAgKTtcblxuICAgIHRoaXMudXBkYXRlR2F1Z2UoXG4gICAgICAndW5lbXAnLFxuICAgICAgc3RhdGUubWV0cmljcy51bmVtcGxveW1lbnQsXG4gICAgICBgJHtzdGF0ZS5tZXRyaWNzLnVuZW1wbG95bWVudC50b0ZpeGVkKDEpfSVgLFxuICAgICAgcHJvai5kZWx0YXMudW5lbXBsb3ltZW50LFxuICAgICAgKHYpID0+IC04OCArIChNYXRoLm1pbigzMCwgdikgLyAzMCkgKiAxNzYsXG4gICAgICBzdGF0ZS5tZXRyaWNzLnVuZW1wbG95bWVudCA8PSAxMiA/ICdncmVlbicgOiBzdGF0ZS5tZXRyaWNzLnVuZW1wbG95bWVudCA+PSAyMCA/ICdkYW5nZXInIDogJ3dhcm4nLFxuICAgICAgcHJvai5kZWx0YXMudW5lbXBsb3ltZW50IDwgMCA/ICdwb3MnIDogcHJvai5kZWx0YXMudW5lbXBsb3ltZW50ID4gMCA/ICduZWcnIDogJ2ZsYXQnLFxuICAgICAgJyUnLFxuICAgICAgdHJ1ZVxuICAgICk7XG5cbiAgICB0aGlzLnVwZGF0ZUdhdWdlKFxuICAgICAgJ3Bvd2VyJyxcbiAgICAgIHN0YXRlLm1ldHJpY3MucnVyYWxQb3dlcixcbiAgICAgIGAke3N0YXRlLm1ldHJpY3MucnVyYWxQb3dlcn0lYCxcbiAgICAgIHByb2ouZGVsdGFzLnJ1cmFsUG93ZXIsXG4gICAgICAodikgPT4gLTg4ICsgKHYgLyAxMDApICogMTc2LFxuICAgICAgc3RhdGUubWV0cmljcy5ydXJhbFBvd2VyID49IDYwID8gJ2dyZWVuJyA6IHN0YXRlLm1ldHJpY3MucnVyYWxQb3dlciA8IDI1ID8gJ2RhbmdlcicgOiAnd2FybicsXG4gICAgICBwcm9qLmRlbHRhcy5ydXJhbFBvd2VyID4gMCA/ICdwb3MnIDogcHJvai5kZWx0YXMucnVyYWxQb3dlciA8IDAgPyAnbmVnJyA6ICdmbGF0JyxcbiAgICAgICclJ1xuICAgICk7XG5cbiAgICB0aGlzLnVwZGF0ZUdhdWdlKFxuICAgICAgJ2RlYnQnLFxuICAgICAgc3RhdGUubWV0cmljcy5wdWJsaWNEZWJ0LFxuICAgICAgYCR7c3RhdGUubWV0cmljcy5wdWJsaWNEZWJ0fSVgLFxuICAgICAgcHJvai5kZWx0YXMucHVibGljRGVidCxcbiAgICAgICh2KSA9PiAtODggKyAodiAvIDEwMCkgKiAxNzYsXG4gICAgICBzdGF0ZS5tZXRyaWNzLnB1YmxpY0RlYnQgPD0gNjAgPyAnZ3JlZW4nIDogc3RhdGUubWV0cmljcy5wdWJsaWNEZWJ0ID49IDgwID8gJ2RhbmdlcicgOiAnd2FybicsXG4gICAgICBwcm9qLmRlbHRhcy5wdWJsaWNEZWJ0IDw9IDAgPyAncG9zJyA6IHByb2ouZGVsdGFzLnB1YmxpY0RlYnQgPj0gNiA/ICduZWcnIDogJ2ZsYXQnLFxuICAgICAgJyUnXG4gICAgKTtcblxuICAgIC8vIDUgQWxwaGFiZXQgQWdlbmN5IERpYWxzXG4gICAgZm9yIChjb25zdCBwIG9mIFBST0dSQU1TKSB7XG4gICAgICBjb25zdCBsdmwgPSBzdGF0ZS5hbGxvY2F0aW9uc1twLmlkXTtcbiAgICAgIGNvbnN0IGNhcmQgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcihgI2NhcmQtJHtwLmlkfWApIGFzIEhUTUxFbGVtZW50O1xuICAgICAgY29uc3QgbHZsRWwgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcihgI2x2bC0ke3AuaWR9YCk7XG4gICAgICBjb25zdCBkZWNCdG4gPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcihgW2RhdGEtZGVjPVwiJHtwLmlkfVwiXWApIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgICAgY29uc3QgaW5jQnRuID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoYFtkYXRhLWluYz1cIiR7cC5pZH1cIl1gKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgICAgaWYgKGx2bEVsKSBsdmxFbC50ZXh0Q29udGVudCA9IGBMVkwgJHtsdmx9LzRgO1xuICAgICAgaWYgKGNhcmQpIHtcbiAgICAgICAgY2FyZC5jbGFzc0xpc3QudG9nZ2xlKCdmZGljLXdhcm5pbmcnLCBwLmlkID09PSAnZmRpYycgJiYgcHJvai5iYW5rUnVuUmlzayA9PT0gJ0NSSVRJQ0FMJyk7XG4gICAgICB9XG4gICAgICBpZiAoZGVjQnRuKSB7XG4gICAgICAgIGRlY0J0bi5kYXRhc2V0LmN1ciA9IFN0cmluZyhsdmwpO1xuICAgICAgICBkZWNCdG4uZGlzYWJsZWQgPSBsdmwgPD0gMCB8fCBCb29sZWFuKHN0YXRlLmFjdGl2ZUV2ZW50KSB8fCBpc0dhbWVvdmVyO1xuICAgICAgfVxuICAgICAgaWYgKGluY0J0bikge1xuICAgICAgICBpbmNCdG4uZGF0YXNldC5jdXIgPSBTdHJpbmcobHZsKTtcbiAgICAgICAgaW5jQnRuLmRpc2FibGVkID0gbHZsID49IHAubWF4TGV2ZWwgfHwgcmVtYWluaW5nIDw9IDAgfHwgQm9vbGVhbihzdGF0ZS5hY3RpdmVFdmVudCkgfHwgaXNHYW1lb3ZlcjtcbiAgICAgIH1cblxuICAgICAgY29uc3Qgc2VncyA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsKGBbZGF0YS1zZXQ9XCIke3AuaWR9XCJdYCk7XG4gICAgICBzZWdzLmZvckVhY2goKHNlZykgPT4ge1xuICAgICAgICBjb25zdCBlbCA9IHNlZyBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICAgICAgY29uc3Qgc2VnVmFsID0gTnVtYmVyKGVsLmRhdGFzZXQudmFsID8/ICcwJyk7XG4gICAgICAgIGVsLmRhdGFzZXQuY3VyID0gU3RyaW5nKGx2bCk7XG4gICAgICAgIGVsLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNlZ1ZhbCA8PSBsdmwpO1xuICAgICAgICBlbC5kaXNhYmxlZCA9IEJvb2xlYW4oc3RhdGUuYWN0aXZlRXZlbnQpIHx8IGlzR2FtZW92ZXI7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBCdWRnZXQgJiBFbmFjdCBidXR0b25cbiAgICBjb25zdCBiTnVtID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyN1aS1idWRnZXQtbnVtJyk7XG4gICAgY29uc3QgYlN1YiA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjdWktYnVkZ2V0LXN1YicpO1xuICAgIGNvbnN0IGVuYWN0QnRuID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNlbmFjdC1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICBpZiAoYk51bSkgYk51bS50ZXh0Q29udGVudCA9IGAke3NwZW50fSAvICR7c3RhdGUuYnVkZ2V0Q2FwfWA7XG4gICAgaWYgKGJTdWIpIHtcbiAgICAgIGJTdWIudGV4dENvbnRlbnQgPVxuICAgICAgICByZW1haW5pbmcgPT09IDAgPyAnRnVsbCBhbGxvY2F0aW9uIGFjdGl2ZScgOiBgJHtyZW1haW5pbmd9IHJlc2VydmUgKGVhc2VzIGRlYnQpYDtcbiAgICB9XG4gICAgaWYgKGVuYWN0QnRuKSB7XG4gICAgICBlbmFjdEJ0bi5kaXNhYmxlZCA9IEJvb2xlYW4oc3RhdGUuYWN0aXZlRXZlbnQpIHx8IGlzR2FtZW92ZXI7XG4gICAgICBlbmFjdEJ0bi50ZXh0Q29udGVudCA9IHN0YXRlLnR1cm4gPT09IHN0YXRlLm1heFR1cm5zID8gJ0ZJTkFMIFFVQVJURVInIDogYEVOQUNUIFEke3N0YXRlLnF1YXJ0ZXJ9YDtcbiAgICB9XG5cbiAgICAvLyBUZWxlZ3JhcGggRGlzcGF0Y2ggRXZlbnQgTW9kYWxcbiAgICBpZiAoc3RhdGUuYWN0aXZlRXZlbnQgJiYgIWlzR2FtZW92ZXIpIHtcbiAgICAgIGNvbnN0IGV2ID0gc3RhdGUuYWN0aXZlRXZlbnQ7XG4gICAgICBjb25zdCBldklubmVyID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNldmVudC1jYXJkLWlubmVyJykgYXMgSFRNTEVsZW1lbnQ7XG4gICAgICBjb25zdCBzZWFsQ2xhc3MgPVxuICAgICAgICBldi50b25lID09PSAnY291cnQnID8gJ2NvdXJ0JyA6IGV2LnRvbmUgPT09ICdkdXN0JyA/ICdkdXN0JyA6IGV2LnRvbmUgPT09ICdvcHBvcnR1bml0eScgPyAnb3Bwb3J0dW5pdHknIDogJyc7XG4gICAgICBldklubmVyLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImRpc3BhdGNoLXNlYWwgJHtzZWFsQ2xhc3N9XCI+JHtldi5zZWFsfTwvZGl2PlxuICAgICAgICA8aDIgY2xhc3M9XCJkaXNwYXRjaC10aXRsZVwiPiR7ZXYudGl0bGV9PC9oMj5cbiAgICAgICAgPHAgY2xhc3M9XCJkaXNwYXRjaC1ib2R5XCI+JHtldi5ib2R5fTwvcD5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRpc3BhdGNoLWNob2ljZXNcIj5cbiAgICAgICAgICAke2V2LmNob2ljZXNcbiAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgIChjLCBpZHgpID0+IGBcbiAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiY2hvaWNlLWJ0blwiIGRhdGEtY2hvaWNlPVwiJHtpZHh9XCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtdGl0bGVcIj4ke2MubGFiZWx9PC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtZGVzY1wiPiR7Yy5kZXNjcmlwdGlvbn08L2Rpdj5cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIGBcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgZXZlbnRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgZXZlbnRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBFbmQtb2YtVGVybSBTdW1tYXJ5IE1vZGFsXG4gICAgaWYgKGlzR2FtZW92ZXIpIHtcbiAgICAgIGNvbnN0IGdvSW5uZXIgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2dhbWVvdmVyLWNhcmQtaW5uZXInKSBhcyBIVE1MRWxlbWVudDtcbiAgICAgIGdvSW5uZXIuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwicG9zdGVyLWtpY2tlclwiPiR7c3RhdGUudmljdG9yeSA/ICcxOTM2IFRFUk0gQ09NUExFVEUnIDogJ0ZFREVSQUwgRU1FUkdFTkNZIFJFUE9SVCd9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJncmFkZS1jaXJjbGVcIj4ke3N0YXRlLmdyYWRlfTwvZGl2PlxuICAgICAgICA8aDIgY2xhc3M9XCJwb3N0ZXItdGl0bGVcIiBzdHlsZT1cImZvbnQtc2l6ZToyOHB4O1wiPiR7c3RhdGUuZW5kVGl0bGV9PC9oMj5cbiAgICAgICAgPHAgY2xhc3M9XCJwb3N0ZXItbGVhZFwiPiR7c3RhdGUuZW5kUmVhc29ufTwvcD5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdHNcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PHNwYW4+VW5lbXBsb3ltZW50PC9zcGFuPjxzcGFuPiR7c3RhdGUubWV0cmljcy51bmVtcGxveW1lbnQudG9GaXhlZCgxKX0lPC9zcGFuPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5CYW5rIFN0YWJpbGl0eTwvc3Bhbj48c3Bhbj4ke3N0YXRlLm1ldHJpY3MuYmFua1N0YWJpbGl0eX0lPC9zcGFuPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5SdXJhbCBQb3dlcjwvc3Bhbj48c3Bhbj4ke3N0YXRlLm1ldHJpY3MucnVyYWxQb3dlcn0lPC9zcGFuPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5QdWJsaWMgRGVidDwvc3Bhbj48c3Bhbj4ke3N0YXRlLm1ldHJpY3MucHVibGljRGVidH0lPC9zcGFuPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5DYWJpbmV0IFNjb3JlPC9zcGFuPjxzcGFuPiR7c3RhdGUuc2NvcmV9PC9zcGFuPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5CZXN0IFNjb3JlPC9zcGFuPjxzcGFuPiR7c3RhdGUuYmVzdFNjb3JlfTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiY3RhLXByaW1hcnlcIiBpZD1cImJ0bi1yZXN0YXJ0LWdhbWVcIj5ORVcgVEVSTSAoMTkzMyk8L2J1dHRvbj5cbiAgICAgIGA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVHYXVnZShcbiAgICBpZDogc3RyaW5nLFxuICAgIHZhbDogbnVtYmVyLFxuICAgIGRpc3BsYXlWYWw6IHN0cmluZyxcbiAgICBkZWx0YTogbnVtYmVyLFxuICAgIGFuZ2xlRm46ICh2OiBudW1iZXIpID0+IG51bWJlcixcbiAgICBsYW1wU3RhdGU6ICdncmVlbicgfCAnd2FybicgfCAnZGFuZ2VyJyxcbiAgICBkZWx0YUNsYXNzOiAncG9zJyB8ICduZWcnIHwgJ2ZsYXQnLFxuICAgIHVuaXQ6IHN0cmluZyxcbiAgICBpc0RlY2ltYWwgPSBmYWxzZVxuICApOiB2b2lkIHtcbiAgICBjb25zdCBuZWVkbGUgPSB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcihgI25lZWRsZS0ke2lkfWApIGFzIEhUTUxFbGVtZW50IHwgbnVsbDtcbiAgICBjb25zdCBsYW1wID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoYCNsYW1wLSR7aWR9YCkgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICAgIGNvbnN0IHZhbEVsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoYCN2YWwtJHtpZH1gKSBhcyBIVE1MRWxlbWVudCB8IG51bGw7XG4gICAgY29uc3QgZGVsdGFFbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKGAjZGVsdGEtJHtpZH1gKSBhcyBIVE1MRWxlbWVudCB8IG51bGw7XG5cbiAgICBjb25zdCBkZWcgPSBNYXRoLm1heCgtODgsIE1hdGgubWluKDg4LCBhbmdsZUZuKHZhbCkpKTtcbiAgICBpZiAobmVlZGxlKSBuZWVkbGUuc3R5bGUudHJhbnNmb3JtID0gYHJvdGF0ZSgke2RlZy50b0ZpeGVkKDEpfWRlZylgO1xuICAgIGlmIChsYW1wKSBsYW1wLmNsYXNzTmFtZSA9IGBnYXVnZS1sYW1wICR7bGFtcFN0YXRlfWA7XG4gICAgaWYgKHZhbEVsKSB2YWxFbC50ZXh0Q29udGVudCA9IGRpc3BsYXlWYWw7XG4gICAgaWYgKGRlbHRhRWwpIHtcbiAgICAgIGNvbnN0IHNpZ24gPSBkZWx0YSA+IDAgPyAnKycgOiAnJztcbiAgICAgIGNvbnN0IGZvcm1hdHRlZCA9IGlzRGVjaW1hbCA/IGAke3NpZ259JHtkZWx0YS50b0ZpeGVkKDEpfSR7dW5pdH1gIDogYCR7c2lnbn0ke2RlbHRhfSR7dW5pdH1gO1xuICAgICAgZGVsdGFFbC50ZXh0Q29udGVudCA9IGZvcm1hdHRlZDtcbiAgICAgIGRlbHRhRWwuY2xhc3NOYW1lID0gYGdhdWdlLWRlbHRhICR7ZGVsdGFDbGFzc31gO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFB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
