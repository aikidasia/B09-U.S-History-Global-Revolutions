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

  // ../tmp/pf-build-phaser-shim-PPGswU/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-PPGswU/phaser-global-shim.cjs"(exports, module) {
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
    bgm: "assets/audio/bgm_plains.mp3",
    plow: "assets/audio/sfx_plow.wav",
    plant: "assets/audio/sfx_plant.wav",
    tree: "assets/audio/sfx_tree.wav",
    mulch: "assets/audio/sfx_mulch.wav",
    trade: "assets/audio/sfx_trade.wav",
    click: "assets/audio/sfx_click.wav",
    season: "assets/audio/sfx_season.wav",
    wind: "assets/audio/sfx_wind.wav",
    rain: "assets/audio/sfx_rain.wav",
    locust: "assets/audio/sfx_locust.wav",
    victory: "assets/audio/sfx_victory.wav",
    defeat: "assets/audio/sfx_defeat.wav"
  };
  var GameAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.65,
        muteStorageKey: "roots_against_wind_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async unlockAndStart() {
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
    play(key, volume = 0.7) {
      if (!this.loaded) return;
      this.manager.playSfx(key, { volume, jitter: 0.06 });
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    dispose() {
      this.manager.dispose();
    }
  };

  // src/scenes/FarmScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/config.ts
  var GRID_COLS = 10;
  var GRID_ROWS = 8;
  var TOTAL_TILES = GRID_COLS * GRID_ROWS;
  var TARGET_FERTILITY = 65;
  var MAX_HARDPAN_TILES = 24;
  var MULCH_DURATION = 26;
  var WIND_VECTORS = {
    W: { dx: 1, dy: 0, deg: 0 },
    // blows West -> East
    NW: { dx: 1, dy: 1, deg: 45 },
    // blows NW -> SE
    SW: { dx: 1, dy: -1, deg: -45 },
    // blows SW -> NE
    N: { dx: 0, dy: 1, deg: 90 },
    // blows North -> South
    E: { dx: -1, dy: 0, deg: 180 }
    // blows East -> West
  };
  var TOOLS = [
    {
      id: "contour",
      key: "1",
      name: "Contour Plow",
      shortDesc: "-60% wind \u2022 traps flood water",
      cost: { hours: 1, tractor: 1 }
    },
    {
      id: "strip",
      key: "2",
      name: "Strip Crop",
      shortDesc: "Yields stalks & seeds \u2022 +fertility",
      cost: { hours: 2, seeds: 2 }
    },
    {
      id: "grass",
      key: "3",
      name: "Cover Grass",
      shortDesc: "Heals topsoil \u2022 reclaims hardpan",
      cost: { hours: 1, seeds: 2 }
    },
    {
      id: "trees",
      key: "4",
      name: "Shelterbelt",
      shortDesc: "Blocks wind 3 tiles downwind",
      cost: { hours: 3, seeds: 3 }
    },
    {
      id: "mulch",
      key: "5",
      name: "Stubble Mulch",
      shortDesc: "Instant -90% storm erosion",
      cost: { stalks: 1 }
    }
  ];
  var TRADES = [
    {
      id: "repair_for_hours",
      title: "Pool Neighbors\u2019 Labor",
      detail: "Trade 2 Tractor Repairs \u2192 +6 Volunteer Hours",
      give: { tractor: 2 },
      receive: { hours: 6 }
    },
    {
      id: "repair_for_seeds",
      title: "Seed Co-op Overhaul",
      detail: "Trade 2 Tractor Repairs \u2192 +6 Seeds & Saplings",
      give: { tractor: 2 },
      receive: { seeds: 6 }
    },
    {
      id: "hours_for_stalks",
      title: "Salvage & Bale Sorghum",
      detail: "Trade 2 Volunteer Hours \u2192 +5 Crop Stalks",
      give: { hours: 2 },
      receive: { stalks: 5 }
    },
    {
      id: "hours_for_scs_grant",
      title: "SCS Demonstration Plot",
      detail: "Trade 3 Volunteer Hours \u2192 +3 Tractor Repairs & +3 Seeds",
      give: { hours: 3 },
      receive: { tractor: 3, seeds: 3 }
    },
    {
      id: "stalks_for_seeds",
      title: "County Fodder Barter",
      detail: "Trade 3 Crop Stalks \u2192 +4 Seeds & Saplings",
      give: { stalks: 3 },
      receive: { seeds: 4 }
    }
  ];
  var SEASONS = [
    {
      index: 1,
      name: "Spring 1935",
      subtitle: "Dry Westerlies",
      duration: 38,
      windDir: "W",
      baseWindMph: 20,
      droughtFactor: 1,
      allotment: { hours: 20, tractor: 10, seeds: 20, stalks: 10 },
      hazards: [
        {
          type: "blizzard",
          startAt: 16,
          duration: 11,
          headline: "DUST SQUALL FROM THE WEST!",
          detail: "Bare soil is blowing away! Anchor loose plots with Stubble Mulch or plant upwind Shelterbelts."
        }
      ]
    },
    {
      index: 2,
      name: "Summer 1935",
      subtitle: "Black Sunday Drought",
      duration: 40,
      windDir: "NW",
      baseWindMph: 26,
      droughtFactor: 1.35,
      allotment: { hours: 10, tractor: 5, seeds: 10, stalks: 4 },
      hazards: [
        {
          type: "blizzard",
          startAt: 12,
          duration: 15,
          headline: "BLACK BLIZZARD WARNING!",
          detail: "Northwest gales exceed 55 MPH! Deploy Stubble Mulch on exposed bare earth."
        }
      ]
    },
    {
      index: 3,
      name: "Autumn 1935",
      subtitle: "Locust Skies",
      duration: 40,
      windDir: "SW",
      baseWindMph: 22,
      droughtFactor: 1.1,
      allotment: { hours: 10, tractor: 5, seeds: 10, stalks: 4 },
      hazards: [
        {
          type: "locust",
          startAt: 10,
          duration: 14,
          headline: "LOCUST SWARM DESCENDING!",
          detail: "Swarms are chewing unprotected Strip Crops & Cover Grass. Shelterbelts and Mulch help buffer damage."
        },
        {
          type: "blizzard",
          startAt: 28,
          duration: 8,
          headline: "AUTUMN DUST FRONT!",
          detail: "Southwest gusts sweep across newly chewed fields."
        }
      ]
    },
    {
      index: 4,
      name: "Spring 1936",
      subtitle: "Cloudburst & Gale",
      duration: 40,
      windDir: "N",
      baseWindMph: 21,
      droughtFactor: 0.9,
      allotment: { hours: 11, tractor: 6, seeds: 11, stalks: 5 },
      hazards: [
        {
          type: "flood",
          startAt: 11,
          duration: 13,
          headline: "FLASH FLOOD TORRENT!",
          detail: "Heavy rains gouge bare soil\u2014but Contour Plows and Strip Crops trap the water and surge in fertility!"
        },
        {
          type: "blizzard",
          startAt: 29,
          duration: 8,
          headline: "NORTHERN DRY GALE!",
          detail: "Fast northern winds test your shelterbelt rows."
        }
      ]
    },
    {
      index: 5,
      name: "Summer 1936",
      subtitle: "The Final Reckoning",
      duration: 42,
      windDir: "W",
      baseWindMph: 28,
      droughtFactor: 1.3,
      allotment: { hours: 12, tractor: 6, seeds: 12, stalks: 6 },
      hazards: [
        {
          type: "blizzard",
          startAt: 8,
          duration: 13,
          headline: "GREAT BLACK BLIZZARD!",
          detail: "Hold the topsoil! Reach 65%+ average fertility by season end to save the farm."
        },
        {
          type: "locust",
          startAt: 25,
          duration: 7,
          headline: "LATE SUMMER LOCUSTS!",
          detail: "A final swarm tests your restored cover grass and crops."
        },
        {
          type: "flood",
          startAt: 34,
          duration: 6,
          headline: "HARVEST CLOUDBURST!",
          detail: "Final heavy rain rewards terraced contour fields!"
        }
      ]
    }
  ];

  // src/scenes/FarmScene.ts
  var FarmScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    onHoverTile;
    backdrop;
    boardFrame;
    tileVisuals = [];
    overlayGfx;
    weatherGfx;
    stormVeil;
    agronomist;
    locusts = [];
    dustParticles = [];
    boardX = 0;
    boardY = 0;
    tileSize = 64;
    hoverCol = -1;
    hoverRow = -1;
    isPointerDown = false;
    lastPaintedKey = "";
    simClock = 0;
    agroTargetX = 0;
    agroTargetY = 0;
    windSpawnAcc = 0;
    padMoveCooldown = 0;
    padBtnLatch = {};
    boundResize = () => this.layout();
    boundTileWorked = (col, row, tool) => this.handleTileWorked(col, row, tool);
    boundFloatingText = (col, row, text, color) => this.spawnFloatingText(col, row, text, color);
    boundHazardStarted = (type) => this.handleHazardStarted(type);
    constructor(sim, audio, onHoverTile) {
      super({ key: "FarmScene" });
      this.sim = sim;
      this.audio = audio;
      this.onHoverTile = onHoverTile;
    }
    init() {
      this.tileVisuals = [];
      this.locusts = [];
      this.dustParticles = [];
      this.hoverCol = -1;
      this.hoverRow = -1;
      this.isPointerDown = false;
      this.lastPaintedKey = "";
      this.agroTargetX = 0;
      this.agroTargetY = 0;
      this.simClock = 0;
      this.windSpawnAcc = 0;
      this.padMoveCooldown = 0;
      this.padBtnLatch = {};
    }
    preload() {
      this.load.image("plains_backdrop", "assets/backgrounds/plains_backdrop.png");
      this.load.image("tile_bare", "assets/sprites/tile_bare.png");
      this.load.image("tile_contour", "assets/sprites/tile_contour.png");
      this.load.image("tile_strip", "assets/sprites/tile_strip.png");
      this.load.image("tile_grass", "assets/sprites/tile_grass.png");
      this.load.image("tile_trees", "assets/sprites/tile_trees.png");
      this.load.image("tile_mulch", "assets/sprites/tile_mulch.png");
      this.load.image("agronomist", "assets/sprites/agronomist.png");
      this.load.image("locust", "assets/sprites/locust.png");
    }
    create() {
      this.backdrop = this.add.image(0, 0, "plains_backdrop").setOrigin(0.5, 0.5).setDepth(0);
      this.boardFrame = this.add.graphics().setDepth(1);
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const bg = this.add.image(0, 0, "tile_bare").setOrigin(0.5, 0.5).setDepth(2);
          const mulch = this.add.image(0, 0, "tile_mulch").setOrigin(0.5, 0.5).setDepth(3).setAlpha(0.88).setVisible(false);
          const tree = this.add.image(0, 0, "tile_trees").setOrigin(0.5, 0.5).setDepth(4).setVisible(false);
          this.tileVisuals.push({ bg, tree, mulch, col: c, row: r });
        }
      }
      this.overlayGfx = this.add.graphics().setDepth(5);
      this.agronomist = this.add.image(0, 0, "agronomist").setOrigin(0.5, 0.5).setDepth(6);
      this.weatherGfx = this.add.graphics().setDepth(7);
      for (let i = 0; i < 16; i++) {
        const sprite = this.add.image(-100, -100, "locust").setOrigin(0.5, 0.5).setDepth(8).setVisible(false);
        this.locusts.push({ sprite, vx: 120, vy: 20, wobblePhase: i * 0.7 });
      }
      this.stormVeil = this.add.rectangle(0, 0, 100, 100, 9391390, 0).setOrigin(0, 0).setDepth(9);
      this.layout();
      const startPt = this.tileCenter(this.sim.playerPos.col, this.sim.playerPos.row);
      this.agroTargetX = startPt.x;
      this.agroTargetY = startPt.y;
      this.agronomist.setPosition(startPt.x, startPt.y);
      this.input.on("pointerdown", (pointer) => {
        if (this.sim.screen !== "playing") return;
        this.audio.unlockAndStart();
        this.isPointerDown = true;
        this.lastPaintedKey = "";
        this.handlePointerAt(pointer.x, pointer.y, true);
      });
      this.input.on("pointermove", (pointer) => {
        this.handlePointerAt(pointer.x, pointer.y, this.isPointerDown && pointer.isDown);
      });
      this.input.on("pointerup", () => {
        this.isPointerDown = false;
        this.lastPaintedKey = "";
      });
      this.scale.on("resize", this.boundResize);
      this.sim.on("tileWorked", this.boundTileWorked);
      this.sim.on("floatingText", this.boundFloatingText);
      this.sim.on("hazardStarted", this.boundHazardStarted);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.boundResize);
        this.sim.off("tileWorked", this.boundTileWorked);
        this.sim.off("floatingText", this.boundFloatingText);
        this.sim.off("hazardStarted", this.boundHazardStarted);
      });
    }
    layout() {
      const w = this.scale.width;
      const h = this.scale.height;
      if (w <= 0 || h <= 0) return;
      this.backdrop.setPosition(w / 2, h / 2);
      const bgScale = Math.max(w / 2048, h / 1024);
      this.backdrop.setScale(bgScale);
      this.stormVeil.setSize(w, h);
      const isCompact = w <= 920 || h <= 520;
      const topMargin = isCompact ? 68 : 84;
      const bottomMargin = isCompact ? 84 : 132;
      const sideMargin = isCompact ? 16 : 36;
      const availW = Math.max(200, w - sideMargin * 2);
      const availH = Math.max(160, h - topMargin - bottomMargin);
      this.tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
      const boardW = this.tileSize * GRID_COLS;
      const boardH = this.tileSize * GRID_ROWS;
      this.boardX = Math.floor((w - boardW) / 2);
      this.boardY = Math.floor(topMargin + (availH - boardH) / 2);
      this.boardFrame.clear();
      this.boardFrame.fillStyle(2038036, 0.92);
      this.boardFrame.fillRoundedRect(
        this.boardX - 10,
        this.boardY - 10,
        boardW + 20,
        boardH + 20,
        6
      );
      this.boardFrame.lineStyle(3, 13142582, 1);
      this.boardFrame.strokeRoundedRect(
        this.boardX - 10,
        this.boardY - 10,
        boardW + 20,
        boardH + 20,
        6
      );
      this.boardFrame.lineStyle(1, 16050898, 0.35);
      this.boardFrame.strokeRect(this.boardX - 2, this.boardY - 2, boardW + 4, boardH + 4);
      for (const tv of this.tileVisuals) {
        const cx = this.boardX + (tv.col + 0.5) * this.tileSize;
        const cy = this.boardY + (tv.row + 0.5) * this.tileSize;
        tv.bg.setPosition(cx, cy).setDisplaySize(this.tileSize - 1, this.tileSize - 1);
        tv.mulch.setPosition(cx, cy).setDisplaySize(this.tileSize * 0.9, this.tileSize * 0.9);
        tv.tree.setPosition(cx, cy).setDisplaySize(this.tileSize * 0.92, this.tileSize * 0.92);
      }
      const agroScale = this.tileSize * 0.72 / 256;
      this.agronomist.setScale(agroScale);
      const pt = this.tileCenter(this.sim.playerPos.col, this.sim.playerPos.row);
      this.agroTargetX = pt.x;
      this.agroTargetY = pt.y;
      if (this.agronomist.x === 0 && this.agronomist.y === 0) {
        this.agronomist.setPosition(pt.x, pt.y);
      }
      const locustScale = this.tileSize * 0.55 / 256;
      for (const l of this.locusts) {
        l.sprite.setScale(locustScale);
      }
    }
    tileCenter(col, row) {
      return {
        x: this.boardX + (col + 0.5) * this.tileSize,
        y: this.boardY + (row + 0.5) * this.tileSize
      };
    }
    handlePointerAt(px, py, shouldPaint) {
      const col = Math.floor((px - this.boardX) / this.tileSize);
      const row = Math.floor((py - this.boardY) / this.tileSize);
      if (col >= 0 && col < GRID_COLS && row >= 0 && row < GRID_ROWS) {
        this.hoverCol = col;
        this.hoverRow = row;
        const tile = this.sim.getTile(col, row) ?? null;
        this.onHoverTile?.(tile);
        if (shouldPaint && this.sim.screen === "playing") {
          const key = `${col},${row}`;
          if (key !== this.lastPaintedKey) {
            this.lastPaintedKey = key;
            this.sim.applyTool(col, row);
          }
        }
      } else {
        this.hoverCol = -1;
        this.hoverRow = -1;
        this.onHoverTile?.(null);
      }
    }
    handleTileWorked(col, row, tool) {
      const pt = this.tileCenter(col, row);
      this.agroTargetX = pt.x;
      this.agroTargetY = pt.y;
      const angle = import_phaser.default.Math.Angle.Between(this.agronomist.x, this.agronomist.y, pt.x, pt.y);
      if (import_phaser.default.Math.Distance.Between(this.agronomist.x, this.agronomist.y, pt.x, pt.y) > 4) {
        this.agronomist.setRotation(angle);
      }
      if (tool === "contour") this.audio.play("plow", 0.7);
      else if (tool === "trees") this.audio.play("tree", 0.78);
      else if (tool === "mulch") this.audio.play("mulch", 0.72);
      else this.audio.play("plant", 0.7);
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(12);
      }
      const burstColor = tool === "trees" || tool === "grass" ? 6218636 : tool === "mulch" ? 15913067 : 13933146;
      for (let i = 0; i < 8; i++) {
        const a = Math.PI * 2 * i / 8 + Math.random() * 0.4;
        const spd = 25 + Math.random() * 45;
        this.dustParticles.push({
          x: pt.x,
          y: pt.y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          size: 3 + Math.random() * 3,
          alpha: 0.9,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.2,
          color: burstColor
        });
      }
    }
    handleHazardStarted(type) {
      if (type === "blizzard") {
        this.audio.play("wind", 0.85);
        this.cameras.main.shake(260, 4e-3);
      } else if (type === "flood") {
        this.audio.play("rain", 0.85);
      } else if (type === "locust") {
        this.audio.play("locust", 0.8);
        const w = this.scale.width;
        const h = this.scale.height;
        for (let i = 0; i < this.locusts.length; i++) {
          const l = this.locusts[i];
          l.sprite.setVisible(true);
          l.sprite.setPosition(
            this.boardX - 60 - Math.random() * 140,
            this.boardY + Math.random() * (this.tileSize * GRID_ROWS)
          );
          l.vx = 135 + Math.random() * 90;
          l.vy = (Math.random() - 0.5) * 45;
          if (w < 100 || h < 100) continue;
        }
      }
    }
    spawnFloatingText(col, row, text, color) {
      const pt = this.tileCenter(col, row);
      const label = this.add.text(pt.x, pt.y - this.tileSize * 0.22, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: `${Math.max(12, Math.floor(this.tileSize * 0.22))}px`,
        fontStyle: "bold",
        color,
        stroke: "#1f1914",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(10);
      this.tweens.add({
        targets: label,
        y: pt.y - this.tileSize * 0.72,
        alpha: 0,
        duration: 950,
        ease: "Cubic.easeOut",
        onComplete: () => label.destroy()
      });
    }
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.05);
      this.simClock += dt;
      this.sim.step(dt);
      this.pollGamepad(dt);
      const lerp = Math.min(1, dt * 10);
      this.agronomist.x = import_phaser.default.Math.Linear(this.agronomist.x, this.agroTargetX, lerp);
      this.agronomist.y = import_phaser.default.Math.Linear(this.agronomist.y, this.agroTargetY, lerp);
      const avgFert = this.sim.getAverageFertility();
      const tHealth = import_phaser.default.Math.Clamp((avgFert - 25) / 50, 0, 1);
      const bgR = Math.round(import_phaser.default.Math.Linear(210, 232, tHealth));
      const bgG = Math.round(import_phaser.default.Math.Linear(154, 245, tHealth));
      const bgB = Math.round(import_phaser.default.Math.Linear(104, 212, tHealth));
      this.backdrop.setTint(import_phaser.default.Display.Color.GetColor(bgR, bgG, bgB));
      this.renderTilesAndOverlays();
      this.renderWeather(dt);
    }
    renderTilesAndOverlays() {
      const gfx = this.overlayGfx;
      gfx.clear();
      const windVec = WIND_VECTORS[this.sim.currentSeason.windDir];
      const isNorthWind = this.sim.currentSeason.windDir === "N";
      for (const tv of this.tileVisuals) {
        const tile = this.sim.getTile(tv.col, tv.row);
        if (!tile) continue;
        let tex = "tile_bare";
        if (tile.practice === "contour") tex = "tile_contour";
        else if (tile.practice === "strip") tex = "tile_strip";
        else if (tile.practice === "grass" || tile.practice === "trees") tex = "tile_grass";
        if (tv.bg.texture.key !== tex) {
          tv.bg.setTexture(tex);
        }
        if (tile.practice === "hardpan") {
          tv.bg.setTint(10192757);
        } else if (tile.locustFlash > 0) {
          tv.bg.setTint(15258188);
        } else if (tile.floodFlash > 0) {
          tv.bg.setTint(8176872);
        } else {
          const f = import_phaser.default.Math.Clamp(tile.topsoil / 85, 0, 1);
          const r = Math.round(import_phaser.default.Math.Linear(198, 255, f));
          const g = Math.round(import_phaser.default.Math.Linear(168, 255, f));
          const b = Math.round(import_phaser.default.Math.Linear(134, 245, f));
          tv.bg.setTint(import_phaser.default.Display.Color.GetColor(r, g, b));
        }
        tv.tree.setVisible(tile.practice === "trees");
        if (tile.practice === "trees") {
          tv.tree.setRotation(isNorthWind ? Math.PI / 2 : 0);
        }
        tv.mulch.setVisible(tile.mulchTimer > 0 && tile.practice !== "trees");
        if (tile.mulchTimer > 0) {
          tv.mulch.setAlpha(Math.min(0.88, 0.35 + tile.mulchTimer / 10 * 0.53));
        }
        const tx = this.boardX + tv.col * this.tileSize;
        const ty = this.boardY + tv.row * this.tileSize;
        if (tile.shelterLevel > 0 && tile.practice !== "trees") {
          gfx.fillStyle(4637302, 0.08 * tile.shelterLevel);
          gfx.fillRect(tx + 1, ty + 1, this.tileSize - 2, this.tileSize - 2);
        }
        if (tile.practice === "hardpan") {
          gfx.lineStyle(2, 5057051, 0.7);
          gfx.strokeRect(tx + 3, ty + 3, this.tileSize - 6, this.tileSize - 6);
        }
        const barW = this.tileSize - 10;
        const barH = Math.max(3, Math.floor(this.tileSize * 0.075));
        const bx = tx + 5;
        const by = ty + this.tileSize - barH - 4;
        gfx.fillStyle(1314572, 0.65);
        gfx.fillRect(bx, by, barW, barH);
        const fillColor = tile.topsoil >= 65 ? 6218636 : tile.topsoil >= 35 ? 15053380 : 14702654;
        gfx.fillStyle(fillColor, 0.95);
        gfx.fillRect(bx, by, Math.max(1, barW * tile.topsoil / 100), barH);
        if (tile.moisture >= 25) {
          const mAlpha = import_phaser.default.Math.Clamp(tile.moisture / 100, 0.3, 0.95);
          gfx.fillStyle(7259112, mAlpha);
          gfx.fillCircle(tx + this.tileSize - 8, ty + 8, Math.max(2.5, this.tileSize * 0.055));
        }
      }
      if (this.hoverCol >= 0 && this.hoverRow >= 0 && this.sim.screen === "playing") {
        const hx = this.boardX + this.hoverCol * this.tileSize;
        const hy = this.boardY + this.hoverRow * this.tileSize;
        gfx.lineStyle(3, 16050898, 0.95);
        gfx.strokeRect(hx + 2, hy + 2, this.tileSize - 4, this.tileSize - 4);
        if (this.sim.selectedTool === "trees") {
          for (let dist = 1; dist <= 3; dist++) {
            const sc = this.hoverCol + windVec.dx * dist;
            const sr = this.hoverRow + windVec.dy * dist;
            if (sc >= 0 && sc < GRID_COLS && sr >= 0 && sr < GRID_ROWS) {
              const sx = this.boardX + sc * this.tileSize;
              const sy = this.boardY + sr * this.tileSize;
              gfx.fillStyle(6218636, 0.24 - dist * 0.05);
              gfx.fillRect(sx + 2, sy + 2, this.tileSize - 4, this.tileSize - 4);
              gfx.lineStyle(2, 6218636, 0.65);
              gfx.strokeRect(sx + 2, sy + 2, this.tileSize - 4, this.tileSize - 4);
            }
          }
        }
      }
    }
    renderWeather(dt) {
      const weather = this.sim.activeWeather;
      const windVec = WIND_VECTORS[this.sim.currentSeason.windDir];
      const windSpd = this.sim.currentWindMph * 5.2;
      const boardW = this.tileSize * GRID_COLS;
      const boardH = this.tileSize * GRID_ROWS;
      let targetVeilAlpha = 0;
      let veilColor = 9391390;
      if (weather === "blizzard") {
        targetVeilAlpha = 0.26 + Math.sin(this.simClock * 4.5) * 0.05;
        veilColor = 8010516;
      } else if (weather === "flood") {
        targetVeilAlpha = 0.16;
        veilColor = 2247267;
      } else if (weather === "locust") {
        targetVeilAlpha = 0.12;
        veilColor = 7036190;
      }
      this.stormVeil.setFillStyle(veilColor, targetVeilAlpha);
      const spawnRate = weather === "blizzard" ? 95 : weather === "flood" ? 75 : 22;
      this.windSpawnAcc += dt * spawnRate;
      while (this.windSpawnAcc >= 1) {
        this.windSpawnAcc -= 1;
        if (this.dustParticles.length > 220) break;
        if (weather === "flood") {
          this.dustParticles.push({
            x: this.boardX + Math.random() * boardW,
            y: this.boardY - 12 + Math.random() * (boardH * 0.6),
            vx: windVec.dx * 70 + 35,
            vy: 280 + Math.random() * 90,
            size: 2,
            alpha: 0.72,
            life: 0,
            maxLife: 0.55,
            color: 10147829
          });
        } else {
          const rx = this.boardX + Math.random() * boardW;
          const ry = this.boardY + Math.random() * boardH;
          const col = Math.floor((rx - this.boardX) / this.tileSize);
          const row = Math.floor((ry - this.boardY) / this.tileSize);
          const tile = this.sim.getTile(col, row);
          const exp = tile ? tile.windExposure : 1;
          const isEroding = tile && tile.erodingRate > 0.35;
          this.dustParticles.push({
            x: rx,
            y: ry,
            vx: (windVec.dx === 0 ? 0.15 : windVec.dx) * windSpd * (0.45 + 0.55 * exp),
            vy: (windVec.dy === 0 ? (Math.random() - 0.5) * 0.25 : windVec.dy) * windSpd * (0.45 + 0.55 * exp),
            size: isEroding || weather === "blizzard" ? 3.5 + Math.random() * 4 : 2 + Math.random() * 2,
            alpha: weather === "blizzard" ? 0.65 : isEroding ? 0.55 : 0.26,
            life: 0,
            maxLife: 0.75 + Math.random() * 0.65,
            color: weather === "blizzard" ? 12876603 : isEroding ? 14262619 : 16050898
          });
        }
      }
      const wg = this.weatherGfx;
      wg.clear();
      for (let i = this.dustParticles.length - 1; i >= 0; i--) {
        const p = this.dustParticles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.dustParticles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const fade = Math.sin(p.life / p.maxLife * Math.PI);
        const a = p.alpha * fade;
        if (weather === "flood" && p.color === 10147829) {
          wg.lineStyle(1.8, p.color, a);
          wg.lineBetween(p.x, p.y, p.x - p.vx * 0.04, p.y - p.vy * 0.04);
        } else {
          wg.lineStyle(p.size * 0.55, p.color, a);
          wg.lineBetween(p.x, p.y, p.x - p.vx * 0.055, p.y - p.vy * 0.055);
        }
      }
      const showLocusts = weather === "locust";
      for (const l of this.locusts) {
        if (!showLocusts) {
          l.sprite.setVisible(false);
          continue;
        }
        l.sprite.setVisible(true);
        l.wobblePhase += dt * 11;
        l.sprite.x += l.vx * dt;
        l.sprite.y += (l.vy + Math.sin(l.wobblePhase) * 48) * dt;
        const flyAngle = Math.atan2(l.vy, l.vx);
        l.sprite.setRotation(flyAngle + Math.PI / 2);
        if (l.sprite.x > this.boardX + boardW + 80) {
          l.sprite.x = this.boardX - 60 - Math.random() * 80;
          l.sprite.y = this.boardY + Math.random() * boardH;
        }
      }
    }
    pollGamepad(dt) {
      if (this.sim.screen !== "playing" || typeof navigator === "undefined" || !navigator.getGamepads) {
        return;
      }
      const pads = navigator.getGamepads();
      const pad = pads?.[0];
      if (!pad) return;
      this.padMoveCooldown = Math.max(0, this.padMoveCooldown - dt);
      const axX = pad.axes[0] ?? 0;
      const axY = pad.axes[1] ?? 0;
      const dRight = pad.buttons[15]?.pressed || axX > 0.5;
      const dLeft = pad.buttons[14]?.pressed || axX < -0.5;
      const dDown = pad.buttons[13]?.pressed || axY > 0.5;
      const dUp = pad.buttons[12]?.pressed || axY < -0.5;
      if (this.padMoveCooldown <= 0 && (dRight || dLeft || dDown || dUp)) {
        if (this.hoverCol < 0) {
          this.hoverCol = this.sim.playerPos.col;
          this.hoverRow = this.sim.playerPos.row;
        }
        if (dRight) this.hoverCol = Math.min(GRID_COLS - 1, this.hoverCol + 1);
        if (dLeft) this.hoverCol = Math.max(0, this.hoverCol - 1);
        if (dDown) this.hoverRow = Math.min(GRID_ROWS - 1, this.hoverRow + 1);
        if (dUp) this.hoverRow = Math.max(0, this.hoverRow - 1);
        this.onHoverTile?.(this.sim.getTile(this.hoverCol, this.hoverRow) ?? null);
        this.padMoveCooldown = 0.16;
      }
      const pressedOnce = (idx) => {
        const now = Boolean(pad.buttons[idx]?.pressed);
        const prev = Boolean(this.padBtnLatch[idx]);
        this.padBtnLatch[idx] = now;
        return now && !prev;
      };
      if (pressedOnce(0) && this.hoverCol >= 0 && this.hoverRow >= 0) {
        this.sim.applyTool(this.hoverCol, this.hoverRow);
      }
      if (pressedOnce(4) || pressedOnce(5)) {
        const order = ["contour", "strip", "grass", "trees", "mulch"];
        const cur = order.indexOf(this.sim.selectedTool);
        const next = (cur + (pressedOnce(5) ? 1 : -1) + order.length) % order.length;
        this.sim.setSelectedTool(order[next]);
      }
      if (pressedOnce(9)) {
        this.sim.togglePause();
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var FarmSimulation = class extends eventemitter3_default {
    screen = "title";
    won = false;
    paused = false;
    speed = 1;
    selectedTool = "trees";
    tiles = [];
    resources = { hours: 16, tractor: 8, seeds: 16, stalks: 8 };
    seasonIdx = 0;
    // 0..4
    seasonElapsed = 0;
    totalElapsed = 0;
    activeWeather = "clear";
    currentWindMph = 18;
    playerPos = { col: 2, row: 4 };
    triggeredHazards = /* @__PURE__ */ new Set();
    stalkAcc = 0;
    locustTickAcc = 0;
    floodTickAcc = 0;
    stateEmitAcc = 0;
    rngState = 19350414;
    constructor() {
      super();
      this.initGrid();
    }
    rand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967296;
    }
    get currentSeason() {
      return SEASONS[Math.min(this.seasonIdx, SEASONS.length - 1)];
    }
    getTile(col, row) {
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return void 0;
      return this.tiles[row * GRID_COLS + col];
    }
    initGrid() {
      this.rngState = 19350414;
      this.tiles = [];
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          let practice = "bare";
          let topsoil = 36 + Math.floor(this.rand() * 22);
          let moisture = 24 + Math.floor(this.rand() * 20);
          if (c === 1 && (r === 2 || r === 3)) {
            practice = "trees";
            topsoil = 66;
            moisture = 55;
          } else if (c === 2 && r === 2) {
            practice = "contour";
            topsoil = 58;
            moisture = 48;
          } else if (c === 2 && r === 3) {
            practice = "strip";
            topsoil = 60;
            moisture = 46;
          } else if (c >= 6 && r >= 4 && this.rand() < 0.35) {
            topsoil = 24 + Math.floor(this.rand() * 12);
            moisture = 15 + Math.floor(this.rand() * 12);
          }
          this.tiles.push({
            col: c,
            row: r,
            practice,
            topsoil,
            moisture,
            mulchTimer: 0,
            windExposure: 1,
            shelterLevel: 0,
            erodingRate: 0,
            locustFlash: 0,
            floodFlash: 0
          });
        }
      }
      this.seasonIdx = 0;
      this.seasonElapsed = 0;
      this.totalElapsed = 0;
      this.activeWeather = "clear";
      this.currentWindMph = this.currentSeason.baseWindMph;
      this.resources = { ...SEASONS[0].allotment };
      this.triggeredHazards.clear();
      this.stalkAcc = 0;
      this.locustTickAcc = 0;
      this.floodTickAcc = 0;
      this.won = false;
      this.paused = false;
      this.speed = 1;
      this.playerPos = { col: 2, row: 3 };
      this.recomputeWindShadows();
    }
    startGame() {
      this.initGrid();
      this.screen = "playing";
      this.emit(
        "toast",
        `SEASON 1: ${this.currentSeason.name.toUpperCase()}`,
        "Westerly winds are rising. Plant upwind Tree Shelterbelts and Contour Plow bare fields!",
        "normal"
      );
      this.emit("seasonChanged", 1);
      this.emit("stateChanged");
    }
    restartGame() {
      this.startGame();
    }
    setSelectedTool(tool) {
      this.selectedTool = tool;
      this.emit("stateChanged");
    }
    togglePause(force) {
      this.paused = force !== void 0 ? force : !this.paused;
      this.emit("stateChanged");
    }
    toggleSpeed() {
      this.speed = this.speed === 1 ? 2 : 1;
      this.emit("stateChanged");
    }
    canAfford(cost) {
      if ((cost.hours ?? 0) > this.resources.hours) return false;
      if ((cost.tractor ?? 0) > this.resources.tractor) return false;
      if ((cost.seeds ?? 0) > this.resources.seeds) return false;
      if ((cost.stalks ?? 0) > this.resources.stalks) return false;
      return true;
    }
    spend(cost) {
      this.resources.hours -= cost.hours ?? 0;
      this.resources.tractor -= cost.tractor ?? 0;
      this.resources.seeds -= cost.seeds ?? 0;
      this.resources.stalks -= cost.stalks ?? 0;
    }
    addResources(gain) {
      this.resources.hours += gain.hours ?? 0;
      this.resources.tractor += gain.tractor ?? 0;
      this.resources.seeds += gain.seeds ?? 0;
      this.resources.stalks += gain.stalks ?? 0;
    }
    applyTool(col, row, toolOverride) {
      if (this.screen !== "playing") return false;
      const tile = this.getTile(col, row);
      if (!tile) return false;
      const toolId = toolOverride ?? this.selectedTool;
      const def = TOOLS.find((t) => t.id === toolId);
      if (!def) return false;
      if (toolId === "mulch") {
        if (tile.practice === "trees" || tile.mulchTimer > MULCH_DURATION * 0.65) {
          return false;
        }
        if (!this.canAfford(def.cost)) return false;
        this.spend(def.cost);
        tile.mulchTimer = MULCH_DURATION;
        tile.topsoil = Math.min(100, tile.topsoil + 6);
        if (tile.practice === "hardpan" && tile.topsoil >= 5) {
          tile.practice = "bare";
        }
        this.playerPos = { col, row };
        this.emit("tileWorked", col, row, toolId);
        this.emit("floatingText", col, row, "MULCHED!", "#f2d06b");
        this.emit("stateChanged");
        return true;
      }
      if (tile.practice === toolId) return false;
      if (tile.practice === "hardpan" && toolId !== "grass") {
        this.emit("floatingText", col, row, "USE GRASS OR MULCH", "#ff8b5a");
        return false;
      }
      if (!this.canAfford(def.cost)) {
        this.emit("floatingText", col, row, "NEED RESOURCES", "#ff8b5a");
        return false;
      }
      this.spend(def.cost);
      tile.practice = toolId;
      if (toolId === "contour") {
        tile.moisture = Math.min(100, tile.moisture + 10);
        tile.topsoil = Math.min(100, tile.topsoil + 4);
        this.emit("floatingText", col, row, "CONTOURED", "#e8d5ad");
      } else if (toolId === "strip") {
        tile.topsoil = Math.min(100, tile.topsoil + 6);
        this.emit("floatingText", col, row, "STRIP CROPPED", "#a8e07c");
      } else if (toolId === "grass") {
        tile.topsoil = Math.min(100, Math.max(tile.topsoil + 10, 18));
        tile.moisture = Math.min(100, tile.moisture + 6);
        this.emit("floatingText", col, row, "COVER GRASS", "#6bd48a");
      } else if (toolId === "trees") {
        tile.topsoil = Math.min(100, Math.max(tile.topsoil + 14, 52));
        tile.moisture = Math.min(100, tile.moisture + 12);
        tile.mulchTimer = 0;
        this.recomputeWindShadows();
        this.emit("floatingText", col, row, "SHELTERBELT!", "#5ee38c");
      }
      this.playerPos = { col, row };
      this.emit("tileWorked", col, row, toolId);
      this.emit("stateChanged");
      return true;
    }
    executeTrade(tradeId) {
      if (this.screen !== "playing") return false;
      const trade = TRADES.find((t) => t.id === tradeId);
      if (!trade || !this.canAfford(trade.give)) return false;
      this.spend(trade.give);
      this.addResources(trade.receive);
      this.emit("stateChanged");
      return true;
    }
    recomputeWindShadows() {
      const vec = WIND_VECTORS[this.currentSeason.windDir];
      for (const tile of this.tiles) {
        tile.windExposure = 1;
        tile.shelterLevel = 0;
      }
      for (const tile of this.tiles) {
        if (tile.practice === "trees") {
          tile.windExposure = 0.15;
          tile.shelterLevel = 3;
          const reductions = [0.22, 0.42, 0.65];
          for (let dist = 1; dist <= 3; dist++) {
            const tc = tile.col + vec.dx * dist;
            const tr = tile.row + vec.dy * dist;
            const target = this.getTile(tc, tr);
            if (target) {
              const newExp = reductions[dist - 1];
              if (newExp < target.windExposure) {
                target.windExposure = newExp;
                target.shelterLevel = Math.max(target.shelterLevel, 4 - dist);
              }
            }
          }
        }
      }
    }
    step(rawDt) {
      if (this.screen !== "playing" || this.paused) return;
      const dt = Math.min(rawDt, 0.1) * this.speed;
      this.totalElapsed += dt;
      this.seasonElapsed += dt;
      const season = this.currentSeason;
      let weather = "clear";
      for (const h of season.hazards) {
        if (this.seasonElapsed >= h.startAt && this.seasonElapsed < h.startAt + h.duration) {
          weather = h.type;
          const key = `${season.index}:${h.type}:${h.startAt}`;
          if (!this.triggeredHazards.has(key)) {
            this.triggeredHazards.add(key);
            this.emit("toast", h.headline, h.detail, "hazard");
            this.emit("hazardStarted", h.type);
          }
          break;
        }
      }
      this.activeWeather = weather;
      const gustWave = Math.sin(this.totalElapsed * 1.4) * 4 + Math.cos(this.totalElapsed * 0.6) * 3;
      const stormBonus = weather === "blizzard" ? 34 : weather === "flood" ? 10 : 0;
      this.currentWindMph = Math.max(8, Math.round(season.baseWindMph + stormBonus + gustWave));
      const windNorm = this.currentWindMph / 24;
      let stripCount = 0;
      for (const tile of this.tiles) {
        if (tile.mulchTimer > 0) {
          tile.mulchTimer = Math.max(0, tile.mulchTimer - dt);
        }
        if (tile.locustFlash > 0) tile.locustFlash = Math.max(0, tile.locustFlash - dt);
        if (tile.floodFlash > 0) tile.floodFlash = Math.max(0, tile.floodFlash - dt);
        if (tile.practice === "strip") stripCount++;
        let evap = 1.15 * season.droughtFactor * (0.5 + 0.5 * tile.windExposure);
        if (weather === "blizzard") evap *= 1.5;
        if (tile.practice === "contour") evap *= 0.42;
        else if (tile.practice === "strip") evap *= 0.62;
        else if (tile.practice === "grass") evap *= 0.55;
        else if (tile.practice === "trees") evap *= 0.3;
        if (tile.mulchTimer > 0) evap *= 0.48;
        const dewGain = tile.shelterLevel > 0 ? 0.85 * tile.shelterLevel : 0.35;
        let rainGain = 0;
        if (weather === "flood") {
          rainGain = tile.practice === "contour" ? 16 : tile.practice === "strip" ? 11 : 7;
        }
        tile.moisture = Math.max(0, Math.min(100, tile.moisture + (dewGain + rainGain - evap) * dt));
        const dryness = 0.85 + (100 - tile.moisture) / 100 * 0.95;
        let vuln = 1;
        if (tile.practice === "bare") vuln = 1;
        else if (tile.practice === "hardpan") vuln = 0;
        else if (tile.practice === "contour") vuln = 0.34;
        else if (tile.practice === "strip") vuln = 0.38;
        else if (tile.practice === "grass") vuln = 0.14;
        else if (tile.practice === "trees") vuln = 0.02;
        const mulchFactor = tile.mulchTimer > 0 ? 0.1 : 1;
        const windPower = Math.pow(windNorm * tile.windExposure, 2.05);
        let erosion = 0.24 * windPower * dryness * vuln * mulchFactor;
        if (weather === "flood") {
          if (tile.practice === "bare" && tile.mulchTimer <= 0) {
            erosion += 1.85;
          }
        }
        let regen = 0;
        const moistBonus = tile.moisture >= 35 ? 1 : 0.45;
        if (tile.practice === "grass") {
          regen = 2 * moistBonus;
        } else if (tile.practice === "trees") {
          regen = 1.25;
        } else if (tile.practice === "strip") {
          regen = 1.15 * moistBonus;
        } else if (tile.practice === "contour") {
          regen = (weather === "flood" ? 2.4 : 0.65) * moistBonus;
        }
        if (tile.mulchTimer > 0) {
          regen += 0.35;
        }
        tile.erodingRate = Math.max(0, erosion - regen);
        tile.topsoil = Math.max(0, Math.min(100, tile.topsoil + (regen - erosion) * dt));
        if (tile.topsoil <= 0.05 && tile.practice !== "trees") {
          tile.topsoil = 0;
          tile.practice = "hardpan";
          tile.mulchTimer = 0;
        }
      }
      if (stripCount > 0) {
        this.stalkAcc += dt * (0.14 * Math.min(stripCount, 12));
        if (this.stalkAcc >= 1) {
          const gained = Math.floor(this.stalkAcc);
          this.stalkAcc -= gained;
          this.resources.stalks += gained;
        }
      }
      if (weather === "locust") {
        this.locustTickAcc += dt;
        if (this.locustTickAcc >= 1.25) {
          this.locustTickAcc -= 1.25;
          const targets = this.tiles.filter(
            (t) => t.practice === "strip" || t.practice === "grass"
          );
          if (targets.length > 0) {
            const hits = Math.min(2, targets.length);
            for (let i = 0; i < hits; i++) {
              const pick = targets[Math.floor(this.rand() * targets.length)];
              const resist = pick.shelterLevel >= 2 || pick.mulchTimer > 0 ? 0.45 : 1;
              const dmg = (7 + this.rand() * 5) * resist;
              pick.topsoil = Math.max(4, pick.topsoil - dmg);
              pick.locustFlash = 0.8;
              if (pick.topsoil < 22 && resist === 1 && this.rand() < 0.35) {
                pick.practice = "bare";
                this.emit("floatingText", pick.col, pick.row, "LOCUST STRIPPED!", "#e8d24c");
              }
            }
          }
        }
      }
      if (weather === "flood") {
        this.floodTickAcc += dt;
        if (this.floodTickAcc >= 1.8) {
          this.floodTickAcc -= 1.8;
          const bareTiles = this.tiles.filter((t) => t.practice === "bare" && t.mulchTimer <= 0);
          if (bareTiles.length > 0) {
            const pick = bareTiles[Math.floor(this.rand() * bareTiles.length)];
            pick.floodFlash = 0.7;
          }
        }
      }
      const hardpan = this.getHardpanCount();
      if (hardpan >= MAX_HARDPAN_TILES) {
        this.endGame(false);
        return;
      }
      if (this.seasonElapsed >= season.duration) {
        this.advanceSeason();
        return;
      }
      this.stateEmitAcc += rawDt;
      if (this.stateEmitAcc >= 0.1) {
        this.stateEmitAcc = 0;
        this.emit("stateChanged");
      }
    }
    advanceSeason() {
      if (this.seasonIdx >= SEASONS.length - 1) {
        const avg = this.getAverageFertility();
        this.endGame(avg >= TARGET_FERTILITY && this.getHardpanCount() < MAX_HARDPAN_TILES);
        return;
      }
      let stripBonus = 0;
      let contourBonus = 0;
      for (const tile of this.tiles) {
        if (tile.practice === "strip" && tile.topsoil >= 45) stripBonus++;
        if (tile.practice === "contour" && tile.topsoil >= 45) contourBonus++;
      }
      this.seasonIdx++;
      this.seasonElapsed = 0;
      this.activeWeather = "clear";
      const next = this.currentSeason;
      const seedDividend = Math.min(8, Math.floor(stripBonus * 0.6));
      const stalkDividend = Math.min(8, Math.floor(stripBonus * 0.7));
      const tractorDividend = Math.min(4, Math.floor(contourBonus * 0.35));
      this.addResources({
        hours: next.allotment.hours,
        tractor: next.allotment.tractor + tractorDividend,
        seeds: next.allotment.seeds + seedDividend,
        stalks: next.allotment.stalks + stalkDividend
      });
      this.recomputeWindShadows();
      this.emit("seasonChanged", next.index);
      this.emit(
        "toast",
        `SEASON ${next.index}: ${next.name.toUpperCase()} \u2014 ${next.subtitle.toUpperCase()}`,
        `Wind shifts to ${next.windDir}. SCS & harvest grant: +${next.allotment.hours} Hrs, +${next.allotment.tractor + tractorDividend} Trac, +${next.allotment.seeds + seedDividend} Seeds, +${next.allotment.stalks + stalkDividend} Stalks.`,
        "good"
      );
      this.emit("stateChanged");
    }
    endGame(won) {
      this.screen = "gameover";
      this.won = won;
      this.paused = true;
      this.emit("gameEnded", won);
      this.emit("stateChanged");
    }
    getAverageFertility() {
      let sum = 0;
      for (const t of this.tiles) sum += t.topsoil;
      return Math.round(sum / TOTAL_TILES);
    }
    getHardpanCount() {
      let count = 0;
      for (const t of this.tiles) {
        if (t.practice === "hardpan") count++;
      }
      return count;
    }
    getShelterbeltCount() {
      let count = 0;
      for (const t of this.tiles) {
        if (t.practice === "trees") count++;
      }
      return count;
    }
    getSnapshot() {
      const avgFertility = this.getAverageFertility();
      const hardpanCount = this.getHardpanCount();
      const shelterbeltCount = this.getShelterbeltCount();
      const season = this.currentSeason;
      const score = Math.max(0, avgFertility * 10 + shelterbeltCount * 25 - hardpanCount * 15);
      return {
        screen: this.screen,
        won: this.won,
        score,
        season: season.index,
        seasonName: `${season.name} \u2022 ${season.subtitle}`,
        seasonProgress: Math.min(1, this.seasonElapsed / season.duration),
        avgFertility,
        hardpanCount,
        shelterbeltCount,
        weather: this.activeWeather,
        windDir: season.windDir,
        windMph: this.currentWindMph,
        paused: this.paused,
        speed: this.speed,
        selectedTool: this.selectedTool,
        resources: { ...this.resources },
        player: { ...this.playerPos }
      };
    }
  };

  // src/ui.ts
  function formatCost(cost) {
    const parts = [];
    if (cost.hours) parts.push(`${cost.hours} Hrs`);
    if (cost.tractor) parts.push(`${cost.tractor} Trac`);
    if (cost.seeds) parts.push(`${cost.seeds} Seed`);
    if (cost.stalks) parts.push(`${cost.stalks} Stalk`);
    return parts.join(" \u2022 ");
  }
  var PRACTICE_LABELS = {
    bare: "Bare Deep-Plowed",
    contour: "Contour Plowed",
    strip: "Strip Cropped",
    grass: "Native Cover Grass",
    trees: "Tree Shelterbelt",
    hardpan: "Barren Hardpan"
  };
  var GameUI = class {
    sim;
    audio;
    exchangeOpen = false;
    toastTimeout = null;
    toolButtons = /* @__PURE__ */ new Map();
    tradeButtons = /* @__PURE__ */ new Map();
    // DOM Elements
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    titleOverlay = document.getElementById("title-overlay");
    exchangeModal = document.getElementById("exchange-modal");
    endOverlay = document.getElementById("end-overlay");
    seasonToast = document.getElementById("season-toast");
    toastHeading = document.getElementById("toast-heading");
    toastBody = document.getElementById("toast-body");
    hudSeasonTitle = document.getElementById("hud-season-title");
    hudSeasonSub = document.getElementById("hud-season-sub");
    hudSeasonProgress = document.getElementById("hud-season-progress");
    windArrow = document.getElementById("wind-arrow");
    hudWind = document.getElementById("hud-wind");
    hudWeather = document.getElementById("hud-weather");
    hudFertility = document.getElementById("hud-fertility");
    hudHardpan = document.getElementById("hud-hardpan");
    resHours = document.getElementById("res-hours");
    resTractor = document.getElementById("res-tractor");
    resSeeds = document.getElementById("res-seeds");
    resStalks = document.getElementById("res-stalks");
    inspText = document.getElementById("insp-text");
    btnStart = document.getElementById("btn-start");
    btnRestart = document.getElementById("btn-restart");
    btnExchange = document.getElementById("btn-exchange");
    btnCloseExchange = document.getElementById("btn-close-exchange");
    btnPause = document.getElementById("btn-pause");
    btnSpeed = document.getElementById("btn-speed");
    btnMute = document.getElementById("btn-mute");
    toolBar = document.getElementById("tool-bar");
    tradeList = document.getElementById("trade-list");
    exchangeResRow = document.getElementById("exchange-res-row");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      const hint = document.getElementById("title-controls-hint");
      if (hint && window.matchMedia("(pointer: coarse)").matches) {
        hint.textContent = "Tap a tool below, then tap or drag across farmland plots \u2022 Tap Exchange to trade";
      }
      this.buildToolBar();
      this.buildTradeList();
      this.bindEvents();
      this.sync();
    }
    buildToolBar() {
      this.toolBar.innerHTML = "";
      for (const tool of TOOLS) {
        const btn = document.createElement("button");
        btn.className = "tool-btn";
        btn.type = "button";
        btn.innerHTML = `
        <div class="tool-header">
          <span>${tool.name}</span>
          <span class="tool-key">${tool.key}</span>
        </div>
        <div class="tool-cost">${formatCost(tool.cost)}</div>
        <div class="tool-desc">${tool.shortDesc}</div>
      `;
        btn.addEventListener("click", () => {
          this.audio.unlockAndStart();
          this.audio.play("click", 0.55);
          this.sim.setSelectedTool(tool.id);
        });
        this.toolBar.appendChild(btn);
        this.toolButtons.set(tool.id, btn);
      }
    }
    buildTradeList() {
      this.tradeList.innerHTML = "";
      for (const trade of TRADES) {
        const row = document.createElement("div");
        row.className = "trade-row";
        row.innerHTML = `
        <div class="trade-info">
          <div class="trade-title">${trade.title}</div>
          <div class="trade-detail">${trade.detail}</div>
        </div>
      `;
        const btn = document.createElement("button");
        btn.className = "wpa-btn primary trade-btn";
        btn.type = "button";
        btn.textContent = "Trade";
        btn.addEventListener("click", () => {
          this.audio.unlockAndStart();
          if (this.sim.executeTrade(trade.id)) {
            this.audio.play("trade", 0.72);
            this.sync();
          }
        });
        row.appendChild(btn);
        this.tradeList.appendChild(row);
        this.tradeButtons.set(trade.id, btn);
      }
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.audio.play("season", 0.75);
        this.sim.startGame();
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.audio.play("season", 0.75);
        this.exchangeOpen = false;
        this.sim.restartGame();
      });
      this.btnExchange.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.audio.play("click", 0.55);
        this.toggleExchange();
      });
      this.btnCloseExchange.addEventListener("click", () => {
        this.audio.play("click", 0.5);
        this.toggleExchange(false);
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.play("click", 0.5);
        this.sim.togglePause();
      });
      this.btnSpeed.addEventListener("click", () => {
        this.audio.play("click", 0.5);
        this.sim.toggleSpeed();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.audio.toggleMute();
        this.sync();
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen === "title" && (e.code === "Space" || e.code === "Enter")) {
          e.preventDefault();
          this.audio.unlockAndStart();
          this.audio.play("season", 0.75);
          this.sim.startGame();
          return;
        }
        if (this.sim.screen !== "playing") return;
        if (e.key >= "1" && e.key <= "5") {
          const idx = Number(e.key) - 1;
          if (TOOLS[idx]) {
            this.audio.play("click", 0.5);
            this.sim.setSelectedTool(TOOLS[idx].id);
          }
        } else if (e.code === "Space") {
          e.preventDefault();
          this.sim.togglePause();
        } else if (e.key === "e" || e.key === "E") {
          this.toggleExchange();
        } else if (e.key === "Escape" && this.exchangeOpen) {
          this.toggleExchange(false);
        } else if (e.key === "f" || e.key === "F") {
          this.sim.toggleSpeed();
        } else if (e.key === "m" || e.key === "M") {
          this.audio.toggleMute();
          this.sync();
        }
      });
      this.sim.on("stateChanged", () => this.sync());
      this.sim.on("seasonChanged", (idx) => {
        if (idx > 1) this.audio.play("season", 0.75);
      });
      this.sim.on("toast", (heading, body, tone) => this.showToast(heading, body, tone));
      this.sim.on("gameEnded", (won) => {
        this.exchangeOpen = false;
        this.audio.play(won ? "victory" : "defeat", 0.85);
        this.renderEndScreen(won);
      });
    }
    toggleExchange(force) {
      if (this.sim.screen !== "playing") return;
      this.exchangeOpen = force !== void 0 ? force : !this.exchangeOpen;
      this.exchangeModal.classList.toggle("hidden", !this.exchangeOpen);
      if (this.exchangeOpen) {
        this.syncExchange();
      }
    }
    updateHoverInspector(tile) {
      if (!tile) {
        this.inspText.innerHTML = "Select a conservation practice below, then click or drag across farmland plots.";
        return;
      }
      const shelterPct = Math.round((1 - tile.windExposure) * 100);
      const mulchTag = tile.mulchTimer > 0 ? ` \u2022 <strong>Mulched (${Math.ceil(tile.mulchTimer)}s)</strong>` : "";
      this.inspText.innerHTML = `
      <strong>${PRACTICE_LABELS[tile.practice] ?? tile.practice}</strong>
      <span>Topsoil: <strong>${Math.round(tile.topsoil)}%</strong></span>
      <span>Moisture: <strong>${Math.round(tile.moisture)}%</strong></span>
      <span>Wind Shelter: <strong>${shelterPct}%</strong></span>
      ${mulchTag}
    `;
    }
    showToast(heading, body, tone = "normal") {
      this.toastHeading.textContent = heading;
      this.toastBody.textContent = body;
      this.seasonToast.style.borderLeftColor = tone === "hazard" ? "#ff624d" : tone === "good" ? "#5ee38c" : "#c88a36";
      this.seasonToast.classList.remove("toast-hidden");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.seasonToast.classList.add("toast-hidden");
      }, 5200);
    }
    renderEndScreen(won) {
      const snap = this.sim.getSnapshot();
      const kicker = document.getElementById("end-kicker");
      const title = document.getElementById("end-title");
      const summary = document.getElementById("end-summary");
      document.getElementById("end-stat-fertility").textContent = `${snap.avgFertility}%`;
      document.getElementById("end-stat-trees").textContent = String(snap.shelterbeltCount);
      document.getElementById("end-stat-hardpan").textContent = String(snap.hardpanCount);
      if (won) {
        kicker.textContent = "U.S. Soil Conservation Service \u2022 Recovery Achieved";
        title.textContent = "The Plains Endure";
        summary.textContent = "Through shelterbelts, terraced contours, native cover grasses, and neighborly cooperation, your community held the soil against five punishing seasons. The emerald plain is alive again.";
      } else {
        kicker.textContent = "U.S. Soil Conservation Service \u2022 Emergency Dispatch";
        title.textContent = "Dust Claims the Homestead";
        summary.textContent = snap.hardpanCount >= MAX_HARDPAN_TILES ? "Too many plots were stripped down to barren hardpan before the wind could be broken. Plant upwind shelterbelts early and use Stubble Mulch during Black Blizzards!" : `Average soil health reached ${snap.avgFertility}% (target: ${TARGET_FERTILITY}%). Combine Cover Grass, Contour Plows, and Shelterbelts to rebuild fertility faster.`;
      }
      this.endOverlay.classList.remove("hidden");
    }
    syncExchange() {
      const r = this.sim.resources;
      this.exchangeResRow.innerHTML = `
      <div class="res-item"><span class="res-name">Hours</span><span class="res-num">${r.hours}</span></div>
      <div class="res-item"><span class="res-name">Tractor</span><span class="res-num">${r.tractor}</span></div>
      <div class="res-item"><span class="res-name">Seeds</span><span class="res-num">${r.seeds}</span></div>
      <div class="res-item"><span class="res-name">Stalks</span><span class="res-num">${r.stalks}</span></div>
    `;
      for (const trade of TRADES) {
        const btn = this.tradeButtons.get(trade.id);
        if (btn) {
          btn.disabled = !this.sim.canAfford(trade.give);
        }
      }
    }
    sync() {
      const snap = this.sim.getSnapshot();
      const isPlaying = snap.screen === "playing";
      this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
      this.hudTop.classList.toggle("hidden", !isPlaying);
      this.hudBottom.classList.toggle("hidden", !isPlaying);
      if (snap.screen !== "gameover") {
        this.endOverlay.classList.add("hidden");
      }
      if (!isPlaying && this.exchangeOpen) {
        this.exchangeOpen = false;
        this.exchangeModal.classList.add("hidden");
      }
      this.hudSeasonTitle.textContent = `Season ${snap.season}/5`;
      this.hudSeasonSub.textContent = snap.seasonName;
      this.hudSeasonProgress.style.width = `${Math.round(snap.seasonProgress * 100)}%`;
      const vec = WIND_VECTORS[snap.windDir];
      this.windArrow.style.transform = `rotate(${vec.deg}deg)`;
      this.hudWind.textContent = `${snap.windDir} ${snap.windMph} MPH`;
      this.hudWeather.className = "weather-status";
      if (snap.weather === "blizzard") {
        this.hudWeather.textContent = "BLACK BLIZZARD";
        this.hudWeather.classList.add("hazard-blizzard");
      } else if (snap.weather === "locust") {
        this.hudWeather.textContent = "LOCUST SWARM";
        this.hudWeather.classList.add("hazard-locust");
      } else if (snap.weather === "flood") {
        this.hudWeather.textContent = "FLASH FLOOD";
        this.hudWeather.classList.add("hazard-flood");
      } else {
        this.hudWeather.textContent = "DRY PLAINS WIND";
      }
      this.hudFertility.textContent = `${snap.avgFertility}% / ${TARGET_FERTILITY}%`;
      this.hudFertility.className = "stat-val " + (snap.avgFertility >= TARGET_FERTILITY ? "good" : snap.avgFertility < 35 ? "danger" : "");
      this.hudHardpan.textContent = `${snap.hardpanCount} / ${MAX_HARDPAN_TILES}`;
      this.hudHardpan.className = "stat-val " + (snap.hardpanCount >= MAX_HARDPAN_TILES - 6 ? "danger" : snap.hardpanCount >= 8 ? "warn" : "");
      this.resHours.textContent = String(snap.resources.hours);
      this.resTractor.textContent = String(snap.resources.tractor);
      this.resSeeds.textContent = String(snap.resources.seeds);
      this.resStalks.textContent = String(snap.resources.stalks);
      this.btnPause.textContent = snap.paused ? "Resume" : "Pause";
      this.btnPause.classList.toggle("active", snap.paused);
      this.btnSpeed.textContent = `${snap.speed}\xD7`;
      this.btnSpeed.classList.toggle("active", snap.speed === 2);
      this.btnMute.textContent = this.audio.isMuted() ? "Muted" : "Audio";
      for (const tool of TOOLS) {
        const btn = this.toolButtons.get(tool.id);
        if (!btn) continue;
        btn.classList.toggle("selected", snap.selectedTool === tool.id);
        btn.classList.toggle("unaffordable", !this.sim.canAfford(tool.cost));
        btn.classList.toggle("urgent", tool.id === "mulch" && snap.weather === "blizzard");
      }
      if (this.exchangeOpen) {
        this.syncExchange();
      }
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new FarmSimulation();
    const audio = new GameAudio();
    const ui = new GameUI(sim, audio);
    const scene = new FarmScene(sim, audio, (tile) => ui.updateHoverInspector(tile));
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#2b2118",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: "100%",
        height: "100%"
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
          sim.togglePause(true);
        });
        canvas.addEventListener("webglcontextrestored", () => {
          sim.togglePause(false);
        });
      }
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const stepDt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(stepDt);
        }
        ui.sync();
      },
      pause() {
        sim.togglePause(true);
      },
      resume() {
        sim.togglePause(false);
      },
      start() {
        sim.startGame();
      },
      restart() {
        sim.restartGame();
      },
      selectTool(tool) {
        sim.setSelectedTool(tool);
      },
      applyTool(col, row, tool) {
        return sim.applyTool(col, row, tool);
      },
      executeTrade(tradeId) {
        return sim.executeTrade(tradeId);
      },
      toggleExchange(open) {
        ui.toggleExchange(open);
      }
    };
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVBQR3N3VS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvRmFybVNjZW5lLnRzIiwgIi4uL3NyYy9jb25maWcudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgRmFybVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvRmFybVNjZW5lJztcbmltcG9ydCB7IEZhcm1TaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgVG9vbElkIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBHYW1lVUkgfSBmcm9tICcuL3VpJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gQ29udGludWUgd2l0aCBmYWxsYmFjayBzZXJpZiBpZiBmb250IGxvYWRpbmcgaXMgaW50ZXJydXB0ZWRcbiAgICB9XG4gIH1cblxuICBjb25zdCBzaW0gPSBuZXcgRmFybVNpbXVsYXRpb24oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgR2FtZUF1ZGlvKCk7XG4gIGNvbnN0IHVpID0gbmV3IEdhbWVVSShzaW0sIGF1ZGlvKTtcblxuICBjb25zdCBzY2VuZSA9IG5ldyBGYXJtU2NlbmUoc2ltLCBhdWRpbywgKHRpbGUpID0+IHVpLnVwZGF0ZUhvdmVySW5zcGVjdG9yKHRpbGUpKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMyYjIxMTgnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6ICcxMDAlJyxcbiAgICAgIGhlaWdodDogJzEwMCUnLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW3NjZW5lXSxcbiAgfSk7XG5cbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNpbS50b2dnbGVQYXVzZSh0cnVlKTtcbiAgICAgIH0pO1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dHJlc3RvcmVkJywgKCkgPT4ge1xuICAgICAgICBzaW0udG9nZ2xlUGF1c2UoZmFsc2UpO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nIGFuZCBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICBjb25zdCBzdGVwRHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoc3RlcER0KTtcbiAgICAgIH1cbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnRvZ2dsZVBhdXNlKHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnRvZ2dsZVBhdXNlKGZhbHNlKTtcbiAgICB9LFxuICAgIHN0YXJ0KCkge1xuICAgICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0sXG4gICAgcmVzdGFydCgpIHtcbiAgICAgIHNpbS5yZXN0YXJ0R2FtZSgpO1xuICAgIH0sXG4gICAgc2VsZWN0VG9vbCh0b29sOiBUb29sSWQpIHtcbiAgICAgIHNpbS5zZXRTZWxlY3RlZFRvb2wodG9vbCk7XG4gICAgfSxcbiAgICBhcHBseVRvb2woY29sOiBudW1iZXIsIHJvdzogbnVtYmVyLCB0b29sPzogVG9vbElkKSB7XG4gICAgICByZXR1cm4gc2ltLmFwcGx5VG9vbChjb2wsIHJvdywgdG9vbCk7XG4gICAgfSxcbiAgICBleGVjdXRlVHJhZGUodHJhZGVJZDogc3RyaW5nKSB7XG4gICAgICByZXR1cm4gc2ltLmV4ZWN1dGVUcmFkZSh0cmFkZUlkKTtcbiAgICB9LFxuICAgIHRvZ2dsZUV4Y2hhbmdlKG9wZW4/OiBib29sZWFuKSB7XG4gICAgICB1aS50b2dnbGVFeGNoYW5nZShvcGVuKTtcbiAgICB9LFxuICB9O1xufVxuXG5ib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5jb25zdCBUUkFDS1M6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fcGxhaW5zLm1wMycsXG4gIHBsb3c6ICdhc3NldHMvYXVkaW8vc2Z4X3Bsb3cud2F2JyxcbiAgcGxhbnQ6ICdhc3NldHMvYXVkaW8vc2Z4X3BsYW50LndhdicsXG4gIHRyZWU6ICdhc3NldHMvYXVkaW8vc2Z4X3RyZWUud2F2JyxcbiAgbXVsY2g6ICdhc3NldHMvYXVkaW8vc2Z4X211bGNoLndhdicsXG4gIHRyYWRlOiAnYXNzZXRzL2F1ZGlvL3NmeF90cmFkZS53YXYnLFxuICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgc2Vhc29uOiAnYXNzZXRzL2F1ZGlvL3NmeF9zZWFzb24ud2F2JyxcbiAgd2luZDogJ2Fzc2V0cy9hdWRpby9zZnhfd2luZC53YXYnLFxuICByYWluOiAnYXNzZXRzL2F1ZGlvL3NmeF9yYWluLndhdicsXG4gIGxvY3VzdDogJ2Fzc2V0cy9hdWRpby9zZnhfbG9jdXN0LndhdicsXG4gIHZpY3Rvcnk6ICdhc3NldHMvYXVkaW8vc2Z4X3ZpY3Rvcnkud2F2JyxcbiAgZGVmZWF0OiAnYXNzZXRzL2F1ZGlvL3NmeF9kZWZlYXQud2F2Jyxcbn07XG5cbmV4cG9ydCBjbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM2LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdyb290c19hZ2FpbnN0X3dpbmRfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1NSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyB1bmxvY2tBbmRTdGFydCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkge1xuICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoVFJBQ0tTKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KGtleToga2V5b2YgdHlwZW9mIFRSQUNLUywgdm9sdW1lID0gMC43KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNiB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBHUklEX0NPTFMsIEdSSURfUk9XUywgV0lORF9WRUNUT1JTIH0gZnJvbSAnLi4vY29uZmlnJztcbmltcG9ydCB0eXBlIHsgRmFybVNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBUaWxlRGF0YSwgVG9vbElkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgVGlsZVZpc3VhbCB7XG4gIGJnOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHRyZWU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgbXVsY2g6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgY29sOiBudW1iZXI7XG4gIHJvdzogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgRHVzdFBhcnRpY2xlIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHNpemU6IG51bWJlcjtcbiAgYWxwaGE6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBMb2N1c3RWaXN1YWwge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgd29iYmxlUGhhc2U6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIEZhcm1TY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogRmFybVNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW8hOiBHYW1lQXVkaW87XG4gIHByaXZhdGUgb25Ib3ZlclRpbGU/OiAodGlsZTogVGlsZURhdGEgfCBudWxsKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgYmFja2Ryb3AhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgYm9hcmRGcmFtZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0aWxlVmlzdWFsczogVGlsZVZpc3VhbFtdID0gW107XG4gIHByaXZhdGUgb3ZlcmxheUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB3ZWF0aGVyR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHN0b3JtVmVpbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgYWdyb25vbWlzdCE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBsb2N1c3RzOiBMb2N1c3RWaXN1YWxbXSA9IFtdO1xuICBwcml2YXRlIGR1c3RQYXJ0aWNsZXM6IER1c3RQYXJ0aWNsZVtdID0gW107XG5cbiAgcHJpdmF0ZSBib2FyZFggPSAwO1xuICBwcml2YXRlIGJvYXJkWSA9IDA7XG4gIHByaXZhdGUgdGlsZVNpemUgPSA2NDtcbiAgcHJpdmF0ZSBob3ZlckNvbCA9IC0xO1xuICBwcml2YXRlIGhvdmVyUm93ID0gLTE7XG4gIHByaXZhdGUgaXNQb2ludGVyRG93biA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RQYWludGVkS2V5ID0gJyc7XG4gIHByaXZhdGUgc2ltQ2xvY2sgPSAwO1xuICBwcml2YXRlIGFncm9UYXJnZXRYID0gMDtcbiAgcHJpdmF0ZSBhZ3JvVGFyZ2V0WSA9IDA7XG4gIHByaXZhdGUgd2luZFNwYXduQWNjID0gMDtcbiAgcHJpdmF0ZSBwYWRNb3ZlQ29vbGRvd24gPSAwO1xuICBwcml2YXRlIHBhZEJ0bkxhdGNoOiBSZWNvcmQ8bnVtYmVyLCBib29sZWFuPiA9IHt9O1xuXG4gIHByaXZhdGUgYm91bmRSZXNpemUgPSAoKSA9PiB0aGlzLmxheW91dCgpO1xuICBwcml2YXRlIGJvdW5kVGlsZVdvcmtlZCA9IChjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIHRvb2w6IFRvb2xJZCkgPT5cbiAgICB0aGlzLmhhbmRsZVRpbGVXb3JrZWQoY29sLCByb3csIHRvb2wpO1xuICBwcml2YXRlIGJvdW5kRmxvYXRpbmdUZXh0ID0gKGNvbDogbnVtYmVyLCByb3c6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKSA9PlxuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoY29sLCByb3csIHRleHQsIGNvbG9yKTtcbiAgcHJpdmF0ZSBib3VuZEhhemFyZFN0YXJ0ZWQgPSAodHlwZTogJ2JsaXp6YXJkJyB8ICdsb2N1c3QnIHwgJ2Zsb29kJykgPT5cbiAgICB0aGlzLmhhbmRsZUhhemFyZFN0YXJ0ZWQodHlwZSk7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgc2ltOiBGYXJtU2ltdWxhdGlvbixcbiAgICBhdWRpbzogR2FtZUF1ZGlvLFxuICAgIG9uSG92ZXJUaWxlPzogKHRpbGU6IFRpbGVEYXRhIHwgbnVsbCkgPT4gdm9pZFxuICApIHtcbiAgICBzdXBlcih7IGtleTogJ0Zhcm1TY2VuZScgfSk7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMub25Ib3ZlclRpbGUgPSBvbkhvdmVyVGlsZTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0KCk6IHZvaWQge1xuICAgIHRoaXMudGlsZVZpc3VhbHMgPSBbXTtcbiAgICB0aGlzLmxvY3VzdHMgPSBbXTtcbiAgICB0aGlzLmR1c3RQYXJ0aWNsZXMgPSBbXTtcbiAgICB0aGlzLmhvdmVyQ29sID0gLTE7XG4gICAgdGhpcy5ob3ZlclJvdyA9IC0xO1xuICAgIHRoaXMuaXNQb2ludGVyRG93biA9IGZhbHNlO1xuICAgIHRoaXMubGFzdFBhaW50ZWRLZXkgPSAnJztcbiAgICB0aGlzLmFncm9UYXJnZXRYID0gMDtcbiAgICB0aGlzLmFncm9UYXJnZXRZID0gMDtcbiAgICB0aGlzLnNpbUNsb2NrID0gMDtcbiAgICB0aGlzLndpbmRTcGF3bkFjYyA9IDA7XG4gICAgdGhpcy5wYWRNb3ZlQ29vbGRvd24gPSAwO1xuICAgIHRoaXMucGFkQnRuTGF0Y2ggPSB7fTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGxhaW5zX2JhY2tkcm9wJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9wbGFpbnNfYmFja2Ryb3AucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0aWxlX2JhcmUnLCAnYXNzZXRzL3Nwcml0ZXMvdGlsZV9iYXJlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndGlsZV9jb250b3VyJywgJ2Fzc2V0cy9zcHJpdGVzL3RpbGVfY29udG91ci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RpbGVfc3RyaXAnLCAnYXNzZXRzL3Nwcml0ZXMvdGlsZV9zdHJpcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RpbGVfZ3Jhc3MnLCAnYXNzZXRzL3Nwcml0ZXMvdGlsZV9ncmFzcy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RpbGVfdHJlZXMnLCAnYXNzZXRzL3Nwcml0ZXMvdGlsZV90cmVlcy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RpbGVfbXVsY2gnLCAnYXNzZXRzL3Nwcml0ZXMvdGlsZV9tdWxjaC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Fncm9ub21pc3QnLCAnYXNzZXRzL3Nwcml0ZXMvYWdyb25vbWlzdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2xvY3VzdCcsICdhc3NldHMvc3ByaXRlcy9sb2N1c3QucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuYmFja2Ryb3AgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAncGxhaW5zX2JhY2tkcm9wJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLmJvYXJkRnJhbWUgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEpO1xuXG4gICAgLy8gQ3JlYXRlIDEweDggdGlsZSB2aXN1YWwgc3RhY2tcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3RpbGVfYmFyZScpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMik7XG4gICAgICAgIGNvbnN0IG11bGNoID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UoMCwgMCwgJ3RpbGVfbXVsY2gnKVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgICAgLnNldERlcHRoKDMpXG4gICAgICAgICAgLnNldEFscGhhKDAuODgpXG4gICAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICBjb25zdCB0cmVlID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UoMCwgMCwgJ3RpbGVfdHJlZXMnKVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgICAgLnNldERlcHRoKDQpXG4gICAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB0aGlzLnRpbGVWaXN1YWxzLnB1c2goeyBiZywgdHJlZSwgbXVsY2gsIGNvbDogYywgcm93OiByIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMub3ZlcmxheUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNSk7XG4gICAgdGhpcy5hZ3Jvbm9taXN0ID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2Fncm9ub21pc3QnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDYpO1xuICAgIHRoaXMud2VhdGhlckdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNyk7XG5cbiAgICAvLyBQb29sIG9mIGxvY3VzdCBzcHJpdGVzIGZvciBzd2FybSBldmVudHNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE2OyBpKyspIHtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgtMTAwLCAtMTAwLCAnbG9jdXN0JylcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldERlcHRoKDgpXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHRoaXMubG9jdXN0cy5wdXNoKHsgc3ByaXRlLCB2eDogMTIwLCB2eTogMjAsIHdvYmJsZVBoYXNlOiBpICogMC43IH0pO1xuICAgIH1cblxuICAgIHRoaXMuc3Rvcm1WZWlsID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgMTAwLCAxMDAsIDB4OGY0ZDFlLCAwKVxuICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgLnNldERlcHRoKDkpO1xuXG4gICAgdGhpcy5sYXlvdXQoKTtcblxuICAgIC8vIFBsYWNlIGFncm9ub21pc3QgYXQgc3RhcnRpbmcgcGxvdFxuICAgIGNvbnN0IHN0YXJ0UHQgPSB0aGlzLnRpbGVDZW50ZXIodGhpcy5zaW0ucGxheWVyUG9zLmNvbCwgdGhpcy5zaW0ucGxheWVyUG9zLnJvdyk7XG4gICAgdGhpcy5hZ3JvVGFyZ2V0WCA9IHN0YXJ0UHQueDtcbiAgICB0aGlzLmFncm9UYXJnZXRZID0gc3RhcnRQdC55O1xuICAgIHRoaXMuYWdyb25vbWlzdC5zZXRQb3NpdGlvbihzdGFydFB0LngsIHN0YXJ0UHQueSk7XG5cbiAgICAvLyBQb2ludGVyIGlucHV0IGZvciBjbGljayAmIGRyYWcgcGFpbnRpbmdcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICB0aGlzLmlzUG9pbnRlckRvd24gPSB0cnVlO1xuICAgICAgdGhpcy5sYXN0UGFpbnRlZEtleSA9ICcnO1xuICAgICAgdGhpcy5oYW5kbGVQb2ludGVyQXQocG9pbnRlci54LCBwb2ludGVyLnksIHRydWUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHRoaXMuaGFuZGxlUG9pbnRlckF0KHBvaW50ZXIueCwgcG9pbnRlci55LCB0aGlzLmlzUG9pbnRlckRvd24gJiYgcG9pbnRlci5pc0Rvd24pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgdGhpcy5pc1BvaW50ZXJEb3duID0gZmFsc2U7XG4gICAgICB0aGlzLmxhc3RQYWludGVkS2V5ID0gJyc7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplKTtcbiAgICB0aGlzLnNpbS5vbigndGlsZVdvcmtlZCcsIHRoaXMuYm91bmRUaWxlV29ya2VkKTtcbiAgICB0aGlzLnNpbS5vbignZmxvYXRpbmdUZXh0JywgdGhpcy5ib3VuZEZsb2F0aW5nVGV4dCk7XG4gICAgdGhpcy5zaW0ub24oJ2hhemFyZFN0YXJ0ZWQnLCB0aGlzLmJvdW5kSGF6YXJkU3RhcnRlZCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplKTtcbiAgICAgIHRoaXMuc2ltLm9mZigndGlsZVdvcmtlZCcsIHRoaXMuYm91bmRUaWxlV29ya2VkKTtcbiAgICAgIHRoaXMuc2ltLm9mZignZmxvYXRpbmdUZXh0JywgdGhpcy5ib3VuZEZsb2F0aW5nVGV4dCk7XG4gICAgICB0aGlzLnNpbS5vZmYoJ2hhemFyZFN0YXJ0ZWQnLCB0aGlzLmJvdW5kSGF6YXJkU3RhcnRlZCk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgbGF5b3V0KCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBpZiAodyA8PSAwIHx8IGggPD0gMCkgcmV0dXJuO1xuXG4gICAgLy8gQ292ZXIgdmlld3BvcnQgd2l0aCBwbGFpbnNfYmFja2Ryb3BcbiAgICB0aGlzLmJhY2tkcm9wLnNldFBvc2l0aW9uKHcgLyAyLCBoIC8gMik7XG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KHcgLyAyMDQ4LCBoIC8gMTAyNCk7XG4gICAgdGhpcy5iYWNrZHJvcC5zZXRTY2FsZShiZ1NjYWxlKTtcblxuICAgIHRoaXMuc3Rvcm1WZWlsLnNldFNpemUodywgaCk7XG5cbiAgICAvLyBSZXNlcnZlIGNsZWFuIHZlcnRpY2FsIHNhZmUgYmFuZHMgZm9yIHRvcCBIVUQgYW5kIGJvdHRvbSB0b29sIHBhbGV0dGVcbiAgICBjb25zdCBpc0NvbXBhY3QgPSB3IDw9IDkyMCB8fCBoIDw9IDUyMDtcbiAgICBjb25zdCB0b3BNYXJnaW4gPSBpc0NvbXBhY3QgPyA2OCA6IDg0O1xuICAgIGNvbnN0IGJvdHRvbU1hcmdpbiA9IGlzQ29tcGFjdCA/IDg0IDogMTMyO1xuICAgIGNvbnN0IHNpZGVNYXJnaW4gPSBpc0NvbXBhY3QgPyAxNiA6IDM2O1xuXG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMjAwLCB3IC0gc2lkZU1hcmdpbiAqIDIpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDE2MCwgaCAtIHRvcE1hcmdpbiAtIGJvdHRvbU1hcmdpbik7XG5cbiAgICB0aGlzLnRpbGVTaXplID0gTWF0aC5mbG9vcihNYXRoLm1pbihhdmFpbFcgLyBHUklEX0NPTFMsIGF2YWlsSCAvIEdSSURfUk9XUykpO1xuICAgIGNvbnN0IGJvYXJkVyA9IHRoaXMudGlsZVNpemUgKiBHUklEX0NPTFM7XG4gICAgY29uc3QgYm9hcmRIID0gdGhpcy50aWxlU2l6ZSAqIEdSSURfUk9XUztcblxuICAgIHRoaXMuYm9hcmRYID0gTWF0aC5mbG9vcigodyAtIGJvYXJkVykgLyAyKTtcbiAgICB0aGlzLmJvYXJkWSA9IE1hdGguZmxvb3IodG9wTWFyZ2luICsgKGF2YWlsSCAtIGJvYXJkSCkgLyAyKTtcblxuICAgIC8vIERyYXcgV1BBIHdvb2RjdXQgZnJhbWUgYXJvdW5kIGZhcm1sYW5kIGJvYXJkXG4gICAgdGhpcy5ib2FyZEZyYW1lLmNsZWFyKCk7XG4gICAgdGhpcy5ib2FyZEZyYW1lLmZpbGxTdHlsZSgweDFmMTkxNCwgMC45Mik7XG4gICAgdGhpcy5ib2FyZEZyYW1lLmZpbGxSb3VuZGVkUmVjdChcbiAgICAgIHRoaXMuYm9hcmRYIC0gMTAsXG4gICAgICB0aGlzLmJvYXJkWSAtIDEwLFxuICAgICAgYm9hcmRXICsgMjAsXG4gICAgICBib2FyZEggKyAyMCxcbiAgICAgIDZcbiAgICApO1xuICAgIHRoaXMuYm9hcmRGcmFtZS5saW5lU3R5bGUoMywgMHhjODhhMzYsIDEpO1xuICAgIHRoaXMuYm9hcmRGcmFtZS5zdHJva2VSb3VuZGVkUmVjdChcbiAgICAgIHRoaXMuYm9hcmRYIC0gMTAsXG4gICAgICB0aGlzLmJvYXJkWSAtIDEwLFxuICAgICAgYm9hcmRXICsgMjAsXG4gICAgICBib2FyZEggKyAyMCxcbiAgICAgIDZcbiAgICApO1xuICAgIHRoaXMuYm9hcmRGcmFtZS5saW5lU3R5bGUoMSwgMHhmNGVhZDIsIDAuMzUpO1xuICAgIHRoaXMuYm9hcmRGcmFtZS5zdHJva2VSZWN0KHRoaXMuYm9hcmRYIC0gMiwgdGhpcy5ib2FyZFkgLSAyLCBib2FyZFcgKyA0LCBib2FyZEggKyA0KTtcblxuICAgIC8vIFBvc2l0aW9uIHRpbGUgdmlzdWFsc1xuICAgIGZvciAoY29uc3QgdHYgb2YgdGhpcy50aWxlVmlzdWFscykge1xuICAgICAgY29uc3QgY3ggPSB0aGlzLmJvYXJkWCArICh0di5jb2wgKyAwLjUpICogdGhpcy50aWxlU2l6ZTtcbiAgICAgIGNvbnN0IGN5ID0gdGhpcy5ib2FyZFkgKyAodHYucm93ICsgMC41KSAqIHRoaXMudGlsZVNpemU7XG4gICAgICB0di5iZy5zZXRQb3NpdGlvbihjeCwgY3kpLnNldERpc3BsYXlTaXplKHRoaXMudGlsZVNpemUgLSAxLCB0aGlzLnRpbGVTaXplIC0gMSk7XG4gICAgICB0di5tdWxjaC5zZXRQb3NpdGlvbihjeCwgY3kpLnNldERpc3BsYXlTaXplKHRoaXMudGlsZVNpemUgKiAwLjksIHRoaXMudGlsZVNpemUgKiAwLjkpO1xuICAgICAgdHYudHJlZS5zZXRQb3NpdGlvbihjeCwgY3kpLnNldERpc3BsYXlTaXplKHRoaXMudGlsZVNpemUgKiAwLjkyLCB0aGlzLnRpbGVTaXplICogMC45Mik7XG4gICAgfVxuXG4gICAgY29uc3QgYWdyb1NjYWxlID0gKHRoaXMudGlsZVNpemUgKiAwLjcyKSAvIDI1NjtcbiAgICB0aGlzLmFncm9ub21pc3Quc2V0U2NhbGUoYWdyb1NjYWxlKTtcbiAgICBjb25zdCBwdCA9IHRoaXMudGlsZUNlbnRlcih0aGlzLnNpbS5wbGF5ZXJQb3MuY29sLCB0aGlzLnNpbS5wbGF5ZXJQb3Mucm93KTtcbiAgICB0aGlzLmFncm9UYXJnZXRYID0gcHQueDtcbiAgICB0aGlzLmFncm9UYXJnZXRZID0gcHQueTtcbiAgICBpZiAodGhpcy5hZ3Jvbm9taXN0LnggPT09IDAgJiYgdGhpcy5hZ3Jvbm9taXN0LnkgPT09IDApIHtcbiAgICAgIHRoaXMuYWdyb25vbWlzdC5zZXRQb3NpdGlvbihwdC54LCBwdC55KTtcbiAgICB9XG5cbiAgICBjb25zdCBsb2N1c3RTY2FsZSA9ICh0aGlzLnRpbGVTaXplICogMC41NSkgLyAyNTY7XG4gICAgZm9yIChjb25zdCBsIG9mIHRoaXMubG9jdXN0cykge1xuICAgICAgbC5zcHJpdGUuc2V0U2NhbGUobG9jdXN0U2NhbGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdGlsZUNlbnRlcihjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLmJvYXJkWCArIChjb2wgKyAwLjUpICogdGhpcy50aWxlU2l6ZSxcbiAgICAgIHk6IHRoaXMuYm9hcmRZICsgKHJvdyArIDAuNSkgKiB0aGlzLnRpbGVTaXplLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVBvaW50ZXJBdChweDogbnVtYmVyLCBweTogbnVtYmVyLCBzaG91bGRQYWludDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGNvbCA9IE1hdGguZmxvb3IoKHB4IC0gdGhpcy5ib2FyZFgpIC8gdGhpcy50aWxlU2l6ZSk7XG4gICAgY29uc3Qgcm93ID0gTWF0aC5mbG9vcigocHkgLSB0aGlzLmJvYXJkWSkgLyB0aGlzLnRpbGVTaXplKTtcbiAgICBpZiAoY29sID49IDAgJiYgY29sIDwgR1JJRF9DT0xTICYmIHJvdyA+PSAwICYmIHJvdyA8IEdSSURfUk9XUykge1xuICAgICAgdGhpcy5ob3ZlckNvbCA9IGNvbDtcbiAgICAgIHRoaXMuaG92ZXJSb3cgPSByb3c7XG4gICAgICBjb25zdCB0aWxlID0gdGhpcy5zaW0uZ2V0VGlsZShjb2wsIHJvdykgPz8gbnVsbDtcbiAgICAgIHRoaXMub25Ib3ZlclRpbGU/Lih0aWxlKTtcblxuICAgICAgaWYgKHNob3VsZFBhaW50ICYmIHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIGNvbnN0IGtleSA9IGAke2NvbH0sJHtyb3d9YDtcbiAgICAgICAgaWYgKGtleSAhPT0gdGhpcy5sYXN0UGFpbnRlZEtleSkge1xuICAgICAgICAgIHRoaXMubGFzdFBhaW50ZWRLZXkgPSBrZXk7XG4gICAgICAgICAgdGhpcy5zaW0uYXBwbHlUb29sKGNvbCwgcm93KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmhvdmVyQ29sID0gLTE7XG4gICAgICB0aGlzLmhvdmVyUm93ID0gLTE7XG4gICAgICB0aGlzLm9uSG92ZXJUaWxlPy4obnVsbCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVUaWxlV29ya2VkKGNvbDogbnVtYmVyLCByb3c6IG51bWJlciwgdG9vbDogVG9vbElkKTogdm9pZCB7XG4gICAgY29uc3QgcHQgPSB0aGlzLnRpbGVDZW50ZXIoY29sLCByb3cpO1xuICAgIHRoaXMuYWdyb1RhcmdldFggPSBwdC54O1xuICAgIHRoaXMuYWdyb1RhcmdldFkgPSBwdC55O1xuXG4gICAgLy8gRmFjZSBhZ3Jvbm9taXN0IHRvd2FyZCB3b3JrIHRpbGVcbiAgICBjb25zdCBhbmdsZSA9IFBoYXNlci5NYXRoLkFuZ2xlLkJldHdlZW4odGhpcy5hZ3Jvbm9taXN0LngsIHRoaXMuYWdyb25vbWlzdC55LCBwdC54LCBwdC55KTtcbiAgICBpZiAoUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLmFncm9ub21pc3QueCwgdGhpcy5hZ3Jvbm9taXN0LnksIHB0LngsIHB0LnkpID4gNCkge1xuICAgICAgdGhpcy5hZ3Jvbm9taXN0LnNldFJvdGF0aW9uKGFuZ2xlKTtcbiAgICB9XG5cbiAgICAvLyBQbGF5IG1hdGNoZWQgU0ZYXG4gICAgaWYgKHRvb2wgPT09ICdjb250b3VyJykgdGhpcy5hdWRpby5wbGF5KCdwbG93JywgMC43KTtcbiAgICBlbHNlIGlmICh0b29sID09PSAndHJlZXMnKSB0aGlzLmF1ZGlvLnBsYXkoJ3RyZWUnLCAwLjc4KTtcbiAgICBlbHNlIGlmICh0b29sID09PSAnbXVsY2gnKSB0aGlzLmF1ZGlvLnBsYXkoJ211bGNoJywgMC43Mik7XG4gICAgZWxzZSB0aGlzLmF1ZGlvLnBsYXkoJ3BsYW50JywgMC43KTtcblxuICAgIC8vIFN1YnRsZSB0YWN0aWxlIHZpYnJhdGlvbiBvbiBtb2JpbGVcbiAgICBpZiAodHlwZW9mIG5hdmlnYXRvciAhPT0gJ3VuZGVmaW5lZCcgJiYgbmF2aWdhdG9yLnZpYnJhdGUpIHtcbiAgICAgIG5hdmlnYXRvci52aWJyYXRlKDEyKTtcbiAgICB9XG5cbiAgICAvLyBCdXJzdCBvZiBzb2lsL2xlYWYgcGFydGljbGVzXG4gICAgY29uc3QgYnVyc3RDb2xvciA9XG4gICAgICB0b29sID09PSAndHJlZXMnIHx8IHRvb2wgPT09ICdncmFzcydcbiAgICAgICAgPyAweDVlZTM4Y1xuICAgICAgICA6IHRvb2wgPT09ICdtdWxjaCdcbiAgICAgICAgICA/IDB4ZjJkMDZiXG4gICAgICAgICAgOiAweGQ0OWE1YTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDg7IGkrKykge1xuICAgICAgY29uc3QgYSA9IChNYXRoLlBJICogMiAqIGkpIC8gOCArIE1hdGgucmFuZG9tKCkgKiAwLjQ7XG4gICAgICBjb25zdCBzcGQgPSAyNSArIE1hdGgucmFuZG9tKCkgKiA0NTtcbiAgICAgIHRoaXMuZHVzdFBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgeDogcHQueCxcbiAgICAgICAgeTogcHQueSxcbiAgICAgICAgdng6IE1hdGguY29zKGEpICogc3BkLFxuICAgICAgICB2eTogTWF0aC5zaW4oYSkgKiBzcGQsXG4gICAgICAgIHNpemU6IDMgKyBNYXRoLnJhbmRvbSgpICogMyxcbiAgICAgICAgYWxwaGE6IDAuOSxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjIsXG4gICAgICAgIGNvbG9yOiBidXJzdENvbG9yLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVIYXphcmRTdGFydGVkKHR5cGU6ICdibGl6emFyZCcgfCAnbG9jdXN0JyB8ICdmbG9vZCcpOiB2b2lkIHtcbiAgICBpZiAodHlwZSA9PT0gJ2JsaXp6YXJkJykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCd3aW5kJywgMC44NSk7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyNjAsIDAuMDA0KTtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09ICdmbG9vZCcpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgncmFpbicsIDAuODUpO1xuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gJ2xvY3VzdCcpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnbG9jdXN0JywgMC44KTtcbiAgICAgIC8vIFNwYXduIGxvY3VzdCB3YXZlIGFsb25nIHVwd2luZCBlZGdlXG4gICAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5sb2N1c3RzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGwgPSB0aGlzLmxvY3VzdHNbaV07XG4gICAgICAgIGwuc3ByaXRlLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIGwuc3ByaXRlLnNldFBvc2l0aW9uKFxuICAgICAgICAgIHRoaXMuYm9hcmRYIC0gNjAgLSBNYXRoLnJhbmRvbSgpICogMTQwLFxuICAgICAgICAgIHRoaXMuYm9hcmRZICsgTWF0aC5yYW5kb20oKSAqICh0aGlzLnRpbGVTaXplICogR1JJRF9ST1dTKVxuICAgICAgICApO1xuICAgICAgICBsLnZ4ID0gMTM1ICsgTWF0aC5yYW5kb20oKSAqIDkwO1xuICAgICAgICBsLnZ5ID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNDU7XG4gICAgICAgIGlmICh3IDwgMTAwIHx8IGggPCAxMDApIGNvbnRpbnVlO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBwdCA9IHRoaXMudGlsZUNlbnRlcihjb2wsIHJvdyk7XG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQocHQueCwgcHQueSAtIHRoaXMudGlsZVNpemUgKiAwLjIyLCB0ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogYCR7TWF0aC5tYXgoMTIsIE1hdGguZmxvb3IodGhpcy50aWxlU2l6ZSAqIDAuMjIpKX1weGAsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzFmMTkxNCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDEwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBsYWJlbCxcbiAgICAgIHk6IHB0LnkgLSB0aGlzLnRpbGVTaXplICogMC43MixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDk1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IGxhYmVsLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGFNczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YU1zIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5zaW1DbG9jayArPSBkdDtcblxuICAgIC8vIFN0ZXAgc2ltdWxhdGlvblxuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuXG4gICAgLy8gUG9sbCBoYXJkd2FyZSBnYW1lcGFkIGlmIGNvbm5lY3RlZFxuICAgIHRoaXMucG9sbEdhbWVwYWQoZHQpO1xuXG4gICAgLy8gU21vb3RobHkgZ2xpZGUgYWdyb25vbWlzdCB0b3dhcmQgdGFyZ2V0IHRpbGVcbiAgICBjb25zdCBsZXJwID0gTWF0aC5taW4oMSwgZHQgKiAxMCk7XG4gICAgdGhpcy5hZ3Jvbm9taXN0LnggPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy5hZ3Jvbm9taXN0LngsIHRoaXMuYWdyb1RhcmdldFgsIGxlcnApO1xuICAgIHRoaXMuYWdyb25vbWlzdC55ID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuYWdyb25vbWlzdC55LCB0aGlzLmFncm9UYXJnZXRZLCBsZXJwKTtcblxuICAgIC8vIER5bmFtaWMgV1BBIGF0bW9zcGhlcmUgdGludCBvbiBiYWNrZHJvcCAoc2VwaWEgb2NocmUgLT4gd2FybSBlbWVyYWxkIHN1bmxpZ2h0KVxuICAgIGNvbnN0IGF2Z0ZlcnQgPSB0aGlzLnNpbS5nZXRBdmVyYWdlRmVydGlsaXR5KCk7XG4gICAgY29uc3QgdEhlYWx0aCA9IFBoYXNlci5NYXRoLkNsYW1wKChhdmdGZXJ0IC0gMjUpIC8gNTAsIDAsIDEpO1xuICAgIGNvbnN0IGJnUiA9IE1hdGgucm91bmQoUGhhc2VyLk1hdGguTGluZWFyKDIxMCwgMjMyLCB0SGVhbHRoKSk7XG4gICAgY29uc3QgYmdHID0gTWF0aC5yb3VuZChQaGFzZXIuTWF0aC5MaW5lYXIoMTU0LCAyNDUsIHRIZWFsdGgpKTtcbiAgICBjb25zdCBiZ0IgPSBNYXRoLnJvdW5kKFBoYXNlci5NYXRoLkxpbmVhcigxMDQsIDIxMiwgdEhlYWx0aCkpO1xuICAgIHRoaXMuYmFja2Ryb3Auc2V0VGludChQaGFzZXIuRGlzcGxheS5Db2xvci5HZXRDb2xvcihiZ1IsIGJnRywgYmdCKSk7XG5cbiAgICAvLyBVcGRhdGUgdGlsZSBzcHJpdGVzICYgb3ZlcmxheSBpbmRpY2F0b3JzXG4gICAgdGhpcy5yZW5kZXJUaWxlc0FuZE92ZXJsYXlzKCk7XG5cbiAgICAvLyBVcGRhdGUgd2VhdGhlciBwYXJ0aWNsZXMsIGxvY3VzdHMsIGFuZCBzdG9ybSB2ZWlsXG4gICAgdGhpcy5yZW5kZXJXZWF0aGVyKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVGlsZXNBbmRPdmVybGF5cygpOiB2b2lkIHtcbiAgICBjb25zdCBnZnggPSB0aGlzLm92ZXJsYXlHZng7XG4gICAgZ2Z4LmNsZWFyKCk7XG5cbiAgICBjb25zdCB3aW5kVmVjID0gV0lORF9WRUNUT1JTW3RoaXMuc2ltLmN1cnJlbnRTZWFzb24ud2luZERpcl07XG4gICAgY29uc3QgaXNOb3J0aFdpbmQgPSB0aGlzLnNpbS5jdXJyZW50U2Vhc29uLndpbmREaXIgPT09ICdOJztcblxuICAgIGZvciAoY29uc3QgdHYgb2YgdGhpcy50aWxlVmlzdWFscykge1xuICAgICAgY29uc3QgdGlsZSA9IHRoaXMuc2ltLmdldFRpbGUodHYuY29sLCB0di5yb3cpO1xuICAgICAgaWYgKCF0aWxlKSBjb250aW51ZTtcblxuICAgICAgLy8gUGljayBncm91bmQgdGV4dHVyZVxuICAgICAgbGV0IHRleCA9ICd0aWxlX2JhcmUnO1xuICAgICAgaWYgKHRpbGUucHJhY3RpY2UgPT09ICdjb250b3VyJykgdGV4ID0gJ3RpbGVfY29udG91cic7XG4gICAgICBlbHNlIGlmICh0aWxlLnByYWN0aWNlID09PSAnc3RyaXAnKSB0ZXggPSAndGlsZV9zdHJpcCc7XG4gICAgICBlbHNlIGlmICh0aWxlLnByYWN0aWNlID09PSAnZ3Jhc3MnIHx8IHRpbGUucHJhY3RpY2UgPT09ICd0cmVlcycpIHRleCA9ICd0aWxlX2dyYXNzJztcbiAgICAgIGlmICh0di5iZy50ZXh0dXJlLmtleSAhPT0gdGV4KSB7XG4gICAgICAgIHR2LmJnLnNldFRleHR1cmUodGV4KTtcbiAgICAgIH1cblxuICAgICAgLy8gVGludCBncm91bmQgZHluYW1pY2FsbHkgYnkgdG9wc29pbCBmZXJ0aWxpdHkgJiBoYXphcmRzXG4gICAgICBpZiAodGlsZS5wcmFjdGljZSA9PT0gJ2hhcmRwYW4nKSB7XG4gICAgICAgIHR2LmJnLnNldFRpbnQoMHg5Yjg3NzUpOyAvLyBwYWxlIHBhcmNoZWQgaGFyZHBhbiBhc2hcbiAgICAgIH0gZWxzZSBpZiAodGlsZS5sb2N1c3RGbGFzaCA+IDApIHtcbiAgICAgICAgdHYuYmcuc2V0VGludCgweGU4ZDI0Yyk7XG4gICAgICB9IGVsc2UgaWYgKHRpbGUuZmxvb2RGbGFzaCA+IDApIHtcbiAgICAgICAgdHYuYmcuc2V0VGludCgweDdjYzRlOCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBTdWJ0bGUgZW5yaWNobWVudCBmcm9tIGR1c3R5IG9jaHJlIChsb3cgdG9wc29pbCkgdG8gdmlicmFudCBmdWxsIHRvbmUgKGhpZ2ggdG9wc29pbClcbiAgICAgICAgY29uc3QgZiA9IFBoYXNlci5NYXRoLkNsYW1wKHRpbGUudG9wc29pbCAvIDg1LCAwLCAxKTtcbiAgICAgICAgY29uc3QgciA9IE1hdGgucm91bmQoUGhhc2VyLk1hdGguTGluZWFyKDE5OCwgMjU1LCBmKSk7XG4gICAgICAgIGNvbnN0IGcgPSBNYXRoLnJvdW5kKFBoYXNlci5NYXRoLkxpbmVhcigxNjgsIDI1NSwgZikpO1xuICAgICAgICBjb25zdCBiID0gTWF0aC5yb3VuZChQaGFzZXIuTWF0aC5MaW5lYXIoMTM0LCAyNDUsIGYpKTtcbiAgICAgICAgdHYuYmcuc2V0VGludChQaGFzZXIuRGlzcGxheS5Db2xvci5HZXRDb2xvcihyLCBnLCBiKSk7XG4gICAgICB9XG5cbiAgICAgIC8vIFRyZWUgc2hlbHRlcmJlbHQgb3ZlcmxheVxuICAgICAgdHYudHJlZS5zZXRWaXNpYmxlKHRpbGUucHJhY3RpY2UgPT09ICd0cmVlcycpO1xuICAgICAgaWYgKHRpbGUucHJhY3RpY2UgPT09ICd0cmVlcycpIHtcbiAgICAgICAgdHYudHJlZS5zZXRSb3RhdGlvbihpc05vcnRoV2luZCA/IE1hdGguUEkgLyAyIDogMCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFN0dWJibGUgbXVsY2ggb3ZlcmxheVxuICAgICAgdHYubXVsY2guc2V0VmlzaWJsZSh0aWxlLm11bGNoVGltZXIgPiAwICYmIHRpbGUucHJhY3RpY2UgIT09ICd0cmVlcycpO1xuICAgICAgaWYgKHRpbGUubXVsY2hUaW1lciA+IDApIHtcbiAgICAgICAgdHYubXVsY2guc2V0QWxwaGEoTWF0aC5taW4oMC44OCwgMC4zNSArICh0aWxlLm11bGNoVGltZXIgLyAxMCkgKiAwLjUzKSk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHR4ID0gdGhpcy5ib2FyZFggKyB0di5jb2wgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgY29uc3QgdHkgPSB0aGlzLmJvYXJkWSArIHR2LnJvdyAqIHRoaXMudGlsZVNpemU7XG5cbiAgICAgIC8vIFN1YnRsZSBlbWVyYWxkIHdpbmQtc2hhZG93IHRpbnQgb24gc2hlbHRlcmVkIHBsb3RzXG4gICAgICBpZiAodGlsZS5zaGVsdGVyTGV2ZWwgPiAwICYmIHRpbGUucHJhY3RpY2UgIT09ICd0cmVlcycpIHtcbiAgICAgICAgZ2Z4LmZpbGxTdHlsZSgweDQ2YzI3NiwgMC4wOCAqIHRpbGUuc2hlbHRlckxldmVsKTtcbiAgICAgICAgZ2Z4LmZpbGxSZWN0KHR4ICsgMSwgdHkgKyAxLCB0aGlzLnRpbGVTaXplIC0gMiwgdGhpcy50aWxlU2l6ZSAtIDIpO1xuICAgICAgfVxuXG4gICAgICAvLyBIYXJkcGFuIFggY3JhY2sgaW5kaWNhdG9yXG4gICAgICBpZiAodGlsZS5wcmFjdGljZSA9PT0gJ2hhcmRwYW4nKSB7XG4gICAgICAgIGdmeC5saW5lU3R5bGUoMiwgMHg0ZDJhMWIsIDAuNyk7XG4gICAgICAgIGdmeC5zdHJva2VSZWN0KHR4ICsgMywgdHkgKyAzLCB0aGlzLnRpbGVTaXplIC0gNiwgdGhpcy50aWxlU2l6ZSAtIDYpO1xuICAgICAgfVxuXG4gICAgICAvLyBDb21wYWN0IGJvdHRvbSBmZXJ0aWxpdHkgYmFyIGluc2lkZSBlYWNoIHRpbGVcbiAgICAgIGNvbnN0IGJhclcgPSB0aGlzLnRpbGVTaXplIC0gMTA7XG4gICAgICBjb25zdCBiYXJIID0gTWF0aC5tYXgoMywgTWF0aC5mbG9vcih0aGlzLnRpbGVTaXplICogMC4wNzUpKTtcbiAgICAgIGNvbnN0IGJ4ID0gdHggKyA1O1xuICAgICAgY29uc3QgYnkgPSB0eSArIHRoaXMudGlsZVNpemUgLSBiYXJIIC0gNDtcbiAgICAgIGdmeC5maWxsU3R5bGUoMHgxNDBmMGMsIDAuNjUpO1xuICAgICAgZ2Z4LmZpbGxSZWN0KGJ4LCBieSwgYmFyVywgYmFySCk7XG5cbiAgICAgIGNvbnN0IGZpbGxDb2xvciA9XG4gICAgICAgIHRpbGUudG9wc29pbCA+PSA2NSA/IDB4NWVlMzhjIDogdGlsZS50b3Bzb2lsID49IDM1ID8gMHhlNWIyNDQgOiAweGUwNTgzZTtcbiAgICAgIGdmeC5maWxsU3R5bGUoZmlsbENvbG9yLCAwLjk1KTtcbiAgICAgIGdmeC5maWxsUmVjdChieCwgYnksIE1hdGgubWF4KDEsIChiYXJXICogdGlsZS50b3Bzb2lsKSAvIDEwMCksIGJhckgpO1xuXG4gICAgICAvLyBUaW55IG1vaXN0dXJlIGluZGljYXRvciBwaXAgaW4gdG9wLXJpZ2h0IGNvcm5lclxuICAgICAgaWYgKHRpbGUubW9pc3R1cmUgPj0gMjUpIHtcbiAgICAgICAgY29uc3QgbUFscGhhID0gUGhhc2VyLk1hdGguQ2xhbXAodGlsZS5tb2lzdHVyZSAvIDEwMCwgMC4zLCAwLjk1KTtcbiAgICAgICAgZ2Z4LmZpbGxTdHlsZSgweDZlYzNlOCwgbUFscGhhKTtcbiAgICAgICAgZ2Z4LmZpbGxDaXJjbGUodHggKyB0aGlzLnRpbGVTaXplIC0gOCwgdHkgKyA4LCBNYXRoLm1heCgyLjUsIHRoaXMudGlsZVNpemUgKiAwLjA1NSkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEhvdmVyIGhpZ2hsaWdodCArIDMtdGlsZSB3aW5kIHNoYWRvdyBwcmV2aWV3IGZvciBTaGVsdGVyYmVsdCB0b29sXG4gICAgaWYgKHRoaXMuaG92ZXJDb2wgPj0gMCAmJiB0aGlzLmhvdmVyUm93ID49IDAgJiYgdGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIGNvbnN0IGh4ID0gdGhpcy5ib2FyZFggKyB0aGlzLmhvdmVyQ29sICogdGhpcy50aWxlU2l6ZTtcbiAgICAgIGNvbnN0IGh5ID0gdGhpcy5ib2FyZFkgKyB0aGlzLmhvdmVyUm93ICogdGhpcy50aWxlU2l6ZTtcbiAgICAgIGdmeC5saW5lU3R5bGUoMywgMHhmNGVhZDIsIDAuOTUpO1xuICAgICAgZ2Z4LnN0cm9rZVJlY3QoaHggKyAyLCBoeSArIDIsIHRoaXMudGlsZVNpemUgLSA0LCB0aGlzLnRpbGVTaXplIC0gNCk7XG5cbiAgICAgIGlmICh0aGlzLnNpbS5zZWxlY3RlZFRvb2wgPT09ICd0cmVlcycpIHtcbiAgICAgICAgZm9yIChsZXQgZGlzdCA9IDE7IGRpc3QgPD0gMzsgZGlzdCsrKSB7XG4gICAgICAgICAgY29uc3Qgc2MgPSB0aGlzLmhvdmVyQ29sICsgd2luZFZlYy5keCAqIGRpc3Q7XG4gICAgICAgICAgY29uc3Qgc3IgPSB0aGlzLmhvdmVyUm93ICsgd2luZFZlYy5keSAqIGRpc3Q7XG4gICAgICAgICAgaWYgKHNjID49IDAgJiYgc2MgPCBHUklEX0NPTFMgJiYgc3IgPj0gMCAmJiBzciA8IEdSSURfUk9XUykge1xuICAgICAgICAgICAgY29uc3Qgc3ggPSB0aGlzLmJvYXJkWCArIHNjICogdGhpcy50aWxlU2l6ZTtcbiAgICAgICAgICAgIGNvbnN0IHN5ID0gdGhpcy5ib2FyZFkgKyBzciAqIHRoaXMudGlsZVNpemU7XG4gICAgICAgICAgICBnZnguZmlsbFN0eWxlKDB4NWVlMzhjLCAwLjI0IC0gZGlzdCAqIDAuMDUpO1xuICAgICAgICAgICAgZ2Z4LmZpbGxSZWN0KHN4ICsgMiwgc3kgKyAyLCB0aGlzLnRpbGVTaXplIC0gNCwgdGhpcy50aWxlU2l6ZSAtIDQpO1xuICAgICAgICAgICAgZ2Z4LmxpbmVTdHlsZSgyLCAweDVlZTM4YywgMC42NSk7XG4gICAgICAgICAgICBnZnguc3Ryb2tlUmVjdChzeCArIDIsIHN5ICsgMiwgdGhpcy50aWxlU2l6ZSAtIDQsIHRoaXMudGlsZVNpemUgLSA0KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcldlYXRoZXIoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHdlYXRoZXIgPSB0aGlzLnNpbS5hY3RpdmVXZWF0aGVyO1xuICAgIGNvbnN0IHdpbmRWZWMgPSBXSU5EX1ZFQ1RPUlNbdGhpcy5zaW0uY3VycmVudFNlYXNvbi53aW5kRGlyXTtcbiAgICBjb25zdCB3aW5kU3BkID0gdGhpcy5zaW0uY3VycmVudFdpbmRNcGggKiA1LjI7XG4gICAgY29uc3QgYm9hcmRXID0gdGhpcy50aWxlU2l6ZSAqIEdSSURfQ09MUztcbiAgICBjb25zdCBib2FyZEggPSB0aGlzLnRpbGVTaXplICogR1JJRF9ST1dTO1xuXG4gICAgLy8gU3Rvcm0gdmVpbCB0aW50ICYgb3BhY2l0eVxuICAgIGxldCB0YXJnZXRWZWlsQWxwaGEgPSAwO1xuICAgIGxldCB2ZWlsQ29sb3IgPSAweDhmNGQxZTtcbiAgICBpZiAod2VhdGhlciA9PT0gJ2JsaXp6YXJkJykge1xuICAgICAgdGFyZ2V0VmVpbEFscGhhID0gMC4yNiArIE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiA0LjUpICogMC4wNTtcbiAgICAgIHZlaWxDb2xvciA9IDB4N2EzYjE0O1xuICAgIH0gZWxzZSBpZiAod2VhdGhlciA9PT0gJ2Zsb29kJykge1xuICAgICAgdGFyZ2V0VmVpbEFscGhhID0gMC4xNjtcbiAgICAgIHZlaWxDb2xvciA9IDB4MjI0YTYzO1xuICAgIH0gZWxzZSBpZiAod2VhdGhlciA9PT0gJ2xvY3VzdCcpIHtcbiAgICAgIHRhcmdldFZlaWxBbHBoYSA9IDAuMTI7XG4gICAgICB2ZWlsQ29sb3IgPSAweDZiNWQxZTtcbiAgICB9XG4gICAgdGhpcy5zdG9ybVZlaWwuc2V0RmlsbFN0eWxlKHZlaWxDb2xvciwgdGFyZ2V0VmVpbEFscGhhKTtcblxuICAgIC8vIFNwYXduIGFtYmllbnQgd2luZC9kdXN0IG9yIHJhaW4gcGFydGljbGVzXG4gICAgY29uc3Qgc3Bhd25SYXRlID0gd2VhdGhlciA9PT0gJ2JsaXp6YXJkJyA/IDk1IDogd2VhdGhlciA9PT0gJ2Zsb29kJyA/IDc1IDogMjI7XG4gICAgdGhpcy53aW5kU3Bhd25BY2MgKz0gZHQgKiBzcGF3blJhdGU7XG4gICAgd2hpbGUgKHRoaXMud2luZFNwYXduQWNjID49IDEpIHtcbiAgICAgIHRoaXMud2luZFNwYXduQWNjIC09IDE7XG4gICAgICBpZiAodGhpcy5kdXN0UGFydGljbGVzLmxlbmd0aCA+IDIyMCkgYnJlYWs7XG5cbiAgICAgIGlmICh3ZWF0aGVyID09PSAnZmxvb2QnKSB7XG4gICAgICAgIHRoaXMuZHVzdFBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgICB4OiB0aGlzLmJvYXJkWCArIE1hdGgucmFuZG9tKCkgKiBib2FyZFcsXG4gICAgICAgICAgeTogdGhpcy5ib2FyZFkgLSAxMiArIE1hdGgucmFuZG9tKCkgKiAoYm9hcmRIICogMC42KSxcbiAgICAgICAgICB2eDogd2luZFZlYy5keCAqIDcwICsgMzUsXG4gICAgICAgICAgdnk6IDI4MCArIE1hdGgucmFuZG9tKCkgKiA5MCxcbiAgICAgICAgICBzaXplOiAyLFxuICAgICAgICAgIGFscGhhOiAwLjcyLFxuICAgICAgICAgIGxpZmU6IDAsXG4gICAgICAgICAgbWF4TGlmZTogMC41NSxcbiAgICAgICAgICBjb2xvcjogMHg5YWQ3ZjUsXG4gICAgICAgIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUGljayByYW5kb20gcG9pbnQgb24gYm9hcmQ7IGJhcmUgZXJvZGluZyB0aWxlcyBraWNrIHVwIGhlYXZpZXIgb2NocmUgZHVzdFxuICAgICAgICBjb25zdCByeCA9IHRoaXMuYm9hcmRYICsgTWF0aC5yYW5kb20oKSAqIGJvYXJkVztcbiAgICAgICAgY29uc3QgcnkgPSB0aGlzLmJvYXJkWSArIE1hdGgucmFuZG9tKCkgKiBib2FyZEg7XG4gICAgICAgIGNvbnN0IGNvbCA9IE1hdGguZmxvb3IoKHJ4IC0gdGhpcy5ib2FyZFgpIC8gdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgIGNvbnN0IHJvdyA9IE1hdGguZmxvb3IoKHJ5IC0gdGhpcy5ib2FyZFkpIC8gdGhpcy50aWxlU2l6ZSk7XG4gICAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLnNpbS5nZXRUaWxlKGNvbCwgcm93KTtcbiAgICAgICAgY29uc3QgZXhwID0gdGlsZSA/IHRpbGUud2luZEV4cG9zdXJlIDogMTtcbiAgICAgICAgY29uc3QgaXNFcm9kaW5nID0gdGlsZSAmJiB0aWxlLmVyb2RpbmdSYXRlID4gMC4zNTtcblxuICAgICAgICB0aGlzLmR1c3RQYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgICAgeDogcngsXG4gICAgICAgICAgeTogcnksXG4gICAgICAgICAgdng6ICh3aW5kVmVjLmR4ID09PSAwID8gMC4xNSA6IHdpbmRWZWMuZHgpICogd2luZFNwZCAqICgwLjQ1ICsgMC41NSAqIGV4cCksXG4gICAgICAgICAgdnk6ICh3aW5kVmVjLmR5ID09PSAwID8gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4yNSA6IHdpbmRWZWMuZHkpICogd2luZFNwZCAqICgwLjQ1ICsgMC41NSAqIGV4cCksXG4gICAgICAgICAgc2l6ZTogaXNFcm9kaW5nIHx8IHdlYXRoZXIgPT09ICdibGl6emFyZCcgPyAzLjUgKyBNYXRoLnJhbmRvbSgpICogNCA6IDIgKyBNYXRoLnJhbmRvbSgpICogMixcbiAgICAgICAgICBhbHBoYTogd2VhdGhlciA9PT0gJ2JsaXp6YXJkJyA/IDAuNjUgOiBpc0Vyb2RpbmcgPyAwLjU1IDogMC4yNixcbiAgICAgICAgICBsaWZlOiAwLFxuICAgICAgICAgIG1heExpZmU6IDAuNzUgKyBNYXRoLnJhbmRvbSgpICogMC42NSxcbiAgICAgICAgICBjb2xvcjogd2VhdGhlciA9PT0gJ2JsaXp6YXJkJyA/IDB4YzQ3YjNiIDogaXNFcm9kaW5nID8gMHhkOWExNWIgOiAweGY0ZWFkMixcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRHJhdyAmIHN0ZXAgcGFydGljbGVzXG4gICAgY29uc3Qgd2cgPSB0aGlzLndlYXRoZXJHZng7XG4gICAgd2cuY2xlYXIoKTtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5kdXN0UGFydGljbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5kdXN0UGFydGljbGVzW2ldO1xuICAgICAgcC5saWZlICs9IGR0O1xuICAgICAgaWYgKHAubGlmZSA+PSBwLm1heExpZmUpIHtcbiAgICAgICAgdGhpcy5kdXN0UGFydGljbGVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBwLnggKz0gcC52eCAqIGR0O1xuICAgICAgcC55ICs9IHAudnkgKiBkdDtcbiAgICAgIGNvbnN0IGZhZGUgPSBNYXRoLnNpbigocC5saWZlIC8gcC5tYXhMaWZlKSAqIE1hdGguUEkpO1xuICAgICAgY29uc3QgYSA9IHAuYWxwaGEgKiBmYWRlO1xuXG4gICAgICBpZiAod2VhdGhlciA9PT0gJ2Zsb29kJyAmJiBwLmNvbG9yID09PSAweDlhZDdmNSkge1xuICAgICAgICB3Zy5saW5lU3R5bGUoMS44LCBwLmNvbG9yLCBhKTtcbiAgICAgICAgd2cubGluZUJldHdlZW4ocC54LCBwLnksIHAueCAtIHAudnggKiAwLjA0LCBwLnkgLSBwLnZ5ICogMC4wNCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB3Zy5saW5lU3R5bGUocC5zaXplICogMC41NSwgcC5jb2xvciwgYSk7XG4gICAgICAgIHdnLmxpbmVCZXR3ZWVuKHAueCwgcC55LCBwLnggLSBwLnZ4ICogMC4wNTUsIHAueSAtIHAudnkgKiAwLjA1NSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIGxvY3VzdCBzd2FybSBzcHJpdGVzXG4gICAgY29uc3Qgc2hvd0xvY3VzdHMgPSB3ZWF0aGVyID09PSAnbG9jdXN0JztcbiAgICBmb3IgKGNvbnN0IGwgb2YgdGhpcy5sb2N1c3RzKSB7XG4gICAgICBpZiAoIXNob3dMb2N1c3RzKSB7XG4gICAgICAgIGwuc3ByaXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGwuc3ByaXRlLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICBsLndvYmJsZVBoYXNlICs9IGR0ICogMTE7XG4gICAgICBsLnNwcml0ZS54ICs9IGwudnggKiBkdDtcbiAgICAgIGwuc3ByaXRlLnkgKz0gKGwudnkgKyBNYXRoLnNpbihsLndvYmJsZVBoYXNlKSAqIDQ4KSAqIGR0O1xuICAgICAgY29uc3QgZmx5QW5nbGUgPSBNYXRoLmF0YW4yKGwudnksIGwudngpO1xuICAgICAgbC5zcHJpdGUuc2V0Um90YXRpb24oZmx5QW5nbGUgKyBNYXRoLlBJIC8gMik7XG5cbiAgICAgIGlmIChsLnNwcml0ZS54ID4gdGhpcy5ib2FyZFggKyBib2FyZFcgKyA4MCkge1xuICAgICAgICBsLnNwcml0ZS54ID0gdGhpcy5ib2FyZFggLSA2MCAtIE1hdGgucmFuZG9tKCkgKiA4MDtcbiAgICAgICAgbC5zcHJpdGUueSA9IHRoaXMuYm9hcmRZICsgTWF0aC5yYW5kb20oKSAqIGJvYXJkSDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBvbGxHYW1lcGFkKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycgfHwgdHlwZW9mIG5hdmlnYXRvciA9PT0gJ3VuZGVmaW5lZCcgfHwgIW5hdmlnYXRvci5nZXRHYW1lcGFkcykge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCk7XG4gICAgY29uc3QgcGFkID0gcGFkcz8uWzBdO1xuICAgIGlmICghcGFkKSByZXR1cm47XG5cbiAgICB0aGlzLnBhZE1vdmVDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMucGFkTW92ZUNvb2xkb3duIC0gZHQpO1xuICAgIGNvbnN0IGF4WCA9IHBhZC5heGVzWzBdID8/IDA7XG4gICAgY29uc3QgYXhZID0gcGFkLmF4ZXNbMV0gPz8gMDtcbiAgICBjb25zdCBkUmlnaHQgPSBwYWQuYnV0dG9uc1sxNV0/LnByZXNzZWQgfHwgYXhYID4gMC41O1xuICAgIGNvbnN0IGRMZWZ0ID0gcGFkLmJ1dHRvbnNbMTRdPy5wcmVzc2VkIHx8IGF4WCA8IC0wLjU7XG4gICAgY29uc3QgZERvd24gPSBwYWQuYnV0dG9uc1sxM10/LnByZXNzZWQgfHwgYXhZID4gMC41O1xuICAgIGNvbnN0IGRVcCA9IHBhZC5idXR0b25zWzEyXT8ucHJlc3NlZCB8fCBheFkgPCAtMC41O1xuXG4gICAgaWYgKHRoaXMucGFkTW92ZUNvb2xkb3duIDw9IDAgJiYgKGRSaWdodCB8fCBkTGVmdCB8fCBkRG93biB8fCBkVXApKSB7XG4gICAgICBpZiAodGhpcy5ob3ZlckNvbCA8IDApIHtcbiAgICAgICAgdGhpcy5ob3ZlckNvbCA9IHRoaXMuc2ltLnBsYXllclBvcy5jb2w7XG4gICAgICAgIHRoaXMuaG92ZXJSb3cgPSB0aGlzLnNpbS5wbGF5ZXJQb3Mucm93O1xuICAgICAgfVxuICAgICAgaWYgKGRSaWdodCkgdGhpcy5ob3ZlckNvbCA9IE1hdGgubWluKEdSSURfQ09MUyAtIDEsIHRoaXMuaG92ZXJDb2wgKyAxKTtcbiAgICAgIGlmIChkTGVmdCkgdGhpcy5ob3ZlckNvbCA9IE1hdGgubWF4KDAsIHRoaXMuaG92ZXJDb2wgLSAxKTtcbiAgICAgIGlmIChkRG93bikgdGhpcy5ob3ZlclJvdyA9IE1hdGgubWluKEdSSURfUk9XUyAtIDEsIHRoaXMuaG92ZXJSb3cgKyAxKTtcbiAgICAgIGlmIChkVXApIHRoaXMuaG92ZXJSb3cgPSBNYXRoLm1heCgwLCB0aGlzLmhvdmVyUm93IC0gMSk7XG4gICAgICB0aGlzLm9uSG92ZXJUaWxlPy4odGhpcy5zaW0uZ2V0VGlsZSh0aGlzLmhvdmVyQ29sLCB0aGlzLmhvdmVyUm93KSA/PyBudWxsKTtcbiAgICAgIHRoaXMucGFkTW92ZUNvb2xkb3duID0gMC4xNjtcbiAgICB9XG5cbiAgICBjb25zdCBwcmVzc2VkT25jZSA9IChpZHg6IG51bWJlcik6IGJvb2xlYW4gPT4ge1xuICAgICAgY29uc3Qgbm93ID0gQm9vbGVhbihwYWQuYnV0dG9uc1tpZHhdPy5wcmVzc2VkKTtcbiAgICAgIGNvbnN0IHByZXYgPSBCb29sZWFuKHRoaXMucGFkQnRuTGF0Y2hbaWR4XSk7XG4gICAgICB0aGlzLnBhZEJ0bkxhdGNoW2lkeF0gPSBub3c7XG4gICAgICByZXR1cm4gbm93ICYmICFwcmV2O1xuICAgIH07XG5cbiAgICBpZiAocHJlc3NlZE9uY2UoMCkgJiYgdGhpcy5ob3ZlckNvbCA+PSAwICYmIHRoaXMuaG92ZXJSb3cgPj0gMCkge1xuICAgICAgdGhpcy5zaW0uYXBwbHlUb29sKHRoaXMuaG92ZXJDb2wsIHRoaXMuaG92ZXJSb3cpO1xuICAgIH1cbiAgICBpZiAocHJlc3NlZE9uY2UoNCkgfHwgcHJlc3NlZE9uY2UoNSkpIHtcbiAgICAgIGNvbnN0IG9yZGVyOiBUb29sSWRbXSA9IFsnY29udG91cicsICdzdHJpcCcsICdncmFzcycsICd0cmVlcycsICdtdWxjaCddO1xuICAgICAgY29uc3QgY3VyID0gb3JkZXIuaW5kZXhPZih0aGlzLnNpbS5zZWxlY3RlZFRvb2wpO1xuICAgICAgY29uc3QgbmV4dCA9IChjdXIgKyAocHJlc3NlZE9uY2UoNSkgPyAxIDogLTEpICsgb3JkZXIubGVuZ3RoKSAlIG9yZGVyLmxlbmd0aDtcbiAgICAgIHRoaXMuc2ltLnNldFNlbGVjdGVkVG9vbChvcmRlcltuZXh0XSk7XG4gICAgfVxuICAgIGlmIChwcmVzc2VkT25jZSg5KSkge1xuICAgICAgdGhpcy5zaW0udG9nZ2xlUGF1c2UoKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IFNlYXNvbkRlZiwgVG9vbERlZiwgVHJhZGVPZmZlciwgV2luZERpciB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgR1JJRF9DT0xTID0gMTA7XG5leHBvcnQgY29uc3QgR1JJRF9ST1dTID0gODtcbmV4cG9ydCBjb25zdCBUT1RBTF9USUxFUyA9IEdSSURfQ09MUyAqIEdSSURfUk9XUztcblxuZXhwb3J0IGNvbnN0IFRBUkdFVF9GRVJUSUxJVFkgPSA2NTsgLy8gJSBhdmVyYWdlIHRvcHNvaWwgbmVlZGVkIGFmdGVyIFNlYXNvbiA1XG5leHBvcnQgY29uc3QgTUFYX0hBUkRQQU5fVElMRVMgPSAyNDsgLy8gMzAlIG9mIDgwIHBsb3RzID0gRHVzdCBCb3dsIGxvc3NcbmV4cG9ydCBjb25zdCBNVUxDSF9EVVJBVElPTiA9IDI2OyAvLyBzZWNvbmRzIG9mIHN0b3JtIGFuY2hvcmluZ1xuXG5leHBvcnQgY29uc3QgV0lORF9WRUNUT1JTOiBSZWNvcmQ8V2luZERpciwgeyBkeDogbnVtYmVyOyBkeTogbnVtYmVyOyBkZWc6IG51bWJlciB9PiA9IHtcbiAgVzogeyBkeDogMSwgZHk6IDAsIGRlZzogMCB9LCAvLyBibG93cyBXZXN0IC0+IEVhc3RcbiAgTlc6IHsgZHg6IDEsIGR5OiAxLCBkZWc6IDQ1IH0sIC8vIGJsb3dzIE5XIC0+IFNFXG4gIFNXOiB7IGR4OiAxLCBkeTogLTEsIGRlZzogLTQ1IH0sIC8vIGJsb3dzIFNXIC0+IE5FXG4gIE46IHsgZHg6IDAsIGR5OiAxLCBkZWc6IDkwIH0sIC8vIGJsb3dzIE5vcnRoIC0+IFNvdXRoXG4gIEU6IHsgZHg6IC0xLCBkeTogMCwgZGVnOiAxODAgfSwgLy8gYmxvd3MgRWFzdCAtPiBXZXN0XG59O1xuXG5leHBvcnQgY29uc3QgVE9PTFM6IFRvb2xEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnY29udG91cicsXG4gICAga2V5OiAnMScsXG4gICAgbmFtZTogJ0NvbnRvdXIgUGxvdycsXG4gICAgc2hvcnREZXNjOiAnLTYwJSB3aW5kIFx1MjAyMiB0cmFwcyBmbG9vZCB3YXRlcicsXG4gICAgY29zdDogeyBob3VyczogMSwgdHJhY3RvcjogMSB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdzdHJpcCcsXG4gICAga2V5OiAnMicsXG4gICAgbmFtZTogJ1N0cmlwIENyb3AnLFxuICAgIHNob3J0RGVzYzogJ1lpZWxkcyBzdGFsa3MgJiBzZWVkcyBcdTIwMjIgK2ZlcnRpbGl0eScsXG4gICAgY29zdDogeyBob3VyczogMiwgc2VlZHM6IDIgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ3Jhc3MnLFxuICAgIGtleTogJzMnLFxuICAgIG5hbWU6ICdDb3ZlciBHcmFzcycsXG4gICAgc2hvcnREZXNjOiAnSGVhbHMgdG9wc29pbCBcdTIwMjIgcmVjbGFpbXMgaGFyZHBhbicsXG4gICAgY29zdDogeyBob3VyczogMSwgc2VlZHM6IDIgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAndHJlZXMnLFxuICAgIGtleTogJzQnLFxuICAgIG5hbWU6ICdTaGVsdGVyYmVsdCcsXG4gICAgc2hvcnREZXNjOiAnQmxvY2tzIHdpbmQgMyB0aWxlcyBkb3dud2luZCcsXG4gICAgY29zdDogeyBob3VyczogMywgc2VlZHM6IDMgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbXVsY2gnLFxuICAgIGtleTogJzUnLFxuICAgIG5hbWU6ICdTdHViYmxlIE11bGNoJyxcbiAgICBzaG9ydERlc2M6ICdJbnN0YW50IC05MCUgc3Rvcm0gZXJvc2lvbicsXG4gICAgY29zdDogeyBzdGFsa3M6IDEgfSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBUUkFERVM6IFRyYWRlT2ZmZXJbXSA9IFtcbiAge1xuICAgIGlkOiAncmVwYWlyX2Zvcl9ob3VycycsXG4gICAgdGl0bGU6ICdQb29sIE5laWdoYm9yc1x1MjAxOSBMYWJvcicsXG4gICAgZGV0YWlsOiAnVHJhZGUgMiBUcmFjdG9yIFJlcGFpcnMgXHUyMTkyICs2IFZvbHVudGVlciBIb3VycycsXG4gICAgZ2l2ZTogeyB0cmFjdG9yOiAyIH0sXG4gICAgcmVjZWl2ZTogeyBob3VyczogNiB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdyZXBhaXJfZm9yX3NlZWRzJyxcbiAgICB0aXRsZTogJ1NlZWQgQ28tb3AgT3ZlcmhhdWwnLFxuICAgIGRldGFpbDogJ1RyYWRlIDIgVHJhY3RvciBSZXBhaXJzIFx1MjE5MiArNiBTZWVkcyAmIFNhcGxpbmdzJyxcbiAgICBnaXZlOiB7IHRyYWN0b3I6IDIgfSxcbiAgICByZWNlaXZlOiB7IHNlZWRzOiA2IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hvdXJzX2Zvcl9zdGFsa3MnLFxuICAgIHRpdGxlOiAnU2FsdmFnZSAmIEJhbGUgU29yZ2h1bScsXG4gICAgZGV0YWlsOiAnVHJhZGUgMiBWb2x1bnRlZXIgSG91cnMgXHUyMTkyICs1IENyb3AgU3RhbGtzJyxcbiAgICBnaXZlOiB7IGhvdXJzOiAyIH0sXG4gICAgcmVjZWl2ZTogeyBzdGFsa3M6IDUgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnaG91cnNfZm9yX3Njc19ncmFudCcsXG4gICAgdGl0bGU6ICdTQ1MgRGVtb25zdHJhdGlvbiBQbG90JyxcbiAgICBkZXRhaWw6ICdUcmFkZSAzIFZvbHVudGVlciBIb3VycyBcdTIxOTIgKzMgVHJhY3RvciBSZXBhaXJzICYgKzMgU2VlZHMnLFxuICAgIGdpdmU6IHsgaG91cnM6IDMgfSxcbiAgICByZWNlaXZlOiB7IHRyYWN0b3I6IDMsIHNlZWRzOiAzIH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N0YWxrc19mb3Jfc2VlZHMnLFxuICAgIHRpdGxlOiAnQ291bnR5IEZvZGRlciBCYXJ0ZXInLFxuICAgIGRldGFpbDogJ1RyYWRlIDMgQ3JvcCBTdGFsa3MgXHUyMTkyICs0IFNlZWRzICYgU2FwbGluZ3MnLFxuICAgIGdpdmU6IHsgc3RhbGtzOiAzIH0sXG4gICAgcmVjZWl2ZTogeyBzZWVkczogNCB9LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNFQVNPTlM6IFNlYXNvbkRlZltdID0gW1xuICB7XG4gICAgaW5kZXg6IDEsXG4gICAgbmFtZTogJ1NwcmluZyAxOTM1JyxcbiAgICBzdWJ0aXRsZTogJ0RyeSBXZXN0ZXJsaWVzJyxcbiAgICBkdXJhdGlvbjogMzgsXG4gICAgd2luZERpcjogJ1cnLFxuICAgIGJhc2VXaW5kTXBoOiAyMCxcbiAgICBkcm91Z2h0RmFjdG9yOiAxLjAsXG4gICAgYWxsb3RtZW50OiB7IGhvdXJzOiAyMCwgdHJhY3RvcjogMTAsIHNlZWRzOiAyMCwgc3RhbGtzOiAxMCB9LFxuICAgIGhhemFyZHM6IFtcbiAgICAgIHtcbiAgICAgICAgdHlwZTogJ2JsaXp6YXJkJyxcbiAgICAgICAgc3RhcnRBdDogMTYsXG4gICAgICAgIGR1cmF0aW9uOiAxMSxcbiAgICAgICAgaGVhZGxpbmU6ICdEVVNUIFNRVUFMTCBGUk9NIFRIRSBXRVNUIScsXG4gICAgICAgIGRldGFpbDogJ0JhcmUgc29pbCBpcyBibG93aW5nIGF3YXkhIEFuY2hvciBsb29zZSBwbG90cyB3aXRoIFN0dWJibGUgTXVsY2ggb3IgcGxhbnQgdXB3aW5kIFNoZWx0ZXJiZWx0cy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDIsXG4gICAgbmFtZTogJ1N1bW1lciAxOTM1JyxcbiAgICBzdWJ0aXRsZTogJ0JsYWNrIFN1bmRheSBEcm91Z2h0JyxcbiAgICBkdXJhdGlvbjogNDAsXG4gICAgd2luZERpcjogJ05XJyxcbiAgICBiYXNlV2luZE1waDogMjYsXG4gICAgZHJvdWdodEZhY3RvcjogMS4zNSxcbiAgICBhbGxvdG1lbnQ6IHsgaG91cnM6IDEwLCB0cmFjdG9yOiA1LCBzZWVkczogMTAsIHN0YWxrczogNCB9LFxuICAgIGhhemFyZHM6IFtcbiAgICAgIHtcbiAgICAgICAgdHlwZTogJ2JsaXp6YXJkJyxcbiAgICAgICAgc3RhcnRBdDogMTIsXG4gICAgICAgIGR1cmF0aW9uOiAxNSxcbiAgICAgICAgaGVhZGxpbmU6ICdCTEFDSyBCTElaWkFSRCBXQVJOSU5HIScsXG4gICAgICAgIGRldGFpbDogJ05vcnRod2VzdCBnYWxlcyBleGNlZWQgNTUgTVBIISBEZXBsb3kgU3R1YmJsZSBNdWxjaCBvbiBleHBvc2VkIGJhcmUgZWFydGguJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGluZGV4OiAzLFxuICAgIG5hbWU6ICdBdXR1bW4gMTkzNScsXG4gICAgc3VidGl0bGU6ICdMb2N1c3QgU2tpZXMnLFxuICAgIGR1cmF0aW9uOiA0MCxcbiAgICB3aW5kRGlyOiAnU1cnLFxuICAgIGJhc2VXaW5kTXBoOiAyMixcbiAgICBkcm91Z2h0RmFjdG9yOiAxLjEsXG4gICAgYWxsb3RtZW50OiB7IGhvdXJzOiAxMCwgdHJhY3RvcjogNSwgc2VlZHM6IDEwLCBzdGFsa3M6IDQgfSxcbiAgICBoYXphcmRzOiBbXG4gICAgICB7XG4gICAgICAgIHR5cGU6ICdsb2N1c3QnLFxuICAgICAgICBzdGFydEF0OiAxMCxcbiAgICAgICAgZHVyYXRpb246IDE0LFxuICAgICAgICBoZWFkbGluZTogJ0xPQ1VTVCBTV0FSTSBERVNDRU5ESU5HIScsXG4gICAgICAgIGRldGFpbDogJ1N3YXJtcyBhcmUgY2hld2luZyB1bnByb3RlY3RlZCBTdHJpcCBDcm9wcyAmIENvdmVyIEdyYXNzLiBTaGVsdGVyYmVsdHMgYW5kIE11bGNoIGhlbHAgYnVmZmVyIGRhbWFnZS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdHlwZTogJ2JsaXp6YXJkJyxcbiAgICAgICAgc3RhcnRBdDogMjgsXG4gICAgICAgIGR1cmF0aW9uOiA4LFxuICAgICAgICBoZWFkbGluZTogJ0FVVFVNTiBEVVNUIEZST05UIScsXG4gICAgICAgIGRldGFpbDogJ1NvdXRod2VzdCBndXN0cyBzd2VlcCBhY3Jvc3MgbmV3bHkgY2hld2VkIGZpZWxkcy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaW5kZXg6IDQsXG4gICAgbmFtZTogJ1NwcmluZyAxOTM2JyxcbiAgICBzdWJ0aXRsZTogJ0Nsb3VkYnVyc3QgJiBHYWxlJyxcbiAgICBkdXJhdGlvbjogNDAsXG4gICAgd2luZERpcjogJ04nLFxuICAgIGJhc2VXaW5kTXBoOiAyMSxcbiAgICBkcm91Z2h0RmFjdG9yOiAwLjksXG4gICAgYWxsb3RtZW50OiB7IGhvdXJzOiAxMSwgdHJhY3RvcjogNiwgc2VlZHM6IDExLCBzdGFsa3M6IDUgfSxcbiAgICBoYXphcmRzOiBbXG4gICAgICB7XG4gICAgICAgIHR5cGU6ICdmbG9vZCcsXG4gICAgICAgIHN0YXJ0QXQ6IDExLFxuICAgICAgICBkdXJhdGlvbjogMTMsXG4gICAgICAgIGhlYWRsaW5lOiAnRkxBU0ggRkxPT0QgVE9SUkVOVCEnLFxuICAgICAgICBkZXRhaWw6ICdIZWF2eSByYWlucyBnb3VnZSBiYXJlIHNvaWxcdTIwMTRidXQgQ29udG91ciBQbG93cyBhbmQgU3RyaXAgQ3JvcHMgdHJhcCB0aGUgd2F0ZXIgYW5kIHN1cmdlIGluIGZlcnRpbGl0eSEnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdHlwZTogJ2JsaXp6YXJkJyxcbiAgICAgICAgc3RhcnRBdDogMjksXG4gICAgICAgIGR1cmF0aW9uOiA4LFxuICAgICAgICBoZWFkbGluZTogJ05PUlRIRVJOIERSWSBHQUxFIScsXG4gICAgICAgIGRldGFpbDogJ0Zhc3Qgbm9ydGhlcm4gd2luZHMgdGVzdCB5b3VyIHNoZWx0ZXJiZWx0IHJvd3MuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGluZGV4OiA1LFxuICAgIG5hbWU6ICdTdW1tZXIgMTkzNicsXG4gICAgc3VidGl0bGU6ICdUaGUgRmluYWwgUmVja29uaW5nJyxcbiAgICBkdXJhdGlvbjogNDIsXG4gICAgd2luZERpcjogJ1cnLFxuICAgIGJhc2VXaW5kTXBoOiAyOCxcbiAgICBkcm91Z2h0RmFjdG9yOiAxLjMsXG4gICAgYWxsb3RtZW50OiB7IGhvdXJzOiAxMiwgdHJhY3RvcjogNiwgc2VlZHM6IDEyLCBzdGFsa3M6IDYgfSxcbiAgICBoYXphcmRzOiBbXG4gICAgICB7XG4gICAgICAgIHR5cGU6ICdibGl6emFyZCcsXG4gICAgICAgIHN0YXJ0QXQ6IDgsXG4gICAgICAgIGR1cmF0aW9uOiAxMyxcbiAgICAgICAgaGVhZGxpbmU6ICdHUkVBVCBCTEFDSyBCTElaWkFSRCEnLFxuICAgICAgICBkZXRhaWw6ICdIb2xkIHRoZSB0b3Bzb2lsISBSZWFjaCA2NSUrIGF2ZXJhZ2UgZmVydGlsaXR5IGJ5IHNlYXNvbiBlbmQgdG8gc2F2ZSB0aGUgZmFybS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdHlwZTogJ2xvY3VzdCcsXG4gICAgICAgIHN0YXJ0QXQ6IDI1LFxuICAgICAgICBkdXJhdGlvbjogNyxcbiAgICAgICAgaGVhZGxpbmU6ICdMQVRFIFNVTU1FUiBMT0NVU1RTIScsXG4gICAgICAgIGRldGFpbDogJ0EgZmluYWwgc3dhcm0gdGVzdHMgeW91ciByZXN0b3JlZCBjb3ZlciBncmFzcyBhbmQgY3JvcHMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHR5cGU6ICdmbG9vZCcsXG4gICAgICAgIHN0YXJ0QXQ6IDM0LFxuICAgICAgICBkdXJhdGlvbjogNixcbiAgICAgICAgaGVhZGxpbmU6ICdIQVJWRVNUIENMT1VEQlVSU1QhJyxcbiAgICAgICAgZGV0YWlsOiAnRmluYWwgaGVhdnkgcmFpbiByZXdhcmRzIHRlcnJhY2VkIGNvbnRvdXIgZmllbGRzIScsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBHUklEX0NPTFMsXG4gIEdSSURfUk9XUyxcbiAgTUFYX0hBUkRQQU5fVElMRVMsXG4gIE1VTENIX0RVUkFUSU9OLFxuICBTRUFTT05TLFxuICBUQVJHRVRfRkVSVElMSVRZLFxuICBUT09MUyxcbiAgVE9UQUxfVElMRVMsXG4gIFRSQURFUyxcbiAgV0lORF9WRUNUT1JTLFxufSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgdHlwZSB7XG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBQcmFjdGljZVR5cGUsXG4gIFJlc291cmNlcyxcbiAgU2Vhc29uRGVmLFxuICBTaW1FdmVudE1hcCxcbiAgVGlsZURhdGEsXG4gIFRvb2xJZCxcbiAgV2VhdGhlckV2ZW50VHlwZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBGYXJtU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW1FdmVudE1hcD4ge1xuICBwdWJsaWMgc2NyZWVuOiAndGl0bGUnIHwgJ3BsYXlpbmcnIHwgJ2dhbWVvdmVyJyA9ICd0aXRsZSc7XG4gIHB1YmxpYyB3b24gPSBmYWxzZTtcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuICBwdWJsaWMgc3BlZWQ6IDEgfCAyID0gMTtcbiAgcHVibGljIHNlbGVjdGVkVG9vbDogVG9vbElkID0gJ3RyZWVzJztcblxuICBwdWJsaWMgdGlsZXM6IFRpbGVEYXRhW10gPSBbXTtcbiAgcHVibGljIHJlc291cmNlczogUmVzb3VyY2VzID0geyBob3VyczogMTYsIHRyYWN0b3I6IDgsIHNlZWRzOiAxNiwgc3RhbGtzOiA4IH07XG5cbiAgcHVibGljIHNlYXNvbklkeCA9IDA7IC8vIDAuLjRcbiAgcHVibGljIHNlYXNvbkVsYXBzZWQgPSAwO1xuICBwdWJsaWMgdG90YWxFbGFwc2VkID0gMDtcbiAgcHVibGljIGFjdGl2ZVdlYXRoZXI6IFdlYXRoZXJFdmVudFR5cGUgPSAnY2xlYXInO1xuICBwdWJsaWMgY3VycmVudFdpbmRNcGggPSAxODtcbiAgcHVibGljIHBsYXllclBvcyA9IHsgY29sOiAyLCByb3c6IDQgfTtcblxuICBwcml2YXRlIHRyaWdnZXJlZEhhemFyZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHJpdmF0ZSBzdGFsa0FjYyA9IDA7XG4gIHByaXZhdGUgbG9jdXN0VGlja0FjYyA9IDA7XG4gIHByaXZhdGUgZmxvb2RUaWNrQWNjID0gMDtcbiAgcHJpdmF0ZSBzdGF0ZUVtaXRBY2MgPSAwO1xuICBwcml2YXRlIHJuZ1N0YXRlID0gMTkzNTA0MTQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLmluaXRHcmlkKCk7XG4gIH1cblxuICBwcml2YXRlIHJhbmQoKTogbnVtYmVyIHtcbiAgICAvLyBEZXRlcm1pbmlzdGljIG11bGJlcnJ5MzItbGlrZSBMQ0cgZm9yIHJlcHJvZHVjaWJsZSBzaW11bGF0aW9uc1xuICAgIHRoaXMucm5nU3RhdGUgPSAodGhpcy5ybmdTdGF0ZSAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gdGhpcy5ybmdTdGF0ZSAvIDQyOTQ5NjcyOTY7XG4gIH1cblxuICBwdWJsaWMgZ2V0IGN1cnJlbnRTZWFzb24oKTogU2Vhc29uRGVmIHtcbiAgICByZXR1cm4gU0VBU09OU1tNYXRoLm1pbih0aGlzLnNlYXNvbklkeCwgU0VBU09OUy5sZW5ndGggLSAxKV07XG4gIH1cblxuICBwdWJsaWMgZ2V0VGlsZShjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiBUaWxlRGF0YSB8IHVuZGVmaW5lZCB7XG4gICAgaWYgKGNvbCA8IDAgfHwgY29sID49IEdSSURfQ09MUyB8fCByb3cgPCAwIHx8IHJvdyA+PSBHUklEX1JPV1MpIHJldHVybiB1bmRlZmluZWQ7XG4gICAgcmV0dXJuIHRoaXMudGlsZXNbcm93ICogR1JJRF9DT0xTICsgY29sXTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0R3JpZCgpOiB2b2lkIHtcbiAgICB0aGlzLnJuZ1N0YXRlID0gMTkzNTA0MTQ7XG4gICAgdGhpcy50aWxlcyA9IFtdO1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgLy8gTW9zdGx5IGJhcmUgZGVlcC1wbG93ZWQgRHVzdCBCb3dsIGZpZWxkcywgd2l0aCBhIGNvdXBsZSBleGlzdGluZyBkZW1vbnN0cmF0aW9uIHBsb3RzXG4gICAgICAgIGxldCBwcmFjdGljZTogUHJhY3RpY2VUeXBlID0gJ2JhcmUnO1xuICAgICAgICBsZXQgdG9wc29pbCA9IDM2ICsgTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIDIyKTsgLy8gMzYuLjU3XG4gICAgICAgIGxldCBtb2lzdHVyZSA9IDI0ICsgTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIDIwKTsgLy8gMjQuLjQzXG5cbiAgICAgICAgaWYgKGMgPT09IDEgJiYgKHIgPT09IDIgfHwgciA9PT0gMykpIHtcbiAgICAgICAgICBwcmFjdGljZSA9ICd0cmVlcyc7XG4gICAgICAgICAgdG9wc29pbCA9IDY2O1xuICAgICAgICAgIG1vaXN0dXJlID0gNTU7XG4gICAgICAgIH0gZWxzZSBpZiAoYyA9PT0gMiAmJiByID09PSAyKSB7XG4gICAgICAgICAgcHJhY3RpY2UgPSAnY29udG91cic7XG4gICAgICAgICAgdG9wc29pbCA9IDU4O1xuICAgICAgICAgIG1vaXN0dXJlID0gNDg7XG4gICAgICAgIH0gZWxzZSBpZiAoYyA9PT0gMiAmJiByID09PSAzKSB7XG4gICAgICAgICAgcHJhY3RpY2UgPSAnc3RyaXAnO1xuICAgICAgICAgIHRvcHNvaWwgPSA2MDtcbiAgICAgICAgICBtb2lzdHVyZSA9IDQ2O1xuICAgICAgICB9IGVsc2UgaWYgKGMgPj0gNiAmJiByID49IDQgJiYgdGhpcy5yYW5kKCkgPCAwLjM1KSB7XG4gICAgICAgICAgLy8gRXh0cmEgcGFyY2hlZCBlYXN0ZXJuIHBhdGNoXG4gICAgICAgICAgdG9wc29pbCA9IDI0ICsgTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIDEyKTtcbiAgICAgICAgICBtb2lzdHVyZSA9IDE1ICsgTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIDEyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMudGlsZXMucHVzaCh7XG4gICAgICAgICAgY29sOiBjLFxuICAgICAgICAgIHJvdzogcixcbiAgICAgICAgICBwcmFjdGljZSxcbiAgICAgICAgICB0b3Bzb2lsLFxuICAgICAgICAgIG1vaXN0dXJlLFxuICAgICAgICAgIG11bGNoVGltZXI6IDAsXG4gICAgICAgICAgd2luZEV4cG9zdXJlOiAxLFxuICAgICAgICAgIHNoZWx0ZXJMZXZlbDogMCxcbiAgICAgICAgICBlcm9kaW5nUmF0ZTogMCxcbiAgICAgICAgICBsb2N1c3RGbGFzaDogMCxcbiAgICAgICAgICBmbG9vZEZsYXNoOiAwLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnNlYXNvbklkeCA9IDA7XG4gICAgdGhpcy5zZWFzb25FbGFwc2VkID0gMDtcbiAgICB0aGlzLnRvdGFsRWxhcHNlZCA9IDA7XG4gICAgdGhpcy5hY3RpdmVXZWF0aGVyID0gJ2NsZWFyJztcbiAgICB0aGlzLmN1cnJlbnRXaW5kTXBoID0gdGhpcy5jdXJyZW50U2Vhc29uLmJhc2VXaW5kTXBoO1xuICAgIHRoaXMucmVzb3VyY2VzID0geyAuLi5TRUFTT05TWzBdLmFsbG90bWVudCB9O1xuICAgIHRoaXMudHJpZ2dlcmVkSGF6YXJkcy5jbGVhcigpO1xuICAgIHRoaXMuc3RhbGtBY2MgPSAwO1xuICAgIHRoaXMubG9jdXN0VGlja0FjYyA9IDA7XG4gICAgdGhpcy5mbG9vZFRpY2tBY2MgPSAwO1xuICAgIHRoaXMud29uID0gZmFsc2U7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNwZWVkID0gMTtcbiAgICB0aGlzLnBsYXllclBvcyA9IHsgY29sOiAyLCByb3c6IDMgfTtcbiAgICB0aGlzLnJlY29tcHV0ZVdpbmRTaGFkb3dzKCk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuaW5pdEdyaWQoKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmVtaXQoXG4gICAgICAndG9hc3QnLFxuICAgICAgYFNFQVNPTiAxOiAke3RoaXMuY3VycmVudFNlYXNvbi5uYW1lLnRvVXBwZXJDYXNlKCl9YCxcbiAgICAgICdXZXN0ZXJseSB3aW5kcyBhcmUgcmlzaW5nLiBQbGFudCB1cHdpbmQgVHJlZSBTaGVsdGVyYmVsdHMgYW5kIENvbnRvdXIgUGxvdyBiYXJlIGZpZWxkcyEnLFxuICAgICAgJ25vcm1hbCdcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnc2Vhc29uQ2hhbmdlZCcsIDEpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5zdGFydEdhbWUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTZWxlY3RlZFRvb2wodG9vbDogVG9vbElkKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZFRvb2wgPSB0b29sO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlUGF1c2UoZm9yY2U/OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBmb3JjZSAhPT0gdW5kZWZpbmVkID8gZm9yY2UgOiAhdGhpcy5wYXVzZWQ7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVTcGVlZCgpOiB2b2lkIHtcbiAgICB0aGlzLnNwZWVkID0gdGhpcy5zcGVlZCA9PT0gMSA/IDIgOiAxO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwdWJsaWMgY2FuQWZmb3JkKGNvc3Q6IFBhcnRpYWw8UmVzb3VyY2VzPik6IGJvb2xlYW4ge1xuICAgIGlmICgoY29zdC5ob3VycyA/PyAwKSA+IHRoaXMucmVzb3VyY2VzLmhvdXJzKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKChjb3N0LnRyYWN0b3IgPz8gMCkgPiB0aGlzLnJlc291cmNlcy50cmFjdG9yKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKChjb3N0LnNlZWRzID8/IDApID4gdGhpcy5yZXNvdXJjZXMuc2VlZHMpIHJldHVybiBmYWxzZTtcbiAgICBpZiAoKGNvc3Quc3RhbGtzID8/IDApID4gdGhpcy5yZXNvdXJjZXMuc3RhbGtzKSByZXR1cm4gZmFsc2U7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHNwZW5kKGNvc3Q6IFBhcnRpYWw8UmVzb3VyY2VzPik6IHZvaWQge1xuICAgIHRoaXMucmVzb3VyY2VzLmhvdXJzIC09IGNvc3QuaG91cnMgPz8gMDtcbiAgICB0aGlzLnJlc291cmNlcy50cmFjdG9yIC09IGNvc3QudHJhY3RvciA/PyAwO1xuICAgIHRoaXMucmVzb3VyY2VzLnNlZWRzIC09IGNvc3Quc2VlZHMgPz8gMDtcbiAgICB0aGlzLnJlc291cmNlcy5zdGFsa3MgLT0gY29zdC5zdGFsa3MgPz8gMDtcbiAgfVxuXG4gIHByaXZhdGUgYWRkUmVzb3VyY2VzKGdhaW46IFBhcnRpYWw8UmVzb3VyY2VzPik6IHZvaWQge1xuICAgIHRoaXMucmVzb3VyY2VzLmhvdXJzICs9IGdhaW4uaG91cnMgPz8gMDtcbiAgICB0aGlzLnJlc291cmNlcy50cmFjdG9yICs9IGdhaW4udHJhY3RvciA/PyAwO1xuICAgIHRoaXMucmVzb3VyY2VzLnNlZWRzICs9IGdhaW4uc2VlZHMgPz8gMDtcbiAgICB0aGlzLnJlc291cmNlcy5zdGFsa3MgKz0gZ2Fpbi5zdGFsa3MgPz8gMDtcbiAgfVxuXG4gIHB1YmxpYyBhcHBseVRvb2woY29sOiBudW1iZXIsIHJvdzogbnVtYmVyLCB0b29sT3ZlcnJpZGU/OiBUb29sSWQpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHRpbGUgPSB0aGlzLmdldFRpbGUoY29sLCByb3cpO1xuICAgIGlmICghdGlsZSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgdG9vbElkID0gdG9vbE92ZXJyaWRlID8/IHRoaXMuc2VsZWN0ZWRUb29sO1xuICAgIGNvbnN0IGRlZiA9IFRPT0xTLmZpbmQoKHQpID0+IHQuaWQgPT09IHRvb2xJZCk7XG4gICAgaWYgKCFkZWYpIHJldHVybiBmYWxzZTtcblxuICAgIC8vIFZhbGlkYXRlIG1lYW5pbmdmdWwgYWN0aW9uIHNvIHBsYXllciBuZXZlciB3YXN0ZXMgcmVzb3VyY2VzXG4gICAgaWYgKHRvb2xJZCA9PT0gJ211bGNoJykge1xuICAgICAgaWYgKHRpbGUucHJhY3RpY2UgPT09ICd0cmVlcycgfHwgdGlsZS5tdWxjaFRpbWVyID4gTVVMQ0hfRFVSQVRJT04gKiAwLjY1KSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmICghdGhpcy5jYW5BZmZvcmQoZGVmLmNvc3QpKSByZXR1cm4gZmFsc2U7XG4gICAgICB0aGlzLnNwZW5kKGRlZi5jb3N0KTtcbiAgICAgIHRpbGUubXVsY2hUaW1lciA9IE1VTENIX0RVUkFUSU9OO1xuICAgICAgdGlsZS50b3Bzb2lsID0gTWF0aC5taW4oMTAwLCB0aWxlLnRvcHNvaWwgKyA2KTtcbiAgICAgIGlmICh0aWxlLnByYWN0aWNlID09PSAnaGFyZHBhbicgJiYgdGlsZS50b3Bzb2lsID49IDUpIHtcbiAgICAgICAgdGlsZS5wcmFjdGljZSA9ICdiYXJlJztcbiAgICAgIH1cbiAgICAgIHRoaXMucGxheWVyUG9zID0geyBjb2wsIHJvdyB9O1xuICAgICAgdGhpcy5lbWl0KCd0aWxlV29ya2VkJywgY29sLCByb3csIHRvb2xJZCk7XG4gICAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIGNvbCwgcm93LCAnTVVMQ0hFRCEnLCAnI2YyZDA2YicpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIC8vIERvbid0IHJlLWFwcGx5IGlkZW50aWNhbCBwcmFjdGljZVxuICAgIGlmICh0aWxlLnByYWN0aWNlID09PSB0b29sSWQpIHJldHVybiBmYWxzZTtcblxuICAgIC8vIEhhcmRwYW4gY2FuIG9ubHkgYmUgcmVjbGFpbWVkIGJ5IENvdmVyIEdyYXNzIChvciBNdWxjaGVkIGZpcnN0KVxuICAgIGlmICh0aWxlLnByYWN0aWNlID09PSAnaGFyZHBhbicgJiYgdG9vbElkICE9PSAnZ3Jhc3MnKSB7XG4gICAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIGNvbCwgcm93LCAnVVNFIEdSQVNTIE9SIE1VTENIJywgJyNmZjhiNWEnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMuY2FuQWZmb3JkKGRlZi5jb3N0KSkge1xuICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCBjb2wsIHJvdywgJ05FRUQgUkVTT1VSQ0VTJywgJyNmZjhiNWEnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnNwZW5kKGRlZi5jb3N0KTtcbiAgICB0aWxlLnByYWN0aWNlID0gdG9vbElkO1xuXG4gICAgaWYgKHRvb2xJZCA9PT0gJ2NvbnRvdXInKSB7XG4gICAgICB0aWxlLm1vaXN0dXJlID0gTWF0aC5taW4oMTAwLCB0aWxlLm1vaXN0dXJlICsgMTApO1xuICAgICAgdGlsZS50b3Bzb2lsID0gTWF0aC5taW4oMTAwLCB0aWxlLnRvcHNvaWwgKyA0KTtcbiAgICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0JywgY29sLCByb3csICdDT05UT1VSRUQnLCAnI2U4ZDVhZCcpO1xuICAgIH0gZWxzZSBpZiAodG9vbElkID09PSAnc3RyaXAnKSB7XG4gICAgICB0aWxlLnRvcHNvaWwgPSBNYXRoLm1pbigxMDAsIHRpbGUudG9wc29pbCArIDYpO1xuICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCBjb2wsIHJvdywgJ1NUUklQIENST1BQRUQnLCAnI2E4ZTA3YycpO1xuICAgIH0gZWxzZSBpZiAodG9vbElkID09PSAnZ3Jhc3MnKSB7XG4gICAgICB0aWxlLnRvcHNvaWwgPSBNYXRoLm1pbigxMDAsIE1hdGgubWF4KHRpbGUudG9wc29pbCArIDEwLCAxOCkpO1xuICAgICAgdGlsZS5tb2lzdHVyZSA9IE1hdGgubWluKDEwMCwgdGlsZS5tb2lzdHVyZSArIDYpO1xuICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCBjb2wsIHJvdywgJ0NPVkVSIEdSQVNTJywgJyM2YmQ0OGEnKTtcbiAgICB9IGVsc2UgaWYgKHRvb2xJZCA9PT0gJ3RyZWVzJykge1xuICAgICAgdGlsZS50b3Bzb2lsID0gTWF0aC5taW4oMTAwLCBNYXRoLm1heCh0aWxlLnRvcHNvaWwgKyAxNCwgNTIpKTtcbiAgICAgIHRpbGUubW9pc3R1cmUgPSBNYXRoLm1pbigxMDAsIHRpbGUubW9pc3R1cmUgKyAxMik7XG4gICAgICB0aWxlLm11bGNoVGltZXIgPSAwO1xuICAgICAgdGhpcy5yZWNvbXB1dGVXaW5kU2hhZG93cygpO1xuICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCBjb2wsIHJvdywgJ1NIRUxURVJCRUxUIScsICcjNWVlMzhjJyk7XG4gICAgfVxuXG4gICAgdGhpcy5wbGF5ZXJQb3MgPSB7IGNvbCwgcm93IH07XG4gICAgdGhpcy5lbWl0KCd0aWxlV29ya2VkJywgY29sLCByb3csIHRvb2xJZCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBleGVjdXRlVHJhZGUodHJhZGVJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB0cmFkZSA9IFRSQURFUy5maW5kKCh0KSA9PiB0LmlkID09PSB0cmFkZUlkKTtcbiAgICBpZiAoIXRyYWRlIHx8ICF0aGlzLmNhbkFmZm9yZCh0cmFkZS5naXZlKSkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMuc3BlbmQodHJhZGUuZ2l2ZSk7XG4gICAgdGhpcy5hZGRSZXNvdXJjZXModHJhZGUucmVjZWl2ZSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZWNvbXB1dGVXaW5kU2hhZG93cygpOiB2b2lkIHtcbiAgICBjb25zdCB2ZWMgPSBXSU5EX1ZFQ1RPUlNbdGhpcy5jdXJyZW50U2Vhc29uLndpbmREaXJdO1xuICAgIGZvciAoY29uc3QgdGlsZSBvZiB0aGlzLnRpbGVzKSB7XG4gICAgICB0aWxlLndpbmRFeHBvc3VyZSA9IDEuMDtcbiAgICAgIHRpbGUuc2hlbHRlckxldmVsID0gMDtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHRpbGUgb2YgdGhpcy50aWxlcykge1xuICAgICAgaWYgKHRpbGUucHJhY3RpY2UgPT09ICd0cmVlcycpIHtcbiAgICAgICAgdGlsZS53aW5kRXhwb3N1cmUgPSAwLjE1O1xuICAgICAgICB0aWxlLnNoZWx0ZXJMZXZlbCA9IDM7XG4gICAgICAgIC8vIENhc3QgMy10aWxlIGRvd253aW5kIHNoYWRvd1xuICAgICAgICBjb25zdCByZWR1Y3Rpb25zID0gWzAuMjIsIDAuNDIsIDAuNjVdO1xuICAgICAgICBmb3IgKGxldCBkaXN0ID0gMTsgZGlzdCA8PSAzOyBkaXN0KyspIHtcbiAgICAgICAgICBjb25zdCB0YyA9IHRpbGUuY29sICsgdmVjLmR4ICogZGlzdDtcbiAgICAgICAgICBjb25zdCB0ciA9IHRpbGUucm93ICsgdmVjLmR5ICogZGlzdDtcbiAgICAgICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmdldFRpbGUodGMsIHRyKTtcbiAgICAgICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgICAgICBjb25zdCBuZXdFeHAgPSByZWR1Y3Rpb25zW2Rpc3QgLSAxXTtcbiAgICAgICAgICAgIGlmIChuZXdFeHAgPCB0YXJnZXQud2luZEV4cG9zdXJlKSB7XG4gICAgICAgICAgICAgIHRhcmdldC53aW5kRXhwb3N1cmUgPSBuZXdFeHA7XG4gICAgICAgICAgICAgIHRhcmdldC5zaGVsdGVyTGV2ZWwgPSBNYXRoLm1heCh0YXJnZXQuc2hlbHRlckxldmVsLCA0IC0gZGlzdCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0ZXAocmF3RHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihyYXdEdCwgMC4xKSAqIHRoaXMuc3BlZWQ7XG4gICAgdGhpcy50b3RhbEVsYXBzZWQgKz0gZHQ7XG4gICAgdGhpcy5zZWFzb25FbGFwc2VkICs9IGR0O1xuXG4gICAgY29uc3Qgc2Vhc29uID0gdGhpcy5jdXJyZW50U2Vhc29uO1xuXG4gICAgLy8gMS4gQ2hlY2sgaGF6YXJkcyBmb3IgdGhpcyBzZWFzb25cbiAgICBsZXQgd2VhdGhlcjogV2VhdGhlckV2ZW50VHlwZSA9ICdjbGVhcic7XG4gICAgZm9yIChjb25zdCBoIG9mIHNlYXNvbi5oYXphcmRzKSB7XG4gICAgICBpZiAodGhpcy5zZWFzb25FbGFwc2VkID49IGguc3RhcnRBdCAmJiB0aGlzLnNlYXNvbkVsYXBzZWQgPCBoLnN0YXJ0QXQgKyBoLmR1cmF0aW9uKSB7XG4gICAgICAgIHdlYXRoZXIgPSBoLnR5cGU7XG4gICAgICAgIGNvbnN0IGtleSA9IGAke3NlYXNvbi5pbmRleH06JHtoLnR5cGV9OiR7aC5zdGFydEF0fWA7XG4gICAgICAgIGlmICghdGhpcy50cmlnZ2VyZWRIYXphcmRzLmhhcyhrZXkpKSB7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyZWRIYXphcmRzLmFkZChrZXkpO1xuICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBoLmhlYWRsaW5lLCBoLmRldGFpbCwgJ2hhemFyZCcpO1xuICAgICAgICAgIHRoaXMuZW1pdCgnaGF6YXJkU3RhcnRlZCcsIGgudHlwZSk7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuYWN0aXZlV2VhdGhlciA9IHdlYXRoZXI7XG5cbiAgICAvLyAyLiBXaW5kIHNwZWVkIGNhbGN1bGF0aW9uXG4gICAgY29uc3QgZ3VzdFdhdmUgPSBNYXRoLnNpbih0aGlzLnRvdGFsRWxhcHNlZCAqIDEuNCkgKiA0ICsgTWF0aC5jb3ModGhpcy50b3RhbEVsYXBzZWQgKiAwLjYpICogMztcbiAgICBjb25zdCBzdG9ybUJvbnVzID0gd2VhdGhlciA9PT0gJ2JsaXp6YXJkJyA/IDM0IDogd2VhdGhlciA9PT0gJ2Zsb29kJyA/IDEwIDogMDtcbiAgICB0aGlzLmN1cnJlbnRXaW5kTXBoID0gTWF0aC5tYXgoOCwgTWF0aC5yb3VuZChzZWFzb24uYmFzZVdpbmRNcGggKyBzdG9ybUJvbnVzICsgZ3VzdFdhdmUpKTtcbiAgICBjb25zdCB3aW5kTm9ybSA9IHRoaXMuY3VycmVudFdpbmRNcGggLyAyNDsgLy8gfjEuMCBub3JtYWwsIH4yLjQgZHVyaW5nIEJsYWNrIEJsaXp6YXJkXG5cbiAgICAvLyAzLiBQZXItdGlsZSBhZ3JvLWVjb2xvZ3kgcGh5c2ljc1xuICAgIGxldCBzdHJpcENvdW50ID0gMDtcbiAgICBmb3IgKGNvbnN0IHRpbGUgb2YgdGhpcy50aWxlcykge1xuICAgICAgaWYgKHRpbGUubXVsY2hUaW1lciA+IDApIHtcbiAgICAgICAgdGlsZS5tdWxjaFRpbWVyID0gTWF0aC5tYXgoMCwgdGlsZS5tdWxjaFRpbWVyIC0gZHQpO1xuICAgICAgfVxuICAgICAgaWYgKHRpbGUubG9jdXN0Rmxhc2ggPiAwKSB0aWxlLmxvY3VzdEZsYXNoID0gTWF0aC5tYXgoMCwgdGlsZS5sb2N1c3RGbGFzaCAtIGR0KTtcbiAgICAgIGlmICh0aWxlLmZsb29kRmxhc2ggPiAwKSB0aWxlLmZsb29kRmxhc2ggPSBNYXRoLm1heCgwLCB0aWxlLmZsb29kRmxhc2ggLSBkdCk7XG5cbiAgICAgIGlmICh0aWxlLnByYWN0aWNlID09PSAnc3RyaXAnKSBzdHJpcENvdW50Kys7XG5cbiAgICAgIC8vIE1vaXN0dXJlIGR5bmFtaWNzXG4gICAgICBsZXQgZXZhcCA9IDEuMTUgKiBzZWFzb24uZHJvdWdodEZhY3RvciAqICgwLjUgKyAwLjUgKiB0aWxlLndpbmRFeHBvc3VyZSk7XG4gICAgICBpZiAod2VhdGhlciA9PT0gJ2JsaXp6YXJkJykgZXZhcCAqPSAxLjU7XG4gICAgICBpZiAodGlsZS5wcmFjdGljZSA9PT0gJ2NvbnRvdXInKSBldmFwICo9IDAuNDI7XG4gICAgICBlbHNlIGlmICh0aWxlLnByYWN0aWNlID09PSAnc3RyaXAnKSBldmFwICo9IDAuNjI7XG4gICAgICBlbHNlIGlmICh0aWxlLnByYWN0aWNlID09PSAnZ3Jhc3MnKSBldmFwICo9IDAuNTU7XG4gICAgICBlbHNlIGlmICh0aWxlLnByYWN0aWNlID09PSAndHJlZXMnKSBldmFwICo9IDAuMztcbiAgICAgIGlmICh0aWxlLm11bGNoVGltZXIgPiAwKSBldmFwICo9IDAuNDg7XG5cbiAgICAgIC8vIFNoZWx0ZXJiZWx0IHNoYWRvdyB0cmFwcyBkZXcvbW9pc3R1cmVcbiAgICAgIGNvbnN0IGRld0dhaW4gPSB0aWxlLnNoZWx0ZXJMZXZlbCA+IDAgPyAwLjg1ICogdGlsZS5zaGVsdGVyTGV2ZWwgOiAwLjM1O1xuICAgICAgbGV0IHJhaW5HYWluID0gMDtcbiAgICAgIGlmICh3ZWF0aGVyID09PSAnZmxvb2QnKSB7XG4gICAgICAgIHJhaW5HYWluID0gdGlsZS5wcmFjdGljZSA9PT0gJ2NvbnRvdXInID8gMTYgOiB0aWxlLnByYWN0aWNlID09PSAnc3RyaXAnID8gMTEgOiA3O1xuICAgICAgfVxuICAgICAgdGlsZS5tb2lzdHVyZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGlsZS5tb2lzdHVyZSArIChkZXdHYWluICsgcmFpbkdhaW4gLSBldmFwKSAqIGR0KSk7XG5cbiAgICAgIC8vIFdpbmQgZXJvc2lvbiBwaHlzaWNzIChleHBvbmVudGlhbCBvbiBiYXJlIHBsb3dlZCBzb2lsIGR1cmluZyBoaWdoLXdpbmQgZHJvdWdodHMhKVxuICAgICAgY29uc3QgZHJ5bmVzcyA9IDAuODUgKyAoKDEwMCAtIHRpbGUubW9pc3R1cmUpIC8gMTAwKSAqIDAuOTU7XG4gICAgICBsZXQgdnVsbiA9IDEuMDtcbiAgICAgIGlmICh0aWxlLnByYWN0aWNlID09PSAnYmFyZScpIHZ1bG4gPSAxLjA7XG4gICAgICBlbHNlIGlmICh0aWxlLnByYWN0aWNlID09PSAnaGFyZHBhbicpIHZ1bG4gPSAwLjA7XG4gICAgICBlbHNlIGlmICh0aWxlLnByYWN0aWNlID09PSAnY29udG91cicpIHZ1bG4gPSAwLjM0O1xuICAgICAgZWxzZSBpZiAodGlsZS5wcmFjdGljZSA9PT0gJ3N0cmlwJykgdnVsbiA9IDAuMzg7XG4gICAgICBlbHNlIGlmICh0aWxlLnByYWN0aWNlID09PSAnZ3Jhc3MnKSB2dWxuID0gMC4xNDtcbiAgICAgIGVsc2UgaWYgKHRpbGUucHJhY3RpY2UgPT09ICd0cmVlcycpIHZ1bG4gPSAwLjAyO1xuXG4gICAgICBjb25zdCBtdWxjaEZhY3RvciA9IHRpbGUubXVsY2hUaW1lciA+IDAgPyAwLjEgOiAxLjA7XG4gICAgICBjb25zdCB3aW5kUG93ZXIgPSBNYXRoLnBvdyh3aW5kTm9ybSAqIHRpbGUud2luZEV4cG9zdXJlLCAyLjA1KTtcbiAgICAgIGxldCBlcm9zaW9uID0gMC4yNCAqIHdpbmRQb3dlciAqIGRyeW5lc3MgKiB2dWxuICogbXVsY2hGYWN0b3I7XG5cbiAgICAgIC8vIEV4dHJhIGZsYXNoIGZsb29kIHJ1bm9mZiB3YXNob3V0IG9uIGJhcmUgc29pbFxuICAgICAgaWYgKHdlYXRoZXIgPT09ICdmbG9vZCcpIHtcbiAgICAgICAgaWYgKHRpbGUucHJhY3RpY2UgPT09ICdiYXJlJyAmJiB0aWxlLm11bGNoVGltZXIgPD0gMCkge1xuICAgICAgICAgIGVyb3Npb24gKz0gMS44NTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBGZXJ0aWxpdHkgcmVnZW5lcmF0aW9uXG4gICAgICBsZXQgcmVnZW4gPSAwO1xuICAgICAgY29uc3QgbW9pc3RCb251cyA9IHRpbGUubW9pc3R1cmUgPj0gMzUgPyAxLjAgOiAwLjQ1O1xuICAgICAgaWYgKHRpbGUucHJhY3RpY2UgPT09ICdncmFzcycpIHtcbiAgICAgICAgcmVnZW4gPSAyLjAgKiBtb2lzdEJvbnVzO1xuICAgICAgfSBlbHNlIGlmICh0aWxlLnByYWN0aWNlID09PSAndHJlZXMnKSB7XG4gICAgICAgIHJlZ2VuID0gMS4yNTtcbiAgICAgIH0gZWxzZSBpZiAodGlsZS5wcmFjdGljZSA9PT0gJ3N0cmlwJykge1xuICAgICAgICByZWdlbiA9IDEuMTUgKiBtb2lzdEJvbnVzO1xuICAgICAgfSBlbHNlIGlmICh0aWxlLnByYWN0aWNlID09PSAnY29udG91cicpIHtcbiAgICAgICAgcmVnZW4gPSAod2VhdGhlciA9PT0gJ2Zsb29kJyA/IDIuNCA6IDAuNjUpICogbW9pc3RCb251cztcbiAgICAgIH1cbiAgICAgIGlmICh0aWxlLm11bGNoVGltZXIgPiAwKSB7XG4gICAgICAgIHJlZ2VuICs9IDAuMzU7XG4gICAgICB9XG5cbiAgICAgIHRpbGUuZXJvZGluZ1JhdGUgPSBNYXRoLm1heCgwLCBlcm9zaW9uIC0gcmVnZW4pO1xuICAgICAgdGlsZS50b3Bzb2lsID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCB0aWxlLnRvcHNvaWwgKyAocmVnZW4gLSBlcm9zaW9uKSAqIGR0KSk7XG5cbiAgICAgIGlmICh0aWxlLnRvcHNvaWwgPD0gMC4wNSAmJiB0aWxlLnByYWN0aWNlICE9PSAndHJlZXMnKSB7XG4gICAgICAgIHRpbGUudG9wc29pbCA9IDA7XG4gICAgICAgIHRpbGUucHJhY3RpY2UgPSAnaGFyZHBhbic7XG4gICAgICAgIHRpbGUubXVsY2hUaW1lciA9IDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNC4gUGVyaW9kaWMgU3RyaXAgQ3JvcCBzdGFsayBnZW5lcmF0aW9uXG4gICAgaWYgKHN0cmlwQ291bnQgPiAwKSB7XG4gICAgICB0aGlzLnN0YWxrQWNjICs9IGR0ICogKDAuMTQgKiBNYXRoLm1pbihzdHJpcENvdW50LCAxMikpO1xuICAgICAgaWYgKHRoaXMuc3RhbGtBY2MgPj0gMSkge1xuICAgICAgICBjb25zdCBnYWluZWQgPSBNYXRoLmZsb29yKHRoaXMuc3RhbGtBY2MpO1xuICAgICAgICB0aGlzLnN0YWxrQWNjIC09IGdhaW5lZDtcbiAgICAgICAgdGhpcy5yZXNvdXJjZXMuc3RhbGtzICs9IGdhaW5lZDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA1LiBQZXJpb2RpYyBMb2N1c3QgU3dhcm0gbmliYmxpbmdcbiAgICBpZiAod2VhdGhlciA9PT0gJ2xvY3VzdCcpIHtcbiAgICAgIHRoaXMubG9jdXN0VGlja0FjYyArPSBkdDtcbiAgICAgIGlmICh0aGlzLmxvY3VzdFRpY2tBY2MgPj0gMS4yNSkge1xuICAgICAgICB0aGlzLmxvY3VzdFRpY2tBY2MgLT0gMS4yNTtcbiAgICAgICAgY29uc3QgdGFyZ2V0cyA9IHRoaXMudGlsZXMuZmlsdGVyKFxuICAgICAgICAgICh0KSA9PiB0LnByYWN0aWNlID09PSAnc3RyaXAnIHx8IHQucHJhY3RpY2UgPT09ICdncmFzcydcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKHRhcmdldHMubGVuZ3RoID4gMCkge1xuICAgICAgICAgIGNvbnN0IGhpdHMgPSBNYXRoLm1pbigyLCB0YXJnZXRzLmxlbmd0aCk7XG4gICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBoaXRzOyBpKyspIHtcbiAgICAgICAgICAgIGNvbnN0IHBpY2sgPSB0YXJnZXRzW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiB0YXJnZXRzLmxlbmd0aCldO1xuICAgICAgICAgICAgLy8gU2hlbHRlcmVkIG9yIG11bGNoZWQgdGlsZXMgcmVzaXN0IGxvY3VzdHMgYmV0dGVyXG4gICAgICAgICAgICBjb25zdCByZXNpc3QgPSBwaWNrLnNoZWx0ZXJMZXZlbCA+PSAyIHx8IHBpY2subXVsY2hUaW1lciA+IDAgPyAwLjQ1IDogMS4wO1xuICAgICAgICAgICAgY29uc3QgZG1nID0gKDcgKyB0aGlzLnJhbmQoKSAqIDUpICogcmVzaXN0O1xuICAgICAgICAgICAgcGljay50b3Bzb2lsID0gTWF0aC5tYXgoNCwgcGljay50b3Bzb2lsIC0gZG1nKTtcbiAgICAgICAgICAgIHBpY2subG9jdXN0Rmxhc2ggPSAwLjg7XG4gICAgICAgICAgICBpZiAocGljay50b3Bzb2lsIDwgMjIgJiYgcmVzaXN0ID09PSAxLjAgJiYgdGhpcy5yYW5kKCkgPCAwLjM1KSB7XG4gICAgICAgICAgICAgIHBpY2sucHJhY3RpY2UgPSAnYmFyZSc7XG4gICAgICAgICAgICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0JywgcGljay5jb2wsIHBpY2sucm93LCAnTE9DVVNUIFNUUklQUEVEIScsICcjZThkMjRjJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNi4gUGVyaW9kaWMgRmxhc2ggRmxvb2QgY2FsbG91dHNcbiAgICBpZiAod2VhdGhlciA9PT0gJ2Zsb29kJykge1xuICAgICAgdGhpcy5mbG9vZFRpY2tBY2MgKz0gZHQ7XG4gICAgICBpZiAodGhpcy5mbG9vZFRpY2tBY2MgPj0gMS44KSB7XG4gICAgICAgIHRoaXMuZmxvb2RUaWNrQWNjIC09IDEuODtcbiAgICAgICAgY29uc3QgYmFyZVRpbGVzID0gdGhpcy50aWxlcy5maWx0ZXIoKHQpID0+IHQucHJhY3RpY2UgPT09ICdiYXJlJyAmJiB0Lm11bGNoVGltZXIgPD0gMCk7XG4gICAgICAgIGlmIChiYXJlVGlsZXMubGVuZ3RoID4gMCkge1xuICAgICAgICAgIGNvbnN0IHBpY2sgPSBiYXJlVGlsZXNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIGJhcmVUaWxlcy5sZW5ndGgpXTtcbiAgICAgICAgICBwaWNrLmZsb29kRmxhc2ggPSAwLjc7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA3LiBDaGVjayBlYXJseSBoYXJkcGFuIGZhaWx1cmVcbiAgICBjb25zdCBoYXJkcGFuID0gdGhpcy5nZXRIYXJkcGFuQ291bnQoKTtcbiAgICBpZiAoaGFyZHBhbiA+PSBNQVhfSEFSRFBBTl9USUxFUykge1xuICAgICAgdGhpcy5lbmRHYW1lKGZhbHNlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyA4LiBDaGVjayBzZWFzb24gYWR2YW5jZVxuICAgIGlmICh0aGlzLnNlYXNvbkVsYXBzZWQgPj0gc2Vhc29uLmR1cmF0aW9uKSB7XG4gICAgICB0aGlzLmFkdmFuY2VTZWFzb24oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBUaHJvdHRsZWQgVUkgc3RhdGUgc3luYyAofjEwIEh6KVxuICAgIHRoaXMuc3RhdGVFbWl0QWNjICs9IHJhd0R0O1xuICAgIGlmICh0aGlzLnN0YXRlRW1pdEFjYyA+PSAwLjEpIHtcbiAgICAgIHRoaXMuc3RhdGVFbWl0QWNjID0gMDtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlU2Vhc29uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNlYXNvbklkeCA+PSBTRUFTT05TLmxlbmd0aCAtIDEpIHtcbiAgICAgIGNvbnN0IGF2ZyA9IHRoaXMuZ2V0QXZlcmFnZUZlcnRpbGl0eSgpO1xuICAgICAgdGhpcy5lbmRHYW1lKGF2ZyA+PSBUQVJHRVRfRkVSVElMSVRZICYmIHRoaXMuZ2V0SGFyZHBhbkNvdW50KCkgPCBNQVhfSEFSRFBBTl9USUxFUyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gSGFydmVzdCBkaXZpZGVuZHMgZnJvbSBoZWFsdGh5IFN0cmlwIENyb3BzIGFuZCBDb250b3VyIHBsb3RzXG4gICAgbGV0IHN0cmlwQm9udXMgPSAwO1xuICAgIGxldCBjb250b3VyQm9udXMgPSAwO1xuICAgIGZvciAoY29uc3QgdGlsZSBvZiB0aGlzLnRpbGVzKSB7XG4gICAgICBpZiAodGlsZS5wcmFjdGljZSA9PT0gJ3N0cmlwJyAmJiB0aWxlLnRvcHNvaWwgPj0gNDUpIHN0cmlwQm9udXMrKztcbiAgICAgIGlmICh0aWxlLnByYWN0aWNlID09PSAnY29udG91cicgJiYgdGlsZS50b3Bzb2lsID49IDQ1KSBjb250b3VyQm9udXMrKztcbiAgICB9XG5cbiAgICB0aGlzLnNlYXNvbklkeCsrO1xuICAgIHRoaXMuc2Vhc29uRWxhcHNlZCA9IDA7XG4gICAgdGhpcy5hY3RpdmVXZWF0aGVyID0gJ2NsZWFyJztcbiAgICBjb25zdCBuZXh0ID0gdGhpcy5jdXJyZW50U2Vhc29uO1xuXG4gICAgY29uc3Qgc2VlZERpdmlkZW5kID0gTWF0aC5taW4oOCwgTWF0aC5mbG9vcihzdHJpcEJvbnVzICogMC42KSk7XG4gICAgY29uc3Qgc3RhbGtEaXZpZGVuZCA9IE1hdGgubWluKDgsIE1hdGguZmxvb3Ioc3RyaXBCb251cyAqIDAuNykpO1xuICAgIGNvbnN0IHRyYWN0b3JEaXZpZGVuZCA9IE1hdGgubWluKDQsIE1hdGguZmxvb3IoY29udG91ckJvbnVzICogMC4zNSkpO1xuXG4gICAgdGhpcy5hZGRSZXNvdXJjZXMoe1xuICAgICAgaG91cnM6IG5leHQuYWxsb3RtZW50LmhvdXJzLFxuICAgICAgdHJhY3RvcjogbmV4dC5hbGxvdG1lbnQudHJhY3RvciArIHRyYWN0b3JEaXZpZGVuZCxcbiAgICAgIHNlZWRzOiBuZXh0LmFsbG90bWVudC5zZWVkcyArIHNlZWREaXZpZGVuZCxcbiAgICAgIHN0YWxrczogbmV4dC5hbGxvdG1lbnQuc3RhbGtzICsgc3RhbGtEaXZpZGVuZCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVjb21wdXRlV2luZFNoYWRvd3MoKTtcbiAgICB0aGlzLmVtaXQoJ3NlYXNvbkNoYW5nZWQnLCBuZXh0LmluZGV4KTtcbiAgICB0aGlzLmVtaXQoXG4gICAgICAndG9hc3QnLFxuICAgICAgYFNFQVNPTiAke25leHQuaW5kZXh9OiAke25leHQubmFtZS50b1VwcGVyQ2FzZSgpfSBcdTIwMTQgJHtuZXh0LnN1YnRpdGxlLnRvVXBwZXJDYXNlKCl9YCxcbiAgICAgIGBXaW5kIHNoaWZ0cyB0byAke25leHQud2luZERpcn0uIFNDUyAmIGhhcnZlc3QgZ3JhbnQ6ICske25leHQuYWxsb3RtZW50LmhvdXJzfSBIcnMsICske1xuICAgICAgICBuZXh0LmFsbG90bWVudC50cmFjdG9yICsgdHJhY3RvckRpdmlkZW5kXG4gICAgICB9IFRyYWMsICske25leHQuYWxsb3RtZW50LnNlZWRzICsgc2VlZERpdmlkZW5kfSBTZWVkcywgKyR7XG4gICAgICAgIG5leHQuYWxsb3RtZW50LnN0YWxrcyArIHN0YWxrRGl2aWRlbmRcbiAgICAgIH0gU3RhbGtzLmAsXG4gICAgICAnZ29vZCdcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwcml2YXRlIGVuZEdhbWUod29uOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMud29uID0gd29uO1xuICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgICB0aGlzLmVtaXQoJ2dhbWVFbmRlZCcsIHdvbik7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRBdmVyYWdlRmVydGlsaXR5KCk6IG51bWJlciB7XG4gICAgbGV0IHN1bSA9IDA7XG4gICAgZm9yIChjb25zdCB0IG9mIHRoaXMudGlsZXMpIHN1bSArPSB0LnRvcHNvaWw7XG4gICAgcmV0dXJuIE1hdGgucm91bmQoc3VtIC8gVE9UQUxfVElMRVMpO1xuICB9XG5cbiAgcHVibGljIGdldEhhcmRwYW5Db3VudCgpOiBudW1iZXIge1xuICAgIGxldCBjb3VudCA9IDA7XG4gICAgZm9yIChjb25zdCB0IG9mIHRoaXMudGlsZXMpIHtcbiAgICAgIGlmICh0LnByYWN0aWNlID09PSAnaGFyZHBhbicpIGNvdW50Kys7XG4gICAgfVxuICAgIHJldHVybiBjb3VudDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTaGVsdGVyYmVsdENvdW50KCk6IG51bWJlciB7XG4gICAgbGV0IGNvdW50ID0gMDtcbiAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy50aWxlcykge1xuICAgICAgaWYgKHQucHJhY3RpY2UgPT09ICd0cmVlcycpIGNvdW50Kys7XG4gICAgfVxuICAgIHJldHVybiBjb3VudDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgY29uc3QgYXZnRmVydGlsaXR5ID0gdGhpcy5nZXRBdmVyYWdlRmVydGlsaXR5KCk7XG4gICAgY29uc3QgaGFyZHBhbkNvdW50ID0gdGhpcy5nZXRIYXJkcGFuQ291bnQoKTtcbiAgICBjb25zdCBzaGVsdGVyYmVsdENvdW50ID0gdGhpcy5nZXRTaGVsdGVyYmVsdENvdW50KCk7XG4gICAgY29uc3Qgc2Vhc29uID0gdGhpcy5jdXJyZW50U2Vhc29uO1xuICAgIGNvbnN0IHNjb3JlID0gTWF0aC5tYXgoMCwgYXZnRmVydGlsaXR5ICogMTAgKyBzaGVsdGVyYmVsdENvdW50ICogMjUgLSBoYXJkcGFuQ291bnQgKiAxNSk7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICB3b246IHRoaXMud29uLFxuICAgICAgc2NvcmUsXG4gICAgICBzZWFzb246IHNlYXNvbi5pbmRleCxcbiAgICAgIHNlYXNvbk5hbWU6IGAke3NlYXNvbi5uYW1lfSBcdTIwMjIgJHtzZWFzb24uc3VidGl0bGV9YCxcbiAgICAgIHNlYXNvblByb2dyZXNzOiBNYXRoLm1pbigxLCB0aGlzLnNlYXNvbkVsYXBzZWQgLyBzZWFzb24uZHVyYXRpb24pLFxuICAgICAgYXZnRmVydGlsaXR5LFxuICAgICAgaGFyZHBhbkNvdW50LFxuICAgICAgc2hlbHRlcmJlbHRDb3VudCxcbiAgICAgIHdlYXRoZXI6IHRoaXMuYWN0aXZlV2VhdGhlcixcbiAgICAgIHdpbmREaXI6IHNlYXNvbi53aW5kRGlyLFxuICAgICAgd2luZE1waDogdGhpcy5jdXJyZW50V2luZE1waCxcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBzcGVlZDogdGhpcy5zcGVlZCxcbiAgICAgIHNlbGVjdGVkVG9vbDogdGhpcy5zZWxlY3RlZFRvb2wsXG4gICAgICByZXNvdXJjZXM6IHsgLi4udGhpcy5yZXNvdXJjZXMgfSxcbiAgICAgIHBsYXllcjogeyAuLi50aGlzLnBsYXllclBvcyB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBNQVhfSEFSRFBBTl9USUxFUywgVEFSR0VUX0ZFUlRJTElUWSwgVE9PTFMsIFRSQURFUywgV0lORF9WRUNUT1JTIH0gZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IHR5cGUgeyBGYXJtU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBSZXNvdXJjZXMsIFRpbGVEYXRhLCBUb29sSWQgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gZm9ybWF0Q29zdChjb3N0OiBQYXJ0aWFsPFJlc291cmNlcz4pOiBzdHJpbmcge1xuICBjb25zdCBwYXJ0czogc3RyaW5nW10gPSBbXTtcbiAgaWYgKGNvc3QuaG91cnMpIHBhcnRzLnB1c2goYCR7Y29zdC5ob3Vyc30gSHJzYCk7XG4gIGlmIChjb3N0LnRyYWN0b3IpIHBhcnRzLnB1c2goYCR7Y29zdC50cmFjdG9yfSBUcmFjYCk7XG4gIGlmIChjb3N0LnNlZWRzKSBwYXJ0cy5wdXNoKGAke2Nvc3Quc2VlZHN9IFNlZWRgKTtcbiAgaWYgKGNvc3Quc3RhbGtzKSBwYXJ0cy5wdXNoKGAke2Nvc3Quc3RhbGtzfSBTdGFsa2ApO1xuICByZXR1cm4gcGFydHMuam9pbignIFx1MjAyMiAnKTtcbn1cblxuY29uc3QgUFJBQ1RJQ0VfTEFCRUxTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiYXJlOiAnQmFyZSBEZWVwLVBsb3dlZCcsXG4gIGNvbnRvdXI6ICdDb250b3VyIFBsb3dlZCcsXG4gIHN0cmlwOiAnU3RyaXAgQ3JvcHBlZCcsXG4gIGdyYXNzOiAnTmF0aXZlIENvdmVyIEdyYXNzJyxcbiAgdHJlZXM6ICdUcmVlIFNoZWx0ZXJiZWx0JyxcbiAgaGFyZHBhbjogJ0JhcnJlbiBIYXJkcGFuJyxcbn07XG5cbmV4cG9ydCBjbGFzcyBHYW1lVUkge1xuICBwcml2YXRlIHNpbTogRmFybVNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEdhbWVBdWRpbztcbiAgcHJpdmF0ZSBleGNoYW5nZU9wZW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSB0b2FzdFRpbWVvdXQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHRvb2xCdXR0b25zID0gbmV3IE1hcDxUb29sSWQsIEhUTUxCdXR0b25FbGVtZW50PigpO1xuICBwcml2YXRlIHRyYWRlQnV0dG9ucyA9IG5ldyBNYXA8c3RyaW5nLCBIVE1MQnV0dG9uRWxlbWVudD4oKTtcblxuICAvLyBET00gRWxlbWVudHNcbiAgcHJpdmF0ZSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSBodWRCb3R0b20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvdHRvbScpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBleGNoYW5nZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V4Y2hhbmdlLW1vZGFsJykhO1xuICBwcml2YXRlIGVuZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgc2Vhc29uVG9hc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLXRvYXN0JykhO1xuICBwcml2YXRlIHRvYXN0SGVhZGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1oZWFkaW5nJykhO1xuICBwcml2YXRlIHRvYXN0Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1ib2R5JykhO1xuXG4gIHByaXZhdGUgaHVkU2Vhc29uVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNlYXNvbi10aXRsZScpITtcbiAgcHJpdmF0ZSBodWRTZWFzb25TdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNlYXNvbi1zdWInKSE7XG4gIHByaXZhdGUgaHVkU2Vhc29uUHJvZ3Jlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNlYXNvbi1wcm9ncmVzcycpITtcbiAgcHJpdmF0ZSB3aW5kQXJyb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2luZC1hcnJvdycpITtcbiAgcHJpdmF0ZSBodWRXaW5kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC13aW5kJykhO1xuICBwcml2YXRlIGh1ZFdlYXRoZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXdlYXRoZXInKSE7XG4gIHByaXZhdGUgaHVkRmVydGlsaXR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1mZXJ0aWxpdHknKSE7XG4gIHByaXZhdGUgaHVkSGFyZHBhbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtaGFyZHBhbicpITtcblxuICBwcml2YXRlIHJlc0hvdXJzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1ob3VycycpITtcbiAgcHJpdmF0ZSByZXNUcmFjdG9yID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy10cmFjdG9yJykhO1xuICBwcml2YXRlIHJlc1NlZWRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1zZWVkcycpITtcbiAgcHJpdmF0ZSByZXNTdGFsa3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLXN0YWxrcycpITtcbiAgcHJpdmF0ZSBpbnNwVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXRleHQnKSE7XG5cbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSE7XG4gIHByaXZhdGUgYnRuUmVzdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpITtcbiAgcHJpdmF0ZSBidG5FeGNoYW5nZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZXhjaGFuZ2UnKSE7XG4gIHByaXZhdGUgYnRuQ2xvc2VFeGNoYW5nZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtZXhjaGFuZ2UnKSE7XG4gIHByaXZhdGUgYnRuUGF1c2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlJykhO1xuICBwcml2YXRlIGJ0blNwZWVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZCcpITtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykhO1xuICBwcml2YXRlIHRvb2xCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9vbC1iYXInKSE7XG4gIHByaXZhdGUgdHJhZGVMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RyYWRlLWxpc3QnKSE7XG4gIHByaXZhdGUgZXhjaGFuZ2VSZXNSb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXhjaGFuZ2UtcmVzLXJvdycpITtcblxuICBjb25zdHJ1Y3RvcihzaW06IEZhcm1TaW11bGF0aW9uLCBhdWRpbzogR2FtZUF1ZGlvKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuXG4gICAgLy8gRGV2aWNlLWF3YXJlIGNvbnRyb2wgaGludFxuICAgIGNvbnN0IGhpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtY29udHJvbHMtaGludCcpO1xuICAgIGlmIChoaW50ICYmIHdpbmRvdy5tYXRjaE1lZGlhKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXMpIHtcbiAgICAgIGhpbnQudGV4dENvbnRlbnQgPSAnVGFwIGEgdG9vbCBiZWxvdywgdGhlbiB0YXAgb3IgZHJhZyBhY3Jvc3MgZmFybWxhbmQgcGxvdHMgXHUyMDIyIFRhcCBFeGNoYW5nZSB0byB0cmFkZSc7XG4gICAgfVxuXG4gICAgdGhpcy5idWlsZFRvb2xCYXIoKTtcbiAgICB0aGlzLmJ1aWxkVHJhZGVMaXN0KCk7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5zeW5jKCk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkVG9vbEJhcigpOiB2b2lkIHtcbiAgICB0aGlzLnRvb2xCYXIuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCB0b29sIG9mIFRPT0xTKSB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAndG9vbC1idG4nO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0b29sLWhlYWRlclwiPlxuICAgICAgICAgIDxzcGFuPiR7dG9vbC5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInRvb2wta2V5XCI+JHt0b29sLmtleX08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwidG9vbC1jb3N0XCI+JHtmb3JtYXRDb3N0KHRvb2wuY29zdCl9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0b29sLWRlc2NcIj4ke3Rvb2wuc2hvcnREZXNjfTwvZGl2PlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC41NSk7XG4gICAgICAgIHRoaXMuc2ltLnNldFNlbGVjdGVkVG9vbCh0b29sLmlkKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy50b29sQmFyLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB0aGlzLnRvb2xCdXR0b25zLnNldCh0b29sLmlkLCBidG4pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRUcmFkZUxpc3QoKTogdm9pZCB7XG4gICAgdGhpcy50cmFkZUxpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCB0cmFkZSBvZiBUUkFERVMpIHtcbiAgICAgIGNvbnN0IHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgcm93LmNsYXNzTmFtZSA9ICd0cmFkZS1yb3cnO1xuICAgICAgcm93LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInRyYWRlLWluZm9cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJhZGUtdGl0bGVcIj4ke3RyYWRlLnRpdGxlfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0cmFkZS1kZXRhaWxcIj4ke3RyYWRlLmRldGFpbH08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ3dwYS1idG4gcHJpbWFyeSB0cmFkZS1idG4nO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9ICdUcmFkZSc7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgICAgaWYgKHRoaXMuc2ltLmV4ZWN1dGVUcmFkZSh0cmFkZS5pZCkpIHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3RyYWRlJywgMC43Mik7XG4gICAgICAgICAgdGhpcy5zeW5jKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgcm93LmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB0aGlzLnRyYWRlTGlzdC5hcHBlbmRDaGlsZChyb3cpO1xuICAgICAgdGhpcy50cmFkZUJ1dHRvbnMuc2V0KHRyYWRlLmlkLCBidG4pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZWFzb24nLCAwLjc1KTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZWFzb24nLCAwLjc1KTtcbiAgICAgIHRoaXMuZXhjaGFuZ2VPcGVuID0gZmFsc2U7XG4gICAgICB0aGlzLnNpbS5yZXN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5FeGNoYW5nZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snLCAwLjU1KTtcbiAgICAgIHRoaXMudG9nZ2xlRXhjaGFuZ2UoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ2xvc2VFeGNoYW5nZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snLCAwLjUpO1xuICAgICAgdGhpcy50b2dnbGVFeGNoYW5nZShmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycsIDAuNSk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snLCAwLjUpO1xuICAgICAgdGhpcy5zaW0udG9nZ2xlU3BlZWQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHNcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuID09PSAndGl0bGUnICYmIChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnRW50ZXInKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZWFzb24nLCAwLjc1KTtcbiAgICAgICAgdGhpcy5zaW0uc3RhcnRHYW1lKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgICBpZiAoZS5rZXkgPj0gJzEnICYmIGUua2V5IDw9ICc1Jykge1xuICAgICAgICBjb25zdCBpZHggPSBOdW1iZXIoZS5rZXkpIC0gMTtcbiAgICAgICAgaWYgKFRPT0xTW2lkeF0pIHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC41KTtcbiAgICAgICAgICB0aGlzLnNpbS5zZXRTZWxlY3RlZFRvb2woVE9PTFNbaWR4XS5pZCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnU3BhY2UnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0udG9nZ2xlUGF1c2UoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdlJyB8fCBlLmtleSA9PT0gJ0UnKSB7XG4gICAgICAgIHRoaXMudG9nZ2xlRXhjaGFuZ2UoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdFc2NhcGUnICYmIHRoaXMuZXhjaGFuZ2VPcGVuKSB7XG4gICAgICAgIHRoaXMudG9nZ2xlRXhjaGFuZ2UoZmFsc2UpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ2YnIHx8IGUua2V5ID09PSAnRicpIHtcbiAgICAgICAgdGhpcy5zaW0udG9nZ2xlU3BlZWQoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdtJyB8fCBlLmtleSA9PT0gJ00nKSB7XG4gICAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgICB0aGlzLnN5bmMoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoKSA9PiB0aGlzLnN5bmMoKSk7XG4gICAgdGhpcy5zaW0ub24oJ3NlYXNvbkNoYW5nZWQnLCAoaWR4KSA9PiB7XG4gICAgICBpZiAoaWR4ID4gMSkgdGhpcy5hdWRpby5wbGF5KCdzZWFzb24nLCAwLjc1KTtcbiAgICB9KTtcbiAgICB0aGlzLnNpbS5vbigndG9hc3QnLCAoaGVhZGluZywgYm9keSwgdG9uZSkgPT4gdGhpcy5zaG93VG9hc3QoaGVhZGluZywgYm9keSwgdG9uZSkpO1xuICAgIHRoaXMuc2ltLm9uKCdnYW1lRW5kZWQnLCAod29uKSA9PiB7XG4gICAgICB0aGlzLmV4Y2hhbmdlT3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KHdvbiA/ICd2aWN0b3J5JyA6ICdkZWZlYXQnLCAwLjg1KTtcbiAgICAgIHRoaXMucmVuZGVyRW5kU2NyZWVuKHdvbik7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlRXhjaGFuZ2UoZm9yY2U/OiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5leGNoYW5nZU9wZW4gPSBmb3JjZSAhPT0gdW5kZWZpbmVkID8gZm9yY2UgOiAhdGhpcy5leGNoYW5nZU9wZW47XG4gICAgdGhpcy5leGNoYW5nZU1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICF0aGlzLmV4Y2hhbmdlT3Blbik7XG4gICAgaWYgKHRoaXMuZXhjaGFuZ2VPcGVuKSB7XG4gICAgICB0aGlzLnN5bmNFeGNoYW5nZSgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVIb3Zlckluc3BlY3Rvcih0aWxlOiBUaWxlRGF0YSB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAoIXRpbGUpIHtcbiAgICAgIHRoaXMuaW5zcFRleHQuaW5uZXJIVE1MID1cbiAgICAgICAgJ1NlbGVjdCBhIGNvbnNlcnZhdGlvbiBwcmFjdGljZSBiZWxvdywgdGhlbiBjbGljayBvciBkcmFnIGFjcm9zcyBmYXJtbGFuZCBwbG90cy4nO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzaGVsdGVyUGN0ID0gTWF0aC5yb3VuZCgoMSAtIHRpbGUud2luZEV4cG9zdXJlKSAqIDEwMCk7XG4gICAgY29uc3QgbXVsY2hUYWcgPVxuICAgICAgdGlsZS5tdWxjaFRpbWVyID4gMCA/IGAgXHUyMDIyIDxzdHJvbmc+TXVsY2hlZCAoJHtNYXRoLmNlaWwodGlsZS5tdWxjaFRpbWVyKX1zKTwvc3Ryb25nPmAgOiAnJztcbiAgICB0aGlzLmluc3BUZXh0LmlubmVySFRNTCA9IGBcbiAgICAgIDxzdHJvbmc+JHtQUkFDVElDRV9MQUJFTFNbdGlsZS5wcmFjdGljZV0gPz8gdGlsZS5wcmFjdGljZX08L3N0cm9uZz5cbiAgICAgIDxzcGFuPlRvcHNvaWw6IDxzdHJvbmc+JHtNYXRoLnJvdW5kKHRpbGUudG9wc29pbCl9JTwvc3Ryb25nPjwvc3Bhbj5cbiAgICAgIDxzcGFuPk1vaXN0dXJlOiA8c3Ryb25nPiR7TWF0aC5yb3VuZCh0aWxlLm1vaXN0dXJlKX0lPC9zdHJvbmc+PC9zcGFuPlxuICAgICAgPHNwYW4+V2luZCBTaGVsdGVyOiA8c3Ryb25nPiR7c2hlbHRlclBjdH0lPC9zdHJvbmc+PC9zcGFuPlxuICAgICAgJHttdWxjaFRhZ31cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QoaGVhZGluZzogc3RyaW5nLCBib2R5OiBzdHJpbmcsIHRvbmU6ICdub3JtYWwnIHwgJ2hhemFyZCcgfCAnZ29vZCcgPSAnbm9ybWFsJyk6IHZvaWQge1xuICAgIHRoaXMudG9hc3RIZWFkaW5nLnRleHRDb250ZW50ID0gaGVhZGluZztcbiAgICB0aGlzLnRvYXN0Qm9keS50ZXh0Q29udGVudCA9IGJvZHk7XG4gICAgdGhpcy5zZWFzb25Ub2FzdC5zdHlsZS5ib3JkZXJMZWZ0Q29sb3IgPVxuICAgICAgdG9uZSA9PT0gJ2hhemFyZCcgPyAnI2ZmNjI0ZCcgOiB0b25lID09PSAnZ29vZCcgPyAnIzVlZTM4YycgOiAnI2M4OGEzNic7XG4gICAgdGhpcy5zZWFzb25Ub2FzdC5jbGFzc0xpc3QucmVtb3ZlKCd0b2FzdC1oaWRkZW4nKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVvdXQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVvdXQpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZW91dCA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuc2Vhc29uVG9hc3QuY2xhc3NMaXN0LmFkZCgndG9hc3QtaGlkZGVuJyk7XG4gICAgfSwgNTIwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVuZFNjcmVlbih3b246IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBraWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWtpY2tlcicpITtcbiAgICBjb25zdCB0aXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gICAgY29uc3Qgc3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3VtbWFyeScpITtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXQtZmVydGlsaXR5JykhLnRleHRDb250ZW50ID0gYCR7c25hcC5hdmdGZXJ0aWxpdHl9JWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0LXRyZWVzJykhLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuc2hlbHRlcmJlbHRDb3VudCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0LWhhcmRwYW4nKSEudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5oYXJkcGFuQ291bnQpO1xuXG4gICAgaWYgKHdvbikge1xuICAgICAga2lja2VyLnRleHRDb250ZW50ID0gJ1UuUy4gU29pbCBDb25zZXJ2YXRpb24gU2VydmljZSBcdTIwMjIgUmVjb3ZlcnkgQWNoaWV2ZWQnO1xuICAgICAgdGl0bGUudGV4dENvbnRlbnQgPSAnVGhlIFBsYWlucyBFbmR1cmUnO1xuICAgICAgc3VtbWFyeS50ZXh0Q29udGVudCA9XG4gICAgICAgICdUaHJvdWdoIHNoZWx0ZXJiZWx0cywgdGVycmFjZWQgY29udG91cnMsIG5hdGl2ZSBjb3ZlciBncmFzc2VzLCBhbmQgbmVpZ2hib3JseSBjb29wZXJhdGlvbiwgeW91ciBjb21tdW5pdHkgaGVsZCB0aGUgc29pbCBhZ2FpbnN0IGZpdmUgcHVuaXNoaW5nIHNlYXNvbnMuIFRoZSBlbWVyYWxkIHBsYWluIGlzIGFsaXZlIGFnYWluLic7XG4gICAgfSBlbHNlIHtcbiAgICAgIGtpY2tlci50ZXh0Q29udGVudCA9ICdVLlMuIFNvaWwgQ29uc2VydmF0aW9uIFNlcnZpY2UgXHUyMDIyIEVtZXJnZW5jeSBEaXNwYXRjaCc7XG4gICAgICB0aXRsZS50ZXh0Q29udGVudCA9ICdEdXN0IENsYWltcyB0aGUgSG9tZXN0ZWFkJztcbiAgICAgIHN1bW1hcnkudGV4dENvbnRlbnQgPVxuICAgICAgICBzbmFwLmhhcmRwYW5Db3VudCA+PSBNQVhfSEFSRFBBTl9USUxFU1xuICAgICAgICAgID8gJ1RvbyBtYW55IHBsb3RzIHdlcmUgc3RyaXBwZWQgZG93biB0byBiYXJyZW4gaGFyZHBhbiBiZWZvcmUgdGhlIHdpbmQgY291bGQgYmUgYnJva2VuLiBQbGFudCB1cHdpbmQgc2hlbHRlcmJlbHRzIGVhcmx5IGFuZCB1c2UgU3R1YmJsZSBNdWxjaCBkdXJpbmcgQmxhY2sgQmxpenphcmRzISdcbiAgICAgICAgICA6IGBBdmVyYWdlIHNvaWwgaGVhbHRoIHJlYWNoZWQgJHtzbmFwLmF2Z0ZlcnRpbGl0eX0lICh0YXJnZXQ6ICR7VEFSR0VUX0ZFUlRJTElUWX0lKS4gQ29tYmluZSBDb3ZlciBHcmFzcywgQ29udG91ciBQbG93cywgYW5kIFNoZWx0ZXJiZWx0cyB0byByZWJ1aWxkIGZlcnRpbGl0eSBmYXN0ZXIuYDtcbiAgICB9XG4gICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jRXhjaGFuZ2UoKTogdm9pZCB7XG4gICAgY29uc3QgciA9IHRoaXMuc2ltLnJlc291cmNlcztcbiAgICB0aGlzLmV4Y2hhbmdlUmVzUm93LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJyZXMtaXRlbVwiPjxzcGFuIGNsYXNzPVwicmVzLW5hbWVcIj5Ib3Vyczwvc3Bhbj48c3BhbiBjbGFzcz1cInJlcy1udW1cIj4ke3IuaG91cnN9PC9zcGFuPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInJlcy1pdGVtXCI+PHNwYW4gY2xhc3M9XCJyZXMtbmFtZVwiPlRyYWN0b3I8L3NwYW4+PHNwYW4gY2xhc3M9XCJyZXMtbnVtXCI+JHtyLnRyYWN0b3J9PC9zcGFuPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInJlcy1pdGVtXCI+PHNwYW4gY2xhc3M9XCJyZXMtbmFtZVwiPlNlZWRzPC9zcGFuPjxzcGFuIGNsYXNzPVwicmVzLW51bVwiPiR7ci5zZWVkc308L3NwYW4+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicmVzLWl0ZW1cIj48c3BhbiBjbGFzcz1cInJlcy1uYW1lXCI+U3RhbGtzPC9zcGFuPjxzcGFuIGNsYXNzPVwicmVzLW51bVwiPiR7ci5zdGFsa3N9PC9zcGFuPjwvZGl2PlxuICAgIGA7XG4gICAgZm9yIChjb25zdCB0cmFkZSBvZiBUUkFERVMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IHRoaXMudHJhZGVCdXR0b25zLmdldCh0cmFkZS5pZCk7XG4gICAgICBpZiAoYnRuKSB7XG4gICAgICAgIGJ0bi5kaXNhYmxlZCA9ICF0aGlzLnNpbS5jYW5BZmZvcmQodHJhZGUuZ2l2ZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN5bmMoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG5cbiAgICAvLyBTY3JlZW4gdmlzaWJpbGl0eVxuICAgIGNvbnN0IGlzUGxheWluZyA9IHNuYXAuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc25hcC5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuaHVkQm90dG9tLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIGlmIChzbmFwLnNjcmVlbiAhPT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgICBpZiAoIWlzUGxheWluZyAmJiB0aGlzLmV4Y2hhbmdlT3Blbikge1xuICAgICAgdGhpcy5leGNoYW5nZU9wZW4gPSBmYWxzZTtcbiAgICAgIHRoaXMuZXhjaGFuZ2VNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBTZWFzb24gJiBXaW5kXG4gICAgdGhpcy5odWRTZWFzb25UaXRsZS50ZXh0Q29udGVudCA9IGBTZWFzb24gJHtzbmFwLnNlYXNvbn0vNWA7XG4gICAgdGhpcy5odWRTZWFzb25TdWIudGV4dENvbnRlbnQgPSBzbmFwLnNlYXNvbk5hbWU7XG4gICAgdGhpcy5odWRTZWFzb25Qcm9ncmVzcy5zdHlsZS53aWR0aCA9IGAke01hdGgucm91bmQoc25hcC5zZWFzb25Qcm9ncmVzcyAqIDEwMCl9JWA7XG5cbiAgICBjb25zdCB2ZWMgPSBXSU5EX1ZFQ1RPUlNbc25hcC53aW5kRGlyXTtcbiAgICB0aGlzLndpbmRBcnJvdy5zdHlsZS50cmFuc2Zvcm0gPSBgcm90YXRlKCR7dmVjLmRlZ31kZWcpYDtcbiAgICB0aGlzLmh1ZFdpbmQudGV4dENvbnRlbnQgPSBgJHtzbmFwLndpbmREaXJ9ICR7c25hcC53aW5kTXBofSBNUEhgO1xuXG4gICAgdGhpcy5odWRXZWF0aGVyLmNsYXNzTmFtZSA9ICd3ZWF0aGVyLXN0YXR1cyc7XG4gICAgaWYgKHNuYXAud2VhdGhlciA9PT0gJ2JsaXp6YXJkJykge1xuICAgICAgdGhpcy5odWRXZWF0aGVyLnRleHRDb250ZW50ID0gJ0JMQUNLIEJMSVpaQVJEJztcbiAgICAgIHRoaXMuaHVkV2VhdGhlci5jbGFzc0xpc3QuYWRkKCdoYXphcmQtYmxpenphcmQnKTtcbiAgICB9IGVsc2UgaWYgKHNuYXAud2VhdGhlciA9PT0gJ2xvY3VzdCcpIHtcbiAgICAgIHRoaXMuaHVkV2VhdGhlci50ZXh0Q29udGVudCA9ICdMT0NVU1QgU1dBUk0nO1xuICAgICAgdGhpcy5odWRXZWF0aGVyLmNsYXNzTGlzdC5hZGQoJ2hhemFyZC1sb2N1c3QnKTtcbiAgICB9IGVsc2UgaWYgKHNuYXAud2VhdGhlciA9PT0gJ2Zsb29kJykge1xuICAgICAgdGhpcy5odWRXZWF0aGVyLnRleHRDb250ZW50ID0gJ0ZMQVNIIEZMT09EJztcbiAgICAgIHRoaXMuaHVkV2VhdGhlci5jbGFzc0xpc3QuYWRkKCdoYXphcmQtZmxvb2QnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5odWRXZWF0aGVyLnRleHRDb250ZW50ID0gJ0RSWSBQTEFJTlMgV0lORCc7XG4gICAgfVxuXG4gICAgLy8gU29pbCBIZWFsdGggJiBIYXJkcGFuXG4gICAgdGhpcy5odWRGZXJ0aWxpdHkudGV4dENvbnRlbnQgPSBgJHtzbmFwLmF2Z0ZlcnRpbGl0eX0lIC8gJHtUQVJHRVRfRkVSVElMSVRZfSVgO1xuICAgIHRoaXMuaHVkRmVydGlsaXR5LmNsYXNzTmFtZSA9XG4gICAgICAnc3RhdC12YWwgJyArIChzbmFwLmF2Z0ZlcnRpbGl0eSA+PSBUQVJHRVRfRkVSVElMSVRZID8gJ2dvb2QnIDogc25hcC5hdmdGZXJ0aWxpdHkgPCAzNSA/ICdkYW5nZXInIDogJycpO1xuXG4gICAgdGhpcy5odWRIYXJkcGFuLnRleHRDb250ZW50ID0gYCR7c25hcC5oYXJkcGFuQ291bnR9IC8gJHtNQVhfSEFSRFBBTl9USUxFU31gO1xuICAgIHRoaXMuaHVkSGFyZHBhbi5jbGFzc05hbWUgPVxuICAgICAgJ3N0YXQtdmFsICcgK1xuICAgICAgKHNuYXAuaGFyZHBhbkNvdW50ID49IE1BWF9IQVJEUEFOX1RJTEVTIC0gNlxuICAgICAgICA/ICdkYW5nZXInXG4gICAgICAgIDogc25hcC5oYXJkcGFuQ291bnQgPj0gOFxuICAgICAgICAgID8gJ3dhcm4nXG4gICAgICAgICAgOiAnJyk7XG5cbiAgICAvLyBSZXNvdXJjZXNcbiAgICB0aGlzLnJlc0hvdXJzLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAucmVzb3VyY2VzLmhvdXJzKTtcbiAgICB0aGlzLnJlc1RyYWN0b3IudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5yZXNvdXJjZXMudHJhY3Rvcik7XG4gICAgdGhpcy5yZXNTZWVkcy50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnJlc291cmNlcy5zZWVkcyk7XG4gICAgdGhpcy5yZXNTdGFsa3MudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5yZXNvdXJjZXMuc3RhbGtzKTtcblxuICAgIC8vIENvbnRyb2xzXG4gICAgdGhpcy5idG5QYXVzZS50ZXh0Q29udGVudCA9IHNuYXAucGF1c2VkID8gJ1Jlc3VtZScgOiAnUGF1c2UnO1xuICAgIHRoaXMuYnRuUGF1c2UuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5wYXVzZWQpO1xuICAgIHRoaXMuYnRuU3BlZWQudGV4dENvbnRlbnQgPSBgJHtzbmFwLnNwZWVkfVx1MDBEN2A7XG4gICAgdGhpcy5idG5TcGVlZC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnNwZWVkID09PSAyKTtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdNdXRlZCcgOiAnQXVkaW8nO1xuXG4gICAgLy8gVG9vbCBCdXR0b25zXG4gICAgZm9yIChjb25zdCB0b29sIG9mIFRPT0xTKSB7XG4gICAgICBjb25zdCBidG4gPSB0aGlzLnRvb2xCdXR0b25zLmdldCh0b29sLmlkKTtcbiAgICAgIGlmICghYnRuKSBjb250aW51ZTtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdzZWxlY3RlZCcsIHNuYXAuc2VsZWN0ZWRUb29sID09PSB0b29sLmlkKTtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCd1bmFmZm9yZGFibGUnLCAhdGhpcy5zaW0uY2FuQWZmb3JkKHRvb2wuY29zdCkpO1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ3VyZ2VudCcsIHRvb2wuaWQgPT09ICdtdWxjaCcgJiYgc25hcC53ZWF0aGVyID09PSAnYmxpenphcmQnKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5leGNoYW5nZU9wZW4pIHtcbiAgICAgIHRoaXMuc3luY0V4Y2hhbmdlKCk7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFRLFFBQVEsR0FBRyxFQUFFLEtBQUssUUFBUTtBQUFBLFlBQ2hFLFNBQVEsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxHQUFHLFFBQVE7QUFFM0QsZUFBTztBQUFBLE1BQ1Q7QUFTQSxlQUFTLFdBQVcsU0FBUyxLQUFLO0FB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bkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLElBQUksQ0FBQztBQUNuRCxjQUFNLFNBQVMsVUFBVTtBQUN6QixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLE1BQU07QUFBQSxRQUNqQjtBQUNBLFdBQUcsS0FBSztBQUFBLE1BQ1Y7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFlBQVksSUFBSTtBQUFBLE1BQ3RCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxZQUFZLEtBQUs7QUFBQSxNQUN2QjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksVUFBVTtBQUFBLE1BQ2hCO0FBQUEsTUFDQSxVQUFVO0FBQ1IsWUFBSSxZQUFZO0FBQUEsTUFDbEI7QUFBQSxNQUNBLFdBQVcsTUFBYztBQUN2QixZQUFJLGdCQUFnQixJQUFJO0FBQUEsTUFDMUI7QUFBQSxNQUNBLFVBQVUsS0FBYSxLQUFhLE1BQWU7QUFDakQsZUFBTyxJQUFJLFVBQVUsS0FBSyxLQUFLLElBQUk7QUFBQSxNQUNyQztBQUFBLE1BQ0EsYUFBYSxTQUFpQjtBQUM1QixlQUFPLElBQUksYUFBYSxPQUFPO0FBQUEsTUFDakM7QUFBQSxNQUNBLGVBQWUsTUFBZ0I7QUFDN0IsV0FBRyxlQUFlLElBQUk7QUFBQSxNQUN4QjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
