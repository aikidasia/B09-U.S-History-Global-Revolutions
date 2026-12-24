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

  // ../tmp/pf-build-phaser-shim-P8uJwD/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-P8uJwD/phaser-global-shim.cjs"(exports, module) {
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
  var TRACKS = {
    bgm: "assets/audio/valley_forge_bgm.mp3",
    ui_click: "assets/audio/ui_click.wav",
    wagon_dispatch: "assets/audio/wagon_dispatch.wav",
    wagon_arrive: "assets/audio/wagon_arrive.wav",
    interception_alarm: "assets/audio/interception_alarm.wav",
    drill_drum: "assets/audio/drill_drum.wav",
    sanitation_sweep: "assets/audio/sanitation_sweep.wav",
    envoy_seal: "assets/audio/envoy_seal.wav",
    duel_shot: "assets/audio/duel_shot.wav",
    victory_fanfare: "assets/audio/victory_fanfare.wav",
    defeat_toll: "assets/audio/defeat_toll.wav"
  };
  var CampaignAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "valley_forge_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.manager.load(TRACKS);
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    playSfx(key, volume, jitter = 0.04) {
      if (!this.loaded) return;
      this.manager.playSfx(key, { volume, jitter });
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    dispose() {
      this.manager.dispose();
    }
  };

  // src/scenes/CampaignScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/config.ts
  var WORLD_WIDTH = 1280;
  var WORLD_HEIGHT = 640;
  var VALLEY_FORGE_POS = { x: 470, y: 295 };
  var BRITISH_PORT_POS = { x: 850, y: 385 };
  var ENVOY_START_POS = { x: 965, y: 255 };
  var ENVOY_END_POS = { x: 1205, y: 195 };
  var WINTER_START_DATE = new Date(1777, 11, 19);
  var WINTER_TOTAL_DAYS = 182;
  var SECONDS_PER_DAY = 1.45;
  var DEPOTS = [
    {
      id: "lancaster",
      name: "Lancaster Grain Depot",
      shortName: "Lancaster",
      cargoLabel: "Rations",
      pos: { x: 175, y: 245 },
      directWaypoints: [
        { x: 315, y: 270 },
        { x: 470, y: 295 }
      ],
      detourWaypoints: [
        { x: 225, y: 155 },
        { x: 380, y: 155 },
        { x: 470, y: 295 }
      ],
      togglePos: { x: 275, y: 205 },
      cooldownSec: 7.5,
      rewards: {
        rations: 24,
        morale: 5,
        sanitation: 0,
        drill: 0
      }
    },
    {
      id: "reading",
      name: "Reading Timber & Wool",
      shortName: "Reading",
      cargoLabel: "Wood & Wool",
      pos: { x: 645, y: 120 },
      directWaypoints: [
        { x: 615, y: 225 },
        { x: 470, y: 295 }
      ],
      detourWaypoints: [
        { x: 485, y: 125 },
        { x: 445, y: 215 },
        { x: 470, y: 295 }
      ],
      togglePos: { x: 545, y: 185 },
      cooldownSec: 8.5,
      rewards: {
        rations: 14,
        morale: 4,
        sanitation: 20,
        drill: 0
      }
    },
    {
      id: "york",
      name: "York Munitions Forge",
      shortName: "York",
      cargoLabel: "Powder & Gear",
      pos: { x: 255, y: 475 },
      directWaypoints: [
        { x: 495, y: 415 },
        { x: 470, y: 295 }
      ],
      detourWaypoints: [
        { x: 225, y: 370 },
        { x: 350, y: 335 },
        { x: 470, y: 295 }
      ],
      togglePos: { x: 365, y: 410 },
      cooldownSec: 9,
      rewards: {
        rations: 12,
        morale: 3,
        sanitation: 0,
        drill: 15
      }
    }
  ];
  var PATROLS = [
    {
      id: "schuylkill",
      name: "Schuylkill Dragoons",
      waypoints: [
        { x: 765, y: 380 },
        { x: 615, y: 355 },
        { x: 525, y: 425 },
        { x: 695, y: 465 }
      ],
      speed: 62,
      detectRadius: 68
    },
    {
      id: "north_raiders",
      name: "Northern Raiders",
      waypoints: [
        { x: 825, y: 245 },
        { x: 645, y: 230 },
        { x: 585, y: 270 },
        { x: 750, y: 300 }
      ],
      speed: 58,
      detectRadius: 64
    }
  ];
  var WAGON_BASE_SPEED = 86;
  var SANITATION_COST = 10;
  var SANITATION_COOLDOWN = 8;
  var ENVOY_COST = 12;
  var ENVOY_COOLDOWN = 14;
  var ENVOY_TRAVEL_TIME = 7.5;
  function formatWinterDate(dayOffset) {
    const d = new Date(WINTER_START_DATE.getTime());
    d.setDate(d.getDate() + Math.floor(dayOffset));
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  }

  // src/scenes/CampaignScene.ts
  var CampaignScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    routeGfx;
    patrolRingGfx;
    campfireGfx;
    campSoldiersGfx;
    snowGfx;
    wagonSprites = /* @__PURE__ */ new Map();
    patrolSprites = /* @__PURE__ */ new Map();
    envoySprites = /* @__PURE__ */ new Map();
    depotToggleLabels = /* @__PURE__ */ new Map();
    depotCooldownBars = /* @__PURE__ */ new Map();
    snowflakes = [];
    soldiers = [];
    animTime = 0;
    boundHandlers = [];
    resizeHandler;
    constructor() {
      super({ key: "CampaignScene" });
    }
    bindContext(sim, audio) {
      this.sim = sim;
      this.audio = audio;
    }
    preload() {
      this.load.image("map_bg", "assets/backgrounds/valley_forge_map.png");
      this.load.image("camp_vf", "assets/sprites/camp_valley_forge.png");
      this.load.image("depot", "assets/sprites/supply_depot.png");
      this.load.image("british_port", "assets/sprites/british_port.png");
      this.load.image("wagon", "assets/sprites/supply_wagon.png");
      this.load.image("patrol", "assets/sprites/british_patrol.png");
      this.load.image("envoy_ship", "assets/sprites/envoy_ship.png");
    }
    create() {
      this.wagonSprites.clear();
      this.patrolSprites.clear();
      this.envoySprites.clear();
      this.depotToggleLabels.clear();
      this.depotCooldownBars.clear();
      this.boundHandlers = [];
      this.cameras.main.setBackgroundColor("#1c2229");
      const bg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, "map_bg");
      bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
      bg.setDepth(0);
      this.routeGfx = this.add.graphics().setDepth(5);
      this.patrolRingGfx = this.add.graphics().setDepth(8);
      this.campfireGfx = this.add.graphics().setDepth(14);
      this.campSoldiersGfx = this.add.graphics().setDepth(15);
      this.snowGfx = this.add.graphics().setDepth(40);
      const camp = this.add.image(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y, "camp_vf");
      camp.setScale(0.46).setDepth(12);
      this.createMapLabel(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y + 66, "VALLEY FORGE CAMP", "#1d3557", "#f7ecd6");
      const port = this.add.image(BRITISH_PORT_POS.x, BRITISH_PORT_POS.y, "british_port");
      port.setScale(0.42).setDepth(12);
      this.createMapLabel(BRITISH_PORT_POS.x, BRITISH_PORT_POS.y + 62, "BRITISH PHILADELPHIA", "#9e2a2b", "#fdf1e6");
      this.createMapLabel(ENVOY_END_POS.x - 36, ENVOY_END_POS.y - 42, "SEA ROUTE -> PARIS", "#1d3557", "#f7e6b7");
      for (const depot of DEPOTS) {
        this.createDepotVisual(depot);
      }
      for (const patrol of this.sim.patrols) {
        const sp = this.add.image(patrol.x, patrol.y, "patrol");
        sp.setScale(0.24).setDepth(22);
        this.patrolSprites.set(patrol.id, sp);
      }
      this.soldiers = [];
      for (let i = 0; i < 10; i++) {
        this.soldiers.push({
          angle: i / 10 * Math.PI * 2,
          radius: 30 + i % 2 * 10,
          speed: 0.7 + i % 3 * 0.15,
          duelOffset: (i % 2 === 0 ? -1 : 1) * 12
        });
      }
      this.snowflakes = [];
      for (let i = 0; i < 65; i++) {
        this.snowflakes.push({
          x: Math.random() * WORLD_WIDTH,
          y: Math.random() * WORLD_HEIGHT,
          vx: -14 - Math.random() * 18,
          vy: 18 + Math.random() * 24,
          r: 1.3 + Math.random() * 1.8,
          alpha: 0.35 + Math.random() * 0.45
        });
      }
      this.input.on("pointerdown", (pointer, currentlyOver) => {
        if (this.sim.screen !== "playing" || this.sim.paused) return;
        if (currentlyOver.length > 0) return;
        if (this.sim.selectedWagonId !== null) {
          this.sim.setWagonCustomWaypoint(this.sim.selectedWagonId, {
            x: pointer.worldX,
            y: pointer.worldY
          });
          this.audio.playSfx("ui_click", 0.55);
        }
      });
      this.subscribeSim("wagon:dispatched", (w) => {
        this.audio.playSfx("wagon_dispatch", 0.65);
        this.spawnFloatingText(w.x, w.y - 26, `Dispatching ${w.cargoLabel}`, "#f7ecd6", "#2b4c7e");
      });
      this.subscribeSim("wagon:arrived", (_w, cfg) => {
        this.audio.playSfx("wagon_arrive", 0.7);
        if (cfg) {
          const parts = [];
          if (cfg.rewards.rations) parts.push(`+${cfg.rewards.rations} Rations`);
          if (cfg.rewards.sanitation) parts.push(`+${cfg.rewards.sanitation}% Sanit.`);
          if (cfg.rewards.drill) parts.push(`+${cfg.rewards.drill}% Drill`);
          this.spawnFloatingText(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y - 46, parts.join(" "), "#f7f3d4", "#2d5a3d");
        }
      });
      this.subscribeSim("wagon:intercepted", (w) => {
        this.audio.playSfx("interception_alarm", 0.85);
        this.cameras.main.shake(260, 9e-3);
        this.spawnBurst(w.x, w.y, 12860477, 14);
        this.spawnFloatingText(w.x, w.y - 24, "CONVOY INTERCEPTED!", "#fff3e6", "#9e2a2b");
      });
      this.subscribeSim("camp:sanitation", () => {
        this.audio.playSfx("sanitation_sweep", 0.7);
        this.spawnBurst(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y, 8111592, 12);
        this.spawnFloatingText(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y - 54, "+24% Sanitation", "#eefaff", "#2b6b8a");
      });
      this.subscribeSim("camp:drill_toggle", (active) => {
        if (active) this.audio.playSfx("drill_drum", 0.75);
        else this.audio.playSfx("ui_click", 0.5);
      });
      this.subscribeSim("camp:drill_pulse", () => {
        this.audio.playSfx("drill_drum", 0.35);
      });
      this.subscribeSim("camp:duel", (duel) => {
        this.audio.playSfx("duel_shot", 0.45);
        this.spawnBurst(duel.x, duel.y, 15910258, 8);
        this.spawnFloatingText(duel.x, duel.y - 18, "DUEL! GRUMBLING!", "#fff0d6", "#9e2a2b");
      });
      this.subscribeSim("envoy:sent", (envoy) => {
        this.audio.playSfx("envoy_seal", 0.75);
        this.spawnFloatingText(envoy.x, envoy.y - 30, "Envoy to Paris!", "#fdf3dc", "#1d3557");
      });
      this.subscribeSim("envoy:resolved", (envoy, gain) => {
        this.audio.playSfx("envoy_seal", 0.85);
        this.spawnBurst(envoy.x, envoy.y, 13936707, 16);
        this.spawnFloatingText(envoy.x - 30, envoy.y - 24, `+${gain}% French Alliance!`, "#fff8dc", "#2b4c7e");
      });
      this.subscribeSim("route:toggled", (depotId) => {
        this.audio.playSfx("ui_click", 0.5);
        this.updateRouteToggleLabel(depotId);
      });
      this.subscribeSim("state:reset", () => {
        this.clearDynamicSprites();
        for (const d of DEPOTS) {
          this.updateRouteToggleLabel(d.id);
        }
      });
      this.subscribeSim("game:over", (victory) => {
        this.audio.playSfx(victory ? "victory_fanfare" : "defeat_toll", 0.85);
      });
      this.layoutViewport(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.layoutViewport(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        for (const h of this.boundHandlers) {
          this.sim.off(h.event, h.fn);
        }
        this.boundHandlers = [];
      });
    }
    subscribeSim(event, fn) {
      this.sim.on(event, fn);
      this.boundHandlers.push({ event, fn });
    }
    layoutViewport(width, height) {
      const cam = this.cameras.main;
      if (!cam) return;
      cam.setViewport(0, 0, width, height);
      const isShort = height < 460;
      const topSafe = isShort ? 44 : 66;
      const bottomSafe = isShort ? 78 : 108;
      const availW = Math.max(200, width - 16);
      const availH = Math.max(160, height - topSafe - bottomSafe);
      const zoom = Math.min(availW / WORLD_WIDTH, availH / WORLD_HEIGHT);
      cam.setZoom(zoom);
      const verticalOffsetPx = (bottomSafe - topSafe) / 2;
      const verticalOffsetWorld = verticalOffsetPx / zoom;
      cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2 + verticalOffsetWorld);
    }
    createMapLabel(x, y, text, bgHex, fgHex) {
      return this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: fgHex,
        backgroundColor: bgHex,
        padding: { left: 7, right: 7, top: 3, bottom: 3 }
      }).setOrigin(0.5).setDepth(28);
    }
    createDepotVisual(depot) {
      const sp = this.add.image(depot.pos.x, depot.pos.y, "depot");
      sp.setScale(0.34).setDepth(12);
      sp.setInteractive({ useHandCursor: true });
      sp.on("pointerdown", () => {
        if (this.sim.screen !== "playing" || this.sim.paused) return;
        const ok = this.sim.dispatchDepot(depot.id);
        if (!ok) {
          this.audio.playSfx("ui_click", 0.35);
        }
      });
      sp.on("pointerover", () => sp.setScale(0.37));
      sp.on("pointerout", () => sp.setScale(0.34));
      this.createMapLabel(depot.pos.x, depot.pos.y + 52, `${depot.shortName.toUpperCase()} \u2022 ${depot.cargoLabel}`, "#2a1e17", "#f7ecd6");
      const cdBar = this.add.graphics().setDepth(29);
      this.depotCooldownBars.set(depot.id, cdBar);
      const pill = this.add.text(depot.togglePos.x, depot.togglePos.y, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#f7ecd6",
        backgroundColor: "#2d5a3d",
        padding: { left: 6, right: 6, top: 3, bottom: 3 }
      }).setOrigin(0.5).setDepth(30).setInteractive({ useHandCursor: true });
      pill.on("pointerdown", () => {
        if (this.sim.screen !== "playing" || this.sim.paused) return;
        this.sim.toggleDepotRoute(depot.id);
      });
      this.depotToggleLabels.set(depot.id, pill);
      this.updateRouteToggleLabel(depot.id);
      pill.setInteractive(
        new import_phaser.default.Geom.Rectangle(-20, -24, Math.max(120, pill.width + 40), Math.max(64, pill.height + 48)),
        import_phaser.default.Geom.Rectangle.Contains
      );
    }
    updateRouteToggleLabel(depotId) {
      const pill = this.depotToggleLabels.get(depotId);
      if (!pill) return;
      const mode = this.sim.depotRoutes[depotId];
      if (mode === "direct") {
        pill.setText("ROUTE: DIRECT");
        pill.setStyle({ backgroundColor: "#9e5324", color: "#fff6e5" });
      } else {
        pill.setText("ROUTE: DETOUR");
        pill.setStyle({ backgroundColor: "#2d5a3d", color: "#f4f9f0" });
      }
    }
    clearDynamicSprites() {
      for (const sp of this.wagonSprites.values()) sp.destroy();
      this.wagonSprites.clear();
      for (const sp of this.envoySprites.values()) sp.destroy();
      this.envoySprites.clear();
    }
    spawnFloatingText(x, y, message, color, bg) {
      const txt = this.add.text(x, y, message, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color,
        backgroundColor: bg,
        padding: { left: 6, right: 6, top: 2, bottom: 2 }
      }).setOrigin(0.5).setDepth(50);
      this.tweens.add({
        targets: txt,
        y: y - 34,
        alpha: 0,
        duration: 1450,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    spawnBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const angle = i / count * Math.PI * 2 + Math.random() * 0.4;
        const dist = 18 + Math.random() * 34;
        const dot = this.add.circle(x, y, 3 + Math.random() * 2.5, color, 0.9).setDepth(45);
        this.tweens.add({
          targets: dot,
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist,
          alpha: 0,
          scale: 0.2,
          duration: 480 + Math.random() * 260,
          ease: "Quad.easeOut",
          onComplete: () => dot.destroy()
        });
      }
    }
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.05);
      this.animTime += dt;
      this.sim.step(dt);
      this.drawRoutes();
      this.drawPatrols();
      this.syncWagons();
      this.syncEnvoys();
      this.drawCampfireAndSoldiers(dt);
      this.drawDepotCooldowns();
      this.drawSnow(dt);
    }
    drawDashedLine(gfx, pts, dashLen, gapLen) {
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        if (len < 1) continue;
        const ux = dx / len;
        const uy = dy / len;
        let d = 0;
        while (d < len) {
          const end = Math.min(len, d + dashLen);
          gfx.beginPath();
          gfx.moveTo(a.x + ux * d, a.y + uy * d);
          gfx.lineTo(a.x + ux * end, a.y + uy * end);
          gfx.strokePath();
          d += dashLen + gapLen;
        }
      }
    }
    drawRoutes() {
      const g = this.routeGfx;
      g.clear();
      for (const d of DEPOTS) {
        const activeMode = this.sim.depotRoutes[d.id];
        const directPts = [d.pos, ...d.directWaypoints];
        const detourPts = [d.pos, ...d.detourWaypoints];
        g.lineStyle(2, 6048312, 0.25);
        this.drawDashedLine(g, activeMode === "direct" ? detourPts : directPts, 8, 8);
        const activeColor = activeMode === "direct" ? 12082212 : 2976335;
        g.lineStyle(3.5, activeColor, 0.85);
        this.drawDashedLine(g, activeMode === "direct" ? directPts : detourPts, 10, 7);
      }
      g.lineStyle(3, 2837630, 0.72);
      this.drawDashedLine(g, [ENVOY_START_POS, ENVOY_END_POS], 11, 8);
      for (const w of this.sim.wagons) {
        if (w.customDetour && w.waypointIndex < w.waypoints.length) {
          const remainingPts = [{ x: w.x, y: w.y }, ...w.waypoints.slice(w.waypointIndex)];
          g.lineStyle(3, 1920649, 0.9);
          this.drawDashedLine(g, remainingPts, 7, 5);
        }
        if (this.sim.selectedWagonId === w.id) {
          const pulse = 26 + Math.sin(this.animTime * 7) * 3;
          g.lineStyle(3, 13936707, 0.95);
          g.strokeCircle(w.x, w.y, pulse);
        }
      }
    }
    drawPatrols() {
      const g = this.patrolRingGfx;
      g.clear();
      for (const p of this.sim.patrols) {
        const pulse = 0.16 + Math.sin(this.animTime * 3.2) * 0.04;
        g.fillStyle(11872811, pulse);
        g.fillCircle(p.x, p.y, p.detectRadius);
        g.lineStyle(2, 10365483, 0.65);
        g.strokeCircle(p.x, p.y, p.detectRadius);
        const sp = this.patrolSprites.get(p.id);
        if (sp) {
          sp.setPosition(p.x, p.y);
          sp.setFlipX(Math.cos(p.angle) < 0);
        }
      }
    }
    syncWagons() {
      const liveIds = /* @__PURE__ */ new Set();
      for (const w of this.sim.wagons) {
        liveIds.add(w.id);
        let sp = this.wagonSprites.get(w.id);
        if (!sp) {
          sp = this.add.image(w.x, w.y, "wagon");
          sp.setScale(0.24).setDepth(24);
          sp.setInteractive({ useHandCursor: true });
          const wagonId = w.id;
          sp.on("pointerdown", () => {
            if (this.sim.screen !== "playing" || this.sim.paused) return;
            const nextSel = this.sim.selectedWagonId === wagonId ? null : wagonId;
            this.sim.selectWagon(nextSel);
            this.audio.playSfx("ui_click", 0.5);
          });
          this.wagonSprites.set(w.id, sp);
        }
        sp.setPosition(w.x, w.y);
        sp.setRotation(w.angle);
      }
      for (const [id, sp] of this.wagonSprites.entries()) {
        if (!liveIds.has(id)) {
          sp.destroy();
          this.wagonSprites.delete(id);
        }
      }
    }
    syncEnvoys() {
      const liveIds = /* @__PURE__ */ new Set();
      for (const e of this.sim.envoys) {
        liveIds.add(e.id);
        let sp = this.envoySprites.get(e.id);
        if (!sp) {
          sp = this.add.image(e.x, e.y, "envoy_ship");
          sp.setScale(0.26).setDepth(25);
          this.envoySprites.set(e.id, sp);
        }
        sp.setPosition(e.x, e.y);
      }
      for (const [id, sp] of this.envoySprites.entries()) {
        if (!liveIds.has(id)) {
          sp.destroy();
          this.envoySprites.delete(id);
        }
      }
    }
    drawCampfireAndSoldiers(dt) {
      const fg = this.campfireGfx;
      fg.clear();
      const flicker = 1 + Math.sin(this.animTime * 11) * 0.14 + Math.cos(this.animTime * 17) * 0.08;
      fg.fillStyle(16096813, 0.24);
      fg.fillCircle(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y, 26 * flicker);
      fg.fillStyle(16763238, 0.42);
      fg.fillCircle(VALLEY_FORGE_POS.x, VALLEY_FORGE_POS.y, 12 * flicker);
      const sg = this.campSoldiersGfx;
      sg.clear();
      for (let i = 0; i < this.soldiers.length; i++) {
        const s = this.soldiers[i];
        if (this.sim.drillActive && !this.sim.disciplineBreakdown) {
          s.angle += s.speed * 1.4 * dt;
        } else if (this.sim.disciplineBreakdown) {
          s.angle += Math.sin(this.animTime * 4 + i) * 0.8 * dt;
        } else {
          s.angle += s.speed * 0.25 * dt;
        }
        const r = this.sim.disciplineBreakdown ? s.radius + 14 : s.radius;
        const sx = VALLEY_FORGE_POS.x + Math.cos(s.angle) * r;
        const sy = VALLEY_FORGE_POS.y + Math.sin(s.angle) * (r * 0.86);
        sg.fillStyle(1914199, 1);
        sg.fillCircle(sx, sy, 3.6);
        sg.fillStyle(16050385, 1);
        sg.fillCircle(sx, sy - 1.5, 1.5);
      }
      for (const duel of this.sim.duels) {
        sg.fillStyle(1914199, 1);
        sg.fillCircle(duel.x - 10, duel.y, 4);
        sg.fillCircle(duel.x + 10, duel.y, 4);
        if (duel.timer > 1.2) {
          sg.fillStyle(16769162, 0.9);
          sg.fillCircle(duel.x, duel.y, 5);
        } else {
          sg.fillStyle(14474460, 0.65 * (duel.timer / 1.2));
          sg.fillCircle(duel.x, duel.y - (1.2 - duel.timer) * 14, 7);
        }
      }
    }
    drawDepotCooldowns() {
      for (const d of DEPOTS) {
        const g = this.depotCooldownBars.get(d.id);
        if (!g) continue;
        g.clear();
        const cd = this.sim.depotCooldowns[d.id];
        if (cd > 0) {
          const pct = cd / d.cooldownSec;
          const w = 66;
          const x = d.pos.x - w / 2;
          const y = d.pos.y + 66;
          g.fillStyle(2497300, 0.7);
          g.fillRect(x, y, w, 6);
          g.fillStyle(13936707, 0.95);
          g.fillRect(x, y, w * (1 - pct), 6);
        }
      }
    }
    drawSnow(dt) {
      const g = this.snowGfx;
      g.clear();
      for (const f of this.snowflakes) {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        if (f.x < 0) f.x += WORLD_WIDTH;
        if (f.y > WORLD_HEIGHT) {
          f.y -= WORLD_HEIGHT;
          f.x = Math.random() * WORLD_WIDTH;
        }
        g.fillStyle(16777215, f.alpha);
        g.fillCircle(f.x, f.y, f.r);
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  var CampaignSimulation = class extends eventemitter3_default {
    screen = "title";
    victory = false;
    endReason = "";
    paused = false;
    score = 0;
    day = 0;
    troops = 11e3;
    morale = 72;
    rations = 65;
    sanitation = 70;
    drill = 25;
    fatigue = 15;
    alliance = 18;
    // Saratoga turning point baseline
    rationsMode = "standard";
    drillActive = false;
    disciplineBreakdown = false;
    grumbling = false;
    selectedWagonId = null;
    depotRoutes = {
      lancaster: "direct",
      reading: "detour",
      york: "detour"
    };
    depotCooldowns = {
      lancaster: 0,
      reading: 0,
      york: 0
    };
    sanitationCooldown = 0;
    envoyCooldown = 0;
    wagons = [];
    patrols = [];
    envoys = [];
    duels = [];
    convoysDelivered = 0;
    convoysIntercepted = 0;
    envoysCompleted = 0;
    nextEntityId = 1;
    duelCooldown = 0;
    grumbleToastCooldown = 0;
    drillDrumTimer = 0;
    constructor() {
      super();
      this.reset("title");
    }
    reset(targetScreen = "playing") {
      this.screen = targetScreen;
      this.victory = false;
      this.endReason = "";
      this.paused = false;
      this.score = 0;
      this.day = 0;
      this.troops = 11e3;
      this.morale = 72;
      this.rations = 65;
      this.sanitation = 70;
      this.drill = 25;
      this.fatigue = 15;
      this.alliance = 18;
      this.rationsMode = "standard";
      this.drillActive = false;
      this.disciplineBreakdown = false;
      this.grumbling = false;
      this.selectedWagonId = null;
      this.depotRoutes = {
        lancaster: "direct",
        reading: "detour",
        york: "detour"
      };
      this.depotCooldowns = {
        lancaster: 0,
        reading: 0,
        york: 0
      };
      this.sanitationCooldown = 0;
      this.envoyCooldown = 0;
      this.wagons = [];
      this.envoys = [];
      this.duels = [];
      this.convoysDelivered = 0;
      this.convoysIntercepted = 0;
      this.envoysCompleted = 0;
      this.duelCooldown = 2;
      this.grumbleToastCooldown = 0;
      this.drillDrumTimer = 0;
      this.patrols = PATROLS.map((cfg) => ({
        id: cfg.id,
        name: cfg.name,
        x: cfg.waypoints[0].x,
        y: cfg.waypoints[0].y,
        angle: 0,
        speed: cfg.speed,
        detectRadius: cfg.detectRadius,
        waypoints: cfg.waypoints.map((p) => ({ ...p })),
        waypointIndex: 1 % cfg.waypoints.length
      }));
      this.emit("state:reset");
    }
    start() {
      this.reset("playing");
      this.emit("toast", "Winter 1777: Route supply wagons around British patrols and prepare envoys for Paris!");
    }
    setPaused(p) {
      if (this.screen !== "playing") return;
      this.paused = p;
      this.emit("pause:changed", p);
    }
    toggleDepotRoute(depotId) {
      this.depotRoutes[depotId] = this.depotRoutes[depotId] === "direct" ? "detour" : "direct";
      const label = this.depotRoutes[depotId] === "direct" ? "Direct Road (Fast, Risky)" : "Ridge Detour (Safer)";
      const cfg = DEPOTS.find((d) => d.id === depotId);
      this.emit("route:toggled", depotId, this.depotRoutes[depotId]);
      if (cfg) {
        this.emit("toast", `${cfg.shortName} route set to ${label}.`);
      }
    }
    dispatchDepot(depotId) {
      if (this.screen !== "playing" || this.paused) return false;
      if (this.depotCooldowns[depotId] > 0) return false;
      const cfg = DEPOTS.find((d) => d.id === depotId);
      if (!cfg) return false;
      const mode = this.depotRoutes[depotId];
      const pts = (mode === "direct" ? cfg.directWaypoints : cfg.detourWaypoints).map((p) => ({ ...p }));
      const wagon = {
        id: this.nextEntityId++,
        depotId,
        routeMode: mode,
        x: cfg.pos.x,
        y: cfg.pos.y,
        angle: Math.atan2(pts[0].y - cfg.pos.y, pts[0].x - cfg.pos.x),
        speed: mode === "direct" ? WAGON_BASE_SPEED : WAGON_BASE_SPEED * 0.86,
        waypoints: pts,
        waypointIndex: 0,
        customDetour: false,
        cargoLabel: cfg.cargoLabel
      };
      this.wagons.push(wagon);
      this.depotCooldowns[depotId] = cfg.cooldownSec;
      this.emit("wagon:dispatched", wagon);
      return true;
    }
    selectWagon(wagonId) {
      this.selectedWagonId = wagonId;
      this.emit("wagon:selected", wagonId);
    }
    setWagonCustomWaypoint(wagonId, target) {
      const wagon = this.wagons.find((w) => w.id === wagonId);
      if (!wagon) return false;
      const clamped = {
        x: clamp(target.x, 70, 1180),
        y: clamp(target.y, 65, 580)
      };
      wagon.waypoints = [clamped, { ...VALLEY_FORGE_POS }];
      wagon.waypointIndex = 0;
      wagon.customDetour = true;
      this.selectedWagonId = null;
      this.emit("wagon:rerouted", wagon, clamped);
      this.emit("toast", "Convoy rerouted to custom waypoint!");
      return true;
    }
    cycleRationsMode() {
      if (this.screen !== "playing" || this.paused) return;
      const order = ["half", "standard", "boost"];
      const idx = order.indexOf(this.rationsMode);
      this.rationsMode = order[(idx + 1) % order.length];
      const desc = this.rationsMode === "half" ? "Half Rations: Saves supplies, lowers morale." : this.rationsMode === "standard" ? "Standard Rations: Balanced winter upkeep." : "Boosted Rations: Restores morale & quells mutinous grumbling!";
      this.emit("rations:changed", this.rationsMode);
      this.emit("toast", desc);
    }
    orderSanitationSweep() {
      if (this.screen !== "playing" || this.paused) return false;
      if (this.sanitationCooldown > 0 || this.rations < SANITATION_COST) return false;
      this.rations = clamp(this.rations - SANITATION_COST, 0, 100);
      this.sanitation = clamp(this.sanitation + 24, 0, 100);
      this.morale = clamp(this.morale + 3, 0, 100);
      this.sanitationCooldown = SANITATION_COOLDOWN;
      this.score += 35;
      this.emit("camp:sanitation");
      this.emit("toast", "Sanitation sweep ordered! Winter fever abates (+24% Sanitation).");
      return true;
    }
    toggleDrill() {
      if (this.screen !== "playing" || this.paused) return;
      this.drillActive = !this.drillActive;
      this.emit("camp:drill_toggle", this.drillActive);
      if (this.drillActive) {
        this.emit("toast", "Baron von Steuben's drill begun! Watch camp fatigue and morale.");
      } else {
        this.emit("toast", "Drill paused \u2014 troops resting to recover fatigue.");
      }
    }
    getExpectedEnvoyGain() {
      const saratogaBase = 11;
      const moraleFactor = this.morale / 100 * 12;
      const drillFactor = this.drill / 100 * 15;
      const penalty = this.disciplineBreakdown ? 0.55 : 1;
      return Math.round((saratogaBase + moraleFactor + drillFactor) * penalty);
    }
    sendParisEnvoy() {
      if (this.screen !== "playing" || this.paused) return false;
      if (this.envoyCooldown > 0 || this.rations < ENVOY_COST) return false;
      this.rations = clamp(this.rations - ENVOY_COST, 0, 100);
      this.envoyCooldown = ENVOY_COOLDOWN;
      const expectedGain = this.getExpectedEnvoyGain();
      const envoy = {
        id: this.nextEntityId++,
        x: ENVOY_START_POS.x,
        y: ENVOY_START_POS.y,
        progress: 0,
        startPos: { ...ENVOY_START_POS },
        endPos: { ...ENVOY_END_POS },
        expectedGain
      };
      this.envoys.push(envoy);
      this.emit("envoy:sent", envoy);
      this.emit("toast", `Diplomatic envoy dispatched to Paris! Projected Alliance gain: +${expectedGain}%.`);
      return true;
    }
    step(rawDt) {
      const dt = Math.min(Math.max(rawDt, 0), 0.1);
      if (dt <= 0) return;
      this.updatePatrols(dt, this.screen === "playing" ? 1 : 0.65);
      if (this.screen !== "playing" || this.paused) return;
      this.day += dt / SECONDS_PER_DAY;
      for (const id of ["lancaster", "reading", "york"]) {
        this.depotCooldowns[id] = Math.max(0, this.depotCooldowns[id] - dt);
      }
      this.sanitationCooldown = Math.max(0, this.sanitationCooldown - dt);
      this.envoyCooldown = Math.max(0, this.envoyCooldown - dt);
      this.grumbleToastCooldown = Math.max(0, this.grumbleToastCooldown - dt);
      const rationsDrain = this.rationsMode === "half" ? 0.95 : this.rationsMode === "standard" ? 1.85 : 3.25;
      const drillExtraRations = this.drillActive ? 0.65 : 0;
      this.rations = clamp(this.rations - (rationsDrain + drillExtraRations) * dt, 0, 100);
      this.sanitation = clamp(this.sanitation - 1.35 * dt, 0, 100);
      let moraleDelta = 0;
      if (this.rations <= 2) {
        moraleDelta -= 4.2;
        this.troops = Math.max(0, this.troops - 48 * dt);
      } else if (this.rationsMode === "half") {
        moraleDelta -= 1.35;
      } else if (this.rationsMode === "boost") {
        moraleDelta += 2.35;
      } else {
        moraleDelta -= 0.18;
      }
      if (this.sanitation < 40) {
        const severity = (40 - this.sanitation) / 40;
        moraleDelta -= 1.8 * severity;
        this.troops = Math.max(0, this.troops - (24 + 55 * severity) * dt);
      }
      const shouldBreakDown = this.morale < 44 || this.drillActive && this.fatigue > 72 || this.grumbling && this.rationsMode !== "boost" && this.morale < 56;
      if (shouldBreakDown && !this.disciplineBreakdown) {
        this.disciplineBreakdown = true;
        this.grumbling = true;
        this.emit("camp:breakdown", true);
        if (this.grumbleToastCooldown <= 0) {
          this.emit("toast", "Discipline breaking down! Troops grumbling & dueling \u2014 Boost Rations!");
          this.grumbleToastCooldown = 8;
        }
      } else if (this.disciplineBreakdown && this.morale >= 54 && this.fatigue < 62) {
        this.disciplineBreakdown = false;
        this.grumbling = false;
        this.emit("camp:breakdown", false);
        this.emit("toast", "Order restored in Valley Forge camp!");
      }
      if (this.rationsMode === "boost" && this.grumbling && this.rations > 8) {
        moraleDelta += 1.6;
        if (this.morale >= 48) {
          this.grumbling = false;
        }
      }
      if (this.drillActive) {
        const trainingRate = this.disciplineBreakdown ? 0.65 : 2.6;
        const fatigueRate = this.disciplineBreakdown ? 4.4 : 2.5;
        this.drill = clamp(this.drill + trainingRate * dt, 0, 100);
        this.fatigue = clamp(this.fatigue + fatigueRate * dt, 0, 100);
        if (!this.disciplineBreakdown) {
          moraleDelta += 0.35;
        } else {
          moraleDelta -= 0.8;
        }
        this.drillDrumTimer -= dt;
        if (this.drillDrumTimer <= 0) {
          this.drillDrumTimer = 4.2;
          this.emit("camp:drill_pulse");
        }
      } else {
        this.fatigue = clamp(this.fatigue - 3.6 * dt, 0, 100);
      }
      this.morale = clamp(this.morale + moraleDelta * dt, 0, 100);
      this.updateDuels(dt);
      this.updateWagons(dt);
      this.updateEnvoys(dt);
      this.score += dt * (this.morale > 55 ? 2.2 : 0.8);
      if (this.alliance >= 100) {
        this.finishGame(
          true,
          "France has signed the Treaty of Alliance! French warships and funds now sail for Yorktown."
        );
        return;
      }
      if (this.morale <= 0) {
        this.finishGame(
          false,
          "Army morale collapsed in the snows of Valley Forge before French aid could be secured."
        );
        return;
      }
      if (this.troops <= 1500) {
        this.finishGame(
          false,
          "Winter sickness and starvation depleted the Continental ranks beyond recovery."
        );
        return;
      }
      if (this.day >= WINTER_TOTAL_DAYS) {
        if (this.alliance >= 80) {
          this.finishGame(
            true,
            "Spring arrives at Valley Forge! Your disciplined army marches out with French support toward Yorktown."
          );
        } else {
          this.finishGame(
            false,
            "Spring arrived before the Franco-American alliance was sealed in Paris."
          );
        }
      }
    }
    updatePatrols(dt, speedMult) {
      const winterEscalation = 1 + Math.min(0.28, this.day / WINTER_TOTAL_DAYS * 0.28);
      for (const p of this.patrols) {
        const target = p.waypoints[p.waypointIndex];
        const dx = target.x - p.x;
        const dy = target.y - p.y;
        const dist = Math.hypot(dx, dy);
        const stepDist = p.speed * speedMult * winterEscalation * dt;
        if (dist <= stepDist || dist < 2) {
          p.x = target.x;
          p.y = target.y;
          p.waypointIndex = (p.waypointIndex + 1) % p.waypoints.length;
        } else {
          p.angle = Math.atan2(dy, dx);
          p.x += dx / dist * stepDist;
          p.y += dy / dist * stepDist;
        }
      }
    }
    updateWagons(dt) {
      const remaining = [];
      for (const w of this.wagons) {
        const target = w.waypoints[w.waypointIndex];
        if (!target) continue;
        const dx = target.x - w.x;
        const dy = target.y - w.y;
        const dist = Math.hypot(dx, dy);
        const stepDist = w.speed * dt;
        if (dist <= stepDist || dist < 4) {
          w.x = target.x;
          w.y = target.y;
          w.waypointIndex++;
        } else {
          w.angle = Math.atan2(dy, dx);
          w.x += dx / dist * stepDist;
          w.y += dy / dist * stepDist;
        }
        let intercepted = false;
        for (const p of this.patrols) {
          if (Math.hypot(w.x - p.x, w.y - p.y) <= p.detectRadius) {
            intercepted = true;
            break;
          }
        }
        if (intercepted) {
          this.convoysIntercepted++;
          this.morale = clamp(this.morale - 14, 0, 100);
          this.rations = clamp(this.rations - 12, 0, 100);
          if (this.selectedWagonId === w.id) this.selectedWagonId = null;
          this.emit("wagon:intercepted", w);
          this.emit(
            "toast",
            `CONVOY INTERCEPTED! British patrol seized ${w.cargoLabel} (-14% Morale, -12 Rations)!`
          );
          continue;
        }
        if (w.waypointIndex >= w.waypoints.length) {
          this.convoysDelivered++;
          const cfg = DEPOTS.find((d) => d.id === w.depotId);
          if (cfg) {
            this.rations = clamp(this.rations + cfg.rewards.rations, 0, 100);
            this.morale = clamp(this.morale + cfg.rewards.morale, 0, 100);
            this.sanitation = clamp(this.sanitation + cfg.rewards.sanitation, 0, 100);
            this.drill = clamp(this.drill + cfg.rewards.drill, 0, 100);
          }
          this.score += 90;
          if (this.selectedWagonId === w.id) this.selectedWagonId = null;
          this.emit("wagon:arrived", w, cfg);
          continue;
        }
        remaining.push(w);
      }
      this.wagons = remaining;
    }
    updateEnvoys(dt) {
      const active = [];
      for (const e of this.envoys) {
        e.progress += dt / ENVOY_TRAVEL_TIME;
        const t = clamp(e.progress, 0, 1);
        e.x = e.startPos.x + (e.endPos.x - e.startPos.x) * t;
        e.y = e.startPos.y + (e.endPos.y - e.startPos.y) * t + Math.sin(t * Math.PI) * -14;
        if (e.progress >= 1) {
          this.envoysCompleted++;
          const gain = e.expectedGain;
          this.alliance = clamp(this.alliance + gain, 0, 100);
          const aidRations = Math.round(8 + gain * 0.35);
          this.rations = clamp(this.rations + aidRations, 0, 100);
          this.morale = clamp(this.morale + 5, 0, 100);
          this.score += 180 + gain * 6;
          this.emit("envoy:resolved", e, gain, aidRations);
          this.emit(
            "toast",
            `Paris Envoy succeeded! +${gain}% French Alliance & +${aidRations} Rations in French aid!`
          );
        } else {
          active.push(e);
        }
      }
      this.envoys = active;
    }
    updateDuels(dt) {
      for (const d of this.duels) {
        d.timer -= dt;
      }
      this.duels = this.duels.filter((d) => d.timer > 0);
      if (this.disciplineBreakdown) {
        this.duelCooldown -= dt;
        if (this.duelCooldown <= 0) {
          this.duelCooldown = 2.8;
          const angle = this.nextEntityId * 1.7 % (Math.PI * 2);
          const duel = {
            id: this.nextEntityId++,
            x: VALLEY_FORGE_POS.x + Math.cos(angle) * 52,
            y: VALLEY_FORGE_POS.y + Math.sin(angle) * 44,
            timer: 1.8
          };
          this.duels.push(duel);
          this.emit("camp:duel", duel);
        }
      }
    }
    finishGame(victory, reason) {
      this.screen = "gameover";
      this.victory = victory;
      this.endReason = reason;
      if (victory) {
        this.score += Math.round(this.morale * 8 + this.drill * 6 + this.troops * 0.08);
      }
      this.emit("game:over", victory, reason);
    }
    getSnapshot() {
      return {
        screen: this.screen,
        victory: this.victory,
        endReason: this.endReason,
        paused: this.paused,
        score: Math.round(this.score),
        lives: Math.max(0, Math.ceil(this.morale / 25)),
        day: Math.floor(this.day),
        maxDays: WINTER_TOTAL_DAYS,
        dateLabel: formatWinterDate(this.day),
        troops: Math.round(this.troops),
        morale: Math.round(this.morale),
        rations: Math.round(this.rations),
        sanitation: Math.round(this.sanitation),
        drill: Math.round(this.drill),
        fatigue: Math.round(this.fatigue),
        alliance: Math.round(this.alliance),
        rationsMode: this.rationsMode,
        drillActive: this.drillActive,
        disciplineBreakdown: this.disciplineBreakdown,
        grumbling: this.grumbling,
        selectedWagonId: this.selectedWagonId,
        depotRoutes: { ...this.depotRoutes },
        depotCooldowns: { ...this.depotCooldowns },
        sanitationCooldown: Number(this.sanitationCooldown.toFixed(1)),
        envoyCooldown: Number(this.envoyCooldown.toFixed(1)),
        convoysDelivered: this.convoysDelivered,
        convoysIntercepted: this.convoysIntercepted,
        envoysCompleted: this.envoysCompleted,
        player: {
          x: VALLEY_FORGE_POS.x,
          y: VALLEY_FORGE_POS.y,
          wagons: this.wagons.length
        }
      };
    }
  };

  // src/ui.ts
  var CampaignUI = class {
    sim;
    audio;
    toastTimeout = null;
    bestScore = 0;
    topBar = document.getElementById("top-bar");
    middleStrip = document.getElementById("middle-strip");
    bottomDock = document.getElementById("bottom-dock");
    titleModal = document.getElementById("title-modal");
    endModal = document.getElementById("end-modal");
    hudDate = document.getElementById("hud-date");
    hudTroops = document.getElementById("hud-troops");
    hudFatigue = document.getElementById("hud-fatigue");
    valMorale = document.getElementById("val-morale");
    barMorale = document.getElementById("bar-morale");
    valRations = document.getElementById("val-rations");
    barRations = document.getElementById("bar-rations");
    valSanitation = document.getElementById("val-sanitation");
    barSanitation = document.getElementById("bar-sanitation");
    valDrill = document.getElementById("val-drill");
    barDrill = document.getElementById("bar-drill");
    valAlliance = document.getElementById("val-alliance");
    barAlliance = document.getElementById("bar-alliance");
    disciplineBanner = document.getElementById("discipline-banner");
    selectionHint = document.getElementById("selection-hint");
    eventToast = document.getElementById("event-toast");
    btnStart = document.getElementById("btn-start");
    btnRestart = document.getElementById("btn-restart");
    btnPause = document.getElementById("btn-pause");
    btnMute = document.getElementById("btn-mute");
    btnDepotLancaster = document.getElementById("btn-depot-lancaster");
    btnDepotReading = document.getElementById("btn-depot-reading");
    btnDepotYork = document.getElementById("btn-depot-york");
    btnRationsMode = document.getElementById("btn-rations-mode");
    lblRationsMode = document.getElementById("lbl-rations-mode");
    subRationsMode = document.getElementById("sub-rations-mode");
    btnSanitation = document.getElementById("btn-sanitation");
    btnDrill = document.getElementById("btn-drill");
    btnEnvoy = document.getElementById("btn-envoy");
    subEnvoy = document.getElementById("sub-envoy");
    endEyebrow = document.getElementById("end-eyebrow");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endDate = document.getElementById("end-date");
    endAlliance = document.getElementById("end-alliance");
    endDelivered = document.getElementById("end-delivered");
    endScore = document.getElementById("end-score");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      void loadState("valley_forge_save_v1", { bestScore: 0 }).then((data) => {
        this.bestScore = data.bestScore || 0;
      });
      this.bindControls();
      this.bindSimEvents();
      this.render();
    }
    bindControls() {
      const startGame = () => {
        void this.audio.unlockAndStartBgm();
        this.audio.playSfx("ui_click", 0.6);
        this.sim.start();
        this.render();
      };
      this.btnStart.addEventListener("click", startGame);
      this.btnRestart.addEventListener("click", startGame);
      this.btnPause.addEventListener("click", () => {
        this.audio.playSfx("ui_click", 0.5);
        this.sim.setPaused(!this.sim.paused);
        this.render();
      });
      this.btnMute.addEventListener("click", () => {
        void this.audio.unlockAndStartBgm();
        this.audio.toggleMute();
        this.render();
      });
      const wireDepot = (btn, id) => {
        btn.addEventListener("click", () => {
          void this.audio.unlockAndStartBgm();
          this.sim.dispatchDepot(id);
          this.render();
        });
      };
      wireDepot(this.btnDepotLancaster, "lancaster");
      wireDepot(this.btnDepotReading, "reading");
      wireDepot(this.btnDepotYork, "york");
      this.btnRationsMode.addEventListener("click", () => {
        this.audio.playSfx("ui_click", 0.5);
        this.sim.cycleRationsMode();
        this.render();
      });
      this.btnSanitation.addEventListener("click", () => {
        this.sim.orderSanitationSweep();
        this.render();
      });
      this.btnDrill.addEventListener("click", () => {
        this.sim.toggleDrill();
        this.render();
      });
      this.btnEnvoy.addEventListener("click", () => {
        this.sim.sendParisEnvoy();
        this.render();
      });
    }
    bindSimEvents() {
      this.sim.on("toast", (msg) => {
        this.showToast(msg);
      });
      this.sim.on("game:over", (victory, reason) => {
        const snap = this.sim.getSnapshot();
        if (snap.score > this.bestScore) {
          this.bestScore = snap.score;
          void saveState("valley_forge_save_v1", { bestScore: this.bestScore });
        }
        this.endEyebrow.textContent = victory ? "Victory \u2022 Road to Yorktown" : "Campaign Lost";
        this.endTitle.textContent = victory ? "Franco-American Alliance Secured!" : "Valley Forge Winter Overwhelmed";
        this.endDesc.textContent = reason;
        this.endDate.textContent = snap.dateLabel;
        this.endAlliance.textContent = `${snap.alliance}%`;
        this.endDelivered.textContent = `${snap.convoysDelivered}`;
        this.endScore.textContent = `${snap.score} (Best: ${this.bestScore})`;
        this.render();
      });
    }
    showToast(msg) {
      this.eventToast.textContent = msg;
      this.eventToast.classList.remove("hud-hidden");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.eventToast.classList.add("hud-hidden");
      }, 3600);
    }
    render() {
      const s = this.sim.getSnapshot();
      const isPlaying = s.screen === "playing";
      this.titleModal.classList.toggle("hud-hidden", s.screen !== "title");
      this.endModal.classList.toggle("hud-hidden", s.screen !== "gameover");
      this.topBar.classList.toggle("hud-hidden", !isPlaying);
      this.middleStrip.classList.toggle("hud-hidden", !isPlaying);
      this.bottomDock.classList.toggle("hud-hidden", !isPlaying);
      if (!isPlaying) return;
      this.hudDate.textContent = s.dateLabel;
      this.hudTroops.textContent = `Troops: ${s.troops.toLocaleString()}`;
      this.hudFatigue.textContent = `Fatigue: ${s.fatigue}%`;
      this.valMorale.textContent = `${s.morale}%`;
      this.barMorale.style.width = `${s.morale}%`;
      this.barMorale.classList.toggle("warn", s.morale < 55 && s.morale >= 35);
      this.barMorale.classList.toggle("danger", s.morale < 35);
      this.valRations.textContent = `${s.rations}`;
      this.barRations.style.width = `${s.rations}%`;
      this.valSanitation.textContent = `${s.sanitation}%`;
      this.barSanitation.style.width = `${s.sanitation}%`;
      this.valDrill.textContent = `${s.drill}%`;
      this.barDrill.style.width = `${s.drill}%`;
      this.valAlliance.textContent = `${s.alliance}%`;
      this.barAlliance.style.width = `${s.alliance}%`;
      this.disciplineBanner.classList.toggle("hud-hidden", !s.disciplineBreakdown);
      this.selectionHint.classList.toggle("hud-hidden", s.selectedWagonId === null);
      this.btnPause.textContent = s.paused ? "Resume" : "Pause";
      this.btnMute.textContent = this.audio.isMuted() ? "Muted" : "Sound";
      const updateDepotBtn = (btn, id, cargo) => {
        const cd = s.depotCooldowns[id];
        btn.disabled = cd > 0 || s.paused;
        const sub = btn.querySelector(".btn-sub");
        if (sub) {
          sub.textContent = cd > 0 ? `Ready in ${Math.ceil(cd)}s` : `${cargo} (${s.depotRoutes[id]})`;
        }
      };
      updateDepotBtn(this.btnDepotLancaster, "lancaster", "Rations");
      updateDepotBtn(this.btnDepotReading, "reading", "Wood");
      updateDepotBtn(this.btnDepotYork, "york", "Gear");
      if (s.rationsMode === "half") {
        this.lblRationsMode.textContent = "Half Rations";
        this.subRationsMode.textContent = "Saves food";
        this.btnRationsMode.classList.remove("active");
      } else if (s.rationsMode === "standard") {
        this.lblRationsMode.textContent = "Standard Rations";
        this.subRationsMode.textContent = "Balanced";
        this.btnRationsMode.classList.remove("active");
      } else {
        this.lblRationsMode.textContent = "Boost Rations";
        this.subRationsMode.textContent = "Quells unrest";
        this.btnRationsMode.classList.add("active");
      }
      this.btnRationsMode.classList.toggle("btn-alert", s.disciplineBreakdown && s.rationsMode !== "boost");
      this.btnSanitation.disabled = s.sanitationCooldown > 0 || s.rations < SANITATION_COST || s.paused;
      const sanSub = this.btnSanitation.querySelector(".btn-sub");
      if (sanSub) {
        sanSub.textContent = s.sanitationCooldown > 0 ? `Wait ${Math.ceil(s.sanitationCooldown)}s` : `-${SANITATION_COST} Rations`;
      }
      this.btnDrill.classList.toggle("active", s.drillActive);
      const drillSub = this.btnDrill.querySelector(".btn-sub");
      if (drillSub) {
        drillSub.textContent = s.drillActive ? "Drilling (Tap stop)" : "+Drill / +Fatigue";
      }
      const expectedGain = this.sim.getExpectedEnvoyGain();
      this.btnEnvoy.disabled = s.envoyCooldown > 0 || s.rations < ENVOY_COST || s.paused;
      this.subEnvoy.textContent = s.envoyCooldown > 0 ? `Next in ${Math.ceil(s.envoyCooldown)}s` : `+${expectedGain}% (-${ENVOY_COST} Rations)`;
    }
  };

  // src/main.ts
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const sim = new CampaignSimulation();
    const audio = new CampaignAudio();
    const ui = new CampaignUI(sim, audio);
    const scene = new CampaignScene();
    scene.bindContext(sim, audio);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1c2229",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [scene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          sim.setPaused(true);
        });
      }
    });
    window.setInterval(() => {
      ui.render();
    }, 120);
    window.addEventListener("keydown", (e) => {
      if (sim.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        void audio.unlockAndStartBgm();
        sim.start();
        ui.render();
        return;
      }
      if (sim.screen !== "playing") return;
      const k = e.key.toLowerCase();
      if (k === "1") sim.dispatchDepot("lancaster");
      else if (k === "2") sim.dispatchDepot("reading");
      else if (k === "3") sim.dispatchDepot("york");
      else if (k === "r") sim.cycleRationsMode();
      else if (k === "s") sim.orderSanitationSweep();
      else if (k === "d") sim.toggleDrill();
      else if (k === "e") sim.sendParisEnvoy();
      else if (k === "p" || k === " ") {
        e.preventDefault();
        sim.setPaused(!sim.paused);
      } else if (k === "m") {
        audio.toggleMute();
      } else {
        return;
      }
      ui.render();
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        ui.render();
      },
      pause() {
        sim.setPaused(true);
        ui.render();
      },
      resume() {
        sim.setPaused(false);
        ui.render();
      },
      start() {
        sim.start();
        ui.render();
      },
      restart() {
        sim.start();
        ui.render();
      },
      dispatchDepot(id) {
        const ok = sim.dispatchDepot(id);
        ui.render();
        return ok;
      },
      toggleDepotRoute(id) {
        sim.toggleDepotRoute(id);
        ui.render();
      },
      cycleRations() {
        sim.cycleRationsMode();
        ui.render();
      },
      orderSanitation() {
        const ok = sim.orderSanitationSweep();
        ui.render();
        return ok;
      },
      toggleDrill() {
        sim.toggleDrill();
        ui.render();
      },
      sendEnvoy() {
        const ok = sim.sendParisEnvoy();
        ui.render();
        return ok;
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVA4dUp3RC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvQ2FtcGFpZ25TY2VuZS50cyIsICIuLi9zcmMvY29uZmlnLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3VpLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBDYW1wYWlnbkF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBDYW1wYWlnblNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQ2FtcGFpZ25TY2VuZSc7XG5pbXBvcnQgeyBDYW1wYWlnblNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgQ2FtcGFpZ25VSSB9IGZyb20gJy4vdWknO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICB0cnkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9IGNhdGNoIHtcbiAgICAvLyBQcm9jZWVkIGV2ZW4gaWYgZm9udCBBUEkgaXMgdW5hdmFpbGFibGVcbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBDYW1wYWlnblNpbXVsYXRpb24oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgQ2FtcGFpZ25BdWRpbygpO1xuICBjb25zdCB1aSA9IG5ldyBDYW1wYWlnblVJKHNpbSwgYXVkaW8pO1xuICBjb25zdCBzY2VuZSA9IG5ldyBDYW1wYWlnblNjZW5lKCk7XG4gIHNjZW5lLmJpbmRDb250ZXh0KHNpbSwgYXVkaW8pO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzFjMjIyOScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW3NjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzaW0uc2V0UGF1c2VkKHRydWUpO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcblxuICAvLyBSZWZyZXNoIERPTSBIVUQgY2xlYW5seSBhdCB+MTAgSHogKGFuZCBpbW1lZGlhdGVseSBvbiBhY3Rpb25zKVxuICB3aW5kb3cuc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgIHVpLnJlbmRlcigpO1xuICB9LCAxMjApO1xuXG4gIC8vIEtleWJvYXJkIHNob3J0Y3V0cyBmb3IgZGVza3RvcCBwbGF5ZXJzXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICBpZiAoc2ltLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHZvaWQgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpbS5zdGFydCgpO1xuICAgICAgdWkucmVuZGVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChzaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGNvbnN0IGsgPSBlLmtleS50b0xvd2VyQ2FzZSgpO1xuICAgIGlmIChrID09PSAnMScpIHNpbS5kaXNwYXRjaERlcG90KCdsYW5jYXN0ZXInKTtcbiAgICBlbHNlIGlmIChrID09PSAnMicpIHNpbS5kaXNwYXRjaERlcG90KCdyZWFkaW5nJyk7XG4gICAgZWxzZSBpZiAoayA9PT0gJzMnKSBzaW0uZGlzcGF0Y2hEZXBvdCgneW9yaycpO1xuICAgIGVsc2UgaWYgKGsgPT09ICdyJykgc2ltLmN5Y2xlUmF0aW9uc01vZGUoKTtcbiAgICBlbHNlIGlmIChrID09PSAncycpIHNpbS5vcmRlclNhbml0YXRpb25Td2VlcCgpO1xuICAgIGVsc2UgaWYgKGsgPT09ICdkJykgc2ltLnRvZ2dsZURyaWxsKCk7XG4gICAgZWxzZSBpZiAoayA9PT0gJ2UnKSBzaW0uc2VuZFBhcmlzRW52b3koKTtcbiAgICBlbHNlIGlmIChrID09PSAncCcgfHwgayA9PT0gJyAnKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBzaW0uc2V0UGF1c2VkKCFzaW0ucGF1c2VkKTtcbiAgICB9IGVsc2UgaWYgKGsgPT09ICdtJykge1xuICAgICAgYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHVpLnJlbmRlcigpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBkZWJ1ZyAmIHBsYXl0ZXN0IGhhbmRsZVxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4wNSkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoZHQpO1xuICAgICAgfVxuICAgICAgdWkucmVuZGVyKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICB1aS5yZW5kZXIoKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgICAgdWkucmVuZGVyKCk7XG4gICAgfSxcbiAgICBzdGFydCgpIHtcbiAgICAgIHNpbS5zdGFydCgpO1xuICAgICAgdWkucmVuZGVyKCk7XG4gICAgfSxcbiAgICByZXN0YXJ0KCkge1xuICAgICAgc2ltLnN0YXJ0KCk7XG4gICAgICB1aS5yZW5kZXIoKTtcbiAgICB9LFxuICAgIGRpc3BhdGNoRGVwb3QoaWQpIHtcbiAgICAgIGNvbnN0IG9rID0gc2ltLmRpc3BhdGNoRGVwb3QoaWQpO1xuICAgICAgdWkucmVuZGVyKCk7XG4gICAgICByZXR1cm4gb2s7XG4gICAgfSxcbiAgICB0b2dnbGVEZXBvdFJvdXRlKGlkKSB7XG4gICAgICBzaW0udG9nZ2xlRGVwb3RSb3V0ZShpZCk7XG4gICAgICB1aS5yZW5kZXIoKTtcbiAgICB9LFxuICAgIGN5Y2xlUmF0aW9ucygpIHtcbiAgICAgIHNpbS5jeWNsZVJhdGlvbnNNb2RlKCk7XG4gICAgICB1aS5yZW5kZXIoKTtcbiAgICB9LFxuICAgIG9yZGVyU2FuaXRhdGlvbigpIHtcbiAgICAgIGNvbnN0IG9rID0gc2ltLm9yZGVyU2FuaXRhdGlvblN3ZWVwKCk7XG4gICAgICB1aS5yZW5kZXIoKTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICAgIHRvZ2dsZURyaWxsKCkge1xuICAgICAgc2ltLnRvZ2dsZURyaWxsKCk7XG4gICAgICB1aS5yZW5kZXIoKTtcbiAgICB9LFxuICAgIHNlbmRFbnZveSgpIHtcbiAgICAgIGNvbnN0IG9rID0gc2ltLnNlbmRQYXJpc0Vudm95KCk7XG4gICAgICB1aS5yZW5kZXIoKTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL3ZhbGxleV9mb3JnZV9iZ20ubXAzJyxcbiAgdWlfY2xpY2s6ICdhc3NldHMvYXVkaW8vdWlfY2xpY2sud2F2JyxcbiAgd2Fnb25fZGlzcGF0Y2g6ICdhc3NldHMvYXVkaW8vd2Fnb25fZGlzcGF0Y2gud2F2JyxcbiAgd2Fnb25fYXJyaXZlOiAnYXNzZXRzL2F1ZGlvL3dhZ29uX2Fycml2ZS53YXYnLFxuICBpbnRlcmNlcHRpb25fYWxhcm06ICdhc3NldHMvYXVkaW8vaW50ZXJjZXB0aW9uX2FsYXJtLndhdicsXG4gIGRyaWxsX2RydW06ICdhc3NldHMvYXVkaW8vZHJpbGxfZHJ1bS53YXYnLFxuICBzYW5pdGF0aW9uX3N3ZWVwOiAnYXNzZXRzL2F1ZGlvL3Nhbml0YXRpb25fc3dlZXAud2F2JyxcbiAgZW52b3lfc2VhbDogJ2Fzc2V0cy9hdWRpby9lbnZveV9zZWFsLndhdicsXG4gIGR1ZWxfc2hvdDogJ2Fzc2V0cy9hdWRpby9kdWVsX3Nob3Qud2F2JyxcbiAgdmljdG9yeV9mYW5mYXJlOiAnYXNzZXRzL2F1ZGlvL3ZpY3RvcnlfZmFuZmFyZS53YXYnLFxuICBkZWZlYXRfdG9sbDogJ2Fzc2V0cy9hdWRpby9kZWZlYXRfdG9sbC53YXYnLFxufTtcblxuZXhwb3J0IGNsYXNzIENhbXBhaWduQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICd2YWxsZXlfZm9yZ2VfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA3MCxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHVubG9ja0FuZFN0YXJ0QmdtKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZChUUkFDS1MpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNiwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheVNmeChrZXk6IGtleW9mIHR5cGVvZiBUUkFDS1MsIHZvbHVtZT86IG51bWJlciwgaml0dGVyID0gMC4wNCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeChrZXksIHsgdm9sdW1lLCBqaXR0ZXIgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7XG4gIEJSSVRJU0hfUE9SVF9QT1MsXG4gIERFUE9UUyxcbiAgRU5WT1lfRU5EX1BPUyxcbiAgRU5WT1lfU1RBUlRfUE9TLFxuICBWQUxMRVlfRk9SR0VfUE9TLFxuICBXT1JMRF9IRUlHSFQsXG4gIFdPUkxEX1dJRFRILFxufSBmcm9tICcuLi9jb25maWcnO1xuaW1wb3J0IHR5cGUgeyBDYW1wYWlnbkF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBDYW1wYWlnblNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgRGVwb3RDb25maWcsIERlcG90SWQsIER1ZWxFdmVudCwgRW52b3lTaGlwRW50aXR5LCBWZWMyLCBXYWdvbkVudGl0eSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFNub3dmbGFrZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICByOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBDYW1wU29sZGllciB7XG4gIGFuZ2xlOiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xuICBkdWVsT2Zmc2V0OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBDYW1wYWlnblNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBDYW1wYWlnblNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW8hOiBDYW1wYWlnbkF1ZGlvO1xuXG4gIHByaXZhdGUgcm91dGVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcGF0cm9sUmluZ0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjYW1wZmlyZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjYW1wU29sZGllcnNHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc25vd0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIHdhZ29uU3ByaXRlcyA9IG5ldyBNYXA8bnVtYmVyLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgcGF0cm9sU3ByaXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgZW52b3lTcHJpdGVzID0gbmV3IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBkZXBvdFRvZ2dsZUxhYmVscyA9IG5ldyBNYXA8RGVwb3RJZCwgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ+KCk7XG4gIHByaXZhdGUgZGVwb3RDb29sZG93bkJhcnMgPSBuZXcgTWFwPERlcG90SWQsIFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcz4oKTtcblxuICBwcml2YXRlIHNub3dmbGFrZXM6IFNub3dmbGFrZVtdID0gW107XG4gIHByaXZhdGUgc29sZGllcnM6IENhbXBTb2xkaWVyW10gPSBbXTtcbiAgcHJpdmF0ZSBhbmltVGltZSA9IDA7XG5cbiAgcHJpdmF0ZSBib3VuZEhhbmRsZXJzOiBBcnJheTx7IGV2ZW50OiBzdHJpbmc7IGZuOiAoLi4uYXJnczogYW55W10pID0+IHZvaWQgfT4gPSBbXTtcbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnQ2FtcGFpZ25TY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZENvbnRleHQoc2ltOiBDYW1wYWlnblNpbXVsYXRpb24sIGF1ZGlvOiBDYW1wYWlnbkF1ZGlvKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYXBfYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL3ZhbGxleV9mb3JnZV9tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYW1wX3ZmJywgJ2Fzc2V0cy9zcHJpdGVzL2NhbXBfdmFsbGV5X2ZvcmdlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZGVwb3QnLCAnYXNzZXRzL3Nwcml0ZXMvc3VwcGx5X2RlcG90LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYnJpdGlzaF9wb3J0JywgJ2Fzc2V0cy9zcHJpdGVzL2JyaXRpc2hfcG9ydC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dhZ29uJywgJ2Fzc2V0cy9zcHJpdGVzL3N1cHBseV93YWdvbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BhdHJvbCcsICdhc3NldHMvc3ByaXRlcy9icml0aXNoX3BhdHJvbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Vudm95X3NoaXAnLCAnYXNzZXRzL3Nwcml0ZXMvZW52b3lfc2hpcC5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy53YWdvblNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLnBhdHJvbFNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmVudm95U3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuZGVwb3RUb2dnbGVMYWJlbHMuY2xlYXIoKTtcbiAgICB0aGlzLmRlcG90Q29vbGRvd25CYXJzLmNsZWFyKCk7XG4gICAgdGhpcy5ib3VuZEhhbmRsZXJzID0gW107XG5cbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoJyMxYzIyMjknKTtcblxuICAgIC8vIDEuIFBhcmNobWVudCBDYW1wYWlnbiBNYXAgQmFja2dyb3VuZFxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuaW1hZ2UoV09STERfV0lEVEggLyAyLCBXT1JMRF9IRUlHSFQgLyAyLCAnbWFwX2JnJyk7XG4gICAgYmcuc2V0RGlzcGxheVNpemUoV09STERfV0lEVEgsIFdPUkxEX0hFSUdIVCk7XG4gICAgYmcuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBHcmFwaGljcyBMYXllcnNcbiAgICB0aGlzLnJvdXRlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcbiAgICB0aGlzLnBhdHJvbFJpbmdHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDgpO1xuICAgIHRoaXMuY2FtcGZpcmVHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE0KTtcbiAgICB0aGlzLmNhbXBTb2xkaWVyc0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTUpO1xuICAgIHRoaXMuc25vd0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNDApO1xuXG4gICAgLy8gMy4gVmFsbGV5IEZvcmdlIENhbXBcbiAgICBjb25zdCBjYW1wID0gdGhpcy5hZGQuaW1hZ2UoVkFMTEVZX0ZPUkdFX1BPUy54LCBWQUxMRVlfRk9SR0VfUE9TLnksICdjYW1wX3ZmJyk7XG4gICAgY2FtcC5zZXRTY2FsZSgwLjQ2KS5zZXREZXB0aCgxMik7XG4gICAgdGhpcy5jcmVhdGVNYXBMYWJlbChWQUxMRVlfRk9SR0VfUE9TLngsIFZBTExFWV9GT1JHRV9QT1MueSArIDY2LCAnVkFMTEVZIEZPUkdFIENBTVAnLCAnIzFkMzU1NycsICcjZjdlY2Q2Jyk7XG5cbiAgICAvLyA0LiBCcml0aXNoLUhlbGQgUGhpbGFkZWxwaGlhIFBvcnRcbiAgICBjb25zdCBwb3J0ID0gdGhpcy5hZGQuaW1hZ2UoQlJJVElTSF9QT1JUX1BPUy54LCBCUklUSVNIX1BPUlRfUE9TLnksICdicml0aXNoX3BvcnQnKTtcbiAgICBwb3J0LnNldFNjYWxlKDAuNDIpLnNldERlcHRoKDEyKTtcbiAgICB0aGlzLmNyZWF0ZU1hcExhYmVsKEJSSVRJU0hfUE9SVF9QT1MueCwgQlJJVElTSF9QT1JUX1BPUy55ICsgNjIsICdCUklUSVNIIFBISUxBREVMUEhJQScsICcjOWUyYTJiJywgJyNmZGYxZTYnKTtcblxuICAgIC8vIDUuIFBhcmlzIERpcGxvbWF0aWMgU2VhIFJvdXRlIE1hcmtlclxuICAgIHRoaXMuY3JlYXRlTWFwTGFiZWwoRU5WT1lfRU5EX1BPUy54IC0gMzYsIEVOVk9ZX0VORF9QT1MueSAtIDQyLCAnU0VBIFJPVVRFIC0+IFBBUklTJywgJyMxZDM1NTcnLCAnI2Y3ZTZiNycpO1xuXG4gICAgLy8gNi4gT3V0bHlpbmcgU3VwcGx5IERlcG90cyArIFJvdXRlIFRvZ2dsZSBQaWxsc1xuICAgIGZvciAoY29uc3QgZGVwb3Qgb2YgREVQT1RTKSB7XG4gICAgICB0aGlzLmNyZWF0ZURlcG90VmlzdWFsKGRlcG90KTtcbiAgICB9XG5cbiAgICAvLyA3LiBCcml0aXNoIFBhdHJvbCBTcHJpdGVzXG4gICAgZm9yIChjb25zdCBwYXRyb2wgb2YgdGhpcy5zaW0ucGF0cm9scykge1xuICAgICAgY29uc3Qgc3AgPSB0aGlzLmFkZC5pbWFnZShwYXRyb2wueCwgcGF0cm9sLnksICdwYXRyb2wnKTtcbiAgICAgIHNwLnNldFNjYWxlKDAuMjQpLnNldERlcHRoKDIyKTtcbiAgICAgIHRoaXMucGF0cm9sU3ByaXRlcy5zZXQocGF0cm9sLmlkLCBzcCk7XG4gICAgfVxuXG4gICAgLy8gOC4gSW5pdGlhbGl6ZSBDYW1wIFNvbGRpZXJzICYgU25vd2ZsYWtlc1xuICAgIHRoaXMuc29sZGllcnMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDEwOyBpKyspIHtcbiAgICAgIHRoaXMuc29sZGllcnMucHVzaCh7XG4gICAgICAgIGFuZ2xlOiAoaSAvIDEwKSAqIE1hdGguUEkgKiAyLFxuICAgICAgICByYWRpdXM6IDMwICsgKGkgJSAyKSAqIDEwLFxuICAgICAgICBzcGVlZDogMC43ICsgKGkgJSAzKSAqIDAuMTUsXG4gICAgICAgIGR1ZWxPZmZzZXQ6IChpICUgMiA9PT0gMCA/IC0xIDogMSkgKiAxMixcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMuc25vd2ZsYWtlcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjU7IGkrKykge1xuICAgICAgdGhpcy5zbm93Zmxha2VzLnB1c2goe1xuICAgICAgICB4OiBNYXRoLnJhbmRvbSgpICogV09STERfV0lEVEgsXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiBXT1JMRF9IRUlHSFQsXG4gICAgICAgIHZ4OiAtMTQgLSBNYXRoLnJhbmRvbSgpICogMTgsXG4gICAgICAgIHZ5OiAxOCArIE1hdGgucmFuZG9tKCkgKiAyNCxcbiAgICAgICAgcjogMS4zICsgTWF0aC5yYW5kb20oKSAqIDEuOCxcbiAgICAgICAgYWxwaGE6IDAuMzUgKyBNYXRoLnJhbmRvbSgpICogMC40NSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIDkuIE1hcCBDbGljayBIYW5kbGVyIChmb3Igc2V0dGluZyBjdXN0b20gZGV0b3VyIHdheXBvaW50cyBvbiBzZWxlY3RlZCB3YWdvbilcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlciwgY3VycmVudGx5T3ZlcjogUGhhc2VyLkdhbWVPYmplY3RzLkdhbWVPYmplY3RbXSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc2ltLnBhdXNlZCkgcmV0dXJuO1xuICAgICAgaWYgKGN1cnJlbnRseU92ZXIubGVuZ3RoID4gMCkgcmV0dXJuOyAvLyBIYW5kbGVkIGJ5IGRlcG90L3dhZ29uL3RvZ2dsZSBjbGlja1xuICAgICAgaWYgKHRoaXMuc2ltLnNlbGVjdGVkV2Fnb25JZCAhPT0gbnVsbCkge1xuICAgICAgICB0aGlzLnNpbS5zZXRXYWdvbkN1c3RvbVdheXBvaW50KHRoaXMuc2ltLnNlbGVjdGVkV2Fnb25JZCwge1xuICAgICAgICAgIHg6IHBvaW50ZXIud29ybGRYLFxuICAgICAgICAgIHk6IHBvaW50ZXIud29ybGRZLFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aV9jbGljaycsIDAuNTUpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gMTAuIFN1YnNjcmliZSB0byBTaW11bGF0aW9uIEV2ZW50cyBmb3IgVkZYIC8gU0ZYXG4gICAgdGhpcy5zdWJzY3JpYmVTaW0oJ3dhZ29uOmRpc3BhdGNoZWQnLCAodzogV2Fnb25FbnRpdHkpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnd2Fnb25fZGlzcGF0Y2gnLCAwLjY1KTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQody54LCB3LnkgLSAyNiwgYERpc3BhdGNoaW5nICR7dy5jYXJnb0xhYmVsfWAsICcjZjdlY2Q2JywgJyMyYjRjN2UnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc3Vic2NyaWJlU2ltKCd3YWdvbjphcnJpdmVkJywgKF93OiBXYWdvbkVudGl0eSwgY2ZnPzogRGVwb3RDb25maWcpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnd2Fnb25fYXJyaXZlJywgMC43KTtcbiAgICAgIGlmIChjZmcpIHtcbiAgICAgICAgY29uc3QgcGFydHM6IHN0cmluZ1tdID0gW107XG4gICAgICAgIGlmIChjZmcucmV3YXJkcy5yYXRpb25zKSBwYXJ0cy5wdXNoKGArJHtjZmcucmV3YXJkcy5yYXRpb25zfSBSYXRpb25zYCk7XG4gICAgICAgIGlmIChjZmcucmV3YXJkcy5zYW5pdGF0aW9uKSBwYXJ0cy5wdXNoKGArJHtjZmcucmV3YXJkcy5zYW5pdGF0aW9ufSUgU2FuaXQuYCk7XG4gICAgICAgIGlmIChjZmcucmV3YXJkcy5kcmlsbCkgcGFydHMucHVzaChgKyR7Y2ZnLnJld2FyZHMuZHJpbGx9JSBEcmlsbGApO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KFZBTExFWV9GT1JHRV9QT1MueCwgVkFMTEVZX0ZPUkdFX1BPUy55IC0gNDYsIHBhcnRzLmpvaW4oJyAnKSwgJyNmN2YzZDQnLCAnIzJkNWEzZCcpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5zdWJzY3JpYmVTaW0oJ3dhZ29uOmludGVyY2VwdGVkJywgKHc6IFdhZ29uRW50aXR5KSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2ludGVyY2VwdGlvbl9hbGFybScsIDAuODUpO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjYwLCAwLjAwOSk7XG4gICAgICB0aGlzLnNwYXduQnVyc3Qody54LCB3LnksIDB4YzQzYzNkLCAxNCk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHcueCwgdy55IC0gMjQsICdDT05WT1kgSU5URVJDRVBURUQhJywgJyNmZmYzZTYnLCAnIzllMmEyYicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zdWJzY3JpYmVTaW0oJ2NhbXA6c2FuaXRhdGlvbicsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2FuaXRhdGlvbl9zd2VlcCcsIDAuNyk7XG4gICAgICB0aGlzLnNwYXduQnVyc3QoVkFMTEVZX0ZPUkdFX1BPUy54LCBWQUxMRVlfRk9SR0VfUE9TLnksIDB4N2JjNWU4LCAxMik7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KFZBTExFWV9GT1JHRV9QT1MueCwgVkFMTEVZX0ZPUkdFX1BPUy55IC0gNTQsICcrMjQlIFNhbml0YXRpb24nLCAnI2VlZmFmZicsICcjMmI2YjhhJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN1YnNjcmliZVNpbSgnY2FtcDpkcmlsbF90b2dnbGUnLCAoYWN0aXZlOiBib29sZWFuKSA9PiB7XG4gICAgICBpZiAoYWN0aXZlKSB0aGlzLmF1ZGlvLnBsYXlTZngoJ2RyaWxsX2RydW0nLCAwLjc1KTtcbiAgICAgIGVsc2UgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aV9jbGljaycsIDAuNSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN1YnNjcmliZVNpbSgnY2FtcDpkcmlsbF9wdWxzZScsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZHJpbGxfZHJ1bScsIDAuMzUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zdWJzY3JpYmVTaW0oJ2NhbXA6ZHVlbCcsIChkdWVsOiBEdWVsRXZlbnQpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZHVlbF9zaG90JywgMC40NSk7XG4gICAgICB0aGlzLnNwYXduQnVyc3QoZHVlbC54LCBkdWVsLnksIDB4ZjJjNTcyLCA4KTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoZHVlbC54LCBkdWVsLnkgLSAxOCwgJ0RVRUwhIEdSVU1CTElORyEnLCAnI2ZmZjBkNicsICcjOWUyYTJiJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN1YnNjcmliZVNpbSgnZW52b3k6c2VudCcsIChlbnZveTogRW52b3lTaGlwRW50aXR5KSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2Vudm95X3NlYWwnLCAwLjc1KTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoZW52b3kueCwgZW52b3kueSAtIDMwLCAnRW52b3kgdG8gUGFyaXMhJywgJyNmZGYzZGMnLCAnIzFkMzU1NycpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zdWJzY3JpYmVTaW0oJ2Vudm95OnJlc29sdmVkJywgKGVudm95OiBFbnZveVNoaXBFbnRpdHksIGdhaW46IG51bWJlcikgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdlbnZveV9zZWFsJywgMC44NSk7XG4gICAgICB0aGlzLnNwYXduQnVyc3QoZW52b3kueCwgZW52b3kueSwgMHhkNGE4NDMsIDE2KTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoZW52b3kueCAtIDMwLCBlbnZveS55IC0gMjQsIGArJHtnYWlufSUgRnJlbmNoIEFsbGlhbmNlIWAsICcjZmZmOGRjJywgJyMyYjRjN2UnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc3Vic2NyaWJlU2ltKCdyb3V0ZTp0b2dnbGVkJywgKGRlcG90SWQ6IERlcG90SWQpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWlfY2xpY2snLCAwLjUpO1xuICAgICAgdGhpcy51cGRhdGVSb3V0ZVRvZ2dsZUxhYmVsKGRlcG90SWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zdWJzY3JpYmVTaW0oJ3N0YXRlOnJlc2V0JywgKCkgPT4ge1xuICAgICAgdGhpcy5jbGVhckR5bmFtaWNTcHJpdGVzKCk7XG4gICAgICBmb3IgKGNvbnN0IGQgb2YgREVQT1RTKSB7XG4gICAgICAgIHRoaXMudXBkYXRlUm91dGVUb2dnbGVMYWJlbChkLmlkKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuc3Vic2NyaWJlU2ltKCdnYW1lOm92ZXInLCAodmljdG9yeTogYm9vbGVhbikgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KHZpY3RvcnkgPyAndmljdG9yeV9mYW5mYXJlJyA6ICdkZWZlYXRfdG9sbCcsIDAuODUpO1xuICAgIH0pO1xuXG4gICAgLy8gMTEuIFJlc3BvbnNpdmUgQ2FtZXJhIEZpdHRpbmdcbiAgICB0aGlzLmxheW91dFZpZXdwb3J0KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMubGF5b3V0Vmlld3BvcnQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgICAgZm9yIChjb25zdCBoIG9mIHRoaXMuYm91bmRIYW5kbGVycykge1xuICAgICAgICB0aGlzLnNpbS5vZmYoaC5ldmVudCwgaC5mbik7XG4gICAgICB9XG4gICAgICB0aGlzLmJvdW5kSGFuZGxlcnMgPSBbXTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Vic2NyaWJlU2ltKGV2ZW50OiBzdHJpbmcsIGZuOiAoLi4uYXJnczogYW55W10pID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbihldmVudCwgZm4pO1xuICAgIHRoaXMuYm91bmRIYW5kbGVycy5wdXNoKHsgZXZlbnQsIGZuIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRWaWV3cG9ydCh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGlmICghY2FtKSByZXR1cm47XG4gICAgY2FtLnNldFZpZXdwb3J0KDAsIDAsIHdpZHRoLCBoZWlnaHQpO1xuXG4gICAgLy8gUmVzZXJ2ZSB0b3AgJiBib3R0b20gc3BhY2UgZm9yIHRoZSBwYXJjaG1lbnQgSFVEIGJhcnMgc28gdGhlIGVudGlyZSBtYXAgc3RheXMgY2xlYXJcbiAgICBjb25zdCBpc1Nob3J0ID0gaGVpZ2h0IDwgNDYwO1xuICAgIGNvbnN0IHRvcFNhZmUgPSBpc1Nob3J0ID8gNDQgOiA2NjtcbiAgICBjb25zdCBib3R0b21TYWZlID0gaXNTaG9ydCA/IDc4IDogMTA4O1xuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDIwMCwgd2lkdGggLSAxNik7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMTYwLCBoZWlnaHQgLSB0b3BTYWZlIC0gYm90dG9tU2FmZSk7XG5cbiAgICBjb25zdCB6b29tID0gTWF0aC5taW4oYXZhaWxXIC8gV09STERfV0lEVEgsIGF2YWlsSCAvIFdPUkxEX0hFSUdIVCk7XG4gICAgY2FtLnNldFpvb20oem9vbSk7XG5cbiAgICAvLyBTaGlmdCBjYW1lcmEgY2VudGVyIHNsaWdodGx5IHNvIHRoZSBtYXAgc2l0cyBjZW50ZXJlZCBpbnNpZGUgdGhlIHNhZmUgbWlkZGxlIGJhbmRcbiAgICBjb25zdCB2ZXJ0aWNhbE9mZnNldFB4ID0gKGJvdHRvbVNhZmUgLSB0b3BTYWZlKSAvIDI7XG4gICAgY29uc3QgdmVydGljYWxPZmZzZXRXb3JsZCA9IHZlcnRpY2FsT2Zmc2V0UHggLyB6b29tO1xuICAgIGNhbS5jZW50ZXJPbihXT1JMRF9XSURUSCAvIDIsIFdPUkxEX0hFSUdIVCAvIDIgKyB2ZXJ0aWNhbE9mZnNldFdvcmxkKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTWFwTGFiZWwoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgYmdIZXg6IHN0cmluZywgZmdIZXg6IHN0cmluZyk6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0IHtcbiAgICByZXR1cm4gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogZmdIZXgsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogYmdIZXgsXG4gICAgICAgIHBhZGRpbmc6IHsgbGVmdDogNywgcmlnaHQ6IDcsIHRvcDogMywgYm90dG9tOiAzIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVEZXBvdFZpc3VhbChkZXBvdDogRGVwb3RDb25maWcpOiB2b2lkIHtcbiAgICBjb25zdCBzcCA9IHRoaXMuYWRkLmltYWdlKGRlcG90LnBvcy54LCBkZXBvdC5wb3MueSwgJ2RlcG90Jyk7XG4gICAgc3Auc2V0U2NhbGUoMC4zNCkuc2V0RGVwdGgoMTIpO1xuICAgIHNwLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIHNwLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5wYXVzZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IG9rID0gdGhpcy5zaW0uZGlzcGF0Y2hEZXBvdChkZXBvdC5pZCk7XG4gICAgICBpZiAoIW9rKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWlfY2xpY2snLCAwLjM1KTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHNwLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHNwLnNldFNjYWxlKDAuMzcpKTtcbiAgICBzcC5vbigncG9pbnRlcm91dCcsICgpID0+IHNwLnNldFNjYWxlKDAuMzQpKTtcblxuICAgIHRoaXMuY3JlYXRlTWFwTGFiZWwoZGVwb3QucG9zLngsIGRlcG90LnBvcy55ICsgNTIsIGAke2RlcG90LnNob3J0TmFtZS50b1VwcGVyQ2FzZSgpfSBcdTIwMjIgJHtkZXBvdC5jYXJnb0xhYmVsfWAsICcjMmExZTE3JywgJyNmN2VjZDYnKTtcblxuICAgIGNvbnN0IGNkQmFyID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyOSk7XG4gICAgdGhpcy5kZXBvdENvb2xkb3duQmFycy5zZXQoZGVwb3QuaWQsIGNkQmFyKTtcblxuICAgIC8vIFJvdXRlIFRvZ2dsZSBQaWxsIGRpcmVjdGx5IG9uIHRoZSBtYXBcbiAgICBjb25zdCBwaWxsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KGRlcG90LnRvZ2dsZVBvcy54LCBkZXBvdC50b2dnbGVQb3MueSwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmN2VjZDYnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMmQ1YTNkJyxcbiAgICAgICAgcGFkZGluZzogeyBsZWZ0OiA2LCByaWdodDogNiwgdG9wOiAzLCBib3R0b206IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgzMClcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICBwaWxsLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5wYXVzZWQpIHJldHVybjtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZURlcG90Um91dGUoZGVwb3QuaWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5kZXBvdFRvZ2dsZUxhYmVscy5zZXQoZGVwb3QuaWQsIHBpbGwpO1xuICAgIHRoaXMudXBkYXRlUm91dGVUb2dnbGVMYWJlbChkZXBvdC5pZCk7XG4gICAgcGlsbC5zZXRJbnRlcmFjdGl2ZShcbiAgICAgIG5ldyBQaGFzZXIuR2VvbS5SZWN0YW5nbGUoLTIwLCAtMjQsIE1hdGgubWF4KDEyMCwgcGlsbC53aWR0aCArIDQwKSwgTWF0aC5tYXgoNjQsIHBpbGwuaGVpZ2h0ICsgNDgpKSxcbiAgICAgIFBoYXNlci5HZW9tLlJlY3RhbmdsZS5Db250YWluc1xuICAgICk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVJvdXRlVG9nZ2xlTGFiZWwoZGVwb3RJZDogRGVwb3RJZCk6IHZvaWQge1xuICAgIGNvbnN0IHBpbGwgPSB0aGlzLmRlcG90VG9nZ2xlTGFiZWxzLmdldChkZXBvdElkKTtcbiAgICBpZiAoIXBpbGwpIHJldHVybjtcbiAgICBjb25zdCBtb2RlID0gdGhpcy5zaW0uZGVwb3RSb3V0ZXNbZGVwb3RJZF07XG4gICAgaWYgKG1vZGUgPT09ICdkaXJlY3QnKSB7XG4gICAgICBwaWxsLnNldFRleHQoJ1JPVVRFOiBESVJFQ1QnKTtcbiAgICAgIHBpbGwuc2V0U3R5bGUoeyBiYWNrZ3JvdW5kQ29sb3I6ICcjOWU1MzI0JywgY29sb3I6ICcjZmZmNmU1JyB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgcGlsbC5zZXRUZXh0KCdST1VURTogREVUT1VSJyk7XG4gICAgICBwaWxsLnNldFN0eWxlKHsgYmFja2dyb3VuZENvbG9yOiAnIzJkNWEzZCcsIGNvbG9yOiAnI2Y0ZjlmMCcgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckR5bmFtaWNTcHJpdGVzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3Qgc3Agb2YgdGhpcy53YWdvblNwcml0ZXMudmFsdWVzKCkpIHNwLmRlc3Ryb3koKTtcbiAgICB0aGlzLndhZ29uU3ByaXRlcy5jbGVhcigpO1xuICAgIGZvciAoY29uc3Qgc3Agb2YgdGhpcy5lbnZveVNwcml0ZXMudmFsdWVzKCkpIHNwLmRlc3Ryb3koKTtcbiAgICB0aGlzLmVudm95U3ByaXRlcy5jbGVhcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgbWVzc2FnZTogc3RyaW5nLCBjb2xvcjogc3RyaW5nLCBiZzogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIG1lc3NhZ2UsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiBiZyxcbiAgICAgICAgcGFkZGluZzogeyBsZWZ0OiA2LCByaWdodDogNiwgdG9wOiAyLCBib3R0b206IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg1MCk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogeSAtIDM0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTQ1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduQnVyc3QoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvbG9yOiBudW1iZXIsIGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZ2xlID0gKGkgLyBjb3VudCkgKiBNYXRoLlBJICogMiArIE1hdGgucmFuZG9tKCkgKiAwLjQ7XG4gICAgICBjb25zdCBkaXN0ID0gMTggKyBNYXRoLnJhbmRvbSgpICogMzQ7XG4gICAgICBjb25zdCBkb3QgPSB0aGlzLmFkZC5jaXJjbGUoeCwgeSwgMyArIE1hdGgucmFuZG9tKCkgKiAyLjUsIGNvbG9yLCAwLjkpLnNldERlcHRoKDQ1KTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGRvdCxcbiAgICAgICAgeDogeCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3QsXG4gICAgICAgIHk6IHkgKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0LFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgc2NhbGU6IDAuMixcbiAgICAgICAgZHVyYXRpb246IDQ4MCArIE1hdGgucmFuZG9tKCkgKiAyNjAsXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBkb3QuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhTXMgLyAxMDAwLCAwLjA1KTtcbiAgICB0aGlzLmFuaW1UaW1lICs9IGR0O1xuXG4gICAgLy8gQWR2YW5jZSBkZXRlcm1pbmlzdGljIHNpbXVsYXRpb25cbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIHRoaXMuZHJhd1JvdXRlcygpO1xuICAgIHRoaXMuZHJhd1BhdHJvbHMoKTtcbiAgICB0aGlzLnN5bmNXYWdvbnMoKTtcbiAgICB0aGlzLnN5bmNFbnZveXMoKTtcbiAgICB0aGlzLmRyYXdDYW1wZmlyZUFuZFNvbGRpZXJzKGR0KTtcbiAgICB0aGlzLmRyYXdEZXBvdENvb2xkb3ducygpO1xuICAgIHRoaXMuZHJhd1Nub3coZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RGFzaGVkTGluZShnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgcHRzOiBWZWMyW10sIGRhc2hMZW46IG51bWJlciwgZ2FwTGVuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHB0cy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgIGNvbnN0IGEgPSBwdHNbaV07XG4gICAgICBjb25zdCBiID0gcHRzW2kgKyAxXTtcbiAgICAgIGNvbnN0IGR4ID0gYi54IC0gYS54O1xuICAgICAgY29uc3QgZHkgPSBiLnkgLSBhLnk7XG4gICAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICBpZiAobGVuIDwgMSkgY29udGludWU7XG4gICAgICBjb25zdCB1eCA9IGR4IC8gbGVuO1xuICAgICAgY29uc3QgdXkgPSBkeSAvIGxlbjtcbiAgICAgIGxldCBkID0gMDtcbiAgICAgIHdoaWxlIChkIDwgbGVuKSB7XG4gICAgICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKGxlbiwgZCArIGRhc2hMZW4pO1xuICAgICAgICBnZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIGdmeC5tb3ZlVG8oYS54ICsgdXggKiBkLCBhLnkgKyB1eSAqIGQpO1xuICAgICAgICBnZngubGluZVRvKGEueCArIHV4ICogZW5kLCBhLnkgKyB1eSAqIGVuZCk7XG4gICAgICAgIGdmeC5zdHJva2VQYXRoKCk7XG4gICAgICAgIGQgKz0gZGFzaExlbiArIGdhcExlbjtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdSb3V0ZXMoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMucm91dGVHZng7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgLy8gRGVwb3Qgc3VwcGx5IHJvdXRlc1xuICAgIGZvciAoY29uc3QgZCBvZiBERVBPVFMpIHtcbiAgICAgIGNvbnN0IGFjdGl2ZU1vZGUgPSB0aGlzLnNpbS5kZXBvdFJvdXRlc1tkLmlkXTtcbiAgICAgIGNvbnN0IGRpcmVjdFB0cyA9IFtkLnBvcywgLi4uZC5kaXJlY3RXYXlwb2ludHNdO1xuICAgICAgY29uc3QgZGV0b3VyUHRzID0gW2QucG9zLCAuLi5kLmRldG91cldheXBvaW50c107XG5cbiAgICAgIC8vIEluYWN0aXZlIHJvdXRlIGZhaW50XG4gICAgICBnLmxpbmVTdHlsZSgyLCAweDVjNGEzOCwgMC4yNSk7XG4gICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKGcsIGFjdGl2ZU1vZGUgPT09ICdkaXJlY3QnID8gZGV0b3VyUHRzIDogZGlyZWN0UHRzLCA4LCA4KTtcblxuICAgICAgLy8gQWN0aXZlIHJvdXRlIGNyaXNwXG4gICAgICBjb25zdCBhY3RpdmVDb2xvciA9IGFjdGl2ZU1vZGUgPT09ICdkaXJlY3QnID8gMHhiODVjMjQgOiAweDJkNmE0ZjtcbiAgICAgIGcubGluZVN0eWxlKDMuNSwgYWN0aXZlQ29sb3IsIDAuODUpO1xuICAgICAgdGhpcy5kcmF3RGFzaGVkTGluZShnLCBhY3RpdmVNb2RlID09PSAnZGlyZWN0JyA/IGRpcmVjdFB0cyA6IGRldG91clB0cywgMTAsIDcpO1xuICAgIH1cblxuICAgIC8vIFBhcmlzIFNlYSBSb3V0ZSBsaW5lXG4gICAgZy5saW5lU3R5bGUoMywgMHgyYjRjN2UsIDAuNzIpO1xuICAgIHRoaXMuZHJhd0Rhc2hlZExpbmUoZywgW0VOVk9ZX1NUQVJUX1BPUywgRU5WT1lfRU5EX1BPU10sIDExLCA4KTtcblxuICAgIC8vIEN1c3RvbSB3YWdvbiBkZXRvdXIgcm91dGVzICsgc2VsZWN0aW9uIGhpZ2hsaWdodFxuICAgIGZvciAoY29uc3QgdyBvZiB0aGlzLnNpbS53YWdvbnMpIHtcbiAgICAgIGlmICh3LmN1c3RvbURldG91ciAmJiB3LndheXBvaW50SW5kZXggPCB3LndheXBvaW50cy5sZW5ndGgpIHtcbiAgICAgICAgY29uc3QgcmVtYWluaW5nUHRzOiBWZWMyW10gPSBbeyB4OiB3LngsIHk6IHcueSB9LCAuLi53LndheXBvaW50cy5zbGljZSh3LndheXBvaW50SW5kZXgpXTtcbiAgICAgICAgZy5saW5lU3R5bGUoMywgMHgxZDRlODksIDAuOSk7XG4gICAgICAgIHRoaXMuZHJhd0Rhc2hlZExpbmUoZywgcmVtYWluaW5nUHRzLCA3LCA1KTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnNpbS5zZWxlY3RlZFdhZ29uSWQgPT09IHcuaWQpIHtcbiAgICAgICAgY29uc3QgcHVsc2UgPSAyNiArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA3KSAqIDM7XG4gICAgICAgIGcubGluZVN0eWxlKDMsIDB4ZDRhODQzLCAwLjk1KTtcbiAgICAgICAgZy5zdHJva2VDaXJjbGUody54LCB3LnksIHB1bHNlKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdQYXRyb2xzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLnBhdHJvbFJpbmdHZng7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMuc2ltLnBhdHJvbHMpIHtcbiAgICAgIC8vIFRyYW5zbHVjZW50IGNyaW1zb24gZGFuZ2VyIHpvbmVcbiAgICAgIGNvbnN0IHB1bHNlID0gMC4xNiArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAzLjIpICogMC4wNDtcbiAgICAgIGcuZmlsbFN0eWxlKDB4YjUyYTJiLCBwdWxzZSk7XG4gICAgICBnLmZpbGxDaXJjbGUocC54LCBwLnksIHAuZGV0ZWN0UmFkaXVzKTtcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4OWUyYTJiLCAwLjY1KTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKHAueCwgcC55LCBwLmRldGVjdFJhZGl1cyk7XG5cbiAgICAgIGNvbnN0IHNwID0gdGhpcy5wYXRyb2xTcHJpdGVzLmdldChwLmlkKTtcbiAgICAgIGlmIChzcCkge1xuICAgICAgICBzcC5zZXRQb3NpdGlvbihwLngsIHAueSk7XG4gICAgICAgIHNwLnNldEZsaXBYKE1hdGguY29zKHAuYW5nbGUpIDwgMCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jV2Fnb25zKCk6IHZvaWQge1xuICAgIGNvbnN0IGxpdmVJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGNvbnN0IHcgb2YgdGhpcy5zaW0ud2Fnb25zKSB7XG4gICAgICBsaXZlSWRzLmFkZCh3LmlkKTtcbiAgICAgIGxldCBzcCA9IHRoaXMud2Fnb25TcHJpdGVzLmdldCh3LmlkKTtcbiAgICAgIGlmICghc3ApIHtcbiAgICAgICAgc3AgPSB0aGlzLmFkZC5pbWFnZSh3LngsIHcueSwgJ3dhZ29uJyk7XG4gICAgICAgIHNwLnNldFNjYWxlKDAuMjQpLnNldERlcHRoKDI0KTtcbiAgICAgICAgc3Auc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgICBjb25zdCB3YWdvbklkID0gdy5pZDtcbiAgICAgICAgc3Aub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5wYXVzZWQpIHJldHVybjtcbiAgICAgICAgICBjb25zdCBuZXh0U2VsID0gdGhpcy5zaW0uc2VsZWN0ZWRXYWdvbklkID09PSB3YWdvbklkID8gbnVsbCA6IHdhZ29uSWQ7XG4gICAgICAgICAgdGhpcy5zaW0uc2VsZWN0V2Fnb24obmV4dFNlbCk7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aV9jbGljaycsIDAuNSk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLndhZ29uU3ByaXRlcy5zZXQody5pZCwgc3ApO1xuICAgICAgfVxuICAgICAgc3Auc2V0UG9zaXRpb24ody54LCB3LnkpO1xuICAgICAgc3Auc2V0Um90YXRpb24ody5hbmdsZSk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBbaWQsIHNwXSBvZiB0aGlzLndhZ29uU3ByaXRlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghbGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy53YWdvblNwcml0ZXMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNFbnZveXMoKTogdm9pZCB7XG4gICAgY29uc3QgbGl2ZUlkcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLnNpbS5lbnZveXMpIHtcbiAgICAgIGxpdmVJZHMuYWRkKGUuaWQpO1xuICAgICAgbGV0IHNwID0gdGhpcy5lbnZveVNwcml0ZXMuZ2V0KGUuaWQpO1xuICAgICAgaWYgKCFzcCkge1xuICAgICAgICBzcCA9IHRoaXMuYWRkLmltYWdlKGUueCwgZS55LCAnZW52b3lfc2hpcCcpO1xuICAgICAgICBzcC5zZXRTY2FsZSgwLjI2KS5zZXREZXB0aCgyNSk7XG4gICAgICAgIHRoaXMuZW52b3lTcHJpdGVzLnNldChlLmlkLCBzcCk7XG4gICAgICB9XG4gICAgICBzcC5zZXRQb3NpdGlvbihlLngsIGUueSk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBbaWQsIHNwXSBvZiB0aGlzLmVudm95U3ByaXRlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghbGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5lbnZveVNwcml0ZXMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdDYW1wZmlyZUFuZFNvbGRpZXJzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBmZyA9IHRoaXMuY2FtcGZpcmVHZng7XG4gICAgZmcuY2xlYXIoKTtcblxuICAgIC8vIFdhcm0gZ2xvd2luZyBjYW1wZmlyZSBhdXJhIGluIFZhbGxleSBGb3JnZSBjZW50ZXJcbiAgICBjb25zdCBmbGlja2VyID0gMSArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAxMSkgKiAwLjE0ICsgTWF0aC5jb3ModGhpcy5hbmltVGltZSAqIDE3KSAqIDAuMDg7XG4gICAgZmcuZmlsbFN0eWxlKDB4ZjU5ZTJkLCAwLjI0KTtcbiAgICBmZy5maWxsQ2lyY2xlKFZBTExFWV9GT1JHRV9QT1MueCwgVkFMTEVZX0ZPUkdFX1BPUy55LCAyNiAqIGZsaWNrZXIpO1xuICAgIGZnLmZpbGxTdHlsZSgweGZmYzk2NiwgMC40Mik7XG4gICAgZmcuZmlsbENpcmNsZShWQUxMRVlfRk9SR0VfUE9TLngsIFZBTExFWV9GT1JHRV9QT1MueSwgMTIgKiBmbGlja2VyKTtcblxuICAgIC8vIENvbnRpbmVudGFsIHNvbGRpZXJzIG1hcmNoaW5nIGluIGRyaWxsIGZvcm1hdGlvbiBPUiBicmVha2luZyBpbnRvIHRhcmdldC1wcmFjdGljZSBkdWVsc1xuICAgIGNvbnN0IHNnID0gdGhpcy5jYW1wU29sZGllcnNHZng7XG4gICAgc2cuY2xlYXIoKTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5zb2xkaWVycy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgcyA9IHRoaXMuc29sZGllcnNbaV07XG4gICAgICBpZiAodGhpcy5zaW0uZHJpbGxBY3RpdmUgJiYgIXRoaXMuc2ltLmRpc2NpcGxpbmVCcmVha2Rvd24pIHtcbiAgICAgICAgcy5hbmdsZSArPSBzLnNwZWVkICogMS40ICogZHQ7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuc2ltLmRpc2NpcGxpbmVCcmVha2Rvd24pIHtcbiAgICAgICAgcy5hbmdsZSArPSBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNCArIGkpICogMC44ICogZHQ7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzLmFuZ2xlICs9IHMuc3BlZWQgKiAwLjI1ICogZHQ7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHIgPSB0aGlzLnNpbS5kaXNjaXBsaW5lQnJlYWtkb3duID8gcy5yYWRpdXMgKyAxNCA6IHMucmFkaXVzO1xuICAgICAgY29uc3Qgc3ggPSBWQUxMRVlfRk9SR0VfUE9TLnggKyBNYXRoLmNvcyhzLmFuZ2xlKSAqIHI7XG4gICAgICBjb25zdCBzeSA9IFZBTExFWV9GT1JHRV9QT1MueSArIE1hdGguc2luKHMuYW5nbGUpICogKHIgKiAwLjg2KTtcblxuICAgICAgLy8gQmx1ZSBjb2F0ICsgYnVmZiB0cmltIGRvdFxuICAgICAgc2cuZmlsbFN0eWxlKDB4MWQzNTU3LCAxKTtcbiAgICAgIHNnLmZpbGxDaXJjbGUoc3gsIHN5LCAzLjYpO1xuICAgICAgc2cuZmlsbFN0eWxlKDB4ZjRlOGQxLCAxKTtcbiAgICAgIHNnLmZpbGxDaXJjbGUoc3gsIHN5IC0gMS41LCAxLjUpO1xuICAgIH1cblxuICAgIC8vIEFjdGl2ZSBpbXByb21wdHUgdGFyZ2V0LXByYWN0aWNlIGR1ZWxzXG4gICAgZm9yIChjb25zdCBkdWVsIG9mIHRoaXMuc2ltLmR1ZWxzKSB7XG4gICAgICAvLyBUd28gZmFjaW5nIHNvbGRpZXJzICsgbXVza2V0IHNtb2tlIHB1ZmZcbiAgICAgIHNnLmZpbGxTdHlsZSgweDFkMzU1NywgMSk7XG4gICAgICBzZy5maWxsQ2lyY2xlKGR1ZWwueCAtIDEwLCBkdWVsLnksIDQpO1xuICAgICAgc2cuZmlsbENpcmNsZShkdWVsLnggKyAxMCwgZHVlbC55LCA0KTtcbiAgICAgIGlmIChkdWVsLnRpbWVyID4gMS4yKSB7XG4gICAgICAgIHNnLmZpbGxTdHlsZSgweGZmZTA4YSwgMC45KTtcbiAgICAgICAgc2cuZmlsbENpcmNsZShkdWVsLngsIGR1ZWwueSwgNSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzZy5maWxsU3R5bGUoMHhkY2RjZGMsIDAuNjUgKiAoZHVlbC50aW1lciAvIDEuMikpO1xuICAgICAgICBzZy5maWxsQ2lyY2xlKGR1ZWwueCwgZHVlbC55IC0gKDEuMiAtIGR1ZWwudGltZXIpICogMTQsIDcpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0RlcG90Q29vbGRvd25zKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZCBvZiBERVBPVFMpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmRlcG90Q29vbGRvd25CYXJzLmdldChkLmlkKTtcbiAgICAgIGlmICghZykgY29udGludWU7XG4gICAgICBnLmNsZWFyKCk7XG4gICAgICBjb25zdCBjZCA9IHRoaXMuc2ltLmRlcG90Q29vbGRvd25zW2QuaWRdO1xuICAgICAgaWYgKGNkID4gMCkge1xuICAgICAgICBjb25zdCBwY3QgPSBjZCAvIGQuY29vbGRvd25TZWM7XG4gICAgICAgIGNvbnN0IHcgPSA2NjtcbiAgICAgICAgY29uc3QgeCA9IGQucG9zLnggLSB3IC8gMjtcbiAgICAgICAgY29uc3QgeSA9IGQucG9zLnkgKyA2NjtcbiAgICAgICAgZy5maWxsU3R5bGUoMHgyNjFiMTQsIDAuNyk7XG4gICAgICAgIGcuZmlsbFJlY3QoeCwgeSwgdywgNik7XG4gICAgICAgIGcuZmlsbFN0eWxlKDB4ZDRhODQzLCAwLjk1KTtcbiAgICAgICAgZy5maWxsUmVjdCh4LCB5LCB3ICogKDEgLSBwY3QpLCA2KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdTbm93KGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5zbm93R2Z4O1xuICAgIGcuY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IGYgb2YgdGhpcy5zbm93Zmxha2VzKSB7XG4gICAgICBmLnggKz0gZi52eCAqIGR0O1xuICAgICAgZi55ICs9IGYudnkgKiBkdDtcbiAgICAgIGlmIChmLnggPCAwKSBmLnggKz0gV09STERfV0lEVEg7XG4gICAgICBpZiAoZi55ID4gV09STERfSEVJR0hUKSB7XG4gICAgICAgIGYueSAtPSBXT1JMRF9IRUlHSFQ7XG4gICAgICAgIGYueCA9IE1hdGgucmFuZG9tKCkgKiBXT1JMRF9XSURUSDtcbiAgICAgIH1cbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZmZmZmLCBmLmFscGhhKTtcbiAgICAgIGcuZmlsbENpcmNsZShmLngsIGYueSwgZi5yKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IERlcG90Q29uZmlnLCBQYXRyb2xDb25maWcsIFZlYzIgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFdPUkxEX1dJRFRIID0gMTI4MDtcbmV4cG9ydCBjb25zdCBXT1JMRF9IRUlHSFQgPSA2NDA7XG5cbmV4cG9ydCBjb25zdCBWQUxMRVlfRk9SR0VfUE9TOiBWZWMyID0geyB4OiA0NzAsIHk6IDI5NSB9O1xuZXhwb3J0IGNvbnN0IEJSSVRJU0hfUE9SVF9QT1M6IFZlYzIgPSB7IHg6IDg1MCwgeTogMzg1IH07XG5leHBvcnQgY29uc3QgRU5WT1lfU1RBUlRfUE9TOiBWZWMyID0geyB4OiA5NjUsIHk6IDI1NSB9O1xuZXhwb3J0IGNvbnN0IEVOVk9ZX0VORF9QT1M6IFZlYzIgPSB7IHg6IDEyMDUsIHk6IDE5NSB9O1xuXG5leHBvcnQgY29uc3QgV0lOVEVSX1NUQVJUX0RBVEUgPSBuZXcgRGF0ZSgxNzc3LCAxMSwgMTkpOyAvLyBEZWMgMTksIDE3NzdcbmV4cG9ydCBjb25zdCBXSU5URVJfVE9UQUxfREFZUyA9IDE4MjsgLy8gVGhyb3VnaCBKdW5lIDE5LCAxNzc4XG5leHBvcnQgY29uc3QgU0VDT05EU19QRVJfREFZID0gMS40NTsgLy8gfjQuNCBtaW4gZnVsbCB3aW50ZXJcblxuZXhwb3J0IGNvbnN0IERFUE9UUzogRGVwb3RDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnbGFuY2FzdGVyJyxcbiAgICBuYW1lOiAnTGFuY2FzdGVyIEdyYWluIERlcG90JyxcbiAgICBzaG9ydE5hbWU6ICdMYW5jYXN0ZXInLFxuICAgIGNhcmdvTGFiZWw6ICdSYXRpb25zJyxcbiAgICBwb3M6IHsgeDogMTc1LCB5OiAyNDUgfSxcbiAgICBkaXJlY3RXYXlwb2ludHM6IFtcbiAgICAgIHsgeDogMzE1LCB5OiAyNzAgfSxcbiAgICAgIHsgeDogNDcwLCB5OiAyOTUgfSxcbiAgICBdLFxuICAgIGRldG91cldheXBvaW50czogW1xuICAgICAgeyB4OiAyMjUsIHk6IDE1NSB9LFxuICAgICAgeyB4OiAzODAsIHk6IDE1NSB9LFxuICAgICAgeyB4OiA0NzAsIHk6IDI5NSB9LFxuICAgIF0sXG4gICAgdG9nZ2xlUG9zOiB7IHg6IDI3NSwgeTogMjA1IH0sXG4gICAgY29vbGRvd25TZWM6IDcuNSxcbiAgICByZXdhcmRzOiB7XG4gICAgICByYXRpb25zOiAyNCxcbiAgICAgIG1vcmFsZTogNSxcbiAgICAgIHNhbml0YXRpb246IDAsXG4gICAgICBkcmlsbDogMCxcbiAgICB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdyZWFkaW5nJyxcbiAgICBuYW1lOiAnUmVhZGluZyBUaW1iZXIgJiBXb29sJyxcbiAgICBzaG9ydE5hbWU6ICdSZWFkaW5nJyxcbiAgICBjYXJnb0xhYmVsOiAnV29vZCAmIFdvb2wnLFxuICAgIHBvczogeyB4OiA2NDUsIHk6IDEyMCB9LFxuICAgIGRpcmVjdFdheXBvaW50czogW1xuICAgICAgeyB4OiA2MTUsIHk6IDIyNSB9LFxuICAgICAgeyB4OiA0NzAsIHk6IDI5NSB9LFxuICAgIF0sXG4gICAgZGV0b3VyV2F5cG9pbnRzOiBbXG4gICAgICB7IHg6IDQ4NSwgeTogMTI1IH0sXG4gICAgICB7IHg6IDQ0NSwgeTogMjE1IH0sXG4gICAgICB7IHg6IDQ3MCwgeTogMjk1IH0sXG4gICAgXSxcbiAgICB0b2dnbGVQb3M6IHsgeDogNTQ1LCB5OiAxODUgfSxcbiAgICBjb29sZG93blNlYzogOC41LFxuICAgIHJld2FyZHM6IHtcbiAgICAgIHJhdGlvbnM6IDE0LFxuICAgICAgbW9yYWxlOiA0LFxuICAgICAgc2FuaXRhdGlvbjogMjAsXG4gICAgICBkcmlsbDogMCxcbiAgICB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICd5b3JrJyxcbiAgICBuYW1lOiAnWW9yayBNdW5pdGlvbnMgRm9yZ2UnLFxuICAgIHNob3J0TmFtZTogJ1lvcmsnLFxuICAgIGNhcmdvTGFiZWw6ICdQb3dkZXIgJiBHZWFyJyxcbiAgICBwb3M6IHsgeDogMjU1LCB5OiA0NzUgfSxcbiAgICBkaXJlY3RXYXlwb2ludHM6IFtcbiAgICAgIHsgeDogNDk1LCB5OiA0MTUgfSxcbiAgICAgIHsgeDogNDcwLCB5OiAyOTUgfSxcbiAgICBdLFxuICAgIGRldG91cldheXBvaW50czogW1xuICAgICAgeyB4OiAyMjUsIHk6IDM3MCB9LFxuICAgICAgeyB4OiAzNTAsIHk6IDMzNSB9LFxuICAgICAgeyB4OiA0NzAsIHk6IDI5NSB9LFxuICAgIF0sXG4gICAgdG9nZ2xlUG9zOiB7IHg6IDM2NSwgeTogNDEwIH0sXG4gICAgY29vbGRvd25TZWM6IDkuMCxcbiAgICByZXdhcmRzOiB7XG4gICAgICByYXRpb25zOiAxMixcbiAgICAgIG1vcmFsZTogMyxcbiAgICAgIHNhbml0YXRpb246IDAsXG4gICAgICBkcmlsbDogMTUsXG4gICAgfSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBQQVRST0xTOiBQYXRyb2xDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnc2NodXlsa2lsbCcsXG4gICAgbmFtZTogJ1NjaHV5bGtpbGwgRHJhZ29vbnMnLFxuICAgIHdheXBvaW50czogW1xuICAgICAgeyB4OiA3NjUsIHk6IDM4MCB9LFxuICAgICAgeyB4OiA2MTUsIHk6IDM1NSB9LFxuICAgICAgeyB4OiA1MjUsIHk6IDQyNSB9LFxuICAgICAgeyB4OiA2OTUsIHk6IDQ2NSB9LFxuICAgIF0sXG4gICAgc3BlZWQ6IDYyLFxuICAgIGRldGVjdFJhZGl1czogNjgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ25vcnRoX3JhaWRlcnMnLFxuICAgIG5hbWU6ICdOb3J0aGVybiBSYWlkZXJzJyxcbiAgICB3YXlwb2ludHM6IFtcbiAgICAgIHsgeDogODI1LCB5OiAyNDUgfSxcbiAgICAgIHsgeDogNjQ1LCB5OiAyMzAgfSxcbiAgICAgIHsgeDogNTg1LCB5OiAyNzAgfSxcbiAgICAgIHsgeDogNzUwLCB5OiAzMDAgfSxcbiAgICBdLFxuICAgIHNwZWVkOiA1OCxcbiAgICBkZXRlY3RSYWRpdXM6IDY0LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFdBR09OX0JBU0VfU1BFRUQgPSA4NjtcbmV4cG9ydCBjb25zdCBTQU5JVEFUSU9OX0NPU1QgPSAxMDtcbmV4cG9ydCBjb25zdCBTQU5JVEFUSU9OX0NPT0xET1dOID0gOC4wO1xuZXhwb3J0IGNvbnN0IEVOVk9ZX0NPU1QgPSAxMjtcbmV4cG9ydCBjb25zdCBFTlZPWV9DT09MRE9XTiA9IDE0LjA7XG5leHBvcnQgY29uc3QgRU5WT1lfVFJBVkVMX1RJTUUgPSA3LjU7XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3JtYXRXaW50ZXJEYXRlKGRheU9mZnNldDogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgZCA9IG5ldyBEYXRlKFdJTlRFUl9TVEFSVF9EQVRFLmdldFRpbWUoKSk7XG4gIGQuc2V0RGF0ZShkLmdldERhdGUoKSArIE1hdGguZmxvb3IoZGF5T2Zmc2V0KSk7XG4gIGNvbnN0IG1vbnRocyA9IFsnSmFuJywgJ0ZlYicsICdNYXInLCAnQXByJywgJ01heScsICdKdW4nLCAnSnVsJywgJ0F1ZycsICdTZXAnLCAnT2N0JywgJ05vdicsICdEZWMnXTtcbiAgcmV0dXJuIGAke21vbnRoc1tkLmdldE1vbnRoKCldfSAke2QuZ2V0RGF0ZSgpfSwgJHtkLmdldEZ1bGxZZWFyKCl9YDtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgREVQT1RTLFxuICBFTlZPWV9DT09MRE9XTixcbiAgRU5WT1lfQ09TVCxcbiAgRU5WT1lfRU5EX1BPUyxcbiAgRU5WT1lfU1RBUlRfUE9TLFxuICBFTlZPWV9UUkFWRUxfVElNRSxcbiAgUEFUUk9MUyxcbiAgU0FOSVRBVElPTl9DT09MRE9XTixcbiAgU0FOSVRBVElPTl9DT1NULFxuICBTRUNPTkRTX1BFUl9EQVksXG4gIFZBTExFWV9GT1JHRV9QT1MsXG4gIFdBR09OX0JBU0VfU1BFRUQsXG4gIFdJTlRFUl9UT1RBTF9EQVlTLFxuICBmb3JtYXRXaW50ZXJEYXRlLFxufSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgdHlwZSB7XG4gIERlcG90SWQsXG4gIER1ZWxFdmVudCxcbiAgRW52b3lTaGlwRW50aXR5LFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgUGF0cm9sRW50aXR5LFxuICBSYXRpb25zTW9kZSxcbiAgUm91dGVNb2RlLFxuICBTY3JlZW5Nb2RlLFxuICBWZWMyLFxuICBXYWdvbkVudGl0eSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmZ1bmN0aW9uIGNsYW1wKHY6IG51bWJlciwgbG86IG51bWJlciwgaGk6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChsbywgTWF0aC5taW4oaGksIHYpKTtcbn1cblxuZXhwb3J0IGNsYXNzIENhbXBhaWduU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlciB7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlbk1vZGUgPSAndGl0bGUnO1xuICBwdWJsaWMgdmljdG9yeSA9IGZhbHNlO1xuICBwdWJsaWMgZW5kUmVhc29uID0gJyc7XG4gIHB1YmxpYyBwYXVzZWQgPSBmYWxzZTtcblxuICBwdWJsaWMgc2NvcmUgPSAwO1xuICBwdWJsaWMgZGF5ID0gMDtcbiAgcHVibGljIHRyb29wcyA9IDExMDAwO1xuICBwdWJsaWMgbW9yYWxlID0gNzI7XG4gIHB1YmxpYyByYXRpb25zID0gNjU7XG4gIHB1YmxpYyBzYW5pdGF0aW9uID0gNzA7XG4gIHB1YmxpYyBkcmlsbCA9IDI1O1xuICBwdWJsaWMgZmF0aWd1ZSA9IDE1O1xuICBwdWJsaWMgYWxsaWFuY2UgPSAxODsgLy8gU2FyYXRvZ2EgdHVybmluZyBwb2ludCBiYXNlbGluZVxuXG4gIHB1YmxpYyByYXRpb25zTW9kZTogUmF0aW9uc01vZGUgPSAnc3RhbmRhcmQnO1xuICBwdWJsaWMgZHJpbGxBY3RpdmUgPSBmYWxzZTtcbiAgcHVibGljIGRpc2NpcGxpbmVCcmVha2Rvd24gPSBmYWxzZTtcbiAgcHVibGljIGdydW1ibGluZyA9IGZhbHNlO1xuXG4gIHB1YmxpYyBzZWxlY3RlZFdhZ29uSWQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgZGVwb3RSb3V0ZXM6IFJlY29yZDxEZXBvdElkLCBSb3V0ZU1vZGU+ID0ge1xuICAgIGxhbmNhc3RlcjogJ2RpcmVjdCcsXG4gICAgcmVhZGluZzogJ2RldG91cicsXG4gICAgeW9yazogJ2RldG91cicsXG4gIH07XG4gIHB1YmxpYyBkZXBvdENvb2xkb3duczogUmVjb3JkPERlcG90SWQsIG51bWJlcj4gPSB7XG4gICAgbGFuY2FzdGVyOiAwLFxuICAgIHJlYWRpbmc6IDAsXG4gICAgeW9yazogMCxcbiAgfTtcbiAgcHVibGljIHNhbml0YXRpb25Db29sZG93biA9IDA7XG4gIHB1YmxpYyBlbnZveUNvb2xkb3duID0gMDtcblxuICBwdWJsaWMgd2Fnb25zOiBXYWdvbkVudGl0eVtdID0gW107XG4gIHB1YmxpYyBwYXRyb2xzOiBQYXRyb2xFbnRpdHlbXSA9IFtdO1xuICBwdWJsaWMgZW52b3lzOiBFbnZveVNoaXBFbnRpdHlbXSA9IFtdO1xuICBwdWJsaWMgZHVlbHM6IER1ZWxFdmVudFtdID0gW107XG5cbiAgcHVibGljIGNvbnZveXNEZWxpdmVyZWQgPSAwO1xuICBwdWJsaWMgY29udm95c0ludGVyY2VwdGVkID0gMDtcbiAgcHVibGljIGVudm95c0NvbXBsZXRlZCA9IDA7XG5cbiAgcHJpdmF0ZSBuZXh0RW50aXR5SWQgPSAxO1xuICBwcml2YXRlIGR1ZWxDb29sZG93biA9IDA7XG4gIHByaXZhdGUgZ3J1bWJsZVRvYXN0Q29vbGRvd24gPSAwO1xuICBwcml2YXRlIGRyaWxsRHJ1bVRpbWVyID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMucmVzZXQoJ3RpdGxlJyk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXQodGFyZ2V0U2NyZWVuOiBTY3JlZW5Nb2RlID0gJ3BsYXlpbmcnKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSB0YXJnZXRTY3JlZW47XG4gICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgdGhpcy5lbmRSZWFzb24gPSAnJztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuXG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5kYXkgPSAwO1xuICAgIHRoaXMudHJvb3BzID0gMTEwMDA7XG4gICAgdGhpcy5tb3JhbGUgPSA3MjtcbiAgICB0aGlzLnJhdGlvbnMgPSA2NTtcbiAgICB0aGlzLnNhbml0YXRpb24gPSA3MDtcbiAgICB0aGlzLmRyaWxsID0gMjU7XG4gICAgdGhpcy5mYXRpZ3VlID0gMTU7XG4gICAgdGhpcy5hbGxpYW5jZSA9IDE4O1xuXG4gICAgdGhpcy5yYXRpb25zTW9kZSA9ICdzdGFuZGFyZCc7XG4gICAgdGhpcy5kcmlsbEFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuZGlzY2lwbGluZUJyZWFrZG93biA9IGZhbHNlO1xuICAgIHRoaXMuZ3J1bWJsaW5nID0gZmFsc2U7XG5cbiAgICB0aGlzLnNlbGVjdGVkV2Fnb25JZCA9IG51bGw7XG4gICAgdGhpcy5kZXBvdFJvdXRlcyA9IHtcbiAgICAgIGxhbmNhc3RlcjogJ2RpcmVjdCcsXG4gICAgICByZWFkaW5nOiAnZGV0b3VyJyxcbiAgICAgIHlvcms6ICdkZXRvdXInLFxuICAgIH07XG4gICAgdGhpcy5kZXBvdENvb2xkb3ducyA9IHtcbiAgICAgIGxhbmNhc3RlcjogMCxcbiAgICAgIHJlYWRpbmc6IDAsXG4gICAgICB5b3JrOiAwLFxuICAgIH07XG4gICAgdGhpcy5zYW5pdGF0aW9uQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuZW52b3lDb29sZG93biA9IDA7XG5cbiAgICB0aGlzLndhZ29ucyA9IFtdO1xuICAgIHRoaXMuZW52b3lzID0gW107XG4gICAgdGhpcy5kdWVscyA9IFtdO1xuICAgIHRoaXMuY29udm95c0RlbGl2ZXJlZCA9IDA7XG4gICAgdGhpcy5jb252b3lzSW50ZXJjZXB0ZWQgPSAwO1xuICAgIHRoaXMuZW52b3lzQ29tcGxldGVkID0gMDtcbiAgICB0aGlzLmR1ZWxDb29sZG93biA9IDIuMDtcbiAgICB0aGlzLmdydW1ibGVUb2FzdENvb2xkb3duID0gMDtcbiAgICB0aGlzLmRyaWxsRHJ1bVRpbWVyID0gMDtcblxuICAgIHRoaXMucGF0cm9scyA9IFBBVFJPTFMubWFwKChjZmcpID0+ICh7XG4gICAgICBpZDogY2ZnLmlkLFxuICAgICAgbmFtZTogY2ZnLm5hbWUsXG4gICAgICB4OiBjZmcud2F5cG9pbnRzWzBdLngsXG4gICAgICB5OiBjZmcud2F5cG9pbnRzWzBdLnksXG4gICAgICBhbmdsZTogMCxcbiAgICAgIHNwZWVkOiBjZmcuc3BlZWQsXG4gICAgICBkZXRlY3RSYWRpdXM6IGNmZy5kZXRlY3RSYWRpdXMsXG4gICAgICB3YXlwb2ludHM6IGNmZy53YXlwb2ludHMubWFwKChwKSA9PiAoeyAuLi5wIH0pKSxcbiAgICAgIHdheXBvaW50SW5kZXg6IDEgJSBjZmcud2F5cG9pbnRzLmxlbmd0aCxcbiAgICB9KSk7XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlOnJlc2V0Jyk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnQoKTogdm9pZCB7XG4gICAgdGhpcy5yZXNldCgncGxheWluZycpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnV2ludGVyIDE3Nzc6IFJvdXRlIHN1cHBseSB3YWdvbnMgYXJvdW5kIEJyaXRpc2ggcGF0cm9scyBhbmQgcHJlcGFyZSBlbnZveXMgZm9yIFBhcmlzIScpO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnBhdXNlZCA9IHA7XG4gICAgdGhpcy5lbWl0KCdwYXVzZTpjaGFuZ2VkJywgcCk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlRGVwb3RSb3V0ZShkZXBvdElkOiBEZXBvdElkKTogdm9pZCB7XG4gICAgdGhpcy5kZXBvdFJvdXRlc1tkZXBvdElkXSA9IHRoaXMuZGVwb3RSb3V0ZXNbZGVwb3RJZF0gPT09ICdkaXJlY3QnID8gJ2RldG91cicgOiAnZGlyZWN0JztcbiAgICBjb25zdCBsYWJlbCA9IHRoaXMuZGVwb3RSb3V0ZXNbZGVwb3RJZF0gPT09ICdkaXJlY3QnID8gJ0RpcmVjdCBSb2FkIChGYXN0LCBSaXNreSknIDogJ1JpZGdlIERldG91ciAoU2FmZXIpJztcbiAgICBjb25zdCBjZmcgPSBERVBPVFMuZmluZCgoZCkgPT4gZC5pZCA9PT0gZGVwb3RJZCk7XG4gICAgdGhpcy5lbWl0KCdyb3V0ZTp0b2dnbGVkJywgZGVwb3RJZCwgdGhpcy5kZXBvdFJvdXRlc1tkZXBvdElkXSk7XG4gICAgaWYgKGNmZykge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2NmZy5zaG9ydE5hbWV9IHJvdXRlIHNldCB0byAke2xhYmVsfS5gKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZGlzcGF0Y2hEZXBvdChkZXBvdElkOiBEZXBvdElkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5kZXBvdENvb2xkb3duc1tkZXBvdElkXSA+IDApIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjZmcgPSBERVBPVFMuZmluZCgoZCkgPT4gZC5pZCA9PT0gZGVwb3RJZCk7XG4gICAgaWYgKCFjZmcpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IG1vZGUgPSB0aGlzLmRlcG90Um91dGVzW2RlcG90SWRdO1xuICAgIGNvbnN0IHB0cyA9IChtb2RlID09PSAnZGlyZWN0JyA/IGNmZy5kaXJlY3RXYXlwb2ludHMgOiBjZmcuZGV0b3VyV2F5cG9pbnRzKS5tYXAoKHApID0+ICh7IC4uLnAgfSkpO1xuICAgIGNvbnN0IHdhZ29uOiBXYWdvbkVudGl0eSA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRFbnRpdHlJZCsrLFxuICAgICAgZGVwb3RJZCxcbiAgICAgIHJvdXRlTW9kZTogbW9kZSxcbiAgICAgIHg6IGNmZy5wb3MueCxcbiAgICAgIHk6IGNmZy5wb3MueSxcbiAgICAgIGFuZ2xlOiBNYXRoLmF0YW4yKHB0c1swXS55IC0gY2ZnLnBvcy55LCBwdHNbMF0ueCAtIGNmZy5wb3MueCksXG4gICAgICBzcGVlZDogbW9kZSA9PT0gJ2RpcmVjdCcgPyBXQUdPTl9CQVNFX1NQRUVEIDogV0FHT05fQkFTRV9TUEVFRCAqIDAuODYsXG4gICAgICB3YXlwb2ludHM6IHB0cyxcbiAgICAgIHdheXBvaW50SW5kZXg6IDAsXG4gICAgICBjdXN0b21EZXRvdXI6IGZhbHNlLFxuICAgICAgY2FyZ29MYWJlbDogY2ZnLmNhcmdvTGFiZWwsXG4gICAgfTtcblxuICAgIHRoaXMud2Fnb25zLnB1c2god2Fnb24pO1xuICAgIHRoaXMuZGVwb3RDb29sZG93bnNbZGVwb3RJZF0gPSBjZmcuY29vbGRvd25TZWM7XG4gICAgdGhpcy5lbWl0KCd3YWdvbjpkaXNwYXRjaGVkJywgd2Fnb24pO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdFdhZ29uKHdhZ29uSWQ6IG51bWJlciB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkV2Fnb25JZCA9IHdhZ29uSWQ7XG4gICAgdGhpcy5lbWl0KCd3YWdvbjpzZWxlY3RlZCcsIHdhZ29uSWQpO1xuICB9XG5cbiAgcHVibGljIHNldFdhZ29uQ3VzdG9tV2F5cG9pbnQod2Fnb25JZDogbnVtYmVyLCB0YXJnZXQ6IFZlYzIpOiBib29sZWFuIHtcbiAgICBjb25zdCB3YWdvbiA9IHRoaXMud2Fnb25zLmZpbmQoKHcpID0+IHcuaWQgPT09IHdhZ29uSWQpO1xuICAgIGlmICghd2Fnb24pIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjbGFtcGVkOiBWZWMyID0ge1xuICAgICAgeDogY2xhbXAodGFyZ2V0LngsIDcwLCAxMTgwKSxcbiAgICAgIHk6IGNsYW1wKHRhcmdldC55LCA2NSwgNTgwKSxcbiAgICB9O1xuICAgIHdhZ29uLndheXBvaW50cyA9IFtjbGFtcGVkLCB7IC4uLlZBTExFWV9GT1JHRV9QT1MgfV07XG4gICAgd2Fnb24ud2F5cG9pbnRJbmRleCA9IDA7XG4gICAgd2Fnb24uY3VzdG9tRGV0b3VyID0gdHJ1ZTtcbiAgICB0aGlzLnNlbGVjdGVkV2Fnb25JZCA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCd3YWdvbjpyZXJvdXRlZCcsIHdhZ29uLCBjbGFtcGVkKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0NvbnZveSByZXJvdXRlZCB0byBjdXN0b20gd2F5cG9pbnQhJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgY3ljbGVSYXRpb25zTW9kZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuO1xuICAgIGNvbnN0IG9yZGVyOiBSYXRpb25zTW9kZVtdID0gWydoYWxmJywgJ3N0YW5kYXJkJywgJ2Jvb3N0J107XG4gICAgY29uc3QgaWR4ID0gb3JkZXIuaW5kZXhPZih0aGlzLnJhdGlvbnNNb2RlKTtcbiAgICB0aGlzLnJhdGlvbnNNb2RlID0gb3JkZXJbKGlkeCArIDEpICUgb3JkZXIubGVuZ3RoXTtcbiAgICBjb25zdCBkZXNjID1cbiAgICAgIHRoaXMucmF0aW9uc01vZGUgPT09ICdoYWxmJ1xuICAgICAgICA/ICdIYWxmIFJhdGlvbnM6IFNhdmVzIHN1cHBsaWVzLCBsb3dlcnMgbW9yYWxlLidcbiAgICAgICAgOiB0aGlzLnJhdGlvbnNNb2RlID09PSAnc3RhbmRhcmQnXG4gICAgICAgICAgPyAnU3RhbmRhcmQgUmF0aW9uczogQmFsYW5jZWQgd2ludGVyIHVwa2VlcC4nXG4gICAgICAgICAgOiAnQm9vc3RlZCBSYXRpb25zOiBSZXN0b3JlcyBtb3JhbGUgJiBxdWVsbHMgbXV0aW5vdXMgZ3J1bWJsaW5nISc7XG4gICAgdGhpcy5lbWl0KCdyYXRpb25zOmNoYW5nZWQnLCB0aGlzLnJhdGlvbnNNb2RlKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgZGVzYyk7XG4gIH1cblxuICBwdWJsaWMgb3JkZXJTYW5pdGF0aW9uU3dlZXAoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zYW5pdGF0aW9uQ29vbGRvd24gPiAwIHx8IHRoaXMucmF0aW9ucyA8IFNBTklUQVRJT05fQ09TVCkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMucmF0aW9ucyA9IGNsYW1wKHRoaXMucmF0aW9ucyAtIFNBTklUQVRJT05fQ09TVCwgMCwgMTAwKTtcbiAgICB0aGlzLnNhbml0YXRpb24gPSBjbGFtcCh0aGlzLnNhbml0YXRpb24gKyAyNCwgMCwgMTAwKTtcbiAgICB0aGlzLm1vcmFsZSA9IGNsYW1wKHRoaXMubW9yYWxlICsgMywgMCwgMTAwKTtcbiAgICB0aGlzLnNhbml0YXRpb25Db29sZG93biA9IFNBTklUQVRJT05fQ09PTERPV047XG4gICAgdGhpcy5zY29yZSArPSAzNTtcbiAgICB0aGlzLmVtaXQoJ2NhbXA6c2FuaXRhdGlvbicpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnU2FuaXRhdGlvbiBzd2VlcCBvcmRlcmVkISBXaW50ZXIgZmV2ZXIgYWJhdGVzICgrMjQlIFNhbml0YXRpb24pLicpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZURyaWxsKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgdGhpcy5kcmlsbEFjdGl2ZSA9ICF0aGlzLmRyaWxsQWN0aXZlO1xuICAgIHRoaXMuZW1pdCgnY2FtcDpkcmlsbF90b2dnbGUnLCB0aGlzLmRyaWxsQWN0aXZlKTtcbiAgICBpZiAodGhpcy5kcmlsbEFjdGl2ZSkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIFwiQmFyb24gdm9uIFN0ZXViZW4ncyBkcmlsbCBiZWd1biEgV2F0Y2ggY2FtcCBmYXRpZ3VlIGFuZCBtb3JhbGUuXCIpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0RyaWxsIHBhdXNlZCBcdTIwMTQgdHJvb3BzIHJlc3RpbmcgdG8gcmVjb3ZlciBmYXRpZ3VlLicpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRFeHBlY3RlZEVudm95R2FpbigpOiBudW1iZXIge1xuICAgIC8vIFNhcmF0b2dhIHR1cm5pbmcgcG9pbnQgYmFzZWxpbmUgKyBjb2hlc2lvbi9tb3JhbGUgKyBWb24gU3RldWJlbiBkcmlsbCByZWFkaW5lc3NcbiAgICBjb25zdCBzYXJhdG9nYUJhc2UgPSAxMTtcbiAgICBjb25zdCBtb3JhbGVGYWN0b3IgPSAodGhpcy5tb3JhbGUgLyAxMDApICogMTI7XG4gICAgY29uc3QgZHJpbGxGYWN0b3IgPSAodGhpcy5kcmlsbCAvIDEwMCkgKiAxNTtcbiAgICBjb25zdCBwZW5hbHR5ID0gdGhpcy5kaXNjaXBsaW5lQnJlYWtkb3duID8gMC41NSA6IDEuMDtcbiAgICByZXR1cm4gTWF0aC5yb3VuZCgoc2FyYXRvZ2FCYXNlICsgbW9yYWxlRmFjdG9yICsgZHJpbGxGYWN0b3IpICogcGVuYWx0eSk7XG4gIH1cblxuICBwdWJsaWMgc2VuZFBhcmlzRW52b3koKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5lbnZveUNvb2xkb3duID4gMCB8fCB0aGlzLnJhdGlvbnMgPCBFTlZPWV9DT1NUKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5yYXRpb25zID0gY2xhbXAodGhpcy5yYXRpb25zIC0gRU5WT1lfQ09TVCwgMCwgMTAwKTtcbiAgICB0aGlzLmVudm95Q29vbGRvd24gPSBFTlZPWV9DT09MRE9XTjtcblxuICAgIGNvbnN0IGV4cGVjdGVkR2FpbiA9IHRoaXMuZ2V0RXhwZWN0ZWRFbnZveUdhaW4oKTtcbiAgICBjb25zdCBlbnZveTogRW52b3lTaGlwRW50aXR5ID0ge1xuICAgICAgaWQ6IHRoaXMubmV4dEVudGl0eUlkKyssXG4gICAgICB4OiBFTlZPWV9TVEFSVF9QT1MueCxcbiAgICAgIHk6IEVOVk9ZX1NUQVJUX1BPUy55LFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICBzdGFydFBvczogeyAuLi5FTlZPWV9TVEFSVF9QT1MgfSxcbiAgICAgIGVuZFBvczogeyAuLi5FTlZPWV9FTkRfUE9TIH0sXG4gICAgICBleHBlY3RlZEdhaW4sXG4gICAgfTtcbiAgICB0aGlzLmVudm95cy5wdXNoKGVudm95KTtcbiAgICB0aGlzLmVtaXQoJ2Vudm95OnNlbnQnLCBlbnZveSk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBEaXBsb21hdGljIGVudm95IGRpc3BhdGNoZWQgdG8gUGFyaXMhIFByb2plY3RlZCBBbGxpYW5jZSBnYWluOiArJHtleHBlY3RlZEdhaW59JS5gKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKHJhd0R0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKE1hdGgubWF4KHJhd0R0LCAwKSwgMC4xKTtcbiAgICBpZiAoZHQgPD0gMCkgcmV0dXJuO1xuXG4gICAgLy8gRXZlbiBvbiB0aXRsZSBzY3JlZW4sIGxldCBwYXRyb2xzIGdlbnRseSByb2FtIGZvciBsaXZlIGFuaW1hdGVkIGJhY2tkcm9wIVxuICAgIHRoaXMudXBkYXRlUGF0cm9scyhkdCwgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyA/IDEuMCA6IDAuNjUpO1xuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIC8vIDEuIENvb2xkb3ducyAmIENhbGVuZGFyXG4gICAgdGhpcy5kYXkgKz0gZHQgLyBTRUNPTkRTX1BFUl9EQVk7XG4gICAgZm9yIChjb25zdCBpZCBvZiBbJ2xhbmNhc3RlcicsICdyZWFkaW5nJywgJ3lvcmsnXSBhcyBEZXBvdElkW10pIHtcbiAgICAgIHRoaXMuZGVwb3RDb29sZG93bnNbaWRdID0gTWF0aC5tYXgoMCwgdGhpcy5kZXBvdENvb2xkb3duc1tpZF0gLSBkdCk7XG4gICAgfVxuICAgIHRoaXMuc2FuaXRhdGlvbkNvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5zYW5pdGF0aW9uQ29vbGRvd24gLSBkdCk7XG4gICAgdGhpcy5lbnZveUNvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5lbnZveUNvb2xkb3duIC0gZHQpO1xuICAgIHRoaXMuZ3J1bWJsZVRvYXN0Q29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmdydW1ibGVUb2FzdENvb2xkb3duIC0gZHQpO1xuXG4gICAgLy8gMi4gQ2FtcCBSYXRpb25zLCBTYW5pdGF0aW9uLCBGYXRpZ3VlLCBEcmlsbCAmIERpc2NpcGxpbmVcbiAgICBjb25zdCByYXRpb25zRHJhaW4gPVxuICAgICAgdGhpcy5yYXRpb25zTW9kZSA9PT0gJ2hhbGYnID8gMC45NSA6IHRoaXMucmF0aW9uc01vZGUgPT09ICdzdGFuZGFyZCcgPyAxLjg1IDogMy4yNTtcbiAgICBjb25zdCBkcmlsbEV4dHJhUmF0aW9ucyA9IHRoaXMuZHJpbGxBY3RpdmUgPyAwLjY1IDogMDtcbiAgICB0aGlzLnJhdGlvbnMgPSBjbGFtcCh0aGlzLnJhdGlvbnMgLSAocmF0aW9uc0RyYWluICsgZHJpbGxFeHRyYVJhdGlvbnMpICogZHQsIDAsIDEwMCk7XG5cbiAgICAvLyBTYW5pdGF0aW9uIHN0ZWFkaWx5IGRlZ3JhZGVzIGluIHdpbnRlciBjYW1wXG4gICAgdGhpcy5zYW5pdGF0aW9uID0gY2xhbXAodGhpcy5zYW5pdGF0aW9uIC0gMS4zNSAqIGR0LCAwLCAxMDApO1xuXG4gICAgLy8gTW9yYWxlICYgRmF0aWd1ZSBlZmZlY3RzXG4gICAgbGV0IG1vcmFsZURlbHRhID0gMDtcbiAgICBpZiAodGhpcy5yYXRpb25zIDw9IDIpIHtcbiAgICAgIG1vcmFsZURlbHRhIC09IDQuMjtcbiAgICAgIHRoaXMudHJvb3BzID0gTWF0aC5tYXgoMCwgdGhpcy50cm9vcHMgLSA0OCAqIGR0KTtcbiAgICB9IGVsc2UgaWYgKHRoaXMucmF0aW9uc01vZGUgPT09ICdoYWxmJykge1xuICAgICAgbW9yYWxlRGVsdGEgLT0gMS4zNTtcbiAgICB9IGVsc2UgaWYgKHRoaXMucmF0aW9uc01vZGUgPT09ICdib29zdCcpIHtcbiAgICAgIG1vcmFsZURlbHRhICs9IDIuMzU7XG4gICAgfSBlbHNlIHtcbiAgICAgIG1vcmFsZURlbHRhIC09IDAuMTg7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2FuaXRhdGlvbiA8IDQwKSB7XG4gICAgICBjb25zdCBzZXZlcml0eSA9ICg0MCAtIHRoaXMuc2FuaXRhdGlvbikgLyA0MDtcbiAgICAgIG1vcmFsZURlbHRhIC09IDEuOCAqIHNldmVyaXR5O1xuICAgICAgdGhpcy50cm9vcHMgPSBNYXRoLm1heCgwLCB0aGlzLnRyb29wcyAtICgyNCArIDU1ICogc2V2ZXJpdHkpICogZHQpO1xuICAgIH1cblxuICAgIC8vIERpc2NpcGxpbmUgYnJlYWtkb3duIHRyaWdnZXJzIHdoZW4gbW9yYWxlIDwgNDUgb3IgZmF0aWd1ZSA+IDcwIGR1cmluZyBkcmlsbFxuICAgIGNvbnN0IHNob3VsZEJyZWFrRG93biA9XG4gICAgICB0aGlzLm1vcmFsZSA8IDQ0IHx8ICh0aGlzLmRyaWxsQWN0aXZlICYmIHRoaXMuZmF0aWd1ZSA+IDcyKSB8fCAodGhpcy5ncnVtYmxpbmcgJiYgdGhpcy5yYXRpb25zTW9kZSAhPT0gJ2Jvb3N0JyAmJiB0aGlzLm1vcmFsZSA8IDU2KTtcblxuICAgIGlmIChzaG91bGRCcmVha0Rvd24gJiYgIXRoaXMuZGlzY2lwbGluZUJyZWFrZG93bikge1xuICAgICAgdGhpcy5kaXNjaXBsaW5lQnJlYWtkb3duID0gdHJ1ZTtcbiAgICAgIHRoaXMuZ3J1bWJsaW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW1pdCgnY2FtcDpicmVha2Rvd24nLCB0cnVlKTtcbiAgICAgIGlmICh0aGlzLmdydW1ibGVUb2FzdENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdEaXNjaXBsaW5lIGJyZWFraW5nIGRvd24hIFRyb29wcyBncnVtYmxpbmcgJiBkdWVsaW5nIFx1MjAxNCBCb29zdCBSYXRpb25zIScpO1xuICAgICAgICB0aGlzLmdydW1ibGVUb2FzdENvb2xkb3duID0gODtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuZGlzY2lwbGluZUJyZWFrZG93biAmJiB0aGlzLm1vcmFsZSA+PSA1NCAmJiB0aGlzLmZhdGlndWUgPCA2Mikge1xuICAgICAgdGhpcy5kaXNjaXBsaW5lQnJlYWtkb3duID0gZmFsc2U7XG4gICAgICB0aGlzLmdydW1ibGluZyA9IGZhbHNlO1xuICAgICAgdGhpcy5lbWl0KCdjYW1wOmJyZWFrZG93bicsIGZhbHNlKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnT3JkZXIgcmVzdG9yZWQgaW4gVmFsbGV5IEZvcmdlIGNhbXAhJyk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMucmF0aW9uc01vZGUgPT09ICdib29zdCcgJiYgdGhpcy5ncnVtYmxpbmcgJiYgdGhpcy5yYXRpb25zID4gOCkge1xuICAgICAgbW9yYWxlRGVsdGEgKz0gMS42O1xuICAgICAgaWYgKHRoaXMubW9yYWxlID49IDQ4KSB7XG4gICAgICAgIHRoaXMuZ3J1bWJsaW5nID0gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZHJpbGxBY3RpdmUpIHtcbiAgICAgIGNvbnN0IHRyYWluaW5nUmF0ZSA9IHRoaXMuZGlzY2lwbGluZUJyZWFrZG93biA/IDAuNjUgOiAyLjY7XG4gICAgICBjb25zdCBmYXRpZ3VlUmF0ZSA9IHRoaXMuZGlzY2lwbGluZUJyZWFrZG93biA/IDQuNCA6IDIuNTtcbiAgICAgIHRoaXMuZHJpbGwgPSBjbGFtcCh0aGlzLmRyaWxsICsgdHJhaW5pbmdSYXRlICogZHQsIDAsIDEwMCk7XG4gICAgICB0aGlzLmZhdGlndWUgPSBjbGFtcCh0aGlzLmZhdGlndWUgKyBmYXRpZ3VlUmF0ZSAqIGR0LCAwLCAxMDApO1xuICAgICAgaWYgKCF0aGlzLmRpc2NpcGxpbmVCcmVha2Rvd24pIHtcbiAgICAgICAgbW9yYWxlRGVsdGEgKz0gMC4zNTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG1vcmFsZURlbHRhIC09IDAuODtcbiAgICAgIH1cbiAgICAgIHRoaXMuZHJpbGxEcnVtVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5kcmlsbERydW1UaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuZHJpbGxEcnVtVGltZXIgPSA0LjI7XG4gICAgICAgIHRoaXMuZW1pdCgnY2FtcDpkcmlsbF9wdWxzZScpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmZhdGlndWUgPSBjbGFtcCh0aGlzLmZhdGlndWUgLSAzLjYgKiBkdCwgMCwgMTAwKTtcbiAgICB9XG5cbiAgICB0aGlzLm1vcmFsZSA9IGNsYW1wKHRoaXMubW9yYWxlICsgbW9yYWxlRGVsdGEgKiBkdCwgMCwgMTAwKTtcblxuICAgIC8vIEltcHJvbXB0dSB0YXJnZXQtcHJhY3RpY2UgZHVlbHMgd2hlbiBkaXNjaXBsaW5lIGlzIGJyb2tlblxuICAgIHRoaXMudXBkYXRlRHVlbHMoZHQpO1xuXG4gICAgLy8gMy4gTW92ZSBTdXBwbHkgV2Fnb25zICYgQ2hlY2sgSW50ZXJjZXB0aW9ucyAvIEFycml2YWxzXG4gICAgdGhpcy51cGRhdGVXYWdvbnMoZHQpO1xuXG4gICAgLy8gNC4gTW92ZSBEaXBsb21hdGljIEVudm95cyB0byBQYXJpc1xuICAgIHRoaXMudXBkYXRlRW52b3lzKGR0KTtcblxuICAgIC8vIDUuIFBhc3NpdmUgc2NvcmUgZm9yIGhvbGRpbmcgdGhlIGxpbmVcbiAgICB0aGlzLnNjb3JlICs9IGR0ICogKHRoaXMubW9yYWxlID4gNTUgPyAyLjIgOiAwLjgpO1xuXG4gICAgLy8gNi4gQ2hlY2sgVmljdG9yeSAvIERlZmVhdFxuICAgIGlmICh0aGlzLmFsbGlhbmNlID49IDEwMCkge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKFxuICAgICAgICB0cnVlLFxuICAgICAgICAnRnJhbmNlIGhhcyBzaWduZWQgdGhlIFRyZWF0eSBvZiBBbGxpYW5jZSEgRnJlbmNoIHdhcnNoaXBzIGFuZCBmdW5kcyBub3cgc2FpbCBmb3IgWW9ya3Rvd24uJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMubW9yYWxlIDw9IDApIHtcbiAgICAgIHRoaXMuZmluaXNoR2FtZShcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICdBcm15IG1vcmFsZSBjb2xsYXBzZWQgaW4gdGhlIHNub3dzIG9mIFZhbGxleSBGb3JnZSBiZWZvcmUgRnJlbmNoIGFpZCBjb3VsZCBiZSBzZWN1cmVkLidcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLnRyb29wcyA8PSAxNTAwKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgIGZhbHNlLFxuICAgICAgICAnV2ludGVyIHNpY2tuZXNzIGFuZCBzdGFydmF0aW9uIGRlcGxldGVkIHRoZSBDb250aW5lbnRhbCByYW5rcyBiZXlvbmQgcmVjb3ZlcnkuJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuZGF5ID49IFdJTlRFUl9UT1RBTF9EQVlTKSB7XG4gICAgICBpZiAodGhpcy5hbGxpYW5jZSA+PSA4MCkge1xuICAgICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgICAgdHJ1ZSxcbiAgICAgICAgICAnU3ByaW5nIGFycml2ZXMgYXQgVmFsbGV5IEZvcmdlISBZb3VyIGRpc2NpcGxpbmVkIGFybXkgbWFyY2hlcyBvdXQgd2l0aCBGcmVuY2ggc3VwcG9ydCB0b3dhcmQgWW9ya3Rvd24uJ1xuICAgICAgICApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5maW5pc2hHYW1lKFxuICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICdTcHJpbmcgYXJyaXZlZCBiZWZvcmUgdGhlIEZyYW5jby1BbWVyaWNhbiBhbGxpYW5jZSB3YXMgc2VhbGVkIGluIFBhcmlzLidcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBhdHJvbHMoZHQ6IG51bWJlciwgc3BlZWRNdWx0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBMYXRlIHdpbnRlciBwYXRyb2xzIG1vdmUgc2xpZ2h0bHkgZmFzdGVyXG4gICAgY29uc3Qgd2ludGVyRXNjYWxhdGlvbiA9IDEgKyBNYXRoLm1pbigwLjI4LCAodGhpcy5kYXkgLyBXSU5URVJfVE9UQUxfREFZUykgKiAwLjI4KTtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wYXRyb2xzKSB7XG4gICAgICBjb25zdCB0YXJnZXQgPSBwLndheXBvaW50c1twLndheXBvaW50SW5kZXhdO1xuICAgICAgY29uc3QgZHggPSB0YXJnZXQueCAtIHAueDtcbiAgICAgIGNvbnN0IGR5ID0gdGFyZ2V0LnkgLSBwLnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgY29uc3Qgc3RlcERpc3QgPSBwLnNwZWVkICogc3BlZWRNdWx0ICogd2ludGVyRXNjYWxhdGlvbiAqIGR0O1xuICAgICAgaWYgKGRpc3QgPD0gc3RlcERpc3QgfHwgZGlzdCA8IDIpIHtcbiAgICAgICAgcC54ID0gdGFyZ2V0Lng7XG4gICAgICAgIHAueSA9IHRhcmdldC55O1xuICAgICAgICBwLndheXBvaW50SW5kZXggPSAocC53YXlwb2ludEluZGV4ICsgMSkgJSBwLndheXBvaW50cy5sZW5ndGg7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwLmFuZ2xlID0gTWF0aC5hdGFuMihkeSwgZHgpO1xuICAgICAgICBwLnggKz0gKGR4IC8gZGlzdCkgKiBzdGVwRGlzdDtcbiAgICAgICAgcC55ICs9IChkeSAvIGRpc3QpICogc3RlcERpc3Q7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVXYWdvbnMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHJlbWFpbmluZzogV2Fnb25FbnRpdHlbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgdyBvZiB0aGlzLndhZ29ucykge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gdy53YXlwb2ludHNbdy53YXlwb2ludEluZGV4XTtcbiAgICAgIGlmICghdGFyZ2V0KSBjb250aW51ZTtcblxuICAgICAgY29uc3QgZHggPSB0YXJnZXQueCAtIHcueDtcbiAgICAgIGNvbnN0IGR5ID0gdGFyZ2V0LnkgLSB3Lnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgY29uc3Qgc3RlcERpc3QgPSB3LnNwZWVkICogZHQ7XG4gICAgICBpZiAoZGlzdCA8PSBzdGVwRGlzdCB8fCBkaXN0IDwgNCkge1xuICAgICAgICB3LnggPSB0YXJnZXQueDtcbiAgICAgICAgdy55ID0gdGFyZ2V0Lnk7XG4gICAgICAgIHcud2F5cG9pbnRJbmRleCsrO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdy5hbmdsZSA9IE1hdGguYXRhbjIoZHksIGR4KTtcbiAgICAgICAgdy54ICs9IChkeCAvIGRpc3QpICogc3RlcERpc3Q7XG4gICAgICAgIHcueSArPSAoZHkgLyBkaXN0KSAqIHN0ZXBEaXN0O1xuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayBCcml0aXNoIHBhdHJvbCBpbnRlcmNlcHRpb24hXG4gICAgICBsZXQgaW50ZXJjZXB0ZWQgPSBmYWxzZTtcbiAgICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBhdHJvbHMpIHtcbiAgICAgICAgaWYgKE1hdGguaHlwb3Qody54IC0gcC54LCB3LnkgLSBwLnkpIDw9IHAuZGV0ZWN0UmFkaXVzKSB7XG4gICAgICAgICAgaW50ZXJjZXB0ZWQgPSB0cnVlO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChpbnRlcmNlcHRlZCkge1xuICAgICAgICB0aGlzLmNvbnZveXNJbnRlcmNlcHRlZCsrO1xuICAgICAgICAvLyBTZXZlcmUgdHJvb3AgbW9yYWxlIGRyb3AgJiBpbnN0YW50IHJlc291cmNlIHJlc2VydmUgcGx1bmdlIVxuICAgICAgICB0aGlzLm1vcmFsZSA9IGNsYW1wKHRoaXMubW9yYWxlIC0gMTQsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMucmF0aW9ucyA9IGNsYW1wKHRoaXMucmF0aW9ucyAtIDEyLCAwLCAxMDApO1xuICAgICAgICBpZiAodGhpcy5zZWxlY3RlZFdhZ29uSWQgPT09IHcuaWQpIHRoaXMuc2VsZWN0ZWRXYWdvbklkID0gbnVsbDtcbiAgICAgICAgdGhpcy5lbWl0KCd3YWdvbjppbnRlcmNlcHRlZCcsIHcpO1xuICAgICAgICB0aGlzLmVtaXQoXG4gICAgICAgICAgJ3RvYXN0JyxcbiAgICAgICAgICBgQ09OVk9ZIElOVEVSQ0VQVEVEISBCcml0aXNoIHBhdHJvbCBzZWl6ZWQgJHt3LmNhcmdvTGFiZWx9ICgtMTQlIE1vcmFsZSwgLTEyIFJhdGlvbnMpIWBcbiAgICAgICAgKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIENoZWNrIGFycml2YWwgYXQgVmFsbGV5IEZvcmdlXG4gICAgICBpZiAody53YXlwb2ludEluZGV4ID49IHcud2F5cG9pbnRzLmxlbmd0aCkge1xuICAgICAgICB0aGlzLmNvbnZveXNEZWxpdmVyZWQrKztcbiAgICAgICAgY29uc3QgY2ZnID0gREVQT1RTLmZpbmQoKGQpID0+IGQuaWQgPT09IHcuZGVwb3RJZCk7XG4gICAgICAgIGlmIChjZmcpIHtcbiAgICAgICAgICB0aGlzLnJhdGlvbnMgPSBjbGFtcCh0aGlzLnJhdGlvbnMgKyBjZmcucmV3YXJkcy5yYXRpb25zLCAwLCAxMDApO1xuICAgICAgICAgIHRoaXMubW9yYWxlID0gY2xhbXAodGhpcy5tb3JhbGUgKyBjZmcucmV3YXJkcy5tb3JhbGUsIDAsIDEwMCk7XG4gICAgICAgICAgdGhpcy5zYW5pdGF0aW9uID0gY2xhbXAodGhpcy5zYW5pdGF0aW9uICsgY2ZnLnJld2FyZHMuc2FuaXRhdGlvbiwgMCwgMTAwKTtcbiAgICAgICAgICB0aGlzLmRyaWxsID0gY2xhbXAodGhpcy5kcmlsbCArIGNmZy5yZXdhcmRzLmRyaWxsLCAwLCAxMDApO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2NvcmUgKz0gOTA7XG4gICAgICAgIGlmICh0aGlzLnNlbGVjdGVkV2Fnb25JZCA9PT0gdy5pZCkgdGhpcy5zZWxlY3RlZFdhZ29uSWQgPSBudWxsO1xuICAgICAgICB0aGlzLmVtaXQoJ3dhZ29uOmFycml2ZWQnLCB3LCBjZmcpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgcmVtYWluaW5nLnB1c2godyk7XG4gICAgfVxuICAgIHRoaXMud2Fnb25zID0gcmVtYWluaW5nO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVFbnZveXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZTogRW52b3lTaGlwRW50aXR5W10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbnZveXMpIHtcbiAgICAgIGUucHJvZ3Jlc3MgKz0gZHQgLyBFTlZPWV9UUkFWRUxfVElNRTtcbiAgICAgIGNvbnN0IHQgPSBjbGFtcChlLnByb2dyZXNzLCAwLCAxKTtcbiAgICAgIGUueCA9IGUuc3RhcnRQb3MueCArIChlLmVuZFBvcy54IC0gZS5zdGFydFBvcy54KSAqIHQ7XG4gICAgICBlLnkgPSBlLnN0YXJ0UG9zLnkgKyAoZS5lbmRQb3MueSAtIGUuc3RhcnRQb3MueSkgKiB0ICsgTWF0aC5zaW4odCAqIE1hdGguUEkpICogLTE0O1xuXG4gICAgICBpZiAoZS5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIHRoaXMuZW52b3lzQ29tcGxldGVkKys7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBlLmV4cGVjdGVkR2FpbjtcbiAgICAgICAgdGhpcy5hbGxpYW5jZSA9IGNsYW1wKHRoaXMuYWxsaWFuY2UgKyBnYWluLCAwLCAxMDApO1xuICAgICAgICAvLyBGcmVuY2ggZmluYW5jaWFsICYgc3VwcGx5IGFpZCBhcnJpdmVzIHdpdGggc3VjY2Vzc2Z1bCBlbnZveXMhXG4gICAgICAgIGNvbnN0IGFpZFJhdGlvbnMgPSBNYXRoLnJvdW5kKDggKyBnYWluICogMC4zNSk7XG4gICAgICAgIHRoaXMucmF0aW9ucyA9IGNsYW1wKHRoaXMucmF0aW9ucyArIGFpZFJhdGlvbnMsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMubW9yYWxlID0gY2xhbXAodGhpcy5tb3JhbGUgKyA1LCAwLCAxMDApO1xuICAgICAgICB0aGlzLnNjb3JlICs9IDE4MCArIGdhaW4gKiA2O1xuICAgICAgICB0aGlzLmVtaXQoJ2Vudm95OnJlc29sdmVkJywgZSwgZ2FpbiwgYWlkUmF0aW9ucyk7XG4gICAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgICAndG9hc3QnLFxuICAgICAgICAgIGBQYXJpcyBFbnZveSBzdWNjZWVkZWQhICske2dhaW59JSBGcmVuY2ggQWxsaWFuY2UgJiArJHthaWRSYXRpb25zfSBSYXRpb25zIGluIEZyZW5jaCBhaWQhYFxuICAgICAgICApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnB1c2goZSk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuZW52b3lzID0gYWN0aXZlO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVEdWVscyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBkIG9mIHRoaXMuZHVlbHMpIHtcbiAgICAgIGQudGltZXIgLT0gZHQ7XG4gICAgfVxuICAgIHRoaXMuZHVlbHMgPSB0aGlzLmR1ZWxzLmZpbHRlcigoZCkgPT4gZC50aW1lciA+IDApO1xuXG4gICAgaWYgKHRoaXMuZGlzY2lwbGluZUJyZWFrZG93bikge1xuICAgICAgdGhpcy5kdWVsQ29vbGRvd24gLT0gZHQ7XG4gICAgICBpZiAodGhpcy5kdWVsQ29vbGRvd24gPD0gMCkge1xuICAgICAgICB0aGlzLmR1ZWxDb29sZG93biA9IDIuODtcbiAgICAgICAgY29uc3QgYW5nbGUgPSAodGhpcy5uZXh0RW50aXR5SWQgKiAxLjcpICUgKE1hdGguUEkgKiAyKTtcbiAgICAgICAgY29uc3QgZHVlbDogRHVlbEV2ZW50ID0ge1xuICAgICAgICAgIGlkOiB0aGlzLm5leHRFbnRpdHlJZCsrLFxuICAgICAgICAgIHg6IFZBTExFWV9GT1JHRV9QT1MueCArIE1hdGguY29zKGFuZ2xlKSAqIDUyLFxuICAgICAgICAgIHk6IFZBTExFWV9GT1JHRV9QT1MueSArIE1hdGguc2luKGFuZ2xlKSAqIDQ0LFxuICAgICAgICAgIHRpbWVyOiAxLjgsXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMuZHVlbHMucHVzaChkdWVsKTtcbiAgICAgICAgdGhpcy5lbWl0KCdjYW1wOmR1ZWwnLCBkdWVsKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaEdhbWUodmljdG9yeTogYm9vbGVhbiwgcmVhc29uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy52aWN0b3J5ID0gdmljdG9yeTtcbiAgICB0aGlzLmVuZFJlYXNvbiA9IHJlYXNvbjtcbiAgICBpZiAodmljdG9yeSkge1xuICAgICAgdGhpcy5zY29yZSArPSBNYXRoLnJvdW5kKHRoaXMubW9yYWxlICogOCArIHRoaXMuZHJpbGwgKiA2ICsgdGhpcy50cm9vcHMgKiAwLjA4KTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdnYW1lOm92ZXInLCB2aWN0b3J5LCByZWFzb24pO1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHZpY3Rvcnk6IHRoaXMudmljdG9yeSxcbiAgICAgIGVuZFJlYXNvbjogdGhpcy5lbmRSZWFzb24sXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgc2NvcmU6IE1hdGgucm91bmQodGhpcy5zY29yZSksXG4gICAgICBsaXZlczogTWF0aC5tYXgoMCwgTWF0aC5jZWlsKHRoaXMubW9yYWxlIC8gMjUpKSxcbiAgICAgIGRheTogTWF0aC5mbG9vcih0aGlzLmRheSksXG4gICAgICBtYXhEYXlzOiBXSU5URVJfVE9UQUxfREFZUyxcbiAgICAgIGRhdGVMYWJlbDogZm9ybWF0V2ludGVyRGF0ZSh0aGlzLmRheSksXG4gICAgICB0cm9vcHM6IE1hdGgucm91bmQodGhpcy50cm9vcHMpLFxuICAgICAgbW9yYWxlOiBNYXRoLnJvdW5kKHRoaXMubW9yYWxlKSxcbiAgICAgIHJhdGlvbnM6IE1hdGgucm91bmQodGhpcy5yYXRpb25zKSxcbiAgICAgIHNhbml0YXRpb246IE1hdGgucm91bmQodGhpcy5zYW5pdGF0aW9uKSxcbiAgICAgIGRyaWxsOiBNYXRoLnJvdW5kKHRoaXMuZHJpbGwpLFxuICAgICAgZmF0aWd1ZTogTWF0aC5yb3VuZCh0aGlzLmZhdGlndWUpLFxuICAgICAgYWxsaWFuY2U6IE1hdGgucm91bmQodGhpcy5hbGxpYW5jZSksXG4gICAgICByYXRpb25zTW9kZTogdGhpcy5yYXRpb25zTW9kZSxcbiAgICAgIGRyaWxsQWN0aXZlOiB0aGlzLmRyaWxsQWN0aXZlLFxuICAgICAgZGlzY2lwbGluZUJyZWFrZG93bjogdGhpcy5kaXNjaXBsaW5lQnJlYWtkb3duLFxuICAgICAgZ3J1bWJsaW5nOiB0aGlzLmdydW1ibGluZyxcbiAgICAgIHNlbGVjdGVkV2Fnb25JZDogdGhpcy5zZWxlY3RlZFdhZ29uSWQsXG4gICAgICBkZXBvdFJvdXRlczogeyAuLi50aGlzLmRlcG90Um91dGVzIH0sXG4gICAgICBkZXBvdENvb2xkb3duczogeyAuLi50aGlzLmRlcG90Q29vbGRvd25zIH0sXG4gICAgICBzYW5pdGF0aW9uQ29vbGRvd246IE51bWJlcih0aGlzLnNhbml0YXRpb25Db29sZG93bi50b0ZpeGVkKDEpKSxcbiAgICAgIGVudm95Q29vbGRvd246IE51bWJlcih0aGlzLmVudm95Q29vbGRvd24udG9GaXhlZCgxKSksXG4gICAgICBjb252b3lzRGVsaXZlcmVkOiB0aGlzLmNvbnZveXNEZWxpdmVyZWQsXG4gICAgICBjb252b3lzSW50ZXJjZXB0ZWQ6IHRoaXMuY29udm95c0ludGVyY2VwdGVkLFxuICAgICAgZW52b3lzQ29tcGxldGVkOiB0aGlzLmVudm95c0NvbXBsZXRlZCxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiBWQUxMRVlfRk9SR0VfUE9TLngsXG4gICAgICAgIHk6IFZBTExFWV9GT1JHRV9QT1MueSxcbiAgICAgICAgd2Fnb25zOiB0aGlzLndhZ29ucy5sZW5ndGgsXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgRU5WT1lfQ09TVCwgU0FOSVRBVElPTl9DT1NUIH0gZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IHR5cGUgeyBDYW1wYWlnbkF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IENhbXBhaWduU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IERlcG90SWQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIENhbXBhaWduVUkge1xuICBwcml2YXRlIHNpbTogQ2FtcGFpZ25TaW11bGF0aW9uO1xuICBwcml2YXRlIGF1ZGlvOiBDYW1wYWlnbkF1ZGlvO1xuICBwcml2YXRlIHRvYXN0VGltZW91dDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYmVzdFNjb3JlID0gMDtcblxuICBwcml2YXRlIHRvcEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtYmFyJykhO1xuICBwcml2YXRlIG1pZGRsZVN0cmlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21pZGRsZS1zdHJpcCcpITtcbiAgcHJpdmF0ZSBib3R0b21Eb2NrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1kb2NrJykhO1xuICBwcml2YXRlIHRpdGxlTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtbW9kYWwnKSE7XG4gIHByaXZhdGUgZW5kTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW1vZGFsJykhO1xuXG4gIHByaXZhdGUgaHVkRGF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF0ZScpITtcbiAgcHJpdmF0ZSBodWRUcm9vcHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRyb29wcycpITtcbiAgcHJpdmF0ZSBodWRGYXRpZ3VlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1mYXRpZ3VlJykhO1xuXG4gIHByaXZhdGUgdmFsTW9yYWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1tb3JhbGUnKSE7XG4gIHByaXZhdGUgYmFyTW9yYWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1tb3JhbGUnKSE7XG4gIHByaXZhdGUgdmFsUmF0aW9ucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtcmF0aW9ucycpITtcbiAgcHJpdmF0ZSBiYXJSYXRpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1yYXRpb25zJykhO1xuICBwcml2YXRlIHZhbFNhbml0YXRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXNhbml0YXRpb24nKSE7XG4gIHByaXZhdGUgYmFyU2FuaXRhdGlvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItc2FuaXRhdGlvbicpITtcbiAgcHJpdmF0ZSB2YWxEcmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtZHJpbGwnKSE7XG4gIHByaXZhdGUgYmFyRHJpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWRyaWxsJykhO1xuICBwcml2YXRlIHZhbEFsbGlhbmNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1hbGxpYW5jZScpITtcbiAgcHJpdmF0ZSBiYXJBbGxpYW5jZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItYWxsaWFuY2UnKSE7XG5cbiAgcHJpdmF0ZSBkaXNjaXBsaW5lQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc2NpcGxpbmUtYmFubmVyJykhO1xuICBwcml2YXRlIHNlbGVjdGlvbkhpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsZWN0aW9uLWhpbnQnKSE7XG4gIHByaXZhdGUgZXZlbnRUb2FzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC10b2FzdCcpITtcblxuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5EZXBvdExhbmNhc3RlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZGVwb3QtbGFuY2FzdGVyJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuRGVwb3RSZWFkaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kZXBvdC1yZWFkaW5nJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuRGVwb3RZb3JrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1kZXBvdC15b3JrJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5SYXRpb25zTW9kZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmF0aW9ucy1tb2RlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgbGJsUmF0aW9uc01vZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLXJhdGlvbnMtbW9kZScpITtcbiAgcHJpdmF0ZSBzdWJSYXRpb25zTW9kZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdWItcmF0aW9ucy1tb2RlJykhO1xuICBwcml2YXRlIGJ0blNhbml0YXRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNhbml0YXRpb24nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5EcmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZHJpbGwnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5FbnZveSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZW52b3knKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzdWJFbnZveSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdWItZW52b3knKSE7XG5cbiAgcHJpdmF0ZSBlbmRFeWVicm93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1leWVicm93JykhO1xuICBwcml2YXRlIGVuZFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgcHJpdmF0ZSBlbmREZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1kZXNjJykhO1xuICBwcml2YXRlIGVuZERhdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRhdGUnKSE7XG4gIHByaXZhdGUgZW5kQWxsaWFuY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWFsbGlhbmNlJykhO1xuICBwcml2YXRlIGVuZERlbGl2ZXJlZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVsaXZlcmVkJykhO1xuICBwcml2YXRlIGVuZFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zY29yZScpITtcblxuICBjb25zdHJ1Y3RvcihzaW06IENhbXBhaWduU2ltdWxhdGlvbiwgYXVkaW86IENhbXBhaWduQXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG5cbiAgICB2b2lkIGxvYWRTdGF0ZTx7IGJlc3RTY29yZTogbnVtYmVyIH0+KCd2YWxsZXlfZm9yZ2Vfc2F2ZV92MScsIHsgYmVzdFNjb3JlOiAwIH0pLnRoZW4oKGRhdGEpID0+IHtcbiAgICAgIHRoaXMuYmVzdFNjb3JlID0gZGF0YS5iZXN0U2NvcmUgfHwgMDtcbiAgICB9KTtcblxuICAgIHRoaXMuYmluZENvbnRyb2xzKCk7XG4gICAgdGhpcy5iaW5kU2ltRXZlbnRzKCk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZENvbnRyb2xzKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0R2FtZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aV9jbGljaycsIDAuNik7XG4gICAgICB0aGlzLnNpbS5zdGFydCgpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9O1xuXG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHN0YXJ0R2FtZSk7XG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgc3RhcnRHYW1lKTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJywgMC41KTtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZCghdGhpcy5zaW0ucGF1c2VkKTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IHdpcmVEZXBvdCA9IChidG46IEhUTUxCdXR0b25FbGVtZW50LCBpZDogRGVwb3RJZCkgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zaW0uZGlzcGF0Y2hEZXBvdChpZCk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9KTtcbiAgICB9O1xuICAgIHdpcmVEZXBvdCh0aGlzLmJ0bkRlcG90TGFuY2FzdGVyLCAnbGFuY2FzdGVyJyk7XG4gICAgd2lyZURlcG90KHRoaXMuYnRuRGVwb3RSZWFkaW5nLCAncmVhZGluZycpO1xuICAgIHdpcmVEZXBvdCh0aGlzLmJ0bkRlcG90WW9yaywgJ3lvcmsnKTtcblxuICAgIHRoaXMuYnRuUmF0aW9uc01vZGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3VpX2NsaWNrJywgMC41KTtcbiAgICAgIHRoaXMuc2ltLmN5Y2xlUmF0aW9uc01vZGUoKTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNhbml0YXRpb24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5vcmRlclNhbml0YXRpb25Td2VlcCgpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRHJpbGwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS50b2dnbGVEcmlsbCgpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRW52b3kuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5zZW5kUGFyaXNFbnZveSgpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbigndG9hc3QnLCAobXNnOiBzdHJpbmcpID0+IHtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KG1zZyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignZ2FtZTpvdmVyJywgKHZpY3Rvcnk6IGJvb2xlYW4sIHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICAgIGlmIChzbmFwLnNjb3JlID4gdGhpcy5iZXN0U2NvcmUpIHtcbiAgICAgICAgdGhpcy5iZXN0U2NvcmUgPSBzbmFwLnNjb3JlO1xuICAgICAgICB2b2lkIHNhdmVTdGF0ZSgndmFsbGV5X2ZvcmdlX3NhdmVfdjEnLCB7IGJlc3RTY29yZTogdGhpcy5iZXN0U2NvcmUgfSk7XG4gICAgICB9XG4gICAgICB0aGlzLmVuZEV5ZWJyb3cudGV4dENvbnRlbnQgPSB2aWN0b3J5ID8gJ1ZpY3RvcnkgXHUyMDIyIFJvYWQgdG8gWW9ya3Rvd24nIDogJ0NhbXBhaWduIExvc3QnO1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9IHZpY3RvcnlcbiAgICAgICAgPyAnRnJhbmNvLUFtZXJpY2FuIEFsbGlhbmNlIFNlY3VyZWQhJ1xuICAgICAgICA6ICdWYWxsZXkgRm9yZ2UgV2ludGVyIE92ZXJ3aGVsbWVkJztcbiAgICAgIHRoaXMuZW5kRGVzYy50ZXh0Q29udGVudCA9IHJlYXNvbjtcbiAgICAgIHRoaXMuZW5kRGF0ZS50ZXh0Q29udGVudCA9IHNuYXAuZGF0ZUxhYmVsO1xuICAgICAgdGhpcy5lbmRBbGxpYW5jZS50ZXh0Q29udGVudCA9IGAke3NuYXAuYWxsaWFuY2V9JWA7XG4gICAgICB0aGlzLmVuZERlbGl2ZXJlZC50ZXh0Q29udGVudCA9IGAke3NuYXAuY29udm95c0RlbGl2ZXJlZH1gO1xuICAgICAgdGhpcy5lbmRTY29yZS50ZXh0Q29udGVudCA9IGAke3NuYXAuc2NvcmV9IChCZXN0OiAke3RoaXMuYmVzdFNjb3JlfSlgO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1RvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5ldmVudFRvYXN0LnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRoaXMuZXZlbnRUb2FzdC5jbGFzc0xpc3QucmVtb3ZlKCdodWQtaGlkZGVuJyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lb3V0ICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lb3V0KTtcbiAgICB9XG4gICAgdGhpcy50b2FzdFRpbWVvdXQgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmV2ZW50VG9hc3QuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgIH0sIDM2MDApO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcigpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuXG4gICAgdGhpcy50aXRsZU1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2h1ZC1oaWRkZW4nLCBzLnNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgcy5zY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuXG4gICAgdGhpcy50b3BCYXIuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMubWlkZGxlU3RyaXAuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuYm90dG9tRG9jay5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgIWlzUGxheWluZyk7XG5cbiAgICBpZiAoIWlzUGxheWluZykgcmV0dXJuO1xuXG4gICAgdGhpcy5odWREYXRlLnRleHRDb250ZW50ID0gcy5kYXRlTGFiZWw7XG4gICAgdGhpcy5odWRUcm9vcHMudGV4dENvbnRlbnQgPSBgVHJvb3BzOiAke3MudHJvb3BzLnRvTG9jYWxlU3RyaW5nKCl9YDtcbiAgICB0aGlzLmh1ZEZhdGlndWUudGV4dENvbnRlbnQgPSBgRmF0aWd1ZTogJHtzLmZhdGlndWV9JWA7XG5cbiAgICB0aGlzLnZhbE1vcmFsZS50ZXh0Q29udGVudCA9IGAke3MubW9yYWxlfSVgO1xuICAgIHRoaXMuYmFyTW9yYWxlLnN0eWxlLndpZHRoID0gYCR7cy5tb3JhbGV9JWA7XG4gICAgdGhpcy5iYXJNb3JhbGUuY2xhc3NMaXN0LnRvZ2dsZSgnd2FybicsIHMubW9yYWxlIDwgNTUgJiYgcy5tb3JhbGUgPj0gMzUpO1xuICAgIHRoaXMuYmFyTW9yYWxlLmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIHMubW9yYWxlIDwgMzUpO1xuXG4gICAgdGhpcy52YWxSYXRpb25zLnRleHRDb250ZW50ID0gYCR7cy5yYXRpb25zfWA7XG4gICAgdGhpcy5iYXJSYXRpb25zLnN0eWxlLndpZHRoID0gYCR7cy5yYXRpb25zfSVgO1xuXG4gICAgdGhpcy52YWxTYW5pdGF0aW9uLnRleHRDb250ZW50ID0gYCR7cy5zYW5pdGF0aW9ufSVgO1xuICAgIHRoaXMuYmFyU2FuaXRhdGlvbi5zdHlsZS53aWR0aCA9IGAke3Muc2FuaXRhdGlvbn0lYDtcblxuICAgIHRoaXMudmFsRHJpbGwudGV4dENvbnRlbnQgPSBgJHtzLmRyaWxsfSVgO1xuICAgIHRoaXMuYmFyRHJpbGwuc3R5bGUud2lkdGggPSBgJHtzLmRyaWxsfSVgO1xuXG4gICAgdGhpcy52YWxBbGxpYW5jZS50ZXh0Q29udGVudCA9IGAke3MuYWxsaWFuY2V9JWA7XG4gICAgdGhpcy5iYXJBbGxpYW5jZS5zdHlsZS53aWR0aCA9IGAke3MuYWxsaWFuY2V9JWA7XG5cbiAgICB0aGlzLmRpc2NpcGxpbmVCYW5uZXIuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFzLmRpc2NpcGxpbmVCcmVha2Rvd24pO1xuICAgIHRoaXMuc2VsZWN0aW9uSGludC5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgcy5zZWxlY3RlZFdhZ29uSWQgPT09IG51bGwpO1xuXG4gICAgdGhpcy5idG5QYXVzZS50ZXh0Q29udGVudCA9IHMucGF1c2VkID8gJ1Jlc3VtZScgOiAnUGF1c2UnO1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gJ011dGVkJyA6ICdTb3VuZCc7XG5cbiAgICAvLyBEZXBvdCBkaXNwYXRjaCBidXR0b25zXG4gICAgY29uc3QgdXBkYXRlRGVwb3RCdG4gPSAoYnRuOiBIVE1MQnV0dG9uRWxlbWVudCwgaWQ6IERlcG90SWQsIGNhcmdvOiBzdHJpbmcpID0+IHtcbiAgICAgIGNvbnN0IGNkID0gcy5kZXBvdENvb2xkb3duc1tpZF07XG4gICAgICBidG4uZGlzYWJsZWQgPSBjZCA+IDAgfHwgcy5wYXVzZWQ7XG4gICAgICBjb25zdCBzdWIgPSBidG4ucXVlcnlTZWxlY3RvcignLmJ0bi1zdWInKTtcbiAgICAgIGlmIChzdWIpIHtcbiAgICAgICAgc3ViLnRleHRDb250ZW50ID0gY2QgPiAwID8gYFJlYWR5IGluICR7TWF0aC5jZWlsKGNkKX1zYCA6IGAke2NhcmdvfSAoJHtzLmRlcG90Um91dGVzW2lkXX0pYDtcbiAgICAgIH1cbiAgICB9O1xuICAgIHVwZGF0ZURlcG90QnRuKHRoaXMuYnRuRGVwb3RMYW5jYXN0ZXIsICdsYW5jYXN0ZXInLCAnUmF0aW9ucycpO1xuICAgIHVwZGF0ZURlcG90QnRuKHRoaXMuYnRuRGVwb3RSZWFkaW5nLCAncmVhZGluZycsICdXb29kJyk7XG4gICAgdXBkYXRlRGVwb3RCdG4odGhpcy5idG5EZXBvdFlvcmssICd5b3JrJywgJ0dlYXInKTtcblxuICAgIC8vIFJhdGlvbnMgbW9kZSBidXR0b25cbiAgICBpZiAocy5yYXRpb25zTW9kZSA9PT0gJ2hhbGYnKSB7XG4gICAgICB0aGlzLmxibFJhdGlvbnNNb2RlLnRleHRDb250ZW50ID0gJ0hhbGYgUmF0aW9ucyc7XG4gICAgICB0aGlzLnN1YlJhdGlvbnNNb2RlLnRleHRDb250ZW50ID0gJ1NhdmVzIGZvb2QnO1xuICAgICAgdGhpcy5idG5SYXRpb25zTW9kZS5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgICB9IGVsc2UgaWYgKHMucmF0aW9uc01vZGUgPT09ICdzdGFuZGFyZCcpIHtcbiAgICAgIHRoaXMubGJsUmF0aW9uc01vZGUudGV4dENvbnRlbnQgPSAnU3RhbmRhcmQgUmF0aW9ucyc7XG4gICAgICB0aGlzLnN1YlJhdGlvbnNNb2RlLnRleHRDb250ZW50ID0gJ0JhbGFuY2VkJztcbiAgICAgIHRoaXMuYnRuUmF0aW9uc01vZGUuY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubGJsUmF0aW9uc01vZGUudGV4dENvbnRlbnQgPSAnQm9vc3QgUmF0aW9ucyc7XG4gICAgICB0aGlzLnN1YlJhdGlvbnNNb2RlLnRleHRDb250ZW50ID0gJ1F1ZWxscyB1bnJlc3QnO1xuICAgICAgdGhpcy5idG5SYXRpb25zTW9kZS5jbGFzc0xpc3QuYWRkKCdhY3RpdmUnKTtcbiAgICB9XG4gICAgdGhpcy5idG5SYXRpb25zTW9kZS5jbGFzc0xpc3QudG9nZ2xlKCdidG4tYWxlcnQnLCBzLmRpc2NpcGxpbmVCcmVha2Rvd24gJiYgcy5yYXRpb25zTW9kZSAhPT0gJ2Jvb3N0Jyk7XG5cbiAgICAvLyBTYW5pdGF0aW9uIGJ1dHRvblxuICAgIHRoaXMuYnRuU2FuaXRhdGlvbi5kaXNhYmxlZCA9IHMuc2FuaXRhdGlvbkNvb2xkb3duID4gMCB8fCBzLnJhdGlvbnMgPCBTQU5JVEFUSU9OX0NPU1QgfHwgcy5wYXVzZWQ7XG4gICAgY29uc3Qgc2FuU3ViID0gdGhpcy5idG5TYW5pdGF0aW9uLnF1ZXJ5U2VsZWN0b3IoJy5idG4tc3ViJyk7XG4gICAgaWYgKHNhblN1Yikge1xuICAgICAgc2FuU3ViLnRleHRDb250ZW50ID1cbiAgICAgICAgcy5zYW5pdGF0aW9uQ29vbGRvd24gPiAwID8gYFdhaXQgJHtNYXRoLmNlaWwocy5zYW5pdGF0aW9uQ29vbGRvd24pfXNgIDogYC0ke1NBTklUQVRJT05fQ09TVH0gUmF0aW9uc2A7XG4gICAgfVxuXG4gICAgLy8gRHJpbGwgYnV0dG9uXG4gICAgdGhpcy5idG5EcmlsbC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzLmRyaWxsQWN0aXZlKTtcbiAgICBjb25zdCBkcmlsbFN1YiA9IHRoaXMuYnRuRHJpbGwucXVlcnlTZWxlY3RvcignLmJ0bi1zdWInKTtcbiAgICBpZiAoZHJpbGxTdWIpIHtcbiAgICAgIGRyaWxsU3ViLnRleHRDb250ZW50ID0gcy5kcmlsbEFjdGl2ZSA/ICdEcmlsbGluZyAoVGFwIHN0b3ApJyA6ICcrRHJpbGwgLyArRmF0aWd1ZSc7XG4gICAgfVxuXG4gICAgLy8gRW52b3kgYnV0dG9uXG4gICAgY29uc3QgZXhwZWN0ZWRHYWluID0gdGhpcy5zaW0uZ2V0RXhwZWN0ZWRFbnZveUdhaW4oKTtcbiAgICB0aGlzLmJ0bkVudm95LmRpc2FibGVkID0gcy5lbnZveUNvb2xkb3duID4gMCB8fCBzLnJhdGlvbnMgPCBFTlZPWV9DT1NUIHx8IHMucGF1c2VkO1xuICAgIHRoaXMuc3ViRW52b3kudGV4dENvbnRlbnQgPVxuICAgICAgcy5lbnZveUNvb2xkb3duID4gMFxuICAgICAgICA/IGBOZXh0IGluICR7TWF0aC5jZWlsKHMuZW52b3lDb29sZG93bil9c2BcbiAgICAgICAgOiBgKyR7ZXhwZWN0ZWRHYWlufSUgKC0ke0VOVk9ZX0NPU1R9IFJhdGlvbnMpYDtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFRO0FBRTNELGVBQU87QUFBQSxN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QSxNQUNaO0FBQUEsTUFDQSxVQUFVO0FBQ1IsWUFBSSxNQUFNO0FBQ1YsV0FBRyxPQUFPO0FBQUEsTUFDWjtBQUFBLE1BQ0EsY0FBYyxJQUFJO0FBQ2hCLGNBQU0sS0FBSyxJQUFJLGNBQWMsRUFBRTtBQUMvQixXQUFHLE9BQU87QUFDVixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsaUJBQWlCLElBQUk7QUFDbkIsWUFBSSxpQkFBaUIsRUFBRTtBQUN2QixXQUFHLE9BQU87QUFBQSxNQUNaO0FBQUEsTUFDQSxlQUFlO0FBQ2IsWUFBSSxpQkFBaUI7QUFDckIsV0FBRyxPQUFPO0FBQUEsTUFDWjtBQUFBLE1BQ0Esa0JBQWtCO0FBQ2hCLGNBQU0sS0FBSyxJQUFJLHFCQUFxQjtBQUNwQyxXQUFHLE9BQU87QUFDVixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsY0FBYztBQUNaLFlBQUksWUFBWTtBQUNoQixXQUFHLE9BQU87QUFBQSxNQUNaO0FBQUEsTUFDQSxZQUFZO0FBQ1YsY0FBTSxLQUFLLElBQUksZUFBZTtBQUM5QixXQUFHLE9BQU87QUFDVixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
