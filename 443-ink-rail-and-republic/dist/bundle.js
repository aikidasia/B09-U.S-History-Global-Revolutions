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

  // ../tmp/pf-build-phaser-shim-lZVcJJ/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-lZVcJJ/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/soundManager.ts
  var SoundManager = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "ink_rail_republic_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.audio.load({
          bgm: "assets/audio/bgm_republic.mp3",
          click: "assets/audio/ink_click.wav",
          press: "assets/audio/press_clack.wav",
          rail: "assets/audio/train_whistle.wav",
          debate: "assets/audio/debate_applause.wav",
          raid: "assets/audio/raid_alert.wav",
          permit: "assets/audio/permit_stamp.wav",
          turn: "assets/audio/turn_bell.wav",
          victory: "assets/audio/victory_chime.wav"
        });
      } catch {
      }
    }
    unlockAndStartBgm() {
      try {
        this.audio.unlock();
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
        }
      } catch {
      }
    }
    play(name) {
      try {
        this.audio.unlock();
        this.audio.playSfx(name, { jitter: 0.05 });
      } catch {
      }
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      if (!muted) {
        this.unlockAndStartBgm();
      }
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/worldData.ts
  var TIMELINE_LABELS = [
    "1911 Q4",
    "1912 Q2",
    "1912 Q4",
    "1913 Q2",
    "1913 Q4",
    "1914 Q2",
    "1914 Q4",
    "1915 Q2",
    "1915 Q4",
    "1916 Q2",
    "1916 Q4",
    "1917 Q2",
    "1917 Q4",
    "1918 Q2",
    "1918 Q4",
    "1919 Q2",
    "1919 Q4",
    "1920 Q1"
  ];
  function createInitialProvinces() {
    return [
      {
        id: "beijing",
        name: "Beijing",
        region: "Zhili \u2022 Northern Capital",
        nx: 0.705,
        ny: 0.405,
        status: "contested",
        hasPress: false,
        pressBold: false,
        hasUniversity: true,
        safePassageTurns: 0,
        taxYield: 22,
        flavor: "Imperial ministries and university courtyards where student leagues challenge northern military cliques."
      },
      {
        id: "shanghai",
        name: "Shanghai",
        region: "Jiangsu Coast \u2022 Print Metropolis",
        nx: 0.785,
        ny: 0.635,
        status: "loyal",
        hasPress: true,
        pressBold: false,
        hasUniversity: true,
        safePassageTurns: 2,
        taxYield: 26,
        flavor: "Bustling treaty-port printing houses, commercial guilds, and vernacular journals circulating nationwide."
      },
      {
        id: "wuhan",
        name: "Wuhan (Wuchang)",
        region: "Hubei \u2022 Yangtze Crossroads",
        nx: 0.648,
        ny: 0.665,
        status: "loyal",
        hasPress: false,
        pressBold: false,
        hasUniversity: true,
        safePassageTurns: 0,
        taxYield: 20,
        flavor: "Cradle of the 1911 Wuchang Uprising, commanding river steamers and the central rail junction."
      },
      {
        id: "nanjing",
        name: "Nanjing",
        region: "Jiangsu \u2022 Provisional Seat",
        nx: 0.71,
        ny: 0.59,
        status: "loyal",
        hasPress: false,
        pressBold: false,
        hasUniversity: true,
        safePassageTurns: 0,
        taxYield: 18,
        flavor: "Seat of the Provisional Constitutional Assembly and home to reformist legal scholars."
      },
      {
        id: "guangzhou",
        name: "Guangzhou (Canton)",
        region: "Guangdong \u2022 Southern Port",
        nx: 0.665,
        ny: 0.835,
        status: "loyal",
        hasPress: false,
        pressBold: false,
        hasUniversity: true,
        safePassageTurns: 0,
        taxYield: 21,
        flavor: "Maritime hub of constitutional delegates, overseas remittances, and civic debating halls."
      },
      {
        id: "xian",
        name: "Xi'an",
        region: "Shaanxi \u2022 Wei River Basin",
        nx: 0.585,
        ny: 0.555,
        status: "contested",
        hasPress: false,
        pressBold: false,
        hasUniversity: false,
        safePassageTurns: 0,
        taxYield: 14,
        flavor: "Ancient western gateway where local garrisons weigh loyalty against regional autonomy."
      },
      {
        id: "chengdu",
        name: "Chengdu",
        region: "Sichuan \u2022 Western Basin",
        nx: 0.515,
        ny: 0.665,
        status: "contested",
        hasPress: false,
        pressBold: false,
        hasUniversity: false,
        safePassageTurns: 0,
        taxYield: 16,
        flavor: "Rich agricultural basin stirred by the Railway Protection Movement and provincial pride."
      },
      {
        id: "shenyang",
        name: "Shenyang",
        region: "Manchuria \u2022 Fengtian Frontier",
        nx: 0.805,
        ny: 0.305,
        status: "warlord",
        hasPress: false,
        pressBold: false,
        hasUniversity: false,
        safePassageTurns: 0,
        taxYield: 16,
        flavor: "Strategic railhead of the northeast, held tightly by an ambitious regional military clique."
      }
    ];
  }
  function createInitialRails() {
    return [
      { id: "nanjing-shanghai", from: "nanjing", to: "shanghai", name: "Huning Line", cost: 40, built: true },
      { id: "beijing-wuhan", from: "beijing", to: "wuhan", name: "Jinghan Mainline", cost: 45, built: true },
      { id: "beijing-nanjing", from: "beijing", to: "nanjing", name: "Jinpu Trunk Line", cost: 45, built: false },
      { id: "beijing-shenyang", from: "beijing", to: "shenyang", name: "Jingfeng Line", cost: 50, built: false },
      { id: "nanjing-wuhan", from: "nanjing", to: "wuhan", name: "Yangtze Corridor", cost: 40, built: false },
      { id: "wuhan-guangzhou", from: "wuhan", to: "guangzhou", name: "Yuehan Trunk Line", cost: 50, built: false },
      { id: "beijing-xian", from: "beijing", to: "xian", name: "Northern Interior Line", cost: 45, built: false },
      { id: "wuhan-xian", from: "wuhan", to: "xian", name: "Central-West Spur", cost: 40, built: false },
      { id: "xian-chengdu", from: "xian", to: "chengdu", name: "Qinling Pass Line", cost: 50, built: false },
      { id: "wuhan-chengdu", from: "wuhan", to: "chengdu", name: "Chuanhan Railway", cost: 55, built: false },
      { id: "shanghai-guangzhou", from: "shanghai", to: "guangzhou", name: "Southeast Coastal Line", cost: 50, built: false }
    ];
  }
  var SCRIPTED_EVENTS = [
    {
      id: "wuchang_1911",
      triggerTurn: 1,
      kicker: "THE REPUBLICAN GAZETTE \u2022 OCTOBER 1911",
      title: "The Wuchang Uprising Shakes the Empire",
      dateLabel: "1912 Q2",
      body: "Provincial assemblies across the Yangtze declare independence after mutinous garrisons seize Wuchang. Civic delegates gather in Nanjing to draft a Provisional Constitution while northern commanders demand tax concessions.",
      choices: [
        {
          label: "Publish the Three Principles Charter in Vernacular Print",
          effectsText: "+8 Unity, +6 Literacy, -15 Yuan",
          delta: { unity: 8, literacy: 6, treasury: -15 },
          dispatch: "Thousands of vernacular pamphlets circulate from Shanghai to Wuhan, rallying support for constitutional unity."
        },
        {
          label: "Consolidate Maritime Customs & Rail Revenues",
          effectsText: "+8 Tax Authority, +35 Yuan, -3 Enthusiasm",
          delta: { taxAuthority: 8, treasury: 35, enthusiasm: -3 },
          dispatch: "Treasury clerks secure customs receipts, giving the young Republic fiscal breathing room."
        }
      ]
    },
    {
      id: "railway_protection_1913",
      triggerTurn: 3,
      kicker: "PROVINCIAL LEDGER \u2022 1913",
      title: "Provincial Railway Shares Dispute",
      dateLabel: "1913 Q2",
      body: "Merchants and gentry in Sichuan and Hubei protest foreign loan terms on trunk railways, insisting provincial assemblies retain a stake in rail tolls.",
      choices: [
        {
          label: "Share Rail Dividends with Provincial Assemblies",
          effectsText: "+8 Unity, -6 Tax Authority, Chengdu leans Loyal",
          delta: { unity: 8, taxAuthority: -6, loyalProvinceId: "chengdu" },
          dispatch: "Chengdu merchants endorse the Republic after securing a fair share of railway tolls."
        },
        {
          label: "Enforce Central Rail Authority",
          effectsText: "+9 Tax Authority, +25 Yuan, -5 Enthusiasm",
          delta: { taxAuthority: 9, treasury: 25, enthusiasm: -5 },
          dispatch: "Central railway bureaus collect full tariffs, though provincial editors grumble in print."
        }
      ]
    },
    {
      id: "twenty_one_demands_1915",
      triggerTurn: 7,
      kicker: "EXTRA EDITION \u2022 MAY 1915",
      title: "The Twenty-One Demands",
      dateLabel: "1915 Q2",
      body: "Foreign diplomatic pressure demands sweeping control over railways, mines, and coastal ports. Outraged students and merchants gather in Beijing and Shanghai demanding national sovereignty.",
      choices: [
        {
          label: "Launch Nationwide Civic Boycott & Broadsheets",
          effectsText: "+12 Enthusiasm, +7 Literacy, -6 Tax Authority",
          delta: { enthusiasm: 12, literacy: 7, taxAuthority: -6 },
          dispatch: "Student broadsheets ignite a wave of civic solidarity across coastal and river cities."
        },
        {
          label: "Channel Outrage into Constitutional Reform",
          effectsText: "+8 Unity, +5 Enthusiasm, -20 Yuan",
          delta: { unity: 8, enthusiasm: 5, treasury: -20 },
          dispatch: "Provincial delegates pledge renewed cooperation to defend constitutional institutions."
        }
      ]
    },
    {
      id: "warlord_splinter_1916",
      triggerTurn: 9,
      kicker: "TELEGRAPH DISPATCH \u2022 1916",
      title: "Northern Military Cliques Fracture",
      dateLabel: "1916 Q2",
      body: "Following a failed attempt to restore monarchy, rival military governors seize provincial arsenals and withhold salt and rail taxes from the central treasury.",
      choices: [
        {
          label: "Negotiate Safe-Passage Accords with Governors",
          effectsText: "+6 Unity, -7 Tax Authority, -20 Yuan",
          delta: { unity: 6, taxAuthority: -7, treasury: -20 },
          dispatch: "Compromise permits keep mail trains and student journals moving despite tense garrisons."
        },
        {
          label: "Expose Tax Seizures in Bold Editorials",
          effectsText: "+8 Literacy, +7 Enthusiasm, +5 Tax Authority, Xi'an pressured",
          delta: { literacy: 8, enthusiasm: 7, taxAuthority: 5, warlordProvinceId: "xian" },
          dispatch: "Public scrutiny shames corrupt tax collectors, though the Xi'an garrison hardens its stance."
        }
      ]
    },
    {
      id: "new_culture_baihua_1917",
      triggerTurn: 11,
      kicker: "LITERARY SUPPLEMENT \u2022 1917",
      title: "The Vernacular (Baihua) Literary Awakening",
      dateLabel: "1917 Q2",
      body: "University educators propose replacing classical court prose with plain spoken baihua in newspapers and textbooks so artisans, shopkeepers, and students can debate civic affairs together.",
      choices: [
        {
          label: "Subsidize Baihua Primers & Student Presses",
          effectsText: "+12 Literacy, +6 Enthusiasm, -25 Yuan",
          delta: { literacy: 12, enthusiasm: 6, treasury: -25 },
          dispatch: "Plain-language journals fly off Shanghai and Beijing presses, doubling readership in a single season."
        },
        {
          label: "Adopt Gradual Editorial Compromise",
          effectsText: "+7 Literacy, +5 Unity, +15 Yuan",
          delta: { literacy: 7, unity: 5, treasury: 15 },
          dispatch: "Traditional scholars and modern editors agree on bilingual editions, preserving broad civic support."
        }
      ]
    },
    {
      id: "may_fourth_1919",
      triggerTurn: 15,
      kicker: "SPECIAL EDITION \u2022 MAY 4, 1919",
      title: "The May Fourth Movement Erupts!",
      dateLabel: "1919 Q2",
      body: "News arrives that the postwar peace treaty transfers Shandong concessions to a foreign power. Thousands of students march in Beijing, joined by Shanghai merchants and railway workers demanding sovereignty, science, and democracy.",
      choices: [
        {
          label: "Unite Students, Merchants & Rail Workers in Open Debates",
          effectsText: "+15 Enthusiasm, +10 Unity, +8 Literacy, -20 Yuan",
          delta: { enthusiasm: 15, unity: 10, literacy: 8, treasury: -20 },
          dispatch: "The May Fourth spirit sweeps every rail line\u2014delegates refuse to sign the treaty!"
        },
        {
          label: "Print Urgent Nationwide Special Editions",
          effectsText: "+12 Literacy, +10 Enthusiasm, +5 Tax Authority",
          delta: { literacy: 12, enthusiasm: 10, taxAuthority: 5 },
          dispatch: "Vernacular special editions reach inland cities overnight, galvanizing civic unity."
        }
      ]
    }
  ];
  var DYNAMIC_EVENTS = [
    {
      id: "dyn_telegraph_guild",
      kicker: "CIVIC DISPATCH",
      title: "Telegraph Clerks Offer Free Press Wires",
      dateLabel: "",
      body: "Sympathetic telegraph operators along the trunk lines offer to transmit student essays and assembly minutes at dusk.",
      choices: [
        {
          label: "Distribute Vernacular Dispatches",
          effectsText: "+6 Literacy, +5 Enthusiasm",
          delta: { literacy: 6, enthusiasm: 5 },
          dispatch: "Overnight dispatches synchronize student debates across three provinces."
        },
        {
          label: "Coordinate Tax & Rail Schedules",
          effectsText: "+6 Tax Authority, +20 Yuan",
          delta: { taxAuthority: 6, treasury: 20 },
          dispatch: "Improved telegraph coordination reduces freight delays and boosts rail revenue."
        }
      ]
    },
    {
      id: "dyn_garrison_toll",
      kicker: "REGIONAL ALERT",
      title: "Military Governor Levies Arbitrary Rail Toll",
      dateLabel: "",
      body: "A regional commander sets up checkpoints along a freight spur, demanding silver before allowing newsprint and grain cars through.",
      choices: [
        {
          label: "Pay Rebate to Keep Presses Running",
          effectsText: "-20 Yuan, +5 Unity, +4 Literacy",
          delta: { treasury: -20, unity: 5, literacy: 4 },
          dispatch: "Newsprint reaches inland students without interruption."
        },
        {
          label: "Refuse & Rally Local Chamber of Commerce",
          effectsText: "+7 Tax Authority, +5 Enthusiasm, -4 Unity",
          delta: { taxAuthority: 7, enthusiasm: 5, unity: -4 },
          dispatch: "Merchants back the central tariff code, forcing the checkpoint to stand down."
        }
      ]
    },
    {
      id: "dyn_night_schools",
      kicker: "EDUCATION CHRONICLE",
      title: "Workers' Evening Literacy Schools Open",
      dateLabel: "",
      body: "University volunteers set up lantern-lit baihua reading rooms beside railway depots and textile mills.",
      choices: [
        {
          label: "Fund Lanterns, Chalk & Primers",
          effectsText: "+8 Literacy, +6 Enthusiasm, -15 Yuan",
          delta: { literacy: 8, enthusiasm: 6, treasury: -15 },
          dispatch: "Hundreds of railway workers read their first broadsheet by lantern light."
        },
        {
          label: "Invite Provincial Delegates to Speak",
          effectsText: "+7 Unity, +4 Literacy",
          delta: { unity: 7, literacy: 4 },
          dispatch: "Evening lectures bridge the divide between assembly halls and street life."
        }
      ]
    },
    {
      id: "dyn_press_censor",
      kicker: "EDITORIAL CRISIS",
      title: "Police Inspector Visits the Printshop",
      dateLabel: "",
      body: "An inspector demands the removal of a sharp cartoon mocking warlord tax collectors before the morning press run.",
      choices: [
        {
          label: "Print a Clever Allegory (Editorial Compromise)",
          effectsText: "+5 Literacy, +4 Unity",
          delta: { literacy: 5, unity: 4 },
          dispatch: "Readers chuckle at the disguised fable; the press stays open and respected."
        },
        {
          label: "Run the Uncut Broadsheet & Distribute at Dawn",
          effectsText: "+9 Enthusiasm, +5 Literacy, -5 Tax Authority",
          delta: { enthusiasm: 9, literacy: 5, taxAuthority: -5 },
          dispatch: "Students smuggle out the entire edition before dawn, electrifying the campuses."
        }
      ]
    }
  ];

  // src/state/simulation.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, Math.round(v)));
  }
  var GameSimulation = class extends eventemitter3_default {
    screen = "title";
    turnIndex = 0;
    taxAuthority = 55;
    literacy = 24;
    unity = 38;
    enthusiasm = 25;
    treasury = 120;
    actionPoints = 3;
    maxActionPoints = 3;
    selectedProvinceId = "shanghai";
    activeEvent = null;
    outcome = "none";
    provinces = createInitialProvinces();
    rails = createInitialRails();
    lastDispatch = null;
    dynamicCursor = 0;
    debatesHeld = 0;
    rngState = 191104;
    constructor() {
      super();
    }
    nextRand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967296;
    }
    reset(startPlaying) {
      this.screen = startPlaying ? "playing" : "title";
      this.turnIndex = 0;
      this.taxAuthority = 55;
      this.literacy = 24;
      this.unity = 38;
      this.enthusiasm = 25;
      this.treasury = 120;
      this.actionPoints = this.maxActionPoints;
      this.selectedProvinceId = "shanghai";
      this.activeEvent = null;
      this.outcome = "none";
      this.provinces = createInitialProvinces();
      this.rails = createInitialRails();
      this.dynamicCursor = 0;
      this.debatesHeld = 0;
      this.rngState = 191104;
      this.lastDispatch = startPlaying ? {
        title: "Xinhai Dawn \u2022 1911 Q4",
        body: "Select any province to build rail links, publish baihua journals, secure Safe Passage permits, or hold university debates.",
        isAlert: false
      } : null;
      this.emitState();
    }
    startGame() {
      if (this.screen === "playing") return;
      this.reset(true);
      this.emit("sound", "turn");
    }
    selectProvince(id) {
      if (id !== null && !this.provinces.some((p) => p.id === id)) return;
      this.selectedProvinceId = id;
      if (id !== null) {
        this.emit("sound", "click");
      }
      this.emitState();
    }
    getProvince(id) {
      return this.provinces.find((p) => p.id === id);
    }
    getConnectedRails(provinceId) {
      return this.rails.filter((r) => r.from === provinceId || r.to === provinceId);
    }
    countBuiltRailsFor(provinceId) {
      return this.rails.filter(
        (r) => r.built && (r.from === provinceId || r.to === provinceId)
      ).length;
    }
    computeFragmentation() {
      let points = 0;
      for (const p of this.provinces) {
        if (p.status === "warlord") points += 14;
        else if (p.status === "contested") points += 4;
      }
      if (this.taxAuthority < 40) {
        points += Math.round((40 - this.taxAuthority) * 0.5);
      }
      return clamp(points, 0, 100);
    }
    computeScore() {
      const railsBuilt = this.rails.filter((r) => r.built).length;
      const pressesBuilt = this.provinces.filter((p) => p.hasPress).length;
      const loyalCount = this.provinces.filter((p) => p.status === "loyal").length;
      const raw = this.unity * 6 + this.literacy * 6 + this.enthusiasm * 3 + this.taxAuthority * 2 + railsBuilt * 40 + pressesBuilt * 35 + loyalCount * 30 - this.computeFragmentation() * 4;
      return Math.max(0, Math.round(raw));
    }
    getSnapshot() {
      const frag = this.computeFragmentation();
      const railsBuilt = this.rails.filter((r) => r.built).length;
      const pressesBuilt = this.provinces.filter((p) => p.hasPress).length;
      return {
        screen: this.screen,
        turnIndex: this.turnIndex,
        totalTurns: TIMELINE_LABELS.length,
        dateLabel: TIMELINE_LABELS[Math.min(this.turnIndex, TIMELINE_LABELS.length - 1)],
        taxAuthority: this.taxAuthority,
        literacy: this.literacy,
        unity: this.unity,
        enthusiasm: this.enthusiasm,
        fragmentation: frag,
        treasury: this.treasury,
        actionPoints: this.actionPoints,
        maxActionPoints: this.maxActionPoints,
        selectedProvinceId: this.selectedProvinceId,
        activeEvent: this.activeEvent,
        outcome: this.outcome,
        score: this.computeScore(),
        lives: Math.max(0, this.provinces.filter((p) => p.status !== "warlord").length),
        railsBuilt,
        pressesBuilt,
        debatesHeld: this.debatesHeld,
        provinces: this.provinces.map((p) => ({ ...p })),
        rails: this.rails.map((r) => ({ ...r })),
        lastDispatch: this.lastDispatch ? { ...this.lastDispatch } : null
      };
    }
    canAct() {
      return this.screen === "playing" && !this.activeEvent && this.actionPoints > 0;
    }
    buildRail(railId) {
      if (!this.canAct()) return false;
      const rail = this.rails.find((r) => r.id === railId);
      if (!rail || rail.built || this.treasury < rail.cost) return false;
      this.treasury -= rail.cost;
      this.actionPoints -= 1;
      rail.built = true;
      this.taxAuthority = clamp(this.taxAuthority + 6, 0, 100);
      this.unity = clamp(this.unity + 5, 0, 100);
      this.literacy = clamp(this.literacy + 2, 0, 100);
      const targetId = this.selectedProvinceId === rail.from ? rail.to : rail.from;
      const fromName = this.getProvince(rail.from)?.name ?? rail.from;
      const toName = this.getProvince(rail.to)?.name ?? rail.to;
      this.lastDispatch = {
        title: `${rail.name} Opened`,
        body: `Rail link completed between ${fromName} and ${toName}. +6 Tax Authority, +5 Unity, +2 Literacy.`,
        isAlert: false
      };
      this.emit("sound", "rail");
      this.emit("mapEffect", {
        provinceId: targetId,
        text: `+6 Tax  +5 Unity`,
        color: "#1F6E6C",
        kind: "rail",
        railId: rail.id
      });
      this.emitState();
      return true;
    }
    publishJournal(provinceId, stance) {
      if (!this.canAct()) return false;
      const prov = this.getProvince(provinceId);
      const cost = 20;
      if (!prov || this.treasury < cost) return false;
      this.treasury -= cost;
      this.actionPoints -= 1;
      prov.hasPress = true;
      prov.pressBold = stance === "bold";
      const railBonus = Math.min(3, this.countBuiltRailsFor(provinceId));
      if (stance === "bold") {
        const litGain = 9 + railBonus;
        const enthGain = 8;
        const unityGain = 4;
        this.literacy = clamp(this.literacy + litGain, 0, 100);
        this.enthusiasm = clamp(this.enthusiasm + enthGain, 0, 100);
        this.unity = clamp(this.unity + unityGain, 0, 100);
        let raided = false;
        if (prov.status !== "loyal" && prov.safePassageTurns <= 0) {
          const risk = prov.status === "warlord" ? 0.55 : 0.3;
          if (this.nextRand() < risk) {
            raided = true;
            prov.hasPress = false;
            this.taxAuthority = clamp(this.taxAuthority - 3, 0, 100);
          }
        }
        if (raided) {
          this.lastDispatch = {
            title: `Press Raided in ${prov.name}!`,
            body: `Bold broadsheets sparked +${litGain} Literacy & +${enthGain} Enthusiasm before garrison police smashed the typeset. Secure Safe Passage next time!`,
            isAlert: true
          };
          this.emit("sound", "raid");
          this.emit("mapEffect", {
            provinceId,
            text: `RAIDED! +${litGain} Lit`,
            color: "#B83B2A",
            kind: "raid"
          });
        } else {
          this.lastDispatch = {
            title: `Bold Baihua Edition in ${prov.name}`,
            body: `Student presses circulated crisp critiques along ${railBonus} rail links. +${litGain} Literacy, +${enthGain} Enthusiasm, +${unityGain} Unity.`,
            isAlert: false
          };
          this.emit("sound", "press");
          this.emit("mapEffect", {
            provinceId,
            text: `+${litGain} Lit  +${enthGain} Enth`,
            color: "#C88A36",
            kind: "press"
          });
        }
      } else {
        const litGain = 5 + Math.floor(railBonus / 2);
        const enthGain = 3;
        const unityGain = 4;
        this.literacy = clamp(this.literacy + litGain, 0, 100);
        this.enthusiasm = clamp(this.enthusiasm + enthGain, 0, 100);
        this.unity = clamp(this.unity + unityGain, 0, 100);
        this.lastDispatch = {
          title: `Editorial Compromise in ${prov.name}`,
          body: `Measured civic essays escaped censorship and kept the press running safely. +${litGain} Literacy, +${unityGain} Unity.`,
          isAlert: false
        };
        this.emit("sound", "press");
        this.emit("mapEffect", {
          provinceId,
          text: `+${litGain} Lit  +${unityGain} Unity`,
          color: "#C88A36",
          kind: "press"
        });
      }
      this.checkInstantDefeat();
      this.emitState();
      return true;
    }
    negotiateSafePassage(provinceId) {
      if (!this.canAct()) return false;
      const prov = this.getProvince(provinceId);
      const yuanCost = 15;
      const taxCost = 5;
      if (!prov || this.treasury < yuanCost || this.taxAuthority <= taxCost) return false;
      this.treasury -= yuanCost;
      this.taxAuthority = clamp(this.taxAuthority - taxCost, 0, 100);
      this.actionPoints -= 1;
      prov.safePassageTurns = 3;
      this.unity = clamp(this.unity + 3, 0, 100);
      this.lastDispatch = {
        title: `Safe Passage Sealed in ${prov.name}`,
        body: `Traded railway tax shares (-5 Tax Auth, -\xA515) with the governor. Presses and rails in ${prov.name} are shielded from raids for 3 turns.`,
        isAlert: false
      };
      this.emit("sound", "permit");
      this.emit("mapEffect", {
        provinceId,
        text: `Safe Passage (3T)`,
        color: "#1F6E6C",
        kind: "permit"
      });
      this.emitState();
      return true;
    }
    hostPublicDebate(provinceId) {
      if (!this.canAct()) return false;
      const prov = this.getProvince(provinceId);
      const cost = 10;
      if (!prov || !prov.hasUniversity || this.treasury < cost) return false;
      this.treasury -= cost;
      this.actionPoints -= 1;
      this.debatesHeld += 1;
      const pressBonus = prov.hasPress ? 3 : 0;
      const enthGain = 10 + pressBonus;
      const unityGain = 7;
      const litGain = 4;
      this.enthusiasm = clamp(this.enthusiasm + enthGain, 0, 100);
      this.unity = clamp(this.unity + unityGain, 0, 100);
      this.literacy = clamp(this.literacy + litGain, 0, 100);
      let swayed = false;
      if (prov.status === "contested" && this.enthusiasm >= 45) {
        prov.status = "loyal";
        swayed = true;
      }
      this.lastDispatch = {
        title: `Open-Air Debate at ${prov.name} Steps`,
        body: swayed ? `Students and citizens packed the university steps! +${enthGain} Enthusiasm, +${unityGain} Unity, and ${prov.name} declares Constitutional Loyalty!` : `Spirited speeches echoed across ${prov.name}'s university steps. +${enthGain} Enthusiasm, +${unityGain} Unity, +${litGain} Literacy.`,
        isAlert: false
      };
      this.emit("sound", "debate");
      this.emit("mapEffect", {
        provinceId,
        text: `+${enthGain} Enth  +${unityGain} Unity`,
        color: "#C45A2D",
        kind: "debate"
      });
      this.emitState();
      return true;
    }
    conveneAssembly(provinceId) {
      if (!this.canAct()) return false;
      const prov = this.getProvince(provinceId);
      const cost = 35;
      if (!prov || prov.status === "loyal" || this.treasury < cost) return false;
      this.treasury -= cost;
      this.actionPoints -= 1;
      const prevStatus = prov.status;
      prov.status = prevStatus === "warlord" ? "contested" : "loyal";
      this.unity = clamp(this.unity + 6, 0, 100);
      this.taxAuthority = clamp(this.taxAuthority + 4, 0, 100);
      this.lastDispatch = {
        title: `Provincial Assembly in ${prov.name}`,
        body: prov.status === "loyal" ? `${prov.name}'s delegates ratify the Constitutional Compact! +6 Unity, +4 Tax Authority.` : `Civic delegates in ${prov.name} curb warlord control\u2014province is now Contested (+6 Unity, +4 Tax Authority).`,
        isAlert: false
      };
      this.emit("sound", "permit");
      this.emit("mapEffect", {
        provinceId,
        text: prov.status === "loyal" ? `Constitutional!` : `Contested!`,
        color: "#1F6E6C",
        kind: "assembly"
      });
      this.emitState();
      return true;
    }
    endTurn() {
      if (this.screen !== "playing" || this.activeEvent) return;
      let income = 0;
      const builtRails = this.rails.filter((r) => r.built).length;
      const taxMultiplier = 0.45 + this.taxAuthority / 100 * 0.75;
      for (const p of this.provinces) {
        if (p.status === "loyal") income += p.taxYield;
        else if (p.status === "contested") income += Math.round(p.taxYield * 0.55);
        else income += Math.round(p.taxYield * 0.15);
        if (p.safePassageTurns > 0) {
          p.safePassageTurns -= 1;
        }
      }
      const railDividend = builtRails * 7;
      const totalIncome = Math.round((income + railDividend) * taxMultiplier);
      this.treasury += totalIncome;
      const activePresses = this.provinces.filter((p) => p.hasPress).length;
      if (activePresses > 0) {
        this.literacy = clamp(this.literacy + Math.min(4, activePresses), 0, 100);
      }
      let raidNote = "";
      if (this.taxAuthority < 45) {
        const pressure = (45 - this.taxAuthority) / 45;
        this.taxAuthority = clamp(this.taxAuthority - Math.ceil(pressure * 4), 0, 100);
        const candidates = this.provinces.filter(
          (p) => p.status !== "warlord" && p.safePassageTurns <= 0
        );
        if (candidates.length > 0 && this.nextRand() < 0.35 + pressure * 0.45) {
          const contested = candidates.filter((p) => p.status === "contested");
          const pool = contested.length > 0 ? contested : candidates;
          const target = pool[Math.floor(this.nextRand() * pool.length)];
          if (target.status === "contested") {
            target.status = "warlord";
            if (target.hasPress) target.hasPress = false;
            this.unity = clamp(this.unity - 6, 0, 100);
            raidNote = ` Low tax authority let warlords splinter ${target.name}!`;
          } else {
            target.status = "contested";
            this.unity = clamp(this.unity - 4, 0, 100);
            raidNote = ` Regional commanders challenged authority in ${target.name}!`;
          }
          this.emit("sound", "raid");
          this.emit("mapEffect", {
            provinceId: target.id,
            text: target.status === "warlord" ? "SPLINTERED!" : "CONTESTED!",
            color: "#B83B2A",
            kind: "raid"
          });
        }
      } else {
        this.taxAuthority = clamp(this.taxAuthority - 1, 0, 100);
      }
      this.turnIndex += 1;
      this.actionPoints = this.maxActionPoints;
      if (this.checkInstantDefeat()) {
        this.emitState();
        return;
      }
      if (this.turnIndex >= TIMELINE_LABELS.length - 1) {
        this.screen = "gameover";
        if (this.unity >= 60 && this.literacy >= 60 && this.computeFragmentation() < 100 && this.taxAuthority > 0) {
          this.outcome = "victory";
          this.emit("sound", "victory");
        } else {
          this.outcome = "defeat_goals";
          this.emit("sound", "raid");
        }
        this.emitState();
        return;
      }
      this.lastDispatch = {
        title: `Quarter Closed \u2022 +\xA5${totalIncome} Revenue`,
        body: `Collected \xA5${totalIncome} across provinces & ${builtRails} rail lines.${raidNote}`,
        isAlert: raidNote.length > 0
      };
      const scripted = SCRIPTED_EVENTS.find((e) => e.triggerTurn === this.turnIndex);
      if (scripted) {
        this.activeEvent = { ...scripted };
      } else if (this.turnIndex % 2 === 0) {
        const dyn = DYNAMIC_EVENTS[this.dynamicCursor % DYNAMIC_EVENTS.length];
        this.dynamicCursor += 1;
        this.activeEvent = {
          ...dyn,
          dateLabel: TIMELINE_LABELS[this.turnIndex]
        };
      }
      if (!raidNote) {
        this.emit("sound", "turn");
      }
      this.emitState();
    }
    resolveEventChoice(choiceIndex) {
      if (!this.activeEvent) return;
      const choice = this.activeEvent.choices[choiceIndex];
      if (!choice) return;
      const d = choice.delta;
      if (d.taxAuthority) this.taxAuthority = clamp(this.taxAuthority + d.taxAuthority, 0, 100);
      if (d.literacy) this.literacy = clamp(this.literacy + d.literacy, 0, 100);
      if (d.unity) this.unity = clamp(this.unity + d.unity, 0, 100);
      if (d.enthusiasm) this.enthusiasm = clamp(this.enthusiasm + d.enthusiasm, 0, 100);
      if (d.treasury) this.treasury = Math.max(0, this.treasury + d.treasury);
      if (d.loyalProvinceId) {
        const p = this.getProvince(d.loyalProvinceId);
        if (p) p.status = "loyal";
      }
      if (d.warlordProvinceId) {
        const p = this.getProvince(d.warlordProvinceId);
        if (p && p.safePassageTurns <= 0) {
          p.status = p.status === "loyal" ? "contested" : "warlord";
        }
      }
      this.lastDispatch = {
        title: this.activeEvent.title,
        body: choice.dispatch,
        isAlert: false
      };
      this.activeEvent = null;
      this.checkInstantDefeat();
      this.emit("sound", "click");
      this.emitState();
    }
    checkInstantDefeat() {
      if (this.taxAuthority <= 0) {
        this.screen = "gameover";
        this.outcome = "defeat_tax";
        this.emit("sound", "raid");
        return true;
      }
      if (this.computeFragmentation() >= 100) {
        this.screen = "gameover";
        this.outcome = "defeat_warlord";
        this.emit("sound", "raid");
        return true;
      }
      return false;
    }
    emitState() {
      this.emit("stateChanged", this.getSnapshot());
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    onHoverProvince;
    mapImage;
    railGraphics;
    provinceVisuals = /* @__PURE__ */ new Map();
    trainVisuals = /* @__PURE__ */ new Map();
    mistPuffs = [];
    steamParticles = [];
    mapLeft = 0;
    mapTop = 0;
    mapWidth = 1280;
    mapHeight = 720;
    mapScale = 1;
    pulseTime = 0;
    steamTimer = 0;
    boundStateHandler;
    boundEffectHandler;
    boundResizeHandler;
    constructor() {
      super({ key: "MapScene" });
    }
    bindSimulation(sim, onHoverProvince) {
      this.sim = sim;
      this.onHoverProvince = onHoverProvince;
    }
    preload() {
      if (!this.textures.exists("china_map")) {
        this.load.image("china_map", "assets/backgrounds/china_map.png");
      }
      if (!this.textures.exists("hub_icons")) {
        this.load.spritesheet("hub_icons", "assets/sprites/hub_icons_4x1.png", {
          frameWidth: 512,
          frameHeight: 512
        });
      }
      if (!this.textures.exists("locomotive")) {
        this.load.image("locomotive", "assets/sprites/locomotive.png");
      }
      if (!this.textures.exists("permit_seal")) {
        this.load.image("permit_seal", "assets/sprites/permit_seal.png");
      }
    }
    create() {
      this.provinceVisuals.clear();
      this.trainVisuals.clear();
      this.mistPuffs = [];
      this.steamParticles = [];
      this.pulseTime = 0;
      this.steamTimer = 0;
      this.mapImage = this.add.image(0, 0, "china_map").setOrigin(0.5, 0.5).setDepth(0);
      for (let i = 0; i < 5; i++) {
        const puff = this.add.ellipse(
          import_phaser.default.Math.Between(100, 1100),
          import_phaser.default.Math.Between(120, 620),
          import_phaser.default.Math.Between(180, 320),
          import_phaser.default.Math.Between(40, 75),
          16249315,
          0.14
        ).setDepth(1);
        this.mistPuffs.push({
          gfx: puff,
          speedX: 4 + i * 1.8,
          baseAlpha: 0.1 + i % 3 * 0.03
        });
      }
      this.railGraphics = this.add.graphics().setDepth(2);
      const snap = this.sim.getSnapshot();
      for (const prov of snap.provinces) {
        this.createProvinceVisual(prov);
      }
      this.layoutMap(this.scale.width, this.scale.height);
      this.syncVisuals(snap);
      this.boundStateHandler = (s) => this.syncVisuals(s);
      this.boundEffectHandler = (ev) => this.spawnMapEffect(ev);
      this.boundResizeHandler = (gameSize) => this.layoutMap(gameSize.width, gameSize.height);
      this.sim.on("stateChanged", this.boundStateHandler);
      this.sim.on("mapEffect", this.boundEffectHandler);
      this.scale.on("resize", this.boundResizeHandler);
      this.events.once("shutdown", () => {
        if (this.boundStateHandler) this.sim.off("stateChanged", this.boundStateHandler);
        if (this.boundEffectHandler) this.sim.off("mapEffect", this.boundEffectHandler);
        if (this.boundResizeHandler) this.scale.off("resize", this.boundResizeHandler);
      });
    }
    createProvinceVisual(prov) {
      const container = this.add.container(0, 0).setDepth(5);
      const glowRing = this.add.circle(0, 0, 31, 13142582, 0.28).setVisible(false);
      const selectionRing = this.add.circle(0, 0, 27, 2059884, 0).setStrokeStyle(3, 2059884, 0.95).setVisible(false);
      const statusDisc = this.add.circle(0, 0, 22, 16183264, 0.94).setStrokeStyle(2.5, 1973274, 0.9);
      const warlordHatch = this.add.graphics().setVisible(false);
      warlordHatch.lineStyle(1.5, 9054235, 0.45);
      for (let d = -16; d <= 16; d += 6) {
        warlordHatch.lineBetween(-14, d, 14, d - 8);
      }
      const mainIcon = this.add.sprite(0, 0, "hub_icons", 0).setOrigin(0.5, 0.745).setScale(0.145);
      const pressBadge = this.add.sprite(24, -17, "hub_icons", 1).setOrigin(0.5, 0.745).setScale(0.088).setVisible(false);
      const uniBadge = this.add.sprite(-24, -17, "hub_icons", 2).setOrigin(0.5, 0.745).setScale(0.088).setVisible(false);
      const permitBadge = this.add.sprite(24, 15, "permit_seal").setOrigin(0.5, 0.5).setScale(0.105).setVisible(false);
      const shortName = prov.name.replace(" (Wuchang)", "").replace(" (Canton)", "");
      const labelText = this.add.text(0, 31, shortName, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#1E1C1A"
      }).setOrigin(0.5, 0.5);
      const padX = 12;
      const labelBg = this.add.rectangle(0, 31, labelText.width + padX, 20, 16183264, 0.92).setStrokeStyle(1.2, 1973274, 0.65);
      container.add([
        glowRing,
        selectionRing,
        statusDisc,
        warlordHatch,
        mainIcon,
        pressBadge,
        uniBadge,
        permitBadge,
        labelBg,
        labelText
      ]);
      const hitZone = new import_phaser.default.Geom.Circle(0, 0, 28);
      container.setInteractive(hitZone, import_phaser.default.Geom.Circle.Contains);
      container.input.cursor = "pointer";
      container.on("pointerdown", () => {
        const snap = this.sim.getSnapshot();
        if (snap.screen !== "playing" || snap.activeEvent) return;
        this.sim.selectProvince(prov.id);
      });
      container.on("pointerover", (pointer) => {
        container.setScale(this.getNodeScale() * 1.09);
        const current = this.sim.getProvince(prov.id) ?? prov;
        const ev = pointer.event;
        this.onHoverProvince?.(current, ev?.clientX ?? pointer.x, ev?.clientY ?? pointer.y);
      });
      container.on("pointermove", (pointer) => {
        const current = this.sim.getProvince(prov.id) ?? prov;
        const ev = pointer.event;
        this.onHoverProvince?.(current, ev?.clientX ?? pointer.x, ev?.clientY ?? pointer.y);
      });
      container.on("pointerout", () => {
        container.setScale(this.getNodeScale());
        this.onHoverProvince?.(null, 0, 0);
      });
      this.provinceVisuals.set(prov.id, {
        id: prov.id,
        container,
        glowRing,
        selectionRing,
        statusDisc,
        warlordHatch,
        mainIcon,
        pressBadge,
        uniBadge,
        permitBadge,
        labelBg,
        labelText
      });
    }
    getNodeScale() {
      return import_phaser.default.Math.Clamp(this.mapScale * 1.38, 0.68, 1.08);
    }
    toScreenPos(nx, ny) {
      return {
        x: this.mapLeft + nx * this.mapWidth,
        y: this.mapTop + ny * this.mapHeight
      };
    }
    layoutMap(viewW, viewH) {
      if (!this.mapImage) return;
      const texW = 2048;
      const texH = 1024;
      const isCompact = viewW < 900;
      const isShort = viewH < 460;
      const rightCardW = isShort ? 268 : isCompact ? 280 : 336;
      const topHudH = isShort ? 52 : 68;
      const bottomBarH = isShort ? 10 : 40;
      const openH = Math.max(220, viewH - topHudH - bottomBarH - 28);
      const scaleCover = Math.max(viewW / texW, viewH / texH);
      const minScaleForEastMargin = (rightCardW + 58) / ((1 - 0.805) * texW);
      const maxScaleForHeight = openH / ((0.865 - 0.275) * texH);
      this.mapScale = Math.max(scaleCover, Math.min(minScaleForEastMargin, maxScaleForHeight));
      this.mapWidth = texW * this.mapScale;
      this.mapHeight = texH * this.mapScale;
      const targetRightEdge = viewW - rightCardW - 56;
      let left = targetRightEdge - 0.805 * this.mapWidth;
      const targetMidY = topHudH + openH * 0.5;
      let top = targetMidY - 0.57 * this.mapHeight;
      left = import_phaser.default.Math.Clamp(left, viewW - this.mapWidth, 0);
      top = import_phaser.default.Math.Clamp(top, viewH - this.mapHeight, 0);
      this.mapLeft = left;
      this.mapTop = top;
      this.mapImage.setPosition(left + this.mapWidth / 2, top + this.mapHeight / 2).setDisplaySize(this.mapWidth, this.mapHeight);
      const snap = this.sim.getSnapshot();
      const nodeScale = this.getNodeScale();
      for (const prov of snap.provinces) {
        const vis = this.provinceVisuals.get(prov.id);
        if (!vis) continue;
        const pos = this.toScreenPos(prov.nx, prov.ny);
        vis.container.setPosition(pos.x, pos.y).setScale(nodeScale);
      }
      this.drawRails(snap);
    }
    syncVisuals(snap) {
      if (!this.railGraphics) return;
      this.drawRails(snap);
      for (const prov of snap.provinces) {
        const vis = this.provinceVisuals.get(prov.id);
        if (!vis) continue;
        const isSelected = snap.selectedProvinceId === prov.id && snap.screen === "playing";
        vis.selectionRing.setVisible(isSelected);
        vis.glowRing.setVisible(prov.hasPress);
        vis.pressBadge.setVisible(prov.hasPress);
        vis.uniBadge.setVisible(prov.hasUniversity);
        vis.permitBadge.setVisible(prov.safePassageTurns > 0);
        vis.warlordHatch.setVisible(prov.status === "warlord");
        if (prov.status === "warlord") {
          vis.statusDisc.setFillStyle(15060934, 0.94).setStrokeStyle(2.5, 12073770, 1);
          vis.mainIcon.setFrame(3).setScale(0.148);
        } else if (prov.status === "contested") {
          vis.statusDisc.setFillStyle(16115660, 0.94).setStrokeStyle(2.5, 13142582, 1);
          vis.mainIcon.setFrame(0).setScale(0.142);
        } else {
          vis.statusDisc.setFillStyle(16183264, 0.95).setStrokeStyle(2.5, 2059884, 1);
          vis.mainIcon.setFrame(0).setScale(0.145);
        }
      }
      const builtRailIds = new Set(snap.rails.filter((r) => r.built).map((r) => r.id));
      for (const [id, train] of this.trainVisuals.entries()) {
        if (!builtRailIds.has(id)) {
          train.sprite.destroy();
          this.trainVisuals.delete(id);
        }
      }
      for (const rail of snap.rails) {
        if (rail.built && !this.trainVisuals.has(rail.id)) {
          const sprite = this.add.sprite(0, 0, "locomotive").setDepth(4).setScale(0.14);
          this.trainVisuals.set(rail.id, {
            railId: rail.id,
            sprite,
            t: Math.random(),
            dir: Math.random() > 0.5 ? 1 : -1,
            speed: 0.14 + Math.random() * 0.06
          });
        }
      }
    }
    drawRails(snap) {
      this.railGraphics.clear();
      const provMap = new Map(snap.provinces.map((p) => [p.id, p]));
      for (const rail of snap.rails) {
        const p1 = provMap.get(rail.from);
        const p2 = provMap.get(rail.to);
        if (!p1 || !p2) continue;
        const a = this.toScreenPos(p1.nx, p1.ny);
        const b = this.toScreenPos(p2.nx, p2.ny);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 1) continue;
        const ux = dx / dist;
        const uy = dy / dist;
        const nx = -uy;
        const ny = ux;
        if (rail.built) {
          this.railGraphics.lineStyle(2, 4866875, 0.65);
          const step = 11;
          for (let d = 18; d < dist - 18; d += step) {
            const cx = a.x + ux * d;
            const cy = a.y + uy * d;
            this.railGraphics.lineBetween(cx - nx * 4.5, cy - ny * 4.5, cx + nx * 4.5, cy + ny * 4.5);
          }
          this.railGraphics.lineStyle(2.4, 2059884, 0.95);
          this.railGraphics.lineBetween(a.x + nx * 2.2, a.y + ny * 2.2, b.x + nx * 2.2, b.y + ny * 2.2);
          this.railGraphics.lineBetween(a.x - nx * 2.2, a.y - ny * 2.2, b.x - nx * 2.2, b.y - ny * 2.2);
        } else {
          this.railGraphics.lineStyle(1.8, 4866875, 0.36);
          const dash = 8;
          const gap = 8;
          for (let d = 22; d < dist - 22; d += dash + gap) {
            const dEnd = Math.min(d + dash, dist - 22);
            this.railGraphics.lineBetween(
              a.x + ux * d,
              a.y + uy * d,
              a.x + ux * dEnd,
              a.y + uy * dEnd
            );
          }
        }
      }
    }
    spawnMapEffect(ev) {
      const prov = this.sim.getProvince(ev.provinceId);
      if (!prov) return;
      const pos = this.toScreenPos(prov.nx, prov.ny);
      const hexNum = parseInt(ev.color.replace("#", ""), 16);
      const ring = this.add.circle(pos.x, pos.y, 18, hexNum, 0.16).setStrokeStyle(3, hexNum, 0.9).setDepth(7);
      this.tweens.add({
        targets: ring,
        scale: 2.5,
        alpha: 0,
        duration: 650,
        ease: "Cubic.easeOut",
        onComplete: () => ring.destroy()
      });
      const txt = this.add.text(pos.x, pos.y - 28, ev.text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#FDF8EE",
        backgroundColor: ev.color,
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5, 0.5).setDepth(8);
      this.tweens.add({
        targets: txt,
        y: pos.y - 72,
        alpha: 0,
        duration: 1350,
        ease: "Quad.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs, 50) / 1e3;
      this.pulseTime += dt;
      this.steamTimer += dt;
      const viewW = this.scale.width;
      for (const m of this.mistPuffs) {
        m.gfx.x += m.speedX * dt;
        m.gfx.alpha = m.baseAlpha + Math.sin(this.pulseTime * 0.7 + m.speedX) * 0.03;
        if (m.gfx.x - m.gfx.width / 2 > viewW + 40) {
          m.gfx.x = -m.gfx.width / 2 - 20;
        }
      }
      const glowScale = 1 + Math.sin(this.pulseTime * 3) * 0.12;
      const selScale = 1 + Math.sin(this.pulseTime * 4.2) * 0.08;
      for (const vis of this.provinceVisuals.values()) {
        if (vis.glowRing.visible) vis.glowRing.setScale(glowScale);
        if (vis.selectionRing.visible) vis.selectionRing.setScale(selScale);
      }
      const snap = this.sim.getSnapshot();
      const provMap = new Map(snap.provinces.map((p) => [p.id, p]));
      const spawnSteam = this.steamTimer >= 0.28;
      if (spawnSteam) this.steamTimer = 0;
      const locoScale = import_phaser.default.Math.Clamp(this.mapScale * 0.21, 0.11, 0.19);
      for (const train of this.trainVisuals.values()) {
        const rail = snap.rails.find((r) => r.id === train.railId);
        if (!rail) continue;
        const p1 = provMap.get(rail.from);
        const p2 = provMap.get(rail.to);
        if (!p1 || !p2) continue;
        train.t += train.dir * train.speed * dt;
        if (train.t >= 0.88) {
          train.t = 0.88;
          train.dir = -1;
        } else if (train.t <= 0.12) {
          train.t = 0.12;
          train.dir = 1;
        }
        const a = this.toScreenPos(p1.nx, p1.ny);
        const b = this.toScreenPos(p2.nx, p2.ny);
        const x = import_phaser.default.Math.Linear(a.x, b.x, train.t);
        const y = import_phaser.default.Math.Linear(a.y, b.y, train.t);
        const vx = (b.x - a.x) * train.dir;
        train.sprite.setPosition(x, y - 4).setScale(locoScale).setFlipX(vx < 0);
        if (spawnSteam && this.steamParticles.length < 24) {
          const puff = this.add.circle(x, y - 10, 3.2, 4866875, 0.35).setDepth(3);
          this.steamParticles.push({
            gfx: puff,
            life: 0,
            maxLife: 0.9,
            vx: (Math.random() - 0.5) * 10,
            vy: -14 - Math.random() * 8
          });
        }
      }
      for (let i = this.steamParticles.length - 1; i >= 0; i--) {
        const p = this.steamParticles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.gfx.destroy();
          this.steamParticles.splice(i, 1);
        } else {
          const frac = p.life / p.maxLife;
          p.gfx.x += p.vx * dt;
          p.gfx.y += p.vy * dt;
          p.gfx.setScale(1 + frac * 1.6);
          p.gfx.setAlpha(0.35 * (1 - frac));
        }
      }
    }
  };

  // src/ui/BroadsheetUI.ts
  var BroadsheetUI = class {
    sim;
    sound;
    topHud = document.getElementById("top-hud");
    bottomBar = document.getElementById("bottom-bar");
    provinceCard = document.getElementById("province-card");
    dispatchToast = document.getElementById("dispatch-toast");
    toastTitle = document.getElementById("toast-title");
    toastBody = document.getElementById("toast-body");
    tooltip = document.getElementById("map-tooltip");
    titleModal = document.getElementById("title-modal");
    eventModal = document.getElementById("event-modal");
    helpModal = document.getElementById("help-modal");
    summaryModal = document.getElementById("summary-modal");
    btnStart = document.getElementById("btn-start");
    btnEndTurn = document.getElementById("btn-end-turn");
    btnMute = document.getElementById("btn-mute");
    btnHelpHud = document.getElementById("btn-help-hud");
    btnCloseHelp = document.getElementById("btn-close-help");
    btnPlayAgain = document.getElementById("btn-play-again");
    hudDate = document.getElementById("hud-date");
    hudTurn = document.getElementById("hud-turn");
    valTax = document.getElementById("val-tax");
    barTax = document.getElementById("bar-tax");
    valLit = document.getElementById("val-lit");
    barLit = document.getElementById("bar-lit");
    valUnity = document.getElementById("val-unity");
    barUnity = document.getElementById("bar-unity");
    valEnth = document.getElementById("val-enth");
    barEnth = document.getElementById("bar-enth");
    valFrag = document.getElementById("val-frag");
    barFrag = document.getElementById("bar-frag");
    valTreasury = document.getElementById("val-treasury");
    valAp = document.getElementById("val-ap");
    showEditorialPicker = false;
    lastSelectedId = null;
    constructor(sim, sound) {
      this.sim = sim;
      this.sound = sound;
      this.bindControls();
      this.sim.on("stateChanged", (snap) => this.render(snap));
      this.render(this.sim.getSnapshot());
    }
    bindControls() {
      this.btnStart.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sim.startGame();
      });
      this.btnEndTurn.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.showEditorialPicker = false;
        this.sim.endTurn();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.sound.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "Audio";
      });
      this.btnHelpHud.addEventListener("click", () => {
        this.sound.play("click");
        this.helpModal.classList.remove("hidden");
      });
      this.btnCloseHelp.addEventListener("click", () => {
        this.sound.play("click");
        this.helpModal.classList.add("hidden");
      });
      this.btnPlayAgain.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.showEditorialPicker = false;
        this.sim.reset(true);
      });
      window.addEventListener("keydown", (e) => {
        const snap = this.sim.getSnapshot();
        if (snap.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.sound.unlockAndStartBgm();
          this.sim.startGame();
        } else if (e.key === "Escape" && !this.helpModal.classList.contains("hidden")) {
          this.helpModal.classList.add("hidden");
        } else if (snap.screen === "playing" && !snap.activeEvent && e.key.toLowerCase() === "e") {
          this.showEditorialPicker = false;
          this.sim.endTurn();
        }
      });
    }
    showHoverTooltip(prov, clientX, clientY) {
      const isCoarse = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
      if (isCoarse || !prov || this.sim.getSnapshot().screen !== "playing") {
        this.tooltip.classList.add("hidden");
        return;
      }
      const statusLabel = prov.status === "loyal" ? "Constitutional" : prov.status === "contested" ? "Contested" : "Warlord-Splintered";
      const tags = [];
      if (prov.hasPress) tags.push("Student Press");
      if (prov.hasUniversity) tags.push("University Steps");
      if (prov.safePassageTurns > 0) tags.push(`Safe Passage (${prov.safePassageTurns}T)`);
      this.tooltip.innerHTML = `<strong>${prov.name}</strong> \u2022 ${statusLabel}<br/>Tax Base: \xA5${prov.taxYield}${tags.length ? `<br/>${tags.join(" \xB7 ")}` : ""}`;
      this.tooltip.classList.remove("hidden");
      const pad = 14;
      const rect = this.tooltip.getBoundingClientRect();
      let x = clientX + pad;
      let y = clientY + pad;
      if (x + rect.width > window.innerWidth - 10) x = clientX - rect.width - pad;
      if (y + rect.height > window.innerHeight - 10) y = clientY - rect.height - pad;
      this.tooltip.style.left = `${Math.max(8, x)}px`;
      this.tooltip.style.top = `${Math.max(8, y)}px`;
    }
    render(snap) {
      if (snap.selectedProvinceId !== this.lastSelectedId) {
        this.showEditorialPicker = false;
        this.lastSelectedId = snap.selectedProvinceId;
      }
      this.btnMute.textContent = this.sound.isMuted() ? "Muted" : "Audio";
      const isPlaying = snap.screen === "playing";
      this.titleModal.classList.toggle("hidden", snap.screen !== "title");
      this.topHud.classList.toggle("hidden", snap.screen === "title");
      this.bottomBar.classList.toggle("hidden", snap.screen === "title");
      this.hudDate.textContent = snap.dateLabel;
      this.hudTurn.textContent = `Term ${Math.min(snap.turnIndex + 1, snap.totalTurns)} / ${snap.totalTurns}`;
      this.valTax.textContent = String(snap.taxAuthority);
      this.barTax.style.width = `${snap.taxAuthority}%`;
      this.valLit.textContent = String(snap.literacy);
      this.barLit.style.width = `${snap.literacy}%`;
      this.valUnity.textContent = String(snap.unity);
      this.barUnity.style.width = `${snap.unity}%`;
      this.valEnth.textContent = String(snap.enthusiasm);
      this.barEnth.style.width = `${snap.enthusiasm}%`;
      this.valFrag.textContent = `${snap.fragmentation}%`;
      this.barFrag.style.width = `${snap.fragmentation}%`;
      this.valTreasury.textContent = `\xA5${snap.treasury}`;
      this.valAp.textContent = `${snap.actionPoints}/${snap.maxActionPoints}`;
      this.btnEndTurn.disabled = !isPlaying || Boolean(snap.activeEvent);
      if (isPlaying && snap.lastDispatch) {
        this.dispatchToast.classList.remove("hidden");
        this.dispatchToast.classList.toggle("alert", snap.lastDispatch.isAlert);
        this.toastTitle.textContent = snap.lastDispatch.title;
        this.toastBody.textContent = snap.lastDispatch.body;
      } else {
        this.dispatchToast.classList.add("hidden");
      }
      if (isPlaying && snap.selectedProvinceId) {
        const prov = snap.provinces.find((p) => p.id === snap.selectedProvinceId);
        if (prov) {
          this.provinceCard.classList.remove("hidden");
          this.renderProvinceCard(snap, prov);
        } else {
          this.provinceCard.classList.add("hidden");
        }
      } else {
        this.provinceCard.classList.add("hidden");
      }
      if (isPlaying && snap.activeEvent) {
        this.renderEventModal(snap);
        this.eventModal.classList.remove("hidden");
      } else {
        this.eventModal.classList.add("hidden");
      }
      if (snap.screen === "gameover") {
        this.renderSummaryModal(snap);
        this.summaryModal.classList.remove("hidden");
      } else {
        this.summaryModal.classList.add("hidden");
      }
    }
    renderProvinceCard(snap, prov) {
      const statusText = prov.status === "loyal" ? "Constitutional" : prov.status === "contested" ? "Contested" : "Warlord-Splintered";
      const statusClass = prov.status === "loyal" ? "status-loyal" : prov.status === "contested" ? "status-contested" : "status-warlord";
      const chips = [`<span class="feature-chip">Tax Base: \xA5${prov.taxYield}</span>`];
      if (prov.hasPress) chips.push('<span class="feature-chip press">Student Press</span>');
      if (prov.hasUniversity) chips.push('<span class="feature-chip uni">University Steps</span>');
      if (prov.safePassageTurns > 0) {
        chips.push(`<span class="feature-chip permit">Safe Passage (${prov.safePassageTurns}T)</span>`);
      }
      const noAp = snap.actionPoints <= 0 || Boolean(snap.activeEvent);
      const connectedRails = this.sim.getConnectedRails(prov.id);
      const unbuiltRails = connectedRails.filter((r) => !r.built);
      const railButtonsHtml = unbuiltRails.map((r) => {
        const otherId = r.from === prov.id ? r.to : r.from;
        const otherName = snap.provinces.find((p) => p.id === otherId)?.name ?? otherId;
        const disabled = noAp || snap.treasury < r.cost;
        return `
          <button class="action-btn" data-action="rail" data-rail-id="${r.id}" ${disabled ? "disabled" : ""}>
            <div class="action-top">
              <span>Build Rail \u2192 ${otherName.replace(" (Wuchang)", "").replace(" (Canton)", "")}</span>
              <span class="action-cost">1 AP \xB7 \xA5${r.cost}</span>
            </div>
            <div class="action-desc">${r.name}: +6 Tax Auth, +5 Unity, +2 Literacy &amp; rail tolls.</div>
          </button>
        `;
      }).join("");
      const canPublish = !noAp && snap.treasury >= 20;
      const canPermit = !noAp && snap.treasury >= 15 && snap.taxAuthority > 5;
      const canDebate = !noAp && prov.hasUniversity && snap.treasury >= 10;
      const canAssembly = !noAp && prov.status !== "loyal" && snap.treasury >= 35;
      const editorialHtml = this.showEditorialPicker ? `
        <div class="editorial-box">
          <div class="editorial-title">Editorial Stance for ${prov.name} (1 AP \xB7 \xA520)</div>
          <button class="action-btn" data-action="publish-bold" ${canPublish ? "" : "disabled"}>
            <div class="action-top">
              <span>Bold Critique</span>
              <span class="action-cost">+9 Lit \xB7 +8 Enth</span>
            </div>
            <div class="action-desc">High impact, but risks warlord press raid if unprotected.</div>
          </button>
          <button class="action-btn" data-action="publish-moderate" ${canPublish ? "" : "disabled"}>
            <div class="action-top">
              <span>Editorial Compromise</span>
              <span class="action-cost">+5 Lit \xB7 +4 Unity</span>
            </div>
            <div class="action-desc">Measured reform essays\u2014safe from raids, builds steady press hub.</div>
          </button>
        </div>
      ` : `
        <button class="action-btn" data-action="open-editorial" ${canPublish ? "" : "disabled"}>
          <div class="action-top">
            <span>Publish Vernacular Journal</span>
            <span class="action-cost">1 AP \xB7 \xA520</span>
          </div>
          <div class="action-desc">Print baihua reform editions (choose Bold Critique or Editorial Compromise).</div>
        </button>
      `;
      this.provinceCard.innerHTML = `
      <div class="card-header">
        <div>
          <div class="prov-title">${prov.name}</div>
          <div class="prov-region">${prov.region}</div>
        </div>
        <div style="display:flex; align-items:center; gap:6px;">
          <span class="status-badge ${statusClass}">${statusText}</span>
          <button class="btn btn-icon" data-action="close-card" type="button" style="min-height:28px; padding:2px 8px;" title="Close">\xD7</button>
        </div>
      </div>

      <div class="prov-badges">${chips.join("")}</div>
      <div class="prov-flavor">${prov.flavor}</div>

      <div class="section-label">Civic &amp; Press Actions</div>
      <div class="action-list">
        ${editorialHtml}

        ${prov.hasUniversity ? `
          <button class="action-btn" data-action="debate" ${canDebate ? "" : "disabled"}>
            <div class="action-top">
              <span>Host Open-Air Public Debate</span>
              <span class="action-cost">1 AP \xB7 \xA510</span>
            </div>
            <div class="action-desc">Rally students on university steps: +10 Enthusiasm, +7 Unity, +4 Literacy.</div>
          </button>
        ` : ""}

        <button class="action-btn" data-action="permit" ${canPermit ? "" : "disabled"}>
          <div class="action-top">
            <span>Trade Tax Share for Safe Passage</span>
            <span class="action-cost">1 AP \xB7 -5 Tax \xB7 \xA515</span>
          </div>
          <div class="action-desc">Governor permit shields presses &amp; rails here from raids for 3 turns (+3 Unity).</div>
        </button>

        ${prov.status !== "loyal" ? `
          <button class="action-btn" data-action="assembly" ${canAssembly ? "" : "disabled"}>
            <div class="action-top">
              <span>Convene Provincial Assembly</span>
              <span class="action-cost">1 AP \xB7 \xA535</span>
            </div>
            <div class="action-desc">Shift ${prov.status === "warlord" ? "Warlord \u2192 Contested" : "Contested \u2192 Constitutional"} (+6 Unity, +4 Tax).</div>
          </button>
        ` : ""}
      </div>

      ${unbuiltRails.length > 0 ? `<div class="section-label">Provincial Rail Corridors</div><div class="action-list">${railButtonsHtml}</div>` : `<div class="section-label">Provincial Rail Corridors</div><div class="action-desc">All rail corridors connected to ${prov.name} are complete!</div>`}
    `;
      this.provinceCard.querySelectorAll("[data-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const action = btn.dataset.action;
          if (action === "close-card") {
            this.sim.selectProvince(null);
          } else if (action === "open-editorial") {
            this.sound.play("click");
            this.showEditorialPicker = true;
            this.renderProvinceCard(this.sim.getSnapshot(), prov);
          } else if (action === "publish-bold") {
            this.showEditorialPicker = false;
            this.sim.publishJournal(prov.id, "bold");
          } else if (action === "publish-moderate") {
            this.showEditorialPicker = false;
            this.sim.publishJournal(prov.id, "moderate");
          } else if (action === "permit") {
            this.sim.negotiateSafePassage(prov.id);
          } else if (action === "debate") {
            this.sim.hostPublicDebate(prov.id);
          } else if (action === "assembly") {
            this.sim.conveneAssembly(prov.id);
          } else if (action === "rail" && btn.dataset.railId) {
            this.sim.buildRail(btn.dataset.railId);
          }
        });
      });
    }
    renderEventModal(snap) {
      const ev = snap.activeEvent;
      if (!ev) return;
      document.getElementById("event-kicker").textContent = ev.kicker;
      document.getElementById("event-title").textContent = ev.title;
      document.getElementById("event-date").textContent = ev.dateLabel || snap.dateLabel;
      document.getElementById("event-body").textContent = ev.body;
      const choicesEl = document.getElementById("event-choices");
      choicesEl.innerHTML = "";
      ev.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.innerHTML = `<span class="choice-label">${choice.label}</span><span class="choice-effects">${choice.effectsText}</span>`;
        btn.addEventListener("click", () => {
          this.sim.resolveEventChoice(idx);
        });
        choicesEl.appendChild(btn);
      });
    }
    renderSummaryModal(snap) {
      const kicker = document.getElementById("summary-kicker");
      const title = document.getElementById("summary-title");
      const sub = document.getElementById("summary-sub");
      const body = document.getElementById("summary-body");
      const stats = document.getElementById("summary-stats");
      if (snap.outcome === "victory") {
        kicker.textContent = "HISTORICAL VICTORY \u2022 1920 Q1";
        title.textContent = "A Modern Republic Awakens";
        sub.textContent = "Ink, Steel, and Constitutional Unity Prevail";
        body.textContent = "From the 1911 Xinhai Revolution to the 1919 May Fourth Movement, your rail corridors, vernacular baihua presses, and open-air university debates forged an enduring civic consciousness across China.";
      } else if (snap.outcome === "defeat_tax") {
        kicker.textContent = `FISCAL COLLAPSE \u2022 ${snap.dateLabel}`;
        title.textContent = "The Central Treasury Falls Silent";
        sub.textContent = "Central Tax Authority Dropped to Zero";
        body.textContent = "Without central tax authority, provincial railways fell into arrears and regional military governors divided customs revenues among rival cliques.";
      } else if (snap.outcome === "defeat_warlord") {
        kicker.textContent = `FRAGMENTATION \u2022 ${snap.dateLabel}`;
        title.textContent = "Splintered by Regional Warlords";
        sub.textContent = "Warlord Fragmentation Reached 100%";
        body.textContent = "Unchecked military cliques seized rail corridors and shuttered student presses across the provinces, fracturing the constitutional Republic.";
      } else {
        kicker.textContent = "ERA ASSESSMENT \u2022 1920 Q1";
        title.textContent = "An Unfinished Republic";
        sub.textContent = "Constitutional or Literacy Goals Unmet";
        body.textContent = "The Republic survived to 1920, yet Constitutional Unity or Vernacular Literacy remained below 60. Expand rail links and vernacular presses earlier to rally the provinces!";
      }
      stats.innerHTML = `
      <div class="summary-stat"><span>Constitutional Unity</span><strong>${snap.unity} / 60</strong></div>
      <div class="summary-stat"><span>Baihua Literacy</span><strong>${snap.literacy} / 60</strong></div>
      <div class="summary-stat"><span>Central Tax Authority</span><strong>${snap.taxAuthority}</strong></div>
      <div class="summary-stat"><span>May Fourth Enthusiasm</span><strong>${snap.enthusiasm}</strong></div>
      <div class="summary-stat"><span>Rail Corridors Built</span><strong>${snap.railsBuilt} / ${snap.rails.length}</strong></div>
      <div class="summary-stat"><span>Republic Score</span><strong>${snap.score}</strong></div>
    `;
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
    const sim = new GameSimulation();
    const sound = new SoundManager();
    void sound.preload();
    sim.on("sound", (sfx) => sound.play(sfx));
    const ui = new BroadsheetUI(sim, sound);
    const mapScene = new MapScene();
    mapScene.bindSimulation(sim, (prov, cx, cy) => ui.showHoverTooltip(prov, cx, cy));
    const host = document.getElementById("phaser-host");
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: host,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#E8DCC6",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [mapScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    const syncWindowState = () => {
      const s = sim.getSnapshot();
      const sel = s.provinces.find((p) => p.id === s.selectedProvinceId) ?? s.provinces[0];
      return {
        screen: s.screen,
        score: s.score,
        lives: s.lives,
        turnIndex: s.turnIndex,
        dateLabel: s.dateLabel,
        taxAuthority: s.taxAuthority,
        literacy: s.literacy,
        unity: s.unity,
        enthusiasm: s.enthusiasm,
        fragmentation: s.fragmentation,
        treasury: s.treasury,
        actionPoints: s.actionPoints,
        selectedProvinceId: s.selectedProvinceId,
        outcome: s.outcome,
        player: { x: sel ? sel.nx : 0.7, y: sel ? sel.ny : 0.6 }
      };
    };
    const handle = {
      get state() {
        return syncWindowState();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          mapScene.update(performance.now(), 16.667);
        }
      },
      pause() {
        game.scene.pause("MapScene");
      },
      resume() {
        game.scene.resume("MapScene");
      },
      selectProvince(id) {
        sim.selectProvince(id);
      },
      endTurn() {
        sim.endTurn();
      },
      startGame() {
        sound.unlockAndStartBgm();
        sim.startGame();
      },
      restartGame() {
        sim.reset(true);
      }
    };
    window.game = handle;
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWxaVmNKSi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL3NvdW5kTWFuYWdlci50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL3dvcmxkRGF0YS50cyIsICIuLi9zcmMvc3RhdGUvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uL3NyYy91aS9Ccm9hZHNoZWV0VUkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4vYXVkaW8vc291bmRNYW5hZ2VyJztcbmltcG9ydCB7IEdhbWVTaW11bGF0aW9uIH0gZnJvbSAnLi9zdGF0ZS9zaW11bGF0aW9uJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgQnJvYWRzaGVldFVJIH0gZnJvbSAnLi91aS9Ccm9hZHNoZWV0VUknO1xuaW1wb3J0IHR5cGUgeyBHYW1lSGFuZGxlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3Igb2ZmbGluZSBTcGVjdHJhbCBmb250cyBiZWZvcmUgcmVuZGVyaW5nIENhbnZhcy9XZWJHTCB0ZXh0XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgd2l0aCBmYWxsYmFjayBzZXJpZlxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBHYW1lU2ltdWxhdGlvbigpO1xuICBjb25zdCBzb3VuZCA9IG5ldyBTb3VuZE1hbmFnZXIoKTtcbiAgdm9pZCBzb3VuZC5wcmVsb2FkKCk7XG5cbiAgc2ltLm9uKCdzb3VuZCcsIChzZngpID0+IHNvdW5kLnBsYXkoc2Z4KSk7XG5cbiAgY29uc3QgdWkgPSBuZXcgQnJvYWRzaGVldFVJKHNpbSwgc291bmQpO1xuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSgpO1xuICBtYXBTY2VuZS5iaW5kU2ltdWxhdGlvbihzaW0sIChwcm92LCBjeCwgY3kpID0+IHVpLnNob3dIb3ZlclRvb2x0aXAocHJvdiwgY3gsIGN5KSk7XG5cbiAgY29uc3QgaG9zdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaGFzZXItaG9zdCcpITtcbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiBob3N0LFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjRThEQ0M2JyxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIFJlZ2lzdGVyIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBpbnNwZWN0aW9uICYgcGxheXRlc3RpbmdcbiAgY29uc3Qgc3luY1dpbmRvd1N0YXRlID0gKCk6IEdhbWVIYW5kbGVbJ3N0YXRlJ10gPT4ge1xuICAgIGNvbnN0IHMgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBzZWwgPSBzLnByb3ZpbmNlcy5maW5kKChwKSA9PiBwLmlkID09PSBzLnNlbGVjdGVkUHJvdmluY2VJZCkgPz8gcy5wcm92aW5jZXNbMF07XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogcy5zY3JlZW4sXG4gICAgICBzY29yZTogcy5zY29yZSxcbiAgICAgIGxpdmVzOiBzLmxpdmVzLFxuICAgICAgdHVybkluZGV4OiBzLnR1cm5JbmRleCxcbiAgICAgIGRhdGVMYWJlbDogcy5kYXRlTGFiZWwsXG4gICAgICB0YXhBdXRob3JpdHk6IHMudGF4QXV0aG9yaXR5LFxuICAgICAgbGl0ZXJhY3k6IHMubGl0ZXJhY3ksXG4gICAgICB1bml0eTogcy51bml0eSxcbiAgICAgIGVudGh1c2lhc206IHMuZW50aHVzaWFzbSxcbiAgICAgIGZyYWdtZW50YXRpb246IHMuZnJhZ21lbnRhdGlvbixcbiAgICAgIHRyZWFzdXJ5OiBzLnRyZWFzdXJ5LFxuICAgICAgYWN0aW9uUG9pbnRzOiBzLmFjdGlvblBvaW50cyxcbiAgICAgIHNlbGVjdGVkUHJvdmluY2VJZDogcy5zZWxlY3RlZFByb3ZpbmNlSWQsXG4gICAgICBvdXRjb21lOiBzLm91dGNvbWUsXG4gICAgICBwbGF5ZXI6IHsgeDogc2VsID8gc2VsLm54IDogMC43LCB5OiBzZWwgPyBzZWwubnkgOiAwLjYgfSxcbiAgICB9O1xuICB9O1xuXG4gIGNvbnN0IGhhbmRsZTogR2FtZUhhbmRsZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgbWFwU2NlbmUudXBkYXRlKHBlcmZvcm1hbmNlLm5vdygpLCAxNi42NjcpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBnYW1lLnNjZW5lLnBhdXNlKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgZ2FtZS5zY2VuZS5yZXN1bWUoJ01hcFNjZW5lJyk7XG4gICAgfSxcbiAgICBzZWxlY3RQcm92aW5jZShpZDogc3RyaW5nIHwgbnVsbCkge1xuICAgICAgc2ltLnNlbGVjdFByb3ZpbmNlKGlkKTtcbiAgICB9LFxuICAgIGVuZFR1cm4oKSB7XG4gICAgICBzaW0uZW5kVHVybigpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpbS5zdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIHJlc3RhcnRHYW1lKCkge1xuICAgICAgc2ltLnJlc2V0KHRydWUpO1xuICAgIH0sXG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSBoYW5kbGU7XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhOYW1lID1cbiAgfCAnY2xpY2snXG4gIHwgJ3ByZXNzJ1xuICB8ICdyYWlsJ1xuICB8ICdkZWJhdGUnXG4gIHwgJ3JhaWQnXG4gIHwgJ3Blcm1pdCdcbiAgfCAndHVybidcbiAgfCAndmljdG9yeSc7XG5cbmV4cG9ydCBjbGFzcyBTb3VuZE1hbmFnZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2lua19yYWlsX3JlcHVibGljX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fcmVwdWJsaWMubXAzJyxcbiAgICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vaW5rX2NsaWNrLndhdicsXG4gICAgICAgIHByZXNzOiAnYXNzZXRzL2F1ZGlvL3ByZXNzX2NsYWNrLndhdicsXG4gICAgICAgIHJhaWw6ICdhc3NldHMvYXVkaW8vdHJhaW5fd2hpc3RsZS53YXYnLFxuICAgICAgICBkZWJhdGU6ICdhc3NldHMvYXVkaW8vZGViYXRlX2FwcGxhdXNlLndhdicsXG4gICAgICAgIHJhaWQ6ICdhc3NldHMvYXVkaW8vcmFpZF9hbGVydC53YXYnLFxuICAgICAgICBwZXJtaXQ6ICdhc3NldHMvYXVkaW8vcGVybWl0X3N0YW1wLndhdicsXG4gICAgICAgIHR1cm46ICdhc3NldHMvYXVkaW8vdHVybl9iZWxsLndhdicsXG4gICAgICAgIHZpY3Rvcnk6ICdhc3NldHMvYXVkaW8vdmljdG9yeV9jaGltZS53YXYnLFxuICAgICAgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBOb24tZmF0YWwgaW4gaGVhZGxlc3Mgb3IgYXVkaW8tcmVzdHJpY3RlZCBjb250ZXh0c1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0cnkge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogOTAwIH0pO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGF1dG9wbGF5IGVycm9yc1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KG5hbWU6IFNmeE5hbWUpOiB2b2lkIHtcbiAgICB0cnkge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeChuYW1lLCB7IGppdHRlcjogMC4wNSB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBhdWRpbyBlcnJvcnNcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIGlmICghbXV0ZWQpIHtcbiAgICAgIHRoaXMudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB9XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgeyBIaXN0b3JpY2FsRXZlbnQsIFByb3ZpbmNlLCBSYWlsTGluayB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFRJTUVMSU5FX0xBQkVMUzogc3RyaW5nW10gPSBbXG4gICcxOTExIFE0JyxcbiAgJzE5MTIgUTInLFxuICAnMTkxMiBRNCcsXG4gICcxOTEzIFEyJyxcbiAgJzE5MTMgUTQnLFxuICAnMTkxNCBRMicsXG4gICcxOTE0IFE0JyxcbiAgJzE5MTUgUTInLFxuICAnMTkxNSBRNCcsXG4gICcxOTE2IFEyJyxcbiAgJzE5MTYgUTQnLFxuICAnMTkxNyBRMicsXG4gICcxOTE3IFE0JyxcbiAgJzE5MTggUTInLFxuICAnMTkxOCBRNCcsXG4gICcxOTE5IFEyJyxcbiAgJzE5MTkgUTQnLFxuICAnMTkyMCBRMScsXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFByb3ZpbmNlcygpOiBQcm92aW5jZVtdIHtcbiAgcmV0dXJuIFtcbiAgICB7XG4gICAgICBpZDogJ2JlaWppbmcnLFxuICAgICAgbmFtZTogJ0JlaWppbmcnLFxuICAgICAgcmVnaW9uOiAnWmhpbGkgXHUyMDIyIE5vcnRoZXJuIENhcGl0YWwnLFxuICAgICAgbng6IDAuNzA1LFxuICAgICAgbnk6IDAuNDA1LFxuICAgICAgc3RhdHVzOiAnY29udGVzdGVkJyxcbiAgICAgIGhhc1ByZXNzOiBmYWxzZSxcbiAgICAgIHByZXNzQm9sZDogZmFsc2UsXG4gICAgICBoYXNVbml2ZXJzaXR5OiB0cnVlLFxuICAgICAgc2FmZVBhc3NhZ2VUdXJuczogMCxcbiAgICAgIHRheFlpZWxkOiAyMixcbiAgICAgIGZsYXZvcjogJ0ltcGVyaWFsIG1pbmlzdHJpZXMgYW5kIHVuaXZlcnNpdHkgY291cnR5YXJkcyB3aGVyZSBzdHVkZW50IGxlYWd1ZXMgY2hhbGxlbmdlIG5vcnRoZXJuIG1pbGl0YXJ5IGNsaXF1ZXMuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnc2hhbmdoYWknLFxuICAgICAgbmFtZTogJ1NoYW5naGFpJyxcbiAgICAgIHJlZ2lvbjogJ0ppYW5nc3UgQ29hc3QgXHUyMDIyIFByaW50IE1ldHJvcG9saXMnLFxuICAgICAgbng6IDAuNzg1LFxuICAgICAgbnk6IDAuNjM1LFxuICAgICAgc3RhdHVzOiAnbG95YWwnLFxuICAgICAgaGFzUHJlc3M6IHRydWUsXG4gICAgICBwcmVzc0JvbGQ6IGZhbHNlLFxuICAgICAgaGFzVW5pdmVyc2l0eTogdHJ1ZSxcbiAgICAgIHNhZmVQYXNzYWdlVHVybnM6IDIsXG4gICAgICB0YXhZaWVsZDogMjYsXG4gICAgICBmbGF2b3I6ICdCdXN0bGluZyB0cmVhdHktcG9ydCBwcmludGluZyBob3VzZXMsIGNvbW1lcmNpYWwgZ3VpbGRzLCBhbmQgdmVybmFjdWxhciBqb3VybmFscyBjaXJjdWxhdGluZyBuYXRpb253aWRlLicsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3d1aGFuJyxcbiAgICAgIG5hbWU6ICdXdWhhbiAoV3VjaGFuZyknLFxuICAgICAgcmVnaW9uOiAnSHViZWkgXHUyMDIyIFlhbmd0emUgQ3Jvc3Nyb2FkcycsXG4gICAgICBueDogMC42NDgsXG4gICAgICBueTogMC42NjUsXG4gICAgICBzdGF0dXM6ICdsb3lhbCcsXG4gICAgICBoYXNQcmVzczogZmFsc2UsXG4gICAgICBwcmVzc0JvbGQ6IGZhbHNlLFxuICAgICAgaGFzVW5pdmVyc2l0eTogdHJ1ZSxcbiAgICAgIHNhZmVQYXNzYWdlVHVybnM6IDAsXG4gICAgICB0YXhZaWVsZDogMjAsXG4gICAgICBmbGF2b3I6ICdDcmFkbGUgb2YgdGhlIDE5MTEgV3VjaGFuZyBVcHJpc2luZywgY29tbWFuZGluZyByaXZlciBzdGVhbWVycyBhbmQgdGhlIGNlbnRyYWwgcmFpbCBqdW5jdGlvbi4nLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICduYW5qaW5nJyxcbiAgICAgIG5hbWU6ICdOYW5qaW5nJyxcbiAgICAgIHJlZ2lvbjogJ0ppYW5nc3UgXHUyMDIyIFByb3Zpc2lvbmFsIFNlYXQnLFxuICAgICAgbng6IDAuNzEwLFxuICAgICAgbnk6IDAuNTkwLFxuICAgICAgc3RhdHVzOiAnbG95YWwnLFxuICAgICAgaGFzUHJlc3M6IGZhbHNlLFxuICAgICAgcHJlc3NCb2xkOiBmYWxzZSxcbiAgICAgIGhhc1VuaXZlcnNpdHk6IHRydWUsXG4gICAgICBzYWZlUGFzc2FnZVR1cm5zOiAwLFxuICAgICAgdGF4WWllbGQ6IDE4LFxuICAgICAgZmxhdm9yOiAnU2VhdCBvZiB0aGUgUHJvdmlzaW9uYWwgQ29uc3RpdHV0aW9uYWwgQXNzZW1ibHkgYW5kIGhvbWUgdG8gcmVmb3JtaXN0IGxlZ2FsIHNjaG9sYXJzLicsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2d1YW5nemhvdScsXG4gICAgICBuYW1lOiAnR3Vhbmd6aG91IChDYW50b24pJyxcbiAgICAgIHJlZ2lvbjogJ0d1YW5nZG9uZyBcdTIwMjIgU291dGhlcm4gUG9ydCcsXG4gICAgICBueDogMC42NjUsXG4gICAgICBueTogMC44MzUsXG4gICAgICBzdGF0dXM6ICdsb3lhbCcsXG4gICAgICBoYXNQcmVzczogZmFsc2UsXG4gICAgICBwcmVzc0JvbGQ6IGZhbHNlLFxuICAgICAgaGFzVW5pdmVyc2l0eTogdHJ1ZSxcbiAgICAgIHNhZmVQYXNzYWdlVHVybnM6IDAsXG4gICAgICB0YXhZaWVsZDogMjEsXG4gICAgICBmbGF2b3I6ICdNYXJpdGltZSBodWIgb2YgY29uc3RpdHV0aW9uYWwgZGVsZWdhdGVzLCBvdmVyc2VhcyByZW1pdHRhbmNlcywgYW5kIGNpdmljIGRlYmF0aW5nIGhhbGxzLicsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3hpYW4nLFxuICAgICAgbmFtZTogXCJYaSdhblwiLFxuICAgICAgcmVnaW9uOiAnU2hhYW54aSBcdTIwMjIgV2VpIFJpdmVyIEJhc2luJyxcbiAgICAgIG54OiAwLjU4NSxcbiAgICAgIG55OiAwLjU1NSxcbiAgICAgIHN0YXR1czogJ2NvbnRlc3RlZCcsXG4gICAgICBoYXNQcmVzczogZmFsc2UsXG4gICAgICBwcmVzc0JvbGQ6IGZhbHNlLFxuICAgICAgaGFzVW5pdmVyc2l0eTogZmFsc2UsXG4gICAgICBzYWZlUGFzc2FnZVR1cm5zOiAwLFxuICAgICAgdGF4WWllbGQ6IDE0LFxuICAgICAgZmxhdm9yOiAnQW5jaWVudCB3ZXN0ZXJuIGdhdGV3YXkgd2hlcmUgbG9jYWwgZ2Fycmlzb25zIHdlaWdoIGxveWFsdHkgYWdhaW5zdCByZWdpb25hbCBhdXRvbm9teS4nLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdjaGVuZ2R1JyxcbiAgICAgIG5hbWU6ICdDaGVuZ2R1JyxcbiAgICAgIHJlZ2lvbjogJ1NpY2h1YW4gXHUyMDIyIFdlc3Rlcm4gQmFzaW4nLFxuICAgICAgbng6IDAuNTE1LFxuICAgICAgbnk6IDAuNjY1LFxuICAgICAgc3RhdHVzOiAnY29udGVzdGVkJyxcbiAgICAgIGhhc1ByZXNzOiBmYWxzZSxcbiAgICAgIHByZXNzQm9sZDogZmFsc2UsXG4gICAgICBoYXNVbml2ZXJzaXR5OiBmYWxzZSxcbiAgICAgIHNhZmVQYXNzYWdlVHVybnM6IDAsXG4gICAgICB0YXhZaWVsZDogMTYsXG4gICAgICBmbGF2b3I6ICdSaWNoIGFncmljdWx0dXJhbCBiYXNpbiBzdGlycmVkIGJ5IHRoZSBSYWlsd2F5IFByb3RlY3Rpb24gTW92ZW1lbnQgYW5kIHByb3ZpbmNpYWwgcHJpZGUuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnc2hlbnlhbmcnLFxuICAgICAgbmFtZTogJ1NoZW55YW5nJyxcbiAgICAgIHJlZ2lvbjogJ01hbmNodXJpYSBcdTIwMjIgRmVuZ3RpYW4gRnJvbnRpZXInLFxuICAgICAgbng6IDAuODA1LFxuICAgICAgbnk6IDAuMzA1LFxuICAgICAgc3RhdHVzOiAnd2FybG9yZCcsXG4gICAgICBoYXNQcmVzczogZmFsc2UsXG4gICAgICBwcmVzc0JvbGQ6IGZhbHNlLFxuICAgICAgaGFzVW5pdmVyc2l0eTogZmFsc2UsXG4gICAgICBzYWZlUGFzc2FnZVR1cm5zOiAwLFxuICAgICAgdGF4WWllbGQ6IDE2LFxuICAgICAgZmxhdm9yOiAnU3RyYXRlZ2ljIHJhaWxoZWFkIG9mIHRoZSBub3J0aGVhc3QsIGhlbGQgdGlnaHRseSBieSBhbiBhbWJpdGlvdXMgcmVnaW9uYWwgbWlsaXRhcnkgY2xpcXVlLicsXG4gICAgfSxcbiAgXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxSYWlscygpOiBSYWlsTGlua1tdIHtcbiAgcmV0dXJuIFtcbiAgICB7IGlkOiAnbmFuamluZy1zaGFuZ2hhaScsIGZyb206ICduYW5qaW5nJywgdG86ICdzaGFuZ2hhaScsIG5hbWU6ICdIdW5pbmcgTGluZScsIGNvc3Q6IDQwLCBidWlsdDogdHJ1ZSB9LFxuICAgIHsgaWQ6ICdiZWlqaW5nLXd1aGFuJywgZnJvbTogJ2JlaWppbmcnLCB0bzogJ3d1aGFuJywgbmFtZTogJ0ppbmdoYW4gTWFpbmxpbmUnLCBjb3N0OiA0NSwgYnVpbHQ6IHRydWUgfSxcbiAgICB7IGlkOiAnYmVpamluZy1uYW5qaW5nJywgZnJvbTogJ2JlaWppbmcnLCB0bzogJ25hbmppbmcnLCBuYW1lOiAnSmlucHUgVHJ1bmsgTGluZScsIGNvc3Q6IDQ1LCBidWlsdDogZmFsc2UgfSxcbiAgICB7IGlkOiAnYmVpamluZy1zaGVueWFuZycsIGZyb206ICdiZWlqaW5nJywgdG86ICdzaGVueWFuZycsIG5hbWU6ICdKaW5nZmVuZyBMaW5lJywgY29zdDogNTAsIGJ1aWx0OiBmYWxzZSB9LFxuICAgIHsgaWQ6ICduYW5qaW5nLXd1aGFuJywgZnJvbTogJ25hbmppbmcnLCB0bzogJ3d1aGFuJywgbmFtZTogJ1lhbmd0emUgQ29ycmlkb3InLCBjb3N0OiA0MCwgYnVpbHQ6IGZhbHNlIH0sXG4gICAgeyBpZDogJ3d1aGFuLWd1YW5nemhvdScsIGZyb206ICd3dWhhbicsIHRvOiAnZ3Vhbmd6aG91JywgbmFtZTogJ1l1ZWhhbiBUcnVuayBMaW5lJywgY29zdDogNTAsIGJ1aWx0OiBmYWxzZSB9LFxuICAgIHsgaWQ6ICdiZWlqaW5nLXhpYW4nLCBmcm9tOiAnYmVpamluZycsIHRvOiAneGlhbicsIG5hbWU6ICdOb3J0aGVybiBJbnRlcmlvciBMaW5lJywgY29zdDogNDUsIGJ1aWx0OiBmYWxzZSB9LFxuICAgIHsgaWQ6ICd3dWhhbi14aWFuJywgZnJvbTogJ3d1aGFuJywgdG86ICd4aWFuJywgbmFtZTogJ0NlbnRyYWwtV2VzdCBTcHVyJywgY29zdDogNDAsIGJ1aWx0OiBmYWxzZSB9LFxuICAgIHsgaWQ6ICd4aWFuLWNoZW5nZHUnLCBmcm9tOiAneGlhbicsIHRvOiAnY2hlbmdkdScsIG5hbWU6ICdRaW5saW5nIFBhc3MgTGluZScsIGNvc3Q6IDUwLCBidWlsdDogZmFsc2UgfSxcbiAgICB7IGlkOiAnd3VoYW4tY2hlbmdkdScsIGZyb206ICd3dWhhbicsIHRvOiAnY2hlbmdkdScsIG5hbWU6ICdDaHVhbmhhbiBSYWlsd2F5JywgY29zdDogNTUsIGJ1aWx0OiBmYWxzZSB9LFxuICAgIHsgaWQ6ICdzaGFuZ2hhaS1ndWFuZ3pob3UnLCBmcm9tOiAnc2hhbmdoYWknLCB0bzogJ2d1YW5nemhvdScsIG5hbWU6ICdTb3V0aGVhc3QgQ29hc3RhbCBMaW5lJywgY29zdDogNTAsIGJ1aWx0OiBmYWxzZSB9LFxuICBdO1xufVxuXG5leHBvcnQgY29uc3QgU0NSSVBURURfRVZFTlRTOiBIaXN0b3JpY2FsRXZlbnRbXSA9IFtcbiAge1xuICAgIGlkOiAnd3VjaGFuZ18xOTExJyxcbiAgICB0cmlnZ2VyVHVybjogMSxcbiAgICBraWNrZXI6ICdUSEUgUkVQVUJMSUNBTiBHQVpFVFRFIFx1MjAyMiBPQ1RPQkVSIDE5MTEnLFxuICAgIHRpdGxlOiAnVGhlIFd1Y2hhbmcgVXByaXNpbmcgU2hha2VzIHRoZSBFbXBpcmUnLFxuICAgIGRhdGVMYWJlbDogJzE5MTIgUTInLFxuICAgIGJvZHk6ICdQcm92aW5jaWFsIGFzc2VtYmxpZXMgYWNyb3NzIHRoZSBZYW5ndHplIGRlY2xhcmUgaW5kZXBlbmRlbmNlIGFmdGVyIG11dGlub3VzIGdhcnJpc29ucyBzZWl6ZSBXdWNoYW5nLiBDaXZpYyBkZWxlZ2F0ZXMgZ2F0aGVyIGluIE5hbmppbmcgdG8gZHJhZnQgYSBQcm92aXNpb25hbCBDb25zdGl0dXRpb24gd2hpbGUgbm9ydGhlcm4gY29tbWFuZGVycyBkZW1hbmQgdGF4IGNvbmNlc3Npb25zLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ1B1Ymxpc2ggdGhlIFRocmVlIFByaW5jaXBsZXMgQ2hhcnRlciBpbiBWZXJuYWN1bGFyIFByaW50JyxcbiAgICAgICAgZWZmZWN0c1RleHQ6ICcrOCBVbml0eSwgKzYgTGl0ZXJhY3ksIC0xNSBZdWFuJyxcbiAgICAgICAgZGVsdGE6IHsgdW5pdHk6IDgsIGxpdGVyYWN5OiA2LCB0cmVhc3VyeTogLTE1IH0sXG4gICAgICAgIGRpc3BhdGNoOiAnVGhvdXNhbmRzIG9mIHZlcm5hY3VsYXIgcGFtcGhsZXRzIGNpcmN1bGF0ZSBmcm9tIFNoYW5naGFpIHRvIFd1aGFuLCByYWxseWluZyBzdXBwb3J0IGZvciBjb25zdGl0dXRpb25hbCB1bml0eS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdDb25zb2xpZGF0ZSBNYXJpdGltZSBDdXN0b21zICYgUmFpbCBSZXZlbnVlcycsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnKzggVGF4IEF1dGhvcml0eSwgKzM1IFl1YW4sIC0zIEVudGh1c2lhc20nLFxuICAgICAgICBkZWx0YTogeyB0YXhBdXRob3JpdHk6IDgsIHRyZWFzdXJ5OiAzNSwgZW50aHVzaWFzbTogLTMgfSxcbiAgICAgICAgZGlzcGF0Y2g6ICdUcmVhc3VyeSBjbGVya3Mgc2VjdXJlIGN1c3RvbXMgcmVjZWlwdHMsIGdpdmluZyB0aGUgeW91bmcgUmVwdWJsaWMgZmlzY2FsIGJyZWF0aGluZyByb29tLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JhaWx3YXlfcHJvdGVjdGlvbl8xOTEzJyxcbiAgICB0cmlnZ2VyVHVybjogMyxcbiAgICBraWNrZXI6ICdQUk9WSU5DSUFMIExFREdFUiBcdTIwMjIgMTkxMycsXG4gICAgdGl0bGU6ICdQcm92aW5jaWFsIFJhaWx3YXkgU2hhcmVzIERpc3B1dGUnLFxuICAgIGRhdGVMYWJlbDogJzE5MTMgUTInLFxuICAgIGJvZHk6ICdNZXJjaGFudHMgYW5kIGdlbnRyeSBpbiBTaWNodWFuIGFuZCBIdWJlaSBwcm90ZXN0IGZvcmVpZ24gbG9hbiB0ZXJtcyBvbiB0cnVuayByYWlsd2F5cywgaW5zaXN0aW5nIHByb3ZpbmNpYWwgYXNzZW1ibGllcyByZXRhaW4gYSBzdGFrZSBpbiByYWlsIHRvbGxzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ1NoYXJlIFJhaWwgRGl2aWRlbmRzIHdpdGggUHJvdmluY2lhbCBBc3NlbWJsaWVzJyxcbiAgICAgICAgZWZmZWN0c1RleHQ6ICcrOCBVbml0eSwgLTYgVGF4IEF1dGhvcml0eSwgQ2hlbmdkdSBsZWFucyBMb3lhbCcsXG4gICAgICAgIGRlbHRhOiB7IHVuaXR5OiA4LCB0YXhBdXRob3JpdHk6IC02LCBsb3lhbFByb3ZpbmNlSWQ6ICdjaGVuZ2R1JyB9LFxuICAgICAgICBkaXNwYXRjaDogJ0NoZW5nZHUgbWVyY2hhbnRzIGVuZG9yc2UgdGhlIFJlcHVibGljIGFmdGVyIHNlY3VyaW5nIGEgZmFpciBzaGFyZSBvZiByYWlsd2F5IHRvbGxzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0VuZm9yY2UgQ2VudHJhbCBSYWlsIEF1dGhvcml0eScsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnKzkgVGF4IEF1dGhvcml0eSwgKzI1IFl1YW4sIC01IEVudGh1c2lhc20nLFxuICAgICAgICBkZWx0YTogeyB0YXhBdXRob3JpdHk6IDksIHRyZWFzdXJ5OiAyNSwgZW50aHVzaWFzbTogLTUgfSxcbiAgICAgICAgZGlzcGF0Y2g6ICdDZW50cmFsIHJhaWx3YXkgYnVyZWF1cyBjb2xsZWN0IGZ1bGwgdGFyaWZmcywgdGhvdWdoIHByb3ZpbmNpYWwgZWRpdG9ycyBncnVtYmxlIGluIHByaW50LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3R3ZW50eV9vbmVfZGVtYW5kc18xOTE1JyxcbiAgICB0cmlnZ2VyVHVybjogNyxcbiAgICBraWNrZXI6ICdFWFRSQSBFRElUSU9OIFx1MjAyMiBNQVkgMTkxNScsXG4gICAgdGl0bGU6ICdUaGUgVHdlbnR5LU9uZSBEZW1hbmRzJyxcbiAgICBkYXRlTGFiZWw6ICcxOTE1IFEyJyxcbiAgICBib2R5OiAnRm9yZWlnbiBkaXBsb21hdGljIHByZXNzdXJlIGRlbWFuZHMgc3dlZXBpbmcgY29udHJvbCBvdmVyIHJhaWx3YXlzLCBtaW5lcywgYW5kIGNvYXN0YWwgcG9ydHMuIE91dHJhZ2VkIHN0dWRlbnRzIGFuZCBtZXJjaGFudHMgZ2F0aGVyIGluIEJlaWppbmcgYW5kIFNoYW5naGFpIGRlbWFuZGluZyBuYXRpb25hbCBzb3ZlcmVpZ250eS4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdMYXVuY2ggTmF0aW9ud2lkZSBDaXZpYyBCb3ljb3R0ICYgQnJvYWRzaGVldHMnLFxuICAgICAgICBlZmZlY3RzVGV4dDogJysxMiBFbnRodXNpYXNtLCArNyBMaXRlcmFjeSwgLTYgVGF4IEF1dGhvcml0eScsXG4gICAgICAgIGRlbHRhOiB7IGVudGh1c2lhc206IDEyLCBsaXRlcmFjeTogNywgdGF4QXV0aG9yaXR5OiAtNiB9LFxuICAgICAgICBkaXNwYXRjaDogJ1N0dWRlbnQgYnJvYWRzaGVldHMgaWduaXRlIGEgd2F2ZSBvZiBjaXZpYyBzb2xpZGFyaXR5IGFjcm9zcyBjb2FzdGFsIGFuZCByaXZlciBjaXRpZXMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnQ2hhbm5lbCBPdXRyYWdlIGludG8gQ29uc3RpdHV0aW9uYWwgUmVmb3JtJyxcbiAgICAgICAgZWZmZWN0c1RleHQ6ICcrOCBVbml0eSwgKzUgRW50aHVzaWFzbSwgLTIwIFl1YW4nLFxuICAgICAgICBkZWx0YTogeyB1bml0eTogOCwgZW50aHVzaWFzbTogNSwgdHJlYXN1cnk6IC0yMCB9LFxuICAgICAgICBkaXNwYXRjaDogJ1Byb3ZpbmNpYWwgZGVsZWdhdGVzIHBsZWRnZSByZW5ld2VkIGNvb3BlcmF0aW9uIHRvIGRlZmVuZCBjb25zdGl0dXRpb25hbCBpbnN0aXR1dGlvbnMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnd2FybG9yZF9zcGxpbnRlcl8xOTE2JyxcbiAgICB0cmlnZ2VyVHVybjogOSxcbiAgICBraWNrZXI6ICdURUxFR1JBUEggRElTUEFUQ0ggXHUyMDIyIDE5MTYnLFxuICAgIHRpdGxlOiAnTm9ydGhlcm4gTWlsaXRhcnkgQ2xpcXVlcyBGcmFjdHVyZScsXG4gICAgZGF0ZUxhYmVsOiAnMTkxNiBRMicsXG4gICAgYm9keTogJ0ZvbGxvd2luZyBhIGZhaWxlZCBhdHRlbXB0IHRvIHJlc3RvcmUgbW9uYXJjaHksIHJpdmFsIG1pbGl0YXJ5IGdvdmVybm9ycyBzZWl6ZSBwcm92aW5jaWFsIGFyc2VuYWxzIGFuZCB3aXRoaG9sZCBzYWx0IGFuZCByYWlsIHRheGVzIGZyb20gdGhlIGNlbnRyYWwgdHJlYXN1cnkuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnTmVnb3RpYXRlIFNhZmUtUGFzc2FnZSBBY2NvcmRzIHdpdGggR292ZXJub3JzJyxcbiAgICAgICAgZWZmZWN0c1RleHQ6ICcrNiBVbml0eSwgLTcgVGF4IEF1dGhvcml0eSwgLTIwIFl1YW4nLFxuICAgICAgICBkZWx0YTogeyB1bml0eTogNiwgdGF4QXV0aG9yaXR5OiAtNywgdHJlYXN1cnk6IC0yMCB9LFxuICAgICAgICBkaXNwYXRjaDogJ0NvbXByb21pc2UgcGVybWl0cyBrZWVwIG1haWwgdHJhaW5zIGFuZCBzdHVkZW50IGpvdXJuYWxzIG1vdmluZyBkZXNwaXRlIHRlbnNlIGdhcnJpc29ucy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdFeHBvc2UgVGF4IFNlaXp1cmVzIGluIEJvbGQgRWRpdG9yaWFscycsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnKzggTGl0ZXJhY3ksICs3IEVudGh1c2lhc20sICs1IFRheCBBdXRob3JpdHksIFhpXFwnYW4gcHJlc3N1cmVkJyxcbiAgICAgICAgZGVsdGE6IHsgbGl0ZXJhY3k6IDgsIGVudGh1c2lhc206IDcsIHRheEF1dGhvcml0eTogNSwgd2FybG9yZFByb3ZpbmNlSWQ6ICd4aWFuJyB9LFxuICAgICAgICBkaXNwYXRjaDogJ1B1YmxpYyBzY3J1dGlueSBzaGFtZXMgY29ycnVwdCB0YXggY29sbGVjdG9ycywgdGhvdWdoIHRoZSBYaVxcJ2FuIGdhcnJpc29uIGhhcmRlbnMgaXRzIHN0YW5jZS4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICduZXdfY3VsdHVyZV9iYWlodWFfMTkxNycsXG4gICAgdHJpZ2dlclR1cm46IDExLFxuICAgIGtpY2tlcjogJ0xJVEVSQVJZIFNVUFBMRU1FTlQgXHUyMDIyIDE5MTcnLFxuICAgIHRpdGxlOiAnVGhlIFZlcm5hY3VsYXIgKEJhaWh1YSkgTGl0ZXJhcnkgQXdha2VuaW5nJyxcbiAgICBkYXRlTGFiZWw6ICcxOTE3IFEyJyxcbiAgICBib2R5OiAnVW5pdmVyc2l0eSBlZHVjYXRvcnMgcHJvcG9zZSByZXBsYWNpbmcgY2xhc3NpY2FsIGNvdXJ0IHByb3NlIHdpdGggcGxhaW4gc3Bva2VuIGJhaWh1YSBpbiBuZXdzcGFwZXJzIGFuZCB0ZXh0Ym9va3Mgc28gYXJ0aXNhbnMsIHNob3BrZWVwZXJzLCBhbmQgc3R1ZGVudHMgY2FuIGRlYmF0ZSBjaXZpYyBhZmZhaXJzIHRvZ2V0aGVyLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ1N1YnNpZGl6ZSBCYWlodWEgUHJpbWVycyAmIFN0dWRlbnQgUHJlc3NlcycsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnKzEyIExpdGVyYWN5LCArNiBFbnRodXNpYXNtLCAtMjUgWXVhbicsXG4gICAgICAgIGRlbHRhOiB7IGxpdGVyYWN5OiAxMiwgZW50aHVzaWFzbTogNiwgdHJlYXN1cnk6IC0yNSB9LFxuICAgICAgICBkaXNwYXRjaDogJ1BsYWluLWxhbmd1YWdlIGpvdXJuYWxzIGZseSBvZmYgU2hhbmdoYWkgYW5kIEJlaWppbmcgcHJlc3NlcywgZG91YmxpbmcgcmVhZGVyc2hpcCBpbiBhIHNpbmdsZSBzZWFzb24uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnQWRvcHQgR3JhZHVhbCBFZGl0b3JpYWwgQ29tcHJvbWlzZScsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnKzcgTGl0ZXJhY3ksICs1IFVuaXR5LCArMTUgWXVhbicsXG4gICAgICAgIGRlbHRhOiB7IGxpdGVyYWN5OiA3LCB1bml0eTogNSwgdHJlYXN1cnk6IDE1IH0sXG4gICAgICAgIGRpc3BhdGNoOiAnVHJhZGl0aW9uYWwgc2Nob2xhcnMgYW5kIG1vZGVybiBlZGl0b3JzIGFncmVlIG9uIGJpbGluZ3VhbCBlZGl0aW9ucywgcHJlc2VydmluZyBicm9hZCBjaXZpYyBzdXBwb3J0LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ21heV9mb3VydGhfMTkxOScsXG4gICAgdHJpZ2dlclR1cm46IDE1LFxuICAgIGtpY2tlcjogJ1NQRUNJQUwgRURJVElPTiBcdTIwMjIgTUFZIDQsIDE5MTknLFxuICAgIHRpdGxlOiAnVGhlIE1heSBGb3VydGggTW92ZW1lbnQgRXJ1cHRzIScsXG4gICAgZGF0ZUxhYmVsOiAnMTkxOSBRMicsXG4gICAgYm9keTogJ05ld3MgYXJyaXZlcyB0aGF0IHRoZSBwb3N0d2FyIHBlYWNlIHRyZWF0eSB0cmFuc2ZlcnMgU2hhbmRvbmcgY29uY2Vzc2lvbnMgdG8gYSBmb3JlaWduIHBvd2VyLiBUaG91c2FuZHMgb2Ygc3R1ZGVudHMgbWFyY2ggaW4gQmVpamluZywgam9pbmVkIGJ5IFNoYW5naGFpIG1lcmNoYW50cyBhbmQgcmFpbHdheSB3b3JrZXJzIGRlbWFuZGluZyBzb3ZlcmVpZ250eSwgc2NpZW5jZSwgYW5kIGRlbW9jcmFjeS4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdVbml0ZSBTdHVkZW50cywgTWVyY2hhbnRzICYgUmFpbCBXb3JrZXJzIGluIE9wZW4gRGViYXRlcycsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnKzE1IEVudGh1c2lhc20sICsxMCBVbml0eSwgKzggTGl0ZXJhY3ksIC0yMCBZdWFuJyxcbiAgICAgICAgZGVsdGE6IHsgZW50aHVzaWFzbTogMTUsIHVuaXR5OiAxMCwgbGl0ZXJhY3k6IDgsIHRyZWFzdXJ5OiAtMjAgfSxcbiAgICAgICAgZGlzcGF0Y2g6ICdUaGUgTWF5IEZvdXJ0aCBzcGlyaXQgc3dlZXBzIGV2ZXJ5IHJhaWwgbGluZVx1MjAxNGRlbGVnYXRlcyByZWZ1c2UgdG8gc2lnbiB0aGUgdHJlYXR5IScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1ByaW50IFVyZ2VudCBOYXRpb253aWRlIFNwZWNpYWwgRWRpdGlvbnMnLFxuICAgICAgICBlZmZlY3RzVGV4dDogJysxMiBMaXRlcmFjeSwgKzEwIEVudGh1c2lhc20sICs1IFRheCBBdXRob3JpdHknLFxuICAgICAgICBkZWx0YTogeyBsaXRlcmFjeTogMTIsIGVudGh1c2lhc206IDEwLCB0YXhBdXRob3JpdHk6IDUgfSxcbiAgICAgICAgZGlzcGF0Y2g6ICdWZXJuYWN1bGFyIHNwZWNpYWwgZWRpdGlvbnMgcmVhY2ggaW5sYW5kIGNpdGllcyBvdmVybmlnaHQsIGdhbHZhbml6aW5nIGNpdmljIHVuaXR5LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgRFlOQU1JQ19FVkVOVFM6IEhpc3RvcmljYWxFdmVudFtdID0gW1xuICB7XG4gICAgaWQ6ICdkeW5fdGVsZWdyYXBoX2d1aWxkJyxcbiAgICBraWNrZXI6ICdDSVZJQyBESVNQQVRDSCcsXG4gICAgdGl0bGU6ICdUZWxlZ3JhcGggQ2xlcmtzIE9mZmVyIEZyZWUgUHJlc3MgV2lyZXMnLFxuICAgIGRhdGVMYWJlbDogJycsXG4gICAgYm9keTogJ1N5bXBhdGhldGljIHRlbGVncmFwaCBvcGVyYXRvcnMgYWxvbmcgdGhlIHRydW5rIGxpbmVzIG9mZmVyIHRvIHRyYW5zbWl0IHN0dWRlbnQgZXNzYXlzIGFuZCBhc3NlbWJseSBtaW51dGVzIGF0IGR1c2suJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRGlzdHJpYnV0ZSBWZXJuYWN1bGFyIERpc3BhdGNoZXMnLFxuICAgICAgICBlZmZlY3RzVGV4dDogJys2IExpdGVyYWN5LCArNSBFbnRodXNpYXNtJyxcbiAgICAgICAgZGVsdGE6IHsgbGl0ZXJhY3k6IDYsIGVudGh1c2lhc206IDUgfSxcbiAgICAgICAgZGlzcGF0Y2g6ICdPdmVybmlnaHQgZGlzcGF0Y2hlcyBzeW5jaHJvbml6ZSBzdHVkZW50IGRlYmF0ZXMgYWNyb3NzIHRocmVlIHByb3ZpbmNlcy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdDb29yZGluYXRlIFRheCAmIFJhaWwgU2NoZWR1bGVzJyxcbiAgICAgICAgZWZmZWN0c1RleHQ6ICcrNiBUYXggQXV0aG9yaXR5LCArMjAgWXVhbicsXG4gICAgICAgIGRlbHRhOiB7IHRheEF1dGhvcml0eTogNiwgdHJlYXN1cnk6IDIwIH0sXG4gICAgICAgIGRpc3BhdGNoOiAnSW1wcm92ZWQgdGVsZWdyYXBoIGNvb3JkaW5hdGlvbiByZWR1Y2VzIGZyZWlnaHQgZGVsYXlzIGFuZCBib29zdHMgcmFpbCByZXZlbnVlLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2R5bl9nYXJyaXNvbl90b2xsJyxcbiAgICBraWNrZXI6ICdSRUdJT05BTCBBTEVSVCcsXG4gICAgdGl0bGU6ICdNaWxpdGFyeSBHb3Zlcm5vciBMZXZpZXMgQXJiaXRyYXJ5IFJhaWwgVG9sbCcsXG4gICAgZGF0ZUxhYmVsOiAnJyxcbiAgICBib2R5OiAnQSByZWdpb25hbCBjb21tYW5kZXIgc2V0cyB1cCBjaGVja3BvaW50cyBhbG9uZyBhIGZyZWlnaHQgc3B1ciwgZGVtYW5kaW5nIHNpbHZlciBiZWZvcmUgYWxsb3dpbmcgbmV3c3ByaW50IGFuZCBncmFpbiBjYXJzIHRocm91Z2guJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnUGF5IFJlYmF0ZSB0byBLZWVwIFByZXNzZXMgUnVubmluZycsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnLTIwIFl1YW4sICs1IFVuaXR5LCArNCBMaXRlcmFjeScsXG4gICAgICAgIGRlbHRhOiB7IHRyZWFzdXJ5OiAtMjAsIHVuaXR5OiA1LCBsaXRlcmFjeTogNCB9LFxuICAgICAgICBkaXNwYXRjaDogJ05ld3NwcmludCByZWFjaGVzIGlubGFuZCBzdHVkZW50cyB3aXRob3V0IGludGVycnVwdGlvbi4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdSZWZ1c2UgJiBSYWxseSBMb2NhbCBDaGFtYmVyIG9mIENvbW1lcmNlJyxcbiAgICAgICAgZWZmZWN0c1RleHQ6ICcrNyBUYXggQXV0aG9yaXR5LCArNSBFbnRodXNpYXNtLCAtNCBVbml0eScsXG4gICAgICAgIGRlbHRhOiB7IHRheEF1dGhvcml0eTogNywgZW50aHVzaWFzbTogNSwgdW5pdHk6IC00IH0sXG4gICAgICAgIGRpc3BhdGNoOiAnTWVyY2hhbnRzIGJhY2sgdGhlIGNlbnRyYWwgdGFyaWZmIGNvZGUsIGZvcmNpbmcgdGhlIGNoZWNrcG9pbnQgdG8gc3RhbmQgZG93bi4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkeW5fbmlnaHRfc2Nob29scycsXG4gICAga2lja2VyOiAnRURVQ0FUSU9OIENIUk9OSUNMRScsXG4gICAgdGl0bGU6ICdXb3JrZXJzXFwnIEV2ZW5pbmcgTGl0ZXJhY3kgU2Nob29scyBPcGVuJyxcbiAgICBkYXRlTGFiZWw6ICcnLFxuICAgIGJvZHk6ICdVbml2ZXJzaXR5IHZvbHVudGVlcnMgc2V0IHVwIGxhbnRlcm4tbGl0IGJhaWh1YSByZWFkaW5nIHJvb21zIGJlc2lkZSByYWlsd2F5IGRlcG90cyBhbmQgdGV4dGlsZSBtaWxscy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdGdW5kIExhbnRlcm5zLCBDaGFsayAmIFByaW1lcnMnLFxuICAgICAgICBlZmZlY3RzVGV4dDogJys4IExpdGVyYWN5LCArNiBFbnRodXNpYXNtLCAtMTUgWXVhbicsXG4gICAgICAgIGRlbHRhOiB7IGxpdGVyYWN5OiA4LCBlbnRodXNpYXNtOiA2LCB0cmVhc3VyeTogLTE1IH0sXG4gICAgICAgIGRpc3BhdGNoOiAnSHVuZHJlZHMgb2YgcmFpbHdheSB3b3JrZXJzIHJlYWQgdGhlaXIgZmlyc3QgYnJvYWRzaGVldCBieSBsYW50ZXJuIGxpZ2h0LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0ludml0ZSBQcm92aW5jaWFsIERlbGVnYXRlcyB0byBTcGVhaycsXG4gICAgICAgIGVmZmVjdHNUZXh0OiAnKzcgVW5pdHksICs0IExpdGVyYWN5JyxcbiAgICAgICAgZGVsdGE6IHsgdW5pdHk6IDcsIGxpdGVyYWN5OiA0IH0sXG4gICAgICAgIGRpc3BhdGNoOiAnRXZlbmluZyBsZWN0dXJlcyBicmlkZ2UgdGhlIGRpdmlkZSBiZXR3ZWVuIGFzc2VtYmx5IGhhbGxzIGFuZCBzdHJlZXQgbGlmZS4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkeW5fcHJlc3NfY2Vuc29yJyxcbiAgICBraWNrZXI6ICdFRElUT1JJQUwgQ1JJU0lTJyxcbiAgICB0aXRsZTogJ1BvbGljZSBJbnNwZWN0b3IgVmlzaXRzIHRoZSBQcmludHNob3AnLFxuICAgIGRhdGVMYWJlbDogJycsXG4gICAgYm9keTogJ0FuIGluc3BlY3RvciBkZW1hbmRzIHRoZSByZW1vdmFsIG9mIGEgc2hhcnAgY2FydG9vbiBtb2NraW5nIHdhcmxvcmQgdGF4IGNvbGxlY3RvcnMgYmVmb3JlIHRoZSBtb3JuaW5nIHByZXNzIHJ1bi4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdQcmludCBhIENsZXZlciBBbGxlZ29yeSAoRWRpdG9yaWFsIENvbXByb21pc2UpJyxcbiAgICAgICAgZWZmZWN0c1RleHQ6ICcrNSBMaXRlcmFjeSwgKzQgVW5pdHknLFxuICAgICAgICBkZWx0YTogeyBsaXRlcmFjeTogNSwgdW5pdHk6IDQgfSxcbiAgICAgICAgZGlzcGF0Y2g6ICdSZWFkZXJzIGNodWNrbGUgYXQgdGhlIGRpc2d1aXNlZCBmYWJsZTsgdGhlIHByZXNzIHN0YXlzIG9wZW4gYW5kIHJlc3BlY3RlZC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdSdW4gdGhlIFVuY3V0IEJyb2Fkc2hlZXQgJiBEaXN0cmlidXRlIGF0IERhd24nLFxuICAgICAgICBlZmZlY3RzVGV4dDogJys5IEVudGh1c2lhc20sICs1IExpdGVyYWN5LCAtNSBUYXggQXV0aG9yaXR5JyxcbiAgICAgICAgZGVsdGE6IHsgZW50aHVzaWFzbTogOSwgbGl0ZXJhY3k6IDUsIHRheEF1dGhvcml0eTogLTUgfSxcbiAgICAgICAgZGlzcGF0Y2g6ICdTdHVkZW50cyBzbXVnZ2xlIG91dCB0aGUgZW50aXJlIGVkaXRpb24gYmVmb3JlIGRhd24sIGVsZWN0cmlmeWluZyB0aGUgY2FtcHVzZXMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIERZTkFNSUNfRVZFTlRTLFxuICBTQ1JJUFRFRF9FVkVOVFMsXG4gIFRJTUVMSU5FX0xBQkVMUyxcbiAgY3JlYXRlSW5pdGlhbFByb3ZpbmNlcyxcbiAgY3JlYXRlSW5pdGlhbFJhaWxzLFxufSBmcm9tICcuLi9kYXRhL3dvcmxkRGF0YSc7XG5pbXBvcnQgdHlwZSB7XG4gIEVkaXRvcmlhbFN0YW5jZSxcbiAgR2FtZVN0YXRlU25hcHNob3QsXG4gIEhpc3RvcmljYWxFdmVudCxcbiAgTWFwRWZmZWN0RXZlbnQsXG4gIFByb3ZpbmNlLFxuICBSYWlsTGluayxcbiAgU2NyZWVuU3RhdGUsXG59IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB0eXBlIHsgU2Z4TmFtZSB9IGZyb20gJy4uL2F1ZGlvL3NvdW5kTWFuYWdlcic7XG5cbmludGVyZmFjZSBTaW1FdmVudHMge1xuICBzdGF0ZUNoYW5nZWQ6IChzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCkgPT4gdm9pZDtcbiAgbWFwRWZmZWN0OiAoZWZmZWN0OiBNYXBFZmZlY3RFdmVudCkgPT4gdm9pZDtcbiAgc291bmQ6IChzZng6IFNmeE5hbWUpID0+IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wKHY6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgubWF4KG1pbiwgTWF0aC5taW4obWF4LCBNYXRoLnJvdW5kKHYpKSk7XG59XG5cbmV4cG9ydCBjbGFzcyBHYW1lU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW1FdmVudHM+IHtcbiAgcHJpdmF0ZSBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSB0dXJuSW5kZXggPSAwO1xuICBwcml2YXRlIHRheEF1dGhvcml0eSA9IDU1O1xuICBwcml2YXRlIGxpdGVyYWN5ID0gMjQ7XG4gIHByaXZhdGUgdW5pdHkgPSAzODtcbiAgcHJpdmF0ZSBlbnRodXNpYXNtID0gMjU7XG4gIHByaXZhdGUgdHJlYXN1cnkgPSAxMjA7XG4gIHByaXZhdGUgYWN0aW9uUG9pbnRzID0gMztcbiAgcHJpdmF0ZSByZWFkb25seSBtYXhBY3Rpb25Qb2ludHMgPSAzO1xuICBwcml2YXRlIHNlbGVjdGVkUHJvdmluY2VJZDogc3RyaW5nIHwgbnVsbCA9ICdzaGFuZ2hhaSc7XG4gIHByaXZhdGUgYWN0aXZlRXZlbnQ6IEhpc3RvcmljYWxFdmVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG91dGNvbWU6IEdhbWVTdGF0ZVNuYXBzaG90WydvdXRjb21lJ10gPSAnbm9uZSc7XG4gIHByaXZhdGUgcHJvdmluY2VzOiBQcm92aW5jZVtdID0gY3JlYXRlSW5pdGlhbFByb3ZpbmNlcygpO1xuICBwcml2YXRlIHJhaWxzOiBSYWlsTGlua1tdID0gY3JlYXRlSW5pdGlhbFJhaWxzKCk7XG4gIHByaXZhdGUgbGFzdERpc3BhdGNoOiBHYW1lU3RhdGVTbmFwc2hvdFsnbGFzdERpc3BhdGNoJ10gPSBudWxsO1xuICBwcml2YXRlIGR5bmFtaWNDdXJzb3IgPSAwO1xuICBwcml2YXRlIGRlYmF0ZXNIZWxkID0gMDtcbiAgcHJpdmF0ZSBybmdTdGF0ZSA9IDE5MTEwNDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBuZXh0UmFuZCgpOiBudW1iZXIge1xuICAgIC8vIERldGVybWluaXN0aWMgTENHIHNvIHNpbXVsYXRpb24gJiBwbGF5dGVzdHMgYXJlIHJlcHJvZHVjaWJsZVxuICAgIHRoaXMucm5nU3RhdGUgPSAodGhpcy5ybmdTdGF0ZSAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gdGhpcy5ybmdTdGF0ZSAvIDQyOTQ5NjcyOTY7XG4gIH1cblxuICBwdWJsaWMgcmVzZXQoc3RhcnRQbGF5aW5nOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSBzdGFydFBsYXlpbmcgPyAncGxheWluZycgOiAndGl0bGUnO1xuICAgIHRoaXMudHVybkluZGV4ID0gMDtcbiAgICB0aGlzLnRheEF1dGhvcml0eSA9IDU1O1xuICAgIHRoaXMubGl0ZXJhY3kgPSAyNDtcbiAgICB0aGlzLnVuaXR5ID0gMzg7XG4gICAgdGhpcy5lbnRodXNpYXNtID0gMjU7XG4gICAgdGhpcy50cmVhc3VyeSA9IDEyMDtcbiAgICB0aGlzLmFjdGlvblBvaW50cyA9IHRoaXMubWF4QWN0aW9uUG9pbnRzO1xuICAgIHRoaXMuc2VsZWN0ZWRQcm92aW5jZUlkID0gJ3NoYW5naGFpJztcbiAgICB0aGlzLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICB0aGlzLm91dGNvbWUgPSAnbm9uZSc7XG4gICAgdGhpcy5wcm92aW5jZXMgPSBjcmVhdGVJbml0aWFsUHJvdmluY2VzKCk7XG4gICAgdGhpcy5yYWlscyA9IGNyZWF0ZUluaXRpYWxSYWlscygpO1xuICAgIHRoaXMuZHluYW1pY0N1cnNvciA9IDA7XG4gICAgdGhpcy5kZWJhdGVzSGVsZCA9IDA7XG4gICAgdGhpcy5ybmdTdGF0ZSA9IDE5MTEwNDtcbiAgICB0aGlzLmxhc3REaXNwYXRjaCA9IHN0YXJ0UGxheWluZ1xuICAgICAgPyB7XG4gICAgICAgICAgdGl0bGU6ICdYaW5oYWkgRGF3biBcdTIwMjIgMTkxMSBRNCcsXG4gICAgICAgICAgYm9keTogJ1NlbGVjdCBhbnkgcHJvdmluY2UgdG8gYnVpbGQgcmFpbCBsaW5rcywgcHVibGlzaCBiYWlodWEgam91cm5hbHMsIHNlY3VyZSBTYWZlIFBhc3NhZ2UgcGVybWl0cywgb3IgaG9sZCB1bml2ZXJzaXR5IGRlYmF0ZXMuJyxcbiAgICAgICAgICBpc0FsZXJ0OiBmYWxzZSxcbiAgICAgICAgfVxuICAgICAgOiBudWxsO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5yZXNldCh0cnVlKTtcbiAgICB0aGlzLmVtaXQoJ3NvdW5kJywgJ3R1cm4nKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RQcm92aW5jZShpZDogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmIChpZCAhPT0gbnVsbCAmJiAhdGhpcy5wcm92aW5jZXMuc29tZSgocCkgPT4gcC5pZCA9PT0gaWQpKSByZXR1cm47XG4gICAgdGhpcy5zZWxlY3RlZFByb3ZpbmNlSWQgPSBpZDtcbiAgICBpZiAoaWQgIT09IG51bGwpIHtcbiAgICAgIHRoaXMuZW1pdCgnc291bmQnLCAnY2xpY2snKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRQcm92aW5jZShpZDogc3RyaW5nKTogUHJvdmluY2UgfCB1bmRlZmluZWQge1xuICAgIHJldHVybiB0aGlzLnByb3ZpbmNlcy5maW5kKChwKSA9PiBwLmlkID09PSBpZCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q29ubmVjdGVkUmFpbHMocHJvdmluY2VJZDogc3RyaW5nKTogUmFpbExpbmtbXSB7XG4gICAgcmV0dXJuIHRoaXMucmFpbHMuZmlsdGVyKChyKSA9PiByLmZyb20gPT09IHByb3ZpbmNlSWQgfHwgci50byA9PT0gcHJvdmluY2VJZCk7XG4gIH1cblxuICBwcml2YXRlIGNvdW50QnVpbHRSYWlsc0Zvcihwcm92aW5jZUlkOiBzdHJpbmcpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLnJhaWxzLmZpbHRlcihcbiAgICAgIChyKSA9PiByLmJ1aWx0ICYmIChyLmZyb20gPT09IHByb3ZpbmNlSWQgfHwgci50byA9PT0gcHJvdmluY2VJZCksXG4gICAgKS5sZW5ndGg7XG4gIH1cblxuICBwdWJsaWMgY29tcHV0ZUZyYWdtZW50YXRpb24oKTogbnVtYmVyIHtcbiAgICBsZXQgcG9pbnRzID0gMDtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wcm92aW5jZXMpIHtcbiAgICAgIGlmIChwLnN0YXR1cyA9PT0gJ3dhcmxvcmQnKSBwb2ludHMgKz0gMTQ7XG4gICAgICBlbHNlIGlmIChwLnN0YXR1cyA9PT0gJ2NvbnRlc3RlZCcpIHBvaW50cyArPSA0O1xuICAgIH1cbiAgICBpZiAodGhpcy50YXhBdXRob3JpdHkgPCA0MCkge1xuICAgICAgcG9pbnRzICs9IE1hdGgucm91bmQoKDQwIC0gdGhpcy50YXhBdXRob3JpdHkpICogMC41KTtcbiAgICB9XG4gICAgcmV0dXJuIGNsYW1wKHBvaW50cywgMCwgMTAwKTtcbiAgfVxuXG4gIHB1YmxpYyBjb21wdXRlU2NvcmUoKTogbnVtYmVyIHtcbiAgICBjb25zdCByYWlsc0J1aWx0ID0gdGhpcy5yYWlscy5maWx0ZXIoKHIpID0+IHIuYnVpbHQpLmxlbmd0aDtcbiAgICBjb25zdCBwcmVzc2VzQnVpbHQgPSB0aGlzLnByb3ZpbmNlcy5maWx0ZXIoKHApID0+IHAuaGFzUHJlc3MpLmxlbmd0aDtcbiAgICBjb25zdCBsb3lhbENvdW50ID0gdGhpcy5wcm92aW5jZXMuZmlsdGVyKChwKSA9PiBwLnN0YXR1cyA9PT0gJ2xveWFsJykubGVuZ3RoO1xuICAgIGNvbnN0IHJhdyA9XG4gICAgICB0aGlzLnVuaXR5ICogNiArXG4gICAgICB0aGlzLmxpdGVyYWN5ICogNiArXG4gICAgICB0aGlzLmVudGh1c2lhc20gKiAzICtcbiAgICAgIHRoaXMudGF4QXV0aG9yaXR5ICogMiArXG4gICAgICByYWlsc0J1aWx0ICogNDAgK1xuICAgICAgcHJlc3Nlc0J1aWx0ICogMzUgK1xuICAgICAgbG95YWxDb3VudCAqIDMwIC1cbiAgICAgIHRoaXMuY29tcHV0ZUZyYWdtZW50YXRpb24oKSAqIDQ7XG4gICAgcmV0dXJuIE1hdGgubWF4KDAsIE1hdGgucm91bmQocmF3KSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIGNvbnN0IGZyYWcgPSB0aGlzLmNvbXB1dGVGcmFnbWVudGF0aW9uKCk7XG4gICAgY29uc3QgcmFpbHNCdWlsdCA9IHRoaXMucmFpbHMuZmlsdGVyKChyKSA9PiByLmJ1aWx0KS5sZW5ndGg7XG4gICAgY29uc3QgcHJlc3Nlc0J1aWx0ID0gdGhpcy5wcm92aW5jZXMuZmlsdGVyKChwKSA9PiBwLmhhc1ByZXNzKS5sZW5ndGg7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICB0dXJuSW5kZXg6IHRoaXMudHVybkluZGV4LFxuICAgICAgdG90YWxUdXJuczogVElNRUxJTkVfTEFCRUxTLmxlbmd0aCxcbiAgICAgIGRhdGVMYWJlbDogVElNRUxJTkVfTEFCRUxTW01hdGgubWluKHRoaXMudHVybkluZGV4LCBUSU1FTElORV9MQUJFTFMubGVuZ3RoIC0gMSldLFxuICAgICAgdGF4QXV0aG9yaXR5OiB0aGlzLnRheEF1dGhvcml0eSxcbiAgICAgIGxpdGVyYWN5OiB0aGlzLmxpdGVyYWN5LFxuICAgICAgdW5pdHk6IHRoaXMudW5pdHksXG4gICAgICBlbnRodXNpYXNtOiB0aGlzLmVudGh1c2lhc20sXG4gICAgICBmcmFnbWVudGF0aW9uOiBmcmFnLFxuICAgICAgdHJlYXN1cnk6IHRoaXMudHJlYXN1cnksXG4gICAgICBhY3Rpb25Qb2ludHM6IHRoaXMuYWN0aW9uUG9pbnRzLFxuICAgICAgbWF4QWN0aW9uUG9pbnRzOiB0aGlzLm1heEFjdGlvblBvaW50cyxcbiAgICAgIHNlbGVjdGVkUHJvdmluY2VJZDogdGhpcy5zZWxlY3RlZFByb3ZpbmNlSWQsXG4gICAgICBhY3RpdmVFdmVudDogdGhpcy5hY3RpdmVFdmVudCxcbiAgICAgIG91dGNvbWU6IHRoaXMub3V0Y29tZSxcbiAgICAgIHNjb3JlOiB0aGlzLmNvbXB1dGVTY29yZSgpLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIHRoaXMucHJvdmluY2VzLmZpbHRlcigocCkgPT4gcC5zdGF0dXMgIT09ICd3YXJsb3JkJykubGVuZ3RoKSxcbiAgICAgIHJhaWxzQnVpbHQsXG4gICAgICBwcmVzc2VzQnVpbHQsXG4gICAgICBkZWJhdGVzSGVsZDogdGhpcy5kZWJhdGVzSGVsZCxcbiAgICAgIHByb3ZpbmNlczogdGhpcy5wcm92aW5jZXMubWFwKChwKSA9PiAoeyAuLi5wIH0pKSxcbiAgICAgIHJhaWxzOiB0aGlzLnJhaWxzLm1hcCgocikgPT4gKHsgLi4uciB9KSksXG4gICAgICBsYXN0RGlzcGF0Y2g6IHRoaXMubGFzdERpc3BhdGNoID8geyAuLi50aGlzLmxhc3REaXNwYXRjaCB9IDogbnVsbCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBjYW5BY3QoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuYWN0aXZlRXZlbnQgJiYgdGhpcy5hY3Rpb25Qb2ludHMgPiAwO1xuICB9XG5cbiAgcHVibGljIGJ1aWxkUmFpbChyYWlsSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICghdGhpcy5jYW5BY3QoKSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHJhaWwgPSB0aGlzLnJhaWxzLmZpbmQoKHIpID0+IHIuaWQgPT09IHJhaWxJZCk7XG4gICAgaWYgKCFyYWlsIHx8IHJhaWwuYnVpbHQgfHwgdGhpcy50cmVhc3VyeSA8IHJhaWwuY29zdCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy50cmVhc3VyeSAtPSByYWlsLmNvc3Q7XG4gICAgdGhpcy5hY3Rpb25Qb2ludHMgLT0gMTtcbiAgICByYWlsLmJ1aWx0ID0gdHJ1ZTtcblxuICAgIHRoaXMudGF4QXV0aG9yaXR5ID0gY2xhbXAodGhpcy50YXhBdXRob3JpdHkgKyA2LCAwLCAxMDApO1xuICAgIHRoaXMudW5pdHkgPSBjbGFtcCh0aGlzLnVuaXR5ICsgNSwgMCwgMTAwKTtcbiAgICB0aGlzLmxpdGVyYWN5ID0gY2xhbXAodGhpcy5saXRlcmFjeSArIDIsIDAsIDEwMCk7XG5cbiAgICBjb25zdCB0YXJnZXRJZCA9IHRoaXMuc2VsZWN0ZWRQcm92aW5jZUlkID09PSByYWlsLmZyb20gPyByYWlsLnRvIDogcmFpbC5mcm9tO1xuICAgIGNvbnN0IGZyb21OYW1lID0gdGhpcy5nZXRQcm92aW5jZShyYWlsLmZyb20pPy5uYW1lID8/IHJhaWwuZnJvbTtcbiAgICBjb25zdCB0b05hbWUgPSB0aGlzLmdldFByb3ZpbmNlKHJhaWwudG8pPy5uYW1lID8/IHJhaWwudG87XG5cbiAgICB0aGlzLmxhc3REaXNwYXRjaCA9IHtcbiAgICAgIHRpdGxlOiBgJHtyYWlsLm5hbWV9IE9wZW5lZGAsXG4gICAgICBib2R5OiBgUmFpbCBsaW5rIGNvbXBsZXRlZCBiZXR3ZWVuICR7ZnJvbU5hbWV9IGFuZCAke3RvTmFtZX0uICs2IFRheCBBdXRob3JpdHksICs1IFVuaXR5LCArMiBMaXRlcmFjeS5gLFxuICAgICAgaXNBbGVydDogZmFsc2UsXG4gICAgfTtcblxuICAgIHRoaXMuZW1pdCgnc291bmQnLCAncmFpbCcpO1xuICAgIHRoaXMuZW1pdCgnbWFwRWZmZWN0Jywge1xuICAgICAgcHJvdmluY2VJZDogdGFyZ2V0SWQsXG4gICAgICB0ZXh0OiBgKzYgVGF4ICArNSBVbml0eWAsXG4gICAgICBjb2xvcjogJyMxRjZFNkMnLFxuICAgICAga2luZDogJ3JhaWwnLFxuICAgICAgcmFpbElkOiByYWlsLmlkLFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcHVibGlzaEpvdXJuYWwocHJvdmluY2VJZDogc3RyaW5nLCBzdGFuY2U6IEVkaXRvcmlhbFN0YW5jZSk6IGJvb2xlYW4ge1xuICAgIGlmICghdGhpcy5jYW5BY3QoKSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHByb3YgPSB0aGlzLmdldFByb3ZpbmNlKHByb3ZpbmNlSWQpO1xuICAgIGNvbnN0IGNvc3QgPSAyMDtcbiAgICBpZiAoIXByb3YgfHwgdGhpcy50cmVhc3VyeSA8IGNvc3QpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMudHJlYXN1cnkgLT0gY29zdDtcbiAgICB0aGlzLmFjdGlvblBvaW50cyAtPSAxO1xuICAgIHByb3YuaGFzUHJlc3MgPSB0cnVlO1xuICAgIHByb3YucHJlc3NCb2xkID0gc3RhbmNlID09PSAnYm9sZCc7XG5cbiAgICBjb25zdCByYWlsQm9udXMgPSBNYXRoLm1pbigzLCB0aGlzLmNvdW50QnVpbHRSYWlsc0Zvcihwcm92aW5jZUlkKSk7XG4gICAgaWYgKHN0YW5jZSA9PT0gJ2JvbGQnKSB7XG4gICAgICBjb25zdCBsaXRHYWluID0gOSArIHJhaWxCb251cztcbiAgICAgIGNvbnN0IGVudGhHYWluID0gODtcbiAgICAgIGNvbnN0IHVuaXR5R2FpbiA9IDQ7XG4gICAgICB0aGlzLmxpdGVyYWN5ID0gY2xhbXAodGhpcy5saXRlcmFjeSArIGxpdEdhaW4sIDAsIDEwMCk7XG4gICAgICB0aGlzLmVudGh1c2lhc20gPSBjbGFtcCh0aGlzLmVudGh1c2lhc20gKyBlbnRoR2FpbiwgMCwgMTAwKTtcbiAgICAgIHRoaXMudW5pdHkgPSBjbGFtcCh0aGlzLnVuaXR5ICsgdW5pdHlHYWluLCAwLCAxMDApO1xuXG4gICAgICAvLyBJbW1lZGlhdGUgcmFpZCBjaGVjayBpZiB3YXJsb3JkL2NvbnRlc3RlZCB3aXRob3V0IHNhZmUgcGFzc2FnZVxuICAgICAgbGV0IHJhaWRlZCA9IGZhbHNlO1xuICAgICAgaWYgKHByb3Yuc3RhdHVzICE9PSAnbG95YWwnICYmIHByb3Yuc2FmZVBhc3NhZ2VUdXJucyA8PSAwKSB7XG4gICAgICAgIGNvbnN0IHJpc2sgPSBwcm92LnN0YXR1cyA9PT0gJ3dhcmxvcmQnID8gMC41NSA6IDAuMzA7XG4gICAgICAgIGlmICh0aGlzLm5leHRSYW5kKCkgPCByaXNrKSB7XG4gICAgICAgICAgcmFpZGVkID0gdHJ1ZTtcbiAgICAgICAgICBwcm92Lmhhc1ByZXNzID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy50YXhBdXRob3JpdHkgPSBjbGFtcCh0aGlzLnRheEF1dGhvcml0eSAtIDMsIDAsIDEwMCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHJhaWRlZCkge1xuICAgICAgICB0aGlzLmxhc3REaXNwYXRjaCA9IHtcbiAgICAgICAgICB0aXRsZTogYFByZXNzIFJhaWRlZCBpbiAke3Byb3YubmFtZX0hYCxcbiAgICAgICAgICBib2R5OiBgQm9sZCBicm9hZHNoZWV0cyBzcGFya2VkICske2xpdEdhaW59IExpdGVyYWN5ICYgKyR7ZW50aEdhaW59IEVudGh1c2lhc20gYmVmb3JlIGdhcnJpc29uIHBvbGljZSBzbWFzaGVkIHRoZSB0eXBlc2V0LiBTZWN1cmUgU2FmZSBQYXNzYWdlIG5leHQgdGltZSFgLFxuICAgICAgICAgIGlzQWxlcnQ6IHRydWUsXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMuZW1pdCgnc291bmQnLCAncmFpZCcpO1xuICAgICAgICB0aGlzLmVtaXQoJ21hcEVmZmVjdCcsIHtcbiAgICAgICAgICBwcm92aW5jZUlkLFxuICAgICAgICAgIHRleHQ6IGBSQUlERUQhICske2xpdEdhaW59IExpdGAsXG4gICAgICAgICAgY29sb3I6ICcjQjgzQjJBJyxcbiAgICAgICAgICBraW5kOiAncmFpZCcsXG4gICAgICAgIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5sYXN0RGlzcGF0Y2ggPSB7XG4gICAgICAgICAgdGl0bGU6IGBCb2xkIEJhaWh1YSBFZGl0aW9uIGluICR7cHJvdi5uYW1lfWAsXG4gICAgICAgICAgYm9keTogYFN0dWRlbnQgcHJlc3NlcyBjaXJjdWxhdGVkIGNyaXNwIGNyaXRpcXVlcyBhbG9uZyAke3JhaWxCb251c30gcmFpbCBsaW5rcy4gKyR7bGl0R2Fpbn0gTGl0ZXJhY3ksICske2VudGhHYWlufSBFbnRodXNpYXNtLCArJHt1bml0eUdhaW59IFVuaXR5LmAsXG4gICAgICAgICAgaXNBbGVydDogZmFsc2UsXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMuZW1pdCgnc291bmQnLCAncHJlc3MnKTtcbiAgICAgICAgdGhpcy5lbWl0KCdtYXBFZmZlY3QnLCB7XG4gICAgICAgICAgcHJvdmluY2VJZCxcbiAgICAgICAgICB0ZXh0OiBgKyR7bGl0R2Fpbn0gTGl0ICArJHtlbnRoR2Fpbn0gRW50aGAsXG4gICAgICAgICAgY29sb3I6ICcjQzg4QTM2JyxcbiAgICAgICAgICBraW5kOiAncHJlc3MnLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgbGl0R2FpbiA9IDUgKyBNYXRoLmZsb29yKHJhaWxCb251cyAvIDIpO1xuICAgICAgY29uc3QgZW50aEdhaW4gPSAzO1xuICAgICAgY29uc3QgdW5pdHlHYWluID0gNDtcbiAgICAgIHRoaXMubGl0ZXJhY3kgPSBjbGFtcCh0aGlzLmxpdGVyYWN5ICsgbGl0R2FpbiwgMCwgMTAwKTtcbiAgICAgIHRoaXMuZW50aHVzaWFzbSA9IGNsYW1wKHRoaXMuZW50aHVzaWFzbSArIGVudGhHYWluLCAwLCAxMDApO1xuICAgICAgdGhpcy51bml0eSA9IGNsYW1wKHRoaXMudW5pdHkgKyB1bml0eUdhaW4sIDAsIDEwMCk7XG5cbiAgICAgIHRoaXMubGFzdERpc3BhdGNoID0ge1xuICAgICAgICB0aXRsZTogYEVkaXRvcmlhbCBDb21wcm9taXNlIGluICR7cHJvdi5uYW1lfWAsXG4gICAgICAgIGJvZHk6IGBNZWFzdXJlZCBjaXZpYyBlc3NheXMgZXNjYXBlZCBjZW5zb3JzaGlwIGFuZCBrZXB0IHRoZSBwcmVzcyBydW5uaW5nIHNhZmVseS4gKyR7bGl0R2Fpbn0gTGl0ZXJhY3ksICske3VuaXR5R2Fpbn0gVW5pdHkuYCxcbiAgICAgICAgaXNBbGVydDogZmFsc2UsXG4gICAgICB9O1xuICAgICAgdGhpcy5lbWl0KCdzb3VuZCcsICdwcmVzcycpO1xuICAgICAgdGhpcy5lbWl0KCdtYXBFZmZlY3QnLCB7XG4gICAgICAgIHByb3ZpbmNlSWQsXG4gICAgICAgIHRleHQ6IGArJHtsaXRHYWlufSBMaXQgICske3VuaXR5R2Fpbn0gVW5pdHlgLFxuICAgICAgICBjb2xvcjogJyNDODhBMzYnLFxuICAgICAgICBraW5kOiAncHJlc3MnLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5jaGVja0luc3RhbnREZWZlYXQoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIG5lZ290aWF0ZVNhZmVQYXNzYWdlKHByb3ZpbmNlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICghdGhpcy5jYW5BY3QoKSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHByb3YgPSB0aGlzLmdldFByb3ZpbmNlKHByb3ZpbmNlSWQpO1xuICAgIGNvbnN0IHl1YW5Db3N0ID0gMTU7XG4gICAgY29uc3QgdGF4Q29zdCA9IDU7XG4gICAgaWYgKCFwcm92IHx8IHRoaXMudHJlYXN1cnkgPCB5dWFuQ29zdCB8fCB0aGlzLnRheEF1dGhvcml0eSA8PSB0YXhDb3N0KSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnRyZWFzdXJ5IC09IHl1YW5Db3N0O1xuICAgIHRoaXMudGF4QXV0aG9yaXR5ID0gY2xhbXAodGhpcy50YXhBdXRob3JpdHkgLSB0YXhDb3N0LCAwLCAxMDApO1xuICAgIHRoaXMuYWN0aW9uUG9pbnRzIC09IDE7XG4gICAgcHJvdi5zYWZlUGFzc2FnZVR1cm5zID0gMztcbiAgICB0aGlzLnVuaXR5ID0gY2xhbXAodGhpcy51bml0eSArIDMsIDAsIDEwMCk7XG5cbiAgICB0aGlzLmxhc3REaXNwYXRjaCA9IHtcbiAgICAgIHRpdGxlOiBgU2FmZSBQYXNzYWdlIFNlYWxlZCBpbiAke3Byb3YubmFtZX1gLFxuICAgICAgYm9keTogYFRyYWRlZCByYWlsd2F5IHRheCBzaGFyZXMgKC01IFRheCBBdXRoLCAtXHUwMEE1MTUpIHdpdGggdGhlIGdvdmVybm9yLiBQcmVzc2VzIGFuZCByYWlscyBpbiAke3Byb3YubmFtZX0gYXJlIHNoaWVsZGVkIGZyb20gcmFpZHMgZm9yIDMgdHVybnMuYCxcbiAgICAgIGlzQWxlcnQ6IGZhbHNlLFxuICAgIH07XG5cbiAgICB0aGlzLmVtaXQoJ3NvdW5kJywgJ3Blcm1pdCcpO1xuICAgIHRoaXMuZW1pdCgnbWFwRWZmZWN0Jywge1xuICAgICAgcHJvdmluY2VJZCxcbiAgICAgIHRleHQ6IGBTYWZlIFBhc3NhZ2UgKDNUKWAsXG4gICAgICBjb2xvcjogJyMxRjZFNkMnLFxuICAgICAga2luZDogJ3Blcm1pdCcsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBob3N0UHVibGljRGViYXRlKHByb3ZpbmNlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICghdGhpcy5jYW5BY3QoKSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHByb3YgPSB0aGlzLmdldFByb3ZpbmNlKHByb3ZpbmNlSWQpO1xuICAgIGNvbnN0IGNvc3QgPSAxMDtcbiAgICBpZiAoIXByb3YgfHwgIXByb3YuaGFzVW5pdmVyc2l0eSB8fCB0aGlzLnRyZWFzdXJ5IDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy50cmVhc3VyeSAtPSBjb3N0O1xuICAgIHRoaXMuYWN0aW9uUG9pbnRzIC09IDE7XG4gICAgdGhpcy5kZWJhdGVzSGVsZCArPSAxO1xuXG4gICAgY29uc3QgcHJlc3NCb251cyA9IHByb3YuaGFzUHJlc3MgPyAzIDogMDtcbiAgICBjb25zdCBlbnRoR2FpbiA9IDEwICsgcHJlc3NCb251cztcbiAgICBjb25zdCB1bml0eUdhaW4gPSA3O1xuICAgIGNvbnN0IGxpdEdhaW4gPSA0O1xuXG4gICAgdGhpcy5lbnRodXNpYXNtID0gY2xhbXAodGhpcy5lbnRodXNpYXNtICsgZW50aEdhaW4sIDAsIDEwMCk7XG4gICAgdGhpcy51bml0eSA9IGNsYW1wKHRoaXMudW5pdHkgKyB1bml0eUdhaW4sIDAsIDEwMCk7XG4gICAgdGhpcy5saXRlcmFjeSA9IGNsYW1wKHRoaXMubGl0ZXJhY3kgKyBsaXRHYWluLCAwLCAxMDApO1xuXG4gICAgLy8gSW5zcGlyaW5nIGRlYmF0ZSBpbiBhIGNvbnRlc3RlZCB1bml2ZXJzaXR5IGNpdHkgY2FuIHN3YXkgaXQgbG95YWxcbiAgICBsZXQgc3dheWVkID0gZmFsc2U7XG4gICAgaWYgKHByb3Yuc3RhdHVzID09PSAnY29udGVzdGVkJyAmJiB0aGlzLmVudGh1c2lhc20gPj0gNDUpIHtcbiAgICAgIHByb3Yuc3RhdHVzID0gJ2xveWFsJztcbiAgICAgIHN3YXllZCA9IHRydWU7XG4gICAgfVxuXG4gICAgdGhpcy5sYXN0RGlzcGF0Y2ggPSB7XG4gICAgICB0aXRsZTogYE9wZW4tQWlyIERlYmF0ZSBhdCAke3Byb3YubmFtZX0gU3RlcHNgLFxuICAgICAgYm9keTogc3dheWVkXG4gICAgICAgID8gYFN0dWRlbnRzIGFuZCBjaXRpemVucyBwYWNrZWQgdGhlIHVuaXZlcnNpdHkgc3RlcHMhICske2VudGhHYWlufSBFbnRodXNpYXNtLCArJHt1bml0eUdhaW59IFVuaXR5LCBhbmQgJHtwcm92Lm5hbWV9IGRlY2xhcmVzIENvbnN0aXR1dGlvbmFsIExveWFsdHkhYFxuICAgICAgICA6IGBTcGlyaXRlZCBzcGVlY2hlcyBlY2hvZWQgYWNyb3NzICR7cHJvdi5uYW1lfSdzIHVuaXZlcnNpdHkgc3RlcHMuICske2VudGhHYWlufSBFbnRodXNpYXNtLCArJHt1bml0eUdhaW59IFVuaXR5LCArJHtsaXRHYWlufSBMaXRlcmFjeS5gLFxuICAgICAgaXNBbGVydDogZmFsc2UsXG4gICAgfTtcblxuICAgIHRoaXMuZW1pdCgnc291bmQnLCAnZGViYXRlJyk7XG4gICAgdGhpcy5lbWl0KCdtYXBFZmZlY3QnLCB7XG4gICAgICBwcm92aW5jZUlkLFxuICAgICAgdGV4dDogYCske2VudGhHYWlufSBFbnRoICArJHt1bml0eUdhaW59IFVuaXR5YCxcbiAgICAgIGNvbG9yOiAnI0M0NUEyRCcsXG4gICAgICBraW5kOiAnZGViYXRlJyxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGNvbnZlbmVBc3NlbWJseShwcm92aW5jZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuY2FuQWN0KCkpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBwcm92ID0gdGhpcy5nZXRQcm92aW5jZShwcm92aW5jZUlkKTtcbiAgICBjb25zdCBjb3N0ID0gMzU7XG4gICAgaWYgKCFwcm92IHx8IHByb3Yuc3RhdHVzID09PSAnbG95YWwnIHx8IHRoaXMudHJlYXN1cnkgPCBjb3N0KSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgdGhpcy5hY3Rpb25Qb2ludHMgLT0gMTtcblxuICAgIGNvbnN0IHByZXZTdGF0dXMgPSBwcm92LnN0YXR1cztcbiAgICBwcm92LnN0YXR1cyA9IHByZXZTdGF0dXMgPT09ICd3YXJsb3JkJyA/ICdjb250ZXN0ZWQnIDogJ2xveWFsJztcbiAgICB0aGlzLnVuaXR5ID0gY2xhbXAodGhpcy51bml0eSArIDYsIDAsIDEwMCk7XG4gICAgdGhpcy50YXhBdXRob3JpdHkgPSBjbGFtcCh0aGlzLnRheEF1dGhvcml0eSArIDQsIDAsIDEwMCk7XG5cbiAgICB0aGlzLmxhc3REaXNwYXRjaCA9IHtcbiAgICAgIHRpdGxlOiBgUHJvdmluY2lhbCBBc3NlbWJseSBpbiAke3Byb3YubmFtZX1gLFxuICAgICAgYm9keTpcbiAgICAgICAgcHJvdi5zdGF0dXMgPT09ICdsb3lhbCdcbiAgICAgICAgICA/IGAke3Byb3YubmFtZX0ncyBkZWxlZ2F0ZXMgcmF0aWZ5IHRoZSBDb25zdGl0dXRpb25hbCBDb21wYWN0ISArNiBVbml0eSwgKzQgVGF4IEF1dGhvcml0eS5gXG4gICAgICAgICAgOiBgQ2l2aWMgZGVsZWdhdGVzIGluICR7cHJvdi5uYW1lfSBjdXJiIHdhcmxvcmQgY29udHJvbFx1MjAxNHByb3ZpbmNlIGlzIG5vdyBDb250ZXN0ZWQgKCs2IFVuaXR5LCArNCBUYXggQXV0aG9yaXR5KS5gLFxuICAgICAgaXNBbGVydDogZmFsc2UsXG4gICAgfTtcblxuICAgIHRoaXMuZW1pdCgnc291bmQnLCAncGVybWl0Jyk7XG4gICAgdGhpcy5lbWl0KCdtYXBFZmZlY3QnLCB7XG4gICAgICBwcm92aW5jZUlkLFxuICAgICAgdGV4dDogcHJvdi5zdGF0dXMgPT09ICdsb3lhbCcgPyBgQ29uc3RpdHV0aW9uYWwhYCA6IGBDb250ZXN0ZWQhYCxcbiAgICAgIGNvbG9yOiAnIzFGNkU2QycsXG4gICAgICBraW5kOiAnYXNzZW1ibHknLFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZW5kVHVybigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmFjdGl2ZUV2ZW50KSByZXR1cm47XG5cbiAgICAvLyAxLiBDb2xsZWN0IHByb3ZpbmNpYWwgdGF4IGluY29tZVxuICAgIGxldCBpbmNvbWUgPSAwO1xuICAgIGNvbnN0IGJ1aWx0UmFpbHMgPSB0aGlzLnJhaWxzLmZpbHRlcigocikgPT4gci5idWlsdCkubGVuZ3RoO1xuICAgIGNvbnN0IHRheE11bHRpcGxpZXIgPSAwLjQ1ICsgKHRoaXMudGF4QXV0aG9yaXR5IC8gMTAwKSAqIDAuNzU7XG5cbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wcm92aW5jZXMpIHtcbiAgICAgIGlmIChwLnN0YXR1cyA9PT0gJ2xveWFsJykgaW5jb21lICs9IHAudGF4WWllbGQ7XG4gICAgICBlbHNlIGlmIChwLnN0YXR1cyA9PT0gJ2NvbnRlc3RlZCcpIGluY29tZSArPSBNYXRoLnJvdW5kKHAudGF4WWllbGQgKiAwLjU1KTtcbiAgICAgIGVsc2UgaW5jb21lICs9IE1hdGgucm91bmQocC50YXhZaWVsZCAqIDAuMTUpO1xuXG4gICAgICBpZiAocC5zYWZlUGFzc2FnZVR1cm5zID4gMCkge1xuICAgICAgICBwLnNhZmVQYXNzYWdlVHVybnMgLT0gMTtcbiAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgcmFpbERpdmlkZW5kID0gYnVpbHRSYWlscyAqIDc7XG4gICAgY29uc3QgdG90YWxJbmNvbWUgPSBNYXRoLnJvdW5kKChpbmNvbWUgKyByYWlsRGl2aWRlbmQpICogdGF4TXVsdGlwbGllcik7XG4gICAgdGhpcy50cmVhc3VyeSArPSB0b3RhbEluY29tZTtcblxuICAgIC8vIFBhc3NpdmUgdmVybmFjdWxhciBzcHJlYWQgZnJvbSBhY3RpdmUgcHJlc3Nlc1xuICAgIGNvbnN0IGFjdGl2ZVByZXNzZXMgPSB0aGlzLnByb3ZpbmNlcy5maWx0ZXIoKHApID0+IHAuaGFzUHJlc3MpLmxlbmd0aDtcbiAgICBpZiAoYWN0aXZlUHJlc3NlcyA+IDApIHtcbiAgICAgIHRoaXMubGl0ZXJhY3kgPSBjbGFtcCh0aGlzLmxpdGVyYWN5ICsgTWF0aC5taW4oNCwgYWN0aXZlUHJlc3NlcyksIDAsIDEwMCk7XG4gICAgfVxuXG4gICAgLy8gMi4gV2FybG9yZCBzcGxpbnRlcmluZyBwcmVzc3VyZSAmIHJhaWRzIHdoZW4gQ2VudHJhbCBUYXggQXV0aG9yaXR5IGlzIGxvd1xuICAgIGxldCByYWlkTm90ZSA9ICcnO1xuICAgIGlmICh0aGlzLnRheEF1dGhvcml0eSA8IDQ1KSB7XG4gICAgICBjb25zdCBwcmVzc3VyZSA9ICg0NSAtIHRoaXMudGF4QXV0aG9yaXR5KSAvIDQ1O1xuICAgICAgdGhpcy50YXhBdXRob3JpdHkgPSBjbGFtcCh0aGlzLnRheEF1dGhvcml0eSAtIE1hdGguY2VpbChwcmVzc3VyZSAqIDQpLCAwLCAxMDApO1xuXG4gICAgICAvLyBGaW5kIGEgdnVsbmVyYWJsZSBub24td2FybG9yZCBwcm92aW5jZSB3aXRob3V0IFNhZmUgUGFzc2FnZVxuICAgICAgY29uc3QgY2FuZGlkYXRlcyA9IHRoaXMucHJvdmluY2VzLmZpbHRlcihcbiAgICAgICAgKHApID0+IHAuc3RhdHVzICE9PSAnd2FybG9yZCcgJiYgcC5zYWZlUGFzc2FnZVR1cm5zIDw9IDAsXG4gICAgICApO1xuICAgICAgaWYgKGNhbmRpZGF0ZXMubGVuZ3RoID4gMCAmJiB0aGlzLm5leHRSYW5kKCkgPCAwLjM1ICsgcHJlc3N1cmUgKiAwLjQ1KSB7XG4gICAgICAgIC8vIFByZWZlciBjb250ZXN0ZWQgcHJvdmluY2VzIGZpcnN0XG4gICAgICAgIGNvbnN0IGNvbnRlc3RlZCA9IGNhbmRpZGF0ZXMuZmlsdGVyKChwKSA9PiBwLnN0YXR1cyA9PT0gJ2NvbnRlc3RlZCcpO1xuICAgICAgICBjb25zdCBwb29sID0gY29udGVzdGVkLmxlbmd0aCA+IDAgPyBjb250ZXN0ZWQgOiBjYW5kaWRhdGVzO1xuICAgICAgICBjb25zdCB0YXJnZXQgPSBwb29sW01hdGguZmxvb3IodGhpcy5uZXh0UmFuZCgpICogcG9vbC5sZW5ndGgpXTtcblxuICAgICAgICBpZiAodGFyZ2V0LnN0YXR1cyA9PT0gJ2NvbnRlc3RlZCcpIHtcbiAgICAgICAgICB0YXJnZXQuc3RhdHVzID0gJ3dhcmxvcmQnO1xuICAgICAgICAgIGlmICh0YXJnZXQuaGFzUHJlc3MpIHRhcmdldC5oYXNQcmVzcyA9IGZhbHNlO1xuICAgICAgICAgIHRoaXMudW5pdHkgPSBjbGFtcCh0aGlzLnVuaXR5IC0gNiwgMCwgMTAwKTtcbiAgICAgICAgICByYWlkTm90ZSA9IGAgTG93IHRheCBhdXRob3JpdHkgbGV0IHdhcmxvcmRzIHNwbGludGVyICR7dGFyZ2V0Lm5hbWV9IWA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGFyZ2V0LnN0YXR1cyA9ICdjb250ZXN0ZWQnO1xuICAgICAgICAgIHRoaXMudW5pdHkgPSBjbGFtcCh0aGlzLnVuaXR5IC0gNCwgMCwgMTAwKTtcbiAgICAgICAgICByYWlkTm90ZSA9IGAgUmVnaW9uYWwgY29tbWFuZGVycyBjaGFsbGVuZ2VkIGF1dGhvcml0eSBpbiAke3RhcmdldC5uYW1lfSFgO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5lbWl0KCdzb3VuZCcsICdyYWlkJyk7XG4gICAgICAgIHRoaXMuZW1pdCgnbWFwRWZmZWN0Jywge1xuICAgICAgICAgIHByb3ZpbmNlSWQ6IHRhcmdldC5pZCxcbiAgICAgICAgICB0ZXh0OiB0YXJnZXQuc3RhdHVzID09PSAnd2FybG9yZCcgPyAnU1BMSU5URVJFRCEnIDogJ0NPTlRFU1RFRCEnLFxuICAgICAgICAgIGNvbG9yOiAnI0I4M0IyQScsXG4gICAgICAgICAga2luZDogJ3JhaWQnLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgLy8gU3Ryb25nIHRheCBhdXRob3JpdHkgZ2VudGx5IHN0YWJpbGl6ZXMgZW50aHVzaWFzbS90YXhcbiAgICAgIHRoaXMudGF4QXV0aG9yaXR5ID0gY2xhbXAodGhpcy50YXhBdXRob3JpdHkgLSAxLCAwLCAxMDApO1xuICAgIH1cblxuICAgIC8vIDMuIEFkdmFuY2UgdGltZWxpbmVcbiAgICB0aGlzLnR1cm5JbmRleCArPSAxO1xuICAgIHRoaXMuYWN0aW9uUG9pbnRzID0gdGhpcy5tYXhBY3Rpb25Qb2ludHM7XG5cbiAgICAvLyA0LiBDaGVjayB3aW4vbG9zc1xuICAgIGlmICh0aGlzLmNoZWNrSW5zdGFudERlZmVhdCgpKSB7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnR1cm5JbmRleCA+PSBUSU1FTElORV9MQUJFTFMubGVuZ3RoIC0gMSkge1xuICAgICAgLy8gUmVhY2hlZCAxOTIwIFExISBFdmFsdWF0ZSB2aWN0b3J5XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICBpZiAodGhpcy51bml0eSA+PSA2MCAmJiB0aGlzLmxpdGVyYWN5ID49IDYwICYmIHRoaXMuY29tcHV0ZUZyYWdtZW50YXRpb24oKSA8IDEwMCAmJiB0aGlzLnRheEF1dGhvcml0eSA+IDApIHtcbiAgICAgICAgdGhpcy5vdXRjb21lID0gJ3ZpY3RvcnknO1xuICAgICAgICB0aGlzLmVtaXQoJ3NvdW5kJywgJ3ZpY3RvcnknKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMub3V0Y29tZSA9ICdkZWZlYXRfZ29hbHMnO1xuICAgICAgICB0aGlzLmVtaXQoJ3NvdW5kJywgJ3JhaWQnKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5sYXN0RGlzcGF0Y2ggPSB7XG4gICAgICB0aXRsZTogYFF1YXJ0ZXIgQ2xvc2VkIFx1MjAyMiArXHUwMEE1JHt0b3RhbEluY29tZX0gUmV2ZW51ZWAsXG4gICAgICBib2R5OiBgQ29sbGVjdGVkIFx1MDBBNSR7dG90YWxJbmNvbWV9IGFjcm9zcyBwcm92aW5jZXMgJiAke2J1aWx0UmFpbHN9IHJhaWwgbGluZXMuJHtyYWlkTm90ZX1gLFxuICAgICAgaXNBbGVydDogcmFpZE5vdGUubGVuZ3RoID4gMCxcbiAgICB9O1xuXG4gICAgLy8gNS4gVHJpZ2dlciBzY3JpcHRlZCBvciBkeW5hbWljIGhpc3RvcmljYWwgZXZlbnRcbiAgICBjb25zdCBzY3JpcHRlZCA9IFNDUklQVEVEX0VWRU5UUy5maW5kKChlKSA9PiBlLnRyaWdnZXJUdXJuID09PSB0aGlzLnR1cm5JbmRleCk7XG4gICAgaWYgKHNjcmlwdGVkKSB7XG4gICAgICB0aGlzLmFjdGl2ZUV2ZW50ID0geyAuLi5zY3JpcHRlZCB9O1xuICAgIH0gZWxzZSBpZiAodGhpcy50dXJuSW5kZXggJSAyID09PSAwKSB7XG4gICAgICBjb25zdCBkeW4gPSBEWU5BTUlDX0VWRU5UU1t0aGlzLmR5bmFtaWNDdXJzb3IgJSBEWU5BTUlDX0VWRU5UUy5sZW5ndGhdO1xuICAgICAgdGhpcy5keW5hbWljQ3Vyc29yICs9IDE7XG4gICAgICB0aGlzLmFjdGl2ZUV2ZW50ID0ge1xuICAgICAgICAuLi5keW4sXG4gICAgICAgIGRhdGVMYWJlbDogVElNRUxJTkVfTEFCRUxTW3RoaXMudHVybkluZGV4XSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgaWYgKCFyYWlkTm90ZSkge1xuICAgICAgdGhpcy5lbWl0KCdzb3VuZCcsICd0dXJuJyk7XG4gICAgfVxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZUV2ZW50Q2hvaWNlKGNob2ljZUluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlRXZlbnQpIHJldHVybjtcbiAgICBjb25zdCBjaG9pY2UgPSB0aGlzLmFjdGl2ZUV2ZW50LmNob2ljZXNbY2hvaWNlSW5kZXhdO1xuICAgIGlmICghY2hvaWNlKSByZXR1cm47XG5cbiAgICBjb25zdCBkID0gY2hvaWNlLmRlbHRhO1xuICAgIGlmIChkLnRheEF1dGhvcml0eSkgdGhpcy50YXhBdXRob3JpdHkgPSBjbGFtcCh0aGlzLnRheEF1dGhvcml0eSArIGQudGF4QXV0aG9yaXR5LCAwLCAxMDApO1xuICAgIGlmIChkLmxpdGVyYWN5KSB0aGlzLmxpdGVyYWN5ID0gY2xhbXAodGhpcy5saXRlcmFjeSArIGQubGl0ZXJhY3ksIDAsIDEwMCk7XG4gICAgaWYgKGQudW5pdHkpIHRoaXMudW5pdHkgPSBjbGFtcCh0aGlzLnVuaXR5ICsgZC51bml0eSwgMCwgMTAwKTtcbiAgICBpZiAoZC5lbnRodXNpYXNtKSB0aGlzLmVudGh1c2lhc20gPSBjbGFtcCh0aGlzLmVudGh1c2lhc20gKyBkLmVudGh1c2lhc20sIDAsIDEwMCk7XG4gICAgaWYgKGQudHJlYXN1cnkpIHRoaXMudHJlYXN1cnkgPSBNYXRoLm1heCgwLCB0aGlzLnRyZWFzdXJ5ICsgZC50cmVhc3VyeSk7XG5cbiAgICBpZiAoZC5sb3lhbFByb3ZpbmNlSWQpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmdldFByb3ZpbmNlKGQubG95YWxQcm92aW5jZUlkKTtcbiAgICAgIGlmIChwKSBwLnN0YXR1cyA9ICdsb3lhbCc7XG4gICAgfVxuICAgIGlmIChkLndhcmxvcmRQcm92aW5jZUlkKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5nZXRQcm92aW5jZShkLndhcmxvcmRQcm92aW5jZUlkKTtcbiAgICAgIGlmIChwICYmIHAuc2FmZVBhc3NhZ2VUdXJucyA8PSAwKSB7XG4gICAgICAgIHAuc3RhdHVzID0gcC5zdGF0dXMgPT09ICdsb3lhbCcgPyAnY29udGVzdGVkJyA6ICd3YXJsb3JkJztcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmxhc3REaXNwYXRjaCA9IHtcbiAgICAgIHRpdGxlOiB0aGlzLmFjdGl2ZUV2ZW50LnRpdGxlLFxuICAgICAgYm9keTogY2hvaWNlLmRpc3BhdGNoLFxuICAgICAgaXNBbGVydDogZmFsc2UsXG4gICAgfTtcbiAgICB0aGlzLmFjdGl2ZUV2ZW50ID0gbnVsbDtcblxuICAgIHRoaXMuY2hlY2tJbnN0YW50RGVmZWF0KCk7XG4gICAgdGhpcy5lbWl0KCdzb3VuZCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrSW5zdGFudERlZmVhdCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy50YXhBdXRob3JpdHkgPD0gMCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5vdXRjb21lID0gJ2RlZmVhdF90YXgnO1xuICAgICAgdGhpcy5lbWl0KCdzb3VuZCcsICdyYWlkJyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuY29tcHV0ZUZyYWdtZW50YXRpb24oKSA+PSAxMDApIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMub3V0Y29tZSA9ICdkZWZlYXRfd2FybG9yZCc7XG4gICAgICB0aGlzLmVtaXQoJ3NvdW5kJywgJ3JhaWQnKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwcml2YXRlIGVtaXRTdGF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgdHlwZSB7IEdhbWVTaW11bGF0aW9uIH0gZnJvbSAnLi4vc3RhdGUvc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IEdhbWVTdGF0ZVNuYXBzaG90LCBNYXBFZmZlY3RFdmVudCwgUHJvdmluY2UsIFJhaWxMaW5rIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgUHJvdmluY2VWaXN1YWwge1xuICBpZDogc3RyaW5nO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGdsb3dSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBzZWxlY3Rpb25SaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBzdGF0dXNEaXNjOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICB3YXJsb3JkSGF0Y2g6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbWFpbkljb246IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByZXNzQmFkZ2U6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHVuaUJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwZXJtaXRCYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgbGFiZWxCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgbGFiZWxUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbn1cblxuaW50ZXJmYWNlIFRyYWluVmlzdWFsIHtcbiAgcmFpbElkOiBzdHJpbmc7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgdDogbnVtYmVyO1xuICBkaXI6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIE1pc3RQdWZmIHtcbiAgZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgc3BlZWRYOiBudW1iZXI7XG4gIGJhc2VBbHBoYTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IEdhbWVTaW11bGF0aW9uO1xuICBwcml2YXRlIG9uSG92ZXJQcm92aW5jZT86IChwcm92aW5jZTogUHJvdmluY2UgfCBudWxsLCBjbGllbnRYOiBudW1iZXIsIGNsaWVudFk6IG51bWJlcikgPT4gdm9pZDtcblxuICBwcml2YXRlIG1hcEltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHJhaWxHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBwcm92aW5jZVZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgUHJvdmluY2VWaXN1YWw+KCk7XG4gIHByaXZhdGUgdHJhaW5WaXN1YWxzID0gbmV3IE1hcDxzdHJpbmcsIFRyYWluVmlzdWFsPigpO1xuICBwcml2YXRlIG1pc3RQdWZmczogTWlzdFB1ZmZbXSA9IFtdO1xuICBwcml2YXRlIHN0ZWFtUGFydGljbGVzOiB7IGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkFyYzsgbGlmZTogbnVtYmVyOyBtYXhMaWZlOiBudW1iZXI7IHZ4OiBudW1iZXI7IHZ5OiBudW1iZXIgfVtdID0gW107XG5cbiAgcHJpdmF0ZSBtYXBMZWZ0ID0gMDtcbiAgcHJpdmF0ZSBtYXBUb3AgPSAwO1xuICBwcml2YXRlIG1hcFdpZHRoID0gMTI4MDtcbiAgcHJpdmF0ZSBtYXBIZWlnaHQgPSA3MjA7XG4gIHByaXZhdGUgbWFwU2NhbGUgPSAxO1xuICBwcml2YXRlIHB1bHNlVGltZSA9IDA7XG4gIHByaXZhdGUgc3RlYW1UaW1lciA9IDA7XG5cbiAgcHJpdmF0ZSBib3VuZFN0YXRlSGFuZGxlcj86IChzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZEVmZmVjdEhhbmRsZXI/OiAoZXY6IE1hcEVmZmVjdEV2ZW50KSA9PiB2b2lkO1xuICBwcml2YXRlIGJvdW5kUmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ01hcFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kU2ltdWxhdGlvbihcbiAgICBzaW06IEdhbWVTaW11bGF0aW9uLFxuICAgIG9uSG92ZXJQcm92aW5jZTogKHByb3ZpbmNlOiBQcm92aW5jZSB8IG51bGwsIGNsaWVudFg6IG51bWJlciwgY2xpZW50WTogbnVtYmVyKSA9PiB2b2lkLFxuICApOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uSG92ZXJQcm92aW5jZSA9IG9uSG92ZXJQcm92aW5jZTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2NoaW5hX21hcCcpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NoaW5hX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvY2hpbmFfbWFwLnBuZycpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdodWJfaWNvbnMnKSkge1xuICAgICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdodWJfaWNvbnMnLCAnYXNzZXRzL3Nwcml0ZXMvaHViX2ljb25zXzR4MS5wbmcnLCB7XG4gICAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdsb2NvbW90aXZlJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnbG9jb21vdGl2ZScsICdhc3NldHMvc3ByaXRlcy9sb2NvbW90aXZlLnBuZycpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdwZXJtaXRfc2VhbCcpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Blcm1pdF9zZWFsJywgJ2Fzc2V0cy9zcHJpdGVzL3Blcm1pdF9zZWFsLnBuZycpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5wcm92aW5jZVZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLnRyYWluVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMubWlzdFB1ZmZzID0gW107XG4gICAgdGhpcy5zdGVhbVBhcnRpY2xlcyA9IFtdO1xuICAgIHRoaXMucHVsc2VUaW1lID0gMDtcbiAgICB0aGlzLnN0ZWFtVGltZXIgPSAwO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCBpbmstd2FzaCBDaGluYSBtYXBcbiAgICB0aGlzLm1hcEltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2NoaW5hX21hcCcpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBTdWJ0bGUgZHJpZnRpbmcgaW5rLXdhc2ggbWlzdCB3aXNwcyBvdmVyIHRoZSBzZWFzL21vdW50YWlucyBmb3IgbGl2aW5nIGF0bW9zcGhlcmVcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDU7IGkrKykge1xuICAgICAgY29uc3QgcHVmZiA9IHRoaXMuYWRkXG4gICAgICAgIC5lbGxpcHNlKFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oMTAwLCAxMTAwKSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDEyMCwgNjIwKSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDE4MCwgMzIwKSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDQwLCA3NSksXG4gICAgICAgICAgMHhmN2YxZTMsXG4gICAgICAgICAgMC4xNCxcbiAgICAgICAgKVxuICAgICAgICAuc2V0RGVwdGgoMSk7XG4gICAgICB0aGlzLm1pc3RQdWZmcy5wdXNoKHtcbiAgICAgICAgZ2Z4OiBwdWZmLFxuICAgICAgICBzcGVlZFg6IDQgKyBpICogMS44LFxuICAgICAgICBiYXNlQWxwaGE6IDAuMSArIChpICUgMykgKiAwLjAzLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gMi4gUmFpbCBsaW5lcyBsYXllclxuICAgIHRoaXMucmFpbEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcblxuICAgIC8vIDMuIFByb3ZpbmNlIG5vZGUgY29udGFpbmVyc1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIGZvciAoY29uc3QgcHJvdiBvZiBzbmFwLnByb3ZpbmNlcykge1xuICAgICAgdGhpcy5jcmVhdGVQcm92aW5jZVZpc3VhbChwcm92KTtcbiAgICB9XG5cbiAgICAvLyA0LiBMYXlvdXQgYW5kIGluaXRpYWwgZHJhd1xuICAgIHRoaXMubGF5b3V0TWFwKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnN5bmNWaXN1YWxzKHNuYXApO1xuXG4gICAgLy8gNS4gU3Vic2NyaWJlIHRvIHNpbXVsYXRpb24gJiByZXNpemUgZXZlbnRzIChjbGVhbmVkIHVwIG9uIHNodXRkb3duKVxuICAgIHRoaXMuYm91bmRTdGF0ZUhhbmRsZXIgPSAocykgPT4gdGhpcy5zeW5jVmlzdWFscyhzKTtcbiAgICB0aGlzLmJvdW5kRWZmZWN0SGFuZGxlciA9IChldikgPT4gdGhpcy5zcGF3bk1hcEVmZmVjdChldik7XG4gICAgdGhpcy5ib3VuZFJlc2l6ZUhhbmRsZXIgPSAoZ2FtZVNpemUpID0+IHRoaXMubGF5b3V0TWFwKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuXG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuYm91bmRTdGF0ZUhhbmRsZXIpO1xuICAgIHRoaXMuc2ltLm9uKCdtYXBFZmZlY3QnLCB0aGlzLmJvdW5kRWZmZWN0SGFuZGxlcik7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5ib3VuZFJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5ib3VuZFN0YXRlSGFuZGxlcikgdGhpcy5zaW0ub2ZmKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmJvdW5kU3RhdGVIYW5kbGVyKTtcbiAgICAgIGlmICh0aGlzLmJvdW5kRWZmZWN0SGFuZGxlcikgdGhpcy5zaW0ub2ZmKCdtYXBFZmZlY3QnLCB0aGlzLmJvdW5kRWZmZWN0SGFuZGxlcik7XG4gICAgICBpZiAodGhpcy5ib3VuZFJlc2l6ZUhhbmRsZXIpIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplSGFuZGxlcik7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVByb3ZpbmNlVmlzdWFsKHByb3Y6IFByb3ZpbmNlKTogdm9pZCB7XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDUpO1xuXG4gICAgLy8gT2NocmUgZ2xvdyByaW5nICh2aXNpYmxlIHdoZW4gU3R1ZGVudCBQcmVzcyBpcyBhY3RpdmUpXG4gICAgY29uc3QgZ2xvd1JpbmcgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMzEsIDB4Yzg4YTM2LCAwLjI4KS5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIFNlbGVjdGlvbiBwdWxzZSByaW5nXG4gICAgY29uc3Qgc2VsZWN0aW9uUmluZyA9IHRoaXMuYWRkXG4gICAgICAuY2lyY2xlKDAsIDAsIDI3LCAweDFmNmU2YywgMClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweDFmNmU2YywgMC45NSlcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIEJhY2tpbmcgZGlzYyBmb3IgY3Jpc3AgY29udHJhc3Qgb3ZlciBwYXJjaG1lbnRcbiAgICBjb25zdCBzdGF0dXNEaXNjID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoMCwgMCwgMjIsIDB4ZjZlZmUwLCAwLjk0KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDIuNSwgMHgxZTFjMWEsIDAuOSk7XG5cbiAgICAvLyBIYXRjaGVkIHdhcmxvcmQgaW5rIG92ZXJsYXlcbiAgICBjb25zdCB3YXJsb3JkSGF0Y2ggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHdhcmxvcmRIYXRjaC5saW5lU3R5bGUoMS41LCAweDhhMjgxYiwgMC40NSk7XG4gICAgZm9yIChsZXQgZCA9IC0xNjsgZCA8PSAxNjsgZCArPSA2KSB7XG4gICAgICB3YXJsb3JkSGF0Y2gubGluZUJldHdlZW4oLTE0LCBkLCAxNCwgZCAtIDgpO1xuICAgIH1cblxuICAgIC8vIE1haW4gZW1ibGVtIGljb24gKGZyYW1lIDAgPSBjb25zdGl0dXRpb25hbCBwYXZpbGlvbiwgZnJhbWUgMyA9IHZlcm1pbGlvbiB3YXJsb3JkIHNlYWwpXG4gICAgLy8gaHViX2ljb25zIGNlbGxzIGFyZSBib3R0b20tY2VudGVyIGFuY2hvcmVkIChjb250ZW50IHNwYW5zIHk9MjU0Li41MDggaW4gNTEycHggY2VsbCAtPiBjZW50ZXIgYXQgMC43NDUpXG4gICAgY29uc3QgbWFpbkljb24gPSB0aGlzLmFkZC5zcHJpdGUoMCwgMCwgJ2h1Yl9pY29ucycsIDApLnNldE9yaWdpbigwLjUsIDAuNzQ1KS5zZXRTY2FsZSgwLjE0NSk7XG5cbiAgICAvLyBGZWF0dXJlIGJhZGdlcyBhcm91bmQgbm9kZVxuICAgIGNvbnN0IHByZXNzQmFkZ2UgPSB0aGlzLmFkZC5zcHJpdGUoMjQsIC0xNywgJ2h1Yl9pY29ucycsIDEpLnNldE9yaWdpbigwLjUsIDAuNzQ1KS5zZXRTY2FsZSgwLjA4OCkuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgY29uc3QgdW5pQmFkZ2UgPSB0aGlzLmFkZC5zcHJpdGUoLTI0LCAtMTcsICdodWJfaWNvbnMnLCAyKS5zZXRPcmlnaW4oMC41LCAwLjc0NSkuc2V0U2NhbGUoMC4wODgpLnNldFZpc2libGUoZmFsc2UpO1xuICAgIGNvbnN0IHBlcm1pdEJhZGdlID0gdGhpcy5hZGQuc3ByaXRlKDI0LCAxNSwgJ3Blcm1pdF9zZWFsJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXRTY2FsZSgwLjEwNSkuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBOYW1lcGxhdGVcbiAgICBjb25zdCBzaG9ydE5hbWUgPSBwcm92Lm5hbWUucmVwbGFjZSgnIChXdWNoYW5nKScsICcnKS5yZXBsYWNlKCcgKENhbnRvbiknLCAnJyk7XG4gICAgY29uc3QgbGFiZWxUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDMxLCBzaG9ydE5hbWUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyMxRTFDMUEnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29uc3QgcGFkWCA9IDEyO1xuICAgIGNvbnN0IGxhYmVsQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAzMSwgbGFiZWxUZXh0LndpZHRoICsgcGFkWCwgMjAsIDB4ZjZlZmUwLCAwLjkyKVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEuMiwgMHgxZTFjMWEsIDAuNjUpO1xuXG4gICAgY29udGFpbmVyLmFkZChbXG4gICAgICBnbG93UmluZyxcbiAgICAgIHNlbGVjdGlvblJpbmcsXG4gICAgICBzdGF0dXNEaXNjLFxuICAgICAgd2FybG9yZEhhdGNoLFxuICAgICAgbWFpbkljb24sXG4gICAgICBwcmVzc0JhZGdlLFxuICAgICAgdW5pQmFkZ2UsXG4gICAgICBwZXJtaXRCYWRnZSxcbiAgICAgIGxhYmVsQmcsXG4gICAgICBsYWJlbFRleHQsXG4gICAgXSk7XG5cbiAgICAvLyBHZW5lcm91cyA1Nng1NiBpbnRlcmFjdGl2ZSBoaXQgem9uZSAoPj0gNDRweCBwaG9uZSB0YXAgdGFyZ2V0KVxuICAgIGNvbnN0IGhpdFpvbmUgPSBuZXcgUGhhc2VyLkdlb20uQ2lyY2xlKDAsIDAsIDI4KTtcbiAgICBjb250YWluZXIuc2V0SW50ZXJhY3RpdmUoaGl0Wm9uZSwgUGhhc2VyLkdlb20uQ2lyY2xlLkNvbnRhaW5zKTtcbiAgICBjb250YWluZXIuaW5wdXQhLmN1cnNvciA9ICdwb2ludGVyJztcblxuICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICAgIGlmIChzbmFwLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHNuYXAuYWN0aXZlRXZlbnQpIHJldHVybjtcbiAgICAgIHRoaXMuc2ltLnNlbGVjdFByb3ZpbmNlKHByb3YuaWQpO1xuICAgIH0pO1xuXG4gICAgY29udGFpbmVyLm9uKCdwb2ludGVyb3ZlcicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgY29udGFpbmVyLnNldFNjYWxlKHRoaXMuZ2V0Tm9kZVNjYWxlKCkgKiAxLjA5KTtcbiAgICAgIGNvbnN0IGN1cnJlbnQgPSB0aGlzLnNpbS5nZXRQcm92aW5jZShwcm92LmlkKSA/PyBwcm92O1xuICAgICAgY29uc3QgZXYgPSBwb2ludGVyLmV2ZW50IGFzIE1vdXNlRXZlbnQgfCBQb2ludGVyRXZlbnQgfCB1bmRlZmluZWQ7XG4gICAgICB0aGlzLm9uSG92ZXJQcm92aW5jZT8uKGN1cnJlbnQsIGV2Py5jbGllbnRYID8/IHBvaW50ZXIueCwgZXY/LmNsaWVudFkgPz8gcG9pbnRlci55KTtcbiAgICB9KTtcblxuICAgIGNvbnRhaW5lci5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGNvbnN0IGN1cnJlbnQgPSB0aGlzLnNpbS5nZXRQcm92aW5jZShwcm92LmlkKSA/PyBwcm92O1xuICAgICAgY29uc3QgZXYgPSBwb2ludGVyLmV2ZW50IGFzIE1vdXNlRXZlbnQgfCBQb2ludGVyRXZlbnQgfCB1bmRlZmluZWQ7XG4gICAgICB0aGlzLm9uSG92ZXJQcm92aW5jZT8uKGN1cnJlbnQsIGV2Py5jbGllbnRYID8/IHBvaW50ZXIueCwgZXY/LmNsaWVudFkgPz8gcG9pbnRlci55KTtcbiAgICB9KTtcblxuICAgIGNvbnRhaW5lci5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIGNvbnRhaW5lci5zZXRTY2FsZSh0aGlzLmdldE5vZGVTY2FsZSgpKTtcbiAgICAgIHRoaXMub25Ib3ZlclByb3ZpbmNlPy4obnVsbCwgMCwgMCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnByb3ZpbmNlVmlzdWFscy5zZXQocHJvdi5pZCwge1xuICAgICAgaWQ6IHByb3YuaWQsXG4gICAgICBjb250YWluZXIsXG4gICAgICBnbG93UmluZyxcbiAgICAgIHNlbGVjdGlvblJpbmcsXG4gICAgICBzdGF0dXNEaXNjLFxuICAgICAgd2FybG9yZEhhdGNoLFxuICAgICAgbWFpbkljb24sXG4gICAgICBwcmVzc0JhZGdlLFxuICAgICAgdW5pQmFkZ2UsXG4gICAgICBwZXJtaXRCYWRnZSxcbiAgICAgIGxhYmVsQmcsXG4gICAgICBsYWJlbFRleHQsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGdldE5vZGVTY2FsZSgpOiBudW1iZXIge1xuICAgIHJldHVybiBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm1hcFNjYWxlICogMS4zOCwgMC42OCwgMS4wOCk7XG4gIH1cblxuICBwcml2YXRlIHRvU2NyZWVuUG9zKG54OiBudW1iZXIsIG55OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLm1hcExlZnQgKyBueCAqIHRoaXMubWFwV2lkdGgsXG4gICAgICB5OiB0aGlzLm1hcFRvcCArIG55ICogdGhpcy5tYXBIZWlnaHQsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0TWFwKHZpZXdXOiBudW1iZXIsIHZpZXdIOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubWFwSW1hZ2UpIHJldHVybjtcblxuICAgIGNvbnN0IHRleFcgPSAyMDQ4O1xuICAgIGNvbnN0IHRleEggPSAxMDI0O1xuICAgIGNvbnN0IGlzQ29tcGFjdCA9IHZpZXdXIDwgOTAwO1xuICAgIGNvbnN0IGlzU2hvcnQgPSB2aWV3SCA8IDQ2MDtcbiAgICBjb25zdCByaWdodENhcmRXID0gaXNTaG9ydCA/IDI2OCA6IGlzQ29tcGFjdCA/IDI4MCA6IDMzNjtcbiAgICBjb25zdCB0b3BIdWRIID0gaXNTaG9ydCA/IDUyIDogNjg7XG4gICAgY29uc3QgYm90dG9tQmFySCA9IGlzU2hvcnQgPyAxMCA6IDQwO1xuXG4gICAgLy8gRml0IGFsbCA4IHByb3ZpbmNlcyAobnggMC41MTUuLjAuODA1LCBueSAwLjMwNS4uMC44MzUpIGNsZWFubHkgaW5zaWRlIHRoZSBvcGVuIG1hcCBhcmVhXG4gICAgY29uc3Qgb3BlbkggPSBNYXRoLm1heCgyMjAsIHZpZXdIIC0gdG9wSHVkSCAtIGJvdHRvbUJhckggLSAyOCk7XG4gICAgY29uc3Qgc2NhbGVDb3ZlciA9IE1hdGgubWF4KHZpZXdXIC8gdGV4Vywgdmlld0ggLyB0ZXhIKTtcbiAgICBjb25zdCBtaW5TY2FsZUZvckVhc3RNYXJnaW4gPSAocmlnaHRDYXJkVyArIDU4KSAvICgoMSAtIDAuODA1KSAqIHRleFcpO1xuICAgIGNvbnN0IG1heFNjYWxlRm9ySGVpZ2h0ID0gb3BlbkggLyAoKDAuODY1IC0gMC4yNzUpICogdGV4SCk7XG4gICAgdGhpcy5tYXBTY2FsZSA9IE1hdGgubWF4KHNjYWxlQ292ZXIsIE1hdGgubWluKG1pblNjYWxlRm9yRWFzdE1hcmdpbiwgbWF4U2NhbGVGb3JIZWlnaHQpKTtcblxuICAgIHRoaXMubWFwV2lkdGggPSB0ZXhXICogdGhpcy5tYXBTY2FsZTtcbiAgICB0aGlzLm1hcEhlaWdodCA9IHRleEggKiB0aGlzLm1hcFNjYWxlO1xuXG4gICAgLy8gUGxhY2UgdGhlIGVhc3Rlcm4gZWRnZSBvZiBvdXIgOC1wcm92aW5jZSBjbHVzdGVyIChueD0wLjgwNSkgc2FmZWx5IGxlZnQgb2YgdGhlIHJpZ2h0IGxlZGdlciBjYXJkXG4gICAgY29uc3QgdGFyZ2V0UmlnaHRFZGdlID0gdmlld1cgLSByaWdodENhcmRXIC0gNTY7XG4gICAgbGV0IGxlZnQgPSB0YXJnZXRSaWdodEVkZ2UgLSAwLjgwNSAqIHRoaXMubWFwV2lkdGg7XG4gICAgY29uc3QgdGFyZ2V0TWlkWSA9IHRvcEh1ZEggKyBvcGVuSCAqIDAuNTtcbiAgICBsZXQgdG9wID0gdGFyZ2V0TWlkWSAtIDAuNTcgKiB0aGlzLm1hcEhlaWdodDtcblxuICAgIC8vIENsYW1wIHNvIG1hcCBiYWNrZ3JvdW5kIGFsd2F5cyBjb3ZlcnMgdGhlIHZpZXdwb3J0XG4gICAgbGVmdCA9IFBoYXNlci5NYXRoLkNsYW1wKGxlZnQsIHZpZXdXIC0gdGhpcy5tYXBXaWR0aCwgMCk7XG4gICAgdG9wID0gUGhhc2VyLk1hdGguQ2xhbXAodG9wLCB2aWV3SCAtIHRoaXMubWFwSGVpZ2h0LCAwKTtcblxuICAgIHRoaXMubWFwTGVmdCA9IGxlZnQ7XG4gICAgdGhpcy5tYXBUb3AgPSB0b3A7XG5cbiAgICB0aGlzLm1hcEltYWdlXG4gICAgICAuc2V0UG9zaXRpb24obGVmdCArIHRoaXMubWFwV2lkdGggLyAyLCB0b3AgKyB0aGlzLm1hcEhlaWdodCAvIDIpXG4gICAgICAuc2V0RGlzcGxheVNpemUodGhpcy5tYXBXaWR0aCwgdGhpcy5tYXBIZWlnaHQpO1xuXG4gICAgLy8gUmVwb3NpdGlvbiBwcm92aW5jZXNcbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBub2RlU2NhbGUgPSB0aGlzLmdldE5vZGVTY2FsZSgpO1xuICAgIGZvciAoY29uc3QgcHJvdiBvZiBzbmFwLnByb3ZpbmNlcykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5wcm92aW5jZVZpc3VhbHMuZ2V0KHByb3YuaWQpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcG9zID0gdGhpcy50b1NjcmVlblBvcyhwcm92Lm54LCBwcm92Lm55KTtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KS5zZXRTY2FsZShub2RlU2NhbGUpO1xuICAgIH1cblxuICAgIHRoaXMuZHJhd1JhaWxzKHNuYXApO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVmlzdWFscyhzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5yYWlsR3JhcGhpY3MpIHJldHVybjtcblxuICAgIHRoaXMuZHJhd1JhaWxzKHNuYXApO1xuXG4gICAgLy8gU3luYyBwcm92aW5jZSBpY29ucyAmIHN0YXRlIGNvbG9yc1xuICAgIGZvciAoY29uc3QgcHJvdiBvZiBzbmFwLnByb3ZpbmNlcykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5wcm92aW5jZVZpc3VhbHMuZ2V0KHByb3YuaWQpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gc25hcC5zZWxlY3RlZFByb3ZpbmNlSWQgPT09IHByb3YuaWQgJiYgc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICAgIHZpcy5zZWxlY3Rpb25SaW5nLnNldFZpc2libGUoaXNTZWxlY3RlZCk7XG4gICAgICB2aXMuZ2xvd1Jpbmcuc2V0VmlzaWJsZShwcm92Lmhhc1ByZXNzKTtcbiAgICAgIHZpcy5wcmVzc0JhZGdlLnNldFZpc2libGUocHJvdi5oYXNQcmVzcyk7XG4gICAgICB2aXMudW5pQmFkZ2Uuc2V0VmlzaWJsZShwcm92Lmhhc1VuaXZlcnNpdHkpO1xuICAgICAgdmlzLnBlcm1pdEJhZGdlLnNldFZpc2libGUocHJvdi5zYWZlUGFzc2FnZVR1cm5zID4gMCk7XG4gICAgICB2aXMud2FybG9yZEhhdGNoLnNldFZpc2libGUocHJvdi5zdGF0dXMgPT09ICd3YXJsb3JkJyk7XG5cbiAgICAgIGlmIChwcm92LnN0YXR1cyA9PT0gJ3dhcmxvcmQnKSB7XG4gICAgICAgIHZpcy5zdGF0dXNEaXNjLnNldEZpbGxTdHlsZSgweGU1Y2ZjNiwgMC45NCkuc2V0U3Ryb2tlU3R5bGUoMi41LCAweGI4M2IyYSwgMSk7XG4gICAgICAgIHZpcy5tYWluSWNvbi5zZXRGcmFtZSgzKS5zZXRTY2FsZSgwLjE0OCk7XG4gICAgICB9IGVsc2UgaWYgKHByb3Yuc3RhdHVzID09PSAnY29udGVzdGVkJykge1xuICAgICAgICB2aXMuc3RhdHVzRGlzYy5zZXRGaWxsU3R5bGUoMHhmNWU3Y2MsIDAuOTQpLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhjODhhMzYsIDEpO1xuICAgICAgICB2aXMubWFpbkljb24uc2V0RnJhbWUoMCkuc2V0U2NhbGUoMC4xNDIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLnN0YXR1c0Rpc2Muc2V0RmlsbFN0eWxlKDB4ZjZlZmUwLCAwLjk1KS5zZXRTdHJva2VTdHlsZSgyLjUsIDB4MWY2ZTZjLCAxKTtcbiAgICAgICAgdmlzLm1haW5JY29uLnNldEZyYW1lKDApLnNldFNjYWxlKDAuMTQ1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTeW5jIGFuaW1hdGVkIGxvY29tb3RpdmVzIG9uIGJ1aWx0IHJhaWxzXG4gICAgY29uc3QgYnVpbHRSYWlsSWRzID0gbmV3IFNldChzbmFwLnJhaWxzLmZpbHRlcigocikgPT4gci5idWlsdCkubWFwKChyKSA9PiByLmlkKSk7XG4gICAgZm9yIChjb25zdCBbaWQsIHRyYWluXSBvZiB0aGlzLnRyYWluVmlzdWFscy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYnVpbHRSYWlsSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgdHJhaW4uc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy50cmFpblZpc3VhbHMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgZm9yIChjb25zdCByYWlsIG9mIHNuYXAucmFpbHMpIHtcbiAgICAgIGlmIChyYWlsLmJ1aWx0ICYmICF0aGlzLnRyYWluVmlzdWFscy5oYXMocmFpbC5pZCkpIHtcbiAgICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuc3ByaXRlKDAsIDAsICdsb2NvbW90aXZlJykuc2V0RGVwdGgoNCkuc2V0U2NhbGUoMC4xNCk7XG4gICAgICAgIHRoaXMudHJhaW5WaXN1YWxzLnNldChyYWlsLmlkLCB7XG4gICAgICAgICAgcmFpbElkOiByYWlsLmlkLFxuICAgICAgICAgIHNwcml0ZSxcbiAgICAgICAgICB0OiBNYXRoLnJhbmRvbSgpLFxuICAgICAgICAgIGRpcjogTWF0aC5yYW5kb20oKSA+IDAuNSA/IDEgOiAtMSxcbiAgICAgICAgICBzcGVlZDogMC4xNCArIE1hdGgucmFuZG9tKCkgKiAwLjA2LFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdSYWlscyhzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMucmFpbEdyYXBoaWNzLmNsZWFyKCk7XG4gICAgY29uc3QgcHJvdk1hcCA9IG5ldyBNYXAoc25hcC5wcm92aW5jZXMubWFwKChwKSA9PiBbcC5pZCwgcF0pKTtcblxuICAgIGZvciAoY29uc3QgcmFpbCBvZiBzbmFwLnJhaWxzKSB7XG4gICAgICBjb25zdCBwMSA9IHByb3ZNYXAuZ2V0KHJhaWwuZnJvbSk7XG4gICAgICBjb25zdCBwMiA9IHByb3ZNYXAuZ2V0KHJhaWwudG8pO1xuICAgICAgaWYgKCFwMSB8fCAhcDIpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBhID0gdGhpcy50b1NjcmVlblBvcyhwMS5ueCwgcDEubnkpO1xuICAgICAgY29uc3QgYiA9IHRoaXMudG9TY3JlZW5Qb3MocDIubngsIHAyLm55KTtcbiAgICAgIGNvbnN0IGR4ID0gYi54IC0gYS54O1xuICAgICAgY29uc3QgZHkgPSBiLnkgLSBhLnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgaWYgKGRpc3QgPCAxKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgdXggPSBkeCAvIGRpc3Q7XG4gICAgICBjb25zdCB1eSA9IGR5IC8gZGlzdDtcbiAgICAgIGNvbnN0IG54ID0gLXV5O1xuICAgICAgY29uc3QgbnkgPSB1eDtcblxuICAgICAgaWYgKHJhaWwuYnVpbHQpIHtcbiAgICAgICAgLy8gV29vZGVuIGNyb3NzLXRpZXMgLyBzbGVlcGVyc1xuICAgICAgICB0aGlzLnJhaWxHcmFwaGljcy5saW5lU3R5bGUoMiwgMHg0YTQzM2IsIDAuNjUpO1xuICAgICAgICBjb25zdCBzdGVwID0gMTE7XG4gICAgICAgIGZvciAobGV0IGQgPSAxODsgZCA8IGRpc3QgLSAxODsgZCArPSBzdGVwKSB7XG4gICAgICAgICAgY29uc3QgY3ggPSBhLnggKyB1eCAqIGQ7XG4gICAgICAgICAgY29uc3QgY3kgPSBhLnkgKyB1eSAqIGQ7XG4gICAgICAgICAgdGhpcy5yYWlsR3JhcGhpY3MubGluZUJldHdlZW4oY3ggLSBueCAqIDQuNSwgY3kgLSBueSAqIDQuNSwgY3ggKyBueCAqIDQuNSwgY3kgKyBueSAqIDQuNSk7XG4gICAgICAgIH1cbiAgICAgICAgLy8gRG91YmxlLXJ1bGVkIHdhcm0gdGVhbCAmIGluayByYWlsc1xuICAgICAgICB0aGlzLnJhaWxHcmFwaGljcy5saW5lU3R5bGUoMi40LCAweDFmNmU2YywgMC45NSk7XG4gICAgICAgIHRoaXMucmFpbEdyYXBoaWNzLmxpbmVCZXR3ZWVuKGEueCArIG54ICogMi4yLCBhLnkgKyBueSAqIDIuMiwgYi54ICsgbnggKiAyLjIsIGIueSArIG55ICogMi4yKTtcbiAgICAgICAgdGhpcy5yYWlsR3JhcGhpY3MubGluZUJldHdlZW4oYS54IC0gbnggKiAyLjIsIGEueSAtIG55ICogMi4yLCBiLnggLSBueCAqIDIuMiwgYi55IC0gbnkgKiAyLjIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gRGFzaGVkIGluayBwb3RlbnRpYWwgcmFpbCBjb3JyaWRvclxuICAgICAgICB0aGlzLnJhaWxHcmFwaGljcy5saW5lU3R5bGUoMS44LCAweDRhNDMzYiwgMC4zNik7XG4gICAgICAgIGNvbnN0IGRhc2ggPSA4O1xuICAgICAgICBjb25zdCBnYXAgPSA4O1xuICAgICAgICBmb3IgKGxldCBkID0gMjI7IGQgPCBkaXN0IC0gMjI7IGQgKz0gZGFzaCArIGdhcCkge1xuICAgICAgICAgIGNvbnN0IGRFbmQgPSBNYXRoLm1pbihkICsgZGFzaCwgZGlzdCAtIDIyKTtcbiAgICAgICAgICB0aGlzLnJhaWxHcmFwaGljcy5saW5lQmV0d2VlbihcbiAgICAgICAgICAgIGEueCArIHV4ICogZCxcbiAgICAgICAgICAgIGEueSArIHV5ICogZCxcbiAgICAgICAgICAgIGEueCArIHV4ICogZEVuZCxcbiAgICAgICAgICAgIGEueSArIHV5ICogZEVuZCxcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bk1hcEVmZmVjdChldjogTWFwRWZmZWN0RXZlbnQpOiB2b2lkIHtcbiAgICBjb25zdCBwcm92ID0gdGhpcy5zaW0uZ2V0UHJvdmluY2UoZXYucHJvdmluY2VJZCk7XG4gICAgaWYgKCFwcm92KSByZXR1cm47XG4gICAgY29uc3QgcG9zID0gdGhpcy50b1NjcmVlblBvcyhwcm92Lm54LCBwcm92Lm55KTtcblxuICAgIC8vIEV4cGFuZGluZyBpbmstcmluZyByaXBwbGVcbiAgICBjb25zdCBoZXhOdW0gPSBwYXJzZUludChldi5jb2xvci5yZXBsYWNlKCcjJywgJycpLCAxNik7XG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmNpcmNsZShwb3MueCwgcG9zLnksIDE4LCBoZXhOdW0sIDAuMTYpLnNldFN0cm9rZVN0eWxlKDMsIGhleE51bSwgMC45KS5zZXREZXB0aCg3KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogcmluZyxcbiAgICAgIHNjYWxlOiAyLjUsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiA2NTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiByaW5nLmRlc3Ryb3koKSxcbiAgICB9KTtcblxuICAgIC8vIEZsb2F0aW5nIGJyb2Fkc2hlZXQgZmVlZGJhY2sgYmFubmVyXG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHBvcy54LCBwb3MueSAtIDI4LCBldi50ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjRkRGOEVFJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiBldi5jb2xvcixcbiAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiAzIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCg4KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiBwb3MueSAtIDcyLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTM1MCxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGFNczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YU1zLCA1MCkgLyAxMDAwO1xuICAgIHRoaXMucHVsc2VUaW1lICs9IGR0O1xuICAgIHRoaXMuc3RlYW1UaW1lciArPSBkdDtcblxuICAgIC8vIEdlbnRsZSBtaXN0IGRyaWZ0XG4gICAgY29uc3Qgdmlld1cgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLm1pc3RQdWZmcykge1xuICAgICAgbS5nZngueCArPSBtLnNwZWVkWCAqIGR0O1xuICAgICAgbS5nZnguYWxwaGEgPSBtLmJhc2VBbHBoYSArIE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogMC43ICsgbS5zcGVlZFgpICogMC4wMztcbiAgICAgIGlmIChtLmdmeC54IC0gbS5nZngud2lkdGggLyAyID4gdmlld1cgKyA0MCkge1xuICAgICAgICBtLmdmeC54ID0gLW0uZ2Z4LndpZHRoIC8gMiAtIDIwO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFB1bHNlIG9jaHJlIHByZXNzIGdsb3cgJiBzZWxlY3Rpb24gcmluZ3NcbiAgICBjb25zdCBnbG93U2NhbGUgPSAxICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiAzLjApICogMC4xMjtcbiAgICBjb25zdCBzZWxTY2FsZSA9IDEgKyBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDQuMikgKiAwLjA4O1xuICAgIGZvciAoY29uc3QgdmlzIG9mIHRoaXMucHJvdmluY2VWaXN1YWxzLnZhbHVlcygpKSB7XG4gICAgICBpZiAodmlzLmdsb3dSaW5nLnZpc2libGUpIHZpcy5nbG93UmluZy5zZXRTY2FsZShnbG93U2NhbGUpO1xuICAgICAgaWYgKHZpcy5zZWxlY3Rpb25SaW5nLnZpc2libGUpIHZpcy5zZWxlY3Rpb25SaW5nLnNldFNjYWxlKHNlbFNjYWxlKTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgYW5pbWF0ZWQgc3RlYW0gbG9jb21vdGl2ZXMgYWxvbmcgYnVpbHQgcmFpbHNcbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBwcm92TWFwID0gbmV3IE1hcChzbmFwLnByb3ZpbmNlcy5tYXAoKHApID0+IFtwLmlkLCBwXSkpO1xuICAgIGNvbnN0IHNwYXduU3RlYW0gPSB0aGlzLnN0ZWFtVGltZXIgPj0gMC4yODtcbiAgICBpZiAoc3Bhd25TdGVhbSkgdGhpcy5zdGVhbVRpbWVyID0gMDtcblxuICAgIGNvbnN0IGxvY29TY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMubWFwU2NhbGUgKiAwLjIxLCAwLjExLCAwLjE5KTtcbiAgICBmb3IgKGNvbnN0IHRyYWluIG9mIHRoaXMudHJhaW5WaXN1YWxzLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCByYWlsID0gc25hcC5yYWlscy5maW5kKChyKSA9PiByLmlkID09PSB0cmFpbi5yYWlsSWQpO1xuICAgICAgaWYgKCFyYWlsKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHAxID0gcHJvdk1hcC5nZXQocmFpbC5mcm9tKTtcbiAgICAgIGNvbnN0IHAyID0gcHJvdk1hcC5nZXQocmFpbC50byk7XG4gICAgICBpZiAoIXAxIHx8ICFwMikgY29udGludWU7XG5cbiAgICAgIHRyYWluLnQgKz0gdHJhaW4uZGlyICogdHJhaW4uc3BlZWQgKiBkdDtcbiAgICAgIGlmICh0cmFpbi50ID49IDAuODgpIHtcbiAgICAgICAgdHJhaW4udCA9IDAuODg7XG4gICAgICAgIHRyYWluLmRpciA9IC0xO1xuICAgICAgfSBlbHNlIGlmICh0cmFpbi50IDw9IDAuMTIpIHtcbiAgICAgICAgdHJhaW4udCA9IDAuMTI7XG4gICAgICAgIHRyYWluLmRpciA9IDE7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGEgPSB0aGlzLnRvU2NyZWVuUG9zKHAxLm54LCBwMS5ueSk7XG4gICAgICBjb25zdCBiID0gdGhpcy50b1NjcmVlblBvcyhwMi5ueCwgcDIubnkpO1xuICAgICAgY29uc3QgeCA9IFBoYXNlci5NYXRoLkxpbmVhcihhLngsIGIueCwgdHJhaW4udCk7XG4gICAgICBjb25zdCB5ID0gUGhhc2VyLk1hdGguTGluZWFyKGEueSwgYi55LCB0cmFpbi50KTtcbiAgICAgIGNvbnN0IHZ4ID0gKGIueCAtIGEueCkgKiB0cmFpbi5kaXI7XG5cbiAgICAgIHRyYWluLnNwcml0ZS5zZXRQb3NpdGlvbih4LCB5IC0gNCkuc2V0U2NhbGUobG9jb1NjYWxlKS5zZXRGbGlwWCh2eCA8IDApO1xuXG4gICAgICBpZiAoc3Bhd25TdGVhbSAmJiB0aGlzLnN0ZWFtUGFydGljbGVzLmxlbmd0aCA8IDI0KSB7XG4gICAgICAgIGNvbnN0IHB1ZmYgPSB0aGlzLmFkZC5jaXJjbGUoeCwgeSAtIDEwLCAzLjIsIDB4NGE0MzNiLCAwLjM1KS5zZXREZXB0aCgzKTtcbiAgICAgICAgdGhpcy5zdGVhbVBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgICBnZng6IHB1ZmYsXG4gICAgICAgICAgbGlmZTogMCxcbiAgICAgICAgICBtYXhMaWZlOiAwLjksXG4gICAgICAgICAgdng6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDEwLFxuICAgICAgICAgIHZ5OiAtMTQgLSBNYXRoLnJhbmRvbSgpICogOCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHN0ZWFtIHB1ZmZzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc3RlYW1QYXJ0aWNsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnN0ZWFtUGFydGljbGVzW2ldO1xuICAgICAgcC5saWZlICs9IGR0O1xuICAgICAgaWYgKHAubGlmZSA+PSBwLm1heExpZmUpIHtcbiAgICAgICAgcC5nZnguZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnN0ZWFtUGFydGljbGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGZyYWMgPSBwLmxpZmUgLyBwLm1heExpZmU7XG4gICAgICAgIHAuZ2Z4LnggKz0gcC52eCAqIGR0O1xuICAgICAgICBwLmdmeC55ICs9IHAudnkgKiBkdDtcbiAgICAgICAgcC5nZnguc2V0U2NhbGUoMSArIGZyYWMgKiAxLjYpO1xuICAgICAgICBwLmdmeC5zZXRBbHBoYSgwLjM1ICogKDEgLSBmcmFjKSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBHYW1lU2ltdWxhdGlvbiB9IGZyb20gJy4uL3N0YXRlL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBTb3VuZE1hbmFnZXIgfSBmcm9tICcuLi9hdWRpby9zb3VuZE1hbmFnZXInO1xuaW1wb3J0IHR5cGUgeyBHYW1lU3RhdGVTbmFwc2hvdCwgUHJvdmluY2UgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBCcm9hZHNoZWV0VUkge1xuICBwcml2YXRlIHNpbTogR2FtZVNpbXVsYXRpb247XG4gIHByaXZhdGUgc291bmQ6IFNvdW5kTWFuYWdlcjtcblxuICBwcml2YXRlIHRvcEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtaHVkJykhO1xuICBwcml2YXRlIGJvdHRvbUJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3R0b20tYmFyJykhO1xuICBwcml2YXRlIHByb3ZpbmNlQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwcm92aW5jZS1jYXJkJykhO1xuICBwcml2YXRlIGRpc3BhdGNoVG9hc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzcGF0Y2gtdG9hc3QnKSE7XG4gIHByaXZhdGUgdG9hc3RUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC10aXRsZScpITtcbiAgcHJpdmF0ZSB0b2FzdEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtYm9keScpITtcbiAgcHJpdmF0ZSB0b29sdGlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcC10b29sdGlwJykhO1xuXG4gIHByaXZhdGUgdGl0bGVNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBldmVudE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LW1vZGFsJykhO1xuICBwcml2YXRlIGhlbHBNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoZWxwLW1vZGFsJykhO1xuICBwcml2YXRlIHN1bW1hcnlNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LW1vZGFsJykhO1xuXG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuRW5kVHVybiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZW5kLXR1cm4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuSGVscEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscC1odWQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5DbG9zZUhlbHAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWhlbHAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5QbGF5QWdhaW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBsYXktYWdhaW4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGh1ZERhdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRhdGUnKSE7XG4gIHByaXZhdGUgaHVkVHVybiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdHVybicpITtcbiAgcHJpdmF0ZSB2YWxUYXggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXRheCcpITtcbiAgcHJpdmF0ZSBiYXJUYXggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLXRheCcpITtcbiAgcHJpdmF0ZSB2YWxMaXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWxpdCcpITtcbiAgcHJpdmF0ZSBiYXJMaXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWxpdCcpITtcbiAgcHJpdmF0ZSB2YWxVbml0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtdW5pdHknKSE7XG4gIHByaXZhdGUgYmFyVW5pdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLXVuaXR5JykhO1xuICBwcml2YXRlIHZhbEVudGggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWVudGgnKSE7XG4gIHByaXZhdGUgYmFyRW50aCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItZW50aCcpITtcbiAgcHJpdmF0ZSB2YWxGcmFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1mcmFnJykhO1xuICBwcml2YXRlIGJhckZyYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWZyYWcnKSE7XG4gIHByaXZhdGUgdmFsVHJlYXN1cnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXRyZWFzdXJ5JykhO1xuICBwcml2YXRlIHZhbEFwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1hcCcpITtcblxuICBwcml2YXRlIHNob3dFZGl0b3JpYWxQaWNrZXIgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0U2VsZWN0ZWRJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBHYW1lU2ltdWxhdGlvbiwgc291bmQ6IFNvdW5kTWFuYWdlcikge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuc291bmQgPSBzb3VuZDtcbiAgICB0aGlzLmJpbmRDb250cm9scygpO1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoc25hcCkgPT4gdGhpcy5yZW5kZXIoc25hcCkpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kQ29udHJvbHMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5FbmRUdXJuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaG93RWRpdG9yaWFsUGlja2VyID0gZmFsc2U7XG4gICAgICB0aGlzLnNpbS5lbmRUdXJuKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ0F1ZGlvJztcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuSGVscEh1ZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG9zZUhlbHAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGxheUFnYWluLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaG93RWRpdG9yaWFsUGlja2VyID0gZmFsc2U7XG4gICAgICB0aGlzLnNpbS5yZXNldCh0cnVlKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0cyAoU3BhY2UvRW50ZXIgb24gdGl0bGUsIEUgZm9yIEVuZCBRdWFydGVyLCBFc2NhcGUgdG8gY2xvc2UgaGVscClcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2ltLnN0YXJ0R2FtZSgpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VzY2FwZScgJiYgIXRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgICAgdGhpcy5oZWxwTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB9IGVsc2UgaWYgKHNuYXAuc2NyZWVuID09PSAncGxheWluZycgJiYgIXNuYXAuYWN0aXZlRXZlbnQgJiYgZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ2UnKSB7XG4gICAgICAgIHRoaXMuc2hvd0VkaXRvcmlhbFBpY2tlciA9IGZhbHNlO1xuICAgICAgICB0aGlzLnNpbS5lbmRUdXJuKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc2hvd0hvdmVyVG9vbHRpcChwcm92OiBQcm92aW5jZSB8IG51bGwsIGNsaWVudFg6IG51bWJlciwgY2xpZW50WTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgaXNDb2Fyc2UgPSB0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgaWYgKGlzQ29hcnNlIHx8ICFwcm92IHx8IHRoaXMuc2ltLmdldFNuYXBzaG90KCkuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMudG9vbHRpcC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc3RhdHVzTGFiZWwgPVxuICAgICAgcHJvdi5zdGF0dXMgPT09ICdsb3lhbCdcbiAgICAgICAgPyAnQ29uc3RpdHV0aW9uYWwnXG4gICAgICAgIDogcHJvdi5zdGF0dXMgPT09ICdjb250ZXN0ZWQnXG4gICAgICAgICAgPyAnQ29udGVzdGVkJ1xuICAgICAgICAgIDogJ1dhcmxvcmQtU3BsaW50ZXJlZCc7XG4gICAgY29uc3QgdGFnczogc3RyaW5nW10gPSBbXTtcbiAgICBpZiAocHJvdi5oYXNQcmVzcykgdGFncy5wdXNoKCdTdHVkZW50IFByZXNzJyk7XG4gICAgaWYgKHByb3YuaGFzVW5pdmVyc2l0eSkgdGFncy5wdXNoKCdVbml2ZXJzaXR5IFN0ZXBzJyk7XG4gICAgaWYgKHByb3Yuc2FmZVBhc3NhZ2VUdXJucyA+IDApIHRhZ3MucHVzaChgU2FmZSBQYXNzYWdlICgke3Byb3Yuc2FmZVBhc3NhZ2VUdXJuc31UKWApO1xuXG4gICAgdGhpcy50b29sdGlwLmlubmVySFRNTCA9IGA8c3Ryb25nPiR7cHJvdi5uYW1lfTwvc3Ryb25nPiBcdTIwMjIgJHtzdGF0dXNMYWJlbH08YnIvPlRheCBCYXNlOiBcdTAwQTUke3Byb3YudGF4WWllbGR9JHtcbiAgICAgIHRhZ3MubGVuZ3RoID8gYDxici8+JHt0YWdzLmpvaW4oJyBcdTAwQjcgJyl9YCA6ICcnXG4gICAgfWA7XG4gICAgdGhpcy50b29sdGlwLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuXG4gICAgY29uc3QgcGFkID0gMTQ7XG4gICAgY29uc3QgcmVjdCA9IHRoaXMudG9vbHRpcC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICBsZXQgeCA9IGNsaWVudFggKyBwYWQ7XG4gICAgbGV0IHkgPSBjbGllbnRZICsgcGFkO1xuICAgIGlmICh4ICsgcmVjdC53aWR0aCA+IHdpbmRvdy5pbm5lcldpZHRoIC0gMTApIHggPSBjbGllbnRYIC0gcmVjdC53aWR0aCAtIHBhZDtcbiAgICBpZiAoeSArIHJlY3QuaGVpZ2h0ID4gd2luZG93LmlubmVySGVpZ2h0IC0gMTApIHkgPSBjbGllbnRZIC0gcmVjdC5oZWlnaHQgLSBwYWQ7XG4gICAgdGhpcy50b29sdGlwLnN0eWxlLmxlZnQgPSBgJHtNYXRoLm1heCg4LCB4KX1weGA7XG4gICAgdGhpcy50b29sdGlwLnN0eWxlLnRvcCA9IGAke01hdGgubWF4KDgsIHkpfXB4YDtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc25hcDogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICBpZiAoc25hcC5zZWxlY3RlZFByb3ZpbmNlSWQgIT09IHRoaXMubGFzdFNlbGVjdGVkSWQpIHtcbiAgICAgIHRoaXMuc2hvd0VkaXRvcmlhbFBpY2tlciA9IGZhbHNlO1xuICAgICAgdGhpcy5sYXN0U2VsZWN0ZWRJZCA9IHNuYXAuc2VsZWN0ZWRQcm92aW5jZUlkO1xuICAgIH1cblxuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuc291bmQuaXNNdXRlZCgpID8gJ011dGVkJyA6ICdBdWRpbyc7XG5cbiAgICAvLyBTY3JlZW4gdmlzaWJpbGl0eVxuICAgIGNvbnN0IGlzUGxheWluZyA9IHNuYXAuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgdGhpcy50aXRsZU1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLnRvcEh1ZC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5ib3R0b21CYXIuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc25hcC5zY3JlZW4gPT09ICd0aXRsZScpO1xuXG4gICAgLy8gVXBkYXRlIE5hdGlvbmFsIE1ldGVyc1xuICAgIHRoaXMuaHVkRGF0ZS50ZXh0Q29udGVudCA9IHNuYXAuZGF0ZUxhYmVsO1xuICAgIHRoaXMuaHVkVHVybi50ZXh0Q29udGVudCA9IGBUZXJtICR7TWF0aC5taW4oc25hcC50dXJuSW5kZXggKyAxLCBzbmFwLnRvdGFsVHVybnMpfSAvICR7c25hcC50b3RhbFR1cm5zfWA7XG4gICAgdGhpcy52YWxUYXgudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC50YXhBdXRob3JpdHkpO1xuICAgIHRoaXMuYmFyVGF4LnN0eWxlLndpZHRoID0gYCR7c25hcC50YXhBdXRob3JpdHl9JWA7XG4gICAgdGhpcy52YWxMaXQudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5saXRlcmFjeSk7XG4gICAgdGhpcy5iYXJMaXQuc3R5bGUud2lkdGggPSBgJHtzbmFwLmxpdGVyYWN5fSVgO1xuICAgIHRoaXMudmFsVW5pdHkudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC51bml0eSk7XG4gICAgdGhpcy5iYXJVbml0eS5zdHlsZS53aWR0aCA9IGAke3NuYXAudW5pdHl9JWA7XG4gICAgdGhpcy52YWxFbnRoLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuZW50aHVzaWFzbSk7XG4gICAgdGhpcy5iYXJFbnRoLnN0eWxlLndpZHRoID0gYCR7c25hcC5lbnRodXNpYXNtfSVgO1xuICAgIHRoaXMudmFsRnJhZy50ZXh0Q29udGVudCA9IGAke3NuYXAuZnJhZ21lbnRhdGlvbn0lYDtcbiAgICB0aGlzLmJhckZyYWcuc3R5bGUud2lkdGggPSBgJHtzbmFwLmZyYWdtZW50YXRpb259JWA7XG4gICAgdGhpcy52YWxUcmVhc3VyeS50ZXh0Q29udGVudCA9IGBcdTAwQTUke3NuYXAudHJlYXN1cnl9YDtcbiAgICB0aGlzLnZhbEFwLnRleHRDb250ZW50ID0gYCR7c25hcC5hY3Rpb25Qb2ludHN9LyR7c25hcC5tYXhBY3Rpb25Qb2ludHN9YDtcbiAgICB0aGlzLmJ0bkVuZFR1cm4uZGlzYWJsZWQgPSAhaXNQbGF5aW5nIHx8IEJvb2xlYW4oc25hcC5hY3RpdmVFdmVudCk7XG5cbiAgICAvLyBEaXNwYXRjaCB0b2FzdFxuICAgIGlmIChpc1BsYXlpbmcgJiYgc25hcC5sYXN0RGlzcGF0Y2gpIHtcbiAgICAgIHRoaXMuZGlzcGF0Y2hUb2FzdC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZGlzcGF0Y2hUb2FzdC5jbGFzc0xpc3QudG9nZ2xlKCdhbGVydCcsIHNuYXAubGFzdERpc3BhdGNoLmlzQWxlcnQpO1xuICAgICAgdGhpcy50b2FzdFRpdGxlLnRleHRDb250ZW50ID0gc25hcC5sYXN0RGlzcGF0Y2gudGl0bGU7XG4gICAgICB0aGlzLnRvYXN0Qm9keS50ZXh0Q29udGVudCA9IHNuYXAubGFzdERpc3BhdGNoLmJvZHk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZGlzcGF0Y2hUb2FzdC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBQcm92aW5jZSBMZWRnZXIgQ2FyZFxuICAgIGlmIChpc1BsYXlpbmcgJiYgc25hcC5zZWxlY3RlZFByb3ZpbmNlSWQpIHtcbiAgICAgIGNvbnN0IHByb3YgPSBzbmFwLnByb3ZpbmNlcy5maW5kKChwKSA9PiBwLmlkID09PSBzbmFwLnNlbGVjdGVkUHJvdmluY2VJZCk7XG4gICAgICBpZiAocHJvdikge1xuICAgICAgICB0aGlzLnByb3ZpbmNlQ2FyZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgICAgdGhpcy5yZW5kZXJQcm92aW5jZUNhcmQoc25hcCwgcHJvdik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnByb3ZpbmNlQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wcm92aW5jZUNhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gRXZlbnQgQnJvYWRzaGVldCBNb2RhbFxuICAgIGlmIChpc1BsYXlpbmcgJiYgc25hcC5hY3RpdmVFdmVudCkge1xuICAgICAgdGhpcy5yZW5kZXJFdmVudE1vZGFsKHNuYXApO1xuICAgICAgdGhpcy5ldmVudE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmV2ZW50TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gRW5kLW9mLUVyYSBTdW1tYXJ5IE1vZGFsXG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLnJlbmRlclN1bW1hcnlNb2RhbChzbmFwKTtcbiAgICAgIHRoaXMuc3VtbWFyeU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN1bW1hcnlNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclByb3ZpbmNlQ2FyZChzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCwgcHJvdjogUHJvdmluY2UpOiB2b2lkIHtcbiAgICBjb25zdCBzdGF0dXNUZXh0ID1cbiAgICAgIHByb3Yuc3RhdHVzID09PSAnbG95YWwnXG4gICAgICAgID8gJ0NvbnN0aXR1dGlvbmFsJ1xuICAgICAgICA6IHByb3Yuc3RhdHVzID09PSAnY29udGVzdGVkJ1xuICAgICAgICAgID8gJ0NvbnRlc3RlZCdcbiAgICAgICAgICA6ICdXYXJsb3JkLVNwbGludGVyZWQnO1xuICAgIGNvbnN0IHN0YXR1c0NsYXNzID1cbiAgICAgIHByb3Yuc3RhdHVzID09PSAnbG95YWwnXG4gICAgICAgID8gJ3N0YXR1cy1sb3lhbCdcbiAgICAgICAgOiBwcm92LnN0YXR1cyA9PT0gJ2NvbnRlc3RlZCdcbiAgICAgICAgICA/ICdzdGF0dXMtY29udGVzdGVkJ1xuICAgICAgICAgIDogJ3N0YXR1cy13YXJsb3JkJztcblxuICAgIGNvbnN0IGNoaXBzOiBzdHJpbmdbXSA9IFtgPHNwYW4gY2xhc3M9XCJmZWF0dXJlLWNoaXBcIj5UYXggQmFzZTogXHUwMEE1JHtwcm92LnRheFlpZWxkfTwvc3Bhbj5gXTtcbiAgICBpZiAocHJvdi5oYXNQcmVzcykgY2hpcHMucHVzaCgnPHNwYW4gY2xhc3M9XCJmZWF0dXJlLWNoaXAgcHJlc3NcIj5TdHVkZW50IFByZXNzPC9zcGFuPicpO1xuICAgIGlmIChwcm92Lmhhc1VuaXZlcnNpdHkpIGNoaXBzLnB1c2goJzxzcGFuIGNsYXNzPVwiZmVhdHVyZS1jaGlwIHVuaVwiPlVuaXZlcnNpdHkgU3RlcHM8L3NwYW4+Jyk7XG4gICAgaWYgKHByb3Yuc2FmZVBhc3NhZ2VUdXJucyA+IDApIHtcbiAgICAgIGNoaXBzLnB1c2goYDxzcGFuIGNsYXNzPVwiZmVhdHVyZS1jaGlwIHBlcm1pdFwiPlNhZmUgUGFzc2FnZSAoJHtwcm92LnNhZmVQYXNzYWdlVHVybnN9VCk8L3NwYW4+YCk7XG4gICAgfVxuXG4gICAgY29uc3Qgbm9BcCA9IHNuYXAuYWN0aW9uUG9pbnRzIDw9IDAgfHwgQm9vbGVhbihzbmFwLmFjdGl2ZUV2ZW50KTtcbiAgICBjb25zdCBjb25uZWN0ZWRSYWlscyA9IHRoaXMuc2ltLmdldENvbm5lY3RlZFJhaWxzKHByb3YuaWQpO1xuICAgIGNvbnN0IHVuYnVpbHRSYWlscyA9IGNvbm5lY3RlZFJhaWxzLmZpbHRlcigocikgPT4gIXIuYnVpbHQpO1xuXG4gICAgY29uc3QgcmFpbEJ1dHRvbnNIdG1sID0gdW5idWlsdFJhaWxzXG4gICAgICAubWFwKChyKSA9PiB7XG4gICAgICAgIGNvbnN0IG90aGVySWQgPSByLmZyb20gPT09IHByb3YuaWQgPyByLnRvIDogci5mcm9tO1xuICAgICAgICBjb25zdCBvdGhlck5hbWUgPSBzbmFwLnByb3ZpbmNlcy5maW5kKChwKSA9PiBwLmlkID09PSBvdGhlcklkKT8ubmFtZSA/PyBvdGhlcklkO1xuICAgICAgICBjb25zdCBkaXNhYmxlZCA9IG5vQXAgfHwgc25hcC50cmVhc3VyeSA8IHIuY29zdDtcbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYWN0aW9uLWJ0blwiIGRhdGEtYWN0aW9uPVwicmFpbFwiIGRhdGEtcmFpbC1pZD1cIiR7ci5pZH1cIiAke2Rpc2FibGVkID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tdG9wXCI+XG4gICAgICAgICAgICAgIDxzcGFuPkJ1aWxkIFJhaWwgXHUyMTkyICR7b3RoZXJOYW1lLnJlcGxhY2UoJyAoV3VjaGFuZyknLCAnJykucmVwbGFjZSgnIChDYW50b24pJywgJycpfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJhY3Rpb24tY29zdFwiPjEgQVAgXHUwMEI3IFx1MDBBNSR7ci5jb3N0fTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1kZXNjXCI+JHtyLm5hbWV9OiArNiBUYXggQXV0aCwgKzUgVW5pdHksICsyIExpdGVyYWN5ICZhbXA7IHJhaWwgdG9sbHMuPC9kaXY+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgY29uc3QgY2FuUHVibGlzaCA9ICFub0FwICYmIHNuYXAudHJlYXN1cnkgPj0gMjA7XG4gICAgY29uc3QgY2FuUGVybWl0ID0gIW5vQXAgJiYgc25hcC50cmVhc3VyeSA+PSAxNSAmJiBzbmFwLnRheEF1dGhvcml0eSA+IDU7XG4gICAgY29uc3QgY2FuRGViYXRlID0gIW5vQXAgJiYgcHJvdi5oYXNVbml2ZXJzaXR5ICYmIHNuYXAudHJlYXN1cnkgPj0gMTA7XG4gICAgY29uc3QgY2FuQXNzZW1ibHkgPSAhbm9BcCAmJiBwcm92LnN0YXR1cyAhPT0gJ2xveWFsJyAmJiBzbmFwLnRyZWFzdXJ5ID49IDM1O1xuXG4gICAgY29uc3QgZWRpdG9yaWFsSHRtbCA9IHRoaXMuc2hvd0VkaXRvcmlhbFBpY2tlclxuICAgICAgPyBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJlZGl0b3JpYWwtYm94XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImVkaXRvcmlhbC10aXRsZVwiPkVkaXRvcmlhbCBTdGFuY2UgZm9yICR7cHJvdi5uYW1lfSAoMSBBUCBcdTAwQjcgXHUwMEE1MjApPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImFjdGlvbi1idG5cIiBkYXRhLWFjdGlvbj1cInB1Ymxpc2gtYm9sZFwiICR7Y2FuUHVibGlzaCA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLXRvcFwiPlxuICAgICAgICAgICAgICA8c3Bhbj5Cb2xkIENyaXRpcXVlPC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImFjdGlvbi1jb3N0XCI+KzkgTGl0IFx1MDBCNyArOCBFbnRoPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWRlc2NcIj5IaWdoIGltcGFjdCwgYnV0IHJpc2tzIHdhcmxvcmQgcHJlc3MgcmFpZCBpZiB1bnByb3RlY3RlZC48L2Rpdj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYWN0aW9uLWJ0blwiIGRhdGEtYWN0aW9uPVwicHVibGlzaC1tb2RlcmF0ZVwiICR7Y2FuUHVibGlzaCA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLXRvcFwiPlxuICAgICAgICAgICAgICA8c3Bhbj5FZGl0b3JpYWwgQ29tcHJvbWlzZTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJhY3Rpb24tY29zdFwiPis1IExpdCBcdTAwQjcgKzQgVW5pdHk8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tZGVzY1wiPk1lYXN1cmVkIHJlZm9ybSBlc3NheXNcdTIwMTRzYWZlIGZyb20gcmFpZHMsIGJ1aWxkcyBzdGVhZHkgcHJlc3MgaHViLjwvZGl2PlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGBcbiAgICAgIDogYFxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYWN0aW9uLWJ0blwiIGRhdGEtYWN0aW9uPVwib3Blbi1lZGl0b3JpYWxcIiAke2NhblB1Ymxpc2ggPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tdG9wXCI+XG4gICAgICAgICAgICA8c3Bhbj5QdWJsaXNoIFZlcm5hY3VsYXIgSm91cm5hbDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYWN0aW9uLWNvc3RcIj4xIEFQIFx1MDBCNyBcdTAwQTUyMDwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWRlc2NcIj5QcmludCBiYWlodWEgcmVmb3JtIGVkaXRpb25zIChjaG9vc2UgQm9sZCBDcml0aXF1ZSBvciBFZGl0b3JpYWwgQ29tcHJvbWlzZSkuPC9kaXY+XG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgYDtcblxuICAgIHRoaXMucHJvdmluY2VDYXJkLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwcm92LXRpdGxlXCI+JHtwcm92Lm5hbWV9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInByb3YtcmVnaW9uXCI+JHtwcm92LnJlZ2lvbn08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7IGFsaWduLWl0ZW1zOmNlbnRlcjsgZ2FwOjZweDtcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXR1cy1iYWRnZSAke3N0YXR1c0NsYXNzfVwiPiR7c3RhdHVzVGV4dH08L3NwYW4+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4taWNvblwiIGRhdGEtYWN0aW9uPVwiY2xvc2UtY2FyZFwiIHR5cGU9XCJidXR0b25cIiBzdHlsZT1cIm1pbi1oZWlnaHQ6MjhweDsgcGFkZGluZzoycHggOHB4O1wiIHRpdGxlPVwiQ2xvc2VcIj5cdTAwRDc8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cInByb3YtYmFkZ2VzXCI+JHtjaGlwcy5qb2luKCcnKX08L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJwcm92LWZsYXZvclwiPiR7cHJvdi5mbGF2b3J9PC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+Q2l2aWMgJmFtcDsgUHJlc3MgQWN0aW9uczwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1saXN0XCI+XG4gICAgICAgICR7ZWRpdG9yaWFsSHRtbH1cblxuICAgICAgICAke1xuICAgICAgICAgIHByb3YuaGFzVW5pdmVyc2l0eVxuICAgICAgICAgICAgPyBgXG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImFjdGlvbi1idG5cIiBkYXRhLWFjdGlvbj1cImRlYmF0ZVwiICR7Y2FuRGViYXRlID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tdG9wXCI+XG4gICAgICAgICAgICAgIDxzcGFuPkhvc3QgT3Blbi1BaXIgUHVibGljIERlYmF0ZTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJhY3Rpb24tY29zdFwiPjEgQVAgXHUwMEI3IFx1MDBBNTEwPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWRlc2NcIj5SYWxseSBzdHVkZW50cyBvbiB1bml2ZXJzaXR5IHN0ZXBzOiArMTAgRW50aHVzaWFzbSwgKzcgVW5pdHksICs0IExpdGVyYWN5LjwvZGl2PlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICBgXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cblxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYWN0aW9uLWJ0blwiIGRhdGEtYWN0aW9uPVwicGVybWl0XCIgJHtjYW5QZXJtaXQgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tdG9wXCI+XG4gICAgICAgICAgICA8c3Bhbj5UcmFkZSBUYXggU2hhcmUgZm9yIFNhZmUgUGFzc2FnZTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYWN0aW9uLWNvc3RcIj4xIEFQIFx1MDBCNyAtNSBUYXggXHUwMEI3IFx1MDBBNTE1PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tZGVzY1wiPkdvdmVybm9yIHBlcm1pdCBzaGllbGRzIHByZXNzZXMgJmFtcDsgcmFpbHMgaGVyZSBmcm9tIHJhaWRzIGZvciAzIHR1cm5zICgrMyBVbml0eSkuPC9kaXY+XG4gICAgICAgIDwvYnV0dG9uPlxuXG4gICAgICAgICR7XG4gICAgICAgICAgcHJvdi5zdGF0dXMgIT09ICdsb3lhbCdcbiAgICAgICAgICAgID8gYFxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJhY3Rpb24tYnRuXCIgZGF0YS1hY3Rpb249XCJhc3NlbWJseVwiICR7Y2FuQXNzZW1ibHkgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi10b3BcIj5cbiAgICAgICAgICAgICAgPHNwYW4+Q29udmVuZSBQcm92aW5jaWFsIEFzc2VtYmx5PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImFjdGlvbi1jb3N0XCI+MSBBUCBcdTAwQjcgXHUwMEE1MzU8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tZGVzY1wiPlNoaWZ0ICR7cHJvdi5zdGF0dXMgPT09ICd3YXJsb3JkJyA/ICdXYXJsb3JkIFx1MjE5MiBDb250ZXN0ZWQnIDogJ0NvbnRlc3RlZCBcdTIxOTIgQ29uc3RpdHV0aW9uYWwnfSAoKzYgVW5pdHksICs0IFRheCkuPC9kaXY+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGBcbiAgICAgICAgICAgIDogJydcbiAgICAgICAgfVxuICAgICAgPC9kaXY+XG5cbiAgICAgICR7XG4gICAgICAgIHVuYnVpbHRSYWlscy5sZW5ndGggPiAwXG4gICAgICAgICAgPyBgPGRpdiBjbGFzcz1cInNlY3Rpb24tbGFiZWxcIj5Qcm92aW5jaWFsIFJhaWwgQ29ycmlkb3JzPC9kaXY+PGRpdiBjbGFzcz1cImFjdGlvbi1saXN0XCI+JHtyYWlsQnV0dG9uc0h0bWx9PC9kaXY+YFxuICAgICAgICAgIDogYDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+UHJvdmluY2lhbCBSYWlsIENvcnJpZG9yczwvZGl2PjxkaXYgY2xhc3M9XCJhY3Rpb24tZGVzY1wiPkFsbCByYWlsIGNvcnJpZG9ycyBjb25uZWN0ZWQgdG8gJHtwcm92Lm5hbWV9IGFyZSBjb21wbGV0ZSE8L2Rpdj5gXG4gICAgICB9XG4gICAgYDtcblxuICAgIC8vIFdpcmUgYnV0dG9uIGNsaWNrc1xuICAgIHRoaXMucHJvdmluY2VDYXJkLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1hY3Rpb25dJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGFjdGlvbiA9IGJ0bi5kYXRhc2V0LmFjdGlvbjtcbiAgICAgICAgaWYgKGFjdGlvbiA9PT0gJ2Nsb3NlLWNhcmQnKSB7XG4gICAgICAgICAgdGhpcy5zaW0uc2VsZWN0UHJvdmluY2UobnVsbCk7XG4gICAgICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSAnb3Blbi1lZGl0b3JpYWwnKSB7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMuc2hvd0VkaXRvcmlhbFBpY2tlciA9IHRydWU7XG4gICAgICAgICAgdGhpcy5yZW5kZXJQcm92aW5jZUNhcmQodGhpcy5zaW0uZ2V0U25hcHNob3QoKSwgcHJvdik7XG4gICAgICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSAncHVibGlzaC1ib2xkJykge1xuICAgICAgICAgIHRoaXMuc2hvd0VkaXRvcmlhbFBpY2tlciA9IGZhbHNlO1xuICAgICAgICAgIHRoaXMuc2ltLnB1Ymxpc2hKb3VybmFsKHByb3YuaWQsICdib2xkJyk7XG4gICAgICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSAncHVibGlzaC1tb2RlcmF0ZScpIHtcbiAgICAgICAgICB0aGlzLnNob3dFZGl0b3JpYWxQaWNrZXIgPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLnNpbS5wdWJsaXNoSm91cm5hbChwcm92LmlkLCAnbW9kZXJhdGUnKTtcbiAgICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdwZXJtaXQnKSB7XG4gICAgICAgICAgdGhpcy5zaW0ubmVnb3RpYXRlU2FmZVBhc3NhZ2UocHJvdi5pZCk7XG4gICAgICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSAnZGViYXRlJykge1xuICAgICAgICAgIHRoaXMuc2ltLmhvc3RQdWJsaWNEZWJhdGUocHJvdi5pZCk7XG4gICAgICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSAnYXNzZW1ibHknKSB7XG4gICAgICAgICAgdGhpcy5zaW0uY29udmVuZUFzc2VtYmx5KHByb3YuaWQpO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ3JhaWwnICYmIGJ0bi5kYXRhc2V0LnJhaWxJZCkge1xuICAgICAgICAgIHRoaXMuc2ltLmJ1aWxkUmFpbChidG4uZGF0YXNldC5yYWlsSWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRXZlbnRNb2RhbChzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGV2ID0gc25hcC5hY3RpdmVFdmVudDtcbiAgICBpZiAoIWV2KSByZXR1cm47XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQta2lja2VyJykhLnRleHRDb250ZW50ID0gZXYua2lja2VyO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC10aXRsZScpIS50ZXh0Q29udGVudCA9IGV2LnRpdGxlO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1kYXRlJykhLnRleHRDb250ZW50ID0gZXYuZGF0ZUxhYmVsIHx8IHNuYXAuZGF0ZUxhYmVsO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1ib2R5JykhLnRleHRDb250ZW50ID0gZXYuYm9keTtcblxuICAgIGNvbnN0IGNob2ljZXNFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1jaG9pY2VzJykhO1xuICAgIGNob2ljZXNFbC5pbm5lckhUTUwgPSAnJztcbiAgICBldi5jaG9pY2VzLmZvckVhY2goKGNob2ljZSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ2Nob2ljZS1idG4nO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cImNob2ljZS1sYWJlbFwiPiR7Y2hvaWNlLmxhYmVsfTwvc3Bhbj48c3BhbiBjbGFzcz1cImNob2ljZS1lZmZlY3RzXCI+JHtjaG9pY2UuZWZmZWN0c1RleHR9PC9zcGFuPmA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLnJlc29sdmVFdmVudENob2ljZShpZHgpO1xuICAgICAgfSk7XG4gICAgICBjaG9pY2VzRWwuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3VtbWFyeU1vZGFsKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3Qga2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnkta2lja2VyJykhO1xuICAgIGNvbnN0IHRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktdGl0bGUnKSE7XG4gICAgY29uc3Qgc3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktc3ViJykhO1xuICAgIGNvbnN0IGJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtbWFyeS1ib2R5JykhO1xuICAgIGNvbnN0IHN0YXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktc3RhdHMnKSE7XG5cbiAgICBpZiAoc25hcC5vdXRjb21lID09PSAndmljdG9yeScpIHtcbiAgICAgIGtpY2tlci50ZXh0Q29udGVudCA9ICdISVNUT1JJQ0FMIFZJQ1RPUlkgXHUyMDIyIDE5MjAgUTEnO1xuICAgICAgdGl0bGUudGV4dENvbnRlbnQgPSAnQSBNb2Rlcm4gUmVwdWJsaWMgQXdha2Vucyc7XG4gICAgICBzdWIudGV4dENvbnRlbnQgPSAnSW5rLCBTdGVlbCwgYW5kIENvbnN0aXR1dGlvbmFsIFVuaXR5IFByZXZhaWwnO1xuICAgICAgYm9keS50ZXh0Q29udGVudCA9XG4gICAgICAgICdGcm9tIHRoZSAxOTExIFhpbmhhaSBSZXZvbHV0aW9uIHRvIHRoZSAxOTE5IE1heSBGb3VydGggTW92ZW1lbnQsIHlvdXIgcmFpbCBjb3JyaWRvcnMsIHZlcm5hY3VsYXIgYmFpaHVhIHByZXNzZXMsIGFuZCBvcGVuLWFpciB1bml2ZXJzaXR5IGRlYmF0ZXMgZm9yZ2VkIGFuIGVuZHVyaW5nIGNpdmljIGNvbnNjaW91c25lc3MgYWNyb3NzIENoaW5hLic7XG4gICAgfSBlbHNlIGlmIChzbmFwLm91dGNvbWUgPT09ICdkZWZlYXRfdGF4Jykge1xuICAgICAga2lja2VyLnRleHRDb250ZW50ID0gYEZJU0NBTCBDT0xMQVBTRSBcdTIwMjIgJHtzbmFwLmRhdGVMYWJlbH1gO1xuICAgICAgdGl0bGUudGV4dENvbnRlbnQgPSAnVGhlIENlbnRyYWwgVHJlYXN1cnkgRmFsbHMgU2lsZW50JztcbiAgICAgIHN1Yi50ZXh0Q29udGVudCA9ICdDZW50cmFsIFRheCBBdXRob3JpdHkgRHJvcHBlZCB0byBaZXJvJztcbiAgICAgIGJvZHkudGV4dENvbnRlbnQgPVxuICAgICAgICAnV2l0aG91dCBjZW50cmFsIHRheCBhdXRob3JpdHksIHByb3ZpbmNpYWwgcmFpbHdheXMgZmVsbCBpbnRvIGFycmVhcnMgYW5kIHJlZ2lvbmFsIG1pbGl0YXJ5IGdvdmVybm9ycyBkaXZpZGVkIGN1c3RvbXMgcmV2ZW51ZXMgYW1vbmcgcml2YWwgY2xpcXVlcy4nO1xuICAgIH0gZWxzZSBpZiAoc25hcC5vdXRjb21lID09PSAnZGVmZWF0X3dhcmxvcmQnKSB7XG4gICAgICBraWNrZXIudGV4dENvbnRlbnQgPSBgRlJBR01FTlRBVElPTiBcdTIwMjIgJHtzbmFwLmRhdGVMYWJlbH1gO1xuICAgICAgdGl0bGUudGV4dENvbnRlbnQgPSAnU3BsaW50ZXJlZCBieSBSZWdpb25hbCBXYXJsb3Jkcyc7XG4gICAgICBzdWIudGV4dENvbnRlbnQgPSAnV2FybG9yZCBGcmFnbWVudGF0aW9uIFJlYWNoZWQgMTAwJSc7XG4gICAgICBib2R5LnRleHRDb250ZW50ID1cbiAgICAgICAgJ1VuY2hlY2tlZCBtaWxpdGFyeSBjbGlxdWVzIHNlaXplZCByYWlsIGNvcnJpZG9ycyBhbmQgc2h1dHRlcmVkIHN0dWRlbnQgcHJlc3NlcyBhY3Jvc3MgdGhlIHByb3ZpbmNlcywgZnJhY3R1cmluZyB0aGUgY29uc3RpdHV0aW9uYWwgUmVwdWJsaWMuJztcbiAgICB9IGVsc2Uge1xuICAgICAga2lja2VyLnRleHRDb250ZW50ID0gJ0VSQSBBU1NFU1NNRU5UIFx1MjAyMiAxOTIwIFExJztcbiAgICAgIHRpdGxlLnRleHRDb250ZW50ID0gJ0FuIFVuZmluaXNoZWQgUmVwdWJsaWMnO1xuICAgICAgc3ViLnRleHRDb250ZW50ID0gJ0NvbnN0aXR1dGlvbmFsIG9yIExpdGVyYWN5IEdvYWxzIFVubWV0JztcbiAgICAgIGJvZHkudGV4dENvbnRlbnQgPVxuICAgICAgICAnVGhlIFJlcHVibGljIHN1cnZpdmVkIHRvIDE5MjAsIHlldCBDb25zdGl0dXRpb25hbCBVbml0eSBvciBWZXJuYWN1bGFyIExpdGVyYWN5IHJlbWFpbmVkIGJlbG93IDYwLiBFeHBhbmQgcmFpbCBsaW5rcyBhbmQgdmVybmFjdWxhciBwcmVzc2VzIGVhcmxpZXIgdG8gcmFsbHkgdGhlIHByb3ZpbmNlcyEnO1xuICAgIH1cblxuICAgIHN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5Db25zdGl0dXRpb25hbCBVbml0eTwvc3Bhbj48c3Ryb25nPiR7c25hcC51bml0eX0gLyA2MDwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxzcGFuPkJhaWh1YSBMaXRlcmFjeTwvc3Bhbj48c3Ryb25nPiR7c25hcC5saXRlcmFjeX0gLyA2MDwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxzcGFuPkNlbnRyYWwgVGF4IEF1dGhvcml0eTwvc3Bhbj48c3Ryb25nPiR7c25hcC50YXhBdXRob3JpdHl9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PHNwYW4+TWF5IEZvdXJ0aCBFbnRodXNpYXNtPC9zcGFuPjxzdHJvbmc+JHtzbmFwLmVudGh1c2lhc219PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PHNwYW4+UmFpbCBDb3JyaWRvcnMgQnVpbHQ8L3NwYW4+PHN0cm9uZz4ke3NuYXAucmFpbHNCdWlsdH0gLyAke3NuYXAucmFpbHMubGVuZ3RofTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxzcGFuPlJlcHVibGljIFNjb3JlPC9zcGFuPjxzdHJvbmc+JHtzbmFwLnNjb3JlfTwvc3Ryb25nPjwvZGl2PlxuICAgIGA7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxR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QUFPLGdCQUFnQjtBQUFBLE1BQ3pCO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLG1CQUFTLE9BQU8sWUFBWSxJQUFJLEdBQUcsTUFBTTtBQUFBLFFBQzNDO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLGFBQUssTUFBTSxNQUFNLFVBQVU7QUFBQSxNQUM3QjtBQUFBLE1BQ0EsU0FBUztBQUNQLGFBQUssTUFBTSxPQUFPLFVBQVU7QUFBQSxNQUM5QjtBQUFBLE1BQ0EsZUFBZSxJQUFtQjtBQUNoQyxZQUFJLGVBQWUsRUFBRTtBQUFBLE1BQ3ZCO0FBQUEsTUFDQSxVQUFVO0FBQ1IsWUFBSSxRQUFRO0FBQUEsTUFDZDtBQUFBLE1BQ0EsWUFBWTtBQUNWLGNBQU0sa0JBQWtCO0FBQ3hCLFlBQUksVUFBVTtBQUFBLE1BQ2hCO0FBQUEsTUFDQSxjQUFjO0FBQ1osWUFBSSxNQUFNLElBQUk7QUFBQSxNQUNoQjtBQUFBLElBQ0Y7QUFFQSxXQUFPLE9BQU87QUFBQSxFQUNoQjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
