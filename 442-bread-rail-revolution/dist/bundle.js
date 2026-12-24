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

  // ../tmp/pf-build-phaser-shim-HONp7j/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-HONp7j/phaser-global-shim.cjs"(exports, module) {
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
    bgm: "assets/audio/bgm_constructivist.mp3",
    click: "assets/audio/sfx_click.wav",
    stamp: "assets/audio/sfx_stamp.wav",
    telegraph: "assets/audio/sfx_telegraph.wav",
    train: "assets/audio/sfx_train_whistle.wav",
    alarm: "assets/audio/sfx_alarm.wav",
    militia: "assets/audio/sfx_militia.wav",
    victory: "assets/audio/sfx_victory.wav",
    collapse: "assets/audio/sfx_collapse.wav"
  };
  var GameAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "brr_1917_muted",
        defaultSfxMinGapMs: 55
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
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    toggleMute() {
      const muted = this.manager.toggleMute();
      return muted;
    }
    isMuted() {
      return this.manager.isMuted();
    }
    playClick() {
      this.manager.playSfx("click", { volume: 0.55, jitter: 0.06 });
    }
    playStamp() {
      this.manager.playSfx("stamp", { volume: 0.8 });
    }
    playTelegraph() {
      this.manager.playSfx("telegraph", { volume: 0.65 });
    }
    playTrain() {
      this.manager.playSfx("train", { volume: 0.65 });
    }
    playAlarm() {
      this.manager.playSfx("alarm", { volume: 0.72 });
    }
    playMilitia() {
      this.manager.playSfx("militia", { volume: 0.75 });
    }
    playVictory() {
      this.manager.playSfx("victory", { volume: 0.85 });
    }
    playCollapse() {
      this.manager.playSfx("collapse", { volume: 0.85 });
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/events.ts
  var MAX_TURNS = 16;
  var MAP_NODES = [
    {
      id: "front",
      name: "Eastern Front",
      shortName: "EASTERN FRONT",
      nx: 0.13,
      ny: 0.5,
      iconKey: "front_icon",
      kind: "front",
      linkedAlloc: "frontSupply",
      description: "WWI Northern & Western Front trenches. Starving supply lines triggers casualties and mutiny."
    },
    {
      id: "vyborg",
      name: "Vyborg District",
      shortName: "VYBORG",
      nx: 0.44,
      ny: 0.22,
      iconKey: "factory_icon",
      kind: "district",
      hasBreadQueue: true,
      linkedAlloc: "urbanGrain",
      description: "Militant industrial ward north of the Neva. Bread queues turn crimson quickly when flour runs short."
    },
    {
      id: "palace",
      name: "Central / Winter Palace",
      shortName: "WINTER PALACE",
      nx: 0.46,
      ny: 0.5,
      iconKey: "palace_icon",
      kind: "district",
      hasBreadQueue: true,
      linkedAlloc: "urbanGrain",
      description: "Seat of the Provisional Government. Dual Power fractures here if urban hunger and anger surge."
    },
    {
      id: "narva",
      name: "Narva District",
      shortName: "NARVA",
      nx: 0.34,
      ny: 0.77,
      iconKey: "factory_icon",
      kind: "district",
      hasBreadQueue: true,
      linkedAlloc: "urbanGrain",
      description: "Heavy metallurgy and rail-carries ward. Home to factory committees and armed workers\u2019 militias."
    },
    {
      id: "yards",
      name: "Petrograd Rail Yards",
      shortName: "RAIL YARDS",
      nx: 0.67,
      ny: 0.68,
      iconKey: "locomotive",
      kind: "hub",
      linkedAlloc: "railMaintenance",
      description: "Central marshaling junction. Coal shortages freeze switches; angry militias seize grain cars here."
    },
    {
      id: "hinterland",
      name: "Grain Hinterlands",
      shortName: "HINTERLANDS",
      nx: 0.87,
      ny: 0.37,
      iconKey: "grain_icon",
      kind: "hinterland",
      linkedAlloc: "urbanGrain",
      description: "Volga and southern black-earth grain depots. Land-Reform policy controls peasant deliveries."
    }
  ];
  function createInitialRailLines() {
    return [
      {
        id: "line_grain_yards",
        name: "Volga Grain Trunk",
        from: "hinterland",
        to: "yards",
        integrity: 84,
        frozen: false,
        role: "urbanGrain"
      },
      {
        id: "line_yards_palace",
        name: "Nikolaevsky City Spur",
        from: "yards",
        to: "palace",
        integrity: 80,
        frozen: false,
        role: "urbanGrain"
      },
      {
        id: "line_yards_vyborg",
        name: "Finland-Vyborg Loop",
        from: "yards",
        to: "vyborg",
        integrity: 76,
        frozen: false,
        role: "railMaintenance"
      },
      {
        id: "line_yards_narva",
        name: "Narva Freight Branch",
        from: "yards",
        to: "narva",
        integrity: 78,
        frozen: false,
        role: "railMaintenance"
      },
      {
        id: "line_palace_front",
        name: "Warsaw Military Line",
        from: "palace",
        to: "front",
        integrity: 82,
        frozen: false,
        role: "frontSupply"
      }
    ];
  }
  var TELEGRAM_EVENTS = [
    {
      turn: 1,
      dateLabel: "LATE FEB 1917",
      code: "WIRE #01",
      origin: "TAURIDE PALACE",
      urgency: "PRIORITY",
      title: "Dual Power & Bread Riots",
      body: "Tsarist autocracy has collapsed after frozen tracks starved the bakeries. The Provisional Government and Petrograd Soviet now share uneasy Dual Power.",
      choices: [
        {
          id: "feb_emergency_flour",
          label: "Requisition Imperial Flour Reserves",
          effectSummary: "+7 Bread, +4 Soviet, -4 Legitimacy",
          deltas: { breadSupply: 7, sovietSupport: 4, legitimacy: -4 }
        },
        {
          id: "feb_guard_depots",
          label: "Post Army Sentries at Grain Depots",
          effectSummary: "+6 Legitimacy, -5 Soviet, +3 Front",
          deltas: { legitimacy: 6, sovietSupport: -5, frontMorale: 3 }
        }
      ]
    },
    {
      turn: 2,
      dateLabel: "EARLY MAR 1917",
      code: "WIRE #02",
      origin: "PETROGRAD SOVIET",
      urgency: "URGENT",
      title: "Order No. 1 Reaches Garrison",
      body: "Soldiers\u2019 committees demand authority over garrison weapons and rail escorts. Front commanders warn discipline is fraying.",
      choices: [
        {
          id: "mar_accept_committees",
          label: "Coordinate Rail Escorts with Soviet",
          effectSummary: "+7 Soviet, -5 Front, +4 Rail Integrity",
          deltas: { sovietSupport: 7, frontMorale: -5 },
          railIntegrityDelta: 4
        },
        {
          id: "mar_officer_command",
          label: "Enforce Strict Military Rail Command",
          effectSummary: "+6 Front, +4 Legitimacy, -8 Soviet",
          deltas: { frontMorale: 6, legitimacy: 4, sovietSupport: -8 }
        }
      ]
    },
    {
      turn: 3,
      dateLabel: "LATE MAR 1917",
      code: "WIRE #03",
      origin: "MINISTRY OF SUPPLY",
      urgency: "PRIORITY",
      title: "State Grain Monopoly Debate",
      body: "Speculators are hoarding rye along the Volga. Declaring a state grain monopoly could stabilize urban loaves but risks peasant backlash.",
      choices: [
        {
          id: "mar_monopoly",
          label: "Enact Fixed-Price Grain Monopoly",
          effectSummary: "+8 Bread, +3 Soviet, -4 Legitimacy",
          deltas: { breadSupply: 8, sovietSupport: 3, legitimacy: -4 }
        },
        {
          id: "mar_free_traders",
          label: "Pay Market Bonuses to Merchants",
          effectSummary: "+5 Legitimacy, -5 Bread, +3 Rail Integrity",
          deltas: { legitimacy: 5, breadSupply: -5 },
          railIntegrityDelta: 3
        }
      ]
    },
    {
      turn: 4,
      dateLabel: "EARLY APR 1917",
      code: "WIRE #04",
      origin: "DONBAS COAL WIRE",
      urgency: "CRISIS",
      title: "Coal Miners\u2019 Fuel Strike!",
      body: "Coal shipments have halted across the southern trunk. Half the Petrograd rail switches will freeze for 3 turns unless emergency rationing holds.",
      autoFuelStrikeTurns: 3,
      choices: [
        {
          id: "apr_cut_heating",
          label: "Divert Palace Coal to Locomotives",
          effectSummary: "+5 Rail Integrity, +4 Bread, -5 Legitimacy",
          deltas: { breadSupply: 4, legitimacy: -5 },
          railIntegrityDelta: 5
        },
        {
          id: "apr_negotiate_miners",
          label: "Grant Miners\u2019 Wage Commission",
          effectSummary: "+6 Soviet, -4 Legitimacy, -3 Front",
          deltas: { sovietSupport: 6, legitimacy: -4, frontMorale: -3 }
        }
      ]
    },
    {
      turn: 5,
      dateLabel: "LATE APR 1917",
      code: "WIRE #05",
      origin: "FOREIGN MINISTRY",
      urgency: "CRITICAL",
      title: "The April War-Aims Note",
      body: 'Allied embassies demand Russia honor offensive treaties. Street protesters in Vyborg and Narva carry banners reading "Peace Without Annexations!"',
      choices: [
        {
          id: "apr_honor_allies",
          label: "Pledge Continued Allied Offensive",
          effectSummary: "+6 Front, -8 Soviet, -6 Legitimacy (Offensive)",
          deltas: { frontMorale: 6, sovietSupport: -8, legitimacy: -6 },
          offensiveActive: true
        },
        {
          id: "apr_defensive_only",
          label: "Declare Strictly Defensive War Posture",
          effectSummary: "+7 Soviet, +4 Legitimacy, -7 Front",
          deltas: { sovietSupport: 7, legitimacy: 4, frontMorale: -7 },
          offensiveActive: false
        }
      ]
    },
    {
      turn: 6,
      dateLabel: "EARLY MAY 1917",
      code: "WIRE #06",
      origin: "RAILWAY UNION",
      urgency: "URGENT",
      title: "Coalition Cabinet Formed",
      body: "Moderate socialists enter the Provisional Government to steady Dual Power. Railway unions request rolling-stock repairs before summer.",
      choices: [
        {
          id: "may_repair_engines",
          label: "Overhaul Yard Locomotives First",
          effectSummary: "+10 Rail Integrity, +4 Legitimacy, -4 Bread",
          deltas: { legitimacy: 4, breadSupply: -4 },
          railIntegrityDelta: 10
        },
        {
          id: "may_rush_bread",
          label: "Run Deferred-Maintenance Bread Trains",
          effectSummary: "+7 Bread, +4 Soviet, -7 Rail Integrity",
          deltas: { breadSupply: 7, sovietSupport: 4 },
          railIntegrityDelta: -7
        }
      ]
    },
    {
      turn: 7,
      dateLabel: "LATE MAY 1917",
      code: "WIRE #07",
      origin: "EASTERN FRONT HQ",
      urgency: "URGENT",
      title: "Summer Offensive Buildup",
      body: "Generals request heavy artillery trains on the Warsaw Line for a June push. Diverting locomotives will lengthen Petrograd bread queues.",
      choices: [
        {
          id: "may_greenlight_push",
          label: "Prioritize Artillery Trains for Offensive",
          effectSummary: "+7 Front, -6 Bread, -5 Legitimacy (Offensive)",
          deltas: { frontMorale: 7, breadSupply: -6, legitimacy: -5 },
          offensiveActive: true
        },
        {
          id: "may_hold_lines",
          label: "Limit Shipments to Defensive Rations",
          effectSummary: "+5 Bread, +4 Soviet, -6 Front",
          deltas: { breadSupply: 5, sovietSupport: 4, frontMorale: -6 },
          offensiveActive: false
        }
      ]
    },
    {
      turn: 8,
      dateLabel: "EARLY JUN 1917",
      code: "WIRE #08",
      origin: "VYBORG COMMITTEE",
      urgency: "PRIORITY",
      title: "Factory Lockouts & Ration Cards",
      body: "Metalworks owners threaten lockouts over coal prices. Vyborg workers demand strict municipal bread rationing cards.",
      choices: [
        {
          id: "jun_ration_cards",
          label: "Issue Municipal Bread Ration Cards",
          effectSummary: "+6 Bread, +5 Soviet, -4 Legitimacy",
          deltas: { breadSupply: 6, sovietSupport: 5, legitimacy: -4 }
        },
        {
          id: "jun_subsidize_mills",
          label: "Subsidize Industrial Coal Contracts",
          effectSummary: "+5 Legitimacy, +6 Rail Integrity, -6 Soviet",
          deltas: { legitimacy: 5, sovietSupport: -6 },
          railIntegrityDelta: 6
        }
      ]
    },
    {
      turn: 9,
      dateLabel: "LATE JUN 1917",
      code: "WIRE #09",
      origin: "GALICIAN FRONT",
      urgency: "CRITICAL",
      title: "June Offensive Casualties",
      body: "The summer assault stalls with staggering casualties. Hospital trains clog the junctions while angry regiments refuse to advance.",
      choices: [
        {
          id: "jun_press_attack",
          label: "Press the Offensive Despite Losses",
          effectSummary: "-10 Legitimacy, -8 Front, -6 Soviet (Offensive)",
          deltas: { legitimacy: -10, frontMorale: -8, sovietSupport: -6 },
          offensiveActive: true
        },
        {
          id: "jun_evacuate_wounded",
          label: "Halt Assault & Clear Hospital Trains",
          effectSummary: "+5 Front, +5 Soviet, -5 Rail Integrity",
          deltas: { frontMorale: 5, sovietSupport: 5 },
          railIntegrityDelta: -5,
          offensiveActive: false
        }
      ]
    },
    {
      turn: 10,
      dateLabel: "EARLY JUL 1917",
      code: "WIRE #10",
      origin: "NEVSKY PROSPEKT",
      urgency: "CRISIS",
      title: "The July Days Uprising",
      body: "Armed sailors and Narva workers march on the Tauride Palace demanding all power to the Soviets. Barricades block central tramways.",
      choices: [
        {
          id: "jul_deploy_loyalists",
          label: "Bring Loyal Regiments to Restore Order",
          effectSummary: "+8 Legitimacy, -10 Soviet, -4 Front",
          deltas: { legitimacy: 8, sovietSupport: -10, frontMorale: -4 }
        },
        {
          id: "jul_concede_bread",
          label: "Open Emergency Bakeries & Parley",
          effectSummary: "+6 Bread, +6 Soviet, -8 Legitimacy",
          deltas: { breadSupply: 6, sovietSupport: 6, legitimacy: -8 }
        }
      ]
    },
    {
      turn: 11,
      dateLabel: "LATE JUL 1917",
      code: "WIRE #11",
      origin: "VOLGA TELEGRAPH",
      urgency: "PRIORITY",
      title: "Peasant Land Seizures",
      body: "Villages across the black-earth belt are dividing estates before the Constituent Assembly meets. Grain deliveries hinge on your stance.",
      choices: [
        {
          id: "jul_recognize_local",
          label: "Permit Local Land Committees to Harvest",
          effectSummary: "+8 Bread, +5 Soviet, -6 Legitimacy",
          deltas: { breadSupply: 8, sovietSupport: 5, legitimacy: -6 }
        },
        {
          id: "jul_send_commissars",
          label: "Dispatch Commissars to Protect Estates",
          effectSummary: "+7 Legitimacy, -7 Bread, -5 Soviet",
          deltas: { legitimacy: 7, breadSupply: -7, sovietSupport: -5 }
        }
      ]
    },
    {
      turn: 12,
      dateLabel: "EARLY AUG 1917",
      code: "WIRE #12",
      origin: "MOSCOW RAIL BUREAU",
      urgency: "CRISIS",
      title: "Second Coal & Fuel Strike!",
      body: "Unpaid depot firemen walk off the yards as autumn chill hits early. Track switches freeze across the eastern junctions for 3 turns.",
      autoFuelStrikeTurns: 3,
      choices: [
        {
          id: "aug_wood_boilers",
          label: "Burn Timber Reserves in Freight Boilers",
          effectSummary: "+5 Bread, -6 Rail Integrity, +3 Soviet",
          deltas: { breadSupply: 5, sovietSupport: 3 },
          railIntegrityDelta: -6
        },
        {
          id: "aug_ration_trains",
          label: "Enforce Strict Military Coal Rationing",
          effectSummary: "+6 Rail Integrity, +4 Front, -6 Bread",
          deltas: { frontMorale: 4, breadSupply: -6 },
          railIntegrityDelta: 6
        }
      ]
    },
    {
      turn: 13,
      dateLabel: "LATE AUG 1917",
      code: "WIRE #13",
      origin: "LUGA JUNCTION",
      urgency: "CRITICAL",
      title: "General\u2019s March on Petrograd",
      body: "Cavalry divisions advance by rail toward the capital to dissolve the Soviet. Railway workers offer to tear up tracks and arm Red Guards.",
      choices: [
        {
          id: "aug_arm_workers",
          label: "Authorize Rail Sabotage & Worker Defense",
          effectSummary: "+10 Soviet, +4 Legitimacy, -10 Rail Integrity",
          deltas: { sovietSupport: 10, legitimacy: 4 },
          railIntegrityDelta: -10
        },
        {
          id: "aug_negotiate_generals",
          label: "Seek Truce with General Staff",
          effectSummary: "+6 Front, -11 Soviet, -7 Legitimacy",
          deltas: { frontMorale: 6, sovietSupport: -11, legitimacy: -7 }
        }
      ]
    },
    {
      turn: 14,
      dateLabel: "EARLY SEP 1917",
      code: "WIRE #14",
      origin: "NARVA FLOUR MILLS",
      urgency: "URGENT",
      title: "Bread Ration Cut to Half-Pound",
      body: "Queues stretch four blocks in the rain. Armed militias patrol the Rail Yards inspecting every incoming freight car.",
      choices: [
        {
          id: "sep_army_flour",
          label: "Divert Garrison Flour to City Bakeries",
          effectSummary: "+9 Bread, +4 Soviet, -7 Front",
          deltas: { breadSupply: 9, sovietSupport: 4, frontMorale: -7 }
        },
        {
          id: "sep_hold_garrison",
          label: "Reserve Flour for Front-Line Troops",
          effectSummary: "+7 Front, -8 Bread, -5 Legitimacy",
          deltas: { frontMorale: 7, breadSupply: -8, legitimacy: -5 }
        }
      ]
    },
    {
      turn: 15,
      dateLabel: "LATE SEP 1917",
      code: "WIRE #15",
      origin: "NORTHERN FRONT",
      urgency: "CRITICAL",
      title: "Baltic Fleet & Garrison Restless",
      body: "Riga has fallen; rumors swirl that the capital will be evacuated. The Military Revolutionary Committee begins issuing its own rail permits.",
      choices: [
        {
          id: "sep_vow_defend",
          label: "Vow to Defend Petrograd & Speed Elections",
          effectSummary: "+7 Legitimacy, +5 Front, -4 Bread",
          deltas: { legitimacy: 7, frontMorale: 5, breadSupply: -4 }
        },
        {
          id: "sep_joint_permits",
          label: "Share Rail Permits with Yard Committees",
          effectSummary: "+7 Soviet, +6 Rail Integrity, -6 Legitimacy",
          deltas: { sovietSupport: 7, legitimacy: -6 },
          railIntegrityDelta: 6
        }
      ]
    },
    {
      turn: 16,
      dateLabel: "LATE OCT 1917",
      code: "WIRE #16",
      origin: "WINTER PALACE WIRE",
      urgency: "CLIMAX",
      title: "The October Ultimatum",
      body: "Red Guards hold the bridges and telegraph stations. The fate of Petrograd\u2014Constituent Assembly or Winter Palace Siege\u2014rests on this final dispatch.",
      choices: [
        {
          id: "oct_raise_bridges",
          label: "Defend Bridges & Rush Final Grain Convoy",
          effectSummary: "+7 Legitimacy, +6 Bread, -6 Soviet",
          deltas: { legitimacy: 7, breadSupply: 6, sovietSupport: -6 }
        },
        {
          id: "oct_open_depots",
          label: "Open All Rail Depots to the Petrograd Soviet",
          effectSummary: "+9 Soviet, +7 Bread, -8 Legitimacy",
          deltas: { sovietSupport: 9, breadSupply: 7, legitimacy: -8 }
        }
      ]
    }
  ];

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    bgMap;
    railGraphics;
    queueGraphics;
    siegeGraphics;
    nodeVisuals = /* @__PURE__ */ new Map();
    trains = [];
    banners = [];
    latestState = null;
    onNodeSelected;
    onSceneReady;
    elapsed = 0;
    resizeHandler;
    // Layout bounds for the visible map area (excluding top HUD and right command panel)
    mapRect = { x: 0, y: 64, w: 920, h: 656 };
    constructor() {
      super({ key: "MapScene" });
    }
    bindCallbacks(initialState, onNodeSelected, onSceneReady) {
      this.latestState = initialState;
      this.onNodeSelected = onNodeSelected;
      this.onSceneReady = onSceneReady;
      if (this.scene && this.scene.isActive() && this.bgMap) {
        this.layoutScene(this.scale.width, this.scale.height);
      }
    }
    preload() {
      this.load.image("bg_petrograd_map", "assets/bg_petrograd_map.png");
      this.load.image("palace_icon", "assets/sprites/palace_icon.png");
      this.load.image("factory_icon", "assets/sprites/factory_icon.png");
      this.load.image("grain_icon", "assets/sprites/grain_icon.png");
      this.load.image("front_icon", "assets/sprites/front_icon.png");
      this.load.image("locomotive", "assets/sprites/locomotive.png");
    }
    create() {
      this.elapsed = 0;
      this.trains = [];
      this.banners = [];
      this.nodeVisuals.clear();
      this.bgMap = this.add.image(0, 0, "bg_petrograd_map").setOrigin(0.5, 0.5).setDepth(0);
      this.railGraphics = this.add.graphics().setDepth(2);
      this.queueGraphics = this.add.graphics().setDepth(4);
      this.siegeGraphics = this.add.graphics().setDepth(6);
      this.createNodes();
      this.layoutScene(this.scale.width, this.scale.height);
      this.spawnAmbientTrains();
      this.resizeHandler = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
      });
      this.onSceneReady?.();
    }
    createNodes() {
      for (const def of MAP_NODES) {
        const container = this.add.container(0, 0).setDepth(8);
        const ring = this.add.graphics();
        const icon = this.add.image(0, 0, def.iconKey).setOrigin(0.5, 0.5);
        const baseScale = def.iconKey === "locomotive" ? 0.21 : 0.22;
        icon.setScale(baseScale);
        const labelBg = this.add.rectangle(0, 36, 118, 22, 1841431, 0.94).setStrokeStyle(2, 16117990, 1);
        const labelText = this.add.text(0, 36, def.shortName, {
          fontFamily: "ChakraPetch, Impact, sans-serif",
          fontSize: "12px",
          color: "#F5F0E6",
          letterSpacing: 1
        }).setOrigin(0.5, 0.5);
        const subText = this.add.text(0, -39, "", {
          fontFamily: "SpaceMono, monospace",
          fontSize: "10px",
          fontStyle: "bold",
          color: "#F5F0E6",
          backgroundColor: "#C81D25",
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5, 0.5).setVisible(false);
        container.add([ring, icon, labelBg, labelText, subText]);
        const hitCircle = new import_phaser.default.Geom.Circle(0, 0, 36);
        container.setInteractive(hitCircle, import_phaser.default.Geom.Circle.Contains);
        container.on("pointerdown", () => {
          if (this.onNodeSelected) {
            this.onNodeSelected(def.id);
          }
        });
        this.nodeVisuals.set(def.id, {
          def,
          container,
          ring,
          icon,
          labelBg,
          labelText,
          subText,
          x: 0,
          y: 0
        });
      }
    }
    computeMapRect(w, h) {
      const isPlaying = this.latestState && this.latestState.screen === "playing";
      const hudH = h <= 460 ? 48 : w <= 920 ? 56 : 64;
      const panelW = w <= 920 ? h <= 460 ? 286 : 296 : 348;
      if (isPlaying) {
        this.mapRect = {
          x: 0,
          y: hudH,
          w: Math.max(260, w - panelW),
          h: Math.max(200, h - hudH)
        };
      } else {
        this.mapRect = { x: 0, y: 0, w, h };
      }
    }
    layoutScene(w, h) {
      if (!this.bgMap) return;
      this.computeMapRect(w, h);
      const cx = this.mapRect.x + this.mapRect.w * 0.5;
      const cy = this.mapRect.y + this.mapRect.h * 0.5;
      const scaleX = this.mapRect.w / 2048;
      const scaleY = this.mapRect.h / 1024;
      const coverScale = Math.max(scaleX, scaleY) * 1.02;
      this.bgMap.setPosition(cx, cy).setScale(coverScale);
      const padX = Math.min(54, this.mapRect.w * 0.08);
      const padY = Math.min(48, this.mapRect.h * 0.11);
      const usableW = Math.max(120, this.mapRect.w - padX * 2);
      const usableH = Math.max(120, this.mapRect.h - padY * 2);
      const nodeScale = import_phaser.default.Math.Clamp(Math.min(this.mapRect.w / 920, this.mapRect.h / 620), 0.68, 1.05);
      for (const nv of this.nodeVisuals.values()) {
        nv.x = this.mapRect.x + padX + nv.def.nx * usableW;
        nv.y = this.mapRect.y + padY + nv.def.ny * usableH;
        nv.container.setPosition(nv.x, nv.y).setScale(nodeScale);
      }
      this.redrawStaticAndDynamic();
    }
    syncState(state, report) {
      const prevScreen = this.latestState?.screen;
      this.latestState = state;
      if (prevScreen !== state.screen) {
        this.layoutScene(this.scale.width, this.scale.height);
      }
      if (report) {
        this.spawnDispatchTrains(state);
        if (report.militiaSeizedCars > 0) {
          const yards = this.nodeVisuals.get("yards");
          if (yards) {
            this.spawnFloatingBanner(
              yards.x,
              yards.y - 36,
              `MILITIA SEIZED ${report.militiaSeizedCars} CAR${report.militiaSeizedCars > 1 ? "S" : ""}!`,
              "#C81D25"
            );
          }
        }
        if (report.fuelStrikeStarted) {
          const yards = this.nodeVisuals.get("yards");
          if (yards) {
            this.spawnFloatingBanner(yards.x, yards.y - 62, "FUEL STRIKE! LINES FROZEN", "#4A6475");
          }
        }
      }
      this.redrawStaticAndDynamic();
    }
    spawnAmbientTrains() {
      this.trains = [];
      this.launchTrainBetween("hinterland", "yards", 0.16, true);
      this.launchTrainBetween("palace", "front", 0.13, true);
    }
    spawnDispatchTrains(state) {
      for (let i = this.trains.length - 1; i >= 0; i--) {
        if (!this.trains[i].ambient) {
          this.trains[i].sprite.destroy();
          this.trains.splice(i, 1);
        }
      }
      if (state.allocation.urbanGrain > 0) {
        this.launchTrainBetween("hinterland", "yards", 0.65, false);
        this.launchTrainBetween("yards", "palace", 0.58, false);
        this.launchTrainBetween("yards", "vyborg", 0.54, false);
      }
      if (state.allocation.frontSupply > 0) {
        this.launchTrainBetween("palace", "front", 0.62, false);
      }
      if (state.allocation.railMaintenance > 0) {
        this.launchTrainBetween("yards", "narva", 0.56, false);
      }
    }
    launchTrainBetween(fromId, toId, speed, ambient) {
      const a = this.nodeVisuals.get(fromId);
      const b = this.nodeVisuals.get(toId);
      if (!a || !b) return;
      const sprite = this.add.image(a.x, a.y, "locomotive").setDepth(7).setScale(0.16);
      const angle = import_phaser.default.Math.Angle.Between(a.x, a.y, b.x, b.y);
      sprite.setRotation(angle);
      this.trains.push({
        sprite,
        fromX: a.x,
        fromY: a.y,
        toX: b.x,
        toY: b.y,
        progress: ambient ? Math.random() : 0,
        speed,
        ambient
      });
    }
    spawnFloatingBanner(x, y, message, bgHex) {
      const txt = this.add.text(x, y, message, {
        fontFamily: "ChakraPetch, Impact, sans-serif",
        fontSize: "14px",
        color: "#F5F0E6",
        backgroundColor: bgHex,
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5, 0.5).setDepth(20);
      this.banners.push({
        text: txt,
        life: 0,
        maxLife: 2.2,
        vy: -24
      });
    }
    redrawStaticAndDynamic() {
      if (!this.railGraphics || !this.latestState) return;
      const state = this.latestState;
      this.railGraphics.clear();
      for (const line of state.railLines) {
        const a = this.nodeVisuals.get(line.from);
        const b = this.nodeVisuals.get(line.to);
        if (!a || !b) continue;
        const color = line.frozen ? 4875381 : line.integrity < 50 ? 13114661 : 1841431;
        this.railGraphics.lineStyle(9, 16117990, 0.88);
        this.railGraphics.beginPath();
        this.railGraphics.moveTo(a.x, a.y);
        this.railGraphics.lineTo(b.x, b.y);
        this.railGraphics.strokePath();
        this.railGraphics.lineStyle(4, color, 1);
        this.railGraphics.beginPath();
        this.railGraphics.moveTo(a.x, a.y);
        this.railGraphics.lineTo(b.x, b.y);
        this.railGraphics.strokePath();
        const dist = import_phaser.default.Math.Distance.Between(a.x, a.y, b.x, b.y);
        const steps = Math.max(4, Math.floor(dist / 16));
        const angle = import_phaser.default.Math.Angle.Between(a.x, a.y, b.x, b.y) + Math.PI / 2;
        const dx = Math.cos(angle) * 6;
        const dy = Math.sin(angle) * 6;
        this.railGraphics.lineStyle(2, color, 0.9);
        for (let i = 1; i < steps; i++) {
          const t = i / steps;
          const px = import_phaser.default.Math.Linear(a.x, b.x, t);
          const py = import_phaser.default.Math.Linear(a.y, b.y, t);
          this.railGraphics.beginPath();
          this.railGraphics.moveTo(px - dx, py - dy);
          this.railGraphics.lineTo(px + dx, py + dy);
          this.railGraphics.strokePath();
        }
        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5;
        this.railGraphics.fillStyle(line.frozen ? 4875381 : 16117990, 1);
        this.railGraphics.lineStyle(2, 1841431, 1);
        this.railGraphics.fillRect(mx - 6, my - 6, 12, 12);
        this.railGraphics.strokeRect(mx - 6, my - 6, 12, 12);
      }
      for (const nv of this.nodeVisuals.values()) {
        const selected = state.selectedNodeId === nv.def.id;
        nv.ring.clear();
        nv.ring.fillStyle(16117990, 0.96);
        nv.ring.fillCircle(0, 0, 31);
        nv.ring.lineStyle(selected ? 5 : 3, selected ? 13114661 : 1841431, 1);
        nv.ring.strokeCircle(0, 0, 31);
        if (nv.def.id === "yards" && state.fuelStrikeTurns > 0) {
          nv.subText.setText(`FROZEN ${state.fuelStrikeTurns}T`).setBackgroundColor("#4A6475").setVisible(true);
        } else if (nv.def.id === "yards" && state.militiaAlert) {
          nv.subText.setText("MILITIA RISK").setBackgroundColor("#C81D25").setVisible(true);
        } else if (nv.def.id === "palace" && state.siegePressure >= 55) {
          nv.subText.setText(`SIEGE ${state.siegePressure}%`).setBackgroundColor("#C81D25").setVisible(true);
        } else if (nv.def.id === "front" && state.offensiveStrain) {
          nv.subText.setText("OFFENSIVE").setBackgroundColor("#C81D25").setVisible(true);
        } else {
          nv.subText.setVisible(false);
        }
      }
    }
    drawBreadQueuesAndSiege(timeSec) {
      if (!this.queueGraphics || !this.siegeGraphics || !this.latestState) return;
      const state = this.latestState;
      const shortage = import_phaser.default.Math.Clamp((75 - state.gauges.breadSupply) / 75, 0, 1);
      this.queueGraphics.clear();
      const queueNodes = [
        { id: "vyborg", dirX: -1, dirY: -0.35 },
        { id: "palace", dirX: -0.25, dirY: -1 },
        { id: "narva", dirX: -1, dirY: 0.25 }
      ];
      const r = Math.round(import_phaser.default.Math.Linear(44, 200, shortage));
      const g = Math.round(import_phaser.default.Math.Linear(39, 29, shortage));
      const b = Math.round(import_phaser.default.Math.Linear(36, 37, shortage));
      const queueColor = r << 16 | g << 8 | b;
      const queueCount = Math.max(3, Math.round(3 + shortage * 13));
      for (const qn of queueNodes) {
        const nv = this.nodeVisuals.get(qn.id);
        if (!nv) continue;
        const baseX = nv.x + qn.dirX * 38;
        const baseY = nv.y + qn.dirY * 32;
        for (let i = 0; i < queueCount; i++) {
          const wave = Math.sin(timeSec * (2.2 + shortage * 3.5) + i * 0.65) * 4;
          const stepDist = i * 9;
          const px = baseX + qn.dirX * stepDist + -qn.dirY * wave;
          const py = baseY + qn.dirY * stepDist + qn.dirX * wave;
          this.queueGraphics.fillStyle(16117990, 0.92);
          this.queueGraphics.fillRect(px - 4.5, py - 4.5, 9, 9);
          this.queueGraphics.fillStyle(queueColor, 1);
          this.queueGraphics.fillRect(px - 3, py - 3, 6, 6);
        }
      }
      this.siegeGraphics.clear();
      if (state.siegePressure >= 48) {
        const palace = this.nodeVisuals.get("palace");
        if (palace) {
          const intensity = import_phaser.default.Math.Clamp((state.siegePressure - 48) / 52, 0.15, 1);
          const pulse = Math.sin(timeSec * 4.5) * 6;
          const dist = 76 - intensity * 26 + pulse;
          this.siegeGraphics.fillStyle(13114661, 0.4 + intensity * 0.45);
          this.siegeGraphics.lineStyle(2, 1841431, 0.9);
          const angles = [-Math.PI * 0.75, -Math.PI * 0.25, Math.PI * 0.25, Math.PI * 0.75];
          for (const a of angles) {
            const tipX = palace.x + Math.cos(a) * dist;
            const tipY = palace.y + Math.sin(a) * dist;
            const backX = palace.x + Math.cos(a) * (dist + 26);
            const backY = palace.y + Math.sin(a) * (dist + 26);
            const perpX = -Math.sin(a) * 10;
            const perpY = Math.cos(a) * 10;
            this.siegeGraphics.beginPath();
            this.siegeGraphics.moveTo(tipX, tipY);
            this.siegeGraphics.lineTo(backX + perpX, backY + perpY);
            this.siegeGraphics.lineTo(backX - perpX, backY - perpY);
            this.siegeGraphics.closePath();
            this.siegeGraphics.fillPath();
            this.siegeGraphics.strokePath();
          }
        }
      }
    }
    stepSimulationVisuals(dt) {
      this.elapsed += dt;
      for (let i = this.trains.length - 1; i >= 0; i--) {
        const tr = this.trains[i];
        tr.progress += tr.speed * dt;
        if (tr.progress >= 1) {
          if (tr.ambient) {
            tr.progress = 0;
          } else {
            tr.sprite.destroy();
            this.trains.splice(i, 1);
            continue;
          }
        }
        const x = import_phaser.default.Math.Linear(tr.fromX, tr.toX, tr.progress);
        const y = import_phaser.default.Math.Linear(tr.fromY, tr.toY, tr.progress);
        tr.sprite.setPosition(x, y);
      }
      for (let i = this.banners.length - 1; i >= 0; i--) {
        const b = this.banners[i];
        b.life += dt;
        b.text.y += b.vy * dt;
        b.text.setAlpha(Math.max(0, 1 - b.life / b.maxLife));
        if (b.life >= b.maxLife) {
          b.text.destroy();
          this.banners.splice(i, 1);
        }
      }
      this.drawBreadQueuesAndSiege(this.elapsed);
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.stepSimulationVisuals(dt);
    }
  };

  // src/simulation.ts
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, Math.round(val)));
  }
  var Simulation = class {
    screen = "title";
    turn = 1;
    gauges = {
      legitimacy: 58,
      sovietSupport: 52,
      frontMorale: 54,
      breadSupply: 48
    };
    lastDeltas = {
      legitimacy: 0,
      sovietSupport: 0,
      frontMorale: 0,
      breadSupply: 0
    };
    allocation = {
      urbanGrain: 4,
      frontSupply: 4,
      railMaintenance: 2
    };
    landReform = "gradual";
    fuelStrikeTurns = 0;
    offensiveStrain = false;
    railLines = createInitialRailLines();
    selectedChoiceId = TELEGRAM_EVENTS[0].choices[0].id;
    selectedNodeId = "palace";
    lastReport = null;
    ending = null;
    score = 0;
    constructor() {
      this.rebalanceAllocation();
    }
    reset(startImmediately = false) {
      this.screen = startImmediately ? "playing" : "title";
      this.turn = 1;
      this.gauges = {
        legitimacy: 58,
        sovietSupport: 52,
        frontMorale: 54,
        breadSupply: 48
      };
      this.lastDeltas = {
        legitimacy: 0,
        sovietSupport: 0,
        frontMorale: 0,
        breadSupply: 0
      };
      this.landReform = "gradual";
      this.fuelStrikeTurns = 0;
      this.offensiveStrain = false;
      this.railLines = createInitialRailLines();
      this.selectedChoiceId = TELEGRAM_EVENTS[0].choices[0].id;
      this.selectedNodeId = "palace";
      this.lastReport = null;
      this.ending = null;
      this.score = 0;
      this.allocation = {
        urbanGrain: 4,
        frontSupply: 4,
        railMaintenance: 2
      };
      this.rebalanceAllocation();
    }
    startGame() {
      if (this.screen === "gameover") {
        this.reset(true);
      } else {
        this.screen = "playing";
      }
    }
    getCurrentTelegram() {
      const idx = Math.min(this.turn - 1, TELEGRAM_EVENTS.length - 1);
      return TELEGRAM_EVENTS[idx];
    }
    getAverageRailIntegrity() {
      const sum = this.railLines.reduce((acc, r) => acc + r.integrity, 0);
      return Math.round(sum / this.railLines.length);
    }
    getMaxRailCapacity() {
      const avgIntegrity = this.getAverageRailIntegrity();
      const base = Math.max(6, Math.min(12, Math.round(4 + avgIntegrity / 100 * 8)));
      if (this.fuelStrikeTurns > 0) {
        return Math.max(4, Math.floor(base * 0.5));
      }
      return base;
    }
    getGrainYieldPct() {
      let yieldPct = 100;
      if (this.landReform === "delay") yieldPct -= 22;
      else if (this.landReform === "accelerate") yieldPct += 25;
      if (this.turn >= 13) yieldPct -= 10;
      return yieldPct;
    }
    getSiegePressure() {
      const breadDeficit = Math.max(0, 55 - this.gauges.breadSupply);
      const legitDeficit = Math.max(0, 55 - this.gauges.legitimacy);
      const sovietRadical = Math.max(0, 50 - this.gauges.sovietSupport) * 0.6;
      return clamp(breadDeficit * 0.9 + legitDeficit * 0.9 + sovietRadical, 0, 100);
    }
    isMilitiaAlert() {
      return this.gauges.breadSupply < 42 || this.gauges.sovietSupport < 40;
    }
    adjustAllocation(key, delta) {
      if (this.screen !== "playing") return false;
      const maxCap = this.getMaxRailCapacity();
      const used = this.allocation.urbanGrain + this.allocation.frontSupply + this.allocation.railMaintenance;
      const nextVal = this.allocation[key] + delta;
      if (nextVal < 0) return false;
      if (delta > 0 && used >= maxCap) return false;
      this.allocation[key] = nextVal;
      return true;
    }
    setLandReform(policy) {
      if (this.screen !== "playing") return;
      this.landReform = policy;
    }
    selectTelegramChoice(choiceId) {
      if (this.screen !== "playing") return;
      const ev = this.getCurrentTelegram();
      if (ev.choices.some((c) => c.id === choiceId)) {
        this.selectedChoiceId = choiceId;
      }
    }
    selectNode(nodeId) {
      this.selectedNodeId = nodeId;
    }
    rebalanceAllocation() {
      const maxCap = this.getMaxRailCapacity();
      let { urbanGrain, frontSupply, railMaintenance } = this.allocation;
      let total = urbanGrain + frontSupply + railMaintenance;
      if (total > maxCap) {
        const ratio = maxCap / total;
        urbanGrain = Math.floor(urbanGrain * ratio);
        frontSupply = Math.floor(frontSupply * ratio);
        railMaintenance = Math.max(0, maxCap - urbanGrain - frontSupply);
      } else if (total < maxCap) {
        let spare = maxCap - total;
        while (spare > 0) {
          if (this.gauges.breadSupply <= this.gauges.frontMorale) {
            urbanGrain++;
          } else {
            frontSupply++;
          }
          spare--;
        }
      }
      this.allocation = { urbanGrain, frontSupply, railMaintenance };
    }
    applyFrozenLines() {
      const frozenIds = /* @__PURE__ */ new Set(["line_grain_yards", "line_yards_vyborg", "line_yards_narva"]);
      for (const line of this.railLines) {
        line.frozen = this.fuelStrikeTurns > 0 && frozenIds.has(line.id);
      }
    }
    dispatchTurn() {
      if (this.screen !== "playing") return null;
      const prev = { ...this.gauges };
      const ev = this.getCurrentTelegram();
      const choice = ev.choices.find((c) => c.id === this.selectedChoiceId) ?? ev.choices[0];
      let dLegit = 0;
      let dSoviet = 0;
      let dFront = 0;
      let dBread = 0;
      let railDelta = 0;
      let militiaSeizedCars = 0;
      const effectiveUrban = this.allocation.urbanGrain;
      if (this.isMilitiaAlert() && effectiveUrban >= 2) {
        const unrestScore = 45 - Math.min(45, this.gauges.breadSupply) + (45 - Math.min(45, this.gauges.sovietSupport));
        if (unrestScore >= 24 || unrestScore >= 12 && this.turn % 2 === 0) {
          militiaSeizedCars = unrestScore >= 34 && effectiveUrban >= 3 ? 2 : 1;
        }
      }
      const deliveredUrbanCars = Math.max(0, effectiveUrban - militiaSeizedCars);
      const yieldMult = this.getGrainYieldPct() / 100;
      const urbanFoodNet = deliveredUrbanCars * 3.1 * yieldMult - 11.5;
      dBread += urbanFoodNet;
      if (militiaSeizedCars > 0) {
        dLegit -= militiaSeizedCars * 3.5;
        dSoviet += militiaSeizedCars * 1.5;
      }
      const frontDemand = this.offensiveStrain ? 14.5 : 10.5;
      const frontNet = this.allocation.frontSupply * 3.1 - frontDemand;
      dFront += frontNet;
      if (this.offensiveStrain) {
        dLegit -= 4.5;
        dSoviet -= 3.5;
      }
      const naturalWear = this.fuelStrikeTurns > 0 ? -9 : -5;
      railDelta += naturalWear + this.allocation.railMaintenance * 4.2;
      if (this.landReform === "delay") {
        dLegit += 2.5;
        dSoviet -= 4.5;
        dBread -= 2;
      } else if (this.landReform === "gradual") {
        dLegit += 0.5;
        dSoviet -= 0.5;
      } else if (this.landReform === "accelerate") {
        dSoviet += 4.5;
        dBread += 3;
        dLegit -= 3.5;
        dFront -= 1.5;
      }
      if (this.gauges.breadSupply < 35) {
        dLegit -= 4.5;
        dSoviet -= 3;
      } else if (this.gauges.breadSupply >= 65) {
        dLegit += 2;
        dSoviet += 2;
      }
      if (this.gauges.frontMorale < 30) {
        dLegit -= 4;
      }
      dLegit += choice.deltas.legitimacy ?? 0;
      dSoviet += choice.deltas.sovietSupport ?? 0;
      dFront += choice.deltas.frontMorale ?? 0;
      dBread += choice.deltas.breadSupply ?? 0;
      railDelta += choice.railIntegrityDelta ?? 0;
      if (typeof choice.offensiveActive === "boolean") {
        this.offensiveStrain = choice.offensiveActive;
      }
      this.gauges.legitimacy = clamp(this.gauges.legitimacy + dLegit, 0, 100);
      this.gauges.sovietSupport = clamp(this.gauges.sovietSupport + dSoviet, 0, 100);
      this.gauges.frontMorale = clamp(this.gauges.frontMorale + dFront, 0, 100);
      this.gauges.breadSupply = clamp(this.gauges.breadSupply + dBread, 0, 100);
      for (const line of this.railLines) {
        const bonus = line.frozen ? -2 : 0;
        line.integrity = clamp(line.integrity + railDelta + bonus, 20, 100);
      }
      let fuelStrikeStarted = false;
      if (this.fuelStrikeTurns > 0) {
        this.fuelStrikeTurns--;
      }
      if (choice.triggerFuelStrike && choice.triggerFuelStrike > 0) {
        this.fuelStrikeTurns = Math.max(this.fuelStrikeTurns, choice.triggerFuelStrike);
        fuelStrikeStarted = true;
      }
      this.lastDeltas = {
        legitimacy: this.gauges.legitimacy - prev.legitimacy,
        sovietSupport: this.gauges.sovietSupport - prev.sovietSupport,
        frontMorale: this.gauges.frontMorale - prev.frontMorale,
        breadSupply: this.gauges.breadSupply - prev.breadSupply
      };
      const turnScore = Math.round(
        (this.gauges.legitimacy + this.gauges.sovietSupport + this.gauges.frontMorale + this.gauges.breadSupply) * 0.8
      );
      this.score += turnScore;
      let siegeTriggered = false;
      const ending = this.evaluateEnding();
      if (ending) {
        this.ending = ending;
        this.screen = "gameover";
        siegeTriggered = ending.id === "october_siege";
      } else {
        this.turn++;
        const nextEv = this.getCurrentTelegram();
        this.selectedChoiceId = nextEv.choices[0].id;
        if (nextEv.autoFuelStrikeTurns && nextEv.autoFuelStrikeTurns > 0) {
          this.fuelStrikeTurns = nextEv.autoFuelStrikeTurns;
          fuelStrikeStarted = true;
        }
        this.applyFrozenLines();
        this.rebalanceAllocation();
      }
      const parts = [];
      if (militiaSeizedCars > 0) {
        parts.push(`MILITIA SEIZED ${militiaSeizedCars} GRAIN CAR${militiaSeizedCars > 1 ? "S" : ""} AT RAIL YARDS!`);
      }
      if (fuelStrikeStarted) {
        parts.push("COAL FUEL STRIKE: Half the rail network frozen for 3 turns!");
      }
      if (ending) {
        parts.push(`OUTCOME: ${ending.title}`);
      } else if (parts.length === 0) {
        parts.push(
          `Dispatched ${deliveredUrbanCars} grain, ${this.allocation.frontSupply} front, ${this.allocation.railMaintenance} maint. cars.`
        );
      }
      const report = {
        turn: ev.turn,
        dateLabel: ev.dateLabel,
        deltas: { ...this.lastDeltas },
        militiaSeizedCars,
        fuelStrikeActive: this.fuelStrikeTurns > 0,
        fuelStrikeStarted,
        siegeTriggered,
        summary: parts.join(" ")
      };
      this.lastReport = report;
      return report;
    }
    evaluateEnding() {
      const { legitimacy, sovietSupport, frontMorale, breadSupply } = this.gauges;
      if (breadSupply <= 10 && legitimacy <= 22) {
        return {
          id: "october_siege",
          kicker: `${this.getCurrentTelegram().dateLabel} \xB7 WINTER PALACE SIEGE`,
          title: "WINTER PALACE SIEGE",
          description: "Crimson bread lines choked Vyborg and Narva while Dual Power shattered. Armed Red Guards seized the rail yards, bridges, and Winter Palace\u2014ushering in the revolutionary seizure of power.",
          victory: false,
          score: this.score
        };
      }
      if (legitimacy <= 0) {
        return {
          id: "provisional_collapse",
          kicker: `${this.getCurrentTelegram().dateLabel} \xB7 REGIME COLLAPSE`,
          title: "PROVISIONAL GOV\u2019T COLLAPSE",
          description: "Stripped of legitimacy by war exhaustion, rail paralysis, and Dual Power deadlock, the Provisional Government dissolved before October arrived.",
          victory: false,
          score: this.score
        };
      }
      if (frontMorale <= 0) {
        return {
          id: "front_mutiny",
          kicker: `${this.getCurrentTelegram().dateLabel} \xB7 EASTERN FRONT MUTINY`,
          title: "EASTERN FRONT COLLAPSE",
          description: "Starved of rations and rolling stock, entire divisions abandoned the trenches and commandeered locomotives back toward Petrograd, ending the war effort in chaos.",
          victory: false,
          score: this.score
        };
      }
      if (breadSupply <= 0) {
        return {
          id: "october_siege",
          kicker: `${this.getCurrentTelegram().dateLabel} \xB7 FAMINE UPRISING`,
          title: "WINTER PALACE SIEGE",
          description: "Petrograd bakeries ran completely dry. With bread queues turning crimson across every district, factory militias stormed the Rail Yards and Winter Palace.",
          victory: false,
          score: this.score
        };
      }
      if (this.turn >= MAX_TURNS) {
        const survived = legitimacy >= 30 && breadSupply >= 30 && frontMorale >= 25;
        if (survived) {
          const finalBonus = (legitimacy + sovietSupport + frontMorale + breadSupply) * 10;
          this.score += finalBonus;
          return {
            id: "constituent_victory",
            kicker: "LATE OCT 1917 \xB7 HISTORICAL SURVIVAL",
            title: "CONSTITUENT ASSEMBLY REACHED",
            description: "Against coal strikes, frozen switches, and war strain, your rail dispatches kept Petrograd fed and Dual Power intact through October\u2014reaching the Constituent Assembly.",
            victory: true,
            score: this.score
          };
        }
        return {
          id: "october_siege",
          kicker: "LATE OCT 1917 \xB7 OCTOBER REVOLUTION",
          title: "OCTOBER SEIZURE OF POWER",
          description: "By late October, Dual Power could no longer hold. Red Guards occupied the Rail Yards and stormed the Winter Palace as Petrograd\u2019s workers and soldiers proclaimed Soviet power.",
          victory: false,
          score: this.score
        };
      }
      return null;
    }
    getSnapshot() {
      const ev = this.getCurrentTelegram();
      return {
        screen: this.screen,
        turn: this.turn,
        maxTurns: MAX_TURNS,
        dateLabel: ev.dateLabel,
        score: this.score,
        lives: this.gauges.legitimacy > 0 && this.gauges.frontMorale > 0 && this.gauges.breadSupply > 0 ? 1 : 0,
        gauges: { ...this.gauges },
        lastDeltas: { ...this.lastDeltas },
        allocation: { ...this.allocation },
        maxRailCapacity: this.getMaxRailCapacity(),
        grainYieldPct: this.getGrainYieldPct(),
        landReform: this.landReform,
        fuelStrikeTurns: this.fuelStrikeTurns,
        militiaAlert: this.isMilitiaAlert(),
        siegePressure: this.getSiegePressure(),
        offensiveStrain: this.offensiveStrain,
        railLines: this.railLines.map((r) => ({ ...r })),
        currentTelegram: ev,
        selectedChoiceId: this.selectedChoiceId,
        selectedNodeId: this.selectedNodeId,
        lastReport: this.lastReport ? { ...this.lastReport } : null,
        ending: this.ending ? { ...this.ending } : null,
        player: {
          role: "1917 Rail & Supply Analyst",
          selectedNodeId: this.selectedNodeId,
          turn: this.turn
        }
      };
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/ui.ts
  var POLICY_DESCRIPTIONS = {
    delay: "Delay Reform: +Legitimacy, but -22% grain yield and strong Soviet backlash.",
    gradual: "Gradual Commission: 100% baseline grain yield with steady Dual Power balance.",
    accelerate: "Accelerate Reform: +25% peasant grain & +Soviet support, but strains Gov\u2019t coalition."
  };
  var UIController = class extends eventemitter3_default {
    titleOverlay = document.getElementById("title-overlay");
    helpOverlay = document.getElementById("help-overlay");
    endingOverlay = document.getElementById("ending-overlay");
    hudTop = document.getElementById("hud-top");
    hudBody = document.getElementById("hud-body");
    hudTurn = document.getElementById("hud-turn");
    hudDate = document.getElementById("hud-date");
    pillFuel = document.getElementById("pill-fuel");
    pillSiege = document.getElementById("pill-siege");
    btnMute = document.getElementById("btn-mute");
    btnHelp = document.getElementById("btn-help");
    btnHelpClose = document.getElementById("btn-help-close");
    crisisStack = document.getElementById("crisis-banner-stack");
    statusText = document.getElementById("status-text");
    railCapBadge = document.getElementById("rail-cap-badge");
    grainYieldBadge = document.getElementById("grain-yield-badge");
    policyDesc = document.getElementById("policy-desc");
    telegramCode = document.getElementById("telegram-code");
    telegramOrigin = document.getElementById("telegram-origin");
    telegramUrgency = document.getElementById("telegram-urgency");
    telegramTitle = document.getElementById("telegram-title");
    telegramBody = document.getElementById("telegram-body");
    telegramChoices = document.getElementById("telegram-choices");
    btnDispatch = document.getElementById("btn-dispatch");
    btnStart = document.getElementById("btn-start");
    btnRestart = document.getElementById("btn-restart");
    endingKicker = document.getElementById("ending-kicker");
    endingTitle = document.getElementById("ending-title");
    endingDesc = document.getElementById("ending-desc");
    endingStats = document.getElementById("ending-stats");
    constructor() {
      super();
      this.bindEvents();
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => this.emit("start"));
      this.btnRestart.addEventListener("click", () => this.emit("restart"));
      this.btnDispatch.addEventListener("click", () => this.emit("dispatch"));
      this.btnMute.addEventListener("click", () => this.emit("toggleMute"));
      this.btnHelp.addEventListener("click", () => {
        this.helpOverlay.classList.remove("hidden");
      });
      this.btnHelpClose.addEventListener("click", () => {
        this.helpOverlay.classList.add("hidden");
      });
      document.querySelectorAll(".step-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.alloc;
          const dir = Number(btn.dataset.dir);
          if (key && (dir === 1 || dir === -1)) {
            this.emit("allocChange", key, dir);
          }
        });
      });
      document.querySelectorAll(".policy-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const policy = btn.dataset.policy;
          if (policy) {
            this.emit("policyChange", policy);
          }
        });
      });
      const commandPanel = document.getElementById("command-panel");
      document.querySelectorAll(".mobile-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tab = btn.dataset.tabBtn;
          if (!tab || !commandPanel) return;
          commandPanel.setAttribute("data-tab", tab);
          document.querySelectorAll(".mobile-tab-btn").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
        });
      });
    }
    setMutedIcon(muted) {
      this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
    }
    render(state) {
      this.titleOverlay.classList.toggle("hidden", state.screen !== "title");
      this.hudTop.classList.toggle("hidden", state.screen === "title");
      this.hudBody.classList.toggle("hidden", state.screen === "title");
      this.endingOverlay.classList.toggle("hidden", state.screen !== "gameover");
      this.hudTurn.textContent = `TURN ${state.turn} / ${state.maxTurns}`;
      this.hudDate.textContent = state.dateLabel;
      this.updateGauge("legitimacy", state.gauges.legitimacy, state.lastDeltas.legitimacy, "#F5F0E6");
      this.updateGauge("soviet", state.gauges.sovietSupport, state.lastDeltas.sovietSupport, "#C81D25");
      this.updateGauge("front", state.gauges.frontMorale, state.lastDeltas.frontMorale, "#8FA6B5");
      this.updateGauge("bread", state.gauges.breadSupply, state.lastDeltas.breadSupply, "#C98A2C");
      this.pillFuel.classList.toggle("hidden", state.fuelStrikeTurns <= 0);
      if (state.fuelStrikeTurns > 0) {
        this.pillFuel.textContent = `FUEL STRIKE ${state.fuelStrikeTurns}T`;
      }
      this.pillSiege.classList.toggle("hidden", state.siegePressure < 55);
      const chips = [];
      if (state.fuelStrikeTurns > 0) {
        chips.push(
          `<div class="map-alert-chip frost"><strong>FUEL STRIKE (${state.fuelStrikeTurns}T)</strong>Coal shortage freezes half the rail network!</div>`
        );
      }
      if (state.militiaAlert) {
        chips.push(
          `<div class="map-alert-chip"><strong>MILITIA ALERT</strong>Unrest high \u2014 militias may seize grain cars at Rail Yards.</div>`
        );
      }
      if (state.offensiveStrain) {
        chips.push(
          `<div class="map-alert-chip"><strong>WWI OFFENSIVE</strong>Heavy front demand draining Provisional Gov\u2019t legitimacy.</div>`
        );
      }
      this.crisisStack.innerHTML = chips.join("");
      if (state.lastReport && state.turn > 1) {
        this.statusText.textContent = state.lastReport.summary;
      } else if (state.turn === 1 && !state.lastReport) {
        this.statusText.textContent = "Allocate rail cars, set Land Reform, answer the Telegram, then click DISPATCH TRAINS.";
      }
      const used = state.allocation.urbanGrain + state.allocation.frontSupply + state.allocation.railMaintenance;
      this.railCapBadge.textContent = `CARS: ${used} / ${state.maxRailCapacity}`;
      this.railCapBadge.classList.toggle("warn", state.fuelStrikeTurns > 0);
      this.renderStepper("urbanGrain", state.allocation.urbanGrain, state.maxRailCapacity, used, "grain");
      this.renderStepper("frontSupply", state.allocation.frontSupply, state.maxRailCapacity, used, "front");
      this.renderStepper("railMaintenance", state.allocation.railMaintenance, state.maxRailCapacity, used, "rail");
      this.grainYieldBadge.textContent = `YIELD: ${state.grainYieldPct}%`;
      document.querySelectorAll(".policy-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.policy === state.landReform);
      });
      this.policyDesc.textContent = POLICY_DESCRIPTIONS[state.landReform];
      const ev = state.currentTelegram;
      this.telegramCode.textContent = ev.code;
      this.telegramOrigin.textContent = ev.origin;
      this.telegramUrgency.textContent = ev.urgency;
      this.telegramTitle.textContent = ev.title;
      this.telegramBody.textContent = ev.body;
      this.telegramChoices.innerHTML = "";
      for (const choice of ev.choices) {
        const btn = document.createElement("button");
        btn.className = "choice-btn" + (choice.id === state.selectedChoiceId ? " selected" : "");
        btn.innerHTML = `<span class="choice-head">${choice.label}</span><span class="choice-effect">${choice.effectSummary}</span>`;
        btn.addEventListener("click", () => this.emit("choiceSelect", choice.id));
        this.telegramChoices.appendChild(btn);
      }
      this.btnDispatch.textContent = state.turn >= state.maxTurns ? "FINAL DISPATCH \u25B6" : "DISPATCH TRAINS \u25B6";
      this.btnDispatch.disabled = state.screen !== "playing";
      if (state.screen === "gameover" && state.ending) {
        this.endingKicker.textContent = state.ending.kicker;
        this.endingTitle.textContent = state.ending.title;
        this.endingDesc.textContent = state.ending.description;
        this.endingStats.innerHTML = `
        <div class="ending-stat"><div class="es-label">Legitimacy</div><div class="es-val">${state.gauges.legitimacy}</div></div>
        <div class="ending-stat"><div class="es-label">Soviet</div><div class="es-val">${state.gauges.sovietSupport}</div></div>
        <div class="ending-stat"><div class="es-label">Front</div><div class="es-val">${state.gauges.frontMorale}</div></div>
        <div class="ending-stat"><div class="es-label">Bread</div><div class="es-val">${state.gauges.breadSupply}</div></div>
      `;
      }
    }
    showNodeInspector(nodeId) {
      const node = MAP_NODES.find((n) => n.id === nodeId);
      if (node) {
        this.statusText.textContent = `${node.name} \u2014 ${node.description}`;
      }
    }
    updateGauge(id, value, delta, fillColor) {
      const card = document.getElementById(`g-card-${id}`);
      const valEl = document.getElementById(`g-val-${id}`);
      const deltaEl = document.getElementById(`g-delta-${id}`);
      const fillEl = document.getElementById(`g-fill-${id}`);
      valEl.textContent = String(value);
      fillEl.style.width = `${Math.max(0, Math.min(100, value))}%`;
      fillEl.style.backgroundColor = value <= 25 ? "#C81D25" : fillColor;
      card.classList.toggle("critical", value <= 25);
      if (delta === 0) {
        deltaEl.textContent = "";
        deltaEl.className = "gauge-delta";
      } else if (delta > 0) {
        deltaEl.textContent = `+${delta}`;
        deltaEl.className = "gauge-delta pos";
      } else {
        deltaEl.textContent = `${delta}`;
        deltaEl.className = "gauge-delta neg";
      }
    }
    renderStepper(key, value, maxCap, totalUsed, pipClass) {
      const numEl = document.getElementById(`num-${key}`);
      const pipsEl = document.getElementById(`pips-${key}`);
      numEl.textContent = String(value);
      const slots = Math.max(8, maxCap);
      let html = "";
      for (let i = 0; i < slots; i++) {
        html += `<div class="pip${i < value ? ` filled ${pipClass}` : ""}"></div>`;
      }
      pipsEl.innerHTML = html;
      const decBtn = document.querySelector(
        `.step-btn[data-alloc="${key}"][data-dir="-1"]`
      );
      const incBtn = document.querySelector(
        `.step-btn[data-alloc="${key}"][data-dir="1"]`
      );
      if (decBtn) decBtn.disabled = value <= 0;
      if (incBtn) incBtn.disabled = totalUsed >= maxCap;
    }
  };

  // src/main.ts
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const sim = new Simulation();
    const ui = new UIController();
    const audio = new GameAudio();
    const mapScene = new MapScene();
    const syncAll = () => {
      const snap = sim.getSnapshot();
      ui.render(snap);
      if (mapScene.scene && mapScene.scene.isActive()) {
        mapScene.syncState(snap);
      }
      if (window.game) {
        window.game.state = snap;
      }
    };
    mapScene.bindCallbacks(
      sim.getSnapshot(),
      (nodeId) => {
        audio.playClick();
        sim.selectNode(nodeId);
        ui.showNodeInspector(nodeId);
        syncAll();
      },
      () => {
        syncAll();
      }
    );
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#F5F0E6",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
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
    ui.on("start", () => {
      void audio.unlockAndStartBgm();
      audio.playStamp();
      sim.startGame();
      syncAll();
    });
    ui.on("restart", () => {
      void audio.unlockAndStartBgm();
      audio.playStamp();
      sim.reset(true);
      syncAll();
    });
    ui.on("allocChange", (key, delta) => {
      void audio.unlockAndStartBgm();
      if (sim.adjustAllocation(key, delta)) {
        audio.playClick();
        syncAll();
      }
    });
    ui.on("policyChange", (policy) => {
      void audio.unlockAndStartBgm();
      audio.playClick();
      sim.setLandReform(policy);
      syncAll();
    });
    ui.on("choiceSelect", (choiceId) => {
      void audio.unlockAndStartBgm();
      audio.playTelegraph();
      sim.selectTelegramChoice(choiceId);
      syncAll();
    });
    const handleDispatch = () => {
      void audio.unlockAndStartBgm();
      const report = sim.dispatchTurn();
      if (!report) return;
      const snap = sim.getSnapshot();
      if (snap.screen === "gameover" && snap.ending) {
        if (snap.ending.victory) {
          audio.playVictory();
        } else {
          audio.playCollapse();
        }
      } else if (report.fuelStrikeStarted) {
        audio.playAlarm();
      } else if (report.militiaSeizedCars > 0) {
        audio.playMilitia();
      } else {
        audio.playTrain();
      }
      ui.render(snap);
      if (mapScene.scene && mapScene.scene.isActive()) {
        mapScene.syncState(snap, report);
      }
      if (window.game) {
        window.game.state = snap;
      }
    };
    ui.on("dispatch", handleDispatch);
    ui.on("toggleMute", () => {
      void audio.unlockAndStartBgm();
      const muted = audio.toggleMute();
      ui.setMutedIcon(muted);
    });
    window.addEventListener("keydown", (e) => {
      const snap = sim.getSnapshot();
      if (e.key === "m" || e.key === "M") {
        const muted = audio.toggleMute();
        ui.setMutedIcon(muted);
        return;
      }
      if (snap.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        ui.emit("start");
        return;
      }
      if (snap.screen === "playing" && e.key === "Enter") {
        e.preventDefault();
        handleDispatch();
      }
    });
    ui.setMutedIcon(audio.isMuted());
    ui.render(sim.getSnapshot());
    window.game = {
      state: sim.getSnapshot(),
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          if (mapScene.scene && mapScene.scene.isActive()) {
            mapScene.stepSimulationVisuals(dt);
          }
        }
        window.game.state = sim.getSnapshot();
      },
      pause() {
        game.loop.sleep();
      },
      resume() {
        game.loop.wake();
      },
      dispatchTurn: handleDispatch,
      startGame() {
        ui.emit("start");
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUhPTnA3ai9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvZXZlbnRzLnRzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3VpLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBHYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBVSUNvbnRyb2xsZXIgfSBmcm9tICcuL3VpJztcbmltcG9ydCB0eXBlIHsgQWxsb2NhdGlvbktleSwgTGFuZFJlZm9ybVBvbGljeSB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFByb2NlZWQgZXZlbiBpZiBmb250IEFQSSBpcyB1bmF2YWlsYWJsZVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IFNpbXVsYXRpb24oKTtcbiAgY29uc3QgdWkgPSBuZXcgVUlDb250cm9sbGVyKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSgpO1xuXG4gIGNvbnN0IHN5bmNBbGwgPSAoKSA9PiB7XG4gICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIHVpLnJlbmRlcihzbmFwKTtcbiAgICBpZiAobWFwU2NlbmUuc2NlbmUgJiYgbWFwU2NlbmUuc2NlbmUuaXNBY3RpdmUoKSkge1xuICAgICAgbWFwU2NlbmUuc3luY1N0YXRlKHNuYXApO1xuICAgIH1cbiAgICBpZiAod2luZG93LmdhbWUpIHtcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlID0gc25hcDtcbiAgICB9XG4gIH07XG5cbiAgbWFwU2NlbmUuYmluZENhbGxiYWNrcyhcbiAgICBzaW0uZ2V0U25hcHNob3QoKSxcbiAgICAobm9kZUlkOiBzdHJpbmcpID0+IHtcbiAgICAgIGF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgc2ltLnNlbGVjdE5vZGUobm9kZUlkKTtcbiAgICAgIHVpLnNob3dOb2RlSW5zcGVjdG9yKG5vZGVJZCk7XG4gICAgICBzeW5jQWxsKCk7XG4gICAgfSxcbiAgICAoKSA9PiB7XG4gICAgICBzeW5jQWxsKCk7XG4gICAgfVxuICApO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI0Y1RjBFNicsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW21hcFNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIC8vIFdpcmUgVUkgRXZlbnRzXG4gIHVpLm9uKCdzdGFydCcsICgpID0+IHtcbiAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgYXVkaW8ucGxheVN0YW1wKCk7XG4gICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgIHN5bmNBbGwoKTtcbiAgfSk7XG5cbiAgdWkub24oJ3Jlc3RhcnQnLCAoKSA9PiB7XG4gICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGF1ZGlvLnBsYXlTdGFtcCgpO1xuICAgIHNpbS5yZXNldCh0cnVlKTtcbiAgICBzeW5jQWxsKCk7XG4gIH0pO1xuXG4gIHVpLm9uKCdhbGxvY0NoYW5nZScsIChrZXk6IEFsbG9jYXRpb25LZXksIGRlbHRhOiBudW1iZXIpID0+IHtcbiAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgaWYgKHNpbS5hZGp1c3RBbGxvY2F0aW9uKGtleSwgZGVsdGEpKSB7XG4gICAgICBhdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHN5bmNBbGwoKTtcbiAgICB9XG4gIH0pO1xuXG4gIHVpLm9uKCdwb2xpY3lDaGFuZ2UnLCAocG9saWN5OiBMYW5kUmVmb3JtUG9saWN5KSA9PiB7XG4gICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGF1ZGlvLnBsYXlDbGljaygpO1xuICAgIHNpbS5zZXRMYW5kUmVmb3JtKHBvbGljeSk7XG4gICAgc3luY0FsbCgpO1xuICB9KTtcblxuICB1aS5vbignY2hvaWNlU2VsZWN0JywgKGNob2ljZUlkOiBzdHJpbmcpID0+IHtcbiAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgYXVkaW8ucGxheVRlbGVncmFwaCgpO1xuICAgIHNpbS5zZWxlY3RUZWxlZ3JhbUNob2ljZShjaG9pY2VJZCk7XG4gICAgc3luY0FsbCgpO1xuICB9KTtcblxuICBjb25zdCBoYW5kbGVEaXNwYXRjaCA9ICgpID0+IHtcbiAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgY29uc3QgcmVwb3J0ID0gc2ltLmRpc3BhdGNoVHVybigpO1xuICAgIGlmICghcmVwb3J0KSByZXR1cm47XG5cbiAgICBjb25zdCBzbmFwID0gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInICYmIHNuYXAuZW5kaW5nKSB7XG4gICAgICBpZiAoc25hcC5lbmRpbmcudmljdG9yeSkge1xuICAgICAgICBhdWRpby5wbGF5VmljdG9yeSgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYXVkaW8ucGxheUNvbGxhcHNlKCk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChyZXBvcnQuZnVlbFN0cmlrZVN0YXJ0ZWQpIHtcbiAgICAgIGF1ZGlvLnBsYXlBbGFybSgpO1xuICAgIH0gZWxzZSBpZiAocmVwb3J0Lm1pbGl0aWFTZWl6ZWRDYXJzID4gMCkge1xuICAgICAgYXVkaW8ucGxheU1pbGl0aWEoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYXVkaW8ucGxheVRyYWluKCk7XG4gICAgfVxuXG4gICAgdWkucmVuZGVyKHNuYXApO1xuICAgIGlmIChtYXBTY2VuZS5zY2VuZSAmJiBtYXBTY2VuZS5zY2VuZS5pc0FjdGl2ZSgpKSB7XG4gICAgICBtYXBTY2VuZS5zeW5jU3RhdGUoc25hcCwgcmVwb3J0KTtcbiAgICB9XG4gICAgaWYgKHdpbmRvdy5nYW1lKSB7XG4gICAgICB3aW5kb3cuZ2FtZS5zdGF0ZSA9IHNuYXA7XG4gICAgfVxuICB9O1xuXG4gIHVpLm9uKCdkaXNwYXRjaCcsIGhhbmRsZURpc3BhdGNoKTtcblxuICB1aS5vbigndG9nZ2xlTXV0ZScsICgpID0+IHtcbiAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgY29uc3QgbXV0ZWQgPSBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgdWkuc2V0TXV0ZWRJY29uKG11dGVkKTtcbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBzbmFwcHkgcGxheVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGlmIChlLmtleSA9PT0gJ20nIHx8IGUua2V5ID09PSAnTScpIHtcbiAgICAgIGNvbnN0IG11dGVkID0gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdWkuc2V0TXV0ZWRJY29uKG11dGVkKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnICYmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgdWkuZW1pdCgnc3RhcnQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAncGxheWluZycgJiYgZS5rZXkgPT09ICdFbnRlcicpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIGhhbmRsZURpc3BhdGNoKCk7XG4gICAgfVxuICB9KTtcblxuICAvLyBJbml0aWFsIFVJIHJlbmRlclxuICB1aS5zZXRNdXRlZEljb24oYXVkaW8uaXNNdXRlZCgpKTtcbiAgdWkucmVuZGVyKHNpbS5nZXRTbmFwc2hvdCgpKTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nICYgaW5zcGVjdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBzdGF0ZTogc2ltLmdldFNuYXBzaG90KCksXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgaWYgKG1hcFNjZW5lLnNjZW5lICYmIG1hcFNjZW5lLnNjZW5lLmlzQWN0aXZlKCkpIHtcbiAgICAgICAgICBtYXBTY2VuZS5zdGVwU2ltdWxhdGlvblZpc3VhbHMoZHQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICB3aW5kb3cuZ2FtZSEuc3RhdGUgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgZ2FtZS5sb29wLnNsZWVwKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBnYW1lLmxvb3Aud2FrZSgpO1xuICAgIH0sXG4gICAgZGlzcGF0Y2hUdXJuOiBoYW5kbGVEaXNwYXRjaCxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICB1aS5lbWl0KCdzdGFydCcpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5jb25zdCBUUkFDS1M6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fY29uc3RydWN0aXZpc3QubXAzJyxcbiAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gIHN0YW1wOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdGFtcC53YXYnLFxuICB0ZWxlZ3JhcGg6ICdhc3NldHMvYXVkaW8vc2Z4X3RlbGVncmFwaC53YXYnLFxuICB0cmFpbjogJ2Fzc2V0cy9hdWRpby9zZnhfdHJhaW5fd2hpc3RsZS53YXYnLFxuICBhbGFybTogJ2Fzc2V0cy9hdWRpby9zZnhfYWxhcm0ud2F2JyxcbiAgbWlsaXRpYTogJ2Fzc2V0cy9hdWRpby9zZnhfbWlsaXRpYS53YXYnLFxuICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdicsXG4gIGNvbGxhcHNlOiAnYXNzZXRzL2F1ZGlvL3NmeF9jb2xsYXBzZS53YXYnLFxufTtcblxuZXhwb3J0IGNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2Jycl8xOTE3X211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNTUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgdW5sb2NrQW5kU3RhcnRCZ20oKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgIGF3YWl0IHRoaXMubWFuYWdlci5sb2FkKFRSQUNLUyk7XG4gICAgfVxuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDkwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgcGxheUNsaWNrKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCdjbGljaycsIHsgdm9sdW1lOiAwLjU1LCBqaXR0ZXI6IDAuMDYgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVN0YW1wKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCdzdGFtcCcsIHsgdm9sdW1lOiAwLjggfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVRlbGVncmFwaCgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgndGVsZWdyYXBoJywgeyB2b2x1bWU6IDAuNjUgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVRyYWluKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCd0cmFpbicsIHsgdm9sdW1lOiAwLjY1IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlBbGFybSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnYWxhcm0nLCB7IHZvbHVtZTogMC43MiB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5TWlsaXRpYSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnbWlsaXRpYScsIHsgdm9sdW1lOiAwLjc1IH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlWaWN0b3J5KCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCd2aWN0b3J5JywgeyB2b2x1bWU6IDAuODUgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUNvbGxhcHNlKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCdjb2xsYXBzZScsIHsgdm9sdW1lOiAwLjg1IH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgTUFQX05PREVTIH0gZnJvbSAnLi4vZGF0YS9ldmVudHMnO1xuaW1wb3J0IHR5cGUgeyBHYW1lU3RhdGVTbmFwc2hvdCwgTWFwTm9kZURlZiwgVHVyblJlcG9ydCB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIE5vZGVWaXN1YWwge1xuICBkZWY6IE1hcE5vZGVEZWY7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBpY29uOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGxhYmVsQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGxhYmVsVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHN1YlRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFRyYWluVmlzdWFsIHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGZyb21YOiBudW1iZXI7XG4gIGZyb21ZOiBudW1iZXI7XG4gIHRvWDogbnVtYmVyO1xuICB0b1k6IG51bWJlcjtcbiAgcHJvZ3Jlc3M6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgYW1iaWVudDogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIEZsb2F0aW5nQmFubmVyIHtcbiAgdGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGJnTWFwITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHJhaWxHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBxdWV1ZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNpZWdlR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbm9kZVZpc3VhbHM6IE1hcDxzdHJpbmcsIE5vZGVWaXN1YWw+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIHRyYWluczogVHJhaW5WaXN1YWxbXSA9IFtdO1xuICBwcml2YXRlIGJhbm5lcnM6IEZsb2F0aW5nQmFubmVyW10gPSBbXTtcblxuICBwcml2YXRlIGxhdGVzdFN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG9uTm9kZVNlbGVjdGVkPzogKG5vZGVJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uU2NlbmVSZWFkeT86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICAvLyBMYXlvdXQgYm91bmRzIGZvciB0aGUgdmlzaWJsZSBtYXAgYXJlYSAoZXhjbHVkaW5nIHRvcCBIVUQgYW5kIHJpZ2h0IGNvbW1hbmQgcGFuZWwpXG4gIHByaXZhdGUgbWFwUmVjdCA9IHsgeDogMCwgeTogNjQsIHc6IDkyMCwgaDogNjU2IH07XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgYmluZENhbGxiYWNrcyhcbiAgICBpbml0aWFsU3RhdGU6IEdhbWVTdGF0ZVNuYXBzaG90LFxuICAgIG9uTm9kZVNlbGVjdGVkOiAobm9kZUlkOiBzdHJpbmcpID0+IHZvaWQsXG4gICAgb25TY2VuZVJlYWR5PzogKCkgPT4gdm9pZFxuICApOiB2b2lkIHtcbiAgICB0aGlzLmxhdGVzdFN0YXRlID0gaW5pdGlhbFN0YXRlO1xuICAgIHRoaXMub25Ob2RlU2VsZWN0ZWQgPSBvbk5vZGVTZWxlY3RlZDtcbiAgICB0aGlzLm9uU2NlbmVSZWFkeSA9IG9uU2NlbmVSZWFkeTtcbiAgICBpZiAodGhpcy5zY2VuZSAmJiB0aGlzLnNjZW5lLmlzQWN0aXZlKCkgJiYgdGhpcy5iZ01hcCkge1xuICAgICAgdGhpcy5sYXlvdXRTY2VuZSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19wZXRyb2dyYWRfbWFwJywgJ2Fzc2V0cy9iZ19wZXRyb2dyYWRfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGFsYWNlX2ljb24nLCAnYXNzZXRzL3Nwcml0ZXMvcGFsYWNlX2ljb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdmYWN0b3J5X2ljb24nLCAnYXNzZXRzL3Nwcml0ZXMvZmFjdG9yeV9pY29uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ3JhaW5faWNvbicsICdhc3NldHMvc3ByaXRlcy9ncmFpbl9pY29uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZnJvbnRfaWNvbicsICdhc3NldHMvc3ByaXRlcy9mcm9udF9pY29uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbG9jb21vdGl2ZScsICdhc3NldHMvc3ByaXRlcy9sb2NvbW90aXZlLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWQgPSAwO1xuICAgIHRoaXMudHJhaW5zID0gW107XG4gICAgdGhpcy5iYW5uZXJzID0gW107XG4gICAgdGhpcy5ub2RlVmlzdWFscy5jbGVhcigpO1xuXG4gICAgdGhpcy5iZ01hcCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdiZ19wZXRyb2dyYWRfbWFwJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIFN1YnRsZSB3YXJtIENvbnN0cnVjdGl2aXN0IHZpZ25ldHRlIC8gcGFwZXIgd2FzaCBvdmVyIG1hcFxuICAgIHRoaXMucmFpbEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLnF1ZXVlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQpO1xuICAgIHRoaXMuc2llZ2VHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNik7XG5cbiAgICB0aGlzLmNyZWF0ZU5vZGVzKCk7XG4gICAgdGhpcy5sYXlvdXRTY2VuZSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5zcGF3bkFtYmllbnRUcmFpbnMoKTtcblxuICAgIHRoaXMucmVzaXplSGFuZGxlciA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRTY2VuZShnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICAgIHRoaXMucmVzaXplSGFuZGxlciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMub25TY2VuZVJlYWR5Py4oKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTm9kZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBkZWYgb2YgTUFQX05PREVTKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoOCk7XG4gICAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IGljb24gPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCBkZWYuaWNvbktleSkuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgLy8gU2NhbGUgaWNvbnMgY2xlYW5seSBiYXNlZCBvbiBzb3VyY2UgZGltZW5zaW9ucyAobG9jb21vdGl2ZSBpcyAyNTZ4MTI4LCBvdGhlcnMgMjU2eDI1NilcbiAgICAgIGNvbnN0IGJhc2VTY2FsZSA9IGRlZi5pY29uS2V5ID09PSAnbG9jb21vdGl2ZScgPyAwLjIxIDogMC4yMjtcbiAgICAgIGljb24uc2V0U2NhbGUoYmFzZVNjYWxlKTtcblxuICAgICAgY29uc3QgbGFiZWxCZyA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoMCwgMzYsIDExOCwgMjIsIDB4MWMxOTE3LCAwLjk0KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHhmNWYwZTYsIDEpO1xuXG4gICAgICBjb25zdCBsYWJlbFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAzNiwgZGVmLnNob3J0TmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdDaGFrcmFQZXRjaCwgSW1wYWN0LCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGNvbG9yOiAnI0Y1RjBFNicsXG4gICAgICAgICAgbGV0dGVyU3BhY2luZzogMSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICAgIGNvbnN0IHN1YlRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAtMzksICcnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEwcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI0Y1RjBFNicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnI0M4MUQyNScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA0LCB5OiAxIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgICAgY29udGFpbmVyLmFkZChbcmluZywgaWNvbiwgbGFiZWxCZywgbGFiZWxUZXh0LCBzdWJUZXh0XSk7XG5cbiAgICAgIGNvbnN0IGhpdENpcmNsZSA9IG5ldyBQaGFzZXIuR2VvbS5DaXJjbGUoMCwgMCwgMzYpO1xuICAgICAgY29udGFpbmVyLnNldEludGVyYWN0aXZlKGhpdENpcmNsZSwgUGhhc2VyLkdlb20uQ2lyY2xlLkNvbnRhaW5zKTtcbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLm9uTm9kZVNlbGVjdGVkKSB7XG4gICAgICAgICAgdGhpcy5vbk5vZGVTZWxlY3RlZChkZWYuaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5ub2RlVmlzdWFscy5zZXQoZGVmLmlkLCB7XG4gICAgICAgIGRlZixcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICByaW5nLFxuICAgICAgICBpY29uLFxuICAgICAgICBsYWJlbEJnLFxuICAgICAgICBsYWJlbFRleHQsXG4gICAgICAgIHN1YlRleHQsXG4gICAgICAgIHg6IDAsXG4gICAgICAgIHk6IDAsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbXB1dGVNYXBSZWN0KHc6IG51bWJlciwgaDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gdGhpcy5sYXRlc3RTdGF0ZSAmJiB0aGlzLmxhdGVzdFN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIGNvbnN0IGh1ZEggPSBoIDw9IDQ2MCA/IDQ4IDogdyA8PSA5MjAgPyA1NiA6IDY0O1xuICAgIGNvbnN0IHBhbmVsVyA9IHcgPD0gOTIwID8gKGggPD0gNDYwID8gMjg2IDogMjk2KSA6IDM0ODtcblxuICAgIGlmIChpc1BsYXlpbmcpIHtcbiAgICAgIHRoaXMubWFwUmVjdCA9IHtcbiAgICAgICAgeDogMCxcbiAgICAgICAgeTogaHVkSCxcbiAgICAgICAgdzogTWF0aC5tYXgoMjYwLCB3IC0gcGFuZWxXKSxcbiAgICAgICAgaDogTWF0aC5tYXgoMjAwLCBoIC0gaHVkSCksXG4gICAgICB9O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1hcFJlY3QgPSB7IHg6IDAsIHk6IDAsIHcsIGggfTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgbGF5b3V0U2NlbmUodzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYmdNYXApIHJldHVybjtcbiAgICB0aGlzLmNvbXB1dGVNYXBSZWN0KHcsIGgpO1xuXG4gICAgY29uc3QgY3ggPSB0aGlzLm1hcFJlY3QueCArIHRoaXMubWFwUmVjdC53ICogMC41O1xuICAgIGNvbnN0IGN5ID0gdGhpcy5tYXBSZWN0LnkgKyB0aGlzLm1hcFJlY3QuaCAqIDAuNTtcblxuICAgIC8vIENvdmVyIHRoZSB2aXNpYmxlIG1hcCBhcmVhIHdpdGggYmdfcGV0cm9ncmFkX21hcCAoMjA0OHgxMDI0KVxuICAgIGNvbnN0IHNjYWxlWCA9IHRoaXMubWFwUmVjdC53IC8gMjA0ODtcbiAgICBjb25zdCBzY2FsZVkgPSB0aGlzLm1hcFJlY3QuaCAvIDEwMjQ7XG4gICAgY29uc3QgY292ZXJTY2FsZSA9IE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKSAqIDEuMDI7XG4gICAgdGhpcy5iZ01hcC5zZXRQb3NpdGlvbihjeCwgY3kpLnNldFNjYWxlKGNvdmVyU2NhbGUpO1xuXG4gICAgLy8gUG9zaXRpb24gbm9kZXMgaW5zaWRlIHBhZGRlZCBtYXBSZWN0XG4gICAgY29uc3QgcGFkWCA9IE1hdGgubWluKDU0LCB0aGlzLm1hcFJlY3QudyAqIDAuMDgpO1xuICAgIGNvbnN0IHBhZFkgPSBNYXRoLm1pbig0OCwgdGhpcy5tYXBSZWN0LmggKiAwLjExKTtcbiAgICBjb25zdCB1c2FibGVXID0gTWF0aC5tYXgoMTIwLCB0aGlzLm1hcFJlY3QudyAtIHBhZFggKiAyKTtcbiAgICBjb25zdCB1c2FibGVIID0gTWF0aC5tYXgoMTIwLCB0aGlzLm1hcFJlY3QuaCAtIHBhZFkgKiAyKTtcbiAgICBjb25zdCBub2RlU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLm1pbih0aGlzLm1hcFJlY3QudyAvIDkyMCwgdGhpcy5tYXBSZWN0LmggLyA2MjApLCAwLjY4LCAxLjA1KTtcblxuICAgIGZvciAoY29uc3QgbnYgb2YgdGhpcy5ub2RlVmlzdWFscy52YWx1ZXMoKSkge1xuICAgICAgbnYueCA9IHRoaXMubWFwUmVjdC54ICsgcGFkWCArIG52LmRlZi5ueCAqIHVzYWJsZVc7XG4gICAgICBudi55ID0gdGhpcy5tYXBSZWN0LnkgKyBwYWRZICsgbnYuZGVmLm55ICogdXNhYmxlSDtcbiAgICAgIG52LmNvbnRhaW5lci5zZXRQb3NpdGlvbihudi54LCBudi55KS5zZXRTY2FsZShub2RlU2NhbGUpO1xuICAgIH1cblxuICAgIHRoaXMucmVkcmF3U3RhdGljQW5kRHluYW1pYygpO1xuICB9XG5cbiAgcHVibGljIHN5bmNTdGF0ZShzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QsIHJlcG9ydD86IFR1cm5SZXBvcnQgfCBudWxsKTogdm9pZCB7XG4gICAgY29uc3QgcHJldlNjcmVlbiA9IHRoaXMubGF0ZXN0U3RhdGU/LnNjcmVlbjtcbiAgICB0aGlzLmxhdGVzdFN0YXRlID0gc3RhdGU7XG4gICAgaWYgKHByZXZTY3JlZW4gIT09IHN0YXRlLnNjcmVlbikge1xuICAgICAgdGhpcy5sYXlvdXRTY2VuZSh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgfVxuXG4gICAgaWYgKHJlcG9ydCkge1xuICAgICAgdGhpcy5zcGF3bkRpc3BhdGNoVHJhaW5zKHN0YXRlKTtcbiAgICAgIGlmIChyZXBvcnQubWlsaXRpYVNlaXplZENhcnMgPiAwKSB7XG4gICAgICAgIGNvbnN0IHlhcmRzID0gdGhpcy5ub2RlVmlzdWFscy5nZXQoJ3lhcmRzJyk7XG4gICAgICAgIGlmICh5YXJkcykge1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ0Jhbm5lcihcbiAgICAgICAgICAgIHlhcmRzLngsXG4gICAgICAgICAgICB5YXJkcy55IC0gMzYsXG4gICAgICAgICAgICBgTUlMSVRJQSBTRUlaRUQgJHtyZXBvcnQubWlsaXRpYVNlaXplZENhcnN9IENBUiR7cmVwb3J0Lm1pbGl0aWFTZWl6ZWRDYXJzID4gMSA/ICdTJyA6ICcnfSFgLFxuICAgICAgICAgICAgJyNDODFEMjUnXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKHJlcG9ydC5mdWVsU3RyaWtlU3RhcnRlZCkge1xuICAgICAgICBjb25zdCB5YXJkcyA9IHRoaXMubm9kZVZpc3VhbHMuZ2V0KCd5YXJkcycpO1xuICAgICAgICBpZiAoeWFyZHMpIHtcbiAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdCYW5uZXIoeWFyZHMueCwgeWFyZHMueSAtIDYyLCAnRlVFTCBTVFJJS0UhIExJTkVTIEZST1pFTicsICcjNEE2NDc1Jyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnJlZHJhd1N0YXRpY0FuZER5bmFtaWMoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25BbWJpZW50VHJhaW5zKCk6IHZvaWQge1xuICAgIC8vIDIgc2xvdyBhbWJpZW50IHRyYWlucyBmb3IgYSBsaXZpbmcgbWFwIGV2ZW4gb24gdGhlIHRpdGxlIHNjcmVlblxuICAgIHRoaXMudHJhaW5zID0gW107XG4gICAgdGhpcy5sYXVuY2hUcmFpbkJldHdlZW4oJ2hpbnRlcmxhbmQnLCAneWFyZHMnLCAwLjE2LCB0cnVlKTtcbiAgICB0aGlzLmxhdW5jaFRyYWluQmV0d2VlbigncGFsYWNlJywgJ2Zyb250JywgMC4xMywgdHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRGlzcGF0Y2hUcmFpbnMoc3RhdGU6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgLy8gUmVtb3ZlIHByZXZpb3VzIG5vbi1hbWJpZW50IHRyYWluc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnRyYWlucy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgaWYgKCF0aGlzLnRyYWluc1tpXS5hbWJpZW50KSB7XG4gICAgICAgIHRoaXMudHJhaW5zW2ldLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMudHJhaW5zLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoc3RhdGUuYWxsb2NhdGlvbi51cmJhbkdyYWluID4gMCkge1xuICAgICAgdGhpcy5sYXVuY2hUcmFpbkJldHdlZW4oJ2hpbnRlcmxhbmQnLCAneWFyZHMnLCAwLjY1LCBmYWxzZSk7XG4gICAgICB0aGlzLmxhdW5jaFRyYWluQmV0d2VlbigneWFyZHMnLCAncGFsYWNlJywgMC41OCwgZmFsc2UpO1xuICAgICAgdGhpcy5sYXVuY2hUcmFpbkJldHdlZW4oJ3lhcmRzJywgJ3Z5Ym9yZycsIDAuNTQsIGZhbHNlKTtcbiAgICB9XG4gICAgaWYgKHN0YXRlLmFsbG9jYXRpb24uZnJvbnRTdXBwbHkgPiAwKSB7XG4gICAgICB0aGlzLmxhdW5jaFRyYWluQmV0d2VlbigncGFsYWNlJywgJ2Zyb250JywgMC42MiwgZmFsc2UpO1xuICAgIH1cbiAgICBpZiAoc3RhdGUuYWxsb2NhdGlvbi5yYWlsTWFpbnRlbmFuY2UgPiAwKSB7XG4gICAgICB0aGlzLmxhdW5jaFRyYWluQmV0d2VlbigneWFyZHMnLCAnbmFydmEnLCAwLjU2LCBmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBsYXVuY2hUcmFpbkJldHdlZW4oZnJvbUlkOiBzdHJpbmcsIHRvSWQ6IHN0cmluZywgc3BlZWQ6IG51bWJlciwgYW1iaWVudDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGEgPSB0aGlzLm5vZGVWaXN1YWxzLmdldChmcm9tSWQpO1xuICAgIGNvbnN0IGIgPSB0aGlzLm5vZGVWaXN1YWxzLmdldCh0b0lkKTtcbiAgICBpZiAoIWEgfHwgIWIpIHJldHVybjtcblxuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKGEueCwgYS55LCAnbG9jb21vdGl2ZScpLnNldERlcHRoKDcpLnNldFNjYWxlKDAuMTYpO1xuICAgIGNvbnN0IGFuZ2xlID0gUGhhc2VyLk1hdGguQW5nbGUuQmV0d2VlbihhLngsIGEueSwgYi54LCBiLnkpO1xuICAgIHNwcml0ZS5zZXRSb3RhdGlvbihhbmdsZSk7XG5cbiAgICB0aGlzLnRyYWlucy5wdXNoKHtcbiAgICAgIHNwcml0ZSxcbiAgICAgIGZyb21YOiBhLngsXG4gICAgICBmcm9tWTogYS55LFxuICAgICAgdG9YOiBiLngsXG4gICAgICB0b1k6IGIueSxcbiAgICAgIHByb2dyZXNzOiBhbWJpZW50ID8gTWF0aC5yYW5kb20oKSA6IDAsXG4gICAgICBzcGVlZCxcbiAgICAgIGFtYmllbnQsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdCYW5uZXIoeDogbnVtYmVyLCB5OiBudW1iZXIsIG1lc3NhZ2U6IHN0cmluZywgYmdIZXg6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCBtZXNzYWdlLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdDaGFrcmFQZXRjaCwgSW1wYWN0LCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgY29sb3I6ICcjRjVGMEU2JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiBiZ0hleCxcbiAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiA0IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgyMCk7XG5cbiAgICB0aGlzLmJhbm5lcnMucHVzaCh7XG4gICAgICB0ZXh0OiB0eHQsXG4gICAgICBsaWZlOiAwLFxuICAgICAgbWF4TGlmZTogMi4yLFxuICAgICAgdnk6IC0yNCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVkcmF3U3RhdGljQW5kRHluYW1pYygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMucmFpbEdyYXBoaWNzIHx8ICF0aGlzLmxhdGVzdFN0YXRlKSByZXR1cm47XG4gICAgY29uc3Qgc3RhdGUgPSB0aGlzLmxhdGVzdFN0YXRlO1xuXG4gICAgLy8gMS4gRHJhdyBDb25zdHJ1Y3RpdmlzdCBSYWlsIExpbmVzXG4gICAgdGhpcy5yYWlsR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IGxpbmUgb2Ygc3RhdGUucmFpbExpbmVzKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy5ub2RlVmlzdWFscy5nZXQobGluZS5mcm9tKTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLm5vZGVWaXN1YWxzLmdldChsaW5lLnRvKTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGNvbG9yID0gbGluZS5mcm96ZW5cbiAgICAgICAgPyAweDRhNjQ3NVxuICAgICAgICA6IGxpbmUuaW50ZWdyaXR5IDwgNTBcbiAgICAgICAgICA/IDB4YzgxZDI1XG4gICAgICAgICAgOiAweDFjMTkxNztcblxuICAgICAgLy8gT3V0ZXIgY3JlYW0gaGFsbyBmb3IgaGlnaCBjb250cmFzdCBvdmVyIG1hcCBibG9ja3NcbiAgICAgIHRoaXMucmFpbEdyYXBoaWNzLmxpbmVTdHlsZSg5LCAweGY1ZjBlNiwgMC44OCk7XG4gICAgICB0aGlzLnJhaWxHcmFwaGljcy5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMucmFpbEdyYXBoaWNzLm1vdmVUbyhhLngsIGEueSk7XG4gICAgICB0aGlzLnJhaWxHcmFwaGljcy5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgdGhpcy5yYWlsR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBNYWluIHJhaWwgdHJhY2tcbiAgICAgIHRoaXMucmFpbEdyYXBoaWNzLmxpbmVTdHlsZSg0LCBjb2xvciwgMSk7XG4gICAgICB0aGlzLnJhaWxHcmFwaGljcy5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMucmFpbEdyYXBoaWNzLm1vdmVUbyhhLngsIGEueSk7XG4gICAgICB0aGlzLnJhaWxHcmFwaGljcy5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgdGhpcy5yYWlsR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBHZW9tZXRyaWMgcmFpbHdheSBzbGVlcGVycyAvIHRpZXNcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKGEueCwgYS55LCBiLngsIGIueSk7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDQsIE1hdGguZmxvb3IoZGlzdCAvIDE2KSk7XG4gICAgICBjb25zdCBhbmdsZSA9IFBoYXNlci5NYXRoLkFuZ2xlLkJldHdlZW4oYS54LCBhLnksIGIueCwgYi55KSArIE1hdGguUEkgLyAyO1xuICAgICAgY29uc3QgZHggPSBNYXRoLmNvcyhhbmdsZSkgKiA2O1xuICAgICAgY29uc3QgZHkgPSBNYXRoLnNpbihhbmdsZSkgKiA2O1xuXG4gICAgICB0aGlzLnJhaWxHcmFwaGljcy5saW5lU3R5bGUoMiwgY29sb3IsIDAuOSk7XG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgY29uc3QgdCA9IGkgLyBzdGVwcztcbiAgICAgICAgY29uc3QgcHggPSBQaGFzZXIuTWF0aC5MaW5lYXIoYS54LCBiLngsIHQpO1xuICAgICAgICBjb25zdCBweSA9IFBoYXNlci5NYXRoLkxpbmVhcihhLnksIGIueSwgdCk7XG4gICAgICAgIHRoaXMucmFpbEdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgICAgICB0aGlzLnJhaWxHcmFwaGljcy5tb3ZlVG8ocHggLSBkeCwgcHkgLSBkeSk7XG4gICAgICAgIHRoaXMucmFpbEdyYXBoaWNzLmxpbmVUbyhweCArIGR4LCBweSArIGR5KTtcbiAgICAgICAgdGhpcy5yYWlsR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuXG4gICAgICAvLyBNaWRwb2ludCBpbnRlZ3JpdHkvZnJvemVuIG1hcmtlciBkaWFtb25kXG4gICAgICBjb25zdCBteCA9IChhLnggKyBiLngpICogMC41O1xuICAgICAgY29uc3QgbXkgPSAoYS55ICsgYi55KSAqIDAuNTtcbiAgICAgIHRoaXMucmFpbEdyYXBoaWNzLmZpbGxTdHlsZShsaW5lLmZyb3plbiA/IDB4NGE2NDc1IDogMHhmNWYwZTYsIDEpO1xuICAgICAgdGhpcy5yYWlsR3JhcGhpY3MubGluZVN0eWxlKDIsIDB4MWMxOTE3LCAxKTtcbiAgICAgIHRoaXMucmFpbEdyYXBoaWNzLmZpbGxSZWN0KG14IC0gNiwgbXkgLSA2LCAxMiwgMTIpO1xuICAgICAgdGhpcy5yYWlsR3JhcGhpY3Muc3Ryb2tlUmVjdChteCAtIDYsIG15IC0gNiwgMTIsIDEyKTtcbiAgICB9XG5cbiAgICAvLyAyLiBVcGRhdGUgTm9kZSBNZWRhbGxpb25zICYgU3RhdHVzIEJhZGdlc1xuICAgIGZvciAoY29uc3QgbnYgb2YgdGhpcy5ub2RlVmlzdWFscy52YWx1ZXMoKSkge1xuICAgICAgY29uc3Qgc2VsZWN0ZWQgPSBzdGF0ZS5zZWxlY3RlZE5vZGVJZCA9PT0gbnYuZGVmLmlkO1xuICAgICAgbnYucmluZy5jbGVhcigpO1xuXG4gICAgICAvLyBCYWNrIG1lZGFsbGlvbiBjaXJjbGUgKGNyZWFtIHBhcGVyIHdpdGggY2hhcmNvYWwgb3IgY3JpbXNvbiBDb25zdHJ1Y3RpdmlzdCBib3JkZXIpXG4gICAgICBudi5yaW5nLmZpbGxTdHlsZSgweGY1ZjBlNiwgMC45Nik7XG4gICAgICBudi5yaW5nLmZpbGxDaXJjbGUoMCwgMCwgMzEpO1xuICAgICAgbnYucmluZy5saW5lU3R5bGUoc2VsZWN0ZWQgPyA1IDogMywgc2VsZWN0ZWQgPyAweGM4MWQyNSA6IDB4MWMxOTE3LCAxKTtcbiAgICAgIG52LnJpbmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIDMxKTtcblxuICAgICAgLy8gU2hvdyBkeW5hbWljIHN1Yi1iYWRnZSBvbiBrZXkgbm9kZXNcbiAgICAgIGlmIChudi5kZWYuaWQgPT09ICd5YXJkcycgJiYgc3RhdGUuZnVlbFN0cmlrZVR1cm5zID4gMCkge1xuICAgICAgICBudi5zdWJUZXh0LnNldFRleHQoYEZST1pFTiAke3N0YXRlLmZ1ZWxTdHJpa2VUdXJuc31UYCkuc2V0QmFja2dyb3VuZENvbG9yKCcjNEE2NDc1Jykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSBpZiAobnYuZGVmLmlkID09PSAneWFyZHMnICYmIHN0YXRlLm1pbGl0aWFBbGVydCkge1xuICAgICAgICBudi5zdWJUZXh0LnNldFRleHQoJ01JTElUSUEgUklTSycpLnNldEJhY2tncm91bmRDb2xvcignI0M4MUQyNScpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9IGVsc2UgaWYgKG52LmRlZi5pZCA9PT0gJ3BhbGFjZScgJiYgc3RhdGUuc2llZ2VQcmVzc3VyZSA+PSA1NSkge1xuICAgICAgICBudi5zdWJUZXh0LnNldFRleHQoYFNJRUdFICR7c3RhdGUuc2llZ2VQcmVzc3VyZX0lYCkuc2V0QmFja2dyb3VuZENvbG9yKCcjQzgxRDI1Jykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSBpZiAobnYuZGVmLmlkID09PSAnZnJvbnQnICYmIHN0YXRlLm9mZmVuc2l2ZVN0cmFpbikge1xuICAgICAgICBudi5zdWJUZXh0LnNldFRleHQoJ09GRkVOU0lWRScpLnNldEJhY2tncm91bmRDb2xvcignI0M4MUQyNScpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBudi5zdWJUZXh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0JyZWFkUXVldWVzQW5kU2llZ2UodGltZVNlYzogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnF1ZXVlR3JhcGhpY3MgfHwgIXRoaXMuc2llZ2VHcmFwaGljcyB8fCAhdGhpcy5sYXRlc3RTdGF0ZSkgcmV0dXJuO1xuICAgIGNvbnN0IHN0YXRlID0gdGhpcy5sYXRlc3RTdGF0ZTtcbiAgICBjb25zdCBzaG9ydGFnZSA9IFBoYXNlci5NYXRoLkNsYW1wKCg3NSAtIHN0YXRlLmdhdWdlcy5icmVhZFN1cHBseSkgLyA3NSwgMCwgMSk7XG5cbiAgICB0aGlzLnF1ZXVlR3JhcGhpY3MuY2xlYXIoKTtcblxuICAgIC8vIEFuaW1hdGVkIHNuYWtpbmcgYnJlYWQgcXVldWVzIGFyb3VuZCBWeWJvcmcsIE5hcnZhLCBhbmQgQ2VudHJhbC9XaW50ZXIgUGFsYWNlXG4gICAgY29uc3QgcXVldWVOb2RlczogQXJyYXk8eyBpZDogc3RyaW5nOyBkaXJYOiBudW1iZXI7IGRpclk6IG51bWJlciB9PiA9IFtcbiAgICAgIHsgaWQ6ICd2eWJvcmcnLCBkaXJYOiAtMSwgZGlyWTogLTAuMzUgfSxcbiAgICAgIHsgaWQ6ICdwYWxhY2UnLCBkaXJYOiAtMC4yNSwgZGlyWTogLTEgfSxcbiAgICAgIHsgaWQ6ICduYXJ2YScsIGRpclg6IC0xLCBkaXJZOiAwLjI1IH0sXG4gICAgXTtcblxuICAgIC8vIEludGVycG9sYXRlIGNvbG9yIGZyb20gY3JlYW0vY2hhcmNvYWwgdG8gYm9sZCBjcmltc29uICgjQzgxRDI1KSBhcyBzaG9ydGFnZSB3b3JzZW5zXG4gICAgY29uc3QgciA9IE1hdGgucm91bmQoUGhhc2VyLk1hdGguTGluZWFyKDQ0LCAyMDAsIHNob3J0YWdlKSk7XG4gICAgY29uc3QgZyA9IE1hdGgucm91bmQoUGhhc2VyLk1hdGguTGluZWFyKDM5LCAyOSwgc2hvcnRhZ2UpKTtcbiAgICBjb25zdCBiID0gTWF0aC5yb3VuZChQaGFzZXIuTWF0aC5MaW5lYXIoMzYsIDM3LCBzaG9ydGFnZSkpO1xuICAgIGNvbnN0IHF1ZXVlQ29sb3IgPSAociA8PCAxNikgfCAoZyA8PCA4KSB8IGI7XG5cbiAgICBjb25zdCBxdWV1ZUNvdW50ID0gTWF0aC5tYXgoMywgTWF0aC5yb3VuZCgzICsgc2hvcnRhZ2UgKiAxMykpO1xuXG4gICAgZm9yIChjb25zdCBxbiBvZiBxdWV1ZU5vZGVzKSB7XG4gICAgICBjb25zdCBudiA9IHRoaXMubm9kZVZpc3VhbHMuZ2V0KHFuLmlkKTtcbiAgICAgIGlmICghbnYpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBiYXNlWCA9IG52LnggKyBxbi5kaXJYICogMzg7XG4gICAgICBjb25zdCBiYXNlWSA9IG52LnkgKyBxbi5kaXJZICogMzI7XG5cbiAgICAgIC8vIERyYXcgc25ha2luZyBnZW9tZXRyaWMgY2l0aXplbiBibG9ja3NcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcXVldWVDb3VudDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHdhdmUgPSBNYXRoLnNpbih0aW1lU2VjICogKDIuMiArIHNob3J0YWdlICogMy41KSArIGkgKiAwLjY1KSAqIDQ7XG4gICAgICAgIGNvbnN0IHN0ZXBEaXN0ID0gaSAqIDk7XG4gICAgICAgIGNvbnN0IHB4ID0gYmFzZVggKyBxbi5kaXJYICogc3RlcERpc3QgKyAtcW4uZGlyWSAqIHdhdmU7XG4gICAgICAgIGNvbnN0IHB5ID0gYmFzZVkgKyBxbi5kaXJZICogc3RlcERpc3QgKyBxbi5kaXJYICogd2F2ZTtcblxuICAgICAgICAvLyBCYWNraW5nIGNyZWFtIG91dGxpbmVcbiAgICAgICAgdGhpcy5xdWV1ZUdyYXBoaWNzLmZpbGxTdHlsZSgweGY1ZjBlNiwgMC45Mik7XG4gICAgICAgIHRoaXMucXVldWVHcmFwaGljcy5maWxsUmVjdChweCAtIDQuNSwgcHkgLSA0LjUsIDksIDkpO1xuXG4gICAgICAgIC8vIENpdGl6ZW4gYmxvY2sgc2hpZnRpbmcgdG93YXJkIGNyaW1zb25cbiAgICAgICAgdGhpcy5xdWV1ZUdyYXBoaWNzLmZpbGxTdHlsZShxdWV1ZUNvbG9yLCAxKTtcbiAgICAgICAgdGhpcy5xdWV1ZUdyYXBoaWNzLmZpbGxSZWN0KHB4IC0gMywgcHkgLSAzLCA2LCA2KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDb252ZXJnaW5nIENvbnN0cnVjdGl2aXN0IENyaW1zb24gU2llZ2UgV2VkZ2VzIG9uIFdpbnRlciBQYWxhY2Ugd2hlbiBwcmVzc3VyZSBpcyBoaWdoXG4gICAgdGhpcy5zaWVnZUdyYXBoaWNzLmNsZWFyKCk7XG4gICAgaWYgKHN0YXRlLnNpZWdlUHJlc3N1cmUgPj0gNDgpIHtcbiAgICAgIGNvbnN0IHBhbGFjZSA9IHRoaXMubm9kZVZpc3VhbHMuZ2V0KCdwYWxhY2UnKTtcbiAgICAgIGlmIChwYWxhY2UpIHtcbiAgICAgICAgY29uc3QgaW50ZW5zaXR5ID0gUGhhc2VyLk1hdGguQ2xhbXAoKHN0YXRlLnNpZWdlUHJlc3N1cmUgLSA0OCkgLyA1MiwgMC4xNSwgMSk7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gTWF0aC5zaW4odGltZVNlYyAqIDQuNSkgKiA2O1xuICAgICAgICBjb25zdCBkaXN0ID0gNzYgLSBpbnRlbnNpdHkgKiAyNiArIHB1bHNlO1xuXG4gICAgICAgIHRoaXMuc2llZ2VHcmFwaGljcy5maWxsU3R5bGUoMHhjODFkMjUsIDAuNCArIGludGVuc2l0eSAqIDAuNDUpO1xuICAgICAgICB0aGlzLnNpZWdlR3JhcGhpY3MubGluZVN0eWxlKDIsIDB4MWMxOTE3LCAwLjkpO1xuXG4gICAgICAgIGNvbnN0IGFuZ2xlcyA9IFstTWF0aC5QSSAqIDAuNzUsIC1NYXRoLlBJICogMC4yNSwgTWF0aC5QSSAqIDAuMjUsIE1hdGguUEkgKiAwLjc1XTtcbiAgICAgICAgZm9yIChjb25zdCBhIG9mIGFuZ2xlcykge1xuICAgICAgICAgIGNvbnN0IHRpcFggPSBwYWxhY2UueCArIE1hdGguY29zKGEpICogZGlzdDtcbiAgICAgICAgICBjb25zdCB0aXBZID0gcGFsYWNlLnkgKyBNYXRoLnNpbihhKSAqIGRpc3Q7XG4gICAgICAgICAgY29uc3QgYmFja1ggPSBwYWxhY2UueCArIE1hdGguY29zKGEpICogKGRpc3QgKyAyNik7XG4gICAgICAgICAgY29uc3QgYmFja1kgPSBwYWxhY2UueSArIE1hdGguc2luKGEpICogKGRpc3QgKyAyNik7XG4gICAgICAgICAgY29uc3QgcGVycFggPSAtTWF0aC5zaW4oYSkgKiAxMDtcbiAgICAgICAgICBjb25zdCBwZXJwWSA9IE1hdGguY29zKGEpICogMTA7XG5cbiAgICAgICAgICB0aGlzLnNpZWdlR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICAgICAgdGhpcy5zaWVnZUdyYXBoaWNzLm1vdmVUbyh0aXBYLCB0aXBZKTtcbiAgICAgICAgICB0aGlzLnNpZWdlR3JhcGhpY3MubGluZVRvKGJhY2tYICsgcGVycFgsIGJhY2tZICsgcGVycFkpO1xuICAgICAgICAgIHRoaXMuc2llZ2VHcmFwaGljcy5saW5lVG8oYmFja1ggLSBwZXJwWCwgYmFja1kgLSBwZXJwWSk7XG4gICAgICAgICAgdGhpcy5zaWVnZUdyYXBoaWNzLmNsb3NlUGF0aCgpO1xuICAgICAgICAgIHRoaXMuc2llZ2VHcmFwaGljcy5maWxsUGF0aCgpO1xuICAgICAgICAgIHRoaXMuc2llZ2VHcmFwaGljcy5zdHJva2VQYXRoKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbXVsYXRpb25WaXN1YWxzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG5cbiAgICAvLyBVcGRhdGUgYW5pbWF0ZWQgdHJhaW5zIGFsb25nIHJhaWwgbGluZXNcbiAgICBmb3IgKGxldCBpID0gdGhpcy50cmFpbnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHRyID0gdGhpcy50cmFpbnNbaV07XG4gICAgICB0ci5wcm9ncmVzcyArPSB0ci5zcGVlZCAqIGR0O1xuICAgICAgaWYgKHRyLnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgaWYgKHRyLmFtYmllbnQpIHtcbiAgICAgICAgICB0ci5wcm9ncmVzcyA9IDA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdHIuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgICB0aGlzLnRyYWlucy5zcGxpY2UoaSwgMSk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGNvbnN0IHggPSBQaGFzZXIuTWF0aC5MaW5lYXIodHIuZnJvbVgsIHRyLnRvWCwgdHIucHJvZ3Jlc3MpO1xuICAgICAgY29uc3QgeSA9IFBoYXNlci5NYXRoLkxpbmVhcih0ci5mcm9tWSwgdHIudG9ZLCB0ci5wcm9ncmVzcyk7XG4gICAgICB0ci5zcHJpdGUuc2V0UG9zaXRpb24oeCwgeSk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIGZsb2F0aW5nIGFsZXJ0c1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmJhbm5lcnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLmJhbm5lcnNbaV07XG4gICAgICBiLmxpZmUgKz0gZHQ7XG4gICAgICBiLnRleHQueSArPSBiLnZ5ICogZHQ7XG4gICAgICBiLnRleHQuc2V0QWxwaGEoTWF0aC5tYXgoMCwgMSAtIGIubGlmZSAvIGIubWF4TGlmZSkpO1xuICAgICAgaWYgKGIubGlmZSA+PSBiLm1heExpZmUpIHtcbiAgICAgICAgYi50ZXh0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5iYW5uZXJzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmRyYXdCcmVhZFF1ZXVlc0FuZFNpZWdlKHRoaXMuZWxhcHNlZCk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIGRlbHRhIC8gMTAwMCk7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvblZpc3VhbHMoZHQpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBNYXBOb2RlRGVmLCBSYWlsTGluZVN0YXRlLCBUZWxlZ3JhbUV2ZW50IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTUFYX1RVUk5TID0gMTY7XG5cbmV4cG9ydCBjb25zdCBNQVBfTk9ERVM6IE1hcE5vZGVEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnZnJvbnQnLFxuICAgIG5hbWU6ICdFYXN0ZXJuIEZyb250JyxcbiAgICBzaG9ydE5hbWU6ICdFQVNURVJOIEZST05UJyxcbiAgICBueDogMC4xMyxcbiAgICBueTogMC41MCxcbiAgICBpY29uS2V5OiAnZnJvbnRfaWNvbicsXG4gICAga2luZDogJ2Zyb250JyxcbiAgICBsaW5rZWRBbGxvYzogJ2Zyb250U3VwcGx5JyxcbiAgICBkZXNjcmlwdGlvbjogJ1dXSSBOb3J0aGVybiAmIFdlc3Rlcm4gRnJvbnQgdHJlbmNoZXMuIFN0YXJ2aW5nIHN1cHBseSBsaW5lcyB0cmlnZ2VycyBjYXN1YWx0aWVzIGFuZCBtdXRpbnkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndnlib3JnJyxcbiAgICBuYW1lOiAnVnlib3JnIERpc3RyaWN0JyxcbiAgICBzaG9ydE5hbWU6ICdWWUJPUkcnLFxuICAgIG54OiAwLjQ0LFxuICAgIG55OiAwLjIyLFxuICAgIGljb25LZXk6ICdmYWN0b3J5X2ljb24nLFxuICAgIGtpbmQ6ICdkaXN0cmljdCcsXG4gICAgaGFzQnJlYWRRdWV1ZTogdHJ1ZSxcbiAgICBsaW5rZWRBbGxvYzogJ3VyYmFuR3JhaW4nLFxuICAgIGRlc2NyaXB0aW9uOiAnTWlsaXRhbnQgaW5kdXN0cmlhbCB3YXJkIG5vcnRoIG9mIHRoZSBOZXZhLiBCcmVhZCBxdWV1ZXMgdHVybiBjcmltc29uIHF1aWNrbHkgd2hlbiBmbG91ciBydW5zIHNob3J0LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BhbGFjZScsXG4gICAgbmFtZTogJ0NlbnRyYWwgLyBXaW50ZXIgUGFsYWNlJyxcbiAgICBzaG9ydE5hbWU6ICdXSU5URVIgUEFMQUNFJyxcbiAgICBueDogMC40NixcbiAgICBueTogMC41MCxcbiAgICBpY29uS2V5OiAncGFsYWNlX2ljb24nLFxuICAgIGtpbmQ6ICdkaXN0cmljdCcsXG4gICAgaGFzQnJlYWRRdWV1ZTogdHJ1ZSxcbiAgICBsaW5rZWRBbGxvYzogJ3VyYmFuR3JhaW4nLFxuICAgIGRlc2NyaXB0aW9uOiAnU2VhdCBvZiB0aGUgUHJvdmlzaW9uYWwgR292ZXJubWVudC4gRHVhbCBQb3dlciBmcmFjdHVyZXMgaGVyZSBpZiB1cmJhbiBodW5nZXIgYW5kIGFuZ2VyIHN1cmdlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ25hcnZhJyxcbiAgICBuYW1lOiAnTmFydmEgRGlzdHJpY3QnLFxuICAgIHNob3J0TmFtZTogJ05BUlZBJyxcbiAgICBueDogMC4zNCxcbiAgICBueTogMC43NyxcbiAgICBpY29uS2V5OiAnZmFjdG9yeV9pY29uJyxcbiAgICBraW5kOiAnZGlzdHJpY3QnLFxuICAgIGhhc0JyZWFkUXVldWU6IHRydWUsXG4gICAgbGlua2VkQWxsb2M6ICd1cmJhbkdyYWluJyxcbiAgICBkZXNjcmlwdGlvbjogJ0hlYXZ5IG1ldGFsbHVyZ3kgYW5kIHJhaWwtY2FycmllcyB3YXJkLiBIb21lIHRvIGZhY3RvcnkgY29tbWl0dGVlcyBhbmQgYXJtZWQgd29ya2Vyc1x1MjAxOSBtaWxpdGlhcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICd5YXJkcycsXG4gICAgbmFtZTogJ1BldHJvZ3JhZCBSYWlsIFlhcmRzJyxcbiAgICBzaG9ydE5hbWU6ICdSQUlMIFlBUkRTJyxcbiAgICBueDogMC42NyxcbiAgICBueTogMC42OCxcbiAgICBpY29uS2V5OiAnbG9jb21vdGl2ZScsXG4gICAga2luZDogJ2h1YicsXG4gICAgbGlua2VkQWxsb2M6ICdyYWlsTWFpbnRlbmFuY2UnLFxuICAgIGRlc2NyaXB0aW9uOiAnQ2VudHJhbCBtYXJzaGFsaW5nIGp1bmN0aW9uLiBDb2FsIHNob3J0YWdlcyBmcmVlemUgc3dpdGNoZXM7IGFuZ3J5IG1pbGl0aWFzIHNlaXplIGdyYWluIGNhcnMgaGVyZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdoaW50ZXJsYW5kJyxcbiAgICBuYW1lOiAnR3JhaW4gSGludGVybGFuZHMnLFxuICAgIHNob3J0TmFtZTogJ0hJTlRFUkxBTkRTJyxcbiAgICBueDogMC44NyxcbiAgICBueTogMC4zNyxcbiAgICBpY29uS2V5OiAnZ3JhaW5faWNvbicsXG4gICAga2luZDogJ2hpbnRlcmxhbmQnLFxuICAgIGxpbmtlZEFsbG9jOiAndXJiYW5HcmFpbicsXG4gICAgZGVzY3JpcHRpb246ICdWb2xnYSBhbmQgc291dGhlcm4gYmxhY2stZWFydGggZ3JhaW4gZGVwb3RzLiBMYW5kLVJlZm9ybSBwb2xpY3kgY29udHJvbHMgcGVhc2FudCBkZWxpdmVyaWVzLicsXG4gIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFJhaWxMaW5lcygpOiBSYWlsTGluZVN0YXRlW10ge1xuICByZXR1cm4gW1xuICAgIHtcbiAgICAgIGlkOiAnbGluZV9ncmFpbl95YXJkcycsXG4gICAgICBuYW1lOiAnVm9sZ2EgR3JhaW4gVHJ1bmsnLFxuICAgICAgZnJvbTogJ2hpbnRlcmxhbmQnLFxuICAgICAgdG86ICd5YXJkcycsXG4gICAgICBpbnRlZ3JpdHk6IDg0LFxuICAgICAgZnJvemVuOiBmYWxzZSxcbiAgICAgIHJvbGU6ICd1cmJhbkdyYWluJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnbGluZV95YXJkc19wYWxhY2UnLFxuICAgICAgbmFtZTogJ05pa29sYWV2c2t5IENpdHkgU3B1cicsXG4gICAgICBmcm9tOiAneWFyZHMnLFxuICAgICAgdG86ICdwYWxhY2UnLFxuICAgICAgaW50ZWdyaXR5OiA4MCxcbiAgICAgIGZyb3plbjogZmFsc2UsXG4gICAgICByb2xlOiAndXJiYW5HcmFpbicsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2xpbmVfeWFyZHNfdnlib3JnJyxcbiAgICAgIG5hbWU6ICdGaW5sYW5kLVZ5Ym9yZyBMb29wJyxcbiAgICAgIGZyb206ICd5YXJkcycsXG4gICAgICB0bzogJ3Z5Ym9yZycsXG4gICAgICBpbnRlZ3JpdHk6IDc2LFxuICAgICAgZnJvemVuOiBmYWxzZSxcbiAgICAgIHJvbGU6ICdyYWlsTWFpbnRlbmFuY2UnLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdsaW5lX3lhcmRzX25hcnZhJyxcbiAgICAgIG5hbWU6ICdOYXJ2YSBGcmVpZ2h0IEJyYW5jaCcsXG4gICAgICBmcm9tOiAneWFyZHMnLFxuICAgICAgdG86ICduYXJ2YScsXG4gICAgICBpbnRlZ3JpdHk6IDc4LFxuICAgICAgZnJvemVuOiBmYWxzZSxcbiAgICAgIHJvbGU6ICdyYWlsTWFpbnRlbmFuY2UnLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdsaW5lX3BhbGFjZV9mcm9udCcsXG4gICAgICBuYW1lOiAnV2Fyc2F3IE1pbGl0YXJ5IExpbmUnLFxuICAgICAgZnJvbTogJ3BhbGFjZScsXG4gICAgICB0bzogJ2Zyb250JyxcbiAgICAgIGludGVncml0eTogODIsXG4gICAgICBmcm96ZW46IGZhbHNlLFxuICAgICAgcm9sZTogJ2Zyb250U3VwcGx5JyxcbiAgICB9LFxuICBdO1xufVxuXG5leHBvcnQgY29uc3QgVEVMRUdSQU1fRVZFTlRTOiBUZWxlZ3JhbUV2ZW50W10gPSBbXG4gIHtcbiAgICB0dXJuOiAxLFxuICAgIGRhdGVMYWJlbDogJ0xBVEUgRkVCIDE5MTcnLFxuICAgIGNvZGU6ICdXSVJFICMwMScsXG4gICAgb3JpZ2luOiAnVEFVUklERSBQQUxBQ0UnLFxuICAgIHVyZ2VuY3k6ICdQUklPUklUWScsXG4gICAgdGl0bGU6ICdEdWFsIFBvd2VyICYgQnJlYWQgUmlvdHMnLFxuICAgIGJvZHk6ICdUc2FyaXN0IGF1dG9jcmFjeSBoYXMgY29sbGFwc2VkIGFmdGVyIGZyb3plbiB0cmFja3Mgc3RhcnZlZCB0aGUgYmFrZXJpZXMuIFRoZSBQcm92aXNpb25hbCBHb3Zlcm5tZW50IGFuZCBQZXRyb2dyYWQgU292aWV0IG5vdyBzaGFyZSB1bmVhc3kgRHVhbCBQb3dlci4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmZWJfZW1lcmdlbmN5X2Zsb3VyJyxcbiAgICAgICAgbGFiZWw6ICdSZXF1aXNpdGlvbiBJbXBlcmlhbCBGbG91ciBSZXNlcnZlcycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNyBCcmVhZCwgKzQgU292aWV0LCAtNCBMZWdpdGltYWN5JyxcbiAgICAgICAgZGVsdGFzOiB7IGJyZWFkU3VwcGx5OiA3LCBzb3ZpZXRTdXBwb3J0OiA0LCBsZWdpdGltYWN5OiAtNCB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmZWJfZ3VhcmRfZGVwb3RzJyxcbiAgICAgICAgbGFiZWw6ICdQb3N0IEFybXkgU2VudHJpZXMgYXQgR3JhaW4gRGVwb3RzJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJys2IExlZ2l0aW1hY3ksIC01IFNvdmlldCwgKzMgRnJvbnQnLFxuICAgICAgICBkZWx0YXM6IHsgbGVnaXRpbWFjeTogNiwgc292aWV0U3VwcG9ydDogLTUsIGZyb250TW9yYWxlOiAzIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICB0dXJuOiAyLFxuICAgIGRhdGVMYWJlbDogJ0VBUkxZIE1BUiAxOTE3JyxcbiAgICBjb2RlOiAnV0lSRSAjMDInLFxuICAgIG9yaWdpbjogJ1BFVFJPR1JBRCBTT1ZJRVQnLFxuICAgIHVyZ2VuY3k6ICdVUkdFTlQnLFxuICAgIHRpdGxlOiAnT3JkZXIgTm8uIDEgUmVhY2hlcyBHYXJyaXNvbicsXG4gICAgYm9keTogJ1NvbGRpZXJzXHUyMDE5IGNvbW1pdHRlZXMgZGVtYW5kIGF1dGhvcml0eSBvdmVyIGdhcnJpc29uIHdlYXBvbnMgYW5kIHJhaWwgZXNjb3J0cy4gRnJvbnQgY29tbWFuZGVycyB3YXJuIGRpc2NpcGxpbmUgaXMgZnJheWluZy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtYXJfYWNjZXB0X2NvbW1pdHRlZXMnLFxuICAgICAgICBsYWJlbDogJ0Nvb3JkaW5hdGUgUmFpbCBFc2NvcnRzIHdpdGggU292aWV0JyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJys3IFNvdmlldCwgLTUgRnJvbnQsICs0IFJhaWwgSW50ZWdyaXR5JyxcbiAgICAgICAgZGVsdGFzOiB7IHNvdmlldFN1cHBvcnQ6IDcsIGZyb250TW9yYWxlOiAtNSB9LFxuICAgICAgICByYWlsSW50ZWdyaXR5RGVsdGE6IDQsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21hcl9vZmZpY2VyX2NvbW1hbmQnLFxuICAgICAgICBsYWJlbDogJ0VuZm9yY2UgU3RyaWN0IE1pbGl0YXJ5IFJhaWwgQ29tbWFuZCcsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNiBGcm9udCwgKzQgTGVnaXRpbWFjeSwgLTggU292aWV0JyxcbiAgICAgICAgZGVsdGFzOiB7IGZyb250TW9yYWxlOiA2LCBsZWdpdGltYWN5OiA0LCBzb3ZpZXRTdXBwb3J0OiAtOCB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgdHVybjogMyxcbiAgICBkYXRlTGFiZWw6ICdMQVRFIE1BUiAxOTE3JyxcbiAgICBjb2RlOiAnV0lSRSAjMDMnLFxuICAgIG9yaWdpbjogJ01JTklTVFJZIE9GIFNVUFBMWScsXG4gICAgdXJnZW5jeTogJ1BSSU9SSVRZJyxcbiAgICB0aXRsZTogJ1N0YXRlIEdyYWluIE1vbm9wb2x5IERlYmF0ZScsXG4gICAgYm9keTogJ1NwZWN1bGF0b3JzIGFyZSBob2FyZGluZyByeWUgYWxvbmcgdGhlIFZvbGdhLiBEZWNsYXJpbmcgYSBzdGF0ZSBncmFpbiBtb25vcG9seSBjb3VsZCBzdGFiaWxpemUgdXJiYW4gbG9hdmVzIGJ1dCByaXNrcyBwZWFzYW50IGJhY2tsYXNoLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ21hcl9tb25vcG9seScsXG4gICAgICAgIGxhYmVsOiAnRW5hY3QgRml4ZWQtUHJpY2UgR3JhaW4gTW9ub3BvbHknLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnKzggQnJlYWQsICszIFNvdmlldCwgLTQgTGVnaXRpbWFjeScsXG4gICAgICAgIGRlbHRhczogeyBicmVhZFN1cHBseTogOCwgc292aWV0U3VwcG9ydDogMywgbGVnaXRpbWFjeTogLTQgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWFyX2ZyZWVfdHJhZGVycycsXG4gICAgICAgIGxhYmVsOiAnUGF5IE1hcmtldCBCb251c2VzIHRvIE1lcmNoYW50cycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNSBMZWdpdGltYWN5LCAtNSBCcmVhZCwgKzMgUmFpbCBJbnRlZ3JpdHknLFxuICAgICAgICBkZWx0YXM6IHsgbGVnaXRpbWFjeTogNSwgYnJlYWRTdXBwbHk6IC01IH0sXG4gICAgICAgIHJhaWxJbnRlZ3JpdHlEZWx0YTogMyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHR1cm46IDQsXG4gICAgZGF0ZUxhYmVsOiAnRUFSTFkgQVBSIDE5MTcnLFxuICAgIGNvZGU6ICdXSVJFICMwNCcsXG4gICAgb3JpZ2luOiAnRE9OQkFTIENPQUwgV0lSRScsXG4gICAgdXJnZW5jeTogJ0NSSVNJUycsXG4gICAgdGl0bGU6ICdDb2FsIE1pbmVyc1x1MjAxOSBGdWVsIFN0cmlrZSEnLFxuICAgIGJvZHk6ICdDb2FsIHNoaXBtZW50cyBoYXZlIGhhbHRlZCBhY3Jvc3MgdGhlIHNvdXRoZXJuIHRydW5rLiBIYWxmIHRoZSBQZXRyb2dyYWQgcmFpbCBzd2l0Y2hlcyB3aWxsIGZyZWV6ZSBmb3IgMyB0dXJucyB1bmxlc3MgZW1lcmdlbmN5IHJhdGlvbmluZyBob2xkcy4nLFxuICAgIGF1dG9GdWVsU3RyaWtlVHVybnM6IDMsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2Fwcl9jdXRfaGVhdGluZycsXG4gICAgICAgIGxhYmVsOiAnRGl2ZXJ0IFBhbGFjZSBDb2FsIHRvIExvY29tb3RpdmVzJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJys1IFJhaWwgSW50ZWdyaXR5LCArNCBCcmVhZCwgLTUgTGVnaXRpbWFjeScsXG4gICAgICAgIGRlbHRhczogeyBicmVhZFN1cHBseTogNCwgbGVnaXRpbWFjeTogLTUgfSxcbiAgICAgICAgcmFpbEludGVncml0eURlbHRhOiA1LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhcHJfbmVnb3RpYXRlX21pbmVycycsXG4gICAgICAgIGxhYmVsOiAnR3JhbnQgTWluZXJzXHUyMDE5IFdhZ2UgQ29tbWlzc2lvbicsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNiBTb3ZpZXQsIC00IExlZ2l0aW1hY3ksIC0zIEZyb250JyxcbiAgICAgICAgZGVsdGFzOiB7IHNvdmlldFN1cHBvcnQ6IDYsIGxlZ2l0aW1hY3k6IC00LCBmcm9udE1vcmFsZTogLTMgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHR1cm46IDUsXG4gICAgZGF0ZUxhYmVsOiAnTEFURSBBUFIgMTkxNycsXG4gICAgY29kZTogJ1dJUkUgIzA1JyxcbiAgICBvcmlnaW46ICdGT1JFSUdOIE1JTklTVFJZJyxcbiAgICB1cmdlbmN5OiAnQ1JJVElDQUwnLFxuICAgIHRpdGxlOiAnVGhlIEFwcmlsIFdhci1BaW1zIE5vdGUnLFxuICAgIGJvZHk6ICdBbGxpZWQgZW1iYXNzaWVzIGRlbWFuZCBSdXNzaWEgaG9ub3Igb2ZmZW5zaXZlIHRyZWF0aWVzLiBTdHJlZXQgcHJvdGVzdGVycyBpbiBWeWJvcmcgYW5kIE5hcnZhIGNhcnJ5IGJhbm5lcnMgcmVhZGluZyBcIlBlYWNlIFdpdGhvdXQgQW5uZXhhdGlvbnMhXCInLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhcHJfaG9ub3JfYWxsaWVzJyxcbiAgICAgICAgbGFiZWw6ICdQbGVkZ2UgQ29udGludWVkIEFsbGllZCBPZmZlbnNpdmUnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnKzYgRnJvbnQsIC04IFNvdmlldCwgLTYgTGVnaXRpbWFjeSAoT2ZmZW5zaXZlKScsXG4gICAgICAgIGRlbHRhczogeyBmcm9udE1vcmFsZTogNiwgc292aWV0U3VwcG9ydDogLTgsIGxlZ2l0aW1hY3k6IC02IH0sXG4gICAgICAgIG9mZmVuc2l2ZUFjdGl2ZTogdHJ1ZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYXByX2RlZmVuc2l2ZV9vbmx5JyxcbiAgICAgICAgbGFiZWw6ICdEZWNsYXJlIFN0cmljdGx5IERlZmVuc2l2ZSBXYXIgUG9zdHVyZScsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNyBTb3ZpZXQsICs0IExlZ2l0aW1hY3ksIC03IEZyb250JyxcbiAgICAgICAgZGVsdGFzOiB7IHNvdmlldFN1cHBvcnQ6IDcsIGxlZ2l0aW1hY3k6IDQsIGZyb250TW9yYWxlOiAtNyB9LFxuICAgICAgICBvZmZlbnNpdmVBY3RpdmU6IGZhbHNlLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgdHVybjogNixcbiAgICBkYXRlTGFiZWw6ICdFQVJMWSBNQVkgMTkxNycsXG4gICAgY29kZTogJ1dJUkUgIzA2JyxcbiAgICBvcmlnaW46ICdSQUlMV0FZIFVOSU9OJyxcbiAgICB1cmdlbmN5OiAnVVJHRU5UJyxcbiAgICB0aXRsZTogJ0NvYWxpdGlvbiBDYWJpbmV0IEZvcm1lZCcsXG4gICAgYm9keTogJ01vZGVyYXRlIHNvY2lhbGlzdHMgZW50ZXIgdGhlIFByb3Zpc2lvbmFsIEdvdmVybm1lbnQgdG8gc3RlYWR5IER1YWwgUG93ZXIuIFJhaWx3YXkgdW5pb25zIHJlcXVlc3Qgcm9sbGluZy1zdG9jayByZXBhaXJzIGJlZm9yZSBzdW1tZXIuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnbWF5X3JlcGFpcl9lbmdpbmVzJyxcbiAgICAgICAgbGFiZWw6ICdPdmVyaGF1bCBZYXJkIExvY29tb3RpdmVzIEZpcnN0JyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJysxMCBSYWlsIEludGVncml0eSwgKzQgTGVnaXRpbWFjeSwgLTQgQnJlYWQnLFxuICAgICAgICBkZWx0YXM6IHsgbGVnaXRpbWFjeTogNCwgYnJlYWRTdXBwbHk6IC00IH0sXG4gICAgICAgIHJhaWxJbnRlZ3JpdHlEZWx0YTogMTAsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21heV9ydXNoX2JyZWFkJyxcbiAgICAgICAgbGFiZWw6ICdSdW4gRGVmZXJyZWQtTWFpbnRlbmFuY2UgQnJlYWQgVHJhaW5zJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJys3IEJyZWFkLCArNCBTb3ZpZXQsIC03IFJhaWwgSW50ZWdyaXR5JyxcbiAgICAgICAgZGVsdGFzOiB7IGJyZWFkU3VwcGx5OiA3LCBzb3ZpZXRTdXBwb3J0OiA0IH0sXG4gICAgICAgIHJhaWxJbnRlZ3JpdHlEZWx0YTogLTcsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICB0dXJuOiA3LFxuICAgIGRhdGVMYWJlbDogJ0xBVEUgTUFZIDE5MTcnLFxuICAgIGNvZGU6ICdXSVJFICMwNycsXG4gICAgb3JpZ2luOiAnRUFTVEVSTiBGUk9OVCBIUScsXG4gICAgdXJnZW5jeTogJ1VSR0VOVCcsXG4gICAgdGl0bGU6ICdTdW1tZXIgT2ZmZW5zaXZlIEJ1aWxkdXAnLFxuICAgIGJvZHk6ICdHZW5lcmFscyByZXF1ZXN0IGhlYXZ5IGFydGlsbGVyeSB0cmFpbnMgb24gdGhlIFdhcnNhdyBMaW5lIGZvciBhIEp1bmUgcHVzaC4gRGl2ZXJ0aW5nIGxvY29tb3RpdmVzIHdpbGwgbGVuZ3RoZW4gUGV0cm9ncmFkIGJyZWFkIHF1ZXVlcy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtYXlfZ3JlZW5saWdodF9wdXNoJyxcbiAgICAgICAgbGFiZWw6ICdQcmlvcml0aXplIEFydGlsbGVyeSBUcmFpbnMgZm9yIE9mZmVuc2l2ZScsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNyBGcm9udCwgLTYgQnJlYWQsIC01IExlZ2l0aW1hY3kgKE9mZmVuc2l2ZSknLFxuICAgICAgICBkZWx0YXM6IHsgZnJvbnRNb3JhbGU6IDcsIGJyZWFkU3VwcGx5OiAtNiwgbGVnaXRpbWFjeTogLTUgfSxcbiAgICAgICAgb2ZmZW5zaXZlQWN0aXZlOiB0cnVlLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdtYXlfaG9sZF9saW5lcycsXG4gICAgICAgIGxhYmVsOiAnTGltaXQgU2hpcG1lbnRzIHRvIERlZmVuc2l2ZSBSYXRpb25zJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJys1IEJyZWFkLCArNCBTb3ZpZXQsIC02IEZyb250JyxcbiAgICAgICAgZGVsdGFzOiB7IGJyZWFkU3VwcGx5OiA1LCBzb3ZpZXRTdXBwb3J0OiA0LCBmcm9udE1vcmFsZTogLTYgfSxcbiAgICAgICAgb2ZmZW5zaXZlQWN0aXZlOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHR1cm46IDgsXG4gICAgZGF0ZUxhYmVsOiAnRUFSTFkgSlVOIDE5MTcnLFxuICAgIGNvZGU6ICdXSVJFICMwOCcsXG4gICAgb3JpZ2luOiAnVllCT1JHIENPTU1JVFRFRScsXG4gICAgdXJnZW5jeTogJ1BSSU9SSVRZJyxcbiAgICB0aXRsZTogJ0ZhY3RvcnkgTG9ja291dHMgJiBSYXRpb24gQ2FyZHMnLFxuICAgIGJvZHk6ICdNZXRhbHdvcmtzIG93bmVycyB0aHJlYXRlbiBsb2Nrb3V0cyBvdmVyIGNvYWwgcHJpY2VzLiBWeWJvcmcgd29ya2VycyBkZW1hbmQgc3RyaWN0IG11bmljaXBhbCBicmVhZCByYXRpb25pbmcgY2FyZHMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnanVuX3JhdGlvbl9jYXJkcycsXG4gICAgICAgIGxhYmVsOiAnSXNzdWUgTXVuaWNpcGFsIEJyZWFkIFJhdGlvbiBDYXJkcycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNiBCcmVhZCwgKzUgU292aWV0LCAtNCBMZWdpdGltYWN5JyxcbiAgICAgICAgZGVsdGFzOiB7IGJyZWFkU3VwcGx5OiA2LCBzb3ZpZXRTdXBwb3J0OiA1LCBsZWdpdGltYWN5OiAtNCB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdqdW5fc3Vic2lkaXplX21pbGxzJyxcbiAgICAgICAgbGFiZWw6ICdTdWJzaWRpemUgSW5kdXN0cmlhbCBDb2FsIENvbnRyYWN0cycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNSBMZWdpdGltYWN5LCArNiBSYWlsIEludGVncml0eSwgLTYgU292aWV0JyxcbiAgICAgICAgZGVsdGFzOiB7IGxlZ2l0aW1hY3k6IDUsIHNvdmlldFN1cHBvcnQ6IC02IH0sXG4gICAgICAgIHJhaWxJbnRlZ3JpdHlEZWx0YTogNixcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHR1cm46IDksXG4gICAgZGF0ZUxhYmVsOiAnTEFURSBKVU4gMTkxNycsXG4gICAgY29kZTogJ1dJUkUgIzA5JyxcbiAgICBvcmlnaW46ICdHQUxJQ0lBTiBGUk9OVCcsXG4gICAgdXJnZW5jeTogJ0NSSVRJQ0FMJyxcbiAgICB0aXRsZTogJ0p1bmUgT2ZmZW5zaXZlIENhc3VhbHRpZXMnLFxuICAgIGJvZHk6ICdUaGUgc3VtbWVyIGFzc2F1bHQgc3RhbGxzIHdpdGggc3RhZ2dlcmluZyBjYXN1YWx0aWVzLiBIb3NwaXRhbCB0cmFpbnMgY2xvZyB0aGUganVuY3Rpb25zIHdoaWxlIGFuZ3J5IHJlZ2ltZW50cyByZWZ1c2UgdG8gYWR2YW5jZS4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdqdW5fcHJlc3NfYXR0YWNrJyxcbiAgICAgICAgbGFiZWw6ICdQcmVzcyB0aGUgT2ZmZW5zaXZlIERlc3BpdGUgTG9zc2VzJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJy0xMCBMZWdpdGltYWN5LCAtOCBGcm9udCwgLTYgU292aWV0IChPZmZlbnNpdmUpJyxcbiAgICAgICAgZGVsdGFzOiB7IGxlZ2l0aW1hY3k6IC0xMCwgZnJvbnRNb3JhbGU6IC04LCBzb3ZpZXRTdXBwb3J0OiAtNiB9LFxuICAgICAgICBvZmZlbnNpdmVBY3RpdmU6IHRydWUsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2p1bl9ldmFjdWF0ZV93b3VuZGVkJyxcbiAgICAgICAgbGFiZWw6ICdIYWx0IEFzc2F1bHQgJiBDbGVhciBIb3NwaXRhbCBUcmFpbnMnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnKzUgRnJvbnQsICs1IFNvdmlldCwgLTUgUmFpbCBJbnRlZ3JpdHknLFxuICAgICAgICBkZWx0YXM6IHsgZnJvbnRNb3JhbGU6IDUsIHNvdmlldFN1cHBvcnQ6IDUgfSxcbiAgICAgICAgcmFpbEludGVncml0eURlbHRhOiAtNSxcbiAgICAgICAgb2ZmZW5zaXZlQWN0aXZlOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHR1cm46IDEwLFxuICAgIGRhdGVMYWJlbDogJ0VBUkxZIEpVTCAxOTE3JyxcbiAgICBjb2RlOiAnV0lSRSAjMTAnLFxuICAgIG9yaWdpbjogJ05FVlNLWSBQUk9TUEVLVCcsXG4gICAgdXJnZW5jeTogJ0NSSVNJUycsXG4gICAgdGl0bGU6ICdUaGUgSnVseSBEYXlzIFVwcmlzaW5nJyxcbiAgICBib2R5OiAnQXJtZWQgc2FpbG9ycyBhbmQgTmFydmEgd29ya2VycyBtYXJjaCBvbiB0aGUgVGF1cmlkZSBQYWxhY2UgZGVtYW5kaW5nIGFsbCBwb3dlciB0byB0aGUgU292aWV0cy4gQmFycmljYWRlcyBibG9jayBjZW50cmFsIHRyYW13YXlzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2p1bF9kZXBsb3lfbG95YWxpc3RzJyxcbiAgICAgICAgbGFiZWw6ICdCcmluZyBMb3lhbCBSZWdpbWVudHMgdG8gUmVzdG9yZSBPcmRlcicsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrOCBMZWdpdGltYWN5LCAtMTAgU292aWV0LCAtNCBGcm9udCcsXG4gICAgICAgIGRlbHRhczogeyBsZWdpdGltYWN5OiA4LCBzb3ZpZXRTdXBwb3J0OiAtMTAsIGZyb250TW9yYWxlOiAtNCB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdqdWxfY29uY2VkZV9icmVhZCcsXG4gICAgICAgIGxhYmVsOiAnT3BlbiBFbWVyZ2VuY3kgQmFrZXJpZXMgJiBQYXJsZXknLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnKzYgQnJlYWQsICs2IFNvdmlldCwgLTggTGVnaXRpbWFjeScsXG4gICAgICAgIGRlbHRhczogeyBicmVhZFN1cHBseTogNiwgc292aWV0U3VwcG9ydDogNiwgbGVnaXRpbWFjeTogLTggfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHR1cm46IDExLFxuICAgIGRhdGVMYWJlbDogJ0xBVEUgSlVMIDE5MTcnLFxuICAgIGNvZGU6ICdXSVJFICMxMScsXG4gICAgb3JpZ2luOiAnVk9MR0EgVEVMRUdSQVBIJyxcbiAgICB1cmdlbmN5OiAnUFJJT1JJVFknLFxuICAgIHRpdGxlOiAnUGVhc2FudCBMYW5kIFNlaXp1cmVzJyxcbiAgICBib2R5OiAnVmlsbGFnZXMgYWNyb3NzIHRoZSBibGFjay1lYXJ0aCBiZWx0IGFyZSBkaXZpZGluZyBlc3RhdGVzIGJlZm9yZSB0aGUgQ29uc3RpdHVlbnQgQXNzZW1ibHkgbWVldHMuIEdyYWluIGRlbGl2ZXJpZXMgaGluZ2Ugb24geW91ciBzdGFuY2UuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnanVsX3JlY29nbml6ZV9sb2NhbCcsXG4gICAgICAgIGxhYmVsOiAnUGVybWl0IExvY2FsIExhbmQgQ29tbWl0dGVlcyB0byBIYXJ2ZXN0JyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJys4IEJyZWFkLCArNSBTb3ZpZXQsIC02IExlZ2l0aW1hY3knLFxuICAgICAgICBkZWx0YXM6IHsgYnJlYWRTdXBwbHk6IDgsIHNvdmlldFN1cHBvcnQ6IDUsIGxlZ2l0aW1hY3k6IC02IH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2p1bF9zZW5kX2NvbW1pc3NhcnMnLFxuICAgICAgICBsYWJlbDogJ0Rpc3BhdGNoIENvbW1pc3NhcnMgdG8gUHJvdGVjdCBFc3RhdGVzJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJys3IExlZ2l0aW1hY3ksIC03IEJyZWFkLCAtNSBTb3ZpZXQnLFxuICAgICAgICBkZWx0YXM6IHsgbGVnaXRpbWFjeTogNywgYnJlYWRTdXBwbHk6IC03LCBzb3ZpZXRTdXBwb3J0OiAtNSB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgdHVybjogMTIsXG4gICAgZGF0ZUxhYmVsOiAnRUFSTFkgQVVHIDE5MTcnLFxuICAgIGNvZGU6ICdXSVJFICMxMicsXG4gICAgb3JpZ2luOiAnTU9TQ09XIFJBSUwgQlVSRUFVJyxcbiAgICB1cmdlbmN5OiAnQ1JJU0lTJyxcbiAgICB0aXRsZTogJ1NlY29uZCBDb2FsICYgRnVlbCBTdHJpa2UhJyxcbiAgICBib2R5OiAnVW5wYWlkIGRlcG90IGZpcmVtZW4gd2FsayBvZmYgdGhlIHlhcmRzIGFzIGF1dHVtbiBjaGlsbCBoaXRzIGVhcmx5LiBUcmFjayBzd2l0Y2hlcyBmcmVlemUgYWNyb3NzIHRoZSBlYXN0ZXJuIGp1bmN0aW9ucyBmb3IgMyB0dXJucy4nLFxuICAgIGF1dG9GdWVsU3RyaWtlVHVybnM6IDMsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2F1Z193b29kX2JvaWxlcnMnLFxuICAgICAgICBsYWJlbDogJ0J1cm4gVGltYmVyIFJlc2VydmVzIGluIEZyZWlnaHQgQm9pbGVycycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNSBCcmVhZCwgLTYgUmFpbCBJbnRlZ3JpdHksICszIFNvdmlldCcsXG4gICAgICAgIGRlbHRhczogeyBicmVhZFN1cHBseTogNSwgc292aWV0U3VwcG9ydDogMyB9LFxuICAgICAgICByYWlsSW50ZWdyaXR5RGVsdGE6IC02LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhdWdfcmF0aW9uX3RyYWlucycsXG4gICAgICAgIGxhYmVsOiAnRW5mb3JjZSBTdHJpY3QgTWlsaXRhcnkgQ29hbCBSYXRpb25pbmcnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnKzYgUmFpbCBJbnRlZ3JpdHksICs0IEZyb250LCAtNiBCcmVhZCcsXG4gICAgICAgIGRlbHRhczogeyBmcm9udE1vcmFsZTogNCwgYnJlYWRTdXBwbHk6IC02IH0sXG4gICAgICAgIHJhaWxJbnRlZ3JpdHlEZWx0YTogNixcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHR1cm46IDEzLFxuICAgIGRhdGVMYWJlbDogJ0xBVEUgQVVHIDE5MTcnLFxuICAgIGNvZGU6ICdXSVJFICMxMycsXG4gICAgb3JpZ2luOiAnTFVHQSBKVU5DVElPTicsXG4gICAgdXJnZW5jeTogJ0NSSVRJQ0FMJyxcbiAgICB0aXRsZTogJ0dlbmVyYWxcdTIwMTlzIE1hcmNoIG9uIFBldHJvZ3JhZCcsXG4gICAgYm9keTogJ0NhdmFscnkgZGl2aXNpb25zIGFkdmFuY2UgYnkgcmFpbCB0b3dhcmQgdGhlIGNhcGl0YWwgdG8gZGlzc29sdmUgdGhlIFNvdmlldC4gUmFpbHdheSB3b3JrZXJzIG9mZmVyIHRvIHRlYXIgdXAgdHJhY2tzIGFuZCBhcm0gUmVkIEd1YXJkcy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhdWdfYXJtX3dvcmtlcnMnLFxuICAgICAgICBsYWJlbDogJ0F1dGhvcml6ZSBSYWlsIFNhYm90YWdlICYgV29ya2VyIERlZmVuc2UnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnKzEwIFNvdmlldCwgKzQgTGVnaXRpbWFjeSwgLTEwIFJhaWwgSW50ZWdyaXR5JyxcbiAgICAgICAgZGVsdGFzOiB7IHNvdmlldFN1cHBvcnQ6IDEwLCBsZWdpdGltYWN5OiA0IH0sXG4gICAgICAgIHJhaWxJbnRlZ3JpdHlEZWx0YTogLTEwLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhdWdfbmVnb3RpYXRlX2dlbmVyYWxzJyxcbiAgICAgICAgbGFiZWw6ICdTZWVrIFRydWNlIHdpdGggR2VuZXJhbCBTdGFmZicsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNiBGcm9udCwgLTExIFNvdmlldCwgLTcgTGVnaXRpbWFjeScsXG4gICAgICAgIGRlbHRhczogeyBmcm9udE1vcmFsZTogNiwgc292aWV0U3VwcG9ydDogLTExLCBsZWdpdGltYWN5OiAtNyB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgdHVybjogMTQsXG4gICAgZGF0ZUxhYmVsOiAnRUFSTFkgU0VQIDE5MTcnLFxuICAgIGNvZGU6ICdXSVJFICMxNCcsXG4gICAgb3JpZ2luOiAnTkFSVkEgRkxPVVIgTUlMTFMnLFxuICAgIHVyZ2VuY3k6ICdVUkdFTlQnLFxuICAgIHRpdGxlOiAnQnJlYWQgUmF0aW9uIEN1dCB0byBIYWxmLVBvdW5kJyxcbiAgICBib2R5OiAnUXVldWVzIHN0cmV0Y2ggZm91ciBibG9ja3MgaW4gdGhlIHJhaW4uIEFybWVkIG1pbGl0aWFzIHBhdHJvbCB0aGUgUmFpbCBZYXJkcyBpbnNwZWN0aW5nIGV2ZXJ5IGluY29taW5nIGZyZWlnaHQgY2FyLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3NlcF9hcm15X2Zsb3VyJyxcbiAgICAgICAgbGFiZWw6ICdEaXZlcnQgR2Fycmlzb24gRmxvdXIgdG8gQ2l0eSBCYWtlcmllcycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrOSBCcmVhZCwgKzQgU292aWV0LCAtNyBGcm9udCcsXG4gICAgICAgIGRlbHRhczogeyBicmVhZFN1cHBseTogOSwgc292aWV0U3VwcG9ydDogNCwgZnJvbnRNb3JhbGU6IC03IH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3NlcF9ob2xkX2dhcnJpc29uJyxcbiAgICAgICAgbGFiZWw6ICdSZXNlcnZlIEZsb3VyIGZvciBGcm9udC1MaW5lIFRyb29wcycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNyBGcm9udCwgLTggQnJlYWQsIC01IExlZ2l0aW1hY3knLFxuICAgICAgICBkZWx0YXM6IHsgZnJvbnRNb3JhbGU6IDcsIGJyZWFkU3VwcGx5OiAtOCwgbGVnaXRpbWFjeTogLTUgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHR1cm46IDE1LFxuICAgIGRhdGVMYWJlbDogJ0xBVEUgU0VQIDE5MTcnLFxuICAgIGNvZGU6ICdXSVJFICMxNScsXG4gICAgb3JpZ2luOiAnTk9SVEhFUk4gRlJPTlQnLFxuICAgIHVyZ2VuY3k6ICdDUklUSUNBTCcsXG4gICAgdGl0bGU6ICdCYWx0aWMgRmxlZXQgJiBHYXJyaXNvbiBSZXN0bGVzcycsXG4gICAgYm9keTogJ1JpZ2EgaGFzIGZhbGxlbjsgcnVtb3JzIHN3aXJsIHRoYXQgdGhlIGNhcGl0YWwgd2lsbCBiZSBldmFjdWF0ZWQuIFRoZSBNaWxpdGFyeSBSZXZvbHV0aW9uYXJ5IENvbW1pdHRlZSBiZWdpbnMgaXNzdWluZyBpdHMgb3duIHJhaWwgcGVybWl0cy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzZXBfdm93X2RlZmVuZCcsXG4gICAgICAgIGxhYmVsOiAnVm93IHRvIERlZmVuZCBQZXRyb2dyYWQgJiBTcGVlZCBFbGVjdGlvbnMnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnKzcgTGVnaXRpbWFjeSwgKzUgRnJvbnQsIC00IEJyZWFkJyxcbiAgICAgICAgZGVsdGFzOiB7IGxlZ2l0aW1hY3k6IDcsIGZyb250TW9yYWxlOiA1LCBicmVhZFN1cHBseTogLTQgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnc2VwX2pvaW50X3Blcm1pdHMnLFxuICAgICAgICBsYWJlbDogJ1NoYXJlIFJhaWwgUGVybWl0cyB3aXRoIFlhcmQgQ29tbWl0dGVlcycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNyBTb3ZpZXQsICs2IFJhaWwgSW50ZWdyaXR5LCAtNiBMZWdpdGltYWN5JyxcbiAgICAgICAgZGVsdGFzOiB7IHNvdmlldFN1cHBvcnQ6IDcsIGxlZ2l0aW1hY3k6IC02IH0sXG4gICAgICAgIHJhaWxJbnRlZ3JpdHlEZWx0YTogNixcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHR1cm46IDE2LFxuICAgIGRhdGVMYWJlbDogJ0xBVEUgT0NUIDE5MTcnLFxuICAgIGNvZGU6ICdXSVJFICMxNicsXG4gICAgb3JpZ2luOiAnV0lOVEVSIFBBTEFDRSBXSVJFJyxcbiAgICB1cmdlbmN5OiAnQ0xJTUFYJyxcbiAgICB0aXRsZTogJ1RoZSBPY3RvYmVyIFVsdGltYXR1bScsXG4gICAgYm9keTogJ1JlZCBHdWFyZHMgaG9sZCB0aGUgYnJpZGdlcyBhbmQgdGVsZWdyYXBoIHN0YXRpb25zLiBUaGUgZmF0ZSBvZiBQZXRyb2dyYWRcdTIwMTRDb25zdGl0dWVudCBBc3NlbWJseSBvciBXaW50ZXIgUGFsYWNlIFNpZWdlXHUyMDE0cmVzdHMgb24gdGhpcyBmaW5hbCBkaXNwYXRjaC4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdvY3RfcmFpc2VfYnJpZGdlcycsXG4gICAgICAgIGxhYmVsOiAnRGVmZW5kIEJyaWRnZXMgJiBSdXNoIEZpbmFsIEdyYWluIENvbnZveScsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrNyBMZWdpdGltYWN5LCArNiBCcmVhZCwgLTYgU292aWV0JyxcbiAgICAgICAgZGVsdGFzOiB7IGxlZ2l0aW1hY3k6IDcsIGJyZWFkU3VwcGx5OiA2LCBzb3ZpZXRTdXBwb3J0OiAtNiB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdvY3Rfb3Blbl9kZXBvdHMnLFxuICAgICAgICBsYWJlbDogJ09wZW4gQWxsIFJhaWwgRGVwb3RzIHRvIHRoZSBQZXRyb2dyYWQgU292aWV0JyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJys5IFNvdmlldCwgKzcgQnJlYWQsIC04IExlZ2l0aW1hY3knLFxuICAgICAgICBkZWx0YXM6IHsgc292aWV0U3VwcG9ydDogOSwgYnJlYWRTdXBwbHk6IDcsIGxlZ2l0aW1hY3k6IC04IH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuIiwgImltcG9ydCB7XG4gIGNyZWF0ZUluaXRpYWxSYWlsTGluZXMsXG4gIE1BWF9UVVJOUyxcbiAgVEVMRUdSQU1fRVZFTlRTLFxufSBmcm9tICcuL2RhdGEvZXZlbnRzJztcbmltcG9ydCB0eXBlIHtcbiAgQWxsb2NhdGlvbktleSxcbiAgQWxsb2NhdGlvblBsYW4sXG4gIEVuZGluZ0luZm8sXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBHYXVnZXMsXG4gIExhbmRSZWZvcm1Qb2xpY3ksXG4gIFJhaWxMaW5lU3RhdGUsXG4gIFNjcmVlblN0YXRlLFxuICBUZWxlZ3JhbUV2ZW50LFxuICBUdXJuUmVwb3J0LFxufSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gY2xhbXAodmFsOiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgTWF0aC5yb3VuZCh2YWwpKSk7XG59XG5cbmV4cG9ydCBjbGFzcyBTaW11bGF0aW9uIHtcbiAgcHJpdmF0ZSBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSB0dXJuID0gMTtcbiAgcHJpdmF0ZSBnYXVnZXM6IEdhdWdlcyA9IHtcbiAgICBsZWdpdGltYWN5OiA1OCxcbiAgICBzb3ZpZXRTdXBwb3J0OiA1MixcbiAgICBmcm9udE1vcmFsZTogNTQsXG4gICAgYnJlYWRTdXBwbHk6IDQ4LFxuICB9O1xuICBwcml2YXRlIGxhc3REZWx0YXM6IEdhdWdlcyA9IHtcbiAgICBsZWdpdGltYWN5OiAwLFxuICAgIHNvdmlldFN1cHBvcnQ6IDAsXG4gICAgZnJvbnRNb3JhbGU6IDAsXG4gICAgYnJlYWRTdXBwbHk6IDAsXG4gIH07XG4gIHByaXZhdGUgYWxsb2NhdGlvbjogQWxsb2NhdGlvblBsYW4gPSB7XG4gICAgdXJiYW5HcmFpbjogNCxcbiAgICBmcm9udFN1cHBseTogNCxcbiAgICByYWlsTWFpbnRlbmFuY2U6IDIsXG4gIH07XG4gIHByaXZhdGUgbGFuZFJlZm9ybTogTGFuZFJlZm9ybVBvbGljeSA9ICdncmFkdWFsJztcbiAgcHJpdmF0ZSBmdWVsU3RyaWtlVHVybnMgPSAwO1xuICBwcml2YXRlIG9mZmVuc2l2ZVN0cmFpbiA9IGZhbHNlO1xuICBwcml2YXRlIHJhaWxMaW5lczogUmFpbExpbmVTdGF0ZVtdID0gY3JlYXRlSW5pdGlhbFJhaWxMaW5lcygpO1xuICBwcml2YXRlIHNlbGVjdGVkQ2hvaWNlSWQ6IHN0cmluZyA9IFRFTEVHUkFNX0VWRU5UU1swXS5jaG9pY2VzWzBdLmlkO1xuICBwcml2YXRlIHNlbGVjdGVkTm9kZUlkOiBzdHJpbmcgfCBudWxsID0gJ3BhbGFjZSc7XG4gIHByaXZhdGUgbGFzdFJlcG9ydDogVHVyblJlcG9ydCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGVuZGluZzogRW5kaW5nSW5mbyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNjb3JlID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLnJlYmFsYW5jZUFsbG9jYXRpb24oKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldChzdGFydEltbWVkaWF0ZWx5ID0gZmFsc2UpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9IHN0YXJ0SW1tZWRpYXRlbHkgPyAncGxheWluZycgOiAndGl0bGUnO1xuICAgIHRoaXMudHVybiA9IDE7XG4gICAgdGhpcy5nYXVnZXMgPSB7XG4gICAgICBsZWdpdGltYWN5OiA1OCxcbiAgICAgIHNvdmlldFN1cHBvcnQ6IDUyLFxuICAgICAgZnJvbnRNb3JhbGU6IDU0LFxuICAgICAgYnJlYWRTdXBwbHk6IDQ4LFxuICAgIH07XG4gICAgdGhpcy5sYXN0RGVsdGFzID0ge1xuICAgICAgbGVnaXRpbWFjeTogMCxcbiAgICAgIHNvdmlldFN1cHBvcnQ6IDAsXG4gICAgICBmcm9udE1vcmFsZTogMCxcbiAgICAgIGJyZWFkU3VwcGx5OiAwLFxuICAgIH07XG4gICAgdGhpcy5sYW5kUmVmb3JtID0gJ2dyYWR1YWwnO1xuICAgIHRoaXMuZnVlbFN0cmlrZVR1cm5zID0gMDtcbiAgICB0aGlzLm9mZmVuc2l2ZVN0cmFpbiA9IGZhbHNlO1xuICAgIHRoaXMucmFpbExpbmVzID0gY3JlYXRlSW5pdGlhbFJhaWxMaW5lcygpO1xuICAgIHRoaXMuc2VsZWN0ZWRDaG9pY2VJZCA9IFRFTEVHUkFNX0VWRU5UU1swXS5jaG9pY2VzWzBdLmlkO1xuICAgIHRoaXMuc2VsZWN0ZWROb2RlSWQgPSAncGFsYWNlJztcbiAgICB0aGlzLmxhc3RSZXBvcnQgPSBudWxsO1xuICAgIHRoaXMuZW5kaW5nID0gbnVsbDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLmFsbG9jYXRpb24gPSB7XG4gICAgICB1cmJhbkdyYWluOiA0LFxuICAgICAgZnJvbnRTdXBwbHk6IDQsXG4gICAgICByYWlsTWFpbnRlbmFuY2U6IDIsXG4gICAgfTtcbiAgICB0aGlzLnJlYmFsYW5jZUFsbG9jYXRpb24oKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLnJlc2V0KHRydWUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0Q3VycmVudFRlbGVncmFtKCk6IFRlbGVncmFtRXZlbnQge1xuICAgIGNvbnN0IGlkeCA9IE1hdGgubWluKHRoaXMudHVybiAtIDEsIFRFTEVHUkFNX0VWRU5UUy5sZW5ndGggLSAxKTtcbiAgICByZXR1cm4gVEVMRUdSQU1fRVZFTlRTW2lkeF07XG4gIH1cblxuICBwdWJsaWMgZ2V0QXZlcmFnZVJhaWxJbnRlZ3JpdHkoKTogbnVtYmVyIHtcbiAgICBjb25zdCBzdW0gPSB0aGlzLnJhaWxMaW5lcy5yZWR1Y2UoKGFjYywgcikgPT4gYWNjICsgci5pbnRlZ3JpdHksIDApO1xuICAgIHJldHVybiBNYXRoLnJvdW5kKHN1bSAvIHRoaXMucmFpbExpbmVzLmxlbmd0aCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0TWF4UmFpbENhcGFjaXR5KCk6IG51bWJlciB7XG4gICAgY29uc3QgYXZnSW50ZWdyaXR5ID0gdGhpcy5nZXRBdmVyYWdlUmFpbEludGVncml0eSgpO1xuICAgIC8vIEJhc2UgY2FwYWNpdHkgNi4uMTIgc2NhbGVkIGJ5IGF2ZXJhZ2UgcmFpbCBpbnRlZ3JpdHlcbiAgICBjb25zdCBiYXNlID0gTWF0aC5tYXgoNiwgTWF0aC5taW4oMTIsIE1hdGgucm91bmQoNCArIChhdmdJbnRlZ3JpdHkgLyAxMDApICogOCkpKTtcbiAgICBpZiAodGhpcy5mdWVsU3RyaWtlVHVybnMgPiAwKSB7XG4gICAgICByZXR1cm4gTWF0aC5tYXgoNCwgTWF0aC5mbG9vcihiYXNlICogMC41KSk7XG4gICAgfVxuICAgIHJldHVybiBiYXNlO1xuICB9XG5cbiAgcHVibGljIGdldEdyYWluWWllbGRQY3QoKTogbnVtYmVyIHtcbiAgICBsZXQgeWllbGRQY3QgPSAxMDA7XG4gICAgaWYgKHRoaXMubGFuZFJlZm9ybSA9PT0gJ2RlbGF5JykgeWllbGRQY3QgLT0gMjI7XG4gICAgZWxzZSBpZiAodGhpcy5sYW5kUmVmb3JtID09PSAnYWNjZWxlcmF0ZScpIHlpZWxkUGN0ICs9IDI1O1xuICAgIC8vIEF1dHVtbiBjaGlsbCBpbiB0dXJucyAxMy0xNiBzbGlnaHRseSBsb3dlcnMgaGFydmVzdFxuICAgIGlmICh0aGlzLnR1cm4gPj0gMTMpIHlpZWxkUGN0IC09IDEwO1xuICAgIHJldHVybiB5aWVsZFBjdDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTaWVnZVByZXNzdXJlKCk6IG51bWJlciB7XG4gICAgY29uc3QgYnJlYWREZWZpY2l0ID0gTWF0aC5tYXgoMCwgNTUgLSB0aGlzLmdhdWdlcy5icmVhZFN1cHBseSk7XG4gICAgY29uc3QgbGVnaXREZWZpY2l0ID0gTWF0aC5tYXgoMCwgNTUgLSB0aGlzLmdhdWdlcy5sZWdpdGltYWN5KTtcbiAgICBjb25zdCBzb3ZpZXRSYWRpY2FsID0gTWF0aC5tYXgoMCwgNTAgLSB0aGlzLmdhdWdlcy5zb3ZpZXRTdXBwb3J0KSAqIDAuNjtcbiAgICByZXR1cm4gY2xhbXAoYnJlYWREZWZpY2l0ICogMC45ICsgbGVnaXREZWZpY2l0ICogMC45ICsgc292aWV0UmFkaWNhbCwgMCwgMTAwKTtcbiAgfVxuXG4gIHB1YmxpYyBpc01pbGl0aWFBbGVydCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5nYXVnZXMuYnJlYWRTdXBwbHkgPCA0MiB8fCB0aGlzLmdhdWdlcy5zb3ZpZXRTdXBwb3J0IDwgNDA7XG4gIH1cblxuICBwdWJsaWMgYWRqdXN0QWxsb2NhdGlvbihrZXk6IEFsbG9jYXRpb25LZXksIGRlbHRhOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IG1heENhcCA9IHRoaXMuZ2V0TWF4UmFpbENhcGFjaXR5KCk7XG4gICAgY29uc3QgdXNlZCA9XG4gICAgICB0aGlzLmFsbG9jYXRpb24udXJiYW5HcmFpbiArXG4gICAgICB0aGlzLmFsbG9jYXRpb24uZnJvbnRTdXBwbHkgK1xuICAgICAgdGhpcy5hbGxvY2F0aW9uLnJhaWxNYWludGVuYW5jZTtcbiAgICBjb25zdCBuZXh0VmFsID0gdGhpcy5hbGxvY2F0aW9uW2tleV0gKyBkZWx0YTtcbiAgICBpZiAobmV4dFZhbCA8IDApIHJldHVybiBmYWxzZTtcbiAgICBpZiAoZGVsdGEgPiAwICYmIHVzZWQgPj0gbWF4Q2FwKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5hbGxvY2F0aW9uW2tleV0gPSBuZXh0VmFsO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHNldExhbmRSZWZvcm0ocG9saWN5OiBMYW5kUmVmb3JtUG9saWN5KTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLmxhbmRSZWZvcm0gPSBwb2xpY3k7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0VGVsZWdyYW1DaG9pY2UoY2hvaWNlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3QgZXYgPSB0aGlzLmdldEN1cnJlbnRUZWxlZ3JhbSgpO1xuICAgIGlmIChldi5jaG9pY2VzLnNvbWUoKGMpID0+IGMuaWQgPT09IGNob2ljZUlkKSkge1xuICAgICAgdGhpcy5zZWxlY3RlZENob2ljZUlkID0gY2hvaWNlSWQ7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNlbGVjdE5vZGUobm9kZUlkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IG5vZGVJZDtcbiAgfVxuXG4gIHByaXZhdGUgcmViYWxhbmNlQWxsb2NhdGlvbigpOiB2b2lkIHtcbiAgICBjb25zdCBtYXhDYXAgPSB0aGlzLmdldE1heFJhaWxDYXBhY2l0eSgpO1xuICAgIGxldCB7IHVyYmFuR3JhaW4sIGZyb250U3VwcGx5LCByYWlsTWFpbnRlbmFuY2UgfSA9IHRoaXMuYWxsb2NhdGlvbjtcbiAgICBsZXQgdG90YWwgPSB1cmJhbkdyYWluICsgZnJvbnRTdXBwbHkgKyByYWlsTWFpbnRlbmFuY2U7XG5cbiAgICBpZiAodG90YWwgPiBtYXhDYXApIHtcbiAgICAgIGNvbnN0IHJhdGlvID0gbWF4Q2FwIC8gdG90YWw7XG4gICAgICB1cmJhbkdyYWluID0gTWF0aC5mbG9vcih1cmJhbkdyYWluICogcmF0aW8pO1xuICAgICAgZnJvbnRTdXBwbHkgPSBNYXRoLmZsb29yKGZyb250U3VwcGx5ICogcmF0aW8pO1xuICAgICAgcmFpbE1haW50ZW5hbmNlID0gTWF0aC5tYXgoMCwgbWF4Q2FwIC0gdXJiYW5HcmFpbiAtIGZyb250U3VwcGx5KTtcbiAgICB9IGVsc2UgaWYgKHRvdGFsIDwgbWF4Q2FwKSB7XG4gICAgICAvLyBBdXRvLWFzc2lnbiBzcGFyZSBjYXJzIHNlbnNpYmx5IHNvIHRoZSBwbGF5ZXIgZG9lc24ndCB3YXN0ZSBjYXBhY2l0eSBhY2NpZGVudGFsbHlcbiAgICAgIGxldCBzcGFyZSA9IG1heENhcCAtIHRvdGFsO1xuICAgICAgd2hpbGUgKHNwYXJlID4gMCkge1xuICAgICAgICBpZiAodGhpcy5nYXVnZXMuYnJlYWRTdXBwbHkgPD0gdGhpcy5nYXVnZXMuZnJvbnRNb3JhbGUpIHtcbiAgICAgICAgICB1cmJhbkdyYWluKys7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZnJvbnRTdXBwbHkrKztcbiAgICAgICAgfVxuICAgICAgICBzcGFyZS0tO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmFsbG9jYXRpb24gPSB7IHVyYmFuR3JhaW4sIGZyb250U3VwcGx5LCByYWlsTWFpbnRlbmFuY2UgfTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlGcm96ZW5MaW5lcygpOiB2b2lkIHtcbiAgICBjb25zdCBmcm96ZW5JZHMgPSBuZXcgU2V0KFsnbGluZV9ncmFpbl95YXJkcycsICdsaW5lX3lhcmRzX3Z5Ym9yZycsICdsaW5lX3lhcmRzX25hcnZhJ10pO1xuICAgIGZvciAoY29uc3QgbGluZSBvZiB0aGlzLnJhaWxMaW5lcykge1xuICAgICAgbGluZS5mcm96ZW4gPSB0aGlzLmZ1ZWxTdHJpa2VUdXJucyA+IDAgJiYgZnJvemVuSWRzLmhhcyhsaW5lLmlkKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZGlzcGF0Y2hUdXJuKCk6IFR1cm5SZXBvcnQgfCBudWxsIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIG51bGw7XG5cbiAgICBjb25zdCBwcmV2OiBHYXVnZXMgPSB7IC4uLnRoaXMuZ2F1Z2VzIH07XG4gICAgY29uc3QgZXYgPSB0aGlzLmdldEN1cnJlbnRUZWxlZ3JhbSgpO1xuICAgIGNvbnN0IGNob2ljZSA9IGV2LmNob2ljZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gdGhpcy5zZWxlY3RlZENob2ljZUlkKSA/PyBldi5jaG9pY2VzWzBdO1xuXG4gICAgbGV0IGRMZWdpdCA9IDA7XG4gICAgbGV0IGRTb3ZpZXQgPSAwO1xuICAgIGxldCBkRnJvbnQgPSAwO1xuICAgIGxldCBkQnJlYWQgPSAwO1xuICAgIGxldCByYWlsRGVsdGEgPSAwO1xuXG4gICAgLy8gMS4gTWlsaXRpYSBTZWl6dXJlIGNoZWNrIGF0IHRoZSBQZXRyb2dyYWQgUmFpbCBZYXJkc1xuICAgIGxldCBtaWxpdGlhU2VpemVkQ2FycyA9IDA7XG4gICAgY29uc3QgZWZmZWN0aXZlVXJiYW4gPSB0aGlzLmFsbG9jYXRpb24udXJiYW5HcmFpbjtcbiAgICBpZiAodGhpcy5pc01pbGl0aWFBbGVydCgpICYmIGVmZmVjdGl2ZVVyYmFuID49IDIpIHtcbiAgICAgIC8vIERldGVybWluaXN0aWMgY2FkZW5jZSBiYXNlZCBvbiB1bnJlc3Qgc2V2ZXJpdHkgKyB0dXJuIHBhcml0eVxuICAgICAgY29uc3QgdW5yZXN0U2NvcmUgPSAoNDUgLSBNYXRoLm1pbig0NSwgdGhpcy5nYXVnZXMuYnJlYWRTdXBwbHkpKSArICg0NSAtIE1hdGgubWluKDQ1LCB0aGlzLmdhdWdlcy5zb3ZpZXRTdXBwb3J0KSk7XG4gICAgICBpZiAodW5yZXN0U2NvcmUgPj0gMjQgfHwgKHVucmVzdFNjb3JlID49IDEyICYmIHRoaXMudHVybiAlIDIgPT09IDApKSB7XG4gICAgICAgIG1pbGl0aWFTZWl6ZWRDYXJzID0gdW5yZXN0U2NvcmUgPj0gMzQgJiYgZWZmZWN0aXZlVXJiYW4gPj0gMyA/IDIgOiAxO1xuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBkZWxpdmVyZWRVcmJhbkNhcnMgPSBNYXRoLm1heCgwLCBlZmZlY3RpdmVVcmJhbiAtIG1pbGl0aWFTZWl6ZWRDYXJzKTtcblxuICAgIC8vIDIuIFVyYmFuIEdyYWluIERlbGl2ZXJ5IGVmZmVjdCAoc2NhbGVkIGJ5IExhbmQgUmVmb3JtIHlpZWxkKVxuICAgIGNvbnN0IHlpZWxkTXVsdCA9IHRoaXMuZ2V0R3JhaW5ZaWVsZFBjdCgpIC8gMTAwO1xuICAgIC8vIFBldHJvZ3JhZCBjb25zdW1lcyB+NC4yIGVxdWl2YWxlbnQgZ3JhaW4gdW5pdHMgcGVyIGZvcnRuaWdodFxuICAgIGNvbnN0IHVyYmFuRm9vZE5ldCA9IGRlbGl2ZXJlZFVyYmFuQ2FycyAqIDMuMSAqIHlpZWxkTXVsdCAtIDExLjU7XG4gICAgZEJyZWFkICs9IHVyYmFuRm9vZE5ldDtcbiAgICBpZiAobWlsaXRpYVNlaXplZENhcnMgPiAwKSB7XG4gICAgICBkTGVnaXQgLT0gbWlsaXRpYVNlaXplZENhcnMgKiAzLjU7XG4gICAgICBkU292aWV0ICs9IG1pbGl0aWFTZWl6ZWRDYXJzICogMS41OyAvLyBNaWxpdGlhcyByZWRpc3RyaWJ1dGUgbG9jYWxseSBidXQgdW5kZXJtaW5lIGF1dGhvcml0eVxuICAgIH1cblxuICAgIC8vIDMuIEZyb250LUxpbmUgVHJvb3AgU3VwcGx5IGVmZmVjdFxuICAgIC8vIEZyb250IG5lZWRzIH4zLjUgY2FycyBub3JtYWxseSwgfjUuMCBkdXJpbmcgYWN0aXZlIG9mZmVuc2l2ZVxuICAgIGNvbnN0IGZyb250RGVtYW5kID0gdGhpcy5vZmZlbnNpdmVTdHJhaW4gPyAxNC41IDogMTAuNTtcbiAgICBjb25zdCBmcm9udE5ldCA9IHRoaXMuYWxsb2NhdGlvbi5mcm9udFN1cHBseSAqIDMuMSAtIGZyb250RGVtYW5kO1xuICAgIGRGcm9udCArPSBmcm9udE5ldDtcbiAgICBpZiAodGhpcy5vZmZlbnNpdmVTdHJhaW4pIHtcbiAgICAgIC8vIENvbnRpbnVpbmcgYW4gdW5wb3B1bGFyIG9mZmVuc2l2ZSBkcmFpbnMgUHJvdmlzaW9uYWwgR292J3QgbGVnaXRpbWFjeSAmIFNvdmlldCBwYXRpZW5jZVxuICAgICAgZExlZ2l0IC09IDQuNTtcbiAgICAgIGRTb3ZpZXQgLT0gMy41O1xuICAgIH1cblxuICAgIC8vIDQuIFJhaWwgTWFpbnRlbmFuY2UgJiBXZWFyXG4gICAgY29uc3QgbmF0dXJhbFdlYXIgPSB0aGlzLmZ1ZWxTdHJpa2VUdXJucyA+IDAgPyAtOSA6IC01O1xuICAgIHJhaWxEZWx0YSArPSBuYXR1cmFsV2VhciArIHRoaXMuYWxsb2NhdGlvbi5yYWlsTWFpbnRlbmFuY2UgKiA0LjI7XG5cbiAgICAvLyA1LiBMYW5kLVJlZm9ybSBUaW1lbGluZSBQb2xpY3kgZWZmZWN0c1xuICAgIGlmICh0aGlzLmxhbmRSZWZvcm0gPT09ICdkZWxheScpIHtcbiAgICAgIGRMZWdpdCArPSAyLjU7XG4gICAgICBkU292aWV0IC09IDQuNTtcbiAgICAgIGRCcmVhZCAtPSAyO1xuICAgIH0gZWxzZSBpZiAodGhpcy5sYW5kUmVmb3JtID09PSAnZ3JhZHVhbCcpIHtcbiAgICAgIGRMZWdpdCArPSAwLjU7XG4gICAgICBkU292aWV0IC09IDAuNTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubGFuZFJlZm9ybSA9PT0gJ2FjY2VsZXJhdGUnKSB7XG4gICAgICBkU292aWV0ICs9IDQuNTtcbiAgICAgIGRCcmVhZCArPSAzO1xuICAgICAgZExlZ2l0IC09IDMuNTtcbiAgICAgIGRGcm9udCAtPSAxLjU7XG4gICAgfVxuXG4gICAgLy8gNi4gQ3Jvc3Mtc3lzdGVtIGZlZWRiYWNrIChEdWFsIFBvd2VyICYgQnJlYWQgUXVldWUgUHJlc3N1cmUpXG4gICAgaWYgKHRoaXMuZ2F1Z2VzLmJyZWFkU3VwcGx5IDwgMzUpIHtcbiAgICAgIGRMZWdpdCAtPSA0LjU7XG4gICAgICBkU292aWV0IC09IDM7XG4gICAgfSBlbHNlIGlmICh0aGlzLmdhdWdlcy5icmVhZFN1cHBseSA+PSA2NSkge1xuICAgICAgZExlZ2l0ICs9IDI7XG4gICAgICBkU292aWV0ICs9IDI7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZ2F1Z2VzLmZyb250TW9yYWxlIDwgMzApIHtcbiAgICAgIGRMZWdpdCAtPSA0O1xuICAgIH1cblxuICAgIC8vIDcuIEFwcGx5IFRlbGVncmFtIENob2ljZSBlZmZlY3RzXG4gICAgZExlZ2l0ICs9IGNob2ljZS5kZWx0YXMubGVnaXRpbWFjeSA/PyAwO1xuICAgIGRTb3ZpZXQgKz0gY2hvaWNlLmRlbHRhcy5zb3ZpZXRTdXBwb3J0ID8/IDA7XG4gICAgZEZyb250ICs9IGNob2ljZS5kZWx0YXMuZnJvbnRNb3JhbGUgPz8gMDtcbiAgICBkQnJlYWQgKz0gY2hvaWNlLmRlbHRhcy5icmVhZFN1cHBseSA/PyAwO1xuICAgIHJhaWxEZWx0YSArPSBjaG9pY2UucmFpbEludGVncml0eURlbHRhID8/IDA7XG5cbiAgICBpZiAodHlwZW9mIGNob2ljZS5vZmZlbnNpdmVBY3RpdmUgPT09ICdib29sZWFuJykge1xuICAgICAgdGhpcy5vZmZlbnNpdmVTdHJhaW4gPSBjaG9pY2Uub2ZmZW5zaXZlQWN0aXZlO1xuICAgIH1cblxuICAgIC8vIEFwcGx5IGdhdWdlIHVwZGF0ZXNcbiAgICB0aGlzLmdhdWdlcy5sZWdpdGltYWN5ID0gY2xhbXAodGhpcy5nYXVnZXMubGVnaXRpbWFjeSArIGRMZWdpdCwgMCwgMTAwKTtcbiAgICB0aGlzLmdhdWdlcy5zb3ZpZXRTdXBwb3J0ID0gY2xhbXAodGhpcy5nYXVnZXMuc292aWV0U3VwcG9ydCArIGRTb3ZpZXQsIDAsIDEwMCk7XG4gICAgdGhpcy5nYXVnZXMuZnJvbnRNb3JhbGUgPSBjbGFtcCh0aGlzLmdhdWdlcy5mcm9udE1vcmFsZSArIGRGcm9udCwgMCwgMTAwKTtcbiAgICB0aGlzLmdhdWdlcy5icmVhZFN1cHBseSA9IGNsYW1wKHRoaXMuZ2F1Z2VzLmJyZWFkU3VwcGx5ICsgZEJyZWFkLCAwLCAxMDApO1xuXG4gICAgLy8gQXBwbHkgcmFpbCBpbnRlZ3JpdHkgdXBkYXRlc1xuICAgIGZvciAoY29uc3QgbGluZSBvZiB0aGlzLnJhaWxMaW5lcykge1xuICAgICAgY29uc3QgYm9udXMgPSBsaW5lLmZyb3plbiA/IC0yIDogMDtcbiAgICAgIGxpbmUuaW50ZWdyaXR5ID0gY2xhbXAobGluZS5pbnRlZ3JpdHkgKyByYWlsRGVsdGEgKyBib251cywgMjAsIDEwMCk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIEZ1ZWwgU3RyaWtlIHRpbWVyXG4gICAgbGV0IGZ1ZWxTdHJpa2VTdGFydGVkID0gZmFsc2U7XG4gICAgaWYgKHRoaXMuZnVlbFN0cmlrZVR1cm5zID4gMCkge1xuICAgICAgdGhpcy5mdWVsU3RyaWtlVHVybnMtLTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBuZXh0IHR1cm4ncyBhdXRvIGZ1ZWwgc3RyaWtlIG9yIGNob2ljZSB0cmlnZ2VyXG4gICAgaWYgKGNob2ljZS50cmlnZ2VyRnVlbFN0cmlrZSAmJiBjaG9pY2UudHJpZ2dlckZ1ZWxTdHJpa2UgPiAwKSB7XG4gICAgICB0aGlzLmZ1ZWxTdHJpa2VUdXJucyA9IE1hdGgubWF4KHRoaXMuZnVlbFN0cmlrZVR1cm5zLCBjaG9pY2UudHJpZ2dlckZ1ZWxTdHJpa2UpO1xuICAgICAgZnVlbFN0cmlrZVN0YXJ0ZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIHRoaXMubGFzdERlbHRhcyA9IHtcbiAgICAgIGxlZ2l0aW1hY3k6IHRoaXMuZ2F1Z2VzLmxlZ2l0aW1hY3kgLSBwcmV2LmxlZ2l0aW1hY3ksXG4gICAgICBzb3ZpZXRTdXBwb3J0OiB0aGlzLmdhdWdlcy5zb3ZpZXRTdXBwb3J0IC0gcHJldi5zb3ZpZXRTdXBwb3J0LFxuICAgICAgZnJvbnRNb3JhbGU6IHRoaXMuZ2F1Z2VzLmZyb250TW9yYWxlIC0gcHJldi5mcm9udE1vcmFsZSxcbiAgICAgIGJyZWFkU3VwcGx5OiB0aGlzLmdhdWdlcy5icmVhZFN1cHBseSAtIHByZXYuYnJlYWRTdXBwbHksXG4gICAgfTtcblxuICAgIC8vIFVwZGF0ZSBzY29yZSBiYXNlZCBvbiBzdGFiaWxpdHkga2VwdCBhY3Jvc3MgdGhlIGZvcnRuaWdodFxuICAgIGNvbnN0IHR1cm5TY29yZSA9IE1hdGgucm91bmQoXG4gICAgICAodGhpcy5nYXVnZXMubGVnaXRpbWFjeSArIHRoaXMuZ2F1Z2VzLnNvdmlldFN1cHBvcnQgKyB0aGlzLmdhdWdlcy5mcm9udE1vcmFsZSArIHRoaXMuZ2F1Z2VzLmJyZWFkU3VwcGx5KSAqIDAuOFxuICAgICk7XG4gICAgdGhpcy5zY29yZSArPSB0dXJuU2NvcmU7XG5cbiAgICAvLyBFdmFsdWF0ZSBjb2xsYXBzZSAvIGNsaW1heCBjb25kaXRpb25zXG4gICAgbGV0IHNpZWdlVHJpZ2dlcmVkID0gZmFsc2U7XG4gICAgY29uc3QgZW5kaW5nID0gdGhpcy5ldmFsdWF0ZUVuZGluZygpO1xuXG4gICAgaWYgKGVuZGluZykge1xuICAgICAgdGhpcy5lbmRpbmcgPSBlbmRpbmc7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICBzaWVnZVRyaWdnZXJlZCA9IGVuZGluZy5pZCA9PT0gJ29jdG9iZXJfc2llZ2UnO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBBZHZhbmNlIHR1cm5cbiAgICAgIHRoaXMudHVybisrO1xuICAgICAgY29uc3QgbmV4dEV2ID0gdGhpcy5nZXRDdXJyZW50VGVsZWdyYW0oKTtcbiAgICAgIHRoaXMuc2VsZWN0ZWRDaG9pY2VJZCA9IG5leHRFdi5jaG9pY2VzWzBdLmlkO1xuICAgICAgaWYgKG5leHRFdi5hdXRvRnVlbFN0cmlrZVR1cm5zICYmIG5leHRFdi5hdXRvRnVlbFN0cmlrZVR1cm5zID4gMCkge1xuICAgICAgICB0aGlzLmZ1ZWxTdHJpa2VUdXJucyA9IG5leHRFdi5hdXRvRnVlbFN0cmlrZVR1cm5zO1xuICAgICAgICBmdWVsU3RyaWtlU3RhcnRlZCA9IHRydWU7XG4gICAgICB9XG4gICAgICB0aGlzLmFwcGx5RnJvemVuTGluZXMoKTtcbiAgICAgIHRoaXMucmViYWxhbmNlQWxsb2NhdGlvbigpO1xuICAgIH1cblxuICAgIGNvbnN0IHBhcnRzOiBzdHJpbmdbXSA9IFtdO1xuICAgIGlmIChtaWxpdGlhU2VpemVkQ2FycyA+IDApIHtcbiAgICAgIHBhcnRzLnB1c2goYE1JTElUSUEgU0VJWkVEICR7bWlsaXRpYVNlaXplZENhcnN9IEdSQUlOIENBUiR7bWlsaXRpYVNlaXplZENhcnMgPiAxID8gJ1MnIDogJyd9IEFUIFJBSUwgWUFSRFMhYCk7XG4gICAgfVxuICAgIGlmIChmdWVsU3RyaWtlU3RhcnRlZCkge1xuICAgICAgcGFydHMucHVzaCgnQ09BTCBGVUVMIFNUUklLRTogSGFsZiB0aGUgcmFpbCBuZXR3b3JrIGZyb3plbiBmb3IgMyB0dXJucyEnKTtcbiAgICB9XG4gICAgaWYgKGVuZGluZykge1xuICAgICAgcGFydHMucHVzaChgT1VUQ09NRTogJHtlbmRpbmcudGl0bGV9YCk7XG4gICAgfSBlbHNlIGlmIChwYXJ0cy5sZW5ndGggPT09IDApIHtcbiAgICAgIHBhcnRzLnB1c2goXG4gICAgICAgIGBEaXNwYXRjaGVkICR7ZGVsaXZlcmVkVXJiYW5DYXJzfSBncmFpbiwgJHt0aGlzLmFsbG9jYXRpb24uZnJvbnRTdXBwbHl9IGZyb250LCAke3RoaXMuYWxsb2NhdGlvbi5yYWlsTWFpbnRlbmFuY2V9IG1haW50LiBjYXJzLmBcbiAgICAgICk7XG4gICAgfVxuXG4gICAgY29uc3QgcmVwb3J0OiBUdXJuUmVwb3J0ID0ge1xuICAgICAgdHVybjogZXYudHVybixcbiAgICAgIGRhdGVMYWJlbDogZXYuZGF0ZUxhYmVsLFxuICAgICAgZGVsdGFzOiB7IC4uLnRoaXMubGFzdERlbHRhcyB9LFxuICAgICAgbWlsaXRpYVNlaXplZENhcnMsXG4gICAgICBmdWVsU3RyaWtlQWN0aXZlOiB0aGlzLmZ1ZWxTdHJpa2VUdXJucyA+IDAsXG4gICAgICBmdWVsU3RyaWtlU3RhcnRlZCxcbiAgICAgIHNpZWdlVHJpZ2dlcmVkLFxuICAgICAgc3VtbWFyeTogcGFydHMuam9pbignICcpLFxuICAgIH07XG4gICAgdGhpcy5sYXN0UmVwb3J0ID0gcmVwb3J0O1xuICAgIHJldHVybiByZXBvcnQ7XG4gIH1cblxuICBwcml2YXRlIGV2YWx1YXRlRW5kaW5nKCk6IEVuZGluZ0luZm8gfCBudWxsIHtcbiAgICBjb25zdCB7IGxlZ2l0aW1hY3ksIHNvdmlldFN1cHBvcnQsIGZyb250TW9yYWxlLCBicmVhZFN1cHBseSB9ID0gdGhpcy5nYXVnZXM7XG5cbiAgICAvLyBJbW1lZGlhdGUgV2ludGVyIFBhbGFjZSBTaWVnZSBpZiBicmVhZCAmIGxlZ2l0aW1hY3kgY3JpdGljYWxseSBjb2xsYXBzZVxuICAgIGlmIChicmVhZFN1cHBseSA8PSAxMCAmJiBsZWdpdGltYWN5IDw9IDIyKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBpZDogJ29jdG9iZXJfc2llZ2UnLFxuICAgICAgICBraWNrZXI6IGAke3RoaXMuZ2V0Q3VycmVudFRlbGVncmFtKCkuZGF0ZUxhYmVsfSBcdTAwQjcgV0lOVEVSIFBBTEFDRSBTSUVHRWAsXG4gICAgICAgIHRpdGxlOiAnV0lOVEVSIFBBTEFDRSBTSUVHRScsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdDcmltc29uIGJyZWFkIGxpbmVzIGNob2tlZCBWeWJvcmcgYW5kIE5hcnZhIHdoaWxlIER1YWwgUG93ZXIgc2hhdHRlcmVkLiBBcm1lZCBSZWQgR3VhcmRzIHNlaXplZCB0aGUgcmFpbCB5YXJkcywgYnJpZGdlcywgYW5kIFdpbnRlciBQYWxhY2VcdTIwMTR1c2hlcmluZyBpbiB0aGUgcmV2b2x1dGlvbmFyeSBzZWl6dXJlIG9mIHBvd2VyLicsXG4gICAgICAgIHZpY3Rvcnk6IGZhbHNlLFxuICAgICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgaWYgKGxlZ2l0aW1hY3kgPD0gMCkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgaWQ6ICdwcm92aXNpb25hbF9jb2xsYXBzZScsXG4gICAgICAgIGtpY2tlcjogYCR7dGhpcy5nZXRDdXJyZW50VGVsZWdyYW0oKS5kYXRlTGFiZWx9IFx1MDBCNyBSRUdJTUUgQ09MTEFQU0VgLFxuICAgICAgICB0aXRsZTogJ1BST1ZJU0lPTkFMIEdPVlx1MjAxOVQgQ09MTEFQU0UnLFxuICAgICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgICAnU3RyaXBwZWQgb2YgbGVnaXRpbWFjeSBieSB3YXIgZXhoYXVzdGlvbiwgcmFpbCBwYXJhbHlzaXMsIGFuZCBEdWFsIFBvd2VyIGRlYWRsb2NrLCB0aGUgUHJvdmlzaW9uYWwgR292ZXJubWVudCBkaXNzb2x2ZWQgYmVmb3JlIE9jdG9iZXIgYXJyaXZlZC4nLFxuICAgICAgICB2aWN0b3J5OiBmYWxzZSxcbiAgICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGlmIChmcm9udE1vcmFsZSA8PSAwKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBpZDogJ2Zyb250X211dGlueScsXG4gICAgICAgIGtpY2tlcjogYCR7dGhpcy5nZXRDdXJyZW50VGVsZWdyYW0oKS5kYXRlTGFiZWx9IFx1MDBCNyBFQVNURVJOIEZST05UIE1VVElOWWAsXG4gICAgICAgIHRpdGxlOiAnRUFTVEVSTiBGUk9OVCBDT0xMQVBTRScsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdTdGFydmVkIG9mIHJhdGlvbnMgYW5kIHJvbGxpbmcgc3RvY2ssIGVudGlyZSBkaXZpc2lvbnMgYWJhbmRvbmVkIHRoZSB0cmVuY2hlcyBhbmQgY29tbWFuZGVlcmVkIGxvY29tb3RpdmVzIGJhY2sgdG93YXJkIFBldHJvZ3JhZCwgZW5kaW5nIHRoZSB3YXIgZWZmb3J0IGluIGNoYW9zLicsXG4gICAgICAgIHZpY3Rvcnk6IGZhbHNlLFxuICAgICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgaWYgKGJyZWFkU3VwcGx5IDw9IDApIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGlkOiAnb2N0b2Jlcl9zaWVnZScsXG4gICAgICAgIGtpY2tlcjogYCR7dGhpcy5nZXRDdXJyZW50VGVsZWdyYW0oKS5kYXRlTGFiZWx9IFx1MDBCNyBGQU1JTkUgVVBSSVNJTkdgLFxuICAgICAgICB0aXRsZTogJ1dJTlRFUiBQQUxBQ0UgU0lFR0UnLFxuICAgICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgICAnUGV0cm9ncmFkIGJha2VyaWVzIHJhbiBjb21wbGV0ZWx5IGRyeS4gV2l0aCBicmVhZCBxdWV1ZXMgdHVybmluZyBjcmltc29uIGFjcm9zcyBldmVyeSBkaXN0cmljdCwgZmFjdG9yeSBtaWxpdGlhcyBzdG9ybWVkIHRoZSBSYWlsIFlhcmRzIGFuZCBXaW50ZXIgUGFsYWNlLicsXG4gICAgICAgIHZpY3Rvcnk6IGZhbHNlLFxuICAgICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgLy8gUmVhY2hlZCBlbmQgb2YgVHVybiAxNiAoTGF0ZSBPY3QgMTkxNylcbiAgICBpZiAodGhpcy50dXJuID49IE1BWF9UVVJOUykge1xuICAgICAgY29uc3Qgc3Vydml2ZWQgPSBsZWdpdGltYWN5ID49IDMwICYmIGJyZWFkU3VwcGx5ID49IDMwICYmIGZyb250TW9yYWxlID49IDI1O1xuICAgICAgaWYgKHN1cnZpdmVkKSB7XG4gICAgICAgIGNvbnN0IGZpbmFsQm9udXMgPSAobGVnaXRpbWFjeSArIHNvdmlldFN1cHBvcnQgKyBmcm9udE1vcmFsZSArIGJyZWFkU3VwcGx5KSAqIDEwO1xuICAgICAgICB0aGlzLnNjb3JlICs9IGZpbmFsQm9udXM7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgaWQ6ICdjb25zdGl0dWVudF92aWN0b3J5JyxcbiAgICAgICAgICBraWNrZXI6ICdMQVRFIE9DVCAxOTE3IFx1MDBCNyBISVNUT1JJQ0FMIFNVUlZJVkFMJyxcbiAgICAgICAgICB0aXRsZTogJ0NPTlNUSVRVRU5UIEFTU0VNQkxZIFJFQUNIRUQnLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICAgJ0FnYWluc3QgY29hbCBzdHJpa2VzLCBmcm96ZW4gc3dpdGNoZXMsIGFuZCB3YXIgc3RyYWluLCB5b3VyIHJhaWwgZGlzcGF0Y2hlcyBrZXB0IFBldHJvZ3JhZCBmZWQgYW5kIER1YWwgUG93ZXIgaW50YWN0IHRocm91Z2ggT2N0b2Jlclx1MjAxNHJlYWNoaW5nIHRoZSBDb25zdGl0dWVudCBBc3NlbWJseS4nLFxuICAgICAgICAgIHZpY3Rvcnk6IHRydWUsXG4gICAgICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgICByZXR1cm4ge1xuICAgICAgICBpZDogJ29jdG9iZXJfc2llZ2UnLFxuICAgICAgICBraWNrZXI6ICdMQVRFIE9DVCAxOTE3IFx1MDBCNyBPQ1RPQkVSIFJFVk9MVVRJT04nLFxuICAgICAgICB0aXRsZTogJ09DVE9CRVIgU0VJWlVSRSBPRiBQT1dFUicsXG4gICAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAgICdCeSBsYXRlIE9jdG9iZXIsIER1YWwgUG93ZXIgY291bGQgbm8gbG9uZ2VyIGhvbGQuIFJlZCBHdWFyZHMgb2NjdXBpZWQgdGhlIFJhaWwgWWFyZHMgYW5kIHN0b3JtZWQgdGhlIFdpbnRlciBQYWxhY2UgYXMgUGV0cm9ncmFkXHUyMDE5cyB3b3JrZXJzIGFuZCBzb2xkaWVycyBwcm9jbGFpbWVkIFNvdmlldCBwb3dlci4nLFxuICAgICAgICB2aWN0b3J5OiBmYWxzZSxcbiAgICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICB9O1xuICAgIH1cblxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBldiA9IHRoaXMuZ2V0Q3VycmVudFRlbGVncmFtKCk7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICB0dXJuOiB0aGlzLnR1cm4sXG4gICAgICBtYXhUdXJuczogTUFYX1RVUk5TLFxuICAgICAgZGF0ZUxhYmVsOiBldi5kYXRlTGFiZWwsXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGxpdmVzOiB0aGlzLmdhdWdlcy5sZWdpdGltYWN5ID4gMCAmJiB0aGlzLmdhdWdlcy5mcm9udE1vcmFsZSA+IDAgJiYgdGhpcy5nYXVnZXMuYnJlYWRTdXBwbHkgPiAwID8gMSA6IDAsXG4gICAgICBnYXVnZXM6IHsgLi4udGhpcy5nYXVnZXMgfSxcbiAgICAgIGxhc3REZWx0YXM6IHsgLi4udGhpcy5sYXN0RGVsdGFzIH0sXG4gICAgICBhbGxvY2F0aW9uOiB7IC4uLnRoaXMuYWxsb2NhdGlvbiB9LFxuICAgICAgbWF4UmFpbENhcGFjaXR5OiB0aGlzLmdldE1heFJhaWxDYXBhY2l0eSgpLFxuICAgICAgZ3JhaW5ZaWVsZFBjdDogdGhpcy5nZXRHcmFpbllpZWxkUGN0KCksXG4gICAgICBsYW5kUmVmb3JtOiB0aGlzLmxhbmRSZWZvcm0sXG4gICAgICBmdWVsU3RyaWtlVHVybnM6IHRoaXMuZnVlbFN0cmlrZVR1cm5zLFxuICAgICAgbWlsaXRpYUFsZXJ0OiB0aGlzLmlzTWlsaXRpYUFsZXJ0KCksXG4gICAgICBzaWVnZVByZXNzdXJlOiB0aGlzLmdldFNpZWdlUHJlc3N1cmUoKSxcbiAgICAgIG9mZmVuc2l2ZVN0cmFpbjogdGhpcy5vZmZlbnNpdmVTdHJhaW4sXG4gICAgICByYWlsTGluZXM6IHRoaXMucmFpbExpbmVzLm1hcCgocikgPT4gKHsgLi4uciB9KSksXG4gICAgICBjdXJyZW50VGVsZWdyYW06IGV2LFxuICAgICAgc2VsZWN0ZWRDaG9pY2VJZDogdGhpcy5zZWxlY3RlZENob2ljZUlkLFxuICAgICAgc2VsZWN0ZWROb2RlSWQ6IHRoaXMuc2VsZWN0ZWROb2RlSWQsXG4gICAgICBsYXN0UmVwb3J0OiB0aGlzLmxhc3RSZXBvcnQgPyB7IC4uLnRoaXMubGFzdFJlcG9ydCB9IDogbnVsbCxcbiAgICAgIGVuZGluZzogdGhpcy5lbmRpbmcgPyB7IC4uLnRoaXMuZW5kaW5nIH0gOiBudWxsLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHJvbGU6ICcxOTE3IFJhaWwgJiBTdXBwbHkgQW5hbHlzdCcsXG4gICAgICAgIHNlbGVjdGVkTm9kZUlkOiB0aGlzLnNlbGVjdGVkTm9kZUlkLFxuICAgICAgICB0dXJuOiB0aGlzLnR1cm4sXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgTUFQX05PREVTIH0gZnJvbSAnLi9kYXRhL2V2ZW50cyc7XG5pbXBvcnQgdHlwZSB7XG4gIEFsbG9jYXRpb25LZXksXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBMYW5kUmVmb3JtUG9saWN5LFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBVSUV2ZW50cyB7XG4gIHN0YXJ0OiAoKSA9PiB2b2lkO1xuICByZXN0YXJ0OiAoKSA9PiB2b2lkO1xuICBhbGxvY0NoYW5nZTogKGtleTogQWxsb2NhdGlvbktleSwgZGVsdGE6IG51bWJlcikgPT4gdm9pZDtcbiAgcG9saWN5Q2hhbmdlOiAocG9saWN5OiBMYW5kUmVmb3JtUG9saWN5KSA9PiB2b2lkO1xuICBjaG9pY2VTZWxlY3Q6IChjaG9pY2VJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBkaXNwYXRjaDogKCkgPT4gdm9pZDtcbiAgdG9nZ2xlTXV0ZTogKCkgPT4gdm9pZDtcbn1cblxuY29uc3QgUE9MSUNZX0RFU0NSSVBUSU9OUzogUmVjb3JkPExhbmRSZWZvcm1Qb2xpY3ksIHN0cmluZz4gPSB7XG4gIGRlbGF5OiAnRGVsYXkgUmVmb3JtOiArTGVnaXRpbWFjeSwgYnV0IC0yMiUgZ3JhaW4geWllbGQgYW5kIHN0cm9uZyBTb3ZpZXQgYmFja2xhc2guJyxcbiAgZ3JhZHVhbDogJ0dyYWR1YWwgQ29tbWlzc2lvbjogMTAwJSBiYXNlbGluZSBncmFpbiB5aWVsZCB3aXRoIHN0ZWFkeSBEdWFsIFBvd2VyIGJhbGFuY2UuJyxcbiAgYWNjZWxlcmF0ZTogJ0FjY2VsZXJhdGUgUmVmb3JtOiArMjUlIHBlYXNhbnQgZ3JhaW4gJiArU292aWV0IHN1cHBvcnQsIGJ1dCBzdHJhaW5zIEdvdlx1MjAxOXQgY29hbGl0aW9uLicsXG59O1xuXG5leHBvcnQgY2xhc3MgVUlDb250cm9sbGVyIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFVJRXZlbnRzPiB7XG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgaGVscE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1vdmVybGF5JykhO1xuICBwcml2YXRlIGVuZGluZ092ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kaW5nLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgaHVkVG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKSE7XG4gIHByaXZhdGUgaHVkQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm9keScpITtcblxuICBwcml2YXRlIGh1ZFR1cm4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXR1cm4nKSE7XG4gIHByaXZhdGUgaHVkRGF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF0ZScpITtcbiAgcHJpdmF0ZSBwaWxsRnVlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaWxsLWZ1ZWwnKSE7XG4gIHByaXZhdGUgcGlsbFNpZWdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BpbGwtc2llZ2UnKSE7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkhlbHAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5IZWxwQ2xvc2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAtY2xvc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGNyaXNpc1N0YWNrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NyaXNpcy1iYW5uZXItc3RhY2snKSE7XG4gIHByaXZhdGUgc3RhdHVzVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0dXMtdGV4dCcpITtcblxuICBwcml2YXRlIHJhaWxDYXBCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyYWlsLWNhcC1iYWRnZScpITtcbiAgcHJpdmF0ZSBncmFpbllpZWxkQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ3JhaW4teWllbGQtYmFkZ2UnKSE7XG4gIHByaXZhdGUgcG9saWN5RGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb2xpY3ktZGVzYycpITtcblxuICBwcml2YXRlIHRlbGVncmFtQ29kZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZWxlZ3JhbS1jb2RlJykhO1xuICBwcml2YXRlIHRlbGVncmFtT3JpZ2luID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RlbGVncmFtLW9yaWdpbicpITtcbiAgcHJpdmF0ZSB0ZWxlZ3JhbVVyZ2VuY3kgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGVsZWdyYW0tdXJnZW5jeScpITtcbiAgcHJpdmF0ZSB0ZWxlZ3JhbVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RlbGVncmFtLXRpdGxlJykhO1xuICBwcml2YXRlIHRlbGVncmFtQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZWxlZ3JhbS1ib2R5JykhO1xuICBwcml2YXRlIHRlbGVncmFtQ2hvaWNlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZWxlZ3JhbS1jaG9pY2VzJykhO1xuXG4gIHByaXZhdGUgYnRuRGlzcGF0Y2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRpc3BhdGNoJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmVzdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZW5kaW5nS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZGluZy1raWNrZXInKSE7XG4gIHByaXZhdGUgZW5kaW5nVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kaW5nLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZGluZ0Rlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kaW5nLWRlc2MnKSE7XG4gIHByaXZhdGUgZW5kaW5nU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kaW5nLXN0YXRzJykhO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZW1pdCgnc3RhcnQnKSk7XG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5lbWl0KCdyZXN0YXJ0JykpO1xuICAgIHRoaXMuYnRuRGlzcGF0Y2guYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVtaXQoJ2Rpc3BhdGNoJykpO1xuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZW1pdCgndG9nZ2xlTXV0ZScpKTtcblxuICAgIHRoaXMuYnRuSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5IZWxwQ2xvc2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmhlbHBPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgLy8gUmFpbCBhbGxvY2F0aW9uICsvLSBzdGVwcGVyc1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuc3RlcC1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3Qga2V5ID0gYnRuLmRhdGFzZXQuYWxsb2MgYXMgQWxsb2NhdGlvbktleTtcbiAgICAgICAgY29uc3QgZGlyID0gTnVtYmVyKGJ0bi5kYXRhc2V0LmRpcik7XG4gICAgICAgIGlmIChrZXkgJiYgKGRpciA9PT0gMSB8fCBkaXIgPT09IC0xKSkge1xuICAgICAgICAgIHRoaXMuZW1pdCgnYWxsb2NDaGFuZ2UnLCBrZXksIGRpcik7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gTGFuZCByZWZvcm0gMy13YXkgbGV2ZXJcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnBvbGljeS1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgcG9saWN5ID0gYnRuLmRhdGFzZXQucG9saWN5IGFzIExhbmRSZWZvcm1Qb2xpY3k7XG4gICAgICAgIGlmIChwb2xpY3kpIHtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3BvbGljeUNoYW5nZScsIHBvbGljeSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gTW9iaWxlIE9yZGVycyAvIFRlbGVncmFtIHRhYiBzd2l0Y2hlclxuICAgIGNvbnN0IGNvbW1hbmRQYW5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb21tYW5kLXBhbmVsJyk7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5tb2JpbGUtdGFiLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB0YWIgPSBidG4uZGF0YXNldC50YWJCdG47XG4gICAgICAgIGlmICghdGFiIHx8ICFjb21tYW5kUGFuZWwpIHJldHVybjtcbiAgICAgICAgY29tbWFuZFBhbmVsLnNldEF0dHJpYnV0ZSgnZGF0YS10YWInLCB0YWIpO1xuICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLm1vYmlsZS10YWItYnRuJykuZm9yRWFjaCgoYikgPT4ge1xuICAgICAgICAgIGIuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYiA9PT0gYnRuKTtcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRNdXRlZEljb24obXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIC8vIFNjcmVlbiB2aXNpYmlsaXR5XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc3RhdGUuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScpO1xuICAgIHRoaXMuaHVkQm9keS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScpO1xuICAgIHRoaXMuZW5kaW5nT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdGF0ZS5zY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuXG4gICAgLy8gRGF0ZSAmIFR1cm5cbiAgICB0aGlzLmh1ZFR1cm4udGV4dENvbnRlbnQgPSBgVFVSTiAke3N0YXRlLnR1cm59IC8gJHtzdGF0ZS5tYXhUdXJuc31gO1xuICAgIHRoaXMuaHVkRGF0ZS50ZXh0Q29udGVudCA9IHN0YXRlLmRhdGVMYWJlbDtcblxuICAgIC8vIDQgQ29uc3RydWN0aXZpc3QgR2F1Z2VzXG4gICAgdGhpcy51cGRhdGVHYXVnZSgnbGVnaXRpbWFjeScsIHN0YXRlLmdhdWdlcy5sZWdpdGltYWN5LCBzdGF0ZS5sYXN0RGVsdGFzLmxlZ2l0aW1hY3ksICcjRjVGMEU2Jyk7XG4gICAgdGhpcy51cGRhdGVHYXVnZSgnc292aWV0Jywgc3RhdGUuZ2F1Z2VzLnNvdmlldFN1cHBvcnQsIHN0YXRlLmxhc3REZWx0YXMuc292aWV0U3VwcG9ydCwgJyNDODFEMjUnKTtcbiAgICB0aGlzLnVwZGF0ZUdhdWdlKCdmcm9udCcsIHN0YXRlLmdhdWdlcy5mcm9udE1vcmFsZSwgc3RhdGUubGFzdERlbHRhcy5mcm9udE1vcmFsZSwgJyM4RkE2QjUnKTtcbiAgICB0aGlzLnVwZGF0ZUdhdWdlKCdicmVhZCcsIHN0YXRlLmdhdWdlcy5icmVhZFN1cHBseSwgc3RhdGUubGFzdERlbHRhcy5icmVhZFN1cHBseSwgJyNDOThBMkMnKTtcblxuICAgIC8vIENyaXNpcyBQaWxscyBpbiBUb3AgSFVEXG4gICAgdGhpcy5waWxsRnVlbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdGF0ZS5mdWVsU3RyaWtlVHVybnMgPD0gMCk7XG4gICAgaWYgKHN0YXRlLmZ1ZWxTdHJpa2VUdXJucyA+IDApIHtcbiAgICAgIHRoaXMucGlsbEZ1ZWwudGV4dENvbnRlbnQgPSBgRlVFTCBTVFJJS0UgJHtzdGF0ZS5mdWVsU3RyaWtlVHVybnN9VGA7XG4gICAgfVxuICAgIHRoaXMucGlsbFNpZWdlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0YXRlLnNpZWdlUHJlc3N1cmUgPCA1NSk7XG5cbiAgICAvLyBNYXAtc2lkZSBDcmlzaXMgQ2hpcHNcbiAgICBjb25zdCBjaGlwczogc3RyaW5nW10gPSBbXTtcbiAgICBpZiAoc3RhdGUuZnVlbFN0cmlrZVR1cm5zID4gMCkge1xuICAgICAgY2hpcHMucHVzaChcbiAgICAgICAgYDxkaXYgY2xhc3M9XCJtYXAtYWxlcnQtY2hpcCBmcm9zdFwiPjxzdHJvbmc+RlVFTCBTVFJJS0UgKCR7c3RhdGUuZnVlbFN0cmlrZVR1cm5zfVQpPC9zdHJvbmc+Q29hbCBzaG9ydGFnZSBmcmVlemVzIGhhbGYgdGhlIHJhaWwgbmV0d29yayE8L2Rpdj5gXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAoc3RhdGUubWlsaXRpYUFsZXJ0KSB7XG4gICAgICBjaGlwcy5wdXNoKFxuICAgICAgICBgPGRpdiBjbGFzcz1cIm1hcC1hbGVydC1jaGlwXCI+PHN0cm9uZz5NSUxJVElBIEFMRVJUPC9zdHJvbmc+VW5yZXN0IGhpZ2ggXHUyMDE0IG1pbGl0aWFzIG1heSBzZWl6ZSBncmFpbiBjYXJzIGF0IFJhaWwgWWFyZHMuPC9kaXY+YFxuICAgICAgKTtcbiAgICB9XG4gICAgaWYgKHN0YXRlLm9mZmVuc2l2ZVN0cmFpbikge1xuICAgICAgY2hpcHMucHVzaChcbiAgICAgICAgYDxkaXYgY2xhc3M9XCJtYXAtYWxlcnQtY2hpcFwiPjxzdHJvbmc+V1dJIE9GRkVOU0lWRTwvc3Ryb25nPkhlYXZ5IGZyb250IGRlbWFuZCBkcmFpbmluZyBQcm92aXNpb25hbCBHb3ZcdTIwMTl0IGxlZ2l0aW1hY3kuPC9kaXY+YFxuICAgICAgKTtcbiAgICB9XG4gICAgdGhpcy5jcmlzaXNTdGFjay5pbm5lckhUTUwgPSBjaGlwcy5qb2luKCcnKTtcblxuICAgIC8vIEJvdHRvbSBTdGF0dXMgLyBJbnNwZWN0b3IgQmFyXG4gICAgaWYgKHN0YXRlLmxhc3RSZXBvcnQgJiYgc3RhdGUudHVybiA+IDEpIHtcbiAgICAgIHRoaXMuc3RhdHVzVGV4dC50ZXh0Q29udGVudCA9IHN0YXRlLmxhc3RSZXBvcnQuc3VtbWFyeTtcbiAgICB9IGVsc2UgaWYgKHN0YXRlLnR1cm4gPT09IDEgJiYgIXN0YXRlLmxhc3RSZXBvcnQpIHtcbiAgICAgIHRoaXMuc3RhdHVzVGV4dC50ZXh0Q29udGVudCA9XG4gICAgICAgICdBbGxvY2F0ZSByYWlsIGNhcnMsIHNldCBMYW5kIFJlZm9ybSwgYW5zd2VyIHRoZSBUZWxlZ3JhbSwgdGhlbiBjbGljayBESVNQQVRDSCBUUkFJTlMuJztcbiAgICB9XG5cbiAgICAvLyBSYWlsIEFsbG9jYXRpb24gc2VjdGlvblxuICAgIGNvbnN0IHVzZWQgPVxuICAgICAgc3RhdGUuYWxsb2NhdGlvbi51cmJhbkdyYWluICtcbiAgICAgIHN0YXRlLmFsbG9jYXRpb24uZnJvbnRTdXBwbHkgK1xuICAgICAgc3RhdGUuYWxsb2NhdGlvbi5yYWlsTWFpbnRlbmFuY2U7XG4gICAgdGhpcy5yYWlsQ2FwQmFkZ2UudGV4dENvbnRlbnQgPSBgQ0FSUzogJHt1c2VkfSAvICR7c3RhdGUubWF4UmFpbENhcGFjaXR5fWA7XG4gICAgdGhpcy5yYWlsQ2FwQmFkZ2UuY2xhc3NMaXN0LnRvZ2dsZSgnd2FybicsIHN0YXRlLmZ1ZWxTdHJpa2VUdXJucyA+IDApO1xuXG4gICAgdGhpcy5yZW5kZXJTdGVwcGVyKCd1cmJhbkdyYWluJywgc3RhdGUuYWxsb2NhdGlvbi51cmJhbkdyYWluLCBzdGF0ZS5tYXhSYWlsQ2FwYWNpdHksIHVzZWQsICdncmFpbicpO1xuICAgIHRoaXMucmVuZGVyU3RlcHBlcignZnJvbnRTdXBwbHknLCBzdGF0ZS5hbGxvY2F0aW9uLmZyb250U3VwcGx5LCBzdGF0ZS5tYXhSYWlsQ2FwYWNpdHksIHVzZWQsICdmcm9udCcpO1xuICAgIHRoaXMucmVuZGVyU3RlcHBlcigncmFpbE1haW50ZW5hbmNlJywgc3RhdGUuYWxsb2NhdGlvbi5yYWlsTWFpbnRlbmFuY2UsIHN0YXRlLm1heFJhaWxDYXBhY2l0eSwgdXNlZCwgJ3JhaWwnKTtcblxuICAgIC8vIExhbmQgUmVmb3JtIFRpbWVsaW5lXG4gICAgdGhpcy5ncmFpbllpZWxkQmFkZ2UudGV4dENvbnRlbnQgPSBgWUlFTEQ6ICR7c3RhdGUuZ3JhaW5ZaWVsZFBjdH0lYDtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnBvbGljeS1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBidG4uZGF0YXNldC5wb2xpY3kgPT09IHN0YXRlLmxhbmRSZWZvcm0pO1xuICAgIH0pO1xuICAgIHRoaXMucG9saWN5RGVzYy50ZXh0Q29udGVudCA9IFBPTElDWV9ERVNDUklQVElPTlNbc3RhdGUubGFuZFJlZm9ybV07XG5cbiAgICAvLyBUZWxlZ3JhbSBXaXJlXG4gICAgY29uc3QgZXYgPSBzdGF0ZS5jdXJyZW50VGVsZWdyYW07XG4gICAgdGhpcy50ZWxlZ3JhbUNvZGUudGV4dENvbnRlbnQgPSBldi5jb2RlO1xuICAgIHRoaXMudGVsZWdyYW1PcmlnaW4udGV4dENvbnRlbnQgPSBldi5vcmlnaW47XG4gICAgdGhpcy50ZWxlZ3JhbVVyZ2VuY3kudGV4dENvbnRlbnQgPSBldi51cmdlbmN5O1xuICAgIHRoaXMudGVsZWdyYW1UaXRsZS50ZXh0Q29udGVudCA9IGV2LnRpdGxlO1xuICAgIHRoaXMudGVsZWdyYW1Cb2R5LnRleHRDb250ZW50ID0gZXYuYm9keTtcblxuICAgIHRoaXMudGVsZWdyYW1DaG9pY2VzLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgY2hvaWNlIG9mIGV2LmNob2ljZXMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdjaG9pY2UtYnRuJyArIChjaG9pY2UuaWQgPT09IHN0YXRlLnNlbGVjdGVkQ2hvaWNlSWQgPyAnIHNlbGVjdGVkJyA6ICcnKTtcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJjaG9pY2UtaGVhZFwiPiR7Y2hvaWNlLmxhYmVsfTwvc3Bhbj48c3BhbiBjbGFzcz1cImNob2ljZS1lZmZlY3RcIj4ke2Nob2ljZS5lZmZlY3RTdW1tYXJ5fTwvc3Bhbj5gO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5lbWl0KCdjaG9pY2VTZWxlY3QnLCBjaG9pY2UuaWQpKTtcbiAgICAgIHRoaXMudGVsZWdyYW1DaG9pY2VzLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuXG4gICAgLy8gRGlzcGF0Y2ggYnV0dG9uIGxhYmVsXG4gICAgdGhpcy5idG5EaXNwYXRjaC50ZXh0Q29udGVudCA9XG4gICAgICBzdGF0ZS50dXJuID49IHN0YXRlLm1heFR1cm5zID8gJ0ZJTkFMIERJU1BBVENIIFx1MjVCNicgOiAnRElTUEFUQ0ggVFJBSU5TIFx1MjVCNic7XG4gICAgdGhpcy5idG5EaXNwYXRjaC5kaXNhYmxlZCA9IHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnO1xuXG4gICAgLy8gRW5kaW5nIE1vZGFsXG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyAmJiBzdGF0ZS5lbmRpbmcpIHtcbiAgICAgIHRoaXMuZW5kaW5nS2lja2VyLnRleHRDb250ZW50ID0gc3RhdGUuZW5kaW5nLmtpY2tlcjtcbiAgICAgIHRoaXMuZW5kaW5nVGl0bGUudGV4dENvbnRlbnQgPSBzdGF0ZS5lbmRpbmcudGl0bGU7XG4gICAgICB0aGlzLmVuZGluZ0Rlc2MudGV4dENvbnRlbnQgPSBzdGF0ZS5lbmRpbmcuZGVzY3JpcHRpb247XG4gICAgICB0aGlzLmVuZGluZ1N0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImVuZGluZy1zdGF0XCI+PGRpdiBjbGFzcz1cImVzLWxhYmVsXCI+TGVnaXRpbWFjeTwvZGl2PjxkaXYgY2xhc3M9XCJlcy12YWxcIj4ke3N0YXRlLmdhdWdlcy5sZWdpdGltYWN5fTwvZGl2PjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZW5kaW5nLXN0YXRcIj48ZGl2IGNsYXNzPVwiZXMtbGFiZWxcIj5Tb3ZpZXQ8L2Rpdj48ZGl2IGNsYXNzPVwiZXMtdmFsXCI+JHtzdGF0ZS5nYXVnZXMuc292aWV0U3VwcG9ydH08L2Rpdj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImVuZGluZy1zdGF0XCI+PGRpdiBjbGFzcz1cImVzLWxhYmVsXCI+RnJvbnQ8L2Rpdj48ZGl2IGNsYXNzPVwiZXMtdmFsXCI+JHtzdGF0ZS5nYXVnZXMuZnJvbnRNb3JhbGV9PC9kaXY+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJlbmRpbmctc3RhdFwiPjxkaXYgY2xhc3M9XCJlcy1sYWJlbFwiPkJyZWFkPC9kaXY+PGRpdiBjbGFzcz1cImVzLXZhbFwiPiR7c3RhdGUuZ2F1Z2VzLmJyZWFkU3VwcGx5fTwvZGl2PjwvZGl2PlxuICAgICAgYDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hvd05vZGVJbnNwZWN0b3Iobm9kZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBub2RlID0gTUFQX05PREVTLmZpbmQoKG4pID0+IG4uaWQgPT09IG5vZGVJZCk7XG4gICAgaWYgKG5vZGUpIHtcbiAgICAgIHRoaXMuc3RhdHVzVGV4dC50ZXh0Q29udGVudCA9IGAke25vZGUubmFtZX0gXHUyMDE0ICR7bm9kZS5kZXNjcmlwdGlvbn1gO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlR2F1Z2UoaWQ6IHN0cmluZywgdmFsdWU6IG51bWJlciwgZGVsdGE6IG51bWJlciwgZmlsbENvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGctY2FyZC0ke2lkfWApITtcbiAgICBjb25zdCB2YWxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBnLXZhbC0ke2lkfWApITtcbiAgICBjb25zdCBkZWx0YUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGctZGVsdGEtJHtpZH1gKSE7XG4gICAgY29uc3QgZmlsbEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGctZmlsbC0ke2lkfWApITtcblxuICAgIHZhbEVsLnRleHRDb250ZW50ID0gU3RyaW5nKHZhbHVlKTtcbiAgICBmaWxsRWwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHZhbHVlKSl9JWA7XG4gICAgZmlsbEVsLnN0eWxlLmJhY2tncm91bmRDb2xvciA9IHZhbHVlIDw9IDI1ID8gJyNDODFEMjUnIDogZmlsbENvbG9yO1xuICAgIGNhcmQuY2xhc3NMaXN0LnRvZ2dsZSgnY3JpdGljYWwnLCB2YWx1ZSA8PSAyNSk7XG5cbiAgICBpZiAoZGVsdGEgPT09IDApIHtcbiAgICAgIGRlbHRhRWwudGV4dENvbnRlbnQgPSAnJztcbiAgICAgIGRlbHRhRWwuY2xhc3NOYW1lID0gJ2dhdWdlLWRlbHRhJztcbiAgICB9IGVsc2UgaWYgKGRlbHRhID4gMCkge1xuICAgICAgZGVsdGFFbC50ZXh0Q29udGVudCA9IGArJHtkZWx0YX1gO1xuICAgICAgZGVsdGFFbC5jbGFzc05hbWUgPSAnZ2F1Z2UtZGVsdGEgcG9zJztcbiAgICB9IGVsc2Uge1xuICAgICAgZGVsdGFFbC50ZXh0Q29udGVudCA9IGAke2RlbHRhfWA7XG4gICAgICBkZWx0YUVsLmNsYXNzTmFtZSA9ICdnYXVnZS1kZWx0YSBuZWcnO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3RlcHBlcihcbiAgICBrZXk6IEFsbG9jYXRpb25LZXksXG4gICAgdmFsdWU6IG51bWJlcixcbiAgICBtYXhDYXA6IG51bWJlcixcbiAgICB0b3RhbFVzZWQ6IG51bWJlcixcbiAgICBwaXBDbGFzczogc3RyaW5nXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IG51bUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYG51bS0ke2tleX1gKSE7XG4gICAgY29uc3QgcGlwc0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYHBpcHMtJHtrZXl9YCkhO1xuICAgIG51bUVsLnRleHRDb250ZW50ID0gU3RyaW5nKHZhbHVlKTtcblxuICAgIGNvbnN0IHNsb3RzID0gTWF0aC5tYXgoOCwgbWF4Q2FwKTtcbiAgICBsZXQgaHRtbCA9ICcnO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2xvdHM7IGkrKykge1xuICAgICAgaHRtbCArPSBgPGRpdiBjbGFzcz1cInBpcCR7aSA8IHZhbHVlID8gYCBmaWxsZWQgJHtwaXBDbGFzc31gIDogJyd9XCI+PC9kaXY+YDtcbiAgICB9XG4gICAgcGlwc0VsLmlubmVySFRNTCA9IGh0bWw7XG5cbiAgICBjb25zdCBkZWNCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPEhUTUxCdXR0b25FbGVtZW50PihcbiAgICAgIGAuc3RlcC1idG5bZGF0YS1hbGxvYz1cIiR7a2V5fVwiXVtkYXRhLWRpcj1cIi0xXCJdYFxuICAgICk7XG4gICAgY29uc3QgaW5jQnRuID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcjxIVE1MQnV0dG9uRWxlbWVudD4oXG4gICAgICBgLnN0ZXAtYnRuW2RhdGEtYWxsb2M9XCIke2tleX1cIl1bZGF0YS1kaXI9XCIxXCJdYFxuICAgICk7XG4gICAgaWYgKGRlY0J0bikgZGVjQnRuLmRpc2FibGVkID0gdmFsdWUgPD0gMDtcbiAgICBpZiAoaW5jQnRuKSBpbmNCdG4uZGlzYWJsZWQgPSB0b3RhbFVzZWQgPj0gbWF4Q2FwO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFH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QUEsSUFDRjtBQUVBLE9BQUcsR0FBRyxZQUFZLGNBQWM7QUFFaEMsT0FBRyxHQUFHLGNBQWMsTUFBTTtBQUN4QixXQUFLLE1BQU0sa0JBQWtCO0FBQzdCLFlBQU0sUUFBUSxNQUFNLFdBQVc7QUFDL0IsU0FBRyxhQUFhLEtBQUs7QUFBQSxJQUN2QixDQUFDO0FBR0QsV0FBTyxpQkFBaUIsV0FBVyxDQUFDLE1BQU07QUFDeEMsWUFBTSxPQUFPLElBQUksWUFBWTtBQUM3QixVQUFJLEVBQUUsUUFBUSxPQUFPLEVBQUUsUUFBUSxLQUFLO0FBQ2xDLGNBQU0sUUFBUSxNQUFNLFdBQVc7QUFDL0IsV0FBRyxhQUFhLEtBQUs7QUFDckI7QUFBQSxNQUNGO0FBQ0EsVUFBSSxLQUFLLFdBQVcsWUFBWSxFQUFFLFFBQVEsV0FBVyxFQUFFLFFBQVEsTUFBTTtBQUNuRSxVQUFFLGVBQWU7QUFDakIsV0FBRyxLQUFLLE9BQU87QUFDZjtBQUFBLE1BQ0Y7QUFDQSxVQUFJLEtBQUssV0FBVyxhQUFhLEVBQUUsUUFBUSxTQUFTO0FBQ2xELFVBQUUsZUFBZTtBQUNqQix1QkFBZTtBQUFBLE1BQ2pCO0FBQUEsSUFDRixDQUFDO0FBR0QsT0FBRyxhQUFhLE1BQU0sUUFBUSxDQUFDO0FBQy9CLE9BQUcsT0FBTyxJQUFJLFlBQVksQ0FBQztBQUczQixXQUFPLE9BQU87QUFBQSxNQUNaLE9BQU8sSUFBSSxZQUFZO0FBQUEsTUFDdkIsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixjQUFJLFNBQVMsU0FBUyxTQUFTLE1BQU0sU0FBUyxHQUFHO0FBQy9DLHFCQUFTLHNCQUFzQixFQUFFO0FBQUEsVUFDbkM7QUFBQSxRQUNGO0FBQ0EsZUFBTyxLQUFNLFFBQVEsSUFBSSxZQUFZO0FBQUEsTUFDdkM7QUFBQSxNQUNBLFFBQVE7QUFDTixhQUFLLEtBQUssTUFBTTtBQUFBLE1BQ2xCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsYUFBSyxLQUFLLEtBQUs7QUFBQSxNQUNqQjtBQUFBLE1BQ0EsY0FBYztBQUFBLE1BQ2QsWUFBWTtBQUNWLFdBQUcsS0FBSyxPQUFPO0FBQUEsTUFDakI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
