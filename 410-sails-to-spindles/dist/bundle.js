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

  // ../tmp/pf-build-phaser-shim-NzeD2m/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-NzeD2m/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/SoundManager.ts
  var SFX_PATHS = {
    coin: "assets/audio/coin_alloc.wav",
    bell: "assets/audio/ship_bell.wav",
    wheel: "assets/audio/water_wheel.wav",
    mill: "assets/audio/mill_build.wav",
    upgrade: "assets/audio/upgrade_chime.wav",
    sabotage: "assets/audio/sabotage_alert.wav",
    drought: "assets/audio/drought_wind.wav",
    click: "assets/audio/ui_click.wav"
  };
  var BGM_KEY = "harbor_bgm";
  var BGM_PATH = "assets/audio/bgm_harbor.mp3";
  var SoundManager = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.62,
        muteStorageKey: "sails_to_spindles_muted",
        defaultSfxMinGapMs: 60
      });
    }
    async preload() {
      if (this.loaded) return;
      const tracks = {
        [BGM_KEY]: BGM_PATH,
        ...SFX_PATHS
      };
      await this.audio.load(tracks);
      this.loaded = true;
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm(BGM_KEY, { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    play(key, volume = 0.7) {
      this.audio.unlock();
      this.audio.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      this.audio.unlock();
      return this.audio.toggleMute();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/historicalData.ts
  var TOTAL_MONTHS = 96;
  var STARTING_CAPITAL = 1600;
  var BANKRUPTCY_THRESHOLD = -400;
  var FORTIFY_COST = 350;
  var FORTIFY_GAIN = 20;
  var GUILD_TRAIN_COST = 400;
  var WHEEL_UPGRADE_COSTS = {
    1: 450,
    // Level 1 -> 2 (2x output)
    2: 750
    // Level 2 -> 3 (4x output)
  };
  var BOLT_PRICE = 2.4;
  var MONTH_NAMES = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  var PHASE_CONFIG = {
    PRE_EMBARGO: {
      id: "PRE_EMBARGO",
      label: "PRE-EMBARGO",
      badgeClass: "phase-pre",
      blockadeStrength: 0.25,
      blockadeLabel: "Light Patrols",
      shippingBaseProfit: 340,
      seizureChance: 0.22,
      seizureLoss: 190,
      historicalNote: "In early 1807, American merchant ships earn high profits carrying neutral cargo to Europe, though British and French warships occasionally stop vessels at sea."
    },
    EMBARGO_1807: {
      id: "EMBARGO_1807",
      label: "1807 EMBARGO ACT",
      badgeClass: "phase-embargo",
      blockadeStrength: 0.72,
      blockadeLabel: "Embargo Closed",
      shippingBaseProfit: 130,
      seizureChance: 0.62,
      seizureLoss: 290,
      historicalNote: "Passed in December 1807, the Embargo Act bans U.S. exports to foreign ports. Atlantic shipping crashes overnight\u2014leaving merchant capital trapped in harbor unless pivoted into domestic mills."
    },
    NON_INTERCOURSE: {
      id: "NON_INTERCOURSE",
      label: "NON-INTERCOURSE",
      badgeClass: "phase-noninter",
      blockadeStrength: 0.58,
      blockadeLabel: "Harbor Patrols",
      shippingBaseProfit: 220,
      seizureChance: 0.48,
      seizureLoss: 260,
      historicalNote: "After 1809, trade partially reopens except with Britain and France. Impressment of American sailors continues, pushing cautious New England merchants toward river-powered manufacturing."
    },
    WAR_1812_BLOCKADE: {
      id: "WAR_1812_BLOCKADE",
      label: "WAR OF 1812 BLOCKADE",
      badgeClass: "phase-war",
      blockadeStrength: 0.95,
      blockadeLabel: "Tight Blockade",
      shippingBaseProfit: 160,
      seizureChance: 0.8,
      seizureLoss: 380,
      historicalNote: "During the War of 1812, British naval blockade rings seal New England ports and cut off imported British cloth. Domestic textile mills surge permanently to supply the nation."
    }
  };
  function getPhaseForMonth(monthIndex) {
    if (monthIndex < 11) return "PRE_EMBARGO";
    if (monthIndex < 27) return "EMBARGO_1807";
    if (monthIndex < 65) return "NON_INTERCOURSE";
    return "WAR_1812_BLOCKADE";
  }
  var MILL_SITES = [
    {
      id: "lowell",
      name: "Lowell Falls",
      river: "Merrimack River",
      nx: 0.505,
      ny: 0.435,
      buildCost: 500,
      baseOutputBolts: 100
    },
    {
      id: "waltham",
      name: "Waltham Bend",
      river: "Charles River",
      nx: 0.5,
      ny: 0.545,
      buildCost: 520,
      baseOutputBolts: 105
    },
    {
      id: "pawtucket",
      name: "Pawtucket Dam",
      river: "Blackstone River",
      nx: 0.47,
      ny: 0.635,
      buildCost: 480,
      baseOutputBolts: 95
    },
    {
      id: "hartford",
      name: "Hartford Rapids",
      river: "Connecticut River",
      nx: 0.405,
      ny: 0.585,
      buildCost: 540,
      baseOutputBolts: 110
    }
  ];
  var PORT_SITES = [
    {
      id: "boston",
      name: "Boston Harbor",
      nx: 0.57,
      ny: 0.515,
      blockadeRadiusNorm: 0.068
    },
    {
      id: "salem",
      name: "Salem Port",
      nx: 0.582,
      ny: 0.395,
      blockadeRadiusNorm: 0.056
    },
    {
      id: "providence",
      name: "Providence Bay",
      nx: 0.532,
      ny: 0.665,
      blockadeRadiusNorm: 0.058
    }
  ];
  var HISTORICAL_MILESTONES = {
    11: {
      tag: "DEC 1807 \u2022 CONGRESS",
      title: "The Embargo Act of 1807",
      body: "Congress halts all foreign exports to protest British impressment and French seizures. Atlantic shipping collapses\u2014pivot trapped capital into New England river mills!"
    },
    27: {
      tag: "MAR 1809 \u2022 TRADE SHIFT",
      title: "Non-Intercourse Act",
      body: "Trade reopens with neutral nations, but Britain and France remain off-limits. British patrols still impress sailors\u2014keep investing in domestic textile mills."
    },
    65: {
      tag: "JUN 1812 \u2022 WAR DECLARED",
      title: "War of 1812 Naval Blockade",
      body: "Royal Navy frigates tighten blockade rings around Boston, Salem, and Providence! Running the blockade is perilous, while domestic cloth demand spikes (+25% mill prices)."
    }
  };

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    mapImage;
    droughtTintOverlay;
    blockadeGfx;
    laneGfx;
    millVisuals = [];
    fortSprites = [];
    portLabels = [];
    patrolShips = [];
    merchantShips = [];
    timeElapsed = 0;
    // Computed map layout rectangle in screen pixels
    mapX = 0;
    mapY = 0;
    mapW = 1280;
    mapH = 720;
    boundOnStateChanged;
    boundOnFloatingPop;
    constructor() {
      super({ key: "MapScene" });
    }
    setSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("map_bg", "assets/backgrounds/new_england_map.png");
      this.load.image("merchant_ship", "assets/sprites/merchant_ship.png");
      this.load.image("warship", "assets/sprites/warship.png");
      this.load.image("textile_mill", "assets/sprites/textile_mill.png");
      this.load.image("water_wheel", "assets/sprites/water_wheel.png");
      this.load.image("coastal_fort", "assets/sprites/coastal_fort.png");
    }
    create() {
      this.millVisuals = [];
      this.fortSprites = [];
      this.portLabels = [];
      this.patrolShips = [];
      this.merchantShips = [];
      this.timeElapsed = 0;
      this.mapImage = this.add.image(0, 0, "map_bg").setOrigin(0, 0).setDepth(0);
      this.droughtTintOverlay = this.add.rectangle(0, 0, 100, 100, 13142574, 0.22).setOrigin(0, 0).setDepth(1).setVisible(false);
      this.laneGfx = this.add.graphics().setDepth(2);
      this.blockadeGfx = this.add.graphics().setDepth(3);
      PORT_SITES.forEach((port) => {
        const fort = this.add.image(0, 0, "coastal_fort").setDepth(5).setVisible(false);
        this.fortSprites.push(fort);
        const label = this.add.text(0, 0, port.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#16324f",
          backgroundColor: "rgba(246, 238, 220, 0.85)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5, 0).setDepth(8);
        this.portLabels.push(label);
      });
      PORT_SITES.forEach((_, idx) => {
        for (let k = 0; k < 2; k++) {
          const sprite = this.add.image(0, 0, "warship").setDepth(6);
          const nation = k === 0 ? "british" : "french";
          if (nation === "french") {
            sprite.setTint(13163775);
          }
          this.patrolShips.push({
            sprite,
            portIndex: idx,
            angle: idx * 1.9 + k * Math.PI,
            speed: 0.35 + idx * 0.06,
            orbitScale: k === 0 ? 1 : 1.32,
            nation
          });
        }
      });
      const merchantRoutes = [
        { baseNx: 0.65, baseNy: 0.49, phaseOffset: 0, speed: 0.55 },
        { baseNx: 0.68, baseNy: 0.62, phaseOffset: 2.1, speed: 0.45 },
        { baseNx: 0.64, baseNy: 0.38, phaseOffset: 4.2, speed: 0.5 }
      ];
      merchantRoutes.forEach((r) => {
        const sprite = this.add.image(0, 0, "merchant_ship").setDepth(6);
        this.merchantShips.push({ sprite, ...r });
      });
      for (const mill of this.sim.state.mills) {
        const container = this.add.container(0, 0).setDepth(7);
        const selectRing = this.add.graphics();
        const blueprintGfx = this.add.graphics();
        const millSprite = this.add.image(0, -6, "textile_mill").setVisible(false);
        const wheelSprite = this.add.image(24, 10, "water_wheel").setVisible(false);
        const guildBg = this.add.circle(0, 0, 10, 12093231, 1).setStrokeStyle(2, 16774358);
        const guildStar = this.add.text(0, 0, "\u2605", {
          fontFamily: "Spectral, serif",
          fontSize: "12px",
          color: "#fff9ec"
        }).setOrigin(0.5);
        const guildBadge = this.add.container(-22, -22, [guildBg, guildStar]).setVisible(false);
        const labelText = this.add.text(0, 26, mill.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#1b2838",
          backgroundColor: "rgba(248, 241, 224, 0.92)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5, 0);
        const hitZone = this.add.zone(0, 0, 86, 74).setInteractive({ useHandCursor: true });
        hitZone.on("pointerdown", () => {
          if (this.sim.state.screen === "playing") {
            this.sim.selectMill(mill.id);
          }
        });
        container.add([selectRing, blueprintGfx, millSprite, wheelSprite, guildBadge, labelText, hitZone]);
        this.millVisuals.push({
          id: mill.id,
          container,
          blueprintGfx,
          millSprite,
          wheelSprite,
          guildBadge,
          selectRing,
          labelText,
          hitZone
        });
      }
      this.boundOnStateChanged = () => this.syncFromState();
      this.boundOnFloatingPop = (pop) => this.spawnFloatingPop(pop);
      this.sim.on("stateChanged", this.boundOnStateChanged);
      this.sim.on("floatingPop", this.boundOnFloatingPop);
      this.scale.on("resize", this.handleResize, this);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.handleResize, this);
        if (this.boundOnStateChanged) this.sim.off("stateChanged", this.boundOnStateChanged);
        if (this.boundOnFloatingPop) this.sim.off("floatingPop", this.boundOnFloatingPop);
      });
      this.handleResize();
      this.syncFromState();
    }
    normToScreen(nx, ny) {
      return {
        x: this.mapX + nx * this.mapW,
        y: this.mapY + ny * this.mapH
      };
    }
    handleResize() {
      const viewW = this.scale.width;
      const viewH = this.scale.height;
      const isPlaying = this.sim?.state.screen === "playing";
      const isCompact = viewW <= 920 || viewH <= 500;
      const topBarH = isPlaying ? isCompact ? 44 : 54 : 0;
      const ledgerW = isPlaying ? isCompact ? 274 : 344 : 0;
      const availW = Math.max(320, viewW - ledgerW);
      const availH = Math.max(240, viewH - topBarH);
      const mapAspect = 2;
      const availAspect = availW / availH;
      if (availAspect > mapAspect) {
        this.mapW = availW;
        this.mapH = availW / mapAspect;
        this.mapX = 0;
        this.mapY = topBarH + (availH - this.mapH) * 0.5;
      } else {
        this.mapH = availH;
        this.mapW = availH * mapAspect;
        const desiredCenterX = availW * 0.52;
        this.mapX = import_phaser.default.Math.Clamp(desiredCenterX - this.mapW * 0.53, availW - this.mapW, 0);
        this.mapY = topBarH;
      }
      this.mapImage.setPosition(this.mapX, this.mapY).setDisplaySize(this.mapW, this.mapH);
      this.droughtTintOverlay.setPosition(this.mapX, this.mapY).setSize(this.mapW * 0.62, this.mapH);
      const spriteScale = import_phaser.default.Math.Clamp(this.mapH / 820, 0.55, 1.05);
      PORT_SITES.forEach((port, idx) => {
        const pos = this.normToScreen(port.nx, port.ny);
        this.fortSprites[idx].setPosition(pos.x, pos.y).setScale(0.2 * spriteScale);
        this.portLabels[idx].setPosition(pos.x, pos.y + 18 * spriteScale);
      });
      this.millVisuals.forEach((mv) => {
        const millData = this.sim.state.mills.find((m) => m.id === mv.id);
        if (!millData) return;
        const pos = this.normToScreen(millData.nx, millData.ny);
        mv.container.setPosition(pos.x, pos.y).setScale(spriteScale);
      });
      this.syncFromState();
    }
    syncFromState() {
      if (!this.sim) return;
      const s = this.sim.state;
      this.droughtTintOverlay.setVisible(s.droughtMonthsLeft > 0);
      this.fortSprites.forEach((fort, idx) => {
        const threshold = (idx + 1) * 30;
        fort.setVisible(s.coastalDefense >= threshold);
      });
      for (const mv of this.millVisuals) {
        const mill = s.mills.find((m) => m.id === mv.id);
        if (!mill) continue;
        const isSelected = s.selectedMillId === mill.id && s.screen === "playing";
        mv.selectRing.clear();
        if (isSelected) {
          mv.selectRing.lineStyle(2.5, 11026989, 0.95);
          mv.selectRing.strokeRoundedRect(-40, -34, 80, 62, 8);
        }
        mv.blueprintGfx.clear();
        if (!mill.built) {
          mv.millSprite.setVisible(false);
          mv.wheelSprite.setVisible(false);
          mv.guildBadge.setVisible(false);
          mv.blueprintGfx.fillStyle(2051705, 0.84);
          mv.blueprintGfx.fillRoundedRect(-28, -22, 56, 40, 5);
          mv.blueprintGfx.lineStyle(1.8, 14281983, 0.92);
          mv.blueprintGfx.strokeRoundedRect(-28, -22, 56, 40, 5);
          mv.blueprintGfx.lineStyle(1, 9224946, 0.45);
          mv.blueprintGfx.lineBetween(-28, -2, 28, -2);
          mv.blueprintGfx.lineBetween(0, -22, 0, 18);
          mv.blueprintGfx.strokeRect(-16, -13, 32, 22);
          mv.labelText.setText(`${mill.name} (Blueprint)`);
        } else {
          mv.millSprite.setVisible(true).setScale(0.24 + (mill.wheelLevel - 1) * 0.025);
          const wheelScale = 0.12 + (mill.wheelLevel - 1) * 0.04;
          mv.wheelSprite.setVisible(true).setScale(wheelScale);
          mv.guildBadge.setVisible(mill.guildTrained);
          const bolts = this.sim.getMillMonthlyBolts(mill);
          mv.labelText.setText(`${mill.name} \u2022 ${bolts}b/m`);
        }
      }
    }
    spawnFloatingPop(pop) {
      const pos = this.normToScreen(pop.nx, pop.ny);
      const txt = this.add.text(pos.x, pos.y, pop.text, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#ffffff",
        backgroundColor: pop.color,
        padding: { x: 6, y: 3 }
      }).setOrigin(0.5).setDepth(20);
      this.tweens.add({
        targets: txt,
        y: pos.y - 36,
        alpha: 0,
        duration: 1500,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dtSec = Math.min(delta / 1e3, 0.1);
      this.timeElapsed += dtSec;
      if (this.sim) {
        this.sim.step(dtSec);
      }
      const s = this.sim.state;
      const phaseMeta = PHASE_CONFIG[s.phase];
      const spriteScale = import_phaser.default.Math.Clamp(this.mapH / 820, 0.55, 1.05);
      const droughtHalt = s.droughtMonthsLeft > 0 && !s.droughtMitigated;
      const droughtSlow = s.droughtMonthsLeft > 0 && s.droughtMitigated ? 0.45 : 1;
      const simSpeedFactor = s.paused && s.screen === "playing" ? 0.15 : s.speed;
      for (const mv of this.millVisuals) {
        const mill = s.mills.find((m) => m.id === mv.id);
        if (mill && mill.built && !droughtHalt) {
          const spinRate = (1.1 + mill.wheelLevel * 0.75) * droughtSlow * (0.6 + simSpeedFactor * 0.4);
          mv.wheelSprite.rotation += dtSec * spinRate;
        }
      }
      this.laneGfx.clear();
      const laneAlpha = s.merchantPolicy === "run" ? 0.55 : 0.18;
      this.laneGfx.lineStyle(2, 16183004, laneAlpha);
      PORT_SITES.forEach((port) => {
        const p1 = this.normToScreen(port.nx + 0.01, port.ny);
        const p2 = this.normToScreen(0.95, port.ny - 0.04);
        this.drawDashedLine(this.laneGfx, p1.x, p1.y, p2.x, p2.y, 10, 8);
      });
      this.blockadeGfx.clear();
      const strength = phaseMeta.blockadeStrength;
      const tightness = 1.28 - strength * 0.42;
      const pulse = 1 + Math.sin(this.timeElapsed * 2.4) * 0.035;
      PORT_SITES.forEach((port, idx) => {
        const center = this.normToScreen(port.nx + 0.015, port.ny);
        const baseR = port.blockadeRadiusNorm * this.mapW * tightness * pulse;
        this.blockadeGfx.lineStyle(2, 2512010, 0.35 + strength * 0.4);
        this.drawDashedArc(this.blockadeGfx, center.x, center.y, baseR * 1.28, -Math.PI * 0.48, Math.PI * 0.48, 12);
        this.blockadeGfx.lineStyle(2.8, 10365483, 0.42 + strength * 0.52);
        this.drawDashedArc(this.blockadeGfx, center.x, center.y, baseR, -Math.PI * 0.52, Math.PI * 0.52, 10);
        this.patrolShips.filter((p) => p.portIndex === idx).forEach((ship) => {
          const speedMult = 0.5 + strength * 1.1;
          ship.angle += dtSec * ship.speed * speedMult;
          const arcAngle = Math.sin(ship.angle) * 0.85;
          const r = baseR * ship.orbitScale;
          const sx = center.x + Math.cos(arcAngle) * r;
          const sy = center.y + Math.sin(arcAngle) * r;
          ship.sprite.setPosition(sx, sy).setScale(0.22 * spriteScale);
          const dir = Math.cos(ship.angle) >= 0 ? 1 : -1;
          ship.sprite.setRotation(arcAngle + Math.PI / 2 * dir);
          ship.sprite.setAlpha(ship.nation === "british" ? 0.95 : 0.45 + strength * 0.5);
        });
      });
      this.merchantShips.forEach((ms, idx) => {
        const port = PORT_SITES[idx % PORT_SITES.length];
        ms.sprite.setScale(0.21 * spriteScale);
        if (s.merchantPolicy === "run" || s.screen === "title") {
          const wave = Math.sin(this.timeElapsed * ms.speed + ms.phaseOffset);
          const nx = port.nx + 0.03 + (wave * 0.5 + 0.5) * 0.14;
          const ny = port.ny + Math.cos(this.timeElapsed * ms.speed * 0.8 + ms.phaseOffset) * 0.018;
          const pos = this.normToScreen(nx, ny);
          ms.sprite.setPosition(pos.x, pos.y);
          ms.sprite.setFlipX(Math.cos(this.timeElapsed * ms.speed + ms.phaseOffset) < 0);
          ms.sprite.setAlpha(0.95);
        } else {
          const pos = this.normToScreen(port.nx - 8e-3, port.ny + 5e-3);
          const bob = Math.sin(this.timeElapsed * 2 + ms.phaseOffset) * 2.5;
          ms.sprite.setPosition(pos.x, pos.y + bob);
          ms.sprite.setFlipX(false);
          ms.sprite.setAlpha(0.75);
        }
      });
    }
    drawDashedLine(gfx, x1, y1, x2, y2, dashLen, gapLen) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      if (dist <= 0) return;
      const steps = Math.floor(dist / (dashLen + gapLen));
      for (let i = 0; i <= steps; i++) {
        const t0 = i * (dashLen + gapLen) / dist;
        const t1 = Math.min(1, (i * (dashLen + gapLen) + dashLen) / dist);
        gfx.lineBetween(x1 + dx * t0, y1 + dy * t0, x1 + dx * t1, y1 + dy * t1);
      }
    }
    drawDashedArc(gfx, cx, cy, r, startAngle, endAngle, segments) {
      const step = (endAngle - startAngle) / segments;
      for (let i = 0; i < segments; i++) {
        const a0 = startAngle + i * step;
        const a1 = a0 + step * 0.62;
        gfx.beginPath();
        gfx.arc(cx, cy, r, a0, a1, false);
        gfx.strokePath();
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim/Simulation.ts
  var MONTH_DURATION_SEC = 2.4;
  var SABOTAGE_MONTHS = /* @__PURE__ */ new Set([19, 44, 74]);
  var DROUGHT_MONTHS = /* @__PURE__ */ new Set([31, 55, 79]);
  var Simulation = class extends eventemitter3_default {
    state;
    monthAccumulator = 0;
    rngState = 18120618;
    constructor(bestScore = 0) {
      super();
      this.state = this.createInitialState(bestScore);
    }
    nextRand() {
      let t = this.rngState += 1831565813;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    createInitialState(bestScore) {
      const mills = MILL_SITES.map((cfg) => ({
        ...cfg,
        built: false,
        wheelLevel: 1,
        guildTrained: false
      }));
      return {
        screen: "title",
        paused: false,
        speed: 1,
        monthIndex: 0,
        year: 1807,
        month: 0,
        phase: "PRE_EMBARGO",
        capital: STARTING_CAPITAL,
        monthlyNet: 180,
        lastShippingIncome: 300,
        lastShippingLoss: 0,
        lastIndustryIncome: 0,
        domesticBoltsPerMonth: 0,
        totalShippingLosses: 0,
        coastalDefense: 20,
        merchantPolicy: "run",
        selectedMillId: mills[0].id,
        mills,
        droughtMonthsLeft: 0,
        droughtMitigated: false,
        sabotageMonthsLeft: 0,
        activeDispatch: null,
        embargoStats: { shippingLosses: 0, shippingIncome: 0, peakMillBolts: 0, monthsElapsed: 0 },
        warStats: { shippingLosses: 0, shippingIncome: 0, peakMillBolts: 0, monthsElapsed: 0 },
        history: [
          {
            monthIndex: 0,
            year: 1807,
            month: 0,
            phase: "PRE_EMBARGO",
            shippingIncome: 300,
            industryIncome: 0,
            capital: STARTING_CAPITAL,
            industryBolts: 0
          }
        ],
        outcome: "none",
        score: 0,
        bestScore
      };
    }
    startNewGame() {
      const best = this.state.bestScore;
      this.rngState = 18120618;
      this.monthAccumulator = 0;
      this.state = this.createInitialState(best);
      this.state.screen = "playing";
      this.state.activeDispatch = {
        id: "intro_1807",
        tag: "JAN 1807 \u2022 PORT LEDGER",
        title: "Atlantic Clouds Gather",
        body: "Your merchant fleet currently profits from neutral Atlantic trade, but British & French warships are harassing ships. Build your first New England river mill before trade freezes!",
        kind: "historical",
        primaryLabel: "Understood"
      };
      this.emit("sfx", "bell");
      this.emit("stateChanged", this.state);
    }
    setBestScore(best) {
      if (Number.isFinite(best) && best > this.state.bestScore) {
        this.state.bestScore = best;
      }
    }
    setPaused(paused) {
      if (this.state.screen !== "playing") return;
      this.state.paused = paused;
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    togglePause() {
      this.setPaused(!this.state.paused);
    }
    setSpeed(speed) {
      this.state.speed = speed;
      if (this.state.paused && this.state.screen === "playing") {
        this.state.paused = false;
      }
      this.emit("sfx", "click");
      this.emit("stateChanged", this.state);
    }
    selectMill(millId) {
      if (this.state.mills.some((m) => m.id === millId)) {
        this.state.selectedMillId = millId;
        this.emit("sfx", "click");
        this.emit("stateChanged", this.state);
      }
    }
    setMerchantPolicy(policy) {
      if (this.state.screen !== "playing") return;
      if (this.state.merchantPolicy === policy) return;
      this.state.merchantPolicy = policy;
      this.emit("sfx", "bell");
      this.emit("stateChanged", this.state);
    }
    getMillMonthlyBolts(mill) {
      if (!mill.built) return 0;
      const wheelMultiplier = Math.pow(2, mill.wheelLevel - 1);
      const errorFactor = mill.guildTrained ? 1 : 0.75;
      let bolts = mill.baseOutputBolts * wheelMultiplier * errorFactor;
      if (this.state.droughtMonthsLeft > 0) {
        bolts *= this.state.droughtMitigated ? 0.5 : 0;
      }
      if (this.state.sabotageMonthsLeft > 0) {
        bolts *= 0.6;
      }
      return Math.round(bolts);
    }
    getTotalDomesticBolts() {
      return this.state.mills.reduce((sum, m) => sum + this.getMillMonthlyBolts(m), 0);
    }
    buildMill(millId) {
      if (this.state.screen !== "playing") return false;
      const mill = this.state.mills.find((m) => m.id === millId);
      if (!mill || mill.built || this.state.capital < mill.buildCost) return false;
      this.state.capital -= mill.buildCost;
      mill.built = true;
      this.state.selectedMillId = mill.id;
      this.state.domesticBoltsPerMonth = this.getTotalDomesticBolts();
      this.emit("sfx", "mill");
      this.emit("floatingPop", {
        nx: mill.nx,
        ny: mill.ny - 0.04,
        text: `${mill.name} Built!`,
        color: "#2a6f4e"
      });
      this.emit("stateChanged", this.state);
      return true;
    }
    upgradeWaterWheel(millId) {
      if (this.state.screen !== "playing") return false;
      const mill = this.state.mills.find((m) => m.id === millId);
      if (!mill || !mill.built || mill.wheelLevel >= 3) return false;
      const cost = WHEEL_UPGRADE_COSTS[mill.wheelLevel];
      if (!cost || this.state.capital < cost) return false;
      this.state.capital -= cost;
      mill.wheelLevel += 1;
      this.state.domesticBoltsPerMonth = this.getTotalDomesticBolts();
      this.emit("sfx", "wheel");
      this.emit("floatingPop", {
        nx: mill.nx,
        ny: mill.ny - 0.045,
        text: `2\xD7 Water Wheel!`,
        color: "#1f4e79"
      });
      this.emit("stateChanged", this.state);
      return true;
    }
    trainApprenticeGuild(millId) {
      if (this.state.screen !== "playing") return false;
      const mill = this.state.mills.find((m) => m.id === millId);
      if (!mill || !mill.built || mill.guildTrained) return false;
      if (this.state.capital < GUILD_TRAIN_COST) return false;
      this.state.capital -= GUILD_TRAIN_COST;
      mill.guildTrained = true;
      this.state.domesticBoltsPerMonth = this.getTotalDomesticBolts();
      this.emit("sfx", "upgrade");
      this.emit("floatingPop", {
        nx: mill.nx,
        ny: mill.ny - 0.045,
        text: `0% Errors (Guild)!`,
        color: "#9c6615"
      });
      this.emit("stateChanged", this.state);
      return true;
    }
    fortifyHarbors() {
      if (this.state.screen !== "playing") return false;
      if (this.state.coastalDefense >= 100 || this.state.capital < FORTIFY_COST) return false;
      this.state.capital -= FORTIFY_COST;
      this.state.coastalDefense = Math.min(100, this.state.coastalDefense + FORTIFY_GAIN);
      this.emit("sfx", "coin");
      this.emit("floatingPop", {
        nx: 0.565,
        ny: 0.49,
        text: `Defense ${this.state.coastalDefense}%`,
        color: "#16324f"
      });
      this.emit("stateChanged", this.state);
      return true;
    }
    resolveDispatch(choice) {
      const dispatch = this.state.activeDispatch;
      if (!dispatch) return;
      if (dispatch.kind === "sabotage" && choice === "primary") {
        const cost = dispatch.primaryCost ?? 150;
        if (this.state.capital >= cost) {
          this.state.capital -= cost;
          this.state.sabotageMonthsLeft = 0;
          this.emit("sfx", "upgrade");
          this.emit("floatingPop", {
            nx: 0.51,
            ny: 0.52,
            text: `Smugglers Cleared!`,
            color: "#2a6f4e"
          });
        }
      } else if (dispatch.kind === "drought" && choice === "primary") {
        const cost = dispatch.primaryCost ?? 200;
        if (this.state.capital >= cost) {
          this.state.capital -= cost;
          this.state.droughtMitigated = true;
          this.emit("sfx", "wheel");
          this.emit("floatingPop", {
            nx: 0.47,
            ny: 0.53,
            text: `Mill Ponds Opened!`,
            color: "#1f4e79"
          });
        }
      } else {
        this.emit("sfx", "click");
      }
      this.state.activeDispatch = null;
      this.state.domesticBoltsPerMonth = this.getTotalDomesticBolts();
      this.emit("stateChanged", this.state);
    }
    /** Advance simulation by real seconds (called by Phaser update & window.game.sim) */
    step(dtSeconds) {
      if (this.state.screen !== "playing" || this.state.paused) return;
      const clampedDt = Math.min(Math.max(dtSeconds, 0), 5);
      this.monthAccumulator += clampedDt * this.state.speed;
      while (this.monthAccumulator >= MONTH_DURATION_SEC && this.state.screen === "playing") {
        this.monthAccumulator -= MONTH_DURATION_SEC;
        this.advanceOneMonth();
      }
    }
    advanceOneMonth() {
      const s = this.state;
      s.monthIndex += 1;
      s.year = 1807 + Math.floor(s.monthIndex / 12);
      s.month = s.monthIndex % 12;
      const prevPhase = s.phase;
      s.phase = getPhaseForMonth(s.monthIndex);
      const phaseMeta = PHASE_CONFIG[s.phase];
      if (s.droughtMonthsLeft > 0) {
        s.droughtMonthsLeft -= 1;
        if (s.droughtMonthsLeft === 0) s.droughtMitigated = false;
      }
      if (s.sabotageMonthsLeft > 0) {
        s.sabotageMonthsLeft -= 1;
      }
      if (HISTORICAL_MILESTONES[s.monthIndex]) {
        const m = HISTORICAL_MILESTONES[s.monthIndex];
        s.activeDispatch = {
          id: `milestone_${s.monthIndex}`,
          tag: m.tag,
          title: m.title,
          body: m.body,
          kind: "historical",
          primaryLabel: "Acknowledge"
        };
        this.emit("sfx", "bell");
      } else if (prevPhase !== s.phase) {
        this.emit("sfx", "bell");
      }
      const builtMillCount = s.mills.filter((m) => m.built).length;
      if (SABOTAGE_MONTHS.has(s.monthIndex) && builtMillCount > 0) {
        if (s.coastalDefense >= 50) {
          s.capital += 120;
          this.emit("sfx", "upgrade");
          this.emit("floatingPop", {
            nx: 0.56,
            ny: 0.48,
            text: `Patrols Blocked Smugglers +$120`,
            color: "#2a6f4e"
          });
        } else {
          s.sabotageMonthsLeft = 2;
          s.activeDispatch = {
            id: `sabotage_${s.monthIndex}`,
            tag: "HAZARD \u2022 SMUGGLER SABOTAGE",
            title: "Cargo Sabotage Disrupts Mills!",
            body: "Smugglers raided raw cotton barges along the coast! Mill output drops 40% for 2 months unless you dispatch emergency river patrols (or raise Coastal Defense to 50%+).",
            kind: "sabotage",
            primaryLabel: "Dispatch Patrols",
            primaryCost: 150,
            secondaryLabel: "Endure Disruption"
          };
          this.emit("sfx", "sabotage");
          this.emit("floatingPop", {
            nx: 0.51,
            ny: 0.55,
            text: `SABOTAGE! -40% Output`,
            color: "#9e2a2b"
          });
        }
      } else if (DROUGHT_MONTHS.has(s.monthIndex) && builtMillCount > 0) {
        s.droughtMonthsLeft = 2;
        s.droughtMitigated = false;
        s.activeDispatch = {
          id: `drought_${s.monthIndex}`,
          tag: "HAZARD \u2022 SUMMER DROUGHT",
          title: "New England River Drought!",
          body: "Low summer rainfall has slowed river currents, halting water wheels for 2 months. Open emergency mill-pond sluices ($200) to maintain 50% production, or rely on reserves.",
          kind: "drought",
          primaryLabel: "Open Mill Ponds",
          primaryCost: 200,
          secondaryLabel: "Hold Reserves"
        };
        this.emit("sfx", "drought");
        this.emit("floatingPop", {
          nx: 0.45,
          ny: 0.54,
          text: `RIVER DROUGHT! Wheels Halted`,
          color: "#9c6615"
        });
      }
      let shippingIncome = 0;
      let shippingLoss = 0;
      if (s.merchantPolicy === "run") {
        shippingIncome = phaseMeta.shippingBaseProfit;
        const defenseReduction = s.coastalDefense / 100 * 0.35;
        const effectiveSeizureChance = Math.max(0.08, phaseMeta.seizureChance - defenseReduction);
        if (this.nextRand() < effectiveSeizureChance) {
          shippingLoss = Math.round(phaseMeta.seizureLoss * (1 - defenseReduction * 0.5));
          s.totalShippingLosses += shippingLoss;
          this.emit("floatingPop", {
            nx: 0.64,
            ny: 0.52,
            text: `Ship Seized -$${shippingLoss}`,
            color: "#9e2a2b"
          });
        }
      } else {
        shippingIncome = 25;
        shippingLoss = 0;
      }
      const bolts = this.getTotalDomesticBolts();
      const wartimePriceBonus = s.phase === "WAR_1812_BLOCKADE" ? 1.25 : 1;
      const industryIncome = Math.round(bolts * BOLT_PRICE * wartimePriceBonus);
      const upkeep = 115 + builtMillCount * 22 + Math.round(s.coastalDefense * 0.45);
      const net = shippingIncome - shippingLoss + industryIncome - upkeep;
      s.capital = Math.round(s.capital + net);
      s.monthlyNet = net;
      s.lastShippingIncome = shippingIncome;
      s.lastShippingLoss = shippingLoss;
      s.lastIndustryIncome = industryIncome;
      s.domesticBoltsPerMonth = bolts;
      if (industryIncome >= 200 && s.monthIndex % 2 === 0) {
        const builtMills = s.mills.filter((m) => m.built);
        const target = builtMills[s.monthIndex % builtMills.length];
        if (target) {
          this.emit("floatingPop", {
            nx: target.nx,
            ny: target.ny - 0.03,
            text: `+$${industryIncome} cloth`,
            color: "#2a6f4e"
          });
        }
      }
      if (s.phase === "EMBARGO_1807") {
        s.embargoStats.monthsElapsed += 1;
        s.embargoStats.shippingLosses += shippingLoss;
        s.embargoStats.shippingIncome += shippingIncome;
        s.embargoStats.peakMillBolts = Math.max(s.embargoStats.peakMillBolts, bolts);
      } else if (s.phase === "WAR_1812_BLOCKADE") {
        s.warStats.monthsElapsed += 1;
        s.warStats.shippingLosses += shippingLoss;
        s.warStats.shippingIncome += shippingIncome;
        s.warStats.peakMillBolts = Math.max(s.warStats.peakMillBolts, bolts);
      }
      if (s.monthIndex % 2 === 0 || s.monthIndex >= TOTAL_MONTHS) {
        s.history.push({
          monthIndex: s.monthIndex,
          year: s.year,
          month: s.month,
          phase: s.phase,
          shippingIncome: Math.max(0, shippingIncome - shippingLoss),
          industryIncome,
          capital: s.capital,
          industryBolts: bolts
        });
      }
      s.score = Math.max(
        0,
        Math.round(s.capital * 0.5 + bolts * 4 + s.coastalDefense * 12 + builtMillCount * 250 - s.totalShippingLosses * 0.25)
      );
      if (s.capital <= BANKRUPTCY_THRESHOLD) {
        s.screen = "gameover";
        s.outcome = "defeat_bankrupt";
        s.activeDispatch = null;
        this.finalizeScore();
        this.emit("sfx", "sabotage");
        this.emit("gameOver", s);
      } else if (s.monthIndex >= TOTAL_MONTHS) {
        s.screen = "gameover";
        s.activeDispatch = null;
        s.outcome = builtMillCount >= 2 || bolts >= 300 ? "victory_industrial" : "victory_survived";
        this.finalizeScore();
        this.emit("sfx", "upgrade");
        this.emit("gameOver", s);
      }
      this.emit("monthTick", s);
      this.emit("stateChanged", s);
    }
    finalizeScore() {
      if (this.state.score > this.state.bestScore) {
        this.state.bestScore = this.state.score;
      }
    }
  };

  // src/ui/LedgerUI.ts
  var LedgerUI = class {
    sim;
    sound;
    activeTab = "capital";
    // DOM elements
    topBar = document.getElementById("top-bar");
    ledgerPanel = document.getElementById("ledger-panel");
    titleOverlay = document.getElementById("title-overlay");
    summaryOverlay = document.getElementById("summary-overlay");
    eventBanner = document.getElementById("event-banner");
    mapAlerts = document.getElementById("map-alerts");
    hudDate = document.getElementById("hud-date");
    hudPhase = document.getElementById("hud-phase");
    hudCapital = document.getElementById("hud-capital");
    hudNet = document.getElementById("hud-net");
    hudIndustry = document.getElementById("hud-industry");
    hudDefense = document.getElementById("hud-defense");
    hudLosses = document.getElementById("hud-losses");
    btnPause = document.getElementById("btn-pause");
    btnSpeed1 = document.getElementById("btn-speed-1");
    btnSpeed2 = document.getElementById("btn-speed-2");
    btnSpeed3 = document.getElementById("btn-speed-3");
    btnMute = document.getElementById("btn-mute");
    tabCapital = document.getElementById("tab-capital");
    tabCompare = document.getElementById("tab-compare");
    panelCapital = document.getElementById("panel-capital");
    panelCompare = document.getElementById("panel-compare");
    btnPolicyHold = document.getElementById("btn-policy-hold");
    btnPolicyRun = document.getElementById("btn-policy-run");
    blockadeLabel = document.getElementById("blockade-intensity-label");
    defenseStatusText = document.getElementById("defense-status-text");
    defenseMeterFill = document.getElementById("defense-meter-fill");
    btnFortify = document.getElementById("btn-fortify");
    millsBuiltCount = document.getElementById("mills-built-count");
    millsList = document.getElementById("mills-list");
    economyChart = document.getElementById("economy-chart");
    cmpEmbLoss = document.getElementById("cmp-emb-loss");
    cmpEmbShip = document.getElementById("cmp-emb-ship");
    cmpEmbMill = document.getElementById("cmp-emb-mill");
    cmpWarLoss = document.getElementById("cmp-war-loss");
    cmpWarShip = document.getElementById("cmp-war-ship");
    cmpWarMill = document.getElementById("cmp-war-mill");
    historicalNote = document.getElementById("historical-note");
    eventTag = document.getElementById("event-tag");
    eventTitle = document.getElementById("event-title");
    eventBody = document.getElementById("event-body");
    eventActions = document.getElementById("event-actions");
    btnStartGame = document.getElementById("btn-start-game");
    btnRestartGame = document.getElementById("btn-restart-game");
    lastDispatchId = null;
    onLayoutChange;
    constructor(sim, sound, onLayoutChange) {
      this.sim = sim;
      this.sound = sound;
      this.onLayoutChange = onLayoutChange;
      this.bindEvents();
      this.sim.on("stateChanged", (state) => this.render(state));
      this.render(this.sim.state);
    }
    bindEvents() {
      const startHandler = () => {
        this.sound.unlockAndStartBgm();
        this.sim.startNewGame();
        this.onLayoutChange?.();
      };
      this.btnStartGame.addEventListener("click", startHandler);
      this.btnRestartGame.addEventListener("click", startHandler);
      this.btnPause.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sim.togglePause();
      });
      this.btnSpeed1.addEventListener("click", () => this.sim.setSpeed(1));
      this.btnSpeed2.addEventListener("click", () => this.sim.setSpeed(2));
      this.btnSpeed3.addEventListener("click", () => this.sim.setSpeed(3));
      this.btnMute.addEventListener("click", () => {
        const muted = this.sound.toggleMute();
        this.btnMute.textContent = muted ? "MUTE" : "SFX";
        this.btnMute.classList.toggle("active", muted);
      });
      this.tabCapital.addEventListener("click", () => this.setTab("capital"));
      this.tabCompare.addEventListener("click", () => this.setTab("compare"));
      this.btnPolicyHold.addEventListener("click", () => this.sim.setMerchantPolicy("hold"));
      this.btnPolicyRun.addEventListener("click", () => this.sim.setMerchantPolicy("run"));
      this.btnFortify.addEventListener("click", () => this.sim.fortifyHarbors());
      window.addEventListener("keydown", (e) => {
        if (this.sim.state.screen === "title" && (e.code === "Space" || e.code === "Enter")) {
          e.preventDefault();
          startHandler();
          return;
        }
        if (this.sim.state.screen !== "playing") return;
        if (e.code === "Space") {
          e.preventDefault();
          this.sim.togglePause();
        } else if (e.key === "1") {
          this.sim.setSpeed(1);
        } else if (e.key === "2") {
          this.sim.setSpeed(2);
        } else if (e.key === "3") {
          this.sim.setSpeed(3);
        }
      });
    }
    setTab(tab) {
      this.activeTab = tab;
      this.sound.play("click");
      this.tabCapital.classList.toggle("active", tab === "capital");
      this.tabCompare.classList.toggle("active", tab === "compare");
      this.panelCapital.classList.toggle("hidden", tab !== "capital");
      this.panelCompare.classList.toggle("hidden", tab !== "compare");
      this.render(this.sim.state);
    }
    render(s) {
      const isTitle = s.screen === "title";
      const isPlaying = s.screen === "playing";
      const isGameOver = s.screen === "gameover";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.topBar.classList.toggle("hidden", !isPlaying);
      this.ledgerPanel.classList.toggle("hidden", !isPlaying);
      this.summaryOverlay.classList.toggle("hidden", !isGameOver);
      if (isGameOver) {
        this.eventBanner.classList.add("hidden");
        this.mapAlerts.innerHTML = "";
        this.renderSummary(s);
        return;
      }
      if (!isPlaying) return;
      const phaseMeta = PHASE_CONFIG[s.phase];
      this.hudDate.textContent = `${MONTH_NAMES[s.month]} ${s.year}`;
      this.hudPhase.textContent = phaseMeta.label;
      this.hudPhase.className = `phase-badge ${phaseMeta.badgeClass}`;
      this.hudCapital.textContent = `$${s.capital.toLocaleString()}`;
      this.hudCapital.className = `metric-val ${s.capital < 0 ? "neg" : "gold"}`;
      const netPrefix = s.monthlyNet >= 0 ? "+" : "-";
      this.hudNet.textContent = `${netPrefix}$${Math.abs(s.monthlyNet).toLocaleString()}`;
      this.hudNet.className = `metric-val ${s.monthlyNet >= 0 ? "pos" : "neg"}`;
      this.hudIndustry.textContent = `${s.domesticBoltsPerMonth} b/m`;
      this.hudDefense.textContent = `${s.coastalDefense}%`;
      this.hudLosses.textContent = `$${s.totalShippingLosses.toLocaleString()}`;
      this.btnPause.textContent = s.paused ? "\u25B6" : "II";
      this.btnPause.classList.toggle("active", s.paused);
      this.btnSpeed1.classList.toggle("active", !s.paused && s.speed === 1);
      this.btnSpeed2.classList.toggle("active", !s.paused && s.speed === 2);
      this.btnSpeed3.classList.toggle("active", !s.paused && s.speed === 3);
      this.blockadeLabel.textContent = phaseMeta.blockadeLabel;
      this.btnPolicyHold.className = `policy-btn ${s.merchantPolicy === "hold" ? "active-safe" : ""}`;
      this.btnPolicyRun.className = `policy-btn ${s.merchantPolicy === "run" ? "active-risk" : ""}`;
      this.defenseStatusText.textContent = s.coastalDefense >= 50 ? `${s.coastalDefense}% (Blocks Smugglers)` : `${s.coastalDefense}% Ready`;
      this.defenseMeterFill.style.width = `${s.coastalDefense}%`;
      this.btnFortify.disabled = s.coastalDefense >= 100 || s.capital < FORTIFY_COST;
      const fortifyCostTag = this.btnFortify.querySelector(".cost-tag");
      if (fortifyCostTag) {
        fortifyCostTag.textContent = s.coastalDefense >= 100 ? "MAX" : `$${FORTIFY_COST}`;
      }
      const alertHtml = [];
      if (s.droughtMonthsLeft > 0) {
        alertHtml.push(
          `<div class="hazard-pill drought">RIVER DROUGHT (${s.droughtMonthsLeft}m): ${s.droughtMitigated ? "Mill Ponds 50% Output" : "Water Wheels Halted"}</div>`
        );
      }
      if (s.sabotageMonthsLeft > 0) {
        alertHtml.push(
          `<div class="hazard-pill">SMUGGLER SABOTAGE (${s.sabotageMonthsLeft}m): -40% Mill Supply</div>`
        );
      }
      this.mapAlerts.innerHTML = alertHtml.join("");
      const builtCount = s.mills.filter((m) => m.built).length;
      this.millsBuiltCount.textContent = `${builtCount} / ${s.mills.length} Built`;
      this.renderMillsList(s);
      if (this.activeTab === "compare") {
        this.renderComparison(s);
      }
      this.renderDispatch(s);
    }
    renderMillsList(s) {
      this.millsList.innerHTML = "";
      const pillGrid = document.createElement("div");
      pillGrid.className = "mill-pills";
      for (const m of s.mills) {
        const pill = document.createElement("button");
        pill.className = `mill-pill-btn ${m.id === s.selectedMillId ? "selected" : ""}`;
        const dotClass = !m.built ? "" : s.droughtMonthsLeft > 0 && !s.droughtMitigated ? "drought" : "built";
        const shortName = m.name.split(" ")[0];
        pill.innerHTML = `<span>${shortName}</span><i class="mill-pill-dot ${dotClass}"></i>`;
        pill.addEventListener("click", () => this.sim.selectMill(m.id));
        pillGrid.appendChild(pill);
      }
      this.millsList.appendChild(pillGrid);
      const mill = s.mills.find((m) => m.id === s.selectedMillId) ?? s.mills[0];
      if (!mill) return;
      const card = document.createElement("div");
      card.className = "mill-card selected";
      const bolts = this.sim.getMillMonthlyBolts(mill);
      const statusClass = !mill.built ? "" : s.droughtMonthsLeft > 0 && !s.droughtMitigated ? "drought" : "active";
      const statusLabel = !mill.built ? "BLUEPRINT" : s.droughtMonthsLeft > 0 && !s.droughtMitigated ? "HALTED" : `${bolts} b/m`;
      const errorText = mill.guildTrained ? "0% Errors (Guild)" : "25% Error Waste";
      const wheelMult = Math.pow(2, mill.wheelLevel - 1);
      card.innerHTML = `
      <div class="mill-card-top">
        <span class="mill-name">${mill.name}</span>
        <span class="mill-status ${statusClass}">${statusLabel}</span>
      </div>
      <div class="mill-meta">
        ${mill.river} ${mill.built ? `\u2022 Wheel ${wheelMult}\xD7 \u2022 ${errorText}` : `\u2022 Ready for brick mill`}
      </div>
    `;
      const btnRow = document.createElement("div");
      btnRow.className = "mill-btn-row";
      if (!mill.built) {
        const buildBtn = document.createElement("button");
        buildBtn.className = "action-btn brick";
        buildBtn.disabled = s.capital < mill.buildCost;
        buildBtn.innerHTML = `<span>Build Brick Mill</span><span class="cost-tag">$${mill.buildCost}</span>`;
        buildBtn.addEventListener("click", () => this.sim.buildMill(mill.id));
        btnRow.appendChild(buildBtn);
      } else {
        if (mill.wheelLevel < 3) {
          const wCost = WHEEL_UPGRADE_COSTS[mill.wheelLevel];
          const wheelBtn = document.createElement("button");
          wheelBtn.className = "action-btn";
          wheelBtn.disabled = s.capital < wCost;
          wheelBtn.innerHTML = `<span>Larger Water Wheel (2\xD7)</span><span class="cost-tag">$${wCost}</span>`;
          wheelBtn.addEventListener("click", () => this.sim.upgradeWaterWheel(mill.id));
          btnRow.appendChild(wheelBtn);
        }
        if (!mill.guildTrained) {
          const guildBtn = document.createElement("button");
          guildBtn.className = "action-btn brass";
          guildBtn.disabled = s.capital < GUILD_TRAIN_COST;
          guildBtn.innerHTML = `<span>Apprentice Guild (0% Err)</span><span class="cost-tag">$${GUILD_TRAIN_COST}</span>`;
          guildBtn.addEventListener("click", () => this.sim.trainApprenticeGuild(mill.id));
          btnRow.appendChild(guildBtn);
        }
      }
      if (btnRow.childElementCount > 0) {
        card.appendChild(btnRow);
      }
      this.millsList.appendChild(card);
    }
    renderComparison(s) {
      this.cmpEmbLoss.textContent = `$${s.embargoStats.shippingLosses.toLocaleString()}`;
      this.cmpEmbShip.textContent = `$${s.embargoStats.shippingIncome.toLocaleString()}`;
      this.cmpEmbMill.textContent = `${s.embargoStats.peakMillBolts} b/m`;
      this.cmpWarLoss.textContent = `$${s.warStats.shippingLosses.toLocaleString()}`;
      this.cmpWarShip.textContent = `$${s.warStats.shippingIncome.toLocaleString()}`;
      this.cmpWarMill.textContent = `${s.warStats.peakMillBolts} b/m`;
      this.historicalNote.textContent = PHASE_CONFIG[s.phase].historicalNote;
      const pts = s.history;
      const W = 290;
      const H = 112;
      const padX = 8;
      const padY = 10;
      const maxVal = Math.max(
        400,
        ...pts.map((p) => Math.max(p.shippingIncome, p.industryIncome))
      );
      const toX = (mIdx) => padX + mIdx / 96 * (W - padX * 2);
      const toY = (val) => H - padY - val / maxVal * (H - padY * 2);
      const shipPath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${toX(p.monthIndex).toFixed(1)},${toY(p.shippingIncome).toFixed(1)}`).join(" ");
      const millPath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${toX(p.monthIndex).toFixed(1)},${toY(p.industryIncome).toFixed(1)}`).join(" ");
      const xEmbargo = toX(11).toFixed(1);
      const xWar = toX(65).toFixed(1);
      this.economyChart.innerHTML = `
      <rect x="${xEmbargo}" y="4" width="${(toX(27) - toX(11)).toFixed(1)}" height="${H - 8}" fill="rgba(181,101,29,0.12)" />
      <rect x="${xWar}" y="4" width="${(W - padX - toX(65)).toFixed(1)}" height="${H - 8}" fill="rgba(158,42,43,0.12)" />
      <line x1="${xEmbargo}" y1="4" x2="${xEmbargo}" y2="${H - 4}" stroke="#b5651d" stroke-dasharray="3,2" stroke-width="1" />
      <line x1="${xWar}" y1="4" x2="${xWar}" y2="${H - 4}" stroke="#9e2a2b" stroke-dasharray="3,2" stroke-width="1" />
      <text x="${Number(xEmbargo) + 2}" y="14" font-size="8" fill="#8f4f24" font-family="SpaceMono,monospace">1807</text>
      <text x="${Number(xWar) + 2}" y="14" font-size="8" fill="#9e2a2b" font-family="SpaceMono,monospace">1812</text>
      <path d="${shipPath}" fill="none" stroke="#16324f" stroke-width="2" stroke-dasharray="4,2" />
      <path d="${millPath}" fill="none" stroke="#a8422d" stroke-width="2.6" />
    `;
    }
    renderDispatch(s) {
      const d = s.activeDispatch;
      if (!d) {
        this.eventBanner.classList.add("hidden");
        this.lastDispatchId = null;
        return;
      }
      this.eventBanner.classList.remove("hidden");
      if (this.lastDispatchId === d.id) {
        const primaryBtn = this.eventActions.querySelector('button[data-role="primary"]');
        if (primaryBtn && d.primaryCost) {
          primaryBtn.disabled = s.capital < d.primaryCost;
        }
        return;
      }
      this.lastDispatchId = d.id;
      this.eventTag.textContent = d.tag;
      this.eventTitle.textContent = d.title;
      this.eventBody.textContent = d.body;
      this.eventActions.innerHTML = "";
      if (d.primaryLabel) {
        const btn = document.createElement("button");
        btn.dataset.role = "primary";
        btn.className = `action-btn small ${d.kind === "historical" ? "" : "brick"}`;
        if (d.primaryCost) {
          btn.disabled = s.capital < d.primaryCost;
          btn.innerHTML = `<span>${d.primaryLabel}</span><span class="cost-tag">$${d.primaryCost}</span>`;
        } else {
          btn.textContent = d.primaryLabel;
        }
        btn.addEventListener("click", () => this.sim.resolveDispatch("primary"));
        this.eventActions.appendChild(btn);
      }
      if (d.secondaryLabel) {
        const btn2 = document.createElement("button");
        btn2.className = "action-btn small";
        btn2.textContent = d.secondaryLabel;
        btn2.addEventListener("click", () => this.sim.resolveDispatch("secondary"));
        this.eventActions.appendChild(btn2);
      }
    }
    renderSummary(s) {
      const eyebrow = document.getElementById("summary-eyebrow");
      const title = document.getElementById("summary-title");
      const subtitle = document.getElementById("summary-subtitle");
      const takeaway = document.getElementById("summary-takeaway");
      const builtMills = s.mills.filter((m) => m.built);
      const totalWheels = builtMills.reduce((acc, m) => acc + m.wheelLevel, 0);
      const guilds = builtMills.filter((m) => m.guildTrained).length;
      if (s.outcome === "defeat_bankrupt") {
        eyebrow.textContent = `${MONTH_NAMES[s.month]} ${s.year} \u2022 INSOLVENCY`;
        title.textContent = "Port Ledger Collapsed";
        subtitle.textContent = "Naval blockades and shipping losses drained your capital before domestic industry could replace Atlantic trade.";
        takeaway.textContent = "Historical Insight: Merchants who kept risking ships through the 1807 Embargo and War of 1812 blockades faced ruin. Pivoting capital early into water-powered New England mills created steady domestic wealth.";
      } else if (s.outcome === "victory_industrial") {
        eyebrow.textContent = "TREATY OF GHENT \u2022 JAN 1815";
        title.textContent = "Industrial Revolution Triumph";
        subtitle.textContent = "You transformed trapped Atlantic shipping capital into a permanent New England textile manufacturing powerhouse!";
        takeaway.textContent = "Historical Insight: Even after peace returned in 1815, the brick textile mills, larger water wheels, and skilled apprentice guilds built during the Embargo and War of 1812 permanently launched American industrialization.";
      } else {
        eyebrow.textContent = "TREATY OF GHENT \u2022 JAN 1815";
        title.textContent = "Weathered the Blockade";
        subtitle.textContent = "Your port survived the 1807 Embargo Act and War of 1812 solvent, though further mill expansion could have surged domestic output higher.";
        takeaway.textContent = "Historical Insight: Cutting off British imports forced the United States to manufacture its own textiles\u2014turning New England river valleys into America\u2019s first industrial heartland.";
      }
      document.getElementById("sum-capital").textContent = `$${s.capital.toLocaleString()}`;
      document.getElementById("sum-industry").textContent = `${s.domesticBoltsPerMonth} bolts/mo`;
      document.getElementById("sum-embargo-loss").textContent = `$${s.embargoStats.shippingLosses.toLocaleString()}`;
      document.getElementById("sum-war-loss").textContent = `$${s.warStats.shippingLosses.toLocaleString()}`;
      document.getElementById("sum-mills").textContent = `${builtMills.length} Mills \u2022 Lv.${totalWheels} Whls \u2022 ${guilds} Guilds`;
      document.getElementById("sum-defense").textContent = `${s.coastalDefense}%`;
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const savedBest = await loadState("sails_to_spindles_best_score", 0);
    const sim = new Simulation(Number.isFinite(savedBest) ? savedBest : 0);
    const sound = new SoundManager();
    void sound.preload();
    sim.on("sfx", (key) => sound.play(key));
    sim.on("gameOver", (state) => {
      void saveState("sails_to_spindles_best_score", state.bestScore);
    });
    const mapScene = new MapScene();
    mapScene.setSimulation(sim);
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#1b2d3e",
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
    new LedgerUI(sim, sound, () => {
      if (phaserGame.isBooted) {
        phaserGame.scale.refresh();
      }
    });
    phaserGame.events.once(import_phaser2.default.Core.Events.READY, () => {
      const canvas = phaserGame.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          sim.setPaused(true);
        });
      }
    });
    window.game = {
      get state() {
        const s = sim.state;
        return {
          screen: s.screen,
          score: s.score,
          lives: s.capital > -400 ? 1 : 0,
          player: {
            capital: s.capital,
            domesticBolts: s.domesticBoltsPerMonth,
            coastalDefense: s.coastalDefense,
            year: s.year,
            month: s.month
          },
          simState: s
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
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      startGame() {
        sound.unlockAndStartBgm();
        sim.startNewGame();
        if (phaserGame.isBooted) {
          phaserGame.scale.refresh();
        }
      },
      restartGame() {
        sound.unlockAndStartBgm();
        sim.startNewGame();
        if (phaserGame.isBooted) {
          phaserGame.scale.refresh();
        }
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLU56ZUQybS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL1NvdW5kTWFuYWdlci50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhL2hpc3RvcmljYWxEYXRhLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3NpbS9TaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS9MZWRnZXJVSS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4vYXVkaW8vU291bmRNYW5hZ2VyJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltL1NpbXVsYXRpb24nO1xuaW1wb3J0IHsgTGVkZ2VyVUkgfSBmcm9tICcuL3VpL0xlZGdlclVJJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBjdXJhdGVkIG9mZmxpbmUgU3BlY3RyYWwvU3BhY2VNb25vIGZvbnRzIGJlZm9yZSBkcmF3aW5nIGNhbnZhcyB0ZXh0XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9XG5cbiAgY29uc3Qgc2F2ZWRCZXN0ID0gYXdhaXQgbG9hZFN0YXRlPG51bWJlcj4oJ3NhaWxzX3RvX3NwaW5kbGVzX2Jlc3Rfc2NvcmUnLCAwKTtcbiAgY29uc3Qgc2ltID0gbmV3IFNpbXVsYXRpb24oTnVtYmVyLmlzRmluaXRlKHNhdmVkQmVzdCkgPyBzYXZlZEJlc3QgOiAwKTtcbiAgY29uc3Qgc291bmQgPSBuZXcgU291bmRNYW5hZ2VyKCk7XG5cbiAgLy8gUHJlbG9hZCBCR00gYW5kIFNGWCBhc3luY2hyb25vdXNseSB3aXRob3V0IGJsb2NraW5nIGdhbWUgYm9vdFxuICB2b2lkIHNvdW5kLnByZWxvYWQoKTtcblxuICBzaW0ub24oJ3NmeCcsIChrZXkpID0+IHNvdW5kLnBsYXkoa2V5KSk7XG4gIHNpbS5vbignZ2FtZU92ZXInLCAoc3RhdGUpID0+IHtcbiAgICB2b2lkIHNhdmVTdGF0ZSgnc2FpbHNfdG9fc3BpbmRsZXNfYmVzdF9zY29yZScsIHN0YXRlLmJlc3RTY29yZSk7XG4gIH0pO1xuXG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG4gIG1hcFNjZW5lLnNldFNpbXVsYXRpb24oc2ltKTtcblxuICBjb25zdCBwaGFzZXJHYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzFiMmQzZScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIFdpcmUgdXAgdGhlIGRpZWdldGljIFBvcnQgTGVkZ2VyIEhUTUwgb3ZlcmxheVxuICBuZXcgTGVkZ2VyVUkoc2ltLCBzb3VuZCwgKCkgPT4ge1xuICAgIC8vIFJlLWZyYW1lIHRoZSBtYXAgd2hlbiB0cmFuc2l0aW9uaW5nIGZyb20gdGl0bGUgdG8gcGxheWluZyAobGVkZ2VyIHBhbmVsIGFwcGVhcnMpXG4gICAgaWYgKHBoYXNlckdhbWUuaXNCb290ZWQpIHtcbiAgICAgIHBoYXNlckdhbWUuc2NhbGUucmVmcmVzaCgpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIHBoYXNlckdhbWUuZXZlbnRzLm9uY2UoUGhhc2VyLkNvcmUuRXZlbnRzLlJFQURZLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gcGhhc2VyR2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGYtcGxheXRlc3QgYW5kIGRlYnVnZ2luZ1xuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBzID0gc2ltLnN0YXRlO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2NyZWVuOiBzLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHMuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBzLmNhcGl0YWwgPiAtNDAwID8gMSA6IDAsXG4gICAgICAgIHBsYXllcjoge1xuICAgICAgICAgIGNhcGl0YWw6IHMuY2FwaXRhbCxcbiAgICAgICAgICBkb21lc3RpY0JvbHRzOiBzLmRvbWVzdGljQm9sdHNQZXJNb250aCxcbiAgICAgICAgICBjb2FzdGFsRGVmZW5zZTogcy5jb2FzdGFsRGVmZW5zZSxcbiAgICAgICAgICB5ZWFyOiBzLnllYXIsXG4gICAgICAgICAgbW9udGg6IHMubW9udGgsXG4gICAgICAgIH0sXG4gICAgICAgIHNpbVN0YXRlOiBzLFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjEpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICAgIGlmIChwaGFzZXJHYW1lLmlzQm9vdGVkKSB7XG4gICAgICAgIHBoYXNlckdhbWUuc2NhbGUucmVmcmVzaCgpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcmVzdGFydEdhbWUoKSB7XG4gICAgICBzb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2ltLnN0YXJ0TmV3R2FtZSgpO1xuICAgICAgaWYgKHBoYXNlckdhbWUuaXNCb290ZWQpIHtcbiAgICAgICAgcGhhc2VyR2FtZS5zY2FsZS5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ2NvaW4nXG4gIHwgJ2JlbGwnXG4gIHwgJ3doZWVsJ1xuICB8ICdtaWxsJ1xuICB8ICd1cGdyYWRlJ1xuICB8ICdzYWJvdGFnZSdcbiAgfCAnZHJvdWdodCdcbiAgfCAnY2xpY2snO1xuXG5jb25zdCBTRlhfUEFUSFM6IFJlY29yZDxTZnhLZXksIHN0cmluZz4gPSB7XG4gIGNvaW46ICdhc3NldHMvYXVkaW8vY29pbl9hbGxvYy53YXYnLFxuICBiZWxsOiAnYXNzZXRzL2F1ZGlvL3NoaXBfYmVsbC53YXYnLFxuICB3aGVlbDogJ2Fzc2V0cy9hdWRpby93YXRlcl93aGVlbC53YXYnLFxuICBtaWxsOiAnYXNzZXRzL2F1ZGlvL21pbGxfYnVpbGQud2F2JyxcbiAgdXBncmFkZTogJ2Fzc2V0cy9hdWRpby91cGdyYWRlX2NoaW1lLndhdicsXG4gIHNhYm90YWdlOiAnYXNzZXRzL2F1ZGlvL3NhYm90YWdlX2FsZXJ0LndhdicsXG4gIGRyb3VnaHQ6ICdhc3NldHMvYXVkaW8vZHJvdWdodF93aW5kLndhdicsXG4gIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3VpX2NsaWNrLndhdicsXG59O1xuXG5jb25zdCBCR01fS0VZID0gJ2hhcmJvcl9iZ20nO1xuY29uc3QgQkdNX1BBVEggPSAnYXNzZXRzL2F1ZGlvL2JnbV9oYXJib3IubXAzJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kTWFuYWdlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnc2FpbHNfdG9fc3BpbmRsZXNfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2MCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgICAgIFtCR01fS0VZXTogQkdNX1BBVEgsXG4gICAgICAuLi5TRlhfUEFUSFMsXG4gICAgfTtcbiAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQodHJhY2tzKTtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbShCR01fS0VZLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXkoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNyk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBQSEFTRV9DT05GSUcsIFBPUlRfU0lURVMgfSBmcm9tICcuLi9kYXRhL2hpc3RvcmljYWxEYXRhJztcbmltcG9ydCB0eXBlIHsgRmxvYXRpbmdQb3BFdmVudCwgU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbS9TaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgU2ltU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBNaWxsVmlzdWFsIHtcbiAgaWQ6IHN0cmluZztcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBibHVlcHJpbnRHZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbWlsbFNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB3aGVlbFNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBndWlsZEJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzZWxlY3RSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGxhYmVsVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGhpdFpvbmU6IFBoYXNlci5HYW1lT2JqZWN0cy5ab25lO1xufVxuXG5pbnRlcmZhY2UgUGF0cm9sU2hpcCB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwb3J0SW5kZXg6IG51bWJlcjtcbiAgYW5nbGU6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgb3JiaXRTY2FsZTogbnVtYmVyO1xuICBuYXRpb246ICdicml0aXNoJyB8ICdmcmVuY2gnO1xufVxuXG5pbnRlcmZhY2UgTWVyY2hhbnRTaGlwIHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGJhc2VOeDogbnVtYmVyO1xuICBiYXNlTnk6IG51bWJlcjtcbiAgcGhhc2VPZmZzZXQ6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIE1hcFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBTaW11bGF0aW9uO1xuICBwcml2YXRlIG1hcEltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGRyb3VnaHRUaW50T3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgYmxvY2thZGVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbGFuZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBtaWxsVmlzdWFsczogTWlsbFZpc3VhbFtdID0gW107XG4gIHByaXZhdGUgZm9ydFNwcml0ZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdID0gW107XG4gIHByaXZhdGUgcG9ydExhYmVsczogUGhhc2VyLkdhbWVPYmplY3RzLlRleHRbXSA9IFtdO1xuICBwcml2YXRlIHBhdHJvbFNoaXBzOiBQYXRyb2xTaGlwW10gPSBbXTtcbiAgcHJpdmF0ZSBtZXJjaGFudFNoaXBzOiBNZXJjaGFudFNoaXBbXSA9IFtdO1xuICBwcml2YXRlIHRpbWVFbGFwc2VkID0gMDtcblxuICAvLyBDb21wdXRlZCBtYXAgbGF5b3V0IHJlY3RhbmdsZSBpbiBzY3JlZW4gcGl4ZWxzXG4gIHByaXZhdGUgbWFwWCA9IDA7XG4gIHByaXZhdGUgbWFwWSA9IDA7XG4gIHByaXZhdGUgbWFwVyA9IDEyODA7XG4gIHByaXZhdGUgbWFwSCA9IDcyMDtcblxuICBwcml2YXRlIGJvdW5kT25TdGF0ZUNoYW5nZWQ/OiAoc3RhdGU6IFNpbVN0YXRlKSA9PiB2b2lkO1xuICBwcml2YXRlIGJvdW5kT25GbG9hdGluZ1BvcD86IChwb3A6IEZsb2F0aW5nUG9wRXZlbnQpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U2ltdWxhdGlvbihzaW06IFNpbXVsYXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbWFwX2JnJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9uZXdfZW5nbGFuZF9tYXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtZXJjaGFudF9zaGlwJywgJ2Fzc2V0cy9zcHJpdGVzL21lcmNoYW50X3NoaXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YXJzaGlwJywgJ2Fzc2V0cy9zcHJpdGVzL3dhcnNoaXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0ZXh0aWxlX21pbGwnLCAnYXNzZXRzL3Nwcml0ZXMvdGV4dGlsZV9taWxsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2F0ZXJfd2hlZWwnLCAnYXNzZXRzL3Nwcml0ZXMvd2F0ZXJfd2hlZWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb2FzdGFsX2ZvcnQnLCAnYXNzZXRzL3Nwcml0ZXMvY29hc3RhbF9mb3J0LnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLm1pbGxWaXN1YWxzID0gW107XG4gICAgdGhpcy5mb3J0U3ByaXRlcyA9IFtdO1xuICAgIHRoaXMucG9ydExhYmVscyA9IFtdO1xuICAgIHRoaXMucGF0cm9sU2hpcHMgPSBbXTtcbiAgICB0aGlzLm1lcmNoYW50U2hpcHMgPSBbXTtcbiAgICB0aGlzLnRpbWVFbGFwc2VkID0gMDtcblxuICAgIC8vIDEuIE5ldyBFbmdsYW5kIE5hdXRpY2FsIENoYXJ0IEJhY2tkcm9wXG4gICAgdGhpcy5tYXBJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdtYXBfYmcnKS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBTdWJ0bGUgd2FybSBzZXBpYSBkcm91Z2h0IG92ZXJsYXkgKGhpZGRlbiB1bmxlc3MgZHJvdWdodCBhY3RpdmUpXG4gICAgdGhpcy5kcm91Z2h0VGludE92ZXJsYXkgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCAxMDAsIDEwMCwgMHhjODhhMmUsIDAuMjIpXG4gICAgICAuc2V0T3JpZ2luKDAsIDApXG4gICAgICAuc2V0RGVwdGgoMSlcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIDMuIFNoaXBwaW5nIGxhbmVzICYgQmxvY2thZGUgcmluZ3MgZ3JhcGhpY3MgbGF5ZXJzXG4gICAgdGhpcy5sYW5lR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLmJsb2NrYWRlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcblxuICAgIC8vIDQuIENvYXN0YWwgUG9ydCBMYWJlbHMgJiBGb3J0IFNwcml0ZXNcbiAgICBQT1JUX1NJVEVTLmZvckVhY2goKHBvcnQpID0+IHtcbiAgICAgIGNvbnN0IGZvcnQgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoMCwgMCwgJ2NvYXN0YWxfZm9ydCcpXG4gICAgICAgIC5zZXREZXB0aCg1KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLmZvcnRTcHJpdGVzLnB1c2goZm9ydCk7XG5cbiAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgcG9ydC5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyMxNjMyNGYnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQ2LCAyMzgsIDIyMCwgMC44NSknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgICAgLnNldERlcHRoKDgpO1xuICAgICAgdGhpcy5wb3J0TGFiZWxzLnB1c2gobGFiZWwpO1xuICAgIH0pO1xuXG4gICAgLy8gNS4gQmxvY2thZGUgUGF0cm9sIFdhcnNoaXBzIChCcml0aXNoIGNyaW1zb24gJiBGcmVuY2ggbmF2eSBmcmlnYXRlcylcbiAgICBQT1JUX1NJVEVTLmZvckVhY2goKF8sIGlkeCkgPT4ge1xuICAgICAgZm9yIChsZXQgayA9IDA7IGsgPCAyOyBrKyspIHtcbiAgICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3dhcnNoaXAnKS5zZXREZXB0aCg2KTtcbiAgICAgICAgY29uc3QgbmF0aW9uOiAnYnJpdGlzaCcgfCAnZnJlbmNoJyA9IGsgPT09IDAgPyAnYnJpdGlzaCcgOiAnZnJlbmNoJztcbiAgICAgICAgaWYgKG5hdGlvbiA9PT0gJ2ZyZW5jaCcpIHtcbiAgICAgICAgICBzcHJpdGUuc2V0VGludCgweGM4ZGNmZik7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5wYXRyb2xTaGlwcy5wdXNoKHtcbiAgICAgICAgICBzcHJpdGUsXG4gICAgICAgICAgcG9ydEluZGV4OiBpZHgsXG4gICAgICAgICAgYW5nbGU6IGlkeCAqIDEuOSArIGsgKiBNYXRoLlBJLFxuICAgICAgICAgIHNwZWVkOiAwLjM1ICsgaWR4ICogMC4wNixcbiAgICAgICAgICBvcmJpdFNjYWxlOiBrID09PSAwID8gMS4wIDogMS4zMixcbiAgICAgICAgICBuYXRpb24sXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gNi4gQW1lcmljYW4gTWVyY2hhbnQgVGFsbCBTaGlwc1xuICAgIGNvbnN0IG1lcmNoYW50Um91dGVzID0gW1xuICAgICAgeyBiYXNlTng6IDAuNjUsIGJhc2VOeTogMC40OSwgcGhhc2VPZmZzZXQ6IDAsIHNwZWVkOiAwLjU1IH0sXG4gICAgICB7IGJhc2VOeDogMC42OCwgYmFzZU55OiAwLjYyLCBwaGFzZU9mZnNldDogMi4xLCBzcGVlZDogMC40NSB9LFxuICAgICAgeyBiYXNlTng6IDAuNjQsIGJhc2VOeTogMC4zOCwgcGhhc2VPZmZzZXQ6IDQuMiwgc3BlZWQ6IDAuNSB9LFxuICAgIF07XG4gICAgbWVyY2hhbnRSb3V0ZXMuZm9yRWFjaCgocikgPT4ge1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ21lcmNoYW50X3NoaXAnKS5zZXREZXB0aCg2KTtcbiAgICAgIHRoaXMubWVyY2hhbnRTaGlwcy5wdXNoKHsgc3ByaXRlLCAuLi5yIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gNy4gSW50ZXJhY3RpdmUgUml2ZXIgTWlsbCBTaXRlc1xuICAgIGZvciAoY29uc3QgbWlsbCBvZiB0aGlzLnNpbS5zdGF0ZS5taWxscykge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDcpO1xuXG4gICAgICBjb25zdCBzZWxlY3RSaW5nID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IGJsdWVwcmludEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBjb25zdCBtaWxsU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTYsICd0ZXh0aWxlX21pbGwnKS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGNvbnN0IHdoZWVsU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMjQsIDEwLCAnd2F0ZXJfd2hlZWwnKS5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgICAgLy8gR3VpbGQgU3RhciBCYWRnZSAoc2hvd24gd2hlbiBBcHByZW50aWNlIEd1aWxkIGlzIHRyYWluZWQgLT4gMCUgZXJyb3JzKVxuICAgICAgY29uc3QgZ3VpbGRCZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxMCwgMHhiODg3MmYsIDEpLnNldFN0cm9rZVN0eWxlKDIsIDB4ZmZmNGQ2KTtcbiAgICAgIGNvbnN0IGd1aWxkU3RhciA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICdcdTI2MDUnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBjb2xvcjogJyNmZmY5ZWMnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgICBjb25zdCBndWlsZEJhZGdlID0gdGhpcy5hZGQuY29udGFpbmVyKC0yMiwgLTIyLCBbZ3VpbGRCZywgZ3VpbGRTdGFyXSkuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgIGNvbnN0IGxhYmVsVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDI2LCBtaWxsLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzFiMjgzOCcsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDgsIDI0MSwgMjI0LCAwLjkyKScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwKTtcblxuICAgICAgY29uc3QgaGl0Wm9uZSA9IHRoaXMuYWRkXG4gICAgICAgIC56b25lKDAsIDAsIDg2LCA3NClcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgaGl0Wm9uZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIHRoaXMuc2ltLnNlbGVjdE1pbGwobWlsbC5pZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtzZWxlY3RSaW5nLCBibHVlcHJpbnRHZngsIG1pbGxTcHJpdGUsIHdoZWVsU3ByaXRlLCBndWlsZEJhZGdlLCBsYWJlbFRleHQsIGhpdFpvbmVdKTtcblxuICAgICAgdGhpcy5taWxsVmlzdWFscy5wdXNoKHtcbiAgICAgICAgaWQ6IG1pbGwuaWQsXG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgYmx1ZXByaW50R2Z4LFxuICAgICAgICBtaWxsU3ByaXRlLFxuICAgICAgICB3aGVlbFNwcml0ZSxcbiAgICAgICAgZ3VpbGRCYWRnZSxcbiAgICAgICAgc2VsZWN0UmluZyxcbiAgICAgICAgbGFiZWxUZXh0LFxuICAgICAgICBoaXRab25lLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gU3Vic2NyaWJlIHRvIFNpbXVsYXRpb24gdXBkYXRlc1xuICAgIHRoaXMuYm91bmRPblN0YXRlQ2hhbmdlZCA9ICgpID0+IHRoaXMuc3luY0Zyb21TdGF0ZSgpO1xuICAgIHRoaXMuYm91bmRPbkZsb2F0aW5nUG9wID0gKHBvcCkgPT4gdGhpcy5zcGF3bkZsb2F0aW5nUG9wKHBvcCk7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuYm91bmRPblN0YXRlQ2hhbmdlZCk7XG4gICAgdGhpcy5zaW0ub24oJ2Zsb2F0aW5nUG9wJywgdGhpcy5ib3VuZE9uRmxvYXRpbmdQb3ApO1xuXG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5oYW5kbGVSZXNpemUsIHRoaXMpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMuaGFuZGxlUmVzaXplLCB0aGlzKTtcbiAgICAgIGlmICh0aGlzLmJvdW5kT25TdGF0ZUNoYW5nZWQpIHRoaXMuc2ltLm9mZignc3RhdGVDaGFuZ2VkJywgdGhpcy5ib3VuZE9uU3RhdGVDaGFuZ2VkKTtcbiAgICAgIGlmICh0aGlzLmJvdW5kT25GbG9hdGluZ1BvcCkgdGhpcy5zaW0ub2ZmKCdmbG9hdGluZ1BvcCcsIHRoaXMuYm91bmRPbkZsb2F0aW5nUG9wKTtcbiAgICB9KTtcblxuICAgIHRoaXMuaGFuZGxlUmVzaXplKCk7XG4gICAgdGhpcy5zeW5jRnJvbVN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIG5vcm1Ub1NjcmVlbihueDogbnVtYmVyLCBueTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5tYXBYICsgbnggKiB0aGlzLm1hcFcsXG4gICAgICB5OiB0aGlzLm1hcFkgKyBueSAqIHRoaXMubWFwSCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVSZXNpemUoKTogdm9pZCB7XG4gICAgY29uc3Qgdmlld1cgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IHZpZXdIID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gdGhpcy5zaW0/LnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIGNvbnN0IGlzQ29tcGFjdCA9IHZpZXdXIDw9IDkyMCB8fCB2aWV3SCA8PSA1MDA7XG4gICAgY29uc3QgdG9wQmFySCA9IGlzUGxheWluZyA/IChpc0NvbXBhY3QgPyA0NCA6IDU0KSA6IDA7XG4gICAgY29uc3QgbGVkZ2VyVyA9IGlzUGxheWluZyA/IChpc0NvbXBhY3QgPyAyNzQgOiAzNDQpIDogMDtcblxuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDMyMCwgdmlld1cgLSBsZWRnZXJXKTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgyNDAsIHZpZXdIIC0gdG9wQmFySCk7XG5cbiAgICAvLyBNYXAgaW1hZ2UgaXMgMjA0OHgxMDI0ICgyOjEpLiBDb3ZlciB0aGUgYXZhaWxhYmxlIG1hcCB2aWV3cG9ydCBjbGVhbmx5LFxuICAgIC8vIGNlbnRlcmluZyBhcm91bmQgbm9ybWFsaXplZCB4ID0gMC41NCAoTmV3IEVuZ2xhbmQgY29hc3QgKyByaXZlcnMgKyBBdGxhbnRpYyBibG9ja2FkZSlcbiAgICBjb25zdCBtYXBBc3BlY3QgPSAyLjA7XG4gICAgY29uc3QgYXZhaWxBc3BlY3QgPSBhdmFpbFcgLyBhdmFpbEg7XG5cbiAgICBpZiAoYXZhaWxBc3BlY3QgPiBtYXBBc3BlY3QpIHtcbiAgICAgIHRoaXMubWFwVyA9IGF2YWlsVztcbiAgICAgIHRoaXMubWFwSCA9IGF2YWlsVyAvIG1hcEFzcGVjdDtcbiAgICAgIHRoaXMubWFwWCA9IDA7XG4gICAgICB0aGlzLm1hcFkgPSB0b3BCYXJIICsgKGF2YWlsSCAtIHRoaXMubWFwSCkgKiAwLjU7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubWFwSCA9IGF2YWlsSDtcbiAgICAgIHRoaXMubWFwVyA9IGF2YWlsSCAqIG1hcEFzcGVjdDtcbiAgICAgIC8vIEZvY3VzIGhvcml6b250YWxseSBhcm91bmQgbnggPSAwLjUyIHNvIHJpdmVycyArIHBvcnRzICsgQXRsYW50aWMgYmxvY2thZGUgc3RheSBjZW50ZXJlZFxuICAgICAgY29uc3QgZGVzaXJlZENlbnRlclggPSBhdmFpbFcgKiAwLjUyO1xuICAgICAgdGhpcy5tYXBYID0gUGhhc2VyLk1hdGguQ2xhbXAoZGVzaXJlZENlbnRlclggLSB0aGlzLm1hcFcgKiAwLjUzLCBhdmFpbFcgLSB0aGlzLm1hcFcsIDApO1xuICAgICAgdGhpcy5tYXBZID0gdG9wQmFySDtcbiAgICB9XG5cbiAgICB0aGlzLm1hcEltYWdlLnNldFBvc2l0aW9uKHRoaXMubWFwWCwgdGhpcy5tYXBZKS5zZXREaXNwbGF5U2l6ZSh0aGlzLm1hcFcsIHRoaXMubWFwSCk7XG4gICAgdGhpcy5kcm91Z2h0VGludE92ZXJsYXkuc2V0UG9zaXRpb24odGhpcy5tYXBYLCB0aGlzLm1hcFkpLnNldFNpemUodGhpcy5tYXBXICogMC42MiwgdGhpcy5tYXBIKTtcblxuICAgIGNvbnN0IHNwcml0ZVNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5tYXBIIC8gODIwLCAwLjU1LCAxLjA1KTtcblxuICAgIC8vIFBvc2l0aW9uIFBvcnRzICYgRm9ydHNcbiAgICBQT1JUX1NJVEVTLmZvckVhY2goKHBvcnQsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgcG9zID0gdGhpcy5ub3JtVG9TY3JlZW4ocG9ydC5ueCwgcG9ydC5ueSk7XG4gICAgICB0aGlzLmZvcnRTcHJpdGVzW2lkeF0uc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KS5zZXRTY2FsZSgwLjIwICogc3ByaXRlU2NhbGUpO1xuICAgICAgdGhpcy5wb3J0TGFiZWxzW2lkeF0uc2V0UG9zaXRpb24ocG9zLngsIHBvcy55ICsgMTggKiBzcHJpdGVTY2FsZSk7XG4gICAgfSk7XG5cbiAgICAvLyBQb3NpdGlvbiBNaWxsIFNpdGVzXG4gICAgdGhpcy5taWxsVmlzdWFscy5mb3JFYWNoKChtdikgPT4ge1xuICAgICAgY29uc3QgbWlsbERhdGEgPSB0aGlzLnNpbS5zdGF0ZS5taWxscy5maW5kKChtKSA9PiBtLmlkID09PSBtdi5pZCk7XG4gICAgICBpZiAoIW1pbGxEYXRhKSByZXR1cm47XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLm5vcm1Ub1NjcmVlbihtaWxsRGF0YS5ueCwgbWlsbERhdGEubnkpO1xuICAgICAgbXYuY29udGFpbmVyLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSkuc2V0U2NhbGUoc3ByaXRlU2NhbGUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zeW5jRnJvbVN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNGcm9tU3RhdGUoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0ZTtcblxuICAgIC8vIERyb3VnaHQgdGludFxuICAgIHRoaXMuZHJvdWdodFRpbnRPdmVybGF5LnNldFZpc2libGUocy5kcm91Z2h0TW9udGhzTGVmdCA+IDApO1xuXG4gICAgLy8gQ29hc3RhbCBGb3J0cyBhcHBlYXIgcHJvZ3Jlc3NpdmVseSBhcyBkZWZlbnNlIGluY3JlYXNlc1xuICAgIHRoaXMuZm9ydFNwcml0ZXMuZm9yRWFjaCgoZm9ydCwgaWR4KSA9PiB7XG4gICAgICBjb25zdCB0aHJlc2hvbGQgPSAoaWR4ICsgMSkgKiAzMDsgLy8gMzAlLCA2MCUsIDkwJSAob3Igc2hvdyBmaXJzdCBmb3J0IGF0IDQwJSlcbiAgICAgIGZvcnQuc2V0VmlzaWJsZShzLmNvYXN0YWxEZWZlbnNlID49IHRocmVzaG9sZCk7XG4gICAgfSk7XG5cbiAgICAvLyBVcGRhdGUgZWFjaCBSaXZlciBNaWxsIFZpc3VhbFxuICAgIGZvciAoY29uc3QgbXYgb2YgdGhpcy5taWxsVmlzdWFscykge1xuICAgICAgY29uc3QgbWlsbCA9IHMubWlsbHMuZmluZCgobSkgPT4gbS5pZCA9PT0gbXYuaWQpO1xuICAgICAgaWYgKCFtaWxsKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHMuc2VsZWN0ZWRNaWxsSWQgPT09IG1pbGwuaWQgJiYgcy5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICAgIG12LnNlbGVjdFJpbmcuY2xlYXIoKTtcbiAgICAgIGlmIChpc1NlbGVjdGVkKSB7XG4gICAgICAgIG12LnNlbGVjdFJpbmcubGluZVN0eWxlKDIuNSwgMHhhODQyMmQsIDAuOTUpO1xuICAgICAgICBtdi5zZWxlY3RSaW5nLnN0cm9rZVJvdW5kZWRSZWN0KC00MCwgLTM0LCA4MCwgNjIsIDgpO1xuICAgICAgfVxuXG4gICAgICBtdi5ibHVlcHJpbnRHZnguY2xlYXIoKTtcbiAgICAgIGlmICghbWlsbC5idWlsdCkge1xuICAgICAgICAvLyBDcmlzcCBhcmNoaXRlY3R1cmFsIGJsdWVwcmludCBmb290cHJpbnRcbiAgICAgICAgbXYubWlsbFNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgbXYud2hlZWxTcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIG12Lmd1aWxkQmFkZ2Uuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAgICAgbXYuYmx1ZXByaW50R2Z4LmZpbGxTdHlsZSgweDFmNGU3OSwgMC44NCk7XG4gICAgICAgIG12LmJsdWVwcmludEdmeC5maWxsUm91bmRlZFJlY3QoLTI4LCAtMjIsIDU2LCA0MCwgNSk7XG4gICAgICAgIG12LmJsdWVwcmludEdmeC5saW5lU3R5bGUoMS44LCAweGQ5ZWNmZiwgMC45Mik7XG4gICAgICAgIG12LmJsdWVwcmludEdmeC5zdHJva2VSb3VuZGVkUmVjdCgtMjgsIC0yMiwgNTYsIDQwLCA1KTtcbiAgICAgICAgLy8gQmx1ZXByaW50IGdyaWQgbGluZXNcbiAgICAgICAgbXYuYmx1ZXByaW50R2Z4LmxpbmVTdHlsZSgxLCAweDhjYzJmMiwgMC40NSk7XG4gICAgICAgIG12LmJsdWVwcmludEdmeC5saW5lQmV0d2VlbigtMjgsIC0yLCAyOCwgLTIpO1xuICAgICAgICBtdi5ibHVlcHJpbnRHZngubGluZUJldHdlZW4oMCwgLTIyLCAwLCAxOCk7XG4gICAgICAgIG12LmJsdWVwcmludEdmeC5zdHJva2VSZWN0KC0xNiwgLTEzLCAzMiwgMjIpO1xuICAgICAgICBtdi5sYWJlbFRleHQuc2V0VGV4dChgJHttaWxsLm5hbWV9IChCbHVlcHJpbnQpYCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBtdi5taWxsU3ByaXRlLnNldFZpc2libGUodHJ1ZSkuc2V0U2NhbGUoMC4yNCArIChtaWxsLndoZWVsTGV2ZWwgLSAxKSAqIDAuMDI1KTtcbiAgICAgICAgLy8gV2F0ZXIgd2hlZWwgdmlzaWJseSBncm93cyB3aGVuIHVwZ3JhZGVkIHRvIExhcmdlciBXYXRlciBXaGVlbCFcbiAgICAgICAgY29uc3Qgd2hlZWxTY2FsZSA9IDAuMTIgKyAobWlsbC53aGVlbExldmVsIC0gMSkgKiAwLjA0O1xuICAgICAgICBtdi53aGVlbFNwcml0ZS5zZXRWaXNpYmxlKHRydWUpLnNldFNjYWxlKHdoZWVsU2NhbGUpO1xuICAgICAgICBtdi5ndWlsZEJhZGdlLnNldFZpc2libGUobWlsbC5ndWlsZFRyYWluZWQpO1xuXG4gICAgICAgIGNvbnN0IGJvbHRzID0gdGhpcy5zaW0uZ2V0TWlsbE1vbnRobHlCb2x0cyhtaWxsKTtcbiAgICAgICAgbXYubGFiZWxUZXh0LnNldFRleHQoYCR7bWlsbC5uYW1lfSBcdTIwMjIgJHtib2x0c31iL21gKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdQb3AocG9wOiBGbG9hdGluZ1BvcEV2ZW50KTogdm9pZCB7XG4gICAgY29uc3QgcG9zID0gdGhpcy5ub3JtVG9TY3JlZW4ocG9wLm54LCBwb3AubnkpO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwb3MueCwgcG9zLnksIHBvcC50ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGFjZU1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IHBvcC5jb2xvcixcbiAgICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAzIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IHBvcy55IC0gMzYsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxNTAwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0U2VjID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMudGltZUVsYXBzZWQgKz0gZHRTZWM7XG5cbiAgICAvLyBTdGVwIHNpbXVsYXRpb25cbiAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgIHRoaXMuc2ltLnN0ZXAoZHRTZWMpO1xuICAgIH1cblxuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICBjb25zdCBwaGFzZU1ldGEgPSBQSEFTRV9DT05GSUdbcy5waGFzZV07XG4gICAgY29uc3Qgc3ByaXRlU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm1hcEggLyA4MjAsIDAuNTUsIDEuMDUpO1xuXG4gICAgLy8gMS4gU3BpbiB3YXRlciB3aGVlbHMgKGhhbHRlZCBkdXJpbmcgdW5taXRpZ2F0ZWQgcml2ZXIgZHJvdWdodCEpXG4gICAgY29uc3QgZHJvdWdodEhhbHQgPSBzLmRyb3VnaHRNb250aHNMZWZ0ID4gMCAmJiAhcy5kcm91Z2h0TWl0aWdhdGVkO1xuICAgIGNvbnN0IGRyb3VnaHRTbG93ID0gcy5kcm91Z2h0TW9udGhzTGVmdCA+IDAgJiYgcy5kcm91Z2h0TWl0aWdhdGVkID8gMC40NSA6IDEuMDtcbiAgICBjb25zdCBzaW1TcGVlZEZhY3RvciA9IHMucGF1c2VkICYmIHMuc2NyZWVuID09PSAncGxheWluZycgPyAwLjE1IDogcy5zcGVlZDtcblxuICAgIGZvciAoY29uc3QgbXYgb2YgdGhpcy5taWxsVmlzdWFscykge1xuICAgICAgY29uc3QgbWlsbCA9IHMubWlsbHMuZmluZCgobSkgPT4gbS5pZCA9PT0gbXYuaWQpO1xuICAgICAgaWYgKG1pbGwgJiYgbWlsbC5idWlsdCAmJiAhZHJvdWdodEhhbHQpIHtcbiAgICAgICAgY29uc3Qgc3BpblJhdGUgPSAoMS4xICsgbWlsbC53aGVlbExldmVsICogMC43NSkgKiBkcm91Z2h0U2xvdyAqICgwLjYgKyBzaW1TcGVlZEZhY3RvciAqIDAuNCk7XG4gICAgICAgIG12LndoZWVsU3ByaXRlLnJvdGF0aW9uICs9IGR0U2VjICogc3BpblJhdGU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gRHJhdyBBdGxhbnRpYyBTaGlwcGluZyBMYW5lc1xuICAgIHRoaXMubGFuZUdmeC5jbGVhcigpO1xuICAgIGNvbnN0IGxhbmVBbHBoYSA9IHMubWVyY2hhbnRQb2xpY3kgPT09ICdydW4nID8gMC41NSA6IDAuMTg7XG4gICAgdGhpcy5sYW5lR2Z4LmxpbmVTdHlsZSgyLCAweGY2ZWVkYywgbGFuZUFscGhhKTtcbiAgICBQT1JUX1NJVEVTLmZvckVhY2goKHBvcnQpID0+IHtcbiAgICAgIGNvbnN0IHAxID0gdGhpcy5ub3JtVG9TY3JlZW4ocG9ydC5ueCArIDAuMDEsIHBvcnQubnkpO1xuICAgICAgY29uc3QgcDIgPSB0aGlzLm5vcm1Ub1NjcmVlbigwLjk1LCBwb3J0Lm55IC0gMC4wNCk7XG4gICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKHRoaXMubGFuZUdmeCwgcDEueCwgcDEueSwgcDIueCwgcDIueSwgMTAsIDgpO1xuICAgIH0pO1xuXG4gICAgLy8gMy4gRHJhdyBBbmltYXRlZCBDb2FzdGFsIEJsb2NrYWRlIFJpbmdzIChCcml0aXNoIGNyaW1zb24gJiBGcmVuY2ggbmF2eSlcbiAgICB0aGlzLmJsb2NrYWRlR2Z4LmNsZWFyKCk7XG4gICAgY29uc3Qgc3RyZW5ndGggPSBwaGFzZU1ldGEuYmxvY2thZGVTdHJlbmd0aDtcbiAgICAvLyBCbG9ja2FkZSByaW5ncyB2aXNpYmx5IHRpZ2h0ZW4gY2xvc2VyIHRvIHNob3JlIGR1cmluZyBFbWJhcmdvICYgV2FyIG9mIDE4MTIhXG4gICAgY29uc3QgdGlnaHRuZXNzID0gMS4yOCAtIHN0cmVuZ3RoICogMC40MjtcbiAgICBjb25zdCBwdWxzZSA9IDEgKyBNYXRoLnNpbih0aGlzLnRpbWVFbGFwc2VkICogMi40KSAqIDAuMDM1O1xuXG4gICAgUE9SVF9TSVRFUy5mb3JFYWNoKChwb3J0LCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IGNlbnRlciA9IHRoaXMubm9ybVRvU2NyZWVuKHBvcnQubnggKyAwLjAxNSwgcG9ydC5ueSk7XG4gICAgICBjb25zdCBiYXNlUiA9IHBvcnQuYmxvY2thZGVSYWRpdXNOb3JtICogdGhpcy5tYXBXICogdGlnaHRuZXNzICogcHVsc2U7XG5cbiAgICAgIC8vIE91dGVyIEZyZW5jaCBwYXRyb2wgcmluZyAocm95YWwgbmF2eSBibHVlKVxuICAgICAgdGhpcy5ibG9ja2FkZUdmeC5saW5lU3R5bGUoMiwgMHgyNjU0OGEsIDAuMzUgKyBzdHJlbmd0aCAqIDAuNCk7XG4gICAgICB0aGlzLmRyYXdEYXNoZWRBcmModGhpcy5ibG9ja2FkZUdmeCwgY2VudGVyLngsIGNlbnRlci55LCBiYXNlUiAqIDEuMjgsIC1NYXRoLlBJICogMC40OCwgTWF0aC5QSSAqIDAuNDgsIDEyKTtcblxuICAgICAgLy8gSW5uZXIgQnJpdGlzaCBuYXZhbCBibG9ja2FkZSByaW5nIChjcmltc29uKVxuICAgICAgdGhpcy5ibG9ja2FkZUdmeC5saW5lU3R5bGUoMi44LCAweDllMmEyYiwgMC40MiArIHN0cmVuZ3RoICogMC41Mik7XG4gICAgICB0aGlzLmRyYXdEYXNoZWRBcmModGhpcy5ibG9ja2FkZUdmeCwgY2VudGVyLngsIGNlbnRlci55LCBiYXNlUiwgLU1hdGguUEkgKiAwLjUyLCBNYXRoLlBJICogMC41MiwgMTApO1xuXG4gICAgICAvLyBVcGRhdGUgd2Fyc2hpcHMgcGF0cm9sbGluZyBhbG9uZyB0aGUgYmxvY2thZGUgcmluZ3NcbiAgICAgIHRoaXMucGF0cm9sU2hpcHNcbiAgICAgICAgLmZpbHRlcigocCkgPT4gcC5wb3J0SW5kZXggPT09IGlkeClcbiAgICAgICAgLmZvckVhY2goKHNoaXApID0+IHtcbiAgICAgICAgICBjb25zdCBzcGVlZE11bHQgPSAwLjUgKyBzdHJlbmd0aCAqIDEuMTtcbiAgICAgICAgICBzaGlwLmFuZ2xlICs9IGR0U2VjICogc2hpcC5zcGVlZCAqIHNwZWVkTXVsdDtcbiAgICAgICAgICBjb25zdCBhcmNBbmdsZSA9IE1hdGguc2luKHNoaXAuYW5nbGUpICogMC44NTsgLy8gcGF0cm9sIGVhc3Rlcm4gb2NlYW4gYXJjXG4gICAgICAgICAgY29uc3QgciA9IGJhc2VSICogc2hpcC5vcmJpdFNjYWxlO1xuICAgICAgICAgIGNvbnN0IHN4ID0gY2VudGVyLnggKyBNYXRoLmNvcyhhcmNBbmdsZSkgKiByO1xuICAgICAgICAgIGNvbnN0IHN5ID0gY2VudGVyLnkgKyBNYXRoLnNpbihhcmNBbmdsZSkgKiByO1xuICAgICAgICAgIHNoaXAuc3ByaXRlLnNldFBvc2l0aW9uKHN4LCBzeSkuc2V0U2NhbGUoMC4yMiAqIHNwcml0ZVNjYWxlKTtcbiAgICAgICAgICAvLyBQb2ludCB0YW5nZW50IHRvIHBhdHJvbCBhcmNcbiAgICAgICAgICBjb25zdCBkaXIgPSBNYXRoLmNvcyhzaGlwLmFuZ2xlKSA+PSAwID8gMSA6IC0xO1xuICAgICAgICAgIHNoaXAuc3ByaXRlLnNldFJvdGF0aW9uKGFyY0FuZ2xlICsgKE1hdGguUEkgLyAyKSAqIGRpcik7XG4gICAgICAgICAgc2hpcC5zcHJpdGUuc2V0QWxwaGEoc2hpcC5uYXRpb24gPT09ICdicml0aXNoJyA/IDAuOTUgOiAwLjQ1ICsgc3RyZW5ndGggKiAwLjUpO1xuICAgICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIDQuIEFuaW1hdGUgQW1lcmljYW4gTWVyY2hhbnQgVGFsbCBTaGlwc1xuICAgIHRoaXMubWVyY2hhbnRTaGlwcy5mb3JFYWNoKChtcywgaWR4KSA9PiB7XG4gICAgICBjb25zdCBwb3J0ID0gUE9SVF9TSVRFU1tpZHggJSBQT1JUX1NJVEVTLmxlbmd0aF07XG4gICAgICBtcy5zcHJpdGUuc2V0U2NhbGUoMC4yMSAqIHNwcml0ZVNjYWxlKTtcbiAgICAgIGlmIChzLm1lcmNoYW50UG9saWN5ID09PSAncnVuJyB8fCBzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICBjb25zdCB3YXZlID0gTWF0aC5zaW4odGhpcy50aW1lRWxhcHNlZCAqIG1zLnNwZWVkICsgbXMucGhhc2VPZmZzZXQpO1xuICAgICAgICBjb25zdCBueCA9IHBvcnQubnggKyAwLjAzICsgKHdhdmUgKiAwLjUgKyAwLjUpICogMC4xNDtcbiAgICAgICAgY29uc3QgbnkgPSBwb3J0Lm55ICsgTWF0aC5jb3ModGhpcy50aW1lRWxhcHNlZCAqIG1zLnNwZWVkICogMC44ICsgbXMucGhhc2VPZmZzZXQpICogMC4wMTg7XG4gICAgICAgIGNvbnN0IHBvcyA9IHRoaXMubm9ybVRvU2NyZWVuKG54LCBueSk7XG4gICAgICAgIG1zLnNwcml0ZS5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpO1xuICAgICAgICBtcy5zcHJpdGUuc2V0RmxpcFgoTWF0aC5jb3ModGhpcy50aW1lRWxhcHNlZCAqIG1zLnNwZWVkICsgbXMucGhhc2VPZmZzZXQpIDwgMCk7XG4gICAgICAgIG1zLnNwcml0ZS5zZXRBbHBoYSgwLjk1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIE1vb3JlZCBzYWZlbHkgaW5zaWRlIGhhcmJvciB3aGVuIGhvbGRpbmcgc2hpcHMgaW4gcG9ydFxuICAgICAgICBjb25zdCBwb3MgPSB0aGlzLm5vcm1Ub1NjcmVlbihwb3J0Lm54IC0gMC4wMDgsIHBvcnQubnkgKyAwLjAwNSk7XG4gICAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMudGltZUVsYXBzZWQgKiAyLjAgKyBtcy5waGFzZU9mZnNldCkgKiAyLjU7XG4gICAgICAgIG1zLnNwcml0ZS5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkgKyBib2IpO1xuICAgICAgICBtcy5zcHJpdGUuc2V0RmxpcFgoZmFsc2UpO1xuICAgICAgICBtcy5zcHJpdGUuc2V0QWxwaGEoMC43NSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdEYXNoZWRMaW5lKFxuICAgIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHgxOiBudW1iZXIsXG4gICAgeTE6IG51bWJlcixcbiAgICB4MjogbnVtYmVyLFxuICAgIHkyOiBudW1iZXIsXG4gICAgZGFzaExlbjogbnVtYmVyLFxuICAgIGdhcExlbjogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGR4ID0geDIgLSB4MTtcbiAgICBjb25zdCBkeSA9IHkyIC0geTE7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICBpZiAoZGlzdCA8PSAwKSByZXR1cm47XG4gICAgY29uc3Qgc3RlcHMgPSBNYXRoLmZsb29yKGRpc3QgLyAoZGFzaExlbiArIGdhcExlbikpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDw9IHN0ZXBzOyBpKyspIHtcbiAgICAgIGNvbnN0IHQwID0gKGkgKiAoZGFzaExlbiArIGdhcExlbikpIC8gZGlzdDtcbiAgICAgIGNvbnN0IHQxID0gTWF0aC5taW4oMSwgKGkgKiAoZGFzaExlbiArIGdhcExlbikgKyBkYXNoTGVuKSAvIGRpc3QpO1xuICAgICAgZ2Z4LmxpbmVCZXR3ZWVuKHgxICsgZHggKiB0MCwgeTEgKyBkeSAqIHQwLCB4MSArIGR4ICogdDEsIHkxICsgZHkgKiB0MSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RGFzaGVkQXJjKFxuICAgIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIGN4OiBudW1iZXIsXG4gICAgY3k6IG51bWJlcixcbiAgICByOiBudW1iZXIsXG4gICAgc3RhcnRBbmdsZTogbnVtYmVyLFxuICAgIGVuZEFuZ2xlOiBudW1iZXIsXG4gICAgc2VnbWVudHM6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwID0gKGVuZEFuZ2xlIC0gc3RhcnRBbmdsZSkgLyBzZWdtZW50cztcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHNlZ21lbnRzOyBpKyspIHtcbiAgICAgIGNvbnN0IGEwID0gc3RhcnRBbmdsZSArIGkgKiBzdGVwO1xuICAgICAgY29uc3QgYTEgPSBhMCArIHN0ZXAgKiAwLjYyO1xuICAgICAgZ2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgZ2Z4LmFyYyhjeCwgY3ksIHIsIGEwLCBhMSwgZmFsc2UpO1xuICAgICAgZ2Z4LnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IEVyYVBoYXNlSWQsIE1pbGxTaXRlQ29uZmlnLCBQb3J0U2l0ZUNvbmZpZyB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFRPVEFMX01PTlRIUyA9IDk2OyAvLyBKYW4gMTgwNyAoMCkgLT4gSmFuIDE4MTUgKDk2LCBUcmVhdHkgb2YgR2hlbnQpXG5leHBvcnQgY29uc3QgU1RBUlRJTkdfQ0FQSVRBTCA9IDE2MDA7XG5leHBvcnQgY29uc3QgQkFOS1JVUFRDWV9USFJFU0hPTEQgPSAtNDAwO1xuZXhwb3J0IGNvbnN0IEZPUlRJRllfQ09TVCA9IDM1MDtcbmV4cG9ydCBjb25zdCBGT1JUSUZZX0dBSU4gPSAyMDtcbmV4cG9ydCBjb25zdCBHVUlMRF9UUkFJTl9DT1NUID0gNDAwO1xuZXhwb3J0IGNvbnN0IFdIRUVMX1VQR1JBREVfQ09TVFM6IFJlY29yZDxudW1iZXIsIG51bWJlcj4gPSB7XG4gIDE6IDQ1MCwgLy8gTGV2ZWwgMSAtPiAyICgyeCBvdXRwdXQpXG4gIDI6IDc1MCwgLy8gTGV2ZWwgMiAtPiAzICg0eCBvdXRwdXQpXG59O1xuZXhwb3J0IGNvbnN0IEJPTFRfUFJJQ0UgPSAyLjQ7IC8vICQgcGVyIGJvbHQgb2YgZG9tZXN0aWMgd292ZW4gY2xvdGhcbmV4cG9ydCBjb25zdCBNT05USF9OQU1FUyA9IFsnSkFOJywgJ0ZFQicsICdNQVInLCAnQVBSJywgJ01BWScsICdKVU4nLCAnSlVMJywgJ0FVRycsICdTRVAnLCAnT0NUJywgJ05PVicsICdERUMnXTtcblxuZXhwb3J0IGludGVyZmFjZSBQaGFzZU1ldGEge1xuICBpZDogRXJhUGhhc2VJZDtcbiAgbGFiZWw6IHN0cmluZztcbiAgYmFkZ2VDbGFzczogc3RyaW5nO1xuICBibG9ja2FkZVN0cmVuZ3RoOiBudW1iZXI7IC8vIDAuMCB0byAxLjBcbiAgYmxvY2thZGVMYWJlbDogc3RyaW5nO1xuICBzaGlwcGluZ0Jhc2VQcm9maXQ6IG51bWJlcjtcbiAgc2VpenVyZUNoYW5jZTogbnVtYmVyOyAvLyBwcm9iYWJpbGl0eSBvZiBsb3NpbmcgY2FyZ28gd2hlbiBydW5uaW5nIGJsb2NrYWRlXG4gIHNlaXp1cmVMb3NzOiBudW1iZXI7XG4gIGhpc3RvcmljYWxOb3RlOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBQSEFTRV9DT05GSUc6IFJlY29yZDxFcmFQaGFzZUlkLCBQaGFzZU1ldGE+ID0ge1xuICBQUkVfRU1CQVJHTzoge1xuICAgIGlkOiAnUFJFX0VNQkFSR08nLFxuICAgIGxhYmVsOiAnUFJFLUVNQkFSR08nLFxuICAgIGJhZGdlQ2xhc3M6ICdwaGFzZS1wcmUnLFxuICAgIGJsb2NrYWRlU3RyZW5ndGg6IDAuMjUsXG4gICAgYmxvY2thZGVMYWJlbDogJ0xpZ2h0IFBhdHJvbHMnLFxuICAgIHNoaXBwaW5nQmFzZVByb2ZpdDogMzQwLFxuICAgIHNlaXp1cmVDaGFuY2U6IDAuMjIsXG4gICAgc2VpenVyZUxvc3M6IDE5MCxcbiAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICdJbiBlYXJseSAxODA3LCBBbWVyaWNhbiBtZXJjaGFudCBzaGlwcyBlYXJuIGhpZ2ggcHJvZml0cyBjYXJyeWluZyBuZXV0cmFsIGNhcmdvIHRvIEV1cm9wZSwgdGhvdWdoIEJyaXRpc2ggYW5kIEZyZW5jaCB3YXJzaGlwcyBvY2Nhc2lvbmFsbHkgc3RvcCB2ZXNzZWxzIGF0IHNlYS4nLFxuICB9LFxuICBFTUJBUkdPXzE4MDc6IHtcbiAgICBpZDogJ0VNQkFSR09fMTgwNycsXG4gICAgbGFiZWw6ICcxODA3IEVNQkFSR08gQUNUJyxcbiAgICBiYWRnZUNsYXNzOiAncGhhc2UtZW1iYXJnbycsXG4gICAgYmxvY2thZGVTdHJlbmd0aDogMC43MixcbiAgICBibG9ja2FkZUxhYmVsOiAnRW1iYXJnbyBDbG9zZWQnLFxuICAgIHNoaXBwaW5nQmFzZVByb2ZpdDogMTMwLFxuICAgIHNlaXp1cmVDaGFuY2U6IDAuNjIsXG4gICAgc2VpenVyZUxvc3M6IDI5MCxcbiAgICBoaXN0b3JpY2FsTm90ZTpcbiAgICAgICdQYXNzZWQgaW4gRGVjZW1iZXIgMTgwNywgdGhlIEVtYmFyZ28gQWN0IGJhbnMgVS5TLiBleHBvcnRzIHRvIGZvcmVpZ24gcG9ydHMuIEF0bGFudGljIHNoaXBwaW5nIGNyYXNoZXMgb3Zlcm5pZ2h0XHUyMDE0bGVhdmluZyBtZXJjaGFudCBjYXBpdGFsIHRyYXBwZWQgaW4gaGFyYm9yIHVubGVzcyBwaXZvdGVkIGludG8gZG9tZXN0aWMgbWlsbHMuJyxcbiAgfSxcbiAgTk9OX0lOVEVSQ09VUlNFOiB7XG4gICAgaWQ6ICdOT05fSU5URVJDT1VSU0UnLFxuICAgIGxhYmVsOiAnTk9OLUlOVEVSQ09VUlNFJyxcbiAgICBiYWRnZUNsYXNzOiAncGhhc2Utbm9uaW50ZXInLFxuICAgIGJsb2NrYWRlU3RyZW5ndGg6IDAuNTgsXG4gICAgYmxvY2thZGVMYWJlbDogJ0hhcmJvciBQYXRyb2xzJyxcbiAgICBzaGlwcGluZ0Jhc2VQcm9maXQ6IDIyMCxcbiAgICBzZWl6dXJlQ2hhbmNlOiAwLjQ4LFxuICAgIHNlaXp1cmVMb3NzOiAyNjAsXG4gICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAnQWZ0ZXIgMTgwOSwgdHJhZGUgcGFydGlhbGx5IHJlb3BlbnMgZXhjZXB0IHdpdGggQnJpdGFpbiBhbmQgRnJhbmNlLiBJbXByZXNzbWVudCBvZiBBbWVyaWNhbiBzYWlsb3JzIGNvbnRpbnVlcywgcHVzaGluZyBjYXV0aW91cyBOZXcgRW5nbGFuZCBtZXJjaGFudHMgdG93YXJkIHJpdmVyLXBvd2VyZWQgbWFudWZhY3R1cmluZy4nLFxuICB9LFxuICBXQVJfMTgxMl9CTE9DS0FERToge1xuICAgIGlkOiAnV0FSXzE4MTJfQkxPQ0tBREUnLFxuICAgIGxhYmVsOiAnV0FSIE9GIDE4MTIgQkxPQ0tBREUnLFxuICAgIGJhZGdlQ2xhc3M6ICdwaGFzZS13YXInLFxuICAgIGJsb2NrYWRlU3RyZW5ndGg6IDAuOTUsXG4gICAgYmxvY2thZGVMYWJlbDogJ1RpZ2h0IEJsb2NrYWRlJyxcbiAgICBzaGlwcGluZ0Jhc2VQcm9maXQ6IDE2MCxcbiAgICBzZWl6dXJlQ2hhbmNlOiAwLjgwLFxuICAgIHNlaXp1cmVMb3NzOiAzODAsXG4gICAgaGlzdG9yaWNhbE5vdGU6XG4gICAgICAnRHVyaW5nIHRoZSBXYXIgb2YgMTgxMiwgQnJpdGlzaCBuYXZhbCBibG9ja2FkZSByaW5ncyBzZWFsIE5ldyBFbmdsYW5kIHBvcnRzIGFuZCBjdXQgb2ZmIGltcG9ydGVkIEJyaXRpc2ggY2xvdGguIERvbWVzdGljIHRleHRpbGUgbWlsbHMgc3VyZ2UgcGVybWFuZW50bHkgdG8gc3VwcGx5IHRoZSBuYXRpb24uJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRQaGFzZUZvck1vbnRoKG1vbnRoSW5kZXg6IG51bWJlcik6IEVyYVBoYXNlSWQge1xuICBpZiAobW9udGhJbmRleCA8IDExKSByZXR1cm4gJ1BSRV9FTUJBUkdPJzsgICAgICAgLy8gSmFuIDE4MDcgXHUyMDEzIE5vdiAxODA3XG4gIGlmIChtb250aEluZGV4IDwgMjcpIHJldHVybiAnRU1CQVJHT18xODA3JzsgICAgICAvLyBEZWMgMTgwNyBcdTIwMTMgTWFyIDE4MDlcbiAgaWYgKG1vbnRoSW5kZXggPCA2NSkgcmV0dXJuICdOT05fSU5URVJDT1VSU0UnOyAgIC8vIEFwciAxODA5IFx1MjAxMyBNYXkgMTgxMlxuICByZXR1cm4gJ1dBUl8xODEyX0JMT0NLQURFJzsgICAgICAgICAgICAgICAgICAgICAgLy8gSnVuIDE4MTIgXHUyMDEzIEphbiAxODE1XG59XG5cbi8qKlxuICogQ29vcmRpbmF0ZXMgbWF0Y2hlZCBkaXJlY3RseSB0byBhc3NldHMvYmFja2dyb3VuZHMvbmV3X2VuZ2xhbmRfbWFwLnBuZyAoMjA0OHgxMDI0KS5cbiAqIExlZnQgNjIlIGlzIE5ldyBFbmdsYW5kIGxhbmRtYXNzIHdpdGggd2luZGluZyByaXZlcnM7IHJpZ2h0IDM4JSBpcyBBdGxhbnRpYyBPY2Vhbi5cbiAqL1xuZXhwb3J0IGNvbnN0IE1JTExfU0lURVM6IE1pbGxTaXRlQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ2xvd2VsbCcsXG4gICAgbmFtZTogJ0xvd2VsbCBGYWxscycsXG4gICAgcml2ZXI6ICdNZXJyaW1hY2sgUml2ZXInLFxuICAgIG54OiAwLjUwNSxcbiAgICBueTogMC40MzUsXG4gICAgYnVpbGRDb3N0OiA1MDAsXG4gICAgYmFzZU91dHB1dEJvbHRzOiAxMDAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3dhbHRoYW0nLFxuICAgIG5hbWU6ICdXYWx0aGFtIEJlbmQnLFxuICAgIHJpdmVyOiAnQ2hhcmxlcyBSaXZlcicsXG4gICAgbng6IDAuNTAwLFxuICAgIG55OiAwLjU0NSxcbiAgICBidWlsZENvc3Q6IDUyMCxcbiAgICBiYXNlT3V0cHV0Qm9sdHM6IDEwNSxcbiAgfSxcbiAge1xuICAgIGlkOiAncGF3dHVja2V0JyxcbiAgICBuYW1lOiAnUGF3dHVja2V0IERhbScsXG4gICAgcml2ZXI6ICdCbGFja3N0b25lIFJpdmVyJyxcbiAgICBueDogMC40NzAsXG4gICAgbnk6IDAuNjM1LFxuICAgIGJ1aWxkQ29zdDogNDgwLFxuICAgIGJhc2VPdXRwdXRCb2x0czogOTUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hhcnRmb3JkJyxcbiAgICBuYW1lOiAnSGFydGZvcmQgUmFwaWRzJyxcbiAgICByaXZlcjogJ0Nvbm5lY3RpY3V0IFJpdmVyJyxcbiAgICBueDogMC40MDUsXG4gICAgbnk6IDAuNTg1LFxuICAgIGJ1aWxkQ29zdDogNTQwLFxuICAgIGJhc2VPdXRwdXRCb2x0czogMTEwLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFBPUlRfU0lURVM6IFBvcnRTaXRlQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ2Jvc3RvbicsXG4gICAgbmFtZTogJ0Jvc3RvbiBIYXJib3InLFxuICAgIG54OiAwLjU3MCxcbiAgICBueTogMC41MTUsXG4gICAgYmxvY2thZGVSYWRpdXNOb3JtOiAwLjA2OCxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2FsZW0nLFxuICAgIG5hbWU6ICdTYWxlbSBQb3J0JyxcbiAgICBueDogMC41ODIsXG4gICAgbnk6IDAuMzk1LFxuICAgIGJsb2NrYWRlUmFkaXVzTm9ybTogMC4wNTYsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Byb3ZpZGVuY2UnLFxuICAgIG5hbWU6ICdQcm92aWRlbmNlIEJheScsXG4gICAgbng6IDAuNTMyLFxuICAgIG55OiAwLjY2NSxcbiAgICBibG9ja2FkZVJhZGl1c05vcm06IDAuMDU4LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEhJU1RPUklDQUxfTUlMRVNUT05FUzogUmVjb3JkPG51bWJlciwgeyB0YWc6IHN0cmluZzsgdGl0bGU6IHN0cmluZzsgYm9keTogc3RyaW5nIH0+ID0ge1xuICAxMToge1xuICAgIHRhZzogJ0RFQyAxODA3IFx1MjAyMiBDT05HUkVTUycsXG4gICAgdGl0bGU6ICdUaGUgRW1iYXJnbyBBY3Qgb2YgMTgwNycsXG4gICAgYm9keTogJ0NvbmdyZXNzIGhhbHRzIGFsbCBmb3JlaWduIGV4cG9ydHMgdG8gcHJvdGVzdCBCcml0aXNoIGltcHJlc3NtZW50IGFuZCBGcmVuY2ggc2VpenVyZXMuIEF0bGFudGljIHNoaXBwaW5nIGNvbGxhcHNlc1x1MjAxNHBpdm90IHRyYXBwZWQgY2FwaXRhbCBpbnRvIE5ldyBFbmdsYW5kIHJpdmVyIG1pbGxzIScsXG4gIH0sXG4gIDI3OiB7XG4gICAgdGFnOiAnTUFSIDE4MDkgXHUyMDIyIFRSQURFIFNISUZUJyxcbiAgICB0aXRsZTogJ05vbi1JbnRlcmNvdXJzZSBBY3QnLFxuICAgIGJvZHk6ICdUcmFkZSByZW9wZW5zIHdpdGggbmV1dHJhbCBuYXRpb25zLCBidXQgQnJpdGFpbiBhbmQgRnJhbmNlIHJlbWFpbiBvZmYtbGltaXRzLiBCcml0aXNoIHBhdHJvbHMgc3RpbGwgaW1wcmVzcyBzYWlsb3JzXHUyMDE0a2VlcCBpbnZlc3RpbmcgaW4gZG9tZXN0aWMgdGV4dGlsZSBtaWxscy4nLFxuICB9LFxuICA2NToge1xuICAgIHRhZzogJ0pVTiAxODEyIFx1MjAyMiBXQVIgREVDTEFSRUQnLFxuICAgIHRpdGxlOiAnV2FyIG9mIDE4MTIgTmF2YWwgQmxvY2thZGUnLFxuICAgIGJvZHk6ICdSb3lhbCBOYXZ5IGZyaWdhdGVzIHRpZ2h0ZW4gYmxvY2thZGUgcmluZ3MgYXJvdW5kIEJvc3RvbiwgU2FsZW0sIGFuZCBQcm92aWRlbmNlISBSdW5uaW5nIHRoZSBibG9ja2FkZSBpcyBwZXJpbG91cywgd2hpbGUgZG9tZXN0aWMgY2xvdGggZGVtYW5kIHNwaWtlcyAoKzI1JSBtaWxsIHByaWNlcykuJyxcbiAgfSxcbn07XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIEJBTktSVVBUQ1lfVEhSRVNIT0xELFxuICBCT0xUX1BSSUNFLFxuICBGT1JUSUZZX0NPU1QsXG4gIEZPUlRJRllfR0FJTixcbiAgR1VJTERfVFJBSU5fQ09TVCxcbiAgSElTVE9SSUNBTF9NSUxFU1RPTkVTLFxuICBNSUxMX1NJVEVTLFxuICBQSEFTRV9DT05GSUcsXG4gIFNUQVJUSU5HX0NBUElUQUwsXG4gIFRPVEFMX01PTlRIUyxcbiAgV0hFRUxfVVBHUkFERV9DT1NUUyxcbiAgZ2V0UGhhc2VGb3JNb250aCxcbn0gZnJvbSAnLi4vZGF0YS9oaXN0b3JpY2FsRGF0YSc7XG5pbXBvcnQgdHlwZSB7XG4gIEFjdGl2ZURpc3BhdGNoLFxuICBNZXJjaGFudFBvbGljeSxcbiAgTWlsbFNpdGVTdGF0ZSxcbiAgU2ltU3RhdGUsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBGbG9hdGluZ1BvcEV2ZW50IHtcbiAgbng6IG51bWJlcjtcbiAgbnk6IG51bWJlcjtcbiAgdGV4dDogc3RyaW5nO1xuICBjb2xvcjogc3RyaW5nO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIHN0YXRlQ2hhbmdlZDogKHN0YXRlOiBTaW1TdGF0ZSkgPT4gdm9pZDtcbiAgbW9udGhUaWNrOiAoc3RhdGU6IFNpbVN0YXRlKSA9PiB2b2lkO1xuICBzZng6IChrZXk6ICdjb2luJyB8ICdiZWxsJyB8ICd3aGVlbCcgfCAnbWlsbCcgfCAndXBncmFkZScgfCAnc2Fib3RhZ2UnIHwgJ2Ryb3VnaHQnIHwgJ2NsaWNrJykgPT4gdm9pZDtcbiAgZmxvYXRpbmdQb3A6IChwb3A6IEZsb2F0aW5nUG9wRXZlbnQpID0+IHZvaWQ7XG4gIGdhbWVPdmVyOiAoc3RhdGU6IFNpbVN0YXRlKSA9PiB2b2lkO1xufVxuXG5jb25zdCBNT05USF9EVVJBVElPTl9TRUMgPSAyLjQ7XG5jb25zdCBTQUJPVEFHRV9NT05USFMgPSBuZXcgU2V0KFsxOSwgNDQsIDc0XSk7XG5jb25zdCBEUk9VR0hUX01PTlRIUyA9IG5ldyBTZXQoWzMxLCA1NSwgNzldKTtcblxuZXhwb3J0IGNsYXNzIFNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzdGF0ZTogU2ltU3RhdGU7XG4gIHByaXZhdGUgbW9udGhBY2N1bXVsYXRvciA9IDA7XG4gIHByaXZhdGUgcm5nU3RhdGUgPSAxODEyMDYxODtcblxuICBjb25zdHJ1Y3RvcihiZXN0U2NvcmUgPSAwKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUoYmVzdFNjb3JlKTtcbiAgfVxuXG4gIHByaXZhdGUgbmV4dFJhbmQoKTogbnVtYmVyIHtcbiAgICBsZXQgdCA9ICh0aGlzLnJuZ1N0YXRlICs9IDB4NmQyYjc5ZjUpO1xuICAgIHQgPSBNYXRoLmltdWwodCBeICh0ID4+PiAxNSksIHQgfCAxKTtcbiAgICB0IF49IHQgKyBNYXRoLmltdWwodCBeICh0ID4+PiA3KSwgdCB8IDYxKTtcbiAgICByZXR1cm4gKCh0IF4gKHQgPj4+IDE0KSkgPj4+IDApIC8gNDI5NDk2NzI5NjtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRlKGJlc3RTY29yZTogbnVtYmVyKTogU2ltU3RhdGUge1xuICAgIGNvbnN0IG1pbGxzOiBNaWxsU2l0ZVN0YXRlW10gPSBNSUxMX1NJVEVTLm1hcCgoY2ZnKSA9PiAoe1xuICAgICAgLi4uY2ZnLFxuICAgICAgYnVpbHQ6IGZhbHNlLFxuICAgICAgd2hlZWxMZXZlbDogMSxcbiAgICAgIGd1aWxkVHJhaW5lZDogZmFsc2UsXG4gICAgfSkpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICAgIHBhdXNlZDogZmFsc2UsXG4gICAgICBzcGVlZDogMSxcbiAgICAgIG1vbnRoSW5kZXg6IDAsXG4gICAgICB5ZWFyOiAxODA3LFxuICAgICAgbW9udGg6IDAsXG4gICAgICBwaGFzZTogJ1BSRV9FTUJBUkdPJyxcbiAgICAgIGNhcGl0YWw6IFNUQVJUSU5HX0NBUElUQUwsXG4gICAgICBtb250aGx5TmV0OiAxODAsXG4gICAgICBsYXN0U2hpcHBpbmdJbmNvbWU6IDMwMCxcbiAgICAgIGxhc3RTaGlwcGluZ0xvc3M6IDAsXG4gICAgICBsYXN0SW5kdXN0cnlJbmNvbWU6IDAsXG4gICAgICBkb21lc3RpY0JvbHRzUGVyTW9udGg6IDAsXG4gICAgICB0b3RhbFNoaXBwaW5nTG9zc2VzOiAwLFxuICAgICAgY29hc3RhbERlZmVuc2U6IDIwLFxuICAgICAgbWVyY2hhbnRQb2xpY3k6ICdydW4nLFxuICAgICAgc2VsZWN0ZWRNaWxsSWQ6IG1pbGxzWzBdLmlkLFxuICAgICAgbWlsbHMsXG4gICAgICBkcm91Z2h0TW9udGhzTGVmdDogMCxcbiAgICAgIGRyb3VnaHRNaXRpZ2F0ZWQ6IGZhbHNlLFxuICAgICAgc2Fib3RhZ2VNb250aHNMZWZ0OiAwLFxuICAgICAgYWN0aXZlRGlzcGF0Y2g6IG51bGwsXG4gICAgICBlbWJhcmdvU3RhdHM6IHsgc2hpcHBpbmdMb3NzZXM6IDAsIHNoaXBwaW5nSW5jb21lOiAwLCBwZWFrTWlsbEJvbHRzOiAwLCBtb250aHNFbGFwc2VkOiAwIH0sXG4gICAgICB3YXJTdGF0czogeyBzaGlwcGluZ0xvc3NlczogMCwgc2hpcHBpbmdJbmNvbWU6IDAsIHBlYWtNaWxsQm9sdHM6IDAsIG1vbnRoc0VsYXBzZWQ6IDAgfSxcbiAgICAgIGhpc3Rvcnk6IFtcbiAgICAgICAge1xuICAgICAgICAgIG1vbnRoSW5kZXg6IDAsXG4gICAgICAgICAgeWVhcjogMTgwNyxcbiAgICAgICAgICBtb250aDogMCxcbiAgICAgICAgICBwaGFzZTogJ1BSRV9FTUJBUkdPJyxcbiAgICAgICAgICBzaGlwcGluZ0luY29tZTogMzAwLFxuICAgICAgICAgIGluZHVzdHJ5SW5jb21lOiAwLFxuICAgICAgICAgIGNhcGl0YWw6IFNUQVJUSU5HX0NBUElUQUwsXG4gICAgICAgICAgaW5kdXN0cnlCb2x0czogMCxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgICBvdXRjb21lOiAnbm9uZScsXG4gICAgICBzY29yZTogMCxcbiAgICAgIGJlc3RTY29yZSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3R2FtZSgpOiB2b2lkIHtcbiAgICBjb25zdCBiZXN0ID0gdGhpcy5zdGF0ZS5iZXN0U2NvcmU7XG4gICAgdGhpcy5ybmdTdGF0ZSA9IDE4MTIwNjE4O1xuICAgIHRoaXMubW9udGhBY2N1bXVsYXRvciA9IDA7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKGJlc3QpO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlRGlzcGF0Y2ggPSB7XG4gICAgICBpZDogJ2ludHJvXzE4MDcnLFxuICAgICAgdGFnOiAnSkFOIDE4MDcgXHUyMDIyIFBPUlQgTEVER0VSJyxcbiAgICAgIHRpdGxlOiAnQXRsYW50aWMgQ2xvdWRzIEdhdGhlcicsXG4gICAgICBib2R5OiAnWW91ciBtZXJjaGFudCBmbGVldCBjdXJyZW50bHkgcHJvZml0cyBmcm9tIG5ldXRyYWwgQXRsYW50aWMgdHJhZGUsIGJ1dCBCcml0aXNoICYgRnJlbmNoIHdhcnNoaXBzIGFyZSBoYXJhc3Npbmcgc2hpcHMuIEJ1aWxkIHlvdXIgZmlyc3QgTmV3IEVuZ2xhbmQgcml2ZXIgbWlsbCBiZWZvcmUgdHJhZGUgZnJlZXplcyEnLFxuICAgICAga2luZDogJ2hpc3RvcmljYWwnLFxuICAgICAgcHJpbWFyeUxhYmVsOiAnVW5kZXJzdG9vZCcsXG4gICAgfTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdiZWxsJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRCZXN0U2NvcmUoYmVzdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKE51bWJlci5pc0Zpbml0ZShiZXN0KSAmJiBiZXN0ID4gdGhpcy5zdGF0ZS5iZXN0U2NvcmUpIHtcbiAgICAgIHRoaXMuc3RhdGUuYmVzdFNjb3JlID0gYmVzdDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0UGF1c2VkKHBhdXNlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSBwYXVzZWQ7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVBhdXNlKCk6IHZvaWQge1xuICAgIHRoaXMuc2V0UGF1c2VkKCF0aGlzLnN0YXRlLnBhdXNlZCk7XG4gIH1cblxuICBwdWJsaWMgc2V0U3BlZWQoc3BlZWQ6IDEgfCAyIHwgMyk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuc3BlZWQgPSBzcGVlZDtcbiAgICBpZiAodGhpcy5zdGF0ZS5wYXVzZWQgJiYgdGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdE1pbGwobWlsbElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5taWxscy5zb21lKChtKSA9PiBtLmlkID09PSBtaWxsSWQpKSB7XG4gICAgICB0aGlzLnN0YXRlLnNlbGVjdGVkTWlsbElkID0gbWlsbElkO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldE1lcmNoYW50UG9saWN5KHBvbGljeTogTWVyY2hhbnRQb2xpY3kpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnN0YXRlLm1lcmNoYW50UG9saWN5ID09PSBwb2xpY3kpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLm1lcmNoYW50UG9saWN5ID0gcG9saWN5O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlbGwnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGdldE1pbGxNb250aGx5Qm9sdHMobWlsbDogTWlsbFNpdGVTdGF0ZSk6IG51bWJlciB7XG4gICAgaWYgKCFtaWxsLmJ1aWx0KSByZXR1cm4gMDtcbiAgICAvLyBMYXJnZXIgd2F0ZXIgd2hlZWxzIGRvdWJsZSBkYWlseS9tb250aGx5IG91dHB1dCBhdXRvbWF0aWNhbGx5OiAxeCAtPiAyeCAtPiA0eFxuICAgIGNvbnN0IHdoZWVsTXVsdGlwbGllciA9IE1hdGgucG93KDIsIG1pbGwud2hlZWxMZXZlbCAtIDEpO1xuICAgIC8vIFdpdGhvdXQgYXBwcmVudGljZSBndWlsZCwgMjUlIHByb2R1Y3Rpb24gZXJyb3JzL3dhc3RlOyBndWlsZCBlbGltaW5hdGVzIGVycm9ycyAoMCUgd2FzdGUpXG4gICAgY29uc3QgZXJyb3JGYWN0b3IgPSBtaWxsLmd1aWxkVHJhaW5lZCA/IDEuMCA6IDAuNzU7XG4gICAgbGV0IGJvbHRzID0gbWlsbC5iYXNlT3V0cHV0Qm9sdHMgKiB3aGVlbE11bHRpcGxpZXIgKiBlcnJvckZhY3RvcjtcblxuICAgIGlmICh0aGlzLnN0YXRlLmRyb3VnaHRNb250aHNMZWZ0ID4gMCkge1xuICAgICAgYm9sdHMgKj0gdGhpcy5zdGF0ZS5kcm91Z2h0TWl0aWdhdGVkID8gMC41IDogMDtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuc2Fib3RhZ2VNb250aHNMZWZ0ID4gMCkge1xuICAgICAgYm9sdHMgKj0gMC42O1xuICAgIH1cbiAgICByZXR1cm4gTWF0aC5yb3VuZChib2x0cyk7XG4gIH1cblxuICBwdWJsaWMgZ2V0VG90YWxEb21lc3RpY0JvbHRzKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuc3RhdGUubWlsbHMucmVkdWNlKChzdW0sIG0pID0+IHN1bSArIHRoaXMuZ2V0TWlsbE1vbnRobHlCb2x0cyhtKSwgMCk7XG4gIH1cblxuICBwdWJsaWMgYnVpbGRNaWxsKG1pbGxJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBtaWxsID0gdGhpcy5zdGF0ZS5taWxscy5maW5kKChtKSA9PiBtLmlkID09PSBtaWxsSWQpO1xuICAgIGlmICghbWlsbCB8fCBtaWxsLmJ1aWx0IHx8IHRoaXMuc3RhdGUuY2FwaXRhbCA8IG1pbGwuYnVpbGRDb3N0KSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnN0YXRlLmNhcGl0YWwgLT0gbWlsbC5idWlsZENvc3Q7XG4gICAgbWlsbC5idWlsdCA9IHRydWU7XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZE1pbGxJZCA9IG1pbGwuaWQ7XG4gICAgdGhpcy5zdGF0ZS5kb21lc3RpY0JvbHRzUGVyTW9udGggPSB0aGlzLmdldFRvdGFsRG9tZXN0aWNCb2x0cygpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ21pbGwnKTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nUG9wJywge1xuICAgICAgbng6IG1pbGwubngsXG4gICAgICBueTogbWlsbC5ueSAtIDAuMDQsXG4gICAgICB0ZXh0OiBgJHttaWxsLm5hbWV9IEJ1aWx0IWAsXG4gICAgICBjb2xvcjogJyMyYTZmNGUnLFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgdXBncmFkZVdhdGVyV2hlZWwobWlsbElkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IG1pbGwgPSB0aGlzLnN0YXRlLm1pbGxzLmZpbmQoKG0pID0+IG0uaWQgPT09IG1pbGxJZCk7XG4gICAgaWYgKCFtaWxsIHx8ICFtaWxsLmJ1aWx0IHx8IG1pbGwud2hlZWxMZXZlbCA+PSAzKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBjb3N0ID0gV0hFRUxfVVBHUkFERV9DT1NUU1ttaWxsLndoZWVsTGV2ZWxdO1xuICAgIGlmICghY29zdCB8fCB0aGlzLnN0YXRlLmNhcGl0YWwgPCBjb3N0KSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnN0YXRlLmNhcGl0YWwgLT0gY29zdDtcbiAgICBtaWxsLndoZWVsTGV2ZWwgKz0gMTtcbiAgICB0aGlzLnN0YXRlLmRvbWVzdGljQm9sdHNQZXJNb250aCA9IHRoaXMuZ2V0VG90YWxEb21lc3RpY0JvbHRzKCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnd2hlZWwnKTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nUG9wJywge1xuICAgICAgbng6IG1pbGwubngsXG4gICAgICBueTogbWlsbC5ueSAtIDAuMDQ1LFxuICAgICAgdGV4dDogYDJcdTAwRDcgV2F0ZXIgV2hlZWwhYCxcbiAgICAgIGNvbG9yOiAnIzFmNGU3OScsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB0cmFpbkFwcHJlbnRpY2VHdWlsZChtaWxsSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgbWlsbCA9IHRoaXMuc3RhdGUubWlsbHMuZmluZCgobSkgPT4gbS5pZCA9PT0gbWlsbElkKTtcbiAgICBpZiAoIW1pbGwgfHwgIW1pbGwuYnVpbHQgfHwgbWlsbC5ndWlsZFRyYWluZWQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS5jYXBpdGFsIDwgR1VJTERfVFJBSU5fQ09TVCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zdGF0ZS5jYXBpdGFsIC09IEdVSUxEX1RSQUlOX0NPU1Q7XG4gICAgbWlsbC5ndWlsZFRyYWluZWQgPSB0cnVlO1xuICAgIHRoaXMuc3RhdGUuZG9tZXN0aWNCb2x0c1Blck1vbnRoID0gdGhpcy5nZXRUb3RhbERvbWVzdGljQm9sdHMoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd1cGdyYWRlJyk7XG4gICAgdGhpcy5lbWl0KCdmbG9hdGluZ1BvcCcsIHtcbiAgICAgIG54OiBtaWxsLm54LFxuICAgICAgbnk6IG1pbGwubnkgLSAwLjA0NSxcbiAgICAgIHRleHQ6IGAwJSBFcnJvcnMgKEd1aWxkKSFgLFxuICAgICAgY29sb3I6ICcjOWM2NjE1JyxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGZvcnRpZnlIYXJib3JzKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuc3RhdGUuY29hc3RhbERlZmVuc2UgPj0gMTAwIHx8IHRoaXMuc3RhdGUuY2FwaXRhbCA8IEZPUlRJRllfQ09TVCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zdGF0ZS5jYXBpdGFsIC09IEZPUlRJRllfQ09TVDtcbiAgICB0aGlzLnN0YXRlLmNvYXN0YWxEZWZlbnNlID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLmNvYXN0YWxEZWZlbnNlICsgRk9SVElGWV9HQUlOKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgdGhpcy5lbWl0KCdmbG9hdGluZ1BvcCcsIHtcbiAgICAgIG54OiAwLjU2NSxcbiAgICAgIG55OiAwLjQ5LFxuICAgICAgdGV4dDogYERlZmVuc2UgJHt0aGlzLnN0YXRlLmNvYXN0YWxEZWZlbnNlfSVgLFxuICAgICAgY29sb3I6ICcjMTYzMjRmJyxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJlc29sdmVEaXNwYXRjaChjaG9pY2U6ICdwcmltYXJ5JyB8ICdzZWNvbmRhcnknKTogdm9pZCB7XG4gICAgY29uc3QgZGlzcGF0Y2ggPSB0aGlzLnN0YXRlLmFjdGl2ZURpc3BhdGNoO1xuICAgIGlmICghZGlzcGF0Y2gpIHJldHVybjtcblxuICAgIGlmIChkaXNwYXRjaC5raW5kID09PSAnc2Fib3RhZ2UnICYmIGNob2ljZSA9PT0gJ3ByaW1hcnknKSB7XG4gICAgICBjb25zdCBjb3N0ID0gZGlzcGF0Y2gucHJpbWFyeUNvc3QgPz8gMTUwO1xuICAgICAgaWYgKHRoaXMuc3RhdGUuY2FwaXRhbCA+PSBjb3N0KSB7XG4gICAgICAgIHRoaXMuc3RhdGUuY2FwaXRhbCAtPSBjb3N0O1xuICAgICAgICB0aGlzLnN0YXRlLnNhYm90YWdlTW9udGhzTGVmdCA9IDA7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VwZ3JhZGUnKTtcbiAgICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1BvcCcsIHtcbiAgICAgICAgICBueDogMC41MSxcbiAgICAgICAgICBueTogMC41MixcbiAgICAgICAgICB0ZXh0OiBgU211Z2dsZXJzIENsZWFyZWQhYCxcbiAgICAgICAgICBjb2xvcjogJyMyYTZmNGUnLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGRpc3BhdGNoLmtpbmQgPT09ICdkcm91Z2h0JyAmJiBjaG9pY2UgPT09ICdwcmltYXJ5Jykge1xuICAgICAgY29uc3QgY29zdCA9IGRpc3BhdGNoLnByaW1hcnlDb3N0ID8/IDIwMDtcbiAgICAgIGlmICh0aGlzLnN0YXRlLmNhcGl0YWwgPj0gY29zdCkge1xuICAgICAgICB0aGlzLnN0YXRlLmNhcGl0YWwgLT0gY29zdDtcbiAgICAgICAgdGhpcy5zdGF0ZS5kcm91Z2h0TWl0aWdhdGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnd2hlZWwnKTtcbiAgICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1BvcCcsIHtcbiAgICAgICAgICBueDogMC40NyxcbiAgICAgICAgICBueTogMC41MyxcbiAgICAgICAgICB0ZXh0OiBgTWlsbCBQb25kcyBPcGVuZWQhYCxcbiAgICAgICAgICBjb2xvcjogJyMxZjRlNzknLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLmFjdGl2ZURpc3BhdGNoID0gbnVsbDtcbiAgICB0aGlzLnN0YXRlLmRvbWVzdGljQm9sdHNQZXJNb250aCA9IHRoaXMuZ2V0VG90YWxEb21lc3RpY0JvbHRzKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIC8qKiBBZHZhbmNlIHNpbXVsYXRpb24gYnkgcmVhbCBzZWNvbmRzIChjYWxsZWQgYnkgUGhhc2VyIHVwZGF0ZSAmIHdpbmRvdy5nYW1lLnNpbSkgKi9cbiAgcHVibGljIHN0ZXAoZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBhdXNlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGNsYW1wZWREdCA9IE1hdGgubWluKE1hdGgubWF4KGR0U2Vjb25kcywgMCksIDUpO1xuICAgIHRoaXMubW9udGhBY2N1bXVsYXRvciArPSBjbGFtcGVkRHQgKiB0aGlzLnN0YXRlLnNwZWVkO1xuXG4gICAgd2hpbGUgKHRoaXMubW9udGhBY2N1bXVsYXRvciA+PSBNT05USF9EVVJBVElPTl9TRUMgJiYgdGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5tb250aEFjY3VtdWxhdG9yIC09IE1PTlRIX0RVUkFUSU9OX1NFQztcbiAgICAgIHRoaXMuYWR2YW5jZU9uZU1vbnRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlT25lTW9udGgoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgcy5tb250aEluZGV4ICs9IDE7XG4gICAgcy55ZWFyID0gMTgwNyArIE1hdGguZmxvb3Iocy5tb250aEluZGV4IC8gMTIpO1xuICAgIHMubW9udGggPSBzLm1vbnRoSW5kZXggJSAxMjtcblxuICAgIGNvbnN0IHByZXZQaGFzZSA9IHMucGhhc2U7XG4gICAgcy5waGFzZSA9IGdldFBoYXNlRm9yTW9udGgocy5tb250aEluZGV4KTtcbiAgICBjb25zdCBwaGFzZU1ldGEgPSBQSEFTRV9DT05GSUdbcy5waGFzZV07XG5cbiAgICAvLyBEZWNyZW1lbnQgYWN0aXZlIGhhemFyZCB0aW1lcnNcbiAgICBpZiAocy5kcm91Z2h0TW9udGhzTGVmdCA+IDApIHtcbiAgICAgIHMuZHJvdWdodE1vbnRoc0xlZnQgLT0gMTtcbiAgICAgIGlmIChzLmRyb3VnaHRNb250aHNMZWZ0ID09PSAwKSBzLmRyb3VnaHRNaXRpZ2F0ZWQgPSBmYWxzZTtcbiAgICB9XG4gICAgaWYgKHMuc2Fib3RhZ2VNb250aHNMZWZ0ID4gMCkge1xuICAgICAgcy5zYWJvdGFnZU1vbnRoc0xlZnQgLT0gMTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBoaXN0b3JpY2FsIG1pbGVzdG9uZXNcbiAgICBpZiAoSElTVE9SSUNBTF9NSUxFU1RPTkVTW3MubW9udGhJbmRleF0pIHtcbiAgICAgIGNvbnN0IG0gPSBISVNUT1JJQ0FMX01JTEVTVE9ORVNbcy5tb250aEluZGV4XTtcbiAgICAgIHMuYWN0aXZlRGlzcGF0Y2ggPSB7XG4gICAgICAgIGlkOiBgbWlsZXN0b25lXyR7cy5tb250aEluZGV4fWAsXG4gICAgICAgIHRhZzogbS50YWcsXG4gICAgICAgIHRpdGxlOiBtLnRpdGxlLFxuICAgICAgICBib2R5OiBtLmJvZHksXG4gICAgICAgIGtpbmQ6ICdoaXN0b3JpY2FsJyxcbiAgICAgICAgcHJpbWFyeUxhYmVsOiAnQWNrbm93bGVkZ2UnLFxuICAgICAgfTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlbGwnKTtcbiAgICB9IGVsc2UgaWYgKHByZXZQaGFzZSAhPT0gcy5waGFzZSkge1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuICAgIH1cblxuICAgIC8vIENoZWNrIGR5bmFtaWMgaGF6YXJkcyAob25seSB3aGVuIHBsYXllciBoYXMgYXQgbGVhc3QgMSBidWlsdCBtaWxsKVxuICAgIGNvbnN0IGJ1aWx0TWlsbENvdW50ID0gcy5taWxscy5maWx0ZXIoKG0pID0+IG0uYnVpbHQpLmxlbmd0aDtcbiAgICBpZiAoU0FCT1RBR0VfTU9OVEhTLmhhcyhzLm1vbnRoSW5kZXgpICYmIGJ1aWx0TWlsbENvdW50ID4gMCkge1xuICAgICAgaWYgKHMuY29hc3RhbERlZmVuc2UgPj0gNTApIHtcbiAgICAgICAgcy5jYXBpdGFsICs9IDEyMDtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAndXBncmFkZScpO1xuICAgICAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nUG9wJywge1xuICAgICAgICAgIG54OiAwLjU2LFxuICAgICAgICAgIG55OiAwLjQ4LFxuICAgICAgICAgIHRleHQ6IGBQYXRyb2xzIEJsb2NrZWQgU211Z2dsZXJzICskMTIwYCxcbiAgICAgICAgICBjb2xvcjogJyMyYTZmNGUnLFxuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHMuc2Fib3RhZ2VNb250aHNMZWZ0ID0gMjtcbiAgICAgICAgcy5hY3RpdmVEaXNwYXRjaCA9IHtcbiAgICAgICAgICBpZDogYHNhYm90YWdlXyR7cy5tb250aEluZGV4fWAsXG4gICAgICAgICAgdGFnOiAnSEFaQVJEIFx1MjAyMiBTTVVHR0xFUiBTQUJPVEFHRScsXG4gICAgICAgICAgdGl0bGU6ICdDYXJnbyBTYWJvdGFnZSBEaXNydXB0cyBNaWxscyEnLFxuICAgICAgICAgIGJvZHk6ICdTbXVnZ2xlcnMgcmFpZGVkIHJhdyBjb3R0b24gYmFyZ2VzIGFsb25nIHRoZSBjb2FzdCEgTWlsbCBvdXRwdXQgZHJvcHMgNDAlIGZvciAyIG1vbnRocyB1bmxlc3MgeW91IGRpc3BhdGNoIGVtZXJnZW5jeSByaXZlciBwYXRyb2xzIChvciByYWlzZSBDb2FzdGFsIERlZmVuc2UgdG8gNTAlKykuJyxcbiAgICAgICAgICBraW5kOiAnc2Fib3RhZ2UnLFxuICAgICAgICAgIHByaW1hcnlMYWJlbDogJ0Rpc3BhdGNoIFBhdHJvbHMnLFxuICAgICAgICAgIHByaW1hcnlDb3N0OiAxNTAsXG4gICAgICAgICAgc2Vjb25kYXJ5TGFiZWw6ICdFbmR1cmUgRGlzcnVwdGlvbicsXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NhYm90YWdlJyk7XG4gICAgICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdQb3AnLCB7XG4gICAgICAgICAgbng6IDAuNTEsXG4gICAgICAgICAgbnk6IDAuNTUsXG4gICAgICAgICAgdGV4dDogYFNBQk9UQUdFISAtNDAlIE91dHB1dGAsXG4gICAgICAgICAgY29sb3I6ICcjOWUyYTJiJyxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChEUk9VR0hUX01PTlRIUy5oYXMocy5tb250aEluZGV4KSAmJiBidWlsdE1pbGxDb3VudCA+IDApIHtcbiAgICAgIHMuZHJvdWdodE1vbnRoc0xlZnQgPSAyO1xuICAgICAgcy5kcm91Z2h0TWl0aWdhdGVkID0gZmFsc2U7XG4gICAgICBzLmFjdGl2ZURpc3BhdGNoID0ge1xuICAgICAgICBpZDogYGRyb3VnaHRfJHtzLm1vbnRoSW5kZXh9YCxcbiAgICAgICAgdGFnOiAnSEFaQVJEIFx1MjAyMiBTVU1NRVIgRFJPVUdIVCcsXG4gICAgICAgIHRpdGxlOiAnTmV3IEVuZ2xhbmQgUml2ZXIgRHJvdWdodCEnLFxuICAgICAgICBib2R5OiAnTG93IHN1bW1lciByYWluZmFsbCBoYXMgc2xvd2VkIHJpdmVyIGN1cnJlbnRzLCBoYWx0aW5nIHdhdGVyIHdoZWVscyBmb3IgMiBtb250aHMuIE9wZW4gZW1lcmdlbmN5IG1pbGwtcG9uZCBzbHVpY2VzICgkMjAwKSB0byBtYWludGFpbiA1MCUgcHJvZHVjdGlvbiwgb3IgcmVseSBvbiByZXNlcnZlcy4nLFxuICAgICAgICBraW5kOiAnZHJvdWdodCcsXG4gICAgICAgIHByaW1hcnlMYWJlbDogJ09wZW4gTWlsbCBQb25kcycsXG4gICAgICAgIHByaW1hcnlDb3N0OiAyMDAsXG4gICAgICAgIHNlY29uZGFyeUxhYmVsOiAnSG9sZCBSZXNlcnZlcycsXG4gICAgICB9O1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZHJvdWdodCcpO1xuICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1BvcCcsIHtcbiAgICAgICAgbng6IDAuNDUsXG4gICAgICAgIG55OiAwLjU0LFxuICAgICAgICB0ZXh0OiBgUklWRVIgRFJPVUdIVCEgV2hlZWxzIEhhbHRlZGAsXG4gICAgICAgIGNvbG9yOiAnIzljNjYxNScsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyAxLiBBdGxhbnRpYyBTaGlwcGluZyBDYWxjdWxhdGlvblxuICAgIGxldCBzaGlwcGluZ0luY29tZSA9IDA7XG4gICAgbGV0IHNoaXBwaW5nTG9zcyA9IDA7XG4gICAgaWYgKHMubWVyY2hhbnRQb2xpY3kgPT09ICdydW4nKSB7XG4gICAgICBzaGlwcGluZ0luY29tZSA9IHBoYXNlTWV0YS5zaGlwcGluZ0Jhc2VQcm9maXQ7XG4gICAgICAvLyBDb2FzdGFsIGRlZmVuc2UgcmVkdWNlcyBzZWl6dXJlIGNoYW5jZSBzbGlnaHRseVxuICAgICAgY29uc3QgZGVmZW5zZVJlZHVjdGlvbiA9IChzLmNvYXN0YWxEZWZlbnNlIC8gMTAwKSAqIDAuMzU7XG4gICAgICBjb25zdCBlZmZlY3RpdmVTZWl6dXJlQ2hhbmNlID0gTWF0aC5tYXgoMC4wOCwgcGhhc2VNZXRhLnNlaXp1cmVDaGFuY2UgLSBkZWZlbnNlUmVkdWN0aW9uKTtcbiAgICAgIGlmICh0aGlzLm5leHRSYW5kKCkgPCBlZmZlY3RpdmVTZWl6dXJlQ2hhbmNlKSB7XG4gICAgICAgIHNoaXBwaW5nTG9zcyA9IE1hdGgucm91bmQocGhhc2VNZXRhLnNlaXp1cmVMb3NzICogKDEgLSBkZWZlbnNlUmVkdWN0aW9uICogMC41KSk7XG4gICAgICAgIHMudG90YWxTaGlwcGluZ0xvc3NlcyArPSBzaGlwcGluZ0xvc3M7XG4gICAgICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdQb3AnLCB7XG4gICAgICAgICAgbng6IDAuNjQsXG4gICAgICAgICAgbnk6IDAuNTIsXG4gICAgICAgICAgdGV4dDogYFNoaXAgU2VpemVkIC0kJHtzaGlwcGluZ0xvc3N9YCxcbiAgICAgICAgICBjb2xvcjogJyM5ZTJhMmInLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgLy8gSG9sZGluZyBzaGlwcyBpbiBwb3J0IGF2b2lkcyBzZWl6dXJlIGxvc3NlcywgdGlueSBjb2FzdGFsIGNhYm90YWdlIHVwa2VlcFxuICAgICAgc2hpcHBpbmdJbmNvbWUgPSAyNTtcbiAgICAgIHNoaXBwaW5nTG9zcyA9IDA7XG4gICAgfVxuXG4gICAgLy8gMi4gRG9tZXN0aWMgTWFudWZhY3R1cmluZyBPdXRwdXQgQ2FsY3VsYXRpb25cbiAgICBjb25zdCBib2x0cyA9IHRoaXMuZ2V0VG90YWxEb21lc3RpY0JvbHRzKCk7XG4gICAgLy8gRHVyaW5nIFdhciBvZiAxODEyIGJsb2NrYWRlLCBpbXBvcnRlZCBCcml0aXNoIGNsb3RoIHZhbmlzaGVzIC0+IGRvbWVzdGljIGNsb3RoIHByaWNlIHN1cmdlcyArMjUlIVxuICAgIGNvbnN0IHdhcnRpbWVQcmljZUJvbnVzID0gcy5waGFzZSA9PT0gJ1dBUl8xODEyX0JMT0NLQURFJyA/IDEuMjUgOiAxLjA7XG4gICAgY29uc3QgaW5kdXN0cnlJbmNvbWUgPSBNYXRoLnJvdW5kKGJvbHRzICogQk9MVF9QUklDRSAqIHdhcnRpbWVQcmljZUJvbnVzKTtcblxuICAgIC8vIDMuIFBvcnQgT3ZlcmhlYWQgJiBEZWZlbnNlIFVwa2VlcFxuICAgIGNvbnN0IHVwa2VlcCA9IDExNSArIGJ1aWx0TWlsbENvdW50ICogMjIgKyBNYXRoLnJvdW5kKHMuY29hc3RhbERlZmVuc2UgKiAwLjQ1KTtcbiAgICBjb25zdCBuZXQgPSBzaGlwcGluZ0luY29tZSAtIHNoaXBwaW5nTG9zcyArIGluZHVzdHJ5SW5jb21lIC0gdXBrZWVwO1xuXG4gICAgcy5jYXBpdGFsID0gTWF0aC5yb3VuZChzLmNhcGl0YWwgKyBuZXQpO1xuICAgIHMubW9udGhseU5ldCA9IG5ldDtcbiAgICBzLmxhc3RTaGlwcGluZ0luY29tZSA9IHNoaXBwaW5nSW5jb21lO1xuICAgIHMubGFzdFNoaXBwaW5nTG9zcyA9IHNoaXBwaW5nTG9zcztcbiAgICBzLmxhc3RJbmR1c3RyeUluY29tZSA9IGluZHVzdHJ5SW5jb21lO1xuICAgIHMuZG9tZXN0aWNCb2x0c1Blck1vbnRoID0gYm9sdHM7XG5cbiAgICAvLyBFbWl0IGZsb2F0aW5nIHJldmVudWUgcG9wIG92ZXIgYWN0aXZlIG1pbGwgaWYgcHJvZHVjaW5nIHdlbGxcbiAgICBpZiAoaW5kdXN0cnlJbmNvbWUgPj0gMjAwICYmIHMubW9udGhJbmRleCAlIDIgPT09IDApIHtcbiAgICAgIGNvbnN0IGJ1aWx0TWlsbHMgPSBzLm1pbGxzLmZpbHRlcigobSkgPT4gbS5idWlsdCk7XG4gICAgICBjb25zdCB0YXJnZXQgPSBidWlsdE1pbGxzW3MubW9udGhJbmRleCAlIGJ1aWx0TWlsbHMubGVuZ3RoXTtcbiAgICAgIGlmICh0YXJnZXQpIHtcbiAgICAgICAgdGhpcy5lbWl0KCdmbG9hdGluZ1BvcCcsIHtcbiAgICAgICAgICBueDogdGFyZ2V0Lm54LFxuICAgICAgICAgIG55OiB0YXJnZXQubnkgLSAwLjAzLFxuICAgICAgICAgIHRleHQ6IGArJCR7aW5kdXN0cnlJbmNvbWV9IGNsb3RoYCxcbiAgICAgICAgICBjb2xvcjogJyMyYTZmNGUnLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgRW1iYXJnbyB2cy4gV2FyIGNvbXBhcmlzb24gc3RhdHNcbiAgICBpZiAocy5waGFzZSA9PT0gJ0VNQkFSR09fMTgwNycpIHtcbiAgICAgIHMuZW1iYXJnb1N0YXRzLm1vbnRoc0VsYXBzZWQgKz0gMTtcbiAgICAgIHMuZW1iYXJnb1N0YXRzLnNoaXBwaW5nTG9zc2VzICs9IHNoaXBwaW5nTG9zcztcbiAgICAgIHMuZW1iYXJnb1N0YXRzLnNoaXBwaW5nSW5jb21lICs9IHNoaXBwaW5nSW5jb21lO1xuICAgICAgcy5lbWJhcmdvU3RhdHMucGVha01pbGxCb2x0cyA9IE1hdGgubWF4KHMuZW1iYXJnb1N0YXRzLnBlYWtNaWxsQm9sdHMsIGJvbHRzKTtcbiAgICB9IGVsc2UgaWYgKHMucGhhc2UgPT09ICdXQVJfMTgxMl9CTE9DS0FERScpIHtcbiAgICAgIHMud2FyU3RhdHMubW9udGhzRWxhcHNlZCArPSAxO1xuICAgICAgcy53YXJTdGF0cy5zaGlwcGluZ0xvc3NlcyArPSBzaGlwcGluZ0xvc3M7XG4gICAgICBzLndhclN0YXRzLnNoaXBwaW5nSW5jb21lICs9IHNoaXBwaW5nSW5jb21lO1xuICAgICAgcy53YXJTdGF0cy5wZWFrTWlsbEJvbHRzID0gTWF0aC5tYXgocy53YXJTdGF0cy5wZWFrTWlsbEJvbHRzLCBib2x0cyk7XG4gICAgfVxuXG4gICAgLy8gUmVjb3JkIGhpc3RvcnkgcG9pbnQgZXZlcnkgMiBtb250aHMgKG9yIGZpbmFsIG1vbnRoKVxuICAgIGlmIChzLm1vbnRoSW5kZXggJSAyID09PSAwIHx8IHMubW9udGhJbmRleCA+PSBUT1RBTF9NT05USFMpIHtcbiAgICAgIHMuaGlzdG9yeS5wdXNoKHtcbiAgICAgICAgbW9udGhJbmRleDogcy5tb250aEluZGV4LFxuICAgICAgICB5ZWFyOiBzLnllYXIsXG4gICAgICAgIG1vbnRoOiBzLm1vbnRoLFxuICAgICAgICBwaGFzZTogcy5waGFzZSxcbiAgICAgICAgc2hpcHBpbmdJbmNvbWU6IE1hdGgubWF4KDAsIHNoaXBwaW5nSW5jb21lIC0gc2hpcHBpbmdMb3NzKSxcbiAgICAgICAgaW5kdXN0cnlJbmNvbWUsXG4gICAgICAgIGNhcGl0YWw6IHMuY2FwaXRhbCxcbiAgICAgICAgaW5kdXN0cnlCb2x0czogYm9sdHMsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgc2NvcmVcbiAgICBzLnNjb3JlID0gTWF0aC5tYXgoXG4gICAgICAwLFxuICAgICAgTWF0aC5yb3VuZChzLmNhcGl0YWwgKiAwLjUgKyBib2x0cyAqIDQgKyBzLmNvYXN0YWxEZWZlbnNlICogMTIgKyBidWlsdE1pbGxDb3VudCAqIDI1MCAtIHMudG90YWxTaGlwcGluZ0xvc3NlcyAqIDAuMjUpXG4gICAgKTtcblxuICAgIC8vIENoZWNrIFZpY3RvcnkgLyBCYW5rcnVwdGN5IERlZmVhdFxuICAgIGlmIChzLmNhcGl0YWwgPD0gQkFOS1JVUFRDWV9USFJFU0hPTEQpIHtcbiAgICAgIHMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHMub3V0Y29tZSA9ICdkZWZlYXRfYmFua3J1cHQnO1xuICAgICAgcy5hY3RpdmVEaXNwYXRjaCA9IG51bGw7XG4gICAgICB0aGlzLmZpbmFsaXplU2NvcmUoKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NhYm90YWdlJyk7XG4gICAgICB0aGlzLmVtaXQoJ2dhbWVPdmVyJywgcyk7XG4gICAgfSBlbHNlIGlmIChzLm1vbnRoSW5kZXggPj0gVE9UQUxfTU9OVEhTKSB7XG4gICAgICBzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICBzLmFjdGl2ZURpc3BhdGNoID0gbnVsbDtcbiAgICAgIHMub3V0Y29tZSA9IGJ1aWx0TWlsbENvdW50ID49IDIgfHwgYm9sdHMgPj0gMzAwID8gJ3ZpY3RvcnlfaW5kdXN0cmlhbCcgOiAndmljdG9yeV9zdXJ2aXZlZCc7XG4gICAgICB0aGlzLmZpbmFsaXplU2NvcmUoKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VwZ3JhZGUnKTtcbiAgICAgIHRoaXMuZW1pdCgnZ2FtZU92ZXInLCBzKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ21vbnRoVGljaycsIHMpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgcyk7XG4gIH1cblxuICBwcml2YXRlIGZpbmFsaXplU2NvcmUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NvcmUgPiB0aGlzLnN0YXRlLmJlc3RTY29yZSkge1xuICAgICAgdGhpcy5zdGF0ZS5iZXN0U2NvcmUgPSB0aGlzLnN0YXRlLnNjb3JlO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7XG4gIEZPUlRJRllfQ09TVCxcbiAgR1VJTERfVFJBSU5fQ09TVCxcbiAgTU9OVEhfTkFNRVMsXG4gIFBIQVNFX0NPTkZJRyxcbiAgV0hFRUxfVVBHUkFERV9DT1NUUyxcbn0gZnJvbSAnLi4vZGF0YS9oaXN0b3JpY2FsRGF0YSc7XG5pbXBvcnQgdHlwZSB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4uL2F1ZGlvL1NvdW5kTWFuYWdlcic7XG5pbXBvcnQgdHlwZSB7IFNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW0vU2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IFNpbVN0YXRlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgTGVkZ2VyVUkge1xuICBwcml2YXRlIHNpbTogU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBzb3VuZDogU291bmRNYW5hZ2VyO1xuICBwcml2YXRlIGFjdGl2ZVRhYjogJ2NhcGl0YWwnIHwgJ2NvbXBhcmUnID0gJ2NhcGl0YWwnO1xuXG4gIC8vIERPTSBlbGVtZW50c1xuICBwcml2YXRlIHRvcEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtYmFyJykhO1xuICBwcml2YXRlIGxlZGdlclBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci1wYW5lbCcpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBzdW1tYXJ5T3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LW92ZXJsYXknKSE7XG4gIHByaXZhdGUgZXZlbnRCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtYmFubmVyJykhO1xuICBwcml2YXRlIG1hcEFsZXJ0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYXAtYWxlcnRzJykhO1xuXG4gIHByaXZhdGUgaHVkRGF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGF0ZScpITtcbiAgcHJpdmF0ZSBodWRQaGFzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcGhhc2UnKSE7XG4gIHByaXZhdGUgaHVkQ2FwaXRhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY2FwaXRhbCcpITtcbiAgcHJpdmF0ZSBodWROZXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW5ldCcpITtcbiAgcHJpdmF0ZSBodWRJbmR1c3RyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtaW5kdXN0cnknKSE7XG4gIHByaXZhdGUgaHVkRGVmZW5zZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZGVmZW5zZScpITtcbiAgcHJpdmF0ZSBodWRMb3NzZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWxvc3NlcycpITtcblxuICBwcml2YXRlIGJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blNwZWVkMSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQtMScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blNwZWVkMiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQtMicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blNwZWVkMyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQtMycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHRhYkNhcGl0YWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGFiLWNhcGl0YWwnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSB0YWJDb21wYXJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhYi1jb21wYXJlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcGFuZWxDYXBpdGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BhbmVsLWNhcGl0YWwnKSE7XG4gIHByaXZhdGUgcGFuZWxDb21wYXJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BhbmVsLWNvbXBhcmUnKSE7XG5cbiAgcHJpdmF0ZSBidG5Qb2xpY3lIb2xkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wb2xpY3ktaG9sZCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blBvbGljeVJ1biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcG9saWN5LXJ1bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJsb2NrYWRlTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmxvY2thZGUtaW50ZW5zaXR5LWxhYmVsJykhO1xuICBwcml2YXRlIGRlZmVuc2VTdGF0dXNUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlZmVuc2Utc3RhdHVzLXRleHQnKSE7XG4gIHByaXZhdGUgZGVmZW5zZU1ldGVyRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWZlbnNlLW1ldGVyLWZpbGwnKSE7XG4gIHByaXZhdGUgYnRuRm9ydGlmeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZm9ydGlmeScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIG1pbGxzQnVpbHRDb3VudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtaWxscy1idWlsdC1jb3VudCcpITtcbiAgcHJpdmF0ZSBtaWxsc0xpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWlsbHMtbGlzdCcpITtcblxuICBwcml2YXRlIGVjb25vbXlDaGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlY29ub215LWNoYXJ0JykhO1xuICBwcml2YXRlIGNtcEVtYkxvc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY21wLWVtYi1sb3NzJykhO1xuICBwcml2YXRlIGNtcEVtYlNoaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY21wLWVtYi1zaGlwJykhO1xuICBwcml2YXRlIGNtcEVtYk1pbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY21wLWVtYi1taWxsJykhO1xuICBwcml2YXRlIGNtcFdhckxvc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY21wLXdhci1sb3NzJykhO1xuICBwcml2YXRlIGNtcFdhclNoaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY21wLXdhci1zaGlwJykhO1xuICBwcml2YXRlIGNtcFdhck1pbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY21wLXdhci1taWxsJykhO1xuICBwcml2YXRlIGhpc3RvcmljYWxOb3RlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpc3RvcmljYWwtbm90ZScpITtcblxuICBwcml2YXRlIGV2ZW50VGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LXRhZycpITtcbiAgcHJpdmF0ZSBldmVudFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LXRpdGxlJykhO1xuICBwcml2YXRlIGV2ZW50Qm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1ib2R5JykhO1xuICBwcml2YXRlIGV2ZW50QWN0aW9ucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1hY3Rpb25zJykhO1xuXG4gIHByaXZhdGUgYnRuU3RhcnRHYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmVzdGFydEdhbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgbGFzdERpc3BhdGNoSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG9uTGF5b3V0Q2hhbmdlPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcihzaW06IFNpbXVsYXRpb24sIHNvdW5kOiBTb3VuZE1hbmFnZXIsIG9uTGF5b3V0Q2hhbmdlPzogKCkgPT4gdm9pZCkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuc291bmQgPSBzb3VuZDtcbiAgICB0aGlzLm9uTGF5b3V0Q2hhbmdlID0gb25MYXlvdXRDaGFuZ2U7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgKHN0YXRlKSA9PiB0aGlzLnJlbmRlcihzdGF0ZSkpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydEhhbmRsZXIgPSAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICAgIHRoaXMub25MYXlvdXRDaGFuZ2U/LigpO1xuICAgIH07XG4gICAgdGhpcy5idG5TdGFydEdhbWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBzdGFydEhhbmRsZXIpO1xuICAgIHRoaXMuYnRuUmVzdGFydEdhbWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBzdGFydEhhbmRsZXIpO1xuXG4gICAgdGhpcy5idG5QYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVBhdXNlKCk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5TcGVlZDEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRTcGVlZCgxKSk7XG4gICAgdGhpcy5idG5TcGVlZDIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRTcGVlZCgyKSk7XG4gICAgdGhpcy5idG5TcGVlZDMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZXRTcGVlZCgzKSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTVVURScgOiAnU0ZYJztcbiAgICAgIHRoaXMuYnRuTXV0ZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBtdXRlZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnRhYkNhcGl0YWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNldFRhYignY2FwaXRhbCcpKTtcbiAgICB0aGlzLnRhYkNvbXBhcmUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNldFRhYignY29tcGFyZScpKTtcblxuICAgIHRoaXMuYnRuUG9saWN5SG9sZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNldE1lcmNoYW50UG9saWN5KCdob2xkJykpO1xuICAgIHRoaXMuYnRuUG9saWN5UnVuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2V0TWVyY2hhbnRQb2xpY3koJ3J1bicpKTtcbiAgICB0aGlzLmJ0bkZvcnRpZnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5mb3J0aWZ5SGFyYm9ycygpKTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0cyAoU3BhY2UgPSBQYXVzZSwgMS8yLzMgPSBTcGVlZClcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc3RhdGUuc2NyZWVuID09PSAndGl0bGUnICYmIChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnRW50ZXInKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHN0YXJ0SGFuZGxlcigpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zaW0uc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmIChlLmNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzEnKSB7XG4gICAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDEpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzInKSB7XG4gICAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDIpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzMnKSB7XG4gICAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDMpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXRUYWIodGFiOiAnY2FwaXRhbCcgfCAnY29tcGFyZScpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVRhYiA9IHRhYjtcbiAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgdGhpcy50YWJDYXBpdGFsLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRhYiA9PT0gJ2NhcGl0YWwnKTtcbiAgICB0aGlzLnRhYkNvbXBhcmUuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgdGFiID09PSAnY29tcGFyZScpO1xuICAgIHRoaXMucGFuZWxDYXBpdGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHRhYiAhPT0gJ2NhcGl0YWwnKTtcbiAgICB0aGlzLnBhbmVsQ29tcGFyZS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCB0YWIgIT09ICdjb21wYXJlJyk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcihzOiBTaW1TdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGlzVGl0bGUgPSBzLnNjcmVlbiA9PT0gJ3RpdGxlJztcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIGNvbnN0IGlzR2FtZU92ZXIgPSBzLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcblxuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1RpdGxlKTtcbiAgICB0aGlzLnRvcEJhci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGF5aW5nKTtcbiAgICB0aGlzLmxlZGdlclBhbmVsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuc3VtbWFyeU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzR2FtZU92ZXIpO1xuXG4gICAgaWYgKGlzR2FtZU92ZXIpIHtcbiAgICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLm1hcEFsZXJ0cy5pbm5lckhUTUwgPSAnJztcbiAgICAgIHRoaXMucmVuZGVyU3VtbWFyeShzKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoIWlzUGxheWluZykgcmV0dXJuO1xuXG4gICAgY29uc3QgcGhhc2VNZXRhID0gUEhBU0VfQ09ORklHW3MucGhhc2VdO1xuXG4gICAgLy8gVG9wIEhVRCBCYXJcbiAgICB0aGlzLmh1ZERhdGUudGV4dENvbnRlbnQgPSBgJHtNT05USF9OQU1FU1tzLm1vbnRoXX0gJHtzLnllYXJ9YDtcbiAgICB0aGlzLmh1ZFBoYXNlLnRleHRDb250ZW50ID0gcGhhc2VNZXRhLmxhYmVsO1xuICAgIHRoaXMuaHVkUGhhc2UuY2xhc3NOYW1lID0gYHBoYXNlLWJhZGdlICR7cGhhc2VNZXRhLmJhZGdlQ2xhc3N9YDtcblxuICAgIHRoaXMuaHVkQ2FwaXRhbC50ZXh0Q29udGVudCA9IGAkJHtzLmNhcGl0YWwudG9Mb2NhbGVTdHJpbmcoKX1gO1xuICAgIHRoaXMuaHVkQ2FwaXRhbC5jbGFzc05hbWUgPSBgbWV0cmljLXZhbCAke3MuY2FwaXRhbCA8IDAgPyAnbmVnJyA6ICdnb2xkJ31gO1xuXG4gICAgY29uc3QgbmV0UHJlZml4ID0gcy5tb250aGx5TmV0ID49IDAgPyAnKycgOiAnLSc7XG4gICAgdGhpcy5odWROZXQudGV4dENvbnRlbnQgPSBgJHtuZXRQcmVmaXh9JCR7TWF0aC5hYnMocy5tb250aGx5TmV0KS50b0xvY2FsZVN0cmluZygpfWA7XG4gICAgdGhpcy5odWROZXQuY2xhc3NOYW1lID0gYG1ldHJpYy12YWwgJHtzLm1vbnRobHlOZXQgPj0gMCA/ICdwb3MnIDogJ25lZyd9YDtcblxuICAgIHRoaXMuaHVkSW5kdXN0cnkudGV4dENvbnRlbnQgPSBgJHtzLmRvbWVzdGljQm9sdHNQZXJNb250aH0gYi9tYDtcbiAgICB0aGlzLmh1ZERlZmVuc2UudGV4dENvbnRlbnQgPSBgJHtzLmNvYXN0YWxEZWZlbnNlfSVgO1xuICAgIHRoaXMuaHVkTG9zc2VzLnRleHRDb250ZW50ID0gYCQke3MudG90YWxTaGlwcGluZ0xvc3Nlcy50b0xvY2FsZVN0cmluZygpfWA7XG5cbiAgICAvLyBTcGVlZCAmIFBhdXNlIGJ1dHRvbnNcbiAgICB0aGlzLmJ0blBhdXNlLnRleHRDb250ZW50ID0gcy5wYXVzZWQgPyAnXHUyNUI2JyA6ICdJSSc7XG4gICAgdGhpcy5idG5QYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzLnBhdXNlZCk7XG4gICAgdGhpcy5idG5TcGVlZDEuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgIXMucGF1c2VkICYmIHMuc3BlZWQgPT09IDEpO1xuICAgIHRoaXMuYnRuU3BlZWQyLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsICFzLnBhdXNlZCAmJiBzLnNwZWVkID09PSAyKTtcbiAgICB0aGlzLmJ0blNwZWVkMy5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCAhcy5wYXVzZWQgJiYgcy5zcGVlZCA9PT0gMyk7XG5cbiAgICAvLyBNZXJjaGFudCBQb2xpY3kgJiBCbG9ja2FkZSBTdGF0dXNcbiAgICB0aGlzLmJsb2NrYWRlTGFiZWwudGV4dENvbnRlbnQgPSBwaGFzZU1ldGEuYmxvY2thZGVMYWJlbDtcbiAgICB0aGlzLmJ0blBvbGljeUhvbGQuY2xhc3NOYW1lID0gYHBvbGljeS1idG4gJHtzLm1lcmNoYW50UG9saWN5ID09PSAnaG9sZCcgPyAnYWN0aXZlLXNhZmUnIDogJyd9YDtcbiAgICB0aGlzLmJ0blBvbGljeVJ1bi5jbGFzc05hbWUgPSBgcG9saWN5LWJ0biAke3MubWVyY2hhbnRQb2xpY3kgPT09ICdydW4nID8gJ2FjdGl2ZS1yaXNrJyA6ICcnfWA7XG5cbiAgICAvLyBDb2FzdGFsIERlZmVuc2UgTWV0ZXJcbiAgICB0aGlzLmRlZmVuc2VTdGF0dXNUZXh0LnRleHRDb250ZW50ID1cbiAgICAgIHMuY29hc3RhbERlZmVuc2UgPj0gNTAgPyBgJHtzLmNvYXN0YWxEZWZlbnNlfSUgKEJsb2NrcyBTbXVnZ2xlcnMpYCA6IGAke3MuY29hc3RhbERlZmVuc2V9JSBSZWFkeWA7XG4gICAgdGhpcy5kZWZlbnNlTWV0ZXJGaWxsLnN0eWxlLndpZHRoID0gYCR7cy5jb2FzdGFsRGVmZW5zZX0lYDtcbiAgICB0aGlzLmJ0bkZvcnRpZnkuZGlzYWJsZWQgPSBzLmNvYXN0YWxEZWZlbnNlID49IDEwMCB8fCBzLmNhcGl0YWwgPCBGT1JUSUZZX0NPU1Q7XG4gICAgY29uc3QgZm9ydGlmeUNvc3RUYWcgPSB0aGlzLmJ0bkZvcnRpZnkucXVlcnlTZWxlY3RvcignLmNvc3QtdGFnJyk7XG4gICAgaWYgKGZvcnRpZnlDb3N0VGFnKSB7XG4gICAgICBmb3J0aWZ5Q29zdFRhZy50ZXh0Q29udGVudCA9IHMuY29hc3RhbERlZmVuc2UgPj0gMTAwID8gJ01BWCcgOiBgJCR7Rk9SVElGWV9DT1NUfWA7XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIEhhemFyZCBQaWxscyBvbiBNYXBcbiAgICBjb25zdCBhbGVydEh0bWw6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKHMuZHJvdWdodE1vbnRoc0xlZnQgPiAwKSB7XG4gICAgICBhbGVydEh0bWwucHVzaChcbiAgICAgICAgYDxkaXYgY2xhc3M9XCJoYXphcmQtcGlsbCBkcm91Z2h0XCI+UklWRVIgRFJPVUdIVCAoJHtzLmRyb3VnaHRNb250aHNMZWZ0fW0pOiAke1xuICAgICAgICAgIHMuZHJvdWdodE1pdGlnYXRlZCA/ICdNaWxsIFBvbmRzIDUwJSBPdXRwdXQnIDogJ1dhdGVyIFdoZWVscyBIYWx0ZWQnXG4gICAgICAgIH08L2Rpdj5gXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAocy5zYWJvdGFnZU1vbnRoc0xlZnQgPiAwKSB7XG4gICAgICBhbGVydEh0bWwucHVzaChcbiAgICAgICAgYDxkaXYgY2xhc3M9XCJoYXphcmQtcGlsbFwiPlNNVUdHTEVSIFNBQk9UQUdFICgke3Muc2Fib3RhZ2VNb250aHNMZWZ0fW0pOiAtNDAlIE1pbGwgU3VwcGx5PC9kaXY+YFxuICAgICAgKTtcbiAgICB9XG4gICAgdGhpcy5tYXBBbGVydHMuaW5uZXJIVE1MID0gYWxlcnRIdG1sLmpvaW4oJycpO1xuXG4gICAgLy8gUmVuZGVyIFJpdmVyIE1pbGxzIExpc3RcbiAgICBjb25zdCBidWlsdENvdW50ID0gcy5taWxscy5maWx0ZXIoKG0pID0+IG0uYnVpbHQpLmxlbmd0aDtcbiAgICB0aGlzLm1pbGxzQnVpbHRDb3VudC50ZXh0Q29udGVudCA9IGAke2J1aWx0Q291bnR9IC8gJHtzLm1pbGxzLmxlbmd0aH0gQnVpbHRgO1xuICAgIHRoaXMucmVuZGVyTWlsbHNMaXN0KHMpO1xuXG4gICAgLy8gUmVuZGVyIENvbXBhcmUgVGFiXG4gICAgaWYgKHRoaXMuYWN0aXZlVGFiID09PSAnY29tcGFyZScpIHtcbiAgICAgIHRoaXMucmVuZGVyQ29tcGFyaXNvbihzKTtcbiAgICB9XG5cbiAgICAvLyBSZW5kZXIgRXZlbnQgRGlzcGF0Y2ggQmFubmVyXG4gICAgdGhpcy5yZW5kZXJEaXNwYXRjaChzKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTWlsbHNMaXN0KHM6IFNpbVN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5taWxsc0xpc3QuaW5uZXJIVE1MID0gJyc7XG5cbiAgICAvLyAxLiBDb21wYWN0IDJ4MiBzaXRlIHNlbGVjdG9yIHBpbGxzIHNvIGFsbCA0IG1pbGxzIGFyZSByZWFjaGFibGUgaW4gMSB0YXBcbiAgICBjb25zdCBwaWxsR3JpZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIHBpbGxHcmlkLmNsYXNzTmFtZSA9ICdtaWxsLXBpbGxzJztcbiAgICBmb3IgKGNvbnN0IG0gb2Ygcy5taWxscykge1xuICAgICAgY29uc3QgcGlsbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgcGlsbC5jbGFzc05hbWUgPSBgbWlsbC1waWxsLWJ0biAke20uaWQgPT09IHMuc2VsZWN0ZWRNaWxsSWQgPyAnc2VsZWN0ZWQnIDogJyd9YDtcbiAgICAgIGNvbnN0IGRvdENsYXNzID0gIW0uYnVpbHRcbiAgICAgICAgPyAnJ1xuICAgICAgICA6IHMuZHJvdWdodE1vbnRoc0xlZnQgPiAwICYmICFzLmRyb3VnaHRNaXRpZ2F0ZWRcbiAgICAgICAgICA/ICdkcm91Z2h0J1xuICAgICAgICAgIDogJ2J1aWx0JztcbiAgICAgIGNvbnN0IHNob3J0TmFtZSA9IG0ubmFtZS5zcGxpdCgnICcpWzBdO1xuICAgICAgcGlsbC5pbm5lckhUTUwgPSBgPHNwYW4+JHtzaG9ydE5hbWV9PC9zcGFuPjxpIGNsYXNzPVwibWlsbC1waWxsLWRvdCAke2RvdENsYXNzfVwiPjwvaT5gO1xuICAgICAgcGlsbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNlbGVjdE1pbGwobS5pZCkpO1xuICAgICAgcGlsbEdyaWQuYXBwZW5kQ2hpbGQocGlsbCk7XG4gICAgfVxuICAgIHRoaXMubWlsbHNMaXN0LmFwcGVuZENoaWxkKHBpbGxHcmlkKTtcblxuICAgIC8vIDIuIFNlbGVjdGVkIG1pbGwgZGV0YWlsICYgdXBncmFkZSBjYXJkIChhbHdheXMgZml0cyBjbGVhbmx5IGluIHZpZXdwb3J0KVxuICAgIGNvbnN0IG1pbGwgPSBzLm1pbGxzLmZpbmQoKG0pID0+IG0uaWQgPT09IHMuc2VsZWN0ZWRNaWxsSWQpID8/IHMubWlsbHNbMF07XG4gICAgaWYgKCFtaWxsKSByZXR1cm47XG5cbiAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgY2FyZC5jbGFzc05hbWUgPSAnbWlsbC1jYXJkIHNlbGVjdGVkJztcblxuICAgIGNvbnN0IGJvbHRzID0gdGhpcy5zaW0uZ2V0TWlsbE1vbnRobHlCb2x0cyhtaWxsKTtcbiAgICBjb25zdCBzdGF0dXNDbGFzcyA9ICFtaWxsLmJ1aWx0XG4gICAgICA/ICcnXG4gICAgICA6IHMuZHJvdWdodE1vbnRoc0xlZnQgPiAwICYmICFzLmRyb3VnaHRNaXRpZ2F0ZWRcbiAgICAgICAgPyAnZHJvdWdodCdcbiAgICAgICAgOiAnYWN0aXZlJztcbiAgICBjb25zdCBzdGF0dXNMYWJlbCA9ICFtaWxsLmJ1aWx0XG4gICAgICA/ICdCTFVFUFJJTlQnXG4gICAgICA6IHMuZHJvdWdodE1vbnRoc0xlZnQgPiAwICYmICFzLmRyb3VnaHRNaXRpZ2F0ZWRcbiAgICAgICAgPyAnSEFMVEVEJ1xuICAgICAgICA6IGAke2JvbHRzfSBiL21gO1xuXG4gICAgY29uc3QgZXJyb3JUZXh0ID0gbWlsbC5ndWlsZFRyYWluZWQgPyAnMCUgRXJyb3JzIChHdWlsZCknIDogJzI1JSBFcnJvciBXYXN0ZSc7XG4gICAgY29uc3Qgd2hlZWxNdWx0ID0gTWF0aC5wb3coMiwgbWlsbC53aGVlbExldmVsIC0gMSk7XG5cbiAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtaWxsLWNhcmQtdG9wXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwibWlsbC1uYW1lXCI+JHttaWxsLm5hbWV9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cIm1pbGwtc3RhdHVzICR7c3RhdHVzQ2xhc3N9XCI+JHtzdGF0dXNMYWJlbH08L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtaWxsLW1ldGFcIj5cbiAgICAgICAgJHttaWxsLnJpdmVyfSAke21pbGwuYnVpbHQgPyBgXHUyMDIyIFdoZWVsICR7d2hlZWxNdWx0fVx1MDBENyBcdTIwMjIgJHtlcnJvclRleHR9YCA6IGBcdTIwMjIgUmVhZHkgZm9yIGJyaWNrIG1pbGxgfVxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0IGJ0blJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGJ0blJvdy5jbGFzc05hbWUgPSAnbWlsbC1idG4tcm93JztcblxuICAgIGlmICghbWlsbC5idWlsdCkge1xuICAgICAgY29uc3QgYnVpbGRCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ1aWxkQnRuLmNsYXNzTmFtZSA9ICdhY3Rpb24tYnRuIGJyaWNrJztcbiAgICAgIGJ1aWxkQnRuLmRpc2FibGVkID0gcy5jYXBpdGFsIDwgbWlsbC5idWlsZENvc3Q7XG4gICAgICBidWlsZEJ0bi5pbm5lckhUTUwgPSBgPHNwYW4+QnVpbGQgQnJpY2sgTWlsbDwvc3Bhbj48c3BhbiBjbGFzcz1cImNvc3QtdGFnXCI+JCR7bWlsbC5idWlsZENvc3R9PC9zcGFuPmA7XG4gICAgICBidWlsZEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLmJ1aWxkTWlsbChtaWxsLmlkKSk7XG4gICAgICBidG5Sb3cuYXBwZW5kQ2hpbGQoYnVpbGRCdG4pO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAobWlsbC53aGVlbExldmVsIDwgMykge1xuICAgICAgICBjb25zdCB3Q29zdCA9IFdIRUVMX1VQR1JBREVfQ09TVFNbbWlsbC53aGVlbExldmVsXTtcbiAgICAgICAgY29uc3Qgd2hlZWxCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgd2hlZWxCdG4uY2xhc3NOYW1lID0gJ2FjdGlvbi1idG4nO1xuICAgICAgICB3aGVlbEJ0bi5kaXNhYmxlZCA9IHMuY2FwaXRhbCA8IHdDb3N0O1xuICAgICAgICB3aGVlbEJ0bi5pbm5lckhUTUwgPSBgPHNwYW4+TGFyZ2VyIFdhdGVyIFdoZWVsICgyXHUwMEQ3KTwvc3Bhbj48c3BhbiBjbGFzcz1cImNvc3QtdGFnXCI+JCR7d0Nvc3R9PC9zcGFuPmA7XG4gICAgICAgIHdoZWVsQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0udXBncmFkZVdhdGVyV2hlZWwobWlsbC5pZCkpO1xuICAgICAgICBidG5Sb3cuYXBwZW5kQ2hpbGQod2hlZWxCdG4pO1xuICAgICAgfVxuXG4gICAgICBpZiAoIW1pbGwuZ3VpbGRUcmFpbmVkKSB7XG4gICAgICAgIGNvbnN0IGd1aWxkQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGd1aWxkQnRuLmNsYXNzTmFtZSA9ICdhY3Rpb24tYnRuIGJyYXNzJztcbiAgICAgICAgZ3VpbGRCdG4uZGlzYWJsZWQgPSBzLmNhcGl0YWwgPCBHVUlMRF9UUkFJTl9DT1NUO1xuICAgICAgICBndWlsZEJ0bi5pbm5lckhUTUwgPSBgPHNwYW4+QXBwcmVudGljZSBHdWlsZCAoMCUgRXJyKTwvc3Bhbj48c3BhbiBjbGFzcz1cImNvc3QtdGFnXCI+JCR7R1VJTERfVFJBSU5fQ09TVH08L3NwYW4+YDtcbiAgICAgICAgZ3VpbGRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS50cmFpbkFwcHJlbnRpY2VHdWlsZChtaWxsLmlkKSk7XG4gICAgICAgIGJ0blJvdy5hcHBlbmRDaGlsZChndWlsZEJ0bik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGJ0blJvdy5jaGlsZEVsZW1lbnRDb3VudCA+IDApIHtcbiAgICAgIGNhcmQuYXBwZW5kQ2hpbGQoYnRuUm93KTtcbiAgICB9XG4gICAgdGhpcy5taWxsc0xpc3QuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNvbXBhcmlzb24oczogU2ltU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLmNtcEVtYkxvc3MudGV4dENvbnRlbnQgPSBgJCR7cy5lbWJhcmdvU3RhdHMuc2hpcHBpbmdMb3NzZXMudG9Mb2NhbGVTdHJpbmcoKX1gO1xuICAgIHRoaXMuY21wRW1iU2hpcC50ZXh0Q29udGVudCA9IGAkJHtzLmVtYmFyZ29TdGF0cy5zaGlwcGluZ0luY29tZS50b0xvY2FsZVN0cmluZygpfWA7XG4gICAgdGhpcy5jbXBFbWJNaWxsLnRleHRDb250ZW50ID0gYCR7cy5lbWJhcmdvU3RhdHMucGVha01pbGxCb2x0c30gYi9tYDtcblxuICAgIHRoaXMuY21wV2FyTG9zcy50ZXh0Q29udGVudCA9IGAkJHtzLndhclN0YXRzLnNoaXBwaW5nTG9zc2VzLnRvTG9jYWxlU3RyaW5nKCl9YDtcbiAgICB0aGlzLmNtcFdhclNoaXAudGV4dENvbnRlbnQgPSBgJCR7cy53YXJTdGF0cy5zaGlwcGluZ0luY29tZS50b0xvY2FsZVN0cmluZygpfWA7XG4gICAgdGhpcy5jbXBXYXJNaWxsLnRleHRDb250ZW50ID0gYCR7cy53YXJTdGF0cy5wZWFrTWlsbEJvbHRzfSBiL21gO1xuXG4gICAgdGhpcy5oaXN0b3JpY2FsTm90ZS50ZXh0Q29udGVudCA9IFBIQVNFX0NPTkZJR1tzLnBoYXNlXS5oaXN0b3JpY2FsTm90ZTtcblxuICAgIC8vIERyYXcgU1ZHIFNwYXJrbGluZSBDaGFydCAoQXRsYW50aWMgU2hpcHBpbmcgdnMuIERvbWVzdGljIE1pbGxzKVxuICAgIGNvbnN0IHB0cyA9IHMuaGlzdG9yeTtcbiAgICBjb25zdCBXID0gMjkwO1xuICAgIGNvbnN0IEggPSAxMTI7XG4gICAgY29uc3QgcGFkWCA9IDg7XG4gICAgY29uc3QgcGFkWSA9IDEwO1xuICAgIGNvbnN0IG1heFZhbCA9IE1hdGgubWF4KFxuICAgICAgNDAwLFxuICAgICAgLi4ucHRzLm1hcCgocCkgPT4gTWF0aC5tYXgocC5zaGlwcGluZ0luY29tZSwgcC5pbmR1c3RyeUluY29tZSkpXG4gICAgKTtcblxuICAgIGNvbnN0IHRvWCA9IChtSWR4OiBudW1iZXIpID0+IHBhZFggKyAobUlkeCAvIDk2KSAqIChXIC0gcGFkWCAqIDIpO1xuICAgIGNvbnN0IHRvWSA9ICh2YWw6IG51bWJlcikgPT4gSCAtIHBhZFkgLSAodmFsIC8gbWF4VmFsKSAqIChIIC0gcGFkWSAqIDIpO1xuXG4gICAgY29uc3Qgc2hpcFBhdGggPSBwdHNcbiAgICAgIC5tYXAoKHAsIGkpID0+IGAke2kgPT09IDAgPyAnTScgOiAnTCd9JHt0b1gocC5tb250aEluZGV4KS50b0ZpeGVkKDEpfSwke3RvWShwLnNoaXBwaW5nSW5jb21lKS50b0ZpeGVkKDEpfWApXG4gICAgICAuam9pbignICcpO1xuICAgIGNvbnN0IG1pbGxQYXRoID0gcHRzXG4gICAgICAubWFwKChwLCBpKSA9PiBgJHtpID09PSAwID8gJ00nIDogJ0wnfSR7dG9YKHAubW9udGhJbmRleCkudG9GaXhlZCgxKX0sJHt0b1kocC5pbmR1c3RyeUluY29tZSkudG9GaXhlZCgxKX1gKVxuICAgICAgLmpvaW4oJyAnKTtcblxuICAgIGNvbnN0IHhFbWJhcmdvID0gdG9YKDExKS50b0ZpeGVkKDEpO1xuICAgIGNvbnN0IHhXYXIgPSB0b1goNjUpLnRvRml4ZWQoMSk7XG5cbiAgICB0aGlzLmVjb25vbXlDaGFydC5pbm5lckhUTUwgPSBgXG4gICAgICA8cmVjdCB4PVwiJHt4RW1iYXJnb31cIiB5PVwiNFwiIHdpZHRoPVwiJHsodG9YKDI3KSAtIHRvWCgxMSkpLnRvRml4ZWQoMSl9XCIgaGVpZ2h0PVwiJHtIIC0gOH1cIiBmaWxsPVwicmdiYSgxODEsMTAxLDI5LDAuMTIpXCIgLz5cbiAgICAgIDxyZWN0IHg9XCIke3hXYXJ9XCIgeT1cIjRcIiB3aWR0aD1cIiR7KFcgLSBwYWRYIC0gdG9YKDY1KSkudG9GaXhlZCgxKX1cIiBoZWlnaHQ9XCIke0ggLSA4fVwiIGZpbGw9XCJyZ2JhKDE1OCw0Miw0MywwLjEyKVwiIC8+XG4gICAgICA8bGluZSB4MT1cIiR7eEVtYmFyZ299XCIgeTE9XCI0XCIgeDI9XCIke3hFbWJhcmdvfVwiIHkyPVwiJHtIIC0gNH1cIiBzdHJva2U9XCIjYjU2NTFkXCIgc3Ryb2tlLWRhc2hhcnJheT1cIjMsMlwiIHN0cm9rZS13aWR0aD1cIjFcIiAvPlxuICAgICAgPGxpbmUgeDE9XCIke3hXYXJ9XCIgeTE9XCI0XCIgeDI9XCIke3hXYXJ9XCIgeTI9XCIke0ggLSA0fVwiIHN0cm9rZT1cIiM5ZTJhMmJcIiBzdHJva2UtZGFzaGFycmF5PVwiMywyXCIgc3Ryb2tlLXdpZHRoPVwiMVwiIC8+XG4gICAgICA8dGV4dCB4PVwiJHtOdW1iZXIoeEVtYmFyZ28pICsgMn1cIiB5PVwiMTRcIiBmb250LXNpemU9XCI4XCIgZmlsbD1cIiM4ZjRmMjRcIiBmb250LWZhbWlseT1cIlNwYWNlTW9ubyxtb25vc3BhY2VcIj4xODA3PC90ZXh0PlxuICAgICAgPHRleHQgeD1cIiR7TnVtYmVyKHhXYXIpICsgMn1cIiB5PVwiMTRcIiBmb250LXNpemU9XCI4XCIgZmlsbD1cIiM5ZTJhMmJcIiBmb250LWZhbWlseT1cIlNwYWNlTW9ubyxtb25vc3BhY2VcIj4xODEyPC90ZXh0PlxuICAgICAgPHBhdGggZD1cIiR7c2hpcFBhdGh9XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjMTYzMjRmXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1kYXNoYXJyYXk9XCI0LDJcIiAvPlxuICAgICAgPHBhdGggZD1cIiR7bWlsbFBhdGh9XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjYTg0MjJkXCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIgLz5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEaXNwYXRjaChzOiBTaW1TdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGQgPSBzLmFjdGl2ZURpc3BhdGNoO1xuICAgIGlmICghZCkge1xuICAgICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMubGFzdERpc3BhdGNoSWQgPSBudWxsO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgaWYgKHRoaXMubGFzdERpc3BhdGNoSWQgPT09IGQuaWQpIHtcbiAgICAgIC8vIFVwZGF0ZSBidXR0b24gZGlzYWJsZWQgc3RhdGVzIGlmIGNhcGl0YWwgY2hhbmdlZFxuICAgICAgY29uc3QgcHJpbWFyeUJ0biA9IHRoaXMuZXZlbnRBY3Rpb25zLnF1ZXJ5U2VsZWN0b3IoJ2J1dHRvbltkYXRhLXJvbGU9XCJwcmltYXJ5XCJdJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQgfCBudWxsO1xuICAgICAgaWYgKHByaW1hcnlCdG4gJiYgZC5wcmltYXJ5Q29zdCkge1xuICAgICAgICBwcmltYXJ5QnRuLmRpc2FibGVkID0gcy5jYXBpdGFsIDwgZC5wcmltYXJ5Q29zdDtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmxhc3REaXNwYXRjaElkID0gZC5pZDtcbiAgICB0aGlzLmV2ZW50VGFnLnRleHRDb250ZW50ID0gZC50YWc7XG4gICAgdGhpcy5ldmVudFRpdGxlLnRleHRDb250ZW50ID0gZC50aXRsZTtcbiAgICB0aGlzLmV2ZW50Qm9keS50ZXh0Q29udGVudCA9IGQuYm9keTtcbiAgICB0aGlzLmV2ZW50QWN0aW9ucy5pbm5lckhUTUwgPSAnJztcblxuICAgIGlmIChkLnByaW1hcnlMYWJlbCkge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uZGF0YXNldC5yb2xlID0gJ3ByaW1hcnknO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9IGBhY3Rpb24tYnRuIHNtYWxsICR7ZC5raW5kID09PSAnaGlzdG9yaWNhbCcgPyAnJyA6ICdicmljayd9YDtcbiAgICAgIGlmIChkLnByaW1hcnlDb3N0KSB7XG4gICAgICAgIGJ0bi5kaXNhYmxlZCA9IHMuY2FwaXRhbCA8IGQucHJpbWFyeUNvc3Q7XG4gICAgICAgIGJ0bi5pbm5lckhUTUwgPSBgPHNwYW4+JHtkLnByaW1hcnlMYWJlbH08L3NwYW4+PHNwYW4gY2xhc3M9XCJjb3N0LXRhZ1wiPiQke2QucHJpbWFyeUNvc3R9PC9zcGFuPmA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBidG4udGV4dENvbnRlbnQgPSBkLnByaW1hcnlMYWJlbDtcbiAgICAgIH1cbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnJlc29sdmVEaXNwYXRjaCgncHJpbWFyeScpKTtcbiAgICAgIHRoaXMuZXZlbnRBY3Rpb25zLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuXG4gICAgaWYgKGQuc2Vjb25kYXJ5TGFiZWwpIHtcbiAgICAgIGNvbnN0IGJ0bjIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bjIuY2xhc3NOYW1lID0gJ2FjdGlvbi1idG4gc21hbGwnO1xuICAgICAgYnRuMi50ZXh0Q29udGVudCA9IGQuc2Vjb25kYXJ5TGFiZWw7XG4gICAgICBidG4yLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0ucmVzb2x2ZURpc3BhdGNoKCdzZWNvbmRhcnknKSk7XG4gICAgICB0aGlzLmV2ZW50QWN0aW9ucy5hcHBlbmRDaGlsZChidG4yKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclN1bW1hcnkoczogU2ltU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBleWVicm93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktZXllYnJvdycpITtcbiAgICBjb25zdCB0aXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LXRpdGxlJykhO1xuICAgIGNvbnN0IHN1YnRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktc3VidGl0bGUnKSE7XG4gICAgY29uc3QgdGFrZWF3YXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtbWFyeS10YWtlYXdheScpITtcblxuICAgIGNvbnN0IGJ1aWx0TWlsbHMgPSBzLm1pbGxzLmZpbHRlcigobSkgPT4gbS5idWlsdCk7XG4gICAgY29uc3QgdG90YWxXaGVlbHMgPSBidWlsdE1pbGxzLnJlZHVjZSgoYWNjLCBtKSA9PiBhY2MgKyBtLndoZWVsTGV2ZWwsIDApO1xuICAgIGNvbnN0IGd1aWxkcyA9IGJ1aWx0TWlsbHMuZmlsdGVyKChtKSA9PiBtLmd1aWxkVHJhaW5lZCkubGVuZ3RoO1xuXG4gICAgaWYgKHMub3V0Y29tZSA9PT0gJ2RlZmVhdF9iYW5rcnVwdCcpIHtcbiAgICAgIGV5ZWJyb3cudGV4dENvbnRlbnQgPSBgJHtNT05USF9OQU1FU1tzLm1vbnRoXX0gJHtzLnllYXJ9IFx1MjAyMiBJTlNPTFZFTkNZYDtcbiAgICAgIHRpdGxlLnRleHRDb250ZW50ID0gJ1BvcnQgTGVkZ2VyIENvbGxhcHNlZCc7XG4gICAgICBzdWJ0aXRsZS50ZXh0Q29udGVudCA9XG4gICAgICAgICdOYXZhbCBibG9ja2FkZXMgYW5kIHNoaXBwaW5nIGxvc3NlcyBkcmFpbmVkIHlvdXIgY2FwaXRhbCBiZWZvcmUgZG9tZXN0aWMgaW5kdXN0cnkgY291bGQgcmVwbGFjZSBBdGxhbnRpYyB0cmFkZS4nO1xuICAgICAgdGFrZWF3YXkudGV4dENvbnRlbnQgPVxuICAgICAgICAnSGlzdG9yaWNhbCBJbnNpZ2h0OiBNZXJjaGFudHMgd2hvIGtlcHQgcmlza2luZyBzaGlwcyB0aHJvdWdoIHRoZSAxODA3IEVtYmFyZ28gYW5kIFdhciBvZiAxODEyIGJsb2NrYWRlcyBmYWNlZCBydWluLiBQaXZvdGluZyBjYXBpdGFsIGVhcmx5IGludG8gd2F0ZXItcG93ZXJlZCBOZXcgRW5nbGFuZCBtaWxscyBjcmVhdGVkIHN0ZWFkeSBkb21lc3RpYyB3ZWFsdGguJztcbiAgICB9IGVsc2UgaWYgKHMub3V0Y29tZSA9PT0gJ3ZpY3RvcnlfaW5kdXN0cmlhbCcpIHtcbiAgICAgIGV5ZWJyb3cudGV4dENvbnRlbnQgPSAnVFJFQVRZIE9GIEdIRU5UIFx1MjAyMiBKQU4gMTgxNSc7XG4gICAgICB0aXRsZS50ZXh0Q29udGVudCA9ICdJbmR1c3RyaWFsIFJldm9sdXRpb24gVHJpdW1waCc7XG4gICAgICBzdWJ0aXRsZS50ZXh0Q29udGVudCA9XG4gICAgICAgICdZb3UgdHJhbnNmb3JtZWQgdHJhcHBlZCBBdGxhbnRpYyBzaGlwcGluZyBjYXBpdGFsIGludG8gYSBwZXJtYW5lbnQgTmV3IEVuZ2xhbmQgdGV4dGlsZSBtYW51ZmFjdHVyaW5nIHBvd2VyaG91c2UhJztcbiAgICAgIHRha2Vhd2F5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ0hpc3RvcmljYWwgSW5zaWdodDogRXZlbiBhZnRlciBwZWFjZSByZXR1cm5lZCBpbiAxODE1LCB0aGUgYnJpY2sgdGV4dGlsZSBtaWxscywgbGFyZ2VyIHdhdGVyIHdoZWVscywgYW5kIHNraWxsZWQgYXBwcmVudGljZSBndWlsZHMgYnVpbHQgZHVyaW5nIHRoZSBFbWJhcmdvIGFuZCBXYXIgb2YgMTgxMiBwZXJtYW5lbnRseSBsYXVuY2hlZCBBbWVyaWNhbiBpbmR1c3RyaWFsaXphdGlvbi4nO1xuICAgIH0gZWxzZSB7XG4gICAgICBleWVicm93LnRleHRDb250ZW50ID0gJ1RSRUFUWSBPRiBHSEVOVCBcdTIwMjIgSkFOIDE4MTUnO1xuICAgICAgdGl0bGUudGV4dENvbnRlbnQgPSAnV2VhdGhlcmVkIHRoZSBCbG9ja2FkZSc7XG4gICAgICBzdWJ0aXRsZS50ZXh0Q29udGVudCA9XG4gICAgICAgICdZb3VyIHBvcnQgc3Vydml2ZWQgdGhlIDE4MDcgRW1iYXJnbyBBY3QgYW5kIFdhciBvZiAxODEyIHNvbHZlbnQsIHRob3VnaCBmdXJ0aGVyIG1pbGwgZXhwYW5zaW9uIGNvdWxkIGhhdmUgc3VyZ2VkIGRvbWVzdGljIG91dHB1dCBoaWdoZXIuJztcbiAgICAgIHRha2Vhd2F5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ0hpc3RvcmljYWwgSW5zaWdodDogQ3V0dGluZyBvZmYgQnJpdGlzaCBpbXBvcnRzIGZvcmNlZCB0aGUgVW5pdGVkIFN0YXRlcyB0byBtYW51ZmFjdHVyZSBpdHMgb3duIHRleHRpbGVzXHUyMDE0dHVybmluZyBOZXcgRW5nbGFuZCByaXZlciB2YWxsZXlzIGludG8gQW1lcmljYVx1MjAxOXMgZmlyc3QgaW5kdXN0cmlhbCBoZWFydGxhbmQuJztcbiAgICB9XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLWNhcGl0YWwnKSEudGV4dENvbnRlbnQgPSBgJCR7cy5jYXBpdGFsLnRvTG9jYWxlU3RyaW5nKCl9YDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLWluZHVzdHJ5JykhLnRleHRDb250ZW50ID0gYCR7cy5kb21lc3RpY0JvbHRzUGVyTW9udGh9IGJvbHRzL21vYDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLWVtYmFyZ28tbG9zcycpIS50ZXh0Q29udGVudCA9IGAkJHtzLmVtYmFyZ29TdGF0cy5zaGlwcGluZ0xvc3Nlcy50b0xvY2FsZVN0cmluZygpfWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS13YXItbG9zcycpIS50ZXh0Q29udGVudCA9IGAkJHtzLndhclN0YXRzLnNoaXBwaW5nTG9zc2VzLnRvTG9jYWxlU3RyaW5nKCl9YDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLW1pbGxzJykhLnRleHRDb250ZW50ID0gYCR7YnVpbHRNaWxscy5sZW5ndGh9IE1pbGxzIFx1MjAyMiBMdi4ke3RvdGFsV2hlZWxzfSBXaGxzIFx1MjAyMiAke2d1aWxkc30gR3VpbGRzYDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLWRlZmVuc2UnKSEudGV4dENvbnRlbnQgPSBgJHtzLmNvYXN0YWxEZWZlbnNlfSVgO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxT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RTtBQUFBLFFBQ2I7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxVQUFVLElBQUk7QUFBQSxNQUNwQjtBQUFBLE1BQ0EsU0FBUztBQUNQLFlBQUksVUFBVSxLQUFLO0FBQUEsTUFDckI7QUFBQSxNQUNBLFlBQVk7QUFDVixjQUFNLGtCQUFrQjtBQUN4QixZQUFJLGFBQWE7QUFDakIsWUFBSSxXQUFXLFVBQVU7QUFDdkIscUJBQVcsTUFBTSxRQUFRO0FBQUEsUUFDM0I7QUFBQSxNQUNGO0FBQUEsTUFDQSxjQUFjO0FBQ1osY0FBTSxrQkFBa0I7QUFDeEIsWUFBSSxhQUFhO0FBQ2pCLFlBQUksV0FBVyxVQUFVO0FBQ3ZCLHFCQUFXLE1BQU0sUUFBUTtBQUFBLFFBQzNCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
