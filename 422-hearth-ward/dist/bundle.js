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

  // ../tmp/pf-build-phaser-shim-V62bea/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-V62bea/phaser-global-shim.cjs"(exports, module) {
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
  var GameAudio = class {
    mgr;
    loaded = false;
    unlocked = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.52,
        muteStorageKey: "hearth_ward_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.mgr.load({
          bgm: "assets/audio/bgm_parlor.mp3",
          bell: "assets/audio/sfx_bell.wav",
          stamp: "assets/audio/sfx_stamp.wav",
          coin: "assets/audio/sfx_coin.wav",
          alert: "assets/audio/sfx_alert.wav",
          badge: "assets/audio/sfx_badge.wav",
          click: "assets/audio/sfx_click.wav"
        });
      } catch {
      }
    }
    unlockAndStartBgm() {
      if (!this.unlocked) {
        this.unlocked = true;
        this.mgr.unlock();
        void this.preload().then(() => {
          this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
        });
      }
    }
    playSfx(key, volume = 0.65) {
      if (!this.unlocked) return;
      this.mgr.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      if (!this.unlocked) {
        this.unlockAndStartBgm();
      }
      this.mgr.toggleMute();
      return this.mgr.isMuted();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/scenes/NeighborhoodScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data.ts
  var ROOM_CONFIGS = [
    {
      id: "english",
      name: "Night English Classes",
      shortDesc: "+Integration & +Petitions weekly",
      upgradeCost: 60,
      staffCost: 1
    },
    {
      id: "nursery",
      name: "Childcare Nursery",
      shortDesc: "Frees parents to work: +Funds & +Integration",
      upgradeCost: 65,
      staffCost: 1
    },
    {
      id: "baths",
      name: "Public Baths",
      shortDesc: "Curbs outbreak risk & lifts Health",
      upgradeCost: 70,
      staffCost: 1
    },
    {
      id: "trades",
      name: "Skilled Trades Workshop",
      shortDesc: "Trains artisans: high +Integration & +Funds",
      upgradeCost: 85,
      staffCost: 1
    }
  ];
  var WARD_CONFIGS = [
    {
      id: "mulberry",
      name: "Mulberry Court",
      subtitle: "Garment Workers Row",
      spriteKey: "tenement_a",
      mapX: 0.372,
      mapY: 0.365,
      scale: 0.44,
      initialSanitation: 58,
      initialOvercrowding: 60,
      initialIntegration: 18
    },
    {
      id: "canal",
      name: "Canal Row",
      subtitle: "Riverfront Boarding Houses",
      spriteKey: "tenement_b",
      mapX: 0.365,
      mapY: 0.545,
      scale: 0.45,
      initialSanitation: 46,
      initialOvercrowding: 68,
      initialIntegration: 14
    },
    {
      id: "foundry",
      name: "Foundry Lane",
      subtitle: "Ironworks Tenements",
      spriteKey: "tenement_c",
      mapX: 0.628,
      mapY: 0.365,
      scale: 0.43,
      initialSanitation: 52,
      initialOvercrowding: 64,
      initialIntegration: 16
    },
    {
      id: "tanners",
      name: "Tanner's Alley",
      subtitle: "Cobblers & Mill Flats",
      spriteKey: "tenement_b",
      mapX: 0.635,
      mapY: 0.545,
      scale: 0.46,
      initialSanitation: 55,
      initialOvercrowding: 58,
      initialIntegration: 20
    },
    {
      id: "dockside",
      name: "Dockside Flats",
      subtitle: "Newcomer Arrival District",
      spriteKey: "tenement_a",
      mapX: 0.655,
      mapY: 0.845,
      scale: 0.44,
      initialSanitation: 44,
      initialOvercrowding: 72,
      initialIntegration: 12
    }
  ];
  var SETTLEMENT_POS = {
    mapX: 0.5,
    mapY: 0.46,
    scale: 0.46
  };
  var CIVIC_EVENTS = [
    {
      id: "nativist_port_bill",
      eyebrow: "Urgent Nativist Bill \xB7 City Council",
      title: "Restrictive Harbor Arrival Levy",
      description: "A nativist coalition proposes a steep entry levy and literacy barrier aimed at blocking newcomer families from municipal clinics and night schools.",
      choices: [
        {
          id: "petition_block",
          label: "Deliver Community Petitions & Testify",
          effectHint: "Costs 3 Petitions \xB7 Defeats bill, +120 Integration, earns Civic Shield Badge",
          influenceCost: 3,
          fundsCost: 0,
          onChoose: (ctx) => {
            ctx.addScore(120);
            ctx.adjustAllWards(4, -4, 8);
            ctx.awardBadge("civic_shield", "Civic Shield");
            return "Bill defeated! Families celebrated outside City Hall.";
          }
        },
        {
          id: "legal_fund",
          label: "Hire Legal Counsel to Stall Bill",
          effectHint: "Costs $55 \xB7 Softens bill impact, +40 Integration",
          influenceCost: 0,
          fundsCost: 55,
          onChoose: (ctx) => {
            ctx.addScore(40);
            ctx.adjustAllWards(0, 0, 3);
            return "Counsel stalled the levy until next session.";
          }
        },
        {
          id: "absorb",
          label: "Conserve Resources",
          effectHint: "Bill passes: -8% Health, +8 Overcrowding across wards",
          influenceCost: 0,
          fundsCost: 0,
          onChoose: (ctx) => {
            ctx.addHealth(-8);
            ctx.adjustAllWards(-5, 8, -4);
            return "The levy passed, straining newcomer families.";
          }
        }
      ]
    },
    {
      id: "waterworks_ordinance",
      eyebrow: "Municipal Reform Petition",
      title: "Tenement Clean-Water & Air-Shaft Act",
      description: "Director Margaret Hale has mapped contaminated courtyard pumps across the district. Council will fund new water mains if backed by petitions.",
      choices: [
        {
          id: "pass_waterworks",
          label: "Rally Ward Petitions for Water Mains",
          effectHint: "Costs 3 Petitions \xB7 +14 Sanitation in all wards, +2 Supplies, Clean Water Badge",
          influenceCost: 3,
          fundsCost: 0,
          onChoose: (ctx) => {
            ctx.adjustAllWards(14, -3, 5);
            ctx.addSupplies(2);
            ctx.addHealth(6);
            ctx.addScore(110);
            ctx.awardBadge("clean_water", "Clean Water Champion");
            return "Clean-Water Act passed! New standpipes are being laid.";
          }
        },
        {
          id: "private_filters",
          label: "Purchase Charcoal Filters Privately",
          effectHint: "Costs $45 \xB7 +7 Sanitation in all wards, +1 Supply",
          influenceCost: 0,
          fundsCost: 45,
          onChoose: (ctx) => {
            ctx.adjustAllWards(7, 0, 2);
            ctx.addSupplies(1);
            ctx.addScore(45);
            return "Volunteers installed charcoal filters at ward pumps.";
          }
        },
        {
          id: "defer",
          label: "Defer Until Next Month",
          effectHint: "No cost \xB7 Sanitation slips by -5 in all wards",
          influenceCost: 0,
          fundsCost: 0,
          onChoose: (ctx) => {
            ctx.adjustAllWards(-5, 2, 0);
            return "Water mains remain aging; stay alert for outbreaks.";
          }
        }
      ]
    },
    {
      id: "nativist_work_ban",
      eyebrow: "Restrictive Nativist Ordinance",
      title: "Workshop Apprenticeship Restriction",
      description: "Factory lobbyists introduced an ordinance barring recently arrived immigrants from skilled municipal trade apprenticeships.",
      choices: [
        {
          id: "counter_guild",
          label: "Present Trade Guild Petitions",
          effectHint: "Costs 4 Petitions \xB7 Opens apprenticeships, +140 Integration, +$40, Artisans Badge",
          influenceCost: 4,
          fundsCost: 0,
          onChoose: (ctx) => {
            ctx.addFunds(40);
            ctx.addScore(140);
            ctx.adjustAllWards(0, -5, 10);
            ctx.awardBadge("open_trades", "Open Trades Charter");
            return "Apprenticeships opened! Dozens of newcomers entered skilled work.";
          }
        },
        {
          id: "compromise",
          label: "Sponsor Evening Certification Classes",
          effectHint: "Costs $50 \xB7 Neutralizes restriction, +55 Integration",
          influenceCost: 0,
          fundsCost: 50,
          onChoose: (ctx) => {
            ctx.addScore(55);
            ctx.adjustAllWards(0, -2, 5);
            return "Evening trade certificates kept doors open for families.";
          }
        },
        {
          id: "yield",
          label: "Yield to Ordinance",
          effectHint: "No cost \xB7 Integration drops -6 across wards, -5% Health",
          influenceCost: 0,
          fundsCost: 0,
          onChoose: (ctx) => {
            ctx.addHealth(-5);
            ctx.adjustAllWards(0, 5, -6);
            return "Ordinance passed, slowing transition into skilled trades.";
          }
        }
      ]
    },
    {
      id: "tenement_inspection_charter",
      eyebrow: "Housing Reform Opportunity",
      title: "Tenement Fire-Escape & Overcrowding Charter",
      description: "Neighborhood committees are ready to testify for landlord accountability, safer stairwells, and fair family housing standards.",
      choices: [
        {
          id: "pass_charter",
          label: "Pass Housing Inspection Charter",
          effectHint: "Costs 3 Petitions \xB7 -14 Overcrowding in all wards, +8% Health, Safe Hearth Badge",
          influenceCost: 3,
          fundsCost: 0,
          onChoose: (ctx) => {
            ctx.adjustAllWards(6, -14, 7);
            ctx.addHealth(8);
            ctx.addScore(130);
            ctx.awardBadge("safe_hearth", "Safe Hearth Reform");
            return "Housing Charter passed! Overcrowding dropped across the district.";
          }
        },
        {
          id: "community_audit",
          label: "Publish Illustrated Neighborhood Audit",
          effectHint: "Costs $35 \xB7 -6 Overcrowding, +2 Petitions",
          influenceCost: 0,
          fundsCost: 35,
          onChoose: (ctx) => {
            ctx.adjustAllWards(3, -6, 3);
            ctx.addInfluence(2);
            ctx.addScore(50);
            return "Your illustrated map stirred public sympathy and new petitions.";
          }
        }
      ]
    }
  ];
  function getSeasonLabel(week) {
    const idx = (week - 1) % 12;
    if (idx < 3) return "Autumn 1900";
    if (idx < 6) return "Winter 1900";
    if (idx < 9) return "Spring 1901";
    return "Summer 1901";
  }

  // src/scenes/NeighborhoodScene.ts
  var BG_W = 2048;
  var BG_H = 1024;
  var NeighborhoodScene = class extends import_phaser.default.Scene {
    sim;
    bgImage;
    houseSprite;
    houseGlow;
    streetcar;
    streetcarLight;
    streetcarDir = 1;
    streetcarPause = 0;
    wardVisuals = /* @__PURE__ */ new Map();
    lampGlows = [];
    smokePuffs = [];
    smokeTimer = 0;
    pulseTime = 0;
    boundOnState;
    boundOnFeedback;
    boundOnResize;
    constructor() {
      super({ key: "NeighborhoodScene" });
    }
    setSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("neighborhood_bg", "assets/backgrounds/neighborhood_bg.png");
      this.load.image("settlement_house", "assets/sprites/settlement_house.png");
      this.load.image("tenement_a", "assets/sprites/tenement_a.png");
      this.load.image("tenement_b", "assets/sprites/tenement_b.png");
      this.load.image("tenement_c", "assets/sprites/tenement_c.png");
      this.load.image("streetcar", "assets/sprites/streetcar.png");
      this.load.image("service_badge", "assets/sprites/service_badge.png");
    }
    create() {
      this.wardVisuals.clear();
      this.lampGlows = [];
      this.smokePuffs = [];
      this.pulseTime = 0;
      this.streetcarDir = 1;
      this.streetcarPause = 0;
      this.bgImage = this.add.image(BG_W / 2, BG_H / 2, "neighborhood_bg").setDepth(0);
      if (!this.textures.exists("soft_glow")) {
        const tex = this.textures.createCanvas("soft_glow", 128, 128);
        if (tex) {
          const ctx = tex.getContext();
          const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
          grad.addColorStop(0, "rgba(255, 240, 200, 1)");
          grad.addColorStop(0.45, "rgba(255, 205, 110, 0.42)");
          grad.addColorStop(1, "rgba(255, 190, 90, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 128, 128);
          tex.refresh();
        }
      }
      const lampCoords = [
        [0.305, 0.56],
        [0.435, 0.57],
        [0.575, 0.57],
        [0.73, 0.57],
        [0.105, 0.78],
        [0.92, 0.78]
      ];
      for (const [nx, ny] of lampCoords) {
        const glow = this.add.image(nx * BG_W, ny * BG_H, "soft_glow").setScale(1.1).setAlpha(0.32).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(2);
        this.lampGlows.push(glow);
      }
      const hx = SETTLEMENT_POS.mapX * BG_W;
      const hy = SETTLEMENT_POS.mapY * BG_H;
      this.houseGlow = this.add.image(hx, hy - 26, "soft_glow").setScale(2.8).setAlpha(0.35).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(4);
      this.houseSprite = this.add.image(hx, hy, "settlement_house").setOrigin(0.5, 0.86).setScale(SETTLEMENT_POS.scale).setDepth(10).setInteractive({ useHandCursor: true });
      const plaque = this.add.graphics().setDepth(12);
      plaque.fillStyle(2300693, 0.88);
      plaque.lineStyle(2, 14724431, 1);
      plaque.fillRoundedRect(hx - 108, hy + 6, 216, 30, 7);
      plaque.strokeRoundedRect(hx - 108, hy + 6, 216, 30, 7);
      this.add.text(hx, hy + 21, "Hearth & Ward House", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#f8eed8"
      }).setOrigin(0.5, 0.5).setDepth(13);
      this.houseSprite.on("pointerdown", () => {
        this.tweens.add({
          targets: this.houseSprite,
          scaleX: SETTLEMENT_POS.scale * 1.04,
          scaleY: SETTLEMENT_POS.scale * 1.04,
          duration: 90,
          yoyo: true
        });
      });
      for (const cfg of WARD_CONFIGS) {
        const wx = cfg.mapX * BG_W;
        const wy = cfg.mapY * BG_H;
        const container = this.add.container(wx, wy).setDepth(Math.round(wy / 10));
        const ring = this.add.graphics();
        const alertGlow = this.add.image(0, -56, "soft_glow").setScale(2.1).setTint(14697026).setAlpha(0).setBlendMode(import_phaser.default.BlendModes.ADD);
        const sprite = this.add.image(0, 0, cfg.spriteKey).setOrigin(0.5, 0.86).setScale(cfg.scale).setInteractive({ useHandCursor: true });
        const labelBg = this.add.graphics();
        labelBg.fillStyle(2300693, 0.86);
        labelBg.lineStyle(1.5, 13145667, 0.95);
        labelBg.fillRoundedRect(-86, 4, 172, 28, 6);
        labelBg.strokeRoundedRect(-86, 4, 172, 28, 6);
        const statusDot = this.add.circle(-72, 18, 6, 3898735, 1);
        const labelText = this.add.text(8, 18, cfg.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "16px",
          fontStyle: "bold",
          color: "#faf1dd"
        }).setOrigin(0.5, 0.5);
        container.add([ring, alertGlow, sprite, labelBg, statusDot, labelText]);
        sprite.on("pointerdown", () => {
          if (this.sim) {
            this.sim.selectWard(cfg.id);
          }
          this.tweens.add({
            targets: sprite,
            scaleX: cfg.scale * 1.05,
            scaleY: cfg.scale * 1.05,
            duration: 90,
            yoyo: true
          });
        });
        this.wardVisuals.set(cfg.id, {
          id: cfg.id,
          container,
          sprite,
          ring,
          alertGlow,
          labelBg,
          labelText,
          statusDot,
          worldX: wx,
          worldY: wy
        });
      }
      const trackY = BG_H * 0.685;
      this.streetcarLight = this.add.image(260, trackY - 12, "soft_glow").setScale(1.1).setAlpha(0.45).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(84);
      this.streetcar = this.add.image(200, trackY, "streetcar").setOrigin(0.5, 0.82).setScale(0.52).setDepth(85);
      this.fitCamera();
      this.boundOnResize = () => this.fitCamera();
      this.scale.on("resize", this.boundOnResize);
      if (this.sim) {
        this.boundOnState = (snap) => this.syncFromState(snap);
        this.boundOnFeedback = (fb) => this.spawnFloatingFeedback(fb);
        this.sim.on("state", this.boundOnState);
        this.sim.on("feedback", this.boundOnFeedback);
        this.syncFromState(this.sim.getSnapshot());
      }
      this.events.once(import_phaser.default.Scenes.Events.SHUTDOWN, () => {
        if (this.boundOnResize) {
          this.scale.off("resize", this.boundOnResize);
        }
        if (this.sim && this.boundOnState) {
          this.sim.off("state", this.boundOnState);
        }
        if (this.sim && this.boundOnFeedback) {
          this.sim.off("feedback", this.boundOnFeedback);
        }
      });
    }
    fitCamera() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width || window.innerWidth;
      const vh = this.scale.height || window.innerHeight;
      const zoom = Math.max(vw / BG_W, vh / BG_H);
      cam.setZoom(zoom);
      cam.centerOn(BG_W / 2, BG_H * 0.51);
    }
    syncFromState(snap) {
      for (const ward of snap.wards) {
        const vis = this.wardVisuals.get(ward.id);
        if (!vis) continue;
        this.updateWardVisual(vis, ward, ward.id === snap.selectedWardId);
      }
      const activeRooms = snap.rooms.filter((r) => r.mode !== "idle").length;
      const hasRecovery = snap.recoveryWardsCount > 0;
      this.houseGlow.setTint(hasRecovery ? 14702664 : 16765048);
      this.houseGlow.setAlpha(0.24 + activeRooms * 0.08);
    }
    updateWardVisual(vis, ward, isSelected) {
      vis.ring.clear();
      if (isSelected) {
        vis.ring.lineStyle(5, 15909978, 0.95);
        vis.ring.strokeEllipse(0, 6, 152, 54);
        vis.ring.fillStyle(15909978, 0.16);
        vis.ring.fillEllipse(0, 6, 152, 54);
      }
      if (ward.hasOutbreak) {
        vis.statusDot.setFillStyle(14235190, 1);
        vis.sprite.setTint(16758197);
      } else if (ward.outbreakRisk >= 60) {
        vis.statusDot.setFillStyle(14720830, 1);
        vis.sprite.clearTint();
      } else {
        vis.statusDot.setFillStyle(3902581, 1);
        vis.sprite.clearTint();
      }
    }
    spawnFloatingFeedback(fb) {
      let x = SETTLEMENT_POS.mapX * BG_W;
      let y = SETTLEMENT_POS.mapY * BG_H - 120;
      if (fb.targetId !== "house") {
        const vis = this.wardVisuals.get(fb.targetId);
        if (vis) {
          x = vis.worldX;
          y = vis.worldY - 125;
        }
      }
      const txt = this.add.text(x, y, fb.text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "24px",
        fontStyle: "bold",
        color: "#fff8e8",
        stroke: fb.color,
        strokeThickness: 6
      }).setOrigin(0.5, 0.5).setDepth(120);
      this.tweens.add({
        targets: txt,
        y: y - 58,
        alpha: 0,
        duration: 1500,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.pulseTime += dt;
      if (this.sim) {
        this.sim.step(dt);
      }
      if (this.streetcarPause > 0) {
        this.streetcarPause -= dt;
      } else {
        const speedPx = 115;
        this.streetcar.x += this.streetcarDir * speedPx * dt;
        this.streetcar.y = BG_H * 0.685 + Math.sin(this.pulseTime * 9) * 1.1;
        this.streetcar.setFlipX(this.streetcarDir < 0);
        this.streetcarLight.x = this.streetcar.x + this.streetcarDir * 68;
        this.streetcarLight.y = this.streetcar.y - 24;
        if (this.streetcar.x > BG_W + 140) {
          this.streetcarDir = -1;
          this.streetcarPause = 1.6;
        } else if (this.streetcar.x < -140) {
          this.streetcarDir = 1;
          this.streetcarPause = 1.6;
        }
      }
      for (let i = 0; i < this.lampGlows.length; i++) {
        const g = this.lampGlows[i];
        g.setAlpha(0.16 + Math.sin(this.pulseTime * 3.1 + i * 1.4) * 0.05);
      }
      if (this.sim) {
        const snap = this.sim.getSnapshot();
        for (const ward of snap.wards) {
          const vis = this.wardVisuals.get(ward.id);
          if (!vis) continue;
          if (ward.hasOutbreak) {
            vis.alertGlow.setAlpha(0.24 + Math.sin(this.pulseTime * 5.2) * 0.14);
          } else {
            vis.alertGlow.setAlpha(0);
          }
        }
      }
      this.smokeTimer -= dt;
      if (this.smokeTimer <= 0 && this.smokePuffs.length < 18) {
        this.smokeTimer = 0.65;
        const w = WARD_CONFIGS[Math.floor(this.pulseTime * 7) % WARD_CONFIGS.length];
        const puff = this.add.circle(w.mapX * BG_W + 10, w.mapY * BG_H - 155, 8, 15261648, 0.28).setDepth(90);
        this.smokePuffs.push({
          sprite: puff,
          vx: 14,
          vy: -22,
          life: 0,
          maxLife: 3.4
        });
      }
      for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
        const p = this.smokePuffs[i];
        p.life += dt;
        p.sprite.x += p.vx * dt;
        p.sprite.y += p.vy * dt;
        const t = p.life / p.maxLife;
        p.sprite.setScale(1 + t * 2.1);
        p.sprite.setAlpha(Math.max(0, 0.26 * (1 - t)));
        if (p.life >= p.maxLife) {
          p.sprite.destroy();
          this.smokePuffs.splice(i, 1);
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var WEEK_DURATION_SECONDS = 14;
  var MAX_WEEKS = 12;
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  var Simulation = class extends eventemitter3_default {
    screen = "title";
    week = 1;
    endless = false;
    weekTimer = 0;
    paused = false;
    speed = 1;
    funds = 140;
    staffTotal = 4;
    tempStaffBusy = 0;
    tempStaffTimers = [];
    supplies = 5;
    influence = 3;
    neighborhoodHealth = 84;
    score = 0;
    selectedWardId = "mulberry";
    rooms = [];
    wards = [];
    badges = [];
    pendingEvent = null;
    triggeredEventIds = /* @__PURE__ */ new Set();
    pennyCooldown = 0;
    galaCooldown = 0;
    grantCooldown = 0;
    outbreakCheckTimer = 6;
    seed = 1900;
    victory = false;
    gameOverReason = "";
    constructor() {
      super();
      this.resetData();
    }
    nextRand() {
      this.seed = this.seed * 1664525 + 1013904223 >>> 0;
      return this.seed / 4294967296;
    }
    resetData() {
      this.week = 1;
      this.endless = false;
      this.weekTimer = 0;
      this.paused = false;
      this.speed = 1;
      this.funds = 140;
      this.staffTotal = 4;
      this.tempStaffBusy = 0;
      this.tempStaffTimers = [];
      this.supplies = 5;
      this.influence = 3;
      this.neighborhoodHealth = 84;
      this.score = 0;
      this.selectedWardId = "mulberry";
      this.badges = [];
      this.pendingEvent = null;
      this.triggeredEventIds.clear();
      this.pennyCooldown = 0;
      this.galaCooldown = 0;
      this.grantCooldown = 0;
      this.outbreakCheckTimer = 8;
      this.seed = 1900;
      this.victory = false;
      this.gameOverReason = "";
      this.rooms = ROOM_CONFIGS.map((cfg, idx) => ({
        id: cfg.id,
        name: cfg.name,
        shortDesc: cfg.shortDesc,
        level: 1,
        mode: idx < 2 ? "active" : "idle",
        // Night English + Nursery start open (2 staff used, 2 free)
        upgradeCost: cfg.upgradeCost,
        staffCost: cfg.staffCost
      }));
      this.wards = WARD_CONFIGS.map((w) => {
        const risk = clamp(Math.round((100 - w.initialSanitation) * 0.55 + w.initialOvercrowding * 0.3), 10, 85);
        return {
          ...w,
          sanitation: w.initialSanitation,
          overcrowding: w.initialOvercrowding,
          outbreakRisk: risk,
          integration: w.initialIntegration,
          hasOutbreak: false,
          outbreakSeverity: 0,
          sanitationCooldown: 0
        };
      });
    }
    getStaffAssignedToRooms() {
      return this.rooms.reduce((sum, r) => sum + (r.mode !== "idle" ? r.staffCost : 0), 0);
    }
    getStaffAvailable() {
      return Math.max(0, this.staffTotal - this.getStaffAssignedToRooms() - this.tempStaffBusy);
    }
    getSnapshot() {
      const activeOutbreaks = this.wards.filter((w) => w.hasOutbreak).length;
      const recoveryWardsCount = this.rooms.filter((r) => r.mode === "recovery").length;
      return {
        screen: this.screen,
        week: this.week,
        maxWeeks: MAX_WEEKS,
        endless: this.endless,
        weekProgress: clamp(this.weekTimer / WEEK_DURATION_SECONDS, 0, 1),
        season: getSeasonLabel(this.week),
        paused: this.paused || this.pendingEvent !== null,
        speed: this.speed,
        funds: Math.round(this.funds),
        staffTotal: this.staffTotal,
        staffAvailable: this.getStaffAvailable(),
        supplies: this.supplies,
        influence: this.influence,
        neighborhoodHealth: Math.round(this.neighborhoodHealth),
        score: Math.round(this.score),
        lives: Math.max(0, Math.ceil(this.neighborhoodHealth / 20)),
        selectedWardId: this.selectedWardId,
        rooms: this.rooms.map((r) => ({ ...r })),
        wards: this.wards.map((w) => ({ ...w })),
        activeOutbreaks,
        recoveryWardsCount,
        badges: this.badges.map((b) => ({ ...b })),
        pendingEvent: this.pendingEvent,
        pennyCooldown: Math.ceil(this.pennyCooldown),
        galaCooldown: Math.ceil(this.galaCooldown),
        grantCooldown: Math.ceil(this.grantCooldown),
        victory: this.victory,
        gameOverReason: this.gameOverReason,
        player: {
          director: "Director Margaret Hale",
          selectedWardId: this.selectedWardId,
          activeRooms: this.rooms.filter((r) => r.mode !== "idle").length
        }
      };
    }
    emitState() {
      this.emit("state", this.getSnapshot());
    }
    startGame() {
      this.resetData();
      this.screen = "playing";
      this.emit("sfx", "bell");
      this.emit("toast", "Welcome, Director Margaret Hale! Hearth & Ward is open.");
      this.emitState();
    }
    restartGame() {
      this.startGame();
    }
    continueEndless() {
      if (this.screen !== "gameover" || !this.victory) return;
      this.endless = true;
      this.screen = "playing";
      this.paused = false;
      this.emit("sfx", "bell");
      this.emit("toast", "Endless term begun! Continue serving the district.");
      this.emitState();
    }
    togglePause() {
      if (this.screen !== "playing") return;
      this.paused = !this.paused;
      this.emit("sfx", "click");
      this.emitState();
    }
    setPaused(p) {
      this.paused = p;
      this.emitState();
    }
    toggleSpeed() {
      this.speed = this.speed === 1 ? 2 : 1;
      this.emit("sfx", "click");
      this.emitState();
    }
    selectWard(wardId) {
      if (this.wards.some((w) => w.id === wardId)) {
        this.selectedWardId = wardId;
        this.emit("sfx", "click");
        this.emitState();
      }
    }
    toggleRoom(roomId) {
      if (this.screen !== "playing") return false;
      const room = this.rooms.find((r) => r.id === roomId);
      if (!room) return false;
      if (room.mode === "idle") {
        if (this.getStaffAvailable() < room.staffCost) {
          this.emit("toast", "No available staff! Close another room or wait for field staff.");
          return false;
        }
        room.mode = "active";
        this.emit("sfx", "stamp");
        this.emit("feedback", { targetId: "house", text: `${room.name} Open`, color: "#2a5d52" });
      } else {
        room.mode = "idle";
        this.emit("sfx", "click");
        this.emit("feedback", { targetId: "house", text: `${room.name} Closed`, color: "#5a493a" });
      }
      this.emitState();
      return true;
    }
    convertRoom(roomId) {
      if (this.screen !== "playing") return false;
      const room = this.rooms.find((r) => r.id === roomId);
      if (!room) return false;
      if (room.mode === "recovery") {
        room.mode = "active";
        this.emit("sfx", "stamp");
        this.emit("feedback", { targetId: "house", text: `Restored ${room.name}`, color: "#2a5d52" });
        this.emitState();
        return true;
      }
      if (room.mode === "idle") {
        if (this.getStaffAvailable() < room.staffCost) {
          this.emit("toast", "Need 1 available staff to open an Emergency Recovery Ward.");
          return false;
        }
      }
      room.mode = "recovery";
      this.emit("sfx", "alert");
      this.emit("toast", `${room.name} converted into an Emergency Recovery Ward!`);
      this.emit("feedback", { targetId: "house", text: "Recovery Ward Active!", color: "#b22d2d" });
      this.emitState();
      return true;
    }
    upgradeRoom(roomId) {
      if (this.screen !== "playing") return false;
      const room = this.rooms.find((r) => r.id === roomId);
      if (!room || room.level >= 2) return false;
      if (this.funds < room.upgradeCost) {
        this.emit("toast", `Need $${room.upgradeCost} to upgrade ${room.name}.`);
        return false;
      }
      this.funds -= room.upgradeCost;
      room.level = 2;
      this.score += 55;
      this.emit("sfx", "badge");
      this.emit("toast", `${room.name} upgraded to Level II!`);
      this.emit("feedback", { targetId: "house", text: `Lv.II ${room.name}!`, color: "#b8822e" });
      this.emitState();
      return true;
    }
    dispatchSanitation(wardId) {
      if (this.screen !== "playing") return false;
      const ward = this.wards.find((w) => w.id === (wardId ?? this.selectedWardId));
      if (!ward) return false;
      if (this.supplies < 1) {
        this.emit("toast", "Out of Sanitation Supplies! Order more in the Funding tab.");
        return false;
      }
      if (this.getStaffAvailable() < 1) {
        this.emit("toast", "All staff are busy! Free a room or wait a moment.");
        return false;
      }
      this.supplies -= 1;
      this.tempStaffBusy += 1;
      this.tempStaffTimers.push(4.5);
      ward.sanitation = clamp(ward.sanitation + 18, 0, 100);
      ward.outbreakRisk = clamp(ward.outbreakRisk - 22, 5, 100);
      this.score += 25;
      if (ward.hasOutbreak) {
        ward.outbreakSeverity = Math.max(0, ward.outbreakSeverity - 45);
        if (ward.outbreakSeverity <= 0) {
          this.clearOutbreak(ward);
        } else {
          this.emit("feedback", { targetId: ward.id, text: "Outbreak -45%", color: "#2a5d52" });
          this.emit("toast", `Sanitation team treated ${ward.name}.`);
        }
      } else {
        this.emit("feedback", { targetId: ward.id, text: "+18 Sanitation", color: "#2a5d52" });
        this.emit("toast", `Door-to-door sanitation completed in ${ward.name}.`);
      }
      this.emit("sfx", "stamp");
      this.emitState();
      return true;
    }
    dispatchHousingRelief(wardId) {
      if (this.screen !== "playing") return false;
      const ward = this.wards.find((w) => w.id === (wardId ?? this.selectedWardId));
      if (!ward) return false;
      if (this.funds < 25) {
        this.emit("toast", "Need $25 for Tenement Relief & Aid.");
        return false;
      }
      if (this.getStaffAvailable() < 1) {
        this.emit("toast", "Need 1 available staff member.");
        return false;
      }
      this.funds -= 25;
      this.tempStaffBusy += 1;
      this.tempStaffTimers.push(4.5);
      ward.overcrowding = clamp(ward.overcrowding - 16, 10, 100);
      ward.integration = clamp(ward.integration + 12, 0, 100);
      ward.outbreakRisk = clamp(ward.outbreakRisk - 10, 5, 100);
      this.score += 35;
      this.emit("sfx", "coin");
      this.emit("feedback", { targetId: ward.id, text: "-16 Crowding \xB7 +12 Integ", color: "#b8822e" });
      this.emit("toast", `Families in ${ward.name} received housing relief.`);
      this.emitState();
      return true;
    }
    dispatchTriage(wardId) {
      if (this.screen !== "playing") return false;
      const ward = this.wards.find((w) => w.id === (wardId ?? this.selectedWardId));
      if (!ward || !ward.hasOutbreak) return false;
      if (this.supplies < 2 || this.funds < 20) {
        this.emit("toast", "Emergency Triage requires 2 Supplies and $20.");
        return false;
      }
      this.supplies -= 2;
      this.funds -= 20;
      this.clearOutbreak(ward);
      this.emit("sfx", "badge");
      this.emitState();
      return true;
    }
    clearOutbreak(ward) {
      ward.hasOutbreak = false;
      ward.outbreakSeverity = 0;
      ward.outbreakRisk = clamp(ward.outbreakRisk - 30, 8, 65);
      ward.sanitation = clamp(ward.sanitation + 12, 0, 100);
      this.neighborhoodHealth = clamp(this.neighborhoodHealth + 6, 0, 100);
      this.score += 75;
      this.emit("feedback", { targetId: ward.id, text: "Outbreak Cured! +75", color: "#2a5d52" });
      this.emit("toast", `Waterborne outbreak in ${ward.name} has been contained!`);
    }
    buySupplies() {
      if (this.screen !== "playing") return false;
      if (this.funds < 25) {
        this.emit("toast", "Need $25 to order Sanitation Supplies.");
        return false;
      }
      this.funds -= 25;
      this.supplies += 3;
      this.emit("sfx", "coin");
      this.emit("feedback", { targetId: "house", text: "+3 Supplies", color: "#2a5d52" });
      this.emitState();
      return true;
    }
    runFunding(kind) {
      if (this.screen !== "playing") return false;
      if (kind === "penny") {
        if (this.pennyCooldown > 0) return false;
        this.funds += 35;
        this.neighborhoodHealth = clamp(this.neighborhoodHealth + 3, 0, 100);
        this.pennyCooldown = 14;
        this.emit("sfx", "coin");
        this.emit("feedback", { targetId: "house", text: "+$35 Penny Drive", color: "#b8822e" });
        this.emit("toast", "Neighbors rallied for a Grassroots Penny Drive (+$35).");
        this.emitState();
        return true;
      }
      if (kind === "gala") {
        if (this.galaCooldown > 0) return false;
        if (this.influence < 2) {
          this.emit("toast", "Wealthy Patron Gala costs 2 Petitions / Influence.");
          return false;
        }
        this.influence -= 2;
        this.funds += 95;
        this.galaCooldown = 20;
        this.emit("sfx", "coin");
        this.emit("feedback", { targetId: "house", text: "+$95 Patron Gala", color: "#b8822e" });
        this.emit("toast", "Patron Gala raised $95 for Hearth & Ward operations.");
        this.emitState();
        return true;
      }
      if (kind === "grant") {
        if (this.grantCooldown > 0) return false;
        if (this.influence < 5) {
          this.emit("toast", "Municipal Reform Grant requires at least 5 Petitions.");
          return false;
        }
        this.funds += 110;
        this.supplies += 2;
        this.grantCooldown = 26;
        this.score += 50;
        this.emit("sfx", "badge");
        this.emit("feedback", { targetId: "house", text: "+$110 Grant \xB7 +2 Sup", color: "#2a5d52" });
        this.emit("toast", "Municipal Grant awarded! +$110 and +2 Sanitation Supplies.");
        this.emitState();
        return true;
      }
      return false;
    }
    triggerOutbreak(wardId) {
      const candidates = this.wards.filter((w) => !w.hasOutbreak);
      if (candidates.length === 0) return;
      let target;
      if (wardId) {
        target = candidates.find((w) => w.id === wardId);
      }
      if (!target) {
        candidates.sort((a, b) => b.outbreakRisk - a.outbreakRisk);
        target = candidates[0];
      }
      if (!target) return;
      target.hasOutbreak = true;
      target.outbreakSeverity = 75;
      target.outbreakRisk = Math.max(target.outbreakRisk, 75);
      this.emit("sfx", "alert");
      this.emit("feedback", { targetId: target.id, text: "WATERBORNE OUTBREAK!", color: "#b22d2d" });
      this.emit(
        "toast",
        `Outbreak in ${target.name}! Convert a room to Recovery Ward & dispatch Sanitation!`
      );
      this.emitState();
    }
    resolveEvent(choiceIndex) {
      if (!this.pendingEvent) return false;
      const choice = this.pendingEvent.choices[choiceIndex];
      if (!choice) return false;
      if (this.influence < choice.influenceCost || this.funds < choice.fundsCost) {
        this.emit("toast", "Insufficient resources for this choice.");
        return false;
      }
      this.influence -= choice.influenceCost;
      this.funds -= choice.fundsCost;
      const ctx = {
        addFunds: (d) => {
          this.funds += d;
        },
        addInfluence: (d) => {
          this.influence = Math.max(0, this.influence + d);
        },
        addSupplies: (d) => {
          this.supplies = Math.max(0, this.supplies + d);
        },
        addHealth: (d) => {
          this.neighborhoodHealth = clamp(this.neighborhoodHealth + d, 0, 100);
        },
        addScore: (d) => {
          this.score = Math.max(0, this.score + d);
        },
        adjustAllWards: (sanDelta, crowdDelta, integDelta) => {
          for (const w of this.wards) {
            w.sanitation = clamp(w.sanitation + sanDelta, 5, 100);
            w.overcrowding = clamp(w.overcrowding + crowdDelta, 5, 100);
            w.integration = clamp(w.integration + integDelta, 0, 100);
            w.outbreakRisk = clamp(
              Math.round((100 - w.sanitation) * 0.55 + w.overcrowding * 0.35),
              5,
              100
            );
          }
        },
        awardBadge: (badgeId, label) => {
          if (!this.badges.some((b) => b.id === badgeId)) {
            this.badges.push({ id: badgeId, label });
            this.emit("sfx", "badge");
          }
        }
      };
      const msg = choice.onChoose(ctx);
      this.pendingEvent = null;
      this.emit("sfx", "stamp");
      this.emit("toast", msg);
      this.checkEndConditions();
      this.emitState();
      return true;
    }
    step(dtSeconds) {
      if (this.screen !== "playing" || this.paused || this.pendingEvent !== null) return;
      const dt = Math.min(dtSeconds, 0.25) * this.speed;
      this.pennyCooldown = Math.max(0, this.pennyCooldown - dt);
      this.galaCooldown = Math.max(0, this.galaCooldown - dt);
      this.grantCooldown = Math.max(0, this.grantCooldown - dt);
      if (this.tempStaffTimers.length > 0) {
        for (let i = this.tempStaffTimers.length - 1; i >= 0; i--) {
          this.tempStaffTimers[i] -= dt;
          if (this.tempStaffTimers[i] <= 0) {
            this.tempStaffTimers.splice(i, 1);
            this.tempStaffBusy = Math.max(0, this.tempStaffBusy - 1);
          }
        }
      }
      const recoveryPower = this.rooms.filter((r) => r.mode === "recovery").reduce((sum, r) => sum + (r.level === 2 ? 1.6 : 1), 0);
      const activeOutbreakWards = this.wards.filter((w) => w.hasOutbreak);
      if (activeOutbreakWards.length > 0) {
        const healthDrainPerSec = Math.max(0.25, activeOutbreakWards.length * 1.45 - recoveryPower * 0.95);
        this.neighborhoodHealth = clamp(this.neighborhoodHealth - healthDrainPerSec * dt, 0, 100);
        for (const w of activeOutbreakWards) {
          if (recoveryPower > 0) {
            w.outbreakSeverity -= recoveryPower * 4.8 * dt;
            if (w.outbreakSeverity <= 0) {
              this.clearOutbreak(w);
            }
          } else {
            w.outbreakSeverity = clamp(w.outbreakSeverity + 1.5 * dt, 0, 100);
          }
        }
      } else {
        const baths = this.rooms.find((r) => r.id === "baths" && r.mode === "active");
        if (baths) {
          this.neighborhoodHealth = clamp(
            this.neighborhoodHealth + (baths.level === 2 ? 0.65 : 0.4) * dt,
            0,
            100
          );
        }
      }
      this.outbreakCheckTimer -= dt;
      if (this.outbreakCheckTimer <= 0) {
        this.outbreakCheckTimer = 11;
        if (activeOutbreakWards.length < 2 && this.week >= 2) {
          const riskiest = [...this.wards].filter((w) => !w.hasOutbreak).sort((a, b) => b.outbreakRisk - a.outbreakRisk)[0];
          if (riskiest && riskiest.outbreakRisk >= 45) {
            const chance = (riskiest.outbreakRisk - 32) / 100;
            if (this.nextRand() < chance) {
              this.triggerOutbreak(riskiest.id);
            }
          }
        }
      }
      this.weekTimer += dt;
      if (this.weekTimer >= WEEK_DURATION_SECONDS) {
        this.weekTimer -= WEEK_DURATION_SECONDS;
        this.advanceWeek();
      }
      this.checkEndConditions();
      this.emitState();
    }
    advanceWeek() {
      this.week += 1;
      let weeklyFunds = -18;
      let weeklyInfluence = 0;
      let weeklyIntegration = 0;
      let weeklySanitationBoost = 0;
      for (const r of this.rooms) {
        if (r.mode === "idle") continue;
        const mult = r.level === 2 ? 1.55 : 1;
        if (r.mode === "recovery") {
          weeklyFunds -= 8;
          continue;
        }
        if (r.id === "english") {
          weeklyIntegration += Math.round(7 * mult);
          weeklyInfluence += r.level === 2 ? 2 : 1;
        } else if (r.id === "nursery") {
          weeklyFunds += Math.round(24 * mult);
          weeklyIntegration += Math.round(5 * mult);
        } else if (r.id === "baths") {
          weeklySanitationBoost += Math.round(8 * mult);
          this.neighborhoodHealth = clamp(this.neighborhoodHealth + Math.round(3 * mult), 0, 100);
        } else if (r.id === "trades") {
          weeklyFunds += Math.round(26 * mult);
          weeklyIntegration += Math.round(10 * mult);
        }
      }
      this.funds += weeklyFunds;
      this.influence += weeklyInfluence;
      this.score += weeklyIntegration * 5;
      for (const w of this.wards) {
        w.overcrowding = clamp(w.overcrowding + 3, 10, 100);
        w.sanitation = clamp(w.sanitation - 4 + weeklySanitationBoost, 5, 100);
        w.integration = clamp(w.integration + Math.round(weeklyIntegration * 0.45), 0, 100);
        const targetRisk = clamp(
          Math.round((100 - w.sanitation) * 0.58 + w.overcrowding * 0.34),
          5,
          98
        );
        w.outbreakRisk = Math.round(w.outbreakRisk * 0.4 + targetRisk * 0.6);
      }
      const avgInteg = this.wards.reduce((s, w) => s + w.integration, 0) / this.wards.length;
      if (avgInteg >= 60 && !this.badges.some((b) => b.id === "beacon_ward")) {
        this.badges.push({ id: "beacon_ward", label: "Beacon of the Ward" });
        this.score += 150;
        this.emit("sfx", "badge");
        this.emit("toast", "Earned Service Badge: Beacon of the Ward (+150)!");
      }
      if (this.week === 5 && this.staffTotal < 5) {
        this.staffTotal = 5;
        this.emit("toast", "A new community volunteer joined Hearth & Ward (+1 Staff)!");
        this.emit("sfx", "badge");
      }
      if (this.week === 3 && this.wards.every((w) => !w.hasOutbreak)) {
        this.triggerOutbreak();
      }
      const eventSchedule = {
        3: "nativist_port_bill",
        5: "waterworks_ordinance",
        8: "nativist_work_ban",
        10: "tenement_inspection_charter"
      };
      const scheduledId = eventSchedule[this.week];
      if (scheduledId && !this.triggeredEventIds.has(scheduledId)) {
        const ev = CIVIC_EVENTS.find((e) => e.id === scheduledId);
        if (ev) {
          this.triggeredEventIds.add(scheduledId);
          this.pendingEvent = ev;
          this.emit("sfx", "bell");
        }
      }
      if (!this.endless && this.week > MAX_WEEKS) {
        this.week = MAX_WEEKS;
        this.victory = true;
        this.screen = "gameover";
        this.gameOverReason = "You guided Hearth & Ward Settlement House through a full year of urban growth, curbed waterborne outbreaks, and opened doors for newcomer families!";
        this.emit("sfx", "badge");
      }
    }
    checkEndConditions() {
      if (this.screen !== "playing") return;
      if (this.neighborhoodHealth <= 0) {
        this.neighborhoodHealth = 0;
        this.victory = false;
        this.screen = "gameover";
        this.gameOverReason = "Overwhelmed by unchecked tenement outbreaks, neighborhood health collapsed before municipal clinics could respond.";
        this.emit("sfx", "alert");
      } else if (this.funds < -50) {
        this.victory = false;
        this.screen = "gameover";
        this.gameOverReason = "Hearth & Ward exhausted its operating reserves and had to close its doors.";
        this.emit("sfx", "alert");
      }
    }
  };

  // src/ui.ts
  function $(id) {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing DOM element #${id}`);
    return el;
  }
  var HudController = class {
    sim;
    audio;
    activeTab = "ward";
    toastTimeout = null;
    lastEventId = null;
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindStaticButtons();
      this.bindSimEvents();
      this.render(this.sim.getSnapshot());
    }
    bindStaticButtons() {
      $("btn-start").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.startGame();
        this.syncCompactDrawers();
      });
      $("btn-pause").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.togglePause();
      });
      $("btn-speed").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.toggleSpeed();
      });
      $("btn-mute").addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        $("btn-mute").textContent = muted ? "Muted" : "Sound";
        $("btn-mute").classList.toggle("active", !muted);
      });
      $("btn-help").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("click");
        this.sim.setPaused(true);
        $("modal-help").classList.remove("hidden");
      });
      $("btn-close-help").addEventListener("click", () => {
        this.audio.playSfx("click");
        $("modal-help").classList.add("hidden");
        this.sim.setPaused(false);
      });
      $("btn-toggle-house").addEventListener("click", () => {
        const body = $("house-body");
        const collapsed = body.classList.toggle("collapsed");
        $("btn-toggle-house").textContent = collapsed ? "\u25B8" : "\u25BE";
      });
      $("btn-toggle-ward").addEventListener("click", () => {
        const body = $("ward-body");
        const collapsed = body.classList.toggle("collapsed");
        $("btn-toggle-ward").textContent = collapsed ? "\u25B8" : "\u25BE";
      });
      $("tab-ward").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.activeTab = "ward";
        this.updateTabs();
      });
      $("tab-funding").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.activeTab = "funding";
        this.updateTabs();
      });
      $("act-sanitize").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.dispatchSanitation();
      });
      $("act-housing").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.dispatchHousingRelief();
      });
      $("act-triage").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.dispatchTriage();
      });
      $("fund-supplies").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.buySupplies();
      });
      $("fund-penny").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.runFunding("penny");
      });
      $("fund-gala").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.runFunding("gala");
      });
      $("fund-grant").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.runFunding("grant");
      });
      $("btn-endless").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.continueEndless();
      });
      $("btn-restart").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.restartGame();
      });
    }
    bindSimEvents() {
      this.sim.on("state", (snap) => this.render(snap));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.sim.on("sfx", (key) => this.audio.playSfx(key));
      this.syncCompactDrawers();
      window.addEventListener("resize", () => this.syncCompactDrawers());
    }
    syncCompactDrawers() {
      const compact = window.innerHeight <= 460;
      const houseBody = $("house-body");
      const wardBody = $("ward-body");
      if (compact) {
        houseBody.classList.add("collapsed");
        wardBody.classList.add("collapsed");
        $("btn-toggle-house").textContent = "\u25B8";
        $("btn-toggle-ward").textContent = "\u25B8";
      } else {
        houseBody.classList.remove("collapsed");
        wardBody.classList.remove("collapsed");
        $("btn-toggle-house").textContent = "\u25BE";
        $("btn-toggle-ward").textContent = "\u25BE";
      }
    }
    updateTabs() {
      $("tab-ward").classList.toggle("active", this.activeTab === "ward");
      $("tab-funding").classList.toggle("active", this.activeTab === "funding");
      $("view-ward").classList.toggle("hidden", this.activeTab !== "ward");
      $("view-funding").classList.toggle("hidden", this.activeTab !== "funding");
    }
    showToast(msg) {
      const bar = $("toast-bar");
      bar.textContent = msg;
      bar.classList.remove("hidden");
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        bar.classList.add("hidden");
      }, 3400);
    }
    render(snap) {
      const isPlaying = snap.screen === "playing";
      const isTitle = snap.screen === "title";
      const isOver = snap.screen === "gameover";
      $("screen-title").classList.toggle("hidden", !isTitle);
      $("hud-top").classList.toggle("hidden", isTitle);
      $("hud-columns").classList.toggle("hidden", isTitle);
      $("screen-gameover").classList.toggle("hidden", !isOver);
      $("hud-week").textContent = snap.endless ? `Week ${snap.week}` : `Week ${snap.week} / ${snap.maxWeeks}`;
      $("hud-season").textContent = snap.season;
      $("hud-week-bar").style.width = `${Math.round(snap.weekProgress * 100)}%`;
      $("hud-funds").textContent = snap.funds < 0 ? `-$${Math.abs(snap.funds)}` : `$${snap.funds}`;
      $("hud-staff").textContent = `${snap.staffAvailable} / ${snap.staffTotal}`;
      $("hud-supplies").textContent = `${snap.supplies}`;
      $("hud-influence").textContent = `${snap.influence}`;
      $("hud-health").textContent = `${snap.neighborhoodHealth}%`;
      $("hud-score").textContent = `${snap.score}`;
      const healthPill = $("hud-health").parentElement;
      if (healthPill) {
        healthPill.classList.toggle("low", snap.neighborhoodHealth <= 35);
      }
      $("btn-pause").textContent = snap.paused ? "Resume" : "Pause";
      $("btn-pause").classList.toggle("active", snap.paused);
      $("btn-speed").textContent = `${snap.speed}x`;
      $("btn-speed").classList.toggle("active", snap.speed === 2);
      $("btn-mute").textContent = this.audio.isMuted() ? "Muted" : "Sound";
      const outbreakBanner = $("outbreak-banner");
      if (isPlaying && snap.activeOutbreaks > 0) {
        const names = snap.wards.filter((w) => w.hasOutbreak).map((w) => w.name).join(", ");
        $("outbreak-banner-text").textContent = snap.recoveryWardsCount > 0 ? `Outbreak in ${names} \u2014 Recovery Ward active (${snap.recoveryWardsCount}). Dispatch Sanitation!` : `Waterborne Outbreak in ${names}! Convert a room to Recovery Ward & dispatch Sanitation!`;
        outbreakBanner.classList.remove("hidden");
      } else {
        outbreakBanner.classList.add("hidden");
      }
      this.renderRooms(snap);
      this.renderWardInspector(snap);
      this.renderFunding(snap);
      this.renderCivicEvent(snap);
      if (isOver) {
        $("summary-eyebrow").textContent = snap.victory ? "12-Week Term Complete" : "Term Ended";
        $("summary-title").textContent = snap.victory ? "A Thriving Neighborhood" : "Hearth & Ward Closed";
        $("summary-reason").textContent = snap.gameOverReason;
        $("sum-weeks").textContent = `${snap.week}`;
        $("sum-score").textContent = `${snap.score}`;
        $("sum-health").textContent = `${snap.neighborhoodHealth}%`;
        $("sum-badges").textContent = `${snap.badges.length}`;
        $("btn-endless").classList.toggle("hidden", !snap.victory);
      }
    }
    renderRooms(snap) {
      const list = $("rooms-list");
      list.innerHTML = "";
      for (const room of snap.rooms) {
        const card = document.createElement("div");
        card.className = `room-card ${room.mode === "recovery" ? "ward-mode" : room.mode === "active" ? "active" : ""}`;
        const tagLabel = room.mode === "recovery" ? "Recovery Ward" : room.mode === "active" ? `Open \xB7 Lv.${room.level}` : `Closed \xB7 Lv.${room.level}`;
        card.innerHTML = `
        <div class="room-top">
          <span class="room-name">${room.name}</span>
          <span class="room-tag">${tagLabel}</span>
        </div>
        <div class="room-desc">${room.mode === "recovery" ? "Treats waterborne outbreaks & shields neighborhood health." : room.shortDesc}</div>
        <div class="room-btns"></div>
      `;
        const btns = card.querySelector(".room-btns");
        const toggleBtn = document.createElement("button");
        toggleBtn.className = `mini-btn ${room.mode === "active" ? "teal" : ""}`;
        toggleBtn.textContent = room.mode === "idle" ? "Open (1 Staff)" : "Close";
        toggleBtn.disabled = room.mode === "idle" && snap.staffAvailable < room.staffCost;
        toggleBtn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.sim.toggleRoom(room.id);
        });
        btns.appendChild(toggleBtn);
        const recBtn = document.createElement("button");
        recBtn.className = `mini-btn ${room.mode === "recovery" ? "teal" : "crimson"}`;
        recBtn.textContent = room.mode === "recovery" ? "Restore" : "Recovery Ward";
        recBtn.disabled = room.mode === "idle" && snap.staffAvailable < room.staffCost;
        recBtn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.sim.convertRoom(room.id);
        });
        btns.appendChild(recBtn);
        if (room.level < 2) {
          const upgBtn = document.createElement("button");
          upgBtn.className = "mini-btn";
          upgBtn.textContent = `Upgrade $${room.upgradeCost}`;
          upgBtn.disabled = snap.funds < room.upgradeCost;
          upgBtn.addEventListener("click", () => {
            this.audio.unlockAndStartBgm();
            this.sim.upgradeRoom(room.id);
          });
          btns.appendChild(upgBtn);
        }
        list.appendChild(card);
      }
      const badgesIcons = $("badges-icons");
      badgesIcons.innerHTML = "";
      if (snap.badges.length === 0) {
        const none = document.createElement("span");
        none.textContent = "None yet";
        badgesIcons.appendChild(none);
      } else {
        for (const b of snap.badges) {
          const img = document.createElement("img");
          img.src = "assets/sprites/service_badge.png";
          img.alt = b.label;
          img.title = b.label;
          img.className = "badge-mini";
          badgesIcons.appendChild(img);
        }
      }
    }
    renderWardInspector(snap) {
      const ward = snap.wards.find((w) => w.id === snap.selectedWardId) ?? snap.wards[0];
      if (!ward) return;
      $("ward-title").textContent = ward.name;
      $("ward-subtitle").textContent = ward.subtitle;
      const badge = $("ward-status-badge");
      if (ward.hasOutbreak) {
        badge.textContent = `Active Outbreak (${Math.round(ward.outbreakSeverity)}%)`;
        badge.className = "ward-badge outbreak";
      } else if (ward.outbreakRisk >= 60) {
        badge.textContent = "High Outbreak Risk";
        badge.className = "ward-badge warn";
      } else {
        badge.textContent = "Stable Ward";
        badge.className = "ward-badge calm";
      }
      $("m-sanitation-val").textContent = `${Math.round(ward.sanitation)}%`;
      $("m-sanitation").style.width = `${Math.round(ward.sanitation)}%`;
      $("m-crowd-val").textContent = `${Math.round(ward.overcrowding)}%`;
      $("m-crowd").style.width = `${Math.round(ward.overcrowding)}%`;
      $("m-risk-val").textContent = `${Math.round(ward.outbreakRisk)}%`;
      $("m-risk").style.width = `${Math.round(ward.outbreakRisk)}%`;
      $("m-integ-val").textContent = `${Math.round(ward.integration)}%`;
      $("m-integ").style.width = `${Math.round(ward.integration)}%`;
      const btnSan = $("act-sanitize");
      btnSan.disabled = snap.supplies < 1 || snap.staffAvailable < 1;
      const btnHouse = $("act-housing");
      btnHouse.disabled = snap.funds < 25 || snap.staffAvailable < 1;
      const btnTriage = $("act-triage");
      btnTriage.classList.toggle("hidden", !ward.hasOutbreak);
      btnTriage.disabled = snap.supplies < 2 || snap.funds < 20;
    }
    renderFunding(snap) {
      $("fund-supplies").disabled = snap.funds < 25;
      const btnPenny = $("fund-penny");
      btnPenny.disabled = snap.pennyCooldown > 0;
      $("fund-penny-cost").textContent = snap.pennyCooldown > 0 ? `Ready in ${snap.pennyCooldown}s` : "+$35 \xB7 +3% Health";
      const btnGala = $("fund-gala");
      btnGala.disabled = snap.galaCooldown > 0 || snap.influence < 2;
      $("fund-gala-cost").textContent = snap.galaCooldown > 0 ? `Ready in ${snap.galaCooldown}s` : "2 Petitions \u2192 +$95";
      const btnGrant = $("fund-grant");
      btnGrant.disabled = snap.grantCooldown > 0 || snap.influence < 5;
      $("fund-grant-cost").textContent = snap.grantCooldown > 0 ? `Ready in ${snap.grantCooldown}s` : "Req 5 Petitions \u2192 +$110 & +2 Sup";
    }
    renderCivicEvent(snap) {
      const modal = $("modal-event");
      const ev = snap.pendingEvent;
      if (!ev || snap.screen !== "playing") {
        modal.classList.add("hidden");
        this.lastEventId = null;
        return;
      }
      modal.classList.remove("hidden");
      if (this.lastEventId === ev.id) return;
      this.lastEventId = ev.id;
      $("event-type").textContent = ev.eyebrow;
      $("event-title").textContent = ev.title;
      $("event-desc").textContent = ev.description;
      const choicesBox = $("event-choices");
      choicesBox.innerHTML = "";
      ev.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.className = `action-btn ${idx === 0 ? "primary" : ""}`;
        btn.disabled = snap.influence < choice.influenceCost || snap.funds < choice.fundsCost;
        btn.innerHTML = `
        <span class="act-name">${choice.label}</span>
        <span class="act-cost">${choice.effectHint}</span>
      `;
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.sim.resolveEvent(idx);
        });
        choicesBox.appendChild(btn);
      });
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
    const audio = new GameAudio();
    const sim = new Simulation();
    const scene = new NeighborhoodScene();
    scene.setSimulation(sim);
    new HudController(sim, audio);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#231812",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scene: [scene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.addEventListener("keydown", (e) => {
      if (e.code === "Space" && sim.getSnapshot().screen === "playing") {
        e.preventDefault();
        sim.togglePause();
      } else if (e.key === "1") {
        if (sim.getSnapshot().speed !== 1) sim.toggleSpeed();
      } else if (e.key === "2") {
        if (sim.getSnapshot().speed !== 2) sim.toggleSpeed();
      } else if (e.key.toLowerCase() === "m") {
        audio.toggleMute();
        sim.emitState();
      } else if (e.key === "Escape") {
        document.getElementById("modal-help")?.classList.add("hidden");
        if (sim.getSnapshot().screen === "playing" && !sim.getSnapshot().pendingEvent) {
          sim.setPaused(false);
        }
      }
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const stepSize = 0.1;
        let remaining = Math.max(0, seconds);
        while (remaining > 0) {
          const dt = Math.min(stepSize, remaining);
          sim.step(dt);
          remaining -= dt;
        }
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      startGame() {
        audio.unlockAndStartBgm();
        sim.startGame();
      },
      restartGame() {
        audio.unlockAndStartBgm();
        sim.restartGame();
      },
      selectWard(wardId) {
        sim.selectWard(wardId);
      },
      toggleRoom(roomId) {
        sim.toggleRoom(roomId);
      },
      convertRoom(roomId) {
        sim.convertRoom(roomId);
      },
      upgradeRoom(roomId) {
        sim.upgradeRoom(roomId);
      },
      dispatchSanitation(wardId) {
        return sim.dispatchSanitation(wardId);
      },
      dispatchHousingRelief(wardId) {
        return sim.dispatchHousingRelief(wardId);
      },
      dispatchTriage(wardId) {
        return sim.dispatchTriage(wardId);
      },
      triggerOutbreak(wardId) {
        sim.triggerOutbreak(wardId);
      },
      buySupplies() {
        return sim.buySupplies();
      },
      runFunding(kind) {
        return sim.runFunding(kind);
      },
      resolveEvent(choiceIndex) {
        return sim.resolveEvent(choiceIndex);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVY2MmJlYS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvTmVpZ2hib3Job29kU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgTmVpZ2hib3Job29kU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9OZWlnaGJvcmhvb2RTY2VuZSc7XG5pbXBvcnQgeyBTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IFJvb21JZCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWknO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBsb2NhbCBPRkwgU3BlY3RyYWwgZm9udHMgYmVmb3JlIHJlbmRlcmluZyBDYW52YXMvV2ViR0wgdGV4dFxuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGV2ZW4gaWYgZm9udCByZWFkaW5lc3MgcmVqZWN0c1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuICBjb25zdCBzaW0gPSBuZXcgU2ltdWxhdGlvbigpO1xuICBjb25zdCBzY2VuZSA9IG5ldyBOZWlnaGJvcmhvb2RTY2VuZSgpO1xuICBzY2VuZS5zZXRTaW11bGF0aW9uKHNpbSk7XG5cbiAgLy8gSW5pdGlhbGl6ZSBkaWVnZXRpYyBIVE1ML0NTUyBIVUQgY29udHJvbGxlclxuICBuZXcgSHVkQ29udHJvbGxlcihzaW0sIGF1ZGlvKTtcblxuICAvLyBCb290IFBoYXNlciA0IGZ1bGwtdmlld3BvcnQgcmVzcG9uc2l2ZSBjYW52YXNcbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMjMxODEyJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnICYmIHNpbS5nZXRTbmFwc2hvdCgpLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBzaW0udG9nZ2xlUGF1c2UoKTtcbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMScpIHtcbiAgICAgIGlmIChzaW0uZ2V0U25hcHNob3QoKS5zcGVlZCAhPT0gMSkgc2ltLnRvZ2dsZVNwZWVkKCk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJzInKSB7XG4gICAgICBpZiAoc2ltLmdldFNuYXBzaG90KCkuc3BlZWQgIT09IDIpIHNpbS50b2dnbGVTcGVlZCgpO1xuICAgIH0gZWxzZSBpZiAoZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ20nKSB7XG4gICAgICBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICBzaW0uZW1pdFN0YXRlKCk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1oZWxwJyk/LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgaWYgKHNpbS5nZXRTbmFwc2hvdCgpLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICFzaW0uZ2V0U25hcHNob3QoKS5wZW5kaW5nRXZlbnQpIHtcbiAgICAgICAgc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgICB9XG4gICAgfVxuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nIGFuZCBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBTaXplID0gMC4xO1xuICAgICAgbGV0IHJlbWFpbmluZyA9IE1hdGgubWF4KDAsIHNlY29uZHMpO1xuICAgICAgd2hpbGUgKHJlbWFpbmluZyA+IDApIHtcbiAgICAgICAgY29uc3QgZHQgPSBNYXRoLm1pbihzdGVwU2l6ZSwgcmVtYWluaW5nKTtcbiAgICAgICAgc2ltLnN0ZXAoZHQpO1xuICAgICAgICByZW1haW5pbmcgLT0gZHQ7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZSgpIHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzaW0uc3RhcnRHYW1lKCk7XG4gICAgfSxcbiAgICByZXN0YXJ0R2FtZSgpIHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzaW0ucmVzdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIHNlbGVjdFdhcmQod2FyZElkOiBzdHJpbmcpIHtcbiAgICAgIHNpbS5zZWxlY3RXYXJkKHdhcmRJZCk7XG4gICAgfSxcbiAgICB0b2dnbGVSb29tKHJvb21JZDogUm9vbUlkKSB7XG4gICAgICBzaW0udG9nZ2xlUm9vbShyb29tSWQpO1xuICAgIH0sXG4gICAgY29udmVydFJvb20ocm9vbUlkOiBSb29tSWQpIHtcbiAgICAgIHNpbS5jb252ZXJ0Um9vbShyb29tSWQpO1xuICAgIH0sXG4gICAgdXBncmFkZVJvb20ocm9vbUlkOiBSb29tSWQpIHtcbiAgICAgIHNpbS51cGdyYWRlUm9vbShyb29tSWQpO1xuICAgIH0sXG4gICAgZGlzcGF0Y2hTYW5pdGF0aW9uKHdhcmRJZD86IHN0cmluZykge1xuICAgICAgcmV0dXJuIHNpbS5kaXNwYXRjaFNhbml0YXRpb24od2FyZElkKTtcbiAgICB9LFxuICAgIGRpc3BhdGNoSG91c2luZ1JlbGllZih3YXJkSWQ/OiBzdHJpbmcpIHtcbiAgICAgIHJldHVybiBzaW0uZGlzcGF0Y2hIb3VzaW5nUmVsaWVmKHdhcmRJZCk7XG4gICAgfSxcbiAgICBkaXNwYXRjaFRyaWFnZSh3YXJkSWQ/OiBzdHJpbmcpIHtcbiAgICAgIHJldHVybiBzaW0uZGlzcGF0Y2hUcmlhZ2Uod2FyZElkKTtcbiAgICB9LFxuICAgIHRyaWdnZXJPdXRicmVhayh3YXJkSWQ/OiBzdHJpbmcpIHtcbiAgICAgIHNpbS50cmlnZ2VyT3V0YnJlYWsod2FyZElkKTtcbiAgICB9LFxuICAgIGJ1eVN1cHBsaWVzKCkge1xuICAgICAgcmV0dXJuIHNpbS5idXlTdXBwbGllcygpO1xuICAgIH0sXG4gICAgcnVuRnVuZGluZyhraW5kOiAncGVubnknIHwgJ2dhbGEnIHwgJ2dyYW50Jykge1xuICAgICAgcmV0dXJuIHNpbS5ydW5GdW5kaW5nKGtpbmQpO1xuICAgIH0sXG4gICAgcmVzb2x2ZUV2ZW50KGNob2ljZUluZGV4OiBudW1iZXIpIHtcbiAgICAgIHJldHVybiBzaW0ucmVzb2x2ZUV2ZW50KGNob2ljZUluZGV4KTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPSAnYmVsbCcgfCAnc3RhbXAnIHwgJ2NvaW4nIHwgJ2FsZXJ0JyB8ICdiYWRnZScgfCAnY2xpY2snO1xuXG5leHBvcnQgY2xhc3MgR2FtZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSB1bmxvY2tlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjUyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdoZWFydGhfd2FyZF9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDcwLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLm1nci5sb2FkKHtcbiAgICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9wYXJsb3IubXAzJyxcbiAgICAgICAgYmVsbDogJ2Fzc2V0cy9hdWRpby9zZnhfYmVsbC53YXYnLFxuICAgICAgICBzdGFtcDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RhbXAud2F2JyxcbiAgICAgICAgY29pbjogJ2Fzc2V0cy9hdWRpby9zZnhfY29pbi53YXYnLFxuICAgICAgICBhbGVydDogJ2Fzc2V0cy9hdWRpby9zZnhfYWxlcnQud2F2JyxcbiAgICAgICAgYmFkZ2U6ICdhc3NldHMvYXVkaW8vc2Z4X2JhZGdlLndhdicsXG4gICAgICAgIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICAgICAgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBBdWRpbyBkZWNvZGUgZmFpbHVyZXMgYXJlIG5vbi1mYXRhbCBpbiBoZWFkbGVzcyBlbnZpcm9ubWVudHMuXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy51bmxvY2tlZCkge1xuICAgICAgdGhpcy51bmxvY2tlZCA9IHRydWU7XG4gICAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICAgIHZvaWQgdGhpcy5wcmVsb2FkKCkudGhlbigoKSA9PiB7XG4gICAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KGtleTogU2Z4S2V5LCB2b2x1bWUgPSAwLjY1KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkKSByZXR1cm47XG4gICAgdGhpcy5tZ3IucGxheVNmeChrZXksIHsgdm9sdW1lLCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQpIHtcbiAgICAgIHRoaXMudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB9XG4gICAgdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tZ3IuaXNNdXRlZCgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgU0VUVExFTUVOVF9QT1MsIFdBUkRfQ09ORklHUyB9IGZyb20gJy4uL2RhdGEnO1xuaW1wb3J0IHsgU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgRmxvYXRpbmdGZWVkYmFjaywgR2FtZVNuYXBzaG90LCBXYXJkU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IEJHX1cgPSAyMDQ4O1xuY29uc3QgQkdfSCA9IDEwMjQ7XG5cbmludGVyZmFjZSBXYXJkVmlzdWFsIHtcbiAgaWQ6IHN0cmluZztcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBhbGVydEdsb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgbGFiZWxCZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBsYWJlbFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdGF0dXNEb3Q6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHdvcmxkWDogbnVtYmVyO1xuICB3b3JsZFk6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIE5laWdoYm9yaG9vZFNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBTaW11bGF0aW9uO1xuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgaG91c2VTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgaG91c2VHbG93ITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHN0cmVldGNhciE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBzdHJlZXRjYXJMaWdodCE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBzdHJlZXRjYXJEaXIgPSAxO1xuICBwcml2YXRlIHN0cmVldGNhclBhdXNlID0gMDtcblxuICBwcml2YXRlIHdhcmRWaXN1YWxzID0gbmV3IE1hcDxzdHJpbmcsIFdhcmRWaXN1YWw+KCk7XG4gIHByaXZhdGUgbGFtcEdsb3dzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICBwcml2YXRlIHNtb2tlUHVmZnM6IEFycmF5PHsgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjOyB2eDogbnVtYmVyOyB2eTogbnVtYmVyOyBsaWZlOiBudW1iZXI7IG1heExpZmU6IG51bWJlciB9PiA9IFtdO1xuICBwcml2YXRlIHNtb2tlVGltZXIgPSAwO1xuICBwcml2YXRlIHB1bHNlVGltZSA9IDA7XG5cbiAgcHJpdmF0ZSBib3VuZE9uU3RhdGU/OiAoc25hcDogR2FtZVNuYXBzaG90KSA9PiB2b2lkO1xuICBwcml2YXRlIGJvdW5kT25GZWVkYmFjaz86IChmYjogRmxvYXRpbmdGZWVkYmFjaykgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZE9uUmVzaXplPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ05laWdoYm9yaG9vZFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTaW11bGF0aW9uKHNpbTogU2ltdWxhdGlvbik6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCduZWlnaGJvcmhvb2RfYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL25laWdoYm9yaG9vZF9iZy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NldHRsZW1lbnRfaG91c2UnLCAnYXNzZXRzL3Nwcml0ZXMvc2V0dGxlbWVudF9ob3VzZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RlbmVtZW50X2EnLCAnYXNzZXRzL3Nwcml0ZXMvdGVuZW1lbnRfYS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RlbmVtZW50X2InLCAnYXNzZXRzL3Nwcml0ZXMvdGVuZW1lbnRfYi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RlbmVtZW50X2MnLCAnYXNzZXRzL3Nwcml0ZXMvdGVuZW1lbnRfYy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3N0cmVldGNhcicsICdhc3NldHMvc3ByaXRlcy9zdHJlZXRjYXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzZXJ2aWNlX2JhZGdlJywgJ2Fzc2V0cy9zcHJpdGVzL3NlcnZpY2VfYmFkZ2UucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMud2FyZFZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLmxhbXBHbG93cyA9IFtdO1xuICAgIHRoaXMuc21va2VQdWZmcyA9IFtdO1xuICAgIHRoaXMucHVsc2VUaW1lID0gMDtcbiAgICB0aGlzLnN0cmVldGNhckRpciA9IDE7XG4gICAgdGhpcy5zdHJlZXRjYXJQYXVzZSA9IDA7XG5cbiAgICAvLyAxLiBCYWNrZ3JvdW5kIDE5MDBzIE5laWdoYm9yaG9vZCBNYXBcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZShCR19XIC8gMiwgQkdfSCAvIDIsICduZWlnaGJvcmhvb2RfYmcnKS5zZXREZXB0aCgwKTtcblxuICAgIC8vIENyZWF0ZSBzb2Z0IHJhZGlhbCBnbG93IHRleHR1cmUgb25jZSAocGVyc2lzdHMgYWNyb3NzIHJlc3RhcnRzKVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3NvZnRfZ2xvdycpKSB7XG4gICAgICBjb25zdCB0ZXggPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygnc29mdF9nbG93JywgMTI4LCAxMjgpO1xuICAgICAgaWYgKHRleCkge1xuICAgICAgICBjb25zdCBjdHggPSB0ZXguZ2V0Q29udGV4dCgpO1xuICAgICAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KDY0LCA2NCwgNCwgNjQsIDY0LCA2NCk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDI1NSwgMjQwLCAyMDAsIDEpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNDUsICdyZ2JhKDI1NSwgMjA1LCAxMTAsIDAuNDIpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDI1NSwgMTkwLCA5MCwgMCknKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCAxMjgsIDEyOCk7XG4gICAgICAgIHRleC5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gV2FybSBHYXNsYW1wIEhhbG9zIGFsb25nIHRoZSBjb2JibGVzdG9uZSBzdHJlZXRzXG4gICAgY29uc3QgbGFtcENvb3JkczogQXJyYXk8W251bWJlciwgbnVtYmVyXT4gPSBbXG4gICAgICBbMC4zMDUsIDAuNTZdLFxuICAgICAgWzAuNDM1LCAwLjU3XSxcbiAgICAgIFswLjU3NSwgMC41N10sXG4gICAgICBbMC43MywgMC41N10sXG4gICAgICBbMC4xMDUsIDAuNzhdLFxuICAgICAgWzAuOTIsIDAuNzhdLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbbngsIG55XSBvZiBsYW1wQ29vcmRzKSB7XG4gICAgICBjb25zdCBnbG93ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKG54ICogQkdfVywgbnkgKiBCR19ILCAnc29mdF9nbG93JylcbiAgICAgICAgLnNldFNjYWxlKDEuMSlcbiAgICAgICAgLnNldEFscGhhKDAuMzIpXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgICAuc2V0RGVwdGgoMik7XG4gICAgICB0aGlzLmxhbXBHbG93cy5wdXNoKGdsb3cpO1xuICAgIH1cblxuICAgIC8vIDMuIENlbnRyYWwgSGVhcnRoICYgV2FyZCBTZXR0bGVtZW50IEhvdXNlXG4gICAgY29uc3QgaHggPSBTRVRUTEVNRU5UX1BPUy5tYXBYICogQkdfVztcbiAgICBjb25zdCBoeSA9IFNFVFRMRU1FTlRfUE9TLm1hcFkgKiBCR19IO1xuXG4gICAgdGhpcy5ob3VzZUdsb3cgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKGh4LCBoeSAtIDI2LCAnc29mdF9nbG93JylcbiAgICAgIC5zZXRTY2FsZSgyLjgpXG4gICAgICAuc2V0QWxwaGEoMC4zNSlcbiAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgLnNldERlcHRoKDQpO1xuXG4gICAgdGhpcy5ob3VzZVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoaHgsIGh5LCAnc2V0dGxlbWVudF9ob3VzZScpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC44NilcbiAgICAgIC5zZXRTY2FsZShTRVRUTEVNRU5UX1BPUy5zY2FsZSlcbiAgICAgIC5zZXREZXB0aCgxMClcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAvLyBEaWVnZXRpYyBicmFzcyBwbGFxdWUgdW5kZXIgU2V0dGxlbWVudCBIb3VzZVxuICAgIGNvbnN0IHBsYXF1ZSA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTIpO1xuICAgIHBsYXF1ZS5maWxsU3R5bGUoMHgyMzFiMTUsIDAuODgpO1xuICAgIHBsYXF1ZS5saW5lU3R5bGUoMiwgMHhlMGFkNGYsIDEpO1xuICAgIHBsYXF1ZS5maWxsUm91bmRlZFJlY3QoaHggLSAxMDgsIGh5ICsgNiwgMjE2LCAzMCwgNyk7XG4gICAgcGxhcXVlLnN0cm9rZVJvdW5kZWRSZWN0KGh4IC0gMTA4LCBoeSArIDYsIDIxNiwgMzAsIDcpO1xuXG4gICAgdGhpcy5hZGRcbiAgICAgIC50ZXh0KGh4LCBoeSArIDIxLCAnSGVhcnRoICYgV2FyZCBIb3VzZScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmOGVlZDgnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMTMpO1xuXG4gICAgdGhpcy5ob3VzZVNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB0aGlzLmhvdXNlU3ByaXRlLFxuICAgICAgICBzY2FsZVg6IFNFVFRMRU1FTlRfUE9TLnNjYWxlICogMS4wNCxcbiAgICAgICAgc2NhbGVZOiBTRVRUTEVNRU5UX1BPUy5zY2FsZSAqIDEuMDQsXG4gICAgICAgIGR1cmF0aW9uOiA5MCxcbiAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gNC4gRml2ZSBJbnRlcmFjdGl2ZSBUZW5lbWVudCBXYXJkc1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIFdBUkRfQ09ORklHUykge1xuICAgICAgY29uc3Qgd3ggPSBjZmcubWFwWCAqIEJHX1c7XG4gICAgICBjb25zdCB3eSA9IGNmZy5tYXBZICogQkdfSDtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcih3eCwgd3kpLnNldERlcHRoKE1hdGgucm91bmQod3kgLyAxMCkpO1xuXG4gICAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IGFsZXJ0R2xvdyA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSgwLCAtNTYsICdzb2Z0X2dsb3cnKVxuICAgICAgICAuc2V0U2NhbGUoMi4xKVxuICAgICAgICAuc2V0VGludCgweGUwNDI0MilcbiAgICAgICAgLnNldEFscGhhKDApXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcblxuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKDAsIDAsIGNmZy5zcHJpdGVLZXkpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjg2KVxuICAgICAgICAuc2V0U2NhbGUoY2ZnLnNjYWxlKVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGxhYmVsQmcuZmlsbFN0eWxlKDB4MjMxYjE1LCAwLjg2KTtcbiAgICAgIGxhYmVsQmcubGluZVN0eWxlKDEuNSwgMHhjODk2NDMsIDAuOTUpO1xuICAgICAgbGFiZWxCZy5maWxsUm91bmRlZFJlY3QoLTg2LCA0LCAxNzIsIDI4LCA2KTtcbiAgICAgIGxhYmVsQmcuc3Ryb2tlUm91bmRlZFJlY3QoLTg2LCA0LCAxNzIsIDI4LCA2KTtcblxuICAgICAgY29uc3Qgc3RhdHVzRG90ID0gdGhpcy5hZGQuY2lyY2xlKC03MiwgMTgsIDYsIDB4M2I3ZDZmLCAxKTtcblxuICAgICAgY29uc3QgbGFiZWxUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoOCwgMTgsIGNmZy5uYW1lLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmYWYxZGQnLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbcmluZywgYWxlcnRHbG93LCBzcHJpdGUsIGxhYmVsQmcsIHN0YXR1c0RvdCwgbGFiZWxUZXh0XSk7XG5cbiAgICAgIHNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNpbSkge1xuICAgICAgICAgIHRoaXMuc2ltLnNlbGVjdFdhcmQoY2ZnLmlkKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHNwcml0ZSxcbiAgICAgICAgICBzY2FsZVg6IGNmZy5zY2FsZSAqIDEuMDUsXG4gICAgICAgICAgc2NhbGVZOiBjZmcuc2NhbGUgKiAxLjA1LFxuICAgICAgICAgIGR1cmF0aW9uOiA5MCxcbiAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLndhcmRWaXN1YWxzLnNldChjZmcuaWQsIHtcbiAgICAgICAgaWQ6IGNmZy5pZCxcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIHJpbmcsXG4gICAgICAgIGFsZXJ0R2xvdyxcbiAgICAgICAgbGFiZWxCZyxcbiAgICAgICAgbGFiZWxUZXh0LFxuICAgICAgICBzdGF0dXNEb3QsXG4gICAgICAgIHdvcmxkWDogd3gsXG4gICAgICAgIHdvcmxkWTogd3ksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyA1LiBBbmltYXRlZCAxOTAwcyBTdHJlZXRjYXIgZ2xpZGluZyBhbG9uZyB0aGUgaG9yaXpvbnRhbCB0cmFtIHRyYWNrc1xuICAgIGNvbnN0IHRyYWNrWSA9IEJHX0ggKiAwLjY4NTtcbiAgICB0aGlzLnN0cmVldGNhckxpZ2h0ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgyNjAsIHRyYWNrWSAtIDEyLCAnc29mdF9nbG93JylcbiAgICAgIC5zZXRTY2FsZSgxLjEpXG4gICAgICAuc2V0QWxwaGEoMC40NSlcbiAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgLnNldERlcHRoKDg0KTtcblxuICAgIHRoaXMuc3RyZWV0Y2FyID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgyMDAsIHRyYWNrWSwgJ3N0cmVldGNhcicpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC44MilcbiAgICAgIC5zZXRTY2FsZSgwLjUyKVxuICAgICAgLnNldERlcHRoKDg1KTtcblxuICAgIC8vIDYuIFJlc3BvbnNpdmUgQ2FtZXJhIEZyYW1pbmdcbiAgICB0aGlzLmZpdENhbWVyYSgpO1xuICAgIHRoaXMuYm91bmRPblJlc2l6ZSA9ICgpID0+IHRoaXMuZml0Q2FtZXJhKCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5ib3VuZE9uUmVzaXplKTtcblxuICAgIC8vIDcuIEJpbmQgU2ltdWxhdGlvbiBFdmVudHNcbiAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgIHRoaXMuYm91bmRPblN0YXRlID0gKHNuYXApID0+IHRoaXMuc3luY0Zyb21TdGF0ZShzbmFwKTtcbiAgICAgIHRoaXMuYm91bmRPbkZlZWRiYWNrID0gKGZiKSA9PiB0aGlzLnNwYXduRmxvYXRpbmdGZWVkYmFjayhmYik7XG4gICAgICB0aGlzLnNpbS5vbignc3RhdGUnLCB0aGlzLmJvdW5kT25TdGF0ZSk7XG4gICAgICB0aGlzLnNpbS5vbignZmVlZGJhY2snLCB0aGlzLmJvdW5kT25GZWVkYmFjayk7XG4gICAgICB0aGlzLnN5bmNGcm9tU3RhdGUodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgfVxuXG4gICAgdGhpcy5ldmVudHMub25jZShQaGFzZXIuU2NlbmVzLkV2ZW50cy5TSFVURE9XTiwgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuYm91bmRPblJlc2l6ZSkge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5ib3VuZE9uUmVzaXplKTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnNpbSAmJiB0aGlzLmJvdW5kT25TdGF0ZSkge1xuICAgICAgICB0aGlzLnNpbS5vZmYoJ3N0YXRlJywgdGhpcy5ib3VuZE9uU3RhdGUpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc2ltICYmIHRoaXMuYm91bmRPbkZlZWRiYWNrKSB7XG4gICAgICAgIHRoaXMuc2ltLm9mZignZmVlZGJhY2snLCB0aGlzLmJvdW5kT25GZWVkYmFjayk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGZpdENhbWVyYSgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aCB8fCB3aW5kb3cuaW5uZXJXaWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0IHx8IHdpbmRvdy5pbm5lckhlaWdodDtcbiAgICBjb25zdCB6b29tID0gTWF0aC5tYXgodncgLyBCR19XLCB2aCAvIEJHX0gpO1xuICAgIGNhbS5zZXRab29tKHpvb20pO1xuICAgIGNhbS5jZW50ZXJPbihCR19XIC8gMiwgQkdfSCAqIDAuNTEpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jRnJvbVN0YXRlKHNuYXA6IEdhbWVTbmFwc2hvdCk6IHZvaWQge1xuICAgIC8vIEhpZ2hsaWdodCBzZWxlY3RlZCB3YXJkIGFuZCB1cGRhdGUgb3V0YnJlYWsvaGVhbHRoIGluZGljYXRvcnNcbiAgICBmb3IgKGNvbnN0IHdhcmQgb2Ygc25hcC53YXJkcykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy53YXJkVmlzdWFscy5nZXQod2FyZC5pZCk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG4gICAgICB0aGlzLnVwZGF0ZVdhcmRWaXN1YWwodmlzLCB3YXJkLCB3YXJkLmlkID09PSBzbmFwLnNlbGVjdGVkV2FyZElkKTtcbiAgICB9XG5cbiAgICAvLyBTZXR0bGVtZW50IGhvdXNlIHdhcm0gbGFudGVybiBnbG93IGludGVuc2lmaWVzIHdoZW4gcm9vbXMgYXJlIGFjdGl2ZVxuICAgIGNvbnN0IGFjdGl2ZVJvb21zID0gc25hcC5yb29tcy5maWx0ZXIoKHIpID0+IHIubW9kZSAhPT0gJ2lkbGUnKS5sZW5ndGg7XG4gICAgY29uc3QgaGFzUmVjb3ZlcnkgPSBzbmFwLnJlY292ZXJ5V2FyZHNDb3VudCA+IDA7XG4gICAgdGhpcy5ob3VzZUdsb3cuc2V0VGludChoYXNSZWNvdmVyeSA/IDB4ZTA1ODQ4IDogMHhmZmQwNzgpO1xuICAgIHRoaXMuaG91c2VHbG93LnNldEFscGhhKDAuMjQgKyBhY3RpdmVSb29tcyAqIDAuMDgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVXYXJkVmlzdWFsKHZpczogV2FyZFZpc3VhbCwgd2FyZDogV2FyZFN0YXRlLCBpc1NlbGVjdGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdmlzLnJpbmcuY2xlYXIoKTtcbiAgICBpZiAoaXNTZWxlY3RlZCkge1xuICAgICAgdmlzLnJpbmcubGluZVN0eWxlKDUsIDB4ZjJjNDVhLCAwLjk1KTtcbiAgICAgIHZpcy5yaW5nLnN0cm9rZUVsbGlwc2UoMCwgNiwgMTUyLCA1NCk7XG4gICAgICB2aXMucmluZy5maWxsU3R5bGUoMHhmMmM0NWEsIDAuMTYpO1xuICAgICAgdmlzLnJpbmcuZmlsbEVsbGlwc2UoMCwgNiwgMTUyLCA1NCk7XG4gICAgfVxuXG4gICAgaWYgKHdhcmQuaGFzT3V0YnJlYWspIHtcbiAgICAgIHZpcy5zdGF0dXNEb3Quc2V0RmlsbFN0eWxlKDB4ZDkzNjM2LCAxKTtcbiAgICAgIHZpcy5zcHJpdGUuc2V0VGludCgweGZmYjViNSk7XG4gICAgfSBlbHNlIGlmICh3YXJkLm91dGJyZWFrUmlzayA+PSA2MCkge1xuICAgICAgdmlzLnN0YXR1c0RvdC5zZXRGaWxsU3R5bGUoMHhlMDlmM2UsIDEpO1xuICAgICAgdmlzLnNwcml0ZS5jbGVhclRpbnQoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdmlzLnN0YXR1c0RvdC5zZXRGaWxsU3R5bGUoMHgzYjhjNzUsIDEpO1xuICAgICAgdmlzLnNwcml0ZS5jbGVhclRpbnQoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdGZWVkYmFjayhmYjogRmxvYXRpbmdGZWVkYmFjayk6IHZvaWQge1xuICAgIGxldCB4ID0gU0VUVExFTUVOVF9QT1MubWFwWCAqIEJHX1c7XG4gICAgbGV0IHkgPSBTRVRUTEVNRU5UX1BPUy5tYXBZICogQkdfSCAtIDEyMDtcblxuICAgIGlmIChmYi50YXJnZXRJZCAhPT0gJ2hvdXNlJykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy53YXJkVmlzdWFscy5nZXQoZmIudGFyZ2V0SWQpO1xuICAgICAgaWYgKHZpcykge1xuICAgICAgICB4ID0gdmlzLndvcmxkWDtcbiAgICAgICAgeSA9IHZpcy53b3JsZFkgLSAxMjU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIGZiLnRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZTgnLFxuICAgICAgICBzdHJva2U6IGZiLmNvbG9yLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDYsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgxMjApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IHkgLSA1OCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDE1MDAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0eHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMSk7XG4gICAgdGhpcy5wdWxzZVRpbWUgKz0gZHQ7XG5cbiAgICAvLyBBZHZhbmNlIHNpbXVsYXRpb24gc21vb3RobHlcbiAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIH1cblxuICAgIC8vIEFuaW1hdGUgMTkwMHMgU3RyZWV0Y2FyIGJhY2sgYW5kIGZvcnRoIG9uIHRoZSB0cmFja3NcbiAgICBpZiAodGhpcy5zdHJlZXRjYXJQYXVzZSA+IDApIHtcbiAgICAgIHRoaXMuc3RyZWV0Y2FyUGF1c2UgLT0gZHQ7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHNwZWVkUHggPSAxMTU7XG4gICAgICB0aGlzLnN0cmVldGNhci54ICs9IHRoaXMuc3RyZWV0Y2FyRGlyICogc3BlZWRQeCAqIGR0O1xuICAgICAgdGhpcy5zdHJlZXRjYXIueSA9IEJHX0ggKiAwLjY4NSArIE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogOSkgKiAxLjE7XG4gICAgICB0aGlzLnN0cmVldGNhci5zZXRGbGlwWCh0aGlzLnN0cmVldGNhckRpciA8IDApO1xuXG4gICAgICB0aGlzLnN0cmVldGNhckxpZ2h0LnggPSB0aGlzLnN0cmVldGNhci54ICsgdGhpcy5zdHJlZXRjYXJEaXIgKiA2ODtcbiAgICAgIHRoaXMuc3RyZWV0Y2FyTGlnaHQueSA9IHRoaXMuc3RyZWV0Y2FyLnkgLSAyNDtcblxuICAgICAgaWYgKHRoaXMuc3RyZWV0Y2FyLnggPiBCR19XICsgMTQwKSB7XG4gICAgICAgIHRoaXMuc3RyZWV0Y2FyRGlyID0gLTE7XG4gICAgICAgIHRoaXMuc3RyZWV0Y2FyUGF1c2UgPSAxLjY7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuc3RyZWV0Y2FyLnggPCAtMTQwKSB7XG4gICAgICAgIHRoaXMuc3RyZWV0Y2FyRGlyID0gMTtcbiAgICAgICAgdGhpcy5zdHJlZXRjYXJQYXVzZSA9IDEuNjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBGbGlja2VyIGdhc2xhbXAgaGFsb3Mgc29mdGx5XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmxhbXBHbG93cy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgZyA9IHRoaXMubGFtcEdsb3dzW2ldO1xuICAgICAgZy5zZXRBbHBoYSgwLjE2ICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiAzLjEgKyBpICogMS40KSAqIDAuMDUpO1xuICAgIH1cblxuICAgIC8vIFB1bHNlIGNyaW1zb24gYXVyYSBvbiB3YXJkcyBleHBlcmllbmNpbmcgYWN0aXZlIG91dGJyZWFrc1xuICAgIGlmICh0aGlzLnNpbSkge1xuICAgICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG4gICAgICBmb3IgKGNvbnN0IHdhcmQgb2Ygc25hcC53YXJkcykge1xuICAgICAgICBjb25zdCB2aXMgPSB0aGlzLndhcmRWaXN1YWxzLmdldCh3YXJkLmlkKTtcbiAgICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuICAgICAgICBpZiAod2FyZC5oYXNPdXRicmVhaykge1xuICAgICAgICAgIHZpcy5hbGVydEdsb3cuc2V0QWxwaGEoMC4yNCArIE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogNS4yKSAqIDAuMTQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHZpcy5hbGVydEdsb3cuc2V0QWxwaGEoMCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBHZW50bGUgY2hpbW5leSBzbW9rZSB3aXNwcyByaXNpbmcgb3ZlciB0aGUgbmVpZ2hib3Job29kXG4gICAgdGhpcy5zbW9rZVRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLnNtb2tlVGltZXIgPD0gMCAmJiB0aGlzLnNtb2tlUHVmZnMubGVuZ3RoIDwgMTgpIHtcbiAgICAgIHRoaXMuc21va2VUaW1lciA9IDAuNjU7XG4gICAgICBjb25zdCB3ID0gV0FSRF9DT05GSUdTW01hdGguZmxvb3IodGhpcy5wdWxzZVRpbWUgKiA3KSAlIFdBUkRfQ09ORklHUy5sZW5ndGhdO1xuICAgICAgY29uc3QgcHVmZiA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUody5tYXBYICogQkdfVyArIDEwLCB3Lm1hcFkgKiBCR19IIC0gMTU1LCA4LCAweGU4ZGZkMCwgMC4yOClcbiAgICAgICAgLnNldERlcHRoKDkwKTtcbiAgICAgIHRoaXMuc21va2VQdWZmcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBwdWZmLFxuICAgICAgICB2eDogMTQsXG4gICAgICAgIHZ5OiAtMjIsXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDMuNCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSB0aGlzLnNtb2tlUHVmZnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnNtb2tlUHVmZnNbaV07XG4gICAgICBwLmxpZmUgKz0gZHQ7XG4gICAgICBwLnNwcml0ZS54ICs9IHAudnggKiBkdDtcbiAgICAgIHAuc3ByaXRlLnkgKz0gcC52eSAqIGR0O1xuICAgICAgY29uc3QgdCA9IHAubGlmZSAvIHAubWF4TGlmZTtcbiAgICAgIHAuc3ByaXRlLnNldFNjYWxlKDEgKyB0ICogMi4xKTtcbiAgICAgIHAuc3ByaXRlLnNldEFscGhhKE1hdGgubWF4KDAsIDAuMjYgKiAoMSAtIHQpKSk7XG4gICAgICBpZiAocC5saWZlID49IHAubWF4TGlmZSkge1xuICAgICAgICBwLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuc21va2VQdWZmcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgQ2l2aWNFdmVudCwgUm9vbUNvbmZpZywgV2FyZENvbmZpZyB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgUk9PTV9DT05GSUdTOiBSb29tQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ2VuZ2xpc2gnLFxuICAgIG5hbWU6ICdOaWdodCBFbmdsaXNoIENsYXNzZXMnLFxuICAgIHNob3J0RGVzYzogJytJbnRlZ3JhdGlvbiAmICtQZXRpdGlvbnMgd2Vla2x5JyxcbiAgICB1cGdyYWRlQ29zdDogNjAsXG4gICAgc3RhZmZDb3N0OiAxLFxuICB9LFxuICB7XG4gICAgaWQ6ICdudXJzZXJ5JyxcbiAgICBuYW1lOiAnQ2hpbGRjYXJlIE51cnNlcnknLFxuICAgIHNob3J0RGVzYzogJ0ZyZWVzIHBhcmVudHMgdG8gd29yazogK0Z1bmRzICYgK0ludGVncmF0aW9uJyxcbiAgICB1cGdyYWRlQ29zdDogNjUsXG4gICAgc3RhZmZDb3N0OiAxLFxuICB9LFxuICB7XG4gICAgaWQ6ICdiYXRocycsXG4gICAgbmFtZTogJ1B1YmxpYyBCYXRocycsXG4gICAgc2hvcnREZXNjOiAnQ3VyYnMgb3V0YnJlYWsgcmlzayAmIGxpZnRzIEhlYWx0aCcsXG4gICAgdXBncmFkZUNvc3Q6IDcwLFxuICAgIHN0YWZmQ29zdDogMSxcbiAgfSxcbiAge1xuICAgIGlkOiAndHJhZGVzJyxcbiAgICBuYW1lOiAnU2tpbGxlZCBUcmFkZXMgV29ya3Nob3AnLFxuICAgIHNob3J0RGVzYzogJ1RyYWlucyBhcnRpc2FuczogaGlnaCArSW50ZWdyYXRpb24gJiArRnVuZHMnLFxuICAgIHVwZ3JhZGVDb3N0OiA4NSxcbiAgICBzdGFmZkNvc3Q6IDEsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgV0FSRF9DT05GSUdTOiBXYXJkQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ211bGJlcnJ5JyxcbiAgICBuYW1lOiAnTXVsYmVycnkgQ291cnQnLFxuICAgIHN1YnRpdGxlOiAnR2FybWVudCBXb3JrZXJzIFJvdycsXG4gICAgc3ByaXRlS2V5OiAndGVuZW1lbnRfYScsXG4gICAgbWFwWDogMC4zNzIsXG4gICAgbWFwWTogMC4zNjUsXG4gICAgc2NhbGU6IDAuNDQsXG4gICAgaW5pdGlhbFNhbml0YXRpb246IDU4LFxuICAgIGluaXRpYWxPdmVyY3Jvd2Rpbmc6IDYwLFxuICAgIGluaXRpYWxJbnRlZ3JhdGlvbjogMTgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NhbmFsJyxcbiAgICBuYW1lOiAnQ2FuYWwgUm93JyxcbiAgICBzdWJ0aXRsZTogJ1JpdmVyZnJvbnQgQm9hcmRpbmcgSG91c2VzJyxcbiAgICBzcHJpdGVLZXk6ICd0ZW5lbWVudF9iJyxcbiAgICBtYXBYOiAwLjM2NSxcbiAgICBtYXBZOiAwLjU0NSxcbiAgICBzY2FsZTogMC40NSxcbiAgICBpbml0aWFsU2FuaXRhdGlvbjogNDYsXG4gICAgaW5pdGlhbE92ZXJjcm93ZGluZzogNjgsXG4gICAgaW5pdGlhbEludGVncmF0aW9uOiAxNCxcbiAgfSxcbiAge1xuICAgIGlkOiAnZm91bmRyeScsXG4gICAgbmFtZTogJ0ZvdW5kcnkgTGFuZScsXG4gICAgc3VidGl0bGU6ICdJcm9ud29ya3MgVGVuZW1lbnRzJyxcbiAgICBzcHJpdGVLZXk6ICd0ZW5lbWVudF9jJyxcbiAgICBtYXBYOiAwLjYyOCxcbiAgICBtYXBZOiAwLjM2NSxcbiAgICBzY2FsZTogMC40MyxcbiAgICBpbml0aWFsU2FuaXRhdGlvbjogNTIsXG4gICAgaW5pdGlhbE92ZXJjcm93ZGluZzogNjQsXG4gICAgaW5pdGlhbEludGVncmF0aW9uOiAxNixcbiAgfSxcbiAge1xuICAgIGlkOiAndGFubmVycycsXG4gICAgbmFtZTogXCJUYW5uZXIncyBBbGxleVwiLFxuICAgIHN1YnRpdGxlOiAnQ29iYmxlcnMgJiBNaWxsIEZsYXRzJyxcbiAgICBzcHJpdGVLZXk6ICd0ZW5lbWVudF9iJyxcbiAgICBtYXBYOiAwLjYzNSxcbiAgICBtYXBZOiAwLjU0NSxcbiAgICBzY2FsZTogMC40NixcbiAgICBpbml0aWFsU2FuaXRhdGlvbjogNTUsXG4gICAgaW5pdGlhbE92ZXJjcm93ZGluZzogNTgsXG4gICAgaW5pdGlhbEludGVncmF0aW9uOiAyMCxcbiAgfSxcbiAge1xuICAgIGlkOiAnZG9ja3NpZGUnLFxuICAgIG5hbWU6ICdEb2Nrc2lkZSBGbGF0cycsXG4gICAgc3VidGl0bGU6ICdOZXdjb21lciBBcnJpdmFsIERpc3RyaWN0JyxcbiAgICBzcHJpdGVLZXk6ICd0ZW5lbWVudF9hJyxcbiAgICBtYXBYOiAwLjY1NSxcbiAgICBtYXBZOiAwLjg0NSxcbiAgICBzY2FsZTogMC40NCxcbiAgICBpbml0aWFsU2FuaXRhdGlvbjogNDQsXG4gICAgaW5pdGlhbE92ZXJjcm93ZGluZzogNzIsXG4gICAgaW5pdGlhbEludGVncmF0aW9uOiAxMixcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBTRVRUTEVNRU5UX1BPUyA9IHtcbiAgbWFwWDogMC41LFxuICBtYXBZOiAwLjQ2LFxuICBzY2FsZTogMC40Nixcbn07XG5cbmV4cG9ydCBjb25zdCBDSVZJQ19FVkVOVFM6IENpdmljRXZlbnRbXSA9IFtcbiAge1xuICAgIGlkOiAnbmF0aXZpc3RfcG9ydF9iaWxsJyxcbiAgICBleWVicm93OiAnVXJnZW50IE5hdGl2aXN0IEJpbGwgXHUwMEI3IENpdHkgQ291bmNpbCcsXG4gICAgdGl0bGU6ICdSZXN0cmljdGl2ZSBIYXJib3IgQXJyaXZhbCBMZXZ5JyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdBIG5hdGl2aXN0IGNvYWxpdGlvbiBwcm9wb3NlcyBhIHN0ZWVwIGVudHJ5IGxldnkgYW5kIGxpdGVyYWN5IGJhcnJpZXIgYWltZWQgYXQgYmxvY2tpbmcgbmV3Y29tZXIgZmFtaWxpZXMgZnJvbSBtdW5pY2lwYWwgY2xpbmljcyBhbmQgbmlnaHQgc2Nob29scy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwZXRpdGlvbl9ibG9jaycsXG4gICAgICAgIGxhYmVsOiAnRGVsaXZlciBDb21tdW5pdHkgUGV0aXRpb25zICYgVGVzdGlmeScsXG4gICAgICAgIGVmZmVjdEhpbnQ6ICdDb3N0cyAzIFBldGl0aW9ucyBcdTAwQjcgRGVmZWF0cyBiaWxsLCArMTIwIEludGVncmF0aW9uLCBlYXJucyBDaXZpYyBTaGllbGQgQmFkZ2UnLFxuICAgICAgICBpbmZsdWVuY2VDb3N0OiAzLFxuICAgICAgICBmdW5kc0Nvc3Q6IDAsXG4gICAgICAgIG9uQ2hvb3NlOiAoY3R4KSA9PiB7XG4gICAgICAgICAgY3R4LmFkZFNjb3JlKDEyMCk7XG4gICAgICAgICAgY3R4LmFkanVzdEFsbFdhcmRzKDQsIC00LCA4KTtcbiAgICAgICAgICBjdHguYXdhcmRCYWRnZSgnY2l2aWNfc2hpZWxkJywgJ0NpdmljIFNoaWVsZCcpO1xuICAgICAgICAgIHJldHVybiAnQmlsbCBkZWZlYXRlZCEgRmFtaWxpZXMgY2VsZWJyYXRlZCBvdXRzaWRlIENpdHkgSGFsbC4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdsZWdhbF9mdW5kJyxcbiAgICAgICAgbGFiZWw6ICdIaXJlIExlZ2FsIENvdW5zZWwgdG8gU3RhbGwgQmlsbCcsXG4gICAgICAgIGVmZmVjdEhpbnQ6ICdDb3N0cyAkNTUgXHUwMEI3IFNvZnRlbnMgYmlsbCBpbXBhY3QsICs0MCBJbnRlZ3JhdGlvbicsXG4gICAgICAgIGluZmx1ZW5jZUNvc3Q6IDAsXG4gICAgICAgIGZ1bmRzQ29zdDogNTUsXG4gICAgICAgIG9uQ2hvb3NlOiAoY3R4KSA9PiB7XG4gICAgICAgICAgY3R4LmFkZFNjb3JlKDQwKTtcbiAgICAgICAgICBjdHguYWRqdXN0QWxsV2FyZHMoMCwgMCwgMyk7XG4gICAgICAgICAgcmV0dXJuICdDb3Vuc2VsIHN0YWxsZWQgdGhlIGxldnkgdW50aWwgbmV4dCBzZXNzaW9uLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Fic29yYicsXG4gICAgICAgIGxhYmVsOiAnQ29uc2VydmUgUmVzb3VyY2VzJyxcbiAgICAgICAgZWZmZWN0SGludDogJ0JpbGwgcGFzc2VzOiAtOCUgSGVhbHRoLCArOCBPdmVyY3Jvd2RpbmcgYWNyb3NzIHdhcmRzJyxcbiAgICAgICAgaW5mbHVlbmNlQ29zdDogMCxcbiAgICAgICAgZnVuZHNDb3N0OiAwLFxuICAgICAgICBvbkNob29zZTogKGN0eCkgPT4ge1xuICAgICAgICAgIGN0eC5hZGRIZWFsdGgoLTgpO1xuICAgICAgICAgIGN0eC5hZGp1c3RBbGxXYXJkcygtNSwgOCwgLTQpO1xuICAgICAgICAgIHJldHVybiAnVGhlIGxldnkgcGFzc2VkLCBzdHJhaW5pbmcgbmV3Y29tZXIgZmFtaWxpZXMuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnd2F0ZXJ3b3Jrc19vcmRpbmFuY2UnLFxuICAgIGV5ZWJyb3c6ICdNdW5pY2lwYWwgUmVmb3JtIFBldGl0aW9uJyxcbiAgICB0aXRsZTogJ1RlbmVtZW50IENsZWFuLVdhdGVyICYgQWlyLVNoYWZ0IEFjdCcsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRGlyZWN0b3IgTWFyZ2FyZXQgSGFsZSBoYXMgbWFwcGVkIGNvbnRhbWluYXRlZCBjb3VydHlhcmQgcHVtcHMgYWNyb3NzIHRoZSBkaXN0cmljdC4gQ291bmNpbCB3aWxsIGZ1bmQgbmV3IHdhdGVyIG1haW5zIGlmIGJhY2tlZCBieSBwZXRpdGlvbnMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncGFzc193YXRlcndvcmtzJyxcbiAgICAgICAgbGFiZWw6ICdSYWxseSBXYXJkIFBldGl0aW9ucyBmb3IgV2F0ZXIgTWFpbnMnLFxuICAgICAgICBlZmZlY3RIaW50OiAnQ29zdHMgMyBQZXRpdGlvbnMgXHUwMEI3ICsxNCBTYW5pdGF0aW9uIGluIGFsbCB3YXJkcywgKzIgU3VwcGxpZXMsIENsZWFuIFdhdGVyIEJhZGdlJyxcbiAgICAgICAgaW5mbHVlbmNlQ29zdDogMyxcbiAgICAgICAgZnVuZHNDb3N0OiAwLFxuICAgICAgICBvbkNob29zZTogKGN0eCkgPT4ge1xuICAgICAgICAgIGN0eC5hZGp1c3RBbGxXYXJkcygxNCwgLTMsIDUpO1xuICAgICAgICAgIGN0eC5hZGRTdXBwbGllcygyKTtcbiAgICAgICAgICBjdHguYWRkSGVhbHRoKDYpO1xuICAgICAgICAgIGN0eC5hZGRTY29yZSgxMTApO1xuICAgICAgICAgIGN0eC5hd2FyZEJhZGdlKCdjbGVhbl93YXRlcicsICdDbGVhbiBXYXRlciBDaGFtcGlvbicpO1xuICAgICAgICAgIHJldHVybiAnQ2xlYW4tV2F0ZXIgQWN0IHBhc3NlZCEgTmV3IHN0YW5kcGlwZXMgYXJlIGJlaW5nIGxhaWQuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncHJpdmF0ZV9maWx0ZXJzJyxcbiAgICAgICAgbGFiZWw6ICdQdXJjaGFzZSBDaGFyY29hbCBGaWx0ZXJzIFByaXZhdGVseScsXG4gICAgICAgIGVmZmVjdEhpbnQ6ICdDb3N0cyAkNDUgXHUwMEI3ICs3IFNhbml0YXRpb24gaW4gYWxsIHdhcmRzLCArMSBTdXBwbHknLFxuICAgICAgICBpbmZsdWVuY2VDb3N0OiAwLFxuICAgICAgICBmdW5kc0Nvc3Q6IDQ1LFxuICAgICAgICBvbkNob29zZTogKGN0eCkgPT4ge1xuICAgICAgICAgIGN0eC5hZGp1c3RBbGxXYXJkcyg3LCAwLCAyKTtcbiAgICAgICAgICBjdHguYWRkU3VwcGxpZXMoMSk7XG4gICAgICAgICAgY3R4LmFkZFNjb3JlKDQ1KTtcbiAgICAgICAgICByZXR1cm4gJ1ZvbHVudGVlcnMgaW5zdGFsbGVkIGNoYXJjb2FsIGZpbHRlcnMgYXQgd2FyZCBwdW1wcy4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkZWZlcicsXG4gICAgICAgIGxhYmVsOiAnRGVmZXIgVW50aWwgTmV4dCBNb250aCcsXG4gICAgICAgIGVmZmVjdEhpbnQ6ICdObyBjb3N0IFx1MDBCNyBTYW5pdGF0aW9uIHNsaXBzIGJ5IC01IGluIGFsbCB3YXJkcycsXG4gICAgICAgIGluZmx1ZW5jZUNvc3Q6IDAsXG4gICAgICAgIGZ1bmRzQ29zdDogMCxcbiAgICAgICAgb25DaG9vc2U6IChjdHgpID0+IHtcbiAgICAgICAgICBjdHguYWRqdXN0QWxsV2FyZHMoLTUsIDIsIDApO1xuICAgICAgICAgIHJldHVybiAnV2F0ZXIgbWFpbnMgcmVtYWluIGFnaW5nOyBzdGF5IGFsZXJ0IGZvciBvdXRicmVha3MuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbmF0aXZpc3Rfd29ya19iYW4nLFxuICAgIGV5ZWJyb3c6ICdSZXN0cmljdGl2ZSBOYXRpdmlzdCBPcmRpbmFuY2UnLFxuICAgIHRpdGxlOiAnV29ya3Nob3AgQXBwcmVudGljZXNoaXAgUmVzdHJpY3Rpb24nLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0ZhY3RvcnkgbG9iYnlpc3RzIGludHJvZHVjZWQgYW4gb3JkaW5hbmNlIGJhcnJpbmcgcmVjZW50bHkgYXJyaXZlZCBpbW1pZ3JhbnRzIGZyb20gc2tpbGxlZCBtdW5pY2lwYWwgdHJhZGUgYXBwcmVudGljZXNoaXBzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2NvdW50ZXJfZ3VpbGQnLFxuICAgICAgICBsYWJlbDogJ1ByZXNlbnQgVHJhZGUgR3VpbGQgUGV0aXRpb25zJyxcbiAgICAgICAgZWZmZWN0SGludDogJ0Nvc3RzIDQgUGV0aXRpb25zIFx1MDBCNyBPcGVucyBhcHByZW50aWNlc2hpcHMsICsxNDAgSW50ZWdyYXRpb24sICskNDAsIEFydGlzYW5zIEJhZGdlJyxcbiAgICAgICAgaW5mbHVlbmNlQ29zdDogNCxcbiAgICAgICAgZnVuZHNDb3N0OiAwLFxuICAgICAgICBvbkNob29zZTogKGN0eCkgPT4ge1xuICAgICAgICAgIGN0eC5hZGRGdW5kcyg0MCk7XG4gICAgICAgICAgY3R4LmFkZFNjb3JlKDE0MCk7XG4gICAgICAgICAgY3R4LmFkanVzdEFsbFdhcmRzKDAsIC01LCAxMCk7XG4gICAgICAgICAgY3R4LmF3YXJkQmFkZ2UoJ29wZW5fdHJhZGVzJywgJ09wZW4gVHJhZGVzIENoYXJ0ZXInKTtcbiAgICAgICAgICByZXR1cm4gJ0FwcHJlbnRpY2VzaGlwcyBvcGVuZWQhIERvemVucyBvZiBuZXdjb21lcnMgZW50ZXJlZCBza2lsbGVkIHdvcmsuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29tcHJvbWlzZScsXG4gICAgICAgIGxhYmVsOiAnU3BvbnNvciBFdmVuaW5nIENlcnRpZmljYXRpb24gQ2xhc3NlcycsXG4gICAgICAgIGVmZmVjdEhpbnQ6ICdDb3N0cyAkNTAgXHUwMEI3IE5ldXRyYWxpemVzIHJlc3RyaWN0aW9uLCArNTUgSW50ZWdyYXRpb24nLFxuICAgICAgICBpbmZsdWVuY2VDb3N0OiAwLFxuICAgICAgICBmdW5kc0Nvc3Q6IDUwLFxuICAgICAgICBvbkNob29zZTogKGN0eCkgPT4ge1xuICAgICAgICAgIGN0eC5hZGRTY29yZSg1NSk7XG4gICAgICAgICAgY3R4LmFkanVzdEFsbFdhcmRzKDAsIC0yLCA1KTtcbiAgICAgICAgICByZXR1cm4gJ0V2ZW5pbmcgdHJhZGUgY2VydGlmaWNhdGVzIGtlcHQgZG9vcnMgb3BlbiBmb3IgZmFtaWxpZXMuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAneWllbGQnLFxuICAgICAgICBsYWJlbDogJ1lpZWxkIHRvIE9yZGluYW5jZScsXG4gICAgICAgIGVmZmVjdEhpbnQ6ICdObyBjb3N0IFx1MDBCNyBJbnRlZ3JhdGlvbiBkcm9wcyAtNiBhY3Jvc3Mgd2FyZHMsIC01JSBIZWFsdGgnLFxuICAgICAgICBpbmZsdWVuY2VDb3N0OiAwLFxuICAgICAgICBmdW5kc0Nvc3Q6IDAsXG4gICAgICAgIG9uQ2hvb3NlOiAoY3R4KSA9PiB7XG4gICAgICAgICAgY3R4LmFkZEhlYWx0aCgtNSk7XG4gICAgICAgICAgY3R4LmFkanVzdEFsbFdhcmRzKDAsIDUsIC02KTtcbiAgICAgICAgICByZXR1cm4gJ09yZGluYW5jZSBwYXNzZWQsIHNsb3dpbmcgdHJhbnNpdGlvbiBpbnRvIHNraWxsZWQgdHJhZGVzLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RlbmVtZW50X2luc3BlY3Rpb25fY2hhcnRlcicsXG4gICAgZXllYnJvdzogJ0hvdXNpbmcgUmVmb3JtIE9wcG9ydHVuaXR5JyxcbiAgICB0aXRsZTogJ1RlbmVtZW50IEZpcmUtRXNjYXBlICYgT3ZlcmNyb3dkaW5nIENoYXJ0ZXInLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ05laWdoYm9yaG9vZCBjb21taXR0ZWVzIGFyZSByZWFkeSB0byB0ZXN0aWZ5IGZvciBsYW5kbG9yZCBhY2NvdW50YWJpbGl0eSwgc2FmZXIgc3RhaXJ3ZWxscywgYW5kIGZhaXIgZmFtaWx5IGhvdXNpbmcgc3RhbmRhcmRzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3Bhc3NfY2hhcnRlcicsXG4gICAgICAgIGxhYmVsOiAnUGFzcyBIb3VzaW5nIEluc3BlY3Rpb24gQ2hhcnRlcicsXG4gICAgICAgIGVmZmVjdEhpbnQ6ICdDb3N0cyAzIFBldGl0aW9ucyBcdTAwQjcgLTE0IE92ZXJjcm93ZGluZyBpbiBhbGwgd2FyZHMsICs4JSBIZWFsdGgsIFNhZmUgSGVhcnRoIEJhZGdlJyxcbiAgICAgICAgaW5mbHVlbmNlQ29zdDogMyxcbiAgICAgICAgZnVuZHNDb3N0OiAwLFxuICAgICAgICBvbkNob29zZTogKGN0eCkgPT4ge1xuICAgICAgICAgIGN0eC5hZGp1c3RBbGxXYXJkcyg2LCAtMTQsIDcpO1xuICAgICAgICAgIGN0eC5hZGRIZWFsdGgoOCk7XG4gICAgICAgICAgY3R4LmFkZFNjb3JlKDEzMCk7XG4gICAgICAgICAgY3R4LmF3YXJkQmFkZ2UoJ3NhZmVfaGVhcnRoJywgJ1NhZmUgSGVhcnRoIFJlZm9ybScpO1xuICAgICAgICAgIHJldHVybiAnSG91c2luZyBDaGFydGVyIHBhc3NlZCEgT3ZlcmNyb3dkaW5nIGRyb3BwZWQgYWNyb3NzIHRoZSBkaXN0cmljdC4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb21tdW5pdHlfYXVkaXQnLFxuICAgICAgICBsYWJlbDogJ1B1Ymxpc2ggSWxsdXN0cmF0ZWQgTmVpZ2hib3Job29kIEF1ZGl0JyxcbiAgICAgICAgZWZmZWN0SGludDogJ0Nvc3RzICQzNSBcdTAwQjcgLTYgT3ZlcmNyb3dkaW5nLCArMiBQZXRpdGlvbnMnLFxuICAgICAgICBpbmZsdWVuY2VDb3N0OiAwLFxuICAgICAgICBmdW5kc0Nvc3Q6IDM1LFxuICAgICAgICBvbkNob29zZTogKGN0eCkgPT4ge1xuICAgICAgICAgIGN0eC5hZGp1c3RBbGxXYXJkcygzLCAtNiwgMyk7XG4gICAgICAgICAgY3R4LmFkZEluZmx1ZW5jZSgyKTtcbiAgICAgICAgICBjdHguYWRkU2NvcmUoNTApO1xuICAgICAgICAgIHJldHVybiAnWW91ciBpbGx1c3RyYXRlZCBtYXAgc3RpcnJlZCBwdWJsaWMgc3ltcGF0aHkgYW5kIG5ldyBwZXRpdGlvbnMuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTZWFzb25MYWJlbCh3ZWVrOiBudW1iZXIpOiBzdHJpbmcge1xuICBjb25zdCBpZHggPSAod2VlayAtIDEpICUgMTI7XG4gIGlmIChpZHggPCAzKSByZXR1cm4gJ0F1dHVtbiAxOTAwJztcbiAgaWYgKGlkeCA8IDYpIHJldHVybiAnV2ludGVyIDE5MDAnO1xuICBpZiAoaWR4IDwgOSkgcmV0dXJuICdTcHJpbmcgMTkwMSc7XG4gIHJldHVybiAnU3VtbWVyIDE5MDEnO1xufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBDSVZJQ19FVkVOVFMsIGdldFNlYXNvbkxhYmVsLCBST09NX0NPTkZJR1MsIFdBUkRfQ09ORklHUyB9IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQge1xuICBDaXZpY0V2ZW50LFxuICBDaXZpY091dGNvbWVDb250ZXh0LFxuICBFYXJuZWRCYWRnZSxcbiAgRmxvYXRpbmdGZWVkYmFjayxcbiAgR2FtZVNuYXBzaG90LFxuICBSb29tSWQsXG4gIFJvb21TdGF0ZSxcbiAgU2NyZWVuU3RhdGUsXG4gIFdhcmRTdGF0ZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFdFRUtfRFVSQVRJT05fU0VDT05EUyA9IDE0O1xuY29uc3QgTUFYX1dFRUtTID0gMTI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc3RhdGU6IChzbmFwOiBHYW1lU25hcHNob3QpID0+IHZvaWQ7XG4gIHRvYXN0OiAobXNnOiBzdHJpbmcpID0+IHZvaWQ7XG4gIGZlZWRiYWNrOiAoZmI6IEZsb2F0aW5nRmVlZGJhY2spID0+IHZvaWQ7XG4gIHNmeDogKGtleTogJ2JlbGwnIHwgJ3N0YW1wJyB8ICdjb2luJyB8ICdhbGVydCcgfCAnYmFkZ2UnIHwgJ2NsaWNrJykgPT4gdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAodjogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIHYpKTtcbn1cblxuZXhwb3J0IGNsYXNzIFNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHByaXZhdGUgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgd2VlayA9IDE7XG4gIHByaXZhdGUgZW5kbGVzcyA9IGZhbHNlO1xuICBwcml2YXRlIHdlZWtUaW1lciA9IDA7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgc3BlZWQ6IDEgfCAyID0gMTtcblxuICBwcml2YXRlIGZ1bmRzID0gMTQwO1xuICBwcml2YXRlIHN0YWZmVG90YWwgPSA0O1xuICBwcml2YXRlIHRlbXBTdGFmZkJ1c3kgPSAwO1xuICBwcml2YXRlIHRlbXBTdGFmZlRpbWVyczogbnVtYmVyW10gPSBbXTtcbiAgcHJpdmF0ZSBzdXBwbGllcyA9IDU7XG4gIHByaXZhdGUgaW5mbHVlbmNlID0gMztcbiAgcHJpdmF0ZSBuZWlnaGJvcmhvb2RIZWFsdGggPSA4NDtcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG5cbiAgcHJpdmF0ZSBzZWxlY3RlZFdhcmRJZCA9ICdtdWxiZXJyeSc7XG4gIHByaXZhdGUgcm9vbXM6IFJvb21TdGF0ZVtdID0gW107XG4gIHByaXZhdGUgd2FyZHM6IFdhcmRTdGF0ZVtdID0gW107XG4gIHByaXZhdGUgYmFkZ2VzOiBFYXJuZWRCYWRnZVtdID0gW107XG4gIHByaXZhdGUgcGVuZGluZ0V2ZW50OiBDaXZpY0V2ZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdHJpZ2dlcmVkRXZlbnRJZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcblxuICBwcml2YXRlIHBlbm55Q29vbGRvd24gPSAwO1xuICBwcml2YXRlIGdhbGFDb29sZG93biA9IDA7XG4gIHByaXZhdGUgZ3JhbnRDb29sZG93biA9IDA7XG4gIHByaXZhdGUgb3V0YnJlYWtDaGVja1RpbWVyID0gNjtcbiAgcHJpdmF0ZSBzZWVkID0gMTkwMDtcblxuICBwcml2YXRlIHZpY3RvcnkgPSBmYWxzZTtcbiAgcHJpdmF0ZSBnYW1lT3ZlclJlYXNvbiA9ICcnO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5yZXNldERhdGEoKTtcbiAgfVxuXG4gIHByaXZhdGUgbmV4dFJhbmQoKTogbnVtYmVyIHtcbiAgICAvLyBEZXRlcm1pbmlzdGljIExDRyBmb3IgcmVwcm9kdWNpYmxlIHBsYXl0ZXN0aW5nXG4gICAgdGhpcy5zZWVkID0gKHRoaXMuc2VlZCAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gdGhpcy5zZWVkIC8gNDI5NDk2NzI5NjtcbiAgfVxuXG4gIHByaXZhdGUgcmVzZXREYXRhKCk6IHZvaWQge1xuICAgIHRoaXMud2VlayA9IDE7XG4gICAgdGhpcy5lbmRsZXNzID0gZmFsc2U7XG4gICAgdGhpcy53ZWVrVGltZXIgPSAwO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5zcGVlZCA9IDE7XG5cbiAgICB0aGlzLmZ1bmRzID0gMTQwO1xuICAgIHRoaXMuc3RhZmZUb3RhbCA9IDQ7XG4gICAgdGhpcy50ZW1wU3RhZmZCdXN5ID0gMDtcbiAgICB0aGlzLnRlbXBTdGFmZlRpbWVycyA9IFtdO1xuICAgIHRoaXMuc3VwcGxpZXMgPSA1O1xuICAgIHRoaXMuaW5mbHVlbmNlID0gMztcbiAgICB0aGlzLm5laWdoYm9yaG9vZEhlYWx0aCA9IDg0O1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuXG4gICAgdGhpcy5zZWxlY3RlZFdhcmRJZCA9ICdtdWxiZXJyeSc7XG4gICAgdGhpcy5iYWRnZXMgPSBbXTtcbiAgICB0aGlzLnBlbmRpbmdFdmVudCA9IG51bGw7XG4gICAgdGhpcy50cmlnZ2VyZWRFdmVudElkcy5jbGVhcigpO1xuXG4gICAgdGhpcy5wZW5ueUNvb2xkb3duID0gMDtcbiAgICB0aGlzLmdhbGFDb29sZG93biA9IDA7XG4gICAgdGhpcy5ncmFudENvb2xkb3duID0gMDtcbiAgICB0aGlzLm91dGJyZWFrQ2hlY2tUaW1lciA9IDg7XG4gICAgdGhpcy5zZWVkID0gMTkwMDtcbiAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICB0aGlzLmdhbWVPdmVyUmVhc29uID0gJyc7XG5cbiAgICB0aGlzLnJvb21zID0gUk9PTV9DT05GSUdTLm1hcCgoY2ZnLCBpZHgpID0+ICh7XG4gICAgICBpZDogY2ZnLmlkLFxuICAgICAgbmFtZTogY2ZnLm5hbWUsXG4gICAgICBzaG9ydERlc2M6IGNmZy5zaG9ydERlc2MsXG4gICAgICBsZXZlbDogMSxcbiAgICAgIG1vZGU6IGlkeCA8IDIgPyAnYWN0aXZlJyA6ICdpZGxlJywgLy8gTmlnaHQgRW5nbGlzaCArIE51cnNlcnkgc3RhcnQgb3BlbiAoMiBzdGFmZiB1c2VkLCAyIGZyZWUpXG4gICAgICB1cGdyYWRlQ29zdDogY2ZnLnVwZ3JhZGVDb3N0LFxuICAgICAgc3RhZmZDb3N0OiBjZmcuc3RhZmZDb3N0LFxuICAgIH0pKTtcblxuICAgIHRoaXMud2FyZHMgPSBXQVJEX0NPTkZJR1MubWFwKCh3KSA9PiB7XG4gICAgICBjb25zdCByaXNrID0gY2xhbXAoTWF0aC5yb3VuZCgoMTAwIC0gdy5pbml0aWFsU2FuaXRhdGlvbikgKiAwLjU1ICsgdy5pbml0aWFsT3ZlcmNyb3dkaW5nICogMC4zKSwgMTAsIDg1KTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLncsXG4gICAgICAgIHNhbml0YXRpb246IHcuaW5pdGlhbFNhbml0YXRpb24sXG4gICAgICAgIG92ZXJjcm93ZGluZzogdy5pbml0aWFsT3ZlcmNyb3dkaW5nLFxuICAgICAgICBvdXRicmVha1Jpc2s6IHJpc2ssXG4gICAgICAgIGludGVncmF0aW9uOiB3LmluaXRpYWxJbnRlZ3JhdGlvbixcbiAgICAgICAgaGFzT3V0YnJlYWs6IGZhbHNlLFxuICAgICAgICBvdXRicmVha1NldmVyaXR5OiAwLFxuICAgICAgICBzYW5pdGF0aW9uQ29vbGRvd246IDAsXG4gICAgICB9O1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGdldFN0YWZmQXNzaWduZWRUb1Jvb21zKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMucm9vbXMucmVkdWNlKChzdW0sIHIpID0+IHN1bSArIChyLm1vZGUgIT09ICdpZGxlJyA/IHIuc3RhZmZDb3N0IDogMCksIDApO1xuICB9XG5cbiAgcHVibGljIGdldFN0YWZmQXZhaWxhYmxlKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIE1hdGgubWF4KDAsIHRoaXMuc3RhZmZUb3RhbCAtIHRoaXMuZ2V0U3RhZmZBc3NpZ25lZFRvUm9vbXMoKSAtIHRoaXMudGVtcFN0YWZmQnVzeSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogR2FtZVNuYXBzaG90IHtcbiAgICBjb25zdCBhY3RpdmVPdXRicmVha3MgPSB0aGlzLndhcmRzLmZpbHRlcigodykgPT4gdy5oYXNPdXRicmVhaykubGVuZ3RoO1xuICAgIGNvbnN0IHJlY292ZXJ5V2FyZHNDb3VudCA9IHRoaXMucm9vbXMuZmlsdGVyKChyKSA9PiByLm1vZGUgPT09ICdyZWNvdmVyeScpLmxlbmd0aDtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHdlZWs6IHRoaXMud2VlayxcbiAgICAgIG1heFdlZWtzOiBNQVhfV0VFS1MsXG4gICAgICBlbmRsZXNzOiB0aGlzLmVuZGxlc3MsXG4gICAgICB3ZWVrUHJvZ3Jlc3M6IGNsYW1wKHRoaXMud2Vla1RpbWVyIC8gV0VFS19EVVJBVElPTl9TRUNPTkRTLCAwLCAxKSxcbiAgICAgIHNlYXNvbjogZ2V0U2Vhc29uTGFiZWwodGhpcy53ZWVrKSxcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQgfHwgdGhpcy5wZW5kaW5nRXZlbnQgIT09IG51bGwsXG4gICAgICBzcGVlZDogdGhpcy5zcGVlZCxcbiAgICAgIGZ1bmRzOiBNYXRoLnJvdW5kKHRoaXMuZnVuZHMpLFxuICAgICAgc3RhZmZUb3RhbDogdGhpcy5zdGFmZlRvdGFsLFxuICAgICAgc3RhZmZBdmFpbGFibGU6IHRoaXMuZ2V0U3RhZmZBdmFpbGFibGUoKSxcbiAgICAgIHN1cHBsaWVzOiB0aGlzLnN1cHBsaWVzLFxuICAgICAgaW5mbHVlbmNlOiB0aGlzLmluZmx1ZW5jZSxcbiAgICAgIG5laWdoYm9yaG9vZEhlYWx0aDogTWF0aC5yb3VuZCh0aGlzLm5laWdoYm9yaG9vZEhlYWx0aCksXG4gICAgICBzY29yZTogTWF0aC5yb3VuZCh0aGlzLnNjb3JlKSxcbiAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCBNYXRoLmNlaWwodGhpcy5uZWlnaGJvcmhvb2RIZWFsdGggLyAyMCkpLFxuICAgICAgc2VsZWN0ZWRXYXJkSWQ6IHRoaXMuc2VsZWN0ZWRXYXJkSWQsXG4gICAgICByb29tczogdGhpcy5yb29tcy5tYXAoKHIpID0+ICh7IC4uLnIgfSkpLFxuICAgICAgd2FyZHM6IHRoaXMud2FyZHMubWFwKCh3KSA9PiAoeyAuLi53IH0pKSxcbiAgICAgIGFjdGl2ZU91dGJyZWFrcyxcbiAgICAgIHJlY292ZXJ5V2FyZHNDb3VudCxcbiAgICAgIGJhZGdlczogdGhpcy5iYWRnZXMubWFwKChiKSA9PiAoeyAuLi5iIH0pKSxcbiAgICAgIHBlbmRpbmdFdmVudDogdGhpcy5wZW5kaW5nRXZlbnQsXG4gICAgICBwZW5ueUNvb2xkb3duOiBNYXRoLmNlaWwodGhpcy5wZW5ueUNvb2xkb3duKSxcbiAgICAgIGdhbGFDb29sZG93bjogTWF0aC5jZWlsKHRoaXMuZ2FsYUNvb2xkb3duKSxcbiAgICAgIGdyYW50Q29vbGRvd246IE1hdGguY2VpbCh0aGlzLmdyYW50Q29vbGRvd24pLFxuICAgICAgdmljdG9yeTogdGhpcy52aWN0b3J5LFxuICAgICAgZ2FtZU92ZXJSZWFzb246IHRoaXMuZ2FtZU92ZXJSZWFzb24sXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgZGlyZWN0b3I6ICdEaXJlY3RvciBNYXJnYXJldCBIYWxlJyxcbiAgICAgICAgc2VsZWN0ZWRXYXJkSWQ6IHRoaXMuc2VsZWN0ZWRXYXJkSWQsXG4gICAgICAgIGFjdGl2ZVJvb21zOiB0aGlzLnJvb21zLmZpbHRlcigocikgPT4gci5tb2RlICE9PSAnaWRsZScpLmxlbmd0aCxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBlbWl0U3RhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZScsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMucmVzZXREYXRhKCk7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnV2VsY29tZSwgRGlyZWN0b3IgTWFyZ2FyZXQgSGFsZSEgSGVhcnRoICYgV2FyZCBpcyBvcGVuLicpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5zdGFydEdhbWUoKTtcbiAgfVxuXG4gIHB1YmxpYyBjb250aW51ZUVuZGxlc3MoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAnZ2FtZW92ZXInIHx8ICF0aGlzLnZpY3RvcnkpIHJldHVybjtcbiAgICB0aGlzLmVuZGxlc3MgPSB0cnVlO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnRW5kbGVzcyB0ZXJtIGJlZ3VuISBDb250aW51ZSBzZXJ2aW5nIHRoZSBkaXN0cmljdC4nKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZVBhdXNlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5wYXVzZWQgPSAhdGhpcy5wYXVzZWQ7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlU3BlZWQoKTogdm9pZCB7XG4gICAgdGhpcy5zcGVlZCA9IHRoaXMuc3BlZWQgPT09IDEgPyAyIDogMTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0V2FyZCh3YXJkSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLndhcmRzLnNvbWUoKHcpID0+IHcuaWQgPT09IHdhcmRJZCkpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRXYXJkSWQgPSB3YXJkSWQ7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlUm9vbShyb29tSWQ6IFJvb21JZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgcm9vbSA9IHRoaXMucm9vbXMuZmluZCgocikgPT4gci5pZCA9PT0gcm9vbUlkKTtcbiAgICBpZiAoIXJvb20pIHJldHVybiBmYWxzZTtcblxuICAgIGlmIChyb29tLm1vZGUgPT09ICdpZGxlJykge1xuICAgICAgaWYgKHRoaXMuZ2V0U3RhZmZBdmFpbGFibGUoKSA8IHJvb20uc3RhZmZDb3N0KSB7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTm8gYXZhaWxhYmxlIHN0YWZmISBDbG9zZSBhbm90aGVyIHJvb20gb3Igd2FpdCBmb3IgZmllbGQgc3RhZmYuJyk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHJvb20ubW9kZSA9ICdhY3RpdmUnO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3RhbXAnKTtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IHRhcmdldElkOiAnaG91c2UnLCB0ZXh0OiBgJHtyb29tLm5hbWV9IE9wZW5gLCBjb2xvcjogJyMyYTVkNTInIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICByb29tLm1vZGUgPSAnaWRsZSc7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHsgdGFyZ2V0SWQ6ICdob3VzZScsIHRleHQ6IGAke3Jvb20ubmFtZX0gQ2xvc2VkYCwgY29sb3I6ICcjNWE0OTNhJyB9KTtcbiAgICB9XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBjb252ZXJ0Um9vbShyb29tSWQ6IFJvb21JZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgcm9vbSA9IHRoaXMucm9vbXMuZmluZCgocikgPT4gci5pZCA9PT0gcm9vbUlkKTtcbiAgICBpZiAoIXJvb20pIHJldHVybiBmYWxzZTtcblxuICAgIGlmIChyb29tLm1vZGUgPT09ICdyZWNvdmVyeScpIHtcbiAgICAgIHJvb20ubW9kZSA9ICdhY3RpdmUnO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc3RhbXAnKTtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IHRhcmdldElkOiAnaG91c2UnLCB0ZXh0OiBgUmVzdG9yZWQgJHtyb29tLm5hbWV9YCwgY29sb3I6ICcjMmE1ZDUyJyB9KTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAocm9vbS5tb2RlID09PSAnaWRsZScpIHtcbiAgICAgIGlmICh0aGlzLmdldFN0YWZmQXZhaWxhYmxlKCkgPCByb29tLnN0YWZmQ29zdCkge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ05lZWQgMSBhdmFpbGFibGUgc3RhZmYgdG8gb3BlbiBhbiBFbWVyZ2VuY3kgUmVjb3ZlcnkgV2FyZC4nKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJvb20ubW9kZSA9ICdyZWNvdmVyeSc7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7cm9vbS5uYW1lfSBjb252ZXJ0ZWQgaW50byBhbiBFbWVyZ2VuY3kgUmVjb3ZlcnkgV2FyZCFgKTtcbiAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywgeyB0YXJnZXRJZDogJ2hvdXNlJywgdGV4dDogJ1JlY292ZXJ5IFdhcmQgQWN0aXZlIScsIGNvbG9yOiAnI2IyMmQyZCcgfSk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB1cGdyYWRlUm9vbShyb29tSWQ6IFJvb21JZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgcm9vbSA9IHRoaXMucm9vbXMuZmluZCgocikgPT4gci5pZCA9PT0gcm9vbUlkKTtcbiAgICBpZiAoIXJvb20gfHwgcm9vbS5sZXZlbCA+PSAyKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuZnVuZHMgPCByb29tLnVwZ3JhZGVDb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYE5lZWQgJCR7cm9vbS51cGdyYWRlQ29zdH0gdG8gdXBncmFkZSAke3Jvb20ubmFtZX0uYCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuZnVuZHMgLT0gcm9vbS51cGdyYWRlQ29zdDtcbiAgICByb29tLmxldmVsID0gMjtcbiAgICB0aGlzLnNjb3JlICs9IDU1O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JhZGdlJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke3Jvb20ubmFtZX0gdXBncmFkZWQgdG8gTGV2ZWwgSUkhYCk7XG4gICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHsgdGFyZ2V0SWQ6ICdob3VzZScsIHRleHQ6IGBMdi5JSSAke3Jvb20ubmFtZX0hYCwgY29sb3I6ICcjYjg4MjJlJyB9KTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRpc3BhdGNoU2FuaXRhdGlvbih3YXJkSWQ/OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHdhcmQgPSB0aGlzLndhcmRzLmZpbmQoKHcpID0+IHcuaWQgPT09ICh3YXJkSWQgPz8gdGhpcy5zZWxlY3RlZFdhcmRJZCkpO1xuICAgIGlmICghd2FyZCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKHRoaXMuc3VwcGxpZXMgPCAxKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ091dCBvZiBTYW5pdGF0aW9uIFN1cHBsaWVzISBPcmRlciBtb3JlIGluIHRoZSBGdW5kaW5nIHRhYi4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuZ2V0U3RhZmZBdmFpbGFibGUoKSA8IDEpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnQWxsIHN0YWZmIGFyZSBidXN5ISBGcmVlIGEgcm9vbSBvciB3YWl0IGEgbW9tZW50LicpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMuc3VwcGxpZXMgLT0gMTtcbiAgICB0aGlzLnRlbXBTdGFmZkJ1c3kgKz0gMTtcbiAgICB0aGlzLnRlbXBTdGFmZlRpbWVycy5wdXNoKDQuNSk7XG5cbiAgICB3YXJkLnNhbml0YXRpb24gPSBjbGFtcCh3YXJkLnNhbml0YXRpb24gKyAxOCwgMCwgMTAwKTtcbiAgICB3YXJkLm91dGJyZWFrUmlzayA9IGNsYW1wKHdhcmQub3V0YnJlYWtSaXNrIC0gMjIsIDUsIDEwMCk7XG4gICAgdGhpcy5zY29yZSArPSAyNTtcblxuICAgIGlmICh3YXJkLmhhc091dGJyZWFrKSB7XG4gICAgICB3YXJkLm91dGJyZWFrU2V2ZXJpdHkgPSBNYXRoLm1heCgwLCB3YXJkLm91dGJyZWFrU2V2ZXJpdHkgLSA0NSk7XG4gICAgICBpZiAod2FyZC5vdXRicmVha1NldmVyaXR5IDw9IDApIHtcbiAgICAgICAgdGhpcy5jbGVhck91dGJyZWFrKHdhcmQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHsgdGFyZ2V0SWQ6IHdhcmQuaWQsIHRleHQ6ICdPdXRicmVhayAtNDUlJywgY29sb3I6ICcjMmE1ZDUyJyB9KTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBTYW5pdGF0aW9uIHRlYW0gdHJlYXRlZCAke3dhcmQubmFtZX0uYCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IHRhcmdldElkOiB3YXJkLmlkLCB0ZXh0OiAnKzE4IFNhbml0YXRpb24nLCBjb2xvcjogJyMyYTVkNTInIH0pO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBEb29yLXRvLWRvb3Igc2FuaXRhdGlvbiBjb21wbGV0ZWQgaW4gJHt3YXJkLm5hbWV9LmApO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N0YW1wJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaEhvdXNpbmdSZWxpZWYod2FyZElkPzogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB3YXJkID0gdGhpcy53YXJkcy5maW5kKCh3KSA9PiB3LmlkID09PSAod2FyZElkID8/IHRoaXMuc2VsZWN0ZWRXYXJkSWQpKTtcbiAgICBpZiAoIXdhcmQpIHJldHVybiBmYWxzZTtcblxuICAgIGlmICh0aGlzLmZ1bmRzIDwgMjUpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTmVlZCAkMjUgZm9yIFRlbmVtZW50IFJlbGllZiAmIEFpZC4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuZ2V0U3RhZmZBdmFpbGFibGUoKSA8IDEpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTmVlZCAxIGF2YWlsYWJsZSBzdGFmZiBtZW1iZXIuJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5mdW5kcyAtPSAyNTtcbiAgICB0aGlzLnRlbXBTdGFmZkJ1c3kgKz0gMTtcbiAgICB0aGlzLnRlbXBTdGFmZlRpbWVycy5wdXNoKDQuNSk7XG5cbiAgICB3YXJkLm92ZXJjcm93ZGluZyA9IGNsYW1wKHdhcmQub3ZlcmNyb3dkaW5nIC0gMTYsIDEwLCAxMDApO1xuICAgIHdhcmQuaW50ZWdyYXRpb24gPSBjbGFtcCh3YXJkLmludGVncmF0aW9uICsgMTIsIDAsIDEwMCk7XG4gICAgd2FyZC5vdXRicmVha1Jpc2sgPSBjbGFtcCh3YXJkLm91dGJyZWFrUmlzayAtIDEwLCA1LCAxMDApO1xuICAgIHRoaXMuc2NvcmUgKz0gMzU7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHsgdGFyZ2V0SWQ6IHdhcmQuaWQsIHRleHQ6ICctMTYgQ3Jvd2RpbmcgXHUwMEI3ICsxMiBJbnRlZycsIGNvbG9yOiAnI2I4ODIyZScgfSk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBGYW1pbGllcyBpbiAke3dhcmQubmFtZX0gcmVjZWl2ZWQgaG91c2luZyByZWxpZWYuYCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaFRyaWFnZSh3YXJkSWQ/OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHdhcmQgPSB0aGlzLndhcmRzLmZpbmQoKHcpID0+IHcuaWQgPT09ICh3YXJkSWQgPz8gdGhpcy5zZWxlY3RlZFdhcmRJZCkpO1xuICAgIGlmICghd2FyZCB8fCAhd2FyZC5oYXNPdXRicmVhaykgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKHRoaXMuc3VwcGxpZXMgPCAyIHx8IHRoaXMuZnVuZHMgPCAyMCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdFbWVyZ2VuY3kgVHJpYWdlIHJlcXVpcmVzIDIgU3VwcGxpZXMgYW5kICQyMC4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnN1cHBsaWVzIC09IDI7XG4gICAgdGhpcy5mdW5kcyAtPSAyMDtcbiAgICB0aGlzLmNsZWFyT3V0YnJlYWsod2FyZCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmFkZ2UnKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhck91dGJyZWFrKHdhcmQ6IFdhcmRTdGF0ZSk6IHZvaWQge1xuICAgIHdhcmQuaGFzT3V0YnJlYWsgPSBmYWxzZTtcbiAgICB3YXJkLm91dGJyZWFrU2V2ZXJpdHkgPSAwO1xuICAgIHdhcmQub3V0YnJlYWtSaXNrID0gY2xhbXAod2FyZC5vdXRicmVha1Jpc2sgLSAzMCwgOCwgNjUpO1xuICAgIHdhcmQuc2FuaXRhdGlvbiA9IGNsYW1wKHdhcmQuc2FuaXRhdGlvbiArIDEyLCAwLCAxMDApO1xuICAgIHRoaXMubmVpZ2hib3Job29kSGVhbHRoID0gY2xhbXAodGhpcy5uZWlnaGJvcmhvb2RIZWFsdGggKyA2LCAwLCAxMDApO1xuICAgIHRoaXMuc2NvcmUgKz0gNzU7XG4gICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHsgdGFyZ2V0SWQ6IHdhcmQuaWQsIHRleHQ6ICdPdXRicmVhayBDdXJlZCEgKzc1JywgY29sb3I6ICcjMmE1ZDUyJyB9KTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYFdhdGVyYm9ybmUgb3V0YnJlYWsgaW4gJHt3YXJkLm5hbWV9IGhhcyBiZWVuIGNvbnRhaW5lZCFgKTtcbiAgfVxuXG4gIHB1YmxpYyBidXlTdXBwbGllcygpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmZ1bmRzIDwgMjUpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTmVlZCAkMjUgdG8gb3JkZXIgU2FuaXRhdGlvbiBTdXBwbGllcy4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5mdW5kcyAtPSAyNTtcbiAgICB0aGlzLnN1cHBsaWVzICs9IDM7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IHRhcmdldElkOiAnaG91c2UnLCB0ZXh0OiAnKzMgU3VwcGxpZXMnLCBjb2xvcjogJyMyYTVkNTInIH0pO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcnVuRnVuZGluZyhraW5kOiAncGVubnknIHwgJ2dhbGEnIHwgJ2dyYW50Jyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG5cbiAgICBpZiAoa2luZCA9PT0gJ3Blbm55Jykge1xuICAgICAgaWYgKHRoaXMucGVubnlDb29sZG93biA+IDApIHJldHVybiBmYWxzZTtcbiAgICAgIHRoaXMuZnVuZHMgKz0gMzU7XG4gICAgICB0aGlzLm5laWdoYm9yaG9vZEhlYWx0aCA9IGNsYW1wKHRoaXMubmVpZ2hib3Job29kSGVhbHRoICsgMywgMCwgMTAwKTtcbiAgICAgIHRoaXMucGVubnlDb29sZG93biA9IDE0O1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHsgdGFyZ2V0SWQ6ICdob3VzZScsIHRleHQ6ICcrJDM1IFBlbm55IERyaXZlJywgY29sb3I6ICcjYjg4MjJlJyB9KTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTmVpZ2hib3JzIHJhbGxpZWQgZm9yIGEgR3Jhc3Nyb290cyBQZW5ueSBEcml2ZSAoKyQzNSkuJyk7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKGtpbmQgPT09ICdnYWxhJykge1xuICAgICAgaWYgKHRoaXMuZ2FsYUNvb2xkb3duID4gMCkgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKHRoaXMuaW5mbHVlbmNlIDwgMikge1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1dlYWx0aHkgUGF0cm9uIEdhbGEgY29zdHMgMiBQZXRpdGlvbnMgLyBJbmZsdWVuY2UuJyk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuaW5mbHVlbmNlIC09IDI7XG4gICAgICB0aGlzLmZ1bmRzICs9IDk1O1xuICAgICAgdGhpcy5nYWxhQ29vbGRvd24gPSAyMDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NvaW4nKTtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IHRhcmdldElkOiAnaG91c2UnLCB0ZXh0OiAnKyQ5NSBQYXRyb24gR2FsYScsIGNvbG9yOiAnI2I4ODIyZScgfSk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1BhdHJvbiBHYWxhIHJhaXNlZCAkOTUgZm9yIEhlYXJ0aCAmIFdhcmQgb3BlcmF0aW9ucy4nKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAoa2luZCA9PT0gJ2dyYW50Jykge1xuICAgICAgaWYgKHRoaXMuZ3JhbnRDb29sZG93biA+IDApIHJldHVybiBmYWxzZTtcbiAgICAgIGlmICh0aGlzLmluZmx1ZW5jZSA8IDUpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdNdW5pY2lwYWwgUmVmb3JtIEdyYW50IHJlcXVpcmVzIGF0IGxlYXN0IDUgUGV0aXRpb25zLicpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLmZ1bmRzICs9IDExMDtcbiAgICAgIHRoaXMuc3VwcGxpZXMgKz0gMjtcbiAgICAgIHRoaXMuZ3JhbnRDb29sZG93biA9IDI2O1xuICAgICAgdGhpcy5zY29yZSArPSA1MDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JhZGdlJyk7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywgeyB0YXJnZXRJZDogJ2hvdXNlJywgdGV4dDogJyskMTEwIEdyYW50IFx1MDBCNyArMiBTdXAnLCBjb2xvcjogJyMyYTVkNTInIH0pO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdNdW5pY2lwYWwgR3JhbnQgYXdhcmRlZCEgKyQxMTAgYW5kICsyIFNhbml0YXRpb24gU3VwcGxpZXMuJyk7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJPdXRicmVhayh3YXJkSWQ/OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjYW5kaWRhdGVzID0gdGhpcy53YXJkcy5maWx0ZXIoKHcpID0+ICF3Lmhhc091dGJyZWFrKTtcbiAgICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPT09IDApIHJldHVybjtcblxuICAgIGxldCB0YXJnZXQ6IFdhcmRTdGF0ZSB8IHVuZGVmaW5lZDtcbiAgICBpZiAod2FyZElkKSB7XG4gICAgICB0YXJnZXQgPSBjYW5kaWRhdGVzLmZpbmQoKHcpID0+IHcuaWQgPT09IHdhcmRJZCk7XG4gICAgfVxuICAgIGlmICghdGFyZ2V0KSB7XG4gICAgICBjYW5kaWRhdGVzLnNvcnQoKGEsIGIpID0+IGIub3V0YnJlYWtSaXNrIC0gYS5vdXRicmVha1Jpc2spO1xuICAgICAgdGFyZ2V0ID0gY2FuZGlkYXRlc1swXTtcbiAgICB9XG4gICAgaWYgKCF0YXJnZXQpIHJldHVybjtcblxuICAgIHRhcmdldC5oYXNPdXRicmVhayA9IHRydWU7XG4gICAgdGFyZ2V0Lm91dGJyZWFrU2V2ZXJpdHkgPSA3NTtcbiAgICB0YXJnZXQub3V0YnJlYWtSaXNrID0gTWF0aC5tYXgodGFyZ2V0Lm91dGJyZWFrUmlzaywgNzUpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHsgdGFyZ2V0SWQ6IHRhcmdldC5pZCwgdGV4dDogJ1dBVEVSQk9STkUgT1VUQlJFQUshJywgY29sb3I6ICcjYjIyZDJkJyB9KTtcbiAgICB0aGlzLmVtaXQoXG4gICAgICAndG9hc3QnLFxuICAgICAgYE91dGJyZWFrIGluICR7dGFyZ2V0Lm5hbWV9ISBDb252ZXJ0IGEgcm9vbSB0byBSZWNvdmVyeSBXYXJkICYgZGlzcGF0Y2ggU2FuaXRhdGlvbiFgXG4gICAgKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHJlc29sdmVFdmVudChjaG9pY2VJbmRleDogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgaWYgKCF0aGlzLnBlbmRpbmdFdmVudCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNob2ljZSA9IHRoaXMucGVuZGluZ0V2ZW50LmNob2ljZXNbY2hvaWNlSW5kZXhdO1xuICAgIGlmICghY2hvaWNlKSByZXR1cm4gZmFsc2U7XG5cbiAgICBpZiAodGhpcy5pbmZsdWVuY2UgPCBjaG9pY2UuaW5mbHVlbmNlQ29zdCB8fCB0aGlzLmZ1bmRzIDwgY2hvaWNlLmZ1bmRzQ29zdCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdJbnN1ZmZpY2llbnQgcmVzb3VyY2VzIGZvciB0aGlzIGNob2ljZS4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmluZmx1ZW5jZSAtPSBjaG9pY2UuaW5mbHVlbmNlQ29zdDtcbiAgICB0aGlzLmZ1bmRzIC09IGNob2ljZS5mdW5kc0Nvc3Q7XG5cbiAgICBjb25zdCBjdHg6IENpdmljT3V0Y29tZUNvbnRleHQgPSB7XG4gICAgICBhZGRGdW5kczogKGQpID0+IHtcbiAgICAgICAgdGhpcy5mdW5kcyArPSBkO1xuICAgICAgfSxcbiAgICAgIGFkZEluZmx1ZW5jZTogKGQpID0+IHtcbiAgICAgICAgdGhpcy5pbmZsdWVuY2UgPSBNYXRoLm1heCgwLCB0aGlzLmluZmx1ZW5jZSArIGQpO1xuICAgICAgfSxcbiAgICAgIGFkZFN1cHBsaWVzOiAoZCkgPT4ge1xuICAgICAgICB0aGlzLnN1cHBsaWVzID0gTWF0aC5tYXgoMCwgdGhpcy5zdXBwbGllcyArIGQpO1xuICAgICAgfSxcbiAgICAgIGFkZEhlYWx0aDogKGQpID0+IHtcbiAgICAgICAgdGhpcy5uZWlnaGJvcmhvb2RIZWFsdGggPSBjbGFtcCh0aGlzLm5laWdoYm9yaG9vZEhlYWx0aCArIGQsIDAsIDEwMCk7XG4gICAgICB9LFxuICAgICAgYWRkU2NvcmU6IChkKSA9PiB7XG4gICAgICAgIHRoaXMuc2NvcmUgPSBNYXRoLm1heCgwLCB0aGlzLnNjb3JlICsgZCk7XG4gICAgICB9LFxuICAgICAgYWRqdXN0QWxsV2FyZHM6IChzYW5EZWx0YSwgY3Jvd2REZWx0YSwgaW50ZWdEZWx0YSkgPT4ge1xuICAgICAgICBmb3IgKGNvbnN0IHcgb2YgdGhpcy53YXJkcykge1xuICAgICAgICAgIHcuc2FuaXRhdGlvbiA9IGNsYW1wKHcuc2FuaXRhdGlvbiArIHNhbkRlbHRhLCA1LCAxMDApO1xuICAgICAgICAgIHcub3ZlcmNyb3dkaW5nID0gY2xhbXAody5vdmVyY3Jvd2RpbmcgKyBjcm93ZERlbHRhLCA1LCAxMDApO1xuICAgICAgICAgIHcuaW50ZWdyYXRpb24gPSBjbGFtcCh3LmludGVncmF0aW9uICsgaW50ZWdEZWx0YSwgMCwgMTAwKTtcbiAgICAgICAgICB3Lm91dGJyZWFrUmlzayA9IGNsYW1wKFxuICAgICAgICAgICAgTWF0aC5yb3VuZCgoMTAwIC0gdy5zYW5pdGF0aW9uKSAqIDAuNTUgKyB3Lm92ZXJjcm93ZGluZyAqIDAuMzUpLFxuICAgICAgICAgICAgNSxcbiAgICAgICAgICAgIDEwMFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBhd2FyZEJhZGdlOiAoYmFkZ2VJZCwgbGFiZWwpID0+IHtcbiAgICAgICAgaWYgKCF0aGlzLmJhZGdlcy5zb21lKChiKSA9PiBiLmlkID09PSBiYWRnZUlkKSkge1xuICAgICAgICAgIHRoaXMuYmFkZ2VzLnB1c2goeyBpZDogYmFkZ2VJZCwgbGFiZWwgfSk7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYmFkZ2UnKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICB9O1xuXG4gICAgY29uc3QgbXNnID0gY2hvaWNlLm9uQ2hvb3NlKGN0eCk7XG4gICAgdGhpcy5wZW5kaW5nRXZlbnQgPSBudWxsO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N0YW1wJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIG1zZyk7XG4gICAgdGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCB8fCB0aGlzLnBlbmRpbmdFdmVudCAhPT0gbnVsbCkgcmV0dXJuO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZHRTZWNvbmRzLCAwLjI1KSAqIHRoaXMuc3BlZWQ7XG5cbiAgICAvLyBVcGRhdGUgY29vbGRvd25zXG4gICAgdGhpcy5wZW5ueUNvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5wZW5ueUNvb2xkb3duIC0gZHQpO1xuICAgIHRoaXMuZ2FsYUNvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5nYWxhQ29vbGRvd24gLSBkdCk7XG4gICAgdGhpcy5ncmFudENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5ncmFudENvb2xkb3duIC0gZHQpO1xuXG4gICAgLy8gUmV0dXJuIHRlbXBvcmFyeSBmaWVsZCBzdGFmZlxuICAgIGlmICh0aGlzLnRlbXBTdGFmZlRpbWVycy5sZW5ndGggPiAwKSB7XG4gICAgICBmb3IgKGxldCBpID0gdGhpcy50ZW1wU3RhZmZUaW1lcnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgICAgdGhpcy50ZW1wU3RhZmZUaW1lcnNbaV0gLT0gZHQ7XG4gICAgICAgIGlmICh0aGlzLnRlbXBTdGFmZlRpbWVyc1tpXSA8PSAwKSB7XG4gICAgICAgICAgdGhpcy50ZW1wU3RhZmZUaW1lcnMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgIHRoaXMudGVtcFN0YWZmQnVzeSA9IE1hdGgubWF4KDAsIHRoaXMudGVtcFN0YWZmQnVzeSAtIDEpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIG91dGJyZWFrcyAmIFJlY292ZXJ5IFdhcmQgc3RhYmlsaXphdGlvblxuICAgIGNvbnN0IHJlY292ZXJ5UG93ZXIgPSB0aGlzLnJvb21zXG4gICAgICAuZmlsdGVyKChyKSA9PiByLm1vZGUgPT09ICdyZWNvdmVyeScpXG4gICAgICAucmVkdWNlKChzdW0sIHIpID0+IHN1bSArIChyLmxldmVsID09PSAyID8gMS42IDogMS4wKSwgMCk7XG5cbiAgICBjb25zdCBhY3RpdmVPdXRicmVha1dhcmRzID0gdGhpcy53YXJkcy5maWx0ZXIoKHcpID0+IHcuaGFzT3V0YnJlYWspO1xuICAgIGlmIChhY3RpdmVPdXRicmVha1dhcmRzLmxlbmd0aCA+IDApIHtcbiAgICAgIC8vIFJlY292ZXJ5IHdhcmRzIHN0ZWFkaWx5IHJlZHVjZSBvdXRicmVhayBzZXZlcml0eSBhbmQgcHJvdGVjdCBuZWlnaGJvcmhvb2QgaGVhbHRoXG4gICAgICBjb25zdCBoZWFsdGhEcmFpblBlclNlYyA9IE1hdGgubWF4KDAuMjUsIGFjdGl2ZU91dGJyZWFrV2FyZHMubGVuZ3RoICogMS40NSAtIHJlY292ZXJ5UG93ZXIgKiAwLjk1KTtcbiAgICAgIHRoaXMubmVpZ2hib3Job29kSGVhbHRoID0gY2xhbXAodGhpcy5uZWlnaGJvcmhvb2RIZWFsdGggLSBoZWFsdGhEcmFpblBlclNlYyAqIGR0LCAwLCAxMDApO1xuXG4gICAgICBmb3IgKGNvbnN0IHcgb2YgYWN0aXZlT3V0YnJlYWtXYXJkcykge1xuICAgICAgICBpZiAocmVjb3ZlcnlQb3dlciA+IDApIHtcbiAgICAgICAgICB3Lm91dGJyZWFrU2V2ZXJpdHkgLT0gcmVjb3ZlcnlQb3dlciAqIDQuOCAqIGR0O1xuICAgICAgICAgIGlmICh3Lm91dGJyZWFrU2V2ZXJpdHkgPD0gMCkge1xuICAgICAgICAgICAgdGhpcy5jbGVhck91dGJyZWFrKHcpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB3Lm91dGJyZWFrU2V2ZXJpdHkgPSBjbGFtcCh3Lm91dGJyZWFrU2V2ZXJpdHkgKyAxLjUgKiBkdCwgMCwgMTAwKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBHZW50bGUgaGVhbHRoIHJlY292ZXJ5IHdoZW4gYmF0aHMgYXJlIG9wZW4gYW5kIG5vIG91dGJyZWFrcyBhcmUgcmFnaW5nXG4gICAgICBjb25zdCBiYXRocyA9IHRoaXMucm9vbXMuZmluZCgocikgPT4gci5pZCA9PT0gJ2JhdGhzJyAmJiByLm1vZGUgPT09ICdhY3RpdmUnKTtcbiAgICAgIGlmIChiYXRocykge1xuICAgICAgICB0aGlzLm5laWdoYm9yaG9vZEhlYWx0aCA9IGNsYW1wKFxuICAgICAgICAgIHRoaXMubmVpZ2hib3Job29kSGVhbHRoICsgKGJhdGhzLmxldmVsID09PSAyID8gMC42NSA6IDAuNCkgKiBkdCxcbiAgICAgICAgICAwLFxuICAgICAgICAgIDEwMFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFBlcmlvZGljIG91dGJyZWFrIHJpc2sgY2hlY2tcbiAgICB0aGlzLm91dGJyZWFrQ2hlY2tUaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5vdXRicmVha0NoZWNrVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5vdXRicmVha0NoZWNrVGltZXIgPSAxMTtcbiAgICAgIGlmIChhY3RpdmVPdXRicmVha1dhcmRzLmxlbmd0aCA8IDIgJiYgdGhpcy53ZWVrID49IDIpIHtcbiAgICAgICAgY29uc3Qgcmlza2llc3QgPSBbLi4udGhpcy53YXJkc11cbiAgICAgICAgICAuZmlsdGVyKCh3KSA9PiAhdy5oYXNPdXRicmVhaylcbiAgICAgICAgICAuc29ydCgoYSwgYikgPT4gYi5vdXRicmVha1Jpc2sgLSBhLm91dGJyZWFrUmlzaylbMF07XG4gICAgICAgIGlmIChyaXNraWVzdCAmJiByaXNraWVzdC5vdXRicmVha1Jpc2sgPj0gNDUpIHtcbiAgICAgICAgICBjb25zdCBjaGFuY2UgPSAocmlza2llc3Qub3V0YnJlYWtSaXNrIC0gMzIpIC8gMTAwO1xuICAgICAgICAgIGlmICh0aGlzLm5leHRSYW5kKCkgPCBjaGFuY2UpIHtcbiAgICAgICAgICAgIHRoaXMudHJpZ2dlck91dGJyZWFrKHJpc2tpZXN0LmlkKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIHdlZWsgdGltZXJcbiAgICB0aGlzLndlZWtUaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy53ZWVrVGltZXIgPj0gV0VFS19EVVJBVElPTl9TRUNPTkRTKSB7XG4gICAgICB0aGlzLndlZWtUaW1lciAtPSBXRUVLX0RVUkFUSU9OX1NFQ09ORFM7XG4gICAgICB0aGlzLmFkdmFuY2VXZWVrKCk7XG4gICAgfVxuXG4gICAgdGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlV2VlaygpOiB2b2lkIHtcbiAgICB0aGlzLndlZWsgKz0gMTtcblxuICAgIC8vIFdlZWtseSBTZXR0bGVtZW50IEhvdXNlIHJvb20geWllbGRzICYgdXBrZWVwXG4gICAgbGV0IHdlZWtseUZ1bmRzID0gLTE4OyAvLyBiYXNlIGJ1aWxkaW5nIHVwa2VlcFxuICAgIGxldCB3ZWVrbHlJbmZsdWVuY2UgPSAwO1xuICAgIGxldCB3ZWVrbHlJbnRlZ3JhdGlvbiA9IDA7XG4gICAgbGV0IHdlZWtseVNhbml0YXRpb25Cb29zdCA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5yb29tcykge1xuICAgICAgaWYgKHIubW9kZSA9PT0gJ2lkbGUnKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IG11bHQgPSByLmxldmVsID09PSAyID8gMS41NSA6IDEuMDtcblxuICAgICAgaWYgKHIubW9kZSA9PT0gJ3JlY292ZXJ5Jykge1xuICAgICAgICB3ZWVrbHlGdW5kcyAtPSA4O1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgaWYgKHIuaWQgPT09ICdlbmdsaXNoJykge1xuICAgICAgICB3ZWVrbHlJbnRlZ3JhdGlvbiArPSBNYXRoLnJvdW5kKDcgKiBtdWx0KTtcbiAgICAgICAgd2Vla2x5SW5mbHVlbmNlICs9IHIubGV2ZWwgPT09IDIgPyAyIDogMTtcbiAgICAgIH0gZWxzZSBpZiAoci5pZCA9PT0gJ251cnNlcnknKSB7XG4gICAgICAgIHdlZWtseUZ1bmRzICs9IE1hdGgucm91bmQoMjQgKiBtdWx0KTtcbiAgICAgICAgd2Vla2x5SW50ZWdyYXRpb24gKz0gTWF0aC5yb3VuZCg1ICogbXVsdCk7XG4gICAgICB9IGVsc2UgaWYgKHIuaWQgPT09ICdiYXRocycpIHtcbiAgICAgICAgd2Vla2x5U2FuaXRhdGlvbkJvb3N0ICs9IE1hdGgucm91bmQoOCAqIG11bHQpO1xuICAgICAgICB0aGlzLm5laWdoYm9yaG9vZEhlYWx0aCA9IGNsYW1wKHRoaXMubmVpZ2hib3Job29kSGVhbHRoICsgTWF0aC5yb3VuZCgzICogbXVsdCksIDAsIDEwMCk7XG4gICAgICB9IGVsc2UgaWYgKHIuaWQgPT09ICd0cmFkZXMnKSB7XG4gICAgICAgIHdlZWtseUZ1bmRzICs9IE1hdGgucm91bmQoMjYgKiBtdWx0KTtcbiAgICAgICAgd2Vla2x5SW50ZWdyYXRpb24gKz0gTWF0aC5yb3VuZCgxMCAqIG11bHQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZnVuZHMgKz0gd2Vla2x5RnVuZHM7XG4gICAgdGhpcy5pbmZsdWVuY2UgKz0gd2Vla2x5SW5mbHVlbmNlO1xuICAgIHRoaXMuc2NvcmUgKz0gd2Vla2x5SW50ZWdyYXRpb24gKiA1O1xuXG4gICAgLy8gVXBkYXRlIGVhY2ggdGVuZW1lbnQgd2FyZCB3ZWVrbHlcbiAgICBmb3IgKGNvbnN0IHcgb2YgdGhpcy53YXJkcykge1xuICAgICAgLy8gTmF0dXJhbCB1cmJhbiBwcmVzc3VyZTogc2xpZ2h0IG92ZXJjcm93ZGluZyAmIHNhbml0YXRpb24gd2VhciBlYWNoIHdlZWtcbiAgICAgIHcub3ZlcmNyb3dkaW5nID0gY2xhbXAody5vdmVyY3Jvd2RpbmcgKyAzLCAxMCwgMTAwKTtcbiAgICAgIHcuc2FuaXRhdGlvbiA9IGNsYW1wKHcuc2FuaXRhdGlvbiAtIDQgKyB3ZWVrbHlTYW5pdGF0aW9uQm9vc3QsIDUsIDEwMCk7XG4gICAgICB3LmludGVncmF0aW9uID0gY2xhbXAody5pbnRlZ3JhdGlvbiArIE1hdGgucm91bmQod2Vla2x5SW50ZWdyYXRpb24gKiAwLjQ1KSwgMCwgMTAwKTtcblxuICAgICAgLy8gT3V0YnJlYWsgcmlzayBkZXJpdmVzIGZyb20gbG93IHNhbml0YXRpb24gYW5kIGhpZ2ggb3ZlcmNyb3dkaW5nXG4gICAgICBjb25zdCB0YXJnZXRSaXNrID0gY2xhbXAoXG4gICAgICAgIE1hdGgucm91bmQoKDEwMCAtIHcuc2FuaXRhdGlvbikgKiAwLjU4ICsgdy5vdmVyY3Jvd2RpbmcgKiAwLjM0KSxcbiAgICAgICAgNSxcbiAgICAgICAgOThcbiAgICAgICk7XG4gICAgICB3Lm91dGJyZWFrUmlzayA9IE1hdGgucm91bmQody5vdXRicmVha1Jpc2sgKiAwLjQgKyB0YXJnZXRSaXNrICogMC42KTtcbiAgICB9XG5cbiAgICAvLyBBd2FyZCBhIE1pbGVzdG9uZSBTZXJ2aWNlIEJhZGdlIGlmIGF2ZXJhZ2UgaW50ZWdyYXRpb24gcmVhY2hlcyA2MCUrXG4gICAgY29uc3QgYXZnSW50ZWcgPSB0aGlzLndhcmRzLnJlZHVjZSgocywgdykgPT4gcyArIHcuaW50ZWdyYXRpb24sIDApIC8gdGhpcy53YXJkcy5sZW5ndGg7XG4gICAgaWYgKGF2Z0ludGVnID49IDYwICYmICF0aGlzLmJhZGdlcy5zb21lKChiKSA9PiBiLmlkID09PSAnYmVhY29uX3dhcmQnKSkge1xuICAgICAgdGhpcy5iYWRnZXMucHVzaCh7IGlkOiAnYmVhY29uX3dhcmQnLCBsYWJlbDogJ0JlYWNvbiBvZiB0aGUgV2FyZCcgfSk7XG4gICAgICB0aGlzLnNjb3JlICs9IDE1MDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JhZGdlJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0Vhcm5lZCBTZXJ2aWNlIEJhZGdlOiBCZWFjb24gb2YgdGhlIFdhcmQgKCsxNTApIScpO1xuICAgIH1cblxuICAgIC8vIFVubG9jayBhIDV0aCBzdGFmZiBtZW1iZXIgb24gV2VlayA1IGFzIHZvbHVudGVlcnMgam9pblxuICAgIGlmICh0aGlzLndlZWsgPT09IDUgJiYgdGhpcy5zdGFmZlRvdGFsIDwgNSkge1xuICAgICAgdGhpcy5zdGFmZlRvdGFsID0gNTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnQSBuZXcgY29tbXVuaXR5IHZvbHVudGVlciBqb2luZWQgSGVhcnRoICYgV2FyZCAoKzEgU3RhZmYpIScpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYmFkZ2UnKTtcbiAgICB9XG5cbiAgICAvLyBHdWFyYW50ZWUgYXQgbGVhc3Qgb25lIG91dGJyZWFrIGJ5IFdlZWsgMyBzbyB0aGUgcGxheWVyIGV4cGVyaWVuY2VzIGNyaXNpcyB0cmlhZ2VcbiAgICBpZiAodGhpcy53ZWVrID09PSAzICYmIHRoaXMud2FyZHMuZXZlcnkoKHcpID0+ICF3Lmhhc091dGJyZWFrKSkge1xuICAgICAgdGhpcy50cmlnZ2VyT3V0YnJlYWsoKTtcbiAgICB9XG5cbiAgICAvLyBQZXJpb2RpYyBDaXZpYyBSZWZvcm0gLyBOYXRpdmlzdCBCaWxsIGV2ZW50c1xuICAgIGNvbnN0IGV2ZW50U2NoZWR1bGU6IFJlY29yZDxudW1iZXIsIHN0cmluZz4gPSB7XG4gICAgICAzOiAnbmF0aXZpc3RfcG9ydF9iaWxsJyxcbiAgICAgIDU6ICd3YXRlcndvcmtzX29yZGluYW5jZScsXG4gICAgICA4OiAnbmF0aXZpc3Rfd29ya19iYW4nLFxuICAgICAgMTA6ICd0ZW5lbWVudF9pbnNwZWN0aW9uX2NoYXJ0ZXInLFxuICAgIH07XG4gICAgY29uc3Qgc2NoZWR1bGVkSWQgPSBldmVudFNjaGVkdWxlW3RoaXMud2Vla107XG4gICAgaWYgKHNjaGVkdWxlZElkICYmICF0aGlzLnRyaWdnZXJlZEV2ZW50SWRzLmhhcyhzY2hlZHVsZWRJZCkpIHtcbiAgICAgIGNvbnN0IGV2ID0gQ0lWSUNfRVZFTlRTLmZpbmQoKGUpID0+IGUuaWQgPT09IHNjaGVkdWxlZElkKTtcbiAgICAgIGlmIChldikge1xuICAgICAgICB0aGlzLnRyaWdnZXJlZEV2ZW50SWRzLmFkZChzY2hlZHVsZWRJZCk7XG4gICAgICAgIHRoaXMucGVuZGluZ0V2ZW50ID0gZXY7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlbGwnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGVjayAxMi13ZWVrIHRlcm0gdmljdG9yeVxuICAgIGlmICghdGhpcy5lbmRsZXNzICYmIHRoaXMud2VlayA+IE1BWF9XRUVLUykge1xuICAgICAgdGhpcy53ZWVrID0gTUFYX1dFRUtTO1xuICAgICAgdGhpcy52aWN0b3J5ID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuZ2FtZU92ZXJSZWFzb24gPVxuICAgICAgICAnWW91IGd1aWRlZCBIZWFydGggJiBXYXJkIFNldHRsZW1lbnQgSG91c2UgdGhyb3VnaCBhIGZ1bGwgeWVhciBvZiB1cmJhbiBncm93dGgsIGN1cmJlZCB3YXRlcmJvcm5lIG91dGJyZWFrcywgYW5kIG9wZW5lZCBkb29ycyBmb3IgbmV3Y29tZXIgZmFtaWxpZXMhJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JhZGdlJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0VuZENvbmRpdGlvbnMoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGlmICh0aGlzLm5laWdoYm9yaG9vZEhlYWx0aCA8PSAwKSB7XG4gICAgICB0aGlzLm5laWdoYm9yaG9vZEhlYWx0aCA9IDA7XG4gICAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuZ2FtZU92ZXJSZWFzb24gPVxuICAgICAgICAnT3ZlcndoZWxtZWQgYnkgdW5jaGVja2VkIHRlbmVtZW50IG91dGJyZWFrcywgbmVpZ2hib3Job29kIGhlYWx0aCBjb2xsYXBzZWQgYmVmb3JlIG11bmljaXBhbCBjbGluaWNzIGNvdWxkIHJlc3BvbmQuJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmZ1bmRzIDwgLTUwKSB7XG4gICAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuZ2FtZU92ZXJSZWFzb24gPVxuICAgICAgICAnSGVhcnRoICYgV2FyZCBleGhhdXN0ZWQgaXRzIG9wZXJhdGluZyByZXNlcnZlcyBhbmQgaGFkIHRvIGNsb3NlIGl0cyBkb29ycy4nO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBHYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IFNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgR2FtZVNuYXBzaG90LCBSb29tSWQgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gJChpZDogc3RyaW5nKTogSFRNTEVsZW1lbnQge1xuICBjb25zdCBlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGlkKTtcbiAgaWYgKCFlbCkgdGhyb3cgbmV3IEVycm9yKGBNaXNzaW5nIERPTSBlbGVtZW50ICMke2lkfWApO1xuICByZXR1cm4gZWw7XG59XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IFNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEdhbWVBdWRpbztcbiAgcHJpdmF0ZSBhY3RpdmVUYWI6ICd3YXJkJyB8ICdmdW5kaW5nJyA9ICd3YXJkJztcbiAgcHJpdmF0ZSB0b2FzdFRpbWVvdXQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RFdmVudElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcihzaW06IFNpbXVsYXRpb24sIGF1ZGlvOiBHYW1lQXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kU3RhdGljQnV0dG9ucygpO1xuICAgIHRoaXMuYmluZFNpbUV2ZW50cygpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU3RhdGljQnV0dG9ucygpOiB2b2lkIHtcbiAgICAvLyBUaXRsZSBzY3JlZW4gU3RhcnQgQ1RBXG4gICAgJCgnYnRuLXN0YXJ0JykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydEdhbWUoKTtcbiAgICAgIHRoaXMuc3luY0NvbXBhY3REcmF3ZXJzKCk7XG4gICAgfSk7XG5cbiAgICAvLyBUb3AgYmFyIGNvbnRyb2xzXG4gICAgJCgnYnRuLXBhdXNlJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgIH0pO1xuXG4gICAgJCgnYnRuLXNwZWVkJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVTcGVlZCgpO1xuICAgIH0pO1xuXG4gICAgJCgnYnRuLW11dGUnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICAkKCdidG4tbXV0ZScpLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ1NvdW5kJztcbiAgICAgICQoJ2J0bi1tdXRlJykuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgIW11dGVkKTtcbiAgICB9KTtcblxuICAgICQoJ2J0bi1oZWxwJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICAkKCdtb2RhbC1oZWxwJykuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICAkKCdidG4tY2xvc2UtaGVscCcpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgJCgnbW9kYWwtaGVscCcpLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIC8vIENvbGxhcHNpYmxlIGRyYXdlcnMgZm9yIG1vYmlsZSAvIGNvbXBhY3Qgc2NyZWVuc1xuICAgICQoJ2J0bi10b2dnbGUtaG91c2UnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IGJvZHkgPSAkKCdob3VzZS1ib2R5Jyk7XG4gICAgICBjb25zdCBjb2xsYXBzZWQgPSBib2R5LmNsYXNzTGlzdC50b2dnbGUoJ2NvbGxhcHNlZCcpO1xuICAgICAgJCgnYnRuLXRvZ2dsZS1ob3VzZScpLnRleHRDb250ZW50ID0gY29sbGFwc2VkID8gJ1x1MjVCOCcgOiAnXHUyNUJFJztcbiAgICB9KTtcblxuICAgICQoJ2J0bi10b2dnbGUtd2FyZCcpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgYm9keSA9ICQoJ3dhcmQtYm9keScpO1xuICAgICAgY29uc3QgY29sbGFwc2VkID0gYm9keS5jbGFzc0xpc3QudG9nZ2xlKCdjb2xsYXBzZWQnKTtcbiAgICAgICQoJ2J0bi10b2dnbGUtd2FyZCcpLnRleHRDb250ZW50ID0gY29sbGFwc2VkID8gJ1x1MjVCOCcgOiAnXHUyNUJFJztcbiAgICB9KTtcblxuICAgIC8vIFJpZ2h0IGRyYXdlciB0YWJzXG4gICAgJCgndGFiLXdhcmQnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuYWN0aXZlVGFiID0gJ3dhcmQnO1xuICAgICAgdGhpcy51cGRhdGVUYWJzKCk7XG4gICAgfSk7XG5cbiAgICAkKCd0YWItZnVuZGluZycpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5hY3RpdmVUYWIgPSAnZnVuZGluZyc7XG4gICAgICB0aGlzLnVwZGF0ZVRhYnMoKTtcbiAgICB9KTtcblxuICAgIC8vIFdhcmQgYWN0aW9uc1xuICAgICQoJ2FjdC1zYW5pdGl6ZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uZGlzcGF0Y2hTYW5pdGF0aW9uKCk7XG4gICAgfSk7XG5cbiAgICAkKCdhY3QtaG91c2luZycpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uZGlzcGF0Y2hIb3VzaW5nUmVsaWVmKCk7XG4gICAgfSk7XG5cbiAgICAkKCdhY3QtdHJpYWdlJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5kaXNwYXRjaFRyaWFnZSgpO1xuICAgIH0pO1xuXG4gICAgLy8gRnVuZGluZyBhY3Rpb25zXG4gICAgJCgnZnVuZC1zdXBwbGllcycpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uYnV5U3VwcGxpZXMoKTtcbiAgICB9KTtcblxuICAgICQoJ2Z1bmQtcGVubnknKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnJ1bkZ1bmRpbmcoJ3Blbm55Jyk7XG4gICAgfSk7XG5cbiAgICAkKCdmdW5kLWdhbGEnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnJ1bkZ1bmRpbmcoJ2dhbGEnKTtcbiAgICB9KTtcblxuICAgICQoJ2Z1bmQtZ3JhbnQnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnJ1bkZ1bmRpbmcoJ2dyYW50Jyk7XG4gICAgfSk7XG5cbiAgICAvLyBTdW1tYXJ5IGFjdGlvbnNcbiAgICAkKCdidG4tZW5kbGVzcycpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uY29udGludWVFbmRsZXNzKCk7XG4gICAgfSk7XG5cbiAgICAkKCdidG4tcmVzdGFydCcpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0ucmVzdGFydEdhbWUoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbignc3RhdGUnLCAoc25hcCkgPT4gdGhpcy5yZW5kZXIoc25hcCkpO1xuICAgIHRoaXMuc2ltLm9uKCd0b2FzdCcsIChtc2cpID0+IHRoaXMuc2hvd1RvYXN0KG1zZykpO1xuICAgIHRoaXMuc2ltLm9uKCdzZngnLCAoa2V5KSA9PiB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5KSk7XG4gICAgdGhpcy5zeW5jQ29tcGFjdERyYXdlcnMoKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgKCkgPT4gdGhpcy5zeW5jQ29tcGFjdERyYXdlcnMoKSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNDb21wYWN0RHJhd2VycygpOiB2b2lkIHtcbiAgICBjb25zdCBjb21wYWN0ID0gd2luZG93LmlubmVySGVpZ2h0IDw9IDQ2MDtcbiAgICBjb25zdCBob3VzZUJvZHkgPSAkKCdob3VzZS1ib2R5Jyk7XG4gICAgY29uc3Qgd2FyZEJvZHkgPSAkKCd3YXJkLWJvZHknKTtcbiAgICBpZiAoY29tcGFjdCkge1xuICAgICAgaG91c2VCb2R5LmNsYXNzTGlzdC5hZGQoJ2NvbGxhcHNlZCcpO1xuICAgICAgd2FyZEJvZHkuY2xhc3NMaXN0LmFkZCgnY29sbGFwc2VkJyk7XG4gICAgICAkKCdidG4tdG9nZ2xlLWhvdXNlJykudGV4dENvbnRlbnQgPSAnXHUyNUI4JztcbiAgICAgICQoJ2J0bi10b2dnbGUtd2FyZCcpLnRleHRDb250ZW50ID0gJ1x1MjVCOCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIGhvdXNlQm9keS5jbGFzc0xpc3QucmVtb3ZlKCdjb2xsYXBzZWQnKTtcbiAgICAgIHdhcmRCb2R5LmNsYXNzTGlzdC5yZW1vdmUoJ2NvbGxhcHNlZCcpO1xuICAgICAgJCgnYnRuLXRvZ2dsZS1ob3VzZScpLnRleHRDb250ZW50ID0gJ1x1MjVCRSc7XG4gICAgICAkKCdidG4tdG9nZ2xlLXdhcmQnKS50ZXh0Q29udGVudCA9ICdcdTI1QkUnO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlVGFicygpOiB2b2lkIHtcbiAgICAkKCd0YWItd2FyZCcpLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRoaXMuYWN0aXZlVGFiID09PSAnd2FyZCcpO1xuICAgICQoJ3RhYi1mdW5kaW5nJykuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgdGhpcy5hY3RpdmVUYWIgPT09ICdmdW5kaW5nJyk7XG4gICAgJCgndmlldy13YXJkJykuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgdGhpcy5hY3RpdmVUYWIgIT09ICd3YXJkJyk7XG4gICAgJCgndmlldy1mdW5kaW5nJykuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgdGhpcy5hY3RpdmVUYWIgIT09ICdmdW5kaW5nJyk7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGJhciA9ICQoJ3RvYXN0LWJhcicpO1xuICAgIGJhci50ZXh0Q29udGVudCA9IG1zZztcbiAgICBiYXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lb3V0ICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lb3V0KTtcbiAgICB9XG4gICAgdGhpcy50b2FzdFRpbWVvdXQgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBiYXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSwgMzQwMCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcihzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIGNvbnN0IGlzVGl0bGUgPSBzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJztcbiAgICBjb25zdCBpc092ZXIgPSBzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcblxuICAgICQoJ3NjcmVlbi10aXRsZScpLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1RpdGxlKTtcbiAgICAkKCdodWQtdG9wJykuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSk7XG4gICAgJCgnaHVkLWNvbHVtbnMnKS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcbiAgICAkKCdzY3JlZW4tZ2FtZW92ZXInKS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNPdmVyKTtcblxuICAgIC8vIFRvcCBiYXIgc3RhdHNcbiAgICAkKCdodWQtd2VlaycpLnRleHRDb250ZW50ID0gc25hcC5lbmRsZXNzXG4gICAgICA/IGBXZWVrICR7c25hcC53ZWVrfWBcbiAgICAgIDogYFdlZWsgJHtzbmFwLndlZWt9IC8gJHtzbmFwLm1heFdlZWtzfWA7XG4gICAgJCgnaHVkLXNlYXNvbicpLnRleHRDb250ZW50ID0gc25hcC5zZWFzb247XG4gICAgJCgnaHVkLXdlZWstYmFyJykuc3R5bGUud2lkdGggPSBgJHtNYXRoLnJvdW5kKHNuYXAud2Vla1Byb2dyZXNzICogMTAwKX0lYDtcblxuICAgICQoJ2h1ZC1mdW5kcycpLnRleHRDb250ZW50ID0gc25hcC5mdW5kcyA8IDAgPyBgLSQke01hdGguYWJzKHNuYXAuZnVuZHMpfWAgOiBgJCR7c25hcC5mdW5kc31gO1xuICAgICQoJ2h1ZC1zdGFmZicpLnRleHRDb250ZW50ID0gYCR7c25hcC5zdGFmZkF2YWlsYWJsZX0gLyAke3NuYXAuc3RhZmZUb3RhbH1gO1xuICAgICQoJ2h1ZC1zdXBwbGllcycpLnRleHRDb250ZW50ID0gYCR7c25hcC5zdXBwbGllc31gO1xuICAgICQoJ2h1ZC1pbmZsdWVuY2UnKS50ZXh0Q29udGVudCA9IGAke3NuYXAuaW5mbHVlbmNlfWA7XG4gICAgJCgnaHVkLWhlYWx0aCcpLnRleHRDb250ZW50ID0gYCR7c25hcC5uZWlnaGJvcmhvb2RIZWFsdGh9JWA7XG4gICAgJCgnaHVkLXNjb3JlJykudGV4dENvbnRlbnQgPSBgJHtzbmFwLnNjb3JlfWA7XG5cbiAgICBjb25zdCBoZWFsdGhQaWxsID0gJCgnaHVkLWhlYWx0aCcpLnBhcmVudEVsZW1lbnQ7XG4gICAgaWYgKGhlYWx0aFBpbGwpIHtcbiAgICAgIGhlYWx0aFBpbGwuY2xhc3NMaXN0LnRvZ2dsZSgnbG93Jywgc25hcC5uZWlnaGJvcmhvb2RIZWFsdGggPD0gMzUpO1xuICAgIH1cblxuICAgICQoJ2J0bi1wYXVzZScpLnRleHRDb250ZW50ID0gc25hcC5wYXVzZWQgPyAnUmVzdW1lJyA6ICdQYXVzZSc7XG4gICAgJCgnYnRuLXBhdXNlJykuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5wYXVzZWQpO1xuICAgICQoJ2J0bi1zcGVlZCcpLnRleHRDb250ZW50ID0gYCR7c25hcC5zcGVlZH14YDtcbiAgICAkKCdidG4tc3BlZWQnKS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnNwZWVkID09PSAyKTtcbiAgICAkKCdidG4tbXV0ZScpLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnTXV0ZWQnIDogJ1NvdW5kJztcblxuICAgIC8vIE91dGJyZWFrIEFsZXJ0IFJpYmJvblxuICAgIGNvbnN0IG91dGJyZWFrQmFubmVyID0gJCgnb3V0YnJlYWstYmFubmVyJyk7XG4gICAgaWYgKGlzUGxheWluZyAmJiBzbmFwLmFjdGl2ZU91dGJyZWFrcyA+IDApIHtcbiAgICAgIGNvbnN0IG5hbWVzID0gc25hcC53YXJkc1xuICAgICAgICAuZmlsdGVyKCh3KSA9PiB3Lmhhc091dGJyZWFrKVxuICAgICAgICAubWFwKCh3KSA9PiB3Lm5hbWUpXG4gICAgICAgIC5qb2luKCcsICcpO1xuICAgICAgJCgnb3V0YnJlYWstYmFubmVyLXRleHQnKS50ZXh0Q29udGVudCA9XG4gICAgICAgIHNuYXAucmVjb3ZlcnlXYXJkc0NvdW50ID4gMFxuICAgICAgICAgID8gYE91dGJyZWFrIGluICR7bmFtZXN9IFx1MjAxNCBSZWNvdmVyeSBXYXJkIGFjdGl2ZSAoJHtzbmFwLnJlY292ZXJ5V2FyZHNDb3VudH0pLiBEaXNwYXRjaCBTYW5pdGF0aW9uIWBcbiAgICAgICAgICA6IGBXYXRlcmJvcm5lIE91dGJyZWFrIGluICR7bmFtZXN9ISBDb252ZXJ0IGEgcm9vbSB0byBSZWNvdmVyeSBXYXJkICYgZGlzcGF0Y2ggU2FuaXRhdGlvbiFgO1xuICAgICAgb3V0YnJlYWtCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIG91dGJyZWFrQmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIExlZnQgRHJhd2VyOiBTZXR0bGVtZW50IEhvdXNlIFJvb21zXG4gICAgdGhpcy5yZW5kZXJSb29tcyhzbmFwKTtcblxuICAgIC8vIFJpZ2h0IERyYXdlcjogU2VsZWN0ZWQgVGVuZW1lbnQgV2FyZCAmIEZ1bmRpbmdcbiAgICB0aGlzLnJlbmRlcldhcmRJbnNwZWN0b3Ioc25hcCk7XG4gICAgdGhpcy5yZW5kZXJGdW5kaW5nKHNuYXApO1xuXG4gICAgLy8gQ2l2aWMgRXZlbnQgTW9kYWxcbiAgICB0aGlzLnJlbmRlckNpdmljRXZlbnQoc25hcCk7XG5cbiAgICAvLyBWaWN0b3J5IC8gR2FtZSBPdmVyIFN1bW1hcnlcbiAgICBpZiAoaXNPdmVyKSB7XG4gICAgICAkKCdzdW1tYXJ5LWV5ZWJyb3cnKS50ZXh0Q29udGVudCA9IHNuYXAudmljdG9yeSA/ICcxMi1XZWVrIFRlcm0gQ29tcGxldGUnIDogJ1Rlcm0gRW5kZWQnO1xuICAgICAgJCgnc3VtbWFyeS10aXRsZScpLnRleHRDb250ZW50ID0gc25hcC52aWN0b3J5XG4gICAgICAgID8gJ0EgVGhyaXZpbmcgTmVpZ2hib3Job29kJ1xuICAgICAgICA6ICdIZWFydGggJiBXYXJkIENsb3NlZCc7XG4gICAgICAkKCdzdW1tYXJ5LXJlYXNvbicpLnRleHRDb250ZW50ID0gc25hcC5nYW1lT3ZlclJlYXNvbjtcbiAgICAgICQoJ3N1bS13ZWVrcycpLnRleHRDb250ZW50ID0gYCR7c25hcC53ZWVrfWA7XG4gICAgICAkKCdzdW0tc2NvcmUnKS50ZXh0Q29udGVudCA9IGAke3NuYXAuc2NvcmV9YDtcbiAgICAgICQoJ3N1bS1oZWFsdGgnKS50ZXh0Q29udGVudCA9IGAke3NuYXAubmVpZ2hib3Job29kSGVhbHRofSVgO1xuICAgICAgJCgnc3VtLWJhZGdlcycpLnRleHRDb250ZW50ID0gYCR7c25hcC5iYWRnZXMubGVuZ3RofWA7XG4gICAgICAkKCdidG4tZW5kbGVzcycpLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzbmFwLnZpY3RvcnkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUm9vbXMoc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgbGlzdCA9ICQoJ3Jvb21zLWxpc3QnKTtcbiAgICAvLyBSZWJ1aWxkIGNsZWFubHkgb25seSB3aGVuIHN0cnVjdHVyZSBvciBrZXkgc3RhdGVzIGNoYW5nZVxuICAgIGxpc3QuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBmb3IgKGNvbnN0IHJvb20gb2Ygc25hcC5yb29tcykge1xuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSBgcm9vbS1jYXJkICR7XG4gICAgICAgIHJvb20ubW9kZSA9PT0gJ3JlY292ZXJ5JyA/ICd3YXJkLW1vZGUnIDogcm9vbS5tb2RlID09PSAnYWN0aXZlJyA/ICdhY3RpdmUnIDogJydcbiAgICAgIH1gO1xuXG4gICAgICBjb25zdCB0YWdMYWJlbCA9XG4gICAgICAgIHJvb20ubW9kZSA9PT0gJ3JlY292ZXJ5J1xuICAgICAgICAgID8gJ1JlY292ZXJ5IFdhcmQnXG4gICAgICAgICAgOiByb29tLm1vZGUgPT09ICdhY3RpdmUnXG4gICAgICAgICAgICA/IGBPcGVuIFx1MDBCNyBMdi4ke3Jvb20ubGV2ZWx9YFxuICAgICAgICAgICAgOiBgQ2xvc2VkIFx1MDBCNyBMdi4ke3Jvb20ubGV2ZWx9YDtcblxuICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJyb29tLXRvcFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwicm9vbS1uYW1lXCI+JHtyb29tLm5hbWV9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwicm9vbS10YWdcIj4ke3RhZ0xhYmVsfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyb29tLWRlc2NcIj4ke1xuICAgICAgICAgIHJvb20ubW9kZSA9PT0gJ3JlY292ZXJ5J1xuICAgICAgICAgICAgPyAnVHJlYXRzIHdhdGVyYm9ybmUgb3V0YnJlYWtzICYgc2hpZWxkcyBuZWlnaGJvcmhvb2QgaGVhbHRoLidcbiAgICAgICAgICAgIDogcm9vbS5zaG9ydERlc2NcbiAgICAgICAgfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicm9vbS1idG5zXCI+PC9kaXY+XG4gICAgICBgO1xuXG4gICAgICBjb25zdCBidG5zID0gY2FyZC5xdWVyeVNlbGVjdG9yKCcucm9vbS1idG5zJykgYXMgSFRNTEVsZW1lbnQ7XG5cbiAgICAgIC8vIFRvZ2dsZSBPcGVuIC8gQ2xvc2UgYnV0dG9uXG4gICAgICBjb25zdCB0b2dnbGVCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHRvZ2dsZUJ0bi5jbGFzc05hbWUgPSBgbWluaS1idG4gJHtyb29tLm1vZGUgPT09ICdhY3RpdmUnID8gJ3RlYWwnIDogJyd9YDtcbiAgICAgIHRvZ2dsZUJ0bi50ZXh0Q29udGVudCA9IHJvb20ubW9kZSA9PT0gJ2lkbGUnID8gJ09wZW4gKDEgU3RhZmYpJyA6ICdDbG9zZSc7XG4gICAgICB0b2dnbGVCdG4uZGlzYWJsZWQgPSByb29tLm1vZGUgPT09ICdpZGxlJyAmJiBzbmFwLnN0YWZmQXZhaWxhYmxlIDwgcm9vbS5zdGFmZkNvc3Q7XG4gICAgICB0b2dnbGVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zaW0udG9nZ2xlUm9vbShyb29tLmlkIGFzIFJvb21JZCk7XG4gICAgICB9KTtcbiAgICAgIGJ0bnMuYXBwZW5kQ2hpbGQodG9nZ2xlQnRuKTtcblxuICAgICAgLy8gQ29udmVydCB0byBSZWNvdmVyeSBXYXJkIC8gUmVzdG9yZSBidXR0b25cbiAgICAgIGNvbnN0IHJlY0J0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgcmVjQnRuLmNsYXNzTmFtZSA9IGBtaW5pLWJ0biAke3Jvb20ubW9kZSA9PT0gJ3JlY292ZXJ5JyA/ICd0ZWFsJyA6ICdjcmltc29uJ31gO1xuICAgICAgcmVjQnRuLnRleHRDb250ZW50ID0gcm9vbS5tb2RlID09PSAncmVjb3ZlcnknID8gJ1Jlc3RvcmUnIDogJ1JlY292ZXJ5IFdhcmQnO1xuICAgICAgcmVjQnRuLmRpc2FibGVkID0gcm9vbS5tb2RlID09PSAnaWRsZScgJiYgc25hcC5zdGFmZkF2YWlsYWJsZSA8IHJvb20uc3RhZmZDb3N0O1xuICAgICAgcmVjQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2ltLmNvbnZlcnRSb29tKHJvb20uaWQgYXMgUm9vbUlkKTtcbiAgICAgIH0pO1xuICAgICAgYnRucy5hcHBlbmRDaGlsZChyZWNCdG4pO1xuXG4gICAgICAvLyBVcGdyYWRlIGJ1dHRvbiAoTHYgMSAtPiBMdiAyKVxuICAgICAgaWYgKHJvb20ubGV2ZWwgPCAyKSB7XG4gICAgICAgIGNvbnN0IHVwZ0J0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICB1cGdCdG4uY2xhc3NOYW1lID0gJ21pbmktYnRuJztcbiAgICAgICAgdXBnQnRuLnRleHRDb250ZW50ID0gYFVwZ3JhZGUgJCR7cm9vbS51cGdyYWRlQ29zdH1gO1xuICAgICAgICB1cGdCdG4uZGlzYWJsZWQgPSBzbmFwLmZ1bmRzIDwgcm9vbS51cGdyYWRlQ29zdDtcbiAgICAgICAgdXBnQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgICB0aGlzLnNpbS51cGdyYWRlUm9vbShyb29tLmlkIGFzIFJvb21JZCk7XG4gICAgICAgIH0pO1xuICAgICAgICBidG5zLmFwcGVuZENoaWxkKHVwZ0J0bik7XG4gICAgICB9XG5cbiAgICAgIGxpc3QuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuXG4gICAgLy8gU2VydmljZSBCYWRnZXMgc3RyaXBcbiAgICBjb25zdCBiYWRnZXNJY29ucyA9ICQoJ2JhZGdlcy1pY29ucycpO1xuICAgIGJhZGdlc0ljb25zLmlubmVySFRNTCA9ICcnO1xuICAgIGlmIChzbmFwLmJhZGdlcy5sZW5ndGggPT09IDApIHtcbiAgICAgIGNvbnN0IG5vbmUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBub25lLnRleHRDb250ZW50ID0gJ05vbmUgeWV0JztcbiAgICAgIGJhZGdlc0ljb25zLmFwcGVuZENoaWxkKG5vbmUpO1xuICAgIH0gZWxzZSB7XG4gICAgICBmb3IgKGNvbnN0IGIgb2Ygc25hcC5iYWRnZXMpIHtcbiAgICAgICAgY29uc3QgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG4gICAgICAgIGltZy5zcmMgPSAnYXNzZXRzL3Nwcml0ZXMvc2VydmljZV9iYWRnZS5wbmcnO1xuICAgICAgICBpbWcuYWx0ID0gYi5sYWJlbDtcbiAgICAgICAgaW1nLnRpdGxlID0gYi5sYWJlbDtcbiAgICAgICAgaW1nLmNsYXNzTmFtZSA9ICdiYWRnZS1taW5pJztcbiAgICAgICAgYmFkZ2VzSWNvbnMuYXBwZW5kQ2hpbGQoaW1nKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcldhcmRJbnNwZWN0b3Ioc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3Qgd2FyZCA9IHNuYXAud2FyZHMuZmluZCgodykgPT4gdy5pZCA9PT0gc25hcC5zZWxlY3RlZFdhcmRJZCkgPz8gc25hcC53YXJkc1swXTtcbiAgICBpZiAoIXdhcmQpIHJldHVybjtcblxuICAgICQoJ3dhcmQtdGl0bGUnKS50ZXh0Q29udGVudCA9IHdhcmQubmFtZTtcbiAgICAkKCd3YXJkLXN1YnRpdGxlJykudGV4dENvbnRlbnQgPSB3YXJkLnN1YnRpdGxlO1xuXG4gICAgY29uc3QgYmFkZ2UgPSAkKCd3YXJkLXN0YXR1cy1iYWRnZScpO1xuICAgIGlmICh3YXJkLmhhc091dGJyZWFrKSB7XG4gICAgICBiYWRnZS50ZXh0Q29udGVudCA9IGBBY3RpdmUgT3V0YnJlYWsgKCR7TWF0aC5yb3VuZCh3YXJkLm91dGJyZWFrU2V2ZXJpdHkpfSUpYDtcbiAgICAgIGJhZGdlLmNsYXNzTmFtZSA9ICd3YXJkLWJhZGdlIG91dGJyZWFrJztcbiAgICB9IGVsc2UgaWYgKHdhcmQub3V0YnJlYWtSaXNrID49IDYwKSB7XG4gICAgICBiYWRnZS50ZXh0Q29udGVudCA9ICdIaWdoIE91dGJyZWFrIFJpc2snO1xuICAgICAgYmFkZ2UuY2xhc3NOYW1lID0gJ3dhcmQtYmFkZ2Ugd2Fybic7XG4gICAgfSBlbHNlIHtcbiAgICAgIGJhZGdlLnRleHRDb250ZW50ID0gJ1N0YWJsZSBXYXJkJztcbiAgICAgIGJhZGdlLmNsYXNzTmFtZSA9ICd3YXJkLWJhZGdlIGNhbG0nO1xuICAgIH1cblxuICAgICQoJ20tc2FuaXRhdGlvbi12YWwnKS50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQod2FyZC5zYW5pdGF0aW9uKX0lYDtcbiAgICAkKCdtLXNhbml0YXRpb24nKS5zdHlsZS53aWR0aCA9IGAke01hdGgucm91bmQod2FyZC5zYW5pdGF0aW9uKX0lYDtcblxuICAgICQoJ20tY3Jvd2QtdmFsJykudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKHdhcmQub3ZlcmNyb3dkaW5nKX0lYDtcbiAgICAkKCdtLWNyb3dkJykuc3R5bGUud2lkdGggPSBgJHtNYXRoLnJvdW5kKHdhcmQub3ZlcmNyb3dkaW5nKX0lYDtcblxuICAgICQoJ20tcmlzay12YWwnKS50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQod2FyZC5vdXRicmVha1Jpc2spfSVgO1xuICAgICQoJ20tcmlzaycpLnN0eWxlLndpZHRoID0gYCR7TWF0aC5yb3VuZCh3YXJkLm91dGJyZWFrUmlzayl9JWA7XG5cbiAgICAkKCdtLWludGVnLXZhbCcpLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZCh3YXJkLmludGVncmF0aW9uKX0lYDtcbiAgICAkKCdtLWludGVnJykuc3R5bGUud2lkdGggPSBgJHtNYXRoLnJvdW5kKHdhcmQuaW50ZWdyYXRpb24pfSVgO1xuXG4gICAgY29uc3QgYnRuU2FuID0gJCgnYWN0LXNhbml0aXplJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgYnRuU2FuLmRpc2FibGVkID0gc25hcC5zdXBwbGllcyA8IDEgfHwgc25hcC5zdGFmZkF2YWlsYWJsZSA8IDE7XG5cbiAgICBjb25zdCBidG5Ib3VzZSA9ICQoJ2FjdC1ob3VzaW5nJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgYnRuSG91c2UuZGlzYWJsZWQgPSBzbmFwLmZ1bmRzIDwgMjUgfHwgc25hcC5zdGFmZkF2YWlsYWJsZSA8IDE7XG5cbiAgICBjb25zdCBidG5UcmlhZ2UgPSAkKCdhY3QtdHJpYWdlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgYnRuVHJpYWdlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICF3YXJkLmhhc091dGJyZWFrKTtcbiAgICBidG5UcmlhZ2UuZGlzYWJsZWQgPSBzbmFwLnN1cHBsaWVzIDwgMiB8fCBzbmFwLmZ1bmRzIDwgMjA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckZ1bmRpbmcoc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgKCQoJ2Z1bmQtc3VwcGxpZXMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudCkuZGlzYWJsZWQgPSBzbmFwLmZ1bmRzIDwgMjU7XG5cbiAgICBjb25zdCBidG5QZW5ueSA9ICQoJ2Z1bmQtcGVubnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICBidG5QZW5ueS5kaXNhYmxlZCA9IHNuYXAucGVubnlDb29sZG93biA+IDA7XG4gICAgJCgnZnVuZC1wZW5ueS1jb3N0JykudGV4dENvbnRlbnQgPVxuICAgICAgc25hcC5wZW5ueUNvb2xkb3duID4gMCA/IGBSZWFkeSBpbiAke3NuYXAucGVubnlDb29sZG93bn1zYCA6ICcrJDM1IFx1MDBCNyArMyUgSGVhbHRoJztcblxuICAgIGNvbnN0IGJ0bkdhbGEgPSAkKCdmdW5kLWdhbGEnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICBidG5HYWxhLmRpc2FibGVkID0gc25hcC5nYWxhQ29vbGRvd24gPiAwIHx8IHNuYXAuaW5mbHVlbmNlIDwgMjtcbiAgICAkKCdmdW5kLWdhbGEtY29zdCcpLnRleHRDb250ZW50ID1cbiAgICAgIHNuYXAuZ2FsYUNvb2xkb3duID4gMCA/IGBSZWFkeSBpbiAke3NuYXAuZ2FsYUNvb2xkb3dufXNgIDogJzIgUGV0aXRpb25zIFx1MjE5MiArJDk1JztcblxuICAgIGNvbnN0IGJ0bkdyYW50ID0gJCgnZnVuZC1ncmFudCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIGJ0bkdyYW50LmRpc2FibGVkID0gc25hcC5ncmFudENvb2xkb3duID4gMCB8fCBzbmFwLmluZmx1ZW5jZSA8IDU7XG4gICAgJCgnZnVuZC1ncmFudC1jb3N0JykudGV4dENvbnRlbnQgPVxuICAgICAgc25hcC5ncmFudENvb2xkb3duID4gMFxuICAgICAgICA/IGBSZWFkeSBpbiAke3NuYXAuZ3JhbnRDb29sZG93bn1zYFxuICAgICAgICA6ICdSZXEgNSBQZXRpdGlvbnMgXHUyMTkyICskMTEwICYgKzIgU3VwJztcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ2l2aWNFdmVudChzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBtb2RhbCA9ICQoJ21vZGFsLWV2ZW50Jyk7XG4gICAgY29uc3QgZXYgPSBzbmFwLnBlbmRpbmdFdmVudDtcbiAgICBpZiAoIWV2IHx8IHNuYXAuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIG1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5sYXN0RXZlbnRJZCA9IG51bGw7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgbW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgaWYgKHRoaXMubGFzdEV2ZW50SWQgPT09IGV2LmlkKSByZXR1cm47XG4gICAgdGhpcy5sYXN0RXZlbnRJZCA9IGV2LmlkO1xuXG4gICAgJCgnZXZlbnQtdHlwZScpLnRleHRDb250ZW50ID0gZXYuZXllYnJvdztcbiAgICAkKCdldmVudC10aXRsZScpLnRleHRDb250ZW50ID0gZXYudGl0bGU7XG4gICAgJCgnZXZlbnQtZGVzYycpLnRleHRDb250ZW50ID0gZXYuZGVzY3JpcHRpb247XG5cbiAgICBjb25zdCBjaG9pY2VzQm94ID0gJCgnZXZlbnQtY2hvaWNlcycpO1xuICAgIGNob2ljZXNCb3guaW5uZXJIVE1MID0gJyc7XG5cbiAgICBldi5jaG9pY2VzLmZvckVhY2goKGNob2ljZSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSBgYWN0aW9uLWJ0biAke2lkeCA9PT0gMCA/ICdwcmltYXJ5JyA6ICcnfWA7XG4gICAgICBidG4uZGlzYWJsZWQgPSBzbmFwLmluZmx1ZW5jZSA8IGNob2ljZS5pbmZsdWVuY2VDb3N0IHx8IHNuYXAuZnVuZHMgPCBjaG9pY2UuZnVuZHNDb3N0O1xuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgPHNwYW4gY2xhc3M9XCJhY3QtbmFtZVwiPiR7Y2hvaWNlLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJhY3QtY29zdFwiPiR7Y2hvaWNlLmVmZmVjdEhpbnR9PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLnNpbS5yZXNvbHZlRXZlbnQoaWR4KTtcbiAgICAgIH0pO1xuICAgICAgY2hvaWNlc0JveC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH0pO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxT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QUFDbEMsZUFBTyxJQUFJLG1CQUFtQixNQUFNO0FBQUEsTUFDdEM7QUFBQSxNQUNBLHNCQUFzQixRQUFpQjtBQUNyQyxlQUFPLElBQUksc0JBQXNCLE1BQU07QUFBQSxNQUN6QztBQUFBLE1BQ0EsZUFBZSxRQUFpQjtBQUM5QixlQUFPLElBQUksZUFBZSxNQUFNO0FBQUEsTUFDbEM7QUFBQSxNQUNBLGdCQUFnQixRQUFpQjtBQUMvQixZQUFJLGdCQUFnQixNQUFNO0FBQUEsTUFDNUI7QUFBQSxNQUNBLGNBQWM7QUFDWixlQUFPLElBQUksWUFBWTtBQUFBLE1BQ3pCO0FBQUEsTUFDQSxXQUFXLE1BQWtDO0FBQzNDLGVBQU8sSUFBSSxXQUFXLElBQUk7QUFBQSxNQUM1QjtBQUFBLE1BQ0EsYUFBYSxhQUFxQjtBQUNoQyxlQUFPLElBQUksYUFBYSxXQUFXO0FBQUEsTUFDckM7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
