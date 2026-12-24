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

  // ../tmp/pf-build-phaser-shim-HushsJ/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-HushsJ/phaser-global-shim.cjs"(exports, module) {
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
  var HarlemAudio = class {
    manager;
    bgmLoaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "harlem_ink_brass_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async init() {
      try {
        const res = await this.manager.load({
          bgm: "assets/audio/harlem_jazz_bgm.mp3"
        });
        this.bgmLoaded = res.loaded.includes("bgm");
      } catch {
        this.bgmLoaded = false;
      }
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted && this.bgmLoaded) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    isMuted() {
      return this.manager.isMuted();
    }
    toggleMute() {
      this.manager.unlock();
      const muted = this.manager.toggleMute();
      if (!muted && !this.bgmStarted && this.bgmLoaded) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 400 });
      }
      return muted;
    }
    getSfxBus() {
      if (this.manager.isMuted()) return null;
      this.manager.unlock();
      const ctx = this.manager.context;
      const out = this.manager.sfxGain;
      if (!ctx || !out) return null;
      return { ctx, out };
    }
    playClick() {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, out } = bus;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.045);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.05);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.055);
    }
    playRailSwitch() {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, out } = bus;
      const now = ctx.currentTime;
      [0, 0.075].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        const freq = idx === 0 ? 190 : 280;
        osc.frequency.setValueAtTime(freq, now + offset);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.55, now + offset + 0.07);
        gain.gain.setValueAtTime(0.14, now + offset);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + offset + 0.08);
        osc.connect(gain);
        gain.connect(out);
        osc.start(now + offset);
        osc.stop(now + offset + 0.085);
      });
    }
    playTrainWhistle() {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, out } = bus;
      const now = ctx.currentTime;
      const freqs = [587.33, 739.99];
      freqs.forEach((f) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f * 0.96, now);
        osc.frequency.linearRampToValueAtTime(f, now + 0.08);
        osc.frequency.setValueAtTime(f, now + 0.34);
        osc.frequency.linearRampToValueAtTime(f * 0.94, now + 0.52);
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(f * 1.4, now);
        filter.Q.setValueAtTime(3.2, now);
        gain.gain.setValueAtTime(1e-3, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.07);
        gain.gain.setValueAtTime(0.12, now + 0.32);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.55);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(out);
        osc.start(now);
        osc.stop(now + 0.58);
      });
    }
    playPressClack() {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, out } = bus;
      const now = ctx.currentTime;
      const clicks = [0, 0.055, 0.11, 0.165, 0.24];
      clicks.forEach((t, i) => {
        const bufSize = Math.floor(ctx.sampleRate * 0.03);
        const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let s = 0; s < bufSize; s++) {
          data[s] = (Math.random() * 2 - 1) * Math.exp(-s / (bufSize * 0.22));
        }
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(i === clicks.length - 1 ? 1200 : 2200, now + t);
        filter.Q.setValueAtTime(2, now + t);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(i === clicks.length - 1 ? 0.32 : 0.22, now + t);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(out);
        src.start(now + t);
      });
      const bell = ctx.createOscillator();
      const bellGain = ctx.createGain();
      bell.type = "sine";
      bell.frequency.setValueAtTime(1760, now + 0.26);
      bellGain.gain.setValueAtTime(0.14, now + 0.26);
      bellGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.56);
      bell.connect(bellGain);
      bellGain.connect(out);
      bell.start(now + 0.26);
      bell.stop(now + 0.58);
    }
    playBrassChord(victory = false) {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, out } = bus;
      const now = ctx.currentTime;
      const notes = victory ? [261.63, 329.63, 392, 493.88, 587.33, 783.99] : [261.63, 329.63, 392, 493.88, 587.33];
      notes.forEach((freq, idx) => {
        const start = now + idx * 0.045;
        const dur = victory ? 1.05 : 0.72;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, start);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(650, start);
        filter.frequency.exponentialRampToValueAtTime(1850, start + 0.14);
        filter.frequency.exponentialRampToValueAtTime(900, start + dur);
        gain.gain.setValueAtTime(1e-3, start);
        gain.gain.linearRampToValueAtTime(0.09, start + 0.08);
        gain.gain.exponentialRampToValueAtTime(1e-3, start + dur);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(out);
        osc.start(start);
        osc.stop(start + dur + 0.04);
      });
    }
    playGameOver() {
      const bus = this.getSfxBus();
      if (!bus) return;
      const { ctx, out } = bus;
      const now = ctx.currentTime;
      const notes = [311.13, 293.66, 261.63, 196];
      notes.forEach((freq, i) => {
        const t = now + i * 0.18;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, t);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(800, t);
        gain.gain.setValueAtTime(0.11, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.28);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(out);
        osc.start(t);
        osc.stop(t + 0.3);
      });
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data.ts
  var CITY_NODES = [
    {
      id: "mississippi",
      name: "Mississippi Delta",
      region: "Rural South",
      kind: "push",
      nx: 0.24,
      ny: 0.77,
      summary: "Fertile cotton lowlands where families seek escape from debt and legal barriers.",
      factors: [
        "Push: Boll weevil devastation collapses seasonal cotton harvests.",
        "Push: Jim Crow statutes restrict voting, schools, and equal rail seating.",
        "Push: Sharecropping contracts trap rural tenants in generational debt."
      ]
    },
    {
      id: "alabama",
      name: "Alabama Black Belt",
      region: "Rural South",
      kind: "push",
      nx: 0.35,
      ny: 0.81,
      summary: "Deep South rail depot sending musicians and artisans north toward industrial hubs.",
      factors: [
        "Push: Boll weevil blight and falling farm wages push families to relocate.",
        "Push: Segregated public life and harsh local ordinances limit opportunity.",
        "Corridor: Rail porters smuggle Northern newspapers down the line."
      ]
    },
    {
      id: "georgia",
      name: "Georgia Piedmont",
      region: "Rural South",
      kind: "push",
      nx: 0.43,
      ny: 0.74,
      summary: "Southern crossroads where rural poets and teachers board Atlantic northbound lines.",
      factors: [
        "Push: Crop failures and low agricultural pay drive northward departure.",
        "Push: Jim Crow restrictions curtail civic participation.",
        "Corridor: Key junction for manuscripts heading up the Eastern Seaboard."
      ]
    },
    {
      id: "carolina",
      name: "Carolina Lowcountry",
      region: "Coastal South",
      kind: "push",
      nx: 0.47,
      ny: 0.65,
      summary: "Coastal communities rich in folklore, visual craft, and rhythmic tradition.",
      factors: [
        "Push: Coastal storms and depressed farm markets spur migration.",
        "Push: Restricted access to higher education and civic institutions.",
        "Corridor: Feeds the Seaboard Express toward Washington and Harlem."
      ]
    },
    {
      id: "memphis",
      name: "Memphis Junction",
      region: "Mid-South Corridor",
      kind: "corridor",
      nx: 0.31,
      ny: 0.62,
      summary: "Bustling river and rail crossroads linking Delta blues to Midwestern steel cities.",
      factors: [
        "Hub: Main transfer point for the Illinois Central northbound rail line.",
        "Culture: Acoustic blues and brass bands gather near the depot."
      ]
    },
    {
      id: "dc",
      name: "Chesapeake Line",
      region: "Mid-Atlantic Corridor",
      kind: "corridor",
      nx: 0.51,
      ny: 0.5,
      summary: "Critical Atlantic rail bridge carrying Southern essays and travelers to New York.",
      factors: [
        "Hub: Connects Southern trunk lines to Northeast publishing houses.",
        "Civic: Active literary salons and Black-owned printing shops."
      ]
    },
    {
      id: "chicago",
      name: "Chicago South Side",
      region: "Midwestern Hub",
      kind: "pull",
      nx: 0.3,
      ny: 0.37,
      summary: "Railroad metropolis fueled by factory wages, Black-owned press, and electric jazz.",
      factors: [
        "Pull: Industrial jobs in meatpacking, steel mills, and rail yards.",
        "Pull: Influential Black-owned newspapers circulate across the South.",
        "Pull: Thriving dance halls and jazz ensembles draw Southern talent."
      ]
    },
    {
      id: "detroit",
      name: "Detroit Corridor",
      region: "Midwestern Hub",
      kind: "pull",
      nx: 0.41,
      ny: 0.34,
      summary: "Booming automotive center attracting skilled workers, illustrators, and bandleaders.",
      factors: [
        "Pull: High-wage assembly-line industrial jobs open to migrants.",
        "Pull: Growing neighborhoods with civic clubs and mutual aid societies."
      ]
    },
    {
      id: "harlem",
      name: "Harlem, New York",
      region: "Cultural Crossroads",
      kind: "harlem",
      nx: 0.57,
      ny: 0.38,
      summary: "Home of The Harlem Beacon and The Amber Saxophone \u2014 the beating heart of the Renaissance.",
      factors: [
        "Pull: Vibrant literary magazines, brownstone salons, and jazz clubs.",
        "Pull: Cross-genre collaborations reshape American music, art, and civil rights.",
        "HQ: Click arriving trains here to scout newly arrived artists!"
      ]
    }
  ];
  var INITIAL_CORRIDORS = [
    // Western / Midwest Trunk (South -> Memphis -> Chicago -> Detroit -> Harlem)
    { id: "ms-mem", from: "mississippi", to: "memphis", name: "Delta Express", isSouthern: true, blocked: false },
    { id: "al-mem", from: "alabama", to: "memphis", name: "Black Belt Line", isSouthern: true, blocked: false },
    { id: "mem-chi", from: "memphis", to: "chicago", name: "Midwest Trunk", isSouthern: false, blocked: false },
    { id: "chi-det", from: "chicago", to: "detroit", name: "Great Lakes Connector", isSouthern: false, blocked: false },
    { id: "det-har", from: "detroit", to: "harlem", name: "Empire Limited", isSouthern: false, blocked: false },
    // Eastern Seaboard Trunk (South -> Georgia/Carolina -> Chesapeake -> Harlem)
    { id: "al-ga", from: "alabama", to: "georgia", name: "Piedmont Spur", isSouthern: true, blocked: false },
    { id: "ga-car", from: "georgia", to: "carolina", name: "Southern Crescent", isSouthern: true, blocked: false },
    { id: "car-dc", from: "carolina", to: "dc", name: "Seaboard Rail", isSouthern: true, blocked: false },
    { id: "ga-dc", from: "georgia", to: "dc", name: "Appalachian Freight", isSouthern: true, blocked: false },
    { id: "dc-har", from: "dc", to: "harlem", name: "Atlantic Mail Express", isSouthern: false, blocked: false }
  ];
  var BLOCK_REASONS = [
    "Jim Crow freight inspection holding northbound print bundles.",
    "Southern county censor board delaying Black-owned newspaper crates.",
    "Segregated depot bottleneck slowing rural manuscript dispatches.",
    "Local sheriff transit check stalling outbound rail mail cars."
  ];
  var ROUTE_DEFINITIONS = {
    eastern: {
      label: "Seaboard Corridor (Georgia \u2192 Carolina \u2192 Chesapeake \u2192 Harlem)",
      corridors: ["al-ga", "ga-car", "car-dc", "dc-har"]
    },
    midwest: {
      label: "Midwest Corridor (Delta \u2192 Memphis \u2192 Chicago \u2192 Detroit \u2192 Harlem)",
      corridors: ["ms-mem", "mem-chi", "chi-det", "det-har"]
    }
  };
  var ARTIST_POOL = [
    {
      id: "art-1",
      name: "Langley Mercer",
      discipline: "Musician",
      portraitIndex: 0,
      originCityId: "mississippi",
      originName: "Mississippi Delta",
      traitName: "Velvet Tenor Sax",
      traitDesc: "+3% Impact on Jazz nights; warms late-night crowds.",
      cost: 22,
      essayBonus: 0,
      jazzBonus: 3,
      impactBonus: 2,
      influenceBonus: 4
    },
    {
      id: "art-2",
      name: "Clara Vance",
      discipline: "Poet",
      portraitIndex: 1,
      originCityId: "georgia",
      originName: "Georgia Piedmont",
      traitName: "Cadence of Home",
      traitDesc: "+3% Impact on Literary Essays; resonant migration verse.",
      cost: 22,
      essayBonus: 3,
      jazzBonus: 0,
      impactBonus: 2,
      influenceBonus: 3
    },
    {
      id: "art-3",
      name: "Dorian Cole",
      discipline: "Visual Artist",
      portraitIndex: 2,
      originCityId: "carolina",
      originName: "Carolina Lowcountry",
      traitName: "Amber Geometric Brush",
      traitDesc: "+4% Cultural Impact on magazine cover spreads.",
      cost: 25,
      essayBonus: 1,
      jazzBonus: 1,
      impactBonus: 4,
      influenceBonus: 2
    },
    {
      id: "art-4",
      name: "Beatrice Holloway",
      discipline: "Journalist",
      portraitIndex: 3,
      originCityId: "chicago",
      originName: "Chicago South Side",
      traitName: "Railroad Dispatch",
      traitDesc: "+$8 weekly Influence from subscriber syndication.",
      cost: 24,
      essayBonus: 2,
      jazzBonus: 0,
      impactBonus: 1,
      influenceBonus: 8
    },
    {
      id: "art-5",
      name: "Ruby Delacroix",
      discipline: "Musician",
      portraitIndex: 4,
      originCityId: "alabama",
      originName: "Alabama Black Belt",
      traitName: "Stride Piano Spark",
      traitDesc: "+3% Jazz Impact & +$5 club ticket revenue.",
      cost: 24,
      essayBonus: 0,
      jazzBonus: 3,
      impactBonus: 2,
      influenceBonus: 5
    },
    {
      id: "art-6",
      name: "Arthur Penn",
      discipline: "Poet",
      portraitIndex: 5,
      originCityId: "dc",
      originName: "Chesapeake Line",
      traitName: "Civic Manifesto",
      traitDesc: "+4% Literary Impact; sharpens civil-rights essays.",
      cost: 26,
      essayBonus: 4,
      jazzBonus: 0,
      impactBonus: 3,
      influenceBonus: 2
    },
    {
      id: "art-7",
      name: "Nadia Sterling",
      discipline: "Visual Artist",
      portraitIndex: 6,
      originCityId: "detroit",
      originName: "Detroit Corridor",
      traitName: "Brass Relief Sculptor",
      traitDesc: "+4% Cultural Impact & salon prestige.",
      cost: 26,
      essayBonus: 1,
      jazzBonus: 2,
      impactBonus: 4,
      influenceBonus: 3
    },
    {
      id: "art-8",
      name: "Vernon Pierce",
      discipline: "Journalist",
      portraitIndex: 7,
      originCityId: "memphis",
      originName: "Memphis Junction",
      traitName: "Night Press Foreman",
      traitDesc: "+$9 weekly Influence & brisk print circulation.",
      cost: 25,
      essayBonus: 2,
      jazzBonus: 0,
      impactBonus: 2,
      influenceBonus: 9
    },
    {
      id: "art-9",
      name: "Theo Caldwell",
      discipline: "Musician",
      portraitIndex: 0,
      originCityId: "memphis",
      originName: "Memphis Junction",
      traitName: "Brass Horn Arranger",
      traitDesc: "+4% Jazz Impact for full-orchestra showcases.",
      cost: 28,
      essayBonus: 0,
      jazzBonus: 4,
      impactBonus: 3,
      influenceBonus: 4
    },
    {
      id: "art-10",
      name: "Evelyn Brooks",
      discipline: "Poet",
      portraitIndex: 1,
      originCityId: "carolina",
      originName: "Carolina Lowcountry",
      traitName: "Midnight Sonnets",
      traitDesc: "+3% Literary Impact & +$4 magazine subscriptions.",
      cost: 23,
      essayBonus: 3,
      jazzBonus: 1,
      impactBonus: 2,
      influenceBonus: 4
    },
    {
      id: "art-11",
      name: "Julian Vance",
      discipline: "Visual Artist",
      portraitIndex: 2,
      originCityId: "alabama",
      originName: "Alabama Black Belt",
      traitName: "Woodcut Chronicler",
      traitDesc: "+3% Impact; illustrates Great Migration maps.",
      cost: 24,
      essayBonus: 2,
      jazzBonus: 0,
      impactBonus: 3,
      influenceBonus: 3
    },
    {
      id: "art-12",
      name: "Cora Bennett",
      discipline: "Journalist",
      portraitIndex: 3,
      originCityId: "georgia",
      originName: "Georgia Piedmont",
      traitName: "Southern Correspondent",
      traitDesc: "+$7 Influence & deeper civic reporting.",
      cost: 22,
      essayBonus: 2,
      jazzBonus: 0,
      impactBonus: 2,
      influenceBonus: 7
    }
  ];
  var COLLAB_TITLES = {
    "Musician+Poet": {
      title: "Midnight Verse & Brass",
      subtitle: "Spoken-word poetry woven into live tenor saxophone improv."
    },
    "Journalist+Visual Artist": {
      title: "The Great Migration Folio",
      subtitle: "Illustrated investigative special distributed across Northern rail lines."
    },
    "Poet+Visual Artist": {
      title: "Harlem Anthology in Gold",
      subtitle: "Art-Deco woodcuts paired with luminous new American verse."
    },
    "Journalist+Musician": {
      title: "Syncopated Broadsheet",
      subtitle: "Live club benefit concert funding Black-owned civic journalism."
    },
    "Musician+Visual Artist": {
      title: "Amber Saxophone Poster Gala",
      subtitle: "Bold geometric club posters and a sold-out brass premiere."
    },
    "Journalist+Poet": {
      title: "Voices of the Corridor",
      subtitle: "Front-page migrant testimonies and essays on civil rights."
    }
  };
  function makePairKey(a, b) {
    return [a, b].sort().join("+");
  }
  var INITIAL_MILESTONES = [
    { id: "ms-1", title: "Midnight Verse & Brass", requirement: "Pair Musician + Poet", pairKey: "Musician+Poet", unlocked: false },
    { id: "ms-2", title: "The Great Migration Folio", requirement: "Pair Journalist + Visual Artist", pairKey: "Journalist+Visual Artist", unlocked: false },
    { id: "ms-3", title: "Harlem Anthology in Gold", requirement: "Pair Poet + Visual Artist", pairKey: "Poet+Visual Artist", unlocked: false },
    { id: "ms-4", title: "Syncopated Broadsheet", requirement: "Pair Journalist + Musician", pairKey: "Journalist+Musician", unlocked: false },
    { id: "ms-5", title: "Amber Saxophone Poster Gala", requirement: "Pair Musician + Visual Artist", pairKey: "Musician+Visual Artist", unlocked: false },
    { id: "ms-6", title: "Voices of the Corridor", requirement: "Pair Journalist + Poet", pairKey: "Journalist+Poet", unlocked: false }
  ];
  var SEASON_LABELS = ["Spring", "Summer", "Autumn", "Winter"];
  function formatWeekDate(week) {
    const year = 1924 + Math.floor((week - 1) / 12);
    const season = SEASON_LABELS[Math.floor((week - 1) % 12 / 3)];
    return `Week ${week} \xB7 ${season} ${year}`;
  }

  // src/gameState.ts
  var RECORDS_KEY = "harlem_ink_brass_records_v1";
  var DEFAULT_RECORDS = {
    bestImpact: 0,
    fastestWinWeeks: null,
    victories: 0
  };
  var HarlemGameState = class extends eventemitter3_default {
    screen = "title";
    week = 1;
    publicInterest = 68;
    culturalImpact = 10;
    influence = 75;
    essays = 2;
    jazz = 2;
    activeRouteOption = "eastern";
    corridors = [];
    roster = [];
    terminalArrivals = [];
    collaborations = [];
    milestones = [];
    records = { ...DEFAULT_RECORDS };
    selectedCityId = null;
    selectedCorridorId = null;
    selectedCollabIds = [];
    nextPoolCursor = 0;
    constructor() {
      super();
      this.resetRun("title");
    }
    async loadRecords() {
      const saved = await loadState(RECORDS_KEY, DEFAULT_RECORDS);
      this.records = {
        bestImpact: Number.isFinite(saved?.bestImpact) ? saved.bestImpact : 0,
        fastestWinWeeks: typeof saved?.fastestWinWeeks === "number" ? saved.fastestWinWeeks : null,
        victories: Number.isFinite(saved?.victories) ? saved.victories : 0
      };
      this.emit("stateChanged");
    }
    persistRecords() {
      const bestImpact = Math.max(this.records.bestImpact, Math.round(this.culturalImpact));
      let fastestWinWeeks = this.records.fastestWinWeeks;
      let victories = this.records.victories;
      if (this.screen === "victory") {
        victories += 1;
        fastestWinWeeks = fastestWinWeeks === null ? this.week : Math.min(fastestWinWeeks, this.week);
      }
      this.records = { bestImpact, fastestWinWeeks, victories };
      void saveState(RECORDS_KEY, this.records);
    }
    resetRun(targetScreen = "playing") {
      this.screen = targetScreen;
      this.week = 1;
      this.publicInterest = 68;
      this.culturalImpact = 10;
      this.influence = 75;
      this.essays = 2;
      this.jazz = 2;
      this.activeRouteOption = "eastern";
      this.selectedCityId = null;
      this.selectedCorridorId = null;
      this.selectedCollabIds = [];
      this.corridors = INITIAL_CORRIDORS.map((c) => ({ ...c, blocked: false, blockReason: void 0 }));
      this.milestones = INITIAL_MILESTONES.map((m) => ({ ...m, unlocked: false }));
      this.collaborations = [];
      this.roster = [
        { ...ARTIST_POOL[0], cooldownWeeks: 0 },
        { ...ARTIST_POOL[1], cooldownWeeks: 0 }
      ];
      this.nextPoolCursor = 2;
      this.terminalArrivals = [];
      this.spawnTerminalArrivals();
      const initialBlock = this.corridors.find((c) => c.id === "car-dc");
      if (initialBlock) {
        initialBlock.blocked = true;
        initialBlock.blockReason = BLOCK_REASONS[0];
      }
      this.emit("screenChanged", this.screen);
      this.emit("stateChanged");
    }
    startGame() {
      this.resetRun("playing");
      this.emit("toast", "Edition #1 open \u2014 check Southern rail blocks & arriving trains!");
    }
    get maxSlots() {
      if (this.roster.length >= 6) return 6;
      if (this.roster.length >= 4) return 5;
      return 4;
    }
    getCityById(id) {
      return CITY_NODES.find((c) => c.id === id);
    }
    getCorridorById(id) {
      return this.corridors.find((c) => c.id === id);
    }
    selectCity(cityId) {
      this.selectedCityId = cityId;
      this.selectedCorridorId = null;
      const city = cityId ? this.getCityById(cityId) ?? null : null;
      this.emit("citySelected", city);
      this.emit("stateChanged");
    }
    selectCorridor(corridorId) {
      this.selectedCorridorId = corridorId;
      this.selectedCityId = null;
      const corr = corridorId ? this.getCorridorById(corridorId) ?? null : null;
      this.emit("corridorSelected", corr);
      this.emit("stateChanged");
    }
    adjustSchedule(kind, delta) {
      if (this.screen !== "playing") return false;
      const total = this.essays + this.jazz;
      if (delta > 0 && total >= this.maxSlots) return false;
      if (kind === "essays") {
        const next = this.essays + delta;
        if (next < 0 || next > this.maxSlots) return false;
        this.essays = next;
      } else {
        const next = this.jazz + delta;
        if (next < 0 || next > this.maxSlots) return false;
        this.jazz = next;
      }
      this.emit("stateChanged");
      return true;
    }
    toggleShipmentRoute() {
      if (this.screen !== "playing") return;
      this.activeRouteOption = this.activeRouteOption === "eastern" ? "midwest" : "eastern";
      const routeName = this.activeRouteOption === "eastern" ? "Seaboard Corridor" : "Midwest Corridor";
      this.emit("toast", `Manuscripts rerouted via ${routeName}`);
      this.emit("mapCallout", "harlem", `REROUTED: ${this.activeRouteOption.toUpperCase()}`, "#F5CE78");
      this.emit("stateChanged");
    }
    clearBlockade(corridorId) {
      if (this.screen !== "playing") return false;
      const corr = this.corridors.find((c) => c.id === corridorId);
      if (!corr || !corr.blocked) return false;
      const cost = 15;
      if (this.influence < cost) {
        this.emit("toast", "Need $15 Influence to clear this rail blockade.");
        return false;
      }
      this.influence -= cost;
      corr.blocked = false;
      corr.blockReason = void 0;
      this.emit("toast", `Cleared transit block on ${corr.name}!`);
      this.emit("mapCallout", corr.to, "LINE CLEARED!", "#7EE0A6");
      this.emit("stateChanged");
      return true;
    }
    computeWeeklyProjection() {
      const activeIds = ROUTE_DEFINITIONS[this.activeRouteOption].corridors;
      const blockedCorridorsOnRoute = this.corridors.filter(
        (c) => activeIds.includes(c.id) && c.blocked
      );
      const routeClear = blockedCorridorsOnRoute.length === 0;
      const total = this.essays + this.jazz;
      const diff = Math.abs(this.essays - this.jazz);
      let balanceLabel = "Harmonious";
      let balanceClass = "status-good";
      let interestDelta = 6;
      let impactMultiplier = 1;
      if (total === 0) {
        balanceLabel = "Silent Week";
        balanceClass = "status-bad";
        interestDelta = -18;
        impactMultiplier = 0;
      } else if (diff === 0) {
        balanceLabel = "Harmonious";
        balanceClass = "status-good";
        interestDelta = 7;
        impactMultiplier = 1.15;
      } else if (diff === 1) {
        balanceLabel = "Balanced";
        balanceClass = "status-good";
        interestDelta = 3;
        impactMultiplier = 1;
      } else if (diff === 2) {
        balanceLabel = "Uneven Mix";
        balanceClass = "status-warn";
        interestDelta = -8;
        impactMultiplier = 0.8;
      } else {
        balanceLabel = "Lopsided!";
        balanceClass = "status-bad";
        interestDelta = -16;
        impactMultiplier = 0.55;
      }
      const essayBonus = this.roster.reduce((sum, a) => sum + a.essayBonus, 0);
      const jazzBonus = this.roster.reduce((sum, a) => sum + a.jazzBonus, 0);
      const rosterInfluence = this.roster.reduce((sum, a) => sum + a.influenceBonus, 0);
      const baseImpact = this.essays * 1.8 + this.jazz * 1.8 + (this.essays > 0 ? essayBonus * 0.35 : 0) + (this.jazz > 0 ? jazzBonus * 0.35 : 0);
      let impactDelta = Math.round(baseImpact * impactMultiplier);
      let influenceDelta = 14 + Math.round(rosterInfluence * 0.6) + this.jazz * 2;
      if (routeClear) {
        impactDelta += 4;
        influenceDelta += 8;
      } else {
        interestDelta -= 8;
        impactDelta = Math.max(1, Math.round(impactDelta * 0.6));
        influenceDelta -= 6;
      }
      return {
        balanceLabel,
        balanceClass,
        interestDelta,
        impactDelta,
        influenceDelta,
        routeClear,
        activeRoutePath: activeIds,
        blockedCorridorsOnRoute
      };
    }
    recruitArtist(artistId) {
      if (this.screen !== "playing") return false;
      const idx = this.terminalArrivals.findIndex((a) => a.id === artistId);
      if (idx === -1) return false;
      const artist = this.terminalArrivals[idx];
      if (this.influence < artist.cost) {
        this.emit("toast", `Need $${artist.cost} Influence to recruit ${artist.name}.`);
        return false;
      }
      this.influence -= artist.cost;
      this.terminalArrivals.splice(idx, 1);
      this.roster.push({ ...artist, cooldownWeeks: 0 });
      this.emit("toast", `${artist.name} (${artist.discipline}) joined The Harlem Beacon!`);
      this.emit("mapCallout", "harlem", `+ ${artist.name.toUpperCase()}`, "#F5CE78");
      this.emit("stateChanged");
      return true;
    }
    toggleCollabArtist(artistId) {
      if (this.screen !== "playing") return;
      const artist = this.roster.find((a) => a.id === artistId);
      if (!artist || artist.cooldownWeeks > 0) return;
      const existingIdx = this.selectedCollabIds.indexOf(artistId);
      if (existingIdx !== -1) {
        this.selectedCollabIds.splice(existingIdx, 1);
        this.emit("stateChanged");
        return;
      }
      if (this.selectedCollabIds.length >= 2) {
        this.selectedCollabIds.shift();
      }
      this.selectedCollabIds.push(artistId);
      this.emit("stateChanged");
    }
    canHostCollaboration() {
      if (this.selectedCollabIds.length !== 2) {
        return { valid: false, reason: "Select 2 artists from different disciplines." };
      }
      const a = this.roster.find((r) => r.id === this.selectedCollabIds[0]);
      const b = this.roster.find((r) => r.id === this.selectedCollabIds[1]);
      if (!a || !b) return { valid: false, reason: "Invalid selection." };
      if (a.cooldownWeeks > 0 || b.cooldownWeeks > 0) {
        return { valid: false, reason: "Selected artist is resting until next week." };
      }
      if (a.discipline === b.discipline) {
        return { valid: false, reason: "Choose two DIFFERENT disciplines for a cross-genre collaboration!" };
      }
      const key = makePairKey(a.discipline, b.discipline);
      const meta = COLLAB_TITLES[key];
      return { valid: true, pairTitle: meta ? meta.title : "Harlem Cross-Genre Gala" };
    }
    hostCollaboration() {
      if (this.screen !== "playing") return null;
      const check = this.canHostCollaboration();
      if (!check.valid) {
        if (check.reason) this.emit("toast", check.reason);
        return null;
      }
      const a = this.roster.find((r) => r.id === this.selectedCollabIds[0]);
      const b = this.roster.find((r) => r.id === this.selectedCollabIds[1]);
      const key = makePairKey(a.discipline, b.discipline);
      const meta = COLLAB_TITLES[key] ?? {
        title: "Harlem Cross-Genre Showcase",
        subtitle: "A landmark evening of art and civic spirit."
      };
      const impactGain = 12 + Math.round((a.impactBonus + b.impactBonus) * 0.5);
      this.culturalImpact = Math.min(100, this.culturalImpact + impactGain);
      this.publicInterest = Math.min(100, this.publicInterest + 10);
      this.influence += 12;
      a.cooldownWeeks = 2;
      b.cooldownWeeks = 2;
      this.selectedCollabIds = [];
      const record = {
        id: `collab-${this.collaborations.length + 1}`,
        title: meta.title,
        week: this.week,
        artists: [a.name, b.name],
        disciplines: [a.discipline, b.discipline],
        impactGain
      };
      this.collaborations.push(record);
      const milestone = this.milestones.find((m) => m.pairKey === key && !m.unlocked);
      if (milestone) {
        milestone.unlocked = true;
        this.culturalImpact = Math.min(100, this.culturalImpact + 4);
        this.emit("toast", `Milestone Unlocked: "${milestone.title}" (+${impactGain + 4}% Impact)!`);
      } else {
        this.emit("toast", `Hosted "${meta.title}" (+${impactGain}% Impact, +10% Interest)!`);
      }
      this.emit("mapCallout", "harlem", `${meta.title.toUpperCase()} +${impactGain}%`, "#F5CE78");
      this.checkEndConditions();
      this.emit("stateChanged");
      return record;
    }
    publishWeek() {
      if (this.screen !== "playing") return null;
      const proj = this.computeWeeklyProjection();
      this.publicInterest = Math.max(0, Math.min(100, this.publicInterest + proj.interestDelta));
      this.culturalImpact = Math.max(0, Math.min(100, this.culturalImpact + proj.impactDelta));
      this.influence = Math.max(0, this.influence + proj.influenceDelta);
      for (const artist of this.roster) {
        if (artist.cooldownWeeks > 0) artist.cooldownWeeks -= 1;
      }
      if (proj.routeClear) {
        this.emit("mapCallout", "harlem", `EDITION #${this.week} ON TIME (+${proj.impactDelta}%)`, "#7EE0A6");
      } else {
        this.emit("mapCallout", "harlem", `RAIL DELAY! (${proj.interestDelta}% INTEREST)`, "#FF7B6B");
      }
      if (this.checkEndConditions()) {
        this.emit("stateChanged");
        return proj;
      }
      this.week += 1;
      this.rollNextWeekBlocks();
      this.spawnTerminalArrivals();
      while (this.essays + this.jazz > this.maxSlots) {
        if (this.essays >= this.jazz && this.essays > 0) this.essays -= 1;
        else if (this.jazz > 0) this.jazz -= 1;
      }
      const origin = this.terminalArrivals[0]?.originCityId ?? "mississippi";
      this.emit("trainArrived", origin);
      this.emit(
        "toast",
        proj.routeClear ? `Week ${this.week}: New train at Harlem Terminal! Shipments delivered on time.` : `Week ${this.week}: Southern rail block delayed prints! Reroute or clear blocks.`
      );
      this.emit("stateChanged");
      return proj;
    }
    checkEndConditions() {
      if (this.culturalImpact >= 100) {
        this.screen = "victory";
        this.persistRecords();
        this.emit("screenChanged", "victory");
        return true;
      }
      if (this.publicInterest <= 0) {
        this.screen = "gameover";
        this.persistRecords();
        this.emit("screenChanged", "gameover");
        return true;
      }
      return false;
    }
    rollNextWeekBlocks() {
      for (const c of this.corridors) {
        c.blocked = false;
        c.blockReason = void 0;
      }
      const southern = this.corridors.filter((c) => c.isSouthern);
      const numBlocks = this.week >= 4 ? 2 : 1;
      const picked = /* @__PURE__ */ new Set();
      for (let i = 0; i < numBlocks; i++) {
        const idx = (this.week * 3 + i * 2 + this.roster.length) % southern.length;
        if (!picked.has(idx)) {
          picked.add(idx);
          southern[idx].blocked = true;
          southern[idx].blockReason = BLOCK_REASONS[(this.week + i) % BLOCK_REASONS.length];
        }
      }
      const easternBlocked = ROUTE_DEFINITIONS.eastern.corridors.some(
        (id) => this.corridors.find((c) => c.id === id)?.blocked
      );
      const midwestBlocked = ROUTE_DEFINITIONS.midwest.corridors.some(
        (id) => this.corridors.find((c) => c.id === id)?.blocked
      );
      if (easternBlocked && midwestBlocked && this.week < 6) {
        for (const id of ROUTE_DEFINITIONS.midwest.corridors) {
          const c = this.corridors.find((x) => x.id === id);
          if (c) {
            c.blocked = false;
            c.blockReason = void 0;
          }
        }
      }
    }
    spawnTerminalArrivals() {
      const ownedIds = new Set(this.roster.map((a) => a.id));
      const available = ARTIST_POOL.filter((a) => !ownedIds.has(a.id));
      const chosen = [];
      for (let i = 0; i < 3 && available.length > 0; i++) {
        const idx = (this.nextPoolCursor + i) % available.length;
        const candidate = available[idx];
        if (!chosen.some((c) => c.id === candidate.id)) {
          chosen.push({ ...candidate, cooldownWeeks: 0 });
        }
      }
      this.nextPoolCursor = (this.nextPoolCursor + 2) % Math.max(1, ARTIST_POOL.length);
      this.terminalArrivals = chosen;
    }
    getSnapshot() {
      return {
        screen: this.screen,
        week: this.week,
        publicInterest: Math.round(this.publicInterest),
        culturalImpact: Math.round(this.culturalImpact),
        influence: Math.round(this.influence),
        essays: this.essays,
        jazz: this.jazz,
        maxSlots: this.maxSlots,
        activeRouteOption: this.activeRouteOption,
        rosterCount: this.roster.length,
        terminalCount: this.terminalArrivals.length,
        collabCount: this.collaborations.length,
        milestonesUnlocked: this.milestones.filter((m) => m.unlocked).length,
        score: Math.round(this.culturalImpact * 10 + this.collaborations.length * 50),
        lives: Math.max(0, Math.ceil(this.publicInterest / 20)),
        player: { x: 0.57, y: 0.38 }
      };
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    gameState;
    audio;
    onOpenTerminal;
    bgImage;
    railGraphics;
    pulseGraphics;
    reticleGraphics;
    nodeVisuals = /* @__PURE__ */ new Map();
    corridorHits = /* @__PURE__ */ new Map();
    trains = [];
    dustMotes = [];
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    animTime = 0;
    steamTimer = 0;
    boundStateChanged;
    boundMapCallout;
    boundTrainArrived;
    boundResize;
    constructor() {
      super({ key: "MapScene" });
    }
    configure(state, audio, onOpenTerminal) {
      this.gameState = state;
      this.audio = audio;
      this.onOpenTerminal = onOpenTerminal;
    }
    preload() {
      this.load.image("migration_map", "assets/backgrounds/migration_map.png");
      this.load.image("harlem_hub", "assets/sprites/harlem_hub.png");
      this.load.image("train_locomotive", "assets/sprites/train_locomotive.png");
    }
    create() {
      this.nodeVisuals.clear();
      this.corridorHits.clear();
      this.trains = [];
      this.dustMotes = [];
      this.animTime = 0;
      this.bgImage = this.add.image(0, 0, "migration_map").setOrigin(0.5, 0.5).setDepth(0);
      this.railGraphics = this.add.graphics().setDepth(2);
      this.pulseGraphics = this.add.graphics().setDepth(3);
      this.reticleGraphics = this.add.graphics().setDepth(6);
      for (let i = 0; i < 28; i++) {
        this.dustMotes.push({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 8e-3,
          vy: -6e-3 - Math.random() * 0.01,
          r: 1.2 + Math.random() * 1.8,
          alpha: 0.18 + Math.random() * 0.35
        });
      }
      for (const corr of this.gameState.corridors) {
        const hitZone = this.add.zone(0, 0, 56, 36).setDepth(5).setInteractive({ useHandCursor: true });
        hitZone.on("pointerdown", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playClick();
          const latest = this.gameState.getCorridorById(corr.id);
          if (latest) {
            this.gameState.selectCorridor(latest.id);
          }
        });
        const badgeContainer = this.add.container(0, 0).setDepth(8).setVisible(false);
        const diamond = this.add.polygon(0, 0, [0, -14, 18, 0, 0, 14, -18, 0], 13191736, 0.96).setStrokeStyle(1.8, 16109176);
        const badgeText = this.add.text(0, 0, "!", {
          fontFamily: '"Chakra Petch", sans-serif',
          fontSize: "14px",
          fontStyle: "bold",
          color: "#FFF6E5"
        }).setOrigin(0.5);
        badgeContainer.add([diamond, badgeText]);
        this.corridorHits.set(corr.id, {
          corridor: corr,
          hitZone,
          badgeContainer,
          badgeBg: diamond,
          badgeText
        });
      }
      for (const city of CITY_NODES) {
        const container = this.add.container(0, 0).setDepth(7);
        const haloColor = city.kind === "harlem" ? 16109176 : city.kind === "pull" ? 14725199 : city.kind === "push" ? 14247227 : 12092988;
        const halo = this.add.circle(0, 0, city.kind === "harlem" ? 32 : 16, haloColor, 0.22);
        container.add(halo);
        if (city.kind === "harlem") {
          const hubImg = this.add.image(0, -4, "harlem_hub").setDisplaySize(58, 58);
          container.add(hubImg);
        } else if (city.kind === "pull") {
          const outer = this.add.circle(0, 0, 11, 1315093, 0.95).setStrokeStyle(2.5, 16109176);
          const inner = this.add.circle(0, 0, 5, 14725199, 1);
          container.add([outer, inner]);
        } else if (city.kind === "corridor") {
          const hex = this.add.polygon(0, 0, [0, -10, 9, -5, 9, 5, 0, 10, -9, 5, -9, -5], 2497046, 0.96).setStrokeStyle(2, 14725199);
          const core = this.add.circle(0, 0, 3.5, 16109176, 1);
          container.add([hex, core]);
        } else {
          const dia = this.add.polygon(0, 0, [0, -11, 11, 0, 0, 11, -11, 0], 2758676, 0.96).setStrokeStyle(2, 15764061);
          const core = this.add.circle(0, 0, 3.5, 15764061, 1);
          container.add([dia, core]);
        }
        const labelY = city.kind === "harlem" ? 34 : 21;
        const labelText = city.kind === "harlem" ? "HARLEM \xB7 NY" : city.name.toUpperCase();
        const label = this.add.text(0, labelY, labelText, {
          fontFamily: '"Chakra Petch", sans-serif',
          fontSize: city.kind === "harlem" ? "12px" : "10.5px",
          fontStyle: "bold",
          color: city.kind === "harlem" ? "#F5CE78" : "#F4EBD9",
          letterSpacing: 1
        }).setOrigin(0.5);
        const padX = 6;
        const labelBg = this.add.rectangle(0, labelY, label.width + padX * 2, label.height + 4, 1315093, 0.86).setStrokeStyle(1, city.kind === "harlem" ? 14725199 : 9194012);
        container.add([labelBg, label]);
        const hitRadius = city.kind === "harlem" ? 36 : 22;
        const hit = this.add.circle(0, 0, hitRadius, 16777215, 1e-3).setInteractive({ useHandCursor: true });
        hit.on("pointerdown", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playClick();
          this.gameState.selectCity(city.id);
          if (city.kind === "harlem" && this.gameState.screen === "playing" && this.gameState.terminalArrivals.length > 0) {
            this.tweens.add({
              targets: halo,
              scale: { from: 1, to: 1.4 },
              alpha: { from: 0.45, to: 0.16 },
              duration: 360,
              yoyo: true
            });
          }
        });
        container.add(hit);
        this.nodeVisuals.set(city.id, { city, container, halo, label, labelBg });
      }
      this.spawnTrain(["ms-mem", "mem-chi", "chi-det", "det-har"], 0.25, 0.22, false);
      this.spawnTrain(["al-ga", "ga-car", "car-dc", "dc-har"], 0.65, 0.24, true);
      this.spawnTrain(["al-mem", "mem-chi", "chi-det", "det-har"], 0.1, 0.19, false);
      this.boundStateChanged = () => this.drawStaticRails();
      this.boundMapCallout = (cityId, text, color) => this.spawnCallout(cityId, text, color);
      this.boundTrainArrived = () => this.triggerTrainArrivalPulse();
      this.boundResize = () => this.handleLayout();
      this.gameState.on("stateChanged", this.boundStateChanged);
      this.gameState.on("mapCallout", this.boundMapCallout);
      this.gameState.on("trainArrived", this.boundTrainArrived);
      this.scale.on("resize", this.boundResize);
      this.events.once("shutdown", () => {
        this.gameState.off("stateChanged", this.boundStateChanged);
        this.gameState.off("mapCallout", this.boundMapCallout);
        this.gameState.off("trainArrived", this.boundTrainArrived);
        this.scale.off("resize", this.boundResize);
      });
      this.handleLayout();
    }
    spawnTrain(corridorIds, initialT, speed, isFeatured) {
      const sprite = this.add.image(0, 0, "train_locomotive").setDisplaySize(isFeatured ? 44 : 36, isFeatured ? 22 : 18).setDepth(9).setInteractive({ useHandCursor: true });
      sprite.on("pointerdown", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playTrainWhistle();
        if (this.gameState.screen === "playing" && this.onOpenTerminal) {
          this.onOpenTerminal();
        }
      });
      this.trains.push({
        sprite,
        corridorIds,
        segIndex: Math.floor(initialT * corridorIds.length) % corridorIds.length,
        t: initialT * corridorIds.length % 1,
        speed,
        isFeatured
      });
    }
    toWorld(nx, ny) {
      return {
        x: this.mapRect.x + nx * this.mapRect.w,
        y: this.mapRect.y + ny * this.mapRect.h
      };
    }
    handleLayout() {
      const w = this.scale.width;
      const h = this.scale.height;
      const imgAspect = 2048 / 1024;
      const viewAspect = w / Math.max(1, h);
      let drawW;
      let drawH;
      if (viewAspect > imgAspect) {
        drawW = w;
        drawH = w / imgAspect;
      } else {
        drawH = h;
        drawW = h * imgAspect;
      }
      const deskOffset = w >= 880 ? -110 : 0;
      const centerX = w * 0.5 + deskOffset;
      const centerY = h * 0.52;
      this.bgImage.setPosition(centerX, centerY).setDisplaySize(drawW, drawH);
      this.mapRect = {
        x: centerX - drawW * 0.5,
        y: centerY - drawH * 0.5,
        w: drawW,
        h: drawH
      };
      for (const nv of this.nodeVisuals.values()) {
        const pos = this.toWorld(nv.city.nx, nv.city.ny);
        nv.container.setPosition(pos.x, pos.y);
      }
      for (const ch of this.corridorHits.values()) {
        const fromCity = this.gameState.getCityById(ch.corridor.from);
        const toCity = this.gameState.getCityById(ch.corridor.to);
        if (!fromCity || !toCity) continue;
        const a = this.toWorld(fromCity.nx, fromCity.ny);
        const b = this.toWorld(toCity.nx, toCity.ny);
        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5;
        ch.hitZone.setPosition(mx, my);
        ch.badgeContainer.setPosition(mx, my);
      }
      this.drawStaticRails();
    }
    drawStaticRails() {
      this.railGraphics.clear();
      const activeIds = new Set(ROUTE_DEFINITIONS[this.gameState.activeRouteOption].corridors);
      for (const corr of this.gameState.corridors) {
        const fromCity = this.gameState.getCityById(corr.from);
        const toCity = this.gameState.getCityById(corr.to);
        if (!fromCity || !toCity) continue;
        const a = this.toWorld(fromCity.nx, fromCity.ny);
        const b = this.toWorld(toCity.nx, toCity.ny);
        const isActive = activeIds.has(corr.id);
        const isSelected = this.gameState.selectedCorridorId === corr.id;
        this.railGraphics.lineStyle(isActive ? 7 : 5, 1315093, 0.85);
        this.railGraphics.beginPath();
        this.railGraphics.moveTo(a.x, a.y);
        this.railGraphics.lineTo(b.x, b.y);
        this.railGraphics.strokePath();
        const railColor = corr.blocked ? 13191736 : isSelected ? 16773314 : isActive ? 16109176 : 10383923;
        const railWidth = corr.blocked ? 3.5 : isActive ? 3.2 : 2;
        const railAlpha = corr.blocked ? 0.95 : isActive ? 0.95 : 0.65;
        this.railGraphics.lineStyle(railWidth, railColor, railAlpha);
        this.railGraphics.beginPath();
        this.railGraphics.moveTo(a.x, a.y);
        this.railGraphics.lineTo(b.x, b.y);
        this.railGraphics.strokePath();
        const hitObj = this.corridorHits.get(corr.id);
        if (hitObj) {
          hitObj.badgeContainer.setVisible(corr.blocked);
        }
      }
    }
    triggerTrainArrivalPulse() {
      const harlem = this.nodeVisuals.get("harlem");
      if (!harlem) return;
      const pos = this.toWorld(harlem.city.nx, harlem.city.ny);
      const ring = this.add.circle(pos.x, pos.y, 18, 16109176, 0).setStrokeStyle(3, 16109176, 0.95).setDepth(10);
      this.tweens.add({
        targets: ring,
        radius: 64,
        alpha: 0,
        duration: 850,
        ease: "Cubic.easeOut",
        onComplete: () => ring.destroy()
      });
    }
    spawnCallout(cityId, text, color) {
      const city = this.gameState.getCityById(cityId);
      if (!city) return;
      const pos = this.toWorld(city.nx, city.ny);
      const callout = this.add.text(pos.x, pos.y - 34, text, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: "13px",
        fontStyle: "bold",
        color,
        stroke: "#141115",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(20);
      this.tweens.add({
        targets: callout,
        y: pos.y - 74,
        alpha: 0,
        duration: 1550,
        ease: "Cubic.easeOut",
        onComplete: () => callout.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.animTime += dt;
      this.steamTimer += dt;
      this.pulseGraphics.clear();
      const activeIds = ROUTE_DEFINITIONS[this.gameState.activeRouteOption].corridors;
      for (const id of activeIds) {
        const corr = this.gameState.getCorridorById(id);
        if (!corr) continue;
        const fromCity = this.gameState.getCityById(corr.from);
        const toCity = this.gameState.getCityById(corr.to);
        if (!fromCity || !toCity) continue;
        const a = this.toWorld(fromCity.nx, fromCity.ny);
        const b = this.toWorld(toCity.nx, toCity.ny);
        const dotColor = corr.blocked ? 16743275 : 16773838;
        for (let i = 0; i < 3; i++) {
          const prog = (this.animTime * 0.45 + i / 3) % 1;
          const px = import_phaser.default.Math.Linear(a.x, b.x, prog);
          const py = import_phaser.default.Math.Linear(a.y, b.y, prog);
          this.pulseGraphics.fillStyle(dotColor, 0.85);
          this.pulseGraphics.fillCircle(px, py, corr.blocked ? 2.5 : 3);
        }
      }
      const w = this.scale.width;
      const h = this.scale.height;
      for (const m of this.dustMotes) {
        m.x = (m.x + m.vx * dt + 1) % 1;
        m.y = (m.y + m.vy * dt + 1) % 1;
        this.pulseGraphics.fillStyle(16109176, m.alpha * (0.65 + 0.35 * Math.sin(this.animTime * 2 + m.x * 10)));
        this.pulseGraphics.fillCircle(m.x * w, m.y * h, m.r);
      }
      const pulseScale = 1 + 0.12 * Math.sin(this.animTime * 5.2);
      for (const ch of this.corridorHits.values()) {
        if (ch.badgeContainer.visible) {
          ch.badgeContainer.setScale(pulseScale);
        }
      }
      this.reticleGraphics.clear();
      if (this.gameState.selectedCityId) {
        const nv = this.nodeVisuals.get(this.gameState.selectedCityId);
        if (nv) {
          const r = nv.city.kind === "harlem" ? 40 : 21;
          const rot = this.animTime * 0.8;
          this.reticleGraphics.lineStyle(2, 16109176, 0.9);
          for (let i = 0; i < 4; i++) {
            const ang = rot + i * Math.PI / 2;
            const x1 = nv.container.x + Math.cos(ang - 0.32) * r;
            const y1 = nv.container.y + Math.sin(ang - 0.32) * r;
            const x2 = nv.container.x + Math.cos(ang + 0.32) * r;
            const y2 = nv.container.y + Math.sin(ang + 0.32) * r;
            this.reticleGraphics.beginPath();
            this.reticleGraphics.moveTo(x1, y1);
            this.reticleGraphics.lineTo(x2, y2);
            this.reticleGraphics.strokePath();
          }
        }
      }
      const spawnSteam = this.steamTimer >= 0.24;
      if (spawnSteam) this.steamTimer = 0;
      for (const train of this.trains) {
        const corrId = train.corridorIds[train.segIndex];
        const corr = this.gameState.getCorridorById(corrId);
        if (!corr) continue;
        const fromCity = this.gameState.getCityById(corr.from);
        const toCity = this.gameState.getCityById(corr.to);
        if (!fromCity || !toCity) continue;
        const mult = corr.blocked ? 0.25 : 1;
        train.t += train.speed * mult * dt;
        if (train.t >= 1) {
          train.t -= 1;
          train.segIndex = (train.segIndex + 1) % train.corridorIds.length;
        }
        const curCorr = this.gameState.getCorridorById(train.corridorIds[train.segIndex]) ?? corr;
        const cA = this.gameState.getCityById(curCorr.from);
        const cB = this.gameState.getCityById(curCorr.to);
        const pA = this.toWorld(cA.nx, cA.ny);
        const pB = this.toWorld(cB.nx, cB.ny);
        const tx = import_phaser.default.Math.Linear(pA.x, pB.x, train.t);
        const ty = import_phaser.default.Math.Linear(pA.y, pB.y, train.t);
        const angle = import_phaser.default.Math.Angle.Between(pA.x, pA.y, pB.x, pB.y);
        train.sprite.setPosition(tx, ty);
        train.sprite.setRotation(angle);
        if (spawnSteam) {
          const puff = this.add.circle(tx, ty, 3, 16051161, 0.42).setDepth(8);
          this.tweens.add({
            targets: puff,
            scale: 2.2,
            alpha: 0,
            y: ty - 10,
            duration: 600,
            onComplete: () => puff.destroy()
          });
        }
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    state;
    audio;
    uiLayer;
    titleModal;
    guideModal;
    endModal;
    toastBanner;
    deskPanel;
    activeTab = "desk";
    toastTimer = null;
    constructor(state, audio) {
      this.state = state;
      this.audio = audio;
      this.uiLayer = document.getElementById("ui-layer");
      this.titleModal = document.getElementById("title-modal");
      this.guideModal = document.getElementById("guide-modal");
      this.endModal = document.getElementById("end-modal");
      this.toastBanner = document.getElementById("toast-banner");
      this.deskPanel = document.getElementById("desk-panel");
      this.bindEvents();
      this.renderAll();
    }
    selectTab(tab) {
      this.activeTab = tab;
      this.deskPanel.classList.remove("collapsed");
      document.querySelectorAll(".tab-btn").forEach((btn) => {
        const isMatch = btn.dataset.tab === tab;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-selected", String(isMatch));
      });
      document.getElementById("tab-desk").classList.toggle("hidden", tab !== "desk");
      document.getElementById("tab-terminal").classList.toggle("hidden", tab !== "terminal");
      document.getElementById("tab-collab").classList.toggle("hidden", tab !== "collab");
    }
    openGuide() {
      this.guideModal.classList.remove("hidden");
    }
    closeGuide() {
      this.guideModal.classList.add("hidden");
    }
    bindEvents() {
      document.getElementById("btn-start-game").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playBrassChord(false);
        this.state.startGame();
      });
      document.getElementById("insp-close")?.addEventListener("click", () => {
        this.audio.playClick();
        this.state.selectCity(null);
        this.state.selectCorridor(null);
      });
      document.getElementById("tip-close")?.addEventListener("click", () => {
        this.audio.playClick();
        document.getElementById("first-turn-tip")?.classList.add("hidden");
      });
      document.getElementById("btn-guide").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playClick();
        this.openGuide();
      });
      document.getElementById("btn-close-guide").addEventListener("click", () => {
        this.audio.playClick();
        this.closeGuide();
      });
      document.getElementById("btn-retry").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playBrassChord(false);
        this.state.startGame();
      });
      document.getElementById("btn-mute").addEventListener("click", () => {
        this.audio.toggleMute();
        this.updateMuteButton();
      });
      document.getElementById("mobile-desk-toggle").addEventListener("click", () => {
        this.audio.playClick();
        this.deskPanel.classList.toggle("collapsed");
      });
      document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playClick();
          const tab = btn.dataset.tab;
          this.selectTab(tab);
        });
      });
      document.getElementById("essay-minus").addEventListener("click", () => {
        if (this.state.adjustSchedule("essays", -1)) this.audio.playClick();
      });
      document.getElementById("essay-plus").addEventListener("click", () => {
        if (this.state.adjustSchedule("essays", 1)) this.audio.playClick();
      });
      document.getElementById("jazz-minus").addEventListener("click", () => {
        if (this.state.adjustSchedule("jazz", -1)) this.audio.playClick();
      });
      document.getElementById("jazz-plus").addEventListener("click", () => {
        if (this.state.adjustSchedule("jazz", 1)) this.audio.playClick();
      });
      document.getElementById("btn-quick-route").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playRailSwitch();
        this.state.toggleShipmentRoute();
      });
      document.getElementById("btn-publish").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playPressClack();
        this.state.publishWeek();
      });
      document.getElementById("btn-host-collab").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const rec = this.state.hostCollaboration();
        if (rec) this.audio.playBrassChord(false);
      });
      this.state.on("stateChanged", () => this.renderAll());
      this.state.on("toast", (msg) => this.showToast(msg));
      this.state.on("trainArrived", () => this.audio.playTrainWhistle());
      this.state.on("screenChanged", (screen) => {
        if (screen === "victory") this.audio.playBrassChord(true);
        if (screen === "gameover") this.audio.playGameOver();
        this.renderAll();
      });
      this.state.on("citySelected", (city) => this.renderCityInspector(city));
      this.state.on("corridorSelected", (corr) => this.renderCorridorInspector(corr));
    }
    showToast(msg) {
      this.toastBanner.textContent = msg;
      this.toastBanner.classList.add("show");
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.classList.remove("show");
      }, 3200);
    }
    updateMuteButton() {
      const btn = document.getElementById("btn-mute");
      btn.textContent = this.audio.isMuted() ? "\u266A Off" : "\u266A On";
    }
    portraitBgPos(index) {
      const col = index % 4;
      const row = Math.floor(index / 4);
      const xPct = col / 3 * 100;
      const yPct = row * 100;
      return `${xPct}% ${yPct}%`;
    }
    renderAll() {
      this.updateMuteButton();
      const screen = this.state.screen;
      this.titleModal.classList.toggle("hidden", screen !== "title");
      this.uiLayer.classList.toggle("hidden", screen === "title");
      this.endModal.classList.toggle("hidden", screen !== "victory" && screen !== "gameover");
      const rec = this.state.records;
      const recLine = document.getElementById("best-record-line");
      if (rec.victories > 0 && rec.fastestWinWeeks !== null) {
        recLine.textContent = `Victories: ${rec.victories} \xB7 Fastest Renaissance: ${rec.fastestWinWeeks} Weeks`;
      } else if (rec.bestImpact > 0) {
        recLine.textContent = `Highest Cultural Impact Reached: ${rec.bestImpact}%`;
      } else {
        recLine.textContent = "";
      }
      document.getElementById("hud-week").textContent = formatWeekDate(this.state.week);
      const interest = Math.round(this.state.publicInterest);
      const impact = Math.round(this.state.culturalImpact);
      document.getElementById("hud-interest-val").textContent = `${interest}%`;
      const interestBar = document.getElementById("hud-interest-bar");
      interestBar.style.width = `${interest}%`;
      interestBar.classList.toggle("low", interest <= 30);
      document.getElementById("hud-impact-val").textContent = `${impact}%`;
      document.getElementById("hud-impact-bar").style.width = `${impact}%`;
      document.getElementById("hud-influence").textContent = `$${Math.round(this.state.influence)}`;
      document.getElementById("terminal-badge").textContent = String(this.state.terminalArrivals.length);
      document.getElementById("roster-badge").textContent = String(this.state.roster.length);
      this.renderDeskTab();
      this.renderTerminalTab();
      this.renderCollabTab();
      if (this.state.selectedCorridorId) {
        this.renderCorridorInspector(this.state.getCorridorById(this.state.selectedCorridorId) ?? null);
      } else if (this.state.selectedCityId) {
        this.renderCityInspector(this.state.getCityById(this.state.selectedCityId) ?? null);
      }
      if (screen === "victory" || screen === "gameover") {
        this.renderEndScreen(screen === "victory");
      }
    }
    renderDeskTab() {
      const proj = this.state.computeWeeklyProjection();
      document.getElementById("issue-headline").textContent = `Edition #${this.state.week} \xB7 Weekly Schedule`;
      document.getElementById("essay-val").textContent = String(this.state.essays);
      document.getElementById("jazz-val").textContent = String(this.state.jazz);
      const used = this.state.essays + this.state.jazz;
      document.getElementById("slots-used").textContent = `${used} / ${this.state.maxSlots}`;
      document.getElementById("essay-minus").disabled = this.state.essays <= 0;
      document.getElementById("essay-plus").disabled = used >= this.state.maxSlots;
      document.getElementById("jazz-minus").disabled = this.state.jazz <= 0;
      document.getElementById("jazz-plus").disabled = used >= this.state.maxSlots;
      const balEl = document.getElementById("balance-label");
      balEl.textContent = proj.balanceLabel;
      balEl.className = `balance-status ${proj.balanceClass}`;
      const sign = (n) => n >= 0 ? `+${n}` : `${n}`;
      document.getElementById("proj-interest").textContent = `${sign(proj.interestDelta)}%`;
      document.getElementById("proj-impact").textContent = `+${proj.impactDelta}%`;
      const shipBox = document.getElementById("shipment-box");
      const shipTitle = document.getElementById("shipment-title");
      const shipDetail = document.getElementById("shipment-detail");
      const routeLabel = this.state.activeRouteOption === "eastern" ? "Seaboard" : "Midwest";
      shipBox.classList.toggle("blocked", !proj.routeClear);
      if (proj.routeClear) {
        shipTitle.textContent = `${routeLabel} Route: Clear`;
        shipDetail.textContent = "Manuscripts arrive on time (+4% Impact, +$8 Influence bonus).";
      } else {
        const blockedNames = proj.blockedCorridorsOnRoute.map((c) => c.name).join(", ");
        shipTitle.textContent = `${routeLabel} Route: BLOCKED!`;
        shipDetail.textContent = `Transit delay on ${blockedNames}. Click "Reroute" or click the red rail line on the map to clear ($15).`;
      }
    }
    renderTerminalTab() {
      const list = document.getElementById("terminal-list");
      list.innerHTML = "";
      if (this.state.terminalArrivals.length === 0) {
        const empty = document.createElement("div");
        empty.className = "parchment-card";
        empty.innerHTML = "<h4>Platform Clear</h4><p>All arriving artists from this week's express have been recruited! Publish the next edition to welcome the next train.</p>";
        list.appendChild(empty);
        return;
      }
      for (const artist of this.state.terminalArrivals) {
        const card = document.createElement("div");
        card.className = "artist-card";
        const portrait = document.createElement("div");
        portrait.className = "portrait-frame";
        portrait.style.backgroundPosition = this.portraitBgPos(artist.portraitIndex);
        const info = document.createElement("div");
        info.className = "artist-info";
        info.innerHTML = `
        <div class="artist-name">${artist.name}</div>
        <div class="artist-meta">${artist.discipline} \xB7 From ${artist.originName}</div>
        <div class="artist-trait"><strong>${artist.traitName}:</strong> ${artist.traitDesc}</div>
      `;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-secondary";
        btn.style.color = "#141115";
        btn.style.background = "#E0B04F";
        btn.style.borderColor = "#8C4A1C";
        btn.style.flexShrink = "0";
        btn.textContent = `$${artist.cost}`;
        btn.disabled = this.state.influence < artist.cost;
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          if (this.state.recruitArtist(artist.id)) {
            this.audio.playBrassChord(false);
          }
        });
        card.append(portrait, info, btn);
        list.appendChild(card);
      }
    }
    renderCollabTab() {
      const slotA = document.getElementById("collab-slot-a");
      const slotB = document.getElementById("collab-slot-b");
      const btnHost = document.getElementById("btn-host-collab");
      const selA = this.state.roster.find((a) => a.id === this.state.selectedCollabIds[0]);
      const selB = this.state.roster.find((a) => a.id === this.state.selectedCollabIds[1]);
      slotA.innerHTML = selA ? `<strong style="color:var(--brass-bright); font-family:var(--font-display);">${selA.name}</strong><small style="color:var(--parchment-muted)">${selA.discipline}</small>` : "Select Artist 1";
      slotB.innerHTML = selB ? `<strong style="color:var(--brass-bright); font-family:var(--font-display);">${selB.name}</strong><small style="color:var(--parchment-muted)">${selB.discipline}</small>` : "Select Artist 2";
      const check = this.state.canHostCollaboration();
      btnHost.disabled = !check.valid;
      btnHost.textContent = check.valid && check.pairTitle ? `Host: ${check.pairTitle}` : "Host Collaboration";
      const rosterList = document.getElementById("roster-list");
      rosterList.innerHTML = "";
      for (const artist of this.state.roster) {
        const card = this.buildRosterCard(artist);
        rosterList.appendChild(card);
      }
      const unlockedCount = this.state.milestones.filter((m) => m.unlocked).length;
      document.getElementById("milestone-count").textContent = `${unlockedCount}/${this.state.milestones.length}`;
      const mList = document.getElementById("milestone-list");
      mList.innerHTML = "";
      for (const m of this.state.milestones) {
        const row = document.createElement("div");
        row.className = `milestone-item ${m.unlocked ? "unlocked" : ""}`;
        row.innerHTML = `
        <span>${m.unlocked ? "\u2605 " : "\u25C7 "}${m.title}</span>
        <small style="opacity:0.85; font-family:var(--font-display); font-size:10px;">${m.unlocked ? "DONE" : m.requirement}</small>
      `;
        mList.appendChild(row);
      }
    }
    buildRosterCard(artist) {
      const isSelected = this.state.selectedCollabIds.includes(artist.id);
      const onCooldown = artist.cooldownWeeks > 0;
      const card = document.createElement("div");
      card.className = `artist-card ${isSelected ? "selected" : ""} ${onCooldown ? "cooldown" : ""}`;
      card.style.cursor = onCooldown ? "default" : "pointer";
      const portrait = document.createElement("div");
      portrait.className = "portrait-frame";
      portrait.style.width = "46px";
      portrait.style.height = "46px";
      portrait.style.backgroundPosition = this.portraitBgPos(artist.portraitIndex);
      const info = document.createElement("div");
      info.className = "artist-info";
      info.innerHTML = `
      <div class="artist-name">${artist.name}</div>
      <div class="artist-meta">${artist.discipline} ${onCooldown ? `\xB7 Resting (${artist.cooldownWeeks}w)` : "\xB7 Ready"}</div>
    `;
      card.append(portrait, info);
      if (!onCooldown) {
        card.addEventListener("click", () => {
          this.audio.playClick();
          this.state.toggleCollabArtist(artist.id);
        });
      }
      return card;
    }
    renderCityInspector(city) {
      const card = document.getElementById("inspector-card");
      if (!city) {
        card.classList.add("hidden");
        return;
      }
      card.classList.remove("hidden");
      document.getElementById("insp-title").textContent = city.name;
      const badge = document.getElementById("insp-badge");
      if (city.kind === "push") {
        badge.textContent = "Push Region";
        badge.className = "badge badge-push";
      } else if (city.kind === "pull") {
        badge.textContent = "Pull Hub";
        badge.className = "badge badge-pull";
      } else if (city.kind === "harlem") {
        badge.textContent = "Cultural HQ";
        badge.className = "badge badge-hub";
      } else {
        badge.textContent = "Rail Junction";
        badge.className = "badge badge-pull";
      }
      document.getElementById("insp-desc").textContent = city.summary;
      const list = document.getElementById("insp-factors");
      list.innerHTML = "";
      for (const f of city.factors) {
        const li = document.createElement("li");
        li.textContent = f;
        list.appendChild(li);
      }
      const actions = document.getElementById("insp-actions");
      actions.innerHTML = "";
      if (city.kind === "harlem") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-secondary";
        btn.textContent = `Scout Terminal (${this.state.terminalArrivals.length})`;
        btn.addEventListener("click", () => {
          this.audio.playClick();
          this.selectTab("terminal");
        });
        actions.appendChild(btn);
      }
    }
    renderCorridorInspector(corr) {
      const card = document.getElementById("inspector-card");
      if (!corr) {
        card.classList.add("hidden");
        return;
      }
      card.classList.remove("hidden");
      document.getElementById("insp-title").textContent = corr.name;
      const badge = document.getElementById("insp-badge");
      badge.textContent = corr.blocked ? "Transit Block" : "Rail Open";
      badge.className = corr.blocked ? "badge badge-alert" : "badge badge-hub";
      const fromName = this.state.getCityById(corr.from)?.name ?? corr.from;
      const toName = this.state.getCityById(corr.to)?.name ?? corr.to;
      document.getElementById("insp-desc").textContent = corr.blocked ? corr.blockReason ?? "Southern transit delay stalling freshly printed manuscripts." : `Open rail corridor linking ${fromName} to ${toName}.`;
      const list = document.getElementById("insp-factors");
      list.innerHTML = `<li>Active Shipment Path: ${ROUTE_DEFINITIONS[this.state.activeRouteOption].label}</li>`;
      const actions = document.getElementById("insp-actions");
      actions.innerHTML = "";
      if (corr.blocked) {
        const clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "btn-secondary";
        clearBtn.textContent = "Clear Block ($15)";
        clearBtn.disabled = this.state.influence < 15;
        clearBtn.addEventListener("click", () => {
          if (this.state.clearBlockade(corr.id)) {
            this.audio.playRailSwitch();
          }
        });
        actions.appendChild(clearBtn);
      }
      const rerouteBtn = document.createElement("button");
      rerouteBtn.type = "button";
      rerouteBtn.className = "btn-secondary";
      rerouteBtn.textContent = "Switch Corridor";
      rerouteBtn.addEventListener("click", () => {
        this.audio.playRailSwitch();
        this.state.toggleShipmentRoute();
      });
      actions.appendChild(rerouteBtn);
    }
    renderEndScreen(isVictory) {
      document.getElementById("end-kicker").textContent = isVictory ? "Harlem Renaissance Milestone Achieved" : "Presses Halted \xB7 Public Interest Lost";
      document.getElementById("end-title").textContent = isVictory ? "A Lasting Cultural Movement" : "The Beacon Went Dark";
      document.getElementById("end-message").textContent = isVictory ? `In ${this.state.week} weeks, The Harlem Beacon united newly arrived musicians, poets, visual artists, and journalists into a defining American civic and artistic movement.` : "Public Interest faded before the movement reached critical mass. Balance Literary Essays with Jazz Nights and keep Southern rail manuscripts flowing on time.";
      document.getElementById("end-weeks").textContent = String(this.state.week);
      document.getElementById("end-impact").textContent = `${Math.round(this.state.culturalImpact)}%`;
      document.getElementById("end-artists").textContent = String(this.state.roster.length);
      document.getElementById("end-collabs").textContent = String(this.state.collaborations.length);
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const audio = new HarlemAudio();
    void audio.init();
    const state = new HarlemGameState();
    void state.loadRecords();
    const hud = new HudController(state, audio);
    const mapScene = new MapScene();
    mapScene.configure(state, audio, () => hud.selectTab("terminal"));
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#141115",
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
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    window.addEventListener("keydown", (e) => {
      if (state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        document.getElementById("btn-start-game")?.click();
        return;
      }
      if (state.screen !== "playing") return;
      if (e.key === "1") hud.selectTab("desk");
      else if (e.key === "2") hud.selectTab("terminal");
      else if (e.key === "3") hud.selectTab("collab");
      else if (e.key === "m" || e.key === "M") {
        audio.toggleMute();
        state.emit("stateChanged");
      } else if (e.key === "h" || e.key === "H") {
        hud.openGuide();
      } else if (e.key === "Escape") {
        hud.closeGuide();
      }
    });
    let prevButtons = [];
    const pollGamepad = () => {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads[0];
      if (pad) {
        const pressed = (idx) => Boolean(pad.buttons[idx]?.pressed && !prevButtons[idx]);
        if (state.screen === "title" && pressed(0)) {
          document.getElementById("btn-start-game")?.click();
        } else if (state.screen === "playing") {
          if (pressed(4)) hud.selectTab("desk");
          if (pressed(5)) hud.selectTab("terminal");
          if (pressed(3)) hud.selectTab("collab");
        }
        prevButtons = pad.buttons.map((b) => Boolean(b?.pressed));
      }
      requestAnimationFrame(pollGamepad);
    };
    requestAnimationFrame(pollGamepad);
    window.game = {
      get state() {
        return state.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          mapScene.update(i * 16.67, 16.67);
        }
      },
      pause() {
        game.scene.pause("MapScene");
      },
      resume() {
        game.scene.resume("MapScene");
      },
      startGame() {
        state.startGame();
        hud.closeGuide();
      },
      publishWeek() {
        state.publishWeek();
      },
      selectTab(tab) {
        hud.selectTab(tab);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUh1c2hzSi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL2RhdGEudHMiLCAiLi4vc3JjL2dhbWVTdGF0ZS50cyIsICIuLi9zcmMvc2NlbmVzL01hcFNjZW5lLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBIYXJsZW1BdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgSGFybGVtR2FtZVN0YXRlIH0gZnJvbSAnLi9nYW1lU3RhdGUnO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9IdWRDb250cm9sbGVyJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3IgYnVuZGxlZCBPRkwgZm9udHMgYmVmb3JlIGNyZWF0aW5nIFBoYXNlciB0ZXh0IG9iamVjdHNcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBIYXJsZW1BdWRpbygpO1xuICB2b2lkIGF1ZGlvLmluaXQoKTtcblxuICBjb25zdCBzdGF0ZSA9IG5ldyBIYXJsZW1HYW1lU3RhdGUoKTtcbiAgdm9pZCBzdGF0ZS5sb2FkUmVjb3JkcygpO1xuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHN0YXRlLCBhdWRpbyk7XG5cbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcbiAgbWFwU2NlbmUuY29uZmlndXJlKHN0YXRlLCBhdWRpbywgKCkgPT4gaHVkLnNlbGVjdFRhYigndGVybWluYWwnKSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxNDExMTUnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgaWYgKGNhbnZhcykge1xuICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEtleWJvYXJkIHNob3J0Y3V0cyBmb3IgZGVza3RvcCBhY2Nlc3NpYmlsaXR5XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnICYmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJyk/LmNsaWNrKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgaWYgKGUua2V5ID09PSAnMScpIGh1ZC5zZWxlY3RUYWIoJ2Rlc2snKTtcbiAgICBlbHNlIGlmIChlLmtleSA9PT0gJzInKSBodWQuc2VsZWN0VGFiKCd0ZXJtaW5hbCcpO1xuICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMycpIGh1ZC5zZWxlY3RUYWIoJ2NvbGxhYicpO1xuICAgIGVsc2UgaWYgKGUua2V5ID09PSAnbScgfHwgZS5rZXkgPT09ICdNJykge1xuICAgICAgYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgc3RhdGUuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ2gnIHx8IGUua2V5ID09PSAnSCcpIHtcbiAgICAgIGh1ZC5vcGVuR3VpZGUoKTtcbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgaHVkLmNsb3NlR3VpZGUoKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEJhc2ljIGhhcmR3YXJlIGdhbWVwYWQgcG9sbGluZyBmb3IgdGFiIGN5Y2xpbmcgJiBjb25maXJtXG4gIGxldCBwcmV2QnV0dG9uczogYm9vbGVhbltdID0gW107XG4gIGNvbnN0IHBvbGxHYW1lcGFkID0gKCkgPT4ge1xuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMgPyBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKSA6IFtdO1xuICAgIGNvbnN0IHBhZCA9IHBhZHNbMF07XG4gICAgaWYgKHBhZCkge1xuICAgICAgY29uc3QgcHJlc3NlZCA9IChpZHg6IG51bWJlcikgPT4gQm9vbGVhbihwYWQuYnV0dG9uc1tpZHhdPy5wcmVzc2VkICYmICFwcmV2QnV0dG9uc1tpZHhdKTtcbiAgICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgcHJlc3NlZCgwKSkge1xuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWdhbWUnKT8uY2xpY2soKTtcbiAgICAgIH0gZWxzZSBpZiAoc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgaWYgKHByZXNzZWQoNCkpIGh1ZC5zZWxlY3RUYWIoJ2Rlc2snKTtcbiAgICAgICAgaWYgKHByZXNzZWQoNSkpIGh1ZC5zZWxlY3RUYWIoJ3Rlcm1pbmFsJyk7XG4gICAgICAgIGlmIChwcmVzc2VkKDMpKSBodWQuc2VsZWN0VGFiKCdjb2xsYWInKTtcbiAgICAgIH1cbiAgICAgIHByZXZCdXR0b25zID0gcGFkLmJ1dHRvbnMubWFwKChiKSA9PiBCb29sZWFuKGI/LnByZXNzZWQpKTtcbiAgICB9XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHBvbGxHYW1lcGFkKTtcbiAgfTtcbiAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHBvbGxHYW1lcGFkKTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGF1dG9tYXRlZCBwbGF5dGVzdGluZyAmIGluc3BlY3Rpb25cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHN0YXRlLmdldFNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgbWFwU2NlbmUudXBkYXRlKGkgKiAxNi42NywgMTYuNjcpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBnYW1lLnNjZW5lLnBhdXNlKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgZ2FtZS5zY2VuZS5yZXN1bWUoJ01hcFNjZW5lJyk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICBzdGF0ZS5zdGFydEdhbWUoKTtcbiAgICAgIGh1ZC5jbG9zZUd1aWRlKCk7XG4gICAgfSxcbiAgICBwdWJsaXNoV2VlaygpIHtcbiAgICAgIHN0YXRlLnB1Ymxpc2hXZWVrKCk7XG4gICAgfSxcbiAgICBzZWxlY3RUYWIodGFiKSB7XG4gICAgICBodWQuc2VsZWN0VGFiKHRhYik7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgY2xhc3MgSGFybGVtQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBiZ21Mb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdoYXJsZW1faW5rX2JyYXNzX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBpbml0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9oYXJsZW1famF6el9iZ20ubXAzJyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5iZ21Mb2FkZWQgPSByZXMubG9hZGVkLmluY2x1ZGVzKCdiZ20nKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHRoaXMuYmdtTG9hZGVkID0gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkICYmIHRoaXMuYmdtTG9hZGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDkwMCB9KTtcbiAgICB9XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICAgIGlmICghbXV0ZWQgJiYgIXRoaXMuYmdtU3RhcnRlZCAmJiB0aGlzLmJnbUxvYWRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA0MDAgfSk7XG4gICAgfVxuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0U2Z4QnVzKCk6IHsgY3R4OiBBdWRpb0NvbnRleHQ7IG91dDogR2Fpbk5vZGUgfSB8IG51bGwge1xuICAgIGlmICh0aGlzLm1hbmFnZXIuaXNNdXRlZCgpKSByZXR1cm4gbnVsbDtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5tYW5hZ2VyLmNvbnRleHQ7XG4gICAgY29uc3Qgb3V0ID0gdGhpcy5tYW5hZ2VyLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIW91dCkgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHsgY3R4LCBvdXQgfTtcbiAgfVxuXG4gIHBsYXlDbGljaygpOiB2b2lkIHtcbiAgICBjb25zdCBidXMgPSB0aGlzLmdldFNmeEJ1cygpO1xuICAgIGlmICghYnVzKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gYnVzO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDY0MCwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMzIwLCBub3cgKyAwLjA0NSk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTYsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMDUpO1xuICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChvdXQpO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMDU1KTtcbiAgfVxuXG4gIHBsYXlSYWlsU3dpdGNoKCk6IHZvaWQge1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMuZ2V0U2Z4QnVzKCk7XG4gICAgaWYgKCFidXMpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBidXM7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgWzAsIDAuMDc1XS5mb3JFYWNoKChvZmZzZXQsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc3F1YXJlJztcbiAgICAgIGNvbnN0IGZyZXEgPSBpZHggPT09IDAgPyAxOTAgOiAyODA7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIG5vdyArIG9mZnNldCk7XG4gICAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoZnJlcSAqIDAuNTUsIG5vdyArIG9mZnNldCArIDAuMDcpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTQsIG5vdyArIG9mZnNldCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgb2Zmc2V0ICsgMC4wOCk7XG4gICAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChvdXQpO1xuICAgICAgb3NjLnN0YXJ0KG5vdyArIG9mZnNldCk7XG4gICAgICBvc2Muc3RvcChub3cgKyBvZmZzZXQgKyAwLjA4NSk7XG4gICAgfSk7XG4gIH1cblxuICBwbGF5VHJhaW5XaGlzdGxlKCk6IHZvaWQge1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMuZ2V0U2Z4QnVzKCk7XG4gICAgaWYgKCFidXMpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBidXM7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgLy8gVHdvLWNoaW1lIHZpbnRhZ2Ugc3RlYW0gd2hpc3RsZSAoRDUgKyBGIzUpXG4gICAgY29uc3QgZnJlcXMgPSBbNTg3LjMzLCA3MzkuOTldO1xuICAgIGZyZXFzLmZvckVhY2goKGYpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBmaWx0ZXIgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZiAqIDAuOTYsIG5vdyk7XG4gICAgICBvc2MuZnJlcXVlbmN5LmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKGYsIG5vdyArIDAuMDgpO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmLCBub3cgKyAwLjM0KTtcbiAgICAgIG9zYy5mcmVxdWVuY3kubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoZiAqIDAuOTQsIG5vdyArIDAuNTIpO1xuXG4gICAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGYgKiAxLjQsIG5vdyk7XG4gICAgICBmaWx0ZXIuUS5zZXRWYWx1ZUF0VGltZSgzLjIsIG5vdyk7XG5cbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgbm93KTtcbiAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjE0LCBub3cgKyAwLjA3KTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjEyLCBub3cgKyAwLjMyKTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjU1KTtcblxuICAgICAgb3NjLmNvbm5lY3QoZmlsdGVyKTtcbiAgICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KG91dCk7XG4gICAgICBvc2Muc3RhcnQobm93KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIDAuNTgpO1xuICAgIH0pO1xuICB9XG5cbiAgcGxheVByZXNzQ2xhY2soKTogdm9pZCB7XG4gICAgY29uc3QgYnVzID0gdGhpcy5nZXRTZnhCdXMoKTtcbiAgICBpZiAoIWJ1cykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGJ1cztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICAvLyBSaHl0aG1pYyB0eXBld3JpdGVyICsgcHJpbnRpbmcgcHJlc3MgY2FycmlhZ2UgcmV0dXJuXG4gICAgY29uc3QgY2xpY2tzID0gWzAsIDAuMDU1LCAwLjExLCAwLjE2NSwgMC4yNF07XG4gICAgY2xpY2tzLmZvckVhY2goKHQsIGkpID0+IHtcbiAgICAgIGNvbnN0IGJ1ZlNpemUgPSBNYXRoLmZsb29yKGN0eC5zYW1wbGVSYXRlICogMC4wMyk7XG4gICAgICBjb25zdCBidWZmZXIgPSBjdHguY3JlYXRlQnVmZmVyKDEsIGJ1ZlNpemUsIGN0eC5zYW1wbGVSYXRlKTtcbiAgICAgIGNvbnN0IGRhdGEgPSBidWZmZXIuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgICBmb3IgKGxldCBzID0gMDsgcyA8IGJ1ZlNpemU7IHMrKykge1xuICAgICAgICBkYXRhW3NdID0gKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBNYXRoLmV4cCgtcyAvIChidWZTaXplICogMC4yMikpO1xuICAgICAgfVxuICAgICAgY29uc3Qgc3JjID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgc3JjLmJ1ZmZlciA9IGJ1ZmZlcjtcblxuICAgICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgZmlsdGVyLnR5cGUgPSAnYmFuZHBhc3MnO1xuICAgICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShpID09PSBjbGlja3MubGVuZ3RoIC0gMSA/IDEyMDAgOiAyMjAwLCBub3cgKyB0KTtcbiAgICAgIGZpbHRlci5RLnNldFZhbHVlQXRUaW1lKDIuMCwgbm93ICsgdCk7XG5cbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKGkgPT09IGNsaWNrcy5sZW5ndGggLSAxID8gMC4zMiA6IDAuMjIsIG5vdyArIHQpO1xuXG4gICAgICBzcmMuY29ubmVjdChmaWx0ZXIpO1xuICAgICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3Qob3V0KTtcbiAgICAgIHNyYy5zdGFydChub3cgKyB0KTtcbiAgICB9KTtcblxuICAgIC8vIEJlbGwgZGluZyBhdCBlbmQgb2YgbGluZVxuICAgIGNvbnN0IGJlbGwgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGJlbGxHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBiZWxsLnR5cGUgPSAnc2luZSc7XG4gICAgYmVsbC5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTc2MCwgbm93ICsgMC4yNik7XG4gICAgYmVsbEdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE0LCBub3cgKyAwLjI2KTtcbiAgICBiZWxsR2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuNTYpO1xuICAgIGJlbGwuY29ubmVjdChiZWxsR2Fpbik7XG4gICAgYmVsbEdhaW4uY29ubmVjdChvdXQpO1xuICAgIGJlbGwuc3RhcnQobm93ICsgMC4yNik7XG4gICAgYmVsbC5zdG9wKG5vdyArIDAuNTgpO1xuICB9XG5cbiAgcGxheUJyYXNzQ2hvcmQodmljdG9yeSA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3QgYnVzID0gdGhpcy5nZXRTZnhCdXMoKTtcbiAgICBpZiAoIWJ1cykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGJ1cztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICAvLyBXYXJtIDE5MjBzIEphenogQ21hajkgY2hvcmRcbiAgICBjb25zdCBub3RlcyA9IHZpY3RvcnlcbiAgICAgID8gWzI2MS42MywgMzI5LjYzLCAzOTIuMCwgNDkzLjg4LCA1ODcuMzMsIDc4My45OV1cbiAgICAgIDogWzI2MS42MywgMzI5LjYzLCAzOTIuMCwgNDkzLjg4LCA1ODcuMzNdO1xuXG4gICAgbm90ZXMuZm9yRWFjaCgoZnJlcSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBzdGFydCA9IG5vdyArIGlkeCAqIDAuMDQ1O1xuICAgICAgY29uc3QgZHVyID0gdmljdG9yeSA/IDEuMDUgOiAwLjcyO1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuXG4gICAgICBvc2MudHlwZSA9ICdzYXd0b290aCc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHN0YXJ0KTtcblxuICAgICAgZmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDY1MCwgc3RhcnQpO1xuICAgICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDE4NTAsIHN0YXJ0ICsgMC4xNCk7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoOTAwLCBzdGFydCArIGR1cik7XG5cbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgc3RhcnQpO1xuICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMDksIHN0YXJ0ICsgMC4wOCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgc3RhcnQgKyBkdXIpO1xuXG4gICAgICBvc2MuY29ubmVjdChmaWx0ZXIpO1xuICAgICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydChzdGFydCk7XG4gICAgICBvc2Muc3RvcChzdGFydCArIGR1ciArIDAuMDQpO1xuICAgIH0pO1xuICB9XG5cbiAgcGxheUdhbWVPdmVyKCk6IHZvaWQge1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMuZ2V0U2Z4QnVzKCk7XG4gICAgaWYgKCFidXMpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBidXM7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgY29uc3Qgbm90ZXMgPSBbMzExLjEzLCAyOTMuNjYsIDI2MS42MywgMTk2LjBdO1xuICAgIG5vdGVzLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IHQgPSBub3cgKyBpICogMC4xODtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBmaWx0ZXIgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgdCk7XG4gICAgICBmaWx0ZXIudHlwZSA9ICdsb3dwYXNzJztcbiAgICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoODAwLCB0KTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjExLCB0KTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4yOCk7XG4gICAgICBvc2MuY29ubmVjdChmaWx0ZXIpO1xuICAgICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydCh0KTtcbiAgICAgIG9zYy5zdG9wKHQgKyAwLjMpO1xuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHR5cGUgeyBBcnRpc3QsIENpdHlOb2RlLCBEaXNjaXBsaW5lLCBNaWxlc3RvbmUsIFJhaWxDb3JyaWRvciB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgQ0lUWV9OT0RFUzogQ2l0eU5vZGVbXSA9IFtcbiAge1xuICAgIGlkOiAnbWlzc2lzc2lwcGknLFxuICAgIG5hbWU6ICdNaXNzaXNzaXBwaSBEZWx0YScsXG4gICAgcmVnaW9uOiAnUnVyYWwgU291dGgnLFxuICAgIGtpbmQ6ICdwdXNoJyxcbiAgICBueDogMC4yNCxcbiAgICBueTogMC43NyxcbiAgICBzdW1tYXJ5OiAnRmVydGlsZSBjb3R0b24gbG93bGFuZHMgd2hlcmUgZmFtaWxpZXMgc2VlayBlc2NhcGUgZnJvbSBkZWJ0IGFuZCBsZWdhbCBiYXJyaWVycy4nLFxuICAgIGZhY3RvcnM6IFtcbiAgICAgICdQdXNoOiBCb2xsIHdlZXZpbCBkZXZhc3RhdGlvbiBjb2xsYXBzZXMgc2Vhc29uYWwgY290dG9uIGhhcnZlc3RzLicsXG4gICAgICAnUHVzaDogSmltIENyb3cgc3RhdHV0ZXMgcmVzdHJpY3Qgdm90aW5nLCBzY2hvb2xzLCBhbmQgZXF1YWwgcmFpbCBzZWF0aW5nLicsXG4gICAgICAnUHVzaDogU2hhcmVjcm9wcGluZyBjb250cmFjdHMgdHJhcCBydXJhbCB0ZW5hbnRzIGluIGdlbmVyYXRpb25hbCBkZWJ0LicsXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYWxhYmFtYScsXG4gICAgbmFtZTogJ0FsYWJhbWEgQmxhY2sgQmVsdCcsXG4gICAgcmVnaW9uOiAnUnVyYWwgU291dGgnLFxuICAgIGtpbmQ6ICdwdXNoJyxcbiAgICBueDogMC4zNSxcbiAgICBueTogMC44MSxcbiAgICBzdW1tYXJ5OiAnRGVlcCBTb3V0aCByYWlsIGRlcG90IHNlbmRpbmcgbXVzaWNpYW5zIGFuZCBhcnRpc2FucyBub3J0aCB0b3dhcmQgaW5kdXN0cmlhbCBodWJzLicsXG4gICAgZmFjdG9yczogW1xuICAgICAgJ1B1c2g6IEJvbGwgd2VldmlsIGJsaWdodCBhbmQgZmFsbGluZyBmYXJtIHdhZ2VzIHB1c2ggZmFtaWxpZXMgdG8gcmVsb2NhdGUuJyxcbiAgICAgICdQdXNoOiBTZWdyZWdhdGVkIHB1YmxpYyBsaWZlIGFuZCBoYXJzaCBsb2NhbCBvcmRpbmFuY2VzIGxpbWl0IG9wcG9ydHVuaXR5LicsXG4gICAgICAnQ29ycmlkb3I6IFJhaWwgcG9ydGVycyBzbXVnZ2xlIE5vcnRoZXJuIG5ld3NwYXBlcnMgZG93biB0aGUgbGluZS4nLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2dlb3JnaWEnLFxuICAgIG5hbWU6ICdHZW9yZ2lhIFBpZWRtb250JyxcbiAgICByZWdpb246ICdSdXJhbCBTb3V0aCcsXG4gICAga2luZDogJ3B1c2gnLFxuICAgIG54OiAwLjQzLFxuICAgIG55OiAwLjc0LFxuICAgIHN1bW1hcnk6ICdTb3V0aGVybiBjcm9zc3JvYWRzIHdoZXJlIHJ1cmFsIHBvZXRzIGFuZCB0ZWFjaGVycyBib2FyZCBBdGxhbnRpYyBub3J0aGJvdW5kIGxpbmVzLicsXG4gICAgZmFjdG9yczogW1xuICAgICAgJ1B1c2g6IENyb3AgZmFpbHVyZXMgYW5kIGxvdyBhZ3JpY3VsdHVyYWwgcGF5IGRyaXZlIG5vcnRod2FyZCBkZXBhcnR1cmUuJyxcbiAgICAgICdQdXNoOiBKaW0gQ3JvdyByZXN0cmljdGlvbnMgY3VydGFpbCBjaXZpYyBwYXJ0aWNpcGF0aW9uLicsXG4gICAgICAnQ29ycmlkb3I6IEtleSBqdW5jdGlvbiBmb3IgbWFudXNjcmlwdHMgaGVhZGluZyB1cCB0aGUgRWFzdGVybiBTZWFib2FyZC4nLFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Nhcm9saW5hJyxcbiAgICBuYW1lOiAnQ2Fyb2xpbmEgTG93Y291bnRyeScsXG4gICAgcmVnaW9uOiAnQ29hc3RhbCBTb3V0aCcsXG4gICAga2luZDogJ3B1c2gnLFxuICAgIG54OiAwLjQ3LFxuICAgIG55OiAwLjY1LFxuICAgIHN1bW1hcnk6ICdDb2FzdGFsIGNvbW11bml0aWVzIHJpY2ggaW4gZm9sa2xvcmUsIHZpc3VhbCBjcmFmdCwgYW5kIHJoeXRobWljIHRyYWRpdGlvbi4nLFxuICAgIGZhY3RvcnM6IFtcbiAgICAgICdQdXNoOiBDb2FzdGFsIHN0b3JtcyBhbmQgZGVwcmVzc2VkIGZhcm0gbWFya2V0cyBzcHVyIG1pZ3JhdGlvbi4nLFxuICAgICAgJ1B1c2g6IFJlc3RyaWN0ZWQgYWNjZXNzIHRvIGhpZ2hlciBlZHVjYXRpb24gYW5kIGNpdmljIGluc3RpdHV0aW9ucy4nLFxuICAgICAgJ0NvcnJpZG9yOiBGZWVkcyB0aGUgU2VhYm9hcmQgRXhwcmVzcyB0b3dhcmQgV2FzaGluZ3RvbiBhbmQgSGFybGVtLicsXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbWVtcGhpcycsXG4gICAgbmFtZTogJ01lbXBoaXMgSnVuY3Rpb24nLFxuICAgIHJlZ2lvbjogJ01pZC1Tb3V0aCBDb3JyaWRvcicsXG4gICAga2luZDogJ2NvcnJpZG9yJyxcbiAgICBueDogMC4zMSxcbiAgICBueTogMC42MixcbiAgICBzdW1tYXJ5OiAnQnVzdGxpbmcgcml2ZXIgYW5kIHJhaWwgY3Jvc3Nyb2FkcyBsaW5raW5nIERlbHRhIGJsdWVzIHRvIE1pZHdlc3Rlcm4gc3RlZWwgY2l0aWVzLicsXG4gICAgZmFjdG9yczogW1xuICAgICAgJ0h1YjogTWFpbiB0cmFuc2ZlciBwb2ludCBmb3IgdGhlIElsbGlub2lzIENlbnRyYWwgbm9ydGhib3VuZCByYWlsIGxpbmUuJyxcbiAgICAgICdDdWx0dXJlOiBBY291c3RpYyBibHVlcyBhbmQgYnJhc3MgYmFuZHMgZ2F0aGVyIG5lYXIgdGhlIGRlcG90LicsXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGMnLFxuICAgIG5hbWU6ICdDaGVzYXBlYWtlIExpbmUnLFxuICAgIHJlZ2lvbjogJ01pZC1BdGxhbnRpYyBDb3JyaWRvcicsXG4gICAga2luZDogJ2NvcnJpZG9yJyxcbiAgICBueDogMC41MSxcbiAgICBueTogMC41MCxcbiAgICBzdW1tYXJ5OiAnQ3JpdGljYWwgQXRsYW50aWMgcmFpbCBicmlkZ2UgY2FycnlpbmcgU291dGhlcm4gZXNzYXlzIGFuZCB0cmF2ZWxlcnMgdG8gTmV3IFlvcmsuJyxcbiAgICBmYWN0b3JzOiBbXG4gICAgICAnSHViOiBDb25uZWN0cyBTb3V0aGVybiB0cnVuayBsaW5lcyB0byBOb3J0aGVhc3QgcHVibGlzaGluZyBob3VzZXMuJyxcbiAgICAgICdDaXZpYzogQWN0aXZlIGxpdGVyYXJ5IHNhbG9ucyBhbmQgQmxhY2stb3duZWQgcHJpbnRpbmcgc2hvcHMuJyxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjaGljYWdvJyxcbiAgICBuYW1lOiAnQ2hpY2FnbyBTb3V0aCBTaWRlJyxcbiAgICByZWdpb246ICdNaWR3ZXN0ZXJuIEh1YicsXG4gICAga2luZDogJ3B1bGwnLFxuICAgIG54OiAwLjMwLFxuICAgIG55OiAwLjM3LFxuICAgIHN1bW1hcnk6ICdSYWlscm9hZCBtZXRyb3BvbGlzIGZ1ZWxlZCBieSBmYWN0b3J5IHdhZ2VzLCBCbGFjay1vd25lZCBwcmVzcywgYW5kIGVsZWN0cmljIGphenouJyxcbiAgICBmYWN0b3JzOiBbXG4gICAgICAnUHVsbDogSW5kdXN0cmlhbCBqb2JzIGluIG1lYXRwYWNraW5nLCBzdGVlbCBtaWxscywgYW5kIHJhaWwgeWFyZHMuJyxcbiAgICAgICdQdWxsOiBJbmZsdWVudGlhbCBCbGFjay1vd25lZCBuZXdzcGFwZXJzIGNpcmN1bGF0ZSBhY3Jvc3MgdGhlIFNvdXRoLicsXG4gICAgICAnUHVsbDogVGhyaXZpbmcgZGFuY2UgaGFsbHMgYW5kIGphenogZW5zZW1ibGVzIGRyYXcgU291dGhlcm4gdGFsZW50LicsXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGV0cm9pdCcsXG4gICAgbmFtZTogJ0RldHJvaXQgQ29ycmlkb3InLFxuICAgIHJlZ2lvbjogJ01pZHdlc3Rlcm4gSHViJyxcbiAgICBraW5kOiAncHVsbCcsXG4gICAgbng6IDAuNDEsXG4gICAgbnk6IDAuMzQsXG4gICAgc3VtbWFyeTogJ0Jvb21pbmcgYXV0b21vdGl2ZSBjZW50ZXIgYXR0cmFjdGluZyBza2lsbGVkIHdvcmtlcnMsIGlsbHVzdHJhdG9ycywgYW5kIGJhbmRsZWFkZXJzLicsXG4gICAgZmFjdG9yczogW1xuICAgICAgJ1B1bGw6IEhpZ2gtd2FnZSBhc3NlbWJseS1saW5lIGluZHVzdHJpYWwgam9icyBvcGVuIHRvIG1pZ3JhbnRzLicsXG4gICAgICAnUHVsbDogR3Jvd2luZyBuZWlnaGJvcmhvb2RzIHdpdGggY2l2aWMgY2x1YnMgYW5kIG11dHVhbCBhaWQgc29jaWV0aWVzLicsXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnaGFybGVtJyxcbiAgICBuYW1lOiAnSGFybGVtLCBOZXcgWW9yaycsXG4gICAgcmVnaW9uOiAnQ3VsdHVyYWwgQ3Jvc3Nyb2FkcycsXG4gICAga2luZDogJ2hhcmxlbScsXG4gICAgbng6IDAuNTcsXG4gICAgbnk6IDAuMzgsXG4gICAgc3VtbWFyeTogJ0hvbWUgb2YgVGhlIEhhcmxlbSBCZWFjb24gYW5kIFRoZSBBbWJlciBTYXhvcGhvbmUgXHUyMDE0IHRoZSBiZWF0aW5nIGhlYXJ0IG9mIHRoZSBSZW5haXNzYW5jZS4nLFxuICAgIGZhY3RvcnM6IFtcbiAgICAgICdQdWxsOiBWaWJyYW50IGxpdGVyYXJ5IG1hZ2F6aW5lcywgYnJvd25zdG9uZSBzYWxvbnMsIGFuZCBqYXp6IGNsdWJzLicsXG4gICAgICAnUHVsbDogQ3Jvc3MtZ2VucmUgY29sbGFib3JhdGlvbnMgcmVzaGFwZSBBbWVyaWNhbiBtdXNpYywgYXJ0LCBhbmQgY2l2aWwgcmlnaHRzLicsXG4gICAgICAnSFE6IENsaWNrIGFycml2aW5nIHRyYWlucyBoZXJlIHRvIHNjb3V0IG5ld2x5IGFycml2ZWQgYXJ0aXN0cyEnLFxuICAgIF0sXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgSU5JVElBTF9DT1JSSURPUlM6IFJhaWxDb3JyaWRvcltdID0gW1xuICAvLyBXZXN0ZXJuIC8gTWlkd2VzdCBUcnVuayAoU291dGggLT4gTWVtcGhpcyAtPiBDaGljYWdvIC0+IERldHJvaXQgLT4gSGFybGVtKVxuICB7IGlkOiAnbXMtbWVtJywgZnJvbTogJ21pc3Npc3NpcHBpJywgdG86ICdtZW1waGlzJywgbmFtZTogJ0RlbHRhIEV4cHJlc3MnLCBpc1NvdXRoZXJuOiB0cnVlLCBibG9ja2VkOiBmYWxzZSB9LFxuICB7IGlkOiAnYWwtbWVtJywgZnJvbTogJ2FsYWJhbWEnLCB0bzogJ21lbXBoaXMnLCBuYW1lOiAnQmxhY2sgQmVsdCBMaW5lJywgaXNTb3V0aGVybjogdHJ1ZSwgYmxvY2tlZDogZmFsc2UgfSxcbiAgeyBpZDogJ21lbS1jaGknLCBmcm9tOiAnbWVtcGhpcycsIHRvOiAnY2hpY2FnbycsIG5hbWU6ICdNaWR3ZXN0IFRydW5rJywgaXNTb3V0aGVybjogZmFsc2UsIGJsb2NrZWQ6IGZhbHNlIH0sXG4gIHsgaWQ6ICdjaGktZGV0JywgZnJvbTogJ2NoaWNhZ28nLCB0bzogJ2RldHJvaXQnLCBuYW1lOiAnR3JlYXQgTGFrZXMgQ29ubmVjdG9yJywgaXNTb3V0aGVybjogZmFsc2UsIGJsb2NrZWQ6IGZhbHNlIH0sXG4gIHsgaWQ6ICdkZXQtaGFyJywgZnJvbTogJ2RldHJvaXQnLCB0bzogJ2hhcmxlbScsIG5hbWU6ICdFbXBpcmUgTGltaXRlZCcsIGlzU291dGhlcm46IGZhbHNlLCBibG9ja2VkOiBmYWxzZSB9LFxuXG4gIC8vIEVhc3Rlcm4gU2VhYm9hcmQgVHJ1bmsgKFNvdXRoIC0+IEdlb3JnaWEvQ2Fyb2xpbmEgLT4gQ2hlc2FwZWFrZSAtPiBIYXJsZW0pXG4gIHsgaWQ6ICdhbC1nYScsIGZyb206ICdhbGFiYW1hJywgdG86ICdnZW9yZ2lhJywgbmFtZTogJ1BpZWRtb250IFNwdXInLCBpc1NvdXRoZXJuOiB0cnVlLCBibG9ja2VkOiBmYWxzZSB9LFxuICB7IGlkOiAnZ2EtY2FyJywgZnJvbTogJ2dlb3JnaWEnLCB0bzogJ2Nhcm9saW5hJywgbmFtZTogJ1NvdXRoZXJuIENyZXNjZW50JywgaXNTb3V0aGVybjogdHJ1ZSwgYmxvY2tlZDogZmFsc2UgfSxcbiAgeyBpZDogJ2Nhci1kYycsIGZyb206ICdjYXJvbGluYScsIHRvOiAnZGMnLCBuYW1lOiAnU2VhYm9hcmQgUmFpbCcsIGlzU291dGhlcm46IHRydWUsIGJsb2NrZWQ6IGZhbHNlIH0sXG4gIHsgaWQ6ICdnYS1kYycsIGZyb206ICdnZW9yZ2lhJywgdG86ICdkYycsIG5hbWU6ICdBcHBhbGFjaGlhbiBGcmVpZ2h0JywgaXNTb3V0aGVybjogdHJ1ZSwgYmxvY2tlZDogZmFsc2UgfSxcbiAgeyBpZDogJ2RjLWhhcicsIGZyb206ICdkYycsIHRvOiAnaGFybGVtJywgbmFtZTogJ0F0bGFudGljIE1haWwgRXhwcmVzcycsIGlzU291dGhlcm46IGZhbHNlLCBibG9ja2VkOiBmYWxzZSB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEJMT0NLX1JFQVNPTlM6IHN0cmluZ1tdID0gW1xuICAnSmltIENyb3cgZnJlaWdodCBpbnNwZWN0aW9uIGhvbGRpbmcgbm9ydGhib3VuZCBwcmludCBidW5kbGVzLicsXG4gICdTb3V0aGVybiBjb3VudHkgY2Vuc29yIGJvYXJkIGRlbGF5aW5nIEJsYWNrLW93bmVkIG5ld3NwYXBlciBjcmF0ZXMuJyxcbiAgJ1NlZ3JlZ2F0ZWQgZGVwb3QgYm90dGxlbmVjayBzbG93aW5nIHJ1cmFsIG1hbnVzY3JpcHQgZGlzcGF0Y2hlcy4nLFxuICAnTG9jYWwgc2hlcmlmZiB0cmFuc2l0IGNoZWNrIHN0YWxsaW5nIG91dGJvdW5kIHJhaWwgbWFpbCBjYXJzLicsXG5dO1xuXG5leHBvcnQgY29uc3QgUk9VVEVfREVGSU5JVElPTlM6IFJlY29yZDwnZWFzdGVybicgfCAnbWlkd2VzdCcsIHsgbGFiZWw6IHN0cmluZzsgY29ycmlkb3JzOiBzdHJpbmdbXSB9PiA9IHtcbiAgZWFzdGVybjoge1xuICAgIGxhYmVsOiAnU2VhYm9hcmQgQ29ycmlkb3IgKEdlb3JnaWEgXHUyMTkyIENhcm9saW5hIFx1MjE5MiBDaGVzYXBlYWtlIFx1MjE5MiBIYXJsZW0pJyxcbiAgICBjb3JyaWRvcnM6IFsnYWwtZ2EnLCAnZ2EtY2FyJywgJ2Nhci1kYycsICdkYy1oYXInXSxcbiAgfSxcbiAgbWlkd2VzdDoge1xuICAgIGxhYmVsOiAnTWlkd2VzdCBDb3JyaWRvciAoRGVsdGEgXHUyMTkyIE1lbXBoaXMgXHUyMTkyIENoaWNhZ28gXHUyMTkyIERldHJvaXQgXHUyMTkyIEhhcmxlbSknLFxuICAgIGNvcnJpZG9yczogWydtcy1tZW0nLCAnbWVtLWNoaScsICdjaGktZGV0JywgJ2RldC1oYXInXSxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBBUlRJU1RfUE9PTDogT21pdDxBcnRpc3QsICdjb29sZG93bldlZWtzJz5bXSA9IFtcbiAge1xuICAgIGlkOiAnYXJ0LTEnLFxuICAgIG5hbWU6ICdMYW5nbGV5IE1lcmNlcicsXG4gICAgZGlzY2lwbGluZTogJ011c2ljaWFuJyxcbiAgICBwb3J0cmFpdEluZGV4OiAwLFxuICAgIG9yaWdpbkNpdHlJZDogJ21pc3Npc3NpcHBpJyxcbiAgICBvcmlnaW5OYW1lOiAnTWlzc2lzc2lwcGkgRGVsdGEnLFxuICAgIHRyYWl0TmFtZTogJ1ZlbHZldCBUZW5vciBTYXgnLFxuICAgIHRyYWl0RGVzYzogJyszJSBJbXBhY3Qgb24gSmF6eiBuaWdodHM7IHdhcm1zIGxhdGUtbmlnaHQgY3Jvd2RzLicsXG4gICAgY29zdDogMjIsXG4gICAgZXNzYXlCb251czogMCxcbiAgICBqYXp6Qm9udXM6IDMsXG4gICAgaW1wYWN0Qm9udXM6IDIsXG4gICAgaW5mbHVlbmNlQm9udXM6IDQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FydC0yJyxcbiAgICBuYW1lOiAnQ2xhcmEgVmFuY2UnLFxuICAgIGRpc2NpcGxpbmU6ICdQb2V0JyxcbiAgICBwb3J0cmFpdEluZGV4OiAxLFxuICAgIG9yaWdpbkNpdHlJZDogJ2dlb3JnaWEnLFxuICAgIG9yaWdpbk5hbWU6ICdHZW9yZ2lhIFBpZWRtb250JyxcbiAgICB0cmFpdE5hbWU6ICdDYWRlbmNlIG9mIEhvbWUnLFxuICAgIHRyYWl0RGVzYzogJyszJSBJbXBhY3Qgb24gTGl0ZXJhcnkgRXNzYXlzOyByZXNvbmFudCBtaWdyYXRpb24gdmVyc2UuJyxcbiAgICBjb3N0OiAyMixcbiAgICBlc3NheUJvbnVzOiAzLFxuICAgIGphenpCb251czogMCxcbiAgICBpbXBhY3RCb251czogMixcbiAgICBpbmZsdWVuY2VCb251czogMyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXJ0LTMnLFxuICAgIG5hbWU6ICdEb3JpYW4gQ29sZScsXG4gICAgZGlzY2lwbGluZTogJ1Zpc3VhbCBBcnRpc3QnLFxuICAgIHBvcnRyYWl0SW5kZXg6IDIsXG4gICAgb3JpZ2luQ2l0eUlkOiAnY2Fyb2xpbmEnLFxuICAgIG9yaWdpbk5hbWU6ICdDYXJvbGluYSBMb3djb3VudHJ5JyxcbiAgICB0cmFpdE5hbWU6ICdBbWJlciBHZW9tZXRyaWMgQnJ1c2gnLFxuICAgIHRyYWl0RGVzYzogJys0JSBDdWx0dXJhbCBJbXBhY3Qgb24gbWFnYXppbmUgY292ZXIgc3ByZWFkcy4nLFxuICAgIGNvc3Q6IDI1LFxuICAgIGVzc2F5Qm9udXM6IDEsXG4gICAgamF6ekJvbnVzOiAxLFxuICAgIGltcGFjdEJvbnVzOiA0LFxuICAgIGluZmx1ZW5jZUJvbnVzOiAyLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhcnQtNCcsXG4gICAgbmFtZTogJ0JlYXRyaWNlIEhvbGxvd2F5JyxcbiAgICBkaXNjaXBsaW5lOiAnSm91cm5hbGlzdCcsXG4gICAgcG9ydHJhaXRJbmRleDogMyxcbiAgICBvcmlnaW5DaXR5SWQ6ICdjaGljYWdvJyxcbiAgICBvcmlnaW5OYW1lOiAnQ2hpY2FnbyBTb3V0aCBTaWRlJyxcbiAgICB0cmFpdE5hbWU6ICdSYWlscm9hZCBEaXNwYXRjaCcsXG4gICAgdHJhaXREZXNjOiAnKyQ4IHdlZWtseSBJbmZsdWVuY2UgZnJvbSBzdWJzY3JpYmVyIHN5bmRpY2F0aW9uLicsXG4gICAgY29zdDogMjQsXG4gICAgZXNzYXlCb251czogMixcbiAgICBqYXp6Qm9udXM6IDAsXG4gICAgaW1wYWN0Qm9udXM6IDEsXG4gICAgaW5mbHVlbmNlQm9udXM6IDgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FydC01JyxcbiAgICBuYW1lOiAnUnVieSBEZWxhY3JvaXgnLFxuICAgIGRpc2NpcGxpbmU6ICdNdXNpY2lhbicsXG4gICAgcG9ydHJhaXRJbmRleDogNCxcbiAgICBvcmlnaW5DaXR5SWQ6ICdhbGFiYW1hJyxcbiAgICBvcmlnaW5OYW1lOiAnQWxhYmFtYSBCbGFjayBCZWx0JyxcbiAgICB0cmFpdE5hbWU6ICdTdHJpZGUgUGlhbm8gU3BhcmsnLFxuICAgIHRyYWl0RGVzYzogJyszJSBKYXp6IEltcGFjdCAmICskNSBjbHViIHRpY2tldCByZXZlbnVlLicsXG4gICAgY29zdDogMjQsXG4gICAgZXNzYXlCb251czogMCxcbiAgICBqYXp6Qm9udXM6IDMsXG4gICAgaW1wYWN0Qm9udXM6IDIsXG4gICAgaW5mbHVlbmNlQm9udXM6IDUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FydC02JyxcbiAgICBuYW1lOiAnQXJ0aHVyIFBlbm4nLFxuICAgIGRpc2NpcGxpbmU6ICdQb2V0JyxcbiAgICBwb3J0cmFpdEluZGV4OiA1LFxuICAgIG9yaWdpbkNpdHlJZDogJ2RjJyxcbiAgICBvcmlnaW5OYW1lOiAnQ2hlc2FwZWFrZSBMaW5lJyxcbiAgICB0cmFpdE5hbWU6ICdDaXZpYyBNYW5pZmVzdG8nLFxuICAgIHRyYWl0RGVzYzogJys0JSBMaXRlcmFyeSBJbXBhY3Q7IHNoYXJwZW5zIGNpdmlsLXJpZ2h0cyBlc3NheXMuJyxcbiAgICBjb3N0OiAyNixcbiAgICBlc3NheUJvbnVzOiA0LFxuICAgIGphenpCb251czogMCxcbiAgICBpbXBhY3RCb251czogMyxcbiAgICBpbmZsdWVuY2VCb251czogMixcbiAgfSxcbiAge1xuICAgIGlkOiAnYXJ0LTcnLFxuICAgIG5hbWU6ICdOYWRpYSBTdGVybGluZycsXG4gICAgZGlzY2lwbGluZTogJ1Zpc3VhbCBBcnRpc3QnLFxuICAgIHBvcnRyYWl0SW5kZXg6IDYsXG4gICAgb3JpZ2luQ2l0eUlkOiAnZGV0cm9pdCcsXG4gICAgb3JpZ2luTmFtZTogJ0RldHJvaXQgQ29ycmlkb3InLFxuICAgIHRyYWl0TmFtZTogJ0JyYXNzIFJlbGllZiBTY3VscHRvcicsXG4gICAgdHJhaXREZXNjOiAnKzQlIEN1bHR1cmFsIEltcGFjdCAmIHNhbG9uIHByZXN0aWdlLicsXG4gICAgY29zdDogMjYsXG4gICAgZXNzYXlCb251czogMSxcbiAgICBqYXp6Qm9udXM6IDIsXG4gICAgaW1wYWN0Qm9udXM6IDQsXG4gICAgaW5mbHVlbmNlQm9udXM6IDMsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FydC04JyxcbiAgICBuYW1lOiAnVmVybm9uIFBpZXJjZScsXG4gICAgZGlzY2lwbGluZTogJ0pvdXJuYWxpc3QnLFxuICAgIHBvcnRyYWl0SW5kZXg6IDcsXG4gICAgb3JpZ2luQ2l0eUlkOiAnbWVtcGhpcycsXG4gICAgb3JpZ2luTmFtZTogJ01lbXBoaXMgSnVuY3Rpb24nLFxuICAgIHRyYWl0TmFtZTogJ05pZ2h0IFByZXNzIEZvcmVtYW4nLFxuICAgIHRyYWl0RGVzYzogJyskOSB3ZWVrbHkgSW5mbHVlbmNlICYgYnJpc2sgcHJpbnQgY2lyY3VsYXRpb24uJyxcbiAgICBjb3N0OiAyNSxcbiAgICBlc3NheUJvbnVzOiAyLFxuICAgIGphenpCb251czogMCxcbiAgICBpbXBhY3RCb251czogMixcbiAgICBpbmZsdWVuY2VCb251czogOSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXJ0LTknLFxuICAgIG5hbWU6ICdUaGVvIENhbGR3ZWxsJyxcbiAgICBkaXNjaXBsaW5lOiAnTXVzaWNpYW4nLFxuICAgIHBvcnRyYWl0SW5kZXg6IDAsXG4gICAgb3JpZ2luQ2l0eUlkOiAnbWVtcGhpcycsXG4gICAgb3JpZ2luTmFtZTogJ01lbXBoaXMgSnVuY3Rpb24nLFxuICAgIHRyYWl0TmFtZTogJ0JyYXNzIEhvcm4gQXJyYW5nZXInLFxuICAgIHRyYWl0RGVzYzogJys0JSBKYXp6IEltcGFjdCBmb3IgZnVsbC1vcmNoZXN0cmEgc2hvd2Nhc2VzLicsXG4gICAgY29zdDogMjgsXG4gICAgZXNzYXlCb251czogMCxcbiAgICBqYXp6Qm9udXM6IDQsXG4gICAgaW1wYWN0Qm9udXM6IDMsXG4gICAgaW5mbHVlbmNlQm9udXM6IDQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FydC0xMCcsXG4gICAgbmFtZTogJ0V2ZWx5biBCcm9va3MnLFxuICAgIGRpc2NpcGxpbmU6ICdQb2V0JyxcbiAgICBwb3J0cmFpdEluZGV4OiAxLFxuICAgIG9yaWdpbkNpdHlJZDogJ2Nhcm9saW5hJyxcbiAgICBvcmlnaW5OYW1lOiAnQ2Fyb2xpbmEgTG93Y291bnRyeScsXG4gICAgdHJhaXROYW1lOiAnTWlkbmlnaHQgU29ubmV0cycsXG4gICAgdHJhaXREZXNjOiAnKzMlIExpdGVyYXJ5IEltcGFjdCAmICskNCBtYWdhemluZSBzdWJzY3JpcHRpb25zLicsXG4gICAgY29zdDogMjMsXG4gICAgZXNzYXlCb251czogMyxcbiAgICBqYXp6Qm9udXM6IDEsXG4gICAgaW1wYWN0Qm9udXM6IDIsXG4gICAgaW5mbHVlbmNlQm9udXM6IDQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FydC0xMScsXG4gICAgbmFtZTogJ0p1bGlhbiBWYW5jZScsXG4gICAgZGlzY2lwbGluZTogJ1Zpc3VhbCBBcnRpc3QnLFxuICAgIHBvcnRyYWl0SW5kZXg6IDIsXG4gICAgb3JpZ2luQ2l0eUlkOiAnYWxhYmFtYScsXG4gICAgb3JpZ2luTmFtZTogJ0FsYWJhbWEgQmxhY2sgQmVsdCcsXG4gICAgdHJhaXROYW1lOiAnV29vZGN1dCBDaHJvbmljbGVyJyxcbiAgICB0cmFpdERlc2M6ICcrMyUgSW1wYWN0OyBpbGx1c3RyYXRlcyBHcmVhdCBNaWdyYXRpb24gbWFwcy4nLFxuICAgIGNvc3Q6IDI0LFxuICAgIGVzc2F5Qm9udXM6IDIsXG4gICAgamF6ekJvbnVzOiAwLFxuICAgIGltcGFjdEJvbnVzOiAzLFxuICAgIGluZmx1ZW5jZUJvbnVzOiAzLFxuICB9LFxuICB7XG4gICAgaWQ6ICdhcnQtMTInLFxuICAgIG5hbWU6ICdDb3JhIEJlbm5ldHQnLFxuICAgIGRpc2NpcGxpbmU6ICdKb3VybmFsaXN0JyxcbiAgICBwb3J0cmFpdEluZGV4OiAzLFxuICAgIG9yaWdpbkNpdHlJZDogJ2dlb3JnaWEnLFxuICAgIG9yaWdpbk5hbWU6ICdHZW9yZ2lhIFBpZWRtb250JyxcbiAgICB0cmFpdE5hbWU6ICdTb3V0aGVybiBDb3JyZXNwb25kZW50JyxcbiAgICB0cmFpdERlc2M6ICcrJDcgSW5mbHVlbmNlICYgZGVlcGVyIGNpdmljIHJlcG9ydGluZy4nLFxuICAgIGNvc3Q6IDIyLFxuICAgIGVzc2F5Qm9udXM6IDIsXG4gICAgamF6ekJvbnVzOiAwLFxuICAgIGltcGFjdEJvbnVzOiAyLFxuICAgIGluZmx1ZW5jZUJvbnVzOiA3LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IENPTExBQl9USVRMRVM6IFJlY29yZDxzdHJpbmcsIHsgdGl0bGU6IHN0cmluZzsgc3VidGl0bGU6IHN0cmluZyB9PiA9IHtcbiAgJ011c2ljaWFuK1BvZXQnOiB7XG4gICAgdGl0bGU6ICdNaWRuaWdodCBWZXJzZSAmIEJyYXNzJyxcbiAgICBzdWJ0aXRsZTogJ1Nwb2tlbi13b3JkIHBvZXRyeSB3b3ZlbiBpbnRvIGxpdmUgdGVub3Igc2F4b3Bob25lIGltcHJvdi4nLFxuICB9LFxuICAnSm91cm5hbGlzdCtWaXN1YWwgQXJ0aXN0Jzoge1xuICAgIHRpdGxlOiAnVGhlIEdyZWF0IE1pZ3JhdGlvbiBGb2xpbycsXG4gICAgc3VidGl0bGU6ICdJbGx1c3RyYXRlZCBpbnZlc3RpZ2F0aXZlIHNwZWNpYWwgZGlzdHJpYnV0ZWQgYWNyb3NzIE5vcnRoZXJuIHJhaWwgbGluZXMuJyxcbiAgfSxcbiAgJ1BvZXQrVmlzdWFsIEFydGlzdCc6IHtcbiAgICB0aXRsZTogJ0hhcmxlbSBBbnRob2xvZ3kgaW4gR29sZCcsXG4gICAgc3VidGl0bGU6ICdBcnQtRGVjbyB3b29kY3V0cyBwYWlyZWQgd2l0aCBsdW1pbm91cyBuZXcgQW1lcmljYW4gdmVyc2UuJyxcbiAgfSxcbiAgJ0pvdXJuYWxpc3QrTXVzaWNpYW4nOiB7XG4gICAgdGl0bGU6ICdTeW5jb3BhdGVkIEJyb2Fkc2hlZXQnLFxuICAgIHN1YnRpdGxlOiAnTGl2ZSBjbHViIGJlbmVmaXQgY29uY2VydCBmdW5kaW5nIEJsYWNrLW93bmVkIGNpdmljIGpvdXJuYWxpc20uJyxcbiAgfSxcbiAgJ011c2ljaWFuK1Zpc3VhbCBBcnRpc3QnOiB7XG4gICAgdGl0bGU6ICdBbWJlciBTYXhvcGhvbmUgUG9zdGVyIEdhbGEnLFxuICAgIHN1YnRpdGxlOiAnQm9sZCBnZW9tZXRyaWMgY2x1YiBwb3N0ZXJzIGFuZCBhIHNvbGQtb3V0IGJyYXNzIHByZW1pZXJlLicsXG4gIH0sXG4gICdKb3VybmFsaXN0K1BvZXQnOiB7XG4gICAgdGl0bGU6ICdWb2ljZXMgb2YgdGhlIENvcnJpZG9yJyxcbiAgICBzdWJ0aXRsZTogJ0Zyb250LXBhZ2UgbWlncmFudCB0ZXN0aW1vbmllcyBhbmQgZXNzYXlzIG9uIGNpdmlsIHJpZ2h0cy4nLFxuICB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIG1ha2VQYWlyS2V5KGE6IERpc2NpcGxpbmUsIGI6IERpc2NpcGxpbmUpOiBzdHJpbmcge1xuICByZXR1cm4gW2EsIGJdLnNvcnQoKS5qb2luKCcrJyk7XG59XG5cbmV4cG9ydCBjb25zdCBJTklUSUFMX01JTEVTVE9ORVM6IE1pbGVzdG9uZVtdID0gW1xuICB7IGlkOiAnbXMtMScsIHRpdGxlOiAnTWlkbmlnaHQgVmVyc2UgJiBCcmFzcycsIHJlcXVpcmVtZW50OiAnUGFpciBNdXNpY2lhbiArIFBvZXQnLCBwYWlyS2V5OiAnTXVzaWNpYW4rUG9ldCcsIHVubG9ja2VkOiBmYWxzZSB9LFxuICB7IGlkOiAnbXMtMicsIHRpdGxlOiAnVGhlIEdyZWF0IE1pZ3JhdGlvbiBGb2xpbycsIHJlcXVpcmVtZW50OiAnUGFpciBKb3VybmFsaXN0ICsgVmlzdWFsIEFydGlzdCcsIHBhaXJLZXk6ICdKb3VybmFsaXN0K1Zpc3VhbCBBcnRpc3QnLCB1bmxvY2tlZDogZmFsc2UgfSxcbiAgeyBpZDogJ21zLTMnLCB0aXRsZTogJ0hhcmxlbSBBbnRob2xvZ3kgaW4gR29sZCcsIHJlcXVpcmVtZW50OiAnUGFpciBQb2V0ICsgVmlzdWFsIEFydGlzdCcsIHBhaXJLZXk6ICdQb2V0K1Zpc3VhbCBBcnRpc3QnLCB1bmxvY2tlZDogZmFsc2UgfSxcbiAgeyBpZDogJ21zLTQnLCB0aXRsZTogJ1N5bmNvcGF0ZWQgQnJvYWRzaGVldCcsIHJlcXVpcmVtZW50OiAnUGFpciBKb3VybmFsaXN0ICsgTXVzaWNpYW4nLCBwYWlyS2V5OiAnSm91cm5hbGlzdCtNdXNpY2lhbicsIHVubG9ja2VkOiBmYWxzZSB9LFxuICB7IGlkOiAnbXMtNScsIHRpdGxlOiAnQW1iZXIgU2F4b3Bob25lIFBvc3RlciBHYWxhJywgcmVxdWlyZW1lbnQ6ICdQYWlyIE11c2ljaWFuICsgVmlzdWFsIEFydGlzdCcsIHBhaXJLZXk6ICdNdXNpY2lhbitWaXN1YWwgQXJ0aXN0JywgdW5sb2NrZWQ6IGZhbHNlIH0sXG4gIHsgaWQ6ICdtcy02JywgdGl0bGU6ICdWb2ljZXMgb2YgdGhlIENvcnJpZG9yJywgcmVxdWlyZW1lbnQ6ICdQYWlyIEpvdXJuYWxpc3QgKyBQb2V0JywgcGFpcktleTogJ0pvdXJuYWxpc3QrUG9ldCcsIHVubG9ja2VkOiBmYWxzZSB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNFQVNPTl9MQUJFTFMgPSBbJ1NwcmluZycsICdTdW1tZXInLCAnQXV0dW1uJywgJ1dpbnRlciddO1xuXG5leHBvcnQgZnVuY3Rpb24gZm9ybWF0V2Vla0RhdGUod2VlazogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgeWVhciA9IDE5MjQgKyBNYXRoLmZsb29yKCh3ZWVrIC0gMSkgLyAxMik7XG4gIGNvbnN0IHNlYXNvbiA9IFNFQVNPTl9MQUJFTFNbTWF0aC5mbG9vcigoKHdlZWsgLSAxKSAlIDEyKSAvIDMpXTtcbiAgcmV0dXJuIGBXZWVrICR7d2Vla30gXHUwMEI3ICR7c2Vhc29ufSAke3llYXJ9YDtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7XG4gIEFSVElTVF9QT09MLFxuICBCTE9DS19SRUFTT05TLFxuICBDSVRZX05PREVTLFxuICBDT0xMQUJfVElUTEVTLFxuICBJTklUSUFMX0NPUlJJRE9SUyxcbiAgSU5JVElBTF9NSUxFU1RPTkVTLFxuICBST1VURV9ERUZJTklUSU9OUyxcbiAgbWFrZVBhaXJLZXksXG59IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgdHlwZSB7XG4gIEFydGlzdCxcbiAgQ2l0eU5vZGUsXG4gIENvbGxhYm9yYXRpb25SZWNvcmQsXG4gIEdhbWVTY3JlZW4sXG4gIEdhbWVTbmFwc2hvdCxcbiAgTWlsZXN0b25lLFxuICBQZXJzaXN0ZWRSZWNvcmRzLFxuICBSYWlsQ29ycmlkb3IsXG4gIFdlZWtseVByb2plY3Rpb24sXG59IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBSRUNPUkRTX0tFWSA9ICdoYXJsZW1faW5rX2JyYXNzX3JlY29yZHNfdjEnO1xuY29uc3QgREVGQVVMVF9SRUNPUkRTOiBQZXJzaXN0ZWRSZWNvcmRzID0ge1xuICBiZXN0SW1wYWN0OiAwLFxuICBmYXN0ZXN0V2luV2Vla3M6IG51bGwsXG4gIHZpY3RvcmllczogMCxcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZUV2ZW50cyB7XG4gIHN0YXRlQ2hhbmdlZDogKCkgPT4gdm9pZDtcbiAgdG9hc3Q6IChtZXNzYWdlOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG1hcENhbGxvdXQ6IChjaXR5SWQ6IHN0cmluZywgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKSA9PiB2b2lkO1xuICB0cmFpbkFycml2ZWQ6IChvcmlnaW5DaXR5SWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgc2NyZWVuQ2hhbmdlZDogKHNjcmVlbjogR2FtZVNjcmVlbikgPT4gdm9pZDtcbiAgY2l0eVNlbGVjdGVkOiAoY2l0eTogQ2l0eU5vZGUgfCBudWxsKSA9PiB2b2lkO1xuICBjb3JyaWRvclNlbGVjdGVkOiAoY29ycmlkb3I6IFJhaWxDb3JyaWRvciB8IG51bGwpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBIYXJsZW1HYW1lU3RhdGUgZXh0ZW5kcyBFdmVudEVtaXR0ZXI8R2FtZUV2ZW50cz4ge1xuICBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICB3ZWVrID0gMTtcbiAgcHVibGljSW50ZXJlc3QgPSA2ODtcbiAgY3VsdHVyYWxJbXBhY3QgPSAxMDtcbiAgaW5mbHVlbmNlID0gNzU7XG4gIGVzc2F5cyA9IDI7XG4gIGphenogPSAyO1xuICBhY3RpdmVSb3V0ZU9wdGlvbjogJ2Vhc3Rlcm4nIHwgJ21pZHdlc3QnID0gJ2Vhc3Rlcm4nO1xuXG4gIGNvcnJpZG9yczogUmFpbENvcnJpZG9yW10gPSBbXTtcbiAgcm9zdGVyOiBBcnRpc3RbXSA9IFtdO1xuICB0ZXJtaW5hbEFycml2YWxzOiBBcnRpc3RbXSA9IFtdO1xuICBjb2xsYWJvcmF0aW9uczogQ29sbGFib3JhdGlvblJlY29yZFtdID0gW107XG4gIG1pbGVzdG9uZXM6IE1pbGVzdG9uZVtdID0gW107XG4gIHJlY29yZHM6IFBlcnNpc3RlZFJlY29yZHMgPSB7IC4uLkRFRkFVTFRfUkVDT1JEUyB9O1xuXG4gIHNlbGVjdGVkQ2l0eUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgc2VsZWN0ZWRDb3JyaWRvcklkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgc2VsZWN0ZWRDb2xsYWJJZHM6IHN0cmluZ1tdID0gW107XG5cbiAgcHJpdmF0ZSBuZXh0UG9vbEN1cnNvciA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnJlc2V0UnVuKCd0aXRsZScpO1xuICB9XG5cbiAgYXN5bmMgbG9hZFJlY29yZHMoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3Qgc2F2ZWQgPSBhd2FpdCBsb2FkU3RhdGU8UGVyc2lzdGVkUmVjb3Jkcz4oUkVDT1JEU19LRVksIERFRkFVTFRfUkVDT1JEUyk7XG4gICAgdGhpcy5yZWNvcmRzID0ge1xuICAgICAgYmVzdEltcGFjdDogTnVtYmVyLmlzRmluaXRlKHNhdmVkPy5iZXN0SW1wYWN0KSA/IHNhdmVkLmJlc3RJbXBhY3QgOiAwLFxuICAgICAgZmFzdGVzdFdpbldlZWtzOiB0eXBlb2Ygc2F2ZWQ/LmZhc3Rlc3RXaW5XZWVrcyA9PT0gJ251bWJlcicgPyBzYXZlZC5mYXN0ZXN0V2luV2Vla3MgOiBudWxsLFxuICAgICAgdmljdG9yaWVzOiBOdW1iZXIuaXNGaW5pdGUoc2F2ZWQ/LnZpY3RvcmllcykgPyBzYXZlZC52aWN0b3JpZXMgOiAwLFxuICAgIH07XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHByaXZhdGUgcGVyc2lzdFJlY29yZHMoKTogdm9pZCB7XG4gICAgY29uc3QgYmVzdEltcGFjdCA9IE1hdGgubWF4KHRoaXMucmVjb3Jkcy5iZXN0SW1wYWN0LCBNYXRoLnJvdW5kKHRoaXMuY3VsdHVyYWxJbXBhY3QpKTtcbiAgICBsZXQgZmFzdGVzdFdpbldlZWtzID0gdGhpcy5yZWNvcmRzLmZhc3Rlc3RXaW5XZWVrcztcbiAgICBsZXQgdmljdG9yaWVzID0gdGhpcy5yZWNvcmRzLnZpY3RvcmllcztcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd2aWN0b3J5Jykge1xuICAgICAgdmljdG9yaWVzICs9IDE7XG4gICAgICBmYXN0ZXN0V2luV2Vla3MgPSBmYXN0ZXN0V2luV2Vla3MgPT09IG51bGwgPyB0aGlzLndlZWsgOiBNYXRoLm1pbihmYXN0ZXN0V2luV2Vla3MsIHRoaXMud2Vlayk7XG4gICAgfVxuICAgIHRoaXMucmVjb3JkcyA9IHsgYmVzdEltcGFjdCwgZmFzdGVzdFdpbldlZWtzLCB2aWN0b3JpZXMgfTtcbiAgICB2b2lkIHNhdmVTdGF0ZShSRUNPUkRTX0tFWSwgdGhpcy5yZWNvcmRzKTtcbiAgfVxuXG4gIHJlc2V0UnVuKHRhcmdldFNjcmVlbjogR2FtZVNjcmVlbiA9ICdwbGF5aW5nJyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gdGFyZ2V0U2NyZWVuO1xuICAgIHRoaXMud2VlayA9IDE7XG4gICAgdGhpcy5wdWJsaWNJbnRlcmVzdCA9IDY4O1xuICAgIHRoaXMuY3VsdHVyYWxJbXBhY3QgPSAxMDtcbiAgICB0aGlzLmluZmx1ZW5jZSA9IDc1O1xuICAgIHRoaXMuZXNzYXlzID0gMjtcbiAgICB0aGlzLmphenogPSAyO1xuICAgIHRoaXMuYWN0aXZlUm91dGVPcHRpb24gPSAnZWFzdGVybic7XG4gICAgdGhpcy5zZWxlY3RlZENpdHlJZCA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZENvcnJpZG9ySWQgPSBudWxsO1xuICAgIHRoaXMuc2VsZWN0ZWRDb2xsYWJJZHMgPSBbXTtcblxuICAgIHRoaXMuY29ycmlkb3JzID0gSU5JVElBTF9DT1JSSURPUlMubWFwKChjKSA9PiAoeyAuLi5jLCBibG9ja2VkOiBmYWxzZSwgYmxvY2tSZWFzb246IHVuZGVmaW5lZCB9KSk7XG4gICAgdGhpcy5taWxlc3RvbmVzID0gSU5JVElBTF9NSUxFU1RPTkVTLm1hcCgobSkgPT4gKHsgLi4ubSwgdW5sb2NrZWQ6IGZhbHNlIH0pKTtcbiAgICB0aGlzLmNvbGxhYm9yYXRpb25zID0gW107XG5cbiAgICAvLyBTdGFydGVyIHJvc3RlcjogMSBNdXNpY2lhbiArIDEgUG9ldCBzbyBwbGF5ZXJzIGNhbiBleHBlcmltZW50IGltbWVkaWF0ZWx5XG4gICAgdGhpcy5yb3N0ZXIgPSBbXG4gICAgICB7IC4uLkFSVElTVF9QT09MWzBdLCBjb29sZG93bldlZWtzOiAwIH0sXG4gICAgICB7IC4uLkFSVElTVF9QT09MWzFdLCBjb29sZG93bldlZWtzOiAwIH0sXG4gICAgXTtcbiAgICB0aGlzLm5leHRQb29sQ3Vyc29yID0gMjtcbiAgICB0aGlzLnRlcm1pbmFsQXJyaXZhbHMgPSBbXTtcbiAgICB0aGlzLnNwYXduVGVybWluYWxBcnJpdmFscygpO1xuXG4gICAgLy8gU3RhcnQgV2VlayAxIHdpdGggMSBTb3V0aGVybiByYWlsIHRyYW5zaXQgYmxvY2sgb24gdGhlIEVhc3Rlcm4gU2VhYm9hcmRcbiAgICBjb25zdCBpbml0aWFsQmxvY2sgPSB0aGlzLmNvcnJpZG9ycy5maW5kKChjKSA9PiBjLmlkID09PSAnY2FyLWRjJyk7XG4gICAgaWYgKGluaXRpYWxCbG9jaykge1xuICAgICAgaW5pdGlhbEJsb2NrLmJsb2NrZWQgPSB0cnVlO1xuICAgICAgaW5pdGlhbEJsb2NrLmJsb2NrUmVhc29uID0gQkxPQ0tfUkVBU09OU1swXTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3NjcmVlbkNoYW5nZWQnLCB0aGlzLnNjcmVlbik7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0UnVuKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsICdFZGl0aW9uICMxIG9wZW4gXHUyMDE0IGNoZWNrIFNvdXRoZXJuIHJhaWwgYmxvY2tzICYgYXJyaXZpbmcgdHJhaW5zIScpO1xuICB9XG5cbiAgZ2V0IG1heFNsb3RzKCk6IG51bWJlciB7XG4gICAgaWYgKHRoaXMucm9zdGVyLmxlbmd0aCA+PSA2KSByZXR1cm4gNjtcbiAgICBpZiAodGhpcy5yb3N0ZXIubGVuZ3RoID49IDQpIHJldHVybiA1O1xuICAgIHJldHVybiA0O1xuICB9XG5cbiAgZ2V0Q2l0eUJ5SWQoaWQ6IHN0cmluZyk6IENpdHlOb2RlIHwgdW5kZWZpbmVkIHtcbiAgICByZXR1cm4gQ0lUWV9OT0RFUy5maW5kKChjKSA9PiBjLmlkID09PSBpZCk7XG4gIH1cblxuICBnZXRDb3JyaWRvckJ5SWQoaWQ6IHN0cmluZyk6IFJhaWxDb3JyaWRvciB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIHRoaXMuY29ycmlkb3JzLmZpbmQoKGMpID0+IGMuaWQgPT09IGlkKTtcbiAgfVxuXG4gIHNlbGVjdENpdHkoY2l0eUlkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZENpdHlJZCA9IGNpdHlJZDtcbiAgICB0aGlzLnNlbGVjdGVkQ29ycmlkb3JJZCA9IG51bGw7XG4gICAgY29uc3QgY2l0eSA9IGNpdHlJZCA/IHRoaXMuZ2V0Q2l0eUJ5SWQoY2l0eUlkKSA/PyBudWxsIDogbnVsbDtcbiAgICB0aGlzLmVtaXQoJ2NpdHlTZWxlY3RlZCcsIGNpdHkpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBzZWxlY3RDb3JyaWRvcihjb3JyaWRvcklkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZENvcnJpZG9ySWQgPSBjb3JyaWRvcklkO1xuICAgIHRoaXMuc2VsZWN0ZWRDaXR5SWQgPSBudWxsO1xuICAgIGNvbnN0IGNvcnIgPSBjb3JyaWRvcklkID8gdGhpcy5nZXRDb3JyaWRvckJ5SWQoY29ycmlkb3JJZCkgPz8gbnVsbCA6IG51bGw7XG4gICAgdGhpcy5lbWl0KCdjb3JyaWRvclNlbGVjdGVkJywgY29ycik7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIGFkanVzdFNjaGVkdWxlKGtpbmQ6ICdlc3NheXMnIHwgJ2phenonLCBkZWx0YTogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCB0b3RhbCA9IHRoaXMuZXNzYXlzICsgdGhpcy5qYXp6O1xuICAgIGlmIChkZWx0YSA+IDAgJiYgdG90YWwgPj0gdGhpcy5tYXhTbG90cykgcmV0dXJuIGZhbHNlO1xuICAgIGlmIChraW5kID09PSAnZXNzYXlzJykge1xuICAgICAgY29uc3QgbmV4dCA9IHRoaXMuZXNzYXlzICsgZGVsdGE7XG4gICAgICBpZiAobmV4dCA8IDAgfHwgbmV4dCA+IHRoaXMubWF4U2xvdHMpIHJldHVybiBmYWxzZTtcbiAgICAgIHRoaXMuZXNzYXlzID0gbmV4dDtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgbmV4dCA9IHRoaXMuamF6eiArIGRlbHRhO1xuICAgICAgaWYgKG5leHQgPCAwIHx8IG5leHQgPiB0aGlzLm1heFNsb3RzKSByZXR1cm4gZmFsc2U7XG4gICAgICB0aGlzLmphenogPSBuZXh0O1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgdG9nZ2xlU2hpcG1lbnRSb3V0ZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuYWN0aXZlUm91dGVPcHRpb24gPSB0aGlzLmFjdGl2ZVJvdXRlT3B0aW9uID09PSAnZWFzdGVybicgPyAnbWlkd2VzdCcgOiAnZWFzdGVybic7XG4gICAgY29uc3Qgcm91dGVOYW1lID0gdGhpcy5hY3RpdmVSb3V0ZU9wdGlvbiA9PT0gJ2Vhc3Rlcm4nID8gJ1NlYWJvYXJkIENvcnJpZG9yJyA6ICdNaWR3ZXN0IENvcnJpZG9yJztcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYE1hbnVzY3JpcHRzIHJlcm91dGVkIHZpYSAke3JvdXRlTmFtZX1gKTtcbiAgICB0aGlzLmVtaXQoJ21hcENhbGxvdXQnLCAnaGFybGVtJywgYFJFUk9VVEVEOiAke3RoaXMuYWN0aXZlUm91dGVPcHRpb24udG9VcHBlckNhc2UoKX1gLCAnI0Y1Q0U3OCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBjbGVhckJsb2NrYWRlKGNvcnJpZG9ySWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29yciA9IHRoaXMuY29ycmlkb3JzLmZpbmQoKGMpID0+IGMuaWQgPT09IGNvcnJpZG9ySWQpO1xuICAgIGlmICghY29yciB8fCAhY29yci5ibG9ja2VkKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IDE1O1xuICAgIGlmICh0aGlzLmluZmx1ZW5jZSA8IGNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnTmVlZCAkMTUgSW5mbHVlbmNlIHRvIGNsZWFyIHRoaXMgcmFpbCBibG9ja2FkZS4nKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5pbmZsdWVuY2UgLT0gY29zdDtcbiAgICBjb3JyLmJsb2NrZWQgPSBmYWxzZTtcbiAgICBjb3JyLmJsb2NrUmVhc29uID0gdW5kZWZpbmVkO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgQ2xlYXJlZCB0cmFuc2l0IGJsb2NrIG9uICR7Y29yci5uYW1lfSFgKTtcbiAgICB0aGlzLmVtaXQoJ21hcENhbGxvdXQnLCBjb3JyLnRvLCAnTElORSBDTEVBUkVEIScsICcjN0VFMEE2Jyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGNvbXB1dGVXZWVrbHlQcm9qZWN0aW9uKCk6IFdlZWtseVByb2plY3Rpb24ge1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IFJPVVRFX0RFRklOSVRJT05TW3RoaXMuYWN0aXZlUm91dGVPcHRpb25dLmNvcnJpZG9ycztcbiAgICBjb25zdCBibG9ja2VkQ29ycmlkb3JzT25Sb3V0ZSA9IHRoaXMuY29ycmlkb3JzLmZpbHRlcihcbiAgICAgIChjKSA9PiBhY3RpdmVJZHMuaW5jbHVkZXMoYy5pZCkgJiYgYy5ibG9ja2VkXG4gICAgKTtcbiAgICBjb25zdCByb3V0ZUNsZWFyID0gYmxvY2tlZENvcnJpZG9yc09uUm91dGUubGVuZ3RoID09PSAwO1xuXG4gICAgY29uc3QgdG90YWwgPSB0aGlzLmVzc2F5cyArIHRoaXMuamF6ejtcbiAgICBjb25zdCBkaWZmID0gTWF0aC5hYnModGhpcy5lc3NheXMgLSB0aGlzLmphenopO1xuXG4gICAgbGV0IGJhbGFuY2VMYWJlbCA9ICdIYXJtb25pb3VzJztcbiAgICBsZXQgYmFsYW5jZUNsYXNzOiAnc3RhdHVzLWdvb2QnIHwgJ3N0YXR1cy13YXJuJyB8ICdzdGF0dXMtYmFkJyA9ICdzdGF0dXMtZ29vZCc7XG4gICAgbGV0IGludGVyZXN0RGVsdGEgPSA2O1xuICAgIGxldCBpbXBhY3RNdWx0aXBsaWVyID0gMS4wO1xuXG4gICAgaWYgKHRvdGFsID09PSAwKSB7XG4gICAgICBiYWxhbmNlTGFiZWwgPSAnU2lsZW50IFdlZWsnO1xuICAgICAgYmFsYW5jZUNsYXNzID0gJ3N0YXR1cy1iYWQnO1xuICAgICAgaW50ZXJlc3REZWx0YSA9IC0xODtcbiAgICAgIGltcGFjdE11bHRpcGxpZXIgPSAwO1xuICAgIH0gZWxzZSBpZiAoZGlmZiA9PT0gMCkge1xuICAgICAgYmFsYW5jZUxhYmVsID0gJ0hhcm1vbmlvdXMnO1xuICAgICAgYmFsYW5jZUNsYXNzID0gJ3N0YXR1cy1nb29kJztcbiAgICAgIGludGVyZXN0RGVsdGEgPSA3O1xuICAgICAgaW1wYWN0TXVsdGlwbGllciA9IDEuMTU7XG4gICAgfSBlbHNlIGlmIChkaWZmID09PSAxKSB7XG4gICAgICBiYWxhbmNlTGFiZWwgPSAnQmFsYW5jZWQnO1xuICAgICAgYmFsYW5jZUNsYXNzID0gJ3N0YXR1cy1nb29kJztcbiAgICAgIGludGVyZXN0RGVsdGEgPSAzO1xuICAgICAgaW1wYWN0TXVsdGlwbGllciA9IDEuMDtcbiAgICB9IGVsc2UgaWYgKGRpZmYgPT09IDIpIHtcbiAgICAgIGJhbGFuY2VMYWJlbCA9ICdVbmV2ZW4gTWl4JztcbiAgICAgIGJhbGFuY2VDbGFzcyA9ICdzdGF0dXMtd2Fybic7XG4gICAgICBpbnRlcmVzdERlbHRhID0gLTg7XG4gICAgICBpbXBhY3RNdWx0aXBsaWVyID0gMC44O1xuICAgIH0gZWxzZSB7XG4gICAgICBiYWxhbmNlTGFiZWwgPSAnTG9wc2lkZWQhJztcbiAgICAgIGJhbGFuY2VDbGFzcyA9ICdzdGF0dXMtYmFkJztcbiAgICAgIGludGVyZXN0RGVsdGEgPSAtMTY7XG4gICAgICBpbXBhY3RNdWx0aXBsaWVyID0gMC41NTtcbiAgICB9XG5cbiAgICAvLyBSb3N0ZXIgY29udHJpYnV0aW9uc1xuICAgIGNvbnN0IGVzc2F5Qm9udXMgPSB0aGlzLnJvc3Rlci5yZWR1Y2UoKHN1bSwgYSkgPT4gc3VtICsgYS5lc3NheUJvbnVzLCAwKTtcbiAgICBjb25zdCBqYXp6Qm9udXMgPSB0aGlzLnJvc3Rlci5yZWR1Y2UoKHN1bSwgYSkgPT4gc3VtICsgYS5qYXp6Qm9udXMsIDApO1xuICAgIGNvbnN0IHJvc3RlckluZmx1ZW5jZSA9IHRoaXMucm9zdGVyLnJlZHVjZSgoc3VtLCBhKSA9PiBzdW0gKyBhLmluZmx1ZW5jZUJvbnVzLCAwKTtcblxuICAgIGNvbnN0IGJhc2VJbXBhY3QgPVxuICAgICAgdGhpcy5lc3NheXMgKiAxLjggK1xuICAgICAgdGhpcy5qYXp6ICogMS44ICtcbiAgICAgICh0aGlzLmVzc2F5cyA+IDAgPyBlc3NheUJvbnVzICogMC4zNSA6IDApICtcbiAgICAgICh0aGlzLmphenogPiAwID8gamF6ekJvbnVzICogMC4zNSA6IDApO1xuXG4gICAgbGV0IGltcGFjdERlbHRhID0gTWF0aC5yb3VuZChiYXNlSW1wYWN0ICogaW1wYWN0TXVsdGlwbGllcik7XG4gICAgbGV0IGluZmx1ZW5jZURlbHRhID0gMTQgKyBNYXRoLnJvdW5kKHJvc3RlckluZmx1ZW5jZSAqIDAuNikgKyB0aGlzLmphenogKiAyO1xuXG4gICAgaWYgKHJvdXRlQ2xlYXIpIHtcbiAgICAgIGltcGFjdERlbHRhICs9IDQ7XG4gICAgICBpbmZsdWVuY2VEZWx0YSArPSA4O1xuICAgIH0gZWxzZSB7XG4gICAgICBpbnRlcmVzdERlbHRhIC09IDg7XG4gICAgICBpbXBhY3REZWx0YSA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoaW1wYWN0RGVsdGEgKiAwLjYpKTtcbiAgICAgIGluZmx1ZW5jZURlbHRhIC09IDY7XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIGJhbGFuY2VMYWJlbCxcbiAgICAgIGJhbGFuY2VDbGFzcyxcbiAgICAgIGludGVyZXN0RGVsdGEsXG4gICAgICBpbXBhY3REZWx0YSxcbiAgICAgIGluZmx1ZW5jZURlbHRhLFxuICAgICAgcm91dGVDbGVhcixcbiAgICAgIGFjdGl2ZVJvdXRlUGF0aDogYWN0aXZlSWRzLFxuICAgICAgYmxvY2tlZENvcnJpZG9yc09uUm91dGUsXG4gICAgfTtcbiAgfVxuXG4gIHJlY3J1aXRBcnRpc3QoYXJ0aXN0SWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgaWR4ID0gdGhpcy50ZXJtaW5hbEFycml2YWxzLmZpbmRJbmRleCgoYSkgPT4gYS5pZCA9PT0gYXJ0aXN0SWQpO1xuICAgIGlmIChpZHggPT09IC0xKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgYXJ0aXN0ID0gdGhpcy50ZXJtaW5hbEFycml2YWxzW2lkeF07XG4gICAgaWYgKHRoaXMuaW5mbHVlbmNlIDwgYXJ0aXN0LmNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTmVlZCAkJHthcnRpc3QuY29zdH0gSW5mbHVlbmNlIHRvIHJlY3J1aXQgJHthcnRpc3QubmFtZX0uYCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuaW5mbHVlbmNlIC09IGFydGlzdC5jb3N0O1xuICAgIHRoaXMudGVybWluYWxBcnJpdmFscy5zcGxpY2UoaWR4LCAxKTtcbiAgICB0aGlzLnJvc3Rlci5wdXNoKHsgLi4uYXJ0aXN0LCBjb29sZG93bldlZWtzOiAwIH0pO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHthcnRpc3QubmFtZX0gKCR7YXJ0aXN0LmRpc2NpcGxpbmV9KSBqb2luZWQgVGhlIEhhcmxlbSBCZWFjb24hYCk7XG4gICAgdGhpcy5lbWl0KCdtYXBDYWxsb3V0JywgJ2hhcmxlbScsIGArICR7YXJ0aXN0Lm5hbWUudG9VcHBlckNhc2UoKX1gLCAnI0Y1Q0U3OCcpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICB0b2dnbGVDb2xsYWJBcnRpc3QoYXJ0aXN0SWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3QgYXJ0aXN0ID0gdGhpcy5yb3N0ZXIuZmluZCgoYSkgPT4gYS5pZCA9PT0gYXJ0aXN0SWQpO1xuICAgIGlmICghYXJ0aXN0IHx8IGFydGlzdC5jb29sZG93bldlZWtzID4gMCkgcmV0dXJuO1xuXG4gICAgY29uc3QgZXhpc3RpbmdJZHggPSB0aGlzLnNlbGVjdGVkQ29sbGFiSWRzLmluZGV4T2YoYXJ0aXN0SWQpO1xuICAgIGlmIChleGlzdGluZ0lkeCAhPT0gLTEpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRDb2xsYWJJZHMuc3BsaWNlKGV4aXN0aW5nSWR4LCAxKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRDb2xsYWJJZHMubGVuZ3RoID49IDIpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRDb2xsYWJJZHMuc2hpZnQoKTtcbiAgICB9XG4gICAgdGhpcy5zZWxlY3RlZENvbGxhYklkcy5wdXNoKGFydGlzdElkKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgY2FuSG9zdENvbGxhYm9yYXRpb24oKTogeyB2YWxpZDogYm9vbGVhbjsgcmVhc29uPzogc3RyaW5nOyBwYWlyVGl0bGU/OiBzdHJpbmcgfSB7XG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRDb2xsYWJJZHMubGVuZ3RoICE9PSAyKSB7XG4gICAgICByZXR1cm4geyB2YWxpZDogZmFsc2UsIHJlYXNvbjogJ1NlbGVjdCAyIGFydGlzdHMgZnJvbSBkaWZmZXJlbnQgZGlzY2lwbGluZXMuJyB9O1xuICAgIH1cbiAgICBjb25zdCBhID0gdGhpcy5yb3N0ZXIuZmluZCgocikgPT4gci5pZCA9PT0gdGhpcy5zZWxlY3RlZENvbGxhYklkc1swXSk7XG4gICAgY29uc3QgYiA9IHRoaXMucm9zdGVyLmZpbmQoKHIpID0+IHIuaWQgPT09IHRoaXMuc2VsZWN0ZWRDb2xsYWJJZHNbMV0pO1xuICAgIGlmICghYSB8fCAhYikgcmV0dXJuIHsgdmFsaWQ6IGZhbHNlLCByZWFzb246ICdJbnZhbGlkIHNlbGVjdGlvbi4nIH07XG4gICAgaWYgKGEuY29vbGRvd25XZWVrcyA+IDAgfHwgYi5jb29sZG93bldlZWtzID4gMCkge1xuICAgICAgcmV0dXJuIHsgdmFsaWQ6IGZhbHNlLCByZWFzb246ICdTZWxlY3RlZCBhcnRpc3QgaXMgcmVzdGluZyB1bnRpbCBuZXh0IHdlZWsuJyB9O1xuICAgIH1cbiAgICBpZiAoYS5kaXNjaXBsaW5lID09PSBiLmRpc2NpcGxpbmUpIHtcbiAgICAgIHJldHVybiB7IHZhbGlkOiBmYWxzZSwgcmVhc29uOiAnQ2hvb3NlIHR3byBESUZGRVJFTlQgZGlzY2lwbGluZXMgZm9yIGEgY3Jvc3MtZ2VucmUgY29sbGFib3JhdGlvbiEnIH07XG4gICAgfVxuICAgIGNvbnN0IGtleSA9IG1ha2VQYWlyS2V5KGEuZGlzY2lwbGluZSwgYi5kaXNjaXBsaW5lKTtcbiAgICBjb25zdCBtZXRhID0gQ09MTEFCX1RJVExFU1trZXldO1xuICAgIHJldHVybiB7IHZhbGlkOiB0cnVlLCBwYWlyVGl0bGU6IG1ldGEgPyBtZXRhLnRpdGxlIDogJ0hhcmxlbSBDcm9zcy1HZW5yZSBHYWxhJyB9O1xuICB9XG5cbiAgaG9zdENvbGxhYm9yYXRpb24oKTogQ29sbGFib3JhdGlvblJlY29yZCB8IG51bGwge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjaGVjayA9IHRoaXMuY2FuSG9zdENvbGxhYm9yYXRpb24oKTtcbiAgICBpZiAoIWNoZWNrLnZhbGlkKSB7XG4gICAgICBpZiAoY2hlY2sucmVhc29uKSB0aGlzLmVtaXQoJ3RvYXN0JywgY2hlY2sucmVhc29uKTtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cblxuICAgIGNvbnN0IGEgPSB0aGlzLnJvc3Rlci5maW5kKChyKSA9PiByLmlkID09PSB0aGlzLnNlbGVjdGVkQ29sbGFiSWRzWzBdKSE7XG4gICAgY29uc3QgYiA9IHRoaXMucm9zdGVyLmZpbmQoKHIpID0+IHIuaWQgPT09IHRoaXMuc2VsZWN0ZWRDb2xsYWJJZHNbMV0pITtcbiAgICBjb25zdCBrZXkgPSBtYWtlUGFpcktleShhLmRpc2NpcGxpbmUsIGIuZGlzY2lwbGluZSk7XG4gICAgY29uc3QgbWV0YSA9IENPTExBQl9USVRMRVNba2V5XSA/PyB7XG4gICAgICB0aXRsZTogJ0hhcmxlbSBDcm9zcy1HZW5yZSBTaG93Y2FzZScsXG4gICAgICBzdWJ0aXRsZTogJ0EgbGFuZG1hcmsgZXZlbmluZyBvZiBhcnQgYW5kIGNpdmljIHNwaXJpdC4nLFxuICAgIH07XG5cbiAgICBjb25zdCBpbXBhY3RHYWluID0gMTIgKyBNYXRoLnJvdW5kKChhLmltcGFjdEJvbnVzICsgYi5pbXBhY3RCb251cykgKiAwLjUpO1xuICAgIHRoaXMuY3VsdHVyYWxJbXBhY3QgPSBNYXRoLm1pbigxMDAsIHRoaXMuY3VsdHVyYWxJbXBhY3QgKyBpbXBhY3RHYWluKTtcbiAgICB0aGlzLnB1YmxpY0ludGVyZXN0ID0gTWF0aC5taW4oMTAwLCB0aGlzLnB1YmxpY0ludGVyZXN0ICsgMTApO1xuICAgIHRoaXMuaW5mbHVlbmNlICs9IDEyO1xuXG4gICAgYS5jb29sZG93bldlZWtzID0gMjtcbiAgICBiLmNvb2xkb3duV2Vla3MgPSAyO1xuICAgIHRoaXMuc2VsZWN0ZWRDb2xsYWJJZHMgPSBbXTtcblxuICAgIGNvbnN0IHJlY29yZDogQ29sbGFib3JhdGlvblJlY29yZCA9IHtcbiAgICAgIGlkOiBgY29sbGFiLSR7dGhpcy5jb2xsYWJvcmF0aW9ucy5sZW5ndGggKyAxfWAsXG4gICAgICB0aXRsZTogbWV0YS50aXRsZSxcbiAgICAgIHdlZWs6IHRoaXMud2VlayxcbiAgICAgIGFydGlzdHM6IFthLm5hbWUsIGIubmFtZV0sXG4gICAgICBkaXNjaXBsaW5lczogW2EuZGlzY2lwbGluZSwgYi5kaXNjaXBsaW5lXSxcbiAgICAgIGltcGFjdEdhaW4sXG4gICAgfTtcbiAgICB0aGlzLmNvbGxhYm9yYXRpb25zLnB1c2gocmVjb3JkKTtcblxuICAgIGNvbnN0IG1pbGVzdG9uZSA9IHRoaXMubWlsZXN0b25lcy5maW5kKChtKSA9PiBtLnBhaXJLZXkgPT09IGtleSAmJiAhbS51bmxvY2tlZCk7XG4gICAgaWYgKG1pbGVzdG9uZSkge1xuICAgICAgbWlsZXN0b25lLnVubG9ja2VkID0gdHJ1ZTtcbiAgICAgIHRoaXMuY3VsdHVyYWxJbXBhY3QgPSBNYXRoLm1pbigxMDAsIHRoaXMuY3VsdHVyYWxJbXBhY3QgKyA0KTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTWlsZXN0b25lIFVubG9ja2VkOiBcIiR7bWlsZXN0b25lLnRpdGxlfVwiICgrJHtpbXBhY3RHYWluICsgNH0lIEltcGFjdCkhYCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgSG9zdGVkIFwiJHttZXRhLnRpdGxlfVwiICgrJHtpbXBhY3RHYWlufSUgSW1wYWN0LCArMTAlIEludGVyZXN0KSFgKTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ21hcENhbGxvdXQnLCAnaGFybGVtJywgYCR7bWV0YS50aXRsZS50b1VwcGVyQ2FzZSgpfSArJHtpbXBhY3RHYWlufSVgLCAnI0Y1Q0U3OCcpO1xuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gcmVjb3JkO1xuICB9XG5cbiAgcHVibGlzaFdlZWsoKTogV2Vla2x5UHJvamVjdGlvbiB8IG51bGwge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBwcm9qID0gdGhpcy5jb21wdXRlV2Vla2x5UHJvamVjdGlvbigpO1xuXG4gICAgdGhpcy5wdWJsaWNJbnRlcmVzdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGhpcy5wdWJsaWNJbnRlcmVzdCArIHByb2ouaW50ZXJlc3REZWx0YSkpO1xuICAgIHRoaXMuY3VsdHVyYWxJbXBhY3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHRoaXMuY3VsdHVyYWxJbXBhY3QgKyBwcm9qLmltcGFjdERlbHRhKSk7XG4gICAgdGhpcy5pbmZsdWVuY2UgPSBNYXRoLm1heCgwLCB0aGlzLmluZmx1ZW5jZSArIHByb2ouaW5mbHVlbmNlRGVsdGEpO1xuXG4gICAgLy8gVGljayBhcnRpc3QgY29vbGRvd25zXG4gICAgZm9yIChjb25zdCBhcnRpc3Qgb2YgdGhpcy5yb3N0ZXIpIHtcbiAgICAgIGlmIChhcnRpc3QuY29vbGRvd25XZWVrcyA+IDApIGFydGlzdC5jb29sZG93bldlZWtzIC09IDE7XG4gICAgfVxuXG4gICAgaWYgKHByb2oucm91dGVDbGVhcikge1xuICAgICAgdGhpcy5lbWl0KCdtYXBDYWxsb3V0JywgJ2hhcmxlbScsIGBFRElUSU9OICMke3RoaXMud2Vla30gT04gVElNRSAoKyR7cHJvai5pbXBhY3REZWx0YX0lKWAsICcjN0VFMEE2Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdCgnbWFwQ2FsbG91dCcsICdoYXJsZW0nLCBgUkFJTCBERUxBWSEgKCR7cHJvai5pbnRlcmVzdERlbHRhfSUgSU5URVJFU1QpYCwgJyNGRjdCNkInKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKSkge1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICAgIHJldHVybiBwcm9qO1xuICAgIH1cblxuICAgIC8vIEFkdmFuY2UgdG8gbmV4dCB3ZWVrXG4gICAgdGhpcy53ZWVrICs9IDE7XG4gICAgdGhpcy5yb2xsTmV4dFdlZWtCbG9ja3MoKTtcbiAgICB0aGlzLnNwYXduVGVybWluYWxBcnJpdmFscygpO1xuXG4gICAgLy8gRW5zdXJlIGVzc2F5cyArIGphenogc3RheSB3aXRoaW4gbWF4U2xvdHNcbiAgICB3aGlsZSAodGhpcy5lc3NheXMgKyB0aGlzLmphenogPiB0aGlzLm1heFNsb3RzKSB7XG4gICAgICBpZiAodGhpcy5lc3NheXMgPj0gdGhpcy5qYXp6ICYmIHRoaXMuZXNzYXlzID4gMCkgdGhpcy5lc3NheXMgLT0gMTtcbiAgICAgIGVsc2UgaWYgKHRoaXMuamF6eiA+IDApIHRoaXMuamF6eiAtPSAxO1xuICAgIH1cblxuICAgIGNvbnN0IG9yaWdpbiA9IHRoaXMudGVybWluYWxBcnJpdmFsc1swXT8ub3JpZ2luQ2l0eUlkID8/ICdtaXNzaXNzaXBwaSc7XG4gICAgdGhpcy5lbWl0KCd0cmFpbkFycml2ZWQnLCBvcmlnaW4pO1xuICAgIHRoaXMuZW1pdChcbiAgICAgICd0b2FzdCcsXG4gICAgICBwcm9qLnJvdXRlQ2xlYXJcbiAgICAgICAgPyBgV2VlayAke3RoaXMud2Vla306IE5ldyB0cmFpbiBhdCBIYXJsZW0gVGVybWluYWwhIFNoaXBtZW50cyBkZWxpdmVyZWQgb24gdGltZS5gXG4gICAgICAgIDogYFdlZWsgJHt0aGlzLndlZWt9OiBTb3V0aGVybiByYWlsIGJsb2NrIGRlbGF5ZWQgcHJpbnRzISBSZXJvdXRlIG9yIGNsZWFyIGJsb2Nrcy5gXG4gICAgKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiBwcm9qO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0VuZENvbmRpdGlvbnMoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuY3VsdHVyYWxJbXBhY3QgPj0gMTAwKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIHRoaXMucGVyc2lzdFJlY29yZHMoKTtcbiAgICAgIHRoaXMuZW1pdCgnc2NyZWVuQ2hhbmdlZCcsICd2aWN0b3J5Jyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKHRoaXMucHVibGljSW50ZXJlc3QgPD0gMCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5wZXJzaXN0UmVjb3JkcygpO1xuICAgICAgdGhpcy5lbWl0KCdzY3JlZW5DaGFuZ2VkJywgJ2dhbWVvdmVyJyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHJpdmF0ZSByb2xsTmV4dFdlZWtCbG9ja3MoKTogdm9pZCB7XG4gICAgLy8gQ2xlYXIgb2xkIGJsb2NrcyBmaXJzdCwgdGhlbiB0cmlnZ2VyIDEtMiBmcmVzaCBTb3V0aGVybiByYWlsIHRyYW5zaXQgYmxvY2tzXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY29ycmlkb3JzKSB7XG4gICAgICBjLmJsb2NrZWQgPSBmYWxzZTtcbiAgICAgIGMuYmxvY2tSZWFzb24gPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGNvbnN0IHNvdXRoZXJuID0gdGhpcy5jb3JyaWRvcnMuZmlsdGVyKChjKSA9PiBjLmlzU291dGhlcm4pO1xuICAgIGNvbnN0IG51bUJsb2NrcyA9IHRoaXMud2VlayA+PSA0ID8gMiA6IDE7XG4gICAgY29uc3QgcGlja2VkID0gbmV3IFNldDxudW1iZXI+KCk7XG5cbiAgICAvLyBEZXRlcm1pbmlzdGljLWZyaWVuZGx5IHZhcmlldHkgYmFzZWQgb24gd2VlayArIHJvc3RlclxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbnVtQmxvY2tzOyBpKyspIHtcbiAgICAgIGNvbnN0IGlkeCA9ICh0aGlzLndlZWsgKiAzICsgaSAqIDIgKyB0aGlzLnJvc3Rlci5sZW5ndGgpICUgc291dGhlcm4ubGVuZ3RoO1xuICAgICAgaWYgKCFwaWNrZWQuaGFzKGlkeCkpIHtcbiAgICAgICAgcGlja2VkLmFkZChpZHgpO1xuICAgICAgICBzb3V0aGVybltpZHhdLmJsb2NrZWQgPSB0cnVlO1xuICAgICAgICBzb3V0aGVybltpZHhdLmJsb2NrUmVhc29uID0gQkxPQ0tfUkVBU09OU1sodGhpcy53ZWVrICsgaSkgJSBCTE9DS19SRUFTT05TLmxlbmd0aF07XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gR3VhcmFudGVlIGF0IGxlYXN0IG9uZSBvZiBlYXN0ZXJuIG9yIG1pZHdlc3Qgcm91dGVzIGhhcyBhbiBhbHRlcm5hdGl2ZSBwYXRoIG9yIG9ubHkgMSBibG9ja1xuICAgIGNvbnN0IGVhc3Rlcm5CbG9ja2VkID0gUk9VVEVfREVGSU5JVElPTlMuZWFzdGVybi5jb3JyaWRvcnMuc29tZShcbiAgICAgIChpZCkgPT4gdGhpcy5jb3JyaWRvcnMuZmluZCgoYykgPT4gYy5pZCA9PT0gaWQpPy5ibG9ja2VkXG4gICAgKTtcbiAgICBjb25zdCBtaWR3ZXN0QmxvY2tlZCA9IFJPVVRFX0RFRklOSVRJT05TLm1pZHdlc3QuY29ycmlkb3JzLnNvbWUoXG4gICAgICAoaWQpID0+IHRoaXMuY29ycmlkb3JzLmZpbmQoKGMpID0+IGMuaWQgPT09IGlkKT8uYmxvY2tlZFxuICAgICk7XG4gICAgaWYgKGVhc3Rlcm5CbG9ja2VkICYmIG1pZHdlc3RCbG9ja2VkICYmIHRoaXMud2VlayA8IDYpIHtcbiAgICAgIC8vIEtlZXAgbWlkd2VzdCBvcGVuIGluIGVhcmx5IHdlZWtzIHNvIGZyZWUgcmVyb3V0aW5nIGlzIHJld2FyZGluZ1xuICAgICAgZm9yIChjb25zdCBpZCBvZiBST1VURV9ERUZJTklUSU9OUy5taWR3ZXN0LmNvcnJpZG9ycykge1xuICAgICAgICBjb25zdCBjID0gdGhpcy5jb3JyaWRvcnMuZmluZCgoeCkgPT4geC5pZCA9PT0gaWQpO1xuICAgICAgICBpZiAoYykge1xuICAgICAgICAgIGMuYmxvY2tlZCA9IGZhbHNlO1xuICAgICAgICAgIGMuYmxvY2tSZWFzb24gPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduVGVybWluYWxBcnJpdmFscygpOiB2b2lkIHtcbiAgICBjb25zdCBvd25lZElkcyA9IG5ldyBTZXQodGhpcy5yb3N0ZXIubWFwKChhKSA9PiBhLmlkKSk7XG4gICAgY29uc3QgYXZhaWxhYmxlID0gQVJUSVNUX1BPT0wuZmlsdGVyKChhKSA9PiAhb3duZWRJZHMuaGFzKGEuaWQpKTtcbiAgICBjb25zdCBjaG9zZW46IEFydGlzdFtdID0gW107XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDMgJiYgYXZhaWxhYmxlLmxlbmd0aCA+IDA7IGkrKykge1xuICAgICAgY29uc3QgaWR4ID0gKHRoaXMubmV4dFBvb2xDdXJzb3IgKyBpKSAlIGF2YWlsYWJsZS5sZW5ndGg7XG4gICAgICBjb25zdCBjYW5kaWRhdGUgPSBhdmFpbGFibGVbaWR4XTtcbiAgICAgIGlmICghY2hvc2VuLnNvbWUoKGMpID0+IGMuaWQgPT09IGNhbmRpZGF0ZS5pZCkpIHtcbiAgICAgICAgY2hvc2VuLnB1c2goeyAuLi5jYW5kaWRhdGUsIGNvb2xkb3duV2Vla3M6IDAgfSk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMubmV4dFBvb2xDdXJzb3IgPSAodGhpcy5uZXh0UG9vbEN1cnNvciArIDIpICUgTWF0aC5tYXgoMSwgQVJUSVNUX1BPT0wubGVuZ3RoKTtcbiAgICB0aGlzLnRlcm1pbmFsQXJyaXZhbHMgPSBjaG9zZW47XG4gIH1cblxuICBnZXRTbmFwc2hvdCgpOiBHYW1lU25hcHNob3Qge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgd2VlazogdGhpcy53ZWVrLFxuICAgICAgcHVibGljSW50ZXJlc3Q6IE1hdGgucm91bmQodGhpcy5wdWJsaWNJbnRlcmVzdCksXG4gICAgICBjdWx0dXJhbEltcGFjdDogTWF0aC5yb3VuZCh0aGlzLmN1bHR1cmFsSW1wYWN0KSxcbiAgICAgIGluZmx1ZW5jZTogTWF0aC5yb3VuZCh0aGlzLmluZmx1ZW5jZSksXG4gICAgICBlc3NheXM6IHRoaXMuZXNzYXlzLFxuICAgICAgamF6ejogdGhpcy5qYXp6LFxuICAgICAgbWF4U2xvdHM6IHRoaXMubWF4U2xvdHMsXG4gICAgICBhY3RpdmVSb3V0ZU9wdGlvbjogdGhpcy5hY3RpdmVSb3V0ZU9wdGlvbixcbiAgICAgIHJvc3RlckNvdW50OiB0aGlzLnJvc3Rlci5sZW5ndGgsXG4gICAgICB0ZXJtaW5hbENvdW50OiB0aGlzLnRlcm1pbmFsQXJyaXZhbHMubGVuZ3RoLFxuICAgICAgY29sbGFiQ291bnQ6IHRoaXMuY29sbGFib3JhdGlvbnMubGVuZ3RoLFxuICAgICAgbWlsZXN0b25lc1VubG9ja2VkOiB0aGlzLm1pbGVzdG9uZXMuZmlsdGVyKChtKSA9PiBtLnVubG9ja2VkKS5sZW5ndGgsXG4gICAgICBzY29yZTogTWF0aC5yb3VuZCh0aGlzLmN1bHR1cmFsSW1wYWN0ICogMTAgKyB0aGlzLmNvbGxhYm9yYXRpb25zLmxlbmd0aCAqIDUwKSxcbiAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCBNYXRoLmNlaWwodGhpcy5wdWJsaWNJbnRlcmVzdCAvIDIwKSksXG4gICAgICBwbGF5ZXI6IHsgeDogMC41NywgeTogMC4zOCB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBDSVRZX05PREVTLCBST1VURV9ERUZJTklUSU9OUyB9IGZyb20gJy4uL2RhdGEnO1xuaW1wb3J0IHR5cGUgeyBIYXJsZW1HYW1lU3RhdGUgfSBmcm9tICcuLi9nYW1lU3RhdGUnO1xuaW1wb3J0IHR5cGUgeyBIYXJsZW1BdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgQ2l0eU5vZGUsIFJhaWxDb3JyaWRvciB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFRyYWluQWdlbnQge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgY29ycmlkb3JJZHM6IHN0cmluZ1tdO1xuICBzZWdJbmRleDogbnVtYmVyO1xuICB0OiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIGlzRmVhdHVyZWQ6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBOb2RlVmlzdWFsIHtcbiAgY2l0eTogQ2l0eU5vZGU7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgaGFsbzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBsYWJlbEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xufVxuXG5pbnRlcmZhY2UgQ29ycmlkb3JIaXQge1xuICBjb3JyaWRvcjogUmFpbENvcnJpZG9yO1xuICBoaXRab25lOiBQaGFzZXIuR2FtZU9iamVjdHMuWm9uZTtcbiAgYmFkZ2VDb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGJhZGdlQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5Qb2x5Z29uO1xuICBiYWRnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGdhbWVTdGF0ZSE6IEhhcmxlbUdhbWVTdGF0ZTtcbiAgcHJpdmF0ZSBhdWRpbyE6IEhhcmxlbUF1ZGlvO1xuICBwcml2YXRlIG9uT3BlblRlcm1pbmFsPzogKCkgPT4gdm9pZDtcblxuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcmFpbEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHB1bHNlR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcmV0aWNsZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgbm9kZVZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgTm9kZVZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBjb3JyaWRvckhpdHMgPSBuZXcgTWFwPHN0cmluZywgQ29ycmlkb3JIaXQ+KCk7XG4gIHByaXZhdGUgdHJhaW5zOiBUcmFpbkFnZW50W10gPSBbXTtcbiAgcHJpdmF0ZSBkdXN0TW90ZXM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHZ4OiBudW1iZXI7IHZ5OiBudW1iZXI7IHI6IG51bWJlcjsgYWxwaGE6IG51bWJlciB9W10gPSBbXTtcblxuICBwcml2YXRlIG1hcFJlY3QgPSB7IHg6IDAsIHk6IDAsIHc6IDEyODAsIGg6IDcyMCB9O1xuICBwcml2YXRlIGFuaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSBzdGVhbVRpbWVyID0gMDtcblxuICBwcml2YXRlIGJvdW5kU3RhdGVDaGFuZ2VkITogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZE1hcENhbGxvdXQhOiAoY2l0eUlkOiBzdHJpbmcsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZykgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZFRyYWluQXJyaXZlZCE6IChvcmlnaW5DaXR5SWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgcHJpdmF0ZSBib3VuZFJlc2l6ZSE6ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdNYXBTY2VuZScgfSk7XG4gIH1cblxuICBjb25maWd1cmUoc3RhdGU6IEhhcmxlbUdhbWVTdGF0ZSwgYXVkaW86IEhhcmxlbUF1ZGlvLCBvbk9wZW5UZXJtaW5hbDogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMuZ2FtZVN0YXRlID0gc3RhdGU7XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMub25PcGVuVGVybWluYWwgPSBvbk9wZW5UZXJtaW5hbDtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtaWdyYXRpb25fbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9taWdyYXRpb25fbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaGFybGVtX2h1YicsICdhc3NldHMvc3ByaXRlcy9oYXJsZW1faHViLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndHJhaW5fbG9jb21vdGl2ZScsICdhc3NldHMvc3ByaXRlcy90cmFpbl9sb2NvbW90aXZlLnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMubm9kZVZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLmNvcnJpZG9ySGl0cy5jbGVhcigpO1xuICAgIHRoaXMudHJhaW5zID0gW107XG4gICAgdGhpcy5kdXN0TW90ZXMgPSBbXTtcbiAgICB0aGlzLmFuaW1UaW1lID0gMDtcblxuICAgIC8vIEJhY2tncm91bmQgbWFwIGltYWdlXG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ21pZ3JhdGlvbl9tYXAnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gUmFpbCBncmFwaGljcyBsYXllcnNcbiAgICB0aGlzLnJhaWxHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5wdWxzZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcbiAgICB0aGlzLnJldGljbGVHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNik7XG5cbiAgICAvLyBBbWJpZW50IHdhcm0gZ29sZGVuIGR1c3QgbW90ZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI4OyBpKyspIHtcbiAgICAgIHRoaXMuZHVzdE1vdGVzLnB1c2goe1xuICAgICAgICB4OiBNYXRoLnJhbmRvbSgpLFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpLFxuICAgICAgICB2eDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4wMDgsXG4gICAgICAgIHZ5OiAtMC4wMDYgLSBNYXRoLnJhbmRvbSgpICogMC4wMSxcbiAgICAgICAgcjogMS4yICsgTWF0aC5yYW5kb20oKSAqIDEuOCxcbiAgICAgICAgYWxwaGE6IDAuMTggKyBNYXRoLnJhbmRvbSgpICogMC4zNSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIEJ1aWxkIGNvcnJpZG9yIGhpdCB6b25lcyAmIGJsb2NrYWRlIGJhZGdlc1xuICAgIGZvciAoY29uc3QgY29yciBvZiB0aGlzLmdhbWVTdGF0ZS5jb3JyaWRvcnMpIHtcbiAgICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgICAuem9uZSgwLCAwLCA1NiwgMzYpXG4gICAgICAgIC5zZXREZXB0aCg1KVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgICBjb25zdCBsYXRlc3QgPSB0aGlzLmdhbWVTdGF0ZS5nZXRDb3JyaWRvckJ5SWQoY29yci5pZCk7XG4gICAgICAgIGlmIChsYXRlc3QpIHtcbiAgICAgICAgICB0aGlzLmdhbWVTdGF0ZS5zZWxlY3RDb3JyaWRvcihsYXRlc3QuaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgY29uc3QgYmFkZ2VDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoOCkuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICBjb25zdCBkaWFtb25kID0gdGhpcy5hZGRcbiAgICAgICAgLnBvbHlnb24oMCwgMCwgWzAsIC0xNCwgMTgsIDAsIDAsIDE0LCAtMTgsIDBdLCAweGM5NGEzOCwgMC45NilcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEuOCwgMHhmNWNlNzgpO1xuICAgICAgY29uc3QgYmFkZ2VUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgJyEnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1wiQ2hha3JhIFBldGNoXCIsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjRkZGNkU1JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgYmFkZ2VDb250YWluZXIuYWRkKFtkaWFtb25kLCBiYWRnZVRleHRdKTtcblxuICAgICAgdGhpcy5jb3JyaWRvckhpdHMuc2V0KGNvcnIuaWQsIHtcbiAgICAgICAgY29ycmlkb3I6IGNvcnIsXG4gICAgICAgIGhpdFpvbmUsXG4gICAgICAgIGJhZGdlQ29udGFpbmVyLFxuICAgICAgICBiYWRnZUJnOiBkaWFtb25kLFxuICAgICAgICBiYWRnZVRleHQsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBCdWlsZCBpbnRlcmFjdGl2ZSBjaXR5IG5vZGVzXG4gICAgZm9yIChjb25zdCBjaXR5IG9mIENJVFlfTk9ERVMpIHtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg3KTtcblxuICAgICAgY29uc3QgaGFsb0NvbG9yID1cbiAgICAgICAgY2l0eS5raW5kID09PSAnaGFybGVtJ1xuICAgICAgICAgID8gMHhmNWNlNzhcbiAgICAgICAgICA6IGNpdHkua2luZCA9PT0gJ3B1bGwnXG4gICAgICAgICAgPyAweGUwYjA0ZlxuICAgICAgICAgIDogY2l0eS5raW5kID09PSAncHVzaCdcbiAgICAgICAgICA/IDB4ZDk2NTNiXG4gICAgICAgICAgOiAweGI4ODYzYztcblxuICAgICAgY29uc3QgaGFsbyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCBjaXR5LmtpbmQgPT09ICdoYXJsZW0nID8gMzIgOiAxNiwgaGFsb0NvbG9yLCAwLjIyKTtcbiAgICAgIGNvbnRhaW5lci5hZGQoaGFsbyk7XG5cbiAgICAgIGlmIChjaXR5LmtpbmQgPT09ICdoYXJsZW0nKSB7XG4gICAgICAgIGNvbnN0IGh1YkltZyA9IHRoaXMuYWRkLmltYWdlKDAsIC00LCAnaGFybGVtX2h1YicpLnNldERpc3BsYXlTaXplKDU4LCA1OCk7XG4gICAgICAgIGNvbnRhaW5lci5hZGQoaHViSW1nKTtcbiAgICAgIH0gZWxzZSBpZiAoY2l0eS5raW5kID09PSAncHVsbCcpIHtcbiAgICAgICAgY29uc3Qgb3V0ZXIgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMTEsIDB4MTQxMTE1LCAwLjk1KS5zZXRTdHJva2VTdHlsZSgyLjUsIDB4ZjVjZTc4KTtcbiAgICAgICAgY29uc3QgaW5uZXIgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgNSwgMHhlMGIwNGYsIDEpO1xuICAgICAgICBjb250YWluZXIuYWRkKFtvdXRlciwgaW5uZXJdKTtcbiAgICAgIH0gZWxzZSBpZiAoY2l0eS5raW5kID09PSAnY29ycmlkb3InKSB7XG4gICAgICAgIGNvbnN0IGhleCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnBvbHlnb24oMCwgMCwgWzAsIC0xMCwgOSwgLTUsIDksIDUsIDAsIDEwLCAtOSwgNSwgLTksIC01XSwgMHgyNjFhMTYsIDAuOTYpXG4gICAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4ZTBiMDRmKTtcbiAgICAgICAgY29uc3QgY29yZSA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAzLjUsIDB4ZjVjZTc4LCAxKTtcbiAgICAgICAgY29udGFpbmVyLmFkZChbaGV4LCBjb3JlXSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBkaWEgPSB0aGlzLmFkZFxuICAgICAgICAgIC5wb2x5Z29uKDAsIDAsIFswLCAtMTEsIDExLCAwLCAwLCAxMSwgLTExLCAwXSwgMHgyYTE4MTQsIDAuOTYpXG4gICAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4ZjA4YTVkKTtcbiAgICAgICAgY29uc3QgY29yZSA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAzLjUsIDB4ZjA4YTVkLCAxKTtcbiAgICAgICAgY29udGFpbmVyLmFkZChbZGlhLCBjb3JlXSk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGxhYmVsWSA9IGNpdHkua2luZCA9PT0gJ2hhcmxlbScgPyAzNCA6IDIxO1xuICAgICAgY29uc3QgbGFiZWxUZXh0ID0gY2l0eS5raW5kID09PSAnaGFybGVtJyA/ICdIQVJMRU0gXHUwMEI3IE5ZJyA6IGNpdHkubmFtZS50b1VwcGVyQ2FzZSgpO1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCBsYWJlbFksIGxhYmVsVGV4dCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdcIkNoYWtyYSBQZXRjaFwiLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogY2l0eS5raW5kID09PSAnaGFybGVtJyA/ICcxMnB4JyA6ICcxMC41cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBjaXR5LmtpbmQgPT09ICdoYXJsZW0nID8gJyNGNUNFNzgnIDogJyNGNEVCRDknLFxuICAgICAgICAgIGxldHRlclNwYWNpbmc6IDEsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgICAgY29uc3QgcGFkWCA9IDY7XG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSgwLCBsYWJlbFksIGxhYmVsLndpZHRoICsgcGFkWCAqIDIsIGxhYmVsLmhlaWdodCArIDQsIDB4MTQxMTE1LCAwLjg2KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMSwgY2l0eS5raW5kID09PSAnaGFybGVtJyA/IDB4ZTBiMDRmIDogMHg4YzRhMWMpO1xuICAgICAgY29udGFpbmVyLmFkZChbbGFiZWxCZywgbGFiZWxdKTtcblxuICAgICAgY29uc3QgaGl0UmFkaXVzID0gY2l0eS5raW5kID09PSAnaGFybGVtJyA/IDM2IDogMjI7XG4gICAgICBjb25zdCBoaXQgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIDAsIGhpdFJhZGl1cywgMHhmZmZmZmYsIDAuMDAxKVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgaGl0Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgICB0aGlzLmdhbWVTdGF0ZS5zZWxlY3RDaXR5KGNpdHkuaWQpO1xuICAgICAgICBpZiAoY2l0eS5raW5kID09PSAnaGFybGVtJyAmJiB0aGlzLmdhbWVTdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLmdhbWVTdGF0ZS50ZXJtaW5hbEFycml2YWxzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAvLyBDbGlja2luZyBIYXJsZW0gaW5zcGVjdHMgaXQgYW5kIGdlbnRseSBwdWxzZXMgdGhlIGh1YlxuICAgICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgICB0YXJnZXRzOiBoYWxvLFxuICAgICAgICAgICAgc2NhbGU6IHsgZnJvbTogMS4wLCB0bzogMS40IH0sXG4gICAgICAgICAgICBhbHBoYTogeyBmcm9tOiAwLjQ1LCB0bzogMC4xNiB9LFxuICAgICAgICAgICAgZHVyYXRpb246IDM2MCxcbiAgICAgICAgICAgIHlveW86IHRydWUsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgY29udGFpbmVyLmFkZChoaXQpO1xuXG4gICAgICB0aGlzLm5vZGVWaXN1YWxzLnNldChjaXR5LmlkLCB7IGNpdHksIGNvbnRhaW5lciwgaGFsbywgbGFiZWwsIGxhYmVsQmcgfSk7XG4gICAgfVxuXG4gICAgLy8gQ3JlYXRlIDMgYW5pbWF0ZWQgbG9jb21vdGl2ZXMgc3RlYW1pbmcgbm9ydGhib3VuZFxuICAgIHRoaXMuc3Bhd25UcmFpbihbJ21zLW1lbScsICdtZW0tY2hpJywgJ2NoaS1kZXQnLCAnZGV0LWhhciddLCAwLjI1LCAwLjIyLCBmYWxzZSk7XG4gICAgdGhpcy5zcGF3blRyYWluKFsnYWwtZ2EnLCAnZ2EtY2FyJywgJ2Nhci1kYycsICdkYy1oYXInXSwgMC42NSwgMC4yNCwgdHJ1ZSk7XG4gICAgdGhpcy5zcGF3blRyYWluKFsnYWwtbWVtJywgJ21lbS1jaGknLCAnY2hpLWRldCcsICdkZXQtaGFyJ10sIDAuMSwgMC4xOSwgZmFsc2UpO1xuXG4gICAgLy8gRXZlbnQgYmluZGluZ3MgKGNsZWFuZWQgdXAgb24gc2h1dGRvd24pXG4gICAgdGhpcy5ib3VuZFN0YXRlQ2hhbmdlZCA9ICgpID0+IHRoaXMuZHJhd1N0YXRpY1JhaWxzKCk7XG4gICAgdGhpcy5ib3VuZE1hcENhbGxvdXQgPSAoY2l0eUlkLCB0ZXh0LCBjb2xvcikgPT4gdGhpcy5zcGF3bkNhbGxvdXQoY2l0eUlkLCB0ZXh0LCBjb2xvcik7XG4gICAgdGhpcy5ib3VuZFRyYWluQXJyaXZlZCA9ICgpID0+IHRoaXMudHJpZ2dlclRyYWluQXJyaXZhbFB1bHNlKCk7XG4gICAgdGhpcy5ib3VuZFJlc2l6ZSA9ICgpID0+IHRoaXMuaGFuZGxlTGF5b3V0KCk7XG5cbiAgICB0aGlzLmdhbWVTdGF0ZS5vbignc3RhdGVDaGFuZ2VkJywgdGhpcy5ib3VuZFN0YXRlQ2hhbmdlZCk7XG4gICAgdGhpcy5nYW1lU3RhdGUub24oJ21hcENhbGxvdXQnLCB0aGlzLmJvdW5kTWFwQ2FsbG91dCk7XG4gICAgdGhpcy5nYW1lU3RhdGUub24oJ3RyYWluQXJyaXZlZCcsIHRoaXMuYm91bmRUcmFpbkFycml2ZWQpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuYm91bmRSZXNpemUpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLmdhbWVTdGF0ZS5vZmYoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuYm91bmRTdGF0ZUNoYW5nZWQpO1xuICAgICAgdGhpcy5nYW1lU3RhdGUub2ZmKCdtYXBDYWxsb3V0JywgdGhpcy5ib3VuZE1hcENhbGxvdXQpO1xuICAgICAgdGhpcy5nYW1lU3RhdGUub2ZmKCd0cmFpbkFycml2ZWQnLCB0aGlzLmJvdW5kVHJhaW5BcnJpdmVkKTtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplKTtcbiAgICB9KTtcblxuICAgIHRoaXMuaGFuZGxlTGF5b3V0KCk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduVHJhaW4oY29ycmlkb3JJZHM6IHN0cmluZ1tdLCBpbml0aWFsVDogbnVtYmVyLCBzcGVlZDogbnVtYmVyLCBpc0ZlYXR1cmVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAndHJhaW5fbG9jb21vdGl2ZScpXG4gICAgICAuc2V0RGlzcGxheVNpemUoaXNGZWF0dXJlZCA/IDQ0IDogMzYsIGlzRmVhdHVyZWQgPyAyMiA6IDE4KVxuICAgICAgLnNldERlcHRoKDkpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgc3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVRyYWluV2hpc3RsZSgpO1xuICAgICAgaWYgKHRoaXMuZ2FtZVN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMub25PcGVuVGVybWluYWwpIHtcbiAgICAgICAgdGhpcy5vbk9wZW5UZXJtaW5hbCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy50cmFpbnMucHVzaCh7XG4gICAgICBzcHJpdGUsXG4gICAgICBjb3JyaWRvcklkcyxcbiAgICAgIHNlZ0luZGV4OiBNYXRoLmZsb29yKGluaXRpYWxUICogY29ycmlkb3JJZHMubGVuZ3RoKSAlIGNvcnJpZG9ySWRzLmxlbmd0aCxcbiAgICAgIHQ6IChpbml0aWFsVCAqIGNvcnJpZG9ySWRzLmxlbmd0aCkgJSAxLFxuICAgICAgc3BlZWQsXG4gICAgICBpc0ZlYXR1cmVkLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB0b1dvcmxkKG54OiBudW1iZXIsIG55OiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLm1hcFJlY3QueCArIG54ICogdGhpcy5tYXBSZWN0LncsXG4gICAgICB5OiB0aGlzLm1hcFJlY3QueSArIG55ICogdGhpcy5tYXBSZWN0LmgsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlTGF5b3V0KCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIC8vIEZpdCBtYXAgY2xlYW5seSB3aGlsZSBsZWF2aW5nIGJyZWF0aGluZyByb29tIGZvciB0b3AgSFVEIGFuZCByaWdodCBkZXNrIG9uIGRlc2t0b3BcbiAgICBjb25zdCBpbWdBc3BlY3QgPSAyMDQ4IC8gMTAyNDsgLy8gMjoxXG4gICAgY29uc3Qgdmlld0FzcGVjdCA9IHcgLyBNYXRoLm1heCgxLCBoKTtcblxuICAgIGxldCBkcmF3VzogbnVtYmVyO1xuICAgIGxldCBkcmF3SDogbnVtYmVyO1xuICAgIGlmICh2aWV3QXNwZWN0ID4gaW1nQXNwZWN0KSB7XG4gICAgICBkcmF3VyA9IHc7XG4gICAgICBkcmF3SCA9IHcgLyBpbWdBc3BlY3Q7XG4gICAgfSBlbHNlIHtcbiAgICAgIGRyYXdIID0gaDtcbiAgICAgIGRyYXdXID0gaCAqIGltZ0FzcGVjdDtcbiAgICB9XG5cbiAgICAvLyBDZW50ZXIgc2xpZ2h0bHkgbGVmdCBvbiB3aWRlIGRlc2t0b3Agc28gdGhlIHJpZ2h0IGRlc2sgZHJhd2VyIGRvZXNuJ3QgY292ZXIgSGFybGVtXG4gICAgY29uc3QgZGVza09mZnNldCA9IHcgPj0gODgwID8gLTExMCA6IDA7XG4gICAgY29uc3QgY2VudGVyWCA9IHcgKiAwLjUgKyBkZXNrT2Zmc2V0O1xuICAgIGNvbnN0IGNlbnRlclkgPSBoICogMC41MjtcblxuICAgIHRoaXMuYmdJbWFnZS5zZXRQb3NpdGlvbihjZW50ZXJYLCBjZW50ZXJZKS5zZXREaXNwbGF5U2l6ZShkcmF3VywgZHJhd0gpO1xuICAgIHRoaXMubWFwUmVjdCA9IHtcbiAgICAgIHg6IGNlbnRlclggLSBkcmF3VyAqIDAuNSxcbiAgICAgIHk6IGNlbnRlclkgLSBkcmF3SCAqIDAuNSxcbiAgICAgIHc6IGRyYXdXLFxuICAgICAgaDogZHJhd0gsXG4gICAgfTtcblxuICAgIC8vIFBvc2l0aW9uIGFsbCBjaXR5IG5vZGVzXG4gICAgZm9yIChjb25zdCBudiBvZiB0aGlzLm5vZGVWaXN1YWxzLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLnRvV29ybGQobnYuY2l0eS5ueCwgbnYuY2l0eS5ueSk7XG4gICAgICBudi5jb250YWluZXIuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KTtcbiAgICB9XG5cbiAgICAvLyBQb3NpdGlvbiBjb3JyaWRvciBoaXQgem9uZXMgJiBiYWRnZXNcbiAgICBmb3IgKGNvbnN0IGNoIG9mIHRoaXMuY29ycmlkb3JIaXRzLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCBmcm9tQ2l0eSA9IHRoaXMuZ2FtZVN0YXRlLmdldENpdHlCeUlkKGNoLmNvcnJpZG9yLmZyb20pO1xuICAgICAgY29uc3QgdG9DaXR5ID0gdGhpcy5nYW1lU3RhdGUuZ2V0Q2l0eUJ5SWQoY2guY29ycmlkb3IudG8pO1xuICAgICAgaWYgKCFmcm9tQ2l0eSB8fCAhdG9DaXR5KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnRvV29ybGQoZnJvbUNpdHkubngsIGZyb21DaXR5Lm55KTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLnRvV29ybGQodG9DaXR5Lm54LCB0b0NpdHkubnkpO1xuICAgICAgY29uc3QgbXggPSAoYS54ICsgYi54KSAqIDAuNTtcbiAgICAgIGNvbnN0IG15ID0gKGEueSArIGIueSkgKiAwLjU7XG4gICAgICBjaC5oaXRab25lLnNldFBvc2l0aW9uKG14LCBteSk7XG4gICAgICBjaC5iYWRnZUNvbnRhaW5lci5zZXRQb3NpdGlvbihteCwgbXkpO1xuICAgIH1cblxuICAgIHRoaXMuZHJhd1N0YXRpY1JhaWxzKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdTdGF0aWNSYWlscygpOiB2b2lkIHtcbiAgICB0aGlzLnJhaWxHcmFwaGljcy5jbGVhcigpO1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQoUk9VVEVfREVGSU5JVElPTlNbdGhpcy5nYW1lU3RhdGUuYWN0aXZlUm91dGVPcHRpb25dLmNvcnJpZG9ycyk7XG5cbiAgICBmb3IgKGNvbnN0IGNvcnIgb2YgdGhpcy5nYW1lU3RhdGUuY29ycmlkb3JzKSB7XG4gICAgICBjb25zdCBmcm9tQ2l0eSA9IHRoaXMuZ2FtZVN0YXRlLmdldENpdHlCeUlkKGNvcnIuZnJvbSk7XG4gICAgICBjb25zdCB0b0NpdHkgPSB0aGlzLmdhbWVTdGF0ZS5nZXRDaXR5QnlJZChjb3JyLnRvKTtcbiAgICAgIGlmICghZnJvbUNpdHkgfHwgIXRvQ2l0eSkgY29udGludWU7XG4gICAgICBjb25zdCBhID0gdGhpcy50b1dvcmxkKGZyb21DaXR5Lm54LCBmcm9tQ2l0eS5ueSk7XG4gICAgICBjb25zdCBiID0gdGhpcy50b1dvcmxkKHRvQ2l0eS5ueCwgdG9DaXR5Lm55KTtcblxuICAgICAgY29uc3QgaXNBY3RpdmUgPSBhY3RpdmVJZHMuaGFzKGNvcnIuaWQpO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHRoaXMuZ2FtZVN0YXRlLnNlbGVjdGVkQ29ycmlkb3JJZCA9PT0gY29yci5pZDtcblxuICAgICAgLy8gT3V0ZXIgc2hhZG93IHNsZWVwZXIgbGluZVxuICAgICAgdGhpcy5yYWlsR3JhcGhpY3MubGluZVN0eWxlKGlzQWN0aXZlID8gNyA6IDUsIDB4MTQxMTE1LCAwLjg1KTtcbiAgICAgIHRoaXMucmFpbEdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5yYWlsR3JhcGhpY3MubW92ZVRvKGEueCwgYS55KTtcbiAgICAgIHRoaXMucmFpbEdyYXBoaWNzLmxpbmVUbyhiLngsIGIueSk7XG4gICAgICB0aGlzLnJhaWxHcmFwaGljcy5zdHJva2VQYXRoKCk7XG5cbiAgICAgIC8vIE1haW4gcmFpbCBjb2xvclxuICAgICAgY29uc3QgcmFpbENvbG9yID0gY29yci5ibG9ja2VkXG4gICAgICAgID8gMHhjOTRhMzhcbiAgICAgICAgOiBpc1NlbGVjdGVkXG4gICAgICAgID8gMHhmZmYwYzJcbiAgICAgICAgOiBpc0FjdGl2ZVxuICAgICAgICA/IDB4ZjVjZTc4XG4gICAgICAgIDogMHg5ZTcyMzM7XG4gICAgICBjb25zdCByYWlsV2lkdGggPSBjb3JyLmJsb2NrZWQgPyAzLjUgOiBpc0FjdGl2ZSA/IDMuMiA6IDIuMDtcbiAgICAgIGNvbnN0IHJhaWxBbHBoYSA9IGNvcnIuYmxvY2tlZCA/IDAuOTUgOiBpc0FjdGl2ZSA/IDAuOTUgOiAwLjY1O1xuXG4gICAgICB0aGlzLnJhaWxHcmFwaGljcy5saW5lU3R5bGUocmFpbFdpZHRoLCByYWlsQ29sb3IsIHJhaWxBbHBoYSk7XG4gICAgICB0aGlzLnJhaWxHcmFwaGljcy5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMucmFpbEdyYXBoaWNzLm1vdmVUbyhhLngsIGEueSk7XG4gICAgICB0aGlzLnJhaWxHcmFwaGljcy5saW5lVG8oYi54LCBiLnkpO1xuICAgICAgdGhpcy5yYWlsR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBVcGRhdGUgYmxvY2thZGUgYmFkZ2UgdmlzaWJpbGl0eVxuICAgICAgY29uc3QgaGl0T2JqID0gdGhpcy5jb3JyaWRvckhpdHMuZ2V0KGNvcnIuaWQpO1xuICAgICAgaWYgKGhpdE9iaikge1xuICAgICAgICBoaXRPYmouYmFkZ2VDb250YWluZXIuc2V0VmlzaWJsZShjb3JyLmJsb2NrZWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlclRyYWluQXJyaXZhbFB1bHNlKCk6IHZvaWQge1xuICAgIGNvbnN0IGhhcmxlbSA9IHRoaXMubm9kZVZpc3VhbHMuZ2V0KCdoYXJsZW0nKTtcbiAgICBpZiAoIWhhcmxlbSkgcmV0dXJuO1xuICAgIGNvbnN0IHBvcyA9IHRoaXMudG9Xb3JsZChoYXJsZW0uY2l0eS5ueCwgaGFybGVtLmNpdHkubnkpO1xuICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5jaXJjbGUocG9zLngsIHBvcy55LCAxOCwgMHhmNWNlNzgsIDApLnNldFN0cm9rZVN0eWxlKDMsIDB4ZjVjZTc4LCAwLjk1KS5zZXREZXB0aCgxMCk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHJpbmcsXG4gICAgICByYWRpdXM6IDY0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogODUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gcmluZy5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduQ2FsbG91dChjaXR5SWQ6IHN0cmluZywgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgY2l0eSA9IHRoaXMuZ2FtZVN0YXRlLmdldENpdHlCeUlkKGNpdHlJZCk7XG4gICAgaWYgKCFjaXR5KSByZXR1cm47XG4gICAgY29uc3QgcG9zID0gdGhpcy50b1dvcmxkKGNpdHkubngsIGNpdHkubnkpO1xuICAgIGNvbnN0IGNhbGxvdXQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQocG9zLngsIHBvcy55IC0gMzQsIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiQ2hha3JhIFBldGNoXCIsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIHN0cm9rZTogJyMxNDExMTUnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGNhbGxvdXQsXG4gICAgICB5OiBwb3MueSAtIDc0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTU1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IGNhbGxvdXQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcbiAgICB0aGlzLnN0ZWFtVGltZXIgKz0gZHQ7XG5cbiAgICAvLyBBbmltYXRlZCBub3J0aGJvdW5kIHB1bHNlIGRvdHMgb24gYWN0aXZlIHJvdXRlICYgYW1iaWVudCBkdXN0IG1vdGVzXG4gICAgdGhpcy5wdWxzZUdyYXBoaWNzLmNsZWFyKCk7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gUk9VVEVfREVGSU5JVElPTlNbdGhpcy5nYW1lU3RhdGUuYWN0aXZlUm91dGVPcHRpb25dLmNvcnJpZG9ycztcblxuICAgIGZvciAoY29uc3QgaWQgb2YgYWN0aXZlSWRzKSB7XG4gICAgICBjb25zdCBjb3JyID0gdGhpcy5nYW1lU3RhdGUuZ2V0Q29ycmlkb3JCeUlkKGlkKTtcbiAgICAgIGlmICghY29ycikgY29udGludWU7XG4gICAgICBjb25zdCBmcm9tQ2l0eSA9IHRoaXMuZ2FtZVN0YXRlLmdldENpdHlCeUlkKGNvcnIuZnJvbSk7XG4gICAgICBjb25zdCB0b0NpdHkgPSB0aGlzLmdhbWVTdGF0ZS5nZXRDaXR5QnlJZChjb3JyLnRvKTtcbiAgICAgIGlmICghZnJvbUNpdHkgfHwgIXRvQ2l0eSkgY29udGludWU7XG4gICAgICBjb25zdCBhID0gdGhpcy50b1dvcmxkKGZyb21DaXR5Lm54LCBmcm9tQ2l0eS5ueSk7XG4gICAgICBjb25zdCBiID0gdGhpcy50b1dvcmxkKHRvQ2l0eS5ueCwgdG9DaXR5Lm55KTtcblxuICAgICAgY29uc3QgZG90Q29sb3IgPSBjb3JyLmJsb2NrZWQgPyAweGZmN2I2YiA6IDB4ZmZmMmNlO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgICAgY29uc3QgcHJvZyA9ICh0aGlzLmFuaW1UaW1lICogMC40NSArIGkgLyAzKSAlIDE7XG4gICAgICAgIGNvbnN0IHB4ID0gUGhhc2VyLk1hdGguTGluZWFyKGEueCwgYi54LCBwcm9nKTtcbiAgICAgICAgY29uc3QgcHkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYS55LCBiLnksIHByb2cpO1xuICAgICAgICB0aGlzLnB1bHNlR3JhcGhpY3MuZmlsbFN0eWxlKGRvdENvbG9yLCAwLjg1KTtcbiAgICAgICAgdGhpcy5wdWxzZUdyYXBoaWNzLmZpbGxDaXJjbGUocHgsIHB5LCBjb3JyLmJsb2NrZWQgPyAyLjUgOiAzLjApO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEdlbnRsZSBnb2xkZW4gZHVzdCBtb3Rlc1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5kdXN0TW90ZXMpIHtcbiAgICAgIG0ueCA9IChtLnggKyBtLnZ4ICogZHQgKyAxKSAlIDE7XG4gICAgICBtLnkgPSAobS55ICsgbS52eSAqIGR0ICsgMSkgJSAxO1xuICAgICAgdGhpcy5wdWxzZUdyYXBoaWNzLmZpbGxTdHlsZSgweGY1Y2U3OCwgbS5hbHBoYSAqICgwLjY1ICsgMC4zNSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAyICsgbS54ICogMTApKSk7XG4gICAgICB0aGlzLnB1bHNlR3JhcGhpY3MuZmlsbENpcmNsZShtLnggKiB3LCBtLnkgKiBoLCBtLnIpO1xuICAgIH1cblxuICAgIC8vIFB1bHNlIGJsb2NrYWRlIHdhcm5pbmcgYmFkZ2VzXG4gICAgY29uc3QgcHVsc2VTY2FsZSA9IDEgKyAwLjEyICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDUuMik7XG4gICAgZm9yIChjb25zdCBjaCBvZiB0aGlzLmNvcnJpZG9ySGl0cy52YWx1ZXMoKSkge1xuICAgICAgaWYgKGNoLmJhZGdlQ29udGFpbmVyLnZpc2libGUpIHtcbiAgICAgICAgY2guYmFkZ2VDb250YWluZXIuc2V0U2NhbGUocHVsc2VTY2FsZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU2VsZWN0ZWQgY2l0eSByZXRpY2xlXG4gICAgdGhpcy5yZXRpY2xlR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBpZiAodGhpcy5nYW1lU3RhdGUuc2VsZWN0ZWRDaXR5SWQpIHtcbiAgICAgIGNvbnN0IG52ID0gdGhpcy5ub2RlVmlzdWFscy5nZXQodGhpcy5nYW1lU3RhdGUuc2VsZWN0ZWRDaXR5SWQpO1xuICAgICAgaWYgKG52KSB7XG4gICAgICAgIGNvbnN0IHIgPSBudi5jaXR5LmtpbmQgPT09ICdoYXJsZW0nID8gNDAgOiAyMTtcbiAgICAgICAgY29uc3Qgcm90ID0gdGhpcy5hbmltVGltZSAqIDAuODtcbiAgICAgICAgdGhpcy5yZXRpY2xlR3JhcGhpY3MubGluZVN0eWxlKDIsIDB4ZjVjZTc4LCAwLjkpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgICAgIGNvbnN0IGFuZyA9IHJvdCArIChpICogTWF0aC5QSSkgLyAyO1xuICAgICAgICAgIGNvbnN0IHgxID0gbnYuY29udGFpbmVyLnggKyBNYXRoLmNvcyhhbmcgLSAwLjMyKSAqIHI7XG4gICAgICAgICAgY29uc3QgeTEgPSBudi5jb250YWluZXIueSArIE1hdGguc2luKGFuZyAtIDAuMzIpICogcjtcbiAgICAgICAgICBjb25zdCB4MiA9IG52LmNvbnRhaW5lci54ICsgTWF0aC5jb3MoYW5nICsgMC4zMikgKiByO1xuICAgICAgICAgIGNvbnN0IHkyID0gbnYuY29udGFpbmVyLnkgKyBNYXRoLnNpbihhbmcgKyAwLjMyKSAqIHI7XG4gICAgICAgICAgdGhpcy5yZXRpY2xlR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICAgICAgdGhpcy5yZXRpY2xlR3JhcGhpY3MubW92ZVRvKHgxLCB5MSk7XG4gICAgICAgICAgdGhpcy5yZXRpY2xlR3JhcGhpY3MubGluZVRvKHgyLCB5Mik7XG4gICAgICAgICAgdGhpcy5yZXRpY2xlR3JhcGhpY3Muc3Ryb2tlUGF0aCgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTW92ZSBsb2NvbW90aXZlcyBhbG9uZyBjb3JyaWRvcnNcbiAgICBjb25zdCBzcGF3blN0ZWFtID0gdGhpcy5zdGVhbVRpbWVyID49IDAuMjQ7XG4gICAgaWYgKHNwYXduU3RlYW0pIHRoaXMuc3RlYW1UaW1lciA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IHRyYWluIG9mIHRoaXMudHJhaW5zKSB7XG4gICAgICBjb25zdCBjb3JySWQgPSB0cmFpbi5jb3JyaWRvcklkc1t0cmFpbi5zZWdJbmRleF07XG4gICAgICBjb25zdCBjb3JyID0gdGhpcy5nYW1lU3RhdGUuZ2V0Q29ycmlkb3JCeUlkKGNvcnJJZCk7XG4gICAgICBpZiAoIWNvcnIpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZnJvbUNpdHkgPSB0aGlzLmdhbWVTdGF0ZS5nZXRDaXR5QnlJZChjb3JyLmZyb20pO1xuICAgICAgY29uc3QgdG9DaXR5ID0gdGhpcy5nYW1lU3RhdGUuZ2V0Q2l0eUJ5SWQoY29yci50byk7XG4gICAgICBpZiAoIWZyb21DaXR5IHx8ICF0b0NpdHkpIGNvbnRpbnVlO1xuXG4gICAgICAvLyBTbG93IHRyYWlucyBkb3duIHNsaWdodGx5IG9uIGJsb2NrZWQgbGluZXNcbiAgICAgIGNvbnN0IG11bHQgPSBjb3JyLmJsb2NrZWQgPyAwLjI1IDogMS4wO1xuICAgICAgdHJhaW4udCArPSB0cmFpbi5zcGVlZCAqIG11bHQgKiBkdDtcbiAgICAgIGlmICh0cmFpbi50ID49IDEpIHtcbiAgICAgICAgdHJhaW4udCAtPSAxO1xuICAgICAgICB0cmFpbi5zZWdJbmRleCA9ICh0cmFpbi5zZWdJbmRleCArIDEpICUgdHJhaW4uY29ycmlkb3JJZHMubGVuZ3RoO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBjdXJDb3JyID0gdGhpcy5nYW1lU3RhdGUuZ2V0Q29ycmlkb3JCeUlkKHRyYWluLmNvcnJpZG9ySWRzW3RyYWluLnNlZ0luZGV4XSkgPz8gY29ycjtcbiAgICAgIGNvbnN0IGNBID0gdGhpcy5nYW1lU3RhdGUuZ2V0Q2l0eUJ5SWQoY3VyQ29yci5mcm9tKSE7XG4gICAgICBjb25zdCBjQiA9IHRoaXMuZ2FtZVN0YXRlLmdldENpdHlCeUlkKGN1ckNvcnIudG8pITtcbiAgICAgIGNvbnN0IHBBID0gdGhpcy50b1dvcmxkKGNBLm54LCBjQS5ueSk7XG4gICAgICBjb25zdCBwQiA9IHRoaXMudG9Xb3JsZChjQi5ueCwgY0IubnkpO1xuXG4gICAgICBjb25zdCB0eCA9IFBoYXNlci5NYXRoLkxpbmVhcihwQS54LCBwQi54LCB0cmFpbi50KTtcbiAgICAgIGNvbnN0IHR5ID0gUGhhc2VyLk1hdGguTGluZWFyKHBBLnksIHBCLnksIHRyYWluLnQpO1xuICAgICAgY29uc3QgYW5nbGUgPSBQaGFzZXIuTWF0aC5BbmdsZS5CZXR3ZWVuKHBBLngsIHBBLnksIHBCLngsIHBCLnkpO1xuXG4gICAgICB0cmFpbi5zcHJpdGUuc2V0UG9zaXRpb24odHgsIHR5KTtcbiAgICAgIHRyYWluLnNwcml0ZS5zZXRSb3RhdGlvbihhbmdsZSk7XG5cbiAgICAgIGlmIChzcGF3blN0ZWFtKSB7XG4gICAgICAgIGNvbnN0IHB1ZmYgPSB0aGlzLmFkZC5jaXJjbGUodHgsIHR5LCAzLCAweGY0ZWJkOSwgMC40Mikuc2V0RGVwdGgoOCk7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogcHVmZixcbiAgICAgICAgICBzY2FsZTogMi4yLFxuICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgIHk6IHR5IC0gMTAsXG4gICAgICAgICAgZHVyYXRpb246IDYwMCxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBwdWZmLmRlc3Ryb3koKSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgZm9ybWF0V2Vla0RhdGUsIFJPVVRFX0RFRklOSVRJT05TIH0gZnJvbSAnLi4vZGF0YSc7XG5pbXBvcnQgdHlwZSB7IEhhcmxlbUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBIYXJsZW1HYW1lU3RhdGUgfSBmcm9tICcuLi9nYW1lU3RhdGUnO1xuaW1wb3J0IHR5cGUgeyBBcnRpc3QsIENpdHlOb2RlLCBSYWlsQ29ycmlkb3IgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzdGF0ZTogSGFybGVtR2FtZVN0YXRlO1xuICBwcml2YXRlIGF1ZGlvOiBIYXJsZW1BdWRpbztcblxuICBwcml2YXRlIHVpTGF5ZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRpdGxlTW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGd1aWRlTW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGVuZE1vZGFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0b2FzdEJhbm5lcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGVza1BhbmVsOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGFjdGl2ZVRhYjogJ2Rlc2snIHwgJ3Rlcm1pbmFsJyB8ICdjb2xsYWInID0gJ2Rlc2snO1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKHN0YXRlOiBIYXJsZW1HYW1lU3RhdGUsIGF1ZGlvOiBIYXJsZW1BdWRpbykge1xuICAgIHRoaXMuc3RhdGUgPSBzdGF0ZTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG5cbiAgICB0aGlzLnVpTGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndWktbGF5ZXInKSE7XG4gICAgdGhpcy50aXRsZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW1vZGFsJykhO1xuICAgIHRoaXMuZ3VpZGVNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdndWlkZS1tb2RhbCcpITtcbiAgICB0aGlzLmVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcbiAgICB0aGlzLnRvYXN0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LWJhbm5lcicpITtcbiAgICB0aGlzLmRlc2tQYW5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZXNrLXBhbmVsJykhO1xuXG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgfVxuXG4gIHNlbGVjdFRhYih0YWI6ICdkZXNrJyB8ICd0ZXJtaW5hbCcgfCAnY29sbGFiJyk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlVGFiID0gdGFiO1xuICAgIHRoaXMuZGVza1BhbmVsLmNsYXNzTGlzdC5yZW1vdmUoJ2NvbGxhcHNlZCcpO1xuXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy50YWItYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBjb25zdCBpc01hdGNoID0gYnRuLmRhdGFzZXQudGFiID09PSB0YWI7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgaXNNYXRjaCk7XG4gICAgICBidG4uc2V0QXR0cmlidXRlKCdhcmlhLXNlbGVjdGVkJywgU3RyaW5nKGlzTWF0Y2gpKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YWItZGVzaycpIS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCB0YWIgIT09ICdkZXNrJyk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhYi10ZXJtaW5hbCcpIS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCB0YWIgIT09ICd0ZXJtaW5hbCcpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YWItY29sbGFiJykhLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHRhYiAhPT0gJ2NvbGxhYicpO1xuICB9XG5cbiAgb3Blbkd1aWRlKCk6IHZvaWQge1xuICAgIHRoaXMuZ3VpZGVNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIGNsb3NlR3VpZGUoKTogdm9pZCB7XG4gICAgdGhpcy5ndWlkZU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIC8vIFRpdGxlIHNjcmVlbiBzdGFydCBcdTIwMTQganVtcCBzdHJhaWdodCBpbnRvIGxpdmUgZ2FtZXBsYXkgd2l0aG91dCBhIGJsb2NraW5nIG1vZGFsXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QnJhc3NDaG9yZChmYWxzZSk7XG4gICAgICB0aGlzLnN0YXRlLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgLy8gSW5zcGVjdG9yIGNsb3NlIGJ1dHRvblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLWNsb3NlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMuc3RhdGUuc2VsZWN0Q2l0eShudWxsKTtcbiAgICAgIHRoaXMuc3RhdGUuc2VsZWN0Q29ycmlkb3IobnVsbCk7XG4gICAgfSk7XG5cbiAgICAvLyBGaXJzdC10dXJuIG5vbi1ibG9ja2luZyB0aXAgZGlzbWlzc1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXAtY2xvc2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZpcnN0LXR1cm4tdGlwJyk/LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgLy8gR3VpZGUgbW9kYWxcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWd1aWRlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMub3Blbkd1aWRlKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1ndWlkZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLmNsb3NlR3VpZGUoKTtcbiAgICB9KTtcblxuICAgIC8vIFJldHJ5IGJ1dHRvblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmV0cnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCcmFzc0Nob3JkKGZhbHNlKTtcbiAgICAgIHRoaXMuc3RhdGUuc3RhcnRHYW1lKCk7XG4gICAgfSk7XG5cbiAgICAvLyBNdXRlIGJ1dHRvblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy51cGRhdGVNdXRlQnV0dG9uKCk7XG4gICAgfSk7XG5cbiAgICAvLyBNb2JpbGUgZHJhd2VyIHRvZ2dsZVxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2JpbGUtZGVzay10b2dnbGUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgdGhpcy5kZXNrUGFuZWwuY2xhc3NMaXN0LnRvZ2dsZSgnY29sbGFwc2VkJyk7XG4gICAgfSk7XG5cbiAgICAvLyBUYWJzXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy50YWItYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgICAgY29uc3QgdGFiID0gYnRuLmRhdGFzZXQudGFiIGFzICdkZXNrJyB8ICd0ZXJtaW5hbCcgfCAnY29sbGFiJztcbiAgICAgICAgdGhpcy5zZWxlY3RUYWIodGFiKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gU2NoZWR1bGUgc3RlcHBlcnNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXNzYXktbWludXMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5hZGp1c3RTY2hlZHVsZSgnZXNzYXlzJywgLTEpKSB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlc3NheS1wbHVzJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc3RhdGUuYWRqdXN0U2NoZWR1bGUoJ2Vzc2F5cycsIDEpKSB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdqYXp6LW1pbnVzJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc3RhdGUuYWRqdXN0U2NoZWR1bGUoJ2phenonLCAtMSkpIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2phenotcGx1cycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLmFkanVzdFNjaGVkdWxlKCdqYXp6JywgMSkpIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgfSk7XG5cbiAgICAvLyBRdWljayByZXJvdXRlIGJ1dHRvblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcXVpY2stcm91dGUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlSYWlsU3dpdGNoKCk7XG4gICAgICB0aGlzLnN0YXRlLnRvZ2dsZVNoaXBtZW50Um91dGUoKTtcbiAgICB9KTtcblxuICAgIC8vIFB1Ymxpc2ggd2Vla1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcHVibGlzaCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVByZXNzQ2xhY2soKTtcbiAgICAgIHRoaXMuc3RhdGUucHVibGlzaFdlZWsoKTtcbiAgICB9KTtcblxuICAgIC8vIEhvc3QgQ29sbGFib3JhdGlvblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taG9zdC1jb2xsYWInKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCByZWMgPSB0aGlzLnN0YXRlLmhvc3RDb2xsYWJvcmF0aW9uKCk7XG4gICAgICBpZiAocmVjKSB0aGlzLmF1ZGlvLnBsYXlCcmFzc0Nob3JkKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIC8vIFN0YXRlIGxpc3RlbmVyc1xuICAgIHRoaXMuc3RhdGUub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHRoaXMucmVuZGVyQWxsKCkpO1xuICAgIHRoaXMuc3RhdGUub24oJ3RvYXN0JywgKG1zZykgPT4gdGhpcy5zaG93VG9hc3QobXNnKSk7XG4gICAgdGhpcy5zdGF0ZS5vbigndHJhaW5BcnJpdmVkJywgKCkgPT4gdGhpcy5hdWRpby5wbGF5VHJhaW5XaGlzdGxlKCkpO1xuICAgIHRoaXMuc3RhdGUub24oJ3NjcmVlbkNoYW5nZWQnLCAoc2NyZWVuKSA9PiB7XG4gICAgICBpZiAoc2NyZWVuID09PSAndmljdG9yeScpIHRoaXMuYXVkaW8ucGxheUJyYXNzQ2hvcmQodHJ1ZSk7XG4gICAgICBpZiAoc2NyZWVuID09PSAnZ2FtZW92ZXInKSB0aGlzLmF1ZGlvLnBsYXlHYW1lT3ZlcigpO1xuICAgICAgdGhpcy5yZW5kZXJBbGwoKTtcbiAgICB9KTtcbiAgICB0aGlzLnN0YXRlLm9uKCdjaXR5U2VsZWN0ZWQnLCAoY2l0eSkgPT4gdGhpcy5yZW5kZXJDaXR5SW5zcGVjdG9yKGNpdHkpKTtcbiAgICB0aGlzLnN0YXRlLm9uKCdjb3JyaWRvclNlbGVjdGVkJywgKGNvcnIpID0+IHRoaXMucmVuZGVyQ29ycmlkb3JJbnNwZWN0b3IoY29ycikpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0QmFubmVyLnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRoaXMudG9hc3RCYW5uZXIuY2xhc3NMaXN0LmFkZCgnc2hvdycpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZXIgIT09IG51bGwpIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVyKTtcbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Nob3cnKTtcbiAgICB9LCAzMjAwKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTXV0ZUJ1dHRvbigpOiB2b2lkIHtcbiAgICBjb25zdCBidG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSE7XG4gICAgYnRuLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnXHUyNjZBIE9mZicgOiAnXHUyNjZBIE9uJztcbiAgfVxuXG4gIHByaXZhdGUgcG9ydHJhaXRCZ1BvcyhpbmRleDogbnVtYmVyKTogc3RyaW5nIHtcbiAgICBjb25zdCBjb2wgPSBpbmRleCAlIDQ7XG4gICAgY29uc3Qgcm93ID0gTWF0aC5mbG9vcihpbmRleCAvIDQpO1xuICAgIGNvbnN0IHhQY3QgPSAoY29sIC8gMykgKiAxMDA7XG4gICAgY29uc3QgeVBjdCA9IHJvdyAqIDEwMDtcbiAgICByZXR1cm4gYCR7eFBjdH0lICR7eVBjdH0lYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQWxsKCk6IHZvaWQge1xuICAgIHRoaXMudXBkYXRlTXV0ZUJ1dHRvbigpO1xuXG4gICAgY29uc3Qgc2NyZWVuID0gdGhpcy5zdGF0ZS5zY3JlZW47XG4gICAgdGhpcy50aXRsZU1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy51aUxheWVyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNjcmVlbiA9PT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzY3JlZW4gIT09ICd2aWN0b3J5JyAmJiBzY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuXG4gICAgLy8gQmVzdCByZWNvcmQgb24gdGl0bGUgc2NyZWVuXG4gICAgY29uc3QgcmVjID0gdGhpcy5zdGF0ZS5yZWNvcmRzO1xuICAgIGNvbnN0IHJlY0xpbmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmVzdC1yZWNvcmQtbGluZScpITtcbiAgICBpZiAocmVjLnZpY3RvcmllcyA+IDAgJiYgcmVjLmZhc3Rlc3RXaW5XZWVrcyAhPT0gbnVsbCkge1xuICAgICAgcmVjTGluZS50ZXh0Q29udGVudCA9IGBWaWN0b3JpZXM6ICR7cmVjLnZpY3Rvcmllc30gXHUwMEI3IEZhc3Rlc3QgUmVuYWlzc2FuY2U6ICR7cmVjLmZhc3Rlc3RXaW5XZWVrc30gV2Vla3NgO1xuICAgIH0gZWxzZSBpZiAocmVjLmJlc3RJbXBhY3QgPiAwKSB7XG4gICAgICByZWNMaW5lLnRleHRDb250ZW50ID0gYEhpZ2hlc3QgQ3VsdHVyYWwgSW1wYWN0IFJlYWNoZWQ6ICR7cmVjLmJlc3RJbXBhY3R9JWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJlY0xpbmUudGV4dENvbnRlbnQgPSAnJztcbiAgICB9XG5cbiAgICAvLyBUb3AgSFVEXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC13ZWVrJykhLnRleHRDb250ZW50ID0gZm9ybWF0V2Vla0RhdGUodGhpcy5zdGF0ZS53ZWVrKTtcbiAgICBjb25zdCBpbnRlcmVzdCA9IE1hdGgucm91bmQodGhpcy5zdGF0ZS5wdWJsaWNJbnRlcmVzdCk7XG4gICAgY29uc3QgaW1wYWN0ID0gTWF0aC5yb3VuZCh0aGlzLnN0YXRlLmN1bHR1cmFsSW1wYWN0KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWludGVyZXN0LXZhbCcpIS50ZXh0Q29udGVudCA9IGAke2ludGVyZXN0fSVgO1xuICAgIGNvbnN0IGludGVyZXN0QmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1pbnRlcmVzdC1iYXInKSE7XG4gICAgaW50ZXJlc3RCYXIuc3R5bGUud2lkdGggPSBgJHtpbnRlcmVzdH0lYDtcbiAgICBpbnRlcmVzdEJhci5jbGFzc0xpc3QudG9nZ2xlKCdsb3cnLCBpbnRlcmVzdCA8PSAzMCk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWltcGFjdC12YWwnKSEudGV4dENvbnRlbnQgPSBgJHtpbXBhY3R9JWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1pbXBhY3QtYmFyJykhLnN0eWxlLndpZHRoID0gYCR7aW1wYWN0fSVgO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtaW5mbHVlbmNlJykhLnRleHRDb250ZW50ID0gYCQke01hdGgucm91bmQodGhpcy5zdGF0ZS5pbmZsdWVuY2UpfWA7XG5cbiAgICAvLyBCYWRnZXNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGVybWluYWwtYmFkZ2UnKSEudGV4dENvbnRlbnQgPSBTdHJpbmcodGhpcy5zdGF0ZS50ZXJtaW5hbEFycml2YWxzLmxlbmd0aCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jvc3Rlci1iYWRnZScpIS50ZXh0Q29udGVudCA9IFN0cmluZyh0aGlzLnN0YXRlLnJvc3Rlci5sZW5ndGgpO1xuXG4gICAgdGhpcy5yZW5kZXJEZXNrVGFiKCk7XG4gICAgdGhpcy5yZW5kZXJUZXJtaW5hbFRhYigpO1xuICAgIHRoaXMucmVuZGVyQ29sbGFiVGFiKCk7XG5cbiAgICAvLyBSZWZyZXNoIGluc3BlY3RvciBpZiBzb21ldGhpbmcgaXMgc2VsZWN0ZWRcbiAgICBpZiAodGhpcy5zdGF0ZS5zZWxlY3RlZENvcnJpZG9ySWQpIHtcbiAgICAgIHRoaXMucmVuZGVyQ29ycmlkb3JJbnNwZWN0b3IodGhpcy5zdGF0ZS5nZXRDb3JyaWRvckJ5SWQodGhpcy5zdGF0ZS5zZWxlY3RlZENvcnJpZG9ySWQpID8/IG51bGwpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5zZWxlY3RlZENpdHlJZCkge1xuICAgICAgdGhpcy5yZW5kZXJDaXR5SW5zcGVjdG9yKHRoaXMuc3RhdGUuZ2V0Q2l0eUJ5SWQodGhpcy5zdGF0ZS5zZWxlY3RlZENpdHlJZCkgPz8gbnVsbCk7XG4gICAgfVxuXG4gICAgaWYgKHNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8IHNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5yZW5kZXJFbmRTY3JlZW4oc2NyZWVuID09PSAndmljdG9yeScpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGVza1RhYigpOiB2b2lkIHtcbiAgICBjb25zdCBwcm9qID0gdGhpcy5zdGF0ZS5jb21wdXRlV2Vla2x5UHJvamVjdGlvbigpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpc3N1ZS1oZWFkbGluZScpIS50ZXh0Q29udGVudCA9IGBFZGl0aW9uICMke3RoaXMuc3RhdGUud2Vla30gXHUwMEI3IFdlZWtseSBTY2hlZHVsZWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Vzc2F5LXZhbCcpIS50ZXh0Q29udGVudCA9IFN0cmluZyh0aGlzLnN0YXRlLmVzc2F5cyk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2phenotdmFsJykhLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMuc3RhdGUuamF6eik7XG5cbiAgICBjb25zdCB1c2VkID0gdGhpcy5zdGF0ZS5lc3NheXMgKyB0aGlzLnN0YXRlLmpheno7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Nsb3RzLXVzZWQnKSEudGV4dENvbnRlbnQgPSBgJHt1c2VkfSAvICR7dGhpcy5zdGF0ZS5tYXhTbG90c31gO1xuXG4gICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlc3NheS1taW51cycpIGFzIEhUTUxCdXR0b25FbGVtZW50KS5kaXNhYmxlZCA9IHRoaXMuc3RhdGUuZXNzYXlzIDw9IDA7XG4gICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlc3NheS1wbHVzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQpLmRpc2FibGVkID0gdXNlZCA+PSB0aGlzLnN0YXRlLm1heFNsb3RzO1xuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnamF6ei1taW51cycpIGFzIEhUTUxCdXR0b25FbGVtZW50KS5kaXNhYmxlZCA9IHRoaXMuc3RhdGUuamF6eiA8PSAwO1xuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnamF6ei1wbHVzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQpLmRpc2FibGVkID0gdXNlZCA+PSB0aGlzLnN0YXRlLm1heFNsb3RzO1xuXG4gICAgY29uc3QgYmFsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFsYW5jZS1sYWJlbCcpITtcbiAgICBiYWxFbC50ZXh0Q29udGVudCA9IHByb2ouYmFsYW5jZUxhYmVsO1xuICAgIGJhbEVsLmNsYXNzTmFtZSA9IGBiYWxhbmNlLXN0YXR1cyAke3Byb2ouYmFsYW5jZUNsYXNzfWA7XG5cbiAgICBjb25zdCBzaWduID0gKG46IG51bWJlcikgPT4gKG4gPj0gMCA/IGArJHtufWAgOiBgJHtufWApO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwcm9qLWludGVyZXN0JykhLnRleHRDb250ZW50ID0gYCR7c2lnbihwcm9qLmludGVyZXN0RGVsdGEpfSVgO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwcm9qLWltcGFjdCcpIS50ZXh0Q29udGVudCA9IGArJHtwcm9qLmltcGFjdERlbHRhfSVgO1xuXG4gICAgY29uc3Qgc2hpcEJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaGlwbWVudC1ib3gnKSE7XG4gICAgY29uc3Qgc2hpcFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NoaXBtZW50LXRpdGxlJykhO1xuICAgIGNvbnN0IHNoaXBEZXRhaWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2hpcG1lbnQtZGV0YWlsJykhO1xuICAgIGNvbnN0IHJvdXRlTGFiZWwgPSB0aGlzLnN0YXRlLmFjdGl2ZVJvdXRlT3B0aW9uID09PSAnZWFzdGVybicgPyAnU2VhYm9hcmQnIDogJ01pZHdlc3QnO1xuXG4gICAgc2hpcEJveC5jbGFzc0xpc3QudG9nZ2xlKCdibG9ja2VkJywgIXByb2oucm91dGVDbGVhcik7XG4gICAgaWYgKHByb2oucm91dGVDbGVhcikge1xuICAgICAgc2hpcFRpdGxlLnRleHRDb250ZW50ID0gYCR7cm91dGVMYWJlbH0gUm91dGU6IENsZWFyYDtcbiAgICAgIHNoaXBEZXRhaWwudGV4dENvbnRlbnQgPSAnTWFudXNjcmlwdHMgYXJyaXZlIG9uIHRpbWUgKCs0JSBJbXBhY3QsICskOCBJbmZsdWVuY2UgYm9udXMpLic7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGJsb2NrZWROYW1lcyA9IHByb2ouYmxvY2tlZENvcnJpZG9yc09uUm91dGUubWFwKChjKSA9PiBjLm5hbWUpLmpvaW4oJywgJyk7XG4gICAgICBzaGlwVGl0bGUudGV4dENvbnRlbnQgPSBgJHtyb3V0ZUxhYmVsfSBSb3V0ZTogQkxPQ0tFRCFgO1xuICAgICAgc2hpcERldGFpbC50ZXh0Q29udGVudCA9IGBUcmFuc2l0IGRlbGF5IG9uICR7YmxvY2tlZE5hbWVzfS4gQ2xpY2sgXCJSZXJvdXRlXCIgb3IgY2xpY2sgdGhlIHJlZCByYWlsIGxpbmUgb24gdGhlIG1hcCB0byBjbGVhciAoJDE1KS5gO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVGVybWluYWxUYWIoKTogdm9pZCB7XG4gICAgY29uc3QgbGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZXJtaW5hbC1saXN0JykhO1xuICAgIGxpc3QuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS50ZXJtaW5hbEFycml2YWxzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgY29uc3QgZW1wdHkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGVtcHR5LmNsYXNzTmFtZSA9ICdwYXJjaG1lbnQtY2FyZCc7XG4gICAgICBlbXB0eS5pbm5lckhUTUwgPSAnPGg0PlBsYXRmb3JtIENsZWFyPC9oND48cD5BbGwgYXJyaXZpbmcgYXJ0aXN0cyBmcm9tIHRoaXMgd2Vla1xcJ3MgZXhwcmVzcyBoYXZlIGJlZW4gcmVjcnVpdGVkISBQdWJsaXNoIHRoZSBuZXh0IGVkaXRpb24gdG8gd2VsY29tZSB0aGUgbmV4dCB0cmFpbi48L3A+JztcbiAgICAgIGxpc3QuYXBwZW5kQ2hpbGQoZW1wdHkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgYXJ0aXN0IG9mIHRoaXMuc3RhdGUudGVybWluYWxBcnJpdmFscykge1xuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSAnYXJ0aXN0LWNhcmQnO1xuXG4gICAgICBjb25zdCBwb3J0cmFpdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgcG9ydHJhaXQuY2xhc3NOYW1lID0gJ3BvcnRyYWl0LWZyYW1lJztcbiAgICAgIHBvcnRyYWl0LnN0eWxlLmJhY2tncm91bmRQb3NpdGlvbiA9IHRoaXMucG9ydHJhaXRCZ1BvcyhhcnRpc3QucG9ydHJhaXRJbmRleCk7XG5cbiAgICAgIGNvbnN0IGluZm8gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGluZm8uY2xhc3NOYW1lID0gJ2FydGlzdC1pbmZvJztcbiAgICAgIGluZm8uaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiYXJ0aXN0LW5hbWVcIj4ke2FydGlzdC5uYW1lfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYXJ0aXN0LW1ldGFcIj4ke2FydGlzdC5kaXNjaXBsaW5lfSBcdTAwQjcgRnJvbSAke2FydGlzdC5vcmlnaW5OYW1lfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYXJ0aXN0LXRyYWl0XCI+PHN0cm9uZz4ke2FydGlzdC50cmFpdE5hbWV9Ojwvc3Ryb25nPiAke2FydGlzdC50cmFpdERlc2N9PC9kaXY+XG4gICAgICBgO1xuXG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ2J0bi1zZWNvbmRhcnknO1xuICAgICAgYnRuLnN0eWxlLmNvbG9yID0gJyMxNDExMTUnO1xuICAgICAgYnRuLnN0eWxlLmJhY2tncm91bmQgPSAnI0UwQjA0Ric7XG4gICAgICBidG4uc3R5bGUuYm9yZGVyQ29sb3IgPSAnIzhDNEExQyc7XG4gICAgICBidG4uc3R5bGUuZmxleFNocmluayA9ICcwJztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9IGAkJHthcnRpc3QuY29zdH1gO1xuICAgICAgYnRuLmRpc2FibGVkID0gdGhpcy5zdGF0ZS5pbmZsdWVuY2UgPCBhcnRpc3QuY29zdDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICBpZiAodGhpcy5zdGF0ZS5yZWNydWl0QXJ0aXN0KGFydGlzdC5pZCkpIHtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlCcmFzc0Nob3JkKGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG5cbiAgICAgIGNhcmQuYXBwZW5kKHBvcnRyYWl0LCBpbmZvLCBidG4pO1xuICAgICAgbGlzdC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNvbGxhYlRhYigpOiB2b2lkIHtcbiAgICBjb25zdCBzbG90QSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb2xsYWItc2xvdC1hJykhO1xuICAgIGNvbnN0IHNsb3RCID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbGxhYi1zbG90LWInKSE7XG4gICAgY29uc3QgYnRuSG9zdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taG9zdC1jb2xsYWInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIGNvbnN0IHNlbEEgPSB0aGlzLnN0YXRlLnJvc3Rlci5maW5kKChhKSA9PiBhLmlkID09PSB0aGlzLnN0YXRlLnNlbGVjdGVkQ29sbGFiSWRzWzBdKTtcbiAgICBjb25zdCBzZWxCID0gdGhpcy5zdGF0ZS5yb3N0ZXIuZmluZCgoYSkgPT4gYS5pZCA9PT0gdGhpcy5zdGF0ZS5zZWxlY3RlZENvbGxhYklkc1sxXSk7XG5cbiAgICBzbG90QS5pbm5lckhUTUwgPSBzZWxBXG4gICAgICA/IGA8c3Ryb25nIHN0eWxlPVwiY29sb3I6dmFyKC0tYnJhc3MtYnJpZ2h0KTsgZm9udC1mYW1pbHk6dmFyKC0tZm9udC1kaXNwbGF5KTtcIj4ke3NlbEEubmFtZX08L3N0cm9uZz48c21hbGwgc3R5bGU9XCJjb2xvcjp2YXIoLS1wYXJjaG1lbnQtbXV0ZWQpXCI+JHtzZWxBLmRpc2NpcGxpbmV9PC9zbWFsbD5gXG4gICAgICA6ICdTZWxlY3QgQXJ0aXN0IDEnO1xuICAgIHNsb3RCLmlubmVySFRNTCA9IHNlbEJcbiAgICAgID8gYDxzdHJvbmcgc3R5bGU9XCJjb2xvcjp2YXIoLS1icmFzcy1icmlnaHQpOyBmb250LWZhbWlseTp2YXIoLS1mb250LWRpc3BsYXkpO1wiPiR7c2VsQi5uYW1lfTwvc3Ryb25nPjxzbWFsbCBzdHlsZT1cImNvbG9yOnZhcigtLXBhcmNobWVudC1tdXRlZClcIj4ke3NlbEIuZGlzY2lwbGluZX08L3NtYWxsPmBcbiAgICAgIDogJ1NlbGVjdCBBcnRpc3QgMic7XG5cbiAgICBjb25zdCBjaGVjayA9IHRoaXMuc3RhdGUuY2FuSG9zdENvbGxhYm9yYXRpb24oKTtcbiAgICBidG5Ib3N0LmRpc2FibGVkID0gIWNoZWNrLnZhbGlkO1xuICAgIGJ0bkhvc3QudGV4dENvbnRlbnQgPSBjaGVjay52YWxpZCAmJiBjaGVjay5wYWlyVGl0bGUgPyBgSG9zdDogJHtjaGVjay5wYWlyVGl0bGV9YCA6ICdIb3N0IENvbGxhYm9yYXRpb24nO1xuXG4gICAgLy8gUm9zdGVyIGxpc3RcbiAgICBjb25zdCByb3N0ZXJMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jvc3Rlci1saXN0JykhO1xuICAgIHJvc3Rlckxpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBhcnRpc3Qgb2YgdGhpcy5zdGF0ZS5yb3N0ZXIpIHtcbiAgICAgIGNvbnN0IGNhcmQgPSB0aGlzLmJ1aWxkUm9zdGVyQ2FyZChhcnRpc3QpO1xuICAgICAgcm9zdGVyTGlzdC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9XG5cbiAgICAvLyBNaWxlc3RvbmVzXG4gICAgY29uc3QgdW5sb2NrZWRDb3VudCA9IHRoaXMuc3RhdGUubWlsZXN0b25lcy5maWx0ZXIoKG0pID0+IG0udW5sb2NrZWQpLmxlbmd0aDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWlsZXN0b25lLWNvdW50JykhLnRleHRDb250ZW50ID0gYCR7dW5sb2NrZWRDb3VudH0vJHt0aGlzLnN0YXRlLm1pbGVzdG9uZXMubGVuZ3RofWA7XG4gICAgY29uc3QgbUxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWlsZXN0b25lLWxpc3QnKSE7XG4gICAgbUxpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuc3RhdGUubWlsZXN0b25lcykge1xuICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3cuY2xhc3NOYW1lID0gYG1pbGVzdG9uZS1pdGVtICR7bS51bmxvY2tlZCA/ICd1bmxvY2tlZCcgOiAnJ31gO1xuICAgICAgcm93LmlubmVySFRNTCA9IGBcbiAgICAgICAgPHNwYW4+JHttLnVubG9ja2VkID8gJ1x1MjYwNSAnIDogJ1x1MjVDNyAnfSR7bS50aXRsZX08L3NwYW4+XG4gICAgICAgIDxzbWFsbCBzdHlsZT1cIm9wYWNpdHk6MC44NTsgZm9udC1mYW1pbHk6dmFyKC0tZm9udC1kaXNwbGF5KTsgZm9udC1zaXplOjEwcHg7XCI+JHttLnVubG9ja2VkID8gJ0RPTkUnIDogbS5yZXF1aXJlbWVudH08L3NtYWxsPlxuICAgICAgYDtcbiAgICAgIG1MaXN0LmFwcGVuZENoaWxkKHJvdyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFJvc3RlckNhcmQoYXJ0aXN0OiBBcnRpc3QpOiBIVE1MRWxlbWVudCB7XG4gICAgY29uc3QgaXNTZWxlY3RlZCA9IHRoaXMuc3RhdGUuc2VsZWN0ZWRDb2xsYWJJZHMuaW5jbHVkZXMoYXJ0aXN0LmlkKTtcbiAgICBjb25zdCBvbkNvb2xkb3duID0gYXJ0aXN0LmNvb2xkb3duV2Vla3MgPiAwO1xuXG4gICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGNhcmQuY2xhc3NOYW1lID0gYGFydGlzdC1jYXJkICR7aXNTZWxlY3RlZCA/ICdzZWxlY3RlZCcgOiAnJ30gJHtvbkNvb2xkb3duID8gJ2Nvb2xkb3duJyA6ICcnfWA7XG4gICAgY2FyZC5zdHlsZS5jdXJzb3IgPSBvbkNvb2xkb3duID8gJ2RlZmF1bHQnIDogJ3BvaW50ZXInO1xuXG4gICAgY29uc3QgcG9ydHJhaXQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBwb3J0cmFpdC5jbGFzc05hbWUgPSAncG9ydHJhaXQtZnJhbWUnO1xuICAgIHBvcnRyYWl0LnN0eWxlLndpZHRoID0gJzQ2cHgnO1xuICAgIHBvcnRyYWl0LnN0eWxlLmhlaWdodCA9ICc0NnB4JztcbiAgICBwb3J0cmFpdC5zdHlsZS5iYWNrZ3JvdW5kUG9zaXRpb24gPSB0aGlzLnBvcnRyYWl0QmdQb3MoYXJ0aXN0LnBvcnRyYWl0SW5kZXgpO1xuXG4gICAgY29uc3QgaW5mbyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGluZm8uY2xhc3NOYW1lID0gJ2FydGlzdC1pbmZvJztcbiAgICBpbmZvLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJhcnRpc3QtbmFtZVwiPiR7YXJ0aXN0Lm5hbWV9PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiYXJ0aXN0LW1ldGFcIj4ke2FydGlzdC5kaXNjaXBsaW5lfSAke29uQ29vbGRvd24gPyBgXHUwMEI3IFJlc3RpbmcgKCR7YXJ0aXN0LmNvb2xkb3duV2Vla3N9dylgIDogJ1x1MDBCNyBSZWFkeSd9PC9kaXY+XG4gICAgYDtcblxuICAgIGNhcmQuYXBwZW5kKHBvcnRyYWl0LCBpbmZvKTtcbiAgICBpZiAoIW9uQ29vbGRvd24pIHtcbiAgICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICAgIHRoaXMuc3RhdGUudG9nZ2xlQ29sbGFiQXJ0aXN0KGFydGlzdC5pZCk7XG4gICAgICB9KTtcbiAgICB9XG4gICAgcmV0dXJuIGNhcmQ7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNpdHlJbnNwZWN0b3IoY2l0eTogQ2l0eU5vZGUgfCBudWxsKTogdm9pZCB7XG4gICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwZWN0b3ItY2FyZCcpITtcbiAgICBpZiAoIWNpdHkpIHtcbiAgICAgIGNhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNhcmQuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC10aXRsZScpIS50ZXh0Q29udGVudCA9IGNpdHkubmFtZTtcbiAgICBjb25zdCBiYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLWJhZGdlJykhO1xuICAgIGlmIChjaXR5LmtpbmQgPT09ICdwdXNoJykge1xuICAgICAgYmFkZ2UudGV4dENvbnRlbnQgPSAnUHVzaCBSZWdpb24nO1xuICAgICAgYmFkZ2UuY2xhc3NOYW1lID0gJ2JhZGdlIGJhZGdlLXB1c2gnO1xuICAgIH0gZWxzZSBpZiAoY2l0eS5raW5kID09PSAncHVsbCcpIHtcbiAgICAgIGJhZGdlLnRleHRDb250ZW50ID0gJ1B1bGwgSHViJztcbiAgICAgIGJhZGdlLmNsYXNzTmFtZSA9ICdiYWRnZSBiYWRnZS1wdWxsJztcbiAgICB9IGVsc2UgaWYgKGNpdHkua2luZCA9PT0gJ2hhcmxlbScpIHtcbiAgICAgIGJhZGdlLnRleHRDb250ZW50ID0gJ0N1bHR1cmFsIEhRJztcbiAgICAgIGJhZGdlLmNsYXNzTmFtZSA9ICdiYWRnZSBiYWRnZS1odWInO1xuICAgIH0gZWxzZSB7XG4gICAgICBiYWRnZS50ZXh0Q29udGVudCA9ICdSYWlsIEp1bmN0aW9uJztcbiAgICAgIGJhZGdlLmNsYXNzTmFtZSA9ICdiYWRnZSBiYWRnZS1wdWxsJztcbiAgICB9XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1kZXNjJykhLnRleHRDb250ZW50ID0gY2l0eS5zdW1tYXJ5O1xuICAgIGNvbnN0IGxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1mYWN0b3JzJykhO1xuICAgIGxpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBmIG9mIGNpdHkuZmFjdG9ycykge1xuICAgICAgY29uc3QgbGkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdsaScpO1xuICAgICAgbGkudGV4dENvbnRlbnQgPSBmO1xuICAgICAgbGlzdC5hcHBlbmRDaGlsZChsaSk7XG4gICAgfVxuXG4gICAgY29uc3QgYWN0aW9ucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLWFjdGlvbnMnKSE7XG4gICAgYWN0aW9ucy5pbm5lckhUTUwgPSAnJztcbiAgICBpZiAoY2l0eS5raW5kID09PSAnaGFybGVtJykge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdidG4tc2Vjb25kYXJ5JztcbiAgICAgIGJ0bi50ZXh0Q29udGVudCA9IGBTY291dCBUZXJtaW5hbCAoJHt0aGlzLnN0YXRlLnRlcm1pbmFsQXJyaXZhbHMubGVuZ3RofSlgO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgICAgICB0aGlzLnNlbGVjdFRhYigndGVybWluYWwnKTtcbiAgICAgIH0pO1xuICAgICAgYWN0aW9ucy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ29ycmlkb3JJbnNwZWN0b3IoY29ycjogUmFpbENvcnJpZG9yIHwgbnVsbCk6IHZvaWQge1xuICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcGVjdG9yLWNhcmQnKSE7XG4gICAgaWYgKCFjb3JyKSB7XG4gICAgICBjYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtdGl0bGUnKSEudGV4dENvbnRlbnQgPSBjb3JyLm5hbWU7XG4gICAgY29uc3QgYmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1iYWRnZScpITtcbiAgICBiYWRnZS50ZXh0Q29udGVudCA9IGNvcnIuYmxvY2tlZCA/ICdUcmFuc2l0IEJsb2NrJyA6ICdSYWlsIE9wZW4nO1xuICAgIGJhZGdlLmNsYXNzTmFtZSA9IGNvcnIuYmxvY2tlZCA/ICdiYWRnZSBiYWRnZS1hbGVydCcgOiAnYmFkZ2UgYmFkZ2UtaHViJztcblxuICAgIGNvbnN0IGZyb21OYW1lID0gdGhpcy5zdGF0ZS5nZXRDaXR5QnlJZChjb3JyLmZyb20pPy5uYW1lID8/IGNvcnIuZnJvbTtcbiAgICBjb25zdCB0b05hbWUgPSB0aGlzLnN0YXRlLmdldENpdHlCeUlkKGNvcnIudG8pPy5uYW1lID8/IGNvcnIudG87XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtZGVzYycpIS50ZXh0Q29udGVudCA9IGNvcnIuYmxvY2tlZFxuICAgICAgPyBjb3JyLmJsb2NrUmVhc29uID8/ICdTb3V0aGVybiB0cmFuc2l0IGRlbGF5IHN0YWxsaW5nIGZyZXNobHkgcHJpbnRlZCBtYW51c2NyaXB0cy4nXG4gICAgICA6IGBPcGVuIHJhaWwgY29ycmlkb3IgbGlua2luZyAke2Zyb21OYW1lfSB0byAke3RvTmFtZX0uYDtcblxuICAgIGNvbnN0IGxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1mYWN0b3JzJykhO1xuICAgIGxpc3QuaW5uZXJIVE1MID0gYDxsaT5BY3RpdmUgU2hpcG1lbnQgUGF0aDogJHtST1VURV9ERUZJTklUSU9OU1t0aGlzLnN0YXRlLmFjdGl2ZVJvdXRlT3B0aW9uXS5sYWJlbH08L2xpPmA7XG5cbiAgICBjb25zdCBhY3Rpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtYWN0aW9ucycpITtcbiAgICBhY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuXG4gICAgaWYgKGNvcnIuYmxvY2tlZCkge1xuICAgICAgY29uc3QgY2xlYXJCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGNsZWFyQnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGNsZWFyQnRuLmNsYXNzTmFtZSA9ICdidG4tc2Vjb25kYXJ5JztcbiAgICAgIGNsZWFyQnRuLnRleHRDb250ZW50ID0gJ0NsZWFyIEJsb2NrICgkMTUpJztcbiAgICAgIGNsZWFyQnRuLmRpc2FibGVkID0gdGhpcy5zdGF0ZS5pbmZsdWVuY2UgPCAxNTtcbiAgICAgIGNsZWFyQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zdGF0ZS5jbGVhckJsb2NrYWRlKGNvcnIuaWQpKSB7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5UmFpbFN3aXRjaCgpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGFjdGlvbnMuYXBwZW5kQ2hpbGQoY2xlYXJCdG4pO1xuICAgIH1cblxuICAgIGNvbnN0IHJlcm91dGVCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICByZXJvdXRlQnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICByZXJvdXRlQnRuLmNsYXNzTmFtZSA9ICdidG4tc2Vjb25kYXJ5JztcbiAgICByZXJvdXRlQnRuLnRleHRDb250ZW50ID0gJ1N3aXRjaCBDb3JyaWRvcic7XG4gICAgcmVyb3V0ZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVJhaWxTd2l0Y2goKTtcbiAgICAgIHRoaXMuc3RhdGUudG9nZ2xlU2hpcG1lbnRSb3V0ZSgpO1xuICAgIH0pO1xuICAgIGFjdGlvbnMuYXBwZW5kQ2hpbGQocmVyb3V0ZUJ0bik7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVuZFNjcmVlbihpc1ZpY3Rvcnk6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWtpY2tlcicpIS50ZXh0Q29udGVudCA9IGlzVmljdG9yeVxuICAgICAgPyAnSGFybGVtIFJlbmFpc3NhbmNlIE1pbGVzdG9uZSBBY2hpZXZlZCdcbiAgICAgIDogJ1ByZXNzZXMgSGFsdGVkIFx1MDBCNyBQdWJsaWMgSW50ZXJlc3QgTG9zdCc7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpIS50ZXh0Q29udGVudCA9IGlzVmljdG9yeVxuICAgICAgPyAnQSBMYXN0aW5nIEN1bHR1cmFsIE1vdmVtZW50J1xuICAgICAgOiAnVGhlIEJlYWNvbiBXZW50IERhcmsnO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtbWVzc2FnZScpIS50ZXh0Q29udGVudCA9IGlzVmljdG9yeVxuICAgICAgPyBgSW4gJHt0aGlzLnN0YXRlLndlZWt9IHdlZWtzLCBUaGUgSGFybGVtIEJlYWNvbiB1bml0ZWQgbmV3bHkgYXJyaXZlZCBtdXNpY2lhbnMsIHBvZXRzLCB2aXN1YWwgYXJ0aXN0cywgYW5kIGpvdXJuYWxpc3RzIGludG8gYSBkZWZpbmluZyBBbWVyaWNhbiBjaXZpYyBhbmQgYXJ0aXN0aWMgbW92ZW1lbnQuYFxuICAgICAgOiAnUHVibGljIEludGVyZXN0IGZhZGVkIGJlZm9yZSB0aGUgbW92ZW1lbnQgcmVhY2hlZCBjcml0aWNhbCBtYXNzLiBCYWxhbmNlIExpdGVyYXJ5IEVzc2F5cyB3aXRoIEphenogTmlnaHRzIGFuZCBrZWVwIFNvdXRoZXJuIHJhaWwgbWFudXNjcmlwdHMgZmxvd2luZyBvbiB0aW1lLic7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXdlZWtzJykhLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMuc3RhdGUud2Vlayk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1pbXBhY3QnKSEudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKHRoaXMuc3RhdGUuY3VsdHVyYWxJbXBhY3QpfSVgO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtYXJ0aXN0cycpIS50ZXh0Q29udGVudCA9IFN0cmluZyh0aGlzLnN0YXRlLnJvc3Rlci5sZW5ndGgpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtY29sbGFicycpIS50ZXh0Q29udGVudCA9IFN0cmluZyh0aGlzLnN0YXRlLmNvbGxhYm9yYXRpb25zLmxlbmd0aCk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FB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QUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixTQUFTO0FBQUEsTUFDVCxTQUFTO0FBQUEsUUFDUDtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixTQUFTO0FBQUEsTUFDVCxTQUFTO0FBQUEsUUFDUDtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLFNBQVM7QUFBQSxNQUNULFNBQVM7QUFBQSxRQUNQO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osU0FBUztBQUFBLE1BQ1QsU0FBUztBQUFBLFFBQ1A7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osU0FBUztBQUFBLE1BQ1QsU0FBUztBQUFBLFFBQ1A7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixJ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LGNBQWMsVUFBVSxZQUFZLElBQUksQ0FBQztBQUNoRSxZQUFNLE1BQU0sS0FBSyxDQUFDO0FBQ2xCLFVBQUksS0FBSztBQUNQLGNBQU0sVUFBVSxDQUFDLFFBQWdCLFFBQVEsSUFBSSxRQUFRLEdBQUcsR0FBRyxXQUFXLENBQUMsWUFBWSxHQUFHLENBQUM7QUFDdkYsWUFBSSxNQUFNLFdBQVcsV0FBVyxRQUFRLENBQUMsR0FBRztBQUMxQyxtQkFBUyxlQUFlLGdCQUFnQixHQUFHLE1BQU07QUFBQSxRQUNuRCxXQUFXLE1BQU0sV0FBVyxXQUFXO0FBQ3JDLGNBQUksUUFBUSxDQUFDLEVBQUcsS0FBSSxVQUFVLE1BQU07QUFDcEMsY0FBSSxRQUFRLENBQUMsRUFBRyxLQUFJLFVBQVUsVUFBVTtBQUN4QyxjQUFJLFFBQVEsQ0FBQyxFQUFHLEtBQUksVUFBVSxRQUFRO0FBQUEsUUFDeEM7QUFDQSxzQkFBYyxJQUFJLFFBQVEsSUFBSSxDQUFDLE1BQU0sUUFBUSxHQUFHLE9BQU8sQ0FBQztBQUFBLE1BQzFEO0FBQ0EsNEJBQXNCLFdBQVc7QUFBQSxJQUNuQztBQUNBLDBCQUFzQixXQUFXO0FBR2pDLFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxNQUFNLFlBQVk7QUFBQSxNQUMzQjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixtQkFBUyxPQUFPLElBQUksT0FBTyxLQUFLO0FBQUEsUUFDbEM7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04sYUFBSyxNQUFNLE1BQU0sVUFBVTtBQUFBLE1BQzdCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsYUFBSyxNQUFNLE9BQU8sVUFBVTtBQUFBLE1BQzlCO0FBQUEsTUFDQSxZQUFZO0FBQ1YsY0FBTSxVQUFVO0FBQ2hCLFlBQUksV0FBVztBQUFBLE1BQ2pCO0FBQUEsTUFDQSxjQUFjO0FBQ1osY0FBTSxZQUFZO0FBQUEsTUFDcEI7QUFBQSxNQUNBLFVBQVUsS0FBSztBQUNiLFlBQUksVUFBVSxHQUFHO0FBQUEsTUFDbkI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
