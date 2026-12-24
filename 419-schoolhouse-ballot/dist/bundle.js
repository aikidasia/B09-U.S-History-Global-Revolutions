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

  // ../tmp/pf-build-phaser-shim-uyTPIp/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-uyTPIp/phaser-global-shim.cjs"(exports, module) {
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

  // src/events.ts
  var bus = new eventemitter3_default();

  // src/audio/soundManager.ts
  var SoundManager = class {
    audio;
    loaded = false;
    loadingPromise = null;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "schoolhouse_ballot_muted",
        defaultSfxMinGapMs: 50
      });
      bus.on("audio:unlock", () => {
        void this.unlockAndStartBgm();
      });
      bus.on("sfx:play", (key) => {
        this.playSfx(key);
      });
    }
    async preload() {
      if (this.loaded) return;
      if (this.loadingPromise) return this.loadingPromise;
      this.loadingPromise = this.audio.load({
        bgm: "assets/audio/bgm_reconstruction.mp3",
        select: "assets/audio/sfx_select.wav",
        fund: "assets/audio/sfx_fund.wav",
        injunction: "assets/audio/sfx_injunction.wav",
        volunteer: "assets/audio/sfx_volunteer.wav",
        turn: "assets/audio/sfx_turn.wav",
        alert: "assets/audio/sfx_alert.wav"
      }).then(() => {
        this.loaded = true;
      }).catch(() => {
      });
      return this.loadingPromise;
    }
    async unlockAndStartBgm() {
      try {
        await this.audio.unlock();
        await this.preload();
        if (!this.bgmStarted && !this.audio.isMuted()) {
          this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
          this.bgmStarted = true;
        }
      } catch {
      }
    }
    playSfx(key) {
      if (!this.loaded || this.audio.isMuted()) return;
      try {
        this.audio.playSfx(key, { volume: 0.65, jitter: 0.04 });
      } catch {
      }
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      if (!muted && !this.bgmStarted) {
        void this.unlockAndStartBgm();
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

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/sim/data.ts
  var START_YEAR = 1865;
  var END_YEAR = 1877;
  var COSTS = {
    school: 15,
    legal: 15,
    land: 15,
    injunction: 10,
    volunteers: 5
  };
  var COUNTY_CONFIGS = [
    {
      id: "cedar_bluff",
      name: "Cedar Bluff County",
      regionTag: "Timber & Ferry Crossroads",
      description: "Strong mutual-aid churches ready to organize volunteer schools if supplied with books and legal backing.",
      mapX: 0.175,
      mapY: 0.23,
      initialLiteracy: 18,
      initialVoterTurnout: 14,
      initialDebt: 58,
      initialEnforcement: 62,
      initialVolunteers: 1
    },
    {
      id: "red_clay",
      name: "Red Clay County",
      regionTag: "Cotton Belt Parish",
      description: "Heavy plantation debt traps and aggressive local Black Codes require steady legal aid and injunctions.",
      mapX: 0.835,
      mapY: 0.225,
      initialLiteracy: 12,
      initialVoterTurnout: 10,
      initialDebt: 72,
      initialEnforcement: 52,
      initialVolunteers: 0
    },
    {
      id: "magnolia",
      name: "Magnolia Parish",
      regionTag: "River Delta Farmland",
      description: "Fertile river lands with high civic turnout potential, but highly exposed to regional banking panics.",
      mapX: 0.205,
      mapY: 0.77,
      initialLiteracy: 15,
      initialVoterTurnout: 16,
      initialDebt: 65,
      initialEnforcement: 58,
      initialVolunteers: 0
    },
    {
      id: "pine_ridge",
      name: "Pine Ridge County",
      regionTag: "Piedmont Hill Farms",
      description: "Scattered rural homesteads with scarce schoolhouses; steady credit and community volunteers build lasting resilience.",
      mapX: 0.785,
      mapY: 0.765,
      initialLiteracy: 10,
      initialVoterTurnout: 12,
      initialDebt: 62,
      initialEnforcement: 56,
      initialVolunteers: 0
    }
  ];
  var FEDERAL_ALLOCATIONS = {
    1865: 60,
    1866: 60,
    1867: 75,
    1868: 75,
    1869: 75,
    1870: 75,
    1871: 70,
    1872: 65,
    1873: 55,
    1874: 50,
    1875: 45,
    1876: 35,
    1877: 25
  };
  var BLACK_CODE_ORDINANCES = [
    {
      id: "vagrancy_code",
      title: "Local Vagrancy Ordinance",
      description: "Black Code labor statute fining freedmen without annual plantation contracts, eroding legal protection and raising debt.",
      severity: 10
    },
    {
      id: "poll_barrier",
      title: "County Poll-Tax & Registration Rule",
      description: "Restrictive local ballot ordinance curbing newly enfranchised voters unless blocked by federal injunction.",
      severity: 12
    },
    {
      id: "school_levy_cut",
      title: "Schoolhouse Tax Repeal",
      description: "Local council blocks public school upkeep, threatening literacy gains unless challenged in court.",
      severity: 9
    },
    {
      id: "crop_lien_code",
      title: "Predatory Crop-Lien Statute",
      description: "Merchant-backed ordinance locking tenant farmers into compounding sharecropping debt.",
      severity: 11
    },
    {
      id: "court_bar",
      title: "Witness & Jury Exclusion Order",
      description: "Unjust local court rule undermining 14th Amendment equal protection and fair labor contract enforcement.",
      severity: 12
    }
  ];
  var HISTORICAL_EVENTS = {
    1865: {
      year: 1865,
      eraLabel: "13th Amendment & Bureau Charter",
      title: "Freedmen's Bureau Field Commission",
      amendmentBadge: "13th Amendment",
      summary: "With the 13th Amendment abolishing slavery, Congress establishes the Freedmen's Bureau. As field administrator, travel between four rural counties to build schoolhouses, negotiate fair labor contracts, and establish legal aid.",
      effectText: "Initial federal funding: $60. Mobilize local volunteers early to sustain schools when federal backing thins."
    },
    1866: {
      year: 1866,
      eraLabel: "Black Codes Emerge",
      title: "Local Black Codes Enacted",
      amendmentBadge: "13th Amendment",
      summary: 'County authorities pass restrictive "Black Codes" to bind freed families to coercive labor contracts and curb civic rights. Use Legal Aid Courts to file federal injunctions and overturn unjust ordinances.',
      effectText: "Black Code ordinances strike Red Clay & Pine Ridge. File Federal Injunctions ($10) before they roll back civic gains!"
    },
    1867: {
      year: 1867,
      eraLabel: "Congressional Reconstruction",
      title: "Reconstruction Acts Strengthen Enforcement",
      amendmentBadge: "13th \xB7 14th Pending",
      summary: "Congress passes the Reconstruction Acts, expanding federal funding and military enforcement districts to protect freedmen's schools, contracts, and civic organizing.",
      effectText: "Federal funding rises to $75/year and Enforcement Protection gains +8 across all counties."
    },
    1868: {
      year: 1868,
      eraLabel: "14th Amendment Ratified",
      title: "Equal Protection Under the Law",
      amendmentBadge: "14th Amendment",
      summary: "The 14th Amendment guarantees birthright citizenship and equal protection of the laws. Legal Aid Courts gain stronger constitutional standing to strike down local Black Codes.",
      effectText: "Constitutional plaques updated to 14th Amendment. Voter registration and legal aid effectiveness increase."
    },
    1870: {
      year: 1870,
      eraLabel: "15th Amendment Ratified",
      title: "The Ballot Box Opens",
      amendmentBadge: "15th Amendment",
      summary: "The 15th Amendment prohibits denying the right to vote based on race. Across the four counties, newly enfranchised citizens line up at the courthouse polls\u2014provided enforcement holds.",
      effectText: "Voter Turnout surges +8% in counties with Enforcement \u2265 50, but backlash intensifies where enforcement is weak."
    },
    1873: {
      year: 1873,
      eraLabel: "The Panic of 1873",
      title: "Regional Banking Crash & Credit Freeze",
      amendmentBadge: "15th Amendment",
      summary: "A sudden financial panic shutters regional banks and tightens agricultural credit. Crop prices collapse while merchant interest rates soar, trapping sharecropping families in spiraling debt.",
      effectText: "ECONOMIC PANIC: Sharecropping Debt spikes across all counties (mitigated by Land & Credit tier) and federal funding tightens.",
      isPanic: true
    },
    1875: {
      year: 1875,
      eraLabel: "Backlash & Retrenchment",
      title: "Enforcement Protections Wane",
      amendmentBadge: "15th Amendment",
      summary: "Northern political fatigue and hostile local ordinances erode federal enforcement. Where Legal Aid is underfunded, constitutional plaques tarnish and civic gains roll back rapidly.",
      effectText: "Federal allocation drops to $45. Unprotected counties suffer accelerated rollback\u2014rely on injunctions and volunteers."
    },
    1876: {
      year: 1876,
      eraLabel: "Contested Election Crisis",
      title: "Federal Funding Sharply Curtailed",
      amendmentBadge: "15th Amendment",
      summary: "A bitterly contested presidential election stalls congressional appropriations. Bureau field offices must stretch scarce funds through community volunteer networks and targeted court injunctions.",
      effectText: "Federal allocation falls to $35. Protect your strongest civic foundations ahead of 1877.",
      isWithdrawal: true
    },
    1877: {
      year: 1877,
      eraLabel: "Federal Withdrawal (1877)",
      title: "Compromise of 1877 \u2014 Final Year",
      amendmentBadge: "13th \xB7 14th \xB7 15th",
      summary: "Federal troops withdraw from the South, ending the Reconstruction era. Make your final allocations to fortify community schools, legal precedents, and family land security before the Bureau closes.",
      effectText: "Final Year ($25 budget). Advancing past 1877 tallies your Reconstruction Civic Legacy.",
      isWithdrawal: true
    }
  };
  function getAmendmentLabelForYear(year) {
    if (year < 1868) return "13th";
    if (year < 1870) return "14th";
    return "15th";
  }
  function getEraLabelForYear(year) {
    if (year <= 1866) return "Presidential Reconstruction";
    if (year <= 1869) return "14th Amendment & Equal Protection";
    if (year <= 1872) return "15th Amendment & Ballot Expansion";
    if (year <= 1874) return "Panic of 1873 & Credit Crisis";
    if (year <= 1876) return "Enforcement Retrenchment";
    return "Federal Withdrawal (1877)";
  }

  // src/sim/simulation.ts
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }
  function getPlaqueCondition(enforcement) {
    if (enforcement >= 60) return 0;
    if (enforcement >= 32) return 1;
    return 2;
  }
  var GameSimulation = class {
    screen = "title";
    year = START_YEAR;
    funds = FEDERAL_ALLOCATIONS[START_YEAR];
    selectedCountyId = "cedar_bluff";
    counties = [];
    injunctionsWon = 0;
    schoolsFunded = 0;
    panicActive = false;
    withdrawalActive = false;
    activeEvent = null;
    lastTurnReport = [];
    muted = false;
    elapsedSimSeconds = 0;
    ordinanceCursor = 0;
    constructor() {
      this.resetData("title");
    }
    resetData(targetScreen) {
      this.screen = targetScreen;
      this.year = START_YEAR;
      this.funds = FEDERAL_ALLOCATIONS[START_YEAR];
      this.selectedCountyId = "cedar_bluff";
      this.injunctionsWon = 0;
      this.schoolsFunded = 0;
      this.panicActive = false;
      this.withdrawalActive = false;
      this.lastTurnReport = [];
      this.elapsedSimSeconds = 0;
      this.ordinanceCursor = 0;
      this.counties = COUNTY_CONFIGS.map((cfg) => ({
        id: cfg.id,
        name: cfg.name,
        regionTag: cfg.regionTag,
        description: cfg.description,
        mapX: cfg.mapX,
        mapY: cfg.mapY,
        literacy: cfg.initialLiteracy,
        voterTurnout: cfg.initialVoterTurnout,
        debt: cfg.initialDebt,
        enforcement: cfg.initialEnforcement,
        schoolLevel: 1,
        courtLevel: 1,
        creditLevel: 1,
        volunteers: cfg.initialVolunteers,
        volunteersMobilizedThisYear: false,
        grantsThisYear: { school: 0, legal: 0, land: 0 },
        activeOrdinance: null,
        panicAffected: false,
        lastYearDelta: {
          literacy: 0,
          voterTurnout: 0,
          debt: 0,
          enforcement: 0,
          rolledBack: false
        }
      }));
      this.activeEvent = targetScreen === "playing" ? HISTORICAL_EVENTS[START_YEAR] : null;
    }
    startNewGame() {
      this.resetData("playing");
      bus.emit("game:started");
      bus.emit("sfx:play", "turn");
      this.emitState();
    }
    dismissEvent() {
      if (!this.activeEvent) return;
      this.activeEvent = null;
      bus.emit("sfx:play", "select");
      this.emitState();
    }
    setMuted(muted) {
      this.muted = muted;
      this.emitState();
    }
    selectCounty(id) {
      if (!this.counties.some((c) => c.id === id)) return;
      this.selectedCountyId = id;
      bus.emit("county:selected", id);
      bus.emit("sfx:play", "select");
      this.emitState();
    }
    getCounty(id) {
      const found = this.counties.find((c) => c.id === id);
      if (!found) {
        throw new Error(`Unknown county: ${id}`);
      }
      return found;
    }
    fundPillar(countyId, pillar) {
      if (this.screen !== "playing") return false;
      const county = this.getCounty(countyId);
      const cost = COSTS[pillar];
      if (this.funds < cost || county.grantsThisYear[pillar] >= 2) {
        return false;
      }
      this.funds -= cost;
      county.grantsThisYear[pillar] += 1;
      if (pillar === "school") {
        const volunteerBonus = county.volunteers * 2;
        const gain = 9 + volunteerBonus;
        county.literacy = clamp(county.literacy + gain, 0, 100);
        county.schoolLevel = clamp(county.schoolLevel + (county.grantsThisYear.school === 1 ? 1 : 0), 1, 4);
        this.schoolsFunded += 1;
        bus.emit("feedback:spawn", {
          countyId,
          text: `+${gain}% Literacy`,
          tone: "positive"
        });
      } else if (pillar === "legal") {
        const enfGain = this.year >= 1868 ? 16 : 14;
        const voteGain = this.year >= 1870 ? 9 : 6;
        county.enforcement = clamp(county.enforcement + enfGain, 0, 100);
        county.voterTurnout = clamp(county.voterTurnout + voteGain, 0, 100);
        county.courtLevel = clamp(county.courtLevel + (county.grantsThisYear.legal === 1 ? 1 : 0), 1, 4);
        bus.emit("feedback:spawn", {
          countyId,
          text: `+${enfGain} Enforcement \xB7 +${voteGain}% Ballot`,
          tone: "legal"
        });
      } else if (pillar === "land") {
        const debtDrop = this.panicActive ? 11 : 13;
        county.debt = clamp(county.debt - debtDrop, 0, 100);
        county.creditLevel = clamp(county.creditLevel + (county.grantsThisYear.land === 1 ? 1 : 0), 1, 4);
        county.panicAffected = false;
        bus.emit("feedback:spawn", {
          countyId,
          text: `-${debtDrop}% Debt`,
          tone: "positive"
        });
      }
      bus.emit("sfx:play", "fund");
      this.emitState();
      return true;
    }
    fileInjunction(countyId) {
      if (this.screen !== "playing") return false;
      const county = this.getCounty(countyId);
      if (!county.activeOrdinance) return false;
      if (this.funds < COSTS.injunction) return false;
      this.funds -= COSTS.injunction;
      county.activeOrdinance = null;
      county.enforcement = clamp(county.enforcement + 14, 0, 100);
      county.voterTurnout = clamp(county.voterTurnout + 6, 0, 100);
      this.injunctionsWon += 1;
      bus.emit("feedback:spawn", {
        countyId,
        text: "INJUNCTION FILED! Black Code Blocked",
        tone: "legal"
      });
      bus.emit("sfx:play", "injunction");
      this.emitState();
      return true;
    }
    mobilizeVolunteers(countyId) {
      if (this.screen !== "playing") return false;
      const county = this.getCounty(countyId);
      if (county.volunteersMobilizedThisYear || county.volunteers >= 4) return false;
      if (this.funds < COSTS.volunteers) return false;
      this.funds -= COSTS.volunteers;
      county.volunteers += 1;
      county.volunteersMobilizedThisYear = true;
      county.literacy = clamp(county.literacy + 4, 0, 100);
      county.enforcement = clamp(county.enforcement + 4, 0, 100);
      bus.emit("feedback:spawn", {
        countyId,
        text: `Volunteers Tier ${county.volunteers}!`,
        tone: "volunteer"
      });
      bus.emit("sfx:play", "volunteer");
      this.emitState();
      return true;
    }
    advanceYear() {
      if (this.screen !== "playing") return;
      const report = [];
      const nextYear = this.year + 1;
      const isWithdrawalEra = nextYear >= 1875;
      const isPanicYear = nextYear === 1873;
      let anyRollback = false;
      for (const county of this.counties) {
        const prevLit = county.literacy;
        const prevVote = county.voterTurnout;
        const prevDebt = county.debt;
        const prevEnf = county.enforcement;
        const notes = [];
        let enfDrop = isWithdrawalEra ? 13 : nextYear >= 1871 ? 9 : 6;
        if (county.grantsThisYear.legal > 0) {
          enfDrop = Math.max(2, enfDrop - 4);
        }
        if (county.activeOrdinance) {
          enfDrop += county.activeOrdinance.severity;
          notes.push(`Unblocked ${county.activeOrdinance.title} eroded enforcement`);
        }
        enfDrop = Math.max(1, enfDrop - Math.floor(county.volunteers * 1.5));
        county.enforcement = clamp(county.enforcement - enfDrop, 0, 100);
        if (county.volunteers > 0) {
          const volLit = county.volunteers * 2;
          county.literacy = clamp(county.literacy + volLit, 0, 100);
          notes.push(`Volunteers maintained schools (+${volLit}% literacy)`);
        }
        let rolledBack = false;
        if (county.enforcement < 42 || county.activeOrdinance !== null) {
          rolledBack = true;
          anyRollback = true;
          const severity = county.enforcement < 28 ? 2 : 1;
          const voteLoss = (county.activeOrdinance ? 10 : 7) * severity;
          const litLoss = Math.max(0, 5 * severity - county.volunteers * 2);
          const debtCreep = 6 * severity;
          county.voterTurnout = clamp(county.voterTurnout - voteLoss, 0, 100);
          county.literacy = clamp(county.literacy - litLoss, 0, 100);
          county.debt = clamp(county.debt + debtCreep, 0, 100);
          notes.push(`Civic rollback: Ballot -${voteLoss}%, Debt +${debtCreep}%`);
          bus.emit("feedback:spawn", {
            countyId: county.id,
            text: `ROLLBACK! Ballot -${voteLoss}%`,
            tone: "negative"
          });
        } else {
          if (nextYear >= 1870) {
            county.voterTurnout = clamp(county.voterTurnout + 3, 0, 100);
          }
          if (county.creditLevel >= 2 && !isPanicYear) {
            county.debt = clamp(county.debt - 2, 0, 100);
          }
        }
        if (nextYear === 1867) {
          county.enforcement = clamp(county.enforcement + 8, 0, 100);
        }
        if (nextYear === 1870 && county.enforcement >= 50) {
          county.voterTurnout = clamp(county.voterTurnout + 8, 0, 100);
        }
        if (isPanicYear) {
          const panicSpike = Math.max(6, 18 - county.creditLevel * 3);
          county.debt = clamp(county.debt + panicSpike, 0, 100);
          county.panicAffected = true;
          notes.push(`Panic of 1873 tightened credit (Debt +${panicSpike}%)`);
        } else if (nextYear === 1874 && county.panicAffected) {
          const aftershock = Math.max(3, 8 - county.creditLevel * 2);
          county.debt = clamp(county.debt + aftershock, 0, 100);
          county.panicAffected = false;
        }
        county.volunteersMobilizedThisYear = false;
        county.grantsThisYear = { school: 0, legal: 0, land: 0 };
        county.lastYearDelta = {
          literacy: county.literacy - prevLit,
          voterTurnout: county.voterTurnout - prevVote,
          debt: county.debt - prevDebt,
          enforcement: county.enforcement - prevEnf,
          rolledBack
        };
        report.push({
          countyId: county.id,
          countyName: county.name,
          notes,
          rolledBack
        });
      }
      this.lastTurnReport = report;
      if (this.year >= END_YEAR) {
        this.screen = "gameover";
        this.activeEvent = null;
        bus.emit("sfx:play", "turn");
        this.emitState();
        return;
      }
      this.year = nextYear;
      this.panicActive = this.year === 1873 || this.year === 1874;
      this.withdrawalActive = this.year >= 1876;
      const carryover = Math.min(20, this.funds);
      const allocation = FEDERAL_ALLOCATIONS[this.year] ?? 30;
      this.funds = carryover + allocation;
      this.spawnBlackCodesForYear(this.year);
      this.activeEvent = HISTORICAL_EVENTS[this.year] ?? null;
      bus.emit("sfx:play", anyRollback || this.activeEvent?.isPanic ? "alert" : "turn");
      this.emitState();
    }
    spawnBlackCodesForYear(year) {
      const assignOrdinance = (countyId) => {
        const county = this.getCounty(countyId);
        if (county.activeOrdinance) return;
        const ord = BLACK_CODE_ORDINANCES[this.ordinanceCursor % BLACK_CODE_ORDINANCES.length];
        this.ordinanceCursor += 1;
        county.activeOrdinance = { ...ord };
      };
      if (year === 1866) {
        assignOrdinance("red_clay");
        assignOrdinance("pine_ridge");
      } else if (year === 1869) {
        assignOrdinance("magnolia");
      } else if (year === 1871) {
        assignOrdinance("red_clay");
        assignOrdinance("cedar_bluff");
      } else if (year === 1874) {
        assignOrdinance("pine_ridge");
        assignOrdinance("magnolia");
      } else if (year === 1875) {
        assignOrdinance("red_clay");
      } else if (year === 1876) {
        assignOrdinance("cedar_bluff");
        assignOrdinance("magnolia");
      }
    }
    stepClock(seconds) {
      this.elapsedSimSeconds += Math.max(0, seconds);
    }
    getSnapshot() {
      const count = this.counties.length || 1;
      const avgLiteracy = Math.round(this.counties.reduce((s, c) => s + c.literacy, 0) / count);
      const avgVoterTurnout = Math.round(this.counties.reduce((s, c) => s + c.voterTurnout, 0) / count);
      const avgDebt = Math.round(this.counties.reduce((s, c) => s + c.debt, 0) / count);
      const avgEnforcement = Math.round(this.counties.reduce((s, c) => s + c.enforcement, 0) / count);
      const totalVolunteers = this.counties.reduce((s, c) => s + c.volunteers, 0);
      const score = Math.max(
        0,
        Math.round(
          avgLiteracy * 4 + avgVoterTurnout * 4 + (100 - avgDebt) * 3 + this.injunctionsWon * 45 + totalVolunteers * 30
        )
      );
      const victory = avgLiteracy >= 55 && avgVoterTurnout >= 45 && avgDebt <= 50;
      let legacyGrade = "Fragile Gains";
      let legacySummary = "Federal withdrawal left several counties exposed to debt traps and rollback, though pockets of literacy endure.";
      if (score >= 950 && victory) {
        legacyGrade = "Enduring Civic Foundation";
        legacySummary = "Against Black Codes, banking panics, and federal withdrawal, your schoolhouses, legal precedents, and community volunteer networks forged a resilient civic legacy.";
      } else if (victory) {
        legacyGrade = "Resilient Communities";
        legacySummary = "Your balanced investments in schools, courts, and credit relief helped families weather the Panic of 1873 and retain vital community institutions after 1877.";
      } else if (score >= 620) {
        legacyGrade = "Contested Legacy";
        legacySummary = "Dedicated teachers and local volunteers preserved meaningful literacy, but waning federal enforcement allowed heavy ballot rollback and sharecropping debt.";
      }
      const lives = avgEnforcement >= 60 ? 3 : avgEnforcement >= 35 ? 2 : 1;
      const selected = this.getCounty(this.selectedCountyId);
      return {
        screen: this.screen,
        year: this.year,
        startYear: START_YEAR,
        endYear: END_YEAR,
        eraLabel: getEraLabelForYear(this.year),
        amendmentLabel: getAmendmentLabelForYear(this.year),
        funds: this.funds,
        nextYearAllocation: FEDERAL_ALLOCATIONS[this.year + 1] ?? 0,
        selectedCountyId: this.selectedCountyId,
        counties: this.counties.map((c) => ({
          ...c,
          grantsThisYear: { ...c.grantsThisYear },
          activeOrdinance: c.activeOrdinance ? { ...c.activeOrdinance } : null,
          lastYearDelta: { ...c.lastYearDelta }
        })),
        avgLiteracy,
        avgVoterTurnout,
        avgDebt,
        avgEnforcement,
        totalVolunteers,
        injunctionsWon: this.injunctionsWon,
        schoolsFunded: this.schoolsFunded,
        score,
        lives,
        panicActive: this.panicActive,
        withdrawalActive: this.withdrawalActive,
        activeEvent: this.activeEvent ? { ...this.activeEvent } : null,
        lastTurnReport: this.lastTurnReport.map((r) => ({ ...r, notes: [...r.notes] })),
        legacyGrade,
        legacySummary,
        victory,
        muted: this.muted,
        elapsedSimSeconds: this.elapsedSimSeconds,
        player: {
          countyId: selected.id,
          x: Math.round(selected.mapX * 2048),
          y: Math.round(selected.mapY * 1024)
        }
      };
    }
    emitState() {
      bus.emit("state:changed", this.getSnapshot());
    }
  };

  // src/scenes/MapScene.ts
  var MAP_W = 2048;
  var MAP_H = 1024;
  var MapScene = class extends import_phaser.default.Scene {
    mapImage;
    countyNodes = /* @__PURE__ */ new Map();
    officerSprite;
    officerShadow;
    officerTarget = new import_phaser.default.Math.Vector2(358, 236);
    officerWalking = false;
    walkBobPhase = 0;
    latestSnapshot = null;
    onCountyClicked = null;
    getInitialSnapshot = null;
    dustTimer = 0;
    ambientTime = 0;
    boundOnResize;
    boundOnState;
    boundOnFeedback;
    constructor() {
      super({ key: "MapScene" });
    }
    configure(getSnapshot, onSelect) {
      this.getInitialSnapshot = getSnapshot;
      this.onCountyClicked = onSelect;
    }
    preload() {
      this.load.image("county_map", "assets/backgrounds/county_map.png");
      this.load.image("schoolhouse", "assets/sprites/schoolhouse.png");
      this.load.image("courthouse", "assets/sprites/courthouse.png");
      this.load.image("farmstead", "assets/sprites/farmstead.png");
      this.load.image("officer", "assets/sprites/officer.png");
      this.load.spritesheet("plaque_states", "assets/sprites/plaque_states_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
    }
    create() {
      this.countyNodes.clear();
      this.officerWalking = false;
      this.walkBobPhase = 0;
      this.dustTimer = 0;
      this.ambientTime = 0;
      this.cameras.main.setBackgroundColor("#d8c39e");
      this.mapImage = this.add.image(MAP_W / 2, MAP_H / 2, "county_map").setDepth(0);
      const snapshot = this.getInitialSnapshot ? this.getInitialSnapshot() : null;
      if (snapshot) {
        this.latestSnapshot = snapshot;
        for (const county of snapshot.counties) {
          this.createCountyNode(county);
        }
      }
      const startCounty = snapshot?.counties.find((c) => c.id === snapshot.selectedCountyId) ?? snapshot?.counties[0];
      const startX = startCounty ? startCounty.mapX * MAP_W : MAP_W * 0.18;
      const startY = startCounty ? startCounty.mapY * MAP_H + 55 : MAP_H * 0.28;
      this.officerTarget.set(startX, startY);
      this.officerShadow = this.add.ellipse(startX, startY + 6, 46, 18, 2825490, 0.35).setDepth(35);
      this.officerSprite = this.add.image(startX, startY, "officer").setOrigin(0.5, 0.92).setScale(0.46).setDepth(36);
      if (snapshot) {
        this.syncSnapshot(snapshot);
      }
      this.boundOnState = (snap) => {
        this.syncSnapshot(snap);
      };
      this.boundOnFeedback = (fb) => {
        this.spawnFloatingFeedback(fb);
      };
      bus.on("state:changed", this.boundOnState);
      bus.on("feedback:spawn", this.boundOnFeedback);
      this.boundOnResize = () => {
        this.updateCameraLayout();
      };
      this.scale.on("resize", this.boundOnResize);
      this.updateCameraLayout();
      this.events.once(import_phaser.default.Scenes.Events.SHUTDOWN, () => {
        if (this.boundOnResize) this.scale.off("resize", this.boundOnResize);
        if (this.boundOnState) bus.off("state:changed", this.boundOnState);
        if (this.boundOnFeedback) bus.off("feedback:spawn", this.boundOnFeedback);
      });
    }
    createCountyNode(county) {
      const x = county.mapX * MAP_W;
      const y = county.mapY * MAP_H;
      const container = this.add.container(x, y).setDepth(10);
      const selectRing = this.add.graphics();
      selectRing.lineStyle(5, 13935672, 0.95);
      selectRing.fillStyle(16311992, 0.18);
      selectRing.fillEllipse(0, 12, 310, 195);
      selectRing.strokeEllipse(0, 12, 310, 195);
      selectRing.setVisible(false);
      const alertRing = this.add.graphics();
      alertRing.lineStyle(5, 12071463, 0.9);
      alertRing.fillStyle(12071463, 0.14);
      alertRing.fillEllipse(0, 12, 336, 214);
      alertRing.strokeEllipse(0, 12, 336, 214);
      alertRing.setVisible(false);
      const schoolSprite = this.add.image(-74, -22, "schoolhouse").setScale(0.46).setOrigin(0.5, 0.72);
      const courtSprite = this.add.image(66, -28, "courthouse").setScale(0.49).setOrigin(0.5, 0.72);
      const farmSprite = this.add.image(4, 34, "farmstead").setScale(0.44).setOrigin(0.5, 0.7);
      const plaqueSprite = this.add.sprite(122, -62, "plaque_states", 0).setScale(0.28).setOrigin(0.5, 0.5);
      const plaqueNumeral = this.add.text(122, -62, "13th", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#2b1b0e",
        stroke: "#f5e1a4",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5);
      const nameplateBg = this.add.graphics();
      nameplateBg.fillStyle(2957076, 0.88);
      nameplateBg.lineStyle(2, 13212746, 0.95);
      nameplateBg.fillRoundedRect(-126, 84, 252, 58, 8);
      nameplateBg.strokeRoundedRect(-126, 84, 252, 58, 8);
      const nameText = this.add.text(0, 99, county.name, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "21px",
        fontStyle: "bold",
        color: "#f8ecd4"
      }).setOrigin(0.5, 0.5);
      const statText = this.add.text(0, 125, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        color: "#e5d1a8"
      }).setOrigin(0.5, 0.5);
      const alertBadgeBg = this.add.graphics();
      alertBadgeBg.fillStyle(9315356, 0.95);
      alertBadgeBg.lineStyle(2, 16111271, 0.9);
      alertBadgeBg.fillRoundedRect(-96, -18, 192, 34, 17);
      alertBadgeBg.strokeRoundedRect(-96, -18, 192, 34, 17);
      const alertBadgeText = this.add.text(0, -1, "BLACK CODE ACTIVE", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#fff6e5"
      }).setOrigin(0.5, 0.5);
      const alertBadge = this.add.container(0, -108, [alertBadgeBg, alertBadgeText]).setVisible(false);
      container.add([
        alertRing,
        selectRing,
        schoolSprite,
        courtSprite,
        farmSprite,
        plaqueSprite,
        plaqueNumeral,
        nameplateBg,
        nameText,
        statText,
        alertBadge
      ]);
      const hitZone = this.add.zone(0, 10, 320, 250).setInteractive({ useHandCursor: true });
      container.add(hitZone);
      hitZone.on("pointerdown", () => {
        bus.emit("audio:unlock");
        if (this.latestSnapshot?.screen === "playing" && this.onCountyClicked) {
          this.onCountyClicked(county.id);
        }
      });
      hitZone.on("pointerover", () => {
        if (this.latestSnapshot?.screen === "playing") {
          container.setScale(1.03);
        }
      });
      hitZone.on("pointerout", () => {
        container.setScale(1);
      });
      this.countyNodes.set(county.id, {
        id: county.id,
        x,
        y,
        container,
        selectRing,
        alertRing,
        schoolSprite,
        courtSprite,
        farmSprite,
        plaqueSprite,
        plaqueNumeral,
        nameplateBg,
        nameText,
        statText,
        alertBadge,
        alertBadgeText
      });
    }
    syncSnapshot(snapshot) {
      this.latestSnapshot = snapshot;
      for (const county of snapshot.counties) {
        const node = this.countyNodes.get(county.id);
        if (!node) continue;
        const isSelected = snapshot.screen === "playing" && snapshot.selectedCountyId === county.id;
        node.selectRing.setVisible(isSelected);
        const hasAlert = county.activeOrdinance !== null || county.panicAffected;
        node.alertRing.setVisible(hasAlert && snapshot.screen === "playing");
        node.alertBadge.setVisible(hasAlert && snapshot.screen === "playing");
        if (county.activeOrdinance) {
          node.alertBadgeText.setText("BLACK CODE \xB7 FILE INJUNCTION");
        } else if (county.panicAffected) {
          node.alertBadgeText.setText("BANK PANIC \xB7 DEBT SPIKE");
        }
        node.schoolSprite.setScale(0.44 + (county.schoolLevel - 1) * 0.03);
        node.courtSprite.setScale(0.47 + (county.courtLevel - 1) * 0.03);
        node.farmSprite.setScale(0.42 + (county.creditLevel - 1) * 0.03);
        const plaqueFrame = getPlaqueCondition(county.enforcement);
        node.plaqueSprite.setFrame(plaqueFrame);
        node.plaqueNumeral.setText(snapshot.amendmentLabel);
        node.plaqueNumeral.setColor(plaqueFrame === 0 ? "#2b1b0e" : plaqueFrame === 1 ? "#e2d7be" : "#d2b8a3");
        node.plaqueNumeral.setStroke(plaqueFrame === 0 ? "#f5e1a4" : "#241911", 3);
        const volTag = county.volunteers > 0 ? ` \xB7 Vol ${county.volunteers}` : "";
        node.statText.setText(`Lit ${county.literacy}% \xB7 Vote ${county.voterTurnout}% \xB7 Debt ${county.debt}%${volTag}`);
      }
      const targetCounty = snapshot.counties.find((c) => c.id === snapshot.selectedCountyId);
      if (targetCounty) {
        const tx = targetCounty.mapX * MAP_W - 18;
        const ty = targetCounty.mapY * MAP_H + 58;
        if (import_phaser.default.Math.Distance.Between(this.officerTarget.x, this.officerTarget.y, tx, ty) > 6) {
          this.officerTarget.set(tx, ty);
          this.officerWalking = true;
        }
      }
      this.updateCameraLayout();
    }
    spawnFloatingFeedback(fb) {
      const node = this.countyNodes.get(fb.countyId);
      if (!node) return;
      const palette = {
        positive: { bg: "#264d2c", fg: "#f6f1dc" },
        legal: { bg: "#1f3a5c", fg: "#f6ebd0" },
        volunteer: { bg: "#6e4718", fg: "#fff4d6" },
        negative: { bg: "#8a231c", fg: "#ffece6" }
      };
      const colors = palette[fb.tone];
      const label = this.add.text(node.x, node.y - 78, fb.text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "22px",
        fontStyle: "bold",
        color: colors.fg,
        backgroundColor: colors.bg,
        padding: { x: 12, y: 6 }
      }).setOrigin(0.5, 0.5).setDepth(60);
      this.tweens.add({
        targets: label,
        y: node.y - 148,
        alpha: 0,
        duration: 1650,
        ease: "Cubic.easeOut",
        onComplete: () => label.destroy()
      });
    }
    updateCameraLayout() {
      const cam = this.cameras?.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const isPlaying = this.latestSnapshot?.screen === "playing";
      const topHudPx = isPlaying ? vh < 480 ? 52 : 70 : 0;
      const rightDrawerPx = isPlaying ? vw >= 960 ? 320 : vw >= 720 ? 270 : 0 : 0;
      const availW = Math.max(320, vw - rightDrawerPx);
      const availH = Math.max(240, vh - topHudPx);
      const zoomX = availW / MAP_W;
      const zoomY = availH / MAP_H;
      const zoom = isPlaying ? Math.min(zoomX, zoomY) * 0.99 : Math.max(zoomX, zoomY);
      cam.setZoom(zoom);
      const offsetXWorld = rightDrawerPx / 2 / zoom;
      const offsetYWorld = -topHudPx / 2 / zoom;
      cam.centerOn(MAP_W / 2 + offsetXWorld, MAP_H / 2 + offsetYWorld);
    }
    update(_time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      this.ambientTime += dt;
      const pulseAlpha = 0.55 + Math.sin(this.ambientTime * 4.2) * 0.35;
      for (const node of this.countyNodes.values()) {
        if (node.alertRing.visible) {
          node.alertRing.setAlpha(pulseAlpha);
        }
      }
      if (this.officerSprite && this.officerShadow) {
        const dx = this.officerTarget.x - this.officerSprite.x;
        const dy = this.officerTarget.y - this.officerSprite.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 4) {
          this.officerWalking = true;
          const speed = 560;
          const step = Math.min(dist, speed * dt);
          const nx = this.officerSprite.x + dx / dist * step;
          const ny = this.officerSprite.y + dy / dist * step;
          this.walkBobPhase += dt * 15;
          const bob = Math.abs(Math.sin(this.walkBobPhase)) * 8;
          this.officerSprite.setFlipX(dx < -2);
          this.officerSprite.setPosition(nx, ny - bob);
          this.officerShadow.setPosition(nx, ny + 6);
          this.dustTimer += dt;
          if (this.dustTimer >= 0.09) {
            this.dustTimer = 0;
            const mote = this.add.circle(nx, ny + 4, 5, 15259572, 0.6).setDepth(34);
            this.tweens.add({
              targets: mote,
              y: ny - 10,
              alpha: 0,
              scale: 1.8,
              duration: 420,
              onComplete: () => mote.destroy()
            });
          }
        } else {
          this.officerWalking = false;
          const idleBob = Math.sin(this.ambientTime * 2.4) * 2;
          this.officerSprite.setPosition(this.officerTarget.x, this.officerTarget.y + idleBob);
          this.officerShadow.setPosition(this.officerTarget.x, this.officerTarget.y + 6);
        }
      }
    }
  };

  // src/ui/hudController.ts
  function byId(id) {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing HUD element #${id}`);
    return el;
  }
  var HudController = class {
    sim;
    sound;
    // Overlays
    titleOverlay = byId("title-overlay");
    hudRoot = byId("hud-root");
    eventModal = byId("event-modal");
    summaryModal = byId("summary-modal");
    // Top bar elements
    elYear = byId("hud-year");
    elEra = byId("hud-era");
    elFunds = byId("hud-funds");
    elLit = byId("hud-lit");
    elVote = byId("hud-vote");
    elDebt = byId("hud-debt");
    elEnf = byId("hud-enf");
    elBtnNextYear = byId("btn-next-year");
    elBtnMute = byId("btn-mute");
    elAlertBanner = byId("hud-alert-banner");
    // County ledger elements
    elCountyTabs = byId("county-tabs");
    elCountyName = byId("county-name");
    elCountyRegion = byId("county-region");
    elCountyDesc = byId("county-desc");
    elPlaqueStatus = byId("county-plaque-status");
    elBarLit = byId("bar-lit");
    elValLit = byId("val-lit");
    elBarVote = byId("bar-vote");
    elValVote = byId("val-vote");
    elBarDebt = byId("bar-debt");
    elValDebt = byId("val-debt");
    elBarEnf = byId("bar-enf");
    elValEnf = byId("val-enf");
    elVolCount = byId("val-vol");
    // Ordinance / action buttons
    elOrdinanceBox = byId("ordinance-box");
    elOrdinanceTitle = byId("ordinance-title");
    elOrdinanceDesc = byId("ordinance-desc");
    elBtnInjunction = byId("btn-injunction");
    elBtnSchool = byId("btn-fund-school");
    elBtnLegal = byId("btn-fund-legal");
    elBtnLand = byId("btn-fund-land");
    elBtnVolunteer = byId("btn-volunteer");
    // Event modal elements
    elEventYear = byId("event-year");
    elEventBadge = byId("event-badge");
    elEventTitle = byId("event-title");
    elEventSummary = byId("event-summary");
    elEventEffect = byId("event-effect");
    elBtnDismissEvent = byId("btn-dismiss-event");
    // Summary modal elements
    elSummaryGrade = byId("summary-grade");
    elSummaryDesc = byId("summary-desc");
    elSummaryScore = byId("summary-score");
    elSummaryLit = byId("summary-lit");
    elSummaryVote = byId("summary-vote");
    elSummaryDebt = byId("summary-debt");
    elSummaryInj = byId("summary-inj");
    elSummaryVol = byId("summary-vol");
    latestSnapshot = null;
    constructor(sim, sound) {
      this.sim = sim;
      this.sound = sound;
      this.bindEvents();
      bus.on("state:changed", (snap) => this.render(snap));
    }
    bindEvents() {
      const startBtn = byId("btn-start");
      startBtn.addEventListener("click", () => {
        bus.emit("audio:unlock");
        this.sim.startNewGame();
      });
      const restartBtn = byId("btn-restart");
      restartBtn.addEventListener("click", () => {
        bus.emit("audio:unlock");
        this.sim.startNewGame();
      });
      this.elBtnDismissEvent.addEventListener("click", () => {
        bus.emit("audio:unlock");
        this.sim.dismissEvent();
      });
      this.elBtnNextYear.addEventListener("click", () => {
        bus.emit("audio:unlock");
        this.sim.advanceYear();
      });
      this.elBtnMute.addEventListener("click", () => {
        const muted = this.sound.toggleMute();
        this.sim.setMuted(muted);
      });
      const bindFund = (btn, pillar) => {
        btn.addEventListener("click", () => {
          bus.emit("audio:unlock");
          if (!this.latestSnapshot) return;
          this.sim.fundPillar(this.latestSnapshot.selectedCountyId, pillar);
        });
      };
      bindFund(this.elBtnSchool, "school");
      bindFund(this.elBtnLegal, "legal");
      bindFund(this.elBtnLand, "land");
      this.elBtnInjunction.addEventListener("click", () => {
        bus.emit("audio:unlock");
        if (!this.latestSnapshot) return;
        this.sim.fileInjunction(this.latestSnapshot.selectedCountyId);
      });
      this.elBtnVolunteer.addEventListener("click", () => {
        bus.emit("audio:unlock");
        if (!this.latestSnapshot) return;
        this.sim.mobilizeVolunteers(this.latestSnapshot.selectedCountyId);
      });
      window.addEventListener("keydown", (e) => {
        const snap = this.latestSnapshot;
        if (!snap) return;
        if (snap.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          bus.emit("audio:unlock");
          this.sim.startNewGame();
          return;
        }
        if (snap.screen === "playing" && snap.activeEvent && (e.key === "Enter" || e.key === " " || e.key === "Escape")) {
          e.preventDefault();
          this.sim.dismissEvent();
          return;
        }
        if (snap.screen === "playing" && !snap.activeEvent) {
          const idx = Number(e.key) - 1;
          if (idx >= 0 && idx < snap.counties.length) {
            this.sim.selectCounty(snap.counties[idx].id);
            return;
          }
          const curIdx = snap.counties.findIndex((c) => c.id === snap.selectedCountyId);
          if (curIdx >= 0) {
            const k = e.key.toLowerCase();
            if (k === "arrowright" || k === "d") {
              this.sim.selectCounty(snap.counties[(curIdx + 1) % snap.counties.length].id);
            } else if (k === "arrowleft" || k === "a") {
              this.sim.selectCounty(snap.counties[(curIdx + snap.counties.length - 1) % snap.counties.length].id);
            } else if (k === "arrowdown" || k === "s" || k === "arrowup" || k === "w") {
              this.sim.selectCounty(snap.counties[(curIdx + 2) % snap.counties.length].id);
            }
          }
        }
      });
    }
    render(snap) {
      this.latestSnapshot = snap;
      this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
      this.hudRoot.classList.toggle("hidden", snap.screen !== "playing");
      this.summaryModal.classList.toggle("hidden", snap.screen !== "gameover");
      const showEvent = snap.screen === "playing" && snap.activeEvent !== null;
      this.eventModal.classList.toggle("hidden", !showEvent);
      this.elYear.textContent = `${snap.year}`;
      this.elEra.textContent = `${snap.amendmentLabel} Amend. \xB7 ${snap.eraLabel}`;
      this.elFunds.textContent = `$${snap.funds}`;
      this.elLit.textContent = `${snap.avgLiteracy}%`;
      this.elVote.textContent = `${snap.avgVoterTurnout}%`;
      this.elDebt.textContent = `${snap.avgDebt}%`;
      this.elEnf.textContent = `${snap.avgEnforcement}%`;
      this.elBtnNextYear.textContent = snap.year >= snap.endYear ? "Conclude 1877 \u2192" : `Advance to ${snap.year + 1} \u2192`;
      this.elBtnMute.textContent = snap.muted ? "Audio: Off" : "Audio: On";
      this.elBtnMute.setAttribute("aria-pressed", String(snap.muted));
      if (snap.panicActive) {
        this.elAlertBanner.textContent = "PANIC OF 1873: Regional bank crash tightening credit & spiking sharecropping debt!";
        this.elAlertBanner.className = "alert-banner panic";
      } else if (snap.withdrawalActive) {
        this.elAlertBanner.textContent = "FEDERAL WITHDRAWAL: Funding & enforcement waning \u2014 protect gains with injunctions & volunteers!";
        this.elAlertBanner.className = "alert-banner withdrawal";
      } else {
        this.elAlertBanner.className = "alert-banner hidden";
      }
      this.renderCountyTabs(snap);
      const county = snap.counties.find((c) => c.id === snap.selectedCountyId) ?? snap.counties[0];
      if (county) {
        this.elCountyName.textContent = county.name;
        this.elCountyRegion.textContent = county.regionTag;
        this.elCountyDesc.textContent = county.description;
        const plaqueCond = getPlaqueCondition(county.enforcement);
        const plaqueLabels = [
          `${snap.amendmentLabel} Plaque: Gleaming Brass`,
          `${snap.amendmentLabel} Plaque: Tarnished`,
          `${snap.amendmentLabel} Plaque: Cracked (Rollback!)`
        ];
        const plaqueClasses = ["plaque-pill gleaming", "plaque-pill tarnished", "plaque-pill cracked"];
        this.elPlaqueStatus.textContent = plaqueLabels[plaqueCond];
        this.elPlaqueStatus.className = plaqueClasses[plaqueCond];
        this.elBarLit.style.width = `${county.literacy}%`;
        this.elValLit.textContent = `${county.literacy}%`;
        this.elBarVote.style.width = `${county.voterTurnout}%`;
        this.elValVote.textContent = `${county.voterTurnout}%`;
        this.elBarDebt.style.width = `${county.debt}%`;
        this.elValDebt.textContent = `${county.debt}%`;
        this.elBarEnf.style.width = `${county.enforcement}%`;
        this.elValEnf.textContent = `${county.enforcement}%`;
        this.elVolCount.textContent = `Tier ${county.volunteers} / 4`;
        if (county.activeOrdinance) {
          this.elOrdinanceBox.classList.remove("hidden");
          this.elOrdinanceTitle.textContent = `Black Code: ${county.activeOrdinance.title}`;
          this.elOrdinanceDesc.textContent = county.activeOrdinance.description;
          this.elBtnInjunction.disabled = snap.funds < COSTS.injunction;
          this.elBtnInjunction.textContent = `File Federal Injunction ($${COSTS.injunction})`;
        } else {
          this.elOrdinanceBox.classList.add("hidden");
        }
        this.elBtnSchool.disabled = snap.funds < COSTS.school || county.grantsThisYear.school >= 2;
        this.elBtnSchool.querySelector(".btn-sub").textContent = county.grantsThisYear.school >= 2 ? "Max funded this year" : `+${9 + county.volunteers * 2}% Literacy \xB7 $${COSTS.school}`;
        this.elBtnLegal.disabled = snap.funds < COSTS.legal || county.grantsThisYear.legal >= 2;
        this.elBtnLegal.querySelector(".btn-sub").textContent = county.grantsThisYear.legal >= 2 ? "Max funded this year" : `+${snap.year >= 1868 ? 16 : 14} Enf \xB7 +${snap.year >= 1870 ? 9 : 6}% Ballot \xB7 $${COSTS.legal}`;
        this.elBtnLand.disabled = snap.funds < COSTS.land || county.grantsThisYear.land >= 2;
        this.elBtnLand.querySelector(".btn-sub").textContent = county.grantsThisYear.land >= 2 ? "Max funded this year" : `-${snap.panicActive ? 11 : 13}% Debt \xB7 Panic Shield \xB7 $${COSTS.land}`;
        const volDone = county.volunteers >= 4 || county.volunteersMobilizedThisYear;
        this.elBtnVolunteer.disabled = volDone || snap.funds < COSTS.volunteers;
        this.elBtnVolunteer.querySelector(".btn-sub").textContent = county.volunteers >= 4 ? "Full volunteer network" : county.volunteersMobilizedThisYear ? "Mobilized this year" : `Sustains schools & cuts decay \xB7 $${COSTS.volunteers}`;
      }
      if (snap.activeEvent) {
        this.elEventYear.textContent = `DISPATCH \xB7 ${snap.activeEvent.year}`;
        this.elEventBadge.textContent = snap.activeEvent.amendmentBadge;
        this.elEventTitle.textContent = snap.activeEvent.title;
        this.elEventSummary.textContent = snap.activeEvent.summary;
        this.elEventEffect.textContent = snap.activeEvent.effectText;
      }
      if (snap.screen === "gameover") {
        this.elSummaryGrade.textContent = snap.legacyGrade;
        this.elSummaryDesc.textContent = snap.legacySummary;
        this.elSummaryScore.textContent = `${snap.score}`;
        this.elSummaryLit.textContent = `${snap.avgLiteracy}%`;
        this.elSummaryVote.textContent = `${snap.avgVoterTurnout}%`;
        this.elSummaryDebt.textContent = `${snap.avgDebt}%`;
        this.elSummaryInj.textContent = `${snap.injunctionsWon}`;
        this.elSummaryVol.textContent = `${snap.totalVolunteers} / 16`;
      }
    }
    renderCountyTabs(snap) {
      this.elCountyTabs.innerHTML = "";
      for (const c of snap.counties) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "county-tab";
        if (c.id === snap.selectedCountyId) btn.classList.add("active");
        if (c.activeOrdinance || c.panicAffected) btn.classList.add("has-alert");
        const shortName = c.name.replace(" County", "").replace(" Parish", "");
        btn.textContent = c.activeOrdinance ? `! ${shortName}` : shortName;
        btn.addEventListener("click", () => {
          bus.emit("audio:unlock");
          this.sim.selectCounty(c.id);
        });
        this.elCountyTabs.appendChild(btn);
      }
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
    const simulation = new GameSimulation();
    const sound = new SoundManager();
    const hud = new HudController(simulation, sound);
    const mapScene = new MapScene();
    mapScene.configure(
      () => simulation.getSnapshot(),
      (id) => simulation.selectCounty(id)
    );
    const container = document.getElementById("game-container") ?? document.body;
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: container,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#d8c39e",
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
    game.canvas?.addEventListener("webglcontextlost", (ev) => {
      ev.preventDefault();
    });
    hud.render(simulation.getSnapshot());
    window.game = {
      get state() {
        return simulation.getSnapshot();
      },
      sim(seconds) {
        simulation.stepClock(seconds);
        const ms = Math.max(0, Math.round(seconds * 1e3));
        const steps = Math.max(1, Math.round(ms / 16));
        for (let i = 0; i < steps; i += 1) {
          if (game.isBooted && !game.isPaused) {
            mapScene.update(i * 16, 16);
          }
        }
      },
      pause() {
        game.pause();
      },
      resume() {
        game.resume();
      },
      start() {
        simulation.startNewGame();
      },
      selectCounty(id) {
        simulation.selectCounty(id);
      },
      fund(pillar) {
        return simulation.fundPillar(simulation.getSnapshot().selectedCountyId, pillar);
      },
      fileInjunction() {
        return simulation.fileInjunction(simulation.getSnapshot().selectedCountyId);
      },
      mobilizeVolunteers() {
        return simulation.mobilizeVolunteers(simulation.getSnapshot().selectedCountyId);
      },
      advanceYear() {
        simulation.advanceYear();
      },
      dismissEvent() {
        simulation.dismissEvent();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXV5VFBJcC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZXZlbnRzLnRzIiwgIi4uL3NyYy9hdWRpby9zb3VuZE1hbmFnZXIudHMiLCAiLi4vc3JjL3NjZW5lcy9NYXBTY2VuZS50cyIsICIuLi9zcmMvc2ltL2RhdGEudHMiLCAiLi4vc3JjL3NpbS9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS9odWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBTb3VuZE1hbmFnZXIgfSBmcm9tICcuL2F1ZGlvL3NvdW5kTWFuYWdlcic7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IEdhbWVTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW0vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9odWRDb250cm9sbGVyJztcbmltcG9ydCB0eXBlIHsgQ291bnR5SWQsIFBpbGxhclR5cGUgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGV2ZW4gaWYgZm9udCByZWFkaW5lc3MgcmVqZWN0c1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbXVsYXRpb24gPSBuZXcgR2FtZVNpbXVsYXRpb24oKTtcbiAgY29uc3Qgc291bmQgPSBuZXcgU291bmRNYW5hZ2VyKCk7XG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHNpbXVsYXRpb24sIHNvdW5kKTtcbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcblxuICBtYXBTY2VuZS5jb25maWd1cmUoXG4gICAgKCkgPT4gc2ltdWxhdGlvbi5nZXRTbmFwc2hvdCgpLFxuICAgIChpZDogQ291bnR5SWQpID0+IHNpbXVsYXRpb24uc2VsZWN0Q291bnR5KGlkKVxuICApO1xuXG4gIGNvbnN0IGNvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLWNvbnRhaW5lcicpID8/IGRvY3VtZW50LmJvZHk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyNkOGMzOWUnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIFdlYkdMIGNvbnRleHQgbG9zcyBzYWZlZ3VhcmRcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZXYpID0+IHtcbiAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBSZW5kZXIgaW5pdGlhbCB0aXRsZSBzdGF0ZVxuICBodWQucmVuZGVyKHNpbXVsYXRpb24uZ2V0U25hcHNob3QoKSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgZGVidWcvcGxheXRlc3QgaGFuZGxlXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW11bGF0aW9uLmdldFNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBzaW11bGF0aW9uLnN0ZXBDbG9jayhzZWNvbmRzKTtcbiAgICAgIGNvbnN0IG1zID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChzZWNvbmRzICogMTAwMCkpO1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKG1zIC8gMTYpKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkgKz0gMSkge1xuICAgICAgICBpZiAoZ2FtZS5pc0Jvb3RlZCAmJiAhZ2FtZS5pc1BhdXNlZCkge1xuICAgICAgICAgIG1hcFNjZW5lLnVwZGF0ZShpICogMTYsIDE2KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBnYW1lLnBhdXNlKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBnYW1lLnJlc3VtZSgpO1xuICAgIH0sXG4gICAgc3RhcnQoKSB7XG4gICAgICBzaW11bGF0aW9uLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0sXG4gICAgc2VsZWN0Q291bnR5KGlkOiBDb3VudHlJZCkge1xuICAgICAgc2ltdWxhdGlvbi5zZWxlY3RDb3VudHkoaWQpO1xuICAgIH0sXG4gICAgZnVuZChwaWxsYXI6IFBpbGxhclR5cGUpIHtcbiAgICAgIHJldHVybiBzaW11bGF0aW9uLmZ1bmRQaWxsYXIoc2ltdWxhdGlvbi5nZXRTbmFwc2hvdCgpLnNlbGVjdGVkQ291bnR5SWQsIHBpbGxhcik7XG4gICAgfSxcbiAgICBmaWxlSW5qdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiBzaW11bGF0aW9uLmZpbGVJbmp1bmN0aW9uKHNpbXVsYXRpb24uZ2V0U25hcHNob3QoKS5zZWxlY3RlZENvdW50eUlkKTtcbiAgICB9LFxuICAgIG1vYmlsaXplVm9sdW50ZWVycygpIHtcbiAgICAgIHJldHVybiBzaW11bGF0aW9uLm1vYmlsaXplVm9sdW50ZWVycyhzaW11bGF0aW9uLmdldFNuYXBzaG90KCkuc2VsZWN0ZWRDb3VudHlJZCk7XG4gICAgfSxcbiAgICBhZHZhbmNlWWVhcigpIHtcbiAgICAgIHNpbXVsYXRpb24uYWR2YW5jZVllYXIoKTtcbiAgICB9LFxuICAgIGRpc21pc3NFdmVudCgpIHtcbiAgICAgIHNpbXVsYXRpb24uZGlzbWlzc0V2ZW50KCk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB0eXBlIHsgQ291bnR5SWQsIEZsb2F0aW5nRmVlZGJhY2ssIEdhbWVTbmFwc2hvdCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVFdmVudHMge1xuICAnc3RhdGU6Y2hhbmdlZCc6IChzbmFwc2hvdDogR2FtZVNuYXBzaG90KSA9PiB2b2lkO1xuICAnY291bnR5OnNlbGVjdGVkJzogKGNvdW50eUlkOiBDb3VudHlJZCkgPT4gdm9pZDtcbiAgJ2ZlZWRiYWNrOnNwYXduJzogKGZlZWRiYWNrOiBGbG9hdGluZ0ZlZWRiYWNrKSA9PiB2b2lkO1xuICAnc2Z4OnBsYXknOiAoa2V5OiAnc2VsZWN0JyB8ICdmdW5kJyB8ICdpbmp1bmN0aW9uJyB8ICd2b2x1bnRlZXInIHwgJ3R1cm4nIHwgJ2FsZXJ0JykgPT4gdm9pZDtcbiAgJ2F1ZGlvOnVubG9jayc6ICgpID0+IHZvaWQ7XG4gICdnYW1lOnN0YXJ0ZWQnOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY29uc3QgYnVzID0gbmV3IEV2ZW50RW1pdHRlcjxHYW1lRXZlbnRzPigpO1xuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuaW1wb3J0IHsgYnVzIH0gZnJvbSAnLi4vZXZlbnRzJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kTWFuYWdlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsb2FkaW5nUHJvbWlzZTogUHJvbWlzZTx2b2lkPiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdzY2hvb2xob3VzZV9iYWxsb3RfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1MCxcbiAgICB9KTtcblxuICAgIGJ1cy5vbignYXVkaW86dW5sb2NrJywgKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgfSk7XG5cbiAgICBidXMub24oJ3NmeDpwbGF5JywgKGtleSkgPT4ge1xuICAgICAgdGhpcy5wbGF5U2Z4KGtleSk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICBpZiAodGhpcy5sb2FkaW5nUHJvbWlzZSkgcmV0dXJuIHRoaXMubG9hZGluZ1Byb21pc2U7XG5cbiAgICB0aGlzLmxvYWRpbmdQcm9taXNlID0gdGhpcy5hdWRpb1xuICAgICAgLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3JlY29uc3RydWN0aW9uLm1wMycsXG4gICAgICAgIHNlbGVjdDogJ2Fzc2V0cy9hdWRpby9zZnhfc2VsZWN0LndhdicsXG4gICAgICAgIGZ1bmQ6ICdhc3NldHMvYXVkaW8vc2Z4X2Z1bmQud2F2JyxcbiAgICAgICAgaW5qdW5jdGlvbjogJ2Fzc2V0cy9hdWRpby9zZnhfaW5qdW5jdGlvbi53YXYnLFxuICAgICAgICB2b2x1bnRlZXI6ICdhc3NldHMvYXVkaW8vc2Z4X3ZvbHVudGVlci53YXYnLFxuICAgICAgICB0dXJuOiAnYXNzZXRzL2F1ZGlvL3NmeF90dXJuLndhdicsXG4gICAgICAgIGFsZXJ0OiAnYXNzZXRzL2F1ZGlvL3NmeF9hbGVydC53YXYnLFxuICAgICAgfSlcbiAgICAgIC50aGVuKCgpID0+IHtcbiAgICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgfSlcbiAgICAgIC5jYXRjaCgoKSA9PiB7XG4gICAgICAgIC8vIElnbm9yZSBhdWRpbyBsb2FkIGVycm9ycyBpbiBoZWFkbGVzcyBlbnZpcm9ubWVudHNcbiAgICAgIH0pO1xuXG4gICAgcmV0dXJuIHRoaXMubG9hZGluZ1Byb21pc2U7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgdW5sb2NrQW5kU3RhcnRCZ20oKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICBhd2FpdCB0aGlzLnByZWxvYWQoKTtcbiAgICAgIGlmICghdGhpcy5iZ21TdGFydGVkICYmICF0aGlzLmF1ZGlvLmlzTXV0ZWQoKSkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNhZmUgZmFsbGJhY2sgd2hlbiBhdXRvcGxheSBpcyBibG9ja2VkXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiAnc2VsZWN0JyB8ICdmdW5kJyB8ICdpbmp1bmN0aW9uJyB8ICd2b2x1bnRlZXInIHwgJ3R1cm4nIHwgJ2FsZXJ0Jyk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQgfHwgdGhpcy5hdWRpby5pc011dGVkKCkpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyB2b2x1bWU6IDAuNjUsIGppdHRlcjogMC4wNCB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBpZiBjb250ZXh0IGlzIG5vdCB5ZXQgdW5sb2NrZWRcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIGlmICghbXV0ZWQgJiYgIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdm9pZCB0aGlzLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgfVxuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8uZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgYnVzIH0gZnJvbSAnLi4vZXZlbnRzJztcbmltcG9ydCB7IGdldFBsYXF1ZUNvbmRpdGlvbiB9IGZyb20gJy4uL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgQ291bnR5SWQsIENvdW50eVN0YXRlLCBGbG9hdGluZ0ZlZWRiYWNrLCBHYW1lU25hcHNob3QgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IE1BUF9XID0gMjA0ODtcbmNvbnN0IE1BUF9IID0gMTAyNDtcblxuaW50ZXJmYWNlIENvdW50eU5vZGVWaXN1YWwge1xuICBpZDogQ291bnR5SWQ7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHNlbGVjdFJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgYWxlcnRSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHNjaG9vbFNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBjb3VydFNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBmYXJtU3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHBsYXF1ZVNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcGxhcXVlTnVtZXJhbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIG5hbWVwbGF0ZUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIG5hbWVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3RhdFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBhbGVydEJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBhbGVydEJhZGdlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgbWFwSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY291bnR5Tm9kZXMgPSBuZXcgTWFwPENvdW50eUlkLCBDb3VudHlOb2RlVmlzdWFsPigpO1xuICBwcml2YXRlIG9mZmljZXJTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgb2ZmaWNlclNoYWRvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlO1xuICBwcml2YXRlIG9mZmljZXJUYXJnZXQgPSBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMigzNTgsIDIzNik7XG4gIHByaXZhdGUgb2ZmaWNlcldhbGtpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSB3YWxrQm9iUGhhc2UgPSAwO1xuICBwcml2YXRlIGxhdGVzdFNuYXBzaG90OiBHYW1lU25hcHNob3QgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBvbkNvdW50eUNsaWNrZWQ6ICgoaWQ6IENvdW50eUlkKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGdldEluaXRpYWxTbmFwc2hvdDogKCgpID0+IEdhbWVTbmFwc2hvdCkgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBkdXN0VGltZXIgPSAwO1xuICBwcml2YXRlIGFtYmllbnRUaW1lID0gMDtcblxuICBwcml2YXRlIGJvdW5kT25SZXNpemU/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG4gIHByaXZhdGUgYm91bmRPblN0YXRlPzogKHNuYXBzaG90OiBHYW1lU25hcHNob3QpID0+IHZvaWQ7XG4gIHByaXZhdGUgYm91bmRPbkZlZWRiYWNrPzogKGZiOiBGbG9hdGluZ0ZlZWRiYWNrKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGNvbmZpZ3VyZShcbiAgICBnZXRTbmFwc2hvdDogKCkgPT4gR2FtZVNuYXBzaG90LFxuICAgIG9uU2VsZWN0OiAoaWQ6IENvdW50eUlkKSA9PiB2b2lkXG4gICk6IHZvaWQge1xuICAgIHRoaXMuZ2V0SW5pdGlhbFNuYXBzaG90ID0gZ2V0U25hcHNob3Q7XG4gICAgdGhpcy5vbkNvdW50eUNsaWNrZWQgPSBvblNlbGVjdDtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY291bnR5X21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvY291bnR5X21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NjaG9vbGhvdXNlJywgJ2Fzc2V0cy9zcHJpdGVzL3NjaG9vbGhvdXNlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY291cnRob3VzZScsICdhc3NldHMvc3ByaXRlcy9jb3VydGhvdXNlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZmFybXN0ZWFkJywgJ2Fzc2V0cy9zcHJpdGVzL2Zhcm1zdGVhZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ29mZmljZXInLCAnYXNzZXRzL3Nwcml0ZXMvb2ZmaWNlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ3BsYXF1ZV9zdGF0ZXMnLCAnYXNzZXRzL3Nwcml0ZXMvcGxhcXVlX3N0YXRlc180eDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5jb3VudHlOb2Rlcy5jbGVhcigpO1xuICAgIHRoaXMub2ZmaWNlcldhbGtpbmcgPSBmYWxzZTtcbiAgICB0aGlzLndhbGtCb2JQaGFzZSA9IDA7XG4gICAgdGhpcy5kdXN0VGltZXIgPSAwO1xuICAgIHRoaXMuYW1iaWVudFRpbWUgPSAwO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcignI2Q4YzM5ZScpO1xuXG4gICAgdGhpcy5tYXBJbWFnZSA9IHRoaXMuYWRkLmltYWdlKE1BUF9XIC8gMiwgTUFQX0ggLyAyLCAnY291bnR5X21hcCcpLnNldERlcHRoKDApO1xuXG4gICAgLy8gQnVpbGQgY291bnR5IHZpc3VhbCBjbHVzdGVyc1xuICAgIGNvbnN0IHNuYXBzaG90ID0gdGhpcy5nZXRJbml0aWFsU25hcHNob3QgPyB0aGlzLmdldEluaXRpYWxTbmFwc2hvdCgpIDogbnVsbDtcbiAgICBpZiAoc25hcHNob3QpIHtcbiAgICAgIHRoaXMubGF0ZXN0U25hcHNob3QgPSBzbmFwc2hvdDtcbiAgICAgIGZvciAoY29uc3QgY291bnR5IG9mIHNuYXBzaG90LmNvdW50aWVzKSB7XG4gICAgICAgIHRoaXMuY3JlYXRlQ291bnR5Tm9kZShjb3VudHkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE9mZmljZXIgc2hhZG93ICYgc3ByaXRlXG4gICAgY29uc3Qgc3RhcnRDb3VudHkgPSBzbmFwc2hvdD8uY291bnRpZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gc25hcHNob3Quc2VsZWN0ZWRDb3VudHlJZCkgPz8gc25hcHNob3Q/LmNvdW50aWVzWzBdO1xuICAgIGNvbnN0IHN0YXJ0WCA9IHN0YXJ0Q291bnR5ID8gc3RhcnRDb3VudHkubWFwWCAqIE1BUF9XIDogTUFQX1cgKiAwLjE4O1xuICAgIGNvbnN0IHN0YXJ0WSA9IHN0YXJ0Q291bnR5ID8gc3RhcnRDb3VudHkubWFwWSAqIE1BUF9IICsgNTUgOiBNQVBfSCAqIDAuMjg7XG4gICAgdGhpcy5vZmZpY2VyVGFyZ2V0LnNldChzdGFydFgsIHN0YXJ0WSk7XG5cbiAgICB0aGlzLm9mZmljZXJTaGFkb3cgPSB0aGlzLmFkZC5lbGxpcHNlKHN0YXJ0WCwgc3RhcnRZICsgNiwgNDYsIDE4LCAweDJiMWQxMiwgMC4zNSkuc2V0RGVwdGgoMzUpO1xuICAgIHRoaXMub2ZmaWNlclNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2Uoc3RhcnRYLCBzdGFydFksICdvZmZpY2VyJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjkyKVxuICAgICAgLnNldFNjYWxlKDAuNDYpXG4gICAgICAuc2V0RGVwdGgoMzYpO1xuXG4gICAgLy8gQXBwbHkgaW5pdGlhbCBzdGF0ZVxuICAgIGlmIChzbmFwc2hvdCkge1xuICAgICAgdGhpcy5zeW5jU25hcHNob3Qoc25hcHNob3QpO1xuICAgIH1cblxuICAgIC8vIFN1YnNjcmliZSB0byBldmVudHNcbiAgICB0aGlzLmJvdW5kT25TdGF0ZSA9IChzbmFwOiBHYW1lU25hcHNob3QpID0+IHtcbiAgICAgIHRoaXMuc3luY1NuYXBzaG90KHNuYXApO1xuICAgIH07XG4gICAgdGhpcy5ib3VuZE9uRmVlZGJhY2sgPSAoZmI6IEZsb2F0aW5nRmVlZGJhY2spID0+IHtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ0ZlZWRiYWNrKGZiKTtcbiAgICB9O1xuICAgIGJ1cy5vbignc3RhdGU6Y2hhbmdlZCcsIHRoaXMuYm91bmRPblN0YXRlKTtcbiAgICBidXMub24oJ2ZlZWRiYWNrOnNwYXduJywgdGhpcy5ib3VuZE9uRmVlZGJhY2spO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBjYW1lcmEgbGF5b3V0XG4gICAgdGhpcy5ib3VuZE9uUmVzaXplID0gKCkgPT4ge1xuICAgICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuYm91bmRPblJlc2l6ZSk7XG4gICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcblxuICAgIC8vIENsZWFuIHVwIG9uIHNodXRkb3duXG4gICAgdGhpcy5ldmVudHMub25jZShQaGFzZXIuU2NlbmVzLkV2ZW50cy5TSFVURE9XTiwgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuYm91bmRPblJlc2l6ZSkgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMuYm91bmRPblJlc2l6ZSk7XG4gICAgICBpZiAodGhpcy5ib3VuZE9uU3RhdGUpIGJ1cy5vZmYoJ3N0YXRlOmNoYW5nZWQnLCB0aGlzLmJvdW5kT25TdGF0ZSk7XG4gICAgICBpZiAodGhpcy5ib3VuZE9uRmVlZGJhY2spIGJ1cy5vZmYoJ2ZlZWRiYWNrOnNwYXduJywgdGhpcy5ib3VuZE9uRmVlZGJhY2spO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVDb3VudHlOb2RlKGNvdW50eTogQ291bnR5U3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCB4ID0gY291bnR5Lm1hcFggKiBNQVBfVztcbiAgICBjb25zdCB5ID0gY291bnR5Lm1hcFkgKiBNQVBfSDtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoeCwgeSkuc2V0RGVwdGgoMTApO1xuXG4gICAgLy8gU2VsZWN0aW9uIGhpZ2hsaWdodCByaW5nXG4gICAgY29uc3Qgc2VsZWN0UmluZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgc2VsZWN0UmluZy5saW5lU3R5bGUoNSwgMHhkNGE0MzgsIDAuOTUpO1xuICAgIHNlbGVjdFJpbmcuZmlsbFN0eWxlKDB4ZjhlNmI4LCAwLjE4KTtcbiAgICBzZWxlY3RSaW5nLmZpbGxFbGxpcHNlKDAsIDEyLCAzMTAsIDE5NSk7XG4gICAgc2VsZWN0UmluZy5zdHJva2VFbGxpcHNlKDAsIDEyLCAzMTAsIDE5NSk7XG4gICAgc2VsZWN0UmluZy5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIEFsZXJ0IHB1bHNpbmcgcmluZyBmb3IgQmxhY2sgQ29kZXMgb3IgUGFuaWNcbiAgICBjb25zdCBhbGVydFJpbmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGFsZXJ0UmluZy5saW5lU3R5bGUoNSwgMHhiODMyMjcsIDAuOSk7XG4gICAgYWxlcnRSaW5nLmZpbGxTdHlsZSgweGI4MzIyNywgMC4xNCk7XG4gICAgYWxlcnRSaW5nLmZpbGxFbGxpcHNlKDAsIDEyLCAzMzYsIDIxNCk7XG4gICAgYWxlcnRSaW5nLnN0cm9rZUVsbGlwc2UoMCwgMTIsIDMzNiwgMjE0KTtcbiAgICBhbGVydFJpbmcuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBCdWlsZGluZ3MgaW4gdGhlIGNsZWFyaW5nICh0aHJlZS1xdWFydGVyIGRpb3JhbWEgYXJyYW5nZW1lbnQpXG4gICAgY29uc3Qgc2Nob29sU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoLTc0LCAtMjIsICdzY2hvb2xob3VzZScpLnNldFNjYWxlKDAuNDYpLnNldE9yaWdpbigwLjUsIDAuNzIpO1xuICAgIGNvbnN0IGNvdXJ0U3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoNjYsIC0yOCwgJ2NvdXJ0aG91c2UnKS5zZXRTY2FsZSgwLjQ5KS5zZXRPcmlnaW4oMC41LCAwLjcyKTtcbiAgICBjb25zdCBmYXJtU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoNCwgMzQsICdmYXJtc3RlYWQnKS5zZXRTY2FsZSgwLjQ0KS5zZXRPcmlnaW4oMC41LCAwLjcpO1xuXG4gICAgLy8gTW91bnRlZCBDb25zdGl0dXRpb25hbCBBbWVuZG1lbnQgUGxhcXVlIG5lYXIgdGhlIGNvdXJ0aG91c2VcbiAgICBjb25zdCBwbGFxdWVTcHJpdGUgPSB0aGlzLmFkZC5zcHJpdGUoMTIyLCAtNjIsICdwbGFxdWVfc3RhdGVzJywgMCkuc2V0U2NhbGUoMC4yOCkuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICBjb25zdCBwbGFxdWVOdW1lcmFsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDEyMiwgLTYyLCAnMTN0aCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyMyYjFiMGUnLFxuICAgICAgICBzdHJva2U6ICcjZjVlMWE0JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgLy8gQ291bnR5IE5hbWVwbGF0ZSAmIGNvbXBhY3Qgc3RhdCBzdHJpcFxuICAgIGNvbnN0IG5hbWVwbGF0ZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBuYW1lcGxhdGVCZy5maWxsU3R5bGUoMHgyZDFmMTQsIDAuODgpO1xuICAgIG5hbWVwbGF0ZUJnLmxpbmVTdHlsZSgyLCAweGM5OWM0YSwgMC45NSk7XG4gICAgbmFtZXBsYXRlQmcuZmlsbFJvdW5kZWRSZWN0KC0xMjYsIDg0LCAyNTIsIDU4LCA4KTtcbiAgICBuYW1lcGxhdGVCZy5zdHJva2VSb3VuZGVkUmVjdCgtMTI2LCA4NCwgMjUyLCA1OCwgOCk7XG5cbiAgICBjb25zdCBuYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCA5OSwgY291bnR5Lm5hbWUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjFweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmOGVjZDQnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29uc3Qgc3RhdFRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMTI1LCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgY29sb3I6ICcjZTVkMWE4JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIC8vIEFsZXJ0IHBpbGwgYWJvdmUgY2xlYXJpbmcgd2hlbiBCbGFjayBDb2RlIG9yIFBhbmljIGhpdHNcbiAgICBjb25zdCBhbGVydEJhZGdlQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGFsZXJ0QmFkZ2VCZy5maWxsU3R5bGUoMHg4ZTI0MWMsIDAuOTUpO1xuICAgIGFsZXJ0QmFkZ2VCZy5saW5lU3R5bGUoMiwgMHhmNWQ2YTcsIDAuOSk7XG4gICAgYWxlcnRCYWRnZUJnLmZpbGxSb3VuZGVkUmVjdCgtOTYsIC0xOCwgMTkyLCAzNCwgMTcpO1xuICAgIGFsZXJ0QmFkZ2VCZy5zdHJva2VSb3VuZGVkUmVjdCgtOTYsIC0xOCwgMTkyLCAzNCwgMTcpO1xuXG4gICAgY29uc3QgYWxlcnRCYWRnZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTEsICdCTEFDSyBDT0RFIEFDVElWRScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmY2ZTUnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29uc3QgYWxlcnRCYWRnZSA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAtMTA4LCBbYWxlcnRCYWRnZUJnLCBhbGVydEJhZGdlVGV4dF0pLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgY29udGFpbmVyLmFkZChbXG4gICAgICBhbGVydFJpbmcsXG4gICAgICBzZWxlY3RSaW5nLFxuICAgICAgc2Nob29sU3ByaXRlLFxuICAgICAgY291cnRTcHJpdGUsXG4gICAgICBmYXJtU3ByaXRlLFxuICAgICAgcGxhcXVlU3ByaXRlLFxuICAgICAgcGxhcXVlTnVtZXJhbCxcbiAgICAgIG5hbWVwbGF0ZUJnLFxuICAgICAgbmFtZVRleHQsXG4gICAgICBzdGF0VGV4dCxcbiAgICAgIGFsZXJ0QmFkZ2UsXG4gICAgXSk7XG5cbiAgICAvLyBGb3JnaXZpbmcgaW50ZXJhY3RpdmUgaGl0IGFyZWEgb3ZlciB0aGUgZW50aXJlIGNvdW50eSBjbGVhcmluZ1xuICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgLnpvbmUoMCwgMTAsIDMyMCwgMjUwKVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBjb250YWluZXIuYWRkKGhpdFpvbmUpO1xuXG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBidXMuZW1pdCgnYXVkaW86dW5sb2NrJyk7XG4gICAgICBpZiAodGhpcy5sYXRlc3RTbmFwc2hvdD8uc2NyZWVuID09PSAncGxheWluZycgJiYgdGhpcy5vbkNvdW50eUNsaWNrZWQpIHtcbiAgICAgICAgdGhpcy5vbkNvdW50eUNsaWNrZWQoY291bnR5LmlkKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMubGF0ZXN0U25hcHNob3Q/LnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIGNvbnRhaW5lci5zZXRTY2FsZSgxLjAzKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICBjb250YWluZXIuc2V0U2NhbGUoMS4wKTtcbiAgICB9KTtcblxuICAgIHRoaXMuY291bnR5Tm9kZXMuc2V0KGNvdW50eS5pZCwge1xuICAgICAgaWQ6IGNvdW50eS5pZCxcbiAgICAgIHgsXG4gICAgICB5LFxuICAgICAgY29udGFpbmVyLFxuICAgICAgc2VsZWN0UmluZyxcbiAgICAgIGFsZXJ0UmluZyxcbiAgICAgIHNjaG9vbFNwcml0ZSxcbiAgICAgIGNvdXJ0U3ByaXRlLFxuICAgICAgZmFybVNwcml0ZSxcbiAgICAgIHBsYXF1ZVNwcml0ZSxcbiAgICAgIHBsYXF1ZU51bWVyYWwsXG4gICAgICBuYW1lcGxhdGVCZyxcbiAgICAgIG5hbWVUZXh0LFxuICAgICAgc3RhdFRleHQsXG4gICAgICBhbGVydEJhZGdlLFxuICAgICAgYWxlcnRCYWRnZVRleHQsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNTbmFwc2hvdChzbmFwc2hvdDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5sYXRlc3RTbmFwc2hvdCA9IHNuYXBzaG90O1xuXG4gICAgZm9yIChjb25zdCBjb3VudHkgb2Ygc25hcHNob3QuY291bnRpZXMpIHtcbiAgICAgIGNvbnN0IG5vZGUgPSB0aGlzLmNvdW50eU5vZGVzLmdldChjb3VudHkuaWQpO1xuICAgICAgaWYgKCFub2RlKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHNuYXBzaG90LnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHNuYXBzaG90LnNlbGVjdGVkQ291bnR5SWQgPT09IGNvdW50eS5pZDtcbiAgICAgIG5vZGUuc2VsZWN0UmluZy5zZXRWaXNpYmxlKGlzU2VsZWN0ZWQpO1xuXG4gICAgICBjb25zdCBoYXNBbGVydCA9IGNvdW50eS5hY3RpdmVPcmRpbmFuY2UgIT09IG51bGwgfHwgY291bnR5LnBhbmljQWZmZWN0ZWQ7XG4gICAgICBub2RlLmFsZXJ0UmluZy5zZXRWaXNpYmxlKGhhc0FsZXJ0ICYmIHNuYXBzaG90LnNjcmVlbiA9PT0gJ3BsYXlpbmcnKTtcbiAgICAgIG5vZGUuYWxlcnRCYWRnZS5zZXRWaXNpYmxlKGhhc0FsZXJ0ICYmIHNuYXBzaG90LnNjcmVlbiA9PT0gJ3BsYXlpbmcnKTtcbiAgICAgIGlmIChjb3VudHkuYWN0aXZlT3JkaW5hbmNlKSB7XG4gICAgICAgIG5vZGUuYWxlcnRCYWRnZVRleHQuc2V0VGV4dCgnQkxBQ0sgQ09ERSBcdTAwQjcgRklMRSBJTkpVTkNUSU9OJyk7XG4gICAgICB9IGVsc2UgaWYgKGNvdW50eS5wYW5pY0FmZmVjdGVkKSB7XG4gICAgICAgIG5vZGUuYWxlcnRCYWRnZVRleHQuc2V0VGV4dCgnQkFOSyBQQU5JQyBcdTAwQjcgREVCVCBTUElLRScpO1xuICAgICAgfVxuXG4gICAgICAvLyBTY2FsZSBidWlsZGluZ3Mgc3VidGx5IHdpdGggaW52ZXN0bWVudCB0aWVyXG4gICAgICBub2RlLnNjaG9vbFNwcml0ZS5zZXRTY2FsZSgwLjQ0ICsgKGNvdW50eS5zY2hvb2xMZXZlbCAtIDEpICogMC4wMyk7XG4gICAgICBub2RlLmNvdXJ0U3ByaXRlLnNldFNjYWxlKDAuNDcgKyAoY291bnR5LmNvdXJ0TGV2ZWwgLSAxKSAqIDAuMDMpO1xuICAgICAgbm9kZS5mYXJtU3ByaXRlLnNldFNjYWxlKDAuNDIgKyAoY291bnR5LmNyZWRpdExldmVsIC0gMSkgKiAwLjAzKTtcblxuICAgICAgLy8gQ29uc3RpdHV0aW9uYWwgQW1lbmRtZW50IFBsYXF1ZSBzdGF0ZSAoMCA9IGdsZWFtaW5nLCAxID0gdGFybmlzaGVkLCAyID0gY3JhY2tlZClcbiAgICAgIGNvbnN0IHBsYXF1ZUZyYW1lID0gZ2V0UGxhcXVlQ29uZGl0aW9uKGNvdW50eS5lbmZvcmNlbWVudCk7XG4gICAgICBub2RlLnBsYXF1ZVNwcml0ZS5zZXRGcmFtZShwbGFxdWVGcmFtZSk7XG4gICAgICBub2RlLnBsYXF1ZU51bWVyYWwuc2V0VGV4dChzbmFwc2hvdC5hbWVuZG1lbnRMYWJlbCk7XG4gICAgICBub2RlLnBsYXF1ZU51bWVyYWwuc2V0Q29sb3IocGxhcXVlRnJhbWUgPT09IDAgPyAnIzJiMWIwZScgOiBwbGFxdWVGcmFtZSA9PT0gMSA/ICcjZTJkN2JlJyA6ICcjZDJiOGEzJyk7XG4gICAgICBub2RlLnBsYXF1ZU51bWVyYWwuc2V0U3Ryb2tlKHBsYXF1ZUZyYW1lID09PSAwID8gJyNmNWUxYTQnIDogJyMyNDE5MTEnLCAzKTtcblxuICAgICAgLy8gQ29tcGFjdCByZWFkYWJsZSBzdGF0IGxpbmVcbiAgICAgIGNvbnN0IHZvbFRhZyA9IGNvdW50eS52b2x1bnRlZXJzID4gMCA/IGAgXHUwMEI3IFZvbCAke2NvdW50eS52b2x1bnRlZXJzfWAgOiAnJztcbiAgICAgIG5vZGUuc3RhdFRleHQuc2V0VGV4dChgTGl0ICR7Y291bnR5LmxpdGVyYWN5fSUgXHUwMEI3IFZvdGUgJHtjb3VudHkudm90ZXJUdXJub3V0fSUgXHUwMEI3IERlYnQgJHtjb3VudHkuZGVidH0lJHt2b2xUYWd9YCk7XG4gICAgfVxuXG4gICAgLy8gTW92ZSBCdXJlYXUgT2ZmaWNlciB0b3dhcmQgc2VsZWN0ZWQgY291bnR5XG4gICAgY29uc3QgdGFyZ2V0Q291bnR5ID0gc25hcHNob3QuY291bnRpZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gc25hcHNob3Quc2VsZWN0ZWRDb3VudHlJZCk7XG4gICAgaWYgKHRhcmdldENvdW50eSkge1xuICAgICAgY29uc3QgdHggPSB0YXJnZXRDb3VudHkubWFwWCAqIE1BUF9XIC0gMTg7XG4gICAgICBjb25zdCB0eSA9IHRhcmdldENvdW50eS5tYXBZICogTUFQX0ggKyA1ODtcbiAgICAgIGlmIChQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMub2ZmaWNlclRhcmdldC54LCB0aGlzLm9mZmljZXJUYXJnZXQueSwgdHgsIHR5KSA+IDYpIHtcbiAgICAgICAgdGhpcy5vZmZpY2VyVGFyZ2V0LnNldCh0eCwgdHkpO1xuICAgICAgICB0aGlzLm9mZmljZXJXYWxraW5nID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nRmVlZGJhY2soZmI6IEZsb2F0aW5nRmVlZGJhY2spOiB2b2lkIHtcbiAgICBjb25zdCBub2RlID0gdGhpcy5jb3VudHlOb2Rlcy5nZXQoZmIuY291bnR5SWQpO1xuICAgIGlmICghbm9kZSkgcmV0dXJuO1xuXG4gICAgY29uc3QgcGFsZXR0ZTogUmVjb3JkPEZsb2F0aW5nRmVlZGJhY2tbJ3RvbmUnXSwgeyBiZzogc3RyaW5nOyBmZzogc3RyaW5nIH0+ID0ge1xuICAgICAgcG9zaXRpdmU6IHsgYmc6ICcjMjY0ZDJjJywgZmc6ICcjZjZmMWRjJyB9LFxuICAgICAgbGVnYWw6IHsgYmc6ICcjMWYzYTVjJywgZmc6ICcjZjZlYmQwJyB9LFxuICAgICAgdm9sdW50ZWVyOiB7IGJnOiAnIzZlNDcxOCcsIGZnOiAnI2ZmZjRkNicgfSxcbiAgICAgIG5lZ2F0aXZlOiB7IGJnOiAnIzhhMjMxYycsIGZnOiAnI2ZmZWNlNicgfSxcbiAgICB9O1xuXG4gICAgY29uc3QgY29sb3JzID0gcGFsZXR0ZVtmYi50b25lXTtcbiAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChub2RlLngsIG5vZGUueSAtIDc4LCBmYi50ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzIycHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IGNvbG9ycy5mZyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiBjb2xvcnMuYmcsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMTIsIHk6IDYgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDYwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBsYWJlbCxcbiAgICAgIHk6IG5vZGUueSAtIDE0OCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDE2NTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBsYWJlbC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhbWVyYUxheW91dCgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXM/Lm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcblxuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHRoaXMubGF0ZXN0U25hcHNob3Q/LnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuXG4gICAgLy8gUmVzZXJ2ZSBzcGFjZSBmb3IgdG9wIEhVRCBiYXIgYW5kIHJpZ2h0IENvdW50eSBMZWRnZXIgZHJhd2VyIGR1cmluZyBnYW1lcGxheVxuICAgIGNvbnN0IHRvcEh1ZFB4ID0gaXNQbGF5aW5nID8gKHZoIDwgNDgwID8gNTIgOiA3MCkgOiAwO1xuICAgIGNvbnN0IHJpZ2h0RHJhd2VyUHggPSBpc1BsYXlpbmcgPyAodncgPj0gOTYwID8gMzIwIDogdncgPj0gNzIwID8gMjcwIDogMCkgOiAwO1xuXG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMzIwLCB2dyAtIHJpZ2h0RHJhd2VyUHgpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDI0MCwgdmggLSB0b3BIdWRQeCk7XG5cbiAgICAvLyBGaXQgZW50aXJlIDIwNDh4MTAyNCBtYXAgaW5zaWRlIGF2YWlsYWJsZSByZWdpb24gd2l0aCBzbGlnaHQgYnJlYXRoaW5nIHJvb21cbiAgICBjb25zdCB6b29tWCA9IGF2YWlsVyAvIE1BUF9XO1xuICAgIGNvbnN0IHpvb21ZID0gYXZhaWxIIC8gTUFQX0g7XG4gICAgY29uc3Qgem9vbSA9IGlzUGxheWluZyA/IE1hdGgubWluKHpvb21YLCB6b29tWSkgKiAwLjk5IDogTWF0aC5tYXgoem9vbVgsIHpvb21ZKTtcblxuICAgIGNhbS5zZXRab29tKHpvb20pO1xuXG4gICAgLy8gU2hpZnQgY2FtZXJhIGNlbnRlciBzbyB0aGUgbWFwIGNlbnRlcnMgY2xlYW5seSBpbiB0aGUgdW5vYnN0cnVjdGVkIHBsYXlmaWVsZFxuICAgIGNvbnN0IG9mZnNldFhXb3JsZCA9IChyaWdodERyYXdlclB4IC8gMikgLyB6b29tO1xuICAgIGNvbnN0IG9mZnNldFlXb3JsZCA9ICgtdG9wSHVkUHggLyAyKSAvIHpvb207XG5cbiAgICBjYW0uY2VudGVyT24oTUFQX1cgLyAyICsgb2Zmc2V0WFdvcmxkLCBNQVBfSCAvIDIgKyBvZmZzZXRZV29ybGQpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSwgNTApIC8gMTAwMDtcbiAgICB0aGlzLmFtYmllbnRUaW1lICs9IGR0O1xuXG4gICAgLy8gR2VudGxlIHB1bHNlIG9uIGFsZXJ0IHJpbmdzXG4gICAgY29uc3QgcHVsc2VBbHBoYSA9IDAuNTUgKyBNYXRoLnNpbih0aGlzLmFtYmllbnRUaW1lICogNC4yKSAqIDAuMzU7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMuY291bnR5Tm9kZXMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChub2RlLmFsZXJ0UmluZy52aXNpYmxlKSB7XG4gICAgICAgIG5vZGUuYWxlcnRSaW5nLnNldEFscGhhKHB1bHNlQWxwaGEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE1vdmUgb2ZmaWNlciBzbW9vdGhseSBiZXR3ZWVuIGNvdW50aWVzXG4gICAgaWYgKHRoaXMub2ZmaWNlclNwcml0ZSAmJiB0aGlzLm9mZmljZXJTaGFkb3cpIHtcbiAgICAgIGNvbnN0IGR4ID0gdGhpcy5vZmZpY2VyVGFyZ2V0LnggLSB0aGlzLm9mZmljZXJTcHJpdGUueDtcbiAgICAgIGNvbnN0IGR5ID0gdGhpcy5vZmZpY2VyVGFyZ2V0LnkgLSB0aGlzLm9mZmljZXJTcHJpdGUueTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG5cbiAgICAgIGlmIChkaXN0ID4gNCkge1xuICAgICAgICB0aGlzLm9mZmljZXJXYWxraW5nID0gdHJ1ZTtcbiAgICAgICAgY29uc3Qgc3BlZWQgPSA1NjA7XG4gICAgICAgIGNvbnN0IHN0ZXAgPSBNYXRoLm1pbihkaXN0LCBzcGVlZCAqIGR0KTtcbiAgICAgICAgY29uc3QgbnggPSB0aGlzLm9mZmljZXJTcHJpdGUueCArIChkeCAvIGRpc3QpICogc3RlcDtcbiAgICAgICAgY29uc3QgbnkgPSB0aGlzLm9mZmljZXJTcHJpdGUueSArIChkeSAvIGRpc3QpICogc3RlcDtcblxuICAgICAgICB0aGlzLndhbGtCb2JQaGFzZSArPSBkdCAqIDE1O1xuICAgICAgICBjb25zdCBib2IgPSBNYXRoLmFicyhNYXRoLnNpbih0aGlzLndhbGtCb2JQaGFzZSkpICogODtcblxuICAgICAgICB0aGlzLm9mZmljZXJTcHJpdGUuc2V0RmxpcFgoZHggPCAtMik7XG4gICAgICAgIHRoaXMub2ZmaWNlclNwcml0ZS5zZXRQb3NpdGlvbihueCwgbnkgLSBib2IpO1xuICAgICAgICB0aGlzLm9mZmljZXJTaGFkb3cuc2V0UG9zaXRpb24obngsIG55ICsgNik7XG5cbiAgICAgICAgLy8gU29mdCByb2FkIGR1c3QgbW90ZXMgd2hpbGUgdHJhdmVsaW5nXG4gICAgICAgIHRoaXMuZHVzdFRpbWVyICs9IGR0O1xuICAgICAgICBpZiAodGhpcy5kdXN0VGltZXIgPj0gMC4wOSkge1xuICAgICAgICAgIHRoaXMuZHVzdFRpbWVyID0gMDtcbiAgICAgICAgICBjb25zdCBtb3RlID0gdGhpcy5hZGQuY2lyY2xlKG54LCBueSArIDQsIDUsIDB4ZThkN2I0LCAwLjYpLnNldERlcHRoKDM0KTtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogbW90ZSxcbiAgICAgICAgICAgIHk6IG55IC0gMTAsXG4gICAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICAgIHNjYWxlOiAxLjgsXG4gICAgICAgICAgICBkdXJhdGlvbjogNDIwLFxuICAgICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gbW90ZS5kZXN0cm95KCksXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMub2ZmaWNlcldhbGtpbmcgPSBmYWxzZTtcbiAgICAgICAgY29uc3QgaWRsZUJvYiA9IE1hdGguc2luKHRoaXMuYW1iaWVudFRpbWUgKiAyLjQpICogMjtcbiAgICAgICAgdGhpcy5vZmZpY2VyU3ByaXRlLnNldFBvc2l0aW9uKHRoaXMub2ZmaWNlclRhcmdldC54LCB0aGlzLm9mZmljZXJUYXJnZXQueSArIGlkbGVCb2IpO1xuICAgICAgICB0aGlzLm9mZmljZXJTaGFkb3cuc2V0UG9zaXRpb24odGhpcy5vZmZpY2VyVGFyZ2V0LngsIHRoaXMub2ZmaWNlclRhcmdldC55ICsgNik7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBBY3RpdmVPcmRpbmFuY2UsIENvdW50eUNvbmZpZywgSGlzdG9yaWNhbEV2ZW50IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU1RBUlRfWUVBUiA9IDE4NjU7XG5leHBvcnQgY29uc3QgRU5EX1lFQVIgPSAxODc3O1xuXG5leHBvcnQgY29uc3QgQ09TVFMgPSB7XG4gIHNjaG9vbDogMTUsXG4gIGxlZ2FsOiAxNSxcbiAgbGFuZDogMTUsXG4gIGluanVuY3Rpb246IDEwLFxuICB2b2x1bnRlZXJzOiA1LFxufSBhcyBjb25zdDtcblxuZXhwb3J0IGNvbnN0IENPVU5UWV9DT05GSUdTOiBDb3VudHlDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnY2VkYXJfYmx1ZmYnLFxuICAgIG5hbWU6ICdDZWRhciBCbHVmZiBDb3VudHknLFxuICAgIHJlZ2lvblRhZzogJ1RpbWJlciAmIEZlcnJ5IENyb3Nzcm9hZHMnLFxuICAgIGRlc2NyaXB0aW9uOiAnU3Ryb25nIG11dHVhbC1haWQgY2h1cmNoZXMgcmVhZHkgdG8gb3JnYW5pemUgdm9sdW50ZWVyIHNjaG9vbHMgaWYgc3VwcGxpZWQgd2l0aCBib29rcyBhbmQgbGVnYWwgYmFja2luZy4nLFxuICAgIG1hcFg6IDAuMTc1LFxuICAgIG1hcFk6IDAuMjMsXG4gICAgaW5pdGlhbExpdGVyYWN5OiAxOCxcbiAgICBpbml0aWFsVm90ZXJUdXJub3V0OiAxNCxcbiAgICBpbml0aWFsRGVidDogNTgsXG4gICAgaW5pdGlhbEVuZm9yY2VtZW50OiA2MixcbiAgICBpbml0aWFsVm9sdW50ZWVyczogMSxcbiAgfSxcbiAge1xuICAgIGlkOiAncmVkX2NsYXknLFxuICAgIG5hbWU6ICdSZWQgQ2xheSBDb3VudHknLFxuICAgIHJlZ2lvblRhZzogJ0NvdHRvbiBCZWx0IFBhcmlzaCcsXG4gICAgZGVzY3JpcHRpb246ICdIZWF2eSBwbGFudGF0aW9uIGRlYnQgdHJhcHMgYW5kIGFnZ3Jlc3NpdmUgbG9jYWwgQmxhY2sgQ29kZXMgcmVxdWlyZSBzdGVhZHkgbGVnYWwgYWlkIGFuZCBpbmp1bmN0aW9ucy4nLFxuICAgIG1hcFg6IDAuODM1LFxuICAgIG1hcFk6IDAuMjI1LFxuICAgIGluaXRpYWxMaXRlcmFjeTogMTIsXG4gICAgaW5pdGlhbFZvdGVyVHVybm91dDogMTAsXG4gICAgaW5pdGlhbERlYnQ6IDcyLFxuICAgIGluaXRpYWxFbmZvcmNlbWVudDogNTIsXG4gICAgaW5pdGlhbFZvbHVudGVlcnM6IDAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21hZ25vbGlhJyxcbiAgICBuYW1lOiAnTWFnbm9saWEgUGFyaXNoJyxcbiAgICByZWdpb25UYWc6ICdSaXZlciBEZWx0YSBGYXJtbGFuZCcsXG4gICAgZGVzY3JpcHRpb246ICdGZXJ0aWxlIHJpdmVyIGxhbmRzIHdpdGggaGlnaCBjaXZpYyB0dXJub3V0IHBvdGVudGlhbCwgYnV0IGhpZ2hseSBleHBvc2VkIHRvIHJlZ2lvbmFsIGJhbmtpbmcgcGFuaWNzLicsXG4gICAgbWFwWDogMC4yMDUsXG4gICAgbWFwWTogMC43NyxcbiAgICBpbml0aWFsTGl0ZXJhY3k6IDE1LFxuICAgIGluaXRpYWxWb3RlclR1cm5vdXQ6IDE2LFxuICAgIGluaXRpYWxEZWJ0OiA2NSxcbiAgICBpbml0aWFsRW5mb3JjZW1lbnQ6IDU4LFxuICAgIGluaXRpYWxWb2x1bnRlZXJzOiAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwaW5lX3JpZGdlJyxcbiAgICBuYW1lOiAnUGluZSBSaWRnZSBDb3VudHknLFxuICAgIHJlZ2lvblRhZzogJ1BpZWRtb250IEhpbGwgRmFybXMnLFxuICAgIGRlc2NyaXB0aW9uOiAnU2NhdHRlcmVkIHJ1cmFsIGhvbWVzdGVhZHMgd2l0aCBzY2FyY2Ugc2Nob29saG91c2VzOyBzdGVhZHkgY3JlZGl0IGFuZCBjb21tdW5pdHkgdm9sdW50ZWVycyBidWlsZCBsYXN0aW5nIHJlc2lsaWVuY2UuJyxcbiAgICBtYXBYOiAwLjc4NSxcbiAgICBtYXBZOiAwLjc2NSxcbiAgICBpbml0aWFsTGl0ZXJhY3k6IDEwLFxuICAgIGluaXRpYWxWb3RlclR1cm5vdXQ6IDEyLFxuICAgIGluaXRpYWxEZWJ0OiA2MixcbiAgICBpbml0aWFsRW5mb3JjZW1lbnQ6IDU2LFxuICAgIGluaXRpYWxWb2x1bnRlZXJzOiAwLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEZFREVSQUxfQUxMT0NBVElPTlM6IFJlY29yZDxudW1iZXIsIG51bWJlcj4gPSB7XG4gIDE4NjU6IDYwLFxuICAxODY2OiA2MCxcbiAgMTg2NzogNzUsXG4gIDE4Njg6IDc1LFxuICAxODY5OiA3NSxcbiAgMTg3MDogNzUsXG4gIDE4NzE6IDcwLFxuICAxODcyOiA2NSxcbiAgMTg3MzogNTUsXG4gIDE4NzQ6IDUwLFxuICAxODc1OiA0NSxcbiAgMTg3NjogMzUsXG4gIDE4Nzc6IDI1LFxufTtcblxuZXhwb3J0IGNvbnN0IEJMQUNLX0NPREVfT1JESU5BTkNFUzogQWN0aXZlT3JkaW5hbmNlW10gPSBbXG4gIHtcbiAgICBpZDogJ3ZhZ3JhbmN5X2NvZGUnLFxuICAgIHRpdGxlOiAnTG9jYWwgVmFncmFuY3kgT3JkaW5hbmNlJyxcbiAgICBkZXNjcmlwdGlvbjogJ0JsYWNrIENvZGUgbGFib3Igc3RhdHV0ZSBmaW5pbmcgZnJlZWRtZW4gd2l0aG91dCBhbm51YWwgcGxhbnRhdGlvbiBjb250cmFjdHMsIGVyb2RpbmcgbGVnYWwgcHJvdGVjdGlvbiBhbmQgcmFpc2luZyBkZWJ0LicsXG4gICAgc2V2ZXJpdHk6IDEwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwb2xsX2JhcnJpZXInLFxuICAgIHRpdGxlOiAnQ291bnR5IFBvbGwtVGF4ICYgUmVnaXN0cmF0aW9uIFJ1bGUnLFxuICAgIGRlc2NyaXB0aW9uOiAnUmVzdHJpY3RpdmUgbG9jYWwgYmFsbG90IG9yZGluYW5jZSBjdXJiaW5nIG5ld2x5IGVuZnJhbmNoaXNlZCB2b3RlcnMgdW5sZXNzIGJsb2NrZWQgYnkgZmVkZXJhbCBpbmp1bmN0aW9uLicsXG4gICAgc2V2ZXJpdHk6IDEyLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzY2hvb2xfbGV2eV9jdXQnLFxuICAgIHRpdGxlOiAnU2Nob29saG91c2UgVGF4IFJlcGVhbCcsXG4gICAgZGVzY3JpcHRpb246ICdMb2NhbCBjb3VuY2lsIGJsb2NrcyBwdWJsaWMgc2Nob29sIHVwa2VlcCwgdGhyZWF0ZW5pbmcgbGl0ZXJhY3kgZ2FpbnMgdW5sZXNzIGNoYWxsZW5nZWQgaW4gY291cnQuJyxcbiAgICBzZXZlcml0eTogOSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY3JvcF9saWVuX2NvZGUnLFxuICAgIHRpdGxlOiAnUHJlZGF0b3J5IENyb3AtTGllbiBTdGF0dXRlJyxcbiAgICBkZXNjcmlwdGlvbjogJ01lcmNoYW50LWJhY2tlZCBvcmRpbmFuY2UgbG9ja2luZyB0ZW5hbnQgZmFybWVycyBpbnRvIGNvbXBvdW5kaW5nIHNoYXJlY3JvcHBpbmcgZGVidC4nLFxuICAgIHNldmVyaXR5OiAxMSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY291cnRfYmFyJyxcbiAgICB0aXRsZTogJ1dpdG5lc3MgJiBKdXJ5IEV4Y2x1c2lvbiBPcmRlcicsXG4gICAgZGVzY3JpcHRpb246ICdVbmp1c3QgbG9jYWwgY291cnQgcnVsZSB1bmRlcm1pbmluZyAxNHRoIEFtZW5kbWVudCBlcXVhbCBwcm90ZWN0aW9uIGFuZCBmYWlyIGxhYm9yIGNvbnRyYWN0IGVuZm9yY2VtZW50LicsXG4gICAgc2V2ZXJpdHk6IDEyLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEhJU1RPUklDQUxfRVZFTlRTOiBSZWNvcmQ8bnVtYmVyLCBIaXN0b3JpY2FsRXZlbnQ+ID0ge1xuICAxODY1OiB7XG4gICAgeWVhcjogMTg2NSxcbiAgICBlcmFMYWJlbDogJzEzdGggQW1lbmRtZW50ICYgQnVyZWF1IENoYXJ0ZXInLFxuICAgIHRpdGxlOiAnRnJlZWRtZW5cXCdzIEJ1cmVhdSBGaWVsZCBDb21taXNzaW9uJyxcbiAgICBhbWVuZG1lbnRCYWRnZTogJzEzdGggQW1lbmRtZW50JyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ1dpdGggdGhlIDEzdGggQW1lbmRtZW50IGFib2xpc2hpbmcgc2xhdmVyeSwgQ29uZ3Jlc3MgZXN0YWJsaXNoZXMgdGhlIEZyZWVkbWVuXFwncyBCdXJlYXUuIEFzIGZpZWxkIGFkbWluaXN0cmF0b3IsIHRyYXZlbCBiZXR3ZWVuIGZvdXIgcnVyYWwgY291bnRpZXMgdG8gYnVpbGQgc2Nob29saG91c2VzLCBuZWdvdGlhdGUgZmFpciBsYWJvciBjb250cmFjdHMsIGFuZCBlc3RhYmxpc2ggbGVnYWwgYWlkLicsXG4gICAgZWZmZWN0VGV4dDogJ0luaXRpYWwgZmVkZXJhbCBmdW5kaW5nOiAkNjAuIE1vYmlsaXplIGxvY2FsIHZvbHVudGVlcnMgZWFybHkgdG8gc3VzdGFpbiBzY2hvb2xzIHdoZW4gZmVkZXJhbCBiYWNraW5nIHRoaW5zLicsXG4gIH0sXG4gIDE4NjY6IHtcbiAgICB5ZWFyOiAxODY2LFxuICAgIGVyYUxhYmVsOiAnQmxhY2sgQ29kZXMgRW1lcmdlJyxcbiAgICB0aXRsZTogJ0xvY2FsIEJsYWNrIENvZGVzIEVuYWN0ZWQnLFxuICAgIGFtZW5kbWVudEJhZGdlOiAnMTN0aCBBbWVuZG1lbnQnLFxuICAgIHN1bW1hcnk6XG4gICAgICAnQ291bnR5IGF1dGhvcml0aWVzIHBhc3MgcmVzdHJpY3RpdmUgXCJCbGFjayBDb2Rlc1wiIHRvIGJpbmQgZnJlZWQgZmFtaWxpZXMgdG8gY29lcmNpdmUgbGFib3IgY29udHJhY3RzIGFuZCBjdXJiIGNpdmljIHJpZ2h0cy4gVXNlIExlZ2FsIEFpZCBDb3VydHMgdG8gZmlsZSBmZWRlcmFsIGluanVuY3Rpb25zIGFuZCBvdmVydHVybiB1bmp1c3Qgb3JkaW5hbmNlcy4nLFxuICAgIGVmZmVjdFRleHQ6ICdCbGFjayBDb2RlIG9yZGluYW5jZXMgc3RyaWtlIFJlZCBDbGF5ICYgUGluZSBSaWRnZS4gRmlsZSBGZWRlcmFsIEluanVuY3Rpb25zICgkMTApIGJlZm9yZSB0aGV5IHJvbGwgYmFjayBjaXZpYyBnYWlucyEnLFxuICB9LFxuICAxODY3OiB7XG4gICAgeWVhcjogMTg2NyxcbiAgICBlcmFMYWJlbDogJ0NvbmdyZXNzaW9uYWwgUmVjb25zdHJ1Y3Rpb24nLFxuICAgIHRpdGxlOiAnUmVjb25zdHJ1Y3Rpb24gQWN0cyBTdHJlbmd0aGVuIEVuZm9yY2VtZW50JyxcbiAgICBhbWVuZG1lbnRCYWRnZTogJzEzdGggXHUwMEI3IDE0dGggUGVuZGluZycsXG4gICAgc3VtbWFyeTpcbiAgICAgICdDb25ncmVzcyBwYXNzZXMgdGhlIFJlY29uc3RydWN0aW9uIEFjdHMsIGV4cGFuZGluZyBmZWRlcmFsIGZ1bmRpbmcgYW5kIG1pbGl0YXJ5IGVuZm9yY2VtZW50IGRpc3RyaWN0cyB0byBwcm90ZWN0IGZyZWVkbWVuXFwncyBzY2hvb2xzLCBjb250cmFjdHMsIGFuZCBjaXZpYyBvcmdhbml6aW5nLicsXG4gICAgZWZmZWN0VGV4dDogJ0ZlZGVyYWwgZnVuZGluZyByaXNlcyB0byAkNzUveWVhciBhbmQgRW5mb3JjZW1lbnQgUHJvdGVjdGlvbiBnYWlucyArOCBhY3Jvc3MgYWxsIGNvdW50aWVzLicsXG4gIH0sXG4gIDE4Njg6IHtcbiAgICB5ZWFyOiAxODY4LFxuICAgIGVyYUxhYmVsOiAnMTR0aCBBbWVuZG1lbnQgUmF0aWZpZWQnLFxuICAgIHRpdGxlOiAnRXF1YWwgUHJvdGVjdGlvbiBVbmRlciB0aGUgTGF3JyxcbiAgICBhbWVuZG1lbnRCYWRnZTogJzE0dGggQW1lbmRtZW50JyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ1RoZSAxNHRoIEFtZW5kbWVudCBndWFyYW50ZWVzIGJpcnRocmlnaHQgY2l0aXplbnNoaXAgYW5kIGVxdWFsIHByb3RlY3Rpb24gb2YgdGhlIGxhd3MuIExlZ2FsIEFpZCBDb3VydHMgZ2FpbiBzdHJvbmdlciBjb25zdGl0dXRpb25hbCBzdGFuZGluZyB0byBzdHJpa2UgZG93biBsb2NhbCBCbGFjayBDb2Rlcy4nLFxuICAgIGVmZmVjdFRleHQ6ICdDb25zdGl0dXRpb25hbCBwbGFxdWVzIHVwZGF0ZWQgdG8gMTR0aCBBbWVuZG1lbnQuIFZvdGVyIHJlZ2lzdHJhdGlvbiBhbmQgbGVnYWwgYWlkIGVmZmVjdGl2ZW5lc3MgaW5jcmVhc2UuJyxcbiAgfSxcbiAgMTg3MDoge1xuICAgIHllYXI6IDE4NzAsXG4gICAgZXJhTGFiZWw6ICcxNXRoIEFtZW5kbWVudCBSYXRpZmllZCcsXG4gICAgdGl0bGU6ICdUaGUgQmFsbG90IEJveCBPcGVucycsXG4gICAgYW1lbmRtZW50QmFkZ2U6ICcxNXRoIEFtZW5kbWVudCcsXG4gICAgc3VtbWFyeTpcbiAgICAgICdUaGUgMTV0aCBBbWVuZG1lbnQgcHJvaGliaXRzIGRlbnlpbmcgdGhlIHJpZ2h0IHRvIHZvdGUgYmFzZWQgb24gcmFjZS4gQWNyb3NzIHRoZSBmb3VyIGNvdW50aWVzLCBuZXdseSBlbmZyYW5jaGlzZWQgY2l0aXplbnMgbGluZSB1cCBhdCB0aGUgY291cnRob3VzZSBwb2xsc1x1MjAxNHByb3ZpZGVkIGVuZm9yY2VtZW50IGhvbGRzLicsXG4gICAgZWZmZWN0VGV4dDogJ1ZvdGVyIFR1cm5vdXQgc3VyZ2VzICs4JSBpbiBjb3VudGllcyB3aXRoIEVuZm9yY2VtZW50IFx1MjI2NSA1MCwgYnV0IGJhY2tsYXNoIGludGVuc2lmaWVzIHdoZXJlIGVuZm9yY2VtZW50IGlzIHdlYWsuJyxcbiAgfSxcbiAgMTg3Mzoge1xuICAgIHllYXI6IDE4NzMsXG4gICAgZXJhTGFiZWw6ICdUaGUgUGFuaWMgb2YgMTg3MycsXG4gICAgdGl0bGU6ICdSZWdpb25hbCBCYW5raW5nIENyYXNoICYgQ3JlZGl0IEZyZWV6ZScsXG4gICAgYW1lbmRtZW50QmFkZ2U6ICcxNXRoIEFtZW5kbWVudCcsXG4gICAgc3VtbWFyeTpcbiAgICAgICdBIHN1ZGRlbiBmaW5hbmNpYWwgcGFuaWMgc2h1dHRlcnMgcmVnaW9uYWwgYmFua3MgYW5kIHRpZ2h0ZW5zIGFncmljdWx0dXJhbCBjcmVkaXQuIENyb3AgcHJpY2VzIGNvbGxhcHNlIHdoaWxlIG1lcmNoYW50IGludGVyZXN0IHJhdGVzIHNvYXIsIHRyYXBwaW5nIHNoYXJlY3JvcHBpbmcgZmFtaWxpZXMgaW4gc3BpcmFsaW5nIGRlYnQuJyxcbiAgICBlZmZlY3RUZXh0OiAnRUNPTk9NSUMgUEFOSUM6IFNoYXJlY3JvcHBpbmcgRGVidCBzcGlrZXMgYWNyb3NzIGFsbCBjb3VudGllcyAobWl0aWdhdGVkIGJ5IExhbmQgJiBDcmVkaXQgdGllcikgYW5kIGZlZGVyYWwgZnVuZGluZyB0aWdodGVucy4nLFxuICAgIGlzUGFuaWM6IHRydWUsXG4gIH0sXG4gIDE4NzU6IHtcbiAgICB5ZWFyOiAxODc1LFxuICAgIGVyYUxhYmVsOiAnQmFja2xhc2ggJiBSZXRyZW5jaG1lbnQnLFxuICAgIHRpdGxlOiAnRW5mb3JjZW1lbnQgUHJvdGVjdGlvbnMgV2FuZScsXG4gICAgYW1lbmRtZW50QmFkZ2U6ICcxNXRoIEFtZW5kbWVudCcsXG4gICAgc3VtbWFyeTpcbiAgICAgICdOb3J0aGVybiBwb2xpdGljYWwgZmF0aWd1ZSBhbmQgaG9zdGlsZSBsb2NhbCBvcmRpbmFuY2VzIGVyb2RlIGZlZGVyYWwgZW5mb3JjZW1lbnQuIFdoZXJlIExlZ2FsIEFpZCBpcyB1bmRlcmZ1bmRlZCwgY29uc3RpdHV0aW9uYWwgcGxhcXVlcyB0YXJuaXNoIGFuZCBjaXZpYyBnYWlucyByb2xsIGJhY2sgcmFwaWRseS4nLFxuICAgIGVmZmVjdFRleHQ6ICdGZWRlcmFsIGFsbG9jYXRpb24gZHJvcHMgdG8gJDQ1LiBVbnByb3RlY3RlZCBjb3VudGllcyBzdWZmZXIgYWNjZWxlcmF0ZWQgcm9sbGJhY2tcdTIwMTRyZWx5IG9uIGluanVuY3Rpb25zIGFuZCB2b2x1bnRlZXJzLicsXG4gIH0sXG4gIDE4NzY6IHtcbiAgICB5ZWFyOiAxODc2LFxuICAgIGVyYUxhYmVsOiAnQ29udGVzdGVkIEVsZWN0aW9uIENyaXNpcycsXG4gICAgdGl0bGU6ICdGZWRlcmFsIEZ1bmRpbmcgU2hhcnBseSBDdXJ0YWlsZWQnLFxuICAgIGFtZW5kbWVudEJhZGdlOiAnMTV0aCBBbWVuZG1lbnQnLFxuICAgIHN1bW1hcnk6XG4gICAgICAnQSBiaXR0ZXJseSBjb250ZXN0ZWQgcHJlc2lkZW50aWFsIGVsZWN0aW9uIHN0YWxscyBjb25ncmVzc2lvbmFsIGFwcHJvcHJpYXRpb25zLiBCdXJlYXUgZmllbGQgb2ZmaWNlcyBtdXN0IHN0cmV0Y2ggc2NhcmNlIGZ1bmRzIHRocm91Z2ggY29tbXVuaXR5IHZvbHVudGVlciBuZXR3b3JrcyBhbmQgdGFyZ2V0ZWQgY291cnQgaW5qdW5jdGlvbnMuJyxcbiAgICBlZmZlY3RUZXh0OiAnRmVkZXJhbCBhbGxvY2F0aW9uIGZhbGxzIHRvICQzNS4gUHJvdGVjdCB5b3VyIHN0cm9uZ2VzdCBjaXZpYyBmb3VuZGF0aW9ucyBhaGVhZCBvZiAxODc3LicsXG4gICAgaXNXaXRoZHJhd2FsOiB0cnVlLFxuICB9LFxuICAxODc3OiB7XG4gICAgeWVhcjogMTg3NyxcbiAgICBlcmFMYWJlbDogJ0ZlZGVyYWwgV2l0aGRyYXdhbCAoMTg3NyknLFxuICAgIHRpdGxlOiAnQ29tcHJvbWlzZSBvZiAxODc3IFx1MjAxNCBGaW5hbCBZZWFyJyxcbiAgICBhbWVuZG1lbnRCYWRnZTogJzEzdGggXHUwMEI3IDE0dGggXHUwMEI3IDE1dGgnLFxuICAgIHN1bW1hcnk6XG4gICAgICAnRmVkZXJhbCB0cm9vcHMgd2l0aGRyYXcgZnJvbSB0aGUgU291dGgsIGVuZGluZyB0aGUgUmVjb25zdHJ1Y3Rpb24gZXJhLiBNYWtlIHlvdXIgZmluYWwgYWxsb2NhdGlvbnMgdG8gZm9ydGlmeSBjb21tdW5pdHkgc2Nob29scywgbGVnYWwgcHJlY2VkZW50cywgYW5kIGZhbWlseSBsYW5kIHNlY3VyaXR5IGJlZm9yZSB0aGUgQnVyZWF1IGNsb3Nlcy4nLFxuICAgIGVmZmVjdFRleHQ6ICdGaW5hbCBZZWFyICgkMjUgYnVkZ2V0KS4gQWR2YW5jaW5nIHBhc3QgMTg3NyB0YWxsaWVzIHlvdXIgUmVjb25zdHJ1Y3Rpb24gQ2l2aWMgTGVnYWN5LicsXG4gICAgaXNXaXRoZHJhd2FsOiB0cnVlLFxuICB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldEFtZW5kbWVudExhYmVsRm9yWWVhcih5ZWFyOiBudW1iZXIpOiBzdHJpbmcge1xuICBpZiAoeWVhciA8IDE4NjgpIHJldHVybiAnMTN0aCc7XG4gIGlmICh5ZWFyIDwgMTg3MCkgcmV0dXJuICcxNHRoJztcbiAgcmV0dXJuICcxNXRoJztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEVyYUxhYmVsRm9yWWVhcih5ZWFyOiBudW1iZXIpOiBzdHJpbmcge1xuICBpZiAoeWVhciA8PSAxODY2KSByZXR1cm4gJ1ByZXNpZGVudGlhbCBSZWNvbnN0cnVjdGlvbic7XG4gIGlmICh5ZWFyIDw9IDE4NjkpIHJldHVybiAnMTR0aCBBbWVuZG1lbnQgJiBFcXVhbCBQcm90ZWN0aW9uJztcbiAgaWYgKHllYXIgPD0gMTg3MikgcmV0dXJuICcxNXRoIEFtZW5kbWVudCAmIEJhbGxvdCBFeHBhbnNpb24nO1xuICBpZiAoeWVhciA8PSAxODc0KSByZXR1cm4gJ1BhbmljIG9mIDE4NzMgJiBDcmVkaXQgQ3Jpc2lzJztcbiAgaWYgKHllYXIgPD0gMTg3NikgcmV0dXJuICdFbmZvcmNlbWVudCBSZXRyZW5jaG1lbnQnO1xuICByZXR1cm4gJ0ZlZGVyYWwgV2l0aGRyYXdhbCAoMTg3NyknO1xufVxuIiwgImltcG9ydCB7IGJ1cyB9IGZyb20gJy4uL2V2ZW50cyc7XG5pbXBvcnQge1xuICBCTEFDS19DT0RFX09SRElOQU5DRVMsXG4gIENPU1RTLFxuICBDT1VOVFlfQ09ORklHUyxcbiAgRU5EX1lFQVIsXG4gIEZFREVSQUxfQUxMT0NBVElPTlMsXG4gIEhJU1RPUklDQUxfRVZFTlRTLFxuICBTVEFSVF9ZRUFSLFxuICBnZXRBbWVuZG1lbnRMYWJlbEZvclllYXIsXG4gIGdldEVyYUxhYmVsRm9yWWVhcixcbn0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB0eXBlIHtcbiAgQ291bnR5SWQsXG4gIENvdW50eVN0YXRlLFxuICBHYW1lU25hcHNob3QsXG4gIEhpc3RvcmljYWxFdmVudCxcbiAgUGlsbGFyVHlwZSxcbiAgUGxhcXVlQ29uZGl0aW9uLFxuICBTY3JlZW5Nb2RlLFxuICBUdXJuU3VtbWFyeUl0ZW0sXG59IGZyb20gJy4uL3R5cGVzJztcblxuZnVuY3Rpb24gY2xhbXAodmFsOiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgdmFsKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRQbGFxdWVDb25kaXRpb24oZW5mb3JjZW1lbnQ6IG51bWJlcik6IFBsYXF1ZUNvbmRpdGlvbiB7XG4gIGlmIChlbmZvcmNlbWVudCA+PSA2MCkgcmV0dXJuIDA7IC8vIGdsZWFtaW5nIGJyYXNzXG4gIGlmIChlbmZvcmNlbWVudCA+PSAzMikgcmV0dXJuIDE7IC8vIHRhcm5pc2hlZCBicm9uemVcbiAgcmV0dXJuIDI7IC8vIGNyYWNrZWQgJiBveGlkaXplZFxufVxuXG5leHBvcnQgY2xhc3MgR2FtZVNpbXVsYXRpb24ge1xuICBwcml2YXRlIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgeWVhcjogbnVtYmVyID0gU1RBUlRfWUVBUjtcbiAgcHJpdmF0ZSBmdW5kczogbnVtYmVyID0gRkVERVJBTF9BTExPQ0FUSU9OU1tTVEFSVF9ZRUFSXTtcbiAgcHJpdmF0ZSBzZWxlY3RlZENvdW50eUlkOiBDb3VudHlJZCA9ICdjZWRhcl9ibHVmZic7XG4gIHByaXZhdGUgY291bnRpZXM6IENvdW50eVN0YXRlW10gPSBbXTtcbiAgcHJpdmF0ZSBpbmp1bmN0aW9uc1dvbiA9IDA7XG4gIHByaXZhdGUgc2Nob29sc0Z1bmRlZCA9IDA7XG4gIHByaXZhdGUgcGFuaWNBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSB3aXRoZHJhd2FsQWN0aXZlID0gZmFsc2U7XG4gIHByaXZhdGUgYWN0aXZlRXZlbnQ6IEhpc3RvcmljYWxFdmVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RUdXJuUmVwb3J0OiBUdXJuU3VtbWFyeUl0ZW1bXSA9IFtdO1xuICBwcml2YXRlIG11dGVkID0gZmFsc2U7XG4gIHByaXZhdGUgZWxhcHNlZFNpbVNlY29uZHMgPSAwO1xuICBwcml2YXRlIG9yZGluYW5jZUN1cnNvciA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5yZXNldERhdGEoJ3RpdGxlJyk7XG4gIH1cblxuICBwcml2YXRlIHJlc2V0RGF0YSh0YXJnZXRTY3JlZW46IFNjcmVlbk1vZGUpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9IHRhcmdldFNjcmVlbjtcbiAgICB0aGlzLnllYXIgPSBTVEFSVF9ZRUFSO1xuICAgIHRoaXMuZnVuZHMgPSBGRURFUkFMX0FMTE9DQVRJT05TW1NUQVJUX1lFQVJdO1xuICAgIHRoaXMuc2VsZWN0ZWRDb3VudHlJZCA9ICdjZWRhcl9ibHVmZic7XG4gICAgdGhpcy5pbmp1bmN0aW9uc1dvbiA9IDA7XG4gICAgdGhpcy5zY2hvb2xzRnVuZGVkID0gMDtcbiAgICB0aGlzLnBhbmljQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy53aXRoZHJhd2FsQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5sYXN0VHVyblJlcG9ydCA9IFtdO1xuICAgIHRoaXMuZWxhcHNlZFNpbVNlY29uZHMgPSAwO1xuICAgIHRoaXMub3JkaW5hbmNlQ3Vyc29yID0gMDtcblxuICAgIHRoaXMuY291bnRpZXMgPSBDT1VOVFlfQ09ORklHUy5tYXAoKGNmZykgPT4gKHtcbiAgICAgIGlkOiBjZmcuaWQsXG4gICAgICBuYW1lOiBjZmcubmFtZSxcbiAgICAgIHJlZ2lvblRhZzogY2ZnLnJlZ2lvblRhZyxcbiAgICAgIGRlc2NyaXB0aW9uOiBjZmcuZGVzY3JpcHRpb24sXG4gICAgICBtYXBYOiBjZmcubWFwWCxcbiAgICAgIG1hcFk6IGNmZy5tYXBZLFxuICAgICAgbGl0ZXJhY3k6IGNmZy5pbml0aWFsTGl0ZXJhY3ksXG4gICAgICB2b3RlclR1cm5vdXQ6IGNmZy5pbml0aWFsVm90ZXJUdXJub3V0LFxuICAgICAgZGVidDogY2ZnLmluaXRpYWxEZWJ0LFxuICAgICAgZW5mb3JjZW1lbnQ6IGNmZy5pbml0aWFsRW5mb3JjZW1lbnQsXG4gICAgICBzY2hvb2xMZXZlbDogMSxcbiAgICAgIGNvdXJ0TGV2ZWw6IDEsXG4gICAgICBjcmVkaXRMZXZlbDogMSxcbiAgICAgIHZvbHVudGVlcnM6IGNmZy5pbml0aWFsVm9sdW50ZWVycyxcbiAgICAgIHZvbHVudGVlcnNNb2JpbGl6ZWRUaGlzWWVhcjogZmFsc2UsXG4gICAgICBncmFudHNUaGlzWWVhcjogeyBzY2hvb2w6IDAsIGxlZ2FsOiAwLCBsYW5kOiAwIH0sXG4gICAgICBhY3RpdmVPcmRpbmFuY2U6IG51bGwsXG4gICAgICBwYW5pY0FmZmVjdGVkOiBmYWxzZSxcbiAgICAgIGxhc3RZZWFyRGVsdGE6IHtcbiAgICAgICAgbGl0ZXJhY3k6IDAsXG4gICAgICAgIHZvdGVyVHVybm91dDogMCxcbiAgICAgICAgZGVidDogMCxcbiAgICAgICAgZW5mb3JjZW1lbnQ6IDAsXG4gICAgICAgIHJvbGxlZEJhY2s6IGZhbHNlLFxuICAgICAgfSxcbiAgICB9KSk7XG5cbiAgICB0aGlzLmFjdGl2ZUV2ZW50ID0gdGFyZ2V0U2NyZWVuID09PSAncGxheWluZycgPyBISVNUT1JJQ0FMX0VWRU5UU1tTVEFSVF9ZRUFSXSA6IG51bGw7XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMucmVzZXREYXRhKCdwbGF5aW5nJyk7XG4gICAgYnVzLmVtaXQoJ2dhbWU6c3RhcnRlZCcpO1xuICAgIGJ1cy5lbWl0KCdzZng6cGxheScsICd0dXJuJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNtaXNzRXZlbnQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZUV2ZW50KSByZXR1cm47XG4gICAgdGhpcy5hY3RpdmVFdmVudCA9IG51bGw7XG4gICAgYnVzLmVtaXQoJ3NmeDpwbGF5JywgJ3NlbGVjdCcpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11dGVkID0gbXV0ZWQ7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RDb3VudHkoaWQ6IENvdW50eUlkKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmNvdW50aWVzLnNvbWUoKGMpID0+IGMuaWQgPT09IGlkKSkgcmV0dXJuO1xuICAgIHRoaXMuc2VsZWN0ZWRDb3VudHlJZCA9IGlkO1xuICAgIGJ1cy5lbWl0KCdjb3VudHk6c2VsZWN0ZWQnLCBpZCk7XG4gICAgYnVzLmVtaXQoJ3NmeDpwbGF5JywgJ3NlbGVjdCcpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q291bnR5KGlkOiBDb3VudHlJZCk6IENvdW50eVN0YXRlIHtcbiAgICBjb25zdCBmb3VuZCA9IHRoaXMuY291bnRpZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gaWQpO1xuICAgIGlmICghZm91bmQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihgVW5rbm93biBjb3VudHk6ICR7aWR9YCk7XG4gICAgfVxuICAgIHJldHVybiBmb3VuZDtcbiAgfVxuXG4gIHB1YmxpYyBmdW5kUGlsbGFyKGNvdW50eUlkOiBDb3VudHlJZCwgcGlsbGFyOiBQaWxsYXJUeXBlKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3VudHkgPSB0aGlzLmdldENvdW50eShjb3VudHlJZCk7XG4gICAgY29uc3QgY29zdCA9IENPU1RTW3BpbGxhcl07XG4gICAgaWYgKHRoaXMuZnVuZHMgPCBjb3N0IHx8IGNvdW50eS5ncmFudHNUaGlzWWVhcltwaWxsYXJdID49IDIpIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmZ1bmRzIC09IGNvc3Q7XG4gICAgY291bnR5LmdyYW50c1RoaXNZZWFyW3BpbGxhcl0gKz0gMTtcblxuICAgIGlmIChwaWxsYXIgPT09ICdzY2hvb2wnKSB7XG4gICAgICBjb25zdCB2b2x1bnRlZXJCb251cyA9IGNvdW50eS52b2x1bnRlZXJzICogMjtcbiAgICAgIGNvbnN0IGdhaW4gPSA5ICsgdm9sdW50ZWVyQm9udXM7XG4gICAgICBjb3VudHkubGl0ZXJhY3kgPSBjbGFtcChjb3VudHkubGl0ZXJhY3kgKyBnYWluLCAwLCAxMDApO1xuICAgICAgY291bnR5LnNjaG9vbExldmVsID0gY2xhbXAoY291bnR5LnNjaG9vbExldmVsICsgKGNvdW50eS5ncmFudHNUaGlzWWVhci5zY2hvb2wgPT09IDEgPyAxIDogMCksIDEsIDQpO1xuICAgICAgdGhpcy5zY2hvb2xzRnVuZGVkICs9IDE7XG4gICAgICBidXMuZW1pdCgnZmVlZGJhY2s6c3Bhd24nLCB7XG4gICAgICAgIGNvdW50eUlkLFxuICAgICAgICB0ZXh0OiBgKyR7Z2Fpbn0lIExpdGVyYWN5YCxcbiAgICAgICAgdG9uZTogJ3Bvc2l0aXZlJyxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAocGlsbGFyID09PSAnbGVnYWwnKSB7XG4gICAgICBjb25zdCBlbmZHYWluID0gdGhpcy55ZWFyID49IDE4NjggPyAxNiA6IDE0O1xuICAgICAgY29uc3Qgdm90ZUdhaW4gPSB0aGlzLnllYXIgPj0gMTg3MCA/IDkgOiA2O1xuICAgICAgY291bnR5LmVuZm9yY2VtZW50ID0gY2xhbXAoY291bnR5LmVuZm9yY2VtZW50ICsgZW5mR2FpbiwgMCwgMTAwKTtcbiAgICAgIGNvdW50eS52b3RlclR1cm5vdXQgPSBjbGFtcChjb3VudHkudm90ZXJUdXJub3V0ICsgdm90ZUdhaW4sIDAsIDEwMCk7XG4gICAgICBjb3VudHkuY291cnRMZXZlbCA9IGNsYW1wKGNvdW50eS5jb3VydExldmVsICsgKGNvdW50eS5ncmFudHNUaGlzWWVhci5sZWdhbCA9PT0gMSA/IDEgOiAwKSwgMSwgNCk7XG4gICAgICBidXMuZW1pdCgnZmVlZGJhY2s6c3Bhd24nLCB7XG4gICAgICAgIGNvdW50eUlkLFxuICAgICAgICB0ZXh0OiBgKyR7ZW5mR2Fpbn0gRW5mb3JjZW1lbnQgXHUwMEI3ICske3ZvdGVHYWlufSUgQmFsbG90YCxcbiAgICAgICAgdG9uZTogJ2xlZ2FsJyxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAocGlsbGFyID09PSAnbGFuZCcpIHtcbiAgICAgIGNvbnN0IGRlYnREcm9wID0gdGhpcy5wYW5pY0FjdGl2ZSA/IDExIDogMTM7XG4gICAgICBjb3VudHkuZGVidCA9IGNsYW1wKGNvdW50eS5kZWJ0IC0gZGVidERyb3AsIDAsIDEwMCk7XG4gICAgICBjb3VudHkuY3JlZGl0TGV2ZWwgPSBjbGFtcChjb3VudHkuY3JlZGl0TGV2ZWwgKyAoY291bnR5LmdyYW50c1RoaXNZZWFyLmxhbmQgPT09IDEgPyAxIDogMCksIDEsIDQpO1xuICAgICAgY291bnR5LnBhbmljQWZmZWN0ZWQgPSBmYWxzZTtcbiAgICAgIGJ1cy5lbWl0KCdmZWVkYmFjazpzcGF3bicsIHtcbiAgICAgICAgY291bnR5SWQsXG4gICAgICAgIHRleHQ6IGAtJHtkZWJ0RHJvcH0lIERlYnRgLFxuICAgICAgICB0b25lOiAncG9zaXRpdmUnLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgYnVzLmVtaXQoJ3NmeDpwbGF5JywgJ2Z1bmQnKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGZpbGVJbmp1bmN0aW9uKGNvdW50eUlkOiBDb3VudHlJZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY291bnR5ID0gdGhpcy5nZXRDb3VudHkoY291bnR5SWQpO1xuICAgIGlmICghY291bnR5LmFjdGl2ZU9yZGluYW5jZSkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmZ1bmRzIDwgQ09TVFMuaW5qdW5jdGlvbikgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5mdW5kcyAtPSBDT1NUUy5pbmp1bmN0aW9uO1xuICAgIGNvdW50eS5hY3RpdmVPcmRpbmFuY2UgPSBudWxsO1xuICAgIGNvdW50eS5lbmZvcmNlbWVudCA9IGNsYW1wKGNvdW50eS5lbmZvcmNlbWVudCArIDE0LCAwLCAxMDApO1xuICAgIGNvdW50eS52b3RlclR1cm5vdXQgPSBjbGFtcChjb3VudHkudm90ZXJUdXJub3V0ICsgNiwgMCwgMTAwKTtcbiAgICB0aGlzLmluanVuY3Rpb25zV29uICs9IDE7XG5cbiAgICBidXMuZW1pdCgnZmVlZGJhY2s6c3Bhd24nLCB7XG4gICAgICBjb3VudHlJZCxcbiAgICAgIHRleHQ6ICdJTkpVTkNUSU9OIEZJTEVEISBCbGFjayBDb2RlIEJsb2NrZWQnLFxuICAgICAgdG9uZTogJ2xlZ2FsJyxcbiAgICB9KTtcbiAgICBidXMuZW1pdCgnc2Z4OnBsYXknLCAnaW5qdW5jdGlvbicpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgbW9iaWxpemVWb2x1bnRlZXJzKGNvdW50eUlkOiBDb3VudHlJZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY291bnR5ID0gdGhpcy5nZXRDb3VudHkoY291bnR5SWQpO1xuICAgIGlmIChjb3VudHkudm9sdW50ZWVyc01vYmlsaXplZFRoaXNZZWFyIHx8IGNvdW50eS52b2x1bnRlZXJzID49IDQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5mdW5kcyA8IENPU1RTLnZvbHVudGVlcnMpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuZnVuZHMgLT0gQ09TVFMudm9sdW50ZWVycztcbiAgICBjb3VudHkudm9sdW50ZWVycyArPSAxO1xuICAgIGNvdW50eS52b2x1bnRlZXJzTW9iaWxpemVkVGhpc1llYXIgPSB0cnVlO1xuICAgIGNvdW50eS5saXRlcmFjeSA9IGNsYW1wKGNvdW50eS5saXRlcmFjeSArIDQsIDAsIDEwMCk7XG4gICAgY291bnR5LmVuZm9yY2VtZW50ID0gY2xhbXAoY291bnR5LmVuZm9yY2VtZW50ICsgNCwgMCwgMTAwKTtcblxuICAgIGJ1cy5lbWl0KCdmZWVkYmFjazpzcGF3bicsIHtcbiAgICAgIGNvdW50eUlkLFxuICAgICAgdGV4dDogYFZvbHVudGVlcnMgVGllciAke2NvdW50eS52b2x1bnRlZXJzfSFgLFxuICAgICAgdG9uZTogJ3ZvbHVudGVlcicsXG4gICAgfSk7XG4gICAgYnVzLmVtaXQoJ3NmeDpwbGF5JywgJ3ZvbHVudGVlcicpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVllYXIoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIC8vIFJlc29sdmUgY3VycmVudCB5ZWFyIGVmZmVjdHMgb24gZWFjaCBjb3VudHlcbiAgICBjb25zdCByZXBvcnQ6IFR1cm5TdW1tYXJ5SXRlbVtdID0gW107XG4gICAgY29uc3QgbmV4dFllYXIgPSB0aGlzLnllYXIgKyAxO1xuICAgIGNvbnN0IGlzV2l0aGRyYXdhbEVyYSA9IG5leHRZZWFyID49IDE4NzU7XG4gICAgY29uc3QgaXNQYW5pY1llYXIgPSBuZXh0WWVhciA9PT0gMTg3MztcblxuICAgIGxldCBhbnlSb2xsYmFjayA9IGZhbHNlO1xuXG4gICAgZm9yIChjb25zdCBjb3VudHkgb2YgdGhpcy5jb3VudGllcykge1xuICAgICAgY29uc3QgcHJldkxpdCA9IGNvdW50eS5saXRlcmFjeTtcbiAgICAgIGNvbnN0IHByZXZWb3RlID0gY291bnR5LnZvdGVyVHVybm91dDtcbiAgICAgIGNvbnN0IHByZXZEZWJ0ID0gY291bnR5LmRlYnQ7XG4gICAgICBjb25zdCBwcmV2RW5mID0gY291bnR5LmVuZm9yY2VtZW50O1xuICAgICAgY29uc3Qgbm90ZXM6IHN0cmluZ1tdID0gW107XG5cbiAgICAgIC8vIDEuIE5hdHVyYWwgZW5mb3JjZW1lbnQgZXJvc2lvbiAod29yc2UgaWYgTGVnYWwgQWlkIHdhc24ndCBmdW5kZWQgYW5kIHdvcnNlIGluIDE4NzUtMTg3NylcbiAgICAgIGxldCBlbmZEcm9wID0gaXNXaXRoZHJhd2FsRXJhID8gMTMgOiBuZXh0WWVhciA+PSAxODcxID8gOSA6IDY7XG4gICAgICBpZiAoY291bnR5LmdyYW50c1RoaXNZZWFyLmxlZ2FsID4gMCkge1xuICAgICAgICBlbmZEcm9wID0gTWF0aC5tYXgoMiwgZW5mRHJvcCAtIDQpO1xuICAgICAgfVxuICAgICAgaWYgKGNvdW50eS5hY3RpdmVPcmRpbmFuY2UpIHtcbiAgICAgICAgZW5mRHJvcCArPSBjb3VudHkuYWN0aXZlT3JkaW5hbmNlLnNldmVyaXR5O1xuICAgICAgICBub3Rlcy5wdXNoKGBVbmJsb2NrZWQgJHtjb3VudHkuYWN0aXZlT3JkaW5hbmNlLnRpdGxlfSBlcm9kZWQgZW5mb3JjZW1lbnRgKTtcbiAgICAgIH1cbiAgICAgIC8vIFZvbHVudGVlcnMgcHJvdmlkZSBtb2Rlc3QgY2l2aWMgcmVzaWxpZW5jZVxuICAgICAgZW5mRHJvcCA9IE1hdGgubWF4KDEsIGVuZkRyb3AgLSBNYXRoLmZsb29yKGNvdW50eS52b2x1bnRlZXJzICogMS41KSk7XG4gICAgICBjb3VudHkuZW5mb3JjZW1lbnQgPSBjbGFtcChjb3VudHkuZW5mb3JjZW1lbnQgLSBlbmZEcm9wLCAwLCAxMDApO1xuXG4gICAgICAvLyAyLiBWb2x1bnRlZXIgcGFzc2l2ZSBsaXRlcmFjeSBzdXBwb3J0XG4gICAgICBpZiAoY291bnR5LnZvbHVudGVlcnMgPiAwKSB7XG4gICAgICAgIGNvbnN0IHZvbExpdCA9IGNvdW50eS52b2x1bnRlZXJzICogMjtcbiAgICAgICAgY291bnR5LmxpdGVyYWN5ID0gY2xhbXAoY291bnR5LmxpdGVyYWN5ICsgdm9sTGl0LCAwLCAxMDApO1xuICAgICAgICBub3Rlcy5wdXNoKGBWb2x1bnRlZXJzIG1haW50YWluZWQgc2Nob29scyAoKyR7dm9sTGl0fSUgbGl0ZXJhY3kpYCk7XG4gICAgICB9XG5cbiAgICAgIC8vIDMuIFJvbGxiYWNrIGNoZWNrIHdoZW4gZW5mb3JjZW1lbnQgcHJvdGVjdGlvbnMgYXJlIHdlYWsgKDwgNDIpIG9yIG9yZGluYW5jZSBhY3RpdmVcbiAgICAgIGxldCByb2xsZWRCYWNrID0gZmFsc2U7XG4gICAgICBpZiAoY291bnR5LmVuZm9yY2VtZW50IDwgNDIgfHwgY291bnR5LmFjdGl2ZU9yZGluYW5jZSAhPT0gbnVsbCkge1xuICAgICAgICByb2xsZWRCYWNrID0gdHJ1ZTtcbiAgICAgICAgYW55Um9sbGJhY2sgPSB0cnVlO1xuICAgICAgICBjb25zdCBzZXZlcml0eSA9IGNvdW50eS5lbmZvcmNlbWVudCA8IDI4ID8gMiA6IDE7XG4gICAgICAgIGNvbnN0IHZvdGVMb3NzID0gKGNvdW50eS5hY3RpdmVPcmRpbmFuY2UgPyAxMCA6IDcpICogc2V2ZXJpdHk7XG4gICAgICAgIGNvbnN0IGxpdExvc3MgPSBNYXRoLm1heCgwLCA1ICogc2V2ZXJpdHkgLSBjb3VudHkudm9sdW50ZWVycyAqIDIpO1xuICAgICAgICBjb25zdCBkZWJ0Q3JlZXAgPSA2ICogc2V2ZXJpdHk7XG5cbiAgICAgICAgY291bnR5LnZvdGVyVHVybm91dCA9IGNsYW1wKGNvdW50eS52b3RlclR1cm5vdXQgLSB2b3RlTG9zcywgMCwgMTAwKTtcbiAgICAgICAgY291bnR5LmxpdGVyYWN5ID0gY2xhbXAoY291bnR5LmxpdGVyYWN5IC0gbGl0TG9zcywgMCwgMTAwKTtcbiAgICAgICAgY291bnR5LmRlYnQgPSBjbGFtcChjb3VudHkuZGVidCArIGRlYnRDcmVlcCwgMCwgMTAwKTtcbiAgICAgICAgbm90ZXMucHVzaChgQ2l2aWMgcm9sbGJhY2s6IEJhbGxvdCAtJHt2b3RlTG9zc30lLCBEZWJ0ICske2RlYnRDcmVlcH0lYCk7XG5cbiAgICAgICAgYnVzLmVtaXQoJ2ZlZWRiYWNrOnNwYXduJywge1xuICAgICAgICAgIGNvdW50eUlkOiBjb3VudHkuaWQsXG4gICAgICAgICAgdGV4dDogYFJPTExCQUNLISBCYWxsb3QgLSR7dm90ZUxvc3N9JWAsXG4gICAgICAgICAgdG9uZTogJ25lZ2F0aXZlJyxcbiAgICAgICAgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBTdGFibGUgZW5mb3JjZW1lbnQgZW5jb3VyYWdlcyBvcmdhbmljIGNpdmljIGdyb3d0aFxuICAgICAgICBpZiAobmV4dFllYXIgPj0gMTg3MCkge1xuICAgICAgICAgIGNvdW50eS52b3RlclR1cm5vdXQgPSBjbGFtcChjb3VudHkudm90ZXJUdXJub3V0ICsgMywgMCwgMTAwKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoY291bnR5LmNyZWRpdExldmVsID49IDIgJiYgIWlzUGFuaWNZZWFyKSB7XG4gICAgICAgICAgY291bnR5LmRlYnQgPSBjbGFtcChjb3VudHkuZGVidCAtIDIsIDAsIDEwMCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gNC4gRXJhLXNwZWNpZmljIGhpc3RvcmljYWwgc2hvY2tzIGZvciB0aGUgdXBjb21pbmcgeWVhclxuICAgICAgaWYgKG5leHRZZWFyID09PSAxODY3KSB7XG4gICAgICAgIGNvdW50eS5lbmZvcmNlbWVudCA9IGNsYW1wKGNvdW50eS5lbmZvcmNlbWVudCArIDgsIDAsIDEwMCk7XG4gICAgICB9XG4gICAgICBpZiAobmV4dFllYXIgPT09IDE4NzAgJiYgY291bnR5LmVuZm9yY2VtZW50ID49IDUwKSB7XG4gICAgICAgIGNvdW50eS52b3RlclR1cm5vdXQgPSBjbGFtcChjb3VudHkudm90ZXJUdXJub3V0ICsgOCwgMCwgMTAwKTtcbiAgICAgIH1cbiAgICAgIGlmIChpc1BhbmljWWVhcikge1xuICAgICAgICBjb25zdCBwYW5pY1NwaWtlID0gTWF0aC5tYXgoNiwgMTggLSBjb3VudHkuY3JlZGl0TGV2ZWwgKiAzKTtcbiAgICAgICAgY291bnR5LmRlYnQgPSBjbGFtcChjb3VudHkuZGVidCArIHBhbmljU3Bpa2UsIDAsIDEwMCk7XG4gICAgICAgIGNvdW50eS5wYW5pY0FmZmVjdGVkID0gdHJ1ZTtcbiAgICAgICAgbm90ZXMucHVzaChgUGFuaWMgb2YgMTg3MyB0aWdodGVuZWQgY3JlZGl0IChEZWJ0ICske3BhbmljU3Bpa2V9JSlgKTtcbiAgICAgIH0gZWxzZSBpZiAobmV4dFllYXIgPT09IDE4NzQgJiYgY291bnR5LnBhbmljQWZmZWN0ZWQpIHtcbiAgICAgICAgY29uc3QgYWZ0ZXJzaG9jayA9IE1hdGgubWF4KDMsIDggLSBjb3VudHkuY3JlZGl0TGV2ZWwgKiAyKTtcbiAgICAgICAgY291bnR5LmRlYnQgPSBjbGFtcChjb3VudHkuZGVidCArIGFmdGVyc2hvY2ssIDAsIDEwMCk7XG4gICAgICAgIGNvdW50eS5wYW5pY0FmZmVjdGVkID0gZmFsc2U7XG4gICAgICB9XG5cbiAgICAgIC8vIFJlc2V0IHllYXJseSBjb3VudGVyc1xuICAgICAgY291bnR5LnZvbHVudGVlcnNNb2JpbGl6ZWRUaGlzWWVhciA9IGZhbHNlO1xuICAgICAgY291bnR5LmdyYW50c1RoaXNZZWFyID0geyBzY2hvb2w6IDAsIGxlZ2FsOiAwLCBsYW5kOiAwIH07XG5cbiAgICAgIGNvdW50eS5sYXN0WWVhckRlbHRhID0ge1xuICAgICAgICBsaXRlcmFjeTogY291bnR5LmxpdGVyYWN5IC0gcHJldkxpdCxcbiAgICAgICAgdm90ZXJUdXJub3V0OiBjb3VudHkudm90ZXJUdXJub3V0IC0gcHJldlZvdGUsXG4gICAgICAgIGRlYnQ6IGNvdW50eS5kZWJ0IC0gcHJldkRlYnQsXG4gICAgICAgIGVuZm9yY2VtZW50OiBjb3VudHkuZW5mb3JjZW1lbnQgLSBwcmV2RW5mLFxuICAgICAgICByb2xsZWRCYWNrLFxuICAgICAgfTtcblxuICAgICAgcmVwb3J0LnB1c2goe1xuICAgICAgICBjb3VudHlJZDogY291bnR5LmlkLFxuICAgICAgICBjb3VudHlOYW1lOiBjb3VudHkubmFtZSxcbiAgICAgICAgbm90ZXMsXG4gICAgICAgIHJvbGxlZEJhY2ssXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmxhc3RUdXJuUmVwb3J0ID0gcmVwb3J0O1xuXG4gICAgLy8gQ2hlY2sgZW5kIG9mIFJlY29uc3RydWN0aW9uIGVyYSAoYWZ0ZXIgcmVzb2x2aW5nIDE4NzcpXG4gICAgaWYgKHRoaXMueWVhciA+PSBFTkRfWUVBUikge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5hY3RpdmVFdmVudCA9IG51bGw7XG4gICAgICBidXMuZW1pdCgnc2Z4OnBsYXknLCAndHVybicpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBNb3ZlIHRvIG5leHQgeWVhclxuICAgIHRoaXMueWVhciA9IG5leHRZZWFyO1xuICAgIHRoaXMucGFuaWNBY3RpdmUgPSB0aGlzLnllYXIgPT09IDE4NzMgfHwgdGhpcy55ZWFyID09PSAxODc0O1xuICAgIHRoaXMud2l0aGRyYXdhbEFjdGl2ZSA9IHRoaXMueWVhciA+PSAxODc2O1xuXG4gICAgLy8gQ2Fycnkgb3ZlciB1cCB0byAkMjAgdW5zcGVudCBmdW5kcyArIG5ldyBmZWRlcmFsIGFsbG9jYXRpb25cbiAgICBjb25zdCBjYXJyeW92ZXIgPSBNYXRoLm1pbigyMCwgdGhpcy5mdW5kcyk7XG4gICAgY29uc3QgYWxsb2NhdGlvbiA9IEZFREVSQUxfQUxMT0NBVElPTlNbdGhpcy55ZWFyXSA/PyAzMDtcbiAgICB0aGlzLmZ1bmRzID0gY2FycnlvdmVyICsgYWxsb2NhdGlvbjtcblxuICAgIC8vIFNwYXduIEJsYWNrIENvZGUgb3JkaW5hbmNlcyBkZXRlcm1pbmlzdGljYWxseSBvbiBrZXkgeWVhcnNcbiAgICB0aGlzLnNwYXduQmxhY2tDb2Rlc0ZvclllYXIodGhpcy55ZWFyKTtcblxuICAgIC8vIFNob3cgaGlzdG9yaWNhbCBkaXNwYXRjaCBpZiB0aGlzIHllYXIgaGFzIG9uZVxuICAgIHRoaXMuYWN0aXZlRXZlbnQgPSBISVNUT1JJQ0FMX0VWRU5UU1t0aGlzLnllYXJdID8/IG51bGw7XG5cbiAgICBidXMuZW1pdCgnc2Z4OnBsYXknLCBhbnlSb2xsYmFjayB8fCB0aGlzLmFjdGl2ZUV2ZW50Py5pc1BhbmljID8gJ2FsZXJ0JyA6ICd0dXJuJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25CbGFja0NvZGVzRm9yWWVhcih5ZWFyOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBhc3NpZ25PcmRpbmFuY2UgPSAoY291bnR5SWQ6IENvdW50eUlkKTogdm9pZCA9PiB7XG4gICAgICBjb25zdCBjb3VudHkgPSB0aGlzLmdldENvdW50eShjb3VudHlJZCk7XG4gICAgICBpZiAoY291bnR5LmFjdGl2ZU9yZGluYW5jZSkgcmV0dXJuO1xuICAgICAgY29uc3Qgb3JkID0gQkxBQ0tfQ09ERV9PUkRJTkFOQ0VTW3RoaXMub3JkaW5hbmNlQ3Vyc29yICUgQkxBQ0tfQ09ERV9PUkRJTkFOQ0VTLmxlbmd0aF07XG4gICAgICB0aGlzLm9yZGluYW5jZUN1cnNvciArPSAxO1xuICAgICAgY291bnR5LmFjdGl2ZU9yZGluYW5jZSA9IHsgLi4ub3JkIH07XG4gICAgfTtcblxuICAgIGlmICh5ZWFyID09PSAxODY2KSB7XG4gICAgICBhc3NpZ25PcmRpbmFuY2UoJ3JlZF9jbGF5Jyk7XG4gICAgICBhc3NpZ25PcmRpbmFuY2UoJ3BpbmVfcmlkZ2UnKTtcbiAgICB9IGVsc2UgaWYgKHllYXIgPT09IDE4NjkpIHtcbiAgICAgIGFzc2lnbk9yZGluYW5jZSgnbWFnbm9saWEnKTtcbiAgICB9IGVsc2UgaWYgKHllYXIgPT09IDE4NzEpIHtcbiAgICAgIGFzc2lnbk9yZGluYW5jZSgncmVkX2NsYXknKTtcbiAgICAgIGFzc2lnbk9yZGluYW5jZSgnY2VkYXJfYmx1ZmYnKTtcbiAgICB9IGVsc2UgaWYgKHllYXIgPT09IDE4NzQpIHtcbiAgICAgIGFzc2lnbk9yZGluYW5jZSgncGluZV9yaWRnZScpO1xuICAgICAgYXNzaWduT3JkaW5hbmNlKCdtYWdub2xpYScpO1xuICAgIH0gZWxzZSBpZiAoeWVhciA9PT0gMTg3NSkge1xuICAgICAgYXNzaWduT3JkaW5hbmNlKCdyZWRfY2xheScpO1xuICAgIH0gZWxzZSBpZiAoeWVhciA9PT0gMTg3Nikge1xuICAgICAgYXNzaWduT3JkaW5hbmNlKCdjZWRhcl9ibHVmZicpO1xuICAgICAgYXNzaWduT3JkaW5hbmNlKCdtYWdub2xpYScpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGVwQ2xvY2soc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkU2ltU2Vjb25kcyArPSBNYXRoLm1heCgwLCBzZWNvbmRzKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBHYW1lU25hcHNob3Qge1xuICAgIGNvbnN0IGNvdW50ID0gdGhpcy5jb3VudGllcy5sZW5ndGggfHwgMTtcbiAgICBjb25zdCBhdmdMaXRlcmFjeSA9IE1hdGgucm91bmQodGhpcy5jb3VudGllcy5yZWR1Y2UoKHMsIGMpID0+IHMgKyBjLmxpdGVyYWN5LCAwKSAvIGNvdW50KTtcbiAgICBjb25zdCBhdmdWb3RlclR1cm5vdXQgPSBNYXRoLnJvdW5kKHRoaXMuY291bnRpZXMucmVkdWNlKChzLCBjKSA9PiBzICsgYy52b3RlclR1cm5vdXQsIDApIC8gY291bnQpO1xuICAgIGNvbnN0IGF2Z0RlYnQgPSBNYXRoLnJvdW5kKHRoaXMuY291bnRpZXMucmVkdWNlKChzLCBjKSA9PiBzICsgYy5kZWJ0LCAwKSAvIGNvdW50KTtcbiAgICBjb25zdCBhdmdFbmZvcmNlbWVudCA9IE1hdGgucm91bmQodGhpcy5jb3VudGllcy5yZWR1Y2UoKHMsIGMpID0+IHMgKyBjLmVuZm9yY2VtZW50LCAwKSAvIGNvdW50KTtcbiAgICBjb25zdCB0b3RhbFZvbHVudGVlcnMgPSB0aGlzLmNvdW50aWVzLnJlZHVjZSgocywgYykgPT4gcyArIGMudm9sdW50ZWVycywgMCk7XG5cbiAgICBjb25zdCBzY29yZSA9IE1hdGgubWF4KFxuICAgICAgMCxcbiAgICAgIE1hdGgucm91bmQoXG4gICAgICAgIGF2Z0xpdGVyYWN5ICogNCArXG4gICAgICAgICAgYXZnVm90ZXJUdXJub3V0ICogNCArXG4gICAgICAgICAgKDEwMCAtIGF2Z0RlYnQpICogMyArXG4gICAgICAgICAgdGhpcy5pbmp1bmN0aW9uc1dvbiAqIDQ1ICtcbiAgICAgICAgICB0b3RhbFZvbHVudGVlcnMgKiAzMFxuICAgICAgKVxuICAgICk7XG5cbiAgICBjb25zdCB2aWN0b3J5ID0gYXZnTGl0ZXJhY3kgPj0gNTUgJiYgYXZnVm90ZXJUdXJub3V0ID49IDQ1ICYmIGF2Z0RlYnQgPD0gNTA7XG4gICAgbGV0IGxlZ2FjeUdyYWRlID0gJ0ZyYWdpbGUgR2FpbnMnO1xuICAgIGxldCBsZWdhY3lTdW1tYXJ5ID1cbiAgICAgICdGZWRlcmFsIHdpdGhkcmF3YWwgbGVmdCBzZXZlcmFsIGNvdW50aWVzIGV4cG9zZWQgdG8gZGVidCB0cmFwcyBhbmQgcm9sbGJhY2ssIHRob3VnaCBwb2NrZXRzIG9mIGxpdGVyYWN5IGVuZHVyZS4nO1xuXG4gICAgaWYgKHNjb3JlID49IDk1MCAmJiB2aWN0b3J5KSB7XG4gICAgICBsZWdhY3lHcmFkZSA9ICdFbmR1cmluZyBDaXZpYyBGb3VuZGF0aW9uJztcbiAgICAgIGxlZ2FjeVN1bW1hcnkgPVxuICAgICAgICAnQWdhaW5zdCBCbGFjayBDb2RlcywgYmFua2luZyBwYW5pY3MsIGFuZCBmZWRlcmFsIHdpdGhkcmF3YWwsIHlvdXIgc2Nob29saG91c2VzLCBsZWdhbCBwcmVjZWRlbnRzLCBhbmQgY29tbXVuaXR5IHZvbHVudGVlciBuZXR3b3JrcyBmb3JnZWQgYSByZXNpbGllbnQgY2l2aWMgbGVnYWN5Lic7XG4gICAgfSBlbHNlIGlmICh2aWN0b3J5KSB7XG4gICAgICBsZWdhY3lHcmFkZSA9ICdSZXNpbGllbnQgQ29tbXVuaXRpZXMnO1xuICAgICAgbGVnYWN5U3VtbWFyeSA9XG4gICAgICAgICdZb3VyIGJhbGFuY2VkIGludmVzdG1lbnRzIGluIHNjaG9vbHMsIGNvdXJ0cywgYW5kIGNyZWRpdCByZWxpZWYgaGVscGVkIGZhbWlsaWVzIHdlYXRoZXIgdGhlIFBhbmljIG9mIDE4NzMgYW5kIHJldGFpbiB2aXRhbCBjb21tdW5pdHkgaW5zdGl0dXRpb25zIGFmdGVyIDE4NzcuJztcbiAgICB9IGVsc2UgaWYgKHNjb3JlID49IDYyMCkge1xuICAgICAgbGVnYWN5R3JhZGUgPSAnQ29udGVzdGVkIExlZ2FjeSc7XG4gICAgICBsZWdhY3lTdW1tYXJ5ID1cbiAgICAgICAgJ0RlZGljYXRlZCB0ZWFjaGVycyBhbmQgbG9jYWwgdm9sdW50ZWVycyBwcmVzZXJ2ZWQgbWVhbmluZ2Z1bCBsaXRlcmFjeSwgYnV0IHdhbmluZyBmZWRlcmFsIGVuZm9yY2VtZW50IGFsbG93ZWQgaGVhdnkgYmFsbG90IHJvbGxiYWNrIGFuZCBzaGFyZWNyb3BwaW5nIGRlYnQuJztcbiAgICB9XG5cbiAgICBjb25zdCBsaXZlcyA9IGF2Z0VuZm9yY2VtZW50ID49IDYwID8gMyA6IGF2Z0VuZm9yY2VtZW50ID49IDM1ID8gMiA6IDE7XG4gICAgY29uc3Qgc2VsZWN0ZWQgPSB0aGlzLmdldENvdW50eSh0aGlzLnNlbGVjdGVkQ291bnR5SWQpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICB5ZWFyOiB0aGlzLnllYXIsXG4gICAgICBzdGFydFllYXI6IFNUQVJUX1lFQVIsXG4gICAgICBlbmRZZWFyOiBFTkRfWUVBUixcbiAgICAgIGVyYUxhYmVsOiBnZXRFcmFMYWJlbEZvclllYXIodGhpcy55ZWFyKSxcbiAgICAgIGFtZW5kbWVudExhYmVsOiBnZXRBbWVuZG1lbnRMYWJlbEZvclllYXIodGhpcy55ZWFyKSxcbiAgICAgIGZ1bmRzOiB0aGlzLmZ1bmRzLFxuICAgICAgbmV4dFllYXJBbGxvY2F0aW9uOiBGRURFUkFMX0FMTE9DQVRJT05TW3RoaXMueWVhciArIDFdID8/IDAsXG4gICAgICBzZWxlY3RlZENvdW50eUlkOiB0aGlzLnNlbGVjdGVkQ291bnR5SWQsXG4gICAgICBjb3VudGllczogdGhpcy5jb3VudGllcy5tYXAoKGMpID0+ICh7XG4gICAgICAgIC4uLmMsXG4gICAgICAgIGdyYW50c1RoaXNZZWFyOiB7IC4uLmMuZ3JhbnRzVGhpc1llYXIgfSxcbiAgICAgICAgYWN0aXZlT3JkaW5hbmNlOiBjLmFjdGl2ZU9yZGluYW5jZSA/IHsgLi4uYy5hY3RpdmVPcmRpbmFuY2UgfSA6IG51bGwsXG4gICAgICAgIGxhc3RZZWFyRGVsdGE6IHsgLi4uYy5sYXN0WWVhckRlbHRhIH0sXG4gICAgICB9KSksXG4gICAgICBhdmdMaXRlcmFjeSxcbiAgICAgIGF2Z1ZvdGVyVHVybm91dCxcbiAgICAgIGF2Z0RlYnQsXG4gICAgICBhdmdFbmZvcmNlbWVudCxcbiAgICAgIHRvdGFsVm9sdW50ZWVycyxcbiAgICAgIGluanVuY3Rpb25zV29uOiB0aGlzLmluanVuY3Rpb25zV29uLFxuICAgICAgc2Nob29sc0Z1bmRlZDogdGhpcy5zY2hvb2xzRnVuZGVkLFxuICAgICAgc2NvcmUsXG4gICAgICBsaXZlcyxcbiAgICAgIHBhbmljQWN0aXZlOiB0aGlzLnBhbmljQWN0aXZlLFxuICAgICAgd2l0aGRyYXdhbEFjdGl2ZTogdGhpcy53aXRoZHJhd2FsQWN0aXZlLFxuICAgICAgYWN0aXZlRXZlbnQ6IHRoaXMuYWN0aXZlRXZlbnQgPyB7IC4uLnRoaXMuYWN0aXZlRXZlbnQgfSA6IG51bGwsXG4gICAgICBsYXN0VHVyblJlcG9ydDogdGhpcy5sYXN0VHVyblJlcG9ydC5tYXAoKHIpID0+ICh7IC4uLnIsIG5vdGVzOiBbLi4uci5ub3Rlc10gfSkpLFxuICAgICAgbGVnYWN5R3JhZGUsXG4gICAgICBsZWdhY3lTdW1tYXJ5LFxuICAgICAgdmljdG9yeSxcbiAgICAgIG11dGVkOiB0aGlzLm11dGVkLFxuICAgICAgZWxhcHNlZFNpbVNlY29uZHM6IHRoaXMuZWxhcHNlZFNpbVNlY29uZHMsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgY291bnR5SWQ6IHNlbGVjdGVkLmlkLFxuICAgICAgICB4OiBNYXRoLnJvdW5kKHNlbGVjdGVkLm1hcFggKiAyMDQ4KSxcbiAgICAgICAgeTogTWF0aC5yb3VuZChzZWxlY3RlZC5tYXBZICogMTAyNCksXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGVtaXRTdGF0ZSgpOiB2b2lkIHtcbiAgICBidXMuZW1pdCgnc3RhdGU6Y2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBidXMgfSBmcm9tICcuLi9ldmVudHMnO1xuaW1wb3J0IHsgQ09TVFMgfSBmcm9tICcuLi9zaW0vZGF0YSc7XG5pbXBvcnQgeyBHYW1lU2ltdWxhdGlvbiwgZ2V0UGxhcXVlQ29uZGl0aW9uIH0gZnJvbSAnLi4vc2ltL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgU291bmRNYW5hZ2VyIH0gZnJvbSAnLi4vYXVkaW8vc291bmRNYW5hZ2VyJztcbmltcG9ydCB0eXBlIHsgQ291bnR5SWQsIEdhbWVTbmFwc2hvdCwgUGlsbGFyVHlwZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZnVuY3Rpb24gYnlJZDxUIGV4dGVuZHMgSFRNTEVsZW1lbnQ+KGlkOiBzdHJpbmcpOiBUIHtcbiAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk7XG4gIGlmICghZWwpIHRocm93IG5ldyBFcnJvcihgTWlzc2luZyBIVUQgZWxlbWVudCAjJHtpZH1gKTtcbiAgcmV0dXJuIGVsIGFzIFQ7XG59XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IEdhbWVTaW11bGF0aW9uO1xuICBwcml2YXRlIHNvdW5kOiBTb3VuZE1hbmFnZXI7XG5cbiAgLy8gT3ZlcmxheXNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBieUlkPEhUTUxFbGVtZW50PigndGl0bGUtb3ZlcmxheScpO1xuICBwcml2YXRlIGh1ZFJvb3QgPSBieUlkPEhUTUxFbGVtZW50PignaHVkLXJvb3QnKTtcbiAgcHJpdmF0ZSBldmVudE1vZGFsID0gYnlJZDxIVE1MRWxlbWVudD4oJ2V2ZW50LW1vZGFsJyk7XG4gIHByaXZhdGUgc3VtbWFyeU1vZGFsID0gYnlJZDxIVE1MRWxlbWVudD4oJ3N1bW1hcnktbW9kYWwnKTtcblxuICAvLyBUb3AgYmFyIGVsZW1lbnRzXG4gIHByaXZhdGUgZWxZZWFyID0gYnlJZDxIVE1MRWxlbWVudD4oJ2h1ZC15ZWFyJyk7XG4gIHByaXZhdGUgZWxFcmEgPSBieUlkPEhUTUxFbGVtZW50PignaHVkLWVyYScpO1xuICBwcml2YXRlIGVsRnVuZHMgPSBieUlkPEhUTUxFbGVtZW50PignaHVkLWZ1bmRzJyk7XG4gIHByaXZhdGUgZWxMaXQgPSBieUlkPEhUTUxFbGVtZW50PignaHVkLWxpdCcpO1xuICBwcml2YXRlIGVsVm90ZSA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdodWQtdm90ZScpO1xuICBwcml2YXRlIGVsRGVidCA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdodWQtZGVidCcpO1xuICBwcml2YXRlIGVsRW5mID0gYnlJZDxIVE1MRWxlbWVudD4oJ2h1ZC1lbmYnKTtcbiAgcHJpdmF0ZSBlbEJ0bk5leHRZZWFyID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1uZXh0LXllYXInKTtcbiAgcHJpdmF0ZSBlbEJ0bk11dGUgPSBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYnRuLW11dGUnKTtcbiAgcHJpdmF0ZSBlbEFsZXJ0QmFubmVyID0gYnlJZDxIVE1MRWxlbWVudD4oJ2h1ZC1hbGVydC1iYW5uZXInKTtcblxuICAvLyBDb3VudHkgbGVkZ2VyIGVsZW1lbnRzXG4gIHByaXZhdGUgZWxDb3VudHlUYWJzID0gYnlJZDxIVE1MRWxlbWVudD4oJ2NvdW50eS10YWJzJyk7XG4gIHByaXZhdGUgZWxDb3VudHlOYW1lID0gYnlJZDxIVE1MRWxlbWVudD4oJ2NvdW50eS1uYW1lJyk7XG4gIHByaXZhdGUgZWxDb3VudHlSZWdpb24gPSBieUlkPEhUTUxFbGVtZW50PignY291bnR5LXJlZ2lvbicpO1xuICBwcml2YXRlIGVsQ291bnR5RGVzYyA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdjb3VudHktZGVzYycpO1xuICBwcml2YXRlIGVsUGxhcXVlU3RhdHVzID0gYnlJZDxIVE1MRWxlbWVudD4oJ2NvdW50eS1wbGFxdWUtc3RhdHVzJyk7XG4gIHByaXZhdGUgZWxCYXJMaXQgPSBieUlkPEhUTUxFbGVtZW50PignYmFyLWxpdCcpO1xuICBwcml2YXRlIGVsVmFsTGl0ID0gYnlJZDxIVE1MRWxlbWVudD4oJ3ZhbC1saXQnKTtcbiAgcHJpdmF0ZSBlbEJhclZvdGUgPSBieUlkPEhUTUxFbGVtZW50PignYmFyLXZvdGUnKTtcbiAgcHJpdmF0ZSBlbFZhbFZvdGUgPSBieUlkPEhUTUxFbGVtZW50PigndmFsLXZvdGUnKTtcbiAgcHJpdmF0ZSBlbEJhckRlYnQgPSBieUlkPEhUTUxFbGVtZW50PignYmFyLWRlYnQnKTtcbiAgcHJpdmF0ZSBlbFZhbERlYnQgPSBieUlkPEhUTUxFbGVtZW50PigndmFsLWRlYnQnKTtcbiAgcHJpdmF0ZSBlbEJhckVuZiA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdiYXItZW5mJyk7XG4gIHByaXZhdGUgZWxWYWxFbmYgPSBieUlkPEhUTUxFbGVtZW50PigndmFsLWVuZicpO1xuICBwcml2YXRlIGVsVm9sQ291bnQgPSBieUlkPEhUTUxFbGVtZW50PigndmFsLXZvbCcpO1xuXG4gIC8vIE9yZGluYW5jZSAvIGFjdGlvbiBidXR0b25zXG4gIHByaXZhdGUgZWxPcmRpbmFuY2VCb3ggPSBieUlkPEhUTUxFbGVtZW50Pignb3JkaW5hbmNlLWJveCcpO1xuICBwcml2YXRlIGVsT3JkaW5hbmNlVGl0bGUgPSBieUlkPEhUTUxFbGVtZW50Pignb3JkaW5hbmNlLXRpdGxlJyk7XG4gIHByaXZhdGUgZWxPcmRpbmFuY2VEZXNjID0gYnlJZDxIVE1MRWxlbWVudD4oJ29yZGluYW5jZS1kZXNjJyk7XG4gIHByaXZhdGUgZWxCdG5Jbmp1bmN0aW9uID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1pbmp1bmN0aW9uJyk7XG4gIHByaXZhdGUgZWxCdG5TY2hvb2wgPSBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYnRuLWZ1bmQtc2Nob29sJyk7XG4gIHByaXZhdGUgZWxCdG5MZWdhbCA9IGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tZnVuZC1sZWdhbCcpO1xuICBwcml2YXRlIGVsQnRuTGFuZCA9IGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tZnVuZC1sYW5kJyk7XG4gIHByaXZhdGUgZWxCdG5Wb2x1bnRlZXIgPSBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYnRuLXZvbHVudGVlcicpO1xuXG4gIC8vIEV2ZW50IG1vZGFsIGVsZW1lbnRzXG4gIHByaXZhdGUgZWxFdmVudFllYXIgPSBieUlkPEhUTUxFbGVtZW50PignZXZlbnQteWVhcicpO1xuICBwcml2YXRlIGVsRXZlbnRCYWRnZSA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdldmVudC1iYWRnZScpO1xuICBwcml2YXRlIGVsRXZlbnRUaXRsZSA9IGJ5SWQ8SFRNTEVsZW1lbnQ+KCdldmVudC10aXRsZScpO1xuICBwcml2YXRlIGVsRXZlbnRTdW1tYXJ5ID0gYnlJZDxIVE1MRWxlbWVudD4oJ2V2ZW50LXN1bW1hcnknKTtcbiAgcHJpdmF0ZSBlbEV2ZW50RWZmZWN0ID0gYnlJZDxIVE1MRWxlbWVudD4oJ2V2ZW50LWVmZmVjdCcpO1xuICBwcml2YXRlIGVsQnRuRGlzbWlzc0V2ZW50ID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1kaXNtaXNzLWV2ZW50Jyk7XG5cbiAgLy8gU3VtbWFyeSBtb2RhbCBlbGVtZW50c1xuICBwcml2YXRlIGVsU3VtbWFyeUdyYWRlID0gYnlJZDxIVE1MRWxlbWVudD4oJ3N1bW1hcnktZ3JhZGUnKTtcbiAgcHJpdmF0ZSBlbFN1bW1hcnlEZXNjID0gYnlJZDxIVE1MRWxlbWVudD4oJ3N1bW1hcnktZGVzYycpO1xuICBwcml2YXRlIGVsU3VtbWFyeVNjb3JlID0gYnlJZDxIVE1MRWxlbWVudD4oJ3N1bW1hcnktc2NvcmUnKTtcbiAgcHJpdmF0ZSBlbFN1bW1hcnlMaXQgPSBieUlkPEhUTUxFbGVtZW50Pignc3VtbWFyeS1saXQnKTtcbiAgcHJpdmF0ZSBlbFN1bW1hcnlWb3RlID0gYnlJZDxIVE1MRWxlbWVudD4oJ3N1bW1hcnktdm90ZScpO1xuICBwcml2YXRlIGVsU3VtbWFyeURlYnQgPSBieUlkPEhUTUxFbGVtZW50Pignc3VtbWFyeS1kZWJ0Jyk7XG4gIHByaXZhdGUgZWxTdW1tYXJ5SW5qID0gYnlJZDxIVE1MRWxlbWVudD4oJ3N1bW1hcnktaW5qJyk7XG4gIHByaXZhdGUgZWxTdW1tYXJ5Vm9sID0gYnlJZDxIVE1MRWxlbWVudD4oJ3N1bW1hcnktdm9sJyk7XG5cbiAgcHJpdmF0ZSBsYXRlc3RTbmFwc2hvdDogR2FtZVNuYXBzaG90IHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBHYW1lU2ltdWxhdGlvbiwgc291bmQ6IFNvdW5kTWFuYWdlcikge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuc291bmQgPSBzb3VuZDtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICBidXMub24oJ3N0YXRlOmNoYW5nZWQnLCAoc25hcCkgPT4gdGhpcy5yZW5kZXIoc25hcCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0QnRuID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1zdGFydCcpO1xuICAgIHN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYnVzLmVtaXQoJ2F1ZGlvOnVubG9jaycpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG5cbiAgICBjb25zdCByZXN0YXJ0QnRuID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1yZXN0YXJ0Jyk7XG4gICAgcmVzdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGJ1cy5lbWl0KCdhdWRpbzp1bmxvY2snKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5lbEJ0bkRpc21pc3NFdmVudC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGJ1cy5lbWl0KCdhdWRpbzp1bmxvY2snKTtcbiAgICAgIHRoaXMuc2ltLmRpc21pc3NFdmVudCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5lbEJ0bk5leHRZZWFyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYnVzLmVtaXQoJ2F1ZGlvOnVubG9jaycpO1xuICAgICAgdGhpcy5zaW0uYWR2YW5jZVllYXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZWxCdG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc2ltLnNldE11dGVkKG11dGVkKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGJpbmRGdW5kID0gKGJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQsIHBpbGxhcjogUGlsbGFyVHlwZSk6IHZvaWQgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBidXMuZW1pdCgnYXVkaW86dW5sb2NrJyk7XG4gICAgICAgIGlmICghdGhpcy5sYXRlc3RTbmFwc2hvdCkgcmV0dXJuO1xuICAgICAgICB0aGlzLnNpbS5mdW5kUGlsbGFyKHRoaXMubGF0ZXN0U25hcHNob3Quc2VsZWN0ZWRDb3VudHlJZCwgcGlsbGFyKTtcbiAgICAgIH0pO1xuICAgIH07XG5cbiAgICBiaW5kRnVuZCh0aGlzLmVsQnRuU2Nob29sLCAnc2Nob29sJyk7XG4gICAgYmluZEZ1bmQodGhpcy5lbEJ0bkxlZ2FsLCAnbGVnYWwnKTtcbiAgICBiaW5kRnVuZCh0aGlzLmVsQnRuTGFuZCwgJ2xhbmQnKTtcblxuICAgIHRoaXMuZWxCdG5Jbmp1bmN0aW9uLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgYnVzLmVtaXQoJ2F1ZGlvOnVubG9jaycpO1xuICAgICAgaWYgKCF0aGlzLmxhdGVzdFNuYXBzaG90KSByZXR1cm47XG4gICAgICB0aGlzLnNpbS5maWxlSW5qdW5jdGlvbih0aGlzLmxhdGVzdFNuYXBzaG90LnNlbGVjdGVkQ291bnR5SWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5lbEJ0blZvbHVudGVlci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGJ1cy5lbWl0KCdhdWRpbzp1bmxvY2snKTtcbiAgICAgIGlmICghdGhpcy5sYXRlc3RTbmFwc2hvdCkgcmV0dXJuO1xuICAgICAgdGhpcy5zaW0ubW9iaWxpemVWb2x1bnRlZXJzKHRoaXMubGF0ZXN0U25hcHNob3Quc2VsZWN0ZWRDb3VudHlJZCk7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgKEVudGVyL1NwYWNlIHRvIHN0YXJ0IG9yIGRpc21pc3MgZGlzcGF0Y2g7IDEtNCB0byBzd2l0Y2ggY291bnRpZXMpXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgY29uc3Qgc25hcCA9IHRoaXMubGF0ZXN0U25hcHNob3Q7XG4gICAgICBpZiAoIXNuYXApIHJldHVybjtcblxuICAgICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnICYmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGJ1cy5lbWl0KCdhdWRpbzp1bmxvY2snKTtcbiAgICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHNuYXAuc2NyZWVuID09PSAncGxheWluZycgJiYgc25hcC5hY3RpdmVFdmVudCAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJyB8fCBlLmtleSA9PT0gJ0VzY2FwZScpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0uZGlzbWlzc0V2ZW50KCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHNuYXAuc2NyZWVuID09PSAncGxheWluZycgJiYgIXNuYXAuYWN0aXZlRXZlbnQpIHtcbiAgICAgICAgY29uc3QgaWR4ID0gTnVtYmVyKGUua2V5KSAtIDE7XG4gICAgICAgIGlmIChpZHggPj0gMCAmJiBpZHggPCBzbmFwLmNvdW50aWVzLmxlbmd0aCkge1xuICAgICAgICAgIHRoaXMuc2ltLnNlbGVjdENvdW50eShzbmFwLmNvdW50aWVzW2lkeF0uaWQpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBjdXJJZHggPSBzbmFwLmNvdW50aWVzLmZpbmRJbmRleCgoYykgPT4gYy5pZCA9PT0gc25hcC5zZWxlY3RlZENvdW50eUlkKTtcbiAgICAgICAgaWYgKGN1cklkeCA+PSAwKSB7XG4gICAgICAgICAgY29uc3QgayA9IGUua2V5LnRvTG93ZXJDYXNlKCk7XG4gICAgICAgICAgaWYgKGsgPT09ICdhcnJvd3JpZ2h0JyB8fCBrID09PSAnZCcpIHtcbiAgICAgICAgICAgIHRoaXMuc2ltLnNlbGVjdENvdW50eShzbmFwLmNvdW50aWVzWyhjdXJJZHggKyAxKSAlIHNuYXAuY291bnRpZXMubGVuZ3RoXS5pZCk7XG4gICAgICAgICAgfSBlbHNlIGlmIChrID09PSAnYXJyb3dsZWZ0JyB8fCBrID09PSAnYScpIHtcbiAgICAgICAgICAgIHRoaXMuc2ltLnNlbGVjdENvdW50eShzbmFwLmNvdW50aWVzWyhjdXJJZHggKyBzbmFwLmNvdW50aWVzLmxlbmd0aCAtIDEpICUgc25hcC5jb3VudGllcy5sZW5ndGhdLmlkKTtcbiAgICAgICAgICB9IGVsc2UgaWYgKGsgPT09ICdhcnJvd2Rvd24nIHx8IGsgPT09ICdzJyB8fCBrID09PSAnYXJyb3d1cCcgfHwgayA9PT0gJ3cnKSB7XG4gICAgICAgICAgICB0aGlzLnNpbS5zZWxlY3RDb3VudHkoc25hcC5jb3VudGllc1soY3VySWR4ICsgMikgJSBzbmFwLmNvdW50aWVzLmxlbmd0aF0uaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcihzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLmxhdGVzdFNuYXBzaG90ID0gc25hcDtcblxuICAgIC8vIFNjcmVlbiB2aXNpYmlsaXR5XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc25hcC5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMuaHVkUm9vdC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzbmFwLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKTtcbiAgICB0aGlzLnN1bW1hcnlNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzbmFwLnNjcmVlbiAhPT0gJ2dhbWVvdmVyJyk7XG5cbiAgICBjb25zdCBzaG93RXZlbnQgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHNuYXAuYWN0aXZlRXZlbnQgIT09IG51bGw7XG4gICAgdGhpcy5ldmVudE1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzaG93RXZlbnQpO1xuXG4gICAgLy8gVG9wIGJhclxuICAgIHRoaXMuZWxZZWFyLnRleHRDb250ZW50ID0gYCR7c25hcC55ZWFyfWA7XG4gICAgdGhpcy5lbEVyYS50ZXh0Q29udGVudCA9IGAke3NuYXAuYW1lbmRtZW50TGFiZWx9IEFtZW5kLiBcdTAwQjcgJHtzbmFwLmVyYUxhYmVsfWA7XG4gICAgdGhpcy5lbEZ1bmRzLnRleHRDb250ZW50ID0gYCQke3NuYXAuZnVuZHN9YDtcbiAgICB0aGlzLmVsTGl0LnRleHRDb250ZW50ID0gYCR7c25hcC5hdmdMaXRlcmFjeX0lYDtcbiAgICB0aGlzLmVsVm90ZS50ZXh0Q29udGVudCA9IGAke3NuYXAuYXZnVm90ZXJUdXJub3V0fSVgO1xuICAgIHRoaXMuZWxEZWJ0LnRleHRDb250ZW50ID0gYCR7c25hcC5hdmdEZWJ0fSVgO1xuICAgIHRoaXMuZWxFbmYudGV4dENvbnRlbnQgPSBgJHtzbmFwLmF2Z0VuZm9yY2VtZW50fSVgO1xuICAgIHRoaXMuZWxCdG5OZXh0WWVhci50ZXh0Q29udGVudCA9IHNuYXAueWVhciA+PSBzbmFwLmVuZFllYXIgPyAnQ29uY2x1ZGUgMTg3NyBcdTIxOTInIDogYEFkdmFuY2UgdG8gJHtzbmFwLnllYXIgKyAxfSBcdTIxOTJgO1xuICAgIHRoaXMuZWxCdG5NdXRlLnRleHRDb250ZW50ID0gc25hcC5tdXRlZCA/ICdBdWRpbzogT2ZmJyA6ICdBdWRpbzogT24nO1xuICAgIHRoaXMuZWxCdG5NdXRlLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJywgU3RyaW5nKHNuYXAubXV0ZWQpKTtcblxuICAgIC8vIEdsb2JhbCBlcmEgYWxlcnQgc3RyaXAgKEVjb25vbWljIFBhbmljIG9yIEZlZGVyYWwgV2l0aGRyYXdhbClcbiAgICBpZiAoc25hcC5wYW5pY0FjdGl2ZSkge1xuICAgICAgdGhpcy5lbEFsZXJ0QmFubmVyLnRleHRDb250ZW50ID0gJ1BBTklDIE9GIDE4NzM6IFJlZ2lvbmFsIGJhbmsgY3Jhc2ggdGlnaHRlbmluZyBjcmVkaXQgJiBzcGlraW5nIHNoYXJlY3JvcHBpbmcgZGVidCEnO1xuICAgICAgdGhpcy5lbEFsZXJ0QmFubmVyLmNsYXNzTmFtZSA9ICdhbGVydC1iYW5uZXIgcGFuaWMnO1xuICAgIH0gZWxzZSBpZiAoc25hcC53aXRoZHJhd2FsQWN0aXZlKSB7XG4gICAgICB0aGlzLmVsQWxlcnRCYW5uZXIudGV4dENvbnRlbnQgPSAnRkVERVJBTCBXSVRIRFJBV0FMOiBGdW5kaW5nICYgZW5mb3JjZW1lbnQgd2FuaW5nIFx1MjAxNCBwcm90ZWN0IGdhaW5zIHdpdGggaW5qdW5jdGlvbnMgJiB2b2x1bnRlZXJzISc7XG4gICAgICB0aGlzLmVsQWxlcnRCYW5uZXIuY2xhc3NOYW1lID0gJ2FsZXJ0LWJhbm5lciB3aXRoZHJhd2FsJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbEFsZXJ0QmFubmVyLmNsYXNzTmFtZSA9ICdhbGVydC1iYW5uZXIgaGlkZGVuJztcbiAgICB9XG5cbiAgICAvLyBDb3VudHkgcXVpY2stc3dpdGNoIHRhYnMgaW5zaWRlIGxlZGdlclxuICAgIHRoaXMucmVuZGVyQ291bnR5VGFicyhzbmFwKTtcblxuICAgIC8vIFNlbGVjdGVkIGNvdW50eSBkZXRhaWxzXG4gICAgY29uc3QgY291bnR5ID0gc25hcC5jb3VudGllcy5maW5kKChjKSA9PiBjLmlkID09PSBzbmFwLnNlbGVjdGVkQ291bnR5SWQpID8/IHNuYXAuY291bnRpZXNbMF07XG4gICAgaWYgKGNvdW50eSkge1xuICAgICAgdGhpcy5lbENvdW50eU5hbWUudGV4dENvbnRlbnQgPSBjb3VudHkubmFtZTtcbiAgICAgIHRoaXMuZWxDb3VudHlSZWdpb24udGV4dENvbnRlbnQgPSBjb3VudHkucmVnaW9uVGFnO1xuICAgICAgdGhpcy5lbENvdW50eURlc2MudGV4dENvbnRlbnQgPSBjb3VudHkuZGVzY3JpcHRpb247XG5cbiAgICAgIGNvbnN0IHBsYXF1ZUNvbmQgPSBnZXRQbGFxdWVDb25kaXRpb24oY291bnR5LmVuZm9yY2VtZW50KTtcbiAgICAgIGNvbnN0IHBsYXF1ZUxhYmVscyA9IFtcbiAgICAgICAgYCR7c25hcC5hbWVuZG1lbnRMYWJlbH0gUGxhcXVlOiBHbGVhbWluZyBCcmFzc2AsXG4gICAgICAgIGAke3NuYXAuYW1lbmRtZW50TGFiZWx9IFBsYXF1ZTogVGFybmlzaGVkYCxcbiAgICAgICAgYCR7c25hcC5hbWVuZG1lbnRMYWJlbH0gUGxhcXVlOiBDcmFja2VkIChSb2xsYmFjayEpYCxcbiAgICAgIF07XG4gICAgICBjb25zdCBwbGFxdWVDbGFzc2VzID0gWydwbGFxdWUtcGlsbCBnbGVhbWluZycsICdwbGFxdWUtcGlsbCB0YXJuaXNoZWQnLCAncGxhcXVlLXBpbGwgY3JhY2tlZCddO1xuICAgICAgdGhpcy5lbFBsYXF1ZVN0YXR1cy50ZXh0Q29udGVudCA9IHBsYXF1ZUxhYmVsc1twbGFxdWVDb25kXTtcbiAgICAgIHRoaXMuZWxQbGFxdWVTdGF0dXMuY2xhc3NOYW1lID0gcGxhcXVlQ2xhc3Nlc1twbGFxdWVDb25kXTtcblxuICAgICAgdGhpcy5lbEJhckxpdC5zdHlsZS53aWR0aCA9IGAke2NvdW50eS5saXRlcmFjeX0lYDtcbiAgICAgIHRoaXMuZWxWYWxMaXQudGV4dENvbnRlbnQgPSBgJHtjb3VudHkubGl0ZXJhY3l9JWA7XG4gICAgICB0aGlzLmVsQmFyVm90ZS5zdHlsZS53aWR0aCA9IGAke2NvdW50eS52b3RlclR1cm5vdXR9JWA7XG4gICAgICB0aGlzLmVsVmFsVm90ZS50ZXh0Q29udGVudCA9IGAke2NvdW50eS52b3RlclR1cm5vdXR9JWA7XG4gICAgICB0aGlzLmVsQmFyRGVidC5zdHlsZS53aWR0aCA9IGAke2NvdW50eS5kZWJ0fSVgO1xuICAgICAgdGhpcy5lbFZhbERlYnQudGV4dENvbnRlbnQgPSBgJHtjb3VudHkuZGVidH0lYDtcbiAgICAgIHRoaXMuZWxCYXJFbmYuc3R5bGUud2lkdGggPSBgJHtjb3VudHkuZW5mb3JjZW1lbnR9JWA7XG4gICAgICB0aGlzLmVsVmFsRW5mLnRleHRDb250ZW50ID0gYCR7Y291bnR5LmVuZm9yY2VtZW50fSVgO1xuICAgICAgdGhpcy5lbFZvbENvdW50LnRleHRDb250ZW50ID0gYFRpZXIgJHtjb3VudHkudm9sdW50ZWVyc30gLyA0YDtcblxuICAgICAgLy8gQWN0aXZlIEJsYWNrIENvZGUgb3JkaW5hbmNlIGJveFxuICAgICAgaWYgKGNvdW50eS5hY3RpdmVPcmRpbmFuY2UpIHtcbiAgICAgICAgdGhpcy5lbE9yZGluYW5jZUJveC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgICAgdGhpcy5lbE9yZGluYW5jZVRpdGxlLnRleHRDb250ZW50ID0gYEJsYWNrIENvZGU6ICR7Y291bnR5LmFjdGl2ZU9yZGluYW5jZS50aXRsZX1gO1xuICAgICAgICB0aGlzLmVsT3JkaW5hbmNlRGVzYy50ZXh0Q29udGVudCA9IGNvdW50eS5hY3RpdmVPcmRpbmFuY2UuZGVzY3JpcHRpb247XG4gICAgICAgIHRoaXMuZWxCdG5Jbmp1bmN0aW9uLmRpc2FibGVkID0gc25hcC5mdW5kcyA8IENPU1RTLmluanVuY3Rpb247XG4gICAgICAgIHRoaXMuZWxCdG5Jbmp1bmN0aW9uLnRleHRDb250ZW50ID0gYEZpbGUgRmVkZXJhbCBJbmp1bmN0aW9uICgkJHtDT1NUUy5pbmp1bmN0aW9ufSlgO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5lbE9yZGluYW5jZUJveC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIH1cblxuICAgICAgLy8gUGlsbGFyIGJ1dHRvbnNcbiAgICAgIHRoaXMuZWxCdG5TY2hvb2wuZGlzYWJsZWQgPSBzbmFwLmZ1bmRzIDwgQ09TVFMuc2Nob29sIHx8IGNvdW50eS5ncmFudHNUaGlzWWVhci5zY2hvb2wgPj0gMjtcbiAgICAgIHRoaXMuZWxCdG5TY2hvb2wucXVlcnlTZWxlY3RvcignLmJ0bi1zdWInKSEudGV4dENvbnRlbnQgPVxuICAgICAgICBjb3VudHkuZ3JhbnRzVGhpc1llYXIuc2Nob29sID49IDJcbiAgICAgICAgICA/ICdNYXggZnVuZGVkIHRoaXMgeWVhcidcbiAgICAgICAgICA6IGArJHs5ICsgY291bnR5LnZvbHVudGVlcnMgKiAyfSUgTGl0ZXJhY3kgXHUwMEI3ICQke0NPU1RTLnNjaG9vbH1gO1xuXG4gICAgICB0aGlzLmVsQnRuTGVnYWwuZGlzYWJsZWQgPSBzbmFwLmZ1bmRzIDwgQ09TVFMubGVnYWwgfHwgY291bnR5LmdyYW50c1RoaXNZZWFyLmxlZ2FsID49IDI7XG4gICAgICB0aGlzLmVsQnRuTGVnYWwucXVlcnlTZWxlY3RvcignLmJ0bi1zdWInKSEudGV4dENvbnRlbnQgPVxuICAgICAgICBjb3VudHkuZ3JhbnRzVGhpc1llYXIubGVnYWwgPj0gMlxuICAgICAgICAgID8gJ01heCBmdW5kZWQgdGhpcyB5ZWFyJ1xuICAgICAgICAgIDogYCske3NuYXAueWVhciA+PSAxODY4ID8gMTYgOiAxNH0gRW5mIFx1MDBCNyArJHtzbmFwLnllYXIgPj0gMTg3MCA/IDkgOiA2fSUgQmFsbG90IFx1MDBCNyAkJHtDT1NUUy5sZWdhbH1gO1xuXG4gICAgICB0aGlzLmVsQnRuTGFuZC5kaXNhYmxlZCA9IHNuYXAuZnVuZHMgPCBDT1NUUy5sYW5kIHx8IGNvdW50eS5ncmFudHNUaGlzWWVhci5sYW5kID49IDI7XG4gICAgICB0aGlzLmVsQnRuTGFuZC5xdWVyeVNlbGVjdG9yKCcuYnRuLXN1YicpIS50ZXh0Q29udGVudCA9XG4gICAgICAgIGNvdW50eS5ncmFudHNUaGlzWWVhci5sYW5kID49IDJcbiAgICAgICAgICA/ICdNYXggZnVuZGVkIHRoaXMgeWVhcidcbiAgICAgICAgICA6IGAtJHtzbmFwLnBhbmljQWN0aXZlID8gMTEgOiAxM30lIERlYnQgXHUwMEI3IFBhbmljIFNoaWVsZCBcdTAwQjcgJCR7Q09TVFMubGFuZH1gO1xuXG4gICAgICBjb25zdCB2b2xEb25lID0gY291bnR5LnZvbHVudGVlcnMgPj0gNCB8fCBjb3VudHkudm9sdW50ZWVyc01vYmlsaXplZFRoaXNZZWFyO1xuICAgICAgdGhpcy5lbEJ0blZvbHVudGVlci5kaXNhYmxlZCA9IHZvbERvbmUgfHwgc25hcC5mdW5kcyA8IENPU1RTLnZvbHVudGVlcnM7XG4gICAgICB0aGlzLmVsQnRuVm9sdW50ZWVyLnF1ZXJ5U2VsZWN0b3IoJy5idG4tc3ViJykhLnRleHRDb250ZW50ID1cbiAgICAgICAgY291bnR5LnZvbHVudGVlcnMgPj0gNFxuICAgICAgICAgID8gJ0Z1bGwgdm9sdW50ZWVyIG5ldHdvcmsnXG4gICAgICAgICAgOiBjb3VudHkudm9sdW50ZWVyc01vYmlsaXplZFRoaXNZZWFyXG4gICAgICAgICAgICA/ICdNb2JpbGl6ZWQgdGhpcyB5ZWFyJ1xuICAgICAgICAgICAgOiBgU3VzdGFpbnMgc2Nob29scyAmIGN1dHMgZGVjYXkgXHUwMEI3ICQke0NPU1RTLnZvbHVudGVlcnN9YDtcbiAgICB9XG5cbiAgICAvLyBFdmVudCBkaXNwYXRjaCBtb2RhbFxuICAgIGlmIChzbmFwLmFjdGl2ZUV2ZW50KSB7XG4gICAgICB0aGlzLmVsRXZlbnRZZWFyLnRleHRDb250ZW50ID0gYERJU1BBVENIIFx1MDBCNyAke3NuYXAuYWN0aXZlRXZlbnQueWVhcn1gO1xuICAgICAgdGhpcy5lbEV2ZW50QmFkZ2UudGV4dENvbnRlbnQgPSBzbmFwLmFjdGl2ZUV2ZW50LmFtZW5kbWVudEJhZGdlO1xuICAgICAgdGhpcy5lbEV2ZW50VGl0bGUudGV4dENvbnRlbnQgPSBzbmFwLmFjdGl2ZUV2ZW50LnRpdGxlO1xuICAgICAgdGhpcy5lbEV2ZW50U3VtbWFyeS50ZXh0Q29udGVudCA9IHNuYXAuYWN0aXZlRXZlbnQuc3VtbWFyeTtcbiAgICAgIHRoaXMuZWxFdmVudEVmZmVjdC50ZXh0Q29udGVudCA9IHNuYXAuYWN0aXZlRXZlbnQuZWZmZWN0VGV4dDtcbiAgICB9XG5cbiAgICAvLyBFbmQtb2YtZXJhIDE4Nzcgc3VtbWFyeVxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5lbFN1bW1hcnlHcmFkZS50ZXh0Q29udGVudCA9IHNuYXAubGVnYWN5R3JhZGU7XG4gICAgICB0aGlzLmVsU3VtbWFyeURlc2MudGV4dENvbnRlbnQgPSBzbmFwLmxlZ2FjeVN1bW1hcnk7XG4gICAgICB0aGlzLmVsU3VtbWFyeVNjb3JlLnRleHRDb250ZW50ID0gYCR7c25hcC5zY29yZX1gO1xuICAgICAgdGhpcy5lbFN1bW1hcnlMaXQudGV4dENvbnRlbnQgPSBgJHtzbmFwLmF2Z0xpdGVyYWN5fSVgO1xuICAgICAgdGhpcy5lbFN1bW1hcnlWb3RlLnRleHRDb250ZW50ID0gYCR7c25hcC5hdmdWb3RlclR1cm5vdXR9JWA7XG4gICAgICB0aGlzLmVsU3VtbWFyeURlYnQudGV4dENvbnRlbnQgPSBgJHtzbmFwLmF2Z0RlYnR9JWA7XG4gICAgICB0aGlzLmVsU3VtbWFyeUluai50ZXh0Q29udGVudCA9IGAke3NuYXAuaW5qdW5jdGlvbnNXb259YDtcbiAgICAgIHRoaXMuZWxTdW1tYXJ5Vm9sLnRleHRDb250ZW50ID0gYCR7c25hcC50b3RhbFZvbHVudGVlcnN9IC8gMTZgO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ291bnR5VGFicyhzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLmVsQ291bnR5VGFicy5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGMgb2Ygc25hcC5jb3VudGllcykge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdjb3VudHktdGFiJztcbiAgICAgIGlmIChjLmlkID09PSBzbmFwLnNlbGVjdGVkQ291bnR5SWQpIGJ0bi5jbGFzc0xpc3QuYWRkKCdhY3RpdmUnKTtcbiAgICAgIGlmIChjLmFjdGl2ZU9yZGluYW5jZSB8fCBjLnBhbmljQWZmZWN0ZWQpIGJ0bi5jbGFzc0xpc3QuYWRkKCdoYXMtYWxlcnQnKTtcbiAgICAgIGNvbnN0IHNob3J0TmFtZSA9IGMubmFtZS5yZXBsYWNlKCcgQ291bnR5JywgJycpLnJlcGxhY2UoJyBQYXJpc2gnLCAnJyk7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBjLmFjdGl2ZU9yZGluYW5jZSA/IGAhICR7c2hvcnROYW1lfWAgOiBzaG9ydE5hbWU7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGJ1cy5lbWl0KCdhdWRpbzp1bmxvY2snKTtcbiAgICAgICAgdGhpcy5zaW0uc2VsZWN0Q291bnR5KGMuaWQgYXMgQ291bnR5SWQpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmVsQ291bnR5VGFicy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUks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QUFBQSxNQUNSLE9BQU8sT0FBTztBQUFBLE1BQ2QsUUFBUSxPQUFPO0FBQUEsTUFDZixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLFlBQVksZUFBQUEsUUFBTyxNQUFNO0FBQUEsTUFDM0I7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLFdBQVc7QUFBQSxRQUNYLGNBQWM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsT0FBTyxDQUFDLFFBQVE7QUFBQSxJQUNsQixDQUFDO0FBR0QsU0FBSyxRQUFRLGlCQUFpQixvQkFBb0IsQ0FBQyxPQUFPO0FBQ3hELFNBQUcsZUFBZTtBQUFBLElBQ3BCLENBQUM7QUFHRCxRQUFJLE9BQU8sV0FBVyxZQUFZLENBQUM7QUFHbkMsV0FBTyxPQUFPO0FBQUEsTUFDWixJQUFJLFFBQVE7QUFDVixlQUFPLFdBQVcsWUFBWTtBQUFBLE1BQ2hDO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLG1CQUFXLFVBQVUsT0FBTztBQUM1QixjQUFNLEtBQUssS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsR0FBSSxDQUFDO0FBQ2pELGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sS0FBSyxFQUFFLENBQUM7QUFDN0MsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLLEdBQUc7QUFDakMsY0FBSSxLQUFLLFlBQVksQ0FBQyxLQUFLLFVBQVU7QUFDbkMscUJBQVMsT0FBTyxJQUFJLElBQUksRUFBRTtBQUFBLFVBQzVCO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixhQUFLLE1BQU07QUFBQSxNQUNiO0FBQUEsTUFDQSxTQUFTO0FBQ1AsYUFBSyxPQUFPO0FBQUEsTUFDZDtBQUFBLE1BQ0EsUUFBUTtBQUNOLG1CQUFXLGFBQWE7QUFBQSxNQUMxQjtBQUFBLE1BQ0EsYUFBYSxJQUFjO0FBQ3pCLG1CQUFXLGFBQWEsRUFBRTtBQUFBLE1BQzVCO0FBQUEsTUFDQSxLQUFLLFFBQW9CO0FBQ3ZCLGVBQU8sV0FBVyxXQUFXLFdBQVcsWUFBWSxFQUFFLGtCQUFrQixNQUFNO0FBQUEsTUFDaEY7QUFBQSxNQUNBLGlCQUFpQjtBQUNmLGVBQU8sV0FBVyxlQUFlLFdBQVcsWUFBWSxFQUFFLGdCQUFnQjtBQUFBLE1BQzVFO0FBQUEsTUFDQSxxQkFBcUI7QUFDbkIsZUFBTyxXQUFXLG1CQUFtQixXQUFXLFlBQVksRUFBRSxnQkFBZ0I7QUFBQSxNQUNoRjtBQUFBLE1BQ0EsY0FBYztBQUNaLG1CQUFXLFlBQVk7QUFBQSxNQUN6QjtBQUFBLE1BQ0EsZUFBZTtBQUNiLG1CQUFXLGFBQWE7QUFBQSxNQUMxQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
