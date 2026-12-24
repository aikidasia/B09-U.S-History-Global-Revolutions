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

  // ../tmp/pf-build-phaser-shim-fyIAaD/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-fyIAaD/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/sfx.ts
  var IndustrialAudio = class {
    manager;
    bgmLoaded = false;
    bgmStarted = false;
    lastRivetAt = 0;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.65,
        muteStorageKey: "arsenal_democracy_mute",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      try {
        const res = await this.manager.load({
          bgm_arsenal: "assets/audio/bgm_arsenal.mp3"
        });
        this.bgmLoaded = res.loaded.includes("bgm_arsenal");
      } catch {
        this.bgmLoaded = false;
      }
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (this.bgmLoaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm_arsenal", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    getNodes() {
      if (this.manager.isMuted()) return null;
      const ctx = this.manager.context;
      const out = this.manager.sfxGain;
      if (!ctx || !out || ctx.state !== "running") return null;
      return { ctx, out };
    }
    playUiClick() {
      const n = this.getNodes();
      if (!n) return;
      const { ctx, out } = n;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.045);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.05);
      osc.connect(gain).connect(out);
      osc.start(now);
      osc.stop(now + 0.055);
    }
    playRivet() {
      const n = this.getNodes();
      if (!n) return;
      const nowMs = performance.now();
      if (nowMs - this.lastRivetAt < 220) return;
      this.lastRivetAt = nowMs;
      const { ctx, out } = n;
      const base = ctx.currentTime;
      for (let i = 0; i < 3; i++) {
        const t = base + i * 0.052;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(920 + i * 60, t);
        osc.frequency.exponentialRampToValueAtTime(240, t + 0.032);
        gain.gain.setValueAtTime(0.11, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.035);
        osc.connect(gain).connect(out);
        osc.start(t);
        osc.stop(t + 0.04);
      }
    }
    playRetoolClank() {
      const n = this.getNodes();
      if (!n) return;
      const { ctx, out } = n;
      const now = ctx.currentTime;
      const freqs = [210, 345, 580];
      for (const f of freqs) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.exponentialRampToValueAtTime(f * 0.65, now + 0.24);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.26);
        osc.connect(gain).connect(out);
        osc.start(now);
        osc.stop(now + 0.28);
      }
    }
    playShipHorn() {
      const n = this.getNodes();
      if (!n) return;
      const { ctx, out } = n;
      const now = ctx.currentTime;
      const tones = [130.81, 196];
      for (const f of tones) {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, now);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(480, now);
        gain.gain.setValueAtTime(1e-3, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.08);
        gain.gain.setValueAtTime(0.16, now + 0.55);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.95);
        osc.connect(filter).connect(gain).connect(out);
        osc.start(now);
        osc.stop(now + 0.98);
      }
    }
    playInspectionStamp(passed) {
      const n = this.getNodes();
      if (!n) return;
      const { ctx, out } = n;
      const now = ctx.currentTime;
      const thud = ctx.createOscillator();
      const thudGain = ctx.createGain();
      thud.type = "sine";
      thud.frequency.setValueAtTime(160, now);
      thud.frequency.exponentialRampToValueAtTime(48, now + 0.12);
      thudGain.gain.setValueAtTime(0.32, now);
      thudGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.14);
      thud.connect(thudGain).connect(out);
      thud.start(now);
      thud.stop(now + 0.15);
      const chime = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chime.type = passed ? "triangle" : "sawtooth";
      chime.frequency.setValueAtTime(passed ? 587.33 : 220, now + 0.08);
      chime.frequency.setValueAtTime(passed ? 880 : 165, now + 0.19);
      chimeGain.gain.setValueAtTime(0.16, now + 0.08);
      chimeGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.36);
      chime.connect(chimeGain).connect(out);
      chime.start(now + 0.08);
      chime.stop(now + 0.38);
    }
    playConvoyBell(success) {
      const n = this.getNodes();
      if (!n) return;
      const { ctx, out } = n;
      const now = ctx.currentTime;
      const hits = success ? [0, 0.18, 0.36] : [0, 0.25];
      const baseFreq = success ? 1046.5 : 311.13;
      for (const offset of hits) {
        const t = now + offset;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(baseFreq, t);
        gain.gain.setValueAtTime(0.22, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.42);
        osc.connect(gain).connect(out);
        osc.start(t);
        osc.stop(t + 0.45);
      }
    }
    playScrapDrive() {
      const n = this.getNodes();
      if (!n) return;
      const { ctx, out } = n;
      const now = ctx.currentTime;
      const notes = [392, 493.88, 587.33];
      notes.forEach((freq, idx) => {
        const t = now + idx * 0.075;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.17, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.2);
        osc.connect(gain).connect(out);
        osc.start(t);
        osc.stop(t + 0.22);
      });
    }
  };

  // src/scenes/FactoryScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/config.ts
  var WORLD_WIDTH = 2048;
  var WORLD_HEIGHT = 1024;
  var MONTHS = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC"
  ];
  var TOTAL_MONTHS = 60;
  var SECONDS_PER_MONTH = 3.2;
  var DAY_NIGHT_CYCLE_SECONDS = 18;
  var PRODUCTS = {
    car: {
      id: "car",
      label: "Civilian Coupe",
      shortLabel: "Cars",
      spriteKey: "unit_car",
      retoolCost: { steel: 10, aluminum: 0, rubber: 5 },
      unitCost: { steel: 8, aluminum: 2, rubber: 4 },
      retoolSeconds: 4,
      buildSeconds: 4.5,
      workersNeeded: 3,
      warUnit: false,
      scoreValue: 15,
      description: "Boosts Home-Front Morale (+2 per rollout). Halted in 1942."
    },
    truck: {
      id: "truck",
      label: "Supply Truck",
      shortLabel: "Trucks",
      spriteKey: "unit_truck",
      retoolCost: { steel: 28, aluminum: 8, rubber: 14 },
      unitCost: { steel: 14, aluminum: 4, rubber: 10 },
      retoolSeconds: 5.5,
      buildSeconds: 5.2,
      workersNeeded: 4,
      warUnit: true,
      scoreValue: 50,
      description: "Fast Lend-Lease cargo carrier. Uses Steel & Rubber."
    },
    bomber: {
      id: "bomber",
      label: "Heavy Bomber",
      shortLabel: "Bombers",
      spriteKey: "unit_bomber",
      retoolCost: { steel: 36, aluminum: 34, rubber: 16 },
      unitCost: { steel: 18, aluminum: 22, rubber: 10 },
      retoolSeconds: 7.5,
      buildSeconds: 7.4,
      workersNeeded: 6,
      warUnit: true,
      scoreValue: 120,
      description: "Four-engine airframe. High Aluminum & skilled welder demand."
    },
    ship: {
      id: "ship",
      label: "Liberty Ship",
      shortLabel: "Ships",
      spriteKey: "unit_liberty_ship",
      retoolCost: { steel: 55, aluminum: 14, rubber: 10 },
      unitCost: { steel: 36, aluminum: 8, rubber: 6 },
      retoolSeconds: 8.5,
      buildSeconds: 9,
      workersNeeded: 7,
      warUnit: true,
      scoreValue: 180,
      description: "Massive welded merchant hull. Heavy Steel & riveter demand."
    },
    depot: {
      id: "depot",
      label: "Scrap & Reclamation",
      shortLabel: "Depot",
      spriteKey: "unit_truck",
      retoolCost: { steel: 15, aluminum: 5, rubber: 5 },
      unitCost: { steel: 0, aluminum: 0, rubber: 0 },
      retoolSeconds: 4.5,
      buildSeconds: 6,
      workersNeeded: 3,
      warUnit: false,
      scoreValue: 20,
      description: "Processes iron pots & tires into steady Steel, Alum & Rubber."
    }
  };
  var BAY_CONFIGS = [
    {
      id: 0,
      name: "Bay 1: Auto-to-Aircraft Plant",
      shortName: "AUTO / AIRCRAFT",
      x: 490,
      y: 245,
      width: 780,
      height: 310,
      initialProduct: "car",
      allowedProducts: ["car", "truck", "bomber"]
    },
    {
      id: 1,
      name: "Bay 2: Liberty Shipyard",
      shortName: "LIBERTY SHIPYARD",
      x: 1555,
      y: 245,
      width: 780,
      height: 310,
      initialProduct: "truck",
      allowedProducts: ["truck", "ship"]
    },
    {
      id: 2,
      name: "Bay 3: Heavy Foundry & Motor Works",
      shortName: "HEAVY FOUNDRY",
      x: 490,
      y: 780,
      width: 780,
      height: 310,
      initialProduct: "car",
      allowedProducts: ["car", "truck", "bomber"]
    },
    {
      id: 3,
      name: "Bay 4: Rubber & Scrap Depot",
      shortName: "SCRAP DEPOT",
      x: 1555,
      y: 780,
      width: 780,
      height: 310,
      initialProduct: "depot",
      allowedProducts: ["depot", "truck", "ship"]
    }
  ];
  var MILESTONES = [
    {
      month: 0,
      title: "JAN 1939 \u2014 NEUTRALITY ACTS",
      body: "Cash-and-Carry rules govern exports. Retool civilian bays early and stockpile Steel, Aluminum, and Rubber."
    },
    {
      month: 8,
      title: "SEP 1939 \u2014 CASH-AND-CARRY EXPANDED",
      body: "First Allied supply convoy scheduled! Convert an auto plant to Supply Trucks or Heavy Bombers."
    },
    {
      month: 26,
      title: "MAR 1941 \u2014 LEND-LEASE ACT SIGNED",
      body: "America becomes the Arsenal of Democracy. Liberty Ships and Bombers are urgently needed for Atlantic convoys."
    },
    {
      month: 29,
      title: "JUN 1941 \u2014 EXECUTIVE ORDER 8802 (FEPC)",
      body: "Fair Employment Practice Committee established! Enact FEPC workforce access to eliminate labor bottlenecks.",
      unlocksFepc: true
    },
    {
      month: 36,
      title: "JAN 1942 \u2014 WAR PRODUCTION BOARD",
      body: "Civilian auto production halted! Remaining car lines convert to Supply Trucks. Activate 24H Night Shifts!",
      haltsCivilianCars: true
    },
    {
      month: 48,
      title: "JAN 1943 \u2014 VICTORY PRODUCTION SURGE",
      body: "Final year of mobilization! Deliver peak Liberty Ship and Bomber quotas to secure Allied victory."
    }
  ];
  function buildConvoySchedule() {
    return [
      {
        id: 1,
        title: "CONVOY #1 (CASH & CARRY)",
        dueMonth: 11,
        // Dec 1939
        requiredTrucks: 3,
        requiredBombers: 0,
        requiredShips: 0,
        deliveredTrucks: 0,
        deliveredBombers: 0,
        deliveredShips: 0,
        completed: false,
        missed: false
      },
      {
        id: 2,
        title: "CONVOY #2 (ATLANTIC BRIDGE)",
        dueMonth: 23,
        // Dec 1940
        requiredTrucks: 4,
        requiredBombers: 1,
        requiredShips: 0,
        deliveredTrucks: 0,
        deliveredBombers: 0,
        deliveredShips: 0,
        completed: false,
        missed: false
      },
      {
        id: 3,
        title: "CONVOY #3 (LEND-LEASE ACT)",
        dueMonth: 35,
        // Dec 1941
        requiredTrucks: 4,
        requiredBombers: 2,
        requiredShips: 1,
        deliveredTrucks: 0,
        deliveredBombers: 0,
        deliveredShips: 0,
        completed: false,
        missed: false
      },
      {
        id: 4,
        title: "CONVOY #4 (WPB MOBILIZATION)",
        dueMonth: 47,
        // Dec 1942
        requiredTrucks: 5,
        requiredBombers: 3,
        requiredShips: 2,
        deliveredTrucks: 0,
        deliveredBombers: 0,
        deliveredShips: 0,
        completed: false,
        missed: false
      },
      {
        id: 5,
        title: "CONVOY #5 (1943 SURGE)",
        dueMonth: 59,
        // Dec 1943
        requiredTrucks: 6,
        requiredBombers: 4,
        requiredShips: 3,
        deliveredTrucks: 0,
        deliveredBombers: 0,
        deliveredShips: 0,
        completed: false,
        missed: false
      }
    ];
  }

  // src/scenes/FactoryScene.ts
  var FactoryScene = class extends import_phaser.default.Scene {
    sim;
    bayVisuals = [];
    nightOverlay;
    railConvoySprite;
    onResizeBound;
    readyCallback;
    constructor() {
      super("FactoryScene");
    }
    bindSimulation(sim, onReady) {
      this.sim = sim;
      this.readyCallback = onReady;
    }
    preload() {
      this.load.image("factory_floor", "assets/backgrounds/factory_floor.png");
      this.load.image("unit_car", "assets/sprites/unit_car.png");
      this.load.image("unit_truck", "assets/sprites/unit_truck.png");
      this.load.image("unit_bomber", "assets/sprites/unit_bomber.png");
      this.load.image("unit_liberty_ship", "assets/sprites/unit_liberty_ship.png");
      this.load.image("gantry_crane", "assets/sprites/gantry_crane.png");
      this.load.image("worker_welder", "assets/sprites/worker_welder.png");
    }
    create() {
      this.bayVisuals = [];
      if (!this.textures.exists("warm_spotlight")) {
        const tex = this.textures.createCanvas("warm_spotlight", 256, 256);
        if (tex) {
          const ctx = tex.getContext();
          const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
          grad.addColorStop(0, "rgba(255, 224, 130, 0.85)");
          grad.addColorStop(0.45, "rgba(233, 180, 76, 0.42)");
          grad.addColorStop(1, "rgba(233, 180, 76, 0.0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 256, 256);
          tex.refresh();
        }
      }
      this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, "factory_floor").setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT).setDepth(0);
      this.railConvoySprite = this.add.image(-120, WORLD_HEIGHT / 2, "unit_truck").setScale(0.38).setDepth(14).setAlpha(0.95);
      for (const cfg of BAY_CONFIGS) {
        const bayContainer = this.add.container(cfg.x, cfg.y).setDepth(5);
        const frameGraphics = this.add.graphics();
        bayContainer.add(frameGraphics);
        const blueprintOverlay = this.add.rectangle(0, 0, cfg.width - 16, cfg.height - 16, 2849976, 0).setStrokeStyle(3, 5682409, 0);
        bayContainer.add(blueprintOverlay);
        const unitSprites = [];
        for (let i = 0; i < 2; i++) {
          const sprite = this.add.image(-180 + i * 320, 8, PRODUCTS[cfg.initialProduct].spriteKey);
          bayContainer.add(sprite);
          unitSprites.push(sprite);
        }
        const crane = this.add.image(0, 8, "gantry_crane").setScale(0.95).setAlpha(0.92);
        bayContainer.add(crane);
        const workerPositions = [
          { x: -240, y: -96, rot: Math.PI * 0.5 },
          { x: -75, y: -96, rot: Math.PI * 0.5 },
          { x: 95, y: -96, rot: Math.PI * 0.5 },
          { x: 245, y: -96, rot: Math.PI * 0.5 },
          { x: -175, y: 102, rot: -Math.PI * 0.5 },
          { x: 15, y: 102, rot: -Math.PI * 0.5 },
          { x: 195, y: 102, rot: -Math.PI * 0.5 }
        ];
        const workers = [];
        const sparks = [];
        for (const wp of workerPositions) {
          const w = this.add.image(wp.x, wp.y, "worker_welder").setScale(0.27).setRotation(wp.rot);
          bayContainer.add(w);
          workers.push(w);
          const sparkY = wp.y < 0 ? wp.y + 30 : wp.y - 30;
          const sp = this.add.circle(wp.x, sparkY, 7, 16768883, 0).setBlendMode(import_phaser.default.BlendModes.ADD);
          bayContainer.add(sp);
          sparks.push(sp);
        }
        const labelBg = this.add.rectangle(-cfg.width / 2 + 165, -cfg.height / 2 + 24, 310, 34, 1055539, 0.9).setStrokeStyle(2, 15316044, 0.9);
        bayContainer.add(labelBg);
        const headerText = this.add.text(-cfg.width / 2 + 22, -cfg.height / 2 + 12, `BAY ${cfg.id + 1} \u2022 ${cfg.shortName}`, {
          fontFamily: "IndustrialDisplay, sans-serif",
          fontSize: "19px",
          color: "#F7CD72"
        });
        bayContainer.add(headerText);
        const statusBg = this.add.rectangle(cfg.width / 2 - 125, -cfg.height / 2 + 24, 224, 34, 1055539, 0.9).setStrokeStyle(2, 5682409, 0.85);
        bayContainer.add(statusBg);
        const statusText = this.add.text(cfg.width / 2 - 125, -cfg.height / 2 + 24, "CARS \u2022 100%", {
          fontFamily: "MechanicalMono, monospace",
          fontSize: "15px",
          fontStyle: "bold",
          color: "#F5EFE6"
        }).setOrigin(0.5);
        bayContainer.add(statusText);
        const progressBg = this.add.rectangle(0, cfg.height / 2 - 16, cfg.width - 40, 14, 791592, 0.92).setStrokeStyle(1.5, 4347260, 1);
        bayContainer.add(progressBg);
        const progressFill = this.add.rectangle(-(cfg.width - 44) / 2, cfg.height / 2 - 16, 0, 10, 15316044, 1).setOrigin(0, 0.5);
        bayContainer.add(progressFill);
        const hitZone = this.add.zone(0, 0, cfg.width, cfg.height).setInteractive({ useHandCursor: true });
        hitZone.on("pointerdown", () => {
          if (this.sim && this.sim.state.screen === "playing") {
            this.sim.selectBay(cfg.id);
          }
        });
        bayContainer.add(hitZone);
        const spotlight = this.add.image(cfg.x, cfg.y, "warm_spotlight").setDisplaySize(540, 420).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(24).setAlpha(0);
        this.bayVisuals.push({
          id: cfg.id,
          container: bayContainer,
          frameGraphics,
          blueprintOverlay,
          unitSprites,
          crane,
          workers,
          sparks,
          headerText,
          statusText,
          progressBg,
          progressFill,
          spotlight,
          cranePhase: cfg.id * 1.4
        });
      }
      this.nightOverlay = this.add.rectangle(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH + 400, WORLD_HEIGHT + 400, 462884, 0).setDepth(20);
      if (this.sim) {
        this.sim.on("unit-completed", ({ bayId, product }) => {
          const cfg = BAY_CONFIGS[bayId];
          if (!cfg) return;
          const label = product === "ship" ? "LIBERTY SHIP LAUNCHED!" : product === "bomber" ? "HEAVY BOMBER ROLLED OUT!" : product === "truck" ? "+1 SUPPLY TRUCK" : product === "depot" ? "+16 STEEL +10 ALUM +11 RUB" : "+MORALE (COUPE)";
          const color = product === "ship" || product === "bomber" ? "#F7CD72" : "#56B4E9";
          this.spawnFloatingBanner(cfg.x, cfg.y - 40, label, color);
        });
        this.sim.on("scrap-drive", ({ steel, aluminum, rubber }) => {
          const depot = BAY_CONFIGS[3];
          this.spawnFloatingBanner(
            depot.x,
            depot.y - 55,
            `SCRAP DRIVE: +${steel} ST  +${aluminum} AL  +${rubber} RB`,
            "#F7CD72"
          );
        });
        this.sim.on("convoy-resolved", ({ convoy, success }) => {
          this.spawnFloatingBanner(
            WORLD_WIDTH / 2,
            WORLD_HEIGHT / 2 - 40,
            success ? `${convoy.title} DELIVERED!` : `${convoy.title} DELAYED!`,
            success ? "#46B978" : "#FF7882"
          );
        });
      }
      this.updateCameraLayout();
      this.onResizeBound = () => this.updateCameraLayout();
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
      });
      if (this.readyCallback) {
        this.readyCallback();
      }
    }
    updateCameraLayout() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const hudReserveY = vh < 520 ? 115 : 155;
      const availH = Math.max(220, vh - hudReserveY);
      const zoom = Math.min(vw / (WORLD_WIDTH + 60), availH / (WORLD_HEIGHT + 40));
      cam.setZoom(zoom);
      cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2 - 8);
      cam.setBackgroundColor("#101B33");
    }
    spawnFloatingBanner(x, y, message, color) {
      if (!this.scene.isActive()) return;
      const txt = this.add.text(x, y, message, {
        fontFamily: "IndustrialDisplay, sans-serif",
        fontSize: "26px",
        color,
        stroke: "#0C1324",
        strokeThickness: 6
      }).setOrigin(0.5).setDepth(30);
      this.tweens.add({
        targets: txt,
        y: y - 75,
        alpha: 0,
        duration: 1500,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    getUnitScale(product) {
      switch (product) {
        case "ship":
          return 0.92;
        case "bomber":
          return 0.68;
        case "truck":
          return 0.65;
        case "car":
          return 0.62;
        case "depot":
          return 0.56;
      }
    }
    update(time, delta) {
      if (!this.sim) return;
      const dt = delta / 1e3;
      this.sim.step(dt);
      const st = this.sim.state;
      if (this.railConvoySprite) {
        const railSpeed = st.paused ? 0 : st.screen === "playing" ? 130 * st.speed : 55;
        this.railConvoySprite.x += railSpeed * dt;
        if (this.railConvoySprite.x > WORLD_WIDTH + 140) {
          this.railConvoySprite.x = -140;
        }
      }
      let nightStrength = 0;
      if (st.timeOfDay > 0.5 && st.timeOfDay < 0.62) {
        nightStrength = (st.timeOfDay - 0.5) / 0.12;
      } else if (st.timeOfDay >= 0.62 && st.timeOfDay < 0.92) {
        nightStrength = 1;
      } else if (st.timeOfDay >= 0.92) {
        nightStrength = 1 - (st.timeOfDay - 0.92) / 0.08;
      }
      this.nightOverlay.setAlpha(nightStrength * 0.56);
      const tSec = time / 1e3;
      for (let i = 0; i < this.bayVisuals.length; i++) {
        const vis = this.bayVisuals[i];
        const bay = st.bays[i];
        const cfg = BAY_CONFIGS[i];
        if (!bay || !cfg) continue;
        const isSelected = st.selectedBayId === bay.id;
        const isRetooling = bay.retoolingTo !== null;
        vis.frameGraphics.clear();
        if (isSelected) {
          vis.frameGraphics.lineStyle(5, 16239986, 0.95);
          vis.frameGraphics.strokeRoundedRect(-cfg.width / 2, -cfg.height / 2, cfg.width, cfg.height, 8);
        } else if (bay.stalledReason) {
          const pulse = 0.55 + 0.45 * Math.sin(tSec * 6);
          vis.frameGraphics.lineStyle(4, 14698568, pulse);
          vis.frameGraphics.strokeRoundedRect(-cfg.width / 2, -cfg.height / 2, cfg.width, cfg.height, 8);
        }
        if (isRetooling) {
          const pulse = 0.22 + 0.14 * Math.sin(tSec * 5.5);
          vis.blueprintOverlay.setFillStyle(2321320, pulse);
          vis.blueprintOverlay.setStrokeStyle(3, 8049663, 0.85);
        } else {
          vis.blueprintOverlay.setFillStyle(2321320, 0);
          vis.blueprintOverlay.setStrokeStyle(3, 5682409, 0);
        }
        const activeProduct = bay.retoolingTo ?? bay.product;
        const texKey = PRODUCTS[activeProduct].spriteKey;
        const unitScale = this.getUnitScale(activeProduct);
        const trackSpan = cfg.width - 210;
        for (let u = 0; u < vis.unitSprites.length; u++) {
          const spr = vis.unitSprites[u];
          if (spr.texture.key !== texKey) {
            spr.setTexture(texKey);
          }
          spr.setScale(unitScale);
          const phase = (bay.buildProgress + u * 0.5) % 1;
          spr.x = -trackSpan / 2 + phase * trackSpan;
          spr.setAlpha(isRetooling ? 0.35 : 0.98);
          spr.setVisible(activeProduct !== "ship" || u === 0);
        }
        const craneSpeed = st.paused ? 0 : isRetooling ? 2.1 : 0.85 * bay.efficiency;
        vis.cranePhase += dt * craneSpeed;
        vis.crane.x = Math.sin(vis.cranePhase) * (cfg.width * 0.28);
        const visibleWorkers = Math.min(vis.workers.length, Math.max(1, bay.assignedWorkers));
        for (let w = 0; w < vis.workers.length; w++) {
          const active = w < visibleWorkers;
          vis.workers[w].setVisible(active);
          const spark = vis.sparks[w];
          if (active && !st.paused && !bay.stalledReason) {
            const flash = Math.sin(tSec * 14 + w * 2.3 + i * 1.7);
            spark.setAlpha(flash > 0.72 ? 0.95 : 0);
            spark.setScale(flash > 0.72 ? 0.9 + Math.random() * 0.5 : 0.5);
          } else {
            spark.setAlpha(0);
          }
        }
        const barMaxW = cfg.width - 44;
        if (isRetooling && bay.retoolingTo) {
          vis.statusText.setText(`RETOOL: ${PRODUCTS[bay.retoolingTo].shortLabel.toUpperCase()}`);
          vis.statusText.setColor("#7AD3FF");
          vis.progressFill.setFillStyle(5682409, 1);
          vis.progressFill.width = Math.max(4, barMaxW * Math.min(1, bay.retoolProgress));
        } else if (bay.stalledReason) {
          vis.statusText.setText(bay.stalledReason.toUpperCase());
          vis.statusText.setColor("#FF8A93");
          vis.progressFill.setFillStyle(14698568, 1);
          vis.progressFill.width = Math.max(4, barMaxW * Math.min(1, bay.buildProgress));
        } else {
          const effPct = Math.round(bay.efficiency * 100);
          vis.statusText.setText(`${PRODUCTS[bay.product].shortLabel.toUpperCase()} \u2022 ${effPct}%`);
          vis.statusText.setColor("#F5EFE6");
          vis.progressFill.setFillStyle(15316044, 1);
          vis.progressFill.width = Math.max(4, barMaxW * Math.min(1, bay.buildProgress));
        }
        if (st.nightShiftsActive && nightStrength > 0.05) {
          const sweepX = Math.sin(tSec * 1.15 + i * 1.6) * (cfg.width * 0.24);
          const sweepY = Math.cos(tSec * 0.8 + i * 1.1) * 35;
          vis.spotlight.setPosition(cfg.x + sweepX, cfg.y + sweepY);
          vis.spotlight.setAlpha(nightStrength * 0.52);
        } else {
          vis.spotlight.setAlpha(0);
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim/simulation.ts
  var ArsenalSimulation = class extends eventemitter3_default {
    state;
    convoys = [];
    triggeredMilestones = /* @__PURE__ */ new Set();
    depotTickAccum = 0;
    constructor() {
      super();
      this.state = this.createInitialState("title");
    }
    createInitialState(screen) {
      this.convoys = buildConvoySchedule();
      this.triggeredMilestones.clear();
      this.depotTickAccum = 0;
      const bays = BAY_CONFIGS.map((cfg) => ({
        id: cfg.id,
        name: cfg.name,
        shortName: cfg.shortName,
        product: cfg.initialProduct,
        retoolingTo: null,
        retoolProgress: 0,
        buildProgress: 0.15 + cfg.id * 0.12,
        unitsBuilt: 0,
        assignedWorkers: PRODUCTS[cfg.initialProduct].workersNeeded,
        workersNeeded: PRODUCTS[cfg.initialProduct].workersNeeded,
        efficiency: 1,
        stalledReason: null
      }));
      const st = {
        screen,
        paused: false,
        speed: 1,
        elapsedSeconds: 0,
        monthFloat: 0,
        currentMonth: 0,
        year: 1939,
        monthIndex: 0,
        timeOfDay: 0.12,
        isNight: false,
        nightShiftsActive: false,
        steel: 190,
        aluminum: 125,
        rubber: 115,
        morale: 86,
        readiness: 55,
        score: 0,
        trainedWorkers: 13,
        maxWorkers: 18,
        fepcUnlocked: false,
        fepcLevel: 0,
        civilianAutoHalted: false,
        rationLevel: "standard",
        scrapDriveCooldown: 0,
        trainWorkerCooldown: 0,
        shipsLaunched: 0,
        bombersBuilt: 0,
        trucksBuilt: 0,
        carsBuilt: 0,
        totalWarUnits: 0,
        inspectionsPassed: 0,
        inspectionsTotal: 0,
        convoysDelivered: 0,
        convoysTotal: this.convoys.length,
        selectedBayId: null,
        bays,
        activeConvoy: this.convoys[0] ?? null,
        activeDispatch: MILESTONES[0],
        dispatchTimer: 8.5,
        pendingInspection: null,
        outcome: "none",
        grade: "B",
        outcomeSummary: ""
      };
      this.triggeredMilestones.add(0);
      this.rebalanceWorkers(st);
      return st;
    }
    startNewCampaign() {
      this.state = this.createInitialState("playing");
      this.emit("milestone", MILESTONES[0]);
      this.emit("state-changed", this.state);
    }
    setPaused(paused) {
      if (this.state.screen !== "playing") return;
      this.state.paused = paused;
      this.emit("state-changed", this.state);
    }
    togglePause() {
      this.setPaused(!this.state.paused);
    }
    setSpeed(speed) {
      this.state.speed = speed;
      if (this.state.paused && this.state.screen === "playing") {
        this.state.paused = false;
      }
      this.emit("state-changed", this.state);
    }
    selectBay(bayId) {
      this.state.selectedBayId = bayId;
      this.emit("state-changed", this.state);
    }
    setRationLevel(level) {
      if (this.state.screen !== "playing") return;
      this.state.rationLevel = level;
      this.emit("state-changed", this.state);
    }
    toggleNightShifts() {
      if (this.state.screen !== "playing") return;
      this.state.nightShiftsActive = !this.state.nightShiftsActive;
      this.emit("state-changed", this.state);
    }
    retoolBay(bayId, target) {
      if (this.state.screen !== "playing") return false;
      const bay = this.state.bays[bayId];
      const cfg = BAY_CONFIGS[bayId];
      if (!bay || !cfg) return false;
      if (!cfg.allowedProducts.includes(target)) return false;
      if (target === "car" && this.state.civilianAutoHalted) return false;
      if (bay.product === target && !bay.retoolingTo) return false;
      if (bay.retoolingTo === target) return false;
      const cost = PRODUCTS[target].retoolCost;
      if (this.state.steel < cost.steel || this.state.aluminum < cost.aluminum || this.state.rubber < cost.rubber) {
        return false;
      }
      this.state.steel -= cost.steel;
      this.state.aluminum -= cost.aluminum;
      this.state.rubber -= cost.rubber;
      bay.retoolingTo = target;
      bay.retoolProgress = 0;
      bay.buildProgress = 0;
      bay.stalledReason = null;
      this.rebalanceWorkers(this.state);
      this.emit("retool-started", { bayId, target });
      this.emit("state-changed", this.state);
      return true;
    }
    triggerScrapDrive() {
      if (this.state.screen !== "playing") return false;
      if (this.state.scrapDriveCooldown > 0) return false;
      const hasDepot = this.state.bays.some((b) => b.product === "depot" && !b.retoolingTo);
      const mult = hasDepot ? 1.35 : 1;
      const steelGain = Math.round(52 * mult);
      const alumGain = Math.round(32 * mult);
      const rubberGain = Math.round(30 * mult);
      this.state.steel += steelGain;
      this.state.aluminum += alumGain;
      this.state.rubber += rubberGain;
      this.state.morale = Math.min(100, this.state.morale + 2.5);
      this.state.scrapDriveCooldown = hasDepot ? 11 : 15;
      this.state.score += 25;
      this.emit("scrap-drive", { steel: steelGain, aluminum: alumGain, rubber: rubberGain });
      this.emit("state-changed", this.state);
      return true;
    }
    trainWelders() {
      if (this.state.screen !== "playing") return false;
      if (this.state.trainWorkerCooldown > 0) return false;
      if (this.state.trainedWorkers >= this.state.maxWorkers) return false;
      const add = Math.min(3, this.state.maxWorkers - this.state.trainedWorkers);
      this.state.trainedWorkers += add;
      this.state.trainWorkerCooldown = 10;
      this.state.morale = Math.min(100, this.state.morale + 3);
      this.state.score += 35;
      this.rebalanceWorkers(this.state);
      this.emit("workers-trained", { added: add, total: this.state.trainedWorkers });
      this.emit("state-changed", this.state);
      return true;
    }
    enactFepc() {
      if (this.state.screen !== "playing") return false;
      if (this.state.fepcLevel >= 2) return false;
      this.state.fepcLevel += 1;
      this.state.fepcUnlocked = true;
      this.state.maxWorkers += 6;
      this.state.trainedWorkers = Math.min(this.state.maxWorkers, this.state.trainedWorkers + 4);
      this.state.morale = Math.min(100, this.state.morale + 5);
      this.state.readiness = Math.min(100, this.state.readiness + 4);
      this.state.score += 120;
      this.rebalanceWorkers(this.state);
      this.emit("fepc-enacted", { level: this.state.fepcLevel });
      this.emit("state-changed", this.state);
      return true;
    }
    resolveInspection(zoneId) {
      const challenge = this.state.pendingInspection;
      if (!challenge) return;
      const chosen = challenge.zones.find((z) => z.id === zoneId);
      const passed = Boolean(chosen?.isFlawed);
      this.state.inspectionsTotal += 1;
      if (passed) {
        this.state.inspectionsPassed += 1;
        this.state.readiness = Math.min(100, this.state.readiness + 5);
        this.state.morale = Math.min(100, this.state.morale + 3);
        this.state.score += 150;
      } else {
        this.state.readiness = Math.max(0, this.state.readiness - 6);
        this.state.morale = Math.max(0, this.state.morale - 3);
      }
      const unitNumber = challenge.unitNumber;
      this.state.pendingInspection = null;
      this.emit("inspection-resolved", { passed, unitNumber });
      this.emit("state-changed", this.state);
    }
    step(rawDtSeconds) {
      const dt = Math.min(Math.max(rawDtSeconds, 0), 0.1);
      const st = this.state;
      if (st.screen === "title") {
        st.timeOfDay = (st.timeOfDay + dt / (DAY_NIGHT_CYCLE_SECONDS * 1.4)) % 1;
        st.isNight = st.timeOfDay >= 0.56;
        for (const bay of st.bays) {
          bay.buildProgress = (bay.buildProgress + dt * 0.14) % 1;
        }
        return;
      }
      if (st.screen !== "playing" || st.paused || st.pendingInspection) {
        return;
      }
      const simDt = dt * st.speed;
      st.elapsedSeconds += simDt;
      st.scrapDriveCooldown = Math.max(0, st.scrapDriveCooldown - simDt);
      st.trainWorkerCooldown = Math.max(0, st.trainWorkerCooldown - simDt);
      if (st.dispatchTimer > 0) {
        st.dispatchTimer = Math.max(0, st.dispatchTimer - dt);
        if (st.dispatchTimer === 0) {
          st.activeDispatch = null;
        }
      }
      st.timeOfDay = (st.timeOfDay + simDt / DAY_NIGHT_CYCLE_SECONDS) % 1;
      st.isNight = st.timeOfDay >= 0.55;
      const prevMonth = st.currentMonth;
      st.monthFloat = Math.min(TOTAL_MONTHS, st.monthFloat + simDt / SECONDS_PER_MONTH);
      st.currentMonth = Math.min(TOTAL_MONTHS - 1, Math.floor(st.monthFloat));
      st.year = 1939 + Math.floor(st.currentMonth / 12);
      st.monthIndex = st.currentMonth % 12;
      if (st.currentMonth > prevMonth) {
        this.onMonthAdvanced(st.currentMonth);
      }
      const rationRates = {
        light: { steel: 3.4, alum: 2, rubber: 1.8, morale: 0.75 },
        standard: { steel: 5.4, alum: 3.3, rubber: 2.9, morale: 0.08 },
        strict: { steel: 8.2, alum: 5.2, rubber: 4.5, morale: -0.95 }
      };
      const r = rationRates[st.rationLevel];
      st.steel += r.steel * simDt;
      st.aluminum += r.alum * simDt;
      st.rubber += r.rubber * simDt;
      let moraleDelta = r.morale;
      if (st.nightShiftsActive && st.isNight) {
        moraleDelta -= st.fepcLevel > 0 ? 0.32 : 0.62;
      }
      st.morale = Math.max(0, Math.min(100, st.morale + moraleDelta * simDt));
      this.rebalanceWorkers(st);
      const nightSpeedFactor = st.isNight ? st.nightShiftsActive ? 1.42 : 0.48 : 1;
      const fepcBonus = 1 + st.fepcLevel * 0.14;
      const moraleFactor = st.morale < 30 ? 0.72 : st.morale > 75 ? 1.08 : 1;
      for (const bay of st.bays) {
        const staffRatio = bay.workersNeeded > 0 ? bay.assignedWorkers / bay.workersNeeded : 1;
        const eff = Math.max(0.25, staffRatio) * nightSpeedFactor * fepcBonus * moraleFactor;
        bay.efficiency = eff;
        if (bay.retoolingTo) {
          const targetSpec = PRODUCTS[bay.retoolingTo];
          bay.retoolProgress += simDt * eff / targetSpec.retoolSeconds;
          if (bay.retoolProgress >= 1) {
            bay.product = bay.retoolingTo;
            bay.retoolingTo = null;
            bay.retoolProgress = 0;
            bay.buildProgress = 0;
            bay.stalledReason = null;
            this.rebalanceWorkers(st);
            this.emit("retool-finished", { bayId: bay.id, product: bay.product });
          }
          continue;
        }
        const spec = PRODUCTS[bay.product];
        if (bay.product === "depot") {
          bay.stalledReason = staffRatio < 0.75 ? "Low Staff" : null;
          bay.buildProgress += simDt * eff / spec.buildSeconds;
          this.depotTickAccum += simDt * eff;
          if (bay.buildProgress >= 1) {
            bay.buildProgress -= 1;
            bay.unitsBuilt += 1;
            st.steel += 16;
            st.aluminum += 10;
            st.rubber += 11;
            st.score += spec.scoreValue;
            this.emit("unit-completed", {
              bayId: bay.id,
              product: "depot",
              totalWarUnits: st.totalWarUnits
            });
          }
          continue;
        }
        if (bay.buildProgress >= 0.92) {
          const cost = spec.unitCost;
          if (st.steel < cost.steel || st.aluminum < cost.aluminum || st.rubber < cost.rubber) {
            bay.buildProgress = 0.92;
            if (st.steel < cost.steel) bay.stalledReason = "Need Steel";
            else if (st.aluminum < cost.aluminum) bay.stalledReason = "Need Alum";
            else bay.stalledReason = "Need Rubber";
            continue;
          }
        }
        bay.stalledReason = staffRatio < 0.7 ? "Labor Shortage" : null;
        bay.buildProgress += simDt * eff / spec.buildSeconds;
        if (bay.buildProgress >= 1) {
          const cost = spec.unitCost;
          st.steel = Math.max(0, st.steel - cost.steel);
          st.aluminum = Math.max(0, st.aluminum - cost.aluminum);
          st.rubber = Math.max(0, st.rubber - cost.rubber);
          bay.buildProgress = 0;
          bay.unitsBuilt += 1;
          st.score += spec.scoreValue;
          if (bay.product === "car") {
            st.carsBuilt += 1;
            st.morale = Math.min(100, st.morale + 2.2);
          } else if (bay.product === "truck") {
            st.trucksBuilt += 1;
            st.totalWarUnits += 1;
            this.creditConvoy("truck");
          } else if (bay.product === "bomber") {
            st.bombersBuilt += 1;
            st.totalWarUnits += 1;
            this.creditConvoy("bomber");
          } else if (bay.product === "ship") {
            st.shipsLaunched += 1;
            st.totalWarUnits += 1;
            this.creditConvoy("ship");
          }
          this.emit("unit-completed", {
            bayId: bay.id,
            product: bay.product,
            totalWarUnits: st.totalWarUnits
          });
          if (spec.warUnit && st.totalWarUnits > 0 && st.totalWarUnits % 10 === 0) {
            this.triggerInspection(bay.id, spec.label, st.totalWarUnits);
          }
        }
      }
      if (st.morale <= 0) {
        this.finishCampaign("defeat", "Home-front morale collapsed under excessive rationing and fatigue.");
        return;
      }
      if (st.readiness <= 0) {
        this.finishCampaign("defeat", "Allied convoy lines collapsed due to severe production delays.");
        return;
      }
      if (st.monthFloat >= TOTAL_MONTHS) {
        this.resolveCurrentConvoyIfDue(TOTAL_MONTHS);
        const won = st.readiness >= 50 && st.convoysDelivered >= 3;
        const summary = won ? "American factories outproduced the Axis! Liberty ships, bombers, and supply convoys turned the tide." : "1943 ended with key Lend-Lease convoys delayed. Retool earlier and expand FEPC labor to hit peak output.";
        this.finishCampaign(won ? "victory" : "defeat", summary);
        return;
      }
      this.emit("state-changed", st);
    }
    onMonthAdvanced(month) {
      const st = this.state;
      for (const ms of MILESTONES) {
        if (ms.month <= month && !this.triggeredMilestones.has(ms.month)) {
          this.triggeredMilestones.add(ms.month);
          st.activeDispatch = ms;
          st.dispatchTimer = 9.5;
          if (ms.unlocksFepc) {
            st.fepcUnlocked = true;
          }
          if (ms.haltsCivilianCars) {
            st.civilianAutoHalted = true;
            for (const bay of st.bays) {
              if (bay.product === "car" && !bay.retoolingTo) {
                bay.retoolingTo = "truck";
                bay.retoolProgress = 0;
                bay.buildProgress = 0;
              }
            }
          }
          this.emit("milestone", ms);
        }
      }
      this.resolveCurrentConvoyIfDue(month);
    }
    creditConvoy(type) {
      const convoy = this.state.activeConvoy;
      if (!convoy || convoy.completed || convoy.missed) return;
      if (type === "truck" && convoy.deliveredTrucks < convoy.requiredTrucks) {
        convoy.deliveredTrucks += 1;
      } else if (type === "bomber" && convoy.deliveredBombers < convoy.requiredBombers) {
        convoy.deliveredBombers += 1;
      } else if (type === "ship" && convoy.deliveredShips < convoy.requiredShips) {
        convoy.deliveredShips += 1;
      }
      if (convoy.deliveredTrucks >= convoy.requiredTrucks && convoy.deliveredBombers >= convoy.requiredBombers && convoy.deliveredShips >= convoy.requiredShips) {
        this.completeConvoy(convoy, true);
      }
    }
    resolveCurrentConvoyIfDue(month) {
      const convoy = this.state.activeConvoy;
      if (!convoy || convoy.completed || convoy.missed) return;
      if (month > convoy.dueMonth) {
        this.completeConvoy(convoy, false);
      }
    }
    completeConvoy(convoy, success) {
      if (success) {
        convoy.completed = true;
        this.state.convoysDelivered += 1;
        this.state.readiness = Math.min(100, this.state.readiness + 12);
        this.state.morale = Math.min(100, this.state.morale + 5);
        this.state.score += 350;
      } else {
        convoy.missed = true;
        this.state.readiness = Math.max(0, this.state.readiness - 14);
        this.state.morale = Math.max(0, this.state.morale - 6);
      }
      const next = this.convoys.find((c) => !c.completed && !c.missed) ?? null;
      this.state.activeConvoy = next;
      this.emit("convoy-resolved", { convoy, success });
    }
    triggerInspection(bayId, unitLabel, unitNumber) {
      const flawIndex = (unitNumber / 10 + bayId) % 3;
      const zoneNames = [
        ["Bow Bulkhead", "Midship Weld Seam", "Stern Rudder Frame"],
        ["Port Wing Spar", "Center Fuselage Rivets", "Tail Stabilizer Mount"],
        ["Front Axle Weld", "Chassis Frame Rail", "Rear Cargo Hitch"]
      ];
      const setIdx = unitLabel.includes("Ship") ? 0 : unitLabel.includes("Bomber") ? 1 : 2;
      const labels = zoneNames[setIdx];
      const challenge = {
        unitNumber,
        unitLabel,
        bayId,
        zones: labels.map((label, idx) => ({
          id: idx,
          label,
          reading: idx === flawIndex ? "FRACTURE DETECTED" : "SEAM INTEGRITY OK",
          isFlawed: idx === flawIndex
        }))
      };
      this.state.pendingInspection = challenge;
      this.emit("inspection-triggered", challenge);
    }
    rebalanceWorkers(st) {
      let remaining = st.trainedWorkers;
      const sorted = [...st.bays].sort((a, b) => {
        const aWar = PRODUCTS[a.retoolingTo ?? a.product].warUnit ? 1 : 0;
        const bWar = PRODUCTS[b.retoolingTo ?? b.product].warUnit ? 1 : 0;
        return bWar - aWar;
      });
      for (const bay of sorted) {
        const targetProd = bay.retoolingTo ?? bay.product;
        const needed = PRODUCTS[targetProd].workersNeeded;
        bay.workersNeeded = needed;
        const assign = Math.min(needed, remaining);
        bay.assignedWorkers = assign;
        remaining -= assign;
      }
    }
    finishCampaign(outcome, summary) {
      const st = this.state;
      st.screen = "gameover";
      st.outcome = outcome;
      st.outcomeSummary = summary;
      const totalScore = st.score + Math.round(st.readiness * 10 + st.morale * 5);
      st.score = totalScore;
      if (outcome === "defeat") {
        st.grade = st.convoysDelivered >= 2 ? "C" : "D";
      } else if (st.convoysDelivered >= 5 && st.readiness >= 85 && st.morale >= 65) {
        st.grade = "S";
      } else if (st.convoysDelivered >= 4 && st.readiness >= 70) {
        st.grade = "A";
      } else {
        st.grade = "B";
      }
      this.emit("gameover", st);
      this.emit("state-changed", st);
    }
  };

  // src/ui/hud.ts
  var HudController = class {
    sim;
    audio;
    // DOM references
    hudRoot = document.getElementById("hud-root");
    titleModal = document.getElementById("title-modal");
    btnStart = document.getElementById("btn-start-game");
    titleBestRecord = document.getElementById("title-best-record");
    dateDisplay = document.getElementById("date-display");
    shiftIndicator = document.getElementById("shift-indicator");
    btnPause = document.getElementById("btn-pause");
    btnSpeed1x = document.getElementById("btn-speed-1x");
    btnSpeed2x = document.getElementById("btn-speed-2x");
    btnMute = document.getElementById("btn-mute");
    flipShips = document.getElementById("flip-ships");
    flipBombers = document.getElementById("flip-bombers");
    flipTrucks = document.getElementById("flip-trucks");
    flipReadiness = document.getElementById("flip-readiness");
    resSteel = document.getElementById("res-steel");
    resAluminum = document.getElementById("res-aluminum");
    resRubber = document.getElementById("res-rubber");
    resWorkers = document.getElementById("res-workers");
    resMorale = document.getElementById("res-morale");
    convoyName = document.getElementById("convoy-name");
    convoyQuotaText = document.getElementById("convoy-quota-text");
    convoyTimer = document.getElementById("convoy-timer");
    dispatchBanner = document.getElementById("dispatch-banner");
    dispatchTitle = document.getElementById("dispatch-title");
    dispatchBody = document.getElementById("dispatch-body");
    bayDrawer = document.getElementById("bay-drawer");
    drawerBayName = document.getElementById("drawer-bay-name");
    drawerLineName = document.getElementById("drawer-line-name");
    drawerStaff = document.getElementById("drawer-staff");
    drawerEff = document.getElementById("drawer-eff");
    drawerProgressFill = document.getElementById("drawer-progress-fill");
    drawerProgressLabel = document.getElementById("drawer-progress-label");
    drawerUnitsBuilt = document.getElementById("drawer-units-built");
    drawerRetoolList = document.getElementById("drawer-retool-list");
    btnCloseDrawer = document.getElementById("btn-close-drawer");
    btnScrapDrive = document.getElementById("btn-scrap-drive");
    btnTrainWelders = document.getElementById("btn-train-welders");
    btnFepc = document.getElementById("btn-fepc");
    btnRationLight = document.getElementById("btn-ration-light");
    btnRationStd = document.getElementById("btn-ration-std");
    btnRationStrict = document.getElementById("btn-ration-strict");
    btnNightShift = document.getElementById("btn-night-shift");
    inspectionModal = document.getElementById("inspection-modal");
    inspectHeading = document.getElementById("inspect-heading");
    inspectZones = document.getElementById("inspect-zones");
    gameoverModal = document.getElementById("gameover-modal");
    gameoverTitle = document.getElementById("gameover-title");
    gameoverGrade = document.getElementById("gameover-grade");
    gameoverSummary = document.getElementById("gameover-summary");
    goConvoys = document.getElementById("go-convoys");
    goShips = document.getElementById("go-ships");
    goBombers = document.getElementById("go-bombers");
    goTrucks = document.getElementById("go-trucks");
    goReadiness = document.getElementById("go-readiness");
    goMorale = document.getElementById("go-morale");
    btnPlayAgain = document.getElementById("btn-play-again");
    lastRenderedDrawerBay = null;
    lastRenderedDrawerProduct = "";
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindEvents();
    }
    enableStartButton(record) {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "START MOBILIZATION";
      if (record.bestScore > 0) {
        this.titleBestRecord.classList.remove("hidden");
        this.titleBestRecord.textContent = `BEST AUDIT: GRADE ${record.bestGrade} \u2022 ${record.bestScore} PTS \u2022 ${record.campaignsWon} WINS`;
      }
    }
    bindEvents() {
      const startHandler = () => {
        if (this.btnStart.disabled) return;
        this.audio.unlockAndStartBgm();
        this.audio.playConvoyBell(true);
        this.sim.startNewCampaign();
      };
      this.btnStart.addEventListener("click", startHandler);
      this.btnPlayAgain.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playConvoyBell(true);
        this.sim.startNewCampaign();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playUiClick();
        this.sim.togglePause();
      });
      this.btnSpeed1x.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playUiClick();
        this.sim.setSpeed(1);
      });
      this.btnSpeed2x.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playUiClick();
        this.sim.setSpeed(2);
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      this.btnCloseDrawer.addEventListener("click", () => {
        this.audio.playUiClick();
        this.sim.selectBay(null);
      });
      this.btnScrapDrive.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        if (this.sim.triggerScrapDrive()) {
          this.audio.playScrapDrive();
        }
      });
      this.btnTrainWelders.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        if (this.sim.trainWelders()) {
          this.audio.playRivet();
        }
      });
      this.btnFepc.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        if (this.sim.enactFepc()) {
          this.audio.playScrapDrive();
        }
      });
      this.btnRationLight.addEventListener("click", () => {
        this.audio.playUiClick();
        this.sim.setRationLevel("light");
      });
      this.btnRationStd.addEventListener("click", () => {
        this.audio.playUiClick();
        this.sim.setRationLevel("standard");
      });
      this.btnRationStrict.addEventListener("click", () => {
        this.audio.playUiClick();
        this.sim.setRationLevel("strict");
      });
      this.btnNightShift.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playUiClick();
        this.sim.toggleNightShifts();
      });
      this.sim.on("state-changed", (st) => this.render(st));
      this.sim.on("retool-started", () => this.audio.playRetoolClank());
      this.sim.on("retool-finished", () => this.audio.playRivet());
      this.sim.on("unit-completed", ({ product }) => {
        if (product === "ship") this.audio.playShipHorn();
        else if (product === "bomber" || product === "truck") this.audio.playRivet();
      });
      this.sim.on("convoy-resolved", ({ success }) => this.audio.playConvoyBell(success));
      this.sim.on("inspection-triggered", (challenge) => {
        this.audio.playConvoyBell(false);
        this.showInspectionModal(challenge);
      });
      this.sim.on("inspection-resolved", ({ passed }) => {
        this.audio.playInspectionStamp(passed);
        this.inspectionModal.classList.add("hidden");
      });
      this.sim.on("gameover", (st) => this.showGameOverModal(st));
    }
    renderFlipCounter(container, value, digits, accentClass = "") {
      const str = String(Math.max(0, Math.round(value))).padStart(digits, "0");
      if (container.dataset.val === str) return;
      container.dataset.val = str;
      container.innerHTML = str.split("").map((ch) => `<span class="flip-card ${accentClass}">${ch}</span>`).join("");
    }
    render(st) {
      const isPlaying = st.screen === "playing";
      this.titleModal.classList.toggle("hidden", st.screen !== "title");
      this.hudRoot.classList.toggle("hidden", !isPlaying);
      if (st.screen !== "gameover") {
        this.gameoverModal.classList.add("hidden");
      }
      if (!isPlaying) return;
      this.dateDisplay.textContent = `${MONTHS[st.monthIndex]} ${st.year}`;
      if (st.isNight) {
        this.shiftIndicator.textContent = st.nightShiftsActive ? "\u2605 24H SPOTLIGHTS" : "NIGHT (SLOW)";
        this.shiftIndicator.style.color = st.nightShiftsActive ? "#F7CD72" : "#7E92AD";
      } else {
        this.shiftIndicator.textContent = "DAY SHIFT";
        this.shiftIndicator.style.color = "#56B4E9";
      }
      this.btnPause.textContent = st.paused ? "\u25B6" : "\u275A\u275A";
      this.btnPause.classList.toggle("active", st.paused);
      this.btnSpeed1x.classList.toggle("active", !st.paused && st.speed === 1);
      this.btnSpeed2x.classList.toggle("active", !st.paused && st.speed === 2);
      this.btnMute.textContent = this.audio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
      this.renderFlipCounter(this.flipShips, st.shipsLaunched, 2, "accent-gold");
      this.renderFlipCounter(this.flipBombers, st.bombersBuilt, 2);
      this.renderFlipCounter(this.flipTrucks, st.trucksBuilt, 2);
      this.renderFlipCounter(
        this.flipReadiness,
        st.readiness,
        2,
        st.readiness < 40 ? "accent-crimson" : "accent-gold"
      );
      this.resSteel.textContent = String(Math.floor(st.steel));
      this.resSteel.className = `res-val ${st.steel < 30 ? "low" : ""}`;
      this.resAluminum.textContent = String(Math.floor(st.aluminum));
      this.resAluminum.className = `res-val ${st.aluminum < 20 ? "low" : ""}`;
      this.resRubber.textContent = String(Math.floor(st.rubber));
      this.resRubber.className = `res-val ${st.rubber < 15 ? "low" : ""}`;
      this.resWorkers.textContent = `${st.trainedWorkers}/${st.maxWorkers}`;
      this.resMorale.textContent = `${Math.round(st.morale)}%`;
      this.resMorale.className = `res-val ${st.morale < 35 ? "low" : st.morale >= 65 ? "good" : "gold"}`;
      if (st.activeConvoy) {
        const c = st.activeConvoy;
        this.convoyName.textContent = c.title;
        const parts = [];
        if (c.requiredTrucks > 0) parts.push(`Trucks ${c.deliveredTrucks}/${c.requiredTrucks}`);
        if (c.requiredBombers > 0) parts.push(`Bombers ${c.deliveredBombers}/${c.requiredBombers}`);
        if (c.requiredShips > 0) parts.push(`Ships ${c.deliveredShips}/${c.requiredShips}`);
        this.convoyQuotaText.textContent = parts.join(" \u2022 ");
        const monthsLeft = Math.max(0, c.dueMonth - st.currentMonth + 1);
        this.convoyTimer.textContent = `DUE: ${monthsLeft} MO`;
      } else {
        this.convoyName.textContent = "ALL CONVOYS MET";
        this.convoyQuotaText.textContent = "Peak Lend-Lease Surplus!";
        this.convoyTimer.textContent = "ON SCHEDULE";
      }
      if (st.activeDispatch && st.dispatchTimer > 0) {
        this.dispatchBanner.classList.remove("hidden");
        this.dispatchTitle.textContent = st.activeDispatch.title;
        this.dispatchBody.textContent = st.activeDispatch.body;
      } else {
        this.dispatchBanner.classList.add("hidden");
      }
      if (st.scrapDriveCooldown > 0) {
        this.btnScrapDrive.disabled = true;
        this.btnScrapDrive.textContent = `\u2699 Scrap Drive (${Math.ceil(st.scrapDriveCooldown)}s)`;
      } else {
        this.btnScrapDrive.disabled = false;
        this.btnScrapDrive.textContent = "\u2699 Iron & Tire Drive";
      }
      if (st.trainedWorkers >= st.maxWorkers) {
        this.btnTrainWelders.disabled = true;
        this.btnTrainWelders.textContent = "\u2605 Crew Full (Expand FEPC)";
      } else if (st.trainWorkerCooldown > 0) {
        this.btnTrainWelders.disabled = true;
        this.btnTrainWelders.textContent = `\u2605 Training (${Math.ceil(st.trainWorkerCooldown)}s)`;
      } else {
        this.btnTrainWelders.disabled = false;
        this.btnTrainWelders.textContent = "\u2605 Train Welders (+3)";
      }
      if (st.fepcLevel >= 2) {
        this.btnFepc.disabled = true;
        this.btnFepc.textContent = "\u2605 FEPC Maxed";
        this.btnFepc.classList.add("active");
      } else {
        this.btnFepc.disabled = false;
        this.btnFepc.classList.remove("active");
        this.btnFepc.textContent = st.fepcLevel === 0 ? "\u2605 Enact FEPC (+6 Cap)" : "\u2605 Expand FEPC II (+6 Cap)";
      }
      this.btnRationLight.classList.toggle("active", st.rationLevel === "light");
      this.btnRationStd.classList.toggle("active", st.rationLevel === "standard");
      this.btnRationStrict.classList.toggle("active", st.rationLevel === "strict");
      this.btnNightShift.classList.toggle("active", st.nightShiftsActive);
      this.btnNightShift.textContent = st.nightShiftsActive ? "\u2600 24H Shifts: ON" : "\u2600 24H Shifts: OFF";
      this.renderBayDrawer(st);
    }
    renderBayDrawer(st) {
      if (st.selectedBayId === null) {
        this.bayDrawer.classList.add("hidden");
        this.lastRenderedDrawerBay = null;
        return;
      }
      const bay = st.bays[st.selectedBayId];
      const cfg = BAY_CONFIGS[st.selectedBayId];
      if (!bay || !cfg) return;
      this.bayDrawer.classList.remove("hidden");
      this.drawerBayName.textContent = bay.name;
      this.drawerLineName.textContent = bay.retoolingTo ? `Retooling \u2192 ${PRODUCTS[bay.retoolingTo].label}` : PRODUCTS[bay.product].label;
      this.drawerStaff.textContent = `${bay.assignedWorkers} / ${bay.workersNeeded} Welders`;
      this.drawerEff.textContent = bay.stalledReason ? bay.stalledReason : `${Math.round(bay.efficiency * 100)}%`;
      const pct = Math.round((bay.retoolingTo ? bay.retoolProgress : bay.buildProgress) * 100);
      this.drawerProgressFill.style.width = `${pct}%`;
      this.drawerProgressFill.classList.toggle("retool", bay.retoolingTo !== null);
      this.drawerProgressLabel.textContent = bay.retoolingTo ? "Retooling Blueprint" : "Assembly Line";
      this.drawerUnitsBuilt.textContent = `${bay.unitsBuilt} Built`;
      const stateSignature = `${bay.id}:${bay.product}:${bay.retoolingTo ?? ""}:${st.civilianAutoHalted}`;
      if (this.lastRenderedDrawerBay !== bay.id || this.lastRenderedDrawerProduct !== stateSignature) {
        this.lastRenderedDrawerBay = bay.id;
        this.lastRenderedDrawerProduct = stateSignature;
        this.drawerRetoolList.innerHTML = "";
        for (const prodId of cfg.allowedProducts) {
          const spec = PRODUCTS[prodId];
          const btn = document.createElement("button");
          btn.className = "wpb-btn retool-option";
          btn.dataset.prod = prodId;
          const isCurrent = bay.product === prodId && !bay.retoolingTo;
          const isTarget = bay.retoolingTo === prodId;
          const halted = prodId === "car" && st.civilianAutoHalted;
          if (isCurrent) btn.classList.add("active");
          btn.disabled = isCurrent || isTarget || halted;
          const costParts = [];
          if (spec.retoolCost.steel > 0) costParts.push(`${spec.retoolCost.steel} ST`);
          if (spec.retoolCost.aluminum > 0) costParts.push(`${spec.retoolCost.aluminum} AL`);
          if (spec.retoolCost.rubber > 0) costParts.push(`${spec.retoolCost.rubber} RB`);
          const costStr = isCurrent ? "ACTIVE" : isTarget ? "RETOOLING\u2026" : halted ? "HALTED" : costParts.join(" ");
          btn.innerHTML = `
          <span class="opt-head"><span>${spec.label}</span><span>${costStr}</span></span>
          <span class="opt-sub">${spec.description}</span>
        `;
          btn.addEventListener("click", () => {
            this.audio.unlockAndStartBgm();
            this.sim.retoolBay(bay.id, prodId);
          });
          this.drawerRetoolList.appendChild(btn);
        }
      }
      const buttons = this.drawerRetoolList.querySelectorAll("button");
      buttons.forEach((b) => {
        const prodId = b.dataset.prod;
        if (!prodId) return;
        const spec = PRODUCTS[prodId];
        const isCurrent = bay.product === prodId && !bay.retoolingTo;
        const isTarget = bay.retoolingTo === prodId;
        const halted = prodId === "car" && st.civilianAutoHalted;
        const affordable = st.steel >= spec.retoolCost.steel && st.aluminum >= spec.retoolCost.aluminum && st.rubber >= spec.retoolCost.rubber;
        b.disabled = isCurrent || isTarget || halted || !affordable;
      });
    }
    showInspectionModal(challenge) {
      this.inspectHeading.textContent = `${challenge.unitLabel} #${challenge.unitNumber} Check`;
      this.inspectZones.innerHTML = "";
      for (const zone of challenge.zones) {
        const btn = document.createElement("button");
        btn.className = `inspect-zone-btn ${zone.isFlawed ? "flaw-cue" : ""}`;
        btn.innerHTML = `
        <span>${zone.label}</span>
        <span class="zone-reading">${zone.reading}</span>
      `;
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.sim.resolveInspection(zone.id);
        });
        this.inspectZones.appendChild(btn);
      }
      this.inspectionModal.classList.remove("hidden");
    }
    showGameOverModal(st) {
      this.gameoverModal.classList.remove("hidden");
      this.gameoverTitle.textContent = st.outcome === "victory" ? "Victory in Production!" : "Production Shortfall";
      this.gameoverGrade.textContent = st.grade;
      this.gameoverSummary.textContent = st.outcomeSummary;
      this.goConvoys.textContent = `${st.convoysDelivered} / ${st.convoysTotal}`;
      this.goShips.textContent = String(st.shipsLaunched);
      this.goBombers.textContent = String(st.bombersBuilt);
      this.goTrucks.textContent = String(st.trucksBuilt);
      this.goReadiness.textContent = `${Math.round(st.readiness)}%`;
      this.goMorale.textContent = `${Math.round(st.morale)}%`;
    }
  };

  // src/main.ts
  var RECORD_KEY = "arsenal_democracy_record_v1";
  var DEFAULT_RECORD = {
    bestScore: 0,
    bestGrade: "D",
    campaignsWon: 0
  };
  var GRADE_RANK = { S: 5, A: 4, B: 3, C: 2, D: 1 };
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const audio = new IndustrialAudio();
    void audio.preload();
    const sim = new ArsenalSimulation();
    const hud = new HudController(sim, audio);
    const scene = new FactoryScene();
    const rawRecord = await loadState(RECORD_KEY, DEFAULT_RECORD);
    const record = {
      bestScore: Number.isFinite(rawRecord?.bestScore) ? rawRecord.bestScore : 0,
      bestGrade: typeof rawRecord?.bestGrade === "string" ? rawRecord.bestGrade : "D",
      campaignsWon: Number.isFinite(rawRecord?.campaignsWon) ? rawRecord.campaignsWon : 0
    };
    sim.on("gameover", (st) => {
      const updated = {
        bestScore: Math.max(record.bestScore, st.score),
        bestGrade: (GRADE_RANK[st.grade] ?? 0) > (GRADE_RANK[record.bestGrade] ?? 0) ? st.grade : record.bestGrade,
        campaignsWon: record.campaignsWon + (st.outcome === "victory" ? 1 : 0)
      };
      record.bestScore = updated.bestScore;
      record.bestGrade = updated.bestGrade;
      record.campaignsWon = updated.campaignsWon;
      void saveState(RECORD_KEY, updated);
    });
    scene.bindSimulation(sim, () => {
      hud.enableStartButton(record);
      hud.render(sim.state);
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#101B33",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [scene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.addEventListener("keydown", (e) => {
      if (sim.state.screen !== "playing") return;
      if (e.code === "Space") {
        e.preventDefault();
        audio.playUiClick();
        sim.togglePause();
      } else if (e.key === "1" || e.key === "2" || e.key === "3" || e.key === "4") {
        audio.playUiClick();
        sim.selectBay(Number(e.key) - 1);
      } else if (e.key === "Escape") {
        sim.selectBay(null);
      } else if (e.key.toLowerCase() === "m") {
        audio.toggleMute();
        hud.render(sim.state);
      }
    });
    window.game = {
      get state() {
        const s = sim.state;
        return {
          screen: s.screen,
          score: s.score,
          lives: Math.max(0, Math.round(s.morale)),
          player: { x: s.selectedBayId ?? 0, y: s.currentMonth },
          year: s.year,
          month: s.monthIndex + 1,
          steel: Math.floor(s.steel),
          aluminum: Math.floor(s.aluminum),
          rubber: Math.floor(s.rubber),
          morale: Math.round(s.morale),
          readiness: Math.round(s.readiness),
          shipsLaunched: s.shipsLaunched,
          bombersBuilt: s.bombersBuilt,
          trucksBuilt: s.trucksBuilt,
          convoysDelivered: s.convoysDelivered,
          nightShiftsActive: s.nightShiftsActive,
          pendingInspection: s.pendingInspection !== null
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        hud.render(sim.state);
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      startGame() {
        sim.startNewCampaign();
        hud.render(sim.state);
      },
      selectBay(bayId) {
        sim.selectBay(bayId);
      },
      retoolBay(bayId, product) {
        return sim.retoolBay(bayId, product);
      },
      triggerScrapDrive() {
        return sim.triggerScrapDrive();
      },
      trainWelders() {
        return sim.trainWelders();
      },
      enactFepc() {
        return sim.enactFepc();
      },
      toggleNightShifts() {
        sim.toggleNightShifts();
      },
      setRationLevel(level) {
        sim.setRationLevel(level);
      },
      resolveInspection(zoneId) {
        sim.resolveInspection(zoneId);
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWZ5SUFhRC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL3NmeC50cyIsICIuLi9zcmMvc2NlbmVzL0ZhY3RvcnlTY2VuZS50cyIsICIuLi9zcmMvY29uZmlnLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3NpbS9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS9odWQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBJbmR1c3RyaWFsQXVkaW8gfSBmcm9tICcuL2F1ZGlvL3NmeCc7XG5pbXBvcnQgeyBGYWN0b3J5U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9GYWN0b3J5U2NlbmUnO1xuaW1wb3J0IHsgQXJzZW5hbFNpbXVsYXRpb24gfSBmcm9tICcuL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB7IFBlcnNpc3RlZFJlY29yZCwgUHJvZHVjdFR5cGUsIFJhdGlvbkxldmVsIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9odWQnO1xuXG5jb25zdCBSRUNPUkRfS0VZID0gJ2Fyc2VuYWxfZGVtb2NyYWN5X3JlY29yZF92MSc7XG5jb25zdCBERUZBVUxUX1JFQ09SRDogUGVyc2lzdGVkUmVjb3JkID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIGJlc3RHcmFkZTogJ0QnLFxuICBjYW1wYWlnbnNXb246IDAsXG59O1xuXG5jb25zdCBHUkFERV9SQU5LOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0geyBTOiA1LCBBOiA0LCBCOiAzLCBDOiAyLCBEOiAxIH07XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3IgYnVuZGxlZCBvZmZsaW5lIE9GTCBmb250cyBiZWZvcmUgcmVuZGVyaW5nIGNhbnZhcyB0ZXh0XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IEluZHVzdHJpYWxBdWRpbygpO1xuICB2b2lkIGF1ZGlvLnByZWxvYWQoKTtcblxuICBjb25zdCBzaW0gPSBuZXcgQXJzZW5hbFNpbXVsYXRpb24oKTtcbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBhdWRpbyk7XG4gIGNvbnN0IHNjZW5lID0gbmV3IEZhY3RvcnlTY2VuZSgpO1xuXG4gIGNvbnN0IHJhd1JlY29yZCA9IGF3YWl0IGxvYWRTdGF0ZTxQZXJzaXN0ZWRSZWNvcmQ+KFJFQ09SRF9LRVksIERFRkFVTFRfUkVDT1JEKTtcbiAgY29uc3QgcmVjb3JkOiBQZXJzaXN0ZWRSZWNvcmQgPSB7XG4gICAgYmVzdFNjb3JlOiBOdW1iZXIuaXNGaW5pdGUocmF3UmVjb3JkPy5iZXN0U2NvcmUpID8gcmF3UmVjb3JkLmJlc3RTY29yZSA6IDAsXG4gICAgYmVzdEdyYWRlOiB0eXBlb2YgcmF3UmVjb3JkPy5iZXN0R3JhZGUgPT09ICdzdHJpbmcnID8gcmF3UmVjb3JkLmJlc3RHcmFkZSA6ICdEJyxcbiAgICBjYW1wYWlnbnNXb246IE51bWJlci5pc0Zpbml0ZShyYXdSZWNvcmQ/LmNhbXBhaWduc1dvbikgPyByYXdSZWNvcmQuY2FtcGFpZ25zV29uIDogMCxcbiAgfTtcblxuICBzaW0ub24oJ2dhbWVvdmVyJywgKHN0KSA9PiB7XG4gICAgY29uc3QgdXBkYXRlZDogUGVyc2lzdGVkUmVjb3JkID0ge1xuICAgICAgYmVzdFNjb3JlOiBNYXRoLm1heChyZWNvcmQuYmVzdFNjb3JlLCBzdC5zY29yZSksXG4gICAgICBiZXN0R3JhZGU6XG4gICAgICAgIChHUkFERV9SQU5LW3N0LmdyYWRlXSA/PyAwKSA+IChHUkFERV9SQU5LW3JlY29yZC5iZXN0R3JhZGVdID8/IDApXG4gICAgICAgICAgPyBzdC5ncmFkZVxuICAgICAgICAgIDogcmVjb3JkLmJlc3RHcmFkZSxcbiAgICAgIGNhbXBhaWduc1dvbjogcmVjb3JkLmNhbXBhaWduc1dvbiArIChzdC5vdXRjb21lID09PSAndmljdG9yeScgPyAxIDogMCksXG4gICAgfTtcbiAgICByZWNvcmQuYmVzdFNjb3JlID0gdXBkYXRlZC5iZXN0U2NvcmU7XG4gICAgcmVjb3JkLmJlc3RHcmFkZSA9IHVwZGF0ZWQuYmVzdEdyYWRlO1xuICAgIHJlY29yZC5jYW1wYWlnbnNXb24gPSB1cGRhdGVkLmNhbXBhaWduc1dvbjtcbiAgICB2b2lkIHNhdmVTdGF0ZShSRUNPUkRfS0VZLCB1cGRhdGVkKTtcbiAgfSk7XG5cbiAgc2NlbmUuYmluZFNpbXVsYXRpb24oc2ltLCAoKSA9PiB7XG4gICAgaHVkLmVuYWJsZVN0YXJ0QnV0dG9uKHJlY29yZCk7XG4gICAgaHVkLnJlbmRlcihzaW0uc3RhdGUpO1xuICB9KTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzEwMUIzMycsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgZm9yIGRlc2t0b3AgcGxheWVyc1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgaWYgKHNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmIChlLmNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIGF1ZGlvLnBsYXlVaUNsaWNrKCk7XG4gICAgICBzaW0udG9nZ2xlUGF1c2UoKTtcbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMScgfHwgZS5rZXkgPT09ICcyJyB8fCBlLmtleSA9PT0gJzMnIHx8IGUua2V5ID09PSAnNCcpIHtcbiAgICAgIGF1ZGlvLnBsYXlVaUNsaWNrKCk7XG4gICAgICBzaW0uc2VsZWN0QmF5KE51bWJlcihlLmtleSkgLSAxKTtcbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgc2ltLnNlbGVjdEJheShudWxsKTtcbiAgICB9IGVsc2UgaWYgKGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdtJykge1xuICAgICAgYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgaHVkLnJlbmRlcihzaW0uc3RhdGUpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBhdXRvbWF0ZWQgcGxheXRlc3RpbmdcbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgY29uc3QgcyA9IHNpbS5zdGF0ZTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogcy5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzLnNjb3JlLFxuICAgICAgICBsaXZlczogTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChzLm1vcmFsZSkpLFxuICAgICAgICBwbGF5ZXI6IHsgeDogcy5zZWxlY3RlZEJheUlkID8/IDAsIHk6IHMuY3VycmVudE1vbnRoIH0sXG4gICAgICAgIHllYXI6IHMueWVhcixcbiAgICAgICAgbW9udGg6IHMubW9udGhJbmRleCArIDEsXG4gICAgICAgIHN0ZWVsOiBNYXRoLmZsb29yKHMuc3RlZWwpLFxuICAgICAgICBhbHVtaW51bTogTWF0aC5mbG9vcihzLmFsdW1pbnVtKSxcbiAgICAgICAgcnViYmVyOiBNYXRoLmZsb29yKHMucnViYmVyKSxcbiAgICAgICAgbW9yYWxlOiBNYXRoLnJvdW5kKHMubW9yYWxlKSxcbiAgICAgICAgcmVhZGluZXNzOiBNYXRoLnJvdW5kKHMucmVhZGluZXNzKSxcbiAgICAgICAgc2hpcHNMYXVuY2hlZDogcy5zaGlwc0xhdW5jaGVkLFxuICAgICAgICBib21iZXJzQnVpbHQ6IHMuYm9tYmVyc0J1aWx0LFxuICAgICAgICB0cnVja3NCdWlsdDogcy50cnVja3NCdWlsdCxcbiAgICAgICAgY29udm95c0RlbGl2ZXJlZDogcy5jb252b3lzRGVsaXZlcmVkLFxuICAgICAgICBuaWdodFNoaWZ0c0FjdGl2ZTogcy5uaWdodFNoaWZ0c0FjdGl2ZSxcbiAgICAgICAgcGVuZGluZ0luc3BlY3Rpb246IHMucGVuZGluZ0luc3BlY3Rpb24gIT09IG51bGwsXG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICAgIGh1ZC5yZW5kZXIoc2ltLnN0YXRlKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgc2ltLnN0YXJ0TmV3Q2FtcGFpZ24oKTtcbiAgICAgIGh1ZC5yZW5kZXIoc2ltLnN0YXRlKTtcbiAgICB9LFxuICAgIHNlbGVjdEJheShiYXlJZDogbnVtYmVyKSB7XG4gICAgICBzaW0uc2VsZWN0QmF5KGJheUlkKTtcbiAgICB9LFxuICAgIHJldG9vbEJheShiYXlJZDogbnVtYmVyLCBwcm9kdWN0OiBQcm9kdWN0VHlwZSkge1xuICAgICAgcmV0dXJuIHNpbS5yZXRvb2xCYXkoYmF5SWQsIHByb2R1Y3QpO1xuICAgIH0sXG4gICAgdHJpZ2dlclNjcmFwRHJpdmUoKSB7XG4gICAgICByZXR1cm4gc2ltLnRyaWdnZXJTY3JhcERyaXZlKCk7XG4gICAgfSxcbiAgICB0cmFpbldlbGRlcnMoKSB7XG4gICAgICByZXR1cm4gc2ltLnRyYWluV2VsZGVycygpO1xuICAgIH0sXG4gICAgZW5hY3RGZXBjKCkge1xuICAgICAgcmV0dXJuIHNpbS5lbmFjdEZlcGMoKTtcbiAgICB9LFxuICAgIHRvZ2dsZU5pZ2h0U2hpZnRzKCkge1xuICAgICAgc2ltLnRvZ2dsZU5pZ2h0U2hpZnRzKCk7XG4gICAgfSxcbiAgICBzZXRSYXRpb25MZXZlbChsZXZlbDogUmF0aW9uTGV2ZWwpIHtcbiAgICAgIHNpbS5zZXRSYXRpb25MZXZlbChsZXZlbCk7XG4gICAgfSxcbiAgICByZXNvbHZlSW5zcGVjdGlvbih6b25lSWQ6IG51bWJlcikge1xuICAgICAgc2ltLnJlc29sdmVJbnNwZWN0aW9uKHpvbmVJZCk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBJbmR1c3RyaWFsQXVkaW8ge1xuICBwdWJsaWMgcmVhZG9ubHkgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGJnbUxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0Uml2ZXRBdCA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM2LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdhcnNlbmFsX2RlbW9jcmFjeV9tdXRlJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzID0gYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoe1xuICAgICAgICBiZ21fYXJzZW5hbDogJ2Fzc2V0cy9hdWRpby9iZ21fYXJzZW5hbC5tcDMnLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmJnbUxvYWRlZCA9IHJlcy5sb2FkZWQuaW5jbHVkZXMoJ2JnbV9hcnNlbmFsJyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aGlzLmJnbUxvYWRlZCA9IGZhbHNlO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgaWYgKHRoaXMuYmdtTG9hZGVkICYmICF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtX2Fyc2VuYWwnLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNiwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0Tm9kZXMoKTogeyBjdHg6IEF1ZGlvQ29udGV4dDsgb3V0OiBHYWluTm9kZSB9IHwgbnVsbCB7XG4gICAgaWYgKHRoaXMubWFuYWdlci5pc011dGVkKCkpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGN0eCA9IHRoaXMubWFuYWdlci5jb250ZXh0O1xuICAgIGNvbnN0IG91dCA9IHRoaXMubWFuYWdlci5zZnhHYWluO1xuICAgIGlmICghY3R4IHx8ICFvdXQgfHwgY3R4LnN0YXRlICE9PSAncnVubmluZycpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB7IGN0eCwgb3V0IH07XG4gIH1cblxuICBwdWJsaWMgcGxheVVpQ2xpY2soKTogdm9pZCB7XG4gICAgY29uc3QgbiA9IHRoaXMuZ2V0Tm9kZXMoKTtcbiAgICBpZiAoIW4pIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBuO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDY0MCwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMjgwLCBub3cgKyAwLjA0NSk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTgsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMDUpO1xuICAgIG9zYy5jb25uZWN0KGdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjA1NSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVJpdmV0KCk6IHZvaWQge1xuICAgIGNvbnN0IG4gPSB0aGlzLmdldE5vZGVzKCk7XG4gICAgaWYgKCFuKSByZXR1cm47XG4gICAgY29uc3Qgbm93TXMgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBpZiAobm93TXMgLSB0aGlzLmxhc3RSaXZldEF0IDwgMjIwKSByZXR1cm47XG4gICAgdGhpcy5sYXN0Uml2ZXRBdCA9IG5vd01zO1xuXG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gbjtcbiAgICBjb25zdCBiYXNlID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBjb25zdCB0ID0gYmFzZSArIGkgKiAwLjA1MjtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3NxdWFyZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDkyMCArIGkgKiA2MCwgdCk7XG4gICAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMjQwLCB0ICsgMC4wMzIpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTEsIHQpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjAzNSk7XG4gICAgICBvc2MuY29ubmVjdChnYWluKS5jb25uZWN0KG91dCk7XG4gICAgICBvc2Muc3RhcnQodCk7XG4gICAgICBvc2Muc3RvcCh0ICsgMC4wNCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlSZXRvb2xDbGFuaygpOiB2b2lkIHtcbiAgICBjb25zdCBuID0gdGhpcy5nZXROb2RlcygpO1xuICAgIGlmICghbikgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IG47XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgLy8gTWV0YWxsaWMgaW5kdXN0cmlhbCBhbnZpbCBjbGFua1xuICAgIGNvbnN0IGZyZXFzID0gWzIxMCwgMzQ1LCA1ODBdO1xuICAgIGZvciAoY29uc3QgZiBvZiBmcmVxcykge1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmLCBub3cpO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKGYgKiAwLjY1LCBub3cgKyAwLjI0KTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjEyLCBub3cpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMjYpO1xuICAgICAgb3NjLmNvbm5lY3QoZ2FpbikuY29ubmVjdChvdXQpO1xuICAgICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgICBvc2Muc3RvcChub3cgKyAwLjI4KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheVNoaXBIb3JuKCk6IHZvaWQge1xuICAgIGNvbnN0IG4gPSB0aGlzLmdldE5vZGVzKCk7XG4gICAgaWYgKCFuKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gbjtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICAvLyBEZWVwIExpYmVydHkgc2hpcCBicmFzcyBmb2dob3JuICh0d28tdG9uZSBmaWZ0aClcbiAgICBjb25zdCB0b25lcyA9IFsxMzAuODEsIDE5Ni4wXTtcbiAgICBmb3IgKGNvbnN0IGYgb2YgdG9uZXMpIHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBmaWx0ZXIgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZiwgbm93KTtcbiAgICAgIGZpbHRlci50eXBlID0gJ2xvd3Bhc3MnO1xuICAgICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSg0ODAsIG5vdyk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyk7XG4gICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4xOCwgbm93ICsgMC4wOCk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNiwgbm93ICsgMC41NSk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC45NSk7XG4gICAgICBvc2MuY29ubmVjdChmaWx0ZXIpLmNvbm5lY3QoZ2FpbikuY29ubmVjdChvdXQpO1xuICAgICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgICBvc2Muc3RvcChub3cgKyAwLjk4KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheUluc3BlY3Rpb25TdGFtcChwYXNzZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBuID0gdGhpcy5nZXROb2RlcygpO1xuICAgIGlmICghbikgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IG47XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgLy8gSGVhdnkgaW5rLXN0YW1wIHRodWRcbiAgICBjb25zdCB0aHVkID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCB0aHVkR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgdGh1ZC50eXBlID0gJ3NpbmUnO1xuICAgIHRodWQuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE2MCwgbm93KTtcbiAgICB0aHVkLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDQ4LCBub3cgKyAwLjEyKTtcbiAgICB0aHVkR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMzIsIG5vdyk7XG4gICAgdGh1ZEdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjE0KTtcbiAgICB0aHVkLmNvbm5lY3QodGh1ZEdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICB0aHVkLnN0YXJ0KG5vdyk7XG4gICAgdGh1ZC5zdG9wKG5vdyArIDAuMTUpO1xuXG4gICAgLy8gVmVyaWZpY2F0aW9uIGNoaW1lIG9yIHdhcm5pbmcgYnV6elxuICAgIGNvbnN0IGNoaW1lID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBjaGltZUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGNoaW1lLnR5cGUgPSBwYXNzZWQgPyAndHJpYW5nbGUnIDogJ3Nhd3Rvb3RoJztcbiAgICBjaGltZS5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUocGFzc2VkID8gNTg3LjMzIDogMjIwLCBub3cgKyAwLjA4KTtcbiAgICBjaGltZS5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUocGFzc2VkID8gODgwIDogMTY1LCBub3cgKyAwLjE5KTtcbiAgICBjaGltZUdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE2LCBub3cgKyAwLjA4KTtcbiAgICBjaGltZUdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjM2KTtcbiAgICBjaGltZS5jb25uZWN0KGNoaW1lR2FpbikuY29ubmVjdChvdXQpO1xuICAgIGNoaW1lLnN0YXJ0KG5vdyArIDAuMDgpO1xuICAgIGNoaW1lLnN0b3Aobm93ICsgMC4zOCk7XG4gIH1cblxuICBwdWJsaWMgcGxheUNvbnZveUJlbGwoc3VjY2VzczogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IG4gPSB0aGlzLmdldE5vZGVzKCk7XG4gICAgaWYgKCFuKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gbjtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICBjb25zdCBoaXRzID0gc3VjY2VzcyA/IFswLCAwLjE4LCAwLjM2XSA6IFswLCAwLjI1XTtcbiAgICBjb25zdCBiYXNlRnJlcSA9IHN1Y2Nlc3MgPyAxMDQ2LjUgOiAzMTEuMTM7XG4gICAgZm9yIChjb25zdCBvZmZzZXQgb2YgaGl0cykge1xuICAgICAgY29uc3QgdCA9IG5vdyArIG9mZnNldDtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShiYXNlRnJlcSwgdCk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4yMiwgdCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuNDIpO1xuICAgICAgb3NjLmNvbm5lY3QoZ2FpbikuY29ubmVjdChvdXQpO1xuICAgICAgb3NjLnN0YXJ0KHQpO1xuICAgICAgb3NjLnN0b3AodCArIDAuNDUpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2NyYXBEcml2ZSgpOiB2b2lkIHtcbiAgICBjb25zdCBuID0gdGhpcy5nZXROb2RlcygpO1xuICAgIGlmICghbikgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IG47XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IG5vdGVzID0gWzM5Mi4wLCA0OTMuODgsIDU4Ny4zM107XG4gICAgbm90ZXMuZm9yRWFjaCgoZnJlcSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCB0ID0gbm93ICsgaWR4ICogMC4wNzU7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHQpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTcsIHQpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjIpO1xuICAgICAgb3NjLmNvbm5lY3QoZ2FpbikuY29ubmVjdChvdXQpO1xuICAgICAgb3NjLnN0YXJ0KHQpO1xuICAgICAgb3NjLnN0b3AodCArIDAuMjIpO1xuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQkFZX0NPTkZJR1MsIFBST0RVQ1RTLCBXT1JMRF9IRUlHSFQsIFdPUkxEX1dJRFRIIH0gZnJvbSAnLi4vY29uZmlnJztcbmltcG9ydCB7IEFyc2VuYWxTaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgUHJvZHVjdFR5cGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBCYXlWaXN1YWwge1xuICBpZDogbnVtYmVyO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGZyYW1lR3JhcGhpY3M6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgYmx1ZXByaW50T3ZlcmxheTogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgdW5pdFNwcml0ZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdO1xuICBjcmFuZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB3b3JrZXJzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXTtcbiAgc3BhcmtzOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjW107XG4gIGhlYWRlclRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzdGF0dXNUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJvZ3Jlc3NCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJvZ3Jlc3NGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBzcG90bGlnaHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgY3JhbmVQaGFzZTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgRmFjdG9yeVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBBcnNlbmFsU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBiYXlWaXN1YWxzOiBCYXlWaXN1YWxbXSA9IFtdO1xuICBwcml2YXRlIG5pZ2h0T3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgcmFpbENvbnZveVNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kPzogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSByZWFkeUNhbGxiYWNrPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignRmFjdG9yeVNjZW5lJyk7XG4gIH1cblxuICBwdWJsaWMgYmluZFNpbXVsYXRpb24oc2ltOiBBcnNlbmFsU2ltdWxhdGlvbiwgb25SZWFkeTogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMucmVhZHlDYWxsYmFjayA9IG9uUmVhZHk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ZhY3RvcnlfZmxvb3InLCAnYXNzZXRzL2JhY2tncm91bmRzL2ZhY3RvcnlfZmxvb3IucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd1bml0X2NhcicsICdhc3NldHMvc3ByaXRlcy91bml0X2Nhci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3VuaXRfdHJ1Y2snLCAnYXNzZXRzL3Nwcml0ZXMvdW5pdF90cnVjay5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3VuaXRfYm9tYmVyJywgJ2Fzc2V0cy9zcHJpdGVzL3VuaXRfYm9tYmVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndW5pdF9saWJlcnR5X3NoaXAnLCAnYXNzZXRzL3Nwcml0ZXMvdW5pdF9saWJlcnR5X3NoaXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdnYW50cnlfY3JhbmUnLCAnYXNzZXRzL3Nwcml0ZXMvZ2FudHJ5X2NyYW5lLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd29ya2VyX3dlbGRlcicsICdhc3NldHMvc3ByaXRlcy93b3JrZXJfd2VsZGVyLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmJheVZpc3VhbHMgPSBbXTtcblxuICAgIC8vIEdlbmVyYXRlIHNvZnQgcmFkaWFsIHNwb3RsaWdodCB0ZXh0dXJlIG9uY2UgZm9yIDI0LWhvdXIgbmlnaHQgc2hpZnRzXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnd2FybV9zcG90bGlnaHQnKSkge1xuICAgICAgY29uc3QgdGV4ID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoJ3dhcm1fc3BvdGxpZ2h0JywgMjU2LCAyNTYpO1xuICAgICAgaWYgKHRleCkge1xuICAgICAgICBjb25zdCBjdHggPSB0ZXguZ2V0Q29udGV4dCgpO1xuICAgICAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KDEyOCwgMTI4LCAxMiwgMTI4LCAxMjgsIDEyNik7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDI1NSwgMjI0LCAxMzAsIDAuODUpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNDUsICdyZ2JhKDIzMywgMTgwLCA3NiwgMC40MiknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMjMzLCAxODAsIDc2LCAwLjApJyk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgICAgICBjdHguZmlsbFJlY3QoMCwgMCwgMjU2LCAyNTYpO1xuICAgICAgICB0ZXgucmVmcmVzaCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEJhY2tncm91bmQgaWxsdW1pbmF0ZWQgZmFjdG9yeSBmbG9vcnBsYW5cbiAgICB0aGlzLmFkZFxuICAgICAgLmltYWdlKFdPUkxEX1dJRFRIIC8gMiwgV09STERfSEVJR0hUIC8gMiwgJ2ZhY3RvcnlfZmxvb3InKVxuICAgICAgLnNldERpc3BsYXlTaXplKFdPUkxEX1dJRFRILCBXT1JMRF9IRUlHSFQpXG4gICAgICAuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBDZW50cmFsIHJhaWwgY29udm95IGRpc3BhdGNoIHRydWNrL3RyYWluIHZpc3VhbCBhbG9uZyBob3Jpem9udGFsIHRyYWNrXG4gICAgdGhpcy5yYWlsQ29udm95U3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgtMTIwLCBXT1JMRF9IRUlHSFQgLyAyLCAndW5pdF90cnVjaycpXG4gICAgICAuc2V0U2NhbGUoMC4zOClcbiAgICAgIC5zZXREZXB0aCgxNClcbiAgICAgIC5zZXRBbHBoYSgwLjk1KTtcblxuICAgIC8vIENyZWF0ZSA0IGludGVyYWN0aXZlIGZhY3RvcnkgYmF5c1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIEJBWV9DT05GSUdTKSB7XG4gICAgICBjb25zdCBiYXlDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoY2ZnLngsIGNmZy55KS5zZXREZXB0aCg1KTtcblxuICAgICAgY29uc3QgZnJhbWVHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBiYXlDb250YWluZXIuYWRkKGZyYW1lR3JhcGhpY3MpO1xuXG4gICAgICAvLyBHbG93aW5nIGJsdWVwcmludCBzY2hlbWF0aWMgb3ZlcmxheSAocHVsc2VkIGR1cmluZyByZXRvb2xpbmcpXG4gICAgICBjb25zdCBibHVlcHJpbnRPdmVybGF5ID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgwLCAwLCBjZmcud2lkdGggLSAxNiwgY2ZnLmhlaWdodCAtIDE2LCAweDJiN2NiOCwgMClcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4NTZiNGU5LCAwKTtcbiAgICAgIGJheUNvbnRhaW5lci5hZGQoYmx1ZXByaW50T3ZlcmxheSk7XG5cbiAgICAgIC8vIEFzc2VtYmx5IGxpbmUgdW5pdHMgKDIgc3ByaXRlcyByb2xsaW5nIGxlZnQgLT4gcmlnaHQgYWxvbmcgdGhlIGZsb29yKVxuICAgICAgY29uc3QgdW5pdFNwcml0ZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdID0gW107XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI7IGkrKykge1xuICAgICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgtMTgwICsgaSAqIDMyMCwgOCwgUFJPRFVDVFNbY2ZnLmluaXRpYWxQcm9kdWN0XS5zcHJpdGVLZXkpO1xuICAgICAgICBiYXlDb250YWluZXIuYWRkKHNwcml0ZSk7XG4gICAgICAgIHVuaXRTcHJpdGVzLnB1c2goc3ByaXRlKTtcbiAgICAgIH1cblxuICAgICAgLy8gT3ZlcmhlYWQgZ2FudHJ5IGNyYW5lXG4gICAgICBjb25zdCBjcmFuZSA9IHRoaXMuYWRkLmltYWdlKDAsIDgsICdnYW50cnlfY3JhbmUnKS5zZXRTY2FsZSgwLjk1KS5zZXRBbHBoYSgwLjkyKTtcbiAgICAgIGJheUNvbnRhaW5lci5hZGQoY3JhbmUpO1xuXG4gICAgICAvLyBGYWN0b3J5IHdlbGRlci9yaXZldGVyIHdvcmtlcnMgYWxvbmcgdG9wICYgYm90dG9tIGVkZ2VzIG9mIGFzc2VtYmx5IGxpbmVcbiAgICAgIGNvbnN0IHdvcmtlclBvc2l0aW9ucyA9IFtcbiAgICAgICAgeyB4OiAtMjQwLCB5OiAtOTYsIHJvdDogTWF0aC5QSSAqIDAuNSB9LFxuICAgICAgICB7IHg6IC03NSwgeTogLTk2LCByb3Q6IE1hdGguUEkgKiAwLjUgfSxcbiAgICAgICAgeyB4OiA5NSwgeTogLTk2LCByb3Q6IE1hdGguUEkgKiAwLjUgfSxcbiAgICAgICAgeyB4OiAyNDUsIHk6IC05Niwgcm90OiBNYXRoLlBJICogMC41IH0sXG4gICAgICAgIHsgeDogLTE3NSwgeTogMTAyLCByb3Q6IC1NYXRoLlBJICogMC41IH0sXG4gICAgICAgIHsgeDogMTUsIHk6IDEwMiwgcm90OiAtTWF0aC5QSSAqIDAuNSB9LFxuICAgICAgICB7IHg6IDE5NSwgeTogMTAyLCByb3Q6IC1NYXRoLlBJICogMC41IH0sXG4gICAgICBdO1xuICAgICAgY29uc3Qgd29ya2VyczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgICAgIGNvbnN0IHNwYXJrczogUGhhc2VyLkdhbWVPYmplY3RzLkFyY1tdID0gW107XG5cbiAgICAgIGZvciAoY29uc3Qgd3Agb2Ygd29ya2VyUG9zaXRpb25zKSB7XG4gICAgICAgIGNvbnN0IHcgPSB0aGlzLmFkZFxuICAgICAgICAgIC5pbWFnZSh3cC54LCB3cC55LCAnd29ya2VyX3dlbGRlcicpXG4gICAgICAgICAgLnNldFNjYWxlKDAuMjcpXG4gICAgICAgICAgLnNldFJvdGF0aW9uKHdwLnJvdCk7XG4gICAgICAgIGJheUNvbnRhaW5lci5hZGQodyk7XG4gICAgICAgIHdvcmtlcnMucHVzaCh3KTtcblxuICAgICAgICBjb25zdCBzcGFya1kgPSB3cC55IDwgMCA/IHdwLnkgKyAzMCA6IHdwLnkgLSAzMDtcbiAgICAgICAgY29uc3Qgc3AgPSB0aGlzLmFkZC5jaXJjbGUod3AueCwgc3BhcmtZLCA3LCAweGZmZGY3MywgMCkuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERCk7XG4gICAgICAgIGJheUNvbnRhaW5lci5hZGQoc3ApO1xuICAgICAgICBzcGFya3MucHVzaChzcCk7XG4gICAgICB9XG5cbiAgICAgIC8vIENyaXNwIGluLXdvcmxkIHN0ZW5jaWwgaGVhZGVyIHBsYXRlXG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgtY2ZnLndpZHRoIC8gMiArIDE2NSwgLWNmZy5oZWlnaHQgLyAyICsgMjQsIDMxMCwgMzQsIDB4MTAxYjMzLCAwLjkpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgyLCAweGU5YjQ0YywgMC45KTtcbiAgICAgIGJheUNvbnRhaW5lci5hZGQobGFiZWxCZyk7XG5cbiAgICAgIGNvbnN0IGhlYWRlclRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgtY2ZnLndpZHRoIC8gMiArIDIyLCAtY2ZnLmhlaWdodCAvIDIgKyAxMiwgYEJBWSAke2NmZy5pZCArIDF9IFx1MjAyMiAke2NmZy5zaG9ydE5hbWV9YCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdJbmR1c3RyaWFsRGlzcGxheSwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxOXB4JyxcbiAgICAgICAgICBjb2xvcjogJyNGN0NENzInLFxuICAgICAgICB9KTtcbiAgICAgIGJheUNvbnRhaW5lci5hZGQoaGVhZGVyVGV4dCk7XG5cbiAgICAgIC8vIFN0YXR1cyBwaWxsICh0b3AtcmlnaHQgb2YgYmF5KVxuICAgICAgY29uc3Qgc3RhdHVzQmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKGNmZy53aWR0aCAvIDIgLSAxMjUsIC1jZmcuaGVpZ2h0IC8gMiArIDI0LCAyMjQsIDM0LCAweDEwMWIzMywgMC45KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHg1NmI0ZTksIDAuODUpO1xuICAgICAgYmF5Q29udGFpbmVyLmFkZChzdGF0dXNCZyk7XG5cbiAgICAgIGNvbnN0IHN0YXR1c1RleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChjZmcud2lkdGggLyAyIC0gMTI1LCAtY2ZnLmhlaWdodCAvIDIgKyAyNCwgJ0NBUlMgXHUyMDIyIDEwMCUnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ01lY2hhbmljYWxNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjRjVFRkU2JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgYmF5Q29udGFpbmVyLmFkZChzdGF0dXNUZXh0KTtcblxuICAgICAgLy8gQm90dG9tIGJheSBwcm9ncmVzcyBiYXJcbiAgICAgIGNvbnN0IHByb2dyZXNzQmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKDAsIGNmZy5oZWlnaHQgLyAyIC0gMTYsIGNmZy53aWR0aCAtIDQwLCAxNCwgMHgwYzE0MjgsIDAuOTIpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjUsIDB4NDI1NTdjLCAxKTtcbiAgICAgIGJheUNvbnRhaW5lci5hZGQocHJvZ3Jlc3NCZyk7XG5cbiAgICAgIGNvbnN0IHByb2dyZXNzRmlsbCA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoLShjZmcud2lkdGggLSA0NCkgLyAyLCBjZmcuaGVpZ2h0IC8gMiAtIDE2LCAwLCAxMCwgMHhlOWI0NGMsIDEpXG4gICAgICAgIC5zZXRPcmlnaW4oMCwgMC41KTtcbiAgICAgIGJheUNvbnRhaW5lci5hZGQocHJvZ3Jlc3NGaWxsKTtcblxuICAgICAgLy8gSW50ZXJhY3RpdmUgdGFwL2NsaWNrIHpvbmUgZm9yIGJheSBzZWxlY3Rpb25cbiAgICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgICAuem9uZSgwLCAwLCBjZmcud2lkdGgsIGNmZy5oZWlnaHQpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2ltICYmIHRoaXMuc2ltLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgdGhpcy5zaW0uc2VsZWN0QmF5KGNmZy5pZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgYmF5Q29udGFpbmVyLmFkZChoaXRab25lKTtcblxuICAgICAgLy8gU3dlZXBpbmcgd2FybSBnb2xkZW4gc3BvdGxpZ2h0ICh2aXNpYmxlIGR1cmluZyAyNEggbmlnaHQgc2hpZnRzKVxuICAgICAgY29uc3Qgc3BvdGxpZ2h0ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGNmZy54LCBjZmcueSwgJ3dhcm1fc3BvdGxpZ2h0JylcbiAgICAgICAgLnNldERpc3BsYXlTaXplKDU0MCwgNDIwKVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldERlcHRoKDI0KVxuICAgICAgICAuc2V0QWxwaGEoMCk7XG5cbiAgICAgIHRoaXMuYmF5VmlzdWFscy5wdXNoKHtcbiAgICAgICAgaWQ6IGNmZy5pZCxcbiAgICAgICAgY29udGFpbmVyOiBiYXlDb250YWluZXIsXG4gICAgICAgIGZyYW1lR3JhcGhpY3MsXG4gICAgICAgIGJsdWVwcmludE92ZXJsYXksXG4gICAgICAgIHVuaXRTcHJpdGVzLFxuICAgICAgICBjcmFuZSxcbiAgICAgICAgd29ya2VycyxcbiAgICAgICAgc3BhcmtzLFxuICAgICAgICBoZWFkZXJUZXh0LFxuICAgICAgICBzdGF0dXNUZXh0LFxuICAgICAgICBwcm9ncmVzc0JnLFxuICAgICAgICBwcm9ncmVzc0ZpbGwsXG4gICAgICAgIHNwb3RsaWdodCxcbiAgICAgICAgY3JhbmVQaGFzZTogY2ZnLmlkICogMS40LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gRnVsbC1mbG9vcnBsYW4gbmlnaHR0aW1lIGRhcmtuZXNzIG92ZXJsYXlcbiAgICB0aGlzLm5pZ2h0T3ZlcmxheSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKFdPUkxEX1dJRFRIIC8gMiwgV09STERfSEVJR0hUIC8gMiwgV09STERfV0lEVEggKyA0MDAsIFdPUkxEX0hFSUdIVCArIDQwMCwgMHgwNzEwMjQsIDApXG4gICAgICAuc2V0RGVwdGgoMjApO1xuXG4gICAgLy8gU3Vic2NyaWJlIHRvIHNpbXVsYXRpb24gdmlzdWFsIGNhbGxvdXRzXG4gICAgaWYgKHRoaXMuc2ltKSB7XG4gICAgICB0aGlzLnNpbS5vbigndW5pdC1jb21wbGV0ZWQnLCAoeyBiYXlJZCwgcHJvZHVjdCB9KSA9PiB7XG4gICAgICAgIGNvbnN0IGNmZyA9IEJBWV9DT05GSUdTW2JheUlkXTtcbiAgICAgICAgaWYgKCFjZmcpIHJldHVybjtcbiAgICAgICAgY29uc3QgbGFiZWwgPVxuICAgICAgICAgIHByb2R1Y3QgPT09ICdzaGlwJ1xuICAgICAgICAgICAgPyAnTElCRVJUWSBTSElQIExBVU5DSEVEISdcbiAgICAgICAgICAgIDogcHJvZHVjdCA9PT0gJ2JvbWJlcidcbiAgICAgICAgICAgICAgPyAnSEVBVlkgQk9NQkVSIFJPTExFRCBPVVQhJ1xuICAgICAgICAgICAgICA6IHByb2R1Y3QgPT09ICd0cnVjaydcbiAgICAgICAgICAgICAgICA/ICcrMSBTVVBQTFkgVFJVQ0snXG4gICAgICAgICAgICAgICAgOiBwcm9kdWN0ID09PSAnZGVwb3QnXG4gICAgICAgICAgICAgICAgICA/ICcrMTYgU1RFRUwgKzEwIEFMVU0gKzExIFJVQidcbiAgICAgICAgICAgICAgICAgIDogJytNT1JBTEUgKENPVVBFKSc7XG4gICAgICAgIGNvbnN0IGNvbG9yID0gcHJvZHVjdCA9PT0gJ3NoaXAnIHx8IHByb2R1Y3QgPT09ICdib21iZXInID8gJyNGN0NENzInIDogJyM1NkI0RTknO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdCYW5uZXIoY2ZnLngsIGNmZy55IC0gNDAsIGxhYmVsLCBjb2xvcik7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5zaW0ub24oJ3NjcmFwLWRyaXZlJywgKHsgc3RlZWwsIGFsdW1pbnVtLCBydWJiZXIgfSkgPT4ge1xuICAgICAgICBjb25zdCBkZXBvdCA9IEJBWV9DT05GSUdTWzNdO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdCYW5uZXIoXG4gICAgICAgICAgZGVwb3QueCxcbiAgICAgICAgICBkZXBvdC55IC0gNTUsXG4gICAgICAgICAgYFNDUkFQIERSSVZFOiArJHtzdGVlbH0gU1QgICske2FsdW1pbnVtfSBBTCAgKyR7cnViYmVyfSBSQmAsXG4gICAgICAgICAgJyNGN0NENzInXG4gICAgICAgICk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5zaW0ub24oJ2NvbnZveS1yZXNvbHZlZCcsICh7IGNvbnZveSwgc3VjY2VzcyB9KSA9PiB7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ0Jhbm5lcihcbiAgICAgICAgICBXT1JMRF9XSURUSCAvIDIsXG4gICAgICAgICAgV09STERfSEVJR0hUIC8gMiAtIDQwLFxuICAgICAgICAgIHN1Y2Nlc3MgPyBgJHtjb252b3kudGl0bGV9IERFTElWRVJFRCFgIDogYCR7Y29udm95LnRpdGxlfSBERUxBWUVEIWAsXG4gICAgICAgICAgc3VjY2VzcyA/ICcjNDZCOTc4JyA6ICcjRkY3ODgyJ1xuICAgICAgICApO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gQ2FtZXJhIHJlc3BvbnNpdmUgZnJhbWluZ1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhTGF5b3V0KCk7XG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKCkgPT4gdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5vblJlc2l6ZUJvdW5kKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgaWYgKHRoaXMucmVhZHlDYWxsYmFjaykge1xuICAgICAgdGhpcy5yZWFkeUNhbGxiYWNrKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDYW1lcmFMYXlvdXQoKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcbiAgICBjb25zdCB2dyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgdmggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIC8vIFJlc2VydmUgZ2VudGxlIGJyZWF0aGluZyByb29tIGZvciB0b3AgYW5kIGJvdHRvbSBkaWVnZXRpYyBIVUQgYmFyc1xuICAgIGNvbnN0IGh1ZFJlc2VydmVZID0gdmggPCA1MjAgPyAxMTUgOiAxNTU7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMjIwLCB2aCAtIGh1ZFJlc2VydmVZKTtcbiAgICBjb25zdCB6b29tID0gTWF0aC5taW4odncgLyAoV09STERfV0lEVEggKyA2MCksIGF2YWlsSCAvIChXT1JMRF9IRUlHSFQgKyA0MCkpO1xuXG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgY2FtLmNlbnRlck9uKFdPUkxEX1dJRFRIIC8gMiwgV09STERfSEVJR0hUIC8gMiAtIDgpO1xuICAgIGNhbS5zZXRCYWNrZ3JvdW5kQ29sb3IoJyMxMDFCMzMnKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ0Jhbm5lcih4OiBudW1iZXIsIHk6IG51bWJlciwgbWVzc2FnZTogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNjZW5lLmlzQWN0aXZlKCkpIHJldHVybjtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgbWVzc2FnZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnSW5kdXN0cmlhbERpc3BsYXksIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzI2cHgnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzBDMTMyNCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNixcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgzMCk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogeSAtIDc1LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTUwMCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGdldFVuaXRTY2FsZShwcm9kdWN0OiBQcm9kdWN0VHlwZSk6IG51bWJlciB7XG4gICAgc3dpdGNoIChwcm9kdWN0KSB7XG4gICAgICBjYXNlICdzaGlwJzpcbiAgICAgICAgcmV0dXJuIDAuOTI7XG4gICAgICBjYXNlICdib21iZXInOlxuICAgICAgICByZXR1cm4gMC42ODtcbiAgICAgIGNhc2UgJ3RydWNrJzpcbiAgICAgICAgcmV0dXJuIDAuNjU7XG4gICAgICBjYXNlICdjYXInOlxuICAgICAgICByZXR1cm4gMC42MjtcbiAgICAgIGNhc2UgJ2RlcG90JzpcbiAgICAgICAgcmV0dXJuIDAuNTY7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZSh0aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2ltKSByZXR1cm47XG4gICAgY29uc3QgZHQgPSBkZWx0YSAvIDEwMDA7XG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG5cbiAgICBjb25zdCBzdCA9IHRoaXMuc2ltLnN0YXRlO1xuXG4gICAgLy8gQW5pbWF0ZSBjZW50cmFsIHJhaWwgc3VwcGx5IHRydWNrIGdsaWRpbmcgYWNyb3NzIHRoZSBmbG9vcnBsYW5cbiAgICBpZiAodGhpcy5yYWlsQ29udm95U3ByaXRlKSB7XG4gICAgICBjb25zdCByYWlsU3BlZWQgPSBzdC5wYXVzZWQgPyAwIDogc3Quc2NyZWVuID09PSAncGxheWluZycgPyAxMzAgKiBzdC5zcGVlZCA6IDU1O1xuICAgICAgdGhpcy5yYWlsQ29udm95U3ByaXRlLnggKz0gcmFpbFNwZWVkICogZHQ7XG4gICAgICBpZiAodGhpcy5yYWlsQ29udm95U3ByaXRlLnggPiBXT1JMRF9XSURUSCArIDE0MCkge1xuICAgICAgICB0aGlzLnJhaWxDb252b3lTcHJpdGUueCA9IC0xNDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU21vb3RoIGRheS9uaWdodCBkYXJrbmVzcyBjdXJ2ZVxuICAgIGxldCBuaWdodFN0cmVuZ3RoID0gMDtcbiAgICBpZiAoc3QudGltZU9mRGF5ID4gMC41ICYmIHN0LnRpbWVPZkRheSA8IDAuNjIpIHtcbiAgICAgIG5pZ2h0U3RyZW5ndGggPSAoc3QudGltZU9mRGF5IC0gMC41KSAvIDAuMTI7XG4gICAgfSBlbHNlIGlmIChzdC50aW1lT2ZEYXkgPj0gMC42MiAmJiBzdC50aW1lT2ZEYXkgPCAwLjkyKSB7XG4gICAgICBuaWdodFN0cmVuZ3RoID0gMTtcbiAgICB9IGVsc2UgaWYgKHN0LnRpbWVPZkRheSA+PSAwLjkyKSB7XG4gICAgICBuaWdodFN0cmVuZ3RoID0gMSAtIChzdC50aW1lT2ZEYXkgLSAwLjkyKSAvIDAuMDg7XG4gICAgfVxuICAgIHRoaXMubmlnaHRPdmVybGF5LnNldEFscGhhKG5pZ2h0U3RyZW5ndGggKiAwLjU2KTtcblxuICAgIC8vIFVwZGF0ZSBlYWNoIGJheSdzIGFzc2VtYmx5IGxpbmUsIGNyYW5lLCB3b3JrZXJzLCBibHVlcHJpbnQgb3ZlcmxheSAmIHNwb3RsaWdodHNcbiAgICBjb25zdCB0U2VjID0gdGltZSAvIDEwMDA7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmJheVZpc3VhbHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuYmF5VmlzdWFsc1tpXTtcbiAgICAgIGNvbnN0IGJheSA9IHN0LmJheXNbaV07XG4gICAgICBjb25zdCBjZmcgPSBCQVlfQ09ORklHU1tpXTtcbiAgICAgIGlmICghYmF5IHx8ICFjZmcpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gc3Quc2VsZWN0ZWRCYXlJZCA9PT0gYmF5LmlkO1xuICAgICAgY29uc3QgaXNSZXRvb2xpbmcgPSBiYXkucmV0b29saW5nVG8gIT09IG51bGw7XG5cbiAgICAgIC8vIFNlbGVjdGlvbiAvIHJldG9vbCBoaWdobGlnaHQgYm9yZGVyXG4gICAgICB2aXMuZnJhbWVHcmFwaGljcy5jbGVhcigpO1xuICAgICAgaWYgKGlzU2VsZWN0ZWQpIHtcbiAgICAgICAgdmlzLmZyYW1lR3JhcGhpY3MubGluZVN0eWxlKDUsIDB4ZjdjZDcyLCAwLjk1KTtcbiAgICAgICAgdmlzLmZyYW1lR3JhcGhpY3Muc3Ryb2tlUm91bmRlZFJlY3QoLWNmZy53aWR0aCAvIDIsIC1jZmcuaGVpZ2h0IC8gMiwgY2ZnLndpZHRoLCBjZmcuaGVpZ2h0LCA4KTtcbiAgICAgIH0gZWxzZSBpZiAoYmF5LnN0YWxsZWRSZWFzb24pIHtcbiAgICAgICAgY29uc3QgcHVsc2UgPSAwLjU1ICsgMC40NSAqIE1hdGguc2luKHRTZWMgKiA2KTtcbiAgICAgICAgdmlzLmZyYW1lR3JhcGhpY3MubGluZVN0eWxlKDQsIDB4ZTA0ODQ4LCBwdWxzZSk7XG4gICAgICAgIHZpcy5mcmFtZUdyYXBoaWNzLnN0cm9rZVJvdW5kZWRSZWN0KC1jZmcud2lkdGggLyAyLCAtY2ZnLmhlaWdodCAvIDIsIGNmZy53aWR0aCwgY2ZnLmhlaWdodCwgOCk7XG4gICAgICB9XG5cbiAgICAgIC8vIEdsb3dpbmcgYmx1ZXByaW50IHNjaGVtYXRpYyBvdmVybGF5IHdoaWxlIHJldG9vbGluZ1xuICAgICAgaWYgKGlzUmV0b29saW5nKSB7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gMC4yMiArIDAuMTQgKiBNYXRoLnNpbih0U2VjICogNS41KTtcbiAgICAgICAgdmlzLmJsdWVwcmludE92ZXJsYXkuc2V0RmlsbFN0eWxlKDB4MjM2YmE4LCBwdWxzZSk7XG4gICAgICAgIHZpcy5ibHVlcHJpbnRPdmVybGF5LnNldFN0cm9rZVN0eWxlKDMsIDB4N2FkM2ZmLCAwLjg1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZpcy5ibHVlcHJpbnRPdmVybGF5LnNldEZpbGxTdHlsZSgweDIzNmJhOCwgMCk7XG4gICAgICAgIHZpcy5ibHVlcHJpbnRPdmVybGF5LnNldFN0cm9rZVN0eWxlKDMsIDB4NTZiNGU5LCAwKTtcbiAgICAgIH1cblxuICAgICAgLy8gVXBkYXRlIG1vdmluZyB1bml0cyBvbiB0aGUgYXNzZW1ibHkgY29udmV5b3JcbiAgICAgIGNvbnN0IGFjdGl2ZVByb2R1Y3QgPSBiYXkucmV0b29saW5nVG8gPz8gYmF5LnByb2R1Y3Q7XG4gICAgICBjb25zdCB0ZXhLZXkgPSBQUk9EVUNUU1thY3RpdmVQcm9kdWN0XS5zcHJpdGVLZXk7XG4gICAgICBjb25zdCB1bml0U2NhbGUgPSB0aGlzLmdldFVuaXRTY2FsZShhY3RpdmVQcm9kdWN0KTtcbiAgICAgIGNvbnN0IHRyYWNrU3BhbiA9IGNmZy53aWR0aCAtIDIxMDtcblxuICAgICAgZm9yIChsZXQgdSA9IDA7IHUgPCB2aXMudW5pdFNwcml0ZXMubGVuZ3RoOyB1KyspIHtcbiAgICAgICAgY29uc3Qgc3ByID0gdmlzLnVuaXRTcHJpdGVzW3VdO1xuICAgICAgICBpZiAoc3ByLnRleHR1cmUua2V5ICE9PSB0ZXhLZXkpIHtcbiAgICAgICAgICBzcHIuc2V0VGV4dHVyZSh0ZXhLZXkpO1xuICAgICAgICB9XG4gICAgICAgIHNwci5zZXRTY2FsZSh1bml0U2NhbGUpO1xuICAgICAgICBjb25zdCBwaGFzZSA9IChiYXkuYnVpbGRQcm9ncmVzcyArIHUgKiAwLjUpICUgMTtcbiAgICAgICAgc3ByLnggPSAtdHJhY2tTcGFuIC8gMiArIHBoYXNlICogdHJhY2tTcGFuO1xuICAgICAgICBzcHIuc2V0QWxwaGEoaXNSZXRvb2xpbmcgPyAwLjM1IDogMC45OCk7XG4gICAgICAgIC8vIEhpZGUgc2Vjb25kIHNwcml0ZSBmb3IgZ2lhbnQgTGliZXJ0eSBzaGlwcyBzbyB0aGV5IGRvbid0IG92ZXJsYXBcbiAgICAgICAgc3ByLnNldFZpc2libGUoYWN0aXZlUHJvZHVjdCAhPT0gJ3NoaXAnIHx8IHUgPT09IDApO1xuICAgICAgfVxuXG4gICAgICAvLyBHYW50cnkgY3JhbmUgc3dlZXBcbiAgICAgIGNvbnN0IGNyYW5lU3BlZWQgPSBzdC5wYXVzZWQgPyAwIDogaXNSZXRvb2xpbmcgPyAyLjEgOiAwLjg1ICogYmF5LmVmZmljaWVuY3k7XG4gICAgICB2aXMuY3JhbmVQaGFzZSArPSBkdCAqIGNyYW5lU3BlZWQ7XG4gICAgICB2aXMuY3JhbmUueCA9IE1hdGguc2luKHZpcy5jcmFuZVBoYXNlKSAqIChjZmcud2lkdGggKiAwLjI4KTtcblxuICAgICAgLy8gVmlzaWJsZSB3ZWxkZXIgd29ya2VycyBzY2FsZWQgdG8gYXNzaWduZWQgc3RhZmYgKyB3ZWxkaW5nIHNwYXJrc1xuICAgICAgY29uc3QgdmlzaWJsZVdvcmtlcnMgPSBNYXRoLm1pbih2aXMud29ya2Vycy5sZW5ndGgsIE1hdGgubWF4KDEsIGJheS5hc3NpZ25lZFdvcmtlcnMpKTtcbiAgICAgIGZvciAobGV0IHcgPSAwOyB3IDwgdmlzLndvcmtlcnMubGVuZ3RoOyB3KyspIHtcbiAgICAgICAgY29uc3QgYWN0aXZlID0gdyA8IHZpc2libGVXb3JrZXJzO1xuICAgICAgICB2aXMud29ya2Vyc1t3XS5zZXRWaXNpYmxlKGFjdGl2ZSk7XG4gICAgICAgIGNvbnN0IHNwYXJrID0gdmlzLnNwYXJrc1t3XTtcbiAgICAgICAgaWYgKGFjdGl2ZSAmJiAhc3QucGF1c2VkICYmICFiYXkuc3RhbGxlZFJlYXNvbikge1xuICAgICAgICAgIGNvbnN0IGZsYXNoID0gTWF0aC5zaW4odFNlYyAqIDE0ICsgdyAqIDIuMyArIGkgKiAxLjcpO1xuICAgICAgICAgIHNwYXJrLnNldEFscGhhKGZsYXNoID4gMC43MiA/IDAuOTUgOiAwKTtcbiAgICAgICAgICBzcGFyay5zZXRTY2FsZShmbGFzaCA+IDAuNzIgPyAwLjkgKyBNYXRoLnJhbmRvbSgpICogMC41IDogMC41KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzcGFyay5zZXRBbHBoYSgwKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBCYXkgc3RhdHVzIHRleHQgJiBwcm9ncmVzcyBiYXJcbiAgICAgIGNvbnN0IGJhck1heFcgPSBjZmcud2lkdGggLSA0NDtcbiAgICAgIGlmIChpc1JldG9vbGluZyAmJiBiYXkucmV0b29saW5nVG8pIHtcbiAgICAgICAgdmlzLnN0YXR1c1RleHQuc2V0VGV4dChgUkVUT09MOiAke1BST0RVQ1RTW2JheS5yZXRvb2xpbmdUb10uc2hvcnRMYWJlbC50b1VwcGVyQ2FzZSgpfWApO1xuICAgICAgICB2aXMuc3RhdHVzVGV4dC5zZXRDb2xvcignIzdBRDNGRicpO1xuICAgICAgICB2aXMucHJvZ3Jlc3NGaWxsLnNldEZpbGxTdHlsZSgweDU2YjRlOSwgMSk7XG4gICAgICAgIHZpcy5wcm9ncmVzc0ZpbGwud2lkdGggPSBNYXRoLm1heCg0LCBiYXJNYXhXICogTWF0aC5taW4oMSwgYmF5LnJldG9vbFByb2dyZXNzKSk7XG4gICAgICB9IGVsc2UgaWYgKGJheS5zdGFsbGVkUmVhc29uKSB7XG4gICAgICAgIHZpcy5zdGF0dXNUZXh0LnNldFRleHQoYmF5LnN0YWxsZWRSZWFzb24udG9VcHBlckNhc2UoKSk7XG4gICAgICAgIHZpcy5zdGF0dXNUZXh0LnNldENvbG9yKCcjRkY4QTkzJyk7XG4gICAgICAgIHZpcy5wcm9ncmVzc0ZpbGwuc2V0RmlsbFN0eWxlKDB4ZTA0ODQ4LCAxKTtcbiAgICAgICAgdmlzLnByb2dyZXNzRmlsbC53aWR0aCA9IE1hdGgubWF4KDQsIGJhck1heFcgKiBNYXRoLm1pbigxLCBiYXkuYnVpbGRQcm9ncmVzcykpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgZWZmUGN0ID0gTWF0aC5yb3VuZChiYXkuZWZmaWNpZW5jeSAqIDEwMCk7XG4gICAgICAgIHZpcy5zdGF0dXNUZXh0LnNldFRleHQoYCR7UFJPRFVDVFNbYmF5LnByb2R1Y3RdLnNob3J0TGFiZWwudG9VcHBlckNhc2UoKX0gXHUyMDIyICR7ZWZmUGN0fSVgKTtcbiAgICAgICAgdmlzLnN0YXR1c1RleHQuc2V0Q29sb3IoJyNGNUVGRTYnKTtcbiAgICAgICAgdmlzLnByb2dyZXNzRmlsbC5zZXRGaWxsU3R5bGUoMHhlOWI0NGMsIDEpO1xuICAgICAgICB2aXMucHJvZ3Jlc3NGaWxsLndpZHRoID0gTWF0aC5tYXgoNCwgYmFyTWF4VyAqIE1hdGgubWluKDEsIGJheS5idWlsZFByb2dyZXNzKSk7XG4gICAgICB9XG5cbiAgICAgIC8vIFN3ZWVwaW5nIHdhcm0gZ29sZGVuIHNwb3RsaWdodHMgd2hlbiAyNC1ob3VyIG5pZ2h0IHNoaWZ0cyBhcmUgYWN0aXZlIGF0IG5pZ2h0XG4gICAgICBpZiAoc3QubmlnaHRTaGlmdHNBY3RpdmUgJiYgbmlnaHRTdHJlbmd0aCA+IDAuMDUpIHtcbiAgICAgICAgY29uc3Qgc3dlZXBYID0gTWF0aC5zaW4odFNlYyAqIDEuMTUgKyBpICogMS42KSAqIChjZmcud2lkdGggKiAwLjI0KTtcbiAgICAgICAgY29uc3Qgc3dlZXBZID0gTWF0aC5jb3ModFNlYyAqIDAuOCArIGkgKiAxLjEpICogMzU7XG4gICAgICAgIHZpcy5zcG90bGlnaHQuc2V0UG9zaXRpb24oY2ZnLnggKyBzd2VlcFgsIGNmZy55ICsgc3dlZXBZKTtcbiAgICAgICAgdmlzLnNwb3RsaWdodC5zZXRBbHBoYShuaWdodFN0cmVuZ3RoICogMC41Mik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMuc3BvdGxpZ2h0LnNldEFscGhhKDApO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IEJheUNvbmZpZywgQ29udm95T3JkZXIsIE1pbGVzdG9uZUV2ZW50LCBQcm9kdWN0U3BlYywgUHJvZHVjdFR5cGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFdPUkxEX1dJRFRIID0gMjA0ODtcbmV4cG9ydCBjb25zdCBXT1JMRF9IRUlHSFQgPSAxMDI0O1xuXG5leHBvcnQgY29uc3QgTU9OVEhTID0gW1xuICAnSkFOJywgJ0ZFQicsICdNQVInLCAnQVBSJywgJ01BWScsICdKVU4nLFxuICAnSlVMJywgJ0FVRycsICdTRVAnLCAnT0NUJywgJ05PVicsICdERUMnLFxuXSBhcyBjb25zdDtcblxuZXhwb3J0IGNvbnN0IFRPVEFMX01PTlRIUyA9IDYwOyAvLyBKYW4gMTkzOSAoMCkgdG8gRGVjIDE5NDMgKDU5KVxuZXhwb3J0IGNvbnN0IFNFQ09ORFNfUEVSX01PTlRIID0gMy4yOyAvLyB+MTkycyBhdCAxeCwgfjk2cyBhdCAyeFxuZXhwb3J0IGNvbnN0IERBWV9OSUdIVF9DWUNMRV9TRUNPTkRTID0gMTg7IC8vIEZ1bGwgZGF5L25pZ2h0IGN5Y2xlIGV2ZXJ5IDE4c1xuXG5leHBvcnQgY29uc3QgUFJPRFVDVFM6IFJlY29yZDxQcm9kdWN0VHlwZSwgUHJvZHVjdFNwZWM+ID0ge1xuICBjYXI6IHtcbiAgICBpZDogJ2NhcicsXG4gICAgbGFiZWw6ICdDaXZpbGlhbiBDb3VwZScsXG4gICAgc2hvcnRMYWJlbDogJ0NhcnMnLFxuICAgIHNwcml0ZUtleTogJ3VuaXRfY2FyJyxcbiAgICByZXRvb2xDb3N0OiB7IHN0ZWVsOiAxMCwgYWx1bWludW06IDAsIHJ1YmJlcjogNSB9LFxuICAgIHVuaXRDb3N0OiB7IHN0ZWVsOiA4LCBhbHVtaW51bTogMiwgcnViYmVyOiA0IH0sXG4gICAgcmV0b29sU2Vjb25kczogNCxcbiAgICBidWlsZFNlY29uZHM6IDQuNSxcbiAgICB3b3JrZXJzTmVlZGVkOiAzLFxuICAgIHdhclVuaXQ6IGZhbHNlLFxuICAgIHNjb3JlVmFsdWU6IDE1LFxuICAgIGRlc2NyaXB0aW9uOiAnQm9vc3RzIEhvbWUtRnJvbnQgTW9yYWxlICgrMiBwZXIgcm9sbG91dCkuIEhhbHRlZCBpbiAxOTQyLicsXG4gIH0sXG4gIHRydWNrOiB7XG4gICAgaWQ6ICd0cnVjaycsXG4gICAgbGFiZWw6ICdTdXBwbHkgVHJ1Y2snLFxuICAgIHNob3J0TGFiZWw6ICdUcnVja3MnLFxuICAgIHNwcml0ZUtleTogJ3VuaXRfdHJ1Y2snLFxuICAgIHJldG9vbENvc3Q6IHsgc3RlZWw6IDI4LCBhbHVtaW51bTogOCwgcnViYmVyOiAxNCB9LFxuICAgIHVuaXRDb3N0OiB7IHN0ZWVsOiAxNCwgYWx1bWludW06IDQsIHJ1YmJlcjogMTAgfSxcbiAgICByZXRvb2xTZWNvbmRzOiA1LjUsXG4gICAgYnVpbGRTZWNvbmRzOiA1LjIsXG4gICAgd29ya2Vyc05lZWRlZDogNCxcbiAgICB3YXJVbml0OiB0cnVlLFxuICAgIHNjb3JlVmFsdWU6IDUwLFxuICAgIGRlc2NyaXB0aW9uOiAnRmFzdCBMZW5kLUxlYXNlIGNhcmdvIGNhcnJpZXIuIFVzZXMgU3RlZWwgJiBSdWJiZXIuJyxcbiAgfSxcbiAgYm9tYmVyOiB7XG4gICAgaWQ6ICdib21iZXInLFxuICAgIGxhYmVsOiAnSGVhdnkgQm9tYmVyJyxcbiAgICBzaG9ydExhYmVsOiAnQm9tYmVycycsXG4gICAgc3ByaXRlS2V5OiAndW5pdF9ib21iZXInLFxuICAgIHJldG9vbENvc3Q6IHsgc3RlZWw6IDM2LCBhbHVtaW51bTogMzQsIHJ1YmJlcjogMTYgfSxcbiAgICB1bml0Q29zdDogeyBzdGVlbDogMTgsIGFsdW1pbnVtOiAyMiwgcnViYmVyOiAxMCB9LFxuICAgIHJldG9vbFNlY29uZHM6IDcuNSxcbiAgICBidWlsZFNlY29uZHM6IDcuNCxcbiAgICB3b3JrZXJzTmVlZGVkOiA2LFxuICAgIHdhclVuaXQ6IHRydWUsXG4gICAgc2NvcmVWYWx1ZTogMTIwLFxuICAgIGRlc2NyaXB0aW9uOiAnRm91ci1lbmdpbmUgYWlyZnJhbWUuIEhpZ2ggQWx1bWludW0gJiBza2lsbGVkIHdlbGRlciBkZW1hbmQuJyxcbiAgfSxcbiAgc2hpcDoge1xuICAgIGlkOiAnc2hpcCcsXG4gICAgbGFiZWw6ICdMaWJlcnR5IFNoaXAnLFxuICAgIHNob3J0TGFiZWw6ICdTaGlwcycsXG4gICAgc3ByaXRlS2V5OiAndW5pdF9saWJlcnR5X3NoaXAnLFxuICAgIHJldG9vbENvc3Q6IHsgc3RlZWw6IDU1LCBhbHVtaW51bTogMTQsIHJ1YmJlcjogMTAgfSxcbiAgICB1bml0Q29zdDogeyBzdGVlbDogMzYsIGFsdW1pbnVtOiA4LCBydWJiZXI6IDYgfSxcbiAgICByZXRvb2xTZWNvbmRzOiA4LjUsXG4gICAgYnVpbGRTZWNvbmRzOiA5LjAsXG4gICAgd29ya2Vyc05lZWRlZDogNyxcbiAgICB3YXJVbml0OiB0cnVlLFxuICAgIHNjb3JlVmFsdWU6IDE4MCxcbiAgICBkZXNjcmlwdGlvbjogJ01hc3NpdmUgd2VsZGVkIG1lcmNoYW50IGh1bGwuIEhlYXZ5IFN0ZWVsICYgcml2ZXRlciBkZW1hbmQuJyxcbiAgfSxcbiAgZGVwb3Q6IHtcbiAgICBpZDogJ2RlcG90JyxcbiAgICBsYWJlbDogJ1NjcmFwICYgUmVjbGFtYXRpb24nLFxuICAgIHNob3J0TGFiZWw6ICdEZXBvdCcsXG4gICAgc3ByaXRlS2V5OiAndW5pdF90cnVjaycsXG4gICAgcmV0b29sQ29zdDogeyBzdGVlbDogMTUsIGFsdW1pbnVtOiA1LCBydWJiZXI6IDUgfSxcbiAgICB1bml0Q29zdDogeyBzdGVlbDogMCwgYWx1bWludW06IDAsIHJ1YmJlcjogMCB9LFxuICAgIHJldG9vbFNlY29uZHM6IDQuNSxcbiAgICBidWlsZFNlY29uZHM6IDYuMCxcbiAgICB3b3JrZXJzTmVlZGVkOiAzLFxuICAgIHdhclVuaXQ6IGZhbHNlLFxuICAgIHNjb3JlVmFsdWU6IDIwLFxuICAgIGRlc2NyaXB0aW9uOiAnUHJvY2Vzc2VzIGlyb24gcG90cyAmIHRpcmVzIGludG8gc3RlYWR5IFN0ZWVsLCBBbHVtICYgUnViYmVyLicsXG4gIH0sXG59O1xuXG4vLyBFeGFjdCBjb29yZGluYXRlcyBtYXRjaGluZyBhc3NldHMvYmFja2dyb3VuZHMvZmFjdG9yeV9mbG9vci5wbmcgKDIwNDggeCAxMDI0KVxuZXhwb3J0IGNvbnN0IEJBWV9DT05GSUdTOiBCYXlDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAwLFxuICAgIG5hbWU6ICdCYXkgMTogQXV0by10by1BaXJjcmFmdCBQbGFudCcsXG4gICAgc2hvcnROYW1lOiAnQVVUTyAvIEFJUkNSQUZUJyxcbiAgICB4OiA0OTAsXG4gICAgeTogMjQ1LFxuICAgIHdpZHRoOiA3ODAsXG4gICAgaGVpZ2h0OiAzMTAsXG4gICAgaW5pdGlhbFByb2R1Y3Q6ICdjYXInLFxuICAgIGFsbG93ZWRQcm9kdWN0czogWydjYXInLCAndHJ1Y2snLCAnYm9tYmVyJ10sXG4gIH0sXG4gIHtcbiAgICBpZDogMSxcbiAgICBuYW1lOiAnQmF5IDI6IExpYmVydHkgU2hpcHlhcmQnLFxuICAgIHNob3J0TmFtZTogJ0xJQkVSVFkgU0hJUFlBUkQnLFxuICAgIHg6IDE1NTUsXG4gICAgeTogMjQ1LFxuICAgIHdpZHRoOiA3ODAsXG4gICAgaGVpZ2h0OiAzMTAsXG4gICAgaW5pdGlhbFByb2R1Y3Q6ICd0cnVjaycsXG4gICAgYWxsb3dlZFByb2R1Y3RzOiBbJ3RydWNrJywgJ3NoaXAnXSxcbiAgfSxcbiAge1xuICAgIGlkOiAyLFxuICAgIG5hbWU6ICdCYXkgMzogSGVhdnkgRm91bmRyeSAmIE1vdG9yIFdvcmtzJyxcbiAgICBzaG9ydE5hbWU6ICdIRUFWWSBGT1VORFJZJyxcbiAgICB4OiA0OTAsXG4gICAgeTogNzgwLFxuICAgIHdpZHRoOiA3ODAsXG4gICAgaGVpZ2h0OiAzMTAsXG4gICAgaW5pdGlhbFByb2R1Y3Q6ICdjYXInLFxuICAgIGFsbG93ZWRQcm9kdWN0czogWydjYXInLCAndHJ1Y2snLCAnYm9tYmVyJ10sXG4gIH0sXG4gIHtcbiAgICBpZDogMyxcbiAgICBuYW1lOiAnQmF5IDQ6IFJ1YmJlciAmIFNjcmFwIERlcG90JyxcbiAgICBzaG9ydE5hbWU6ICdTQ1JBUCBERVBPVCcsXG4gICAgeDogMTU1NSxcbiAgICB5OiA3ODAsXG4gICAgd2lkdGg6IDc4MCxcbiAgICBoZWlnaHQ6IDMxMCxcbiAgICBpbml0aWFsUHJvZHVjdDogJ2RlcG90JyxcbiAgICBhbGxvd2VkUHJvZHVjdHM6IFsnZGVwb3QnLCAndHJ1Y2snLCAnc2hpcCddLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IE1JTEVTVE9ORVM6IE1pbGVzdG9uZUV2ZW50W10gPSBbXG4gIHtcbiAgICBtb250aDogMCxcbiAgICB0aXRsZTogJ0pBTiAxOTM5IFx1MjAxNCBORVVUUkFMSVRZIEFDVFMnLFxuICAgIGJvZHk6ICdDYXNoLWFuZC1DYXJyeSBydWxlcyBnb3Zlcm4gZXhwb3J0cy4gUmV0b29sIGNpdmlsaWFuIGJheXMgZWFybHkgYW5kIHN0b2NrcGlsZSBTdGVlbCwgQWx1bWludW0sIGFuZCBSdWJiZXIuJyxcbiAgfSxcbiAge1xuICAgIG1vbnRoOiA4LFxuICAgIHRpdGxlOiAnU0VQIDE5MzkgXHUyMDE0IENBU0gtQU5ELUNBUlJZIEVYUEFOREVEJyxcbiAgICBib2R5OiAnRmlyc3QgQWxsaWVkIHN1cHBseSBjb252b3kgc2NoZWR1bGVkISBDb252ZXJ0IGFuIGF1dG8gcGxhbnQgdG8gU3VwcGx5IFRydWNrcyBvciBIZWF2eSBCb21iZXJzLicsXG4gIH0sXG4gIHtcbiAgICBtb250aDogMjYsXG4gICAgdGl0bGU6ICdNQVIgMTk0MSBcdTIwMTQgTEVORC1MRUFTRSBBQ1QgU0lHTkVEJyxcbiAgICBib2R5OiAnQW1lcmljYSBiZWNvbWVzIHRoZSBBcnNlbmFsIG9mIERlbW9jcmFjeS4gTGliZXJ0eSBTaGlwcyBhbmQgQm9tYmVycyBhcmUgdXJnZW50bHkgbmVlZGVkIGZvciBBdGxhbnRpYyBjb252b3lzLicsXG4gIH0sXG4gIHtcbiAgICBtb250aDogMjksXG4gICAgdGl0bGU6ICdKVU4gMTk0MSBcdTIwMTQgRVhFQ1VUSVZFIE9SREVSIDg4MDIgKEZFUEMpJyxcbiAgICBib2R5OiAnRmFpciBFbXBsb3ltZW50IFByYWN0aWNlIENvbW1pdHRlZSBlc3RhYmxpc2hlZCEgRW5hY3QgRkVQQyB3b3JrZm9yY2UgYWNjZXNzIHRvIGVsaW1pbmF0ZSBsYWJvciBib3R0bGVuZWNrcy4nLFxuICAgIHVubG9ja3NGZXBjOiB0cnVlLFxuICB9LFxuICB7XG4gICAgbW9udGg6IDM2LFxuICAgIHRpdGxlOiAnSkFOIDE5NDIgXHUyMDE0IFdBUiBQUk9EVUNUSU9OIEJPQVJEJyxcbiAgICBib2R5OiAnQ2l2aWxpYW4gYXV0byBwcm9kdWN0aW9uIGhhbHRlZCEgUmVtYWluaW5nIGNhciBsaW5lcyBjb252ZXJ0IHRvIFN1cHBseSBUcnVja3MuIEFjdGl2YXRlIDI0SCBOaWdodCBTaGlmdHMhJyxcbiAgICBoYWx0c0NpdmlsaWFuQ2FyczogdHJ1ZSxcbiAgfSxcbiAge1xuICAgIG1vbnRoOiA0OCxcbiAgICB0aXRsZTogJ0pBTiAxOTQzIFx1MjAxNCBWSUNUT1JZIFBST0RVQ1RJT04gU1VSR0UnLFxuICAgIGJvZHk6ICdGaW5hbCB5ZWFyIG9mIG1vYmlsaXphdGlvbiEgRGVsaXZlciBwZWFrIExpYmVydHkgU2hpcCBhbmQgQm9tYmVyIHF1b3RhcyB0byBzZWN1cmUgQWxsaWVkIHZpY3RvcnkuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZENvbnZveVNjaGVkdWxlKCk6IENvbnZveU9yZGVyW10ge1xuICByZXR1cm4gW1xuICAgIHtcbiAgICAgIGlkOiAxLFxuICAgICAgdGl0bGU6ICdDT05WT1kgIzEgKENBU0ggJiBDQVJSWSknLFxuICAgICAgZHVlTW9udGg6IDExLCAvLyBEZWMgMTkzOVxuICAgICAgcmVxdWlyZWRUcnVja3M6IDMsXG4gICAgICByZXF1aXJlZEJvbWJlcnM6IDAsXG4gICAgICByZXF1aXJlZFNoaXBzOiAwLFxuICAgICAgZGVsaXZlcmVkVHJ1Y2tzOiAwLFxuICAgICAgZGVsaXZlcmVkQm9tYmVyczogMCxcbiAgICAgIGRlbGl2ZXJlZFNoaXBzOiAwLFxuICAgICAgY29tcGxldGVkOiBmYWxzZSxcbiAgICAgIG1pc3NlZDogZmFsc2UsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogMixcbiAgICAgIHRpdGxlOiAnQ09OVk9ZICMyIChBVExBTlRJQyBCUklER0UpJyxcbiAgICAgIGR1ZU1vbnRoOiAyMywgLy8gRGVjIDE5NDBcbiAgICAgIHJlcXVpcmVkVHJ1Y2tzOiA0LFxuICAgICAgcmVxdWlyZWRCb21iZXJzOiAxLFxuICAgICAgcmVxdWlyZWRTaGlwczogMCxcbiAgICAgIGRlbGl2ZXJlZFRydWNrczogMCxcbiAgICAgIGRlbGl2ZXJlZEJvbWJlcnM6IDAsXG4gICAgICBkZWxpdmVyZWRTaGlwczogMCxcbiAgICAgIGNvbXBsZXRlZDogZmFsc2UsXG4gICAgICBtaXNzZWQ6IGZhbHNlLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6IDMsXG4gICAgICB0aXRsZTogJ0NPTlZPWSAjMyAoTEVORC1MRUFTRSBBQ1QpJyxcbiAgICAgIGR1ZU1vbnRoOiAzNSwgLy8gRGVjIDE5NDFcbiAgICAgIHJlcXVpcmVkVHJ1Y2tzOiA0LFxuICAgICAgcmVxdWlyZWRCb21iZXJzOiAyLFxuICAgICAgcmVxdWlyZWRTaGlwczogMSxcbiAgICAgIGRlbGl2ZXJlZFRydWNrczogMCxcbiAgICAgIGRlbGl2ZXJlZEJvbWJlcnM6IDAsXG4gICAgICBkZWxpdmVyZWRTaGlwczogMCxcbiAgICAgIGNvbXBsZXRlZDogZmFsc2UsXG4gICAgICBtaXNzZWQ6IGZhbHNlLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6IDQsXG4gICAgICB0aXRsZTogJ0NPTlZPWSAjNCAoV1BCIE1PQklMSVpBVElPTiknLFxuICAgICAgZHVlTW9udGg6IDQ3LCAvLyBEZWMgMTk0MlxuICAgICAgcmVxdWlyZWRUcnVja3M6IDUsXG4gICAgICByZXF1aXJlZEJvbWJlcnM6IDMsXG4gICAgICByZXF1aXJlZFNoaXBzOiAyLFxuICAgICAgZGVsaXZlcmVkVHJ1Y2tzOiAwLFxuICAgICAgZGVsaXZlcmVkQm9tYmVyczogMCxcbiAgICAgIGRlbGl2ZXJlZFNoaXBzOiAwLFxuICAgICAgY29tcGxldGVkOiBmYWxzZSxcbiAgICAgIG1pc3NlZDogZmFsc2UsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogNSxcbiAgICAgIHRpdGxlOiAnQ09OVk9ZICM1ICgxOTQzIFNVUkdFKScsXG4gICAgICBkdWVNb250aDogNTksIC8vIERlYyAxOTQzXG4gICAgICByZXF1aXJlZFRydWNrczogNixcbiAgICAgIHJlcXVpcmVkQm9tYmVyczogNCxcbiAgICAgIHJlcXVpcmVkU2hpcHM6IDMsXG4gICAgICBkZWxpdmVyZWRUcnVja3M6IDAsXG4gICAgICBkZWxpdmVyZWRCb21iZXJzOiAwLFxuICAgICAgZGVsaXZlcmVkU2hpcHM6IDAsXG4gICAgICBjb21wbGV0ZWQ6IGZhbHNlLFxuICAgICAgbWlzc2VkOiBmYWxzZSxcbiAgICB9LFxuICBdO1xufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBCQVlfQ09ORklHUyxcbiAgREFZX05JR0hUX0NZQ0xFX1NFQ09ORFMsXG4gIE1JTEVTVE9ORVMsXG4gIFBST0RVQ1RTLFxuICBTRUNPTkRTX1BFUl9NT05USCxcbiAgVE9UQUxfTU9OVEhTLFxuICBidWlsZENvbnZveVNjaGVkdWxlLFxufSBmcm9tICcuLi9jb25maWcnO1xuaW1wb3J0IHtcbiAgQmF5U3RhdGUsXG4gIENvbnZveU9yZGVyLFxuICBJbnNwZWN0aW9uQ2hhbGxlbmdlLFxuICBNaWxlc3RvbmVFdmVudCxcbiAgUHJvZHVjdFR5cGUsXG4gIFJhdGlvbkxldmVsLFxuICBTaW11bGF0aW9uU3RhdGUsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW1FdmVudHMge1xuICAnc3RhdGUtY2hhbmdlZCc6IFtTaW11bGF0aW9uU3RhdGVdO1xuICAndW5pdC1jb21wbGV0ZWQnOiBbeyBiYXlJZDogbnVtYmVyOyBwcm9kdWN0OiBQcm9kdWN0VHlwZTsgdG90YWxXYXJVbml0czogbnVtYmVyIH1dO1xuICAncmV0b29sLXN0YXJ0ZWQnOiBbeyBiYXlJZDogbnVtYmVyOyB0YXJnZXQ6IFByb2R1Y3RUeXBlIH1dO1xuICAncmV0b29sLWZpbmlzaGVkJzogW3sgYmF5SWQ6IG51bWJlcjsgcHJvZHVjdDogUHJvZHVjdFR5cGUgfV07XG4gICdzY3JhcC1kcml2ZSc6IFt7IHN0ZWVsOiBudW1iZXI7IGFsdW1pbnVtOiBudW1iZXI7IHJ1YmJlcjogbnVtYmVyIH1dO1xuICAnd29ya2Vycy10cmFpbmVkJzogW3sgYWRkZWQ6IG51bWJlcjsgdG90YWw6IG51bWJlciB9XTtcbiAgJ2ZlcGMtZW5hY3RlZCc6IFt7IGxldmVsOiBudW1iZXIgfV07XG4gICdjb252b3ktcmVzb2x2ZWQnOiBbeyBjb252b3k6IENvbnZveU9yZGVyOyBzdWNjZXNzOiBib29sZWFuIH1dO1xuICAnbWlsZXN0b25lJzogW01pbGVzdG9uZUV2ZW50XTtcbiAgJ2luc3BlY3Rpb24tdHJpZ2dlcmVkJzogW0luc3BlY3Rpb25DaGFsbGVuZ2VdO1xuICAnaW5zcGVjdGlvbi1yZXNvbHZlZCc6IFt7IHBhc3NlZDogYm9vbGVhbjsgdW5pdE51bWJlcjogbnVtYmVyIH1dO1xuICAnZ2FtZW92ZXInOiBbU2ltdWxhdGlvblN0YXRlXTtcbn1cblxuZXhwb3J0IGNsYXNzIEFyc2VuYWxTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFNpbUV2ZW50cz4ge1xuICBwdWJsaWMgc3RhdGU6IFNpbXVsYXRpb25TdGF0ZTtcbiAgcHJpdmF0ZSBjb252b3lzOiBDb252b3lPcmRlcltdID0gW107XG4gIHByaXZhdGUgdHJpZ2dlcmVkTWlsZXN0b25lcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICBwcml2YXRlIGRlcG90VGlja0FjY3VtID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgndGl0bGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRlKHNjcmVlbjogJ3RpdGxlJyB8ICdwbGF5aW5nJyk6IFNpbXVsYXRpb25TdGF0ZSB7XG4gICAgdGhpcy5jb252b3lzID0gYnVpbGRDb252b3lTY2hlZHVsZSgpO1xuICAgIHRoaXMudHJpZ2dlcmVkTWlsZXN0b25lcy5jbGVhcigpO1xuICAgIHRoaXMuZGVwb3RUaWNrQWNjdW0gPSAwO1xuXG4gICAgY29uc3QgYmF5czogQmF5U3RhdGVbXSA9IEJBWV9DT05GSUdTLm1hcCgoY2ZnKSA9PiAoe1xuICAgICAgaWQ6IGNmZy5pZCxcbiAgICAgIG5hbWU6IGNmZy5uYW1lLFxuICAgICAgc2hvcnROYW1lOiBjZmcuc2hvcnROYW1lLFxuICAgICAgcHJvZHVjdDogY2ZnLmluaXRpYWxQcm9kdWN0LFxuICAgICAgcmV0b29saW5nVG86IG51bGwsXG4gICAgICByZXRvb2xQcm9ncmVzczogMCxcbiAgICAgIGJ1aWxkUHJvZ3Jlc3M6IDAuMTUgKyBjZmcuaWQgKiAwLjEyLFxuICAgICAgdW5pdHNCdWlsdDogMCxcbiAgICAgIGFzc2lnbmVkV29ya2VyczogUFJPRFVDVFNbY2ZnLmluaXRpYWxQcm9kdWN0XS53b3JrZXJzTmVlZGVkLFxuICAgICAgd29ya2Vyc05lZWRlZDogUFJPRFVDVFNbY2ZnLmluaXRpYWxQcm9kdWN0XS53b3JrZXJzTmVlZGVkLFxuICAgICAgZWZmaWNpZW5jeTogMSxcbiAgICAgIHN0YWxsZWRSZWFzb246IG51bGwsXG4gICAgfSkpO1xuXG4gICAgY29uc3Qgc3Q6IFNpbXVsYXRpb25TdGF0ZSA9IHtcbiAgICAgIHNjcmVlbixcbiAgICAgIHBhdXNlZDogZmFsc2UsXG4gICAgICBzcGVlZDogMSxcbiAgICAgIGVsYXBzZWRTZWNvbmRzOiAwLFxuICAgICAgbW9udGhGbG9hdDogMCxcbiAgICAgIGN1cnJlbnRNb250aDogMCxcbiAgICAgIHllYXI6IDE5MzksXG4gICAgICBtb250aEluZGV4OiAwLFxuICAgICAgdGltZU9mRGF5OiAwLjEyLFxuICAgICAgaXNOaWdodDogZmFsc2UsXG4gICAgICBuaWdodFNoaWZ0c0FjdGl2ZTogZmFsc2UsXG5cbiAgICAgIHN0ZWVsOiAxOTAsXG4gICAgICBhbHVtaW51bTogMTI1LFxuICAgICAgcnViYmVyOiAxMTUsXG4gICAgICBtb3JhbGU6IDg2LFxuICAgICAgcmVhZGluZXNzOiA1NSxcbiAgICAgIHNjb3JlOiAwLFxuXG4gICAgICB0cmFpbmVkV29ya2VyczogMTMsXG4gICAgICBtYXhXb3JrZXJzOiAxOCxcbiAgICAgIGZlcGNVbmxvY2tlZDogZmFsc2UsXG4gICAgICBmZXBjTGV2ZWw6IDAsXG4gICAgICBjaXZpbGlhbkF1dG9IYWx0ZWQ6IGZhbHNlLFxuICAgICAgcmF0aW9uTGV2ZWw6ICdzdGFuZGFyZCcsXG5cbiAgICAgIHNjcmFwRHJpdmVDb29sZG93bjogMCxcbiAgICAgIHRyYWluV29ya2VyQ29vbGRvd246IDAsXG5cbiAgICAgIHNoaXBzTGF1bmNoZWQ6IDAsXG4gICAgICBib21iZXJzQnVpbHQ6IDAsXG4gICAgICB0cnVja3NCdWlsdDogMCxcbiAgICAgIGNhcnNCdWlsdDogMCxcbiAgICAgIHRvdGFsV2FyVW5pdHM6IDAsXG4gICAgICBpbnNwZWN0aW9uc1Bhc3NlZDogMCxcbiAgICAgIGluc3BlY3Rpb25zVG90YWw6IDAsXG4gICAgICBjb252b3lzRGVsaXZlcmVkOiAwLFxuICAgICAgY29udm95c1RvdGFsOiB0aGlzLmNvbnZveXMubGVuZ3RoLFxuXG4gICAgICBzZWxlY3RlZEJheUlkOiBudWxsLFxuICAgICAgYmF5cyxcbiAgICAgIGFjdGl2ZUNvbnZveTogdGhpcy5jb252b3lzWzBdID8/IG51bGwsXG4gICAgICBhY3RpdmVEaXNwYXRjaDogTUlMRVNUT05FU1swXSxcbiAgICAgIGRpc3BhdGNoVGltZXI6IDguNSxcbiAgICAgIHBlbmRpbmdJbnNwZWN0aW9uOiBudWxsLFxuXG4gICAgICBvdXRjb21lOiAnbm9uZScsXG4gICAgICBncmFkZTogJ0InLFxuICAgICAgb3V0Y29tZVN1bW1hcnk6ICcnLFxuICAgIH07XG5cbiAgICB0aGlzLnRyaWdnZXJlZE1pbGVzdG9uZXMuYWRkKDApO1xuICAgIHRoaXMucmViYWxhbmNlV29ya2VycyhzdCk7XG4gICAgcmV0dXJuIHN0O1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3Q2FtcGFpZ24oKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5lbWl0KCdtaWxlc3RvbmUnLCBNSUxFU1RPTkVTWzBdKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQocGF1c2VkOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnBhdXNlZCA9IHBhdXNlZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVQYXVzZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNldFBhdXNlZCghdGhpcy5zdGF0ZS5wYXVzZWQpO1xuICB9XG5cbiAgcHVibGljIHNldFNwZWVkKHNwZWVkOiAxIHwgMik6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuc3BlZWQgPSBzcGVlZDtcbiAgICBpZiAodGhpcy5zdGF0ZS5wYXVzZWQgJiYgdGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0QmF5KGJheUlkOiBudW1iZXIgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZEJheUlkID0gYmF5SWQ7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0UmF0aW9uTGV2ZWwobGV2ZWw6IFJhdGlvbkxldmVsKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnJhdGlvbkxldmVsID0gbGV2ZWw7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTmlnaHRTaGlmdHMoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLm5pZ2h0U2hpZnRzQWN0aXZlID0gIXRoaXMuc3RhdGUubmlnaHRTaGlmdHNBY3RpdmU7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgcmV0b29sQmF5KGJheUlkOiBudW1iZXIsIHRhcmdldDogUHJvZHVjdFR5cGUpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGJheSA9IHRoaXMuc3RhdGUuYmF5c1tiYXlJZF07XG4gICAgY29uc3QgY2ZnID0gQkFZX0NPTkZJR1NbYmF5SWRdO1xuICAgIGlmICghYmF5IHx8ICFjZmcpIHJldHVybiBmYWxzZTtcbiAgICBpZiAoIWNmZy5hbGxvd2VkUHJvZHVjdHMuaW5jbHVkZXModGFyZ2V0KSkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0YXJnZXQgPT09ICdjYXInICYmIHRoaXMuc3RhdGUuY2l2aWxpYW5BdXRvSGFsdGVkKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKGJheS5wcm9kdWN0ID09PSB0YXJnZXQgJiYgIWJheS5yZXRvb2xpbmdUbykgcmV0dXJuIGZhbHNlO1xuICAgIGlmIChiYXkucmV0b29saW5nVG8gPT09IHRhcmdldCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgY29zdCA9IFBST0RVQ1RTW3RhcmdldF0ucmV0b29sQ29zdDtcbiAgICBpZiAoXG4gICAgICB0aGlzLnN0YXRlLnN0ZWVsIDwgY29zdC5zdGVlbCB8fFxuICAgICAgdGhpcy5zdGF0ZS5hbHVtaW51bSA8IGNvc3QuYWx1bWludW0gfHxcbiAgICAgIHRoaXMuc3RhdGUucnViYmVyIDwgY29zdC5ydWJiZXJcbiAgICApIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLnN0ZWVsIC09IGNvc3Quc3RlZWw7XG4gICAgdGhpcy5zdGF0ZS5hbHVtaW51bSAtPSBjb3N0LmFsdW1pbnVtO1xuICAgIHRoaXMuc3RhdGUucnViYmVyIC09IGNvc3QucnViYmVyO1xuICAgIGJheS5yZXRvb2xpbmdUbyA9IHRhcmdldDtcbiAgICBiYXkucmV0b29sUHJvZ3Jlc3MgPSAwO1xuICAgIGJheS5idWlsZFByb2dyZXNzID0gMDtcbiAgICBiYXkuc3RhbGxlZFJlYXNvbiA9IG51bGw7XG5cbiAgICB0aGlzLnJlYmFsYW5jZVdvcmtlcnModGhpcy5zdGF0ZSk7XG4gICAgdGhpcy5lbWl0KCdyZXRvb2wtc3RhcnRlZCcsIHsgYmF5SWQsIHRhcmdldCB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyU2NyYXBEcml2ZSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmFwRHJpdmVDb29sZG93biA+IDApIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGhhc0RlcG90ID0gdGhpcy5zdGF0ZS5iYXlzLnNvbWUoKGIpID0+IGIucHJvZHVjdCA9PT0gJ2RlcG90JyAmJiAhYi5yZXRvb2xpbmdUbyk7XG4gICAgY29uc3QgbXVsdCA9IGhhc0RlcG90ID8gMS4zNSA6IDEuMDtcbiAgICBjb25zdCBzdGVlbEdhaW4gPSBNYXRoLnJvdW5kKDUyICogbXVsdCk7XG4gICAgY29uc3QgYWx1bUdhaW4gPSBNYXRoLnJvdW5kKDMyICogbXVsdCk7XG4gICAgY29uc3QgcnViYmVyR2FpbiA9IE1hdGgucm91bmQoMzAgKiBtdWx0KTtcblxuICAgIHRoaXMuc3RhdGUuc3RlZWwgKz0gc3RlZWxHYWluO1xuICAgIHRoaXMuc3RhdGUuYWx1bWludW0gKz0gYWx1bUdhaW47XG4gICAgdGhpcy5zdGF0ZS5ydWJiZXIgKz0gcnViYmVyR2FpbjtcbiAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5tb3JhbGUgKyAyLjUpO1xuICAgIHRoaXMuc3RhdGUuc2NyYXBEcml2ZUNvb2xkb3duID0gaGFzRGVwb3QgPyAxMSA6IDE1O1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMjU7XG5cbiAgICB0aGlzLmVtaXQoJ3NjcmFwLWRyaXZlJywgeyBzdGVlbDogc3RlZWxHYWluLCBhbHVtaW51bTogYWx1bUdhaW4sIHJ1YmJlcjogcnViYmVyR2FpbiB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB0cmFpbldlbGRlcnMoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS50cmFpbldvcmtlckNvb2xkb3duID4gMCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLnRyYWluZWRXb3JrZXJzID49IHRoaXMuc3RhdGUubWF4V29ya2VycykgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgYWRkID0gTWF0aC5taW4oMywgdGhpcy5zdGF0ZS5tYXhXb3JrZXJzIC0gdGhpcy5zdGF0ZS50cmFpbmVkV29ya2Vycyk7XG4gICAgdGhpcy5zdGF0ZS50cmFpbmVkV29ya2VycyArPSBhZGQ7XG4gICAgdGhpcy5zdGF0ZS50cmFpbldvcmtlckNvb2xkb3duID0gMTA7XG4gICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUubW9yYWxlICsgMyk7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSAzNTtcblxuICAgIHRoaXMucmViYWxhbmNlV29ya2Vycyh0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmVtaXQoJ3dvcmtlcnMtdHJhaW5lZCcsIHsgYWRkZWQ6IGFkZCwgdG90YWw6IHRoaXMuc3RhdGUudHJhaW5lZFdvcmtlcnMgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZS1jaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZW5hY3RGZXBjKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuc3RhdGUuZmVwY0xldmVsID49IDIpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuc3RhdGUuZmVwY0xldmVsICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5mZXBjVW5sb2NrZWQgPSB0cnVlO1xuICAgIHRoaXMuc3RhdGUubWF4V29ya2VycyArPSA2O1xuICAgIHRoaXMuc3RhdGUudHJhaW5lZFdvcmtlcnMgPSBNYXRoLm1pbih0aGlzLnN0YXRlLm1heFdvcmtlcnMsIHRoaXMuc3RhdGUudHJhaW5lZFdvcmtlcnMgKyA0KTtcbiAgICB0aGlzLnN0YXRlLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5tb3JhbGUgKyA1KTtcbiAgICB0aGlzLnN0YXRlLnJlYWRpbmVzcyA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGF0ZS5yZWFkaW5lc3MgKyA0KTtcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDEyMDtcblxuICAgIHRoaXMucmViYWxhbmNlV29ya2Vycyh0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmVtaXQoJ2ZlcGMtZW5hY3RlZCcsIHsgbGV2ZWw6IHRoaXMuc3RhdGUuZmVwY0xldmVsIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJlc29sdmVJbnNwZWN0aW9uKHpvbmVJZDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2hhbGxlbmdlID0gdGhpcy5zdGF0ZS5wZW5kaW5nSW5zcGVjdGlvbjtcbiAgICBpZiAoIWNoYWxsZW5nZSkgcmV0dXJuO1xuXG4gICAgY29uc3QgY2hvc2VuID0gY2hhbGxlbmdlLnpvbmVzLmZpbmQoKHopID0+IHouaWQgPT09IHpvbmVJZCk7XG4gICAgY29uc3QgcGFzc2VkID0gQm9vbGVhbihjaG9zZW4/LmlzRmxhd2VkKTtcbiAgICB0aGlzLnN0YXRlLmluc3BlY3Rpb25zVG90YWwgKz0gMTtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIHRoaXMuc3RhdGUuaW5zcGVjdGlvbnNQYXNzZWQgKz0gMTtcbiAgICAgIHRoaXMuc3RhdGUucmVhZGluZXNzID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLnJlYWRpbmVzcyArIDUpO1xuICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUubW9yYWxlICsgMyk7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDE1MDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5yZWFkaW5lc3MgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLnJlYWRpbmVzcyAtIDYpO1xuICAgICAgdGhpcy5zdGF0ZS5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLm1vcmFsZSAtIDMpO1xuICAgIH1cblxuICAgIGNvbnN0IHVuaXROdW1iZXIgPSBjaGFsbGVuZ2UudW5pdE51bWJlcjtcbiAgICB0aGlzLnN0YXRlLnBlbmRpbmdJbnNwZWN0aW9uID0gbnVsbDtcbiAgICB0aGlzLmVtaXQoJ2luc3BlY3Rpb24tcmVzb2x2ZWQnLCB7IHBhc3NlZCwgdW5pdE51bWJlciB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKHJhd0R0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihNYXRoLm1heChyYXdEdFNlY29uZHMsIDApLCAwLjEpO1xuICAgIGNvbnN0IHN0ID0gdGhpcy5zdGF0ZTtcblxuICAgIC8vIE9uIHRpdGxlIHNjcmVlbiwgYW5pbWF0ZSBnZW50bGUgYW1iaWVudCBkYXkvbmlnaHQgY3ljbGUgYW5kIGJheSBtb3Rpb24gd2l0aG91dCBhZHZhbmNpbmcgY2FtcGFpZ25cbiAgICBpZiAoc3Quc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICBzdC50aW1lT2ZEYXkgPSAoc3QudGltZU9mRGF5ICsgZHQgLyAoREFZX05JR0hUX0NZQ0xFX1NFQ09ORFMgKiAxLjQpKSAlIDE7XG4gICAgICBzdC5pc05pZ2h0ID0gc3QudGltZU9mRGF5ID49IDAuNTY7XG4gICAgICBmb3IgKGNvbnN0IGJheSBvZiBzdC5iYXlzKSB7XG4gICAgICAgIGJheS5idWlsZFByb2dyZXNzID0gKGJheS5idWlsZFByb2dyZXNzICsgZHQgKiAwLjE0KSAlIDE7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHN0LnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHN0LnBhdXNlZCB8fCBzdC5wZW5kaW5nSW5zcGVjdGlvbikge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHNpbUR0ID0gZHQgKiBzdC5zcGVlZDtcbiAgICBzdC5lbGFwc2VkU2Vjb25kcyArPSBzaW1EdDtcblxuICAgIC8vIENvb2xkb3ducyAmIGRpc3BhdGNoIGJhbm5lciB0aW1lclxuICAgIHN0LnNjcmFwRHJpdmVDb29sZG93biA9IE1hdGgubWF4KDAsIHN0LnNjcmFwRHJpdmVDb29sZG93biAtIHNpbUR0KTtcbiAgICBzdC50cmFpbldvcmtlckNvb2xkb3duID0gTWF0aC5tYXgoMCwgc3QudHJhaW5Xb3JrZXJDb29sZG93biAtIHNpbUR0KTtcbiAgICBpZiAoc3QuZGlzcGF0Y2hUaW1lciA+IDApIHtcbiAgICAgIHN0LmRpc3BhdGNoVGltZXIgPSBNYXRoLm1heCgwLCBzdC5kaXNwYXRjaFRpbWVyIC0gZHQpO1xuICAgICAgaWYgKHN0LmRpc3BhdGNoVGltZXIgPT09IDApIHtcbiAgICAgICAgc3QuYWN0aXZlRGlzcGF0Y2ggPSBudWxsO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIERheS9OaWdodCBjeWNsZVxuICAgIHN0LnRpbWVPZkRheSA9IChzdC50aW1lT2ZEYXkgKyBzaW1EdCAvIERBWV9OSUdIVF9DWUNMRV9TRUNPTkRTKSAlIDE7XG4gICAgc3QuaXNOaWdodCA9IHN0LnRpbWVPZkRheSA+PSAwLjU1O1xuXG4gICAgLy8gVGltZWxpbmUgYWR2YW5jZW1lbnQgKDE5MzkuLjE5NDMpXG4gICAgY29uc3QgcHJldk1vbnRoID0gc3QuY3VycmVudE1vbnRoO1xuICAgIHN0Lm1vbnRoRmxvYXQgPSBNYXRoLm1pbihUT1RBTF9NT05USFMsIHN0Lm1vbnRoRmxvYXQgKyBzaW1EdCAvIFNFQ09ORFNfUEVSX01PTlRIKTtcbiAgICBzdC5jdXJyZW50TW9udGggPSBNYXRoLm1pbihUT1RBTF9NT05USFMgLSAxLCBNYXRoLmZsb29yKHN0Lm1vbnRoRmxvYXQpKTtcbiAgICBzdC55ZWFyID0gMTkzOSArIE1hdGguZmxvb3Ioc3QuY3VycmVudE1vbnRoIC8gMTIpO1xuICAgIHN0Lm1vbnRoSW5kZXggPSBzdC5jdXJyZW50TW9udGggJSAxMjtcblxuICAgIGlmIChzdC5jdXJyZW50TW9udGggPiBwcmV2TW9udGgpIHtcbiAgICAgIHRoaXMub25Nb250aEFkdmFuY2VkKHN0LmN1cnJlbnRNb250aCk7XG4gICAgfVxuXG4gICAgLy8gUGFzc2l2ZSBtYXRlcmlhbCBzdXBwbHkgZnJvbSByYXRpb25pbmcgJiBkb21lc3RpYyBvdXRwdXRcbiAgICBjb25zdCByYXRpb25SYXRlczogUmVjb3JkPFJhdGlvbkxldmVsLCB7IHN0ZWVsOiBudW1iZXI7IGFsdW06IG51bWJlcjsgcnViYmVyOiBudW1iZXI7IG1vcmFsZTogbnVtYmVyIH0+ID0ge1xuICAgICAgbGlnaHQ6IHsgc3RlZWw6IDMuNCwgYWx1bTogMi4wLCBydWJiZXI6IDEuOCwgbW9yYWxlOiAwLjc1IH0sXG4gICAgICBzdGFuZGFyZDogeyBzdGVlbDogNS40LCBhbHVtOiAzLjMsIHJ1YmJlcjogMi45LCBtb3JhbGU6IDAuMDggfSxcbiAgICAgIHN0cmljdDogeyBzdGVlbDogOC4yLCBhbHVtOiA1LjIsIHJ1YmJlcjogNC41LCBtb3JhbGU6IC0wLjk1IH0sXG4gICAgfTtcbiAgICBjb25zdCByID0gcmF0aW9uUmF0ZXNbc3QucmF0aW9uTGV2ZWxdO1xuICAgIHN0LnN0ZWVsICs9IHIuc3RlZWwgKiBzaW1EdDtcbiAgICBzdC5hbHVtaW51bSArPSByLmFsdW0gKiBzaW1EdDtcbiAgICBzdC5ydWJiZXIgKz0gci5ydWJiZXIgKiBzaW1EdDtcblxuICAgIC8vIE5pZ2h0IHNoaWZ0IGZhdGlndWUgdnMgRkVQQyByZWxpZWZcbiAgICBsZXQgbW9yYWxlRGVsdGEgPSByLm1vcmFsZTtcbiAgICBpZiAoc3QubmlnaHRTaGlmdHNBY3RpdmUgJiYgc3QuaXNOaWdodCkge1xuICAgICAgbW9yYWxlRGVsdGEgLT0gc3QuZmVwY0xldmVsID4gMCA/IDAuMzIgOiAwLjYyO1xuICAgIH1cbiAgICBzdC5tb3JhbGUgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHN0Lm1vcmFsZSArIG1vcmFsZURlbHRhICogc2ltRHQpKTtcblxuICAgIC8vIFdvcmtmb3JjZSBkaXN0cmlidXRpb24gJiBiYXkgcHJvZHVjdGlvblxuICAgIHRoaXMucmViYWxhbmNlV29ya2VycyhzdCk7XG5cbiAgICBjb25zdCBuaWdodFNwZWVkRmFjdG9yID0gc3QuaXNOaWdodFxuICAgICAgPyBzdC5uaWdodFNoaWZ0c0FjdGl2ZVxuICAgICAgICA/IDEuNDJcbiAgICAgICAgOiAwLjQ4XG4gICAgICA6IDEuMDtcbiAgICBjb25zdCBmZXBjQm9udXMgPSAxICsgc3QuZmVwY0xldmVsICogMC4xNDtcbiAgICBjb25zdCBtb3JhbGVGYWN0b3IgPSBzdC5tb3JhbGUgPCAzMCA/IDAuNzIgOiBzdC5tb3JhbGUgPiA3NSA/IDEuMDggOiAxLjA7XG5cbiAgICBmb3IgKGNvbnN0IGJheSBvZiBzdC5iYXlzKSB7XG4gICAgICBjb25zdCBzdGFmZlJhdGlvID0gYmF5LndvcmtlcnNOZWVkZWQgPiAwID8gYmF5LmFzc2lnbmVkV29ya2VycyAvIGJheS53b3JrZXJzTmVlZGVkIDogMTtcbiAgICAgIGNvbnN0IGVmZiA9IE1hdGgubWF4KDAuMjUsIHN0YWZmUmF0aW8pICogbmlnaHRTcGVlZEZhY3RvciAqIGZlcGNCb251cyAqIG1vcmFsZUZhY3RvcjtcbiAgICAgIGJheS5lZmZpY2llbmN5ID0gZWZmO1xuXG4gICAgICBpZiAoYmF5LnJldG9vbGluZ1RvKSB7XG4gICAgICAgIGNvbnN0IHRhcmdldFNwZWMgPSBQUk9EVUNUU1tiYXkucmV0b29saW5nVG9dO1xuICAgICAgICBiYXkucmV0b29sUHJvZ3Jlc3MgKz0gKHNpbUR0ICogZWZmKSAvIHRhcmdldFNwZWMucmV0b29sU2Vjb25kcztcbiAgICAgICAgaWYgKGJheS5yZXRvb2xQcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgICAgYmF5LnByb2R1Y3QgPSBiYXkucmV0b29saW5nVG87XG4gICAgICAgICAgYmF5LnJldG9vbGluZ1RvID0gbnVsbDtcbiAgICAgICAgICBiYXkucmV0b29sUHJvZ3Jlc3MgPSAwO1xuICAgICAgICAgIGJheS5idWlsZFByb2dyZXNzID0gMDtcbiAgICAgICAgICBiYXkuc3RhbGxlZFJlYXNvbiA9IG51bGw7XG4gICAgICAgICAgdGhpcy5yZWJhbGFuY2VXb3JrZXJzKHN0KTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3JldG9vbC1maW5pc2hlZCcsIHsgYmF5SWQ6IGJheS5pZCwgcHJvZHVjdDogYmF5LnByb2R1Y3QgfSk7XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHNwZWMgPSBQUk9EVUNUU1tiYXkucHJvZHVjdF07XG5cbiAgICAgIGlmIChiYXkucHJvZHVjdCA9PT0gJ2RlcG90Jykge1xuICAgICAgICBiYXkuc3RhbGxlZFJlYXNvbiA9IHN0YWZmUmF0aW8gPCAwLjc1ID8gJ0xvdyBTdGFmZicgOiBudWxsO1xuICAgICAgICBiYXkuYnVpbGRQcm9ncmVzcyArPSAoc2ltRHQgKiBlZmYpIC8gc3BlYy5idWlsZFNlY29uZHM7XG4gICAgICAgIHRoaXMuZGVwb3RUaWNrQWNjdW0gKz0gc2ltRHQgKiBlZmY7XG4gICAgICAgIGlmIChiYXkuYnVpbGRQcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgICAgYmF5LmJ1aWxkUHJvZ3Jlc3MgLT0gMTtcbiAgICAgICAgICBiYXkudW5pdHNCdWlsdCArPSAxO1xuICAgICAgICAgIHN0LnN0ZWVsICs9IDE2O1xuICAgICAgICAgIHN0LmFsdW1pbnVtICs9IDEwO1xuICAgICAgICAgIHN0LnJ1YmJlciArPSAxMTtcbiAgICAgICAgICBzdC5zY29yZSArPSBzcGVjLnNjb3JlVmFsdWU7XG4gICAgICAgICAgdGhpcy5lbWl0KCd1bml0LWNvbXBsZXRlZCcsIHtcbiAgICAgICAgICAgIGJheUlkOiBiYXkuaWQsXG4gICAgICAgICAgICBwcm9kdWN0OiAnZGVwb3QnLFxuICAgICAgICAgICAgdG90YWxXYXJVbml0czogc3QudG90YWxXYXJVbml0cyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2hlY2sgbWF0ZXJpYWwgYXZhaWxhYmlsaXR5IHdoZW4gc3RhcnRpbmcvY29tcGxldGluZyBhIHVuaXRcbiAgICAgIGlmIChiYXkuYnVpbGRQcm9ncmVzcyA+PSAwLjkyKSB7XG4gICAgICAgIGNvbnN0IGNvc3QgPSBzcGVjLnVuaXRDb3N0O1xuICAgICAgICBpZiAoc3Quc3RlZWwgPCBjb3N0LnN0ZWVsIHx8IHN0LmFsdW1pbnVtIDwgY29zdC5hbHVtaW51bSB8fCBzdC5ydWJiZXIgPCBjb3N0LnJ1YmJlcikge1xuICAgICAgICAgIGJheS5idWlsZFByb2dyZXNzID0gMC45MjtcbiAgICAgICAgICBpZiAoc3Quc3RlZWwgPCBjb3N0LnN0ZWVsKSBiYXkuc3RhbGxlZFJlYXNvbiA9ICdOZWVkIFN0ZWVsJztcbiAgICAgICAgICBlbHNlIGlmIChzdC5hbHVtaW51bSA8IGNvc3QuYWx1bWludW0pIGJheS5zdGFsbGVkUmVhc29uID0gJ05lZWQgQWx1bSc7XG4gICAgICAgICAgZWxzZSBiYXkuc3RhbGxlZFJlYXNvbiA9ICdOZWVkIFJ1YmJlcic7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgYmF5LnN0YWxsZWRSZWFzb24gPSBzdGFmZlJhdGlvIDwgMC43ID8gJ0xhYm9yIFNob3J0YWdlJyA6IG51bGw7XG4gICAgICBiYXkuYnVpbGRQcm9ncmVzcyArPSAoc2ltRHQgKiBlZmYpIC8gc3BlYy5idWlsZFNlY29uZHM7XG5cbiAgICAgIGlmIChiYXkuYnVpbGRQcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIGNvbnN0IGNvc3QgPSBzcGVjLnVuaXRDb3N0O1xuICAgICAgICBzdC5zdGVlbCA9IE1hdGgubWF4KDAsIHN0LnN0ZWVsIC0gY29zdC5zdGVlbCk7XG4gICAgICAgIHN0LmFsdW1pbnVtID0gTWF0aC5tYXgoMCwgc3QuYWx1bWludW0gLSBjb3N0LmFsdW1pbnVtKTtcbiAgICAgICAgc3QucnViYmVyID0gTWF0aC5tYXgoMCwgc3QucnViYmVyIC0gY29zdC5ydWJiZXIpO1xuICAgICAgICBiYXkuYnVpbGRQcm9ncmVzcyA9IDA7XG4gICAgICAgIGJheS51bml0c0J1aWx0ICs9IDE7XG4gICAgICAgIHN0LnNjb3JlICs9IHNwZWMuc2NvcmVWYWx1ZTtcblxuICAgICAgICBpZiAoYmF5LnByb2R1Y3QgPT09ICdjYXInKSB7XG4gICAgICAgICAgc3QuY2Fyc0J1aWx0ICs9IDE7XG4gICAgICAgICAgc3QubW9yYWxlID0gTWF0aC5taW4oMTAwLCBzdC5tb3JhbGUgKyAyLjIpO1xuICAgICAgICB9IGVsc2UgaWYgKGJheS5wcm9kdWN0ID09PSAndHJ1Y2snKSB7XG4gICAgICAgICAgc3QudHJ1Y2tzQnVpbHQgKz0gMTtcbiAgICAgICAgICBzdC50b3RhbFdhclVuaXRzICs9IDE7XG4gICAgICAgICAgdGhpcy5jcmVkaXRDb252b3koJ3RydWNrJyk7XG4gICAgICAgIH0gZWxzZSBpZiAoYmF5LnByb2R1Y3QgPT09ICdib21iZXInKSB7XG4gICAgICAgICAgc3QuYm9tYmVyc0J1aWx0ICs9IDE7XG4gICAgICAgICAgc3QudG90YWxXYXJVbml0cyArPSAxO1xuICAgICAgICAgIHRoaXMuY3JlZGl0Q29udm95KCdib21iZXInKTtcbiAgICAgICAgfSBlbHNlIGlmIChiYXkucHJvZHVjdCA9PT0gJ3NoaXAnKSB7XG4gICAgICAgICAgc3Quc2hpcHNMYXVuY2hlZCArPSAxO1xuICAgICAgICAgIHN0LnRvdGFsV2FyVW5pdHMgKz0gMTtcbiAgICAgICAgICB0aGlzLmNyZWRpdENvbnZveSgnc2hpcCcpO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5lbWl0KCd1bml0LWNvbXBsZXRlZCcsIHtcbiAgICAgICAgICBiYXlJZDogYmF5LmlkLFxuICAgICAgICAgIHByb2R1Y3Q6IGJheS5wcm9kdWN0LFxuICAgICAgICAgIHRvdGFsV2FyVW5pdHM6IHN0LnRvdGFsV2FyVW5pdHMsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIEV2ZXJ5IDEwdGggd2FyIHVuaXQgdHJpZ2dlcnMgc3RydWN0dXJhbCBodWxsL2FpcmZyYW1lIGluc3BlY3Rpb24hXG4gICAgICAgIGlmIChzcGVjLndhclVuaXQgJiYgc3QudG90YWxXYXJVbml0cyA+IDAgJiYgc3QudG90YWxXYXJVbml0cyAlIDEwID09PSAwKSB7XG4gICAgICAgICAgdGhpcy50cmlnZ2VySW5zcGVjdGlvbihiYXkuaWQsIHNwZWMubGFiZWwsIHN0LnRvdGFsV2FyVW5pdHMpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgZWFybHkgZGVmZWF0IG9yIERlYyAxOTQzIGNhbXBhaWduIGNvbXBsZXRpb25cbiAgICBpZiAoc3QubW9yYWxlIDw9IDApIHtcbiAgICAgIHRoaXMuZmluaXNoQ2FtcGFpZ24oJ2RlZmVhdCcsICdIb21lLWZyb250IG1vcmFsZSBjb2xsYXBzZWQgdW5kZXIgZXhjZXNzaXZlIHJhdGlvbmluZyBhbmQgZmF0aWd1ZS4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHN0LnJlYWRpbmVzcyA8PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaENhbXBhaWduKCdkZWZlYXQnLCAnQWxsaWVkIGNvbnZveSBsaW5lcyBjb2xsYXBzZWQgZHVlIHRvIHNldmVyZSBwcm9kdWN0aW9uIGRlbGF5cy4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHN0Lm1vbnRoRmxvYXQgPj0gVE9UQUxfTU9OVEhTKSB7XG4gICAgICB0aGlzLnJlc29sdmVDdXJyZW50Q29udm95SWZEdWUoVE9UQUxfTU9OVEhTKTtcbiAgICAgIGNvbnN0IHdvbiA9IHN0LnJlYWRpbmVzcyA+PSA1MCAmJiBzdC5jb252b3lzRGVsaXZlcmVkID49IDM7XG4gICAgICBjb25zdCBzdW1tYXJ5ID0gd29uXG4gICAgICAgID8gJ0FtZXJpY2FuIGZhY3RvcmllcyBvdXRwcm9kdWNlZCB0aGUgQXhpcyEgTGliZXJ0eSBzaGlwcywgYm9tYmVycywgYW5kIHN1cHBseSBjb252b3lzIHR1cm5lZCB0aGUgdGlkZS4nXG4gICAgICAgIDogJzE5NDMgZW5kZWQgd2l0aCBrZXkgTGVuZC1MZWFzZSBjb252b3lzIGRlbGF5ZWQuIFJldG9vbCBlYXJsaWVyIGFuZCBleHBhbmQgRkVQQyBsYWJvciB0byBoaXQgcGVhayBvdXRwdXQuJztcbiAgICAgIHRoaXMuZmluaXNoQ2FtcGFpZ24od29uID8gJ3ZpY3RvcnknIDogJ2RlZmVhdCcsIHN1bW1hcnkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcsIHN0KTtcbiAgfVxuXG4gIHByaXZhdGUgb25Nb250aEFkdmFuY2VkKG1vbnRoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGU7XG5cbiAgICAvLyBIaXN0b3JpY2FsIG1pbGVzdG9uZXNcbiAgICBmb3IgKGNvbnN0IG1zIG9mIE1JTEVTVE9ORVMpIHtcbiAgICAgIGlmIChtcy5tb250aCA8PSBtb250aCAmJiAhdGhpcy50cmlnZ2VyZWRNaWxlc3RvbmVzLmhhcyhtcy5tb250aCkpIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyZWRNaWxlc3RvbmVzLmFkZChtcy5tb250aCk7XG4gICAgICAgIHN0LmFjdGl2ZURpc3BhdGNoID0gbXM7XG4gICAgICAgIHN0LmRpc3BhdGNoVGltZXIgPSA5LjU7XG4gICAgICAgIGlmIChtcy51bmxvY2tzRmVwYykge1xuICAgICAgICAgIHN0LmZlcGNVbmxvY2tlZCA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1zLmhhbHRzQ2l2aWxpYW5DYXJzKSB7XG4gICAgICAgICAgc3QuY2l2aWxpYW5BdXRvSGFsdGVkID0gdHJ1ZTtcbiAgICAgICAgICBmb3IgKGNvbnN0IGJheSBvZiBzdC5iYXlzKSB7XG4gICAgICAgICAgICBpZiAoYmF5LnByb2R1Y3QgPT09ICdjYXInICYmICFiYXkucmV0b29saW5nVG8pIHtcbiAgICAgICAgICAgICAgYmF5LnJldG9vbGluZ1RvID0gJ3RydWNrJztcbiAgICAgICAgICAgICAgYmF5LnJldG9vbFByb2dyZXNzID0gMDtcbiAgICAgICAgICAgICAgYmF5LmJ1aWxkUHJvZ3Jlc3MgPSAwO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLmVtaXQoJ21pbGVzdG9uZScsIG1zKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnJlc29sdmVDdXJyZW50Q29udm95SWZEdWUobW9udGgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVkaXRDb252b3kodHlwZTogJ3RydWNrJyB8ICdib21iZXInIHwgJ3NoaXAnKTogdm9pZCB7XG4gICAgY29uc3QgY29udm95ID0gdGhpcy5zdGF0ZS5hY3RpdmVDb252b3k7XG4gICAgaWYgKCFjb252b3kgfHwgY29udm95LmNvbXBsZXRlZCB8fCBjb252b3kubWlzc2VkKSByZXR1cm47XG5cbiAgICBpZiAodHlwZSA9PT0gJ3RydWNrJyAmJiBjb252b3kuZGVsaXZlcmVkVHJ1Y2tzIDwgY29udm95LnJlcXVpcmVkVHJ1Y2tzKSB7XG4gICAgICBjb252b3kuZGVsaXZlcmVkVHJ1Y2tzICs9IDE7XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSAnYm9tYmVyJyAmJiBjb252b3kuZGVsaXZlcmVkQm9tYmVycyA8IGNvbnZveS5yZXF1aXJlZEJvbWJlcnMpIHtcbiAgICAgIGNvbnZveS5kZWxpdmVyZWRCb21iZXJzICs9IDE7XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSAnc2hpcCcgJiYgY29udm95LmRlbGl2ZXJlZFNoaXBzIDwgY29udm95LnJlcXVpcmVkU2hpcHMpIHtcbiAgICAgIGNvbnZveS5kZWxpdmVyZWRTaGlwcyArPSAxO1xuICAgIH1cblxuICAgIGlmIChcbiAgICAgIGNvbnZveS5kZWxpdmVyZWRUcnVja3MgPj0gY29udm95LnJlcXVpcmVkVHJ1Y2tzICYmXG4gICAgICBjb252b3kuZGVsaXZlcmVkQm9tYmVycyA+PSBjb252b3kucmVxdWlyZWRCb21iZXJzICYmXG4gICAgICBjb252b3kuZGVsaXZlcmVkU2hpcHMgPj0gY29udm95LnJlcXVpcmVkU2hpcHNcbiAgICApIHtcbiAgICAgIHRoaXMuY29tcGxldGVDb252b3koY29udm95LCB0cnVlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlc29sdmVDdXJyZW50Q29udm95SWZEdWUobW9udGg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNvbnZveSA9IHRoaXMuc3RhdGUuYWN0aXZlQ29udm95O1xuICAgIGlmICghY29udm95IHx8IGNvbnZveS5jb21wbGV0ZWQgfHwgY29udm95Lm1pc3NlZCkgcmV0dXJuO1xuICAgIGlmIChtb250aCA+IGNvbnZveS5kdWVNb250aCkge1xuICAgICAgdGhpcy5jb21wbGV0ZUNvbnZveShjb252b3ksIGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlQ29udm95KGNvbnZveTogQ29udm95T3JkZXIsIHN1Y2Nlc3M6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAoc3VjY2Vzcykge1xuICAgICAgY29udm95LmNvbXBsZXRlZCA9IHRydWU7XG4gICAgICB0aGlzLnN0YXRlLmNvbnZveXNEZWxpdmVyZWQgKz0gMTtcbiAgICAgIHRoaXMuc3RhdGUucmVhZGluZXNzID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLnJlYWRpbmVzcyArIDEyKTtcbiAgICAgIHRoaXMuc3RhdGUubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLnN0YXRlLm1vcmFsZSArIDUpO1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAzNTA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnZveS5taXNzZWQgPSB0cnVlO1xuICAgICAgdGhpcy5zdGF0ZS5yZWFkaW5lc3MgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLnJlYWRpbmVzcyAtIDE0KTtcbiAgICAgIHRoaXMuc3RhdGUubW9yYWxlID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5tb3JhbGUgLSA2KTtcbiAgICB9XG5cbiAgICBjb25zdCBuZXh0ID0gdGhpcy5jb252b3lzLmZpbmQoKGMpID0+ICFjLmNvbXBsZXRlZCAmJiAhYy5taXNzZWQpID8/IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVDb252b3kgPSBuZXh0O1xuICAgIHRoaXMuZW1pdCgnY29udm95LXJlc29sdmVkJywgeyBjb252b3ksIHN1Y2Nlc3MgfSk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJJbnNwZWN0aW9uKGJheUlkOiBudW1iZXIsIHVuaXRMYWJlbDogc3RyaW5nLCB1bml0TnVtYmVyOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBmbGF3SW5kZXggPSAodW5pdE51bWJlciAvIDEwICsgYmF5SWQpICUgMztcbiAgICBjb25zdCB6b25lTmFtZXMgPSBbXG4gICAgICBbJ0JvdyBCdWxraGVhZCcsICdNaWRzaGlwIFdlbGQgU2VhbScsICdTdGVybiBSdWRkZXIgRnJhbWUnXSxcbiAgICAgIFsnUG9ydCBXaW5nIFNwYXInLCAnQ2VudGVyIEZ1c2VsYWdlIFJpdmV0cycsICdUYWlsIFN0YWJpbGl6ZXIgTW91bnQnXSxcbiAgICAgIFsnRnJvbnQgQXhsZSBXZWxkJywgJ0NoYXNzaXMgRnJhbWUgUmFpbCcsICdSZWFyIENhcmdvIEhpdGNoJ10sXG4gICAgXTtcbiAgICBjb25zdCBzZXRJZHggPSB1bml0TGFiZWwuaW5jbHVkZXMoJ1NoaXAnKSA/IDAgOiB1bml0TGFiZWwuaW5jbHVkZXMoJ0JvbWJlcicpID8gMSA6IDI7XG4gICAgY29uc3QgbGFiZWxzID0gem9uZU5hbWVzW3NldElkeF07XG5cbiAgICBjb25zdCBjaGFsbGVuZ2U6IEluc3BlY3Rpb25DaGFsbGVuZ2UgPSB7XG4gICAgICB1bml0TnVtYmVyLFxuICAgICAgdW5pdExhYmVsLFxuICAgICAgYmF5SWQsXG4gICAgICB6b25lczogbGFiZWxzLm1hcCgobGFiZWwsIGlkeCkgPT4gKHtcbiAgICAgICAgaWQ6IGlkeCxcbiAgICAgICAgbGFiZWwsXG4gICAgICAgIHJlYWRpbmc6IGlkeCA9PT0gZmxhd0luZGV4ID8gJ0ZSQUNUVVJFIERFVEVDVEVEJyA6ICdTRUFNIElOVEVHUklUWSBPSycsXG4gICAgICAgIGlzRmxhd2VkOiBpZHggPT09IGZsYXdJbmRleCxcbiAgICAgIH0pKSxcbiAgICB9O1xuXG4gICAgdGhpcy5zdGF0ZS5wZW5kaW5nSW5zcGVjdGlvbiA9IGNoYWxsZW5nZTtcbiAgICB0aGlzLmVtaXQoJ2luc3BlY3Rpb24tdHJpZ2dlcmVkJywgY2hhbGxlbmdlKTtcbiAgfVxuXG4gIHByaXZhdGUgcmViYWxhbmNlV29ya2VycyhzdDogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgbGV0IHJlbWFpbmluZyA9IHN0LnRyYWluZWRXb3JrZXJzO1xuICAgIC8vIFByaW9yaXRpemUgd2FyLXVuaXQgYmF5cyBmaXJzdCwgdGhlbiByZXRvb2xpbmcgYmF5cywgdGhlbiBkZXBvdC9jYXJzXG4gICAgY29uc3Qgc29ydGVkID0gWy4uLnN0LmJheXNdLnNvcnQoKGEsIGIpID0+IHtcbiAgICAgIGNvbnN0IGFXYXIgPSBQUk9EVUNUU1thLnJldG9vbGluZ1RvID8/IGEucHJvZHVjdF0ud2FyVW5pdCA/IDEgOiAwO1xuICAgICAgY29uc3QgYldhciA9IFBST0RVQ1RTW2IucmV0b29saW5nVG8gPz8gYi5wcm9kdWN0XS53YXJVbml0ID8gMSA6IDA7XG4gICAgICByZXR1cm4gYldhciAtIGFXYXI7XG4gICAgfSk7XG5cbiAgICBmb3IgKGNvbnN0IGJheSBvZiBzb3J0ZWQpIHtcbiAgICAgIGNvbnN0IHRhcmdldFByb2QgPSBiYXkucmV0b29saW5nVG8gPz8gYmF5LnByb2R1Y3Q7XG4gICAgICBjb25zdCBuZWVkZWQgPSBQUk9EVUNUU1t0YXJnZXRQcm9kXS53b3JrZXJzTmVlZGVkO1xuICAgICAgYmF5LndvcmtlcnNOZWVkZWQgPSBuZWVkZWQ7XG4gICAgICBjb25zdCBhc3NpZ24gPSBNYXRoLm1pbihuZWVkZWQsIHJlbWFpbmluZyk7XG4gICAgICBiYXkuYXNzaWduZWRXb3JrZXJzID0gYXNzaWduO1xuICAgICAgcmVtYWluaW5nIC09IGFzc2lnbjtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaENhbXBhaWduKG91dGNvbWU6ICd2aWN0b3J5JyB8ICdkZWZlYXQnLCBzdW1tYXJ5OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGU7XG4gICAgc3Quc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICBzdC5vdXRjb21lID0gb3V0Y29tZTtcbiAgICBzdC5vdXRjb21lU3VtbWFyeSA9IHN1bW1hcnk7XG5cbiAgICBjb25zdCB0b3RhbFNjb3JlID0gc3Quc2NvcmUgKyBNYXRoLnJvdW5kKHN0LnJlYWRpbmVzcyAqIDEwICsgc3QubW9yYWxlICogNSk7XG4gICAgc3Quc2NvcmUgPSB0b3RhbFNjb3JlO1xuXG4gICAgaWYgKG91dGNvbWUgPT09ICdkZWZlYXQnKSB7XG4gICAgICBzdC5ncmFkZSA9IHN0LmNvbnZveXNEZWxpdmVyZWQgPj0gMiA/ICdDJyA6ICdEJztcbiAgICB9IGVsc2UgaWYgKHN0LmNvbnZveXNEZWxpdmVyZWQgPj0gNSAmJiBzdC5yZWFkaW5lc3MgPj0gODUgJiYgc3QubW9yYWxlID49IDY1KSB7XG4gICAgICBzdC5ncmFkZSA9ICdTJztcbiAgICB9IGVsc2UgaWYgKHN0LmNvbnZveXNEZWxpdmVyZWQgPj0gNCAmJiBzdC5yZWFkaW5lc3MgPj0gNzApIHtcbiAgICAgIHN0LmdyYWRlID0gJ0EnO1xuICAgIH0gZWxzZSB7XG4gICAgICBzdC5ncmFkZSA9ICdCJztcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ2dhbWVvdmVyJywgc3QpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGUtY2hhbmdlZCcsIHN0KTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEluZHVzdHJpYWxBdWRpbyB9IGZyb20gJy4uL2F1ZGlvL3NmeCc7XG5pbXBvcnQgeyBCQVlfQ09ORklHUywgTU9OVEhTLCBQUk9EVUNUUyB9IGZyb20gJy4uL2NvbmZpZyc7XG5pbXBvcnQgeyBBcnNlbmFsU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB7IEluc3BlY3Rpb25DaGFsbGVuZ2UsIFBlcnNpc3RlZFJlY29yZCwgUHJvZHVjdFR5cGUsIFNpbXVsYXRpb25TdGF0ZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogQXJzZW5hbFNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEluZHVzdHJpYWxBdWRpbztcblxuICAvLyBET00gcmVmZXJlbmNlc1xuICBwcml2YXRlIGh1ZFJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJvb3QnKSE7XG4gIHByaXZhdGUgdGl0bGVNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1tb2RhbCcpITtcbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHRpdGxlQmVzdFJlY29yZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1iZXN0LXJlY29yZCcpITtcblxuICBwcml2YXRlIGRhdGVEaXNwbGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RhdGUtZGlzcGxheScpITtcbiAgcHJpdmF0ZSBzaGlmdEluZGljYXRvciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaGlmdC1pbmRpY2F0b3InKSE7XG4gIHByaXZhdGUgYnRuUGF1c2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3BlZWQxeCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQtMXgnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZDJ4ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZC0yeCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGZsaXBTaGlwcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmbGlwLXNoaXBzJykhO1xuICBwcml2YXRlIGZsaXBCb21iZXJzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZsaXAtYm9tYmVycycpITtcbiAgcHJpdmF0ZSBmbGlwVHJ1Y2tzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZsaXAtdHJ1Y2tzJykhO1xuICBwcml2YXRlIGZsaXBSZWFkaW5lc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmxpcC1yZWFkaW5lc3MnKSE7XG5cbiAgcHJpdmF0ZSByZXNTdGVlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtc3RlZWwnKSE7XG4gIHByaXZhdGUgcmVzQWx1bWludW0gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLWFsdW1pbnVtJykhO1xuICBwcml2YXRlIHJlc1J1YmJlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtcnViYmVyJykhO1xuICBwcml2YXRlIHJlc1dvcmtlcnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzLXdvcmtlcnMnKSE7XG4gIHByaXZhdGUgcmVzTW9yYWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1tb3JhbGUnKSE7XG5cbiAgcHJpdmF0ZSBjb252b3lOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnZveS1uYW1lJykhO1xuICBwcml2YXRlIGNvbnZveVF1b3RhVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb252b3ktcXVvdGEtdGV4dCcpITtcbiAgcHJpdmF0ZSBjb252b3lUaW1lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb252b3ktdGltZXInKSE7XG5cbiAgcHJpdmF0ZSBkaXNwYXRjaEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNwYXRjaC1iYW5uZXInKSE7XG4gIHByaXZhdGUgZGlzcGF0Y2hUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNwYXRjaC10aXRsZScpITtcbiAgcHJpdmF0ZSBkaXNwYXRjaEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzcGF0Y2gtYm9keScpITtcblxuICBwcml2YXRlIGJheURyYXdlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXktZHJhd2VyJykhO1xuICBwcml2YXRlIGRyYXdlckJheU5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHJhd2VyLWJheS1uYW1lJykhO1xuICBwcml2YXRlIGRyYXdlckxpbmVOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RyYXdlci1saW5lLW5hbWUnKSE7XG4gIHByaXZhdGUgZHJhd2VyU3RhZmYgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZHJhd2VyLXN0YWZmJykhO1xuICBwcml2YXRlIGRyYXdlckVmZiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcmF3ZXItZWZmJykhO1xuICBwcml2YXRlIGRyYXdlclByb2dyZXNzRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkcmF3ZXItcHJvZ3Jlc3MtZmlsbCcpITtcbiAgcHJpdmF0ZSBkcmF3ZXJQcm9ncmVzc0xhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RyYXdlci1wcm9ncmVzcy1sYWJlbCcpITtcbiAgcHJpdmF0ZSBkcmF3ZXJVbml0c0J1aWx0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RyYXdlci11bml0cy1idWlsdCcpITtcbiAgcHJpdmF0ZSBkcmF3ZXJSZXRvb2xMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RyYXdlci1yZXRvb2wtbGlzdCcpITtcbiAgcHJpdmF0ZSBidG5DbG9zZURyYXdlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtZHJhd2VyJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5TY3JhcERyaXZlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zY3JhcC1kcml2ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blRyYWluV2VsZGVycyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHJhaW4td2VsZGVycycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkZlcGMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWZlcGMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SYXRpb25MaWdodCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmF0aW9uLWxpZ2h0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmF0aW9uU3RkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yYXRpb24tc3RkJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmF0aW9uU3RyaWN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yYXRpb24tc3RyaWN0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTmlnaHRTaGlmdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbmlnaHQtc2hpZnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGluc3BlY3Rpb25Nb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwZWN0aW9uLW1vZGFsJykhO1xuICBwcml2YXRlIGluc3BlY3RIZWFkaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3BlY3QtaGVhZGluZycpITtcbiAgcHJpdmF0ZSBpbnNwZWN0Wm9uZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcGVjdC16b25lcycpITtcblxuICBwcml2YXRlIGdhbWVvdmVyTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItbW9kYWwnKSE7XG4gIHByaXZhdGUgZ2FtZW92ZXJUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci10aXRsZScpITtcbiAgcHJpdmF0ZSBnYW1lb3ZlckdyYWRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLWdyYWRlJykhO1xuICBwcml2YXRlIGdhbWVvdmVyU3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1zdW1tYXJ5JykhO1xuICBwcml2YXRlIGdvQ29udm95cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1jb252b3lzJykhO1xuICBwcml2YXRlIGdvU2hpcHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tc2hpcHMnKSE7XG4gIHByaXZhdGUgZ29Cb21iZXJzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWJvbWJlcnMnKSE7XG4gIHByaXZhdGUgZ29UcnVja3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tdHJ1Y2tzJykhO1xuICBwcml2YXRlIGdvUmVhZGluZXNzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLXJlYWRpbmVzcycpITtcbiAgcHJpdmF0ZSBnb01vcmFsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1tb3JhbGUnKSE7XG4gIHByaXZhdGUgYnRuUGxheUFnYWluID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWFnYWluJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBsYXN0UmVuZGVyZWREcmF3ZXJCYXk6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RSZW5kZXJlZERyYXdlclByb2R1Y3Q6IHN0cmluZyA9ICcnO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogQXJzZW5hbFNpbXVsYXRpb24sIGF1ZGlvOiBJbmR1c3RyaWFsQXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gIH1cblxuICBwdWJsaWMgZW5hYmxlU3RhcnRCdXR0b24ocmVjb3JkOiBQZXJzaXN0ZWRSZWNvcmQpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdTVEFSVCBNT0JJTElaQVRJT04nO1xuICAgIGlmIChyZWNvcmQuYmVzdFNjb3JlID4gMCkge1xuICAgICAgdGhpcy50aXRsZUJlc3RSZWNvcmQuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnRpdGxlQmVzdFJlY29yZC50ZXh0Q29udGVudCA9IGBCRVNUIEFVRElUOiBHUkFERSAke3JlY29yZC5iZXN0R3JhZGV9IFx1MjAyMiAke3JlY29yZC5iZXN0U2NvcmV9IFBUUyBcdTIwMjIgJHtyZWNvcmQuY2FtcGFpZ25zV29ufSBXSU5TYDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRIYW5kbGVyID0gKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQpIHJldHVybjtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNvbnZveUJlbGwodHJ1ZSk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0NhbXBhaWduKCk7XG4gICAgfTtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgc3RhcnRIYW5kbGVyKTtcblxuICAgIHRoaXMuYnRuUGxheUFnYWluLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q29udm95QmVsbCh0cnVlKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3Q2FtcGFpZ24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlVaUNsaWNrKCk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVQYXVzZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TcGVlZDF4LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5VWlDbGljaygpO1xuICAgICAgdGhpcy5zaW0uc2V0U3BlZWQoMSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNwZWVkMnguYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlVaUNsaWNrKCk7XG4gICAgICB0aGlzLnNpbS5zZXRTcGVlZCgyKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNsb3NlRHJhd2VyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5VWlDbGljaygpO1xuICAgICAgdGhpcy5zaW0uc2VsZWN0QmF5KG51bGwpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TY3JhcERyaXZlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgaWYgKHRoaXMuc2ltLnRyaWdnZXJTY3JhcERyaXZlKCkpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2NyYXBEcml2ZSgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idG5UcmFpbldlbGRlcnMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBpZiAodGhpcy5zaW0udHJhaW5XZWxkZXJzKCkpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5Uml2ZXQoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRmVwYy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGlmICh0aGlzLnNpbS5lbmFjdEZlcGMoKSkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTY3JhcERyaXZlKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJhdGlvbkxpZ2h0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5VWlDbGljaygpO1xuICAgICAgdGhpcy5zaW0uc2V0UmF0aW9uTGV2ZWwoJ2xpZ2h0Jyk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5SYXRpb25TdGQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlVaUNsaWNrKCk7XG4gICAgICB0aGlzLnNpbS5zZXRSYXRpb25MZXZlbCgnc3RhbmRhcmQnKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0blJhdGlvblN0cmljdC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVVpQ2xpY2soKTtcbiAgICAgIHRoaXMuc2ltLnNldFJhdGlvbkxldmVsKCdzdHJpY3QnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTmlnaHRTaGlmdC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVVpQ2xpY2soKTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZU5pZ2h0U2hpZnRzKCk7XG4gICAgfSk7XG5cbiAgICAvLyBTaW11bGF0aW9uIGV2ZW50cyAtPiBBdWRpbyArIE1vZGFsc1xuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZS1jaGFuZ2VkJywgKHN0KSA9PiB0aGlzLnJlbmRlcihzdCkpO1xuXG4gICAgdGhpcy5zaW0ub24oJ3JldG9vbC1zdGFydGVkJywgKCkgPT4gdGhpcy5hdWRpby5wbGF5UmV0b29sQ2xhbmsoKSk7XG4gICAgdGhpcy5zaW0ub24oJ3JldG9vbC1maW5pc2hlZCcsICgpID0+IHRoaXMuYXVkaW8ucGxheVJpdmV0KCkpO1xuICAgIHRoaXMuc2ltLm9uKCd1bml0LWNvbXBsZXRlZCcsICh7IHByb2R1Y3QgfSkgPT4ge1xuICAgICAgaWYgKHByb2R1Y3QgPT09ICdzaGlwJykgdGhpcy5hdWRpby5wbGF5U2hpcEhvcm4oKTtcbiAgICAgIGVsc2UgaWYgKHByb2R1Y3QgPT09ICdib21iZXInIHx8IHByb2R1Y3QgPT09ICd0cnVjaycpIHRoaXMuYXVkaW8ucGxheVJpdmV0KCk7XG4gICAgfSk7XG4gICAgdGhpcy5zaW0ub24oJ2NvbnZveS1yZXNvbHZlZCcsICh7IHN1Y2Nlc3MgfSkgPT4gdGhpcy5hdWRpby5wbGF5Q29udm95QmVsbChzdWNjZXNzKSk7XG4gICAgdGhpcy5zaW0ub24oJ2luc3BlY3Rpb24tdHJpZ2dlcmVkJywgKGNoYWxsZW5nZSkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q29udm95QmVsbChmYWxzZSk7XG4gICAgICB0aGlzLnNob3dJbnNwZWN0aW9uTW9kYWwoY2hhbGxlbmdlKTtcbiAgICB9KTtcbiAgICB0aGlzLnNpbS5vbignaW5zcGVjdGlvbi1yZXNvbHZlZCcsICh7IHBhc3NlZCB9KSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlJbnNwZWN0aW9uU3RhbXAocGFzc2VkKTtcbiAgICAgIHRoaXMuaW5zcGVjdGlvbk1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuICAgIHRoaXMuc2ltLm9uKCdnYW1lb3ZlcicsIChzdCkgPT4gdGhpcy5zaG93R2FtZU92ZXJNb2RhbChzdCkpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJGbGlwQ291bnRlcihjb250YWluZXI6IEhUTUxFbGVtZW50LCB2YWx1ZTogbnVtYmVyLCBkaWdpdHM6IG51bWJlciwgYWNjZW50Q2xhc3MgPSAnJyk6IHZvaWQge1xuICAgIGNvbnN0IHN0ciA9IFN0cmluZyhNYXRoLm1heCgwLCBNYXRoLnJvdW5kKHZhbHVlKSkpLnBhZFN0YXJ0KGRpZ2l0cywgJzAnKTtcbiAgICBpZiAoY29udGFpbmVyLmRhdGFzZXQudmFsID09PSBzdHIpIHJldHVybjtcbiAgICBjb250YWluZXIuZGF0YXNldC52YWwgPSBzdHI7XG4gICAgY29udGFpbmVyLmlubmVySFRNTCA9IHN0clxuICAgICAgLnNwbGl0KCcnKVxuICAgICAgLm1hcCgoY2gpID0+IGA8c3BhbiBjbGFzcz1cImZsaXAtY2FyZCAke2FjY2VudENsYXNzfVwiPiR7Y2h9PC9zcGFuPmApXG4gICAgICAuam9pbignJyk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0OiBTaW11bGF0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBpc1BsYXlpbmcgPSBzdC5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICB0aGlzLnRpdGxlTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc3Quc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLmh1ZFJvb3QuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgaWYgKHN0LnNjcmVlbiAhPT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5nYW1lb3Zlck1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgICBpZiAoIWlzUGxheWluZykgcmV0dXJuO1xuXG4gICAgLy8gRGF0ZSAmIERheS9OaWdodCBTaGlmdFxuICAgIHRoaXMuZGF0ZURpc3BsYXkudGV4dENvbnRlbnQgPSBgJHtNT05USFNbc3QubW9udGhJbmRleF19ICR7c3QueWVhcn1gO1xuICAgIGlmIChzdC5pc05pZ2h0KSB7XG4gICAgICB0aGlzLnNoaWZ0SW5kaWNhdG9yLnRleHRDb250ZW50ID0gc3QubmlnaHRTaGlmdHNBY3RpdmUgPyAnXHUyNjA1IDI0SCBTUE9UTElHSFRTJyA6ICdOSUdIVCAoU0xPVyknO1xuICAgICAgdGhpcy5zaGlmdEluZGljYXRvci5zdHlsZS5jb2xvciA9IHN0Lm5pZ2h0U2hpZnRzQWN0aXZlID8gJyNGN0NENzInIDogJyM3RTkyQUQnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNoaWZ0SW5kaWNhdG9yLnRleHRDb250ZW50ID0gJ0RBWSBTSElGVCc7XG4gICAgICB0aGlzLnNoaWZ0SW5kaWNhdG9yLnN0eWxlLmNvbG9yID0gJyM1NkI0RTknO1xuICAgIH1cblxuICAgIC8vIFBsYXliYWNrIGNvbnRyb2xzXG4gICAgdGhpcy5idG5QYXVzZS50ZXh0Q29udGVudCA9IHN0LnBhdXNlZCA/ICdcdTI1QjYnIDogJ1x1Mjc1QVx1Mjc1QSc7XG4gICAgdGhpcy5idG5QYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzdC5wYXVzZWQpO1xuICAgIHRoaXMuYnRuU3BlZWQxeC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCAhc3QucGF1c2VkICYmIHN0LnNwZWVkID09PSAxKTtcbiAgICB0aGlzLmJ0blNwZWVkMnguY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgIXN0LnBhdXNlZCAmJiBzdC5zcGVlZCA9PT0gMik7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuXG4gICAgLy8gTWVjaGFuaWNhbCBmbGlwLXN0eWxlIGNvdW50ZXJzXG4gICAgdGhpcy5yZW5kZXJGbGlwQ291bnRlcih0aGlzLmZsaXBTaGlwcywgc3Quc2hpcHNMYXVuY2hlZCwgMiwgJ2FjY2VudC1nb2xkJyk7XG4gICAgdGhpcy5yZW5kZXJGbGlwQ291bnRlcih0aGlzLmZsaXBCb21iZXJzLCBzdC5ib21iZXJzQnVpbHQsIDIpO1xuICAgIHRoaXMucmVuZGVyRmxpcENvdW50ZXIodGhpcy5mbGlwVHJ1Y2tzLCBzdC50cnVja3NCdWlsdCwgMik7XG4gICAgdGhpcy5yZW5kZXJGbGlwQ291bnRlcihcbiAgICAgIHRoaXMuZmxpcFJlYWRpbmVzcyxcbiAgICAgIHN0LnJlYWRpbmVzcyxcbiAgICAgIDIsXG4gICAgICBzdC5yZWFkaW5lc3MgPCA0MCA/ICdhY2NlbnQtY3JpbXNvbicgOiAnYWNjZW50LWdvbGQnXG4gICAgKTtcblxuICAgIC8vIFN0b2NrcGlsZXMgJiBXb3JrZm9yY2VcbiAgICB0aGlzLnJlc1N0ZWVsLnRleHRDb250ZW50ID0gU3RyaW5nKE1hdGguZmxvb3Ioc3Quc3RlZWwpKTtcbiAgICB0aGlzLnJlc1N0ZWVsLmNsYXNzTmFtZSA9IGByZXMtdmFsICR7c3Quc3RlZWwgPCAzMCA/ICdsb3cnIDogJyd9YDtcbiAgICB0aGlzLnJlc0FsdW1pbnVtLnRleHRDb250ZW50ID0gU3RyaW5nKE1hdGguZmxvb3Ioc3QuYWx1bWludW0pKTtcbiAgICB0aGlzLnJlc0FsdW1pbnVtLmNsYXNzTmFtZSA9IGByZXMtdmFsICR7c3QuYWx1bWludW0gPCAyMCA/ICdsb3cnIDogJyd9YDtcbiAgICB0aGlzLnJlc1J1YmJlci50ZXh0Q29udGVudCA9IFN0cmluZyhNYXRoLmZsb29yKHN0LnJ1YmJlcikpO1xuICAgIHRoaXMucmVzUnViYmVyLmNsYXNzTmFtZSA9IGByZXMtdmFsICR7c3QucnViYmVyIDwgMTUgPyAnbG93JyA6ICcnfWA7XG4gICAgdGhpcy5yZXNXb3JrZXJzLnRleHRDb250ZW50ID0gYCR7c3QudHJhaW5lZFdvcmtlcnN9LyR7c3QubWF4V29ya2Vyc31gO1xuICAgIHRoaXMucmVzTW9yYWxlLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChzdC5tb3JhbGUpfSVgO1xuICAgIHRoaXMucmVzTW9yYWxlLmNsYXNzTmFtZSA9IGByZXMtdmFsICR7c3QubW9yYWxlIDwgMzUgPyAnbG93JyA6IHN0Lm1vcmFsZSA+PSA2NSA/ICdnb29kJyA6ICdnb2xkJ31gO1xuXG4gICAgLy8gQWN0aXZlIENvbnZveSBCYXJcbiAgICBpZiAoc3QuYWN0aXZlQ29udm95KSB7XG4gICAgICBjb25zdCBjID0gc3QuYWN0aXZlQ29udm95O1xuICAgICAgdGhpcy5jb252b3lOYW1lLnRleHRDb250ZW50ID0gYy50aXRsZTtcbiAgICAgIGNvbnN0IHBhcnRzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgaWYgKGMucmVxdWlyZWRUcnVja3MgPiAwKSBwYXJ0cy5wdXNoKGBUcnVja3MgJHtjLmRlbGl2ZXJlZFRydWNrc30vJHtjLnJlcXVpcmVkVHJ1Y2tzfWApO1xuICAgICAgaWYgKGMucmVxdWlyZWRCb21iZXJzID4gMCkgcGFydHMucHVzaChgQm9tYmVycyAke2MuZGVsaXZlcmVkQm9tYmVyc30vJHtjLnJlcXVpcmVkQm9tYmVyc31gKTtcbiAgICAgIGlmIChjLnJlcXVpcmVkU2hpcHMgPiAwKSBwYXJ0cy5wdXNoKGBTaGlwcyAke2MuZGVsaXZlcmVkU2hpcHN9LyR7Yy5yZXF1aXJlZFNoaXBzfWApO1xuICAgICAgdGhpcy5jb252b3lRdW90YVRleHQudGV4dENvbnRlbnQgPSBwYXJ0cy5qb2luKCcgXHUyMDIyICcpO1xuICAgICAgY29uc3QgbW9udGhzTGVmdCA9IE1hdGgubWF4KDAsIGMuZHVlTW9udGggLSBzdC5jdXJyZW50TW9udGggKyAxKTtcbiAgICAgIHRoaXMuY29udm95VGltZXIudGV4dENvbnRlbnQgPSBgRFVFOiAke21vbnRoc0xlZnR9IE1PYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jb252b3lOYW1lLnRleHRDb250ZW50ID0gJ0FMTCBDT05WT1lTIE1FVCc7XG4gICAgICB0aGlzLmNvbnZveVF1b3RhVGV4dC50ZXh0Q29udGVudCA9ICdQZWFrIExlbmQtTGVhc2UgU3VycGx1cyEnO1xuICAgICAgdGhpcy5jb252b3lUaW1lci50ZXh0Q29udGVudCA9ICdPTiBTQ0hFRFVMRSc7XG4gICAgfVxuXG4gICAgLy8gSGlzdG9yaWNhbCBEaXNwYXRjaCBUZWxlZ3JhcGhcbiAgICBpZiAoc3QuYWN0aXZlRGlzcGF0Y2ggJiYgc3QuZGlzcGF0Y2hUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuZGlzcGF0Y2hCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmRpc3BhdGNoVGl0bGUudGV4dENvbnRlbnQgPSBzdC5hY3RpdmVEaXNwYXRjaC50aXRsZTtcbiAgICAgIHRoaXMuZGlzcGF0Y2hCb2R5LnRleHRDb250ZW50ID0gc3QuYWN0aXZlRGlzcGF0Y2guYm9keTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5kaXNwYXRjaEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBCb3R0b20gQ29tbWFuZCBCYXJcbiAgICBpZiAoc3Quc2NyYXBEcml2ZUNvb2xkb3duID4gMCkge1xuICAgICAgdGhpcy5idG5TY3JhcERyaXZlLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYnRuU2NyYXBEcml2ZS50ZXh0Q29udGVudCA9IGBcdTI2OTkgU2NyYXAgRHJpdmUgKCR7TWF0aC5jZWlsKHN0LnNjcmFwRHJpdmVDb29sZG93bil9cylgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJ0blNjcmFwRHJpdmUuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuYnRuU2NyYXBEcml2ZS50ZXh0Q29udGVudCA9ICdcdTI2OTkgSXJvbiAmIFRpcmUgRHJpdmUnO1xuICAgIH1cblxuICAgIGlmIChzdC50cmFpbmVkV29ya2VycyA+PSBzdC5tYXhXb3JrZXJzKSB7XG4gICAgICB0aGlzLmJ0blRyYWluV2VsZGVycy5kaXNhYmxlZCA9IHRydWU7XG4gICAgICB0aGlzLmJ0blRyYWluV2VsZGVycy50ZXh0Q29udGVudCA9ICdcdTI2MDUgQ3JldyBGdWxsIChFeHBhbmQgRkVQQyknO1xuICAgIH0gZWxzZSBpZiAoc3QudHJhaW5Xb3JrZXJDb29sZG93biA+IDApIHtcbiAgICAgIHRoaXMuYnRuVHJhaW5XZWxkZXJzLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYnRuVHJhaW5XZWxkZXJzLnRleHRDb250ZW50ID0gYFx1MjYwNSBUcmFpbmluZyAoJHtNYXRoLmNlaWwoc3QudHJhaW5Xb3JrZXJDb29sZG93bil9cylgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJ0blRyYWluV2VsZGVycy5kaXNhYmxlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5idG5UcmFpbldlbGRlcnMudGV4dENvbnRlbnQgPSAnXHUyNjA1IFRyYWluIFdlbGRlcnMgKCszKSc7XG4gICAgfVxuXG4gICAgaWYgKHN0LmZlcGNMZXZlbCA+PSAyKSB7XG4gICAgICB0aGlzLmJ0bkZlcGMuZGlzYWJsZWQgPSB0cnVlO1xuICAgICAgdGhpcy5idG5GZXBjLnRleHRDb250ZW50ID0gJ1x1MjYwNSBGRVBDIE1heGVkJztcbiAgICAgIHRoaXMuYnRuRmVwYy5jbGFzc0xpc3QuYWRkKCdhY3RpdmUnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5idG5GZXBjLmRpc2FibGVkID0gZmFsc2U7XG4gICAgICB0aGlzLmJ0bkZlcGMuY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgICB0aGlzLmJ0bkZlcGMudGV4dENvbnRlbnQgPSBzdC5mZXBjTGV2ZWwgPT09IDAgPyAnXHUyNjA1IEVuYWN0IEZFUEMgKCs2IENhcCknIDogJ1x1MjYwNSBFeHBhbmQgRkVQQyBJSSAoKzYgQ2FwKSc7XG4gICAgfVxuXG4gICAgdGhpcy5idG5SYXRpb25MaWdodC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzdC5yYXRpb25MZXZlbCA9PT0gJ2xpZ2h0Jyk7XG4gICAgdGhpcy5idG5SYXRpb25TdGQuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc3QucmF0aW9uTGV2ZWwgPT09ICdzdGFuZGFyZCcpO1xuICAgIHRoaXMuYnRuUmF0aW9uU3RyaWN0LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHN0LnJhdGlvbkxldmVsID09PSAnc3RyaWN0Jyk7XG5cbiAgICB0aGlzLmJ0bk5pZ2h0U2hpZnQuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc3QubmlnaHRTaGlmdHNBY3RpdmUpO1xuICAgIHRoaXMuYnRuTmlnaHRTaGlmdC50ZXh0Q29udGVudCA9IHN0Lm5pZ2h0U2hpZnRzQWN0aXZlID8gJ1x1MjYwMCAyNEggU2hpZnRzOiBPTicgOiAnXHUyNjAwIDI0SCBTaGlmdHM6IE9GRic7XG5cbiAgICAvLyBCYXkgSW5zcGVjdG9yIERyYXdlclxuICAgIHRoaXMucmVuZGVyQmF5RHJhd2VyKHN0KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQmF5RHJhd2VyKHN0OiBTaW11bGF0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICBpZiAoc3Quc2VsZWN0ZWRCYXlJZCA9PT0gbnVsbCkge1xuICAgICAgdGhpcy5iYXlEcmF3ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmxhc3RSZW5kZXJlZERyYXdlckJheSA9IG51bGw7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgYmF5ID0gc3QuYmF5c1tzdC5zZWxlY3RlZEJheUlkXTtcbiAgICBjb25zdCBjZmcgPSBCQVlfQ09ORklHU1tzdC5zZWxlY3RlZEJheUlkXTtcbiAgICBpZiAoIWJheSB8fCAhY2ZnKSByZXR1cm47XG5cbiAgICB0aGlzLmJheURyYXdlci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmRyYXdlckJheU5hbWUudGV4dENvbnRlbnQgPSBiYXkubmFtZTtcbiAgICB0aGlzLmRyYXdlckxpbmVOYW1lLnRleHRDb250ZW50ID0gYmF5LnJldG9vbGluZ1RvXG4gICAgICA/IGBSZXRvb2xpbmcgXHUyMTkyICR7UFJPRFVDVFNbYmF5LnJldG9vbGluZ1RvXS5sYWJlbH1gXG4gICAgICA6IFBST0RVQ1RTW2JheS5wcm9kdWN0XS5sYWJlbDtcbiAgICB0aGlzLmRyYXdlclN0YWZmLnRleHRDb250ZW50ID0gYCR7YmF5LmFzc2lnbmVkV29ya2Vyc30gLyAke2JheS53b3JrZXJzTmVlZGVkfSBXZWxkZXJzYDtcbiAgICB0aGlzLmRyYXdlckVmZi50ZXh0Q29udGVudCA9IGJheS5zdGFsbGVkUmVhc29uXG4gICAgICA/IGJheS5zdGFsbGVkUmVhc29uXG4gICAgICA6IGAke01hdGgucm91bmQoYmF5LmVmZmljaWVuY3kgKiAxMDApfSVgO1xuXG4gICAgY29uc3QgcGN0ID0gTWF0aC5yb3VuZCgoYmF5LnJldG9vbGluZ1RvID8gYmF5LnJldG9vbFByb2dyZXNzIDogYmF5LmJ1aWxkUHJvZ3Jlc3MpICogMTAwKTtcbiAgICB0aGlzLmRyYXdlclByb2dyZXNzRmlsbC5zdHlsZS53aWR0aCA9IGAke3BjdH0lYDtcbiAgICB0aGlzLmRyYXdlclByb2dyZXNzRmlsbC5jbGFzc0xpc3QudG9nZ2xlKCdyZXRvb2wnLCBiYXkucmV0b29saW5nVG8gIT09IG51bGwpO1xuICAgIHRoaXMuZHJhd2VyUHJvZ3Jlc3NMYWJlbC50ZXh0Q29udGVudCA9IGJheS5yZXRvb2xpbmdUbyA/ICdSZXRvb2xpbmcgQmx1ZXByaW50JyA6ICdBc3NlbWJseSBMaW5lJztcbiAgICB0aGlzLmRyYXdlclVuaXRzQnVpbHQudGV4dENvbnRlbnQgPSBgJHtiYXkudW5pdHNCdWlsdH0gQnVpbHRgO1xuXG4gICAgY29uc3Qgc3RhdGVTaWduYXR1cmUgPSBgJHtiYXkuaWR9OiR7YmF5LnByb2R1Y3R9OiR7YmF5LnJldG9vbGluZ1RvID8/ICcnfToke3N0LmNpdmlsaWFuQXV0b0hhbHRlZH1gO1xuICAgIGlmICh0aGlzLmxhc3RSZW5kZXJlZERyYXdlckJheSAhPT0gYmF5LmlkIHx8IHRoaXMubGFzdFJlbmRlcmVkRHJhd2VyUHJvZHVjdCAhPT0gc3RhdGVTaWduYXR1cmUpIHtcbiAgICAgIHRoaXMubGFzdFJlbmRlcmVkRHJhd2VyQmF5ID0gYmF5LmlkO1xuICAgICAgdGhpcy5sYXN0UmVuZGVyZWREcmF3ZXJQcm9kdWN0ID0gc3RhdGVTaWduYXR1cmU7XG4gICAgICB0aGlzLmRyYXdlclJldG9vbExpc3QuaW5uZXJIVE1MID0gJyc7XG5cbiAgICAgIGZvciAoY29uc3QgcHJvZElkIG9mIGNmZy5hbGxvd2VkUHJvZHVjdHMpIHtcbiAgICAgICAgY29uc3Qgc3BlYyA9IFBST0RVQ1RTW3Byb2RJZF07XG4gICAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBidG4uY2xhc3NOYW1lID0gJ3dwYi1idG4gcmV0b29sLW9wdGlvbic7XG4gICAgICAgIGJ0bi5kYXRhc2V0LnByb2QgPSBwcm9kSWQ7XG4gICAgICAgIGNvbnN0IGlzQ3VycmVudCA9IGJheS5wcm9kdWN0ID09PSBwcm9kSWQgJiYgIWJheS5yZXRvb2xpbmdUbztcbiAgICAgICAgY29uc3QgaXNUYXJnZXQgPSBiYXkucmV0b29saW5nVG8gPT09IHByb2RJZDtcbiAgICAgICAgY29uc3QgaGFsdGVkID0gcHJvZElkID09PSAnY2FyJyAmJiBzdC5jaXZpbGlhbkF1dG9IYWx0ZWQ7XG5cbiAgICAgICAgaWYgKGlzQ3VycmVudCkgYnRuLmNsYXNzTGlzdC5hZGQoJ2FjdGl2ZScpO1xuICAgICAgICBidG4uZGlzYWJsZWQgPSBpc0N1cnJlbnQgfHwgaXNUYXJnZXQgfHwgaGFsdGVkO1xuXG4gICAgICAgIGNvbnN0IGNvc3RQYXJ0czogc3RyaW5nW10gPSBbXTtcbiAgICAgICAgaWYgKHNwZWMucmV0b29sQ29zdC5zdGVlbCA+IDApIGNvc3RQYXJ0cy5wdXNoKGAke3NwZWMucmV0b29sQ29zdC5zdGVlbH0gU1RgKTtcbiAgICAgICAgaWYgKHNwZWMucmV0b29sQ29zdC5hbHVtaW51bSA+IDApIGNvc3RQYXJ0cy5wdXNoKGAke3NwZWMucmV0b29sQ29zdC5hbHVtaW51bX0gQUxgKTtcbiAgICAgICAgaWYgKHNwZWMucmV0b29sQ29zdC5ydWJiZXIgPiAwKSBjb3N0UGFydHMucHVzaChgJHtzcGVjLnJldG9vbENvc3QucnViYmVyfSBSQmApO1xuICAgICAgICBjb25zdCBjb3N0U3RyID0gaXNDdXJyZW50ID8gJ0FDVElWRScgOiBpc1RhcmdldCA/ICdSRVRPT0xJTkdcdTIwMjYnIDogaGFsdGVkID8gJ0hBTFRFRCcgOiBjb3N0UGFydHMuam9pbignICcpO1xuXG4gICAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJvcHQtaGVhZFwiPjxzcGFuPiR7c3BlYy5sYWJlbH08L3NwYW4+PHNwYW4+JHtjb3N0U3RyfTwvc3Bhbj48L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJvcHQtc3ViXCI+JHtzcGVjLmRlc2NyaXB0aW9ufTwvc3Bhbj5cbiAgICAgICAgYDtcblxuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICAgIHRoaXMuc2ltLnJldG9vbEJheShiYXkuaWQsIHByb2RJZCBhcyBQcm9kdWN0VHlwZSk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmRyYXdlclJldG9vbExpc3QuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBMaXZlIGFmZm9yZGFiaWxpdHkgdXBkYXRlIHdpdGhvdXQgcmVidWlsZGluZyBidXR0b25zXG4gICAgY29uc3QgYnV0dG9ucyA9IHRoaXMuZHJhd2VyUmV0b29sTGlzdC5xdWVyeVNlbGVjdG9yQWxsKCdidXR0b24nKTtcbiAgICBidXR0b25zLmZvckVhY2goKGIpID0+IHtcbiAgICAgIGNvbnN0IHByb2RJZCA9IGIuZGF0YXNldC5wcm9kIGFzIFByb2R1Y3RUeXBlIHwgdW5kZWZpbmVkO1xuICAgICAgaWYgKCFwcm9kSWQpIHJldHVybjtcbiAgICAgIGNvbnN0IHNwZWMgPSBQUk9EVUNUU1twcm9kSWRdO1xuICAgICAgY29uc3QgaXNDdXJyZW50ID0gYmF5LnByb2R1Y3QgPT09IHByb2RJZCAmJiAhYmF5LnJldG9vbGluZ1RvO1xuICAgICAgY29uc3QgaXNUYXJnZXQgPSBiYXkucmV0b29saW5nVG8gPT09IHByb2RJZDtcbiAgICAgIGNvbnN0IGhhbHRlZCA9IHByb2RJZCA9PT0gJ2NhcicgJiYgc3QuY2l2aWxpYW5BdXRvSGFsdGVkO1xuICAgICAgY29uc3QgYWZmb3JkYWJsZSA9XG4gICAgICAgIHN0LnN0ZWVsID49IHNwZWMucmV0b29sQ29zdC5zdGVlbCAmJlxuICAgICAgICBzdC5hbHVtaW51bSA+PSBzcGVjLnJldG9vbENvc3QuYWx1bWludW0gJiZcbiAgICAgICAgc3QucnViYmVyID49IHNwZWMucmV0b29sQ29zdC5ydWJiZXI7XG4gICAgICBiLmRpc2FibGVkID0gaXNDdXJyZW50IHx8IGlzVGFyZ2V0IHx8IGhhbHRlZCB8fCAhYWZmb3JkYWJsZTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0luc3BlY3Rpb25Nb2RhbChjaGFsbGVuZ2U6IEluc3BlY3Rpb25DaGFsbGVuZ2UpOiB2b2lkIHtcbiAgICB0aGlzLmluc3BlY3RIZWFkaW5nLnRleHRDb250ZW50ID0gYCR7Y2hhbGxlbmdlLnVuaXRMYWJlbH0gIyR7Y2hhbGxlbmdlLnVuaXROdW1iZXJ9IENoZWNrYDtcbiAgICB0aGlzLmluc3BlY3Rab25lcy5pbm5lckhUTUwgPSAnJztcblxuICAgIGZvciAoY29uc3Qgem9uZSBvZiBjaGFsbGVuZ2Uuem9uZXMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9IGBpbnNwZWN0LXpvbmUtYnRuICR7em9uZS5pc0ZsYXdlZCA/ICdmbGF3LWN1ZScgOiAnJ31gO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgPHNwYW4+JHt6b25lLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ6b25lLXJlYWRpbmdcIj4ke3pvbmUucmVhZGluZ308L3NwYW4+XG4gICAgICBgO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2ltLnJlc29sdmVJbnNwZWN0aW9uKHpvbmUuaWQpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmluc3BlY3Rab25lcy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cblxuICAgIHRoaXMuaW5zcGVjdGlvbk1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93R2FtZU92ZXJNb2RhbChzdDogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5nYW1lb3Zlck1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuZ2FtZW92ZXJUaXRsZS50ZXh0Q29udGVudCA9XG4gICAgICBzdC5vdXRjb21lID09PSAndmljdG9yeScgPyAnVmljdG9yeSBpbiBQcm9kdWN0aW9uIScgOiAnUHJvZHVjdGlvbiBTaG9ydGZhbGwnO1xuICAgIHRoaXMuZ2FtZW92ZXJHcmFkZS50ZXh0Q29udGVudCA9IHN0LmdyYWRlO1xuICAgIHRoaXMuZ2FtZW92ZXJTdW1tYXJ5LnRleHRDb250ZW50ID0gc3Qub3V0Y29tZVN1bW1hcnk7XG4gICAgdGhpcy5nb0NvbnZveXMudGV4dENvbnRlbnQgPSBgJHtzdC5jb252b3lzRGVsaXZlcmVkfSAvICR7c3QuY29udm95c1RvdGFsfWA7XG4gICAgdGhpcy5nb1NoaXBzLnRleHRDb250ZW50ID0gU3RyaW5nKHN0LnNoaXBzTGF1bmNoZWQpO1xuICAgIHRoaXMuZ29Cb21iZXJzLnRleHRDb250ZW50ID0gU3RyaW5nKHN0LmJvbWJlcnNCdWlsdCk7XG4gICAgdGhpcy5nb1RydWNrcy50ZXh0Q29udGVudCA9IFN0cmluZyhzdC50cnVja3NCdWlsdCk7XG4gICAgdGhpcy5nb1JlYWRpbmVzcy50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQoc3QucmVhZGluZXNzKX0lYDtcbiAgICB0aGlzLmdvTW9yYWxlLnRleHRDb250ZW50ID0gYCR7TWF0aC5yb3VuZChzdC5tb3JhbGUpfSVgO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFRLFFBQVEsR0FBRyxFQUFFLEtBQUssUUFBUTtBQUFBLFlBQ2hFLFNBQVEsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxHQUFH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STtBQUFBLE1BQ3BCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxVQUFVLEtBQUs7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsWUFBWTtBQUNWLFlBQUksaUJBQWlCO0FBQ3JCLFlBQUksT0FBTyxJQUFJLEtBQUs7QUFBQSxNQUN0QjtBQUFBLE1BQ0EsVUFBVSxPQUFlO0FBQ3ZCLFlBQUksVUFBVSxLQUFLO0FBQUEsTUFDckI7QUFBQSxNQUNBLFVBQVUsT0FBZSxTQUFzQjtBQUM3QyxlQUFPLElBQUksVUFBVSxPQUFPLE9BQU87QUFBQSxNQUNyQztBQUFBLE1BQ0Esb0JBQW9CO0FBQ2xCLGVBQU8sSUFBSSxrQkFBa0I7QUFBQSxNQUMvQjtBQUFBLE1BQ0EsZUFBZTtBQUNiLGVBQU8sSUFBSSxhQUFhO0FBQUEsTUFDMUI7QUFBQSxNQUNBLFlBQVk7QUFDVixlQUFPLElBQUksVUFBVTtBQUFBLE1BQ3ZCO0FBQUEsTUFDQSxvQkFBb0I7QUFDbEIsWUFBSSxrQkFBa0I7QUFBQSxNQUN4QjtBQUFBLE1BQ0EsZUFBZSxPQUFvQjtBQUNqQyxZQUFJLGVBQWUsS0FBSztBQUFBLE1BQzFCO0FBQUEsTUFDQSxrQkFBa0IsUUFBZ0I7QUFDaEMsWUFBSSxrQkFBa0IsTUFBTTtBQUFBLE1BQzlCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
