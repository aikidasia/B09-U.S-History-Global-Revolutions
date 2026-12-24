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

  // ../tmp/pf-build-phaser-shim-0dk4SC/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-0dk4SC/phaser-global-shim.cjs"(exports, module) {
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
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.78,
        muteStorageKey: "decree_measure_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/bgm_assembly.mp3",
        gavel_seal: "assets/audio/sfx_gavel_seal.wav",
        parchment: "assets/audio/sfx_parchment.wav",
        debate_bell: "assets/audio/sfx_debate_bell.wav",
        crisis_alert: "assets/audio/sfx_crisis_alert.wav",
        bronze_chime: "assets/audio/sfx_bronze_chime.wav",
        terror_toll: "assets/audio/sfx_terror_toll.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    play(key, volume = 0.8) {
      this.manager.unlock();
      this.manager.playSfx(key, { volume, jitter: 0.03 });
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

  // src/ChamberScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var ChamberScene = class extends import_phaser.default.Scene {
    sim;
    onOpenTab;
    onReady;
    bg;
    deskSprite;
    lawmakerSprite;
    borderMapSprite;
    clubSprites;
    highlightRings;
    badges;
    terrorVignette;
    meterGlow;
    sealSprite;
    worldW = 2048;
    worldH = 1024;
    elapsed = 0;
    boundStateChange;
    boundDecreePassed;
    boundResize;
    constructor() {
      super({ key: "ChamberScene" });
    }
    configure(sim, onOpenTab, onReady) {
      this.sim = sim;
      this.onOpenTab = onOpenTab;
      this.onReady = onReady;
    }
    preload() {
      this.load.image("chamber_bg", "assets/backgrounds/assembly_chamber.png");
      this.load.image("drafting_desk", "assets/sprites/drafting_desk.png");
      this.load.image("lawmaker", "assets/sprites/lawmaker.png");
      this.load.image("club_jacobin", "assets/sprites/club_jacobin.png");
      this.load.image("club_moderate", "assets/sprites/club_moderate.png");
      this.load.image("club_feuillant", "assets/sprites/club_feuillant.png");
      this.load.image("border_map", "assets/sprites/border_map.png");
      this.load.image("wax_seal", "assets/sprites/wax_seal.png");
    }
    create() {
      this.elapsed = 0;
      this.highlightRings = {};
      this.badges = {};
      this.bg = this.add.image(this.worldW / 2, this.worldH / 2, "chamber_bg").setDepth(0);
      this.meterGlow = this.add.graphics().setDepth(2).setAlpha(0);
      const deskX = 1024;
      const deskY = 472;
      this.deskSprite = this.add.image(deskX, deskY, "drafting_desk").setScale(0.72).setDepth(5).setInteractive({ useHandCursor: true });
      this.lawmakerSprite = this.add.image(deskX, deskY + 132, "lawmaker").setScale(0.76).setDepth(6).setInteractive({ useHandCursor: true });
      const mapX = 1520;
      const mapY = 230;
      this.borderMapSprite = this.add.image(mapX, mapY, "border_map").setScale(0.64).setDepth(5).setInteractive({ useHandCursor: true });
      const jacobinSprite = this.add.image(568, 558, "club_jacobin").setScale(0.84).setDepth(5).setInteractive({ useHandCursor: true });
      const moderateSprite = this.add.image(1024, 772, "club_moderate").setScale(0.82).setDepth(5).setInteractive({ useHandCursor: true });
      const feuillantSprite = this.add.image(1480, 558, "club_feuillant").setScale(0.84).setDepth(5).setInteractive({ useHandCursor: true });
      this.clubSprites = {
        jacobin: jacobinSprite,
        moderate: moderateSprite,
        feuillant: feuillantSprite
      };
      this.createRing("desk", deskX, deskY + 25, 195, 145, 14264150);
      this.createRing("borders", mapX, mapY, 148, 106, 13073690);
      this.createRing("jacobin", 568, 558, 118, 190, 13183550);
      this.createRing("moderate", 1024, 772, 192, 98, 2845872);
      this.createRing("feuillant", 1480, 558, 118, 190, 14264150);
      this.badges["desk"] = this.createBadge(deskX, deskY - 122, "DRAFTING DESK", "Decrees & Metric Bar");
      this.badges["borders"] = this.createBadge(mapX, mapY - 92, "FRONTIER MAP", "Borders: 74");
      this.badges["jacobin"] = this.createBadge(568, 378, "RADICAL JACOBINS", "Alignment 54%");
      this.badges["moderate"] = this.createBadge(1024, 874, "MODERATES", "Alignment 66%");
      this.badges["feuillant"] = this.createBadge(1480, 378, "FEUILLANTS", "Alignment 52%");
      const bindClickable = (obj, ringKey, tab, clubId) => {
        obj.on("pointerover", () => {
          this.highlightRings[ringKey]?.setAlpha(0.95);
          this.tweens.add({ targets: obj, scale: obj.scale * 1.04, duration: 110, ease: "Sine.easeOut" });
        });
        obj.on("pointerout", () => {
          this.updateVisualState(this.sim.state);
          const baseScale = this.getBaseScale(ringKey);
          this.tweens.add({ targets: obj, scale: baseScale, duration: 110, ease: "Sine.easeOut" });
        });
        obj.on("pointerdown", () => {
          if (this.sim.state.screen !== "playing") return;
          this.onOpenTab(tab, clubId);
        });
      };
      bindClickable(this.deskSprite, "desk", "decrees");
      bindClickable(this.lawmakerSprite, "desk", "decrees");
      bindClickable(this.borderMapSprite, "borders", "borders");
      bindClickable(jacobinSprite, "jacobin", "clubs", "jacobin");
      bindClickable(moderateSprite, "moderate", "clubs", "moderate");
      bindClickable(feuillantSprite, "feuillant", "clubs", "feuillant");
      this.sealSprite = this.add.image(deskX, deskY - 12, "wax_seal").setDepth(30).setAlpha(0).setScale(1.8);
      this.terrorVignette = this.add.graphics().setScrollFactor(0).setDepth(25).setAlpha(0);
      this.updateCameraLayout(this.scale.width, this.scale.height);
      this.boundResize = (size) => {
        this.updateCameraLayout(size.width, size.height);
      };
      this.scale.on("resize", this.boundResize);
      this.boundStateChange = (state) => this.updateVisualState(state);
      this.boundDecreePassed = () => this.playWaxSealStamp();
      this.sim.on("state:changed", this.boundStateChange);
      this.sim.on("decree:passed", this.boundDecreePassed);
      this.events.once("shutdown", () => {
        if (this.boundResize) this.scale.off("resize", this.boundResize);
        if (this.boundStateChange) this.sim.off("state:changed", this.boundStateChange);
        if (this.boundDecreePassed) this.sim.off("decree:passed", this.boundDecreePassed);
      });
      this.updateVisualState(this.sim.state);
      this.onReady?.();
    }
    getBaseScale(key) {
      switch (key) {
        case "desk":
          return 0.72;
        case "borders":
          return 0.68;
        case "moderate":
          return 0.84;
        default:
          return 0.86;
      }
    }
    createRing(key, x, y, rx, ry, color) {
      const g = this.add.graphics().setDepth(4);
      g.lineStyle(5, color, 0.95);
      g.strokeEllipse(x, y, rx * 2, ry * 2);
      g.fillStyle(color, 0.12);
      g.fillEllipse(x, y, rx * 2, ry * 2);
      g.setAlpha(0.28);
      this.highlightRings[key] = g;
    }
    createBadge(x, y, title, subtitle) {
      const container = this.add.container(x, y).setDepth(14);
      const bg = this.add.graphics();
      const label = this.add.text(0, -10, title, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#f4ebd8",
        align: "center"
      }).setOrigin(0.5);
      const sub = this.add.text(0, 12, subtitle, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#e5b96b",
        align: "center"
      }).setOrigin(0.5);
      const w = Math.max(label.width, sub.width) + 28;
      const h = 54;
      bg.fillStyle(1319229, 0.92);
      bg.fillRoundedRect(-w / 2, -h / 2, w, h, 8);
      bg.lineStyle(2.5, 12092987, 1);
      bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 8);
      container.add([bg, label, sub]);
      return { container, bg, label, sub };
    }
    redrawBadge(badge, subText, alertColor) {
      badge.sub.setText(subText);
      const w = Math.max(badge.label.width, badge.sub.width) + 28;
      const h = 54;
      badge.bg.clear();
      badge.bg.fillStyle(alertColor ?? 1319229, 0.94);
      badge.bg.fillRoundedRect(-w / 2, -h / 2, w, h, 8);
      badge.bg.lineStyle(2.5, alertColor ? 16765056 : 12092987, 1);
      badge.bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 8);
      badge.sub.setColor(alertColor ? "#fff5dc" : "#e5b96b");
    }
    updateCameraLayout(viewW, viewH) {
      const cam = this.cameras.main;
      if (!cam) return;
      const coverZoom = Math.max(viewW / this.worldW, viewH / this.worldH);
      const fitInteractiveZoom = Math.min(Math.max(320, viewW) / 1620, Math.max(240, viewH - 96) / 920);
      const zoom = Math.max(coverZoom, Math.min(1.15, fitInteractiveZoom));
      cam.setZoom(zoom);
      cam.centerOn(1024, 512);
      this.terrorVignette.clear();
      const border = Math.min(viewW, viewH) * 0.08;
      this.terrorVignette.lineStyle(border, 10165040, 0.65);
      this.terrorVignette.strokeRect(0, 0, viewW, viewH);
    }
    updateVisualState(state) {
      if (!this.badges || !this.highlightRings) return;
      const deskSub = state.activeDebate ? "BILL STALLED!" : state.metricLevel > 0 ? `Bronze Meter Mk.${state.metricLevel}` : `Reforms ${state.player.enactedReforms}/${state.player.totalReforms}`;
      this.redrawBadge(this.badges["desk"], deskSub, state.activeDebate ? 10177810 : void 0);
      this.highlightRings["desk"].setAlpha(state.activeDebate ? 0.92 : 0.35);
      const maxThreat = Math.max(...state.frontiers.map((f) => f.threat));
      this.redrawBadge(
        this.badges["borders"],
        `Security ${state.borders} \u2022 Max Threat ${maxThreat}%`,
        state.borders <= 35 || maxThreat >= 60 ? 10165040 : void 0
      );
      this.highlightRings["borders"].setAlpha(state.borders <= 35 ? 0.9 : 0.3);
      for (const id of ["jacobin", "moderate", "feuillant"]) {
        const club = state.clubs[id];
        const debating = state.activeDebate?.clubId === id;
        this.redrawBadge(
          this.badges[id],
          debating ? "STALLING BILL!" : `Alignment ${club.alignment}%`,
          debating ? 10886190 : void 0
        );
        this.highlightRings[id].setAlpha(debating ? 0.95 : 0.25);
      }
      this.meterGlow.clear();
      if (state.metricLevel > 0) {
        this.meterGlow.fillStyle(15055211, 0.22);
        this.meterGlow.fillEllipse(1024, 472, 390, 240);
        this.meterGlow.setAlpha(0.75);
      } else {
        this.meterGlow.setAlpha(0);
      }
      if (state.terrorSpiral) {
        this.terrorVignette.setAlpha(0.75);
      } else if (state.liberties < 42) {
        this.terrorVignette.setAlpha(0.32);
      } else {
        this.terrorVignette.setAlpha(0);
      }
    }
    playWaxSealStamp() {
      this.tweens.killTweensOf(this.sealSprite);
      this.sealSprite.setPosition(1024, 456).setAlpha(1).setScale(2.3).setAngle(-12);
      this.tweens.add({
        targets: this.sealSprite,
        scale: 0.78,
        angle: 0,
        duration: 210,
        ease: "Cubic.easeIn",
        onComplete: () => {
          this.cameras.main.shake(220, 8e-3);
          this.spawnSealParticles(1024, 456);
          this.tweens.add({
            targets: this.sealSprite,
            scale: 0.86,
            duration: 140,
            yoyo: true,
            ease: "Back.easeOut",
            onComplete: () => {
              this.tweens.add({
                targets: this.sealSprite,
                alpha: 0,
                delay: 950,
                duration: 450
              });
            }
          });
        }
      });
    }
    spawnSealParticles(x, y) {
      const colors = [11739188, 14264150, 16051160];
      for (let i = 0; i < 18; i++) {
        const ang = Math.PI * 2 * i / 18 + (Math.random() - 0.5) * 0.25;
        const dist = 60 + Math.random() * 90;
        const dot = this.add.circle(x, y, 4 + Math.random() * 4, colors[i % colors.length], 0.95).setDepth(29);
        this.tweens.add({
          targets: dot,
          x: x + Math.cos(ang) * dist,
          y: y + Math.sin(ang) * dist,
          alpha: 0,
          scale: 0.2,
          duration: 520 + Math.random() * 240,
          ease: "Cubic.easeOut",
          onComplete: () => dot.destroy()
        });
      }
    }
    update(_time, delta) {
      this.elapsed += delta * 1e-3;
      if (this.lawmakerSprite) {
        this.lawmakerSprite.setAngle(Math.sin(this.elapsed * 2.2) * 1.4);
      }
      const activeDebate = this.sim?.state.activeDebate;
      if (activeDebate && this.clubSprites?.[activeDebate.clubId]) {
        const sp = this.clubSprites[activeDebate.clubId];
        sp.setAngle(Math.sin(this.elapsed * 9.5) * 2.2);
        const ring = this.highlightRings[activeDebate.clubId];
        if (ring) ring.setAlpha(0.55 + Math.abs(Math.sin(this.elapsed * 5.2)) * 0.45);
      } else if (this.clubSprites) {
        for (const id of ["jacobin", "moderate", "feuillant"]) {
          this.clubSprites[id].setAngle(0);
        }
      }
      if (this.sim?.state.metricLevel && this.meterGlow) {
        this.meterGlow.setAlpha(0.45 + Math.sin(this.elapsed * 2.6) * 0.25);
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data.ts
  var SESSIONS = [
    { session: 1, yearLabel: "1789 \u2022 Summer", eraName: "Night of Abolition", coalitionPressure: 4 },
    { session: 2, yearLabel: "1789 \u2022 Autumn", eraName: "Charter of Rights", coalitionPressure: 5 },
    { session: 3, yearLabel: "1790 \u2022 Spring", eraName: "Bronze Meter Commission", coalitionPressure: 6 },
    { session: 4, yearLabel: "1790 \u2022 Autumn", eraName: "Federation & Civic Unity", coalitionPressure: 7 },
    { session: 5, yearLabel: "1791 \u2022 Spring", eraName: "Constitutional Judiciary", coalitionPressure: 10 },
    { session: 6, yearLabel: "1791 \u2022 Autumn", eraName: "Legislative Assembly", coalitionPressure: 12 },
    { session: 7, yearLabel: "1792 \u2022 Spring", eraName: "Coalition War Declared", coalitionPressure: 16 },
    { session: 8, yearLabel: "1792 \u2022 Autumn", eraName: "Defense of Valmy", coalitionPressure: 18 },
    { session: 9, yearLabel: "1793 \u2022 Spring", eraName: "Frontier & Bread Crisis", coalitionPressure: 20 },
    { session: 10, yearLabel: "1793 \u2022 Autumn", eraName: "Trial of Due Process", coalitionPressure: 19 },
    { session: 11, yearLabel: "1794 \u2022 Spring", eraName: "Standard of the Republic", coalitionPressure: 16 },
    { session: 12, yearLabel: "1794 \u2022 Autumn", eraName: "Verdict of 1794", coalitionPressure: 12 }
  ];
  function createInitialClubs() {
    return {
      jacobin: {
        id: "jacobin",
        name: "Radical Jacobins",
        shortName: "Jacobins",
        ideology: "Demand swift abolition of privilege, strong frontier defense, and bold egalitarian decrees.",
        color: "#b32034",
        alignment: 54,
        agitated: false,
        lastRemark: "Sweep away every feudal relic before foreign kings march on Paris!"
      },
      moderate: {
        id: "moderate",
        name: "Moderate Constitutionalists",
        shortName: "Moderates",
        ideology: "Champion due-process courts, rational decimal weights, and balanced constitutional liberty.",
        color: "#254a8a",
        alignment: 66,
        agitated: false,
        lastRemark: "Law and reason must outlast wartime panic."
      },
      feuillant: {
        id: "feuillant",
        name: "Feuillants",
        shortName: "Feuillants",
        ideology: "Prioritize fiscal stability, measured reform, and provincial property order.",
        color: "#b8863b",
        alignment: 52,
        agitated: false,
        lastRemark: "Hasty decrees risk emptying the treasury and alienating the provinces."
      }
    };
  }
  var LANDMARK_DECREES = [
    {
      id: "abolish_feudal",
      title: "Abolition of Feudal Dues",
      yearTag: "Aug 1789",
      category: "civic",
      minSession: 1,
      treasuryCost: 10,
      description: "End noble tithes, seigneurial tolls, and hereditary tax exemptions across France.",
      historicalNote: "Dismantled centuries of feudal privilege in a single historic Assembly session.",
      effects: {
        trust: 14,
        liberties: 10,
        treasury: 6,
        clubs: { jacobin: 14, moderate: 6, feuillant: -12 }
      },
      opposingClub: "feuillant",
      stallThreshold: 58,
      debateArgument: "Feuillant deputies protest that abrupt abolition of dues without compensation will unsettle provincial estates!"
    },
    {
      id: "declaration_rights",
      title: "Declaration of the Rights of Man & Citizen",
      yearTag: "Aug 1789",
      category: "rights",
      minSession: 1,
      treasuryCost: 12,
      description: "Enshrine equality before the law, freedom of speech, and presumption of innocence.",
      historicalNote: "Foundational charter of universal civic rights and accountable government.",
      effects: {
        trust: 12,
        liberties: 16,
        clubs: { moderate: 14, jacobin: 8, feuillant: -6 }
      },
      opposingClub: "feuillant",
      stallThreshold: 50,
      debateArgument: "Conservative deputies demand narrower suffrage clauses before ratifying the full Declaration!"
    },
    {
      id: "metric_system",
      title: "Uniform Decimal Meter & Kilogram Act",
      yearTag: "1790",
      category: "metric",
      minSession: 2,
      treasuryCost: 16,
      description: "Replace 800 local feudal weights with gleaming bronze meter bars and decimal grams.",
      historicalNote: "Unified commerce and science with a rational base-10 standard for all citizens.",
      effects: {
        trust: 10,
        liberties: 6,
        treasury: 14,
        clubs: { moderate: 14, feuillant: 8, jacobin: -5 }
      },
      opposingClub: "jacobin",
      stallThreshold: 52,
      debateArgument: "Radical benches argue that surveying meridian arcs distracts from urgent bread prices and frontier peril!"
    },
    {
      id: "due_process_courts",
      title: "Independent Due-Process Courts & Jury Trial",
      yearTag: "1791",
      category: "courts",
      minSession: 3,
      treasuryCost: 14,
      description: "Guarantee public jury trials, legal counsel, and judicial oversight against arbitrary arrest.",
      historicalNote: "Shielded citizens from secret tribunals and arbitrary wartime detention.",
      effects: {
        trust: 8,
        liberties: 18,
        clubs: { moderate: 16, feuillant: 6, jacobin: -10 }
      },
      opposingClub: "jacobin",
      stallThreshold: 58,
      debateArgument: "Jacobin orators warn that formal jury procedures are too slow to catch royalist spies in wartime!"
    },
    {
      id: "secular_civil_code",
      title: "Secular Civil Code & Legal Equality",
      yearTag: "1792",
      category: "civic",
      minSession: 5,
      treasuryCost: 15,
      description: "Establish uniform civil registries, equal inheritance, and secular equality before the state.",
      historicalNote: "Created a single legal citizenship across all French departments.",
      effects: {
        trust: 10,
        liberties: 12,
        clubs: { jacobin: 12, moderate: 8, feuillant: -15 }
      },
      opposingClub: "feuillant",
      stallThreshold: 62,
      debateArgument: "Feuillant delegates warn that sweeping secularization may spark unrest in conservative provinces!"
    },
    {
      id: "metric_academy",
      title: "National Metric Education & Bronze Standards",
      yearTag: "1793",
      category: "metric",
      minSession: 7,
      treasuryCost: 16,
      description: "Distribute calibrated bronze meter bars and decimal handbooks to every market town.",
      historicalNote: "Cemented decimal weights and measures as an enduring legacy of the Revolution.",
      effects: {
        trust: 12,
        liberties: 8,
        treasury: 18,
        clubs: { moderate: 12, feuillant: 8, jacobin: 6 }
      },
      opposingClub: "jacobin",
      stallThreshold: 45,
      debateArgument: "Wartime deputies insist bronze stocks should go to cannon foundries instead of market meter bars!"
    }
  ];
  function createInitialFrontiers() {
    return [
      {
        id: "rhine",
        name: "Rhine Frontier",
        regionType: "frontier",
        threat: 22,
        fortified: false,
        summary: "Austro-Prussian regiments massing across the eastern river crossings."
      },
      {
        id: "flanders",
        name: "Northern Flanders",
        regionType: "frontier",
        threat: 18,
        fortified: false,
        summary: "Coalition cavalry probing northern fortress towns near Lille."
      },
      {
        id: "alpine",
        name: "Alpine Border",
        regionType: "frontier",
        threat: 14,
        fortified: false,
        summary: "Mountain passes guarding Savoy and southeastern trade roads."
      },
      {
        id: "provinces",
        name: "Provincial Interior",
        regionType: "province",
        threat: 16,
        fortified: false,
        summary: "Grain convoys, local tax collectors, and provincial assemblies."
      }
    ];
  }
  var CRISIS_EVENTS = [
    {
      id: "crisis_1791_flight",
      session: 5,
      yearTag: "June 1791",
      title: "Constitutional Crisis & Border Rumors",
      description: "Whispers of foreign intervention sweep Paris. Angry crowds gather outside the Assembly demanding loyalty oaths and emergency arrests.",
      choices: [
        {
          id: "uphold_law",
          label: "Uphold Constitutional Due Process",
          detail: "Publish calm legal bulletins and open Assembly hearings to the public.",
          effects: { liberties: 8, trust: 6, borders: -5, treasury: -8, clubs: { moderate: 10, jacobin: -6 } }
        },
        {
          id: "fund_militia",
          label: "Fund National Guard Frontier Patrols",
          detail: "Spend Treasury to reinforce border crossings while keeping courts open.",
          effects: { borders: 12, treasury: -16, trust: 4, clubs: { feuillant: 6, moderate: 4 } },
          frontierRelief: 14
        },
        {
          id: "emergency_arrests",
          label: "Authorize Emergency Detention Warrants",
          detail: "Fast security crackdown, but permanently erodes Civil Liberties and invites Terror.",
          isEmergencySuspension: true,
          effects: { borders: 16, liberties: -16, trust: -6, clubs: { jacobin: 12, moderate: -14 } },
          maxLibertiesDelta: -10
        }
      ]
    },
    {
      id: "crisis_1792_coalition",
      session: 7,
      yearTag: "April 1792",
      title: "War of the First Coalition",
      description: "Foreign armies cross the Rhine and threaten Paris. Panic grips the galleries as deputies shout over the gavel for extraordinary wartime powers.",
      choices: [
        {
          id: "citizen_volunteers",
          label: "Call Disciplined Citizen Volunteers",
          detail: "Rely on civic patriotism and Treasury munitions to hold the Rhine.",
          effects: { borders: 14, treasury: -18, trust: 8, liberties: 4, clubs: { moderate: 8, jacobin: 6 } },
          frontierRelief: 18
        },
        {
          id: "war_bonds",
          label: "Issue Emergency Metric Trade Bonds",
          detail: "Raise funds from merchants to supply the armies without curbing rights.",
          effects: { borders: 10, treasury: 10, trust: -4, clubs: { feuillant: 10, jacobin: -8 } },
          frontierRelief: 10
        },
        {
          id: "suspend_habeas",
          label: "Suspend Due-Process Courts in Frontier Zones",
          detail: "Immediate +22 Border Security, but permanently damages Civil Liberties and fuels Terror.",
          isEmergencySuspension: true,
          effects: { borders: 22, liberties: -18, trust: -10, clubs: { jacobin: 10, moderate: -18, feuillant: -12 } },
          maxLibertiesDelta: -12,
          frontierRelief: 22
        }
      ]
    },
    {
      id: "crisis_1793_terror",
      session: 9,
      yearTag: "Spring 1793",
      title: "Wartime Panic & Tribunal Demands",
      description: "Coalition pressure peaks alongside bread shortages in Paris. Firebrands demand a Revolutionary Tribunal with no appeals and summary verdicts.",
      choices: [
        {
          id: "grain_relief",
          label: "Open Municipal Grain Reserves & Guard Juries",
          detail: "Spend Treasury to feed Paris and keep independent courts standing.",
          effects: { trust: 14, liberties: 10, treasury: -20, borders: -4, clubs: { moderate: 12, jacobin: 4 } }
        },
        {
          id: "diplomatic_defense",
          label: "Coordinate Provincial Defense Committees",
          detail: "Share command with elected provincial councils to stabilize borders.",
          effects: { borders: 14, trust: 4, treasury: -12, clubs: { feuillant: 8, moderate: 6 } },
          frontierRelief: 16
        },
        {
          id: "law_of_suspects",
          label: "Enact Law of Suspects (Summary Tribunals)",
          detail: "Crushes dissent and spikes Border Security, but spirals Public Trust toward the Reign of Terror!",
          isEmergencySuspension: true,
          effects: { borders: 24, liberties: -22, trust: -14, clubs: { jacobin: 14, moderate: -20, feuillant: -16 } },
          maxLibertiesDelta: -15,
          frontierRelief: 24
        }
      ]
    }
  ];

  // src/simulation.ts
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, Math.round(v)));
  }
  var Simulation = class extends eventemitter3_default {
    state;
    triggeredCrises = /* @__PURE__ */ new Set();
    simAccumulator = 0;
    constructor() {
      super();
      this.state = this.createInitialState();
    }
    createInitialState() {
      const decreeStatuses = {};
      for (const d of LANDMARK_DECREES) {
        decreeStatuses[d.id] = "available";
      }
      const first = SESSIONS[0];
      return {
        screen: "title",
        session: 1,
        maxSessions: SESSIONS.length,
        yearLabel: first.yearLabel,
        eraName: first.eraName,
        actionPoints: 3,
        maxActionPoints: 3,
        trust: 65,
        liberties: 70,
        maxLiberties: 100,
        borders: 74,
        treasury: 55,
        metricLevel: 0,
        terrorSpiral: false,
        emergencySuspensions: 0,
        score: 0,
        lives: 3,
        player: {
          enactedReforms: 0,
          totalReforms: LANDMARK_DECREES.length,
          metricReformed: false
        },
        clubs: createInitialClubs(),
        decreeStatuses,
        activeDebate: null,
        frontiers: createInitialFrontiers(),
        activeCrisis: null,
        lastChronicle: "Summer 1789: Click the Drafting Desk, Club Benches, or War Map to begin legislative reform.",
        ending: null,
        paused: false
      };
    }
    startNewGame() {
      this.triggeredCrises.clear();
      this.simAccumulator = 0;
      this.state = this.createInitialState();
      this.state.screen = "playing";
      this.recomputeDerived();
      this.emit("state:changed", this.state);
      this.emit("game:started", this.state);
    }
    getDecree(id) {
      return LANDMARK_DECREES.find((d) => d.id === id);
    }
    proposeDecree(decreeId) {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return false;
      const decree = this.getDecree(decreeId);
      if (!decree) return false;
      if (this.state.decreeStatuses[decreeId] !== "available") return false;
      if (this.state.session < decree.minSession) return false;
      if (this.state.activeDebate) return false;
      if (this.state.actionPoints < 1 || this.state.treasury < decree.treasuryCost) return false;
      this.state.actionPoints -= 1;
      this.state.treasury = clamp(this.state.treasury - decree.treasuryCost, 0, 250);
      const opp = this.state.clubs[decree.opposingClub];
      if (opp.alignment < decree.stallThreshold) {
        this.state.decreeStatuses[decreeId] = "stalled";
        opp.agitated = true;
        opp.lastRemark = decree.debateArgument;
        this.state.activeDebate = {
          decreeId,
          clubId: opp.id,
          argument: decree.debateArgument,
          turnsStalled: 0
        };
        this.state.lastChronicle = `Debate Stalled! ${opp.name} challenge "${decree.title}" on the Assembly floor.`;
        this.recomputeDerived();
        this.emit("debate:started", this.state.activeDebate);
        this.emit("state:changed", this.state);
        return true;
      }
      this.completeDecreePassage(decree, false);
      return true;
    }
    resolveDebate(strategy) {
      if (this.state.screen !== "playing" || !this.state.activeDebate) return false;
      const debate = this.state.activeDebate;
      const decree = this.getDecree(debate.decreeId);
      if (!decree) return false;
      const club = this.state.clubs[debate.clubId];
      if (strategy === "rally") {
        if (this.state.treasury < 12 || this.state.actionPoints < 1) return false;
        this.state.actionPoints -= 1;
        this.state.treasury = clamp(this.state.treasury - 12, 0, 250);
        club.alignment = clamp(club.alignment + 10, 0, 100);
        club.agitated = false;
        club.lastRemark = "The pamphlet campaign won over wavering deputies.";
        this.state.activeDebate = null;
        this.completeDecreePassage(decree, false);
        return true;
      }
      if (strategy === "compromise") {
        if (this.state.actionPoints < 1) return false;
        this.state.actionPoints -= 1;
        club.alignment = clamp(club.alignment + 14, 0, 100);
        club.agitated = false;
        club.lastRemark = "With our amendments included, we yield the floor.";
        this.state.activeDebate = null;
        this.completeDecreePassage(decree, true);
        return true;
      }
      this.state.liberties = clamp(this.state.liberties - 8, 0, this.state.maxLiberties);
      club.alignment = clamp(club.alignment - 12, 0, 100);
      club.agitated = false;
      club.lastRemark = "Silencing debate by force will not be forgotten!";
      this.state.activeDebate = null;
      this.completeDecreePassage(decree, false);
      return true;
    }
    completeDecreePassage(decree, compromised) {
      this.state.decreeStatuses[decree.id] = "enacted";
      const scale = compromised ? 0.75 : 1;
      const scaled = {
        trust: decree.effects.trust ? Math.round(decree.effects.trust * scale) : 0,
        liberties: decree.effects.liberties ? Math.round(decree.effects.liberties * scale) : 0,
        borders: decree.effects.borders ? Math.round(decree.effects.borders * scale) : 0,
        treasury: decree.effects.treasury ? Math.round(decree.effects.treasury * scale) : 0,
        clubs: decree.effects.clubs
      };
      this.applyEffects(scaled);
      if (decree.category === "metric") {
        this.state.metricLevel = Math.min(2, this.state.metricLevel + 1);
      }
      this.state.lastChronicle = `Sealed into Law: "${decree.title}"${compromised ? " (Amended)" : ""}!`;
      this.recomputeDerived();
      this.checkEndConditions();
      this.emit("decree:passed", { decree, compromised });
      this.emit("state:changed", this.state);
    }
    lobbyClub(clubId, mode) {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return false;
      if (this.state.actionPoints < 1) return false;
      const club = this.state.clubs[clubId];
      if (!club) return false;
      if (mode === "grant") {
        if (this.state.treasury < 10) return false;
        this.state.treasury = clamp(this.state.treasury - 10, 0, 250);
        club.alignment = clamp(club.alignment + 18, 0, 100);
        club.lastRemark = "Your civic patronage strengthens our parliamentary alliance.";
        this.state.lastChronicle = `Funded civic press & caucuses for ${club.name} (+18 Alignment).`;
      } else {
        club.alignment = clamp(club.alignment + 11, 0, 100);
        this.state.trust = clamp(this.state.trust + 3, 0, 100);
        club.lastRemark = "A reasoned floor address earned our bench\u2019s respect.";
        this.state.lastChronicle = `Addressed ${club.name} on the Assembly floor (+11 Alignment, +3 Trust).`;
      }
      this.state.actionPoints -= 1;
      club.agitated = false;
      this.recomputeDerived();
      this.emit("action:chime", { kind: "lobby", clubId });
      this.emit("state:changed", this.state);
      return true;
    }
    enactBorderAction(action, frontierId) {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return false;
      if (this.state.actionPoints < 1) return false;
      const target = this.state.frontiers.find((f) => f.id === frontierId) ?? [...this.state.frontiers].sort((a, b) => b.threat - a.threat)[0];
      if (action === "reinforce") {
        if (this.state.treasury < 14) return false;
        this.state.actionPoints -= 1;
        this.state.treasury = clamp(this.state.treasury - 14, 0, 250);
        this.state.borders = clamp(this.state.borders + 12, 0, 100);
        if (target) {
          target.threat = clamp(target.threat - 24, 0, 100);
          target.fortified = true;
        }
        this.state.clubs.feuillant.alignment = clamp(this.state.clubs.feuillant.alignment + 4, 0, 100);
        this.state.lastChronicle = `Dispatched artillery & supplies to ${target?.name ?? "the frontier"} (+12 Borders).`;
        this.emit("action:chime", { kind: "border" });
      } else if (action === "levy") {
        this.state.actionPoints -= 1;
        this.state.borders = clamp(this.state.borders + 9, 0, 100);
        this.state.trust = clamp(this.state.trust - 4, 0, 100);
        if (target) {
          target.threat = clamp(target.threat - 16, 0, 100);
        }
        this.state.clubs.jacobin.alignment = clamp(this.state.clubs.jacobin.alignment + 7, 0, 100);
        this.state.lastChronicle = `Called volunteer citizen battalions to ${target?.name ?? "the frontier"} (+9 Borders, -4 Trust).`;
        this.emit("action:chime", { kind: "border" });
      } else {
        this.state.actionPoints -= 1;
        this.state.emergencySuspensions += 1;
        this.state.maxLiberties = Math.max(25, this.state.maxLiberties - 12);
        this.state.liberties = clamp(this.state.liberties - 18, 0, this.state.maxLiberties);
        this.state.borders = clamp(this.state.borders + 22, 0, 100);
        this.state.trust = clamp(this.state.trust - 10, 0, 100);
        for (const f of this.state.frontiers) {
          f.threat = clamp(f.threat - 18, 0, 100);
        }
        this.state.clubs.moderate.alignment = clamp(this.state.clubs.moderate.alignment - 16, 0, 100);
        this.state.clubs.jacobin.alignment = clamp(this.state.clubs.jacobin.alignment + 10, 0, 100);
        this.state.lastChronicle = "WARNING: Suspended due-process courts! Borders hold (+22), but Civil Liberties collapse (-18) toward Terror.";
        this.emit("terror:warning", this.state);
      }
      this.recomputeDerived();
      this.checkEndConditions();
      this.emit("state:changed", this.state);
      return true;
    }
    enactCivicMotion(kind) {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return false;
      if (this.state.actionPoints < 1) return false;
      this.state.actionPoints -= 1;
      if (kind === "bonds") {
        const bonus = this.state.metricLevel * 5;
        const gain = 18 + bonus;
        this.state.treasury = clamp(this.state.treasury + gain, 0, 250);
        this.state.trust = clamp(this.state.trust - 3, 0, 100);
        this.state.lastChronicle = `Issued National Treasury Bonds (+${gain}\xA3${bonus > 0 ? " incl. Metric trade bonus" : ""}).`;
      } else {
        if (this.state.treasury < 8) {
          this.state.actionPoints += 1;
          return false;
        }
        this.state.treasury = clamp(this.state.treasury - 8, 0, 250);
        this.state.trust = clamp(this.state.trust + 9, 0, 100);
        this.state.liberties = clamp(this.state.liberties + 6, 0, this.state.maxLiberties);
        this.state.lastChronicle = "Published open Assembly proceedings & civic gazette (+9 Trust, +6 Liberties).";
      }
      this.recomputeDerived();
      this.emit("action:chime", { kind });
      this.emit("state:changed", this.state);
      return true;
    }
    resolveCrisisChoice(choiceId) {
      if (this.state.screen !== "playing" || !this.state.activeCrisis) return false;
      const choice = this.state.activeCrisis.choices.find(
        (c) => c.id === choiceId
      );
      if (!choice) return false;
      if (choice.isEmergencySuspension) {
        this.state.emergencySuspensions += 1;
      }
      if (choice.maxLibertiesDelta) {
        this.state.maxLiberties = Math.max(25, this.state.maxLiberties + choice.maxLibertiesDelta);
      }
      this.applyEffects(choice.effects);
      if (choice.frontierRelief) {
        for (const f of this.state.frontiers) {
          f.threat = clamp(f.threat - choice.frontierRelief, 0, 100);
        }
      }
      this.state.lastChronicle = `${this.state.activeCrisis.title}: ${choice.label}.`;
      this.state.activeCrisis = null;
      this.recomputeDerived();
      if (choice.isEmergencySuspension) {
        this.emit("terror:warning", this.state);
      } else {
        this.emit("action:chime", { kind: "crisis_resolved" });
      }
      this.checkEndConditions();
      this.emit("state:changed", this.state);
      return true;
    }
    advanceSession() {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return false;
      if (this.state.session >= this.state.maxSessions) {
        this.finalize1794Verdict();
        return true;
      }
      const currentInfo = SESSIONS[this.state.session - 1];
      const pressure = currentInfo.coalitionPressure;
      const metricDividend = this.state.metricLevel * 8;
      const taxIncome = 12 + metricDividend;
      this.state.treasury = clamp(this.state.treasury + taxIncome, 0, 250);
      let totalThreatGain = 0;
      for (const f of this.state.frontiers) {
        const delta = f.fortified ? Math.round(pressure * 0.45) : Math.round(pressure * 0.85);
        f.threat = clamp(f.threat + delta, 0, 100);
        f.fortified = false;
        totalThreatGain += f.threat;
      }
      const avgThreat = totalThreatGain / this.state.frontiers.length;
      const borderDrain = Math.round(pressure * 0.6 + (avgThreat > 55 ? 6 : 0));
      this.state.borders = clamp(this.state.borders - borderDrain, 0, 100);
      if (this.state.activeDebate) {
        this.state.activeDebate.turnsStalled += 1;
        this.state.trust = clamp(this.state.trust - 5, 0, 100);
      }
      if (this.state.decreeStatuses["due_process_courts"] === "enacted" && !this.state.terrorSpiral) {
        this.state.liberties = clamp(this.state.liberties + 3, 0, this.state.maxLiberties);
      }
      if (this.state.liberties <= 28 || this.state.trust <= 25) {
        this.state.terrorSpiral = true;
        const terrorBleed = 8 + this.state.emergencySuspensions * 3;
        this.state.trust = clamp(this.state.trust - terrorBleed, 0, 100);
        this.state.liberties = clamp(this.state.liberties - 5, 0, this.state.maxLiberties);
        this.emit("terror:warning", this.state);
      } else {
        this.state.terrorSpiral = false;
      }
      this.state.session += 1;
      const nextInfo = SESSIONS[this.state.session - 1];
      this.state.yearLabel = nextInfo.yearLabel;
      this.state.eraName = nextInfo.eraName;
      this.state.actionPoints = this.state.maxActionPoints;
      this.state.lastChronicle = `${nextInfo.yearLabel} (${nextInfo.eraName}): +${taxIncome}\xA3 taxes${metricDividend > 0 ? " (Metric trade boost)" : ""}, -${borderDrain} Frontier pressure.`;
      this.recomputeDerived();
      if (this.checkEndConditions()) {
        this.emit("state:changed", this.state);
        return true;
      }
      const crisis = CRISIS_EVENTS.find(
        (c) => c.session === this.state.session && !this.triggeredCrises.has(c.id)
      );
      if (crisis) {
        this.triggeredCrises.add(crisis.id);
        this.state.activeCrisis = crisis;
        this.emit("crisis:triggered", crisis);
      } else {
        this.emit("session:advanced", this.state);
      }
      this.emit("state:changed", this.state);
      return true;
    }
    applyEffects(effects) {
      if (effects.trust) this.state.trust = clamp(this.state.trust + effects.trust, 0, 100);
      if (effects.liberties)
        this.state.liberties = clamp(
          this.state.liberties + effects.liberties,
          0,
          this.state.maxLiberties
        );
      if (effects.borders) this.state.borders = clamp(this.state.borders + effects.borders, 0, 100);
      if (effects.treasury)
        this.state.treasury = clamp(this.state.treasury + effects.treasury, 0, 250);
      if (effects.clubs) {
        for (const id of ["jacobin", "moderate", "feuillant"]) {
          const delta = effects.clubs[id];
          if (delta) {
            this.state.clubs[id].alignment = clamp(this.state.clubs[id].alignment + delta, 0, 100);
          }
        }
      }
    }
    recomputeDerived() {
      const enacted = Object.values(this.state.decreeStatuses).filter((s) => s === "enacted").length;
      this.state.player = {
        enactedReforms: enacted,
        totalReforms: LANDMARK_DECREES.length,
        metricReformed: this.state.metricLevel > 0
      };
      this.state.terrorSpiral = this.state.liberties <= 28 || this.state.trust <= 25;
      this.state.lives = this.state.terrorSpiral ? 1 : this.state.borders <= 25 ? 2 : 3;
      this.state.score = enacted * 150 + this.state.liberties * 4 + this.state.trust * 3 + this.state.borders * 2 + this.state.metricLevel * 100 - this.state.emergencySuspensions * 120;
      if (this.state.score < 0) this.state.score = 0;
    }
    checkEndConditions() {
      if (this.state.screen !== "playing") return true;
      if (this.state.liberties <= 10 || this.state.trust <= 10) {
        this.triggerGameOver("reign_of_terror");
        return true;
      }
      if (this.state.borders <= 0) {
        this.triggerGameOver("coalition_invasion");
        return true;
      }
      return false;
    }
    finalize1794Verdict() {
      this.recomputeDerived();
      const hasRights = this.state.decreeStatuses["declaration_rights"] === "enacted";
      const hasMetric = this.state.metricLevel >= 1;
      if (this.state.liberties >= 45 && this.state.trust >= 35 && this.state.borders >= 25 && this.state.player.enactedReforms >= 4 && hasRights && hasMetric) {
        this.triggerGameOver("constitutional_victory");
      } else if (this.state.liberties <= 25 || this.state.trust <= 22) {
        this.triggerGameOver("reign_of_terror");
      } else {
        this.triggerGameOver("fragile_republic");
      }
    }
    triggerGameOver(ending) {
      this.state.screen = "gameover";
      this.state.ending = ending;
      this.state.activeCrisis = null;
      this.emit("game:over", this.state);
      this.emit("state:changed", this.state);
    }
    sim(seconds) {
      if (this.state.screen !== "playing" || this.state.paused) return;
      this.simAccumulator += seconds;
      while (this.simAccumulator >= 30 && this.state.screen === "playing" && !this.state.activeCrisis) {
        this.simAccumulator -= 30;
        this.advanceSession();
      }
    }
  };

  // src/ui.ts
  var UIController = class {
    sim;
    audio;
    currentTab = null;
    focusedClub = null;
    sealTimer = null;
    topHud = document.getElementById("top-hud");
    bottomBar = document.getElementById("bottom-bar");
    statusBanner = document.getElementById("status-banner");
    sideDrawer = document.getElementById("side-drawer");
    drawerTitle = document.getElementById("drawer-title");
    drawerSub = document.getElementById("drawer-sub");
    drawerBody = document.getElementById("drawer-body");
    titleOverlay = document.getElementById("title-overlay");
    crisisOverlay = document.getElementById("crisis-overlay");
    gameoverOverlay = document.getElementById("gameover-overlay");
    sealToast = document.getElementById("seal-toast");
    sealToastTitle = document.getElementById("seal-toast-title");
    chronicleTicker = document.getElementById("chronicle-ticker");
    btnMute = document.getElementById("btn-mute");
    btnNextSession = document.getElementById("btn-next-session");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindStaticControls();
      this.bindSimEvents();
      this.syncMuteButton();
    }
    bindStaticControls() {
      const startBtn = document.getElementById("btn-start");
      startBtn.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("gavel_seal", 0.72);
        this.sim.startNewGame();
      });
      const restartBtn = document.getElementById("btn-restart");
      restartBtn.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("gavel_seal", 0.72);
        this.currentTab = null;
        this.sim.startNewGame();
      });
      document.getElementById("btn-close-drawer").addEventListener("click", () => {
        this.openTab(null);
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.toggleMute();
        this.syncMuteButton();
      });
      this.btnNextSession.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        if (this.sim.advanceSession()) {
          this.audio.play("parchment", 0.7);
        }
      });
      for (const btn of Array.from(document.querySelectorAll(".tab-btn"))) {
        btn.addEventListener("click", () => {
          const tab = btn.dataset.tab;
          this.audio.unlockAndStartBgm();
          this.openTab(this.currentTab === tab ? null : tab);
        });
      }
    }
    bindSimEvents() {
      this.sim.on("state:changed", (state) => this.render(state));
      this.sim.on("decree:passed", ({ decree }) => {
        this.audio.play("gavel_seal", 0.92);
        this.showSealToast(decree.title);
      });
      this.sim.on("debate:started", () => {
        this.audio.play("debate_bell", 0.85);
        this.openTab("decrees");
      });
      this.sim.on("crisis:triggered", (crisis) => {
        this.audio.play("crisis_alert", 0.88);
        this.renderCrisisModal(crisis);
      });
      this.sim.on("terror:warning", () => {
        this.audio.play("terror_toll", 0.88);
      });
      this.sim.on("action:chime", () => {
        this.audio.play("bronze_chime", 0.72);
      });
      this.sim.on("game:over", (state) => {
        if (state.ending === "reign_of_terror" || state.ending === "coalition_invasion") {
          this.audio.play("terror_toll", 0.9);
        } else {
          this.audio.play("gavel_seal", 0.9);
        }
        this.openTab(null);
        this.renderGameOver(state);
      });
    }
    syncMuteButton() {
      this.btnMute.textContent = this.audio.isMuted() ? "SFX Off" : "SFX On";
    }
    openTab(tab, focusClub) {
      if (tab && tab !== this.currentTab) {
        this.audio.play("parchment", 0.65);
      }
      this.currentTab = tab;
      this.focusedClub = focusClub ?? null;
      this.render(this.sim.state);
    }
    showSealToast(title) {
      this.sealToastTitle.textContent = title;
      this.sealToast.classList.add("show");
      if (this.sealTimer !== null) window.clearTimeout(this.sealTimer);
      this.sealTimer = window.setTimeout(() => {
        this.sealToast.classList.remove("show");
      }, 1850);
    }
    render(state) {
      this.titleOverlay.classList.toggle("visible", state.screen === "title");
      this.topHud.classList.toggle("visible", state.screen === "playing");
      this.bottomBar.classList.toggle("visible", state.screen === "playing");
      this.gameoverOverlay.classList.toggle("visible", state.screen === "gameover");
      this.crisisOverlay.classList.toggle("visible", state.screen === "playing" && !!state.activeCrisis);
      if (state.screen !== "playing") {
        this.sideDrawer.classList.remove("open");
        this.statusBanner.classList.remove("visible");
        return;
      }
      document.getElementById("hud-year").textContent = state.yearLabel;
      document.getElementById("hud-era-name").textContent = state.eraName;
      document.getElementById("hud-ap").textContent = `AP ${state.actionPoints}/${state.maxActionPoints}`;
      document.getElementById("val-treasury").textContent = `${state.treasury}\xA3`;
      document.getElementById("val-reforms").textContent = `${state.player.enactedReforms}/${state.player.totalReforms}`;
      this.updateMeter("trust", state.trust, 100, "#2b6cb0", state.trust <= 25);
      this.updateMeter("liberties", state.liberties, state.maxLiberties, "#266b4c", state.liberties <= 28);
      this.updateMeter("borders", state.borders, 100, "#c77d1a", state.borders <= 30);
      this.chronicleTicker.textContent = state.lastChronicle;
      this.btnNextSession.textContent = state.session >= state.maxSessions ? "1794 Verdict \u25B8" : "Next Session \u25B8";
      this.btnNextSession.disabled = !!state.activeCrisis;
      if (state.terrorSpiral) {
        this.statusBanner.className = "interactive visible terror";
        this.statusBanner.textContent = "REIGN OF TERROR SPIRAL: Civil Liberties or Public Trust are critically low! Restore due process immediately.";
      } else if (state.activeDebate) {
        const club = state.clubs[state.activeDebate.clubId];
        this.statusBanner.className = "interactive visible debate";
        this.statusBanner.textContent = `HEATED DEBATE: ${club.name} have stalled legislation on the floor! Click Decrees to resolve.`;
      } else {
        this.statusBanner.className = "interactive";
      }
      document.getElementById("dot-decrees").classList.toggle("show", !!state.activeDebate);
      const highThreat = state.borders <= 38 || state.frontiers.some((f) => f.threat >= 60);
      document.getElementById("dot-borders").classList.toggle("show", highThreat);
      const anyAgitated = Object.values(state.clubs).some((c) => c.alignment < 45 || c.agitated);
      document.getElementById("dot-clubs").classList.toggle("show", anyAgitated);
      for (const btn of Array.from(document.querySelectorAll(".tab-btn"))) {
        btn.classList.toggle("active", btn.dataset.tab === this.currentTab);
      }
      if (this.currentTab) {
        this.sideDrawer.classList.add("open");
        this.renderDrawer(state);
      } else {
        this.sideDrawer.classList.remove("open");
      }
    }
    updateMeter(id, value, maxCap, normalColor, isDanger) {
      const valEl = document.getElementById(`val-${id}`);
      const barEl = document.getElementById(`bar-${id}`);
      const itemEl = document.getElementById(`meter-${id}`);
      valEl.textContent = maxCap < 100 ? `${value}/${maxCap}` : `${value}`;
      barEl.style.width = `${Math.max(0, Math.min(100, value))}%`;
      barEl.style.backgroundColor = isDanger ? "#c92a3e" : normalColor;
      itemEl.classList.toggle("danger", isDanger);
    }
    renderDrawer(state) {
      this.drawerBody.innerHTML = "";
      if (this.currentTab === "decrees") {
        this.drawerTitle.textContent = "Legislative Docket & Metric Reform";
        this.drawerSub.textContent = `Enacted ${state.player.enactedReforms}/${state.player.totalReforms} \u2022 Bronze Meter Level ${state.metricLevel}/2`;
        this.renderDecreesTab(state);
      } else if (this.currentTab === "borders") {
        this.drawerTitle.textContent = "Borders & Provincial Map";
        this.drawerSub.textContent = `Border Security ${state.borders}/100 \u2022 Emergency Suspensions: ${state.emergencySuspensions}`;
        this.renderBordersTab(state);
      } else if (this.currentTab === "clubs") {
        this.drawerTitle.textContent = "Political Clubs of the Assembly";
        this.drawerSub.textContent = "Keep rival benches above stall thresholds to pass laws smoothly";
        this.renderClubsTab(state);
      }
    }
    renderDecreesTab(state) {
      if (state.activeDebate) {
        const debate = state.activeDebate;
        const decree = this.sim.getDecree(debate.decreeId);
        const club = state.clubs[debate.clubId];
        const card = document.createElement("div");
        card.className = "card stalled";
        card.innerHTML = `
        <div class="card-top">
          <div class="card-title">Debate Stalled: ${decree.title}</div>
          <span class="card-badge stalled">${club.shortName} Object</span>
        </div>
        <div class="card-desc">"${debate.argument}"</div>
        <div class="card-actions">
          <button class="btn bronze" id="act-rally" ${state.treasury < 12 || state.actionPoints < 1 ? "disabled" : ""}>
            Rally Center (12\xA3, 1 AP)
          </button>
          <button class="btn outline" id="act-compromise" ${state.actionPoints < 1 ? "disabled" : ""}>
            Amend &amp; Compromise (1 AP)
          </button>
          <button class="btn primary" id="act-closure">
            Force Closure (-8 Liberties)
          </button>
        </div>
      `;
        this.drawerBody.appendChild(card);
        card.querySelector("#act-rally")?.addEventListener("click", () => this.sim.resolveDebate("rally"));
        card.querySelector("#act-compromise")?.addEventListener("click", () => this.sim.resolveDebate("compromise"));
        card.querySelector("#act-closure")?.addEventListener("click", () => this.sim.resolveDebate("closure"));
      }
      const motionCard = document.createElement("div");
      motionCard.className = "card";
      motionCard.innerHTML = `
      <div class="card-top">
        <div class="card-title">Session Floor Motions</div>
        <span class="card-badge">1 AP</span>
      </div>
      <div class="card-desc">Raise Treasury funds or publish open Assembly proceedings to bolster Public Trust &amp; Liberties.</div>
      <div class="card-actions">
        <button class="btn outline" id="act-bonds" ${state.actionPoints < 1 ? "disabled" : ""}>
          Issue Bonds (+${18 + state.metricLevel * 5}\xA3, -3 Trust)
        </button>
        <button class="btn outline" id="act-press" ${state.actionPoints < 1 || state.treasury < 8 ? "disabled" : ""}>
          Civic Gazette (-8\xA3, +9 Trust, +6 Lib)
        </button>
      </div>
    `;
      this.drawerBody.appendChild(motionCard);
      motionCard.querySelector("#act-bonds")?.addEventListener("click", () => this.sim.enactCivicMotion("bonds"));
      motionCard.querySelector("#act-press")?.addEventListener("click", () => this.sim.enactCivicMotion("press"));
      for (const d of LANDMARK_DECREES) {
        const status = state.decreeStatuses[d.id];
        const locked = state.session < d.minSession;
        const opp = state.clubs[d.opposingClub];
        const willStall = opp.alignment < d.stallThreshold;
        const card = document.createElement("div");
        card.className = `card ${status === "enacted" ? "enacted" : status === "stalled" ? "stalled" : ""}`;
        const badgeText = status === "enacted" ? "SEALED" : status === "stalled" ? "IN DEBATE" : locked ? `Session ${d.minSession}+` : `${d.treasuryCost}\xA3 \u2022 1 AP`;
        const badgeCls = status === "enacted" ? "passed" : status === "stalled" ? "stalled" : "";
        const tags = [];
        if (d.effects.trust) tags.push(`<span class="eff-tag pos">+${d.effects.trust} Trust</span>`);
        if (d.effects.liberties) tags.push(`<span class="eff-tag pos">+${d.effects.liberties} Liberties</span>`);
        if (d.effects.treasury) tags.push(`<span class="eff-tag pos">+${d.effects.treasury}\xA3 Trade</span>`);
        if (d.category === "metric") tags.push(`<span class="eff-tag pos">+Metric Dividend</span>`);
        if (status === "available" && !locked) {
          tags.push(
            willStall ? `<span class="eff-tag neg">${opp.shortName} Will Stall (&lt;${d.stallThreshold}%)</span>` : `<span class="eff-tag pos">${opp.shortName} Ready</span>`
          );
        }
        card.innerHTML = `
        <div class="card-top">
          <div class="card-title">${d.title}</div>
          <span class="card-badge ${badgeCls}">${badgeText}</span>
        </div>
        <div class="card-desc">${d.description}</div>
        <div class="effect-row">${tags.join("")}</div>
      `;
        if (status === "available" && !locked) {
          const actions = document.createElement("div");
          actions.className = "card-actions";
          const btn = document.createElement("button");
          btn.className = "btn primary";
          btn.textContent = willStall ? "Introduce Bill (Debate Risk)" : "Draft & Seal Decree";
          btn.disabled = state.actionPoints < 1 || state.treasury < d.treasuryCost || !!state.activeDebate;
          btn.addEventListener("click", () => this.sim.proposeDecree(d.id));
          actions.appendChild(btn);
          card.appendChild(actions);
        }
        this.drawerBody.appendChild(card);
      }
    }
    renderBordersTab(state) {
      for (const f of state.frontiers) {
        const high = f.threat >= 55;
        const card = document.createElement("div");
        card.className = `card ${high ? "emergency" : ""}`;
        card.innerHTML = `
        <div class="card-top">
          <div class="card-title">${f.name}</div>
          <span class="card-badge ${high ? "danger" : ""}">Threat ${f.threat}%${f.fortified ? " \u2022 Fortified" : ""}</span>
        </div>
        <div class="card-desc">${f.summary}</div>
        <div class="card-actions">
          <button class="btn bronze" data-act="reinforce" ${state.actionPoints < 1 || state.treasury < 14 ? "disabled" : ""}>
            Reinforce (14\xA3, 1 AP, +12 Borders)
          </button>
          <button class="btn outline" data-act="levy" ${state.actionPoints < 1 ? "disabled" : ""}>
            Volunteer Levy (1 AP, +9 Borders, -4 Trust)
          </button>
        </div>
      `;
        card.querySelector('[data-act="reinforce"]')?.addEventListener(
          "click",
          () => this.sim.enactBorderAction("reinforce", f.id)
        );
        card.querySelector('[data-act="levy"]')?.addEventListener(
          "click",
          () => this.sim.enactBorderAction("levy", f.id)
        );
        this.drawerBody.appendChild(card);
      }
      const emCard = document.createElement("div");
      emCard.className = "card emergency";
      emCard.innerHTML = `
      <div class="card-top">
        <div class="card-title">Emergency Measure: Suspend Due-Process Courts</div>
        <span class="card-badge danger">TERROR RISK</span>
      </div>
      <div class="card-desc">
        During wartime panic, suspending jury trials &amp; habeas corpus grants immediate frontier control\u2014but permanently lowers your Civil Liberties cap and spirals Public Trust into the Reign of Terror.
      </div>
      <div class="effect-row">
        <span class="eff-tag pos">+22 Border Security</span>
        <span class="eff-tag neg">-18 Civil Liberties</span>
        <span class="eff-tag neg">-12 Max Liberties Cap</span>
        <span class="eff-tag neg">-10 Public Trust</span>
      </div>
      <div class="card-actions">
        <button class="btn primary" id="act-suspend" ${state.actionPoints < 1 ? "disabled" : ""}>
          Suspend Due-Process Courts (1 AP)
        </button>
      </div>
    `;
      emCard.querySelector("#act-suspend")?.addEventListener(
        "click",
        () => this.sim.enactBorderAction("emergency_suspend")
      );
      this.drawerBody.appendChild(emCard);
    }
    renderClubsTab(state) {
      const order = this.focusedClub ? [this.focusedClub, ...["jacobin", "moderate", "feuillant"].filter((c) => c !== this.focusedClub)] : ["jacobin", "moderate", "feuillant"];
      for (const id of order) {
        const club = state.clubs[id];
        const debating = state.activeDebate?.clubId === id;
        const card = document.createElement("div");
        card.className = `card ${debating ? "stalled" : ""}`;
        card.style.borderLeftColor = club.color;
        card.innerHTML = `
        <div class="card-top">
          <div class="card-title">${club.name}</div>
          <span class="card-badge" style="background:${club.color};">Alignment ${club.alignment}%</span>
        </div>
        <div class="card-desc">${club.ideology}</div>
        <div class="card-desc" style="font-style:italic;color:#221c15;">"${club.lastRemark}"</div>
        <div class="card-actions">
          <button class="btn outline" data-mode="dialogue" ${state.actionPoints < 1 ? "disabled" : ""}>
            Floor Address (1 AP, +11 Align, +3 Trust)
          </button>
          <button class="btn bronze" data-mode="grant" ${state.actionPoints < 1 || state.treasury < 10 ? "disabled" : ""}>
            Fund Caucus (10\xA3, 1 AP, +18 Align)
          </button>
        </div>
      `;
        card.querySelector('[data-mode="dialogue"]')?.addEventListener(
          "click",
          () => this.sim.lobbyClub(id, "dialogue")
        );
        card.querySelector('[data-mode="grant"]')?.addEventListener(
          "click",
          () => this.sim.lobbyClub(id, "grant")
        );
        this.drawerBody.appendChild(card);
      }
    }
    renderCrisisModal(crisis) {
      document.getElementById("crisis-kicker").textContent = `Urgent Dispatch \u2022 ${crisis.yearTag}`;
      document.getElementById("crisis-title").textContent = crisis.title;
      document.getElementById("crisis-desc").textContent = crisis.description;
      const container = document.getElementById("crisis-choices");
      container.innerHTML = "";
      for (const ch of crisis.choices) {
        const btn = document.createElement("button");
        btn.className = `crisis-choice-btn ${ch.isEmergencySuspension ? "danger-choice" : ""}`;
        btn.innerHTML = `
        <strong style="font-size:15px;color:${ch.isEmergencySuspension ? "#9b1b30" : "#14213d"};">${ch.label}</strong>
        <span style="font-size:13px;color:#5a4d3c;">${ch.detail}</span>
      `;
        btn.addEventListener("click", () => this.sim.resolveCrisisChoice(ch.id));
        container.appendChild(btn);
      }
    }
    renderGameOver(state) {
      const kicker = document.getElementById("go-kicker");
      const title = document.getElementById("go-title");
      const desc = document.getElementById("go-desc");
      const summary = document.getElementById("go-summary");
      if (state.ending === "constitutional_victory") {
        kicker.textContent = "Constitutional Reform Victory \u2022 1794";
        title.textContent = "Rights & Measure Endure";
        desc.textContent = "Against coalition armies and factional fury, you preserved due-process courts, ratified citizen rights, and forged the gleaming bronze decimal metric system without descending into the Terror.";
      } else if (state.ending === "fragile_republic") {
        kicker.textContent = "Republic Survives \u2022 1794";
        title.textContent = "A Fragile Constitutional Order";
        desc.textContent = "France reached 1794 with its borders and courts intact, though several landmark reforms remain unfinished for future assemblies to complete.";
      } else if (state.ending === "reign_of_terror") {
        kicker.textContent = "Collapse into Radicalization";
        title.textContent = "The Reign of Terror";
        desc.textContent = "Suspending legal protections and eroding public trust handed the Revolution to emergency tribunals. Without due-process courts, fear consumed the National Assembly.";
      } else {
        kicker.textContent = "Frontier Collapse";
        title.textContent = "Coalition Armies Enter Paris";
        desc.textContent = "Foreign coalition regiments breached the Rhine and Flanders frontiers before the Assembly could secure its borders.";
      }
      summary.innerHTML = `
      <div class="summary-cell"><label>Landmark Reforms</label><strong>${state.player.enactedReforms} / ${state.player.totalReforms}</strong></div>
      <div class="summary-cell"><label>Final Score</label><strong>${state.score}</strong></div>
      <div class="summary-cell"><label>Civil Liberties</label><strong>${state.liberties} / ${state.maxLiberties}</strong></div>
      <div class="summary-cell"><label>Bronze Metric Standard</label><strong>${state.metricLevel === 2 ? "Nationwide" : state.metricLevel === 1 ? "Enacted" : "Unfinished"}</strong></div>
    `;
    }
  };

  // src/main.ts
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new GameAudio();
    void audio.preload();
    const sim = new Simulation();
    const ui = new UIController(sim, audio);
    const chamberScene = new ChamberScene();
    let sceneReady = false;
    const startBtn = document.getElementById("btn-start");
    if (startBtn) startBtn.disabled = true;
    chamberScene.configure(
      sim,
      (tab, focusClub) => {
        audio.unlockAndStartBgm();
        ui.openTab(tab, focusClub);
      },
      () => {
        sceneReady = true;
        if (startBtn) startBtn.disabled = false;
      }
    );
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#0c1528",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [chamberScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          sim.state.paused = true;
        });
        canvas.addEventListener("webglcontextrestored", () => {
          sim.state.paused = false;
        });
      }
    });
    window.addEventListener("keydown", (e) => {
      if (e.code === "KeyM") {
        audio.toggleMute();
        ui.syncMuteButton();
        return;
      }
      if (sim.state.screen === "title" && (e.code === "Space" || e.code === "Enter")) {
        if (!sceneReady) return;
        e.preventDefault();
        audio.unlockAndStartBgm();
        audio.play("gavel_seal", 0.72);
        sim.startNewGame();
        return;
      }
      if (sim.state.screen !== "playing") return;
      if (e.code === "Space" && !sim.state.activeCrisis) {
        e.preventDefault();
        audio.unlockAndStartBgm();
        if (sim.advanceSession()) {
          audio.play("parchment", 0.7);
        }
      } else if (e.code === "Digit1") {
        ui.openTab("decrees");
      } else if (e.code === "Digit2") {
        ui.openTab("borders");
      } else if (e.code === "Digit3") {
        ui.openTab("clubs");
      } else if (e.code === "Escape") {
        ui.openTab(null);
      }
    });
    window.game = {
      get state() {
        return sim.state;
      },
      sim(seconds) {
        sim.sim(seconds);
      },
      pause() {
        sim.state.paused = true;
      },
      resume() {
        sim.state.paused = false;
      },
      start() {
        audio.unlockAndStartBgm();
        sim.startNewGame();
      },
      restart() {
        sim.startNewGame();
      },
      openTab(tab) {
        ui.openTab(tab);
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTBkazRTQy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9DaGFtYmVyU2NlbmUudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZGF0YS50cyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgQ2hhbWJlclNjZW5lIH0gZnJvbSAnLi9DaGFtYmVyU2NlbmUnO1xuaW1wb3J0IHsgU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBDbHViSWQsIERyYXdlclRhYiB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgVUlDb250cm9sbGVyIH0gZnJvbSAnLi91aSc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gRW5zdXJlIFNwZWN0cmFsIE9GTCBmb250cyBhcmUgbG9hZGVkIGJlZm9yZSBQaGFzZXIgcmVuZGVycyBjYW52YXMgdGV4dFxuICB0cnkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9IGNhdGNoIHtcbiAgICAvLyBQcm9jZWVkIGdyYWNlZnVsbHkgaWYgRm9udCBMb2FkaW5nIEFQSSBpcyB1bmF2YWlsYWJsZVxuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgR2FtZUF1ZGlvKCk7XG4gIHZvaWQgYXVkaW8ucHJlbG9hZCgpO1xuXG4gIGNvbnN0IHNpbSA9IG5ldyBTaW11bGF0aW9uKCk7XG4gIGNvbnN0IHVpID0gbmV3IFVJQ29udHJvbGxlcihzaW0sIGF1ZGlvKTtcbiAgY29uc3QgY2hhbWJlclNjZW5lID0gbmV3IENoYW1iZXJTY2VuZSgpO1xuXG4gIGxldCBzY2VuZVJlYWR5ID0gZmFsc2U7XG4gIGNvbnN0IHN0YXJ0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgbnVsbDtcbiAgaWYgKHN0YXJ0QnRuKSBzdGFydEJ0bi5kaXNhYmxlZCA9IHRydWU7XG5cbiAgY2hhbWJlclNjZW5lLmNvbmZpZ3VyZShcbiAgICBzaW0sXG4gICAgKHRhYjogRHJhd2VyVGFiLCBmb2N1c0NsdWI/OiBDbHViSWQpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB1aS5vcGVuVGFiKHRhYiwgZm9jdXNDbHViKTtcbiAgICB9LFxuICAgICgpID0+IHtcbiAgICAgIHNjZW5lUmVhZHkgPSB0cnVlO1xuICAgICAgaWYgKHN0YXJ0QnRuKSBzdGFydEJ0bi5kaXNhYmxlZCA9IGZhbHNlO1xuICAgIH1cbiAgKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMwYzE1MjgnLFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgc2NlbmU6IFtjaGFtYmVyU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNpbS5zdGF0ZS5wYXVzZWQgPSB0cnVlO1xuICAgICAgfSk7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0cmVzdG9yZWQnLCAoKSA9PiB7XG4gICAgICAgIHNpbS5zdGF0ZS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gSW50dWl0aXZlIGtleWJvYXJkIHNob3J0Y3V0c1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgaWYgKGUuY29kZSA9PT0gJ0tleU0nKSB7XG4gICAgICBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB1aS5zeW5jTXV0ZUJ1dHRvbigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoc2ltLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5jb2RlID09PSAnU3BhY2UnIHx8IGUuY29kZSA9PT0gJ0VudGVyJykpIHtcbiAgICAgIGlmICghc2NlbmVSZWFkeSkgcmV0dXJuO1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGF1ZGlvLnBsYXkoJ2dhdmVsX3NlYWwnLCAwLjcyKTtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgaWYgKGUuY29kZSA9PT0gJ1NwYWNlJyAmJiAhc2ltLnN0YXRlLmFjdGl2ZUNyaXNpcykge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGlmIChzaW0uYWR2YW5jZVNlc3Npb24oKSkge1xuICAgICAgICBhdWRpby5wbGF5KCdwYXJjaG1lbnQnLCAwLjcpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnRGlnaXQxJykge1xuICAgICAgdWkub3BlblRhYignZGVjcmVlcycpO1xuICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnRGlnaXQyJykge1xuICAgICAgdWkub3BlblRhYignYm9yZGVycycpO1xuICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnRGlnaXQzJykge1xuICAgICAgdWkub3BlblRhYignY2x1YnMnKTtcbiAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgIHVpLm9wZW5UYWIobnVsbCk7XG4gICAgfVxuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGF1dG9tYXRlZCBwbGF5dGVzdGluZyAmIGluc3BlY3Rpb25cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5zdGF0ZTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIHNpbS5zaW0oc2Vjb25kcyk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zdGF0ZS5wYXVzZWQgPSB0cnVlO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnN0YXRlLnBhdXNlZCA9IGZhbHNlO1xuICAgIH0sXG4gICAgc3RhcnQoKSB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc2ltLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0sXG4gICAgcmVzdGFydCgpIHtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9LFxuICAgIG9wZW5UYWIodGFiOiBEcmF3ZXJUYWIpIHtcbiAgICAgIHVpLm9wZW5UYWIodGFiKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnZ2F2ZWxfc2VhbCdcbiAgfCAncGFyY2htZW50J1xuICB8ICdkZWJhdGVfYmVsbCdcbiAgfCAnY3Jpc2lzX2FsZXJ0J1xuICB8ICdicm9uemVfY2hpbWUnXG4gIHwgJ3RlcnJvcl90b2xsJztcblxuZXhwb3J0IGNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzgsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2RlY3JlZV9tZWFzdXJlX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2Fzc2VtYmx5Lm1wMycsXG4gICAgICBnYXZlbF9zZWFsOiAnYXNzZXRzL2F1ZGlvL3NmeF9nYXZlbF9zZWFsLndhdicsXG4gICAgICBwYXJjaG1lbnQ6ICdhc3NldHMvYXVkaW8vc2Z4X3BhcmNobWVudC53YXYnLFxuICAgICAgZGViYXRlX2JlbGw6ICdhc3NldHMvYXVkaW8vc2Z4X2RlYmF0ZV9iZWxsLndhdicsXG4gICAgICBjcmlzaXNfYWxlcnQ6ICdhc3NldHMvYXVkaW8vc2Z4X2NyaXNpc19hbGVydC53YXYnLFxuICAgICAgYnJvbnplX2NoaW1lOiAnYXNzZXRzL2F1ZGlvL3NmeF9icm9uemVfY2hpbWUud2F2JyxcbiAgICAgIHRlcnJvcl90b2xsOiAnYXNzZXRzL2F1ZGlvL3NmeF90ZXJyb3JfdG9sbC53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDkwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5LCB2b2x1bWUgPSAwLjgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoa2V5LCB7IHZvbHVtZSwgaml0dGVyOiAwLjAzIH0pO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IENsdWJJZCwgRHJhd2VyVGFiLCBHYW1lU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuaW50ZXJmYWNlIEhvdHNwb3RCYWRnZSB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdWI6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5leHBvcnQgY2xhc3MgQ2hhbWJlclNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBTaW11bGF0aW9uO1xuICBwcml2YXRlIG9uT3BlblRhYiE6ICh0YWI6IERyYXdlclRhYiwgZm9jdXNDbHViPzogQ2x1YklkKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uUmVhZHk/OiAoKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgYmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZGVza1Nwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBsYXdtYWtlclNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBib3JkZXJNYXBTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY2x1YlNwcml0ZXMhOiBSZWNvcmQ8Q2x1YklkLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+O1xuICBwcml2YXRlIGhpZ2hsaWdodFJpbmdzITogUmVjb3JkPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzPjtcbiAgcHJpdmF0ZSBiYWRnZXMhOiBSZWNvcmQ8c3RyaW5nLCBIb3RzcG90QmFkZ2U+O1xuICBwcml2YXRlIHRlcnJvclZpZ25ldHRlITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG1ldGVyR2xvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzZWFsU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuXG4gIHByaXZhdGUgd29ybGRXID0gMjA0ODtcbiAgcHJpdmF0ZSB3b3JsZEggPSAxMDI0O1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuXG4gIHByaXZhdGUgYm91bmRTdGF0ZUNoYW5nZT86IChzdGF0ZTogR2FtZVN0YXRlKSA9PiB2b2lkO1xuICBwcml2YXRlIGJvdW5kRGVjcmVlUGFzc2VkPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZFJlc2l6ZT86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0NoYW1iZXJTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgY29uZmlndXJlKFxuICAgIHNpbTogU2ltdWxhdGlvbixcbiAgICBvbk9wZW5UYWI6ICh0YWI6IERyYXdlclRhYiwgZm9jdXNDbHViPzogQ2x1YklkKSA9PiB2b2lkLFxuICAgIG9uUmVhZHk/OiAoKSA9PiB2b2lkXG4gICk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMub25PcGVuVGFiID0gb25PcGVuVGFiO1xuICAgIHRoaXMub25SZWFkeSA9IG9uUmVhZHk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NoYW1iZXJfYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL2Fzc2VtYmx5X2NoYW1iZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdkcmFmdGluZ19kZXNrJywgJ2Fzc2V0cy9zcHJpdGVzL2RyYWZ0aW5nX2Rlc2sucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdsYXdtYWtlcicsICdhc3NldHMvc3ByaXRlcy9sYXdtYWtlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NsdWJfamFjb2JpbicsICdhc3NldHMvc3ByaXRlcy9jbHViX2phY29iaW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjbHViX21vZGVyYXRlJywgJ2Fzc2V0cy9zcHJpdGVzL2NsdWJfbW9kZXJhdGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjbHViX2ZldWlsbGFudCcsICdhc3NldHMvc3ByaXRlcy9jbHViX2ZldWlsbGFudC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JvcmRlcl9tYXAnLCAnYXNzZXRzL3Nwcml0ZXMvYm9yZGVyX21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dheF9zZWFsJywgJ2Fzc2V0cy9zcHJpdGVzL3dheF9zZWFsLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWQgPSAwO1xuICAgIHRoaXMuaGlnaGxpZ2h0UmluZ3MgPSB7fTtcbiAgICB0aGlzLmJhZGdlcyA9IHt9O1xuXG4gICAgLy8gQ2hhbWJlciBiYWNrZ3JvdW5kIGFuY2hvcmVkIGF0IHdvcmxkIGNlbnRlciAoMTAyNCwgNTEyKVxuICAgIHRoaXMuYmcgPSB0aGlzLmFkZC5pbWFnZSh0aGlzLndvcmxkVyAvIDIsIHRoaXMud29ybGRIIC8gMiwgJ2NoYW1iZXJfYmcnKS5zZXREZXB0aCgwKTtcblxuICAgIC8vIFN1YnRsZSBtZXRyaWMgZ29sZCBnbGVhbSBiZW5lYXRoIHRoZSBkcmFmdGluZyBkZXNrIG9uY2UgTWV0cmljIFJlZm9ybSBpcyBlbmFjdGVkXG4gICAgdGhpcy5tZXRlckdsb3cgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpLnNldEFscGhhKDApO1xuXG4gICAgLy8gSW50ZXJhY3RpdmUgY2VudHJhbCBEcmFmdGluZyBEZXNrICsgTGF3bWFrZXIgb24gdGhlIGNlbnRyYWwgbWFyYmxlIG1lZGFsbGlvblxuICAgIGNvbnN0IGRlc2tYID0gMTAyNDtcbiAgICBjb25zdCBkZXNrWSA9IDQ3MjtcbiAgICB0aGlzLmRlc2tTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKGRlc2tYLCBkZXNrWSwgJ2RyYWZ0aW5nX2Rlc2snKVxuICAgICAgLnNldFNjYWxlKDAuNzIpXG4gICAgICAuc2V0RGVwdGgoNSlcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICB0aGlzLmxhd21ha2VyU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShkZXNrWCwgZGVza1kgKyAxMzIsICdsYXdtYWtlcicpXG4gICAgICAuc2V0U2NhbGUoMC43NilcbiAgICAgIC5zZXREZXB0aCg2KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIC8vIFdhci1jb3VuY2lsIGJvcmRlciBtYXAgdGFibGUgb24gdGhlIHVwcGVyLXJpZ2h0IG1hcmJsZSBmbG9vclxuICAgIGNvbnN0IG1hcFggPSAxNTIwO1xuICAgIGNvbnN0IG1hcFkgPSAyMzA7XG4gICAgdGhpcy5ib3JkZXJNYXBTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKG1hcFgsIG1hcFksICdib3JkZXJfbWFwJylcbiAgICAgIC5zZXRTY2FsZSgwLjY0KVxuICAgICAgLnNldERlcHRoKDUpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgLy8gVGhyZWUgUml2YWwgUG9saXRpY2FsIENsdWIgQmVuY2hlcyBwbGFjZWQgaGFybW9uaW91c2x5IGFyb3VuZCB0aGUgaGVtaWN5Y2xlXG4gICAgY29uc3QgamFjb2JpblNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoNTY4LCA1NTgsICdjbHViX2phY29iaW4nKVxuICAgICAgLnNldFNjYWxlKDAuODQpXG4gICAgICAuc2V0RGVwdGgoNSlcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICBjb25zdCBtb2RlcmF0ZVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMTAyNCwgNzcyLCAnY2x1Yl9tb2RlcmF0ZScpXG4gICAgICAuc2V0U2NhbGUoMC44MilcbiAgICAgIC5zZXREZXB0aCg1KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIGNvbnN0IGZldWlsbGFudFNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMTQ4MCwgNTU4LCAnY2x1Yl9mZXVpbGxhbnQnKVxuICAgICAgLnNldFNjYWxlKDAuODQpXG4gICAgICAuc2V0RGVwdGgoNSlcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICB0aGlzLmNsdWJTcHJpdGVzID0ge1xuICAgICAgamFjb2JpbjogamFjb2JpblNwcml0ZSxcbiAgICAgIG1vZGVyYXRlOiBtb2RlcmF0ZVNwcml0ZSxcbiAgICAgIGZldWlsbGFudDogZmV1aWxsYW50U3ByaXRlLFxuICAgIH07XG5cbiAgICAvLyBIaWdobGlnaHQgcmluZ3MgKGRlcHRoIDQpXG4gICAgdGhpcy5jcmVhdGVSaW5nKCdkZXNrJywgZGVza1gsIGRlc2tZICsgMjUsIDE5NSwgMTQ1LCAweGQ5YTc1Nik7XG4gICAgdGhpcy5jcmVhdGVSaW5nKCdib3JkZXJzJywgbWFwWCwgbWFwWSwgMTQ4LCAxMDYsIDB4Yzc3ZDFhKTtcbiAgICB0aGlzLmNyZWF0ZVJpbmcoJ2phY29iaW4nLCA1NjgsIDU1OCwgMTE4LCAxOTAsIDB4YzkyYTNlKTtcbiAgICB0aGlzLmNyZWF0ZVJpbmcoJ21vZGVyYXRlJywgMTAyNCwgNzcyLCAxOTIsIDk4LCAweDJiNmNiMCk7XG4gICAgdGhpcy5jcmVhdGVSaW5nKCdmZXVpbGxhbnQnLCAxNDgwLCA1NTgsIDExOCwgMTkwLCAweGQ5YTc1Nik7XG5cbiAgICAvLyBEaWVnZXRpYyBwYXJjaG1lbnQgbGFiZWxzIGluIHdvcmxkIHNwYWNlXG4gICAgdGhpcy5iYWRnZXNbJ2Rlc2snXSA9IHRoaXMuY3JlYXRlQmFkZ2UoZGVza1gsIGRlc2tZIC0gMTIyLCAnRFJBRlRJTkcgREVTSycsICdEZWNyZWVzICYgTWV0cmljIEJhcicpO1xuICAgIHRoaXMuYmFkZ2VzWydib3JkZXJzJ10gPSB0aGlzLmNyZWF0ZUJhZGdlKG1hcFgsIG1hcFkgLSA5MiwgJ0ZST05USUVSIE1BUCcsICdCb3JkZXJzOiA3NCcpO1xuICAgIHRoaXMuYmFkZ2VzWydqYWNvYmluJ10gPSB0aGlzLmNyZWF0ZUJhZGdlKDU2OCwgMzc4LCAnUkFESUNBTCBKQUNPQklOUycsICdBbGlnbm1lbnQgNTQlJyk7XG4gICAgdGhpcy5iYWRnZXNbJ21vZGVyYXRlJ10gPSB0aGlzLmNyZWF0ZUJhZGdlKDEwMjQsIDg3NCwgJ01PREVSQVRFUycsICdBbGlnbm1lbnQgNjYlJyk7XG4gICAgdGhpcy5iYWRnZXNbJ2ZldWlsbGFudCddID0gdGhpcy5jcmVhdGVCYWRnZSgxNDgwLCAzNzgsICdGRVVJTExBTlRTJywgJ0FsaWdubWVudCA1MiUnKTtcblxuICAgIC8vIEJpbmQgcG9pbnRlciBpbnRlcmFjdGlvbnNcbiAgICBjb25zdCBiaW5kQ2xpY2thYmxlID0gKFxuICAgICAgb2JqOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2UsXG4gICAgICByaW5nS2V5OiBzdHJpbmcsXG4gICAgICB0YWI6IERyYXdlclRhYixcbiAgICAgIGNsdWJJZD86IENsdWJJZFxuICAgICkgPT4ge1xuICAgICAgb2JqLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgICAgdGhpcy5oaWdobGlnaHRSaW5nc1tyaW5nS2V5XT8uc2V0QWxwaGEoMC45NSk7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IG9iaiwgc2NhbGU6IG9iai5zY2FsZSAqIDEuMDQsIGR1cmF0aW9uOiAxMTAsIGVhc2U6ICdTaW5lLmVhc2VPdXQnIH0pO1xuICAgICAgfSk7XG4gICAgICBvYmoub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgIHRoaXMudXBkYXRlVmlzdWFsU3RhdGUodGhpcy5zaW0uc3RhdGUpO1xuICAgICAgICBjb25zdCBiYXNlU2NhbGUgPSB0aGlzLmdldEJhc2VTY2FsZShyaW5nS2V5KTtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogb2JqLCBzY2FsZTogYmFzZVNjYWxlLCBkdXJhdGlvbjogMTEwLCBlYXNlOiAnU2luZS5lYXNlT3V0JyB9KTtcbiAgICAgIH0pO1xuICAgICAgb2JqLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICAgIHRoaXMub25PcGVuVGFiKHRhYiwgY2x1YklkKTtcbiAgICAgIH0pO1xuICAgIH07XG5cbiAgICBiaW5kQ2xpY2thYmxlKHRoaXMuZGVza1Nwcml0ZSwgJ2Rlc2snLCAnZGVjcmVlcycpO1xuICAgIGJpbmRDbGlja2FibGUodGhpcy5sYXdtYWtlclNwcml0ZSwgJ2Rlc2snLCAnZGVjcmVlcycpO1xuICAgIGJpbmRDbGlja2FibGUodGhpcy5ib3JkZXJNYXBTcHJpdGUsICdib3JkZXJzJywgJ2JvcmRlcnMnKTtcbiAgICBiaW5kQ2xpY2thYmxlKGphY29iaW5TcHJpdGUsICdqYWNvYmluJywgJ2NsdWJzJywgJ2phY29iaW4nKTtcbiAgICBiaW5kQ2xpY2thYmxlKG1vZGVyYXRlU3ByaXRlLCAnbW9kZXJhdGUnLCAnY2x1YnMnLCAnbW9kZXJhdGUnKTtcbiAgICBiaW5kQ2xpY2thYmxlKGZldWlsbGFudFNwcml0ZSwgJ2ZldWlsbGFudCcsICdjbHVicycsICdmZXVpbGxhbnQnKTtcblxuICAgIC8vIFdheCBzZWFsIHN0YW1wIHNwcml0ZSAoaGlkZGVuIHVudGlsIGEgZGVjcmVlIHBhc3NlcylcbiAgICB0aGlzLnNlYWxTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKGRlc2tYLCBkZXNrWSAtIDEyLCAnd2F4X3NlYWwnKVxuICAgICAgLnNldERlcHRoKDMwKVxuICAgICAgLnNldEFscGhhKDApXG4gICAgICAuc2V0U2NhbGUoMS44KTtcblxuICAgIC8vIFJlaWduIG9mIFRlcnJvciBjcmltc29uIGF0bW9zcGhlcmljIHZpZ25ldHRlIChjYW1lcmEtc3BhY2UpXG4gICAgdGhpcy50ZXJyb3JWaWduZXR0ZSA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0U2Nyb2xsRmFjdG9yKDApLnNldERlcHRoKDI1KS5zZXRBbHBoYSgwKTtcblxuICAgIC8vIFJlc3BvbnNpdmUgY2FtZXJhIGZyYW1pbmdcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5ib3VuZFJlc2l6ZSA9IChzaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dChzaXplLndpZHRoLCBzaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplKTtcblxuICAgIC8vIFN1YnNjcmliZSB0byBzaW11bGF0aW9uIGV2ZW50c1xuICAgIHRoaXMuYm91bmRTdGF0ZUNoYW5nZSA9IChzdGF0ZTogR2FtZVN0YXRlKSA9PiB0aGlzLnVwZGF0ZVZpc3VhbFN0YXRlKHN0YXRlKTtcbiAgICB0aGlzLmJvdW5kRGVjcmVlUGFzc2VkID0gKCkgPT4gdGhpcy5wbGF5V2F4U2VhbFN0YW1wKCk7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlOmNoYW5nZWQnLCB0aGlzLmJvdW5kU3RhdGVDaGFuZ2UpO1xuICAgIHRoaXMuc2ltLm9uKCdkZWNyZWU6cGFzc2VkJywgdGhpcy5ib3VuZERlY3JlZVBhc3NlZCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmJvdW5kUmVzaXplKSB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5ib3VuZFJlc2l6ZSk7XG4gICAgICBpZiAodGhpcy5ib3VuZFN0YXRlQ2hhbmdlKSB0aGlzLnNpbS5vZmYoJ3N0YXRlOmNoYW5nZWQnLCB0aGlzLmJvdW5kU3RhdGVDaGFuZ2UpO1xuICAgICAgaWYgKHRoaXMuYm91bmREZWNyZWVQYXNzZWQpIHRoaXMuc2ltLm9mZignZGVjcmVlOnBhc3NlZCcsIHRoaXMuYm91bmREZWNyZWVQYXNzZWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy51cGRhdGVWaXN1YWxTdGF0ZSh0aGlzLnNpbS5zdGF0ZSk7XG4gICAgdGhpcy5vblJlYWR5Py4oKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0QmFzZVNjYWxlKGtleTogc3RyaW5nKTogbnVtYmVyIHtcbiAgICBzd2l0Y2ggKGtleSkge1xuICAgICAgY2FzZSAnZGVzayc6XG4gICAgICAgIHJldHVybiAwLjcyO1xuICAgICAgY2FzZSAnYm9yZGVycyc6XG4gICAgICAgIHJldHVybiAwLjY4O1xuICAgICAgY2FzZSAnbW9kZXJhdGUnOlxuICAgICAgICByZXR1cm4gMC44NDtcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVybiAwLjg2O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUmluZyhcbiAgICBrZXk6IHN0cmluZyxcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHJ4OiBudW1iZXIsXG4gICAgcnk6IG51bWJlcixcbiAgICBjb2xvcjogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQpO1xuICAgIGcubGluZVN0eWxlKDUsIGNvbG9yLCAwLjk1KTtcbiAgICBnLnN0cm9rZUVsbGlwc2UoeCwgeSwgcnggKiAyLCByeSAqIDIpO1xuICAgIGcuZmlsbFN0eWxlKGNvbG9yLCAwLjEyKTtcbiAgICBnLmZpbGxFbGxpcHNlKHgsIHksIHJ4ICogMiwgcnkgKiAyKTtcbiAgICBnLnNldEFscGhhKDAuMjgpO1xuICAgIHRoaXMuaGlnaGxpZ2h0UmluZ3Nba2V5XSA9IGc7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUJhZGdlKHg6IG51bWJlciwgeTogbnVtYmVyLCB0aXRsZTogc3RyaW5nLCBzdWJ0aXRsZTogc3RyaW5nKTogSG90c3BvdEJhZGdlIHtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoeCwgeSkuc2V0RGVwdGgoMTQpO1xuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtMTAsIHRpdGxlLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZjRlYmQ4JyxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IHN1YiA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAxMiwgc3VidGl0bGUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNlNWI5NmInLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgdyA9IE1hdGgubWF4KGxhYmVsLndpZHRoLCBzdWIud2lkdGgpICsgMjg7XG4gICAgY29uc3QgaCA9IDU0O1xuICAgIGJnLmZpbGxTdHlsZSgweDE0MjEzZCwgMC45Mik7XG4gICAgYmcuZmlsbFJvdW5kZWRSZWN0KC13IC8gMiwgLWggLyAyLCB3LCBoLCA4KTtcbiAgICBiZy5saW5lU3R5bGUoMi41LCAweGI4ODYzYiwgMSk7XG4gICAgYmcuc3Ryb2tlUm91bmRlZFJlY3QoLXcgLyAyLCAtaCAvIDIsIHcsIGgsIDgpO1xuXG4gICAgY29udGFpbmVyLmFkZChbYmcsIGxhYmVsLCBzdWJdKTtcbiAgICByZXR1cm4geyBjb250YWluZXIsIGJnLCBsYWJlbCwgc3ViIH07XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd0JhZGdlKGJhZGdlOiBIb3RzcG90QmFkZ2UsIHN1YlRleHQ6IHN0cmluZywgYWxlcnRDb2xvcj86IG51bWJlcik6IHZvaWQge1xuICAgIGJhZGdlLnN1Yi5zZXRUZXh0KHN1YlRleHQpO1xuICAgIGNvbnN0IHcgPSBNYXRoLm1heChiYWRnZS5sYWJlbC53aWR0aCwgYmFkZ2Uuc3ViLndpZHRoKSArIDI4O1xuICAgIGNvbnN0IGggPSA1NDtcbiAgICBiYWRnZS5iZy5jbGVhcigpO1xuICAgIGJhZGdlLmJnLmZpbGxTdHlsZShhbGVydENvbG9yID8/IDB4MTQyMTNkLCAwLjk0KTtcbiAgICBiYWRnZS5iZy5maWxsUm91bmRlZFJlY3QoLXcgLyAyLCAtaCAvIDIsIHcsIGgsIDgpO1xuICAgIGJhZGdlLmJnLmxpbmVTdHlsZSgyLjUsIGFsZXJ0Q29sb3IgPyAweGZmZDA4MCA6IDB4Yjg4NjNiLCAxKTtcbiAgICBiYWRnZS5iZy5zdHJva2VSb3VuZGVkUmVjdCgtdyAvIDIsIC1oIC8gMiwgdywgaCwgOCk7XG4gICAgYmFkZ2Uuc3ViLnNldENvbG9yKGFsZXJ0Q29sb3IgPyAnI2ZmZjVkYycgOiAnI2U1Yjk2YicpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDYW1lcmFMYXlvdXQodmlld1c6IG51bWJlciwgdmlld0g6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGlmICghY2FtKSByZXR1cm47XG4gICAgY29uc3QgY292ZXJab29tID0gTWF0aC5tYXgodmlld1cgLyB0aGlzLndvcmxkVywgdmlld0ggLyB0aGlzLndvcmxkSCk7XG4gICAgY29uc3QgZml0SW50ZXJhY3RpdmVab29tID0gTWF0aC5taW4oTWF0aC5tYXgoMzIwLCB2aWV3VykgLyAxNjIwLCBNYXRoLm1heCgyNDAsIHZpZXdIIC0gOTYpIC8gOTIwKTtcbiAgICBjb25zdCB6b29tID0gTWF0aC5tYXgoY292ZXJab29tLCBNYXRoLm1pbigxLjE1LCBmaXRJbnRlcmFjdGl2ZVpvb20pKTtcbiAgICBjYW0uc2V0Wm9vbSh6b29tKTtcbiAgICBjYW0uY2VudGVyT24oMTAyNCwgNTEyKTtcblxuICAgIC8vIFJlZHJhdyBjYW1lcmEtc3BhY2UgVGVycm9yIHZpZ25ldHRlXG4gICAgdGhpcy50ZXJyb3JWaWduZXR0ZS5jbGVhcigpO1xuICAgIGNvbnN0IGJvcmRlciA9IE1hdGgubWluKHZpZXdXLCB2aWV3SCkgKiAwLjA4O1xuICAgIHRoaXMudGVycm9yVmlnbmV0dGUubGluZVN0eWxlKGJvcmRlciwgMHg5YjFiMzAsIDAuNjUpO1xuICAgIHRoaXMudGVycm9yVmlnbmV0dGUuc3Ryb2tlUmVjdCgwLCAwLCB2aWV3Vywgdmlld0gpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVWaXN1YWxTdGF0ZShzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmJhZGdlcyB8fCAhdGhpcy5oaWdobGlnaHRSaW5ncykgcmV0dXJuO1xuXG4gICAgLy8gRGVzayBiYWRnZVxuICAgIGNvbnN0IGRlc2tTdWIgPSBzdGF0ZS5hY3RpdmVEZWJhdGVcbiAgICAgID8gJ0JJTEwgU1RBTExFRCEnXG4gICAgICA6IHN0YXRlLm1ldHJpY0xldmVsID4gMFxuICAgICAgPyBgQnJvbnplIE1ldGVyIE1rLiR7c3RhdGUubWV0cmljTGV2ZWx9YFxuICAgICAgOiBgUmVmb3JtcyAke3N0YXRlLnBsYXllci5lbmFjdGVkUmVmb3Jtc30vJHtzdGF0ZS5wbGF5ZXIudG90YWxSZWZvcm1zfWA7XG4gICAgdGhpcy5yZWRyYXdCYWRnZSh0aGlzLmJhZGdlc1snZGVzayddLCBkZXNrU3ViLCBzdGF0ZS5hY3RpdmVEZWJhdGUgPyAweDliNGQxMiA6IHVuZGVmaW5lZCk7XG4gICAgdGhpcy5oaWdobGlnaHRSaW5nc1snZGVzayddLnNldEFscGhhKHN0YXRlLmFjdGl2ZURlYmF0ZSA/IDAuOTIgOiAwLjM1KTtcblxuICAgIC8vIEJvcmRlcnMgYmFkZ2VcbiAgICBjb25zdCBtYXhUaHJlYXQgPSBNYXRoLm1heCguLi5zdGF0ZS5mcm9udGllcnMubWFwKChmKSA9PiBmLnRocmVhdCkpO1xuICAgIHRoaXMucmVkcmF3QmFkZ2UoXG4gICAgICB0aGlzLmJhZGdlc1snYm9yZGVycyddLFxuICAgICAgYFNlY3VyaXR5ICR7c3RhdGUuYm9yZGVyc30gXHUyMDIyIE1heCBUaHJlYXQgJHttYXhUaHJlYXR9JWAsXG4gICAgICBzdGF0ZS5ib3JkZXJzIDw9IDM1IHx8IG1heFRocmVhdCA+PSA2MCA/IDB4OWIxYjMwIDogdW5kZWZpbmVkXG4gICAgKTtcbiAgICB0aGlzLmhpZ2hsaWdodFJpbmdzWydib3JkZXJzJ10uc2V0QWxwaGEoc3RhdGUuYm9yZGVycyA8PSAzNSA/IDAuOSA6IDAuMyk7XG5cbiAgICAvLyBQb2xpdGljYWwgY2x1YnMgYmFkZ2VzICYgYWdpdGF0aW9uIHJpbmdzXG4gICAgZm9yIChjb25zdCBpZCBvZiBbJ2phY29iaW4nLCAnbW9kZXJhdGUnLCAnZmV1aWxsYW50J10gYXMgQ2x1YklkW10pIHtcbiAgICAgIGNvbnN0IGNsdWIgPSBzdGF0ZS5jbHVic1tpZF07XG4gICAgICBjb25zdCBkZWJhdGluZyA9IHN0YXRlLmFjdGl2ZURlYmF0ZT8uY2x1YklkID09PSBpZDtcbiAgICAgIHRoaXMucmVkcmF3QmFkZ2UoXG4gICAgICAgIHRoaXMuYmFkZ2VzW2lkXSxcbiAgICAgICAgZGViYXRpbmcgPyAnU1RBTExJTkcgQklMTCEnIDogYEFsaWdubWVudCAke2NsdWIuYWxpZ25tZW50fSVgLFxuICAgICAgICBkZWJhdGluZyA/IDB4YTYxYzJlIDogdW5kZWZpbmVkXG4gICAgICApO1xuICAgICAgdGhpcy5oaWdobGlnaHRSaW5nc1tpZF0uc2V0QWxwaGEoZGViYXRpbmcgPyAwLjk1IDogMC4yNSk7XG4gICAgfVxuXG4gICAgLy8gR2xlYW1pbmcgYnJvbnplIG1ldGVyIGF1cmEgb24gdGhlIGRlc2sgd2hlbiBNZXRyaWMgUmVmb3JtIGVuYWN0ZWRcbiAgICB0aGlzLm1ldGVyR2xvdy5jbGVhcigpO1xuICAgIGlmIChzdGF0ZS5tZXRyaWNMZXZlbCA+IDApIHtcbiAgICAgIHRoaXMubWV0ZXJHbG93LmZpbGxTdHlsZSgweGU1Yjk2YiwgMC4yMik7XG4gICAgICB0aGlzLm1ldGVyR2xvdy5maWxsRWxsaXBzZSgxMDI0LCA0NzIsIDM5MCwgMjQwKTtcbiAgICAgIHRoaXMubWV0ZXJHbG93LnNldEFscGhhKDAuNzUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1ldGVyR2xvdy5zZXRBbHBoYSgwKTtcbiAgICB9XG5cbiAgICAvLyBUZXJyb3IgdmlnbmV0dGUgaW50ZW5zaXR5XG4gICAgaWYgKHN0YXRlLnRlcnJvclNwaXJhbCkge1xuICAgICAgdGhpcy50ZXJyb3JWaWduZXR0ZS5zZXRBbHBoYSgwLjc1KTtcbiAgICB9IGVsc2UgaWYgKHN0YXRlLmxpYmVydGllcyA8IDQyKSB7XG4gICAgICB0aGlzLnRlcnJvclZpZ25ldHRlLnNldEFscGhhKDAuMzIpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRlcnJvclZpZ25ldHRlLnNldEFscGhhKDApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGxheVdheFNlYWxTdGFtcCgpOiB2b2lkIHtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy5zZWFsU3ByaXRlKTtcbiAgICB0aGlzLnNlYWxTcHJpdGUuc2V0UG9zaXRpb24oMTAyNCwgNDU2KS5zZXRBbHBoYSgxKS5zZXRTY2FsZSgyLjMpLnNldEFuZ2xlKC0xMik7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy5zZWFsU3ByaXRlLFxuICAgICAgc2NhbGU6IDAuNzgsXG4gICAgICBhbmdsZTogMCxcbiAgICAgIGR1cmF0aW9uOiAyMTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZUluJyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjIwLCAwLjAwOCk7XG4gICAgICAgIHRoaXMuc3Bhd25TZWFsUGFydGljbGVzKDEwMjQsIDQ1Nik7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogdGhpcy5zZWFsU3ByaXRlLFxuICAgICAgICAgIHNjYWxlOiAwLjg2LFxuICAgICAgICAgIGR1cmF0aW9uOiAxNDAsXG4gICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgICB0YXJnZXRzOiB0aGlzLnNlYWxTcHJpdGUsXG4gICAgICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgICAgICBkZWxheTogOTUwLFxuICAgICAgICAgICAgICBkdXJhdGlvbjogNDUwLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blNlYWxQYXJ0aWNsZXMoeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjb2xvcnMgPSBbMHhiMzIwMzQsIDB4ZDlhNzU2LCAweGY0ZWJkOF07XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxODsgaSsrKSB7XG4gICAgICBjb25zdCBhbmcgPSAoTWF0aC5QSSAqIDIgKiBpKSAvIDE4ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4yNTtcbiAgICAgIGNvbnN0IGRpc3QgPSA2MCArIE1hdGgucmFuZG9tKCkgKiA5MDtcbiAgICAgIGNvbnN0IGRvdCA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoeCwgeSwgNCArIE1hdGgucmFuZG9tKCkgKiA0LCBjb2xvcnNbaSAlIGNvbG9ycy5sZW5ndGhdLCAwLjk1KVxuICAgICAgICAuc2V0RGVwdGgoMjkpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogZG90LFxuICAgICAgICB4OiB4ICsgTWF0aC5jb3MoYW5nKSAqIGRpc3QsXG4gICAgICAgIHk6IHkgKyBNYXRoLnNpbihhbmcpICogZGlzdCxcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIHNjYWxlOiAwLjIsXG4gICAgICAgIGR1cmF0aW9uOiA1MjAgKyBNYXRoLnJhbmRvbSgpICogMjQwLFxuICAgICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IGRvdC5kZXN0cm95KCksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZGVsdGEgKiAwLjAwMTtcbiAgICAvLyBHZW50bGUgbGl2aW5nIGFzc2VtYmx5IG1vdGlvbiAobGF3bWFrZXIgZHJhZnRpbmcgJiBkZWJhdGluZyBjbHViIGFnaXRhdGlvbilcbiAgICBpZiAodGhpcy5sYXdtYWtlclNwcml0ZSkge1xuICAgICAgdGhpcy5sYXdtYWtlclNwcml0ZS5zZXRBbmdsZShNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAyLjIpICogMS40KTtcbiAgICB9XG4gICAgY29uc3QgYWN0aXZlRGViYXRlID0gdGhpcy5zaW0/LnN0YXRlLmFjdGl2ZURlYmF0ZTtcbiAgICBpZiAoYWN0aXZlRGViYXRlICYmIHRoaXMuY2x1YlNwcml0ZXM/LlthY3RpdmVEZWJhdGUuY2x1YklkXSkge1xuICAgICAgY29uc3Qgc3AgPSB0aGlzLmNsdWJTcHJpdGVzW2FjdGl2ZURlYmF0ZS5jbHViSWRdO1xuICAgICAgc3Auc2V0QW5nbGUoTWF0aC5zaW4odGhpcy5lbGFwc2VkICogOS41KSAqIDIuMik7XG4gICAgICBjb25zdCByaW5nID0gdGhpcy5oaWdobGlnaHRSaW5nc1thY3RpdmVEZWJhdGUuY2x1YklkXTtcbiAgICAgIGlmIChyaW5nKSByaW5nLnNldEFscGhhKDAuNTUgKyBNYXRoLmFicyhNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA1LjIpKSAqIDAuNDUpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5jbHViU3ByaXRlcykge1xuICAgICAgZm9yIChjb25zdCBpZCBvZiBbJ2phY29iaW4nLCAnbW9kZXJhdGUnLCAnZmV1aWxsYW50J10gYXMgQ2x1YklkW10pIHtcbiAgICAgICAgdGhpcy5jbHViU3ByaXRlc1tpZF0uc2V0QW5nbGUoMCk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICh0aGlzLnNpbT8uc3RhdGUubWV0cmljTGV2ZWwgJiYgdGhpcy5tZXRlckdsb3cpIHtcbiAgICAgIHRoaXMubWV0ZXJHbG93LnNldEFscGhhKDAuNDUgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAyLjYpICogMC4yNSk7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHsgQ2x1YklkLCBDbHViU3RhdGUsIENyaXNpc0V2ZW50LCBEZWNyZWVEZWYsIEZyb250aWVyU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBTZXNzaW9uSW5mbyB7XG4gIHNlc3Npb246IG51bWJlcjtcbiAgeWVhckxhYmVsOiBzdHJpbmc7XG4gIGVyYU5hbWU6IHN0cmluZztcbiAgY29hbGl0aW9uUHJlc3N1cmU6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IFNFU1NJT05TOiBTZXNzaW9uSW5mb1tdID0gW1xuICB7IHNlc3Npb246IDEsIHllYXJMYWJlbDogJzE3ODkgXHUyMDIyIFN1bW1lcicsIGVyYU5hbWU6ICdOaWdodCBvZiBBYm9saXRpb24nLCBjb2FsaXRpb25QcmVzc3VyZTogNCB9LFxuICB7IHNlc3Npb246IDIsIHllYXJMYWJlbDogJzE3ODkgXHUyMDIyIEF1dHVtbicsIGVyYU5hbWU6ICdDaGFydGVyIG9mIFJpZ2h0cycsIGNvYWxpdGlvblByZXNzdXJlOiA1IH0sXG4gIHsgc2Vzc2lvbjogMywgeWVhckxhYmVsOiAnMTc5MCBcdTIwMjIgU3ByaW5nJywgZXJhTmFtZTogJ0Jyb256ZSBNZXRlciBDb21taXNzaW9uJywgY29hbGl0aW9uUHJlc3N1cmU6IDYgfSxcbiAgeyBzZXNzaW9uOiA0LCB5ZWFyTGFiZWw6ICcxNzkwIFx1MjAyMiBBdXR1bW4nLCBlcmFOYW1lOiAnRmVkZXJhdGlvbiAmIENpdmljIFVuaXR5JywgY29hbGl0aW9uUHJlc3N1cmU6IDcgfSxcbiAgeyBzZXNzaW9uOiA1LCB5ZWFyTGFiZWw6ICcxNzkxIFx1MjAyMiBTcHJpbmcnLCBlcmFOYW1lOiAnQ29uc3RpdHV0aW9uYWwgSnVkaWNpYXJ5JywgY29hbGl0aW9uUHJlc3N1cmU6IDEwIH0sXG4gIHsgc2Vzc2lvbjogNiwgeWVhckxhYmVsOiAnMTc5MSBcdTIwMjIgQXV0dW1uJywgZXJhTmFtZTogJ0xlZ2lzbGF0aXZlIEFzc2VtYmx5JywgY29hbGl0aW9uUHJlc3N1cmU6IDEyIH0sXG4gIHsgc2Vzc2lvbjogNywgeWVhckxhYmVsOiAnMTc5MiBcdTIwMjIgU3ByaW5nJywgZXJhTmFtZTogJ0NvYWxpdGlvbiBXYXIgRGVjbGFyZWQnLCBjb2FsaXRpb25QcmVzc3VyZTogMTYgfSxcbiAgeyBzZXNzaW9uOiA4LCB5ZWFyTGFiZWw6ICcxNzkyIFx1MjAyMiBBdXR1bW4nLCBlcmFOYW1lOiAnRGVmZW5zZSBvZiBWYWxteScsIGNvYWxpdGlvblByZXNzdXJlOiAxOCB9LFxuICB7IHNlc3Npb246IDksIHllYXJMYWJlbDogJzE3OTMgXHUyMDIyIFNwcmluZycsIGVyYU5hbWU6ICdGcm9udGllciAmIEJyZWFkIENyaXNpcycsIGNvYWxpdGlvblByZXNzdXJlOiAyMCB9LFxuICB7IHNlc3Npb246IDEwLCB5ZWFyTGFiZWw6ICcxNzkzIFx1MjAyMiBBdXR1bW4nLCBlcmFOYW1lOiAnVHJpYWwgb2YgRHVlIFByb2Nlc3MnLCBjb2FsaXRpb25QcmVzc3VyZTogMTkgfSxcbiAgeyBzZXNzaW9uOiAxMSwgeWVhckxhYmVsOiAnMTc5NCBcdTIwMjIgU3ByaW5nJywgZXJhTmFtZTogJ1N0YW5kYXJkIG9mIHRoZSBSZXB1YmxpYycsIGNvYWxpdGlvblByZXNzdXJlOiAxNiB9LFxuICB7IHNlc3Npb246IDEyLCB5ZWFyTGFiZWw6ICcxNzk0IFx1MjAyMiBBdXR1bW4nLCBlcmFOYW1lOiAnVmVyZGljdCBvZiAxNzk0JywgY29hbGl0aW9uUHJlc3N1cmU6IDEyIH0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbENsdWJzKCk6IFJlY29yZDxDbHViSWQsIENsdWJTdGF0ZT4ge1xuICByZXR1cm4ge1xuICAgIGphY29iaW46IHtcbiAgICAgIGlkOiAnamFjb2JpbicsXG4gICAgICBuYW1lOiAnUmFkaWNhbCBKYWNvYmlucycsXG4gICAgICBzaG9ydE5hbWU6ICdKYWNvYmlucycsXG4gICAgICBpZGVvbG9neTogJ0RlbWFuZCBzd2lmdCBhYm9saXRpb24gb2YgcHJpdmlsZWdlLCBzdHJvbmcgZnJvbnRpZXIgZGVmZW5zZSwgYW5kIGJvbGQgZWdhbGl0YXJpYW4gZGVjcmVlcy4nLFxuICAgICAgY29sb3I6ICcjYjMyMDM0JyxcbiAgICAgIGFsaWdubWVudDogNTQsXG4gICAgICBhZ2l0YXRlZDogZmFsc2UsXG4gICAgICBsYXN0UmVtYXJrOiAnU3dlZXAgYXdheSBldmVyeSBmZXVkYWwgcmVsaWMgYmVmb3JlIGZvcmVpZ24ga2luZ3MgbWFyY2ggb24gUGFyaXMhJyxcbiAgICB9LFxuICAgIG1vZGVyYXRlOiB7XG4gICAgICBpZDogJ21vZGVyYXRlJyxcbiAgICAgIG5hbWU6ICdNb2RlcmF0ZSBDb25zdGl0dXRpb25hbGlzdHMnLFxuICAgICAgc2hvcnROYW1lOiAnTW9kZXJhdGVzJyxcbiAgICAgIGlkZW9sb2d5OiAnQ2hhbXBpb24gZHVlLXByb2Nlc3MgY291cnRzLCByYXRpb25hbCBkZWNpbWFsIHdlaWdodHMsIGFuZCBiYWxhbmNlZCBjb25zdGl0dXRpb25hbCBsaWJlcnR5LicsXG4gICAgICBjb2xvcjogJyMyNTRhOGEnLFxuICAgICAgYWxpZ25tZW50OiA2NixcbiAgICAgIGFnaXRhdGVkOiBmYWxzZSxcbiAgICAgIGxhc3RSZW1hcms6ICdMYXcgYW5kIHJlYXNvbiBtdXN0IG91dGxhc3Qgd2FydGltZSBwYW5pYy4nLFxuICAgIH0sXG4gICAgZmV1aWxsYW50OiB7XG4gICAgICBpZDogJ2ZldWlsbGFudCcsXG4gICAgICBuYW1lOiAnRmV1aWxsYW50cycsXG4gICAgICBzaG9ydE5hbWU6ICdGZXVpbGxhbnRzJyxcbiAgICAgIGlkZW9sb2d5OiAnUHJpb3JpdGl6ZSBmaXNjYWwgc3RhYmlsaXR5LCBtZWFzdXJlZCByZWZvcm0sIGFuZCBwcm92aW5jaWFsIHByb3BlcnR5IG9yZGVyLicsXG4gICAgICBjb2xvcjogJyNiODg2M2InLFxuICAgICAgYWxpZ25tZW50OiA1MixcbiAgICAgIGFnaXRhdGVkOiBmYWxzZSxcbiAgICAgIGxhc3RSZW1hcms6ICdIYXN0eSBkZWNyZWVzIHJpc2sgZW1wdHlpbmcgdGhlIHRyZWFzdXJ5IGFuZCBhbGllbmF0aW5nIHRoZSBwcm92aW5jZXMuJyxcbiAgICB9LFxuICB9O1xufVxuXG5leHBvcnQgY29uc3QgTEFORE1BUktfREVDUkVFUzogRGVjcmVlRGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ2Fib2xpc2hfZmV1ZGFsJyxcbiAgICB0aXRsZTogJ0Fib2xpdGlvbiBvZiBGZXVkYWwgRHVlcycsXG4gICAgeWVhclRhZzogJ0F1ZyAxNzg5JyxcbiAgICBjYXRlZ29yeTogJ2NpdmljJyxcbiAgICBtaW5TZXNzaW9uOiAxLFxuICAgIHRyZWFzdXJ5Q29zdDogMTAsXG4gICAgZGVzY3JpcHRpb246ICdFbmQgbm9ibGUgdGl0aGVzLCBzZWlnbmV1cmlhbCB0b2xscywgYW5kIGhlcmVkaXRhcnkgdGF4IGV4ZW1wdGlvbnMgYWNyb3NzIEZyYW5jZS4nLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnRGlzbWFudGxlZCBjZW50dXJpZXMgb2YgZmV1ZGFsIHByaXZpbGVnZSBpbiBhIHNpbmdsZSBoaXN0b3JpYyBBc3NlbWJseSBzZXNzaW9uLicsXG4gICAgZWZmZWN0czoge1xuICAgICAgdHJ1c3Q6IDE0LFxuICAgICAgbGliZXJ0aWVzOiAxMCxcbiAgICAgIHRyZWFzdXJ5OiA2LFxuICAgICAgY2x1YnM6IHsgamFjb2JpbjogMTQsIG1vZGVyYXRlOiA2LCBmZXVpbGxhbnQ6IC0xMiB9LFxuICAgIH0sXG4gICAgb3Bwb3NpbmdDbHViOiAnZmV1aWxsYW50JyxcbiAgICBzdGFsbFRocmVzaG9sZDogNTgsXG4gICAgZGViYXRlQXJndW1lbnQ6ICdGZXVpbGxhbnQgZGVwdXRpZXMgcHJvdGVzdCB0aGF0IGFicnVwdCBhYm9saXRpb24gb2YgZHVlcyB3aXRob3V0IGNvbXBlbnNhdGlvbiB3aWxsIHVuc2V0dGxlIHByb3ZpbmNpYWwgZXN0YXRlcyEnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkZWNsYXJhdGlvbl9yaWdodHMnLFxuICAgIHRpdGxlOiAnRGVjbGFyYXRpb24gb2YgdGhlIFJpZ2h0cyBvZiBNYW4gJiBDaXRpemVuJyxcbiAgICB5ZWFyVGFnOiAnQXVnIDE3ODknLFxuICAgIGNhdGVnb3J5OiAncmlnaHRzJyxcbiAgICBtaW5TZXNzaW9uOiAxLFxuICAgIHRyZWFzdXJ5Q29zdDogMTIsXG4gICAgZGVzY3JpcHRpb246ICdFbnNocmluZSBlcXVhbGl0eSBiZWZvcmUgdGhlIGxhdywgZnJlZWRvbSBvZiBzcGVlY2gsIGFuZCBwcmVzdW1wdGlvbiBvZiBpbm5vY2VuY2UuJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0ZvdW5kYXRpb25hbCBjaGFydGVyIG9mIHVuaXZlcnNhbCBjaXZpYyByaWdodHMgYW5kIGFjY291bnRhYmxlIGdvdmVybm1lbnQuJyxcbiAgICBlZmZlY3RzOiB7XG4gICAgICB0cnVzdDogMTIsXG4gICAgICBsaWJlcnRpZXM6IDE2LFxuICAgICAgY2x1YnM6IHsgbW9kZXJhdGU6IDE0LCBqYWNvYmluOiA4LCBmZXVpbGxhbnQ6IC02IH0sXG4gICAgfSxcbiAgICBvcHBvc2luZ0NsdWI6ICdmZXVpbGxhbnQnLFxuICAgIHN0YWxsVGhyZXNob2xkOiA1MCxcbiAgICBkZWJhdGVBcmd1bWVudDogJ0NvbnNlcnZhdGl2ZSBkZXB1dGllcyBkZW1hbmQgbmFycm93ZXIgc3VmZnJhZ2UgY2xhdXNlcyBiZWZvcmUgcmF0aWZ5aW5nIHRoZSBmdWxsIERlY2xhcmF0aW9uIScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21ldHJpY19zeXN0ZW0nLFxuICAgIHRpdGxlOiAnVW5pZm9ybSBEZWNpbWFsIE1ldGVyICYgS2lsb2dyYW0gQWN0JyxcbiAgICB5ZWFyVGFnOiAnMTc5MCcsXG4gICAgY2F0ZWdvcnk6ICdtZXRyaWMnLFxuICAgIG1pblNlc3Npb246IDIsXG4gICAgdHJlYXN1cnlDb3N0OiAxNixcbiAgICBkZXNjcmlwdGlvbjogJ1JlcGxhY2UgODAwIGxvY2FsIGZldWRhbCB3ZWlnaHRzIHdpdGggZ2xlYW1pbmcgYnJvbnplIG1ldGVyIGJhcnMgYW5kIGRlY2ltYWwgZ3JhbXMuJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1VuaWZpZWQgY29tbWVyY2UgYW5kIHNjaWVuY2Ugd2l0aCBhIHJhdGlvbmFsIGJhc2UtMTAgc3RhbmRhcmQgZm9yIGFsbCBjaXRpemVucy4nLFxuICAgIGVmZmVjdHM6IHtcbiAgICAgIHRydXN0OiAxMCxcbiAgICAgIGxpYmVydGllczogNixcbiAgICAgIHRyZWFzdXJ5OiAxNCxcbiAgICAgIGNsdWJzOiB7IG1vZGVyYXRlOiAxNCwgZmV1aWxsYW50OiA4LCBqYWNvYmluOiAtNSB9LFxuICAgIH0sXG4gICAgb3Bwb3NpbmdDbHViOiAnamFjb2JpbicsXG4gICAgc3RhbGxUaHJlc2hvbGQ6IDUyLFxuICAgIGRlYmF0ZUFyZ3VtZW50OiAnUmFkaWNhbCBiZW5jaGVzIGFyZ3VlIHRoYXQgc3VydmV5aW5nIG1lcmlkaWFuIGFyY3MgZGlzdHJhY3RzIGZyb20gdXJnZW50IGJyZWFkIHByaWNlcyBhbmQgZnJvbnRpZXIgcGVyaWwhJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZHVlX3Byb2Nlc3NfY291cnRzJyxcbiAgICB0aXRsZTogJ0luZGVwZW5kZW50IER1ZS1Qcm9jZXNzIENvdXJ0cyAmIEp1cnkgVHJpYWwnLFxuICAgIHllYXJUYWc6ICcxNzkxJyxcbiAgICBjYXRlZ29yeTogJ2NvdXJ0cycsXG4gICAgbWluU2Vzc2lvbjogMyxcbiAgICB0cmVhc3VyeUNvc3Q6IDE0LFxuICAgIGRlc2NyaXB0aW9uOiAnR3VhcmFudGVlIHB1YmxpYyBqdXJ5IHRyaWFscywgbGVnYWwgY291bnNlbCwgYW5kIGp1ZGljaWFsIG92ZXJzaWdodCBhZ2FpbnN0IGFyYml0cmFyeSBhcnJlc3QuJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1NoaWVsZGVkIGNpdGl6ZW5zIGZyb20gc2VjcmV0IHRyaWJ1bmFscyBhbmQgYXJiaXRyYXJ5IHdhcnRpbWUgZGV0ZW50aW9uLicsXG4gICAgZWZmZWN0czoge1xuICAgICAgdHJ1c3Q6IDgsXG4gICAgICBsaWJlcnRpZXM6IDE4LFxuICAgICAgY2x1YnM6IHsgbW9kZXJhdGU6IDE2LCBmZXVpbGxhbnQ6IDYsIGphY29iaW46IC0xMCB9LFxuICAgIH0sXG4gICAgb3Bwb3NpbmdDbHViOiAnamFjb2JpbicsXG4gICAgc3RhbGxUaHJlc2hvbGQ6IDU4LFxuICAgIGRlYmF0ZUFyZ3VtZW50OiAnSmFjb2JpbiBvcmF0b3JzIHdhcm4gdGhhdCBmb3JtYWwganVyeSBwcm9jZWR1cmVzIGFyZSB0b28gc2xvdyB0byBjYXRjaCByb3lhbGlzdCBzcGllcyBpbiB3YXJ0aW1lIScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NlY3VsYXJfY2l2aWxfY29kZScsXG4gICAgdGl0bGU6ICdTZWN1bGFyIENpdmlsIENvZGUgJiBMZWdhbCBFcXVhbGl0eScsXG4gICAgeWVhclRhZzogJzE3OTInLFxuICAgIGNhdGVnb3J5OiAnY2l2aWMnLFxuICAgIG1pblNlc3Npb246IDUsXG4gICAgdHJlYXN1cnlDb3N0OiAxNSxcbiAgICBkZXNjcmlwdGlvbjogJ0VzdGFibGlzaCB1bmlmb3JtIGNpdmlsIHJlZ2lzdHJpZXMsIGVxdWFsIGluaGVyaXRhbmNlLCBhbmQgc2VjdWxhciBlcXVhbGl0eSBiZWZvcmUgdGhlIHN0YXRlLicsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdDcmVhdGVkIGEgc2luZ2xlIGxlZ2FsIGNpdGl6ZW5zaGlwIGFjcm9zcyBhbGwgRnJlbmNoIGRlcGFydG1lbnRzLicsXG4gICAgZWZmZWN0czoge1xuICAgICAgdHJ1c3Q6IDEwLFxuICAgICAgbGliZXJ0aWVzOiAxMixcbiAgICAgIGNsdWJzOiB7IGphY29iaW46IDEyLCBtb2RlcmF0ZTogOCwgZmV1aWxsYW50OiAtMTUgfSxcbiAgICB9LFxuICAgIG9wcG9zaW5nQ2x1YjogJ2ZldWlsbGFudCcsXG4gICAgc3RhbGxUaHJlc2hvbGQ6IDYyLFxuICAgIGRlYmF0ZUFyZ3VtZW50OiAnRmV1aWxsYW50IGRlbGVnYXRlcyB3YXJuIHRoYXQgc3dlZXBpbmcgc2VjdWxhcml6YXRpb24gbWF5IHNwYXJrIHVucmVzdCBpbiBjb25zZXJ2YXRpdmUgcHJvdmluY2VzIScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21ldHJpY19hY2FkZW15JyxcbiAgICB0aXRsZTogJ05hdGlvbmFsIE1ldHJpYyBFZHVjYXRpb24gJiBCcm9uemUgU3RhbmRhcmRzJyxcbiAgICB5ZWFyVGFnOiAnMTc5MycsXG4gICAgY2F0ZWdvcnk6ICdtZXRyaWMnLFxuICAgIG1pblNlc3Npb246IDcsXG4gICAgdHJlYXN1cnlDb3N0OiAxNixcbiAgICBkZXNjcmlwdGlvbjogJ0Rpc3RyaWJ1dGUgY2FsaWJyYXRlZCBicm9uemUgbWV0ZXIgYmFycyBhbmQgZGVjaW1hbCBoYW5kYm9va3MgdG8gZXZlcnkgbWFya2V0IHRvd24uJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0NlbWVudGVkIGRlY2ltYWwgd2VpZ2h0cyBhbmQgbWVhc3VyZXMgYXMgYW4gZW5kdXJpbmcgbGVnYWN5IG9mIHRoZSBSZXZvbHV0aW9uLicsXG4gICAgZWZmZWN0czoge1xuICAgICAgdHJ1c3Q6IDEyLFxuICAgICAgbGliZXJ0aWVzOiA4LFxuICAgICAgdHJlYXN1cnk6IDE4LFxuICAgICAgY2x1YnM6IHsgbW9kZXJhdGU6IDEyLCBmZXVpbGxhbnQ6IDgsIGphY29iaW46IDYgfSxcbiAgICB9LFxuICAgIG9wcG9zaW5nQ2x1YjogJ2phY29iaW4nLFxuICAgIHN0YWxsVGhyZXNob2xkOiA0NSxcbiAgICBkZWJhdGVBcmd1bWVudDogJ1dhcnRpbWUgZGVwdXRpZXMgaW5zaXN0IGJyb256ZSBzdG9ja3Mgc2hvdWxkIGdvIHRvIGNhbm5vbiBmb3VuZHJpZXMgaW5zdGVhZCBvZiBtYXJrZXQgbWV0ZXIgYmFycyEnLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxGcm9udGllcnMoKTogRnJvbnRpZXJTdGF0ZVtdIHtcbiAgcmV0dXJuIFtcbiAgICB7XG4gICAgICBpZDogJ3JoaW5lJyxcbiAgICAgIG5hbWU6ICdSaGluZSBGcm9udGllcicsXG4gICAgICByZWdpb25UeXBlOiAnZnJvbnRpZXInLFxuICAgICAgdGhyZWF0OiAyMixcbiAgICAgIGZvcnRpZmllZDogZmFsc2UsXG4gICAgICBzdW1tYXJ5OiAnQXVzdHJvLVBydXNzaWFuIHJlZ2ltZW50cyBtYXNzaW5nIGFjcm9zcyB0aGUgZWFzdGVybiByaXZlciBjcm9zc2luZ3MuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnZmxhbmRlcnMnLFxuICAgICAgbmFtZTogJ05vcnRoZXJuIEZsYW5kZXJzJyxcbiAgICAgIHJlZ2lvblR5cGU6ICdmcm9udGllcicsXG4gICAgICB0aHJlYXQ6IDE4LFxuICAgICAgZm9ydGlmaWVkOiBmYWxzZSxcbiAgICAgIHN1bW1hcnk6ICdDb2FsaXRpb24gY2F2YWxyeSBwcm9iaW5nIG5vcnRoZXJuIGZvcnRyZXNzIHRvd25zIG5lYXIgTGlsbGUuJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnYWxwaW5lJyxcbiAgICAgIG5hbWU6ICdBbHBpbmUgQm9yZGVyJyxcbiAgICAgIHJlZ2lvblR5cGU6ICdmcm9udGllcicsXG4gICAgICB0aHJlYXQ6IDE0LFxuICAgICAgZm9ydGlmaWVkOiBmYWxzZSxcbiAgICAgIHN1bW1hcnk6ICdNb3VudGFpbiBwYXNzZXMgZ3VhcmRpbmcgU2F2b3kgYW5kIHNvdXRoZWFzdGVybiB0cmFkZSByb2Fkcy4nLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdwcm92aW5jZXMnLFxuICAgICAgbmFtZTogJ1Byb3ZpbmNpYWwgSW50ZXJpb3InLFxuICAgICAgcmVnaW9uVHlwZTogJ3Byb3ZpbmNlJyxcbiAgICAgIHRocmVhdDogMTYsXG4gICAgICBmb3J0aWZpZWQ6IGZhbHNlLFxuICAgICAgc3VtbWFyeTogJ0dyYWluIGNvbnZveXMsIGxvY2FsIHRheCBjb2xsZWN0b3JzLCBhbmQgcHJvdmluY2lhbCBhc3NlbWJsaWVzLicsXG4gICAgfSxcbiAgXTtcbn1cblxuZXhwb3J0IGNvbnN0IENSSVNJU19FVkVOVFM6IENyaXNpc0V2ZW50W10gPSBbXG4gIHtcbiAgICBpZDogJ2NyaXNpc18xNzkxX2ZsaWdodCcsXG4gICAgc2Vzc2lvbjogNSxcbiAgICB5ZWFyVGFnOiAnSnVuZSAxNzkxJyxcbiAgICB0aXRsZTogJ0NvbnN0aXR1dGlvbmFsIENyaXNpcyAmIEJvcmRlciBSdW1vcnMnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1doaXNwZXJzIG9mIGZvcmVpZ24gaW50ZXJ2ZW50aW9uIHN3ZWVwIFBhcmlzLiBBbmdyeSBjcm93ZHMgZ2F0aGVyIG91dHNpZGUgdGhlIEFzc2VtYmx5IGRlbWFuZGluZyBsb3lhbHR5IG9hdGhzIGFuZCBlbWVyZ2VuY3kgYXJyZXN0cy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd1cGhvbGRfbGF3JyxcbiAgICAgICAgbGFiZWw6ICdVcGhvbGQgQ29uc3RpdHV0aW9uYWwgRHVlIFByb2Nlc3MnLFxuICAgICAgICBkZXRhaWw6ICdQdWJsaXNoIGNhbG0gbGVnYWwgYnVsbGV0aW5zIGFuZCBvcGVuIEFzc2VtYmx5IGhlYXJpbmdzIHRvIHRoZSBwdWJsaWMuJyxcbiAgICAgICAgZWZmZWN0czogeyBsaWJlcnRpZXM6IDgsIHRydXN0OiA2LCBib3JkZXJzOiAtNSwgdHJlYXN1cnk6IC04LCBjbHViczogeyBtb2RlcmF0ZTogMTAsIGphY29iaW46IC02IH0gfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZnVuZF9taWxpdGlhJyxcbiAgICAgICAgbGFiZWw6ICdGdW5kIE5hdGlvbmFsIEd1YXJkIEZyb250aWVyIFBhdHJvbHMnLFxuICAgICAgICBkZXRhaWw6ICdTcGVuZCBUcmVhc3VyeSB0byByZWluZm9yY2UgYm9yZGVyIGNyb3NzaW5ncyB3aGlsZSBrZWVwaW5nIGNvdXJ0cyBvcGVuLicsXG4gICAgICAgIGVmZmVjdHM6IHsgYm9yZGVyczogMTIsIHRyZWFzdXJ5OiAtMTYsIHRydXN0OiA0LCBjbHViczogeyBmZXVpbGxhbnQ6IDYsIG1vZGVyYXRlOiA0IH0gfSxcbiAgICAgICAgZnJvbnRpZXJSZWxpZWY6IDE0LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdlbWVyZ2VuY3lfYXJyZXN0cycsXG4gICAgICAgIGxhYmVsOiAnQXV0aG9yaXplIEVtZXJnZW5jeSBEZXRlbnRpb24gV2FycmFudHMnLFxuICAgICAgICBkZXRhaWw6ICdGYXN0IHNlY3VyaXR5IGNyYWNrZG93biwgYnV0IHBlcm1hbmVudGx5IGVyb2RlcyBDaXZpbCBMaWJlcnRpZXMgYW5kIGludml0ZXMgVGVycm9yLicsXG4gICAgICAgIGlzRW1lcmdlbmN5U3VzcGVuc2lvbjogdHJ1ZSxcbiAgICAgICAgZWZmZWN0czogeyBib3JkZXJzOiAxNiwgbGliZXJ0aWVzOiAtMTYsIHRydXN0OiAtNiwgY2x1YnM6IHsgamFjb2JpbjogMTIsIG1vZGVyYXRlOiAtMTQgfSB9LFxuICAgICAgICBtYXhMaWJlcnRpZXNEZWx0YTogLTEwLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjcmlzaXNfMTc5Ml9jb2FsaXRpb24nLFxuICAgIHNlc3Npb246IDcsXG4gICAgeWVhclRhZzogJ0FwcmlsIDE3OTInLFxuICAgIHRpdGxlOiAnV2FyIG9mIHRoZSBGaXJzdCBDb2FsaXRpb24nLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0ZvcmVpZ24gYXJtaWVzIGNyb3NzIHRoZSBSaGluZSBhbmQgdGhyZWF0ZW4gUGFyaXMuIFBhbmljIGdyaXBzIHRoZSBnYWxsZXJpZXMgYXMgZGVwdXRpZXMgc2hvdXQgb3ZlciB0aGUgZ2F2ZWwgZm9yIGV4dHJhb3JkaW5hcnkgd2FydGltZSBwb3dlcnMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY2l0aXplbl92b2x1bnRlZXJzJyxcbiAgICAgICAgbGFiZWw6ICdDYWxsIERpc2NpcGxpbmVkIENpdGl6ZW4gVm9sdW50ZWVycycsXG4gICAgICAgIGRldGFpbDogJ1JlbHkgb24gY2l2aWMgcGF0cmlvdGlzbSBhbmQgVHJlYXN1cnkgbXVuaXRpb25zIHRvIGhvbGQgdGhlIFJoaW5lLicsXG4gICAgICAgIGVmZmVjdHM6IHsgYm9yZGVyczogMTQsIHRyZWFzdXJ5OiAtMTgsIHRydXN0OiA4LCBsaWJlcnRpZXM6IDQsIGNsdWJzOiB7IG1vZGVyYXRlOiA4LCBqYWNvYmluOiA2IH0gfSxcbiAgICAgICAgZnJvbnRpZXJSZWxpZWY6IDE4LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd3YXJfYm9uZHMnLFxuICAgICAgICBsYWJlbDogJ0lzc3VlIEVtZXJnZW5jeSBNZXRyaWMgVHJhZGUgQm9uZHMnLFxuICAgICAgICBkZXRhaWw6ICdSYWlzZSBmdW5kcyBmcm9tIG1lcmNoYW50cyB0byBzdXBwbHkgdGhlIGFybWllcyB3aXRob3V0IGN1cmJpbmcgcmlnaHRzLicsXG4gICAgICAgIGVmZmVjdHM6IHsgYm9yZGVyczogMTAsIHRyZWFzdXJ5OiAxMCwgdHJ1c3Q6IC00LCBjbHViczogeyBmZXVpbGxhbnQ6IDEwLCBqYWNvYmluOiAtOCB9IH0sXG4gICAgICAgIGZyb250aWVyUmVsaWVmOiAxMCxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnc3VzcGVuZF9oYWJlYXMnLFxuICAgICAgICBsYWJlbDogJ1N1c3BlbmQgRHVlLVByb2Nlc3MgQ291cnRzIGluIEZyb250aWVyIFpvbmVzJyxcbiAgICAgICAgZGV0YWlsOiAnSW1tZWRpYXRlICsyMiBCb3JkZXIgU2VjdXJpdHksIGJ1dCBwZXJtYW5lbnRseSBkYW1hZ2VzIENpdmlsIExpYmVydGllcyBhbmQgZnVlbHMgVGVycm9yLicsXG4gICAgICAgIGlzRW1lcmdlbmN5U3VzcGVuc2lvbjogdHJ1ZSxcbiAgICAgICAgZWZmZWN0czogeyBib3JkZXJzOiAyMiwgbGliZXJ0aWVzOiAtMTgsIHRydXN0OiAtMTAsIGNsdWJzOiB7IGphY29iaW46IDEwLCBtb2RlcmF0ZTogLTE4LCBmZXVpbGxhbnQ6IC0xMiB9IH0sXG4gICAgICAgIG1heExpYmVydGllc0RlbHRhOiAtMTIsXG4gICAgICAgIGZyb250aWVyUmVsaWVmOiAyMixcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY3Jpc2lzXzE3OTNfdGVycm9yJyxcbiAgICBzZXNzaW9uOiA5LFxuICAgIHllYXJUYWc6ICdTcHJpbmcgMTc5MycsXG4gICAgdGl0bGU6ICdXYXJ0aW1lIFBhbmljICYgVHJpYnVuYWwgRGVtYW5kcycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnQ29hbGl0aW9uIHByZXNzdXJlIHBlYWtzIGFsb25nc2lkZSBicmVhZCBzaG9ydGFnZXMgaW4gUGFyaXMuIEZpcmVicmFuZHMgZGVtYW5kIGEgUmV2b2x1dGlvbmFyeSBUcmlidW5hbCB3aXRoIG5vIGFwcGVhbHMgYW5kIHN1bW1hcnkgdmVyZGljdHMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZ3JhaW5fcmVsaWVmJyxcbiAgICAgICAgbGFiZWw6ICdPcGVuIE11bmljaXBhbCBHcmFpbiBSZXNlcnZlcyAmIEd1YXJkIEp1cmllcycsXG4gICAgICAgIGRldGFpbDogJ1NwZW5kIFRyZWFzdXJ5IHRvIGZlZWQgUGFyaXMgYW5kIGtlZXAgaW5kZXBlbmRlbnQgY291cnRzIHN0YW5kaW5nLicsXG4gICAgICAgIGVmZmVjdHM6IHsgdHJ1c3Q6IDE0LCBsaWJlcnRpZXM6IDEwLCB0cmVhc3VyeTogLTIwLCBib3JkZXJzOiAtNCwgY2x1YnM6IHsgbW9kZXJhdGU6IDEyLCBqYWNvYmluOiA0IH0gfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZGlwbG9tYXRpY19kZWZlbnNlJyxcbiAgICAgICAgbGFiZWw6ICdDb29yZGluYXRlIFByb3ZpbmNpYWwgRGVmZW5zZSBDb21taXR0ZWVzJyxcbiAgICAgICAgZGV0YWlsOiAnU2hhcmUgY29tbWFuZCB3aXRoIGVsZWN0ZWQgcHJvdmluY2lhbCBjb3VuY2lscyB0byBzdGFiaWxpemUgYm9yZGVycy4nLFxuICAgICAgICBlZmZlY3RzOiB7IGJvcmRlcnM6IDE0LCB0cnVzdDogNCwgdHJlYXN1cnk6IC0xMiwgY2x1YnM6IHsgZmV1aWxsYW50OiA4LCBtb2RlcmF0ZTogNiB9IH0sXG4gICAgICAgIGZyb250aWVyUmVsaWVmOiAxNixcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbGF3X29mX3N1c3BlY3RzJyxcbiAgICAgICAgbGFiZWw6ICdFbmFjdCBMYXcgb2YgU3VzcGVjdHMgKFN1bW1hcnkgVHJpYnVuYWxzKScsXG4gICAgICAgIGRldGFpbDogJ0NydXNoZXMgZGlzc2VudCBhbmQgc3Bpa2VzIEJvcmRlciBTZWN1cml0eSwgYnV0IHNwaXJhbHMgUHVibGljIFRydXN0IHRvd2FyZCB0aGUgUmVpZ24gb2YgVGVycm9yIScsXG4gICAgICAgIGlzRW1lcmdlbmN5U3VzcGVuc2lvbjogdHJ1ZSxcbiAgICAgICAgZWZmZWN0czogeyBib3JkZXJzOiAyNCwgbGliZXJ0aWVzOiAtMjIsIHRydXN0OiAtMTQsIGNsdWJzOiB7IGphY29iaW46IDE0LCBtb2RlcmF0ZTogLTIwLCBmZXVpbGxhbnQ6IC0xNiB9IH0sXG4gICAgICAgIG1heExpYmVydGllc0RlbHRhOiAtMTUsXG4gICAgICAgIGZyb250aWVyUmVsaWVmOiAyNCxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIENSSVNJU19FVkVOVFMsXG4gIExBTkRNQVJLX0RFQ1JFRVMsXG4gIFNFU1NJT05TLFxuICBjcmVhdGVJbml0aWFsQ2x1YnMsXG4gIGNyZWF0ZUluaXRpYWxGcm9udGllcnMsXG59IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQge1xuICBDbHViSWQsXG4gIENyaXNpc0Nob2ljZSxcbiAgRGVjcmVlRGVmLFxuICBEZWNyZWVFZmZlY3RzLFxuICBEZWNyZWVTdGF0dXMsXG4gIEVuZGluZ1R5cGUsXG4gIEdhbWVTdGF0ZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmZ1bmN0aW9uIGNsYW1wKHY6IG51bWJlciwgbG86IG51bWJlciwgaGk6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChsbywgTWF0aC5taW4oaGksIE1hdGgucm91bmQodikpKTtcbn1cblxuZXhwb3J0IGNsYXNzIFNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXIge1xuICBwdWJsaWMgc3RhdGU6IEdhbWVTdGF0ZTtcbiAgcHJpdmF0ZSB0cmlnZ2VyZWRDcmlzZXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHJpdmF0ZSBzaW1BY2N1bXVsYXRvciA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRlKCk6IEdhbWVTdGF0ZSB7XG4gICAgY29uc3QgZGVjcmVlU3RhdHVzZXM6IFJlY29yZDxzdHJpbmcsIERlY3JlZVN0YXR1cz4gPSB7fTtcbiAgICBmb3IgKGNvbnN0IGQgb2YgTEFORE1BUktfREVDUkVFUykge1xuICAgICAgZGVjcmVlU3RhdHVzZXNbZC5pZF0gPSAnYXZhaWxhYmxlJztcbiAgICB9XG4gICAgY29uc3QgZmlyc3QgPSBTRVNTSU9OU1swXTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiAndGl0bGUnLFxuICAgICAgc2Vzc2lvbjogMSxcbiAgICAgIG1heFNlc3Npb25zOiBTRVNTSU9OUy5sZW5ndGgsXG4gICAgICB5ZWFyTGFiZWw6IGZpcnN0LnllYXJMYWJlbCxcbiAgICAgIGVyYU5hbWU6IGZpcnN0LmVyYU5hbWUsXG4gICAgICBhY3Rpb25Qb2ludHM6IDMsXG4gICAgICBtYXhBY3Rpb25Qb2ludHM6IDMsXG4gICAgICB0cnVzdDogNjUsXG4gICAgICBsaWJlcnRpZXM6IDcwLFxuICAgICAgbWF4TGliZXJ0aWVzOiAxMDAsXG4gICAgICBib3JkZXJzOiA3NCxcbiAgICAgIHRyZWFzdXJ5OiA1NSxcbiAgICAgIG1ldHJpY0xldmVsOiAwLFxuICAgICAgdGVycm9yU3BpcmFsOiBmYWxzZSxcbiAgICAgIGVtZXJnZW5jeVN1c3BlbnNpb25zOiAwLFxuICAgICAgc2NvcmU6IDAsXG4gICAgICBsaXZlczogMyxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBlbmFjdGVkUmVmb3JtczogMCxcbiAgICAgICAgdG90YWxSZWZvcm1zOiBMQU5ETUFSS19ERUNSRUVTLmxlbmd0aCxcbiAgICAgICAgbWV0cmljUmVmb3JtZWQ6IGZhbHNlLFxuICAgICAgfSxcbiAgICAgIGNsdWJzOiBjcmVhdGVJbml0aWFsQ2x1YnMoKSxcbiAgICAgIGRlY3JlZVN0YXR1c2VzLFxuICAgICAgYWN0aXZlRGViYXRlOiBudWxsLFxuICAgICAgZnJvbnRpZXJzOiBjcmVhdGVJbml0aWFsRnJvbnRpZXJzKCksXG4gICAgICBhY3RpdmVDcmlzaXM6IG51bGwsXG4gICAgICBsYXN0Q2hyb25pY2xlOlxuICAgICAgICAnU3VtbWVyIDE3ODk6IENsaWNrIHRoZSBEcmFmdGluZyBEZXNrLCBDbHViIEJlbmNoZXMsIG9yIFdhciBNYXAgdG8gYmVnaW4gbGVnaXNsYXRpdmUgcmVmb3JtLicsXG4gICAgICBlbmRpbmc6IG51bGwsXG4gICAgICBwYXVzZWQ6IGZhbHNlLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMudHJpZ2dlcmVkQ3Jpc2VzLmNsZWFyKCk7XG4gICAgdGhpcy5zaW1BY2N1bXVsYXRvciA9IDA7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKCk7XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5yZWNvbXB1dGVEZXJpdmVkKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZTpjaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgdGhpcy5lbWl0KCdnYW1lOnN0YXJ0ZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXREZWNyZWUoaWQ6IHN0cmluZyk6IERlY3JlZURlZiB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIExBTkRNQVJLX0RFQ1JFRVMuZmluZCgoZCkgPT4gZC5pZCA9PT0gaWQpO1xuICB9XG5cbiAgcHVibGljIHByb3Bvc2VEZWNyZWUoZGVjcmVlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgZGVjcmVlID0gdGhpcy5nZXREZWNyZWUoZGVjcmVlSWQpO1xuICAgIGlmICghZGVjcmVlKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuc3RhdGUuZGVjcmVlU3RhdHVzZXNbZGVjcmVlSWRdICE9PSAnYXZhaWxhYmxlJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLnNlc3Npb24gPCBkZWNyZWUubWluU2Vzc2lvbikgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLmFjdGl2ZURlYmF0ZSkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLmFjdGlvblBvaW50cyA8IDEgfHwgdGhpcy5zdGF0ZS50cmVhc3VyeSA8IGRlY3JlZS50cmVhc3VyeUNvc3QpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuc3RhdGUuYWN0aW9uUG9pbnRzIC09IDE7XG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSA9IGNsYW1wKHRoaXMuc3RhdGUudHJlYXN1cnkgLSBkZWNyZWUudHJlYXN1cnlDb3N0LCAwLCAyNTApO1xuXG4gICAgY29uc3Qgb3BwID0gdGhpcy5zdGF0ZS5jbHVic1tkZWNyZWUub3Bwb3NpbmdDbHViXTtcbiAgICAvLyBSaXZhbCBjbHViIHN0YWdlcyBoZWF0ZWQgZGViYXRlIGlmIGFsaWdubWVudCBpcyBiZWxvdyBzdGFsbFRocmVzaG9sZFxuICAgIGlmIChvcHAuYWxpZ25tZW50IDwgZGVjcmVlLnN0YWxsVGhyZXNob2xkKSB7XG4gICAgICB0aGlzLnN0YXRlLmRlY3JlZVN0YXR1c2VzW2RlY3JlZUlkXSA9ICdzdGFsbGVkJztcbiAgICAgIG9wcC5hZ2l0YXRlZCA9IHRydWU7XG4gICAgICBvcHAubGFzdFJlbWFyayA9IGRlY3JlZS5kZWJhdGVBcmd1bWVudDtcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlRGViYXRlID0ge1xuICAgICAgICBkZWNyZWVJZCxcbiAgICAgICAgY2x1YklkOiBvcHAuaWQsXG4gICAgICAgIGFyZ3VtZW50OiBkZWNyZWUuZGViYXRlQXJndW1lbnQsXG4gICAgICAgIHR1cm5zU3RhbGxlZDogMCxcbiAgICAgIH07XG4gICAgICB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUgPSBgRGViYXRlIFN0YWxsZWQhICR7b3BwLm5hbWV9IGNoYWxsZW5nZSBcIiR7ZGVjcmVlLnRpdGxlfVwiIG9uIHRoZSBBc3NlbWJseSBmbG9vci5gO1xuICAgICAgdGhpcy5yZWNvbXB1dGVEZXJpdmVkKCk7XG4gICAgICB0aGlzLmVtaXQoJ2RlYmF0ZTpzdGFydGVkJywgdGhpcy5zdGF0ZS5hY3RpdmVEZWJhdGUpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZTpjaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICB0aGlzLmNvbXBsZXRlRGVjcmVlUGFzc2FnZShkZWNyZWUsIGZhbHNlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZXNvbHZlRGViYXRlKHN0cmF0ZWd5OiAncmFsbHknIHwgJ2NvbXByb21pc2UnIHwgJ2Nsb3N1cmUnKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgIXRoaXMuc3RhdGUuYWN0aXZlRGViYXRlKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgZGViYXRlID0gdGhpcy5zdGF0ZS5hY3RpdmVEZWJhdGU7XG4gICAgY29uc3QgZGVjcmVlID0gdGhpcy5nZXREZWNyZWUoZGViYXRlLmRlY3JlZUlkKTtcbiAgICBpZiAoIWRlY3JlZSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNsdWIgPSB0aGlzLnN0YXRlLmNsdWJzW2RlYmF0ZS5jbHViSWRdO1xuXG4gICAgaWYgKHN0cmF0ZWd5ID09PSAncmFsbHknKSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS50cmVhc3VyeSA8IDEyIHx8IHRoaXMuc3RhdGUuYWN0aW9uUG9pbnRzIDwgMSkgcmV0dXJuIGZhbHNlO1xuICAgICAgdGhpcy5zdGF0ZS5hY3Rpb25Qb2ludHMgLT0gMTtcbiAgICAgIHRoaXMuc3RhdGUudHJlYXN1cnkgPSBjbGFtcCh0aGlzLnN0YXRlLnRyZWFzdXJ5IC0gMTIsIDAsIDI1MCk7XG4gICAgICBjbHViLmFsaWdubWVudCA9IGNsYW1wKGNsdWIuYWxpZ25tZW50ICsgMTAsIDAsIDEwMCk7XG4gICAgICBjbHViLmFnaXRhdGVkID0gZmFsc2U7XG4gICAgICBjbHViLmxhc3RSZW1hcmsgPSAnVGhlIHBhbXBobGV0IGNhbXBhaWduIHdvbiBvdmVyIHdhdmVyaW5nIGRlcHV0aWVzLic7XG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZURlYmF0ZSA9IG51bGw7XG4gICAgICB0aGlzLmNvbXBsZXRlRGVjcmVlUGFzc2FnZShkZWNyZWUsIGZhbHNlKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmIChzdHJhdGVneSA9PT0gJ2NvbXByb21pc2UnKSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5hY3Rpb25Qb2ludHMgPCAxKSByZXR1cm4gZmFsc2U7XG4gICAgICB0aGlzLnN0YXRlLmFjdGlvblBvaW50cyAtPSAxO1xuICAgICAgY2x1Yi5hbGlnbm1lbnQgPSBjbGFtcChjbHViLmFsaWdubWVudCArIDE0LCAwLCAxMDApO1xuICAgICAgY2x1Yi5hZ2l0YXRlZCA9IGZhbHNlO1xuICAgICAgY2x1Yi5sYXN0UmVtYXJrID0gJ1dpdGggb3VyIGFtZW5kbWVudHMgaW5jbHVkZWQsIHdlIHlpZWxkIHRoZSBmbG9vci4nO1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVEZWJhdGUgPSBudWxsO1xuICAgICAgdGhpcy5jb21wbGV0ZURlY3JlZVBhc3NhZ2UoZGVjcmVlLCB0cnVlKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIC8vIHN0cmF0ZWd5ID09PSAnY2xvc3VyZScgKGZvcmNlIHZvdGUgdGhyb3VnaCwgY29zdHMgQ2l2aWwgTGliZXJ0aWVzICYgYW5nZXJzIGNsdWIpXG4gICAgdGhpcy5zdGF0ZS5saWJlcnRpZXMgPSBjbGFtcCh0aGlzLnN0YXRlLmxpYmVydGllcyAtIDgsIDAsIHRoaXMuc3RhdGUubWF4TGliZXJ0aWVzKTtcbiAgICBjbHViLmFsaWdubWVudCA9IGNsYW1wKGNsdWIuYWxpZ25tZW50IC0gMTIsIDAsIDEwMCk7XG4gICAgY2x1Yi5hZ2l0YXRlZCA9IGZhbHNlO1xuICAgIGNsdWIubGFzdFJlbWFyayA9ICdTaWxlbmNpbmcgZGViYXRlIGJ5IGZvcmNlIHdpbGwgbm90IGJlIGZvcmdvdHRlbiEnO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlRGViYXRlID0gbnVsbDtcbiAgICB0aGlzLmNvbXBsZXRlRGVjcmVlUGFzc2FnZShkZWNyZWUsIGZhbHNlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcGxldGVEZWNyZWVQYXNzYWdlKGRlY3JlZTogRGVjcmVlRGVmLCBjb21wcm9taXNlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuZGVjcmVlU3RhdHVzZXNbZGVjcmVlLmlkXSA9ICdlbmFjdGVkJztcbiAgICBjb25zdCBzY2FsZSA9IGNvbXByb21pc2VkID8gMC43NSA6IDEuMDtcbiAgICBjb25zdCBzY2FsZWQ6IERlY3JlZUVmZmVjdHMgPSB7XG4gICAgICB0cnVzdDogZGVjcmVlLmVmZmVjdHMudHJ1c3QgPyBNYXRoLnJvdW5kKGRlY3JlZS5lZmZlY3RzLnRydXN0ICogc2NhbGUpIDogMCxcbiAgICAgIGxpYmVydGllczogZGVjcmVlLmVmZmVjdHMubGliZXJ0aWVzID8gTWF0aC5yb3VuZChkZWNyZWUuZWZmZWN0cy5saWJlcnRpZXMgKiBzY2FsZSkgOiAwLFxuICAgICAgYm9yZGVyczogZGVjcmVlLmVmZmVjdHMuYm9yZGVycyA/IE1hdGgucm91bmQoZGVjcmVlLmVmZmVjdHMuYm9yZGVycyAqIHNjYWxlKSA6IDAsXG4gICAgICB0cmVhc3VyeTogZGVjcmVlLmVmZmVjdHMudHJlYXN1cnkgPyBNYXRoLnJvdW5kKGRlY3JlZS5lZmZlY3RzLnRyZWFzdXJ5ICogc2NhbGUpIDogMCxcbiAgICAgIGNsdWJzOiBkZWNyZWUuZWZmZWN0cy5jbHVicyxcbiAgICB9O1xuICAgIHRoaXMuYXBwbHlFZmZlY3RzKHNjYWxlZCk7XG5cbiAgICBpZiAoZGVjcmVlLmNhdGVnb3J5ID09PSAnbWV0cmljJykge1xuICAgICAgdGhpcy5zdGF0ZS5tZXRyaWNMZXZlbCA9IE1hdGgubWluKDIsIHRoaXMuc3RhdGUubWV0cmljTGV2ZWwgKyAxKTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUgPSBgU2VhbGVkIGludG8gTGF3OiBcIiR7ZGVjcmVlLnRpdGxlfVwiJHtjb21wcm9taXNlZCA/ICcgKEFtZW5kZWQpJyA6ICcnfSFgO1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCgpO1xuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgdGhpcy5lbWl0KCdkZWNyZWU6cGFzc2VkJywgeyBkZWNyZWUsIGNvbXByb21pc2VkIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGU6Y2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGxvYmJ5Q2x1YihjbHViSWQ6IENsdWJJZCwgbW9kZTogJ2RpYWxvZ3VlJyB8ICdncmFudCcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpcykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLmFjdGlvblBvaW50cyA8IDEpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjbHViID0gdGhpcy5zdGF0ZS5jbHVic1tjbHViSWRdO1xuICAgIGlmICghY2x1YikgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKG1vZGUgPT09ICdncmFudCcpIHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnRyZWFzdXJ5IDwgMTApIHJldHVybiBmYWxzZTtcbiAgICAgIHRoaXMuc3RhdGUudHJlYXN1cnkgPSBjbGFtcCh0aGlzLnN0YXRlLnRyZWFzdXJ5IC0gMTAsIDAsIDI1MCk7XG4gICAgICBjbHViLmFsaWdubWVudCA9IGNsYW1wKGNsdWIuYWxpZ25tZW50ICsgMTgsIDAsIDEwMCk7XG4gICAgICBjbHViLmxhc3RSZW1hcmsgPSAnWW91ciBjaXZpYyBwYXRyb25hZ2Ugc3RyZW5ndGhlbnMgb3VyIHBhcmxpYW1lbnRhcnkgYWxsaWFuY2UuJztcbiAgICAgIHRoaXMuc3RhdGUubGFzdENocm9uaWNsZSA9IGBGdW5kZWQgY2l2aWMgcHJlc3MgJiBjYXVjdXNlcyBmb3IgJHtjbHViLm5hbWV9ICgrMTggQWxpZ25tZW50KS5gO1xuICAgIH0gZWxzZSB7XG4gICAgICBjbHViLmFsaWdubWVudCA9IGNsYW1wKGNsdWIuYWxpZ25tZW50ICsgMTEsIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLnRydXN0ID0gY2xhbXAodGhpcy5zdGF0ZS50cnVzdCArIDMsIDAsIDEwMCk7XG4gICAgICBjbHViLmxhc3RSZW1hcmsgPSAnQSByZWFzb25lZCBmbG9vciBhZGRyZXNzIGVhcm5lZCBvdXIgYmVuY2hcdTIwMTlzIHJlc3BlY3QuJztcbiAgICAgIHRoaXMuc3RhdGUubGFzdENocm9uaWNsZSA9IGBBZGRyZXNzZWQgJHtjbHViLm5hbWV9IG9uIHRoZSBBc3NlbWJseSBmbG9vciAoKzExIEFsaWdubWVudCwgKzMgVHJ1c3QpLmA7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5hY3Rpb25Qb2ludHMgLT0gMTtcbiAgICBjbHViLmFnaXRhdGVkID0gZmFsc2U7XG4gICAgdGhpcy5yZWNvbXB1dGVEZXJpdmVkKCk7XG4gICAgdGhpcy5lbWl0KCdhY3Rpb246Y2hpbWUnLCB7IGtpbmQ6ICdsb2JieScsIGNsdWJJZCB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlOmNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBlbmFjdEJvcmRlckFjdGlvbihcbiAgICBhY3Rpb246ICdyZWluZm9yY2UnIHwgJ2xldnknIHwgJ2VtZXJnZW5jeV9zdXNwZW5kJyxcbiAgICBmcm9udGllcklkPzogc3RyaW5nXG4gICk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuc3RhdGUuYWN0aW9uUG9pbnRzIDwgMSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgdGFyZ2V0ID1cbiAgICAgIHRoaXMuc3RhdGUuZnJvbnRpZXJzLmZpbmQoKGYpID0+IGYuaWQgPT09IGZyb250aWVySWQpID8/XG4gICAgICBbLi4udGhpcy5zdGF0ZS5mcm9udGllcnNdLnNvcnQoKGEsIGIpID0+IGIudGhyZWF0IC0gYS50aHJlYXQpWzBdO1xuXG4gICAgaWYgKGFjdGlvbiA9PT0gJ3JlaW5mb3JjZScpIHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnRyZWFzdXJ5IDwgMTQpIHJldHVybiBmYWxzZTtcbiAgICAgIHRoaXMuc3RhdGUuYWN0aW9uUG9pbnRzIC09IDE7XG4gICAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5ID0gY2xhbXAodGhpcy5zdGF0ZS50cmVhc3VyeSAtIDE0LCAwLCAyNTApO1xuICAgICAgdGhpcy5zdGF0ZS5ib3JkZXJzID0gY2xhbXAodGhpcy5zdGF0ZS5ib3JkZXJzICsgMTIsIDAsIDEwMCk7XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIHRhcmdldC50aHJlYXQgPSBjbGFtcCh0YXJnZXQudGhyZWF0IC0gMjQsIDAsIDEwMCk7XG4gICAgICAgIHRhcmdldC5mb3J0aWZpZWQgPSB0cnVlO1xuICAgICAgfVxuICAgICAgdGhpcy5zdGF0ZS5jbHVicy5mZXVpbGxhbnQuYWxpZ25tZW50ID0gY2xhbXAodGhpcy5zdGF0ZS5jbHVicy5mZXVpbGxhbnQuYWxpZ25tZW50ICsgNCwgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUubGFzdENocm9uaWNsZSA9IGBEaXNwYXRjaGVkIGFydGlsbGVyeSAmIHN1cHBsaWVzIHRvICR7dGFyZ2V0Py5uYW1lID8/ICd0aGUgZnJvbnRpZXInfSAoKzEyIEJvcmRlcnMpLmA7XG4gICAgICB0aGlzLmVtaXQoJ2FjdGlvbjpjaGltZScsIHsga2luZDogJ2JvcmRlcicgfSk7XG4gICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdsZXZ5Jykge1xuICAgICAgdGhpcy5zdGF0ZS5hY3Rpb25Qb2ludHMgLT0gMTtcbiAgICAgIHRoaXMuc3RhdGUuYm9yZGVycyA9IGNsYW1wKHRoaXMuc3RhdGUuYm9yZGVycyArIDksIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLnRydXN0ID0gY2xhbXAodGhpcy5zdGF0ZS50cnVzdCAtIDQsIDAsIDEwMCk7XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIHRhcmdldC50aHJlYXQgPSBjbGFtcCh0YXJnZXQudGhyZWF0IC0gMTYsIDAsIDEwMCk7XG4gICAgICB9XG4gICAgICB0aGlzLnN0YXRlLmNsdWJzLmphY29iaW4uYWxpZ25tZW50ID0gY2xhbXAodGhpcy5zdGF0ZS5jbHVicy5qYWNvYmluLmFsaWdubWVudCArIDcsIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUgPSBgQ2FsbGVkIHZvbHVudGVlciBjaXRpemVuIGJhdHRhbGlvbnMgdG8gJHt0YXJnZXQ/Lm5hbWUgPz8gJ3RoZSBmcm9udGllcid9ICgrOSBCb3JkZXJzLCAtNCBUcnVzdCkuYDtcbiAgICAgIHRoaXMuZW1pdCgnYWN0aW9uOmNoaW1lJywgeyBraW5kOiAnYm9yZGVyJyB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gRGFuZ2Vyb3VzIGVtZXJnZW5jeSBzdXNwZW5zaW9uIG9mIGR1ZS1wcm9jZXNzIGNvdXJ0cyFcbiAgICAgIHRoaXMuc3RhdGUuYWN0aW9uUG9pbnRzIC09IDE7XG4gICAgICB0aGlzLnN0YXRlLmVtZXJnZW5jeVN1c3BlbnNpb25zICs9IDE7XG4gICAgICB0aGlzLnN0YXRlLm1heExpYmVydGllcyA9IE1hdGgubWF4KDI1LCB0aGlzLnN0YXRlLm1heExpYmVydGllcyAtIDEyKTtcbiAgICAgIHRoaXMuc3RhdGUubGliZXJ0aWVzID0gY2xhbXAodGhpcy5zdGF0ZS5saWJlcnRpZXMgLSAxOCwgMCwgdGhpcy5zdGF0ZS5tYXhMaWJlcnRpZXMpO1xuICAgICAgdGhpcy5zdGF0ZS5ib3JkZXJzID0gY2xhbXAodGhpcy5zdGF0ZS5ib3JkZXJzICsgMjIsIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLnRydXN0ID0gY2xhbXAodGhpcy5zdGF0ZS50cnVzdCAtIDEwLCAwLCAxMDApO1xuICAgICAgZm9yIChjb25zdCBmIG9mIHRoaXMuc3RhdGUuZnJvbnRpZXJzKSB7XG4gICAgICAgIGYudGhyZWF0ID0gY2xhbXAoZi50aHJlYXQgLSAxOCwgMCwgMTAwKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3RhdGUuY2x1YnMubW9kZXJhdGUuYWxpZ25tZW50ID0gY2xhbXAodGhpcy5zdGF0ZS5jbHVicy5tb2RlcmF0ZS5hbGlnbm1lbnQgLSAxNiwgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUuY2x1YnMuamFjb2Jpbi5hbGlnbm1lbnQgPSBjbGFtcCh0aGlzLnN0YXRlLmNsdWJzLmphY29iaW4uYWxpZ25tZW50ICsgMTAsIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLmxhc3RDaHJvbmljbGUgPVxuICAgICAgICAnV0FSTklORzogU3VzcGVuZGVkIGR1ZS1wcm9jZXNzIGNvdXJ0cyEgQm9yZGVycyBob2xkICgrMjIpLCBidXQgQ2l2aWwgTGliZXJ0aWVzIGNvbGxhcHNlICgtMTgpIHRvd2FyZCBUZXJyb3IuJztcbiAgICAgIHRoaXMuZW1pdCgndGVycm9yOndhcm5pbmcnLCB0aGlzLnN0YXRlKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQoKTtcbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGU6Y2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGVuYWN0Q2l2aWNNb3Rpb24oa2luZDogJ2JvbmRzJyB8ICdwcmVzcycpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpcykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLmFjdGlvblBvaW50cyA8IDEpIHJldHVybiBmYWxzZTtcbiAgICB0aGlzLnN0YXRlLmFjdGlvblBvaW50cyAtPSAxO1xuXG4gICAgaWYgKGtpbmQgPT09ICdib25kcycpIHtcbiAgICAgIGNvbnN0IGJvbnVzID0gdGhpcy5zdGF0ZS5tZXRyaWNMZXZlbCAqIDU7XG4gICAgICBjb25zdCBnYWluID0gMTggKyBib251cztcbiAgICAgIHRoaXMuc3RhdGUudHJlYXN1cnkgPSBjbGFtcCh0aGlzLnN0YXRlLnRyZWFzdXJ5ICsgZ2FpbiwgMCwgMjUwKTtcbiAgICAgIHRoaXMuc3RhdGUudHJ1c3QgPSBjbGFtcCh0aGlzLnN0YXRlLnRydXN0IC0gMywgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUubGFzdENocm9uaWNsZSA9IGBJc3N1ZWQgTmF0aW9uYWwgVHJlYXN1cnkgQm9uZHMgKCske2dhaW59XHUwMEEzJHtib251cyA+IDAgPyAnIGluY2wuIE1ldHJpYyB0cmFkZSBib251cycgOiAnJ30pLmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnRyZWFzdXJ5IDwgOCkge1xuICAgICAgICB0aGlzLnN0YXRlLmFjdGlvblBvaW50cyArPSAxO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5ID0gY2xhbXAodGhpcy5zdGF0ZS50cmVhc3VyeSAtIDgsIDAsIDI1MCk7XG4gICAgICB0aGlzLnN0YXRlLnRydXN0ID0gY2xhbXAodGhpcy5zdGF0ZS50cnVzdCArIDksIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLmxpYmVydGllcyA9IGNsYW1wKHRoaXMuc3RhdGUubGliZXJ0aWVzICsgNiwgMCwgdGhpcy5zdGF0ZS5tYXhMaWJlcnRpZXMpO1xuICAgICAgdGhpcy5zdGF0ZS5sYXN0Q2hyb25pY2xlID0gJ1B1Ymxpc2hlZCBvcGVuIEFzc2VtYmx5IHByb2NlZWRpbmdzICYgY2l2aWMgZ2F6ZXR0ZSAoKzkgVHJ1c3QsICs2IExpYmVydGllcykuJztcbiAgICB9XG5cbiAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQoKTtcbiAgICB0aGlzLmVtaXQoJ2FjdGlvbjpjaGltZScsIHsga2luZCB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlOmNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyByZXNvbHZlQ3Jpc2lzQ2hvaWNlKGNob2ljZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCAhdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjaG9pY2U6IENyaXNpc0Nob2ljZSB8IHVuZGVmaW5lZCA9IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzLmNob2ljZXMuZmluZChcbiAgICAgIChjKSA9PiBjLmlkID09PSBjaG9pY2VJZFxuICAgICk7XG4gICAgaWYgKCFjaG9pY2UpIHJldHVybiBmYWxzZTtcblxuICAgIGlmIChjaG9pY2UuaXNFbWVyZ2VuY3lTdXNwZW5zaW9uKSB7XG4gICAgICB0aGlzLnN0YXRlLmVtZXJnZW5jeVN1c3BlbnNpb25zICs9IDE7XG4gICAgfVxuICAgIGlmIChjaG9pY2UubWF4TGliZXJ0aWVzRGVsdGEpIHtcbiAgICAgIHRoaXMuc3RhdGUubWF4TGliZXJ0aWVzID0gTWF0aC5tYXgoMjUsIHRoaXMuc3RhdGUubWF4TGliZXJ0aWVzICsgY2hvaWNlLm1heExpYmVydGllc0RlbHRhKTtcbiAgICB9XG4gICAgdGhpcy5hcHBseUVmZmVjdHMoY2hvaWNlLmVmZmVjdHMpO1xuICAgIGlmIChjaG9pY2UuZnJvbnRpZXJSZWxpZWYpIHtcbiAgICAgIGZvciAoY29uc3QgZiBvZiB0aGlzLnN0YXRlLmZyb250aWVycykge1xuICAgICAgICBmLnRocmVhdCA9IGNsYW1wKGYudGhyZWF0IC0gY2hvaWNlLmZyb250aWVyUmVsaWVmLCAwLCAxMDApO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3RhdGUubGFzdENocm9uaWNsZSA9IGAke3RoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzLnRpdGxlfTogJHtjaG9pY2UubGFiZWx9LmA7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMgPSBudWxsO1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCgpO1xuICAgIGlmIChjaG9pY2UuaXNFbWVyZ2VuY3lTdXNwZW5zaW9uKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RlcnJvcjp3YXJuaW5nJywgdGhpcy5zdGF0ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdCgnYWN0aW9uOmNoaW1lJywgeyBraW5kOiAnY3Jpc2lzX3Jlc29sdmVkJyB9KTtcbiAgICB9XG4gICAgdGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlOmNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlU2Vzc2lvbigpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpcykgcmV0dXJuIGZhbHNlO1xuXG4gICAgLy8gSWYgZmluaXNoaW5nIHNlc3Npb24gMTIsIGV2YWx1YXRlIGZpbmFsIDE3OTQgdmVyZGljdFxuICAgIGlmICh0aGlzLnN0YXRlLnNlc3Npb24gPj0gdGhpcy5zdGF0ZS5tYXhTZXNzaW9ucykge1xuICAgICAgdGhpcy5maW5hbGl6ZTE3OTRWZXJkaWN0KCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICAvLyBFbmQtb2Ytc2Vzc2lvbiBjb25zZXF1ZW5jZXNcbiAgICBjb25zdCBjdXJyZW50SW5mbyA9IFNFU1NJT05TW3RoaXMuc3RhdGUuc2Vzc2lvbiAtIDFdO1xuICAgIGNvbnN0IHByZXNzdXJlID0gY3VycmVudEluZm8uY29hbGl0aW9uUHJlc3N1cmU7XG5cbiAgICAvLyBUcmVhc3VyeSBkaXZpZGVuZCBmcm9tIGJhc2UgdGF4ZXMgKyBicm9uemUgbWV0cmljIHN0YW5kYXJkc1xuICAgIGNvbnN0IG1ldHJpY0RpdmlkZW5kID0gdGhpcy5zdGF0ZS5tZXRyaWNMZXZlbCAqIDg7XG4gICAgY29uc3QgdGF4SW5jb21lID0gMTIgKyBtZXRyaWNEaXZpZGVuZDtcbiAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5ID0gY2xhbXAodGhpcy5zdGF0ZS50cmVhc3VyeSArIHRheEluY29tZSwgMCwgMjUwKTtcblxuICAgIC8vIENvYWxpdGlvbiBwcmVzc3VyZSBvbiBib3JkZXJzICYgZnJvbnRpZXJzXG4gICAgbGV0IHRvdGFsVGhyZWF0R2FpbiA9IDA7XG4gICAgZm9yIChjb25zdCBmIG9mIHRoaXMuc3RhdGUuZnJvbnRpZXJzKSB7XG4gICAgICBjb25zdCBkZWx0YSA9IGYuZm9ydGlmaWVkID8gTWF0aC5yb3VuZChwcmVzc3VyZSAqIDAuNDUpIDogTWF0aC5yb3VuZChwcmVzc3VyZSAqIDAuODUpO1xuICAgICAgZi50aHJlYXQgPSBjbGFtcChmLnRocmVhdCArIGRlbHRhLCAwLCAxMDApO1xuICAgICAgZi5mb3J0aWZpZWQgPSBmYWxzZTtcbiAgICAgIHRvdGFsVGhyZWF0R2FpbiArPSBmLnRocmVhdDtcbiAgICB9XG4gICAgY29uc3QgYXZnVGhyZWF0ID0gdG90YWxUaHJlYXRHYWluIC8gdGhpcy5zdGF0ZS5mcm9udGllcnMubGVuZ3RoO1xuICAgIGNvbnN0IGJvcmRlckRyYWluID0gTWF0aC5yb3VuZChwcmVzc3VyZSAqIDAuNiArIChhdmdUaHJlYXQgPiA1NSA/IDYgOiAwKSk7XG4gICAgdGhpcy5zdGF0ZS5ib3JkZXJzID0gY2xhbXAodGhpcy5zdGF0ZS5ib3JkZXJzIC0gYm9yZGVyRHJhaW4sIDAsIDEwMCk7XG5cbiAgICAvLyBTdGFsbGVkIGRlYmF0ZSBwZW5hbHR5XG4gICAgaWYgKHRoaXMuc3RhdGUuYWN0aXZlRGViYXRlKSB7XG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZURlYmF0ZS50dXJuc1N0YWxsZWQgKz0gMTtcbiAgICAgIHRoaXMuc3RhdGUudHJ1c3QgPSBjbGFtcCh0aGlzLnN0YXRlLnRydXN0IC0gNSwgMCwgMTAwKTtcbiAgICB9XG5cbiAgICAvLyBEdWUtcHJvY2VzcyBwcm90ZWN0aW9uIGJvbnVzXG4gICAgaWYgKHRoaXMuc3RhdGUuZGVjcmVlU3RhdHVzZXNbJ2R1ZV9wcm9jZXNzX2NvdXJ0cyddID09PSAnZW5hY3RlZCcgJiYgIXRoaXMuc3RhdGUudGVycm9yU3BpcmFsKSB7XG4gICAgICB0aGlzLnN0YXRlLmxpYmVydGllcyA9IGNsYW1wKHRoaXMuc3RhdGUubGliZXJ0aWVzICsgMywgMCwgdGhpcy5zdGF0ZS5tYXhMaWJlcnRpZXMpO1xuICAgIH1cblxuICAgIC8vIFJlaWduIG9mIFRlcnJvciBzcGlyYWwgYmxlZWQgaWYgQ2l2aWwgTGliZXJ0aWVzIG9yIFRydXN0IGZlbGwgYmVsb3cgdGhyZXNob2xkXG4gICAgaWYgKHRoaXMuc3RhdGUubGliZXJ0aWVzIDw9IDI4IHx8IHRoaXMuc3RhdGUudHJ1c3QgPD0gMjUpIHtcbiAgICAgIHRoaXMuc3RhdGUudGVycm9yU3BpcmFsID0gdHJ1ZTtcbiAgICAgIGNvbnN0IHRlcnJvckJsZWVkID0gOCArIHRoaXMuc3RhdGUuZW1lcmdlbmN5U3VzcGVuc2lvbnMgKiAzO1xuICAgICAgdGhpcy5zdGF0ZS50cnVzdCA9IGNsYW1wKHRoaXMuc3RhdGUudHJ1c3QgLSB0ZXJyb3JCbGVlZCwgMCwgMTAwKTtcbiAgICAgIHRoaXMuc3RhdGUubGliZXJ0aWVzID0gY2xhbXAodGhpcy5zdGF0ZS5saWJlcnRpZXMgLSA1LCAwLCB0aGlzLnN0YXRlLm1heExpYmVydGllcyk7XG4gICAgICB0aGlzLmVtaXQoJ3RlcnJvcjp3YXJuaW5nJywgdGhpcy5zdGF0ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhdGUudGVycm9yU3BpcmFsID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gQWR2YW5jZSBjYWxlbmRhclxuICAgIHRoaXMuc3RhdGUuc2Vzc2lvbiArPSAxO1xuICAgIGNvbnN0IG5leHRJbmZvID0gU0VTU0lPTlNbdGhpcy5zdGF0ZS5zZXNzaW9uIC0gMV07XG4gICAgdGhpcy5zdGF0ZS55ZWFyTGFiZWwgPSBuZXh0SW5mby55ZWFyTGFiZWw7XG4gICAgdGhpcy5zdGF0ZS5lcmFOYW1lID0gbmV4dEluZm8uZXJhTmFtZTtcbiAgICB0aGlzLnN0YXRlLmFjdGlvblBvaW50cyA9IHRoaXMuc3RhdGUubWF4QWN0aW9uUG9pbnRzO1xuXG4gICAgdGhpcy5zdGF0ZS5sYXN0Q2hyb25pY2xlID0gYCR7bmV4dEluZm8ueWVhckxhYmVsfSAoJHtuZXh0SW5mby5lcmFOYW1lfSk6ICske3RheEluY29tZX1cdTAwQTMgdGF4ZXMke1xuICAgICAgbWV0cmljRGl2aWRlbmQgPiAwID8gJyAoTWV0cmljIHRyYWRlIGJvb3N0KScgOiAnJ1xuICAgIH0sIC0ke2JvcmRlckRyYWlufSBGcm9udGllciBwcmVzc3VyZS5gO1xuXG4gICAgdGhpcy5yZWNvbXB1dGVEZXJpdmVkKCk7XG4gICAgaWYgKHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCkpIHtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGU6Y2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgc2NoZWR1bGVkIGhpc3RvcmljYWwgY3Jpc2lzXG4gICAgY29uc3QgY3Jpc2lzID0gQ1JJU0lTX0VWRU5UUy5maW5kKFxuICAgICAgKGMpID0+IGMuc2Vzc2lvbiA9PT0gdGhpcy5zdGF0ZS5zZXNzaW9uICYmICF0aGlzLnRyaWdnZXJlZENyaXNlcy5oYXMoYy5pZClcbiAgICApO1xuICAgIGlmIChjcmlzaXMpIHtcbiAgICAgIHRoaXMudHJpZ2dlcmVkQ3Jpc2VzLmFkZChjcmlzaXMuaWQpO1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMgPSBjcmlzaXM7XG4gICAgICB0aGlzLmVtaXQoJ2NyaXNpczp0cmlnZ2VyZWQnLCBjcmlzaXMpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ3Nlc3Npb246YWR2YW5jZWQnLCB0aGlzLnN0YXRlKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlOmNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlFZmZlY3RzKGVmZmVjdHM6IERlY3JlZUVmZmVjdHMpOiB2b2lkIHtcbiAgICBpZiAoZWZmZWN0cy50cnVzdCkgdGhpcy5zdGF0ZS50cnVzdCA9IGNsYW1wKHRoaXMuc3RhdGUudHJ1c3QgKyBlZmZlY3RzLnRydXN0LCAwLCAxMDApO1xuICAgIGlmIChlZmZlY3RzLmxpYmVydGllcylcbiAgICAgIHRoaXMuc3RhdGUubGliZXJ0aWVzID0gY2xhbXAoXG4gICAgICAgIHRoaXMuc3RhdGUubGliZXJ0aWVzICsgZWZmZWN0cy5saWJlcnRpZXMsXG4gICAgICAgIDAsXG4gICAgICAgIHRoaXMuc3RhdGUubWF4TGliZXJ0aWVzXG4gICAgICApO1xuICAgIGlmIChlZmZlY3RzLmJvcmRlcnMpIHRoaXMuc3RhdGUuYm9yZGVycyA9IGNsYW1wKHRoaXMuc3RhdGUuYm9yZGVycyArIGVmZmVjdHMuYm9yZGVycywgMCwgMTAwKTtcbiAgICBpZiAoZWZmZWN0cy50cmVhc3VyeSlcbiAgICAgIHRoaXMuc3RhdGUudHJlYXN1cnkgPSBjbGFtcCh0aGlzLnN0YXRlLnRyZWFzdXJ5ICsgZWZmZWN0cy50cmVhc3VyeSwgMCwgMjUwKTtcbiAgICBpZiAoZWZmZWN0cy5jbHVicykge1xuICAgICAgZm9yIChjb25zdCBpZCBvZiBbJ2phY29iaW4nLCAnbW9kZXJhdGUnLCAnZmV1aWxsYW50J10gYXMgQ2x1YklkW10pIHtcbiAgICAgICAgY29uc3QgZGVsdGEgPSBlZmZlY3RzLmNsdWJzW2lkXTtcbiAgICAgICAgaWYgKGRlbHRhKSB7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5jbHVic1tpZF0uYWxpZ25tZW50ID0gY2xhbXAodGhpcy5zdGF0ZS5jbHVic1tpZF0uYWxpZ25tZW50ICsgZGVsdGEsIDAsIDEwMCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlY29tcHV0ZURlcml2ZWQoKTogdm9pZCB7XG4gICAgY29uc3QgZW5hY3RlZCA9IE9iamVjdC52YWx1ZXModGhpcy5zdGF0ZS5kZWNyZWVTdGF0dXNlcykuZmlsdGVyKChzKSA9PiBzID09PSAnZW5hY3RlZCcpLmxlbmd0aDtcbiAgICB0aGlzLnN0YXRlLnBsYXllciA9IHtcbiAgICAgIGVuYWN0ZWRSZWZvcm1zOiBlbmFjdGVkLFxuICAgICAgdG90YWxSZWZvcm1zOiBMQU5ETUFSS19ERUNSRUVTLmxlbmd0aCxcbiAgICAgIG1ldHJpY1JlZm9ybWVkOiB0aGlzLnN0YXRlLm1ldHJpY0xldmVsID4gMCxcbiAgICB9O1xuICAgIHRoaXMuc3RhdGUudGVycm9yU3BpcmFsID0gdGhpcy5zdGF0ZS5saWJlcnRpZXMgPD0gMjggfHwgdGhpcy5zdGF0ZS50cnVzdCA8PSAyNTtcbiAgICB0aGlzLnN0YXRlLmxpdmVzID0gdGhpcy5zdGF0ZS50ZXJyb3JTcGlyYWwgPyAxIDogdGhpcy5zdGF0ZS5ib3JkZXJzIDw9IDI1ID8gMiA6IDM7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSA9XG4gICAgICBlbmFjdGVkICogMTUwICtcbiAgICAgIHRoaXMuc3RhdGUubGliZXJ0aWVzICogNCArXG4gICAgICB0aGlzLnN0YXRlLnRydXN0ICogMyArXG4gICAgICB0aGlzLnN0YXRlLmJvcmRlcnMgKiAyICtcbiAgICAgIHRoaXMuc3RhdGUubWV0cmljTGV2ZWwgKiAxMDAgLVxuICAgICAgdGhpcy5zdGF0ZS5lbWVyZ2VuY3lTdXNwZW5zaW9ucyAqIDEyMDtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY29yZSA8IDApIHRoaXMuc3RhdGUuc2NvcmUgPSAwO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0VuZENvbmRpdGlvbnMoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB0cnVlO1xuICAgIGlmICh0aGlzLnN0YXRlLmxpYmVydGllcyA8PSAxMCB8fCB0aGlzLnN0YXRlLnRydXN0IDw9IDEwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJHYW1lT3ZlcigncmVpZ25fb2ZfdGVycm9yJyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuYm9yZGVycyA8PSAwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJHYW1lT3ZlcignY29hbGl0aW9uX2ludmFzaW9uJyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5hbGl6ZTE3OTRWZXJkaWN0KCk6IHZvaWQge1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCgpO1xuICAgIGNvbnN0IGhhc1JpZ2h0cyA9IHRoaXMuc3RhdGUuZGVjcmVlU3RhdHVzZXNbJ2RlY2xhcmF0aW9uX3JpZ2h0cyddID09PSAnZW5hY3RlZCc7XG4gICAgY29uc3QgaGFzTWV0cmljID0gdGhpcy5zdGF0ZS5tZXRyaWNMZXZlbCA+PSAxO1xuICAgIGlmIChcbiAgICAgIHRoaXMuc3RhdGUubGliZXJ0aWVzID49IDQ1ICYmXG4gICAgICB0aGlzLnN0YXRlLnRydXN0ID49IDM1ICYmXG4gICAgICB0aGlzLnN0YXRlLmJvcmRlcnMgPj0gMjUgJiZcbiAgICAgIHRoaXMuc3RhdGUucGxheWVyLmVuYWN0ZWRSZWZvcm1zID49IDQgJiZcbiAgICAgIGhhc1JpZ2h0cyAmJlxuICAgICAgaGFzTWV0cmljXG4gICAgKSB7XG4gICAgICB0aGlzLnRyaWdnZXJHYW1lT3ZlcignY29uc3RpdHV0aW9uYWxfdmljdG9yeScpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5saWJlcnRpZXMgPD0gMjUgfHwgdGhpcy5zdGF0ZS50cnVzdCA8PSAyMikge1xuICAgICAgdGhpcy50cmlnZ2VyR2FtZU92ZXIoJ3JlaWduX29mX3RlcnJvcicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRyaWdnZXJHYW1lT3ZlcignZnJhZ2lsZV9yZXB1YmxpYycpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckdhbWVPdmVyKGVuZGluZzogRW5kaW5nVHlwZSk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLnN0YXRlLmVuZGluZyA9IGVuZGluZztcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpcyA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCdnYW1lOm92ZXInLCB0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlOmNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5wYXVzZWQpIHJldHVybjtcbiAgICB0aGlzLnNpbUFjY3VtdWxhdG9yICs9IHNlY29uZHM7XG4gICAgLy8gQWxsb3cgZGV0ZXJtaW5pc3RpYyBzdGVwcGluZyBmb3IgYXV0b21hdGVkIHBsYXl0ZXN0cyB3aXRob3V0IGF1dG8tYWR2YW5jaW5nIHVuZXhwZWN0ZWRseSBkdXJpbmcgc2hvcnQgZnJhbWVzXG4gICAgd2hpbGUgKHRoaXMuc2ltQWNjdW11bGF0b3IgPj0gMzAgJiYgdGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMpIHtcbiAgICAgIHRoaXMuc2ltQWNjdW11bGF0b3IgLT0gMzA7XG4gICAgICB0aGlzLmFkdmFuY2VTZXNzaW9uKCk7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBMQU5ETUFSS19ERUNSRUVTIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7IFNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgQ2x1YklkLCBDcmlzaXNFdmVudCwgRGVjcmVlRGVmLCBEcmF3ZXJUYWIsIEdhbWVTdGF0ZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgVUlDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IFNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEdhbWVBdWRpbztcbiAgcHJpdmF0ZSBjdXJyZW50VGFiOiBEcmF3ZXJUYWIgPSBudWxsO1xuICBwcml2YXRlIGZvY3VzZWRDbHViOiBDbHViSWQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzZWFsVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgdG9wSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvcC1odWQnKSE7XG4gIHByaXZhdGUgYm90dG9tQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1iYXInKSE7XG4gIHByaXZhdGUgc3RhdHVzQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXR1cy1iYW5uZXInKSE7XG4gIHByaXZhdGUgc2lkZURyYXdlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaWRlLWRyYXdlcicpITtcbiAgcHJpdmF0ZSBkcmF3ZXJUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcmF3ZXItdGl0bGUnKSE7XG4gIHByaXZhdGUgZHJhd2VyU3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RyYXdlci1zdWInKSE7XG4gIHByaXZhdGUgZHJhd2VyQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcmF3ZXItYm9keScpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBjcmlzaXNPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NyaXNpcy1vdmVybGF5JykhO1xuICBwcml2YXRlIGdhbWVvdmVyT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1vdmVybGF5JykhO1xuICBwcml2YXRlIHNlYWxUb2FzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWFsLXRvYXN0JykhO1xuICBwcml2YXRlIHNlYWxUb2FzdFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlYWwtdG9hc3QtdGl0bGUnKSE7XG4gIHByaXZhdGUgY2hyb25pY2xlVGlja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Nocm9uaWNsZS10aWNrZXInKSE7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk5leHRTZXNzaW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1uZXh0LXNlc3Npb24nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBjb25zdHJ1Y3RvcihzaW06IFNpbXVsYXRpb24sIGF1ZGlvOiBHYW1lQXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kU3RhdGljQ29udHJvbHMoKTtcbiAgICB0aGlzLmJpbmRTaW1FdmVudHMoKTtcbiAgICB0aGlzLnN5bmNNdXRlQnV0dG9uKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTdGF0aWNDb250cm9scygpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSE7XG4gICAgc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2dhdmVsX3NlYWwnLCAwLjcyKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgY29uc3QgcmVzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpITtcbiAgICByZXN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdnYXZlbF9zZWFsJywgMC43Mik7XG4gICAgICB0aGlzLmN1cnJlbnRUYWIgPSBudWxsO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWRyYXdlcicpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMub3BlblRhYihudWxsKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5zeW5jTXV0ZUJ1dHRvbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5OZXh0U2Vzc2lvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGlmICh0aGlzLnNpbS5hZHZhbmNlU2Vzc2lvbigpKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgncGFyY2htZW50JywgMC43KTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGZvciAoY29uc3QgYnRuIG9mIEFycmF5LmZyb20oZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy50YWItYnRuJykpKSB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHRhYiA9IGJ0bi5kYXRhc2V0LnRhYiBhcyBEcmF3ZXJUYWI7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5vcGVuVGFiKHRoaXMuY3VycmVudFRhYiA9PT0gdGFiID8gbnVsbCA6IHRhYik7XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRTaW1FdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlOmNoYW5nZWQnLCAoc3RhdGU6IEdhbWVTdGF0ZSkgPT4gdGhpcy5yZW5kZXIoc3RhdGUpKTtcblxuICAgIHRoaXMuc2ltLm9uKCdkZWNyZWU6cGFzc2VkJywgKHsgZGVjcmVlIH06IHsgZGVjcmVlOiBEZWNyZWVEZWYgfSkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdnYXZlbF9zZWFsJywgMC45Mik7XG4gICAgICB0aGlzLnNob3dTZWFsVG9hc3QoZGVjcmVlLnRpdGxlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdkZWJhdGU6c3RhcnRlZCcsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnZGViYXRlX2JlbGwnLCAwLjg1KTtcbiAgICAgIHRoaXMub3BlblRhYignZGVjcmVlcycpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ2NyaXNpczp0cmlnZ2VyZWQnLCAoY3Jpc2lzOiBDcmlzaXNFdmVudCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjcmlzaXNfYWxlcnQnLCAwLjg4KTtcbiAgICAgIHRoaXMucmVuZGVyQ3Jpc2lzTW9kYWwoY3Jpc2lzKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCd0ZXJyb3I6d2FybmluZycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgndGVycm9yX3RvbGwnLCAwLjg4KTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdhY3Rpb246Y2hpbWUnLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2Jyb256ZV9jaGltZScsIDAuNzIpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ2dhbWU6b3ZlcicsIChzdGF0ZTogR2FtZVN0YXRlKSA9PiB7XG4gICAgICBpZiAoc3RhdGUuZW5kaW5nID09PSAncmVpZ25fb2ZfdGVycm9yJyB8fCBzdGF0ZS5lbmRpbmcgPT09ICdjb2FsaXRpb25faW52YXNpb24nKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgndGVycm9yX3RvbGwnLCAwLjkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdnYXZlbF9zZWFsJywgMC45KTtcbiAgICAgIH1cbiAgICAgIHRoaXMub3BlblRhYihudWxsKTtcbiAgICAgIHRoaXMucmVuZGVyR2FtZU92ZXIoc3RhdGUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHN5bmNNdXRlQnV0dG9uKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gJ1NGWCBPZmYnIDogJ1NGWCBPbic7XG4gIH1cblxuICBwdWJsaWMgb3BlblRhYih0YWI6IERyYXdlclRhYiwgZm9jdXNDbHViPzogQ2x1YklkKTogdm9pZCB7XG4gICAgaWYgKHRhYiAmJiB0YWIgIT09IHRoaXMuY3VycmVudFRhYikge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdwYXJjaG1lbnQnLCAwLjY1KTtcbiAgICB9XG4gICAgdGhpcy5jdXJyZW50VGFiID0gdGFiO1xuICAgIHRoaXMuZm9jdXNlZENsdWIgPSBmb2N1c0NsdWIgPz8gbnVsbDtcbiAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHNob3dTZWFsVG9hc3QodGl0bGU6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc2VhbFRvYXN0VGl0bGUudGV4dENvbnRlbnQgPSB0aXRsZTtcbiAgICB0aGlzLnNlYWxUb2FzdC5jbGFzc0xpc3QuYWRkKCdzaG93Jyk7XG4gICAgaWYgKHRoaXMuc2VhbFRpbWVyICE9PSBudWxsKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuc2VhbFRpbWVyKTtcbiAgICB0aGlzLnNlYWxUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuc2VhbFRvYXN0LmNsYXNzTGlzdC5yZW1vdmUoJ3Nob3cnKTtcbiAgICB9LCAxODUwKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIC8vIFNjcmVlbiB2aXNpYmlsaXR5XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG4gICAgdGhpcy50b3BIdWQuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKTtcbiAgICB0aGlzLmJvdHRvbUJhci5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpO1xuICAgIHRoaXMuZ2FtZW92ZXJPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpO1xuICAgIHRoaXMuY3Jpc2lzT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiYgISFzdGF0ZS5hY3RpdmVDcmlzaXMpO1xuXG4gICAgaWYgKHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnNpZGVEcmF3ZXIuY2xhc3NMaXN0LnJlbW92ZSgnb3BlbicpO1xuICAgICAgdGhpcy5zdGF0dXNCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFRvcCBIVUQgdmFsdWVzXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC15ZWFyJykhLnRleHRDb250ZW50ID0gc3RhdGUueWVhckxhYmVsO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZXJhLW5hbWUnKSEudGV4dENvbnRlbnQgPSBzdGF0ZS5lcmFOYW1lO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYXAnKSEudGV4dENvbnRlbnQgPSBgQVAgJHtzdGF0ZS5hY3Rpb25Qb2ludHN9LyR7c3RhdGUubWF4QWN0aW9uUG9pbnRzfWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC10cmVhc3VyeScpIS50ZXh0Q29udGVudCA9IGAke3N0YXRlLnRyZWFzdXJ5fVx1MDBBM2A7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1yZWZvcm1zJykhLnRleHRDb250ZW50ID0gYCR7c3RhdGUucGxheWVyLmVuYWN0ZWRSZWZvcm1zfS8ke3N0YXRlLnBsYXllci50b3RhbFJlZm9ybXN9YDtcblxuICAgIHRoaXMudXBkYXRlTWV0ZXIoJ3RydXN0Jywgc3RhdGUudHJ1c3QsIDEwMCwgJyMyYjZjYjAnLCBzdGF0ZS50cnVzdCA8PSAyNSk7XG4gICAgdGhpcy51cGRhdGVNZXRlcignbGliZXJ0aWVzJywgc3RhdGUubGliZXJ0aWVzLCBzdGF0ZS5tYXhMaWJlcnRpZXMsICcjMjY2YjRjJywgc3RhdGUubGliZXJ0aWVzIDw9IDI4KTtcbiAgICB0aGlzLnVwZGF0ZU1ldGVyKCdib3JkZXJzJywgc3RhdGUuYm9yZGVycywgMTAwLCAnI2M3N2QxYScsIHN0YXRlLmJvcmRlcnMgPD0gMzApO1xuXG4gICAgLy8gQ2hyb25pY2xlIHRpY2tlciAmIE5leHQgU2Vzc2lvbiBidXR0b24gbGFiZWxcbiAgICB0aGlzLmNocm9uaWNsZVRpY2tlci50ZXh0Q29udGVudCA9IHN0YXRlLmxhc3RDaHJvbmljbGU7XG4gICAgdGhpcy5idG5OZXh0U2Vzc2lvbi50ZXh0Q29udGVudCA9XG4gICAgICBzdGF0ZS5zZXNzaW9uID49IHN0YXRlLm1heFNlc3Npb25zID8gJzE3OTQgVmVyZGljdCBcdTI1QjgnIDogJ05leHQgU2Vzc2lvbiBcdTI1QjgnO1xuICAgIHRoaXMuYnRuTmV4dFNlc3Npb24uZGlzYWJsZWQgPSAhIXN0YXRlLmFjdGl2ZUNyaXNpcztcblxuICAgIC8vIEFsZXJ0IGJhbm5lciAoVGVycm9yIHdhcm5pbmcgb3IgU3RhbGxlZCBEZWJhdGUpXG4gICAgaWYgKHN0YXRlLnRlcnJvclNwaXJhbCkge1xuICAgICAgdGhpcy5zdGF0dXNCYW5uZXIuY2xhc3NOYW1lID0gJ2ludGVyYWN0aXZlIHZpc2libGUgdGVycm9yJztcbiAgICAgIHRoaXMuc3RhdHVzQmFubmVyLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1JFSUdOIE9GIFRFUlJPUiBTUElSQUw6IENpdmlsIExpYmVydGllcyBvciBQdWJsaWMgVHJ1c3QgYXJlIGNyaXRpY2FsbHkgbG93ISBSZXN0b3JlIGR1ZSBwcm9jZXNzIGltbWVkaWF0ZWx5Lic7XG4gICAgfSBlbHNlIGlmIChzdGF0ZS5hY3RpdmVEZWJhdGUpIHtcbiAgICAgIGNvbnN0IGNsdWIgPSBzdGF0ZS5jbHVic1tzdGF0ZS5hY3RpdmVEZWJhdGUuY2x1YklkXTtcbiAgICAgIHRoaXMuc3RhdHVzQmFubmVyLmNsYXNzTmFtZSA9ICdpbnRlcmFjdGl2ZSB2aXNpYmxlIGRlYmF0ZSc7XG4gICAgICB0aGlzLnN0YXR1c0Jhbm5lci50ZXh0Q29udGVudCA9IGBIRUFURUQgREVCQVRFOiAke2NsdWIubmFtZX0gaGF2ZSBzdGFsbGVkIGxlZ2lzbGF0aW9uIG9uIHRoZSBmbG9vciEgQ2xpY2sgRGVjcmVlcyB0byByZXNvbHZlLmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3RhdHVzQmFubmVyLmNsYXNzTmFtZSA9ICdpbnRlcmFjdGl2ZSc7XG4gICAgfVxuXG4gICAgLy8gVGFiIGFjdGl2ZSBzdGF0ZSAmIGFsZXJ0IGRvdHNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG90LWRlY3JlZXMnKSEuY2xhc3NMaXN0LnRvZ2dsZSgnc2hvdycsICEhc3RhdGUuYWN0aXZlRGViYXRlKTtcbiAgICBjb25zdCBoaWdoVGhyZWF0ID0gc3RhdGUuYm9yZGVycyA8PSAzOCB8fCBzdGF0ZS5mcm9udGllcnMuc29tZSgoZikgPT4gZi50aHJlYXQgPj0gNjApO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb3QtYm9yZGVycycpIS5jbGFzc0xpc3QudG9nZ2xlKCdzaG93JywgaGlnaFRocmVhdCk7XG4gICAgY29uc3QgYW55QWdpdGF0ZWQgPSBPYmplY3QudmFsdWVzKHN0YXRlLmNsdWJzKS5zb21lKChjKSA9PiBjLmFsaWdubWVudCA8IDQ1IHx8IGMuYWdpdGF0ZWQpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb3QtY2x1YnMnKSEuY2xhc3NMaXN0LnRvZ2dsZSgnc2hvdycsIGFueUFnaXRhdGVkKTtcblxuICAgIGZvciAoY29uc3QgYnRuIG9mIEFycmF5LmZyb20oZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy50YWItYnRuJykpKSB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYnRuLmRhdGFzZXQudGFiID09PSB0aGlzLmN1cnJlbnRUYWIpO1xuICAgIH1cblxuICAgIC8vIFNpZGUgZHJhd2VyIGNvbnRlbnRcbiAgICBpZiAodGhpcy5jdXJyZW50VGFiKSB7XG4gICAgICB0aGlzLnNpZGVEcmF3ZXIuY2xhc3NMaXN0LmFkZCgnb3BlbicpO1xuICAgICAgdGhpcy5yZW5kZXJEcmF3ZXIoc3RhdGUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNpZGVEcmF3ZXIuY2xhc3NMaXN0LnJlbW92ZSgnb3BlbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTWV0ZXIoXG4gICAgaWQ6IHN0cmluZyxcbiAgICB2YWx1ZTogbnVtYmVyLFxuICAgIG1heENhcDogbnVtYmVyLFxuICAgIG5vcm1hbENvbG9yOiBzdHJpbmcsXG4gICAgaXNEYW5nZXI6IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgY29uc3QgdmFsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgdmFsLSR7aWR9YCkhO1xuICAgIGNvbnN0IGJhckVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGJhci0ke2lkfWApIGFzIEhUTUxFbGVtZW50O1xuICAgIGNvbnN0IGl0ZW1FbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBtZXRlci0ke2lkfWApITtcbiAgICB2YWxFbC50ZXh0Q29udGVudCA9IG1heENhcCA8IDEwMCA/IGAke3ZhbHVlfS8ke21heENhcH1gIDogYCR7dmFsdWV9YDtcbiAgICBiYXJFbC5zdHlsZS53aWR0aCA9IGAke01hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdmFsdWUpKX0lYDtcbiAgICBiYXJFbC5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPSBpc0RhbmdlciA/ICcjYzkyYTNlJyA6IG5vcm1hbENvbG9yO1xuICAgIGl0ZW1FbC5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBpc0Rhbmdlcik7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRyYXdlcihzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5kcmF3ZXJCb2R5LmlubmVySFRNTCA9ICcnO1xuXG4gICAgaWYgKHRoaXMuY3VycmVudFRhYiA9PT0gJ2RlY3JlZXMnKSB7XG4gICAgICB0aGlzLmRyYXdlclRpdGxlLnRleHRDb250ZW50ID0gJ0xlZ2lzbGF0aXZlIERvY2tldCAmIE1ldHJpYyBSZWZvcm0nO1xuICAgICAgdGhpcy5kcmF3ZXJTdWIudGV4dENvbnRlbnQgPSBgRW5hY3RlZCAke3N0YXRlLnBsYXllci5lbmFjdGVkUmVmb3Jtc30vJHtzdGF0ZS5wbGF5ZXIudG90YWxSZWZvcm1zfSBcdTIwMjIgQnJvbnplIE1ldGVyIExldmVsICR7c3RhdGUubWV0cmljTGV2ZWx9LzJgO1xuICAgICAgdGhpcy5yZW5kZXJEZWNyZWVzVGFiKHN0YXRlKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuY3VycmVudFRhYiA9PT0gJ2JvcmRlcnMnKSB7XG4gICAgICB0aGlzLmRyYXdlclRpdGxlLnRleHRDb250ZW50ID0gJ0JvcmRlcnMgJiBQcm92aW5jaWFsIE1hcCc7XG4gICAgICB0aGlzLmRyYXdlclN1Yi50ZXh0Q29udGVudCA9IGBCb3JkZXIgU2VjdXJpdHkgJHtzdGF0ZS5ib3JkZXJzfS8xMDAgXHUyMDIyIEVtZXJnZW5jeSBTdXNwZW5zaW9uczogJHtzdGF0ZS5lbWVyZ2VuY3lTdXNwZW5zaW9uc31gO1xuICAgICAgdGhpcy5yZW5kZXJCb3JkZXJzVGFiKHN0YXRlKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuY3VycmVudFRhYiA9PT0gJ2NsdWJzJykge1xuICAgICAgdGhpcy5kcmF3ZXJUaXRsZS50ZXh0Q29udGVudCA9ICdQb2xpdGljYWwgQ2x1YnMgb2YgdGhlIEFzc2VtYmx5JztcbiAgICAgIHRoaXMuZHJhd2VyU3ViLnRleHRDb250ZW50ID0gJ0tlZXAgcml2YWwgYmVuY2hlcyBhYm92ZSBzdGFsbCB0aHJlc2hvbGRzIHRvIHBhc3MgbGF3cyBzbW9vdGhseSc7XG4gICAgICB0aGlzLnJlbmRlckNsdWJzVGFiKHN0YXRlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRlY3JlZXNUYWIoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIC8vIEFjdGl2ZSBzdGFsbGVkIGRlYmF0ZSByZXNvbHV0aW9uIGNhcmQgYXQgdGhlIHRvcCFcbiAgICBpZiAoc3RhdGUuYWN0aXZlRGViYXRlKSB7XG4gICAgICBjb25zdCBkZWJhdGUgPSBzdGF0ZS5hY3RpdmVEZWJhdGU7XG4gICAgICBjb25zdCBkZWNyZWUgPSB0aGlzLnNpbS5nZXREZWNyZWUoZGViYXRlLmRlY3JlZUlkKSE7XG4gICAgICBjb25zdCBjbHViID0gc3RhdGUuY2x1YnNbZGViYXRlLmNsdWJJZF07XG4gICAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjYXJkLmNsYXNzTmFtZSA9ICdjYXJkIHN0YWxsZWQnO1xuICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXRvcFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXRpdGxlXCI+RGViYXRlIFN0YWxsZWQ6ICR7ZGVjcmVlLnRpdGxlfTwvZGl2PlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2FyZC1iYWRnZSBzdGFsbGVkXCI+JHtjbHViLnNob3J0TmFtZX0gT2JqZWN0PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtZGVzY1wiPlwiJHtkZWJhdGUuYXJndW1lbnR9XCI8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtYWN0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnJvbnplXCIgaWQ9XCJhY3QtcmFsbHlcIiAke3N0YXRlLnRyZWFzdXJ5IDwgMTIgfHwgc3RhdGUuYWN0aW9uUG9pbnRzIDwgMSA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICBSYWxseSBDZW50ZXIgKDEyXHUwMEEzLCAxIEFQKVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gb3V0bGluZVwiIGlkPVwiYWN0LWNvbXByb21pc2VcIiAke3N0YXRlLmFjdGlvblBvaW50cyA8IDEgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgQW1lbmQgJmFtcDsgQ29tcHJvbWlzZSAoMSBBUClcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIHByaW1hcnlcIiBpZD1cImFjdC1jbG9zdXJlXCI+XG4gICAgICAgICAgICBGb3JjZSBDbG9zdXJlICgtOCBMaWJlcnRpZXMpXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuZHJhd2VyQm9keS5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICAgIGNhcmQucXVlcnlTZWxlY3RvcignI2FjdC1yYWxseScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnJlc29sdmVEZWJhdGUoJ3JhbGx5JykpO1xuICAgICAgY2FyZC5xdWVyeVNlbGVjdG9yKCcjYWN0LWNvbXByb21pc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5yZXNvbHZlRGViYXRlKCdjb21wcm9taXNlJykpO1xuICAgICAgY2FyZC5xdWVyeVNlbGVjdG9yKCcjYWN0LWNsb3N1cmUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5yZXNvbHZlRGViYXRlKCdjbG9zdXJlJykpO1xuICAgIH1cblxuICAgIC8vIFJlcGVhdGFibGUgY2l2aWMgbW90aW9uc1xuICAgIGNvbnN0IG1vdGlvbkNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBtb3Rpb25DYXJkLmNsYXNzTmFtZSA9ICdjYXJkJztcbiAgICBtb3Rpb25DYXJkLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXRvcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10aXRsZVwiPlNlc3Npb24gRmxvb3IgTW90aW9uczwvZGl2PlxuICAgICAgICA8c3BhbiBjbGFzcz1cImNhcmQtYmFkZ2VcIj4xIEFQPC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1kZXNjXCI+UmFpc2UgVHJlYXN1cnkgZnVuZHMgb3IgcHVibGlzaCBvcGVuIEFzc2VtYmx5IHByb2NlZWRpbmdzIHRvIGJvbHN0ZXIgUHVibGljIFRydXN0ICZhbXA7IExpYmVydGllcy48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWFjdGlvbnNcIj5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBvdXRsaW5lXCIgaWQ9XCJhY3QtYm9uZHNcIiAke3N0YXRlLmFjdGlvblBvaW50cyA8IDEgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgIElzc3VlIEJvbmRzICgrJHsxOCArIHN0YXRlLm1ldHJpY0xldmVsICogNX1cdTAwQTMsIC0zIFRydXN0KVxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBvdXRsaW5lXCIgaWQ9XCJhY3QtcHJlc3NcIiAke3N0YXRlLmFjdGlvblBvaW50cyA8IDEgfHwgc3RhdGUudHJlYXN1cnkgPCA4ID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICBDaXZpYyBHYXpldHRlICgtOFx1MDBBMywgKzkgVHJ1c3QsICs2IExpYilcbiAgICAgICAgPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICAgIHRoaXMuZHJhd2VyQm9keS5hcHBlbmRDaGlsZChtb3Rpb25DYXJkKTtcbiAgICBtb3Rpb25DYXJkLnF1ZXJ5U2VsZWN0b3IoJyNhY3QtYm9uZHMnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5lbmFjdENpdmljTW90aW9uKCdib25kcycpKTtcbiAgICBtb3Rpb25DYXJkLnF1ZXJ5U2VsZWN0b3IoJyNhY3QtcHJlc3MnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5lbmFjdENpdmljTW90aW9uKCdwcmVzcycpKTtcblxuICAgIC8vIExhbmRtYXJrIERlY3JlZXNcbiAgICBmb3IgKGNvbnN0IGQgb2YgTEFORE1BUktfREVDUkVFUykge1xuICAgICAgY29uc3Qgc3RhdHVzID0gc3RhdGUuZGVjcmVlU3RhdHVzZXNbZC5pZF07XG4gICAgICBjb25zdCBsb2NrZWQgPSBzdGF0ZS5zZXNzaW9uIDwgZC5taW5TZXNzaW9uO1xuICAgICAgY29uc3Qgb3BwID0gc3RhdGUuY2x1YnNbZC5vcHBvc2luZ0NsdWJdO1xuICAgICAgY29uc3Qgd2lsbFN0YWxsID0gb3BwLmFsaWdubWVudCA8IGQuc3RhbGxUaHJlc2hvbGQ7XG4gICAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjYXJkLmNsYXNzTmFtZSA9IGBjYXJkICR7c3RhdHVzID09PSAnZW5hY3RlZCcgPyAnZW5hY3RlZCcgOiBzdGF0dXMgPT09ICdzdGFsbGVkJyA/ICdzdGFsbGVkJyA6ICcnfWA7XG5cbiAgICAgIGNvbnN0IGJhZGdlVGV4dCA9XG4gICAgICAgIHN0YXR1cyA9PT0gJ2VuYWN0ZWQnXG4gICAgICAgICAgPyAnU0VBTEVEJ1xuICAgICAgICAgIDogc3RhdHVzID09PSAnc3RhbGxlZCdcbiAgICAgICAgICA/ICdJTiBERUJBVEUnXG4gICAgICAgICAgOiBsb2NrZWRcbiAgICAgICAgICA/IGBTZXNzaW9uICR7ZC5taW5TZXNzaW9ufStgXG4gICAgICAgICAgOiBgJHtkLnRyZWFzdXJ5Q29zdH1cdTAwQTMgXHUyMDIyIDEgQVBgO1xuICAgICAgY29uc3QgYmFkZ2VDbHMgPSBzdGF0dXMgPT09ICdlbmFjdGVkJyA/ICdwYXNzZWQnIDogc3RhdHVzID09PSAnc3RhbGxlZCcgPyAnc3RhbGxlZCcgOiAnJztcblxuICAgICAgY29uc3QgdGFnczogc3RyaW5nW10gPSBbXTtcbiAgICAgIGlmIChkLmVmZmVjdHMudHJ1c3QpIHRhZ3MucHVzaChgPHNwYW4gY2xhc3M9XCJlZmYtdGFnIHBvc1wiPiske2QuZWZmZWN0cy50cnVzdH0gVHJ1c3Q8L3NwYW4+YCk7XG4gICAgICBpZiAoZC5lZmZlY3RzLmxpYmVydGllcykgdGFncy5wdXNoKGA8c3BhbiBjbGFzcz1cImVmZi10YWcgcG9zXCI+KyR7ZC5lZmZlY3RzLmxpYmVydGllc30gTGliZXJ0aWVzPC9zcGFuPmApO1xuICAgICAgaWYgKGQuZWZmZWN0cy50cmVhc3VyeSkgdGFncy5wdXNoKGA8c3BhbiBjbGFzcz1cImVmZi10YWcgcG9zXCI+KyR7ZC5lZmZlY3RzLnRyZWFzdXJ5fVx1MDBBMyBUcmFkZTwvc3Bhbj5gKTtcbiAgICAgIGlmIChkLmNhdGVnb3J5ID09PSAnbWV0cmljJykgdGFncy5wdXNoKGA8c3BhbiBjbGFzcz1cImVmZi10YWcgcG9zXCI+K01ldHJpYyBEaXZpZGVuZDwvc3Bhbj5gKTtcbiAgICAgIGlmIChzdGF0dXMgPT09ICdhdmFpbGFibGUnICYmICFsb2NrZWQpIHtcbiAgICAgICAgdGFncy5wdXNoKFxuICAgICAgICAgIHdpbGxTdGFsbFxuICAgICAgICAgICAgPyBgPHNwYW4gY2xhc3M9XCJlZmYtdGFnIG5lZ1wiPiR7b3BwLnNob3J0TmFtZX0gV2lsbCBTdGFsbCAoJmx0OyR7ZC5zdGFsbFRocmVzaG9sZH0lKTwvc3Bhbj5gXG4gICAgICAgICAgICA6IGA8c3BhbiBjbGFzcz1cImVmZi10YWcgcG9zXCI+JHtvcHAuc2hvcnROYW1lfSBSZWFkeTwvc3Bhbj5gXG4gICAgICAgICk7XG4gICAgICB9XG5cbiAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10b3BcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10aXRsZVwiPiR7ZC50aXRsZX08L2Rpdj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNhcmQtYmFkZ2UgJHtiYWRnZUNsc31cIj4ke2JhZGdlVGV4dH08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1kZXNjXCI+JHtkLmRlc2NyaXB0aW9ufTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZWZmZWN0LXJvd1wiPiR7dGFncy5qb2luKCcnKX08L2Rpdj5cbiAgICAgIGA7XG5cbiAgICAgIGlmIChzdGF0dXMgPT09ICdhdmFpbGFibGUnICYmICFsb2NrZWQpIHtcbiAgICAgICAgY29uc3QgYWN0aW9ucyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICBhY3Rpb25zLmNsYXNzTmFtZSA9ICdjYXJkLWFjdGlvbnMnO1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9ICdidG4gcHJpbWFyeSc7XG4gICAgICAgIGJ0bi50ZXh0Q29udGVudCA9IHdpbGxTdGFsbCA/ICdJbnRyb2R1Y2UgQmlsbCAoRGViYXRlIFJpc2spJyA6ICdEcmFmdCAmIFNlYWwgRGVjcmVlJztcbiAgICAgICAgYnRuLmRpc2FibGVkID1cbiAgICAgICAgICBzdGF0ZS5hY3Rpb25Qb2ludHMgPCAxIHx8IHN0YXRlLnRyZWFzdXJ5IDwgZC50cmVhc3VyeUNvc3QgfHwgISFzdGF0ZS5hY3RpdmVEZWJhdGU7XG4gICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnByb3Bvc2VEZWNyZWUoZC5pZCkpO1xuICAgICAgICBhY3Rpb25zLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICAgIGNhcmQuYXBwZW5kQ2hpbGQoYWN0aW9ucyk7XG4gICAgICB9XG4gICAgICB0aGlzLmRyYXdlckJvZHkuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJCb3JkZXJzVGFiKHN0YXRlOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGYgb2Ygc3RhdGUuZnJvbnRpZXJzKSB7XG4gICAgICBjb25zdCBoaWdoID0gZi50aHJlYXQgPj0gNTU7XG4gICAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjYXJkLmNsYXNzTmFtZSA9IGBjYXJkICR7aGlnaCA/ICdlbWVyZ2VuY3knIDogJyd9YDtcbiAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10b3BcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10aXRsZVwiPiR7Zi5uYW1lfTwvZGl2PlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2FyZC1iYWRnZSAke2hpZ2ggPyAnZGFuZ2VyJyA6ICcnfVwiPlRocmVhdCAke2YudGhyZWF0fSUke2YuZm9ydGlmaWVkID8gJyBcdTIwMjIgRm9ydGlmaWVkJyA6ICcnfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWRlc2NcIj4ke2Yuc3VtbWFyeX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtYWN0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnJvbnplXCIgZGF0YS1hY3Q9XCJyZWluZm9yY2VcIiAke3N0YXRlLmFjdGlvblBvaW50cyA8IDEgfHwgc3RhdGUudHJlYXN1cnkgPCAxNCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICBSZWluZm9yY2UgKDE0XHUwMEEzLCAxIEFQLCArMTIgQm9yZGVycylcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIG91dGxpbmVcIiBkYXRhLWFjdD1cImxldnlcIiAke3N0YXRlLmFjdGlvblBvaW50cyA8IDEgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgVm9sdW50ZWVyIExldnkgKDEgQVAsICs5IEJvcmRlcnMsIC00IFRydXN0KVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICBjYXJkLnF1ZXJ5U2VsZWN0b3IoJ1tkYXRhLWFjdD1cInJlaW5mb3JjZVwiXScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+XG4gICAgICAgIHRoaXMuc2ltLmVuYWN0Qm9yZGVyQWN0aW9uKCdyZWluZm9yY2UnLCBmLmlkKVxuICAgICAgKTtcbiAgICAgIGNhcmQucXVlcnlTZWxlY3RvcignW2RhdGEtYWN0PVwibGV2eVwiXScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+XG4gICAgICAgIHRoaXMuc2ltLmVuYWN0Qm9yZGVyQWN0aW9uKCdsZXZ5JywgZi5pZClcbiAgICAgICk7XG4gICAgICB0aGlzLmRyYXdlckJvZHkuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuXG4gICAgLy8gRW1lcmdlbmN5IFdhcnRpbWUgU3VzcGVuc2lvbiB0ZW1wdGF0aW9uIGNhcmRcbiAgICBjb25zdCBlbUNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBlbUNhcmQuY2xhc3NOYW1lID0gJ2NhcmQgZW1lcmdlbmN5JztcbiAgICBlbUNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImNhcmQtdG9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXRpdGxlXCI+RW1lcmdlbmN5IE1lYXN1cmU6IFN1c3BlbmQgRHVlLVByb2Nlc3MgQ291cnRzPC9kaXY+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiY2FyZC1iYWRnZSBkYW5nZXJcIj5URVJST1IgUklTSzwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImNhcmQtZGVzY1wiPlxuICAgICAgICBEdXJpbmcgd2FydGltZSBwYW5pYywgc3VzcGVuZGluZyBqdXJ5IHRyaWFscyAmYW1wOyBoYWJlYXMgY29ycHVzIGdyYW50cyBpbW1lZGlhdGUgZnJvbnRpZXIgY29udHJvbFx1MjAxNGJ1dCBwZXJtYW5lbnRseSBsb3dlcnMgeW91ciBDaXZpbCBMaWJlcnRpZXMgY2FwIGFuZCBzcGlyYWxzIFB1YmxpYyBUcnVzdCBpbnRvIHRoZSBSZWlnbiBvZiBUZXJyb3IuXG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJlZmZlY3Qtcm93XCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiZWZmLXRhZyBwb3NcIj4rMjIgQm9yZGVyIFNlY3VyaXR5PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImVmZi10YWcgbmVnXCI+LTE4IENpdmlsIExpYmVydGllczwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJlZmYtdGFnIG5lZ1wiPi0xMiBNYXggTGliZXJ0aWVzIENhcDwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJlZmYtdGFnIG5lZ1wiPi0xMCBQdWJsaWMgVHJ1c3Q8L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWFjdGlvbnNcIj5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBwcmltYXJ5XCIgaWQ9XCJhY3Qtc3VzcGVuZFwiICR7c3RhdGUuYWN0aW9uUG9pbnRzIDwgMSA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgU3VzcGVuZCBEdWUtUHJvY2VzcyBDb3VydHMgKDEgQVApXG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgICBlbUNhcmQucXVlcnlTZWxlY3RvcignI2FjdC1zdXNwZW5kJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT5cbiAgICAgIHRoaXMuc2ltLmVuYWN0Qm9yZGVyQWN0aW9uKCdlbWVyZ2VuY3lfc3VzcGVuZCcpXG4gICAgKTtcbiAgICB0aGlzLmRyYXdlckJvZHkuYXBwZW5kQ2hpbGQoZW1DYXJkKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ2x1YnNUYWIoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IG9yZGVyOiBDbHViSWRbXSA9IHRoaXMuZm9jdXNlZENsdWJcbiAgICAgID8gW3RoaXMuZm9jdXNlZENsdWIsIC4uLihbJ2phY29iaW4nLCAnbW9kZXJhdGUnLCAnZmV1aWxsYW50J10gYXMgQ2x1YklkW10pLmZpbHRlcigoYykgPT4gYyAhPT0gdGhpcy5mb2N1c2VkQ2x1YildXG4gICAgICA6IFsnamFjb2JpbicsICdtb2RlcmF0ZScsICdmZXVpbGxhbnQnXTtcblxuICAgIGZvciAoY29uc3QgaWQgb2Ygb3JkZXIpIHtcbiAgICAgIGNvbnN0IGNsdWIgPSBzdGF0ZS5jbHVic1tpZF07XG4gICAgICBjb25zdCBkZWJhdGluZyA9IHN0YXRlLmFjdGl2ZURlYmF0ZT8uY2x1YklkID09PSBpZDtcbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gYGNhcmQgJHtkZWJhdGluZyA/ICdzdGFsbGVkJyA6ICcnfWA7XG4gICAgICBjYXJkLnN0eWxlLmJvcmRlckxlZnRDb2xvciA9IGNsdWIuY29sb3I7XG4gICAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtdG9wXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtdGl0bGVcIj4ke2NsdWIubmFtZX08L2Rpdj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNhcmQtYmFkZ2VcIiBzdHlsZT1cImJhY2tncm91bmQ6JHtjbHViLmNvbG9yfTtcIj5BbGlnbm1lbnQgJHtjbHViLmFsaWdubWVudH0lPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtZGVzY1wiPiR7Y2x1Yi5pZGVvbG9neX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtZGVzY1wiIHN0eWxlPVwiZm9udC1zdHlsZTppdGFsaWM7Y29sb3I6IzIyMWMxNTtcIj5cIiR7Y2x1Yi5sYXN0UmVtYXJrfVwiPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWFjdGlvbnNcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIG91dGxpbmVcIiBkYXRhLW1vZGU9XCJkaWFsb2d1ZVwiICR7c3RhdGUuYWN0aW9uUG9pbnRzIDwgMSA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICBGbG9vciBBZGRyZXNzICgxIEFQLCArMTEgQWxpZ24sICszIFRydXN0KVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnJvbnplXCIgZGF0YS1tb2RlPVwiZ3JhbnRcIiAke3N0YXRlLmFjdGlvblBvaW50cyA8IDEgfHwgc3RhdGUudHJlYXN1cnkgPCAxMCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICBGdW5kIENhdWN1cyAoMTBcdTAwQTMsIDEgQVAsICsxOCBBbGlnbilcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgY2FyZC5xdWVyeVNlbGVjdG9yKCdbZGF0YS1tb2RlPVwiZGlhbG9ndWVcIl0nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PlxuICAgICAgICB0aGlzLnNpbS5sb2JieUNsdWIoaWQsICdkaWFsb2d1ZScpXG4gICAgICApO1xuICAgICAgY2FyZC5xdWVyeVNlbGVjdG9yKCdbZGF0YS1tb2RlPVwiZ3JhbnRcIl0nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PlxuICAgICAgICB0aGlzLnNpbS5sb2JieUNsdWIoaWQsICdncmFudCcpXG4gICAgICApO1xuICAgICAgdGhpcy5kcmF3ZXJCb2R5LmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ3Jpc2lzTW9kYWwoY3Jpc2lzOiBDcmlzaXNFdmVudCk6IHZvaWQge1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMta2lja2VyJykhLnRleHRDb250ZW50ID0gYFVyZ2VudCBEaXNwYXRjaCBcdTIwMjIgJHtjcmlzaXMueWVhclRhZ31gO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtdGl0bGUnKSEudGV4dENvbnRlbnQgPSBjcmlzaXMudGl0bGU7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NyaXNpcy1kZXNjJykhLnRleHRDb250ZW50ID0gY3Jpc2lzLmRlc2NyaXB0aW9uO1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtY2hvaWNlcycpITtcbiAgICBjb250YWluZXIuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBmb3IgKGNvbnN0IGNoIG9mIGNyaXNpcy5jaG9pY2VzKSB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSBgY3Jpc2lzLWNob2ljZS1idG4gJHtjaC5pc0VtZXJnZW5jeVN1c3BlbnNpb24gPyAnZGFuZ2VyLWNob2ljZScgOiAnJ31gO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgPHN0cm9uZyBzdHlsZT1cImZvbnQtc2l6ZToxNXB4O2NvbG9yOiR7Y2guaXNFbWVyZ2VuY3lTdXNwZW5zaW9uID8gJyM5YjFiMzAnIDogJyMxNDIxM2QnfTtcIj4ke2NoLmxhYmVsfTwvc3Ryb25nPlxuICAgICAgICA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxM3B4O2NvbG9yOiM1YTRkM2M7XCI+JHtjaC5kZXRhaWx9PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnJlc29sdmVDcmlzaXNDaG9pY2UoY2guaWQpKTtcbiAgICAgIGNvbnRhaW5lci5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyR2FtZU92ZXIoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1raWNrZXInKSE7XG4gICAgY29uc3QgdGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tdGl0bGUnKSE7XG4gICAgY29uc3QgZGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1kZXNjJykhO1xuICAgIGNvbnN0IHN1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tc3VtbWFyeScpITtcblxuICAgIGlmIChzdGF0ZS5lbmRpbmcgPT09ICdjb25zdGl0dXRpb25hbF92aWN0b3J5Jykge1xuICAgICAga2lja2VyLnRleHRDb250ZW50ID0gJ0NvbnN0aXR1dGlvbmFsIFJlZm9ybSBWaWN0b3J5IFx1MjAyMiAxNzk0JztcbiAgICAgIHRpdGxlLnRleHRDb250ZW50ID0gJ1JpZ2h0cyAmIE1lYXN1cmUgRW5kdXJlJztcbiAgICAgIGRlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAnQWdhaW5zdCBjb2FsaXRpb24gYXJtaWVzIGFuZCBmYWN0aW9uYWwgZnVyeSwgeW91IHByZXNlcnZlZCBkdWUtcHJvY2VzcyBjb3VydHMsIHJhdGlmaWVkIGNpdGl6ZW4gcmlnaHRzLCBhbmQgZm9yZ2VkIHRoZSBnbGVhbWluZyBicm9uemUgZGVjaW1hbCBtZXRyaWMgc3lzdGVtIHdpdGhvdXQgZGVzY2VuZGluZyBpbnRvIHRoZSBUZXJyb3IuJztcbiAgICB9IGVsc2UgaWYgKHN0YXRlLmVuZGluZyA9PT0gJ2ZyYWdpbGVfcmVwdWJsaWMnKSB7XG4gICAgICBraWNrZXIudGV4dENvbnRlbnQgPSAnUmVwdWJsaWMgU3Vydml2ZXMgXHUyMDIyIDE3OTQnO1xuICAgICAgdGl0bGUudGV4dENvbnRlbnQgPSAnQSBGcmFnaWxlIENvbnN0aXR1dGlvbmFsIE9yZGVyJztcbiAgICAgIGRlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAnRnJhbmNlIHJlYWNoZWQgMTc5NCB3aXRoIGl0cyBib3JkZXJzIGFuZCBjb3VydHMgaW50YWN0LCB0aG91Z2ggc2V2ZXJhbCBsYW5kbWFyayByZWZvcm1zIHJlbWFpbiB1bmZpbmlzaGVkIGZvciBmdXR1cmUgYXNzZW1ibGllcyB0byBjb21wbGV0ZS4nO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUuZW5kaW5nID09PSAncmVpZ25fb2ZfdGVycm9yJykge1xuICAgICAga2lja2VyLnRleHRDb250ZW50ID0gJ0NvbGxhcHNlIGludG8gUmFkaWNhbGl6YXRpb24nO1xuICAgICAgdGl0bGUudGV4dENvbnRlbnQgPSAnVGhlIFJlaWduIG9mIFRlcnJvcic7XG4gICAgICBkZXNjLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1N1c3BlbmRpbmcgbGVnYWwgcHJvdGVjdGlvbnMgYW5kIGVyb2RpbmcgcHVibGljIHRydXN0IGhhbmRlZCB0aGUgUmV2b2x1dGlvbiB0byBlbWVyZ2VuY3kgdHJpYnVuYWxzLiBXaXRob3V0IGR1ZS1wcm9jZXNzIGNvdXJ0cywgZmVhciBjb25zdW1lZCB0aGUgTmF0aW9uYWwgQXNzZW1ibHkuJztcbiAgICB9IGVsc2Uge1xuICAgICAga2lja2VyLnRleHRDb250ZW50ID0gJ0Zyb250aWVyIENvbGxhcHNlJztcbiAgICAgIHRpdGxlLnRleHRDb250ZW50ID0gJ0NvYWxpdGlvbiBBcm1pZXMgRW50ZXIgUGFyaXMnO1xuICAgICAgZGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICdGb3JlaWduIGNvYWxpdGlvbiByZWdpbWVudHMgYnJlYWNoZWQgdGhlIFJoaW5lIGFuZCBGbGFuZGVycyBmcm9udGllcnMgYmVmb3JlIHRoZSBBc3NlbWJseSBjb3VsZCBzZWN1cmUgaXRzIGJvcmRlcnMuJztcbiAgICB9XG5cbiAgICBzdW1tYXJ5LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWNlbGxcIj48bGFiZWw+TGFuZG1hcmsgUmVmb3JtczwvbGFiZWw+PHN0cm9uZz4ke3N0YXRlLnBsYXllci5lbmFjdGVkUmVmb3Jtc30gLyAke3N0YXRlLnBsYXllci50b3RhbFJlZm9ybXN9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1jZWxsXCI+PGxhYmVsPkZpbmFsIFNjb3JlPC9sYWJlbD48c3Ryb25nPiR7c3RhdGUuc2NvcmV9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1jZWxsXCI+PGxhYmVsPkNpdmlsIExpYmVydGllczwvbGFiZWw+PHN0cm9uZz4ke3N0YXRlLmxpYmVydGllc30gLyAke3N0YXRlLm1heExpYmVydGllc308L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LWNlbGxcIj48bGFiZWw+QnJvbnplIE1ldHJpYyBTdGFuZGFyZDwvbGFiZWw+PHN0cm9uZz4ke3N0YXRlLm1ldHJpY0xldmVsID09PSAyID8gJ05hdGlvbndpZGUnIDogc3RhdGUubWV0cmljTGV2ZWwgPT09IDEgPyAnRW5hY3RlZCcgOiAnVW5maW5pc2hlZCd9PC9zdHJvbmc+PC9kaXY+XG4gICAgYDtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxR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QUFDakIsY0FBTSxrQkFBa0I7QUFDeEIsWUFBSSxJQUFJLGVBQWUsR0FBRztBQUN4QixnQkFBTSxLQUFLLGFBQWEsR0FBRztBQUFBLFFBQzdCO0FBQUEsTUFDRixXQUFXLEVBQUUsU0FBUyxVQUFVO0FBQzlCLFdBQUcsUUFBUSxTQUFTO0FBQUEsTUFDdEIsV0FBVyxFQUFFLFNBQVMsVUFBVTtBQUM5QixXQUFHLFFBQVEsU0FBUztBQUFBLE1BQ3RCLFdBQVcsRUFBRSxTQUFTLFVBQVU7QUFDOUIsV0FBRyxRQUFRLE9BQU87QUFBQSxNQUNwQixXQUFXLEVBQUUsU0FBUyxVQUFVO0FBQzlCLFdBQUcsUUFBUSxJQUFJO0FBQUEsTUFDakI7QUFBQSxJQUNGLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sSUFBSTtBQUFBLE1BQ2I7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsWUFBSSxJQUFJLE9BQU87QUFBQSxNQUNqQjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksTUFBTSxTQUFTO0FBQUEsTUFDckI7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLE1BQU0sU0FBUztBQUFBLE1BQ3JCO0FBQUEsTUFDQSxRQUFRO0FBQ04sY0FBTSxrQkFBa0I7QUFDeEIsWUFBSSxhQUFhO0FBQUEsTUFDbkI7QUFBQSxNQUNBLFVBQVU7QUFDUixZQUFJLGFBQWE7QUFBQSxNQUNuQjtBQUFBLE1BQ0EsUUFBUSxLQUFnQjtBQUN0QixXQUFHLFFBQVEsR0FBRztBQUFBLE1BQ2hCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
