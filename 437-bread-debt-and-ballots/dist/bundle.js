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

  // ../tmp/pf-build-phaser-shim-o6XBRP/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-o6XBRP/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/soundController.ts
  var SoundController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.72,
        muteStorageKey: "bread_debt_ballots_muted",
        defaultSfxMinGapMs: 60
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/versailles_chamber.mp3",
        quill_scratch: "assets/audio/quill_scratch.wav",
        wax_seal: "assets/audio/wax_seal.wav",
        gavel_strike: "assets/audio/gavel_strike.wav",
        assembly_murmur: "assets/audio/assembly_murmur.wav",
        paper_click: "assets/audio/paper_click.wav",
        reform_chime: "assets/audio/reform_chime.wav",
        alarm_bell: "assets/audio/alarm_bell.wav"
      });
    }
    unlockAndStartBgm() {
      void this.audio.unlock().then(() => {
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
        }
      });
    }
    play(key, volume = 0.78) {
      if (this.audio.isMuted()) return;
      this.audio.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      const next = !this.audio.isMuted();
      this.audio.setMuted(next);
      return next;
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/scenes/VersaillesScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var VersaillesScene = class extends import_phaser.default.Scene {
    sim;
    hallBg;
    worldContainer;
    estateVisuals = {};
    crownZone;
    crownHalo;
    crownLabel;
    communeContainer;
    communeLabel;
    dustMotes = [];
    unrestOverlay;
    animTime = 0;
    onStateChangedBound;
    onTruceEnvoyBound;
    onVoteResolvedBound;
    onResizeBound;
    constructor() {
      super({ key: "VersaillesScene" });
    }
    init(data) {
      this.sim = data.sim;
      this.estateVisuals = {};
      this.dustMotes = [];
      this.animTime = 0;
    }
    preload() {
      if (!this.textures.exists("versailles_hall")) {
        this.load.image("versailles_hall", "assets/backgrounds/versailles_hall.png");
      }
      if (!this.textures.exists("estate_clergy")) {
        this.load.image("estate_clergy", "assets/sprites/estate_clergy.png");
      }
      if (!this.textures.exists("estate_nobility")) {
        this.load.image("estate_nobility", "assets/sprites/estate_nobility.png");
      }
      if (!this.textures.exists("estate_commons")) {
        this.load.image("estate_commons", "assets/sprites/estate_commons.png");
      }
      if (!this.textures.exists("envoy_delegate")) {
        this.load.image("envoy_delegate", "assets/sprites/envoy_delegate.png");
      }
      if (!this.textures.exists("wax_seal")) {
        this.load.image("wax_seal", "assets/sprites/wax_seal.png");
      }
      if (!this.textures.exists("cockade_emblem")) {
        this.load.image("cockade_emblem", "assets/sprites/cockade_emblem.png");
      }
    }
    create() {
      this.worldContainer = this.add.container(0, 0);
      this.hallBg = this.add.image(0, 0, "versailles_hall").setOrigin(0.5, 0.5);
      this.worldContainer.add(this.hallBg);
      this.unrestOverlay = this.add.rectangle(0, 0, 2048, 1024, 8133917, 0).setOrigin(0.5, 0.5);
      this.worldContainer.add(this.unrestOverlay);
      this.crownZone = this.add.container(0, -190);
      this.crownHalo = this.add.ellipse(0, 15, 290, 120, 13936719, 0.22);
      this.crownHalo.setStrokeStyle(3, 12092973, 0.75);
      const crownPlate = this.add.rectangle(0, 96, 260, 44, 16183004, 0.92);
      crownPlate.setStrokeStyle(2, 4929057, 0.9);
      this.crownLabel = this.add.text(0, 96, "ROYAL DAIS \xB7 THE CROWN", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#3a2414"
      }).setOrigin(0.5, 0.5);
      this.crownZone.add([this.crownHalo, crownPlate, this.crownLabel]);
      this.crownZone.setSize(280, 210);
      this.crownZone.setInteractive({ useHandCursor: true });
      this.crownZone.on("pointerdown", () => {
        this.sim.selectEstate("crown");
      });
      this.worldContainer.add(this.crownZone);
      this.createEstateVisual("clergy", "estate_clergy", -580, 145, 0.72, 9315364);
      this.createEstateVisual("nobility", "estate_nobility", 580, 145, 0.72, 1981023);
      this.createEstateVisual("commons", "estate_commons", 0, 225, 0.78, 2893088);
      this.communeContainer = this.add.container(-710, 365);
      const communeBg = this.add.rectangle(0, 0, 320, 92, 3872021, 0.92);
      communeBg.setStrokeStyle(3, 13936719, 0.95);
      const communeCockade = this.add.image(-122, 0, "cockade_emblem").setScale(0.24);
      this.communeLabel = this.add.text(18, 0, "REVOLUTIONARY COMMUNE\n0 Breakaway Deputies", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "17px",
        fontStyle: "bold",
        color: "#f8ebd2",
        align: "center"
      }).setOrigin(0.5, 0.5);
      this.communeContainer.add([communeBg, communeCockade, this.communeLabel]);
      this.communeContainer.setVisible(false);
      this.worldContainer.add(this.communeContainer);
      for (let i = 0; i < 24; i++) {
        const bx = import_phaser.default.Math.Between(-860, 860);
        const by = import_phaser.default.Math.Between(-380, 380);
        const radius = import_phaser.default.Math.FloatBetween(2.2, 4.8);
        const mote = this.add.circle(bx, by, radius, 15913348, import_phaser.default.Math.FloatBetween(0.18, 0.48));
        this.worldContainer.add(mote);
        this.dustMotes.push({
          obj: mote,
          speed: import_phaser.default.Math.FloatBetween(8, 18),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2),
          baseX: bx
        });
      }
      this.onStateChangedBound = (snap) => this.syncFromSnapshot(snap);
      this.onTruceEnvoyBound = () => this.playTruceEnvoyAnimation();
      this.onVoteResolvedBound = ({ tally }) => this.playVoteSealBurst(tally.passed);
      this.sim.on("stateChanged", this.onStateChangedBound);
      this.sim.on("truceEnvoyDispatched", this.onTruceEnvoyBound);
      this.sim.on("voteResolved", this.onVoteResolvedBound);
      this.onResizeBound = () => this.layoutWorld();
      this.scale.on("resize", this.onResizeBound);
      this.layoutWorld();
      this.syncFromSnapshot(this.sim.getSnapshot());
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.onResizeBound);
        this.sim.off("stateChanged", this.onStateChangedBound);
        this.sim.off("truceEnvoyDispatched", this.onTruceEnvoyBound);
        this.sim.off("voteResolved", this.onVoteResolvedBound);
      });
    }
    createEstateVisual(id, textureKey, x, y, scale, accentColor) {
      const container = this.add.container(x, y);
      const halo = this.add.ellipse(0, 128, 300, 82, accentColor, 0.24);
      halo.setStrokeStyle(3, accentColor, 0.8);
      const sprite = this.add.image(0, 0, textureKey).setScale(scale).setOrigin(0.5, 0.55);
      const plateBg = this.add.rectangle(0, 162, 310, 62, 16183004, 0.94);
      const plateBorder = this.add.rectangle(0, 162, 310, 62);
      plateBorder.setStrokeStyle(2.5, accentColor, 0.95);
      const labelText = this.add.text(0, 148, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#2b1c10"
      }).setOrigin(0.5, 0.5);
      const subText = this.add.text(0, 174, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "16px",
        color: "#4e3a28"
      }).setOrigin(0.5, 0.5);
      container.add([halo, sprite, plateBg, plateBorder, labelText, subText]);
      container.setSize(320, 360);
      container.setInteractive({ useHandCursor: true });
      container.on("pointerdown", () => {
        this.sim.selectEstate(id);
      });
      this.worldContainer.add(container);
      this.estateVisuals[id] = {
        id,
        container,
        sprite,
        halo,
        plateBg,
        plateBorder,
        labelText,
        subText,
        baseX: x,
        baseY: y
      };
    }
    layoutWorld() {
      const w = this.scale.width;
      const h = this.scale.height;
      if (w <= 0 || h <= 0) return;
      const snap = this.sim.getSnapshot();
      const isPlaying = snap.screen === "playing";
      const dockWidth = isPlaying ? Math.min(390, Math.max(290, w * 0.34)) : 0;
      const topBarHeight = isPlaying ? h < 460 ? 54 : 68 : 0;
      const availW = Math.max(320, w - dockWidth);
      const availH = Math.max(240, h - topBarHeight);
      const coverScale = Math.max(availW / 2048, availH / 1024);
      const fitScale = Math.min(availW / 1680, availH / 940);
      this.worldContainer.setScale(coverScale);
      this.worldContainer.setPosition(availW * 0.5, topBarHeight + availH * 0.5);
      const spreadRatio = isPlaying ? Math.min(1, fitScale / coverScale) : 1;
      const wingX = 560 * spreadRatio;
      if (this.estateVisuals.clergy) {
        this.estateVisuals.clergy.baseX = -wingX;
        this.estateVisuals.clergy.container.x = -wingX;
      }
      if (this.estateVisuals.nobility) {
        this.estateVisuals.nobility.baseX = wingX;
        this.estateVisuals.nobility.container.x = wingX;
      }
      if (this.communeContainer) {
        this.communeContainer.x = -wingX * 0.96;
      }
    }
    syncFromSnapshot(snap) {
      this.layoutWorld();
      const unrestIntensity = Math.max(0, (snap.unrest - 45) / 55);
      this.unrestOverlay.setFillStyle(8133917, unrestIntensity * 0.22);
      const crownSelected = snap.selectedEstate === "crown";
      this.crownHalo.setFillStyle(13936719, crownSelected ? 0.45 : 0.18);
      this.crownHalo.setStrokeStyle(crownSelected ? 5 : 2.5, 13211179, crownSelected ? 1 : 0.65);
      ["clergy", "nobility", "commons"].forEach((id) => {
        const vis = this.estateVisuals[id];
        const st = snap.estates[id];
        if (!vis || !st) return;
        const selected = snap.selectedEstate === id;
        vis.halo.setAlpha(selected ? 0.48 : 0.2);
        vis.plateBg.setFillStyle(selected ? 16775399 : 16183004, selected ? 0.98 : 0.9);
        vis.plateBorder.lineWidth = selected ? 4 : 2.5;
        const roman = id === "clergy" ? "I." : id === "nobility" ? "II." : "III.";
        const activeSeats = st.deputies - st.communeDeputies;
        vis.labelText.setText(`${roman} ${st.title.toUpperCase()} \xB7 ${activeSeats}`);
        const ruleNote = snap.votingRule === "order" ? "1 Order Vote" : `${activeSeats} Head Votes`;
        vis.subText.setText(`Reform ${st.reformSupport}% \xB7 ${ruleNote}`);
        if (id === "commons") {
          const shiftX = st.communeDeputies > 0 ? -Math.min(110, st.communeDeputies * 0.32) : 0;
          this.tweens.add({
            targets: vis.container,
            x: vis.baseX + shiftX,
            duration: 420,
            ease: "Sine.easeOut"
          });
        }
      });
      const showCommune = snap.communeActive || snap.tennisCourtOath;
      this.communeContainer.setVisible(showCommune);
      if (showCommune) {
        const title = snap.tennisCourtOath ? "TENNIS COURT OATH" : "REVOLUTIONARY COMMUNE";
        this.communeLabel.setText(
          `${title}
${snap.estates.commons.communeDeputies} Breakaway Deputies`
        );
      }
    }
    playTruceEnvoyAnimation() {
      const envoy = this.add.image(0, 210, "envoy_delegate").setScale(0.55).setOrigin(0.5, 0.7);
      this.worldContainer.add(envoy);
      this.tweens.add({
        targets: envoy,
        x: 110,
        y: -115,
        scale: 0.48,
        duration: 700,
        ease: "Sine.easeInOut",
        yoyo: true,
        hold: 260,
        onComplete: () => {
          envoy.destroy();
        }
      });
    }
    playVoteSealBurst(passed) {
      const key = passed ? "cockade_emblem" : "wax_seal";
      const stamp = this.add.image(0, 15, key).setScale(1.25).setAlpha(0);
      this.worldContainer.add(stamp);
      this.tweens.add({
        targets: stamp,
        scale: 0.68,
        alpha: 0.95,
        duration: 240,
        ease: "Back.easeOut",
        onComplete: () => {
          this.tweens.add({
            targets: stamp,
            alpha: 0,
            scale: 0.78,
            delay: 420,
            duration: 360,
            onComplete: () => stamp.destroy()
          });
        }
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      this.animTime += dt;
      this.sim.step(dt);
      ["clergy", "nobility", "commons"].forEach((id, idx) => {
        const vis = this.estateVisuals[id];
        if (!vis) return;
        vis.sprite.y = Math.sin(this.animTime * 1.4 + idx * 1.9) * 3.5;
      });
      for (const m of this.dustMotes) {
        m.obj.y -= m.speed * dt;
        m.obj.x = m.baseX + Math.sin(this.animTime * 0.9 + m.phase) * 18;
        if (m.obj.y < -420) {
          m.obj.y = 420;
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/gameData.ts
  var SESSIONS = [
    {
      session: 1,
      monthLabel: "May 1789",
      dateLabel: "5 May 1789 \xB7 Opening Convocation",
      historicalBrief: "Royal debt nears default after costly wars. Clergy & Nobility insist on Voting by Order (2-to-1) over the Third Estate."
    },
    {
      session: 2,
      monthLabel: "Late May 1789",
      dateLabel: "20 May 1789 \xB7 Credential Impasse",
      historicalBrief: "Grain shortages drive Paris bread prices upward. Commons deputies demand joint verification of credentials."
    },
    {
      session: 3,
      monthLabel: "Early June 1789",
      dateLabel: "5 June 1789 \xB7 Paris Bread Queues",
      historicalBrief: "Workers spend 80% of wages on a single loaf. Creditors press Versailles while pamphleteers call for universal taxation."
    },
    {
      session: 4,
      monthLabel: "Mid June 1789",
      dateLabel: "17 June 1789 \xB7 National Assembly Motion",
      historicalBrief: "Frustrated Third Estate deputies threaten to declare a sovereign National Assembly unless voting reform passes."
    },
    {
      session: 5,
      monthLabel: "Late June 1789",
      dateLabel: "27 June 1789 \xB7 Royal Troops Gather",
      historicalBrief: "Mercenary regiments camp outside Paris. Moderate delegates urge a constitutional truce before open revolt erupts."
    },
    {
      session: 6,
      monthLabel: "July 1789",
      dateLabel: "14 July 1789 \xB7 The Final Reckoning",
      historicalBrief: "All eyes turn to Versailles and the Bastille. Secure a lasting constitutional and fiscal settlement before dusk."
    }
  ];
  function createInitialEstates() {
    return {
      clergy: {
        id: "clergy",
        name: "First Estate",
        title: "The Clergy",
        deputies: 300,
        populationShare: "0.5% of France \xB7 10% of land",
        reformSupport: 42,
        crownLoyalty: 66,
        frustration: 22,
        communeDeputies: 0
      },
      nobility: {
        id: "nobility",
        name: "Second Estate",
        title: "The Nobility",
        deputies: 300,
        populationShare: "1.5% of France \xB7 25% of land",
        reformSupport: 24,
        crownLoyalty: 74,
        frustration: 18,
        communeDeputies: 0
      },
      commons: {
        id: "commons",
        name: "Third Estate",
        title: "The Commons",
        deputies: 600,
        populationShare: "98% of France \xB7 Bears tax burden",
        reformSupport: 88,
        crownLoyalty: 44,
        frustration: 36,
        communeDeputies: 0
      }
    };
  }
  var ACTIONS = [
    {
      id: "debt_service",
      name: "Service Royal Debt",
      shortLabel: "Service Debt",
      description: "Pay foreign creditors and royal bondholders to stave off Crown bankruptcy.",
      effectsSummary: "+14 Treasury \xB7 +2 sous Bread \xB7 +6% Unrest",
      treasuryDelta: 14,
      breadDelta: 2,
      unrestDelta: 6
    },
    {
      id: "bread_subsidy",
      name: "Urban Bread Subsidies",
      shortLabel: "Bread Subsidy",
      description: "Release royal grain reserves and subsidize Parisian bakeries to ease hunger.",
      effectsSummary: "-12 Treasury \xB7 -3 sous Bread \xB7 -12% Unrest",
      treasuryDelta: -12,
      breadDelta: -3,
      unrestDelta: -12
    },
    {
      id: "moderate_truce",
      name: "Send Moderate Delegates",
      shortLabel: "Moderate Truce",
      description: "Dispatch constitutional moderates to negotiate a peaceful compromise with the Crown and recall breakaway deputies.",
      effectsSummary: "-10% Unrest \xB7 +14 Reform Support \xB7 Recalls Commune",
      treasuryDelta: -3,
      breadDelta: 0,
      unrestDelta: -10
    },
    {
      id: "lobby_reform",
      name: "Lobby Parish Clergy & Liberals",
      shortLabel: "Lobby Deputies",
      description: "Persuade lower parish priests and liberal nobles to break ranks and back fair representation.",
      effectsSummary: "-4 Treasury \xB7 +18 Clergy & +14 Nobility Reform",
      treasuryDelta: -4,
      breadDelta: 0,
      unrestDelta: -3
    }
  ];
  var PROPOSALS = [
    {
      id: "vote_by_head",
      name: "Enact Voting by Head",
      shortLabel: "Vote by Head",
      category: "Constitutional",
      description: "Replace the 2-to-1 Order ballot with individual deputy votes (1,200 seats), empowering the Third Estate.",
      isMajorReform: true,
      baseSupport: { clergy: -10, nobility: -32, commons: 55 },
      passSummary: "Switches all future ballots to By Head \xB7 -14% Unrest \xB7 Recalls Commune",
      failSummary: "2-to-1 Order deadlock angers Commons \xB7 +14% Unrest \xB7 Deputies walk out"
    },
    {
      id: "universal_land_tax",
      name: "Universal Land Tax",
      shortLabel: "Universal Tax",
      category: "Fiscal",
      description: "Abolish noble & clerical tax exemptions to levy a fair land tax across all Three Estates.",
      isMajorReform: true,
      baseSupport: { clergy: -14, nobility: -38, commons: 50 },
      passSummary: "+28 Treasury \xB7 -10% Unrest \xB7 -2 sous Bread \xB7 Ends fiscal crisis",
      failSummary: "Tax reform rejected \xB7 -8 Treasury \xB7 +15% Unrest \xB7 Commune grows"
    },
    {
      id: "bread_price_cap",
      name: "Emergency Grain Decree",
      shortLabel: "Grain Decree",
      category: "Subsistence",
      description: "Fix maximum loaf prices in Paris and open provincial granaries under assembly oversight.",
      isMajorReform: false,
      baseSupport: { clergy: 14, nobility: -12, commons: 42 },
      passSummary: "-4 sous Bread \xB7 -14% Unrest \xB7 -9 Treasury",
      failSummary: "Bread riots flare in Faubourg Saint-Antoine \xB7 +2 sous Bread \xB7 +12% Unrest"
    },
    {
      id: "crown_lockout",
      name: "Royal Moratorium & Lockout",
      shortLabel: "Crown Lockout",
      category: "Reactionary",
      description: "Suspend debt payments by royal decree and lock Third Estate deputies out of the hall.",
      isMajorReform: false,
      baseSupport: { clergy: 16, nobility: 34, commons: -60 },
      passSummary: "+18 Treasury \xB7 Triggers Tennis Court Oath & Revolutionary Commune \xB7 +24% Unrest",
      failSummary: "Crown backs down \xB7 -6 Treasury \xB7 +10% Commons Reform Support"
    }
  ];

  // src/sim/simulation.ts
  var MAX_SESSIONS = SESSIONS.length;
  var MAX_ACTIONS_PER_SESSION = 2;
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, Math.round(v)));
  }
  var EstatesSimulation = class extends eventemitter3_default {
    screen = "title";
    session = 1;
    votingRule = "order";
    treasury = 46;
    breadPrice = 13;
    breadHistory = [9, 11, 13];
    unrest = 28;
    actionsLeft = MAX_ACTIONS_PER_SESSION;
    passedProposals = /* @__PURE__ */ new Set();
    tennisCourtOath = false;
    communeActive = false;
    truceMomentum = 20;
    selectedEstate = "commons";
    estates = createInitialEstates();
    chronicle = [];
    ending = "none";
    endingTitle = "";
    endingSummary = "";
    elapsedSimSeconds = 0;
    paused = false;
    constructor() {
      super();
      this.resetData("title");
    }
    resetData(targetScreen) {
      this.screen = targetScreen;
      this.session = 1;
      this.votingRule = "order";
      this.treasury = 46;
      this.breadPrice = 13;
      this.breadHistory = [9, 11, 13];
      this.unrest = 28;
      this.actionsLeft = MAX_ACTIONS_PER_SESSION;
      this.passedProposals = /* @__PURE__ */ new Set();
      this.tennisCourtOath = false;
      this.communeActive = false;
      this.truceMomentum = 20;
      this.selectedEstate = "commons";
      this.estates = createInitialEstates();
      this.ending = "none";
      this.endingTitle = "";
      this.endingSummary = "";
      this.elapsedSimSeconds = 0;
      this.chronicle = [
        {
          session: 1,
          monthLabel: "May 1789",
          headline: "Estates-General Convenes at Versailles",
          detail: "1,200 deputies assemble in the Salle des Menus-Plaisirs. Under Voting by Order, the First and Second Estates outvote the Third Estate 2-to-1.",
          tone: "neutral"
        }
      ];
    }
    startNewGame() {
      this.resetData("playing");
      this.emit("stateChanged", this.getSnapshot());
    }
    setPaused(p) {
      this.paused = p;
    }
    isPaused() {
      return this.paused;
    }
    step(seconds) {
      if (this.paused || !Number.isFinite(seconds) || seconds <= 0) return;
      this.elapsedSimSeconds += seconds;
    }
    selectEstate(target) {
      this.selectedEstate = target;
      this.emit("stateChanged", this.getSnapshot());
    }
    previewVote(proposalId) {
      const proposal = PROPOSALS.find((p) => p.id === proposalId);
      const estateVotes = {};
      let ordersFor = 0;
      let ordersAgainst = 0;
      let headsFor = 0;
      let headsAgainst = 0;
      ["clergy", "nobility", "commons"].forEach((id) => {
        const st = this.estates[id];
        const activeDeputies = Math.max(40, st.deputies - st.communeDeputies);
        const sign = proposal.id === "crown_lockout" ? -1 : 1;
        const supportScore = proposal.baseSupport[id] + sign * (st.reformSupport - 40) * 1.15;
        const ratio = clamp(50 + supportScore, 5, 96) / 100;
        const forDeputies = Math.round(activeDeputies * ratio);
        const againstDeputies = activeDeputies - forDeputies;
        const estateAye = forDeputies > againstDeputies;
        estateVotes[id] = { forDeputies, againstDeputies, estateAye };
        if (estateAye) ordersFor += 1;
        else ordersAgainst += 1;
        headsFor += forDeputies;
        headsAgainst += againstDeputies;
      });
      const passed = this.votingRule === "order" ? ordersFor > ordersAgainst : headsFor > headsAgainst;
      return {
        rule: this.votingRule,
        estateVotes,
        ordersFor,
        ordersAgainst,
        headsFor,
        headsAgainst,
        passed
      };
    }
    performAction(actionId) {
      if (this.screen !== "playing" || this.actionsLeft <= 0) return false;
      const def = ACTIONS.find((a) => a.id === actionId);
      if (!def) return false;
      this.actionsLeft -= 1;
      this.treasury = clamp(this.treasury + def.treasuryDelta, 0, 100);
      this.breadPrice = clamp(this.breadPrice + def.breadDelta, 6, 26);
      this.unrest = clamp(this.unrest + def.unrestDelta, 0, 100);
      const sessionInfo = SESSIONS[this.session - 1];
      if (actionId === "debt_service") {
        this.estates.nobility.crownLoyalty = clamp(this.estates.nobility.crownLoyalty + 8, 0, 100);
        this.estates.commons.frustration = clamp(this.estates.commons.frustration + 8, 0, 100);
        this.pushChronicle(
          "Royal Creditors Paid",
          "Treasury solvency steadies, but urban taxes tighten and Paris bakeries raise loaf prices.",
          "neutral"
        );
      } else if (actionId === "bread_subsidy") {
        this.estates.commons.frustration = clamp(this.estates.commons.frustration - 12, 0, 100);
        this.estates.commons.crownLoyalty = clamp(this.estates.commons.crownLoyalty + 8, 0, 100);
        this.pushChronicle(
          "Grain Convoys Enter Paris",
          "Subsidized flour lowers loaf prices and calms hungry queues across the faubourgs.",
          "truce"
        );
      } else if (actionId === "moderate_truce") {
        this.truceMomentum = clamp(this.truceMomentum + 22, 0, 100);
        this.estates.clergy.reformSupport = clamp(this.estates.clergy.reformSupport + 12, 0, 100);
        this.estates.nobility.reformSupport = clamp(this.estates.nobility.reformSupport + 10, 0, 100);
        this.estates.commons.frustration = clamp(this.estates.commons.frustration - 14, 0, 100);
        if (this.estates.commons.communeDeputies > 0) {
          this.estates.commons.communeDeputies = Math.max(
            0,
            this.estates.commons.communeDeputies - 140
          );
          if (this.estates.commons.communeDeputies === 0) {
            this.communeActive = false;
          }
        }
        this.pushChronicle(
          "Moderate Delegates Broker Truce",
          "Constitutional envoys shuttle between the Third Estate and the Royal Dais, cooling tensions and drawing deputies back to the hall.",
          "truce"
        );
        this.emit("truceEnvoyDispatched", this.getSnapshot());
      } else if (actionId === "lobby_reform") {
        this.estates.clergy.reformSupport = clamp(this.estates.clergy.reformSupport + 18, 0, 100);
        this.estates.nobility.reformSupport = clamp(this.estates.nobility.reformSupport + 14, 0, 100);
        this.estates.commons.frustration = clamp(this.estates.commons.frustration - 4, 0, 100);
        this.pushChronicle(
          "Parish Priests & Liberal Nobles Swayed",
          `Reformist speeches in ${sessionInfo.monthLabel} win over wavering First and Second Estate deputies.`,
          "reform"
        );
      }
      this.checkImmediateEndings();
      const snap = this.getSnapshot();
      this.emit("actionPerformed", { actionId, snapshot: snap });
      this.emit("stateChanged", snap);
      return true;
    }
    callVote(proposalId) {
      if (this.screen !== "playing") return null;
      const proposal = PROPOSALS.find((p) => p.id === proposalId);
      if (!proposal) return null;
      const tally = this.previewVote(proposalId);
      let flashEvent = null;
      let communeTriggeredNow = false;
      if (proposalId === "vote_by_head") {
        if (tally.passed) {
          this.votingRule = "head";
          this.passedProposals.add("vote_by_head");
          this.unrest = clamp(this.unrest - 14, 0, 100);
          this.truceMomentum = clamp(this.truceMomentum + 25, 0, 100);
          this.estates.commons.frustration = clamp(this.estates.commons.frustration - 26, 0, 100);
          this.estates.commons.communeDeputies = 0;
          this.communeActive = false;
          this.pushChronicle(
            "Decree Passed: Voting by Head!",
            "The Estates unite into one deliberative chamber of 1,200 voices. The 2-to-1 privilege block is broken.",
            "reform"
          );
          flashEvent = {
            title: "DECREE OF JOINT REPRESENTATION",
            subtitle: "VOTING BY HEAD ENACTED \xB7 1,200 DEPUTIES UNITED",
            detail: "The Third Estate, representing 98% of France, now casts individual ballots alongside reformist Clergy and Nobility."
          };
        } else {
          this.unrest = clamp(this.unrest + 14, 0, 100);
          this.estates.commons.frustration = clamp(this.estates.commons.frustration + 22, 0, 100);
          communeTriggeredNow = this.escalateCommune(
            150,
            "Order Deadlock Sparks Walkout",
            "Outvoted 2-to-1 by Clergy and Nobility, angry Third Estate deputies storm out to form a Revolutionary Commune."
          );
        }
      } else if (proposalId === "universal_land_tax") {
        if (tally.passed) {
          this.passedProposals.add("universal_land_tax");
          this.treasury = clamp(this.treasury + 28, 0, 100);
          this.unrest = clamp(this.unrest - 10, 0, 100);
          this.breadPrice = clamp(this.breadPrice - 2, 6, 26);
          this.truceMomentum = clamp(this.truceMomentum + 20, 0, 100);
          this.estates.nobility.crownLoyalty = clamp(this.estates.nobility.crownLoyalty - 8, 0, 100);
          this.estates.commons.frustration = clamp(this.estates.commons.frustration - 18, 0, 100);
          this.pushChronicle(
            "Decree Passed: Universal Land Tax!",
            "Feudal tax exemptions fall. All Three Estates contribute equitably, rescuing the Royal Treasury from default.",
            "reform"
          );
          flashEvent = {
            title: "CHARTER OF FISCAL EQUALITY",
            subtitle: "UNIVERSAL LAND TAX RATIFIED BY THE ASSEMBLY",
            detail: "Privileged estates yield their ancient tax exemptions, replenishing the Royal Treasury and stabilizing grain markets."
          };
        } else {
          this.treasury = clamp(this.treasury - 8, 0, 100);
          this.unrest = clamp(this.unrest + 15, 0, 100);
          this.estates.commons.frustration = clamp(this.estates.commons.frustration + 20, 0, 100);
          communeTriggeredNow = this.escalateCommune(
            140,
            "Tax Reform Defeated by Privilege",
            "Refusal to tax noble and clerical estates deepens royal insolvency and drives Commons deputies into the Revolutionary Commune."
          );
        }
      } else if (proposalId === "bread_price_cap") {
        if (tally.passed) {
          this.passedProposals.add("bread_price_cap");
          this.breadPrice = clamp(this.breadPrice - 4, 6, 26);
          this.unrest = clamp(this.unrest - 14, 0, 100);
          this.treasury = clamp(this.treasury - 9, 0, 100);
          this.estates.commons.frustration = clamp(this.estates.commons.frustration - 12, 0, 100);
          this.pushChronicle(
            "Emergency Grain Decree Enacted",
            "Fixed loaf ceilings and provincial grain convoys bring immediate relief to Parisian families.",
            "truce"
          );
        } else {
          this.breadPrice = clamp(this.breadPrice + 2, 6, 26);
          this.unrest = clamp(this.unrest + 12, 0, 100);
          this.estates.commons.frustration = clamp(this.estates.commons.frustration + 14, 0, 100);
          this.pushChronicle(
            "Grain Decree Blocked",
            "Loaf prices surge past worker wages; angry crowds gather along the Rue Saint-Antoine.",
            "crisis"
          );
        }
      } else if (proposalId === "crown_lockout") {
        if (tally.passed) {
          this.treasury = clamp(this.treasury + 18, 0, 100);
          this.unrest = clamp(this.unrest + 24, 0, 100);
          this.truceMomentum = clamp(this.truceMomentum - 25, 0, 100);
          this.estates.commons.frustration = clamp(this.estates.commons.frustration + 34, 0, 100);
          this.tennisCourtOath = true;
          communeTriggeredNow = this.escalateCommune(
            260,
            "The Tennis Court Oath!",
            "Locked out of the hall by royal guards, Third Estate deputies break into the Jeu de Paume and swear never to separate until France has a constitution!"
          );
          flashEvent = {
            title: "THE TENNIS COURT OATH",
            subtitle: "LOCKED OUT DEPUTIES FORM A REVOLUTIONARY COMMUNE",
            detail: "Refused entry to the Salle des Menus-Plaisirs, deputies vow to draft a constitution as Paris arms itself.",
            isCrisis: true
          };
        } else {
          this.treasury = clamp(this.treasury - 6, 0, 100);
          this.estates.commons.reformSupport = clamp(this.estates.commons.reformSupport + 10, 0, 100);
          this.pushChronicle(
            "Lockout Order Rescinded",
            "Royal guards stand down as deputies refuse to disperse, keeping the chamber open.",
            "neutral"
          );
        }
      }
      this.applySessionDrift();
      const ended = this.checkImmediateEndings();
      if (!ended) {
        if (this.session >= MAX_SESSIONS) {
          this.resolveFinalSessionOutcome();
        } else {
          this.session += 1;
          this.actionsLeft = MAX_ACTIONS_PER_SESSION;
        }
      }
      const snap = this.getSnapshot();
      this.emit("voteResolved", { proposalId, tally, snapshot: snap });
      if (communeTriggeredNow) {
        this.emit("communeEscalated", snap);
      }
      if (flashEvent) {
        this.emit("reformFlash", flashEvent);
      }
      this.emit("stateChanged", snap);
      return tally;
    }
    escalateCommune(addDeputies, headline, detail) {
      const prev = this.estates.commons.communeDeputies;
      this.estates.commons.communeDeputies = clamp(prev + addDeputies, 0, 420);
      if (this.estates.commons.communeDeputies >= 120) {
        this.communeActive = true;
      }
      if (this.estates.commons.communeDeputies >= 220 && !this.tennisCourtOath) {
        this.tennisCourtOath = true;
      }
      this.pushChronicle(headline, detail, "crisis");
      return this.estates.commons.communeDeputies > prev;
    }
    applySessionDrift() {
      const debtDrain = this.passedProposals.has("universal_land_tax") ? 2 : 7;
      this.treasury = clamp(this.treasury - debtDrain, 0, 100);
      const breadDrift = this.passedProposals.has("bread_price_cap") ? 0 : 1;
      this.breadPrice = clamp(this.breadPrice + breadDrift, 6, 26);
      this.breadHistory.push(this.breadPrice);
      let unrestDrift = 0;
      if (this.breadPrice >= 15) unrestDrift += 8;
      else if (this.breadPrice >= 12) unrestDrift += 3;
      else if (this.breadPrice <= 9) unrestDrift -= 4;
      if (this.communeActive) {
        unrestDrift += 7;
      }
      if (this.estates.commons.frustration >= 70 && !this.communeActive) {
        this.escalateCommune(
          130,
          "Deputies Walk Out to Form Commune",
          "Exhausted by delay and hunger in Paris, Third Estate delegates establish a rival Revolutionary Commune."
        );
      }
      this.unrest = clamp(this.unrest + unrestDrift, 0, 100);
    }
    checkImmediateEndings() {
      if (this.screen !== "playing") return true;
      if (this.unrest >= 100) {
        this.finishGame(
          "bastille",
          "THE BASTILLE UPRISING",
          "On the streets of Paris, starvation and constitutional deadlock ignite open revolution. Crowds storm the Bastille fortress, sweeping away the Estates-General and the Old Regime."
        );
        return true;
      }
      if (this.treasury <= 0) {
        this.finishGame(
          "bankruptcy",
          "ROYAL BANKRUPTCY",
          "The Royal Treasury defaults on its sovereign bonds. Credit collapses across France, bread convoys halt, and Versailles loses all authority to govern."
        );
        return true;
      }
      if (this.passedProposals.has("vote_by_head") && this.passedProposals.has("universal_land_tax") && this.unrest <= 45 && this.treasury >= 40 && this.session >= 4) {
        this.finishGame(
          "compromise",
          "CONSTITUTIONAL COMPROMISE ACHIEVED",
          "By enacting Voting by Head and the Universal Land Tax while feeding Paris and brokering a moderate truce, you forged a peaceful Constitutional Charter at Versailles without bloodshed."
        );
        return true;
      }
      return false;
    }
    resolveFinalSessionOutcome() {
      const reformsCount = (this.passedProposals.has("vote_by_head") ? 1 : 0) + (this.passedProposals.has("universal_land_tax") ? 1 : 0);
      if (reformsCount >= 1 && this.unrest < 82 && this.treasury >= 15) {
        this.finishGame(
          "compromise",
          "CONSTITUTIONAL COMPROMISE ACHIEVED",
          reformsCount === 2 ? "All Three Estates sign the Grand Charter of Versailles. Equitable taxation restores the Treasury, bread flows to Paris, and France enters a constitutional era in peace." : "Through steady diplomacy and moderate envoys, Versailles averts immediate civil war and adopts a transitional constitutional compromise."
        );
      } else if (this.unrest >= 82 || this.communeActive) {
        this.finishGame(
          "bastille",
          "THE BASTILLE UPRISING",
          "Without decisive representation or bread relief by July 14, the Revolutionary Commune rallies Paris. The Bastille falls and the revolution overtakes Versailles."
        );
      } else {
        this.finishGame(
          "bankruptcy",
          "FISCAL COLLAPSE OF THE CROWN",
          "Stalemate at Versailles leaves the royal debt unserviced and privilege intact. By mid-July, the Treasury is exhausted and the Estates dissolve in crisis."
        );
      }
    }
    finishGame(ending, title, summary) {
      this.screen = "gameover";
      this.ending = ending;
      this.endingTitle = title;
      this.endingSummary = summary;
      this.pushChronicle(title, summary, ending === "compromise" ? "reform" : "crisis");
      this.emit("gameOver", this.getSnapshot());
    }
    pushChronicle(headline, detail, tone) {
      const s = SESSIONS[Math.min(this.session - 1, SESSIONS.length - 1)];
      this.chronicle.unshift({
        session: this.session,
        monthLabel: s.monthLabel,
        headline,
        detail,
        tone
      });
      if (this.chronicle.length > 14) {
        this.chronicle.length = 14;
      }
    }
    computeScore() {
      const reformBonus = this.passedProposals.size * 250;
      const solvencyBonus = this.treasury * 5;
      const peaceBonus = (100 - this.unrest) * 6;
      const breadBonus = Math.max(0, 20 - this.breadPrice) * 20;
      const victoryBonus = this.ending === "compromise" ? 500 : 0;
      return Math.max(0, Math.round(reformBonus + solvencyBonus + peaceBonus + breadBonus + victoryBonus));
    }
    getSnapshot() {
      const sessionInfo = SESSIONS[Math.min(this.session - 1, SESSIONS.length - 1)];
      return {
        screen: this.screen,
        session: this.session,
        maxSessions: MAX_SESSIONS,
        monthLabel: sessionInfo.monthLabel,
        dateLabel: sessionInfo.dateLabel,
        historicalBrief: sessionInfo.historicalBrief,
        votingRule: this.votingRule,
        treasury: this.treasury,
        breadPrice: this.breadPrice,
        breadHistory: [...this.breadHistory],
        unrest: this.unrest,
        actionsLeft: this.actionsLeft,
        maxActions: MAX_ACTIONS_PER_SESSION,
        passedProposals: Array.from(this.passedProposals),
        tennisCourtOath: this.tennisCourtOath,
        communeActive: this.communeActive,
        truceMomentum: this.truceMomentum,
        selectedEstate: this.selectedEstate,
        estates: {
          clergy: { ...this.estates.clergy },
          nobility: { ...this.estates.nobility },
          commons: { ...this.estates.commons }
        },
        chronicle: this.chronicle.map((c) => ({ ...c })),
        ending: this.ending,
        endingTitle: this.endingTitle,
        endingSummary: this.endingSummary,
        score: this.computeScore(),
        lives: this.ending === "none" || this.ending === "compromise" ? 1 : 0,
        elapsedSimSeconds: this.elapsedSimSeconds
      };
    }
  };

  // src/ui/hudController.ts
  var HudController = class {
    sim;
    sound;
    selectedProposalId = "vote_by_head";
    flashTimer = null;
    // DOM elements
    titleOverlay;
    hudRoot;
    gameoverOverlay;
    flashOverlay;
    flashTitle;
    flashSubtitle;
    flashDetail;
    // Top bar elements
    sessionLabel;
    ruleBadge;
    treasuryValue;
    treasuryFill;
    breadValue;
    breadSparkline;
    unrestValue;
    unrestFill;
    actionsPips;
    muteBtn;
    titleMuteBtn;
    // Right dock elements
    briefText;
    inspectorBox;
    actionsList;
    proposalsList;
    votePreviewBox;
    callVoteBtn;
    chronicleList;
    // Gameover elements
    endingBadge;
    endingTitle;
    endingSummary;
    endingStats;
    endingChart;
    constructor(sim, sound) {
      this.sim = sim;
      this.sound = sound;
      this.titleOverlay = document.getElementById("title-overlay");
      this.hudRoot = document.getElementById("hud-root");
      this.gameoverOverlay = document.getElementById("gameover-overlay");
      this.flashOverlay = document.getElementById("engraving-flash");
      this.flashTitle = document.getElementById("flash-title");
      this.flashSubtitle = document.getElementById("flash-subtitle");
      this.flashDetail = document.getElementById("flash-detail");
      this.sessionLabel = document.getElementById("hud-session");
      this.ruleBadge = document.getElementById("hud-rule-badge");
      this.treasuryValue = document.getElementById("hud-treasury-val");
      this.treasuryFill = document.getElementById("hud-treasury-fill");
      this.breadValue = document.getElementById("hud-bread-val");
      this.breadSparkline = document.getElementById("hud-bread-chart");
      this.unrestValue = document.getElementById("hud-unrest-val");
      this.unrestFill = document.getElementById("hud-unrest-fill");
      this.actionsPips = document.getElementById("hud-actions-pips");
      this.muteBtn = document.getElementById("hud-mute-btn");
      this.titleMuteBtn = document.getElementById("title-mute-btn");
      this.briefText = document.getElementById("dock-brief");
      this.inspectorBox = document.getElementById("dock-inspector");
      this.actionsList = document.getElementById("dock-actions");
      this.proposalsList = document.getElementById("dock-proposals");
      this.votePreviewBox = document.getElementById("dock-vote-preview");
      this.callVoteBtn = document.getElementById("btn-call-vote");
      this.chronicleList = document.getElementById("dock-chronicle");
      this.endingBadge = document.getElementById("ending-badge");
      this.endingTitle = document.getElementById("ending-title");
      this.endingSummary = document.getElementById("ending-summary");
      this.endingStats = document.getElementById("ending-stats");
      this.endingChart = document.getElementById("ending-chart");
      this.bindStaticControls();
      this.bindSimEvents();
      this.render(this.sim.getSnapshot());
    }
    bindStaticControls() {
      const startBtn = document.getElementById("btn-start-game");
      const restartBtn = document.getElementById("btn-restart-game");
      startBtn.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.play("gavel_strike", 0.85);
        this.sim.startNewGame();
      });
      restartBtn.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.play("gavel_strike", 0.85);
        this.hideFlash();
        this.sim.startNewGame();
      });
      const toggleMute = () => {
        this.sound.unlockAndStartBgm();
        const muted = this.sound.toggleMute();
        this.updateMuteLabels(muted);
      };
      this.muteBtn.addEventListener("click", toggleMute);
      this.titleMuteBtn.addEventListener("click", toggleMute);
      this.updateMuteLabels(this.sound.isMuted());
      this.callVoteBtn.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.play("gavel_strike", 0.85);
        this.sound.play("assembly_murmur", 0.55);
        this.sim.callVote(this.selectedProposalId);
      });
      this.flashOverlay.addEventListener("click", () => {
        this.hideFlash();
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", (snap) => this.render(snap));
      this.sim.on("actionPerformed", ({ actionId }) => {
        if (actionId === "moderate_truce") {
          this.sound.play("quill_scratch", 0.82);
        } else {
          this.sound.play("wax_seal", 0.72);
        }
      });
      this.sim.on("voteResolved", ({ tally }) => {
        this.sound.play(tally.passed ? "wax_seal" : "alarm_bell", 0.78);
      });
      this.sim.on("reformFlash", (ev) => {
        this.showEngravingFlash(ev);
      });
      this.sim.on("communeEscalated", () => {
        this.sound.play("alarm_bell", 0.75);
      });
      this.sim.on("gameOver", (snap) => {
        if (snap.ending === "compromise") {
          this.sound.play("reform_chime", 0.9);
          this.sound.play("quill_scratch", 0.85);
        } else {
          this.sound.play("alarm_bell", 0.9);
        }
      });
    }
    updateMuteLabels(muted) {
      const label = muted ? "Sound: Off" : "Sound: On";
      this.muteBtn.textContent = muted ? "Muted" : "Audio";
      this.muteBtn.setAttribute("aria-pressed", String(muted));
      this.titleMuteBtn.textContent = label;
      this.titleMuteBtn.setAttribute("aria-pressed", String(muted));
    }
    showEngravingFlash(ev) {
      this.sound.play("quill_scratch", 0.95);
      if (!ev.isCrisis) {
        this.sound.play("reform_chime", 0.82);
      }
      this.flashTitle.textContent = ev.title;
      this.flashSubtitle.textContent = ev.subtitle;
      this.flashDetail.textContent = ev.detail;
      this.flashOverlay.classList.toggle("is-crisis", Boolean(ev.isCrisis));
      this.flashOverlay.classList.remove("active");
      void this.flashOverlay.offsetWidth;
      this.flashOverlay.classList.add("active");
      if (this.flashTimer !== null) {
        window.clearTimeout(this.flashTimer);
      }
      this.flashTimer = window.setTimeout(() => {
        this.hideFlash();
      }, 3400);
    }
    hideFlash() {
      if (this.flashTimer !== null) {
        window.clearTimeout(this.flashTimer);
        this.flashTimer = null;
      }
      this.flashOverlay.classList.remove("active");
    }
    render(snap) {
      this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
      this.hudRoot.classList.toggle("hidden", snap.screen !== "playing");
      this.gameoverOverlay.classList.toggle("hidden", snap.screen !== "gameover");
      if (snap.screen === "playing") {
        this.renderTopBar(snap);
        this.renderInspector(snap);
        this.renderActions(snap);
        this.renderProposals(snap);
        this.renderChronicle(snap);
      } else if (snap.screen === "gameover") {
        this.renderGameOver(snap);
      }
    }
    renderTopBar(snap) {
      this.sessionLabel.textContent = `${snap.monthLabel} \xB7 Session ${snap.session}/${snap.maxSessions}`;
      if (snap.votingRule === "order") {
        this.ruleBadge.textContent = "By Order (2-to-1)";
        this.ruleBadge.className = "rule-badge rule-order";
      } else {
        this.ruleBadge.textContent = "By Head (1,200)";
        this.ruleBadge.className = "rule-badge rule-head";
      }
      this.treasuryValue.textContent = `${snap.treasury}`;
      this.treasuryFill.style.width = `${snap.treasury}%`;
      this.treasuryFill.classList.toggle("danger", snap.treasury <= 20);
      this.breadValue.textContent = `${snap.breadPrice}s`;
      this.breadSparkline.innerHTML = this.buildBreadSvg(snap.breadHistory, 74, 24);
      this.unrestValue.textContent = `${snap.unrest}%`;
      this.unrestFill.style.width = `${snap.unrest}%`;
      this.unrestFill.classList.toggle("danger", snap.unrest >= 70);
      this.actionsPips.textContent = `Actions: ${snap.actionsLeft}/${snap.maxActions}`;
      this.briefText.textContent = snap.historicalBrief;
    }
    renderInspector(snap) {
      if (snap.selectedEstate === "crown") {
        this.inspectorBox.innerHTML = `
        <div class="insp-head"><strong>Royal Dais \xB7 The Crown</strong><span class="insp-tag">Truce ${snap.truceMomentum}%</span></div>
        <div class="insp-body">Debt nears default. Moderate envoys can broker a constitutional compromise without locking out the Third Estate.</div>
      `;
        return;
      }
      const id = snap.selectedEstate ?? "commons";
      const st = snap.estates[id];
      const communeNote = st.communeDeputies > 0 ? ` \xB7 <span class="text-crimson">${st.communeDeputies} in Commune</span>` : "";
      this.inspectorBox.innerHTML = `
      <div class="insp-head">
        <strong>${st.name}: ${st.title}</strong>
        <span class="insp-tag">${st.deputies - st.communeDeputies} Seats</span>
      </div>
      <div class="insp-body">${st.populationShare}${communeNote} \xB7 Reform Support <b>${st.reformSupport}%</b></div>
    `;
    }
    renderActions(snap) {
      this.actionsList.innerHTML = "";
      const disabled = snap.actionsLeft <= 0;
      for (const act of ACTIONS) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "parchment-btn action-btn";
        btn.disabled = disabled;
        btn.innerHTML = `
        <span class="btn-title">${act.shortLabel}</span>
        <span class="btn-meta">${act.effectsSummary}</span>
      `;
        btn.title = act.description;
        btn.addEventListener("click", () => {
          this.sound.unlockAndStartBgm();
          this.sound.play("paper_click", 0.65);
          this.sim.performAction(act.id);
        });
        this.actionsList.appendChild(btn);
      }
    }
    renderProposals(snap) {
      if ((this.selectedProposalId === "vote_by_head" || this.selectedProposalId === "universal_land_tax") && snap.passedProposals.includes(this.selectedProposalId)) {
        const next = PROPOSALS.find((p) => !snap.passedProposals.includes(p.id));
        if (next) this.selectedProposalId = next.id;
      }
      this.proposalsList.innerHTML = "";
      for (const prop of PROPOSALS) {
        const alreadyPassed = (prop.id === "vote_by_head" || prop.id === "universal_land_tax") && snap.passedProposals.includes(prop.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "proposal-tab" + (this.selectedProposalId === prop.id ? " selected" : "") + (alreadyPassed ? " passed" : "");
        btn.disabled = alreadyPassed;
        btn.innerHTML = `
        <span class="prop-name">${prop.shortLabel}${alreadyPassed ? " \u2713" : ""}</span>
        <span class="prop-cat">${prop.category}</span>
      `;
        btn.addEventListener("click", () => {
          this.sound.unlockAndStartBgm();
          this.sound.play("paper_click", 0.6);
          this.selectedProposalId = prop.id;
          this.renderProposals(this.sim.getSnapshot());
        });
        this.proposalsList.appendChild(btn);
      }
      const activeProp = PROPOSALS.find((p) => p.id === this.selectedProposalId);
      const tally = this.sim.previewVote(activeProp.id);
      const verdictClass = tally.passed ? "verdict-pass" : "verdict-fail";
      const verdictText = tally.passed ? "PROJECTED TO PASS" : "PROJECTED TO FAIL";
      const ruleSummary = tally.rule === "order" ? `By Order: <b>${tally.ordersFor} Aye</b> \u2013 <b>${tally.ordersAgainst} Nay</b> (Estates)` : `By Head: <b>${tally.headsFor} Aye</b> \u2013 <b>${tally.headsAgainst} Nay</b> (Deputies)`;
      this.votePreviewBox.innerHTML = `
      <div class="vote-title-row">
        <strong>${activeProp.name}</strong>
        <span class="verdict-pill ${verdictClass}">${verdictText}</span>
      </div>
      <div class="vote-desc">${activeProp.description}</div>
      <div class="vote-tally-row">${ruleSummary}</div>
      <div class="vote-breakdown">
        <span>I. Clergy: <b>${tally.estateVotes.clergy.estateAye ? "Aye" : "Nay"}</b> (${tally.estateVotes.clergy.forDeputies})</span>
        <span>II. Nobles: <b>${tally.estateVotes.nobility.estateAye ? "Aye" : "Nay"}</b> (${tally.estateVotes.nobility.forDeputies})</span>
        <span>III. Commons: <b>${tally.estateVotes.commons.estateAye ? "Aye" : "Nay"}</b> (${tally.estateVotes.commons.forDeputies})</span>
      </div>
      <div class="vote-outcome-hint">${tally.passed ? activeProp.passSummary : activeProp.failSummary}</div>
    `;
      this.callVoteBtn.textContent = `Call Ballot \xB7 End Session ${snap.session}`;
    }
    renderChronicle(snap) {
      this.chronicleList.innerHTML = "";
      for (const entry of snap.chronicle.slice(0, 3)) {
        const div = document.createElement("div");
        div.className = `chron-item tone-${entry.tone}`;
        div.innerHTML = `<strong>${entry.headline}</strong> <span>${entry.detail}</span>`;
        this.chronicleList.appendChild(div);
      }
    }
    renderGameOver(snap) {
      const isVictory = snap.ending === "compromise";
      this.endingBadge.textContent = isVictory ? "CONSTITUTIONAL VICTORY" : "HISTORICAL CRISIS";
      this.endingBadge.className = isVictory ? "ending-badge victory" : "ending-badge defeat";
      this.endingTitle.textContent = snap.endingTitle;
      this.endingSummary.textContent = snap.endingSummary;
      this.endingStats.innerHTML = `
      <div class="end-stat"><span>Royal Treasury</span><strong>${snap.treasury} / 100</strong></div>
      <div class="end-stat"><span>Bread Price</span><strong>${snap.breadPrice} sous</strong></div>
      <div class="end-stat"><span>Paris Unrest</span><strong>${snap.unrest}%</strong></div>
      <div class="end-stat"><span>Chronicler Score</span><strong>${snap.score}</strong></div>
    `;
      this.endingChart.innerHTML = `
      <div class="chart-caption">Paris 4-lb Loaf Price Curve (Spring\u2013Summer 1789, in sous)</div>
      ${this.buildBreadSvg(snap.breadHistory, 340, 74)}
    `;
    }
    buildBreadSvg(history, width, height) {
      const pts = history.length > 1 ? history : [10, history[0] ?? 12];
      const minVal = 6;
      const maxVal = 24;
      const padX = 4;
      const padY = 4;
      const innerW = width - padX * 2;
      const innerH = height - padY * 2;
      const coords = pts.map((val, idx) => {
        const x = padX + idx / Math.max(1, pts.length - 1) * innerW;
        const norm = (Math.max(minVal, Math.min(maxVal, val)) - minVal) / (maxVal - minVal);
        const y = padY + (1 - norm) * innerH;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      });
      const lastVal = pts[pts.length - 1];
      const stroke = lastVal >= 15 ? "#8e1c1c" : lastVal <= 10 ? "#2b593c" : "#5a3a1e";
      const lastPair = coords[coords.length - 1].split(",");
      return `
      <svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" class="bread-svg" aria-hidden="true">
        <line x1="${padX}" y1="${(height * 0.5).toFixed(1)}" x2="${width - padX}" y2="${(height * 0.5).toFixed(1)}" stroke="rgba(74,52,32,0.22)" stroke-dasharray="3,2" stroke-width="1"/>
        <polyline fill="none" stroke="${stroke}" stroke-width="2" points="${coords.join(" ")}" />
        <circle cx="${lastPair[0]}" cy="${lastPair[1]}" r="3" fill="${stroke}" />
      </svg>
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
    const sim = new EstatesSimulation();
    const sound = new SoundController();
    void sound.preload();
    const hud = new HudController(sim, sound);
    const canvasParent = document.getElementById("phaser-container");
    const config = {
      type: import_phaser2.default.AUTO,
      parent: canvasParent,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#e7dcc6",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER,
        width: "100%",
        height: "100%"
      },
      scene: [VersaillesScene]
    };
    const game = new import_phaser2.default.Game(config);
    game.scene.start("VersaillesScene", { sim });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    const handle = {
      get state() {
        const snap = sim.getSnapshot();
        return {
          screen: snap.screen,
          score: snap.score,
          lives: snap.lives,
          player: {
            treasury: snap.treasury,
            breadPrice: snap.breadPrice,
            unrest: snap.unrest,
            session: snap.session,
            votingRule: snap.votingRule,
            actionsLeft: snap.actionsLeft,
            tennisCourtOath: snap.tennisCourtOath,
            communeActive: snap.communeActive,
            ending: snap.ending
          }
        };
      },
      sim(seconds) {
        sim.step(seconds);
        hud.render(sim.getSnapshot());
      },
      pause() {
        sim.setPaused(true);
        game.scene.pause("VersaillesScene");
      },
      resume() {
        sim.setPaused(false);
        game.scene.resume("VersaillesScene");
      },
      startNewGame() {
        sim.startNewGame();
      },
      performAction(id) {
        return sim.performAction(id);
      },
      callVote(id) {
        return sim.callVote(id);
      },
      getSnapshot() {
        return sim.getSnapshot();
      }
    };
    window.game = handle;
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLW82WEJSUC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL3NvdW5kQ29udHJvbGxlci50cyIsICIuLi9zcmMvc2NlbmVzL1ZlcnNhaWxsZXNTY2VuZS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL2dhbWVEYXRhLnRzIiwgIi4uL3NyYy9zaW0vc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkvaHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgU291bmRDb250cm9sbGVyIH0gZnJvbSAnLi9hdWRpby9zb3VuZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgVmVyc2FpbGxlc1NjZW5lIH0gZnJvbSAnLi9zY2VuZXMvVmVyc2FpbGxlc1NjZW5lJztcbmltcG9ydCB7IEVzdGF0ZXNTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW0vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IEFjdGlvbklkLCBHYW1lSGFuZGxlLCBQcm9wb3NhbElkIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9odWRDb250cm9sbGVyJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGNsZWFubHkgaWYgZm9udCBBUEkgcmVqZWN0c1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBFc3RhdGVzU2ltdWxhdGlvbigpO1xuICBjb25zdCBzb3VuZCA9IG5ldyBTb3VuZENvbnRyb2xsZXIoKTtcbiAgdm9pZCBzb3VuZC5wcmVsb2FkKCk7XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBzb3VuZCk7XG5cbiAgY29uc3QgY2FudmFzUGFyZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BoYXNlci1jb250YWluZXInKSE7XG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6IGNhbnZhc1BhcmVudCxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI2U3ZGNjNicsXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgICB3aWR0aDogJzEwMCUnLFxuICAgICAgaGVpZ2h0OiAnMTAwJScsXG4gICAgfSxcbiAgICBzY2VuZTogW1ZlcnNhaWxsZXNTY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuICBnYW1lLnNjZW5lLnN0YXJ0KCdWZXJzYWlsbGVzU2NlbmUnLCB7IHNpbSB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgYW5kIGluc3BlY3Rpb25cbiAgY29uc3QgaGFuZGxlOiBHYW1lSGFuZGxlID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogc25hcC5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzbmFwLnNjb3JlLFxuICAgICAgICBsaXZlczogc25hcC5saXZlcyxcbiAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgdHJlYXN1cnk6IHNuYXAudHJlYXN1cnksXG4gICAgICAgICAgYnJlYWRQcmljZTogc25hcC5icmVhZFByaWNlLFxuICAgICAgICAgIHVucmVzdDogc25hcC51bnJlc3QsXG4gICAgICAgICAgc2Vzc2lvbjogc25hcC5zZXNzaW9uLFxuICAgICAgICAgIHZvdGluZ1J1bGU6IHNuYXAudm90aW5nUnVsZSxcbiAgICAgICAgICBhY3Rpb25zTGVmdDogc25hcC5hY3Rpb25zTGVmdCxcbiAgICAgICAgICB0ZW5uaXNDb3VydE9hdGg6IHNuYXAudGVubmlzQ291cnRPYXRoLFxuICAgICAgICAgIGNvbW11bmVBY3RpdmU6IHNuYXAuY29tbXVuZUFjdGl2ZSxcbiAgICAgICAgICBlbmRpbmc6IHNuYXAuZW5kaW5nLFxuICAgICAgICB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIHNpbS5zdGVwKHNlY29uZHMpO1xuICAgICAgaHVkLnJlbmRlcihzaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICBnYW1lLnNjZW5lLnBhdXNlKCdWZXJzYWlsbGVzU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgICAgZ2FtZS5zY2VuZS5yZXN1bWUoJ1ZlcnNhaWxsZXNTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnROZXdHYW1lKCkge1xuICAgICAgc2ltLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0sXG4gICAgcGVyZm9ybUFjdGlvbihpZDogQWN0aW9uSWQpIHtcbiAgICAgIHJldHVybiBzaW0ucGVyZm9ybUFjdGlvbihpZCk7XG4gICAgfSxcbiAgICBjYWxsVm90ZShpZDogUHJvcG9zYWxJZCkge1xuICAgICAgcmV0dXJuIHNpbS5jYWxsVm90ZShpZCk7XG4gICAgfSxcbiAgICBnZXRTbmFwc2hvdCgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0gaGFuZGxlO1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAncXVpbGxfc2NyYXRjaCdcbiAgfCAnd2F4X3NlYWwnXG4gIHwgJ2dhdmVsX3N0cmlrZSdcbiAgfCAnYXNzZW1ibHlfbXVybXVyJ1xuICB8ICdwYXBlcl9jbGljaydcbiAgfCAncmVmb3JtX2NoaW1lJ1xuICB8ICdhbGFybV9iZWxsJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kQ29udHJvbGxlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNixcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYnJlYWRfZGVidF9iYWxsb3RzX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNjAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby92ZXJzYWlsbGVzX2NoYW1iZXIubXAzJyxcbiAgICAgIHF1aWxsX3NjcmF0Y2g6ICdhc3NldHMvYXVkaW8vcXVpbGxfc2NyYXRjaC53YXYnLFxuICAgICAgd2F4X3NlYWw6ICdhc3NldHMvYXVkaW8vd2F4X3NlYWwud2F2JyxcbiAgICAgIGdhdmVsX3N0cmlrZTogJ2Fzc2V0cy9hdWRpby9nYXZlbF9zdHJpa2Uud2F2JyxcbiAgICAgIGFzc2VtYmx5X211cm11cjogJ2Fzc2V0cy9hdWRpby9hc3NlbWJseV9tdXJtdXIud2F2JyxcbiAgICAgIHBhcGVyX2NsaWNrOiAnYXNzZXRzL2F1ZGlvL3BhcGVyX2NsaWNrLndhdicsXG4gICAgICByZWZvcm1fY2hpbWU6ICdhc3NldHMvYXVkaW8vcmVmb3JtX2NoaW1lLndhdicsXG4gICAgICBhbGFybV9iZWxsOiAnYXNzZXRzL2F1ZGlvL2FsYXJtX2JlbGwud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrKCkudGhlbigoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDkwMCB9KTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5KGtleTogU2Z4S2V5LCB2b2x1bWUgPSAwLjc4KTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYXVkaW8uaXNNdXRlZCgpKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG5leHQgPSAhdGhpcy5hdWRpby5pc011dGVkKCk7XG4gICAgdGhpcy5hdWRpby5zZXRNdXRlZChuZXh0KTtcbiAgICByZXR1cm4gbmV4dDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8uZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHR5cGUgeyBFc3RhdGVzU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgRXN0YXRlSWQsIEdhbWVTbmFwc2hvdCB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIEVzdGF0ZVZpc3VhbCB7XG4gIGlkOiBFc3RhdGVJZDtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgaGFsbzogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2U7XG4gIHBsYXRlQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHBsYXRlQm9yZGVyOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBsYWJlbFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdWJUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgYmFzZVg6IG51bWJlcjtcbiAgYmFzZVk6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIFZlcnNhaWxsZXNTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogRXN0YXRlc1NpbXVsYXRpb247XG4gIHByaXZhdGUgaGFsbEJnITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHdvcmxkQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBlc3RhdGVWaXN1YWxzOiBQYXJ0aWFsPFJlY29yZDxFc3RhdGVJZCwgRXN0YXRlVmlzdWFsPj4gPSB7fTtcbiAgcHJpdmF0ZSBjcm93blpvbmUhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGNyb3duSGFsbyE6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlO1xuICBwcml2YXRlIGNyb3duTGFiZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBjb21tdW5lQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBjb21tdW5lTGFiZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBkdXN0TW90ZXM6IHsgb2JqOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjOyBzcGVlZDogbnVtYmVyOyBwaGFzZTogbnVtYmVyOyBiYXNlWDogbnVtYmVyIH1bXSA9IFtdO1xuICBwcml2YXRlIHVucmVzdE92ZXJsYXkhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIGFuaW1UaW1lID0gMDtcblxuICBwcml2YXRlIG9uU3RhdGVDaGFuZ2VkQm91bmQhOiAoc25hcDogR2FtZVNuYXBzaG90KSA9PiB2b2lkO1xuICBwcml2YXRlIG9uVHJ1Y2VFbnZveUJvdW5kITogKHNuYXA6IEdhbWVTbmFwc2hvdCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblZvdGVSZXNvbHZlZEJvdW5kITogKHBheWxvYWQ6IHtcbiAgICBwcm9wb3NhbElkOiBzdHJpbmc7XG4gICAgdGFsbHk6IHsgcGFzc2VkOiBib29sZWFuIH07XG4gICAgc25hcHNob3Q6IEdhbWVTbmFwc2hvdDtcbiAgfSkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kITogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnVmVyc2FpbGxlc1NjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0KGRhdGE6IHsgc2ltOiBFc3RhdGVzU2ltdWxhdGlvbiB9KTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBkYXRhLnNpbTtcbiAgICB0aGlzLmVzdGF0ZVZpc3VhbHMgPSB7fTtcbiAgICB0aGlzLmR1c3RNb3RlcyA9IFtdO1xuICAgIHRoaXMuYW5pbVRpbWUgPSAwO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygndmVyc2FpbGxlc19oYWxsJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgndmVyc2FpbGxlc19oYWxsJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy92ZXJzYWlsbGVzX2hhbGwucG5nJyk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2VzdGF0ZV9jbGVyZ3knKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdlc3RhdGVfY2xlcmd5JywgJ2Fzc2V0cy9zcHJpdGVzL2VzdGF0ZV9jbGVyZ3kucG5nJyk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2VzdGF0ZV9ub2JpbGl0eScpKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoJ2VzdGF0ZV9ub2JpbGl0eScsICdhc3NldHMvc3ByaXRlcy9lc3RhdGVfbm9iaWxpdHkucG5nJyk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2VzdGF0ZV9jb21tb25zJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnZXN0YXRlX2NvbW1vbnMnLCAnYXNzZXRzL3Nwcml0ZXMvZXN0YXRlX2NvbW1vbnMucG5nJyk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2Vudm95X2RlbGVnYXRlJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnZW52b3lfZGVsZWdhdGUnLCAnYXNzZXRzL3Nwcml0ZXMvZW52b3lfZGVsZWdhdGUucG5nJyk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3dheF9zZWFsJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnd2F4X3NlYWwnLCAnYXNzZXRzL3Nwcml0ZXMvd2F4X3NlYWwucG5nJyk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2NvY2thZGVfZW1ibGVtJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnY29ja2FkZV9lbWJsZW0nLCAnYXNzZXRzL3Nwcml0ZXMvY29ja2FkZV9lbWJsZW0ucG5nJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICAvLyBXb3JsZCBjb250YWluZXIgZGVzaWduZWQgYXJvdW5kIHRoZSAyMDQ4eDEwMjQgVmVyc2FpbGxlcyBlbmdyYXZpbmcgY29vcmRpbmF0ZSBzcGFjZVxuICAgIHRoaXMud29ybGRDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCk7XG5cbiAgICB0aGlzLmhhbGxCZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICd2ZXJzYWlsbGVzX2hhbGwnKS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKHRoaXMuaGFsbEJnKTtcblxuICAgIC8vIFN1YnRsZSBjcmltc29uIHRlbnNpb24gd2FzaCB0aGF0IGludGVuc2lmaWVzIHdoZW4gUGFyaXMgdW5yZXN0IGNsaW1ic1xuICAgIHRoaXMudW5yZXN0T3ZlcmxheSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDIwNDgsIDEwMjQsIDB4N2MxZDFkLCAwKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQodGhpcy51bnJlc3RPdmVybGF5KTtcblxuICAgIC8vIEludGVyYWN0aXZlIFJveWFsIERhaXMgbWFya2VyIGF0IHRvcCBjZW50ZXIgKG1hdGNoZXMgdGhlIHRocm9uZSBjYW5vcHkgaW4gdmVyc2FpbGxlc19oYWxsLnBuZylcbiAgICB0aGlzLmNyb3duWm9uZSA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAtMTkwKTtcbiAgICB0aGlzLmNyb3duSGFsbyA9IHRoaXMuYWRkLmVsbGlwc2UoMCwgMTUsIDI5MCwgMTIwLCAweGQ0YTg0ZiwgMC4yMik7XG4gICAgdGhpcy5jcm93bkhhbG8uc2V0U3Ryb2tlU3R5bGUoMywgMHhiODg2MmQsIDAuNzUpO1xuICAgIGNvbnN0IGNyb3duUGxhdGUgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgOTYsIDI2MCwgNDQsIDB4ZjZlZWRjLCAwLjkyKTtcbiAgICBjcm93blBsYXRlLnNldFN0cm9rZVN0eWxlKDIsIDB4NGIzNjIxLCAwLjkpO1xuICAgIHRoaXMuY3Jvd25MYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCA5NiwgJ1JPWUFMIERBSVMgXHUwMEI3IFRIRSBDUk9XTicsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyMzYTI0MTQnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIHRoaXMuY3Jvd25ab25lLmFkZChbdGhpcy5jcm93bkhhbG8sIGNyb3duUGxhdGUsIHRoaXMuY3Jvd25MYWJlbF0pO1xuICAgIHRoaXMuY3Jvd25ab25lLnNldFNpemUoMjgwLCAyMTApO1xuICAgIHRoaXMuY3Jvd25ab25lLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB0aGlzLmNyb3duWm9uZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5zZWxlY3RFc3RhdGUoJ2Nyb3duJyk7XG4gICAgfSk7XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQodGhpcy5jcm93blpvbmUpO1xuXG4gICAgLy8gQ3JlYXRlIHRoZSBUaHJlZSBFc3RhdGVzIGRlbGVnYXRpb25zIHBvc2l0aW9uZWQgY2xlYW5seSBpbiB0aGUgaGFsbCdzIHdpbmdzICYgbmF2ZVxuICAgIHRoaXMuY3JlYXRlRXN0YXRlVmlzdWFsKCdjbGVyZ3knLCAnZXN0YXRlX2NsZXJneScsIC01ODAsIDE0NSwgMC43MiwgMHg4ZTI0MjQpO1xuICAgIHRoaXMuY3JlYXRlRXN0YXRlVmlzdWFsKCdub2JpbGl0eScsICdlc3RhdGVfbm9iaWxpdHknLCA1ODAsIDE0NSwgMC43MiwgMHgxZTNhNWYpO1xuICAgIHRoaXMuY3JlYXRlRXN0YXRlVmlzdWFsKCdjb21tb25zJywgJ2VzdGF0ZV9jb21tb25zJywgMCwgMjI1LCAwLjc4LCAweDJjMjUyMCk7XG5cbiAgICAvLyBSZXZvbHV0aW9uYXJ5IENvbW11bmUgLyBUZW5uaXMgQ291cnQgYnJlYWthd2F5IGNvcm5lciAobG93ZXItbGVmdCBhbGNvdmUpXG4gICAgdGhpcy5jb21tdW5lQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKC03MTAsIDM2NSk7XG4gICAgY29uc3QgY29tbXVuZUJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIDMyMCwgOTIsIDB4M2IxNTE1LCAwLjkyKTtcbiAgICBjb21tdW5lQmcuc2V0U3Ryb2tlU3R5bGUoMywgMHhkNGE4NGYsIDAuOTUpO1xuICAgIGNvbnN0IGNvbW11bmVDb2NrYWRlID0gdGhpcy5hZGQuaW1hZ2UoLTEyMiwgMCwgJ2NvY2thZGVfZW1ibGVtJykuc2V0U2NhbGUoMC4yNCk7XG4gICAgdGhpcy5jb21tdW5lTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMTgsIDAsICdSRVZPTFVUSU9OQVJZIENPTU1VTkVcXG4wIEJyZWFrYXdheSBEZXB1dGllcycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTdweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmOGViZDInLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgdGhpcy5jb21tdW5lQ29udGFpbmVyLmFkZChbY29tbXVuZUJnLCBjb21tdW5lQ29ja2FkZSwgdGhpcy5jb21tdW5lTGFiZWxdKTtcbiAgICB0aGlzLmNvbW11bmVDb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQodGhpcy5jb21tdW5lQ29udGFpbmVyKTtcblxuICAgIC8vIFdhcm0gZ2lsZGVkIGNoYW5kZWxpZXIgZHVzdCBtb3RlcyBkcmlmdGluZyBzb2Z0bHkgaW4gdGhlIGhhbGxcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI0OyBpKyspIHtcbiAgICAgIGNvbnN0IGJ4ID0gUGhhc2VyLk1hdGguQmV0d2VlbigtODYwLCA4NjApO1xuICAgICAgY29uc3QgYnkgPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0zODAsIDM4MCk7XG4gICAgICBjb25zdCByYWRpdXMgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMi4yLCA0LjgpO1xuICAgICAgY29uc3QgbW90ZSA9IHRoaXMuYWRkLmNpcmNsZShieCwgYnksIHJhZGl1cywgMHhmMmQxODQsIFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLjE4LCAwLjQ4KSk7XG4gICAgICB0aGlzLndvcmxkQ29udGFpbmVyLmFkZChtb3RlKTtcbiAgICAgIHRoaXMuZHVzdE1vdGVzLnB1c2goe1xuICAgICAgICBvYmo6IG1vdGUsXG4gICAgICAgIHNwZWVkOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oOCwgMTgpLFxuICAgICAgICBwaGFzZTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAsIE1hdGguUEkgKiAyKSxcbiAgICAgICAgYmFzZVg6IGJ4LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gQmluZCBzaW11bGF0aW9uIGV2ZW50c1xuICAgIHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCA9IChzbmFwKSA9PiB0aGlzLnN5bmNGcm9tU25hcHNob3Qoc25hcCk7XG4gICAgdGhpcy5vblRydWNlRW52b3lCb3VuZCA9ICgpID0+IHRoaXMucGxheVRydWNlRW52b3lBbmltYXRpb24oKTtcbiAgICB0aGlzLm9uVm90ZVJlc29sdmVkQm91bmQgPSAoeyB0YWxseSB9KSA9PiB0aGlzLnBsYXlWb3RlU2VhbEJ1cnN0KHRhbGx5LnBhc3NlZCk7XG5cbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgdGhpcy5vblN0YXRlQ2hhbmdlZEJvdW5kKTtcbiAgICB0aGlzLnNpbS5vbigndHJ1Y2VFbnZveURpc3BhdGNoZWQnLCB0aGlzLm9uVHJ1Y2VFbnZveUJvdW5kKTtcbiAgICB0aGlzLnNpbS5vbigndm90ZVJlc29sdmVkJywgdGhpcy5vblZvdGVSZXNvbHZlZEJvdW5kKTtcblxuICAgIC8vIFJlc3BvbnNpdmUgbGF5b3V0XG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKCkgPT4gdGhpcy5sYXlvdXRXb3JsZCgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgdGhpcy5sYXlvdXRXb3JsZCgpO1xuICAgIHRoaXMuc3luY0Zyb21TbmFwc2hvdCh0aGlzLnNpbS5nZXRTbmFwc2hvdCgpKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgICB0aGlzLnNpbS5vZmYoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCk7XG4gICAgICB0aGlzLnNpbS5vZmYoJ3RydWNlRW52b3lEaXNwYXRjaGVkJywgdGhpcy5vblRydWNlRW52b3lCb3VuZCk7XG4gICAgICB0aGlzLnNpbS5vZmYoJ3ZvdGVSZXNvbHZlZCcsIHRoaXMub25Wb3RlUmVzb2x2ZWRCb3VuZCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUVzdGF0ZVZpc3VhbChcbiAgICBpZDogRXN0YXRlSWQsXG4gICAgdGV4dHVyZUtleTogc3RyaW5nLFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgc2NhbGU6IG51bWJlcixcbiAgICBhY2NlbnRDb2xvcjogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcih4LCB5KTtcblxuICAgIGNvbnN0IGhhbG8gPSB0aGlzLmFkZC5lbGxpcHNlKDAsIDEyOCwgMzAwLCA4MiwgYWNjZW50Q29sb3IsIDAuMjQpO1xuICAgIGhhbG8uc2V0U3Ryb2tlU3R5bGUoMywgYWNjZW50Q29sb3IsIDAuOCk7XG5cbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCB0ZXh0dXJlS2V5KS5zZXRTY2FsZShzY2FsZSkuc2V0T3JpZ2luKDAuNSwgMC41NSk7XG5cbiAgICBjb25zdCBwbGF0ZUJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDE2MiwgMzEwLCA2MiwgMHhmNmVlZGMsIDAuOTQpO1xuICAgIGNvbnN0IHBsYXRlQm9yZGVyID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDE2MiwgMzEwLCA2Mik7XG4gICAgcGxhdGVCb3JkZXIuc2V0U3Ryb2tlU3R5bGUoMi41LCBhY2NlbnRDb2xvciwgMC45NSk7XG5cbiAgICBjb25zdCBsYWJlbFRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMTQ4LCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzJiMWMxMCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICBjb25zdCBzdWJUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDE3NCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgIGNvbG9yOiAnIzRlM2EyOCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICBjb250YWluZXIuYWRkKFtoYWxvLCBzcHJpdGUsIHBsYXRlQmcsIHBsYXRlQm9yZGVyLCBsYWJlbFRleHQsIHN1YlRleHRdKTtcbiAgICBjb250YWluZXIuc2V0U2l6ZSgzMjAsIDM2MCk7XG4gICAgY29udGFpbmVyLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBjb250YWluZXIub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0uc2VsZWN0RXN0YXRlKGlkKTtcbiAgICB9KTtcblxuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKGNvbnRhaW5lcik7XG4gICAgdGhpcy5lc3RhdGVWaXN1YWxzW2lkXSA9IHtcbiAgICAgIGlkLFxuICAgICAgY29udGFpbmVyLFxuICAgICAgc3ByaXRlLFxuICAgICAgaGFsbyxcbiAgICAgIHBsYXRlQmcsXG4gICAgICBwbGF0ZUJvcmRlcixcbiAgICAgIGxhYmVsVGV4dCxcbiAgICAgIHN1YlRleHQsXG4gICAgICBiYXNlWDogeCxcbiAgICAgIGJhc2VZOiB5LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGxheW91dFdvcmxkKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBpZiAodyA8PSAwIHx8IGggPD0gMCkgcmV0dXJuO1xuXG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJztcblxuICAgIC8vIFdoZW4gcGxheWluZywgcmVzZXJ2ZSB0aGUgcmlnaHQtc2lkZSBjb3VuY2lsIGRvY2sgd2lkdGggc28gdGhlIGhhbGwgY2VudGVycyBjbGVhbmx5IGluIHRoZSBsZWZ0IHZpZXdwb3J0XG4gICAgY29uc3QgZG9ja1dpZHRoID0gaXNQbGF5aW5nID8gTWF0aC5taW4oMzkwLCBNYXRoLm1heCgyOTAsIHcgKiAwLjM0KSkgOiAwO1xuICAgIGNvbnN0IHRvcEJhckhlaWdodCA9IGlzUGxheWluZyA/IChoIDwgNDYwID8gNTQgOiA2OCkgOiAwO1xuXG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMzIwLCB3IC0gZG9ja1dpZHRoKTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgyNDAsIGggLSB0b3BCYXJIZWlnaHQpO1xuXG4gICAgY29uc3QgY292ZXJTY2FsZSA9IE1hdGgubWF4KGF2YWlsVyAvIDIwNDgsIGF2YWlsSCAvIDEwMjQpO1xuICAgIGNvbnN0IGZpdFNjYWxlID0gTWF0aC5taW4oYXZhaWxXIC8gMTY4MCwgYXZhaWxIIC8gOTQwKTtcblxuICAgIC8vIEZpbGwgdGhlIHZpZXdwb3J0IGVkZ2UtdG8tZWRnZSB3aXRoIHRoZSBoYWxsIGJhY2tncm91bmQsIGtlZXBpbmcgZGVsZWdhdGlvbnMgY29tZm9ydGFibHkgaW5zaWRlXG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5zZXRTY2FsZShjb3ZlclNjYWxlKTtcbiAgICB0aGlzLndvcmxkQ29udGFpbmVyLnNldFBvc2l0aW9uKGF2YWlsVyAqIDAuNSwgdG9wQmFySGVpZ2h0ICsgYXZhaWxIICogMC41KTtcblxuICAgIGNvbnN0IHNwcmVhZFJhdGlvID0gaXNQbGF5aW5nID8gTWF0aC5taW4oMSwgZml0U2NhbGUgLyBjb3ZlclNjYWxlKSA6IDE7XG4gICAgY29uc3Qgd2luZ1ggPSA1NjAgKiBzcHJlYWRSYXRpbztcbiAgICBpZiAodGhpcy5lc3RhdGVWaXN1YWxzLmNsZXJneSkge1xuICAgICAgdGhpcy5lc3RhdGVWaXN1YWxzLmNsZXJneS5iYXNlWCA9IC13aW5nWDtcbiAgICAgIHRoaXMuZXN0YXRlVmlzdWFscy5jbGVyZ3kuY29udGFpbmVyLnggPSAtd2luZ1g7XG4gICAgfVxuICAgIGlmICh0aGlzLmVzdGF0ZVZpc3VhbHMubm9iaWxpdHkpIHtcbiAgICAgIHRoaXMuZXN0YXRlVmlzdWFscy5ub2JpbGl0eS5iYXNlWCA9IHdpbmdYO1xuICAgICAgdGhpcy5lc3RhdGVWaXN1YWxzLm5vYmlsaXR5LmNvbnRhaW5lci54ID0gd2luZ1g7XG4gICAgfVxuICAgIGlmICh0aGlzLmNvbW11bmVDb250YWluZXIpIHtcbiAgICAgIHRoaXMuY29tbXVuZUNvbnRhaW5lci54ID0gLXdpbmdYICogMC45NjtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNGcm9tU25hcHNob3Qoc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5sYXlvdXRXb3JsZCgpO1xuXG4gICAgLy8gVXBkYXRlIGNyaW1zb24gdW5yZXN0IGF0bW9zcGhlcmVcbiAgICBjb25zdCB1bnJlc3RJbnRlbnNpdHkgPSBNYXRoLm1heCgwLCAoc25hcC51bnJlc3QgLSA0NSkgLyA1NSk7XG4gICAgdGhpcy51bnJlc3RPdmVybGF5LnNldEZpbGxTdHlsZSgweDdjMWQxZCwgdW5yZXN0SW50ZW5zaXR5ICogMC4yMik7XG5cbiAgICAvLyBVcGRhdGUgUm95YWwgRGFpcyBoaWdobGlnaHRcbiAgICBjb25zdCBjcm93blNlbGVjdGVkID0gc25hcC5zZWxlY3RlZEVzdGF0ZSA9PT0gJ2Nyb3duJztcbiAgICB0aGlzLmNyb3duSGFsby5zZXRGaWxsU3R5bGUoMHhkNGE4NGYsIGNyb3duU2VsZWN0ZWQgPyAwLjQ1IDogMC4xOCk7XG4gICAgdGhpcy5jcm93bkhhbG8uc2V0U3Ryb2tlU3R5bGUoY3Jvd25TZWxlY3RlZCA/IDUgOiAyLjUsIDB4Yzk5NjJiLCBjcm93blNlbGVjdGVkID8gMSA6IDAuNjUpO1xuXG4gICAgLy8gVXBkYXRlIGVhY2ggRXN0YXRlIGRlbGVnYXRpb25cbiAgICAoWydjbGVyZ3knLCAnbm9iaWxpdHknLCAnY29tbW9ucyddIGFzIEVzdGF0ZUlkW10pLmZvckVhY2goKGlkKSA9PiB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLmVzdGF0ZVZpc3VhbHNbaWRdO1xuICAgICAgY29uc3Qgc3QgPSBzbmFwLmVzdGF0ZXNbaWRdO1xuICAgICAgaWYgKCF2aXMgfHwgIXN0KSByZXR1cm47XG5cbiAgICAgIGNvbnN0IHNlbGVjdGVkID0gc25hcC5zZWxlY3RlZEVzdGF0ZSA9PT0gaWQ7XG4gICAgICB2aXMuaGFsby5zZXRBbHBoYShzZWxlY3RlZCA/IDAuNDggOiAwLjIpO1xuICAgICAgdmlzLnBsYXRlQmcuc2V0RmlsbFN0eWxlKHNlbGVjdGVkID8gMHhmZmY4ZTcgOiAweGY2ZWVkYywgc2VsZWN0ZWQgPyAwLjk4IDogMC45KTtcbiAgICAgIHZpcy5wbGF0ZUJvcmRlci5saW5lV2lkdGggPSBzZWxlY3RlZCA/IDQgOiAyLjU7XG5cbiAgICAgIGNvbnN0IHJvbWFuID0gaWQgPT09ICdjbGVyZ3knID8gJ0kuJyA6IGlkID09PSAnbm9iaWxpdHknID8gJ0lJLicgOiAnSUlJLic7XG4gICAgICBjb25zdCBhY3RpdmVTZWF0cyA9IHN0LmRlcHV0aWVzIC0gc3QuY29tbXVuZURlcHV0aWVzO1xuICAgICAgdmlzLmxhYmVsVGV4dC5zZXRUZXh0KGAke3JvbWFufSAke3N0LnRpdGxlLnRvVXBwZXJDYXNlKCl9IFx1MDBCNyAke2FjdGl2ZVNlYXRzfWApO1xuXG4gICAgICBjb25zdCBydWxlTm90ZSA9XG4gICAgICAgIHNuYXAudm90aW5nUnVsZSA9PT0gJ29yZGVyJyA/ICcxIE9yZGVyIFZvdGUnIDogYCR7YWN0aXZlU2VhdHN9IEhlYWQgVm90ZXNgO1xuICAgICAgdmlzLnN1YlRleHQuc2V0VGV4dChgUmVmb3JtICR7c3QucmVmb3JtU3VwcG9ydH0lIFx1MDBCNyAke3J1bGVOb3RlfWApO1xuXG4gICAgICAvLyBTdWJ0bGUgdmlzdWFsIHNoaWZ0IHdoZW4gVGhpcmQgRXN0YXRlIGRlcHV0aWVzIHdhbGsgb3V0IHRvIHRoZSBDb21tdW5lXG4gICAgICBpZiAoaWQgPT09ICdjb21tb25zJykge1xuICAgICAgICBjb25zdCBzaGlmdFggPSBzdC5jb21tdW5lRGVwdXRpZXMgPiAwID8gLU1hdGgubWluKDExMCwgc3QuY29tbXVuZURlcHV0aWVzICogMC4zMikgOiAwO1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHZpcy5jb250YWluZXIsXG4gICAgICAgICAgeDogdmlzLmJhc2VYICsgc2hpZnRYLFxuICAgICAgICAgIGR1cmF0aW9uOiA0MjAsXG4gICAgICAgICAgZWFzZTogJ1NpbmUuZWFzZU91dCcsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gUmV2b2x1dGlvbmFyeSBDb21tdW5lIC8gVGVubmlzIENvdXJ0IE9hdGggdmlzdWFsIG1hcmtlclxuICAgIGNvbnN0IHNob3dDb21tdW5lID0gc25hcC5jb21tdW5lQWN0aXZlIHx8IHNuYXAudGVubmlzQ291cnRPYXRoO1xuICAgIHRoaXMuY29tbXVuZUNvbnRhaW5lci5zZXRWaXNpYmxlKHNob3dDb21tdW5lKTtcbiAgICBpZiAoc2hvd0NvbW11bmUpIHtcbiAgICAgIGNvbnN0IHRpdGxlID0gc25hcC50ZW5uaXNDb3VydE9hdGggPyAnVEVOTklTIENPVVJUIE9BVEgnIDogJ1JFVk9MVVRJT05BUlkgQ09NTVVORSc7XG4gICAgICB0aGlzLmNvbW11bmVMYWJlbC5zZXRUZXh0KFxuICAgICAgICBgJHt0aXRsZX1cXG4ke3NuYXAuZXN0YXRlcy5jb21tb25zLmNvbW11bmVEZXB1dGllc30gQnJlYWthd2F5IERlcHV0aWVzYFxuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBsYXlUcnVjZUVudm95QW5pbWF0aW9uKCk6IHZvaWQge1xuICAgIGNvbnN0IGVudm95ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAyMTAsICdlbnZveV9kZWxlZ2F0ZScpXG4gICAgICAuc2V0U2NhbGUoMC41NSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjcpO1xuICAgIHRoaXMud29ybGRDb250YWluZXIuYWRkKGVudm95KTtcblxuICAgIC8vIEdvbGRlbiBvbGl2ZS9xdWlsbCBhcmMgZnJvbSBUaGlyZCBFc3RhdGUgdXAgdG8gdGhlIFJveWFsIERhaXMgYW5kIGJhY2tcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogZW52b3ksXG4gICAgICB4OiAxMTAsXG4gICAgICB5OiAtMTE1LFxuICAgICAgc2NhbGU6IDAuNDgsXG4gICAgICBkdXJhdGlvbjogNzAwLFxuICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICBob2xkOiAyNjAsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIGVudm95LmRlc3Ryb3koKTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHBsYXlWb3RlU2VhbEJ1cnN0KHBhc3NlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGtleSA9IHBhc3NlZCA/ICdjb2NrYWRlX2VtYmxlbScgOiAnd2F4X3NlYWwnO1xuICAgIGNvbnN0IHN0YW1wID0gdGhpcy5hZGQuaW1hZ2UoMCwgMTUsIGtleSkuc2V0U2NhbGUoMS4yNSkuc2V0QWxwaGEoMCk7XG4gICAgdGhpcy53b3JsZENvbnRhaW5lci5hZGQoc3RhbXApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHN0YW1wLFxuICAgICAgc2NhbGU6IDAuNjgsXG4gICAgICBhbHBoYTogMC45NSxcbiAgICAgIGR1cmF0aW9uOiAyNDAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBzdGFtcCxcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBzY2FsZTogMC43OCxcbiAgICAgICAgICBkZWxheTogNDIwLFxuICAgICAgICAgIGR1cmF0aW9uOiAzNjAsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gc3RhbXAuZGVzdHJveSgpLFxuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhLCA1MCkgLyAxMDAwO1xuICAgIHRoaXMuYW5pbVRpbWUgKz0gZHQ7XG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG5cbiAgICAvLyBHZW50bGUgbGl2aW5nIGRpb3JhbWEgYm9iIGZvciBkZWxlZ2F0aW9uc1xuICAgIChbJ2NsZXJneScsICdub2JpbGl0eScsICdjb21tb25zJ10gYXMgRXN0YXRlSWRbXSkuZm9yRWFjaCgoaWQsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy5lc3RhdGVWaXN1YWxzW2lkXTtcbiAgICAgIGlmICghdmlzKSByZXR1cm47XG4gICAgICB2aXMuc3ByaXRlLnkgPSBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMS40ICsgaWR4ICogMS45KSAqIDMuNTtcbiAgICB9KTtcblxuICAgIC8vIERyaWZ0IGdvbGRlbiBjYW5kbGVsaWdodCBkdXN0IG1vdGVzXG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuZHVzdE1vdGVzKSB7XG4gICAgICBtLm9iai55IC09IG0uc3BlZWQgKiBkdDtcbiAgICAgIG0ub2JqLnggPSBtLmJhc2VYICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDAuOSArIG0ucGhhc2UpICogMTg7XG4gICAgICBpZiAobS5vYmoueSA8IC00MjApIHtcbiAgICAgICAgbS5vYmoueSA9IDQyMDtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgdHlwZSB7IEFjdGlvbkRlZiwgRXN0YXRlSWQsIEVzdGF0ZVN0YXRlLCBQcm9wb3NhbERlZiwgU2Vzc2lvbkluZm8gfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBTRVNTSU9OUzogU2Vzc2lvbkluZm9bXSA9IFtcbiAge1xuICAgIHNlc3Npb246IDEsXG4gICAgbW9udGhMYWJlbDogJ01heSAxNzg5JyxcbiAgICBkYXRlTGFiZWw6ICc1IE1heSAxNzg5IFx1MDBCNyBPcGVuaW5nIENvbnZvY2F0aW9uJyxcbiAgICBoaXN0b3JpY2FsQnJpZWY6XG4gICAgICAnUm95YWwgZGVidCBuZWFycyBkZWZhdWx0IGFmdGVyIGNvc3RseSB3YXJzLiBDbGVyZ3kgJiBOb2JpbGl0eSBpbnNpc3Qgb24gVm90aW5nIGJ5IE9yZGVyICgyLXRvLTEpIG92ZXIgdGhlIFRoaXJkIEVzdGF0ZS4nLFxuICB9LFxuICB7XG4gICAgc2Vzc2lvbjogMixcbiAgICBtb250aExhYmVsOiAnTGF0ZSBNYXkgMTc4OScsXG4gICAgZGF0ZUxhYmVsOiAnMjAgTWF5IDE3ODkgXHUwMEI3IENyZWRlbnRpYWwgSW1wYXNzZScsXG4gICAgaGlzdG9yaWNhbEJyaWVmOlxuICAgICAgJ0dyYWluIHNob3J0YWdlcyBkcml2ZSBQYXJpcyBicmVhZCBwcmljZXMgdXB3YXJkLiBDb21tb25zIGRlcHV0aWVzIGRlbWFuZCBqb2ludCB2ZXJpZmljYXRpb24gb2YgY3JlZGVudGlhbHMuJyxcbiAgfSxcbiAge1xuICAgIHNlc3Npb246IDMsXG4gICAgbW9udGhMYWJlbDogJ0Vhcmx5IEp1bmUgMTc4OScsXG4gICAgZGF0ZUxhYmVsOiAnNSBKdW5lIDE3ODkgXHUwMEI3IFBhcmlzIEJyZWFkIFF1ZXVlcycsXG4gICAgaGlzdG9yaWNhbEJyaWVmOlxuICAgICAgJ1dvcmtlcnMgc3BlbmQgODAlIG9mIHdhZ2VzIG9uIGEgc2luZ2xlIGxvYWYuIENyZWRpdG9ycyBwcmVzcyBWZXJzYWlsbGVzIHdoaWxlIHBhbXBobGV0ZWVycyBjYWxsIGZvciB1bml2ZXJzYWwgdGF4YXRpb24uJyxcbiAgfSxcbiAge1xuICAgIHNlc3Npb246IDQsXG4gICAgbW9udGhMYWJlbDogJ01pZCBKdW5lIDE3ODknLFxuICAgIGRhdGVMYWJlbDogJzE3IEp1bmUgMTc4OSBcdTAwQjcgTmF0aW9uYWwgQXNzZW1ibHkgTW90aW9uJyxcbiAgICBoaXN0b3JpY2FsQnJpZWY6XG4gICAgICAnRnJ1c3RyYXRlZCBUaGlyZCBFc3RhdGUgZGVwdXRpZXMgdGhyZWF0ZW4gdG8gZGVjbGFyZSBhIHNvdmVyZWlnbiBOYXRpb25hbCBBc3NlbWJseSB1bmxlc3Mgdm90aW5nIHJlZm9ybSBwYXNzZXMuJyxcbiAgfSxcbiAge1xuICAgIHNlc3Npb246IDUsXG4gICAgbW9udGhMYWJlbDogJ0xhdGUgSnVuZSAxNzg5JyxcbiAgICBkYXRlTGFiZWw6ICcyNyBKdW5lIDE3ODkgXHUwMEI3IFJveWFsIFRyb29wcyBHYXRoZXInLFxuICAgIGhpc3RvcmljYWxCcmllZjpcbiAgICAgICdNZXJjZW5hcnkgcmVnaW1lbnRzIGNhbXAgb3V0c2lkZSBQYXJpcy4gTW9kZXJhdGUgZGVsZWdhdGVzIHVyZ2UgYSBjb25zdGl0dXRpb25hbCB0cnVjZSBiZWZvcmUgb3BlbiByZXZvbHQgZXJ1cHRzLicsXG4gIH0sXG4gIHtcbiAgICBzZXNzaW9uOiA2LFxuICAgIG1vbnRoTGFiZWw6ICdKdWx5IDE3ODknLFxuICAgIGRhdGVMYWJlbDogJzE0IEp1bHkgMTc4OSBcdTAwQjcgVGhlIEZpbmFsIFJlY2tvbmluZycsXG4gICAgaGlzdG9yaWNhbEJyaWVmOlxuICAgICAgJ0FsbCBleWVzIHR1cm4gdG8gVmVyc2FpbGxlcyBhbmQgdGhlIEJhc3RpbGxlLiBTZWN1cmUgYSBsYXN0aW5nIGNvbnN0aXR1dGlvbmFsIGFuZCBmaXNjYWwgc2V0dGxlbWVudCBiZWZvcmUgZHVzay4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxFc3RhdGVzKCk6IFJlY29yZDxFc3RhdGVJZCwgRXN0YXRlU3RhdGU+IHtcbiAgcmV0dXJuIHtcbiAgICBjbGVyZ3k6IHtcbiAgICAgIGlkOiAnY2xlcmd5JyxcbiAgICAgIG5hbWU6ICdGaXJzdCBFc3RhdGUnLFxuICAgICAgdGl0bGU6ICdUaGUgQ2xlcmd5JyxcbiAgICAgIGRlcHV0aWVzOiAzMDAsXG4gICAgICBwb3B1bGF0aW9uU2hhcmU6ICcwLjUlIG9mIEZyYW5jZSBcdTAwQjcgMTAlIG9mIGxhbmQnLFxuICAgICAgcmVmb3JtU3VwcG9ydDogNDIsXG4gICAgICBjcm93bkxveWFsdHk6IDY2LFxuICAgICAgZnJ1c3RyYXRpb246IDIyLFxuICAgICAgY29tbXVuZURlcHV0aWVzOiAwLFxuICAgIH0sXG4gICAgbm9iaWxpdHk6IHtcbiAgICAgIGlkOiAnbm9iaWxpdHknLFxuICAgICAgbmFtZTogJ1NlY29uZCBFc3RhdGUnLFxuICAgICAgdGl0bGU6ICdUaGUgTm9iaWxpdHknLFxuICAgICAgZGVwdXRpZXM6IDMwMCxcbiAgICAgIHBvcHVsYXRpb25TaGFyZTogJzEuNSUgb2YgRnJhbmNlIFx1MDBCNyAyNSUgb2YgbGFuZCcsXG4gICAgICByZWZvcm1TdXBwb3J0OiAyNCxcbiAgICAgIGNyb3duTG95YWx0eTogNzQsXG4gICAgICBmcnVzdHJhdGlvbjogMTgsXG4gICAgICBjb21tdW5lRGVwdXRpZXM6IDAsXG4gICAgfSxcbiAgICBjb21tb25zOiB7XG4gICAgICBpZDogJ2NvbW1vbnMnLFxuICAgICAgbmFtZTogJ1RoaXJkIEVzdGF0ZScsXG4gICAgICB0aXRsZTogJ1RoZSBDb21tb25zJyxcbiAgICAgIGRlcHV0aWVzOiA2MDAsXG4gICAgICBwb3B1bGF0aW9uU2hhcmU6ICc5OCUgb2YgRnJhbmNlIFx1MDBCNyBCZWFycyB0YXggYnVyZGVuJyxcbiAgICAgIHJlZm9ybVN1cHBvcnQ6IDg4LFxuICAgICAgY3Jvd25Mb3lhbHR5OiA0NCxcbiAgICAgIGZydXN0cmF0aW9uOiAzNixcbiAgICAgIGNvbW11bmVEZXB1dGllczogMCxcbiAgICB9LFxuICB9O1xufVxuXG5leHBvcnQgY29uc3QgQUNUSU9OUzogQWN0aW9uRGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ2RlYnRfc2VydmljZScsXG4gICAgbmFtZTogJ1NlcnZpY2UgUm95YWwgRGVidCcsXG4gICAgc2hvcnRMYWJlbDogJ1NlcnZpY2UgRGVidCcsXG4gICAgZGVzY3JpcHRpb246ICdQYXkgZm9yZWlnbiBjcmVkaXRvcnMgYW5kIHJveWFsIGJvbmRob2xkZXJzIHRvIHN0YXZlIG9mZiBDcm93biBiYW5rcnVwdGN5LicsXG4gICAgZWZmZWN0c1N1bW1hcnk6ICcrMTQgVHJlYXN1cnkgXHUwMEI3ICsyIHNvdXMgQnJlYWQgXHUwMEI3ICs2JSBVbnJlc3QnLFxuICAgIHRyZWFzdXJ5RGVsdGE6IDE0LFxuICAgIGJyZWFkRGVsdGE6IDIsXG4gICAgdW5yZXN0RGVsdGE6IDYsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JyZWFkX3N1YnNpZHknLFxuICAgIG5hbWU6ICdVcmJhbiBCcmVhZCBTdWJzaWRpZXMnLFxuICAgIHNob3J0TGFiZWw6ICdCcmVhZCBTdWJzaWR5JyxcbiAgICBkZXNjcmlwdGlvbjogJ1JlbGVhc2Ugcm95YWwgZ3JhaW4gcmVzZXJ2ZXMgYW5kIHN1YnNpZGl6ZSBQYXJpc2lhbiBiYWtlcmllcyB0byBlYXNlIGh1bmdlci4nLFxuICAgIGVmZmVjdHNTdW1tYXJ5OiAnLTEyIFRyZWFzdXJ5IFx1MDBCNyAtMyBzb3VzIEJyZWFkIFx1MDBCNyAtMTIlIFVucmVzdCcsXG4gICAgdHJlYXN1cnlEZWx0YTogLTEyLFxuICAgIGJyZWFkRGVsdGE6IC0zLFxuICAgIHVucmVzdERlbHRhOiAtMTIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21vZGVyYXRlX3RydWNlJyxcbiAgICBuYW1lOiAnU2VuZCBNb2RlcmF0ZSBEZWxlZ2F0ZXMnLFxuICAgIHNob3J0TGFiZWw6ICdNb2RlcmF0ZSBUcnVjZScsXG4gICAgZGVzY3JpcHRpb246ICdEaXNwYXRjaCBjb25zdGl0dXRpb25hbCBtb2RlcmF0ZXMgdG8gbmVnb3RpYXRlIGEgcGVhY2VmdWwgY29tcHJvbWlzZSB3aXRoIHRoZSBDcm93biBhbmQgcmVjYWxsIGJyZWFrYXdheSBkZXB1dGllcy4nLFxuICAgIGVmZmVjdHNTdW1tYXJ5OiAnLTEwJSBVbnJlc3QgXHUwMEI3ICsxNCBSZWZvcm0gU3VwcG9ydCBcdTAwQjcgUmVjYWxscyBDb21tdW5lJyxcbiAgICB0cmVhc3VyeURlbHRhOiAtMyxcbiAgICBicmVhZERlbHRhOiAwLFxuICAgIHVucmVzdERlbHRhOiAtMTAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xvYmJ5X3JlZm9ybScsXG4gICAgbmFtZTogJ0xvYmJ5IFBhcmlzaCBDbGVyZ3kgJiBMaWJlcmFscycsXG4gICAgc2hvcnRMYWJlbDogJ0xvYmJ5IERlcHV0aWVzJyxcbiAgICBkZXNjcmlwdGlvbjogJ1BlcnN1YWRlIGxvd2VyIHBhcmlzaCBwcmllc3RzIGFuZCBsaWJlcmFsIG5vYmxlcyB0byBicmVhayByYW5rcyBhbmQgYmFjayBmYWlyIHJlcHJlc2VudGF0aW9uLicsXG4gICAgZWZmZWN0c1N1bW1hcnk6ICctNCBUcmVhc3VyeSBcdTAwQjcgKzE4IENsZXJneSAmICsxNCBOb2JpbGl0eSBSZWZvcm0nLFxuICAgIHRyZWFzdXJ5RGVsdGE6IC00LFxuICAgIGJyZWFkRGVsdGE6IDAsXG4gICAgdW5yZXN0RGVsdGE6IC0zLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFBST1BPU0FMUzogUHJvcG9zYWxEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAndm90ZV9ieV9oZWFkJyxcbiAgICBuYW1lOiAnRW5hY3QgVm90aW5nIGJ5IEhlYWQnLFxuICAgIHNob3J0TGFiZWw6ICdWb3RlIGJ5IEhlYWQnLFxuICAgIGNhdGVnb3J5OiAnQ29uc3RpdHV0aW9uYWwnLFxuICAgIGRlc2NyaXB0aW9uOiAnUmVwbGFjZSB0aGUgMi10by0xIE9yZGVyIGJhbGxvdCB3aXRoIGluZGl2aWR1YWwgZGVwdXR5IHZvdGVzICgxLDIwMCBzZWF0cyksIGVtcG93ZXJpbmcgdGhlIFRoaXJkIEVzdGF0ZS4nLFxuICAgIGlzTWFqb3JSZWZvcm06IHRydWUsXG4gICAgYmFzZVN1cHBvcnQ6IHsgY2xlcmd5OiAtMTAsIG5vYmlsaXR5OiAtMzIsIGNvbW1vbnM6IDU1IH0sXG4gICAgcGFzc1N1bW1hcnk6ICdTd2l0Y2hlcyBhbGwgZnV0dXJlIGJhbGxvdHMgdG8gQnkgSGVhZCBcdTAwQjcgLTE0JSBVbnJlc3QgXHUwMEI3IFJlY2FsbHMgQ29tbXVuZScsXG4gICAgZmFpbFN1bW1hcnk6ICcyLXRvLTEgT3JkZXIgZGVhZGxvY2sgYW5nZXJzIENvbW1vbnMgXHUwMEI3ICsxNCUgVW5yZXN0IFx1MDBCNyBEZXB1dGllcyB3YWxrIG91dCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3VuaXZlcnNhbF9sYW5kX3RheCcsXG4gICAgbmFtZTogJ1VuaXZlcnNhbCBMYW5kIFRheCcsXG4gICAgc2hvcnRMYWJlbDogJ1VuaXZlcnNhbCBUYXgnLFxuICAgIGNhdGVnb3J5OiAnRmlzY2FsJyxcbiAgICBkZXNjcmlwdGlvbjogJ0Fib2xpc2ggbm9ibGUgJiBjbGVyaWNhbCB0YXggZXhlbXB0aW9ucyB0byBsZXZ5IGEgZmFpciBsYW5kIHRheCBhY3Jvc3MgYWxsIFRocmVlIEVzdGF0ZXMuJyxcbiAgICBpc01ham9yUmVmb3JtOiB0cnVlLFxuICAgIGJhc2VTdXBwb3J0OiB7IGNsZXJneTogLTE0LCBub2JpbGl0eTogLTM4LCBjb21tb25zOiA1MCB9LFxuICAgIHBhc3NTdW1tYXJ5OiAnKzI4IFRyZWFzdXJ5IFx1MDBCNyAtMTAlIFVucmVzdCBcdTAwQjcgLTIgc291cyBCcmVhZCBcdTAwQjcgRW5kcyBmaXNjYWwgY3Jpc2lzJyxcbiAgICBmYWlsU3VtbWFyeTogJ1RheCByZWZvcm0gcmVqZWN0ZWQgXHUwMEI3IC04IFRyZWFzdXJ5IFx1MDBCNyArMTUlIFVucmVzdCBcdTAwQjcgQ29tbXVuZSBncm93cycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JyZWFkX3ByaWNlX2NhcCcsXG4gICAgbmFtZTogJ0VtZXJnZW5jeSBHcmFpbiBEZWNyZWUnLFxuICAgIHNob3J0TGFiZWw6ICdHcmFpbiBEZWNyZWUnLFxuICAgIGNhdGVnb3J5OiAnU3Vic2lzdGVuY2UnLFxuICAgIGRlc2NyaXB0aW9uOiAnRml4IG1heGltdW0gbG9hZiBwcmljZXMgaW4gUGFyaXMgYW5kIG9wZW4gcHJvdmluY2lhbCBncmFuYXJpZXMgdW5kZXIgYXNzZW1ibHkgb3ZlcnNpZ2h0LicsXG4gICAgaXNNYWpvclJlZm9ybTogZmFsc2UsXG4gICAgYmFzZVN1cHBvcnQ6IHsgY2xlcmd5OiAxNCwgbm9iaWxpdHk6IC0xMiwgY29tbW9uczogNDIgfSxcbiAgICBwYXNzU3VtbWFyeTogJy00IHNvdXMgQnJlYWQgXHUwMEI3IC0xNCUgVW5yZXN0IFx1MDBCNyAtOSBUcmVhc3VyeScsXG4gICAgZmFpbFN1bW1hcnk6ICdCcmVhZCByaW90cyBmbGFyZSBpbiBGYXVib3VyZyBTYWludC1BbnRvaW5lIFx1MDBCNyArMiBzb3VzIEJyZWFkIFx1MDBCNyArMTIlIFVucmVzdCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Nyb3duX2xvY2tvdXQnLFxuICAgIG5hbWU6ICdSb3lhbCBNb3JhdG9yaXVtICYgTG9ja291dCcsXG4gICAgc2hvcnRMYWJlbDogJ0Nyb3duIExvY2tvdXQnLFxuICAgIGNhdGVnb3J5OiAnUmVhY3Rpb25hcnknLFxuICAgIGRlc2NyaXB0aW9uOiAnU3VzcGVuZCBkZWJ0IHBheW1lbnRzIGJ5IHJveWFsIGRlY3JlZSBhbmQgbG9jayBUaGlyZCBFc3RhdGUgZGVwdXRpZXMgb3V0IG9mIHRoZSBoYWxsLicsXG4gICAgaXNNYWpvclJlZm9ybTogZmFsc2UsXG4gICAgYmFzZVN1cHBvcnQ6IHsgY2xlcmd5OiAxNiwgbm9iaWxpdHk6IDM0LCBjb21tb25zOiAtNjAgfSxcbiAgICBwYXNzU3VtbWFyeTogJysxOCBUcmVhc3VyeSBcdTAwQjcgVHJpZ2dlcnMgVGVubmlzIENvdXJ0IE9hdGggJiBSZXZvbHV0aW9uYXJ5IENvbW11bmUgXHUwMEI3ICsyNCUgVW5yZXN0JyxcbiAgICBmYWlsU3VtbWFyeTogJ0Nyb3duIGJhY2tzIGRvd24gXHUwMEI3IC02IFRyZWFzdXJ5IFx1MDBCNyArMTAlIENvbW1vbnMgUmVmb3JtIFN1cHBvcnQnLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgQUNUSU9OUywgUFJPUE9TQUxTLCBTRVNTSU9OUywgY3JlYXRlSW5pdGlhbEVzdGF0ZXMgfSBmcm9tICcuLi9kYXRhL2dhbWVEYXRhJztcbmltcG9ydCB0eXBlIHtcbiAgQWN0aW9uSWQsXG4gIENocm9uaWNsZUVudHJ5LFxuICBFbmRpbmdUeXBlLFxuICBFc3RhdGVJZCxcbiAgR2FtZVNuYXBzaG90LFxuICBQcm9wb3NhbElkLFxuICBSZWZvcm1GbGFzaEV2ZW50LFxuICBTY3JlZW5TdGF0ZSxcbiAgVm90ZVRhbGx5LFxuICBWb3RpbmdSdWxlLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc25hcHNob3Q6IEdhbWVTbmFwc2hvdCkgPT4gdm9pZDtcbiAgYWN0aW9uUGVyZm9ybWVkOiAocGF5bG9hZDogeyBhY3Rpb25JZDogQWN0aW9uSWQ7IHNuYXBzaG90OiBHYW1lU25hcHNob3QgfSkgPT4gdm9pZDtcbiAgdm90ZVJlc29sdmVkOiAocGF5bG9hZDogeyBwcm9wb3NhbElkOiBQcm9wb3NhbElkOyB0YWxseTogVm90ZVRhbGx5OyBzbmFwc2hvdDogR2FtZVNuYXBzaG90IH0pID0+IHZvaWQ7XG4gIHJlZm9ybUZsYXNoOiAoZXZlbnQ6IFJlZm9ybUZsYXNoRXZlbnQpID0+IHZvaWQ7XG4gIHRydWNlRW52b3lEaXNwYXRjaGVkOiAoc25hcHNob3Q6IEdhbWVTbmFwc2hvdCkgPT4gdm9pZDtcbiAgY29tbXVuZUVzY2FsYXRlZDogKHNuYXBzaG90OiBHYW1lU25hcHNob3QpID0+IHZvaWQ7XG4gIGdhbWVPdmVyOiAoc25hcHNob3Q6IEdhbWVTbmFwc2hvdCkgPT4gdm9pZDtcbn1cblxuY29uc3QgTUFYX1NFU1NJT05TID0gU0VTU0lPTlMubGVuZ3RoO1xuY29uc3QgTUFYX0FDVElPTlNfUEVSX1NFU1NJT04gPSAyO1xuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgTWF0aC5yb3VuZCh2KSkpO1xufVxuXG5leHBvcnQgY2xhc3MgRXN0YXRlc1NpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHByaXZhdGUgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgc2Vzc2lvbiA9IDE7XG4gIHByaXZhdGUgdm90aW5nUnVsZTogVm90aW5nUnVsZSA9ICdvcmRlcic7XG4gIHByaXZhdGUgdHJlYXN1cnkgPSA0NjtcbiAgcHJpdmF0ZSBicmVhZFByaWNlID0gMTM7XG4gIHByaXZhdGUgYnJlYWRIaXN0b3J5OiBudW1iZXJbXSA9IFs5LCAxMSwgMTNdO1xuICBwcml2YXRlIHVucmVzdCA9IDI4O1xuICBwcml2YXRlIGFjdGlvbnNMZWZ0ID0gTUFYX0FDVElPTlNfUEVSX1NFU1NJT047XG4gIHByaXZhdGUgcGFzc2VkUHJvcG9zYWxzOiBTZXQ8UHJvcG9zYWxJZD4gPSBuZXcgU2V0KCk7XG4gIHByaXZhdGUgdGVubmlzQ291cnRPYXRoID0gZmFsc2U7XG4gIHByaXZhdGUgY29tbXVuZUFjdGl2ZSA9IGZhbHNlO1xuICBwcml2YXRlIHRydWNlTW9tZW50dW0gPSAyMDtcbiAgcHJpdmF0ZSBzZWxlY3RlZEVzdGF0ZTogRXN0YXRlSWQgfCAnY3Jvd24nIHwgbnVsbCA9ICdjb21tb25zJztcbiAgcHJpdmF0ZSBlc3RhdGVzID0gY3JlYXRlSW5pdGlhbEVzdGF0ZXMoKTtcbiAgcHJpdmF0ZSBjaHJvbmljbGU6IENocm9uaWNsZUVudHJ5W10gPSBbXTtcbiAgcHJpdmF0ZSBlbmRpbmc6IEVuZGluZ1R5cGUgPSAnbm9uZSc7XG4gIHByaXZhdGUgZW5kaW5nVGl0bGUgPSAnJztcbiAgcHJpdmF0ZSBlbmRpbmdTdW1tYXJ5ID0gJyc7XG4gIHByaXZhdGUgZWxhcHNlZFNpbVNlY29uZHMgPSAwO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5yZXNldERhdGEoJ3RpdGxlJyk7XG4gIH1cblxuICBwcml2YXRlIHJlc2V0RGF0YSh0YXJnZXRTY3JlZW46IFNjcmVlblN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSB0YXJnZXRTY3JlZW47XG4gICAgdGhpcy5zZXNzaW9uID0gMTtcbiAgICB0aGlzLnZvdGluZ1J1bGUgPSAnb3JkZXInO1xuICAgIHRoaXMudHJlYXN1cnkgPSA0NjtcbiAgICB0aGlzLmJyZWFkUHJpY2UgPSAxMztcbiAgICB0aGlzLmJyZWFkSGlzdG9yeSA9IFs5LCAxMSwgMTNdO1xuICAgIHRoaXMudW5yZXN0ID0gMjg7XG4gICAgdGhpcy5hY3Rpb25zTGVmdCA9IE1BWF9BQ1RJT05TX1BFUl9TRVNTSU9OO1xuICAgIHRoaXMucGFzc2VkUHJvcG9zYWxzID0gbmV3IFNldCgpO1xuICAgIHRoaXMudGVubmlzQ291cnRPYXRoID0gZmFsc2U7XG4gICAgdGhpcy5jb21tdW5lQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy50cnVjZU1vbWVudHVtID0gMjA7XG4gICAgdGhpcy5zZWxlY3RlZEVzdGF0ZSA9ICdjb21tb25zJztcbiAgICB0aGlzLmVzdGF0ZXMgPSBjcmVhdGVJbml0aWFsRXN0YXRlcygpO1xuICAgIHRoaXMuZW5kaW5nID0gJ25vbmUnO1xuICAgIHRoaXMuZW5kaW5nVGl0bGUgPSAnJztcbiAgICB0aGlzLmVuZGluZ1N1bW1hcnkgPSAnJztcbiAgICB0aGlzLmVsYXBzZWRTaW1TZWNvbmRzID0gMDtcbiAgICB0aGlzLmNocm9uaWNsZSA9IFtcbiAgICAgIHtcbiAgICAgICAgc2Vzc2lvbjogMSxcbiAgICAgICAgbW9udGhMYWJlbDogJ01heSAxNzg5JyxcbiAgICAgICAgaGVhZGxpbmU6ICdFc3RhdGVzLUdlbmVyYWwgQ29udmVuZXMgYXQgVmVyc2FpbGxlcycsXG4gICAgICAgIGRldGFpbDpcbiAgICAgICAgICAnMSwyMDAgZGVwdXRpZXMgYXNzZW1ibGUgaW4gdGhlIFNhbGxlIGRlcyBNZW51cy1QbGFpc2lycy4gVW5kZXIgVm90aW5nIGJ5IE9yZGVyLCB0aGUgRmlyc3QgYW5kIFNlY29uZCBFc3RhdGVzIG91dHZvdGUgdGhlIFRoaXJkIEVzdGF0ZSAyLXRvLTEuJyxcbiAgICAgICAgdG9uZTogJ25ldXRyYWwnLFxuICAgICAgfSxcbiAgICBdO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0RGF0YSgncGxheWluZycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQocDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcDtcbiAgfVxuXG4gIHB1YmxpYyBpc1BhdXNlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5wYXVzZWQ7XG4gIH1cblxuICBwdWJsaWMgc3RlcChzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wYXVzZWQgfHwgIU51bWJlci5pc0Zpbml0ZShzZWNvbmRzKSB8fCBzZWNvbmRzIDw9IDApIHJldHVybjtcbiAgICB0aGlzLmVsYXBzZWRTaW1TZWNvbmRzICs9IHNlY29uZHM7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0RXN0YXRlKHRhcmdldDogRXN0YXRlSWQgfCAnY3Jvd24nIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRFc3RhdGUgPSB0YXJnZXQ7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHVibGljIHByZXZpZXdWb3RlKHByb3Bvc2FsSWQ6IFByb3Bvc2FsSWQpOiBWb3RlVGFsbHkge1xuICAgIGNvbnN0IHByb3Bvc2FsID0gUFJPUE9TQUxTLmZpbmQoKHApID0+IHAuaWQgPT09IHByb3Bvc2FsSWQpITtcbiAgICBjb25zdCBlc3RhdGVWb3RlcyA9IHt9IGFzIFZvdGVUYWxseVsnZXN0YXRlVm90ZXMnXTtcbiAgICBsZXQgb3JkZXJzRm9yID0gMDtcbiAgICBsZXQgb3JkZXJzQWdhaW5zdCA9IDA7XG4gICAgbGV0IGhlYWRzRm9yID0gMDtcbiAgICBsZXQgaGVhZHNBZ2FpbnN0ID0gMDtcblxuICAgIChbJ2NsZXJneScsICdub2JpbGl0eScsICdjb21tb25zJ10gYXMgRXN0YXRlSWRbXSkuZm9yRWFjaCgoaWQpID0+IHtcbiAgICAgIGNvbnN0IHN0ID0gdGhpcy5lc3RhdGVzW2lkXTtcbiAgICAgIGNvbnN0IGFjdGl2ZURlcHV0aWVzID0gTWF0aC5tYXgoNDAsIHN0LmRlcHV0aWVzIC0gc3QuY29tbXVuZURlcHV0aWVzKTtcbiAgICAgIC8vIFJlZm9ybSBzdXBwb3J0IHNoaWZ0cyB2b3RlIHByb2JhYmlsaXR5OyBmb3IgcmVhY3Rpb25hcnkgcHJvcG9zYWxzLCBoaWdoZXIgcmVmb3JtIHN1cHBvcnQgb3Bwb3NlcyBpdFxuICAgICAgY29uc3Qgc2lnbiA9IHByb3Bvc2FsLmlkID09PSAnY3Jvd25fbG9ja291dCcgPyAtMSA6IDE7XG4gICAgICBjb25zdCBzdXBwb3J0U2NvcmUgPSBwcm9wb3NhbC5iYXNlU3VwcG9ydFtpZF0gKyBzaWduICogKHN0LnJlZm9ybVN1cHBvcnQgLSA0MCkgKiAxLjE1O1xuICAgICAgY29uc3QgcmF0aW8gPSBjbGFtcCg1MCArIHN1cHBvcnRTY29yZSwgNSwgOTYpIC8gMTAwO1xuICAgICAgY29uc3QgZm9yRGVwdXRpZXMgPSBNYXRoLnJvdW5kKGFjdGl2ZURlcHV0aWVzICogcmF0aW8pO1xuICAgICAgY29uc3QgYWdhaW5zdERlcHV0aWVzID0gYWN0aXZlRGVwdXRpZXMgLSBmb3JEZXB1dGllcztcbiAgICAgIGNvbnN0IGVzdGF0ZUF5ZSA9IGZvckRlcHV0aWVzID4gYWdhaW5zdERlcHV0aWVzO1xuXG4gICAgICBlc3RhdGVWb3Rlc1tpZF0gPSB7IGZvckRlcHV0aWVzLCBhZ2FpbnN0RGVwdXRpZXMsIGVzdGF0ZUF5ZSB9O1xuICAgICAgaWYgKGVzdGF0ZUF5ZSkgb3JkZXJzRm9yICs9IDE7XG4gICAgICBlbHNlIG9yZGVyc0FnYWluc3QgKz0gMTtcbiAgICAgIGhlYWRzRm9yICs9IGZvckRlcHV0aWVzO1xuICAgICAgaGVhZHNBZ2FpbnN0ICs9IGFnYWluc3REZXB1dGllcztcbiAgICB9KTtcblxuICAgIGNvbnN0IHBhc3NlZCA9XG4gICAgICB0aGlzLnZvdGluZ1J1bGUgPT09ICdvcmRlcicgPyBvcmRlcnNGb3IgPiBvcmRlcnNBZ2FpbnN0IDogaGVhZHNGb3IgPiBoZWFkc0FnYWluc3Q7XG5cbiAgICByZXR1cm4ge1xuICAgICAgcnVsZTogdGhpcy52b3RpbmdSdWxlLFxuICAgICAgZXN0YXRlVm90ZXMsXG4gICAgICBvcmRlcnNGb3IsXG4gICAgICBvcmRlcnNBZ2FpbnN0LFxuICAgICAgaGVhZHNGb3IsXG4gICAgICBoZWFkc0FnYWluc3QsXG4gICAgICBwYXNzZWQsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBwZXJmb3JtQWN0aW9uKGFjdGlvbklkOiBBY3Rpb25JZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuYWN0aW9uc0xlZnQgPD0gMCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGRlZiA9IEFDVElPTlMuZmluZCgoYSkgPT4gYS5pZCA9PT0gYWN0aW9uSWQpO1xuICAgIGlmICghZGVmKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLmFjdGlvbnNMZWZ0IC09IDE7XG4gICAgdGhpcy50cmVhc3VyeSA9IGNsYW1wKHRoaXMudHJlYXN1cnkgKyBkZWYudHJlYXN1cnlEZWx0YSwgMCwgMTAwKTtcbiAgICB0aGlzLmJyZWFkUHJpY2UgPSBjbGFtcCh0aGlzLmJyZWFkUHJpY2UgKyBkZWYuYnJlYWREZWx0YSwgNiwgMjYpO1xuICAgIHRoaXMudW5yZXN0ID0gY2xhbXAodGhpcy51bnJlc3QgKyBkZWYudW5yZXN0RGVsdGEsIDAsIDEwMCk7XG5cbiAgICBjb25zdCBzZXNzaW9uSW5mbyA9IFNFU1NJT05TW3RoaXMuc2Vzc2lvbiAtIDFdO1xuXG4gICAgaWYgKGFjdGlvbklkID09PSAnZGVidF9zZXJ2aWNlJykge1xuICAgICAgdGhpcy5lc3RhdGVzLm5vYmlsaXR5LmNyb3duTG95YWx0eSA9IGNsYW1wKHRoaXMuZXN0YXRlcy5ub2JpbGl0eS5jcm93bkxveWFsdHkgKyA4LCAwLCAxMDApO1xuICAgICAgdGhpcy5lc3RhdGVzLmNvbW1vbnMuZnJ1c3RyYXRpb24gPSBjbGFtcCh0aGlzLmVzdGF0ZXMuY29tbW9ucy5mcnVzdHJhdGlvbiArIDgsIDAsIDEwMCk7XG4gICAgICB0aGlzLnB1c2hDaHJvbmljbGUoXG4gICAgICAgICdSb3lhbCBDcmVkaXRvcnMgUGFpZCcsXG4gICAgICAgICdUcmVhc3VyeSBzb2x2ZW5jeSBzdGVhZGllcywgYnV0IHVyYmFuIHRheGVzIHRpZ2h0ZW4gYW5kIFBhcmlzIGJha2VyaWVzIHJhaXNlIGxvYWYgcHJpY2VzLicsXG4gICAgICAgICduZXV0cmFsJ1xuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKGFjdGlvbklkID09PSAnYnJlYWRfc3Vic2lkeScpIHtcbiAgICAgIHRoaXMuZXN0YXRlcy5jb21tb25zLmZydXN0cmF0aW9uID0gY2xhbXAodGhpcy5lc3RhdGVzLmNvbW1vbnMuZnJ1c3RyYXRpb24gLSAxMiwgMCwgMTAwKTtcbiAgICAgIHRoaXMuZXN0YXRlcy5jb21tb25zLmNyb3duTG95YWx0eSA9IGNsYW1wKHRoaXMuZXN0YXRlcy5jb21tb25zLmNyb3duTG95YWx0eSArIDgsIDAsIDEwMCk7XG4gICAgICB0aGlzLnB1c2hDaHJvbmljbGUoXG4gICAgICAgICdHcmFpbiBDb252b3lzIEVudGVyIFBhcmlzJyxcbiAgICAgICAgJ1N1YnNpZGl6ZWQgZmxvdXIgbG93ZXJzIGxvYWYgcHJpY2VzIGFuZCBjYWxtcyBodW5ncnkgcXVldWVzIGFjcm9zcyB0aGUgZmF1Ym91cmdzLicsXG4gICAgICAgICd0cnVjZSdcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmIChhY3Rpb25JZCA9PT0gJ21vZGVyYXRlX3RydWNlJykge1xuICAgICAgdGhpcy50cnVjZU1vbWVudHVtID0gY2xhbXAodGhpcy50cnVjZU1vbWVudHVtICsgMjIsIDAsIDEwMCk7XG4gICAgICB0aGlzLmVzdGF0ZXMuY2xlcmd5LnJlZm9ybVN1cHBvcnQgPSBjbGFtcCh0aGlzLmVzdGF0ZXMuY2xlcmd5LnJlZm9ybVN1cHBvcnQgKyAxMiwgMCwgMTAwKTtcbiAgICAgIHRoaXMuZXN0YXRlcy5ub2JpbGl0eS5yZWZvcm1TdXBwb3J0ID0gY2xhbXAodGhpcy5lc3RhdGVzLm5vYmlsaXR5LnJlZm9ybVN1cHBvcnQgKyAxMCwgMCwgMTAwKTtcbiAgICAgIHRoaXMuZXN0YXRlcy5jb21tb25zLmZydXN0cmF0aW9uID0gY2xhbXAodGhpcy5lc3RhdGVzLmNvbW1vbnMuZnJ1c3RyYXRpb24gLSAxNCwgMCwgMTAwKTtcbiAgICAgIGlmICh0aGlzLmVzdGF0ZXMuY29tbW9ucy5jb21tdW5lRGVwdXRpZXMgPiAwKSB7XG4gICAgICAgIHRoaXMuZXN0YXRlcy5jb21tb25zLmNvbW11bmVEZXB1dGllcyA9IE1hdGgubWF4KFxuICAgICAgICAgIDAsXG4gICAgICAgICAgdGhpcy5lc3RhdGVzLmNvbW1vbnMuY29tbXVuZURlcHV0aWVzIC0gMTQwXG4gICAgICAgICk7XG4gICAgICAgIGlmICh0aGlzLmVzdGF0ZXMuY29tbW9ucy5jb21tdW5lRGVwdXRpZXMgPT09IDApIHtcbiAgICAgICAgICB0aGlzLmNvbW11bmVBY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5wdXNoQ2hyb25pY2xlKFxuICAgICAgICAnTW9kZXJhdGUgRGVsZWdhdGVzIEJyb2tlciBUcnVjZScsXG4gICAgICAgICdDb25zdGl0dXRpb25hbCBlbnZveXMgc2h1dHRsZSBiZXR3ZWVuIHRoZSBUaGlyZCBFc3RhdGUgYW5kIHRoZSBSb3lhbCBEYWlzLCBjb29saW5nIHRlbnNpb25zIGFuZCBkcmF3aW5nIGRlcHV0aWVzIGJhY2sgdG8gdGhlIGhhbGwuJyxcbiAgICAgICAgJ3RydWNlJ1xuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdCgndHJ1Y2VFbnZveURpc3BhdGNoZWQnLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICAgIH0gZWxzZSBpZiAoYWN0aW9uSWQgPT09ICdsb2JieV9yZWZvcm0nKSB7XG4gICAgICB0aGlzLmVzdGF0ZXMuY2xlcmd5LnJlZm9ybVN1cHBvcnQgPSBjbGFtcCh0aGlzLmVzdGF0ZXMuY2xlcmd5LnJlZm9ybVN1cHBvcnQgKyAxOCwgMCwgMTAwKTtcbiAgICAgIHRoaXMuZXN0YXRlcy5ub2JpbGl0eS5yZWZvcm1TdXBwb3J0ID0gY2xhbXAodGhpcy5lc3RhdGVzLm5vYmlsaXR5LnJlZm9ybVN1cHBvcnQgKyAxNCwgMCwgMTAwKTtcbiAgICAgIHRoaXMuZXN0YXRlcy5jb21tb25zLmZydXN0cmF0aW9uID0gY2xhbXAodGhpcy5lc3RhdGVzLmNvbW1vbnMuZnJ1c3RyYXRpb24gLSA0LCAwLCAxMDApO1xuICAgICAgdGhpcy5wdXNoQ2hyb25pY2xlKFxuICAgICAgICAnUGFyaXNoIFByaWVzdHMgJiBMaWJlcmFsIE5vYmxlcyBTd2F5ZWQnLFxuICAgICAgICBgUmVmb3JtaXN0IHNwZWVjaGVzIGluICR7c2Vzc2lvbkluZm8ubW9udGhMYWJlbH0gd2luIG92ZXIgd2F2ZXJpbmcgRmlyc3QgYW5kIFNlY29uZCBFc3RhdGUgZGVwdXRpZXMuYCxcbiAgICAgICAgJ3JlZm9ybSdcbiAgICAgICk7XG4gICAgfVxuXG4gICAgdGhpcy5jaGVja0ltbWVkaWF0ZUVuZGluZ3MoKTtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5nZXRTbmFwc2hvdCgpO1xuICAgIHRoaXMuZW1pdCgnYWN0aW9uUGVyZm9ybWVkJywgeyBhY3Rpb25JZCwgc25hcHNob3Q6IHNuYXAgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCBzbmFwKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBjYWxsVm90ZShwcm9wb3NhbElkOiBQcm9wb3NhbElkKTogVm90ZVRhbGx5IHwgbnVsbCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IHByb3Bvc2FsID0gUFJPUE9TQUxTLmZpbmQoKHApID0+IHAuaWQgPT09IHByb3Bvc2FsSWQpO1xuICAgIGlmICghcHJvcG9zYWwpIHJldHVybiBudWxsO1xuXG4gICAgY29uc3QgdGFsbHkgPSB0aGlzLnByZXZpZXdWb3RlKHByb3Bvc2FsSWQpO1xuICAgIGxldCBmbGFzaEV2ZW50OiBSZWZvcm1GbGFzaEV2ZW50IHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGNvbW11bmVUcmlnZ2VyZWROb3cgPSBmYWxzZTtcblxuICAgIGlmIChwcm9wb3NhbElkID09PSAndm90ZV9ieV9oZWFkJykge1xuICAgICAgaWYgKHRhbGx5LnBhc3NlZCkge1xuICAgICAgICB0aGlzLnZvdGluZ1J1bGUgPSAnaGVhZCc7XG4gICAgICAgIHRoaXMucGFzc2VkUHJvcG9zYWxzLmFkZCgndm90ZV9ieV9oZWFkJyk7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gY2xhbXAodGhpcy51bnJlc3QgLSAxNCwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy50cnVjZU1vbWVudHVtID0gY2xhbXAodGhpcy50cnVjZU1vbWVudHVtICsgMjUsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuZXN0YXRlcy5jb21tb25zLmZydXN0cmF0aW9uID0gY2xhbXAodGhpcy5lc3RhdGVzLmNvbW1vbnMuZnJ1c3RyYXRpb24gLSAyNiwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5lc3RhdGVzLmNvbW1vbnMuY29tbXVuZURlcHV0aWVzID0gMDtcbiAgICAgICAgdGhpcy5jb21tdW5lQWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMucHVzaENocm9uaWNsZShcbiAgICAgICAgICAnRGVjcmVlIFBhc3NlZDogVm90aW5nIGJ5IEhlYWQhJyxcbiAgICAgICAgICAnVGhlIEVzdGF0ZXMgdW5pdGUgaW50byBvbmUgZGVsaWJlcmF0aXZlIGNoYW1iZXIgb2YgMSwyMDAgdm9pY2VzLiBUaGUgMi10by0xIHByaXZpbGVnZSBibG9jayBpcyBicm9rZW4uJyxcbiAgICAgICAgICAncmVmb3JtJ1xuICAgICAgICApO1xuICAgICAgICBmbGFzaEV2ZW50ID0ge1xuICAgICAgICAgIHRpdGxlOiAnREVDUkVFIE9GIEpPSU5UIFJFUFJFU0VOVEFUSU9OJyxcbiAgICAgICAgICBzdWJ0aXRsZTogJ1ZPVElORyBCWSBIRUFEIEVOQUNURUQgXHUwMEI3IDEsMjAwIERFUFVUSUVTIFVOSVRFRCcsXG4gICAgICAgICAgZGV0YWlsOlxuICAgICAgICAgICAgJ1RoZSBUaGlyZCBFc3RhdGUsIHJlcHJlc2VudGluZyA5OCUgb2YgRnJhbmNlLCBub3cgY2FzdHMgaW5kaXZpZHVhbCBiYWxsb3RzIGFsb25nc2lkZSByZWZvcm1pc3QgQ2xlcmd5IGFuZCBOb2JpbGl0eS4nLFxuICAgICAgICB9O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy51bnJlc3QgPSBjbGFtcCh0aGlzLnVucmVzdCArIDE0LCAwLCAxMDApO1xuICAgICAgICB0aGlzLmVzdGF0ZXMuY29tbW9ucy5mcnVzdHJhdGlvbiA9IGNsYW1wKHRoaXMuZXN0YXRlcy5jb21tb25zLmZydXN0cmF0aW9uICsgMjIsIDAsIDEwMCk7XG4gICAgICAgIGNvbW11bmVUcmlnZ2VyZWROb3cgPSB0aGlzLmVzY2FsYXRlQ29tbXVuZShcbiAgICAgICAgICAxNTAsXG4gICAgICAgICAgJ09yZGVyIERlYWRsb2NrIFNwYXJrcyBXYWxrb3V0JyxcbiAgICAgICAgICAnT3V0dm90ZWQgMi10by0xIGJ5IENsZXJneSBhbmQgTm9iaWxpdHksIGFuZ3J5IFRoaXJkIEVzdGF0ZSBkZXB1dGllcyBzdG9ybSBvdXQgdG8gZm9ybSBhIFJldm9sdXRpb25hcnkgQ29tbXVuZS4nXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChwcm9wb3NhbElkID09PSAndW5pdmVyc2FsX2xhbmRfdGF4Jykge1xuICAgICAgaWYgKHRhbGx5LnBhc3NlZCkge1xuICAgICAgICB0aGlzLnBhc3NlZFByb3Bvc2Fscy5hZGQoJ3VuaXZlcnNhbF9sYW5kX3RheCcpO1xuICAgICAgICB0aGlzLnRyZWFzdXJ5ID0gY2xhbXAodGhpcy50cmVhc3VyeSArIDI4LCAwLCAxMDApO1xuICAgICAgICB0aGlzLnVucmVzdCA9IGNsYW1wKHRoaXMudW5yZXN0IC0gMTAsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuYnJlYWRQcmljZSA9IGNsYW1wKHRoaXMuYnJlYWRQcmljZSAtIDIsIDYsIDI2KTtcbiAgICAgICAgdGhpcy50cnVjZU1vbWVudHVtID0gY2xhbXAodGhpcy50cnVjZU1vbWVudHVtICsgMjAsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuZXN0YXRlcy5ub2JpbGl0eS5jcm93bkxveWFsdHkgPSBjbGFtcCh0aGlzLmVzdGF0ZXMubm9iaWxpdHkuY3Jvd25Mb3lhbHR5IC0gOCwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5lc3RhdGVzLmNvbW1vbnMuZnJ1c3RyYXRpb24gPSBjbGFtcCh0aGlzLmVzdGF0ZXMuY29tbW9ucy5mcnVzdHJhdGlvbiAtIDE4LCAwLCAxMDApO1xuICAgICAgICB0aGlzLnB1c2hDaHJvbmljbGUoXG4gICAgICAgICAgJ0RlY3JlZSBQYXNzZWQ6IFVuaXZlcnNhbCBMYW5kIFRheCEnLFxuICAgICAgICAgICdGZXVkYWwgdGF4IGV4ZW1wdGlvbnMgZmFsbC4gQWxsIFRocmVlIEVzdGF0ZXMgY29udHJpYnV0ZSBlcXVpdGFibHksIHJlc2N1aW5nIHRoZSBSb3lhbCBUcmVhc3VyeSBmcm9tIGRlZmF1bHQuJyxcbiAgICAgICAgICAncmVmb3JtJ1xuICAgICAgICApO1xuICAgICAgICBmbGFzaEV2ZW50ID0ge1xuICAgICAgICAgIHRpdGxlOiAnQ0hBUlRFUiBPRiBGSVNDQUwgRVFVQUxJVFknLFxuICAgICAgICAgIHN1YnRpdGxlOiAnVU5JVkVSU0FMIExBTkQgVEFYIFJBVElGSUVEIEJZIFRIRSBBU1NFTUJMWScsXG4gICAgICAgICAgZGV0YWlsOlxuICAgICAgICAgICAgJ1ByaXZpbGVnZWQgZXN0YXRlcyB5aWVsZCB0aGVpciBhbmNpZW50IHRheCBleGVtcHRpb25zLCByZXBsZW5pc2hpbmcgdGhlIFJveWFsIFRyZWFzdXJ5IGFuZCBzdGFiaWxpemluZyBncmFpbiBtYXJrZXRzLicsXG4gICAgICAgIH07XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnRyZWFzdXJ5ID0gY2xhbXAodGhpcy50cmVhc3VyeSAtIDgsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gY2xhbXAodGhpcy51bnJlc3QgKyAxNSwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5lc3RhdGVzLmNvbW1vbnMuZnJ1c3RyYXRpb24gPSBjbGFtcCh0aGlzLmVzdGF0ZXMuY29tbW9ucy5mcnVzdHJhdGlvbiArIDIwLCAwLCAxMDApO1xuICAgICAgICBjb21tdW5lVHJpZ2dlcmVkTm93ID0gdGhpcy5lc2NhbGF0ZUNvbW11bmUoXG4gICAgICAgICAgMTQwLFxuICAgICAgICAgICdUYXggUmVmb3JtIERlZmVhdGVkIGJ5IFByaXZpbGVnZScsXG4gICAgICAgICAgJ1JlZnVzYWwgdG8gdGF4IG5vYmxlIGFuZCBjbGVyaWNhbCBlc3RhdGVzIGRlZXBlbnMgcm95YWwgaW5zb2x2ZW5jeSBhbmQgZHJpdmVzIENvbW1vbnMgZGVwdXRpZXMgaW50byB0aGUgUmV2b2x1dGlvbmFyeSBDb21tdW5lLidcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHByb3Bvc2FsSWQgPT09ICdicmVhZF9wcmljZV9jYXAnKSB7XG4gICAgICBpZiAodGFsbHkucGFzc2VkKSB7XG4gICAgICAgIHRoaXMucGFzc2VkUHJvcG9zYWxzLmFkZCgnYnJlYWRfcHJpY2VfY2FwJyk7XG4gICAgICAgIHRoaXMuYnJlYWRQcmljZSA9IGNsYW1wKHRoaXMuYnJlYWRQcmljZSAtIDQsIDYsIDI2KTtcbiAgICAgICAgdGhpcy51bnJlc3QgPSBjbGFtcCh0aGlzLnVucmVzdCAtIDE0LCAwLCAxMDApO1xuICAgICAgICB0aGlzLnRyZWFzdXJ5ID0gY2xhbXAodGhpcy50cmVhc3VyeSAtIDksIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuZXN0YXRlcy5jb21tb25zLmZydXN0cmF0aW9uID0gY2xhbXAodGhpcy5lc3RhdGVzLmNvbW1vbnMuZnJ1c3RyYXRpb24gLSAxMiwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy5wdXNoQ2hyb25pY2xlKFxuICAgICAgICAgICdFbWVyZ2VuY3kgR3JhaW4gRGVjcmVlIEVuYWN0ZWQnLFxuICAgICAgICAgICdGaXhlZCBsb2FmIGNlaWxpbmdzIGFuZCBwcm92aW5jaWFsIGdyYWluIGNvbnZveXMgYnJpbmcgaW1tZWRpYXRlIHJlbGllZiB0byBQYXJpc2lhbiBmYW1pbGllcy4nLFxuICAgICAgICAgICd0cnVjZSdcbiAgICAgICAgKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuYnJlYWRQcmljZSA9IGNsYW1wKHRoaXMuYnJlYWRQcmljZSArIDIsIDYsIDI2KTtcbiAgICAgICAgdGhpcy51bnJlc3QgPSBjbGFtcCh0aGlzLnVucmVzdCArIDEyLCAwLCAxMDApO1xuICAgICAgICB0aGlzLmVzdGF0ZXMuY29tbW9ucy5mcnVzdHJhdGlvbiA9IGNsYW1wKHRoaXMuZXN0YXRlcy5jb21tb25zLmZydXN0cmF0aW9uICsgMTQsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMucHVzaENocm9uaWNsZShcbiAgICAgICAgICAnR3JhaW4gRGVjcmVlIEJsb2NrZWQnLFxuICAgICAgICAgICdMb2FmIHByaWNlcyBzdXJnZSBwYXN0IHdvcmtlciB3YWdlczsgYW5ncnkgY3Jvd2RzIGdhdGhlciBhbG9uZyB0aGUgUnVlIFNhaW50LUFudG9pbmUuJyxcbiAgICAgICAgICAnY3Jpc2lzJ1xuICAgICAgICApO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAocHJvcG9zYWxJZCA9PT0gJ2Nyb3duX2xvY2tvdXQnKSB7XG4gICAgICBpZiAodGFsbHkucGFzc2VkKSB7XG4gICAgICAgIHRoaXMudHJlYXN1cnkgPSBjbGFtcCh0aGlzLnRyZWFzdXJ5ICsgMTgsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMudW5yZXN0ID0gY2xhbXAodGhpcy51bnJlc3QgKyAyNCwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy50cnVjZU1vbWVudHVtID0gY2xhbXAodGhpcy50cnVjZU1vbWVudHVtIC0gMjUsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuZXN0YXRlcy5jb21tb25zLmZydXN0cmF0aW9uID0gY2xhbXAodGhpcy5lc3RhdGVzLmNvbW1vbnMuZnJ1c3RyYXRpb24gKyAzNCwgMCwgMTAwKTtcbiAgICAgICAgdGhpcy50ZW5uaXNDb3VydE9hdGggPSB0cnVlO1xuICAgICAgICBjb21tdW5lVHJpZ2dlcmVkTm93ID0gdGhpcy5lc2NhbGF0ZUNvbW11bmUoXG4gICAgICAgICAgMjYwLFxuICAgICAgICAgICdUaGUgVGVubmlzIENvdXJ0IE9hdGghJyxcbiAgICAgICAgICAnTG9ja2VkIG91dCBvZiB0aGUgaGFsbCBieSByb3lhbCBndWFyZHMsIFRoaXJkIEVzdGF0ZSBkZXB1dGllcyBicmVhayBpbnRvIHRoZSBKZXUgZGUgUGF1bWUgYW5kIHN3ZWFyIG5ldmVyIHRvIHNlcGFyYXRlIHVudGlsIEZyYW5jZSBoYXMgYSBjb25zdGl0dXRpb24hJ1xuICAgICAgICApO1xuICAgICAgICBmbGFzaEV2ZW50ID0ge1xuICAgICAgICAgIHRpdGxlOiAnVEhFIFRFTk5JUyBDT1VSVCBPQVRIJyxcbiAgICAgICAgICBzdWJ0aXRsZTogJ0xPQ0tFRCBPVVQgREVQVVRJRVMgRk9STSBBIFJFVk9MVVRJT05BUlkgQ09NTVVORScsXG4gICAgICAgICAgZGV0YWlsOlxuICAgICAgICAgICAgJ1JlZnVzZWQgZW50cnkgdG8gdGhlIFNhbGxlIGRlcyBNZW51cy1QbGFpc2lycywgZGVwdXRpZXMgdm93IHRvIGRyYWZ0IGEgY29uc3RpdHV0aW9uIGFzIFBhcmlzIGFybXMgaXRzZWxmLicsXG4gICAgICAgICAgaXNDcmlzaXM6IHRydWUsXG4gICAgICAgIH07XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnRyZWFzdXJ5ID0gY2xhbXAodGhpcy50cmVhc3VyeSAtIDYsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMuZXN0YXRlcy5jb21tb25zLnJlZm9ybVN1cHBvcnQgPSBjbGFtcCh0aGlzLmVzdGF0ZXMuY29tbW9ucy5yZWZvcm1TdXBwb3J0ICsgMTAsIDAsIDEwMCk7XG4gICAgICAgIHRoaXMucHVzaENocm9uaWNsZShcbiAgICAgICAgICAnTG9ja291dCBPcmRlciBSZXNjaW5kZWQnLFxuICAgICAgICAgICdSb3lhbCBndWFyZHMgc3RhbmQgZG93biBhcyBkZXB1dGllcyByZWZ1c2UgdG8gZGlzcGVyc2UsIGtlZXBpbmcgdGhlIGNoYW1iZXIgb3Blbi4nLFxuICAgICAgICAgICduZXV0cmFsJ1xuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEVuZC1vZi1zZXNzaW9uIGhpc3RvcmljYWwgZHJpZnQgKGRlYnQgaW50ZXJlc3QgKyBicmVhZCBpbmZsYXRpb24gcHJlc3N1cmUgKyBjb21tdW5lIGFnaXRhdGlvbilcbiAgICB0aGlzLmFwcGx5U2Vzc2lvbkRyaWZ0KCk7XG5cbiAgICBjb25zdCBlbmRlZCA9IHRoaXMuY2hlY2tJbW1lZGlhdGVFbmRpbmdzKCk7XG4gICAgaWYgKCFlbmRlZCkge1xuICAgICAgaWYgKHRoaXMuc2Vzc2lvbiA+PSBNQVhfU0VTU0lPTlMpIHtcbiAgICAgICAgdGhpcy5yZXNvbHZlRmluYWxTZXNzaW9uT3V0Y29tZSgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zZXNzaW9uICs9IDE7XG4gICAgICAgIHRoaXMuYWN0aW9uc0xlZnQgPSBNQVhfQUNUSU9OU19QRVJfU0VTU0lPTjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBzbmFwID0gdGhpcy5nZXRTbmFwc2hvdCgpO1xuICAgIHRoaXMuZW1pdCgndm90ZVJlc29sdmVkJywgeyBwcm9wb3NhbElkLCB0YWxseSwgc25hcHNob3Q6IHNuYXAgfSk7XG4gICAgaWYgKGNvbW11bmVUcmlnZ2VyZWROb3cpIHtcbiAgICAgIHRoaXMuZW1pdCgnY29tbXVuZUVzY2FsYXRlZCcsIHNuYXApO1xuICAgIH1cbiAgICBpZiAoZmxhc2hFdmVudCkge1xuICAgICAgdGhpcy5lbWl0KCdyZWZvcm1GbGFzaCcsIGZsYXNoRXZlbnQpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHNuYXApO1xuICAgIHJldHVybiB0YWxseTtcbiAgfVxuXG4gIHByaXZhdGUgZXNjYWxhdGVDb21tdW5lKGFkZERlcHV0aWVzOiBudW1iZXIsIGhlYWRsaW5lOiBzdHJpbmcsIGRldGFpbDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcHJldiA9IHRoaXMuZXN0YXRlcy5jb21tb25zLmNvbW11bmVEZXB1dGllcztcbiAgICB0aGlzLmVzdGF0ZXMuY29tbW9ucy5jb21tdW5lRGVwdXRpZXMgPSBjbGFtcChwcmV2ICsgYWRkRGVwdXRpZXMsIDAsIDQyMCk7XG4gICAgaWYgKHRoaXMuZXN0YXRlcy5jb21tb25zLmNvbW11bmVEZXB1dGllcyA+PSAxMjApIHtcbiAgICAgIHRoaXMuY29tbXVuZUFjdGl2ZSA9IHRydWU7XG4gICAgfVxuICAgIGlmICh0aGlzLmVzdGF0ZXMuY29tbW9ucy5jb21tdW5lRGVwdXRpZXMgPj0gMjIwICYmICF0aGlzLnRlbm5pc0NvdXJ0T2F0aCkge1xuICAgICAgdGhpcy50ZW5uaXNDb3VydE9hdGggPSB0cnVlO1xuICAgIH1cbiAgICB0aGlzLnB1c2hDaHJvbmljbGUoaGVhZGxpbmUsIGRldGFpbCwgJ2NyaXNpcycpO1xuICAgIHJldHVybiB0aGlzLmVzdGF0ZXMuY29tbW9ucy5jb21tdW5lRGVwdXRpZXMgPiBwcmV2O1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseVNlc3Npb25EcmlmdCgpOiB2b2lkIHtcbiAgICAvLyBEZWJ0IHNlcnZpY2luZyBkcmFpbiB1bmxlc3MgVW5pdmVyc2FsIExhbmQgVGF4IGhhcyBwYXNzZWRcbiAgICBjb25zdCBkZWJ0RHJhaW4gPSB0aGlzLnBhc3NlZFByb3Bvc2Fscy5oYXMoJ3VuaXZlcnNhbF9sYW5kX3RheCcpID8gMiA6IDc7XG4gICAgdGhpcy50cmVhc3VyeSA9IGNsYW1wKHRoaXMudHJlYXN1cnkgLSBkZWJ0RHJhaW4sIDAsIDEwMCk7XG5cbiAgICAvLyBTZWFzb25hbCBncmFpbiBzY2FyY2l0eSBwdXNoZXMgYnJlYWQgcHJpY2UgdXAgc2xpZ2h0bHkgdW5sZXNzIGNhcHBlZFxuICAgIGNvbnN0IGJyZWFkRHJpZnQgPSB0aGlzLnBhc3NlZFByb3Bvc2Fscy5oYXMoJ2JyZWFkX3ByaWNlX2NhcCcpID8gMCA6IDE7XG4gICAgdGhpcy5icmVhZFByaWNlID0gY2xhbXAodGhpcy5icmVhZFByaWNlICsgYnJlYWREcmlmdCwgNiwgMjYpO1xuICAgIHRoaXMuYnJlYWRIaXN0b3J5LnB1c2godGhpcy5icmVhZFByaWNlKTtcblxuICAgIC8vIEhpZ2ggYnJlYWQgcHJpY2VzICYgYWN0aXZlIFJldm9sdXRpb25hcnkgQ29tbXVuZSBmdWVsIFBhcmlzIHVucmVzdFxuICAgIGxldCB1bnJlc3REcmlmdCA9IDA7XG4gICAgaWYgKHRoaXMuYnJlYWRQcmljZSA+PSAxNSkgdW5yZXN0RHJpZnQgKz0gODtcbiAgICBlbHNlIGlmICh0aGlzLmJyZWFkUHJpY2UgPj0gMTIpIHVucmVzdERyaWZ0ICs9IDM7XG4gICAgZWxzZSBpZiAodGhpcy5icmVhZFByaWNlIDw9IDkpIHVucmVzdERyaWZ0IC09IDQ7XG5cbiAgICBpZiAodGhpcy5jb21tdW5lQWN0aXZlKSB7XG4gICAgICB1bnJlc3REcmlmdCArPSA3O1xuICAgIH1cbiAgICBpZiAodGhpcy5lc3RhdGVzLmNvbW1vbnMuZnJ1c3RyYXRpb24gPj0gNzAgJiYgIXRoaXMuY29tbXVuZUFjdGl2ZSkge1xuICAgICAgdGhpcy5lc2NhbGF0ZUNvbW11bmUoXG4gICAgICAgIDEzMCxcbiAgICAgICAgJ0RlcHV0aWVzIFdhbGsgT3V0IHRvIEZvcm0gQ29tbXVuZScsXG4gICAgICAgICdFeGhhdXN0ZWQgYnkgZGVsYXkgYW5kIGh1bmdlciBpbiBQYXJpcywgVGhpcmQgRXN0YXRlIGRlbGVnYXRlcyBlc3RhYmxpc2ggYSByaXZhbCBSZXZvbHV0aW9uYXJ5IENvbW11bmUuJ1xuICAgICAgKTtcbiAgICB9XG4gICAgdGhpcy51bnJlc3QgPSBjbGFtcCh0aGlzLnVucmVzdCArIHVucmVzdERyaWZ0LCAwLCAxMDApO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0ltbWVkaWF0ZUVuZGluZ3MoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB0cnVlO1xuXG4gICAgaWYgKHRoaXMudW5yZXN0ID49IDEwMCkge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKFxuICAgICAgICAnYmFzdGlsbGUnLFxuICAgICAgICAnVEhFIEJBU1RJTExFIFVQUklTSU5HJyxcbiAgICAgICAgJ09uIHRoZSBzdHJlZXRzIG9mIFBhcmlzLCBzdGFydmF0aW9uIGFuZCBjb25zdGl0dXRpb25hbCBkZWFkbG9jayBpZ25pdGUgb3BlbiByZXZvbHV0aW9uLiBDcm93ZHMgc3Rvcm0gdGhlIEJhc3RpbGxlIGZvcnRyZXNzLCBzd2VlcGluZyBhd2F5IHRoZSBFc3RhdGVzLUdlbmVyYWwgYW5kIHRoZSBPbGQgUmVnaW1lLidcbiAgICAgICk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHRoaXMudHJlYXN1cnkgPD0gMCkge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKFxuICAgICAgICAnYmFua3J1cHRjeScsXG4gICAgICAgICdST1lBTCBCQU5LUlVQVENZJyxcbiAgICAgICAgJ1RoZSBSb3lhbCBUcmVhc3VyeSBkZWZhdWx0cyBvbiBpdHMgc292ZXJlaWduIGJvbmRzLiBDcmVkaXQgY29sbGFwc2VzIGFjcm9zcyBGcmFuY2UsIGJyZWFkIGNvbnZveXMgaGFsdCwgYW5kIFZlcnNhaWxsZXMgbG9zZXMgYWxsIGF1dGhvcml0eSB0byBnb3Zlcm4uJ1xuICAgICAgKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICAvLyBFYXJseSBkZWNpc2l2ZSB2aWN0b3J5IGlmIGJvdGggbWFqb3IgcmVmb3JtcyBwYXNzZWQsIHRydWNlIGlzIHN0cm9uZywgYW5kIHVucmVzdCBpcyBjYWxtXG4gICAgaWYgKFxuICAgICAgdGhpcy5wYXNzZWRQcm9wb3NhbHMuaGFzKCd2b3RlX2J5X2hlYWQnKSAmJlxuICAgICAgdGhpcy5wYXNzZWRQcm9wb3NhbHMuaGFzKCd1bml2ZXJzYWxfbGFuZF90YXgnKSAmJlxuICAgICAgdGhpcy51bnJlc3QgPD0gNDUgJiZcbiAgICAgIHRoaXMudHJlYXN1cnkgPj0gNDAgJiZcbiAgICAgIHRoaXMuc2Vzc2lvbiA+PSA0XG4gICAgKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgICdjb21wcm9taXNlJyxcbiAgICAgICAgJ0NPTlNUSVRVVElPTkFMIENPTVBST01JU0UgQUNISUVWRUQnLFxuICAgICAgICAnQnkgZW5hY3RpbmcgVm90aW5nIGJ5IEhlYWQgYW5kIHRoZSBVbml2ZXJzYWwgTGFuZCBUYXggd2hpbGUgZmVlZGluZyBQYXJpcyBhbmQgYnJva2VyaW5nIGEgbW9kZXJhdGUgdHJ1Y2UsIHlvdSBmb3JnZWQgYSBwZWFjZWZ1bCBDb25zdGl0dXRpb25hbCBDaGFydGVyIGF0IFZlcnNhaWxsZXMgd2l0aG91dCBibG9vZHNoZWQuJ1xuICAgICAgKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwcml2YXRlIHJlc29sdmVGaW5hbFNlc3Npb25PdXRjb21lKCk6IHZvaWQge1xuICAgIGNvbnN0IHJlZm9ybXNDb3VudCA9XG4gICAgICAodGhpcy5wYXNzZWRQcm9wb3NhbHMuaGFzKCd2b3RlX2J5X2hlYWQnKSA/IDEgOiAwKSArXG4gICAgICAodGhpcy5wYXNzZWRQcm9wb3NhbHMuaGFzKCd1bml2ZXJzYWxfbGFuZF90YXgnKSA/IDEgOiAwKTtcblxuICAgIGlmIChyZWZvcm1zQ291bnQgPj0gMSAmJiB0aGlzLnVucmVzdCA8IDgyICYmIHRoaXMudHJlYXN1cnkgPj0gMTUpIHtcbiAgICAgIHRoaXMuZmluaXNoR2FtZShcbiAgICAgICAgJ2NvbXByb21pc2UnLFxuICAgICAgICAnQ09OU1RJVFVUSU9OQUwgQ09NUFJPTUlTRSBBQ0hJRVZFRCcsXG4gICAgICAgIHJlZm9ybXNDb3VudCA9PT0gMlxuICAgICAgICAgID8gJ0FsbCBUaHJlZSBFc3RhdGVzIHNpZ24gdGhlIEdyYW5kIENoYXJ0ZXIgb2YgVmVyc2FpbGxlcy4gRXF1aXRhYmxlIHRheGF0aW9uIHJlc3RvcmVzIHRoZSBUcmVhc3VyeSwgYnJlYWQgZmxvd3MgdG8gUGFyaXMsIGFuZCBGcmFuY2UgZW50ZXJzIGEgY29uc3RpdHV0aW9uYWwgZXJhIGluIHBlYWNlLidcbiAgICAgICAgICA6ICdUaHJvdWdoIHN0ZWFkeSBkaXBsb21hY3kgYW5kIG1vZGVyYXRlIGVudm95cywgVmVyc2FpbGxlcyBhdmVydHMgaW1tZWRpYXRlIGNpdmlsIHdhciBhbmQgYWRvcHRzIGEgdHJhbnNpdGlvbmFsIGNvbnN0aXR1dGlvbmFsIGNvbXByb21pc2UuJ1xuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMudW5yZXN0ID49IDgyIHx8IHRoaXMuY29tbXVuZUFjdGl2ZSkge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKFxuICAgICAgICAnYmFzdGlsbGUnLFxuICAgICAgICAnVEhFIEJBU1RJTExFIFVQUklTSU5HJyxcbiAgICAgICAgJ1dpdGhvdXQgZGVjaXNpdmUgcmVwcmVzZW50YXRpb24gb3IgYnJlYWQgcmVsaWVmIGJ5IEp1bHkgMTQsIHRoZSBSZXZvbHV0aW9uYXJ5IENvbW11bmUgcmFsbGllcyBQYXJpcy4gVGhlIEJhc3RpbGxlIGZhbGxzIGFuZCB0aGUgcmV2b2x1dGlvbiBvdmVydGFrZXMgVmVyc2FpbGxlcy4nXG4gICAgICApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgICdiYW5rcnVwdGN5JyxcbiAgICAgICAgJ0ZJU0NBTCBDT0xMQVBTRSBPRiBUSEUgQ1JPV04nLFxuICAgICAgICAnU3RhbGVtYXRlIGF0IFZlcnNhaWxsZXMgbGVhdmVzIHRoZSByb3lhbCBkZWJ0IHVuc2VydmljZWQgYW5kIHByaXZpbGVnZSBpbnRhY3QuIEJ5IG1pZC1KdWx5LCB0aGUgVHJlYXN1cnkgaXMgZXhoYXVzdGVkIGFuZCB0aGUgRXN0YXRlcyBkaXNzb2x2ZSBpbiBjcmlzaXMuJ1xuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaEdhbWUoZW5kaW5nOiBFbmRpbmdUeXBlLCB0aXRsZTogc3RyaW5nLCBzdW1tYXJ5OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5lbmRpbmcgPSBlbmRpbmc7XG4gICAgdGhpcy5lbmRpbmdUaXRsZSA9IHRpdGxlO1xuICAgIHRoaXMuZW5kaW5nU3VtbWFyeSA9IHN1bW1hcnk7XG4gICAgdGhpcy5wdXNoQ2hyb25pY2xlKHRpdGxlLCBzdW1tYXJ5LCBlbmRpbmcgPT09ICdjb21wcm9taXNlJyA/ICdyZWZvcm0nIDogJ2NyaXNpcycpO1xuICAgIHRoaXMuZW1pdCgnZ2FtZU92ZXInLCB0aGlzLmdldFNuYXBzaG90KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBwdXNoQ2hyb25pY2xlKFxuICAgIGhlYWRsaW5lOiBzdHJpbmcsXG4gICAgZGV0YWlsOiBzdHJpbmcsXG4gICAgdG9uZTogQ2hyb25pY2xlRW50cnlbJ3RvbmUnXVxuICApOiB2b2lkIHtcbiAgICBjb25zdCBzID0gU0VTU0lPTlNbTWF0aC5taW4odGhpcy5zZXNzaW9uIC0gMSwgU0VTU0lPTlMubGVuZ3RoIC0gMSldO1xuICAgIHRoaXMuY2hyb25pY2xlLnVuc2hpZnQoe1xuICAgICAgc2Vzc2lvbjogdGhpcy5zZXNzaW9uLFxuICAgICAgbW9udGhMYWJlbDogcy5tb250aExhYmVsLFxuICAgICAgaGVhZGxpbmUsXG4gICAgICBkZXRhaWwsXG4gICAgICB0b25lLFxuICAgIH0pO1xuICAgIGlmICh0aGlzLmNocm9uaWNsZS5sZW5ndGggPiAxNCkge1xuICAgICAgdGhpcy5jaHJvbmljbGUubGVuZ3RoID0gMTQ7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlU2NvcmUoKTogbnVtYmVyIHtcbiAgICBjb25zdCByZWZvcm1Cb251cyA9IHRoaXMucGFzc2VkUHJvcG9zYWxzLnNpemUgKiAyNTA7XG4gICAgY29uc3Qgc29sdmVuY3lCb251cyA9IHRoaXMudHJlYXN1cnkgKiA1O1xuICAgIGNvbnN0IHBlYWNlQm9udXMgPSAoMTAwIC0gdGhpcy51bnJlc3QpICogNjtcbiAgICBjb25zdCBicmVhZEJvbnVzID0gTWF0aC5tYXgoMCwgMjAgLSB0aGlzLmJyZWFkUHJpY2UpICogMjA7XG4gICAgY29uc3QgdmljdG9yeUJvbnVzID0gdGhpcy5lbmRpbmcgPT09ICdjb21wcm9taXNlJyA/IDUwMCA6IDA7XG4gICAgcmV0dXJuIE1hdGgubWF4KDAsIE1hdGgucm91bmQocmVmb3JtQm9udXMgKyBzb2x2ZW5jeUJvbnVzICsgcGVhY2VCb251cyArIGJyZWFkQm9udXMgKyB2aWN0b3J5Qm9udXMpKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBHYW1lU25hcHNob3Qge1xuICAgIGNvbnN0IHNlc3Npb25JbmZvID0gU0VTU0lPTlNbTWF0aC5taW4odGhpcy5zZXNzaW9uIC0gMSwgU0VTU0lPTlMubGVuZ3RoIC0gMSldO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2Vzc2lvbjogdGhpcy5zZXNzaW9uLFxuICAgICAgbWF4U2Vzc2lvbnM6IE1BWF9TRVNTSU9OUyxcbiAgICAgIG1vbnRoTGFiZWw6IHNlc3Npb25JbmZvLm1vbnRoTGFiZWwsXG4gICAgICBkYXRlTGFiZWw6IHNlc3Npb25JbmZvLmRhdGVMYWJlbCxcbiAgICAgIGhpc3RvcmljYWxCcmllZjogc2Vzc2lvbkluZm8uaGlzdG9yaWNhbEJyaWVmLFxuICAgICAgdm90aW5nUnVsZTogdGhpcy52b3RpbmdSdWxlLFxuICAgICAgdHJlYXN1cnk6IHRoaXMudHJlYXN1cnksXG4gICAgICBicmVhZFByaWNlOiB0aGlzLmJyZWFkUHJpY2UsXG4gICAgICBicmVhZEhpc3Rvcnk6IFsuLi50aGlzLmJyZWFkSGlzdG9yeV0sXG4gICAgICB1bnJlc3Q6IHRoaXMudW5yZXN0LFxuICAgICAgYWN0aW9uc0xlZnQ6IHRoaXMuYWN0aW9uc0xlZnQsXG4gICAgICBtYXhBY3Rpb25zOiBNQVhfQUNUSU9OU19QRVJfU0VTU0lPTixcbiAgICAgIHBhc3NlZFByb3Bvc2FsczogQXJyYXkuZnJvbSh0aGlzLnBhc3NlZFByb3Bvc2FscyksXG4gICAgICB0ZW5uaXNDb3VydE9hdGg6IHRoaXMudGVubmlzQ291cnRPYXRoLFxuICAgICAgY29tbXVuZUFjdGl2ZTogdGhpcy5jb21tdW5lQWN0aXZlLFxuICAgICAgdHJ1Y2VNb21lbnR1bTogdGhpcy50cnVjZU1vbWVudHVtLFxuICAgICAgc2VsZWN0ZWRFc3RhdGU6IHRoaXMuc2VsZWN0ZWRFc3RhdGUsXG4gICAgICBlc3RhdGVzOiB7XG4gICAgICAgIGNsZXJneTogeyAuLi50aGlzLmVzdGF0ZXMuY2xlcmd5IH0sXG4gICAgICAgIG5vYmlsaXR5OiB7IC4uLnRoaXMuZXN0YXRlcy5ub2JpbGl0eSB9LFxuICAgICAgICBjb21tb25zOiB7IC4uLnRoaXMuZXN0YXRlcy5jb21tb25zIH0sXG4gICAgICB9LFxuICAgICAgY2hyb25pY2xlOiB0aGlzLmNocm9uaWNsZS5tYXAoKGMpID0+ICh7IC4uLmMgfSkpLFxuICAgICAgZW5kaW5nOiB0aGlzLmVuZGluZyxcbiAgICAgIGVuZGluZ1RpdGxlOiB0aGlzLmVuZGluZ1RpdGxlLFxuICAgICAgZW5kaW5nU3VtbWFyeTogdGhpcy5lbmRpbmdTdW1tYXJ5LFxuICAgICAgc2NvcmU6IHRoaXMuY29tcHV0ZVNjb3JlKCksXG4gICAgICBsaXZlczogdGhpcy5lbmRpbmcgPT09ICdub25lJyB8fCB0aGlzLmVuZGluZyA9PT0gJ2NvbXByb21pc2UnID8gMSA6IDAsXG4gICAgICBlbGFwc2VkU2ltU2Vjb25kczogdGhpcy5lbGFwc2VkU2ltU2Vjb25kcyxcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQUNUSU9OUywgUFJPUE9TQUxTIH0gZnJvbSAnLi4vZGF0YS9nYW1lRGF0YSc7XG5pbXBvcnQgdHlwZSB7IFNvdW5kQ29udHJvbGxlciB9IGZyb20gJy4uL2F1ZGlvL3NvdW5kQ29udHJvbGxlcic7XG5pbXBvcnQgdHlwZSB7IEVzdGF0ZXNTaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBBY3Rpb25JZCwgRXN0YXRlSWQsIEdhbWVTbmFwc2hvdCwgUHJvcG9zYWxJZCwgUmVmb3JtRmxhc2hFdmVudCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogRXN0YXRlc1NpbXVsYXRpb247XG4gIHByaXZhdGUgc291bmQ6IFNvdW5kQ29udHJvbGxlcjtcbiAgcHJpdmF0ZSBzZWxlY3RlZFByb3Bvc2FsSWQ6IFByb3Bvc2FsSWQgPSAndm90ZV9ieV9oZWFkJztcbiAgcHJpdmF0ZSBmbGFzaFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcblxuICAvLyBET00gZWxlbWVudHNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZFJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdhbWVvdmVyT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZmxhc2hPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBmbGFzaFRpdGxlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBmbGFzaFN1YnRpdGxlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBmbGFzaERldGFpbDogSFRNTEVsZW1lbnQ7XG5cbiAgLy8gVG9wIGJhciBlbGVtZW50c1xuICBwcml2YXRlIHNlc3Npb25MYWJlbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcnVsZUJhZGdlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0cmVhc3VyeVZhbHVlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0cmVhc3VyeUZpbGw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJyZWFkVmFsdWU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJyZWFkU3BhcmtsaW5lOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB1bnJlc3RWYWx1ZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdW5yZXN0RmlsbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYWN0aW9uc1BpcHM6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG11dGVCdG46IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRpdGxlTXV0ZUJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgLy8gUmlnaHQgZG9jayBlbGVtZW50c1xuICBwcml2YXRlIGJyaWVmVGV4dDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaW5zcGVjdG9yQm94OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBhY3Rpb25zTGlzdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcHJvcG9zYWxzTGlzdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdm90ZVByZXZpZXdCb3g6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGNhbGxWb3RlQnRuOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBjaHJvbmljbGVMaXN0OiBIVE1MRWxlbWVudDtcblxuICAvLyBHYW1lb3ZlciBlbGVtZW50c1xuICBwcml2YXRlIGVuZGluZ0JhZGdlOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmRpbmdUaXRsZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZW5kaW5nU3VtbWFyeTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZW5kaW5nU3RhdHM6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVuZGluZ0NoYXJ0OiBIVE1MRWxlbWVudDtcblxuICBjb25zdHJ1Y3RvcihzaW06IEVzdGF0ZXNTaW11bGF0aW9uLCBzb3VuZDogU291bmRDb250cm9sbGVyKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5zb3VuZCA9IHNvdW5kO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgICB0aGlzLmh1ZFJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJvb3QnKSE7XG4gICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItb3ZlcmxheScpITtcbiAgICB0aGlzLmZsYXNoT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmdyYXZpbmctZmxhc2gnKSE7XG4gICAgdGhpcy5mbGFzaFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZsYXNoLXRpdGxlJykhO1xuICAgIHRoaXMuZmxhc2hTdWJ0aXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmbGFzaC1zdWJ0aXRsZScpITtcbiAgICB0aGlzLmZsYXNoRGV0YWlsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZsYXNoLWRldGFpbCcpITtcblxuICAgIHRoaXMuc2Vzc2lvbkxhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zZXNzaW9uJykhO1xuICAgIHRoaXMucnVsZUJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1ydWxlLWJhZGdlJykhO1xuICAgIHRoaXMudHJlYXN1cnlWYWx1ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdHJlYXN1cnktdmFsJykhO1xuICAgIHRoaXMudHJlYXN1cnlGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10cmVhc3VyeS1maWxsJykhO1xuICAgIHRoaXMuYnJlYWRWYWx1ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYnJlYWQtdmFsJykhO1xuICAgIHRoaXMuYnJlYWRTcGFya2xpbmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJyZWFkLWNoYXJ0JykhO1xuICAgIHRoaXMudW5yZXN0VmFsdWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXVucmVzdC12YWwnKSE7XG4gICAgdGhpcy51bnJlc3RGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC11bnJlc3QtZmlsbCcpITtcbiAgICB0aGlzLmFjdGlvbnNQaXBzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1hY3Rpb25zLXBpcHMnKSE7XG4gICAgdGhpcy5tdXRlQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1tdXRlLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMudGl0bGVNdXRlQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW11dGUtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgICB0aGlzLmJyaWVmVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb2NrLWJyaWVmJykhO1xuICAgIHRoaXMuaW5zcGVjdG9yQm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RvY2staW5zcGVjdG9yJykhO1xuICAgIHRoaXMuYWN0aW9uc0xpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9jay1hY3Rpb25zJykhO1xuICAgIHRoaXMucHJvcG9zYWxzTGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb2NrLXByb3Bvc2FscycpITtcbiAgICB0aGlzLnZvdGVQcmV2aWV3Qm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RvY2stdm90ZS1wcmV2aWV3JykhO1xuICAgIHRoaXMuY2FsbFZvdGVCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNhbGwtdm90ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuY2hyb25pY2xlTGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb2NrLWNocm9uaWNsZScpITtcblxuICAgIHRoaXMuZW5kaW5nQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kaW5nLWJhZGdlJykhO1xuICAgIHRoaXMuZW5kaW5nVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kaW5nLXRpdGxlJykhO1xuICAgIHRoaXMuZW5kaW5nU3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmRpbmctc3VtbWFyeScpITtcbiAgICB0aGlzLmVuZGluZ1N0YXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZGluZy1zdGF0cycpITtcbiAgICB0aGlzLmVuZGluZ0NoYXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZGluZy1jaGFydCcpITtcblxuICAgIHRoaXMuYmluZFN0YXRpY0NvbnRyb2xzKCk7XG4gICAgdGhpcy5iaW5kU2ltRXZlbnRzKCk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTdGF0aWNDb250cm9scygpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIGNvbnN0IHJlc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2dhdmVsX3N0cmlrZScsIDAuODUpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG5cbiAgICByZXN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCdnYXZlbF9zdHJpa2UnLCAwLjg1KTtcbiAgICAgIHRoaXMuaGlkZUZsYXNoKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IHRvZ2dsZU11dGUgPSAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy51cGRhdGVNdXRlTGFiZWxzKG11dGVkKTtcbiAgICB9O1xuICAgIHRoaXMubXV0ZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRvZ2dsZU11dGUpO1xuICAgIHRoaXMudGl0bGVNdXRlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgdG9nZ2xlTXV0ZSk7XG4gICAgdGhpcy51cGRhdGVNdXRlTGFiZWxzKHRoaXMuc291bmQuaXNNdXRlZCgpKTtcblxuICAgIHRoaXMuY2FsbFZvdGVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2dhdmVsX3N0cmlrZScsIDAuODUpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCdhc3NlbWJseV9tdXJtdXInLCAwLjU1KTtcbiAgICAgIHRoaXMuc2ltLmNhbGxWb3RlKHRoaXMuc2VsZWN0ZWRQcm9wb3NhbElkKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZmxhc2hPdmVybGF5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5oaWRlRmxhc2goKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgKHNuYXApID0+IHRoaXMucmVuZGVyKHNuYXApKTtcbiAgICB0aGlzLnNpbS5vbignYWN0aW9uUGVyZm9ybWVkJywgKHsgYWN0aW9uSWQgfSkgPT4ge1xuICAgICAgaWYgKGFjdGlvbklkID09PSAnbW9kZXJhdGVfdHJ1Y2UnKSB7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgncXVpbGxfc2NyYXRjaCcsIDAuODIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCd3YXhfc2VhbCcsIDAuNzIpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHRoaXMuc2ltLm9uKCd2b3RlUmVzb2x2ZWQnLCAoeyB0YWxseSB9KSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkodGFsbHkucGFzc2VkID8gJ3dheF9zZWFsJyA6ICdhbGFybV9iZWxsJywgMC43OCk7XG4gICAgfSk7XG4gICAgdGhpcy5zaW0ub24oJ3JlZm9ybUZsYXNoJywgKGV2KSA9PiB7XG4gICAgICB0aGlzLnNob3dFbmdyYXZpbmdGbGFzaChldik7XG4gICAgfSk7XG4gICAgdGhpcy5zaW0ub24oJ2NvbW11bmVFc2NhbGF0ZWQnLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2FsYXJtX2JlbGwnLCAwLjc1KTtcbiAgICB9KTtcbiAgICB0aGlzLnNpbS5vbignZ2FtZU92ZXInLCAoc25hcCkgPT4ge1xuICAgICAgaWYgKHNuYXAuZW5kaW5nID09PSAnY29tcHJvbWlzZScpIHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdyZWZvcm1fY2hpbWUnLCAwLjkpO1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3F1aWxsX3NjcmF0Y2gnLCAwLjg1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnYWxhcm1fYmVsbCcsIDAuOSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZU11dGVMYWJlbHMobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBsYWJlbCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgdGhpcy5tdXRlQnRuLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ0F1ZGlvJztcbiAgICB0aGlzLm11dGVCdG4uc2V0QXR0cmlidXRlKCdhcmlhLXByZXNzZWQnLCBTdHJpbmcobXV0ZWQpKTtcbiAgICB0aGlzLnRpdGxlTXV0ZUJ0bi50ZXh0Q29udGVudCA9IGxhYmVsO1xuICAgIHRoaXMudGl0bGVNdXRlQnRuLnNldEF0dHJpYnV0ZSgnYXJpYS1wcmVzc2VkJywgU3RyaW5nKG11dGVkKSk7XG4gIH1cblxuICBwcml2YXRlIHNob3dFbmdyYXZpbmdGbGFzaChldjogUmVmb3JtRmxhc2hFdmVudCk6IHZvaWQge1xuICAgIHRoaXMuc291bmQucGxheSgncXVpbGxfc2NyYXRjaCcsIDAuOTUpO1xuICAgIGlmICghZXYuaXNDcmlzaXMpIHtcbiAgICAgIHRoaXMuc291bmQucGxheSgncmVmb3JtX2NoaW1lJywgMC44Mik7XG4gICAgfVxuICAgIHRoaXMuZmxhc2hUaXRsZS50ZXh0Q29udGVudCA9IGV2LnRpdGxlO1xuICAgIHRoaXMuZmxhc2hTdWJ0aXRsZS50ZXh0Q29udGVudCA9IGV2LnN1YnRpdGxlO1xuICAgIHRoaXMuZmxhc2hEZXRhaWwudGV4dENvbnRlbnQgPSBldi5kZXRhaWw7XG4gICAgdGhpcy5mbGFzaE92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaXMtY3Jpc2lzJywgQm9vbGVhbihldi5pc0NyaXNpcykpO1xuICAgIHRoaXMuZmxhc2hPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpO1xuICAgIHZvaWQgdGhpcy5mbGFzaE92ZXJsYXkub2Zmc2V0V2lkdGg7IC8vIHRyaWdnZXIgaW5rLXdhc2gga2V5ZnJhbWUgcmVwbGF5XG4gICAgdGhpcy5mbGFzaE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG5cbiAgICBpZiAodGhpcy5mbGFzaFRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuZmxhc2hUaW1lcik7XG4gICAgfVxuICAgIHRoaXMuZmxhc2hUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuaGlkZUZsYXNoKCk7XG4gICAgfSwgMzQwMCk7XG4gIH1cblxuICBwcml2YXRlIGhpZGVGbGFzaCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5mbGFzaFRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuZmxhc2hUaW1lcik7XG4gICAgICB0aGlzLmZsYXNoVGltZXIgPSBudWxsO1xuICAgIH1cbiAgICB0aGlzLmZsYXNoT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc25hcC5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMuaHVkUm9vdC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzbmFwLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKTtcbiAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzbmFwLnNjcmVlbiAhPT0gJ2dhbWVvdmVyJyk7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5yZW5kZXJUb3BCYXIoc25hcCk7XG4gICAgICB0aGlzLnJlbmRlckluc3BlY3RvcihzbmFwKTtcbiAgICAgIHRoaXMucmVuZGVyQWN0aW9ucyhzbmFwKTtcbiAgICAgIHRoaXMucmVuZGVyUHJvcG9zYWxzKHNuYXApO1xuICAgICAgdGhpcy5yZW5kZXJDaHJvbmljbGUoc25hcCk7XG4gICAgfSBlbHNlIGlmIChzbmFwLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5yZW5kZXJHYW1lT3ZlcihzbmFwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRvcEJhcihzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLnNlc3Npb25MYWJlbC50ZXh0Q29udGVudCA9IGAke3NuYXAubW9udGhMYWJlbH0gXHUwMEI3IFNlc3Npb24gJHtzbmFwLnNlc3Npb259LyR7c25hcC5tYXhTZXNzaW9uc31gO1xuXG4gICAgaWYgKHNuYXAudm90aW5nUnVsZSA9PT0gJ29yZGVyJykge1xuICAgICAgdGhpcy5ydWxlQmFkZ2UudGV4dENvbnRlbnQgPSAnQnkgT3JkZXIgKDItdG8tMSknO1xuICAgICAgdGhpcy5ydWxlQmFkZ2UuY2xhc3NOYW1lID0gJ3J1bGUtYmFkZ2UgcnVsZS1vcmRlcic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucnVsZUJhZGdlLnRleHRDb250ZW50ID0gJ0J5IEhlYWQgKDEsMjAwKSc7XG4gICAgICB0aGlzLnJ1bGVCYWRnZS5jbGFzc05hbWUgPSAncnVsZS1iYWRnZSBydWxlLWhlYWQnO1xuICAgIH1cblxuICAgIHRoaXMudHJlYXN1cnlWYWx1ZS50ZXh0Q29udGVudCA9IGAke3NuYXAudHJlYXN1cnl9YDtcbiAgICB0aGlzLnRyZWFzdXJ5RmlsbC5zdHlsZS53aWR0aCA9IGAke3NuYXAudHJlYXN1cnl9JWA7XG4gICAgdGhpcy50cmVhc3VyeUZpbGwuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgc25hcC50cmVhc3VyeSA8PSAyMCk7XG5cbiAgICB0aGlzLmJyZWFkVmFsdWUudGV4dENvbnRlbnQgPSBgJHtzbmFwLmJyZWFkUHJpY2V9c2A7XG4gICAgdGhpcy5icmVhZFNwYXJrbGluZS5pbm5lckhUTUwgPSB0aGlzLmJ1aWxkQnJlYWRTdmcoc25hcC5icmVhZEhpc3RvcnksIDc0LCAyNCk7XG5cbiAgICB0aGlzLnVucmVzdFZhbHVlLnRleHRDb250ZW50ID0gYCR7c25hcC51bnJlc3R9JWA7XG4gICAgdGhpcy51bnJlc3RGaWxsLnN0eWxlLndpZHRoID0gYCR7c25hcC51bnJlc3R9JWA7XG4gICAgdGhpcy51bnJlc3RGaWxsLmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIHNuYXAudW5yZXN0ID49IDcwKTtcblxuICAgIHRoaXMuYWN0aW9uc1BpcHMudGV4dENvbnRlbnQgPSBgQWN0aW9uczogJHtzbmFwLmFjdGlvbnNMZWZ0fS8ke3NuYXAubWF4QWN0aW9uc31gO1xuICAgIHRoaXMuYnJpZWZUZXh0LnRleHRDb250ZW50ID0gc25hcC5oaXN0b3JpY2FsQnJpZWY7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckluc3BlY3RvcihzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICBpZiAoc25hcC5zZWxlY3RlZEVzdGF0ZSA9PT0gJ2Nyb3duJykge1xuICAgICAgdGhpcy5pbnNwZWN0b3JCb3guaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiaW5zcC1oZWFkXCI+PHN0cm9uZz5Sb3lhbCBEYWlzIFx1MDBCNyBUaGUgQ3Jvd248L3N0cm9uZz48c3BhbiBjbGFzcz1cImluc3AtdGFnXCI+VHJ1Y2UgJHtzbmFwLnRydWNlTW9tZW50dW19JTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImluc3AtYm9keVwiPkRlYnQgbmVhcnMgZGVmYXVsdC4gTW9kZXJhdGUgZW52b3lzIGNhbiBicm9rZXIgYSBjb25zdGl0dXRpb25hbCBjb21wcm9taXNlIHdpdGhvdXQgbG9ja2luZyBvdXQgdGhlIFRoaXJkIEVzdGF0ZS48L2Rpdj5cbiAgICAgIGA7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgaWQ6IEVzdGF0ZUlkID0gc25hcC5zZWxlY3RlZEVzdGF0ZSA/PyAnY29tbW9ucyc7XG4gICAgY29uc3Qgc3QgPSBzbmFwLmVzdGF0ZXNbaWRdO1xuICAgIGNvbnN0IGNvbW11bmVOb3RlID1cbiAgICAgIHN0LmNvbW11bmVEZXB1dGllcyA+IDBcbiAgICAgICAgPyBgIFx1MDBCNyA8c3BhbiBjbGFzcz1cInRleHQtY3JpbXNvblwiPiR7c3QuY29tbXVuZURlcHV0aWVzfSBpbiBDb21tdW5lPC9zcGFuPmBcbiAgICAgICAgOiAnJztcblxuICAgIHRoaXMuaW5zcGVjdG9yQm94LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJpbnNwLWhlYWRcIj5cbiAgICAgICAgPHN0cm9uZz4ke3N0Lm5hbWV9OiAke3N0LnRpdGxlfTwvc3Ryb25nPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImluc3AtdGFnXCI+JHtzdC5kZXB1dGllcyAtIHN0LmNvbW11bmVEZXB1dGllc30gU2VhdHM8L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJpbnNwLWJvZHlcIj4ke3N0LnBvcHVsYXRpb25TaGFyZX0ke2NvbW11bmVOb3RlfSBcdTAwQjcgUmVmb3JtIFN1cHBvcnQgPGI+JHtzdC5yZWZvcm1TdXBwb3J0fSU8L2I+PC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQWN0aW9ucyhzbmFwOiBHYW1lU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGlvbnNMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IGRpc2FibGVkID0gc25hcC5hY3Rpb25zTGVmdCA8PSAwO1xuXG4gICAgZm9yIChjb25zdCBhY3Qgb2YgQUNUSU9OUykge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdwYXJjaG1lbnQtYnRuIGFjdGlvbi1idG4nO1xuICAgICAgYnRuLmRpc2FibGVkID0gZGlzYWJsZWQ7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi10aXRsZVwiPiR7YWN0LnNob3J0TGFiZWx9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1tZXRhXCI+JHthY3QuZWZmZWN0c1N1bW1hcnl9PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIGJ0bi50aXRsZSA9IGFjdC5kZXNjcmlwdGlvbjtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3BhcGVyX2NsaWNrJywgMC42NSk7XG4gICAgICAgIHRoaXMuc2ltLnBlcmZvcm1BY3Rpb24oYWN0LmlkIGFzIEFjdGlvbklkKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5hY3Rpb25zTGlzdC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUHJvcG9zYWxzKHNuYXA6IEdhbWVTbmFwc2hvdCk6IHZvaWQge1xuICAgIC8vIElmIHNlbGVjdGVkIHByb3Bvc2FsIGlzIGFscmVhZHkgcGFzc2VkICh2b3RlX2J5X2hlYWQgb3IgdW5pdmVyc2FsX2xhbmRfdGF4KSwgYXV0by1waWNrIGFuIHVucGFzc2VkIG9uZVxuICAgIGlmIChcbiAgICAgICh0aGlzLnNlbGVjdGVkUHJvcG9zYWxJZCA9PT0gJ3ZvdGVfYnlfaGVhZCcgfHxcbiAgICAgICAgdGhpcy5zZWxlY3RlZFByb3Bvc2FsSWQgPT09ICd1bml2ZXJzYWxfbGFuZF90YXgnKSAmJlxuICAgICAgc25hcC5wYXNzZWRQcm9wb3NhbHMuaW5jbHVkZXModGhpcy5zZWxlY3RlZFByb3Bvc2FsSWQpXG4gICAgKSB7XG4gICAgICBjb25zdCBuZXh0ID0gUFJPUE9TQUxTLmZpbmQoKHApID0+ICFzbmFwLnBhc3NlZFByb3Bvc2Fscy5pbmNsdWRlcyhwLmlkKSk7XG4gICAgICBpZiAobmV4dCkgdGhpcy5zZWxlY3RlZFByb3Bvc2FsSWQgPSBuZXh0LmlkO1xuICAgIH1cblxuICAgIHRoaXMucHJvcG9zYWxzTGlzdC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IHByb3Agb2YgUFJPUE9TQUxTKSB7XG4gICAgICBjb25zdCBhbHJlYWR5UGFzc2VkID1cbiAgICAgICAgKHByb3AuaWQgPT09ICd2b3RlX2J5X2hlYWQnIHx8IHByb3AuaWQgPT09ICd1bml2ZXJzYWxfbGFuZF90YXgnKSAmJlxuICAgICAgICBzbmFwLnBhc3NlZFByb3Bvc2Fscy5pbmNsdWRlcyhwcm9wLmlkKTtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPVxuICAgICAgICAncHJvcG9zYWwtdGFiJyArXG4gICAgICAgICh0aGlzLnNlbGVjdGVkUHJvcG9zYWxJZCA9PT0gcHJvcC5pZCA/ICcgc2VsZWN0ZWQnIDogJycpICtcbiAgICAgICAgKGFscmVhZHlQYXNzZWQgPyAnIHBhc3NlZCcgOiAnJyk7XG4gICAgICBidG4uZGlzYWJsZWQgPSBhbHJlYWR5UGFzc2VkO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgPHNwYW4gY2xhc3M9XCJwcm9wLW5hbWVcIj4ke3Byb3Auc2hvcnRMYWJlbH0ke2FscmVhZHlQYXNzZWQgPyAnIFx1MjcxMycgOiAnJ308L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwicHJvcC1jYXRcIj4ke3Byb3AuY2F0ZWdvcnl9PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3BhcGVyX2NsaWNrJywgMC42KTtcbiAgICAgICAgdGhpcy5zZWxlY3RlZFByb3Bvc2FsSWQgPSBwcm9wLmlkO1xuICAgICAgICB0aGlzLnJlbmRlclByb3Bvc2Fscyh0aGlzLnNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5wcm9wb3NhbHNMaXN0LmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuXG4gICAgY29uc3QgYWN0aXZlUHJvcCA9IFBST1BPU0FMUy5maW5kKChwKSA9PiBwLmlkID09PSB0aGlzLnNlbGVjdGVkUHJvcG9zYWxJZCkhO1xuICAgIGNvbnN0IHRhbGx5ID0gdGhpcy5zaW0ucHJldmlld1ZvdGUoYWN0aXZlUHJvcC5pZCk7XG4gICAgY29uc3QgdmVyZGljdENsYXNzID0gdGFsbHkucGFzc2VkID8gJ3ZlcmRpY3QtcGFzcycgOiAndmVyZGljdC1mYWlsJztcbiAgICBjb25zdCB2ZXJkaWN0VGV4dCA9IHRhbGx5LnBhc3NlZCA/ICdQUk9KRUNURUQgVE8gUEFTUycgOiAnUFJPSkVDVEVEIFRPIEZBSUwnO1xuXG4gICAgY29uc3QgcnVsZVN1bW1hcnkgPVxuICAgICAgdGFsbHkucnVsZSA9PT0gJ29yZGVyJ1xuICAgICAgICA/IGBCeSBPcmRlcjogPGI+JHt0YWxseS5vcmRlcnNGb3J9IEF5ZTwvYj4gXHUyMDEzIDxiPiR7dGFsbHkub3JkZXJzQWdhaW5zdH0gTmF5PC9iPiAoRXN0YXRlcylgXG4gICAgICAgIDogYEJ5IEhlYWQ6IDxiPiR7dGFsbHkuaGVhZHNGb3J9IEF5ZTwvYj4gXHUyMDEzIDxiPiR7dGFsbHkuaGVhZHNBZ2FpbnN0fSBOYXk8L2I+IChEZXB1dGllcylgO1xuXG4gICAgdGhpcy52b3RlUHJldmlld0JveC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwidm90ZS10aXRsZS1yb3dcIj5cbiAgICAgICAgPHN0cm9uZz4ke2FjdGl2ZVByb3AubmFtZX08L3N0cm9uZz5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ2ZXJkaWN0LXBpbGwgJHt2ZXJkaWN0Q2xhc3N9XCI+JHt2ZXJkaWN0VGV4dH08L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJ2b3RlLWRlc2NcIj4ke2FjdGl2ZVByb3AuZGVzY3JpcHRpb259PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwidm90ZS10YWxseS1yb3dcIj4ke3J1bGVTdW1tYXJ5fTwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInZvdGUtYnJlYWtkb3duXCI+XG4gICAgICAgIDxzcGFuPkkuIENsZXJneTogPGI+JHt0YWxseS5lc3RhdGVWb3Rlcy5jbGVyZ3kuZXN0YXRlQXllID8gJ0F5ZScgOiAnTmF5J308L2I+ICgke3RhbGx5LmVzdGF0ZVZvdGVzLmNsZXJneS5mb3JEZXB1dGllc30pPC9zcGFuPlxuICAgICAgICA8c3Bhbj5JSS4gTm9ibGVzOiA8Yj4ke3RhbGx5LmVzdGF0ZVZvdGVzLm5vYmlsaXR5LmVzdGF0ZUF5ZSA/ICdBeWUnIDogJ05heSd9PC9iPiAoJHt0YWxseS5lc3RhdGVWb3Rlcy5ub2JpbGl0eS5mb3JEZXB1dGllc30pPC9zcGFuPlxuICAgICAgICA8c3Bhbj5JSUkuIENvbW1vbnM6IDxiPiR7dGFsbHkuZXN0YXRlVm90ZXMuY29tbW9ucy5lc3RhdGVBeWUgPyAnQXllJyA6ICdOYXknfTwvYj4gKCR7dGFsbHkuZXN0YXRlVm90ZXMuY29tbW9ucy5mb3JEZXB1dGllc30pPC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwidm90ZS1vdXRjb21lLWhpbnRcIj4ke3RhbGx5LnBhc3NlZCA/IGFjdGl2ZVByb3AucGFzc1N1bW1hcnkgOiBhY3RpdmVQcm9wLmZhaWxTdW1tYXJ5fTwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmNhbGxWb3RlQnRuLnRleHRDb250ZW50ID0gYENhbGwgQmFsbG90IFx1MDBCNyBFbmQgU2Vzc2lvbiAke3NuYXAuc2Vzc2lvbn1gO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDaHJvbmljbGUoc25hcDogR2FtZVNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5jaHJvbmljbGVMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgZW50cnkgb2Ygc25hcC5jaHJvbmljbGUuc2xpY2UoMCwgMykpIHtcbiAgICAgIGNvbnN0IGRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgZGl2LmNsYXNzTmFtZSA9IGBjaHJvbi1pdGVtIHRvbmUtJHtlbnRyeS50b25lfWA7XG4gICAgICBkaXYuaW5uZXJIVE1MID0gYDxzdHJvbmc+JHtlbnRyeS5oZWFkbGluZX08L3N0cm9uZz4gPHNwYW4+JHtlbnRyeS5kZXRhaWx9PC9zcGFuPmA7XG4gICAgICB0aGlzLmNocm9uaWNsZUxpc3QuYXBwZW5kQ2hpbGQoZGl2KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckdhbWVPdmVyKHNuYXA6IEdhbWVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGlzVmljdG9yeSA9IHNuYXAuZW5kaW5nID09PSAnY29tcHJvbWlzZSc7XG4gICAgdGhpcy5lbmRpbmdCYWRnZS50ZXh0Q29udGVudCA9IGlzVmljdG9yeSA/ICdDT05TVElUVVRJT05BTCBWSUNUT1JZJyA6ICdISVNUT1JJQ0FMIENSSVNJUyc7XG4gICAgdGhpcy5lbmRpbmdCYWRnZS5jbGFzc05hbWUgPSBpc1ZpY3RvcnkgPyAnZW5kaW5nLWJhZGdlIHZpY3RvcnknIDogJ2VuZGluZy1iYWRnZSBkZWZlYXQnO1xuICAgIHRoaXMuZW5kaW5nVGl0bGUudGV4dENvbnRlbnQgPSBzbmFwLmVuZGluZ1RpdGxlO1xuICAgIHRoaXMuZW5kaW5nU3VtbWFyeS50ZXh0Q29udGVudCA9IHNuYXAuZW5kaW5nU3VtbWFyeTtcblxuICAgIHRoaXMuZW5kaW5nU3RhdHMuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0XCI+PHNwYW4+Um95YWwgVHJlYXN1cnk8L3NwYW4+PHN0cm9uZz4ke3NuYXAudHJlYXN1cnl9IC8gMTAwPC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRcIj48c3Bhbj5CcmVhZCBQcmljZTwvc3Bhbj48c3Ryb25nPiR7c25hcC5icmVhZFByaWNlfSBzb3VzPC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRcIj48c3Bhbj5QYXJpcyBVbnJlc3Q8L3NwYW4+PHN0cm9uZz4ke3NuYXAudW5yZXN0fSU8L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdFwiPjxzcGFuPkNocm9uaWNsZXIgU2NvcmU8L3NwYW4+PHN0cm9uZz4ke3NuYXAuc2NvcmV9PC9zdHJvbmc+PC9kaXY+XG4gICAgYDtcbiAgICB0aGlzLmVuZGluZ0NoYXJ0LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJjaGFydC1jYXB0aW9uXCI+UGFyaXMgNC1sYiBMb2FmIFByaWNlIEN1cnZlIChTcHJpbmdcdTIwMTNTdW1tZXIgMTc4OSwgaW4gc291cyk8L2Rpdj5cbiAgICAgICR7dGhpcy5idWlsZEJyZWFkU3ZnKHNuYXAuYnJlYWRIaXN0b3J5LCAzNDAsIDc0KX1cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEJyZWFkU3ZnKGhpc3Rvcnk6IG51bWJlcltdLCB3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHN0cmluZyB7XG4gICAgY29uc3QgcHRzID0gaGlzdG9yeS5sZW5ndGggPiAxID8gaGlzdG9yeSA6IFsxMCwgaGlzdG9yeVswXSA/PyAxMl07XG4gICAgY29uc3QgbWluVmFsID0gNjtcbiAgICBjb25zdCBtYXhWYWwgPSAyNDtcbiAgICBjb25zdCBwYWRYID0gNDtcbiAgICBjb25zdCBwYWRZID0gNDtcbiAgICBjb25zdCBpbm5lclcgPSB3aWR0aCAtIHBhZFggKiAyO1xuICAgIGNvbnN0IGlubmVySCA9IGhlaWdodCAtIHBhZFkgKiAyO1xuXG4gICAgY29uc3QgY29vcmRzID0gcHRzLm1hcCgodmFsLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHggPSBwYWRYICsgKGlkeCAvIE1hdGgubWF4KDEsIHB0cy5sZW5ndGggLSAxKSkgKiBpbm5lclc7XG4gICAgICBjb25zdCBub3JtID0gKE1hdGgubWF4KG1pblZhbCwgTWF0aC5taW4obWF4VmFsLCB2YWwpKSAtIG1pblZhbCkgLyAobWF4VmFsIC0gbWluVmFsKTtcbiAgICAgIGNvbnN0IHkgPSBwYWRZICsgKDEgLSBub3JtKSAqIGlubmVySDtcbiAgICAgIHJldHVybiBgJHt4LnRvRml4ZWQoMSl9LCR7eS50b0ZpeGVkKDEpfWA7XG4gICAgfSk7XG5cbiAgICBjb25zdCBsYXN0VmFsID0gcHRzW3B0cy5sZW5ndGggLSAxXTtcbiAgICBjb25zdCBzdHJva2UgPSBsYXN0VmFsID49IDE1ID8gJyM4ZTFjMWMnIDogbGFzdFZhbCA8PSAxMCA/ICcjMmI1OTNjJyA6ICcjNWEzYTFlJztcbiAgICBjb25zdCBsYXN0UGFpciA9IGNvb3Jkc1tjb29yZHMubGVuZ3RoIC0gMV0uc3BsaXQoJywnKTtcblxuICAgIHJldHVybiBgXG4gICAgICA8c3ZnIHZpZXdCb3g9XCIwIDAgJHt3aWR0aH0gJHtoZWlnaHR9XCIgd2lkdGg9XCIke3dpZHRofVwiIGhlaWdodD1cIiR7aGVpZ2h0fVwiIGNsYXNzPVwiYnJlYWQtc3ZnXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XG4gICAgICAgIDxsaW5lIHgxPVwiJHtwYWRYfVwiIHkxPVwiJHsoaGVpZ2h0ICogMC41KS50b0ZpeGVkKDEpfVwiIHgyPVwiJHt3aWR0aCAtIHBhZFh9XCIgeTI9XCIkeyhoZWlnaHQgKiAwLjUpLnRvRml4ZWQoMSl9XCIgc3Ryb2tlPVwicmdiYSg3NCw1MiwzMiwwLjIyKVwiIHN0cm9rZS1kYXNoYXJyYXk9XCIzLDJcIiBzdHJva2Utd2lkdGg9XCIxXCIvPlxuICAgICAgICA8cG9seWxpbmUgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIke3N0cm9rZX1cIiBzdHJva2Utd2lkdGg9XCIyXCIgcG9pbnRzPVwiJHtjb29yZHMuam9pbignICcpfVwiIC8+XG4gICAgICAgIDxjaXJjbGUgY3g9XCIke2xhc3RQYWlyWzBdfVwiIGN5PVwiJHtsYXN0UGFpclsxXX1cIiByPVwiM1wiIGZpbGw9XCIke3N0cm9rZX1cIiAvPlxuICAgICAgPC9zdmc+XG4gICAgYDtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdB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QkFBbUIsRUFBRSxJQUFJLENBQUM7QUFHM0MsU0FBSyxPQUFPLEtBQUssU0FBUyxNQUFNO0FBQzlCLFlBQU0sU0FBUyxLQUFLO0FBQ3BCLFVBQUksUUFBUTtBQUNWLGVBQU8saUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDakQsWUFBRSxlQUFlO0FBQUEsUUFDbkIsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGLENBQUM7QUFHRCxVQUFNLFNBQXFCO0FBQUEsTUFDekIsSUFBSSxRQUFRO0FBQ1YsY0FBTSxPQUFPLElBQUksWUFBWTtBQUM3QixlQUFPO0FBQUEsVUFDTCxRQUFRLEtBQUs7QUFBQSxVQUNiLE9BQU8sS0FBSztBQUFBLFVBQ1osT0FBTyxLQUFLO0FBQUEsVUFDWixRQUFRO0FBQUEsWUFDTixVQUFVLEtBQUs7QUFBQSxZQUNmLFlBQVksS0FBSztBQUFBLFlBQ2pCLFFBQVEsS0FBSztBQUFBLFlBQ2IsU0FBUyxLQUFLO0FBQUEsWUFDZCxZQUFZLEtBQUs7QUFBQSxZQUNqQixhQUFhLEtBQUs7QUFBQSxZQUNsQixpQkFBaUIsS0FBSztBQUFBLFlBQ3RCLGVBQWUsS0FBSztBQUFBLFlBQ3BCLFFBQVEsS0FBSztBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixZQUFJLEtBQUssT0FBTztBQUNoQixZQUFJLE9BQU8sSUFBSSxZQUFZLENBQUM7QUFBQSxNQUM5QjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksVUFBVSxJQUFJO0FBQ2xCLGFBQUssTUFBTSxNQUFNLGlCQUFpQjtBQUFBLE1BQ3BDO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxVQUFVLEtBQUs7QUFDbkIsYUFBSyxNQUFNLE9BQU8saUJBQWlCO0FBQUEsTUFDckM7QUFBQSxNQUNBLGVBQWU7QUFDYixZQUFJLGFBQWE7QUFBQSxNQUNuQjtBQUFBLE1BQ0EsY0FBYyxJQUFjO0FBQzFCLGVBQU8sSUFBSSxjQUFjLEVBQUU7QUFBQSxNQUM3QjtBQUFBLE1BQ0EsU0FBUyxJQUFnQjtBQUN2QixlQUFPLElBQUksU0FBUyxFQUFFO0FBQUEsTUFDeEI7QUFBQSxNQUNBLGNBQWM7QUFDWixlQUFPLElBQUksWUFBWTtBQUFBLE1BQ3pCO0FBQUEsSUFDRjtBQUVBLFdBQU8sT0FBTztBQUFBLEVBQ2hCO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciJdCn0K
