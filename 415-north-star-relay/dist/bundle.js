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

  // ../tmp/pf-build-phaser-shim-hPPg7D/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-hPPg7D/phaser-global-shim.cjs"(exports, module) {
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
  var RelayAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.55,
        muteStorageKey: "north_star_relay_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.loaded) {
        this.loaded = true;
        try {
          await this.manager.load({ bgm: "assets/audio/twilight_theme.mp3" });
        } catch {
        }
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    playSfx(kind) {
      if (this.manager.isMuted()) return;
      const ctx = this.manager.context;
      const dest = this.manager.sfxGain;
      if (!ctx || !dest) return;
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {
        });
      }
      const now = ctx.currentTime;
      switch (kind) {
        case "lantern":
          this.synthLanternClick(ctx, dest, now);
          break;
        case "rustle":
          this.synthMapRustle(ctx, dest, now);
          break;
        case "ferry":
          this.synthFerryBell(ctx, dest, now);
          break;
        case "patrol":
          this.synthPatrolAlert(ctx, dest, now);
          break;
        case "sanctuary":
          this.synthSanctuaryChord(ctx, dest, now);
          break;
        case "supply":
          this.synthSupplyChime(ctx, dest, now);
          break;
        case "decoy":
          this.synthDecoyFlare(ctx, dest, now);
          break;
      }
    }
    synthLanternClick(ctx, dest, t) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(620, t);
      osc.frequency.exponentialRampToValueAtTime(340, t + 0.07);
      gain.gain.setValueAtTime(0.22, t);
      gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.085);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(t);
      osc.stop(t + 0.09);
    }
    synthMapRustle(ctx, dest, t) {
      const bufferSize = Math.floor(ctx.sampleRate * 0.11);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, t);
      filter.Q.setValueAtTime(1.2, t);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.11);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      src.start(t);
    }
    synthFerryBell(ctx, dest, t) {
      const freqs = [523.25, 1046.5, 1568];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.16 / (idx + 1), t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.65 / (idx + 1));
        osc.connect(gain);
        gain.connect(dest);
        osc.start(t);
        osc.stop(t + 0.7);
      });
    }
    synthPatrolAlert(ctx, dest, t) {
      [0, 0.16].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(196, t + offset);
        osc.frequency.exponentialRampToValueAtTime(146.8, t + offset + 0.12);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(520, t + offset);
        gain.gain.setValueAtTime(0.22, t + offset);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + offset + 0.14);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(dest);
        osc.start(t + offset);
        osc.stop(t + offset + 0.15);
      });
    }
    synthSanctuaryChord(ctx, dest, t) {
      const notes = [293.66, 440, 587.33, 739.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t + i * 0.055);
        gain.gain.setValueAtTime(1e-3, t + i * 0.055);
        gain.gain.linearRampToValueAtTime(0.14, t + i * 0.055 + 0.04);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + i * 0.055 + 1.05);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(t + i * 0.055);
        osc.stop(t + i * 0.055 + 1.1);
      });
    }
    synthSupplyChime(ctx, dest, t) {
      [440, 554.37].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t + i * 0.07);
        gain.gain.setValueAtTime(0.16, t + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + i * 0.07 + 0.32);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(t + i * 0.07);
        osc.stop(t + i * 0.07 + 0.35);
      });
    }
    synthDecoyFlare(ctx, dest, t) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(360, t);
      osc.frequency.exponentialRampToValueAtTime(520, t + 0.14);
      osc.frequency.exponentialRampToValueAtTime(320, t + 0.32);
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.34);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(t);
      osc.stop(t + 0.36);
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/mapData.ts
  var MAX_NIGHTS = 5;
  var TOTAL_TRAVELERS = 10;
  var WAYSTATIONS = [
    // Tier 4 — Northern & Canadian Sanctuaries (top, beneath Polaris)
    {
      id: "sanctuary_west",
      name: "Lakeview Sanctuary",
      type: "sanctuary",
      nx: 0.25,
      ny: 0.2,
      capacity: 12,
      lore: "Northern lakeshore beacon welcoming travelers across the border."
    },
    {
      id: "sanctuary_east",
      name: "St. Clair Harbor",
      type: "sanctuary",
      nx: 0.56,
      ny: 0.2,
      capacity: 12,
      lore: "Canadian border harbor where warm bells signal safe passage."
    },
    // Tier 3 — Northern Woods
    {
      id: "church_north",
      name: "Birchwood Chapel",
      type: "church",
      nx: 0.16,
      ny: 0.37,
      capacity: 3,
      hasBookDrop: true,
      hasBackupShelter: true,
      lore: "Quiet woodland chapel with a hidden book-drop cache and cellar shelter."
    },
    {
      id: "harbor_inn",
      name: "Starlight Waystation",
      type: "safehouse",
      nx: 0.41,
      ny: 0.37,
      capacity: 4,
      hasLaundry: true,
      lore: "Hilltop farmhouse whose washlines carry coded quilt signals north."
    },
    {
      id: "pine_bluff",
      name: "Cedar Bluff Lodge",
      type: "safehouse",
      nx: 0.64,
      ny: 0.37,
      capacity: 3,
      hasBackupShelter: true,
      lore: "Timber lodge with a discreet root-cellar backup shelter."
    },
    // Tier 2 — River Crossings (midground winding river)
    {
      id: "ferry_west",
      name: "Willow Bend Ferry",
      type: "ferry",
      nx: 0.27,
      ny: 0.55,
      capacity: 3,
      defaultFerryWindow: "early",
      lore: "Shallow-draft wooden ferry crossing; sensitive to sudden river rises."
    },
    {
      id: "ferry_east",
      name: "Stoneford Ferry",
      type: "ferry",
      nx: 0.54,
      ny: 0.55,
      capacity: 3,
      defaultFerryWindow: "late",
      lore: "Stone-pier crossing with steady dusk and midnight timetables."
    },
    // Tier 1 — Southern Midlands
    {
      id: "church_oak",
      name: "Old Oak Chapel",
      type: "church",
      nx: 0.16,
      ny: 0.71,
      capacity: 3,
      hasBookDrop: true,
      lore: "Rural meetinghouse with a hidden book drop stocked with blankets and rations."
    },
    {
      id: "mill_house",
      name: "Bramble Mill",
      type: "safehouse",
      nx: 0.41,
      ny: 0.71,
      capacity: 4,
      hasLaundry: true,
      hasBackupShelter: true,
      lore: "Old gristmill with coded washlines and an emergency grain-loft shelter."
    },
    {
      id: "ridge_farm",
      name: "Lantern Ridge",
      type: "safehouse",
      nx: 0.64,
      ny: 0.71,
      capacity: 3,
      hasLaundry: true,
      lore: "Ridge farmstead overlooking the eastern river road."
    },
    // Tier 0 — Southern Staging
    {
      id: "south_creek",
      name: "Cedar Creek",
      type: "safehouse",
      nx: 0.27,
      ny: 0.86,
      capacity: 4,
      lore: "Southern borderland waystation where twilight departures begin."
    },
    {
      id: "south_hollow",
      name: "Pine Hollow",
      type: "safehouse",
      nx: 0.54,
      ny: 0.86,
      capacity: 4,
      lore: "Hidden valley barn sheltering newly arrived travelers."
    }
  ];
  var ROUTE_EDGES = [
    // Tier 0 -> Tier 1
    { id: "e_sc_co", from: "south_creek", to: "church_oak" },
    { id: "e_sc_mh", from: "south_creek", to: "mill_house" },
    { id: "e_sh_mh", from: "south_hollow", to: "mill_house" },
    { id: "e_sh_rf", from: "south_hollow", to: "ridge_farm" },
    // Tier 1 -> Tier 2 (River Docks)
    { id: "e_co_fw", from: "church_oak", to: "ferry_west" },
    { id: "e_mh_fw", from: "mill_house", to: "ferry_west" },
    { id: "e_mh_fe", from: "mill_house", to: "ferry_east" },
    { id: "e_rf_fe", from: "ridge_farm", to: "ferry_east" },
    // Riverbank Lateral Detour (bidirectional)
    { id: "e_fw_fe", from: "ferry_west", to: "ferry_east", bidirectional: true },
    // Tier 2 -> Tier 3 (River Crossings)
    { id: "e_fw_cn", from: "ferry_west", to: "church_north", isRiverCrossing: true },
    { id: "e_fw_hi", from: "ferry_west", to: "harbor_inn", isRiverCrossing: true },
    { id: "e_fe_hi", from: "ferry_east", to: "harbor_inn", isRiverCrossing: true },
    { id: "e_fe_pb", from: "ferry_east", to: "pine_bluff", isRiverCrossing: true },
    // Tier 3 -> Tier 4 (Sanctuaries)
    { id: "e_cn_sw", from: "church_north", to: "sanctuary_west" },
    { id: "e_hi_sw", from: "harbor_inn", to: "sanctuary_west" },
    { id: "e_hi_se", from: "harbor_inn", to: "sanctuary_east" },
    { id: "e_pb_se", from: "pine_bluff", to: "sanctuary_east" }
  ];
  var NIGHT_SCENARIOS = [
    {
      night: 1,
      title: "Clear Dusk Over the Valley",
      forecast: "Thick fog settles along Old Oak Chapel road, concealing travelers. A patrol sweeps the road between Pine Hollow and Bramble Mill.",
      decoysGranted: 2,
      patrols: [
        { id: "p1_1", edgeId: "e_sh_mh", window: "all", label: "South Road Patrol" }
      ],
      fogEdgeIds: ["e_sc_co", "e_fw_cn"],
      floodedStationIds: [],
      arrivals: [
        { id: "g1", name: "River Quartet", size: 2, stationId: "south_creek", stamina: 3 },
        { id: "g2", name: "Meadowbrook Pair", size: 2, stationId: "south_hollow", stamina: 3 }
      ]
    },
    {
      night: 2,
      title: "Riverbank Patrols & Mist",
      forecast: "Patrols watch Willow Bend Ferry during Early Dusk \u2014 switch its ferry timetable to Late Night or deploy a Decoy! Two more groups arrive at dusk.",
      decoysGranted: 2,
      patrols: [
        { id: "p2_1", edgeId: "e_fw_hi", window: "early", label: "Early River Patrol" },
        { id: "p2_2", edgeId: "e_rf_fe", window: "all", label: "Ridge Road Patrol" }
      ],
      fogEdgeIds: ["e_mh_fe", "e_fe_hi"],
      floodedStationIds: [],
      arrivals: [
        { id: "g3", name: "Cedar Guides", size: 2, stationId: "south_creek", stamina: 3 },
        { id: "g4", name: "Lone Wayfarer", size: 1, stationId: "south_hollow", stamina: 3 }
      ]
    },
    {
      night: 3,
      title: "Sudden River Rise",
      forecast: "Heavy upstream rain floods Willow Bend Ferry! Reroute travelers across Stoneford Ferry or along the riverbank trail. Final groups enter the network.",
      decoysGranted: 2,
      patrols: [
        { id: "p3_1", edgeId: "e_mh_fe", window: "all", label: "Millford Patrol" },
        { id: "p3_2", edgeId: "e_fe_pb", window: "late", label: "Late Bluff Patrol" }
      ],
      fogEdgeIds: ["e_fe_hi", "e_cn_sw"],
      floodedStationIds: ["ferry_west"],
      arrivals: [
        { id: "g5", name: "Oak Grove Kin", size: 2, stationId: "south_hollow", stamina: 3 },
        { id: "g6", name: "Lantern Runner", size: 1, stationId: "south_creek", stamina: 3 }
      ]
    },
    {
      night: 4,
      title: "Northern Ridge Watch",
      forecast: "River waters recede and Willow Bend Ferry reopens. Patrols tighten around the northern border roads \u2014 use fog, decoys, and coded washlines.",
      decoysGranted: 2,
      patrols: [
        { id: "p4_1", edgeId: "e_hi_sw", window: "all", label: "Lakeview Patrol" },
        { id: "p4_2", edgeId: "e_pb_se", window: "all", label: "Harbor Road Patrol" }
      ],
      fogEdgeIds: ["e_cn_sw", "e_fw_hi", "e_mh_fw"],
      floodedStationIds: [],
      arrivals: []
    },
    {
      night: 5,
      title: "Final Night Before Dawn",
      forecast: "Last watch before the spring thaw! Bring all remaining travelers across the border to Lakeview Sanctuary or St. Clair Harbor.",
      decoysGranted: 2,
      patrols: [
        { id: "p5_1", edgeId: "e_hi_se", window: "all", label: "Border Crossing Patrol" },
        { id: "p5_2", edgeId: "e_fe_hi", window: "early", label: "Early Stoneford Patrol" }
      ],
      fogEdgeIds: ["e_cn_sw", "e_hi_sw", "e_pb_se"],
      floodedStationIds: [],
      arrivals: []
    }
  ];
  function getStationDef(id) {
    const found = WAYSTATIONS.find((s) => s.id === id);
    if (!found) {
      throw new Error(`Unknown waystation: ${id}`);
    }
    return found;
  }
  function getOutgoingEdges(stationId) {
    const results = [];
    for (const edge of ROUTE_EDGES) {
      if (edge.from === stationId) {
        results.push({ edge, targetId: edge.to });
      } else if (edge.bidirectional && edge.to === stationId) {
        results.push({ edge, targetId: edge.from });
      }
    }
    return results;
  }
  function findEdgeBetween(fromId, toId) {
    for (const edge of ROUTE_EDGES) {
      if (edge.from === fromId && edge.to === toId) return edge;
      if (edge.bidirectional && edge.from === toId && edge.to === fromId) return edge;
    }
    return null;
  }

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    bgImage;
    starGfx;
    fogGfx;
    routeGfx;
    entityGfx;
    compassContainer;
    stationVisuals = /* @__PURE__ */ new Map();
    patrolHitZones = /* @__PURE__ */ new Map();
    floatingItems = [];
    animTime = 0;
    // Starfield positions in normalized sky space
    stars = [];
    onSimChange = () => {
      this.refreshStationVisuals();
    };
    onCallout = (c) => {
      this.spawnFloatingCallout(c);
    };
    onResize = () => {
      this.layoutAll();
    };
    constructor() {
      super({ key: "MapScene" });
    }
    bindSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("bg_valley", "assets/backgrounds/twilight_valley.png");
      this.load.image("st_safehouse", "assets/sprites/station_safehouse.png");
      this.load.image("st_church", "assets/sprites/station_church.png");
      this.load.image("st_ferry", "assets/sprites/station_ferry.png");
      this.load.image("st_sanctuary", "assets/sprites/station_sanctuary.png");
    }
    create() {
      this.animTime = 0;
      this.stationVisuals.clear();
      this.patrolHitZones.clear();
      this.floatingItems = [];
      this.stars = [];
      for (let i = 0; i < 42; i++) {
        const seed = (i * 9301 + 49297) % 233280;
        const r1 = seed / 233280;
        const r2 = seed * 37 % 233280 / 233280;
        this.stars.push({
          nx: 0.04 + r1 * 0.92,
          ny: 0.03 + r2 * 0.24,
          r: 0.9 + i % 3 * 0.65,
          phase: i * 0.7
        });
      }
      this.bgImage = this.add.image(0, 0, "bg_valley").setOrigin(0.5, 0.5).setDepth(0);
      this.starGfx = this.add.graphics().setDepth(2);
      this.fogGfx = this.add.graphics().setDepth(4);
      this.routeGfx = this.add.graphics().setDepth(6);
      for (const def of WAYSTATIONS) {
        const visual = this.createStationVisual(def);
        this.stationVisuals.set(def.id, visual);
      }
      for (const edge of ROUTE_EDGES) {
        const zone = this.add.zone(0, 0, 56, 56).setInteractive({ useHandCursor: true }).setDepth(14);
        zone.on("pointerdown", () => {
          if (!this.sim || this.sim.screen !== "playing" || this.sim.phase !== "dusk") return;
          const patrol = this.sim.getPatrolOnEdge(edge.id);
          if (patrol && !patrol.distracted) {
            this.sim.deployDecoy(edge.id);
          }
        });
        this.patrolHitZones.set(edge.id, zone);
      }
      this.entityGfx = this.add.graphics().setDepth(16);
      this.compassContainer = this.createCompassRose().setDepth(18);
      this.sim.on("change", this.onSimChange);
      this.sim.on("callout", this.onCallout);
      this.scale.on("resize", this.onResize);
      this.events.once("shutdown", () => {
        this.sim.off("change", this.onSimChange);
        this.sim.off("callout", this.onCallout);
        this.scale.off("resize", this.onResize);
      });
      this.layoutAll();
      this.refreshStationVisuals();
    }
    getSpriteKeyForType(type) {
      switch (type) {
        case "church":
          return "st_church";
        case "ferry":
          return "st_ferry";
        case "sanctuary":
          return "st_sanctuary";
        default:
          return "st_safehouse";
      }
    }
    createStationVisual(def) {
      const container = this.add.container(0, 0).setDepth(10);
      const halo = this.add.circle(0, 0, 34, 16039264, 0.16);
      halo.setStrokeStyle(2, 16767370, 0.55);
      const sprite = this.add.image(0, -4, this.getSpriteKeyForType(def.type)).setOrigin(0.5, 0.5).setScale(0.24);
      const lanternOrb = this.add.circle(22, -14, 6, 16039264, 1);
      lanternOrb.setStrokeStyle(1.5, 725024, 0.9);
      const laundryBadge = this.add.text(-22, -16, "\u2691", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        color: "#f3e9d6",
        stroke: "#0b1020",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5).setVisible(Boolean(def.hasLaundry));
      const namePlateBg = this.add.rectangle(0, 29, 108, 19, 725024, 0.84).setStrokeStyle(1, 16039264, 0.35);
      const nameText = this.add.text(0, 29, def.name, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#f3e9d6"
      }).setOrigin(0.5, 0.5);
      namePlateBg.width = Math.max(82, nameText.width + 14);
      const occBadgeBg = this.add.circle(24, 10, 11, 1450045, 0.95);
      occBadgeBg.setStrokeStyle(1.5, 16767370, 0.9);
      const occText = this.add.text(24, 10, "0", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#ffd98a"
      }).setOrigin(0.5, 0.5);
      container.add([
        halo,
        sprite,
        lanternOrb,
        laundryBadge,
        namePlateBg,
        nameText,
        occBadgeBg,
        occText
      ]);
      const hitZone = this.add.circle(0, 0, 34, 16777215, 1e-3).setInteractive({ useHandCursor: true });
      hitZone.on("pointerdown", () => {
        this.sim.selectStation(def.id);
      });
      container.add(hitZone);
      return {
        def,
        container,
        sprite,
        halo,
        lanternOrb,
        laundryBadge,
        namePlateBg,
        nameText,
        occBadgeBg,
        occText
      };
    }
    createCompassRose() {
      const c = this.add.container(0, 0);
      const ring = this.add.circle(0, 0, 22, 725024, 0.68);
      ring.setStrokeStyle(1.4, 16039264, 0.55);
      const ticks = this.add.graphics();
      ticks.lineStyle(1, 16039264, 0.45);
      ticks.lineBetween(-19, 0, -14, 0);
      ticks.lineBetween(14, 0, 19, 0);
      ticks.lineBetween(0, 14, 0, 19);
      const arrow = this.add.triangle(0, -1, 0, -11, -4.5, 5, 4.5, 5, 16767370, 0.95);
      const nLabel = this.add.text(0, -15, "N", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#ffd98a",
        stroke: "#0b1020",
        strokeThickness: 3
      }).setOrigin(0.5, 1);
      c.add([ring, ticks, arrow, nLabel]);
      return c;
    }
    mapToScreen(nx, ny) {
      const w = this.scale.width;
      const h = this.scale.height;
      const isCompact = w <= 900 || h <= 480;
      const rightReserve = this.sim?.screen === "playing" ? isCompact ? 248 : 308 : 0;
      const leftPad = isCompact ? 26 : 44;
      const topPad = isCompact ? 48 : 62;
      const bottomPad = isCompact ? 54 : 68;
      const usableW = Math.max(260, w - rightReserve - leftPad);
      const usableH = Math.max(200, h - topPad - bottomPad);
      const normX = (nx - 0.08) / 0.64;
      const normY = (ny - 0.14) / 0.78;
      return {
        x: leftPad + normX * usableW,
        y: topPad + normY * usableH
      };
    }
    layoutAll() {
      const w = this.scale.width;
      const h = this.scale.height;
      if (this.bgImage && this.bgImage.width > 0) {
        const scaleX = w / this.bgImage.width;
        const scaleY = h / this.bgImage.height;
        const coverScale = Math.max(scaleX, scaleY);
        this.bgImage.setPosition(w / 2, h / 2).setScale(coverScale);
      }
      const isCompact = w <= 900 || h <= 480;
      const spriteScale = isCompact ? 0.19 : 0.25;
      for (const visual of this.stationVisuals.values()) {
        const pos = this.mapToScreen(visual.def.nx, visual.def.ny);
        visual.container.setPosition(pos.x, pos.y);
        visual.sprite.setScale(spriteScale);
        visual.namePlateBg.setPosition(0, isCompact ? 23 : 30);
        visual.nameText.setPosition(0, isCompact ? 23 : 30);
      }
      for (const edge of ROUTE_EDGES) {
        const zone = this.patrolHitZones.get(edge.id);
        if (!zone) continue;
        const p1 = this.mapToScreen(getStationDef(edge.from).nx, getStationDef(edge.from).ny);
        const p2 = this.mapToScreen(getStationDef(edge.to).nx, getStationDef(edge.to).ny);
        zone.setPosition((p1.x + p2.x) / 2, (p1.y + p2.y) / 2);
      }
      if (this.compassContainer) {
        this.compassContainer.setPosition(isCompact ? 34 : 46, isCompact ? 82 : 102);
        this.compassContainer.setVisible(this.sim?.screen === "playing");
      }
    }
    refreshStationVisuals() {
      if (!this.sim) return;
      this.layoutAll();
      const selectedId = this.sim.selectedStationId;
      for (const visual of this.stationVisuals.values()) {
        const { def } = visual;
        const st = this.sim.stations[def.id];
        const isSelected = selectedId === def.id;
        const occ = this.sim.getStationOccupancy(def.id);
        const waitingGroups = this.sim.getGroupsAtStation(def.id).filter((g) => g.status === "waiting");
        let lanternColor = 16039264;
        if (st.lantern === "blue") lanternColor = 7255016;
        if (st.lantern === "red") lanternColor = 14902619;
        if (st.flooded) lanternColor = 6131652;
        visual.lanternOrb.setFillStyle(lanternColor, 1);
        if (def.hasLaundry) {
          visual.laundryBadge.setColor(st.laundry === "coat_warn" ? "#ffd98a" : "#cfd8e8");
        }
        if (isSelected) {
          visual.halo.setFillStyle(16767370, 0.28);
          visual.halo.setStrokeStyle(2.5, 16767370, 0.95);
        } else if (waitingGroups.length > 0 && this.sim.phase === "dusk") {
          visual.halo.setFillStyle(16039264, 0.18);
          visual.halo.setStrokeStyle(2, 16039264, 0.65);
        } else if (def.type === "sanctuary") {
          visual.halo.setFillStyle(9159836, 0.16);
          visual.halo.setStrokeStyle(1.5, 9159836, 0.55);
        } else {
          visual.halo.setFillStyle(725024, 0.12);
          visual.halo.setStrokeStyle(1, 16039264, 0.25);
        }
        const showOcc = occ > 0 || def.type === "sanctuary";
        visual.occBadgeBg.setVisible(showOcc);
        visual.occText.setVisible(showOcc);
        if (showOcc) {
          const cap = this.sim.getEffectiveCapacity(def.id);
          visual.occText.setText(def.type === "sanctuary" ? `${occ}` : `${occ}/${cap}`);
          visual.occBadgeBg.setFillStyle(occ > cap ? 8004125 : 1450045, 0.95);
        }
        if (st.flooded) {
          visual.sprite.setTint(7249620);
        } else {
          visual.sprite.clearTint();
        }
      }
    }
    spawnFloatingCallout(c) {
      const pos = this.mapToScreen(c.nx, c.ny);
      const textObj = this.add.text(pos.x, pos.y, c.text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: c.color,
        stroke: "#080c18",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(24);
      this.floatingItems.push({
        textObj,
        life: 0,
        maxLife: 2.2,
        startY: pos.y
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      if (this.sim) {
        this.sim.step(dt);
      }
      this.drawSkyAndPolaris();
      this.drawFogAndFloods();
      this.drawRoutes();
      this.drawEntities();
      this.updateFloatingCallouts(dt);
    }
    drawSkyAndPolaris() {
      const g = this.starGfx;
      g.clear();
      const w = this.scale.width;
      const h = this.scale.height;
      for (const s of this.stars) {
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(this.animTime * 2.1 + s.phase));
        g.fillStyle(16773583, twinkle * 0.75);
        g.fillCircle(s.nx * w, s.ny * h, s.r);
      }
      const pol = this.mapToScreen(0.41, 0.155);
      const pulse = 0.85 + 0.25 * Math.sin(this.animTime * 2.4);
      g.fillStyle(16767370, 0.2 * pulse);
      g.fillCircle(pol.x, pol.y, 17 * pulse);
      g.fillStyle(16774876, 0.98);
      g.fillCircle(pol.x, pol.y, 3.4);
      g.lineStyle(1.3, 16774876, 0.82);
      g.lineBetween(pol.x - 11 * pulse, pol.y, pol.x + 11 * pulse, pol.y);
      g.lineBetween(pol.x, pol.y - 11 * pulse, pol.x, pol.y + 11 * pulse);
    }
    drawFogAndFloods() {
      const g = this.fogGfx;
      g.clear();
      if (!this.sim) return;
      for (const edgeId of this.sim.fogEdgeIds) {
        const edge = ROUTE_EDGES.find((e) => e.id === edgeId);
        if (!edge) continue;
        const p1 = this.mapToScreen(getStationDef(edge.from).nx, getStationDef(edge.from).ny);
        const p2 = this.mapToScreen(getStationDef(edge.to).nx, getStationDef(edge.to).ny);
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;
        const drift = Math.sin(this.animTime * 0.7 + mx * 0.01) * 8;
        g.fillStyle(12176360, 0.13);
        g.fillEllipse(mx + drift, my, 92, 34);
        g.fillStyle(14214389, 0.1);
        g.fillEllipse(mx - drift * 0.7, my + 7, 68, 24);
      }
      for (const st of Object.values(this.sim.stations)) {
        if (!st.flooded) continue;
        const def = getStationDef(st.id);
        const pos = this.mapToScreen(def.nx, def.ny);
        const wave = 0.5 + 0.5 * Math.sin(this.animTime * 3.5);
        g.lineStyle(2, 8173800, 0.5 + wave * 0.35);
        g.strokeEllipse(pos.x, pos.y + 10, 88 + wave * 12, 26);
        g.lineStyle(1.5, 12115191, 0.45);
        g.strokeEllipse(pos.x, pos.y + 14, 62 - wave * 6, 18);
      }
    }
    drawRoutes() {
      const g = this.routeGfx;
      g.clear();
      if (!this.sim) return;
      const plannedEdgeIds = /* @__PURE__ */ new Set();
      for (const grp of this.sim.groups) {
        if (grp.status === "waiting" && grp.plannedTargetId) {
          const e = ROUTE_EDGES.find(
            (ed) => ed.from === grp.currentNodeId && ed.to === grp.plannedTargetId || ed.bidirectional && ed.to === grp.currentNodeId && ed.from === grp.plannedTargetId
          );
          if (e) plannedEdgeIds.add(e.id);
        } else if (grp.status === "moving" && grp.moveEdgeId) {
          plannedEdgeIds.add(grp.moveEdgeId);
        }
      }
      for (const edge of ROUTE_EDGES) {
        const p1 = this.mapToScreen(getStationDef(edge.from).nx, getStationDef(edge.from).ny);
        const p2 = this.mapToScreen(getStationDef(edge.to).nx, getStationDef(edge.to).ny);
        const patrol = this.sim.getPatrolOnEdge(edge.id);
        const isPlanned = plannedEdgeIds.has(edge.id);
        const isFog = this.sim.fogEdgeIds.has(edge.id);
        const originFlooded = edge.isRiverCrossing && this.sim.stations[edge.from]?.flooded;
        let color = 14207144;
        let alpha = 0.36;
        let width = 2;
        if (originFlooded) {
          color = 6065604;
          alpha = 0.45;
        } else if (isPlanned) {
          color = 16767370;
          alpha = 0.92;
          width = 3.5;
        } else if (patrol && !patrol.distracted) {
          color = 14902619;
          alpha = 0.72;
          width = 2.6;
        } else if (isFog) {
          color = 12574970;
          alpha = 0.55;
          width = 2.2;
        }
        if (isPlanned) {
          g.lineStyle(width + 4, 16039264, 0.16);
          g.lineBetween(p1.x, p1.y, p2.x, p2.y);
          g.lineStyle(width, color, alpha);
          g.lineBetween(p1.x, p1.y, p2.x, p2.y);
          const t = this.animTime * 0.45 % 1;
          const cx = import_phaser.default.Math.Linear(p1.x, p2.x, t);
          const cy = import_phaser.default.Math.Linear(p1.y, p2.y, t);
          g.fillStyle(16773839, 0.95);
          g.fillCircle(cx, cy, 3.2);
        } else {
          this.drawDashedLine(g, p1.x, p1.y, p2.x, p2.y, color, alpha, width, 7, 6);
        }
      }
    }
    drawDashedLine(g, x1, y1, x2, y2, color, alpha, width, dashLen, gapLen) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) return;
      const steps = dist / (dashLen + gapLen);
      g.lineStyle(width, color, alpha);
      for (let i = 0; i < steps; i++) {
        const t0 = i * (dashLen + gapLen) / dist;
        const t1 = Math.min(1, (i * (dashLen + gapLen) + dashLen) / dist);
        g.lineBetween(x1 + dx * t0, y1 + dy * t0, x1 + dx * t1, y1 + dy * t1);
      }
    }
    drawEntities() {
      const g = this.entityGfx;
      g.clear();
      if (!this.sim) return;
      for (const patrol of this.sim.patrols) {
        const edge = ROUTE_EDGES.find((e) => e.id === patrol.edgeId);
        if (!edge) continue;
        const p1 = this.mapToScreen(getStationDef(edge.from).nx, getStationDef(edge.from).ny);
        const p2 = this.mapToScreen(getStationDef(edge.to).nx, getStationDef(edge.to).ny);
        if (patrol.distracted) {
          const mx = (p1.x + p2.x) / 2 + 24;
          const my = (p1.y + p2.y) / 2 - 8;
          const pulse = 0.7 + 0.3 * Math.sin(this.animTime * 4);
          g.fillStyle(7255016, 0.25 * pulse);
          g.fillCircle(mx, my, 15);
          g.fillStyle(16767370, 0.95);
          g.fillCircle(mx, my, 4.5);
          continue;
        }
        const sweepT = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(this.animTime * 1.9 + patrol.sweepPhase * Math.PI * 2));
        const px = import_phaser.default.Math.Linear(p1.x, p2.x, sweepT);
        const py = import_phaser.default.Math.Linear(p1.y, p2.y, sweepT);
        const radius = 15 + 3 * Math.sin(this.animTime * 4);
        g.fillStyle(14902619, 0.22);
        g.fillCircle(px, py, radius);
        g.lineStyle(1.8, 16747394, 0.85);
        g.strokeCircle(px, py, radius * 0.75);
        g.fillStyle(16758961, 0.95);
        g.fillCircle(px, py, 3.5);
      }
      for (const grp of this.sim.groups) {
        if (grp.status !== "moving" || !grp.moveFromId || !grp.moveToId) continue;
        const p1 = this.mapToScreen(getStationDef(grp.moveFromId).nx, getStationDef(grp.moveFromId).ny);
        const p2 = this.mapToScreen(getStationDef(grp.moveToId).nx, getStationDef(grp.moveToId).ny);
        const t = import_phaser.default.Math.Clamp(grp.moveProgress, 0, 1);
        const gx = import_phaser.default.Math.Linear(p1.x, p2.x, t);
        const gy = import_phaser.default.Math.Linear(p1.y, p2.y, t);
        const alpha = grp.inFog ? 0.55 : 0.96;
        const lanternColor = grp.retreating ? 16751498 : 16767370;
        g.fillStyle(lanternColor, 0.24 * alpha);
        g.fillCircle(gx, gy, 15);
        for (let i = 0; i < grp.size; i++) {
          const offsetX = (i - (grp.size - 1) / 2) * 7;
          const bob = Math.sin(this.animTime * 7 + i * 2) * 1.8;
          g.fillStyle(16775132, alpha);
          g.fillCircle(gx + offsetX, gy + bob, 3.6);
        }
      }
    }
    updateFloatingCallouts(dt) {
      for (let i = this.floatingItems.length - 1; i >= 0; i--) {
        const item = this.floatingItems[i];
        item.life += dt;
        const progress = item.life / item.maxLife;
        if (progress >= 1) {
          item.textObj.destroy();
          this.floatingItems.splice(i, 1);
        } else {
          item.textObj.setY(item.startY - progress * 34);
          item.textObj.setAlpha(1 - Math.pow(progress, 2));
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var RelaySimulation = class extends eventemitter3_default {
    screen = "title";
    phase = "dusk";
    night = 1;
    secrecy = 100;
    supplies = 4;
    decoysRemaining = 2;
    score = 0;
    selectedStationId = null;
    victory = false;
    endReason = "";
    fastPace = false;
    paused = false;
    nightElapsed = 0;
    nightDuration = 6.5;
    stations = {};
    groups = [];
    patrols = [];
    fogEdgeIds = /* @__PURE__ */ new Set();
    decoysOnEdges = /* @__PURE__ */ new Set();
    dawnEvents = [];
    nextCalloutId = 1;
    hasEverPlottedRoute = false;
    constructor() {
      super();
      this.initFreshState();
    }
    initFreshState() {
      this.screen = "title";
      this.phase = "dusk";
      this.night = 1;
      this.secrecy = 100;
      this.supplies = 4;
      this.decoysRemaining = 2;
      this.score = 0;
      this.selectedStationId = "south_creek";
      this.victory = false;
      this.endReason = "";
      this.fastPace = false;
      this.paused = false;
      this.nightElapsed = 0;
      this.groups = [];
      this.patrols = [];
      this.fogEdgeIds.clear();
      this.decoysOnEdges.clear();
      this.dawnEvents = [];
      this.hasEverPlottedRoute = false;
      this.stations = {};
      for (const def of WAYSTATIONS) {
        this.stations[def.id] = {
          id: def.id,
          lantern: "amber",
          laundry: "quilt_safe",
          ferryWindow: def.defaultFerryWindow ?? "early",
          flooded: false,
          bookDropAvailable: Boolean(def.hasBookDrop),
          backupShelterActive: false,
          backupShelterUsed: false,
          extraCapacity: 0
        };
      }
      this.loadNightScenario(1);
      this.emit("change");
    }
    startNewCampaign() {
      this.initFreshState();
      this.screen = "playing";
      this.selectedStationId = "south_creek";
      this.emit("sfx", "rustle");
      this.emit("change");
    }
    getScenario(nightNum = this.night) {
      return NIGHT_SCENARIOS[Math.min(nightNum - 1, NIGHT_SCENARIOS.length - 1)];
    }
    loadNightScenario(nightNum) {
      this.night = nightNum;
      this.phase = "dusk";
      this.nightElapsed = 0;
      this.dawnEvents = [];
      this.decoysOnEdges.clear();
      const scenario = this.getScenario(nightNum);
      this.decoysRemaining = scenario.decoysGranted;
      this.fogEdgeIds = new Set(scenario.fogEdgeIds);
      this.patrols = scenario.patrols.map((p, idx) => ({
        ...p,
        distracted: false,
        sweepPhase: idx * 0.37 % 1
      }));
      for (const st of Object.values(this.stations)) {
        st.flooded = scenario.floodedStationIds.includes(st.id);
        st.backupShelterActive = false;
        st.extraCapacity = 0;
        if (st.lantern === "red") {
          st.lantern = "amber";
        }
      }
      for (const arr of scenario.arrivals) {
        this.groups.push({
          id: arr.id,
          name: arr.name,
          size: arr.size,
          currentNodeId: arr.stationId,
          plannedTargetId: null,
          stamina: arr.stamina,
          maxStamina: 3,
          status: "waiting",
          moveFromId: null,
          moveToId: null,
          moveEdgeId: null,
          moveProgress: 0,
          moveSpeed: 0.22,
          inFog: false,
          retreating: false,
          encounteredPatrol: false,
          stealthBonus: false,
          departureWindow: "early"
        });
      }
      for (const g of this.groups) {
        if (g.status !== "sanctuary") {
          g.status = "waiting";
          g.plannedTargetId = null;
          g.moveFromId = null;
          g.moveToId = null;
          g.moveEdgeId = null;
          g.moveProgress = 0;
          g.retreating = false;
          g.encounteredPatrol = false;
        }
      }
      const firstWaiting = this.groups.find((g) => g.status === "waiting");
      if (firstWaiting) {
        this.selectedStationId = firstWaiting.currentNodeId;
      }
    }
    getSanctuaryCount() {
      return this.groups.filter((g) => g.status === "sanctuary").reduce((acc, g) => acc + g.size, 0);
    }
    getGroupsAtStation(stationId) {
      return this.groups.filter(
        (g) => g.currentNodeId === stationId && g.status !== "moving"
      );
    }
    getStationOccupancy(stationId) {
      return this.getGroupsAtStation(stationId).reduce((sum, g) => sum + g.size, 0);
    }
    getEffectiveCapacity(stationId) {
      const def = getStationDef(stationId);
      const st = this.stations[stationId];
      return def.capacity + (st?.extraCapacity ?? 0);
    }
    getPlannedIncomingCount(stationId) {
      return this.groups.filter((g) => g.status === "waiting" && g.plannedTargetId === stationId).reduce((sum, g) => sum + g.size, 0);
    }
    getPatrolOnEdge(edgeId) {
      return this.patrols.find((p) => p.edgeId === edgeId);
    }
    selectStation(stationId) {
      if (this.screen !== "playing") return;
      if (this.phase === "dusk" && stationId && this.selectedStationId && stationId !== this.selectedStationId) {
        const edge = findEdgeBetween(this.selectedStationId, stationId);
        const waitingHere = this.getGroupsAtStation(this.selectedStationId).filter(
          (g) => g.status === "waiting"
        );
        if (edge && waitingHere.length > 0) {
          const targetGroup = waitingHere.find((g) => g.plannedTargetId === null) ?? waitingHere[0];
          if (this.assignRoute(targetGroup.id, stationId)) {
            return;
          }
        }
      }
      this.selectedStationId = stationId;
      this.emit("sfx", "rustle");
      this.emit("change");
    }
    assignRoute(groupId, targetStationId) {
      if (this.screen !== "playing" || this.phase !== "dusk") return false;
      const group = this.groups.find((g) => g.id === groupId);
      if (!group || group.status !== "waiting") return false;
      if (targetStationId === null) {
        group.plannedTargetId = null;
        this.emit("sfx", "lantern");
        this.emit("change");
        return true;
      }
      const edge = findEdgeBetween(group.currentNodeId, targetStationId);
      if (!edge) return false;
      const originSt = this.stations[group.currentNodeId];
      if (originSt.flooded && edge.isRiverCrossing) {
        const def = getStationDef(group.currentNodeId);
        this.pushCallout(def.nx, def.ny - 0.05, "River Flooded \u2014 Reroute!", "#ffb8b1");
        this.emit("sfx", "patrol");
        return false;
      }
      if (group.stamina <= 0) {
        const def = getStationDef(group.currentNodeId);
        this.pushCallout(def.nx, def.ny - 0.05, "Exhausted \u2014 Share Supplies!", "#ffd98a");
        this.emit("sfx", "patrol");
        return false;
      }
      if (originSt.lantern === "blue") {
        originSt.lantern = "amber";
      }
      group.plannedTargetId = targetStationId;
      this.hasEverPlottedRoute = true;
      this.emit("sfx", edge.isRiverCrossing ? "ferry" : "lantern");
      this.emit("change");
      return true;
    }
    setLanternSignal(stationId, signal) {
      if (this.screen !== "playing" || this.phase !== "dusk") return;
      const st = this.stations[stationId];
      if (!st) return;
      st.lantern = signal;
      if (signal === "blue") {
        for (const g of this.getGroupsAtStation(stationId)) {
          if (g.status === "waiting") g.plannedTargetId = null;
        }
      }
      this.emit("sfx", "lantern");
      this.emit("change");
    }
    toggleLaundrySignal(stationId) {
      if (this.screen !== "playing" || this.phase !== "dusk") return;
      const def = getStationDef(stationId);
      const st = this.stations[stationId];
      if (!def.hasLaundry || !st) return;
      st.laundry = st.laundry === "quilt_safe" ? "coat_warn" : "quilt_safe";
      this.emit("sfx", "rustle");
      this.emit("change");
    }
    setFerryWindow(stationId, window2) {
      if (this.screen !== "playing" || this.phase !== "dusk") return;
      const def = getStationDef(stationId);
      const st = this.stations[stationId];
      if (def.type !== "ferry" || !st) return;
      st.ferryWindow = window2;
      this.emit("sfx", "ferry");
      this.emit("change");
    }
    deployDecoy(edgeId) {
      if (this.screen !== "playing" || this.phase !== "dusk") return false;
      if (this.decoysRemaining <= 0) return false;
      const patrol = this.patrols.find((p) => p.edgeId === edgeId && !p.distracted);
      if (!patrol) return false;
      patrol.distracted = true;
      this.decoysOnEdges.add(edgeId);
      this.decoysRemaining -= 1;
      const edge = ROUTE_EDGES.find((e) => e.id === edgeId);
      if (edge) {
        const a = getStationDef(edge.from);
        const b = getStationDef(edge.to);
        this.pushCallout((a.nx + b.nx) / 2, (a.ny + b.ny) / 2, "Decoy Sent!", "#ffd98a");
      }
      this.emit("sfx", "decoy");
      this.emit("change");
      return true;
    }
    shareSupplies(groupId) {
      if (this.screen !== "playing" || this.phase !== "dusk") return false;
      if (this.supplies <= 0) return false;
      const group = this.groups.find((g) => g.id === groupId);
      if (!group || group.stamina >= group.maxStamina) return false;
      this.supplies -= 1;
      group.stamina = Math.min(group.maxStamina, group.stamina + 2);
      const def = getStationDef(group.currentNodeId);
      this.pushCallout(def.nx, def.ny - 0.05, "+2 Stamina", "#c2ebd0");
      this.emit("sfx", "supply");
      this.emit("change");
      return true;
    }
    activateBackupShelter(stationId) {
      if (this.screen !== "playing" || this.phase !== "dusk") return false;
      const def = getStationDef(stationId);
      const st = this.stations[stationId];
      if (!def.hasBackupShelter || !st || st.backupShelterUsed || this.supplies <= 0) {
        return false;
      }
      this.supplies -= 1;
      st.backupShelterActive = true;
      st.backupShelterUsed = true;
      st.extraCapacity = 3;
      this.pushCallout(def.nx, def.ny - 0.05, "Backup Shelter Open (+3 Cap)", "#c2ebd0");
      this.emit("sfx", "supply");
      this.emit("change");
      return true;
    }
    toggleFastPace() {
      this.fastPace = !this.fastPace;
      this.emit("change");
    }
    beginNightWatch() {
      if (this.screen !== "playing" || this.phase !== "dusk") return;
      this.phase = "night";
      this.nightElapsed = 0;
      this.dawnEvents = [];
      let movingCount = 0;
      for (const g of this.groups) {
        if (g.status !== "waiting") continue;
        const originSt = this.stations[g.currentNodeId];
        if (g.plannedTargetId && originSt.lantern !== "blue") {
          const edge = findEdgeBetween(g.currentNodeId, g.plannedTargetId);
          if (edge) {
            g.status = "moving";
            g.moveFromId = g.currentNodeId;
            g.moveToId = g.plannedTargetId;
            g.moveEdgeId = edge.id;
            g.moveProgress = 0;
            g.inFog = this.fogEdgeIds.has(edge.id);
            g.moveSpeed = g.inFog ? 0.175 : 0.235;
            g.retreating = false;
            g.encounteredPatrol = false;
            g.stealthBonus = originSt.laundry === "coat_warn";
            g.departureWindow = originSt.ferryWindow;
            g.stamina = Math.max(0, g.stamina - 1);
            movingCount += 1;
            continue;
          }
        }
        g.status = "sheltered";
        if (originSt.lantern === "blue" || g.stamina < g.maxStamina) {
          g.stamina = Math.min(g.maxStamina, g.stamina + 1);
        }
      }
      if (movingCount === 0) {
        this.dawnEvents.push({
          kind: "shelter",
          text: "All groups held quietly under cover through the watch."
        });
      }
      this.emit("sfx", "ferry");
      this.emit("change");
    }
    step(dt) {
      if (this.screen !== "playing" || this.paused) return;
      if (this.phase !== "night") return;
      const scaledDt = Math.min(dt, 0.1) * (this.fastPace ? 2 : 1);
      this.nightElapsed += scaledDt;
      for (const p of this.patrols) {
        p.sweepPhase = (p.sweepPhase + scaledDt * 0.35) % 1;
      }
      let anyMoving = false;
      for (const g of this.groups) {
        if (g.status !== "moving" || !g.moveFromId || !g.moveToId || !g.moveEdgeId) {
          continue;
        }
        anyMoving = true;
        if (!g.retreating) {
          g.moveProgress += scaledDt * g.moveSpeed;
          if (!g.encounteredPatrol && g.moveProgress >= 0.46) {
            const patrol = this.patrols.find(
              (p) => p.edgeId === g.moveEdgeId && !p.distracted
            );
            if (patrol) {
              g.encounteredPatrol = true;
              const fromDef = getStationDef(g.moveFromId);
              const toDef = getStationDef(g.moveToId);
              const midX = (fromDef.nx + toDef.nx) / 2;
              const midY = (fromDef.ny + toDef.ny) / 2;
              const timedPastFerry = fromDef.type === "ferry" && patrol.window !== "all" && patrol.window !== g.departureWindow;
              if (g.inFog) {
                this.pushCallout(midX, midY - 0.03, "Hidden in Fog", "#bfe0fa");
                this.dawnEvents.push({
                  kind: "fog",
                  text: `${g.name} slipped unseen past ${patrol.label} beneath thick fog.`
                });
              } else if (timedPastFerry) {
                this.pushCallout(midX, midY - 0.03, "Timed Past Patrol", "#c2ebd0");
                this.dawnEvents.push({
                  kind: "info",
                  text: `${g.name} crossed on the ${g.departureWindow} ferry window, avoiding ${patrol.label}.`
                });
              } else if (g.stealthBonus) {
                this.secrecy = Math.max(0, this.secrecy - 5);
                this.pushCallout(midX, midY - 0.03, "Washline Warning (-5%)", "#ffd98a");
                this.dawnEvents.push({
                  kind: "patrol",
                  text: `Coded laundry warned ${g.name} of ${patrol.label}; they slipped past (-5% Secrecy).`
                });
              } else {
                this.secrecy = Math.max(0, this.secrecy - 20);
                g.retreating = true;
                this.pushCallout(midX, midY - 0.04, "Patrol Alert! Retreating", "#ffb8b1");
                this.emit("sfx", "patrol");
                this.dawnEvents.push({
                  kind: "patrol",
                  text: `${g.name} met ${patrol.label} and retreated safely to ${fromDef.name} (-20% Secrecy).`
                });
              }
            }
          }
          if (g.moveProgress >= 1) {
            this.completeArrival(g);
          }
        } else {
          g.moveProgress -= scaledDt * (g.moveSpeed * 1.2);
          if (g.moveProgress <= 0) {
            g.moveProgress = 0;
            g.status = "sheltered";
            g.plannedTargetId = null;
            g.moveFromId = null;
            g.moveToId = null;
            g.moveEdgeId = null;
          }
        }
      }
      if (!anyMoving && this.nightElapsed >= 1.2) {
        this.finishNight();
      } else if (this.nightElapsed >= this.nightDuration && !anyMoving) {
        this.finishNight();
      }
    }
    completeArrival(g) {
      const destId = g.moveToId;
      const destDef = getStationDef(destId);
      const destSt = this.stations[destId];
      g.currentNodeId = destId;
      g.plannedTargetId = null;
      g.moveFromId = null;
      g.moveToId = null;
      g.moveEdgeId = null;
      g.moveProgress = 0;
      if (destDef.type === "sanctuary") {
        g.status = "sanctuary";
        this.score += g.size * 150;
        this.pushCallout(destDef.nx, destDef.ny - 0.05, `${g.name}: Sanctuary!`, "#ffd98a");
        this.emit("sfx", "sanctuary");
        this.dawnEvents.push({
          kind: "sanctuary",
          text: `${g.name} (${g.size}) reached ${destDef.name} safely!`
        });
        return;
      }
      g.status = "sheltered";
      this.score += g.size * 35;
      if (destDef.type === "church" && destSt.bookDropAvailable) {
        destSt.bookDropAvailable = false;
        this.supplies += 2;
        g.stamina = Math.min(g.maxStamina, g.stamina + 1);
        this.pushCallout(destDef.nx, destDef.ny - 0.05, "+2 Book-Drop Supplies", "#c2ebd0");
        this.emit("sfx", "supply");
        this.dawnEvents.push({
          kind: "supply",
          text: `${g.name} retrieved the hidden book drop at ${destDef.name} (+2 Supplies).`
        });
      } else {
        this.dawnEvents.push({
          kind: "info",
          text: `${g.name} arrived safely at ${destDef.name}.`
        });
      }
      const occ = this.getStationOccupancy(destId);
      const cap = this.getEffectiveCapacity(destId);
      if (occ > cap) {
        if (destSt.lantern === "red" && destDef.hasBackupShelter) {
          this.pushCallout(destDef.nx, destDef.ny - 0.06, "Diverted to Backup Shelter", "#bfe0fa");
        } else {
          this.secrecy = Math.max(0, this.secrecy - 10);
          this.pushCallout(destDef.nx, destDef.ny - 0.06, "Over Capacity (-10%)", "#ffb8b1");
          this.emit("sfx", "patrol");
          this.dawnEvents.push({
            kind: "shelter",
            text: `${destDef.name} exceeded shelter capacity (${occ}/${cap}), raising suspicion (-10% Secrecy).`
          });
        }
      }
    }
    finishNight() {
      const sanctuaryCount = this.getSanctuaryCount();
      if (this.secrecy <= 0) {
        this.screen = "gameover";
        this.victory = false;
        this.endReason = "Patrol alerts compromised the network secrecy. Regroup at dusk and coordinate decoys and fog cover.";
        this.emit("gameover", false);
        this.emit("change");
        return;
      }
      if (sanctuaryCount >= TOTAL_TRAVELERS) {
        this.screen = "gameover";
        this.victory = true;
        this.score += this.secrecy * 5 + this.supplies * 40 + (MAX_NIGHTS - this.night) * 120;
        this.endReason = `All ${TOTAL_TRAVELERS} travelers reached northern and Canadian sanctuaries safely in ${this.night} nights with ${this.secrecy}% secrecy preserved.`;
        this.emit("sfx", "sanctuary");
        this.emit("gameover", true);
        this.emit("change");
        return;
      }
      if (this.night >= MAX_NIGHTS) {
        this.screen = "gameover";
        this.victory = false;
        this.endReason = `Dawn broke after Night ${MAX_NIGHTS} with ${TOTAL_TRAVELERS - sanctuaryCount} traveler(s) still south of the border. Plan northward routes each night to reach sanctuary in time.`;
        this.emit("gameover", false);
        this.emit("change");
        return;
      }
      this.phase = "dawn";
      this.emit("dawn");
      this.emit("change");
    }
    advanceToNextDusk() {
      if (this.screen !== "playing" || this.phase !== "dawn") return;
      this.loadNightScenario(this.night + 1);
      this.emit("sfx", "rustle");
      this.emit("change");
    }
    getNight1GuideText() {
      if (this.screen !== "playing" || this.night !== 1 || this.phase !== "dusk") {
        return null;
      }
      const waiting = this.groups.filter((g) => g.status === "waiting");
      const plotted = waiting.filter((g) => g.plannedTargetId !== null);
      if (!this.hasEverPlottedRoute && plotted.length === 0) {
        return "Step 1: Cedar Creek is selected. Tap Old Oak Chapel (in fog) or Bramble Mill to plot tonight\u2019s northward route.";
      }
      if (plotted.length < waiting.length) {
        const nextGroup = waiting.find((g) => g.plannedTargetId === null);
        const stName = nextGroup ? getStationDef(nextGroup.currentNodeId).name : "Pine Hollow";
        return `Step 2: Tap ${stName} to plot a route for ${nextGroup?.name ?? "the second group"} (or place a Decoy on the patrolled road).`;
      }
      return "Step 3: Routes plotted! Tap Begin Night Watch to guide travelers north under the stars.";
    }
    getSnapshot() {
      const sel = this.selectedStationId ? getStationDef(this.selectedStationId) : WAYSTATIONS[0];
      return {
        screen: this.screen,
        phase: this.phase,
        night: this.night,
        maxNights: MAX_NIGHTS,
        score: this.score,
        lives: Math.max(0, Math.ceil(this.secrecy / 20)),
        secrecy: this.secrecy,
        supplies: this.supplies,
        decoysRemaining: this.decoysRemaining,
        sanctuaryCount: this.getSanctuaryCount(),
        totalTravelers: TOTAL_TRAVELERS,
        selectedStationId: this.selectedStationId,
        victory: this.victory,
        endReason: this.endReason,
        nightElapsed: this.nightElapsed,
        nightDuration: this.nightDuration,
        fastPace: this.fastPace,
        player: { x: sel.nx, y: sel.ny }
      };
    }
    getOutgoingForStation(stationId) {
      return getOutgoingEdges(stationId);
    }
    pushCallout(nx, ny, text, color) {
      this.emit("callout", {
        id: this.nextCalloutId++,
        nx,
        ny,
        text,
        color,
        createdAt: performance.now()
      });
    }
  };

  // src/ui.ts
  var RelayUI = class {
    sim;
    audio;
    bestRecord;
    hudBar = document.getElementById("hud-bar");
    hudNightVal = document.getElementById("hud-night-val");
    hudPhaseVal = document.getElementById("hud-phase-val");
    hudSanctuaryVal = document.getElementById("hud-sanctuary-val");
    hudSecrecyVal = document.getElementById("hud-secrecy-val");
    hudSuppliesVal = document.getElementById("hud-supplies-val");
    hudDecoysVal = document.getElementById("hud-decoys-val");
    dispatchPanel = document.getElementById("dispatch-panel");
    dispatchContent = document.getElementById("dispatch-content");
    bottomBar = document.getElementById("bottom-bar");
    guideBanner = document.getElementById("guide-banner");
    guideText = document.getElementById("guide-text");
    btnAdvance = document.getElementById("btn-advance");
    btnSpeed = document.getElementById("btn-speed");
    titleScreen = document.getElementById("title-screen");
    titleBestRow = document.getElementById("title-best-row");
    titleBestVal = document.getElementById("title-best-val");
    btnStart = document.getElementById("btn-start");
    dawnModal = document.getElementById("dawn-modal");
    dawnEyebrow = document.getElementById("dawn-eyebrow");
    dawnTitle = document.getElementById("dawn-title");
    dawnEvents = document.getElementById("dawn-events");
    dawnForecast = document.getElementById("dawn-forecast");
    btnNextDusk = document.getElementById("btn-next-dusk");
    endModal = document.getElementById("end-modal");
    endEmblem = document.getElementById("end-emblem");
    endEyebrow = document.getElementById("end-eyebrow");
    endTitle = document.getElementById("end-title");
    endSummary = document.getElementById("end-summary");
    endStats = document.getElementById("end-stats");
    btnRestart = document.getElementById("btn-restart");
    helpModal = document.getElementById("help-modal");
    btnHelp = document.getElementById("btn-help");
    btnCloseHelp = document.getElementById("btn-close-help");
    btnMute = document.getElementById("btn-mute");
    constructor(sim, audio, bestRecord) {
      this.sim = sim;
      this.audio = audio;
      this.bestRecord = bestRecord;
      this.bindStaticButtons();
      this.sim.on("change", () => this.render());
      this.render();
    }
    setBestRecord(record) {
      this.bestRecord = record;
      this.renderTitleBest();
    }
    bindStaticButtons() {
      this.btnStart.addEventListener("click", () => {
        void this.audio.unlockAndStartBgm();
        this.sim.startNewCampaign();
      });
      this.btnAdvance.addEventListener("click", () => {
        void this.audio.unlockAndStartBgm();
        if (this.sim.phase === "dusk") {
          this.sim.beginNightWatch();
        }
      });
      this.btnSpeed.addEventListener("click", () => {
        this.sim.toggleFastPace();
      });
      this.btnNextDusk.addEventListener("click", () => {
        this.sim.advanceToNextDusk();
      });
      this.btnRestart.addEventListener("click", () => {
        void this.audio.unlockAndStartBgm();
        this.sim.startNewCampaign();
      });
      this.btnHelp.addEventListener("click", () => {
        this.helpModal.classList.remove("hidden");
      });
      this.btnCloseHelp.addEventListener("click", () => {
        this.helpModal.classList.add("hidden");
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "\u2715" : "\u266A";
        this.btnMute.setAttribute("aria-pressed", String(muted));
      });
    }
    renderTitleBest() {
      if (this.bestRecord.victories > 0) {
        this.titleBestRow.classList.remove("hidden");
        this.titleBestVal.textContent = `${this.bestRecord.bestScore} pts (${this.bestRecord.bestNights} nights)`;
      } else {
        this.titleBestRow.classList.add("hidden");
      }
    }
    render() {
      const snap = this.sim.getSnapshot();
      const isTitle = snap.screen === "title";
      const isPlaying = snap.screen === "playing";
      const isGameOver = snap.screen === "gameover";
      this.titleScreen.classList.toggle("hidden", !isTitle);
      this.hudBar.classList.toggle("hidden", !isPlaying);
      this.dispatchPanel.classList.toggle("hidden", !isPlaying);
      this.bottomBar.classList.toggle("hidden", !isPlaying);
      this.dawnModal.classList.toggle("hidden", !(isPlaying && snap.phase === "dawn"));
      this.endModal.classList.toggle("hidden", !isGameOver);
      this.btnMute.textContent = this.audio.isMuted() ? "\u2715" : "\u266A";
      this.renderTitleBest();
      if (isPlaying) {
        this.renderHud();
        this.renderDispatchPanel();
        this.renderBottomBar();
        if (snap.phase === "dawn") {
          this.renderDawnReport();
        }
      } else if (isGameOver) {
        this.renderEndScreen();
      }
    }
    renderHud() {
      const snap = this.sim.getSnapshot();
      this.hudNightVal.textContent = `Night ${snap.night} / ${snap.maxNights}`;
      this.hudPhaseVal.textContent = snap.phase === "dusk" ? "Dusk Planning" : snap.phase === "night" ? "Night Watch" : "Dawn Report";
      this.hudSanctuaryVal.textContent = `${snap.sanctuaryCount} / ${snap.totalTravelers}`;
      this.hudSecrecyVal.textContent = `${snap.secrecy}%`;
      this.hudSecrecyVal.style.color = snap.secrecy <= 30 ? "#ffb8b1" : snap.secrecy <= 60 ? "#ffd98a" : "#f3e9d6";
      this.hudSuppliesVal.textContent = String(snap.supplies);
      this.hudDecoysVal.textContent = String(snap.decoysRemaining);
    }
    renderBottomBar() {
      const guide = this.sim.getNight1GuideText();
      if (guide) {
        this.guideBanner.classList.remove("hidden");
        this.guideText.textContent = guide;
      } else {
        this.guideBanner.classList.add("hidden");
      }
      if (this.sim.phase === "dusk") {
        this.btnAdvance.disabled = false;
        this.btnAdvance.textContent = "Begin Night Watch";
        this.btnSpeed.classList.add("hidden");
      } else if (this.sim.phase === "night") {
        this.btnAdvance.disabled = true;
        this.btnAdvance.textContent = "Watch in Progress\u2026";
        this.btnSpeed.classList.remove("hidden");
        this.btnSpeed.classList.toggle("active", this.sim.fastPace);
        this.btnSpeed.textContent = this.sim.fastPace ? "2\xD7 Pace (On)" : "2\xD7 Pace";
      }
    }
    renderDispatchPanel() {
      const stationId = this.sim.selectedStationId;
      if (!stationId) {
        this.renderOverviewDispatch();
        return;
      }
      const def = getStationDef(stationId);
      const st = this.sim.stations[stationId];
      const groupsHere = this.sim.getGroupsAtStation(stationId);
      const occ = this.sim.getStationOccupancy(stationId);
      const cap = this.sim.getEffectiveCapacity(stationId);
      const incoming = this.sim.getPlannedIncomingCount(stationId);
      const outgoing = this.sim.getOutgoingForStation(stationId);
      const isDusk = this.sim.phase === "dusk";
      const typeLabel = def.type === "sanctuary" ? "Northern Sanctuary" : def.type === "church" ? "Rural Church" : def.type === "ferry" ? "River-Ferry Dock" : "Safe-House Waystation";
      let html = `
      <p class="dispatch-eyebrow">${typeLabel}</p>
      <h3 class="dispatch-title">${def.name}</h3>
      <div class="dispatch-meta">
        <span class="tag-badge">Shelter ${occ}/${cap}${incoming > 0 ? ` (+${incoming})` : ""}</span>
        ${st.flooded ? '<span class="tag-badge tag-warn">Sudden River Rise</span>' : ""}
        ${st.bookDropAvailable ? '<span class="tag-badge tag-good">Book Drop (+2)</span>' : ""}
        ${st.backupShelterActive ? '<span class="tag-badge tag-info">Backup Open</span>' : ""}
      </div>
      <p class="dispatch-desc">${def.lore}</p>
    `;
      if (groupsHere.length > 0 && def.type !== "sanctuary") {
        html += `<div class="dispatch-section"><h4>Travelers Present</h4>`;
        for (const grp of groupsHere) {
          html += `
          <div class="group-card">
            <div class="group-card-head">
              <span class="group-name">${grp.name} (${grp.size})</span>
              <span class="group-stamina">Stamina ${grp.stamina}/${grp.maxStamina}</span>
            </div>
        `;
          if (isDusk && grp.status === "waiting") {
            if (grp.stamina < grp.maxStamina) {
              html += `
              <button class="chip-btn" data-action="supply" data-group="${grp.id}" ${this.sim.supplies <= 0 ? "disabled" : ""}>
                Share Blankets &amp; Rations (+2 Stamina)
              </button>
            `;
            }
            html += `<div class="route-list">`;
            for (const { edge, targetId } of outgoing) {
              const targetDef = getStationDef(targetId);
              const patrol = this.sim.getPatrolOnEdge(edge.id);
              const isFog = this.sim.fogEdgeIds.has(edge.id);
              const isSelected = grp.plannedTargetId === targetId;
              const blockedByFlood = st.flooded && edge.isRiverCrossing;
              let badge = "";
              if (blockedByFlood) {
                badge = '<span class="route-badge tag-warn">Flooded</span>';
              } else if (patrol && !patrol.distracted) {
                const winTag = patrol.window === "all" ? "Patrol" : `${patrol.window} Patrol`;
                badge = `<span class="route-badge tag-warn">${winTag}</span>`;
              } else if (patrol && patrol.distracted) {
                badge = '<span class="route-badge tag-info">Decoyed</span>';
              } else if (isFog) {
                badge = '<span class="route-badge tag-info">Fog Cover</span>';
              } else if (targetDef.type === "sanctuary") {
                badge = '<span class="route-badge tag-good">Sanctuary \u2605</span>';
              }
              html += `
              <button class="route-btn ${isSelected ? "selected" : ""}" data-action="route" data-group="${grp.id}" data-target="${targetId}" ${blockedByFlood ? "disabled" : ""}>
                <span>\u2192 ${targetDef.name}</span>
                ${badge}
              </button>
            `;
            }
            html += `
            <button class="route-btn ${grp.plannedTargetId === null ? "selected" : ""}" data-action="route" data-group="${grp.id}" data-target="">
              <span>Hold &amp; Rest Here (+1 Stamina)</span>
            </button>
          </div>`;
          }
          html += `</div>`;
        }
        html += `</div>`;
      }
      if (def.type !== "sanctuary") {
        html += `
        <div class="dispatch-section">
          <h4>Coded Lantern Signal</h4>
          <div class="btn-row">
            <button class="chip-btn ${st.lantern === "amber" ? "active-amber" : ""}" data-action="lantern" data-val="amber" ${!isDusk ? "disabled" : ""}>Amber \xB7 Go</button>
            <button class="chip-btn ${st.lantern === "blue" ? "active-blue" : ""}" data-action="lantern" data-val="blue" ${!isDusk ? "disabled" : ""}>Blue \xB7 Hold</button>
            <button class="chip-btn ${st.lantern === "red" ? "active-red" : ""}" data-action="lantern" data-val="red" ${!isDusk ? "disabled" : ""}>Red \xB7 Shutter</button>
          </div>
        </div>
      `;
      }
      if (def.type === "ferry") {
        html += `
        <div class="dispatch-section">
          <h4>River-Ferry Timetable</h4>
          <p class="dispatch-desc">Choose crossing window opposite riverbank patrols.</p>
          <div class="btn-row">
            <button class="chip-btn ${st.ferryWindow === "early" ? "active-amber" : ""}" data-action="ferry" data-val="early" ${!isDusk ? "disabled" : ""}>Early Dusk</button>
            <button class="chip-btn ${st.ferryWindow === "late" ? "active-blue" : ""}" data-action="ferry" data-val="late" ${!isDusk ? "disabled" : ""}>Late Night</button>
          </div>
        </div>
      `;
      }
      if (def.hasLaundry) {
        const isWarn = st.laundry === "coat_warn";
        html += `
        <div class="dispatch-section">
          <h4>Coded Washline Signal</h4>
          <button class="chip-btn ${isWarn ? "active-amber" : ""}" data-action="laundry" ${!isDusk ? "disabled" : ""}>
            ${isWarn ? "Dark Coat \xB7 Patrol Warning Active" : "Star Quilt \xB7 Hang Patrol Warning"}
          </button>
        </div>
      `;
      }
      if (def.hasBackupShelter && !st.backupShelterUsed) {
        html += `
        <div class="dispatch-section">
          <h4>Emergency Backup Shelter</h4>
          <button class="chip-btn" data-action="backup" ${!isDusk || this.sim.supplies <= 0 ? "disabled" : ""}>
            Open Backup Shelter (+3 Cap, 1 Supply)
          </button>
        </div>
      `;
      }
      const adjacentPatrols = outgoing.map((o) => ({ edge: o.edge, patrol: this.sim.getPatrolOnEdge(o.edge.id) })).filter((item) => item.patrol && !item.patrol.distracted);
      if (adjacentPatrols.length > 0 && isDusk) {
        html += `<div class="dispatch-section"><h4>Decoy Schedule (${this.sim.decoysRemaining} left)</h4>`;
        for (const { edge, patrol } of adjacentPatrols) {
          if (!patrol) continue;
          html += `
          <button class="chip-btn" data-action="decoy" data-edge="${edge.id}" ${this.sim.decoysRemaining <= 0 ? "disabled" : ""}>
            Send Decoy \u2192 ${patrol.label}
          </button>
        `;
        }
        html += `</div>`;
      }
      const scenario = this.sim.getScenario();
      html += `
      <div class="dispatch-section">
        <h4>Night ${scenario.night} Forecast</h4>
        <p class="dispatch-desc">${scenario.forecast}</p>
      </div>
    `;
      this.dispatchContent.innerHTML = html;
      this.wireDispatchActions(stationId);
    }
    renderOverviewDispatch() {
      const scenario = this.sim.getScenario();
      const activePatrols = this.sim.patrols.filter((p) => !p.distracted);
      let html = `
      <p class="dispatch-eyebrow">Night ${scenario.night} Dispatch</p>
      <h3 class="dispatch-title">${scenario.title}</h3>
      <p class="dispatch-desc">${scenario.forecast}</p>
    `;
      if (activePatrols.length > 0 && this.sim.phase === "dusk") {
        html += `<div class="dispatch-section"><h4>Active Patrols</h4>`;
        for (const p of activePatrols) {
          const e = ROUTE_EDGES.find((ed) => ed.id === p.edgeId);
          const label = e ? `${getStationDef(e.from).name} \u2192 ${getStationDef(e.to).name}` : p.label;
          html += `
          <button class="chip-btn" data-action="decoy" data-edge="${p.edgeId}" ${this.sim.decoysRemaining <= 0 ? "disabled" : ""}>
            Decoy: ${label}
          </button>
        `;
        }
        html += `</div>`;
      }
      this.dispatchContent.innerHTML = html;
      this.wireDispatchActions("");
    }
    wireDispatchActions(stationId) {
      this.dispatchContent.querySelectorAll("button[data-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const action = btn.dataset.action;
          if (action === "route") {
            const groupId = btn.dataset.group ?? "";
            const target = btn.dataset.target || null;
            this.sim.assignRoute(groupId, target);
          } else if (action === "lantern" && stationId) {
            this.sim.setLanternSignal(stationId, btn.dataset.val);
          } else if (action === "ferry" && stationId) {
            this.sim.setFerryWindow(stationId, btn.dataset.val);
          } else if (action === "laundry" && stationId) {
            this.sim.toggleLaundrySignal(stationId);
          } else if (action === "supply") {
            this.sim.shareSupplies(btn.dataset.group ?? "");
          } else if (action === "backup" && stationId) {
            this.sim.activateBackupShelter(stationId);
          } else if (action === "decoy") {
            this.sim.deployDecoy(btn.dataset.edge ?? "");
          }
        });
      });
    }
    renderDawnReport() {
      const nextScenario = this.sim.getScenario(this.sim.night + 1);
      this.dawnEyebrow.textContent = `Dawn Report \xB7 Night ${this.sim.night}`;
      this.dawnTitle.textContent = `${this.sim.getSanctuaryCount()} / ${this.sim.getSnapshot().totalTravelers} Travelers in Sanctuary`;
      this.dawnEvents.innerHTML = this.sim.dawnEvents.map((ev) => `<li>${ev.text}</li>`).join("");
      this.dawnForecast.innerHTML = `<strong>Next Dusk (Night ${nextScenario.night} \u2014 ${nextScenario.title}):</strong> ${nextScenario.forecast}`;
    }
    renderEndScreen() {
      const snap = this.sim.getSnapshot();
      this.endEmblem.textContent = snap.victory ? "\u2605" : "\u25D0";
      this.endEyebrow.textContent = snap.victory ? "Dawn Over the Border" : "Watch Interrupted";
      this.endTitle.textContent = snap.victory ? "All Travelers Reached Sanctuary" : "Network Compromised";
      this.endSummary.textContent = snap.endReason;
      this.endStats.innerHTML = `
      <div class="stat-box">
        <span class="stat-box-label">Sanctuary</span>
        <span class="stat-box-val">${snap.sanctuaryCount}/${snap.totalTravelers}</span>
      </div>
      <div class="stat-box">
        <span class="stat-box-label">Secrecy</span>
        <span class="stat-box-val">${snap.secrecy}%</span>
      </div>
      <div class="stat-box">
        <span class="stat-box-label">Score</span>
        <span class="stat-box-val">${snap.score}</span>
      </div>
    `;
    }
  };

  // src/main.ts
  var DEFAULT_BEST = {
    bestScore: 0,
    bestNights: 5,
    victories: 0
  };
  async function boot() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const audio = new RelayAudio();
    const sim = new RelaySimulation();
    let bestRecord = await loadState("north_star_relay_best", DEFAULT_BEST);
    if (!bestRecord || typeof bestRecord !== "object") {
      bestRecord = { ...DEFAULT_BEST };
    }
    const ui = new RelayUI(sim, audio, bestRecord);
    sim.on("sfx", (kind) => audio.playSfx(kind));
    sim.on("gameover", async (victory) => {
      if (victory) {
        const snap = sim.getSnapshot();
        const updated = {
          bestScore: Math.max(bestRecord.bestScore, snap.score),
          bestNights: Math.min(bestRecord.bestNights, snap.night),
          victories: bestRecord.victories + 1
        };
        bestRecord = updated;
        ui.setBestRecord(updated);
        await saveState("north_star_relay_best", updated);
      }
    });
    const mapScene = new MapScene();
    mapScene.bindSimulation(sim);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "phaser-container",
      backgroundColor: "#0b1020",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scene: [mapScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (ev) => {
      ev.preventDefault();
    });
    window.addEventListener("keydown", (ev) => {
      if (ev.code === "Space" || ev.code === "Enter") {
        if (sim.screen === "playing" && sim.phase === "dusk") {
          ev.preventDefault();
          void audio.unlockAndStartBgm();
          sim.beginNightWatch();
        } else if (sim.screen === "playing" && sim.phase === "dawn") {
          ev.preventDefault();
          sim.advanceToNextDusk();
        }
      } else if (ev.code === "KeyM") {
        audio.toggleMute();
        ui.render();
      }
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const stepDt = 1 / 60;
        const steps = Math.max(1, Math.round(seconds / stepDt));
        for (let i = 0; i < steps; i++) {
          sim.step(stepDt);
        }
      },
      pause() {
        sim.paused = true;
      },
      resume() {
        sim.paused = false;
      },
      startGame() {
        sim.startNewCampaign();
      },
      selectStation(stationId) {
        sim.selectStation(stationId);
      },
      beginNightWatch() {
        sim.beginNightWatch();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWhQUGc3RC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL21hcERhdGEudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBSZWxheUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IFJlbGF5U2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBSZWxheVVJIH0gZnJvbSAnLi91aSc7XG5pbXBvcnQgdHlwZSB7IEJlc3RSZWNvcmQgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgREVGQVVMVF9CRVNUOiBCZXN0UmVjb3JkID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIGJlc3ROaWdodHM6IDUsXG4gIHZpY3RvcmllczogMFxufTtcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gV2FpdCBmb3IgYnVuZGxlZCBTcGVjdHJhbCBmb250IGJlZm9yZSBDYW52YXMgdGV4dCBkcmF3c1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gUHJvY2VlZCBjbGVhbmx5XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgUmVsYXlBdWRpbygpO1xuICBjb25zdCBzaW0gPSBuZXcgUmVsYXlTaW11bGF0aW9uKCk7XG5cbiAgbGV0IGJlc3RSZWNvcmQgPSBhd2FpdCBsb2FkU3RhdGU8QmVzdFJlY29yZD4oJ25vcnRoX3N0YXJfcmVsYXlfYmVzdCcsIERFRkFVTFRfQkVTVCk7XG4gIGlmICghYmVzdFJlY29yZCB8fCB0eXBlb2YgYmVzdFJlY29yZCAhPT0gJ29iamVjdCcpIHtcbiAgICBiZXN0UmVjb3JkID0geyAuLi5ERUZBVUxUX0JFU1QgfTtcbiAgfVxuXG4gIGNvbnN0IHVpID0gbmV3IFJlbGF5VUkoc2ltLCBhdWRpbywgYmVzdFJlY29yZCk7XG5cbiAgc2ltLm9uKCdzZngnLCAoa2luZCkgPT4gYXVkaW8ucGxheVNmeChraW5kKSk7XG4gIHNpbS5vbignZ2FtZW92ZXInLCBhc3luYyAodmljdG9yeSkgPT4ge1xuICAgIGlmICh2aWN0b3J5KSB7XG4gICAgICBjb25zdCBzbmFwID0gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgICBjb25zdCB1cGRhdGVkOiBCZXN0UmVjb3JkID0ge1xuICAgICAgICBiZXN0U2NvcmU6IE1hdGgubWF4KGJlc3RSZWNvcmQuYmVzdFNjb3JlLCBzbmFwLnNjb3JlKSxcbiAgICAgICAgYmVzdE5pZ2h0czogTWF0aC5taW4oYmVzdFJlY29yZC5iZXN0TmlnaHRzLCBzbmFwLm5pZ2h0KSxcbiAgICAgICAgdmljdG9yaWVzOiBiZXN0UmVjb3JkLnZpY3RvcmllcyArIDFcbiAgICAgIH07XG4gICAgICBiZXN0UmVjb3JkID0gdXBkYXRlZDtcbiAgICAgIHVpLnNldEJlc3RSZWNvcmQodXBkYXRlZCk7XG4gICAgICBhd2FpdCBzYXZlU3RhdGUoJ25vcnRoX3N0YXJfcmVsYXlfYmVzdCcsIHVwZGF0ZWQpO1xuICAgIH1cbiAgfSk7XG5cbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcbiAgbWFwU2NlbmUuYmluZFNpbXVsYXRpb24oc2ltKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdwaGFzZXItY29udGFpbmVyJyxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMGIxMDIwJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0XG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICAgIGFudGlhbGlhczogdHJ1ZVxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV1cbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGV2KSA9PiB7XG4gICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGV2KSA9PiB7XG4gICAgaWYgKGV2LmNvZGUgPT09ICdTcGFjZScgfHwgZXYuY29kZSA9PT0gJ0VudGVyJykge1xuICAgICAgaWYgKHNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiBzaW0ucGhhc2UgPT09ICdkdXNrJykge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHNpbS5iZWdpbk5pZ2h0V2F0Y2goKTtcbiAgICAgIH0gZWxzZSBpZiAoc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHNpbS5waGFzZSA9PT0gJ2Rhd24nKSB7XG4gICAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNpbS5hZHZhbmNlVG9OZXh0RHVzaygpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoZXYuY29kZSA9PT0gJ0tleU0nKSB7XG4gICAgICBhdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB1aS5yZW5kZXIoKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIERldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGluc3BlY3Rpb25cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcER0ID0gMSAvIDYwO1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgLyBzdGVwRHQpKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChzdGVwRHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZSgpIHtcbiAgICAgIHNpbS5zdGFydE5ld0NhbXBhaWduKCk7XG4gICAgfSxcbiAgICBzZWxlY3RTdGF0aW9uKHN0YXRpb25JZDogc3RyaW5nIHwgbnVsbCkge1xuICAgICAgc2ltLnNlbGVjdFN0YXRpb24oc3RhdGlvbklkKTtcbiAgICB9LFxuICAgIGJlZ2luTmlnaHRXYXRjaCgpIHtcbiAgICAgIHNpbS5iZWdpbk5pZ2h0V2F0Y2goKTtcbiAgICB9XG4gIH07XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2luZCA9XG4gIHwgJ2xhbnRlcm4nXG4gIHwgJ3J1c3RsZSdcbiAgfCAnZmVycnknXG4gIHwgJ3BhdHJvbCdcbiAgfCAnc2FuY3R1YXJ5J1xuICB8ICdzdXBwbHknXG4gIHwgJ2RlY295JztcblxuZXhwb3J0IGNsYXNzIFJlbGF5QXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjU1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdub3J0aF9zdGFyX3JlbGF5X211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDVcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyB1bmxvY2tBbmRTdGFydEJnbSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkge1xuICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoeyBiZ206ICdhc3NldHMvYXVkaW8vdHdpbGlnaHRfdGhlbWUubXAzJyB9KTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBGYWxsYmFjayBzaWxlbnRseSBpZiBhdWRpbyBmZXRjaCBmYWlscyBpbiBvZmZsaW5lIHRlc3RcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgcGxheVNmeChraW5kOiBTZnhLaW5kKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubWFuYWdlci5pc011dGVkKCkpIHJldHVybjtcbiAgICBjb25zdCBjdHggPSB0aGlzLm1hbmFnZXIuY29udGV4dDtcbiAgICBjb25zdCBkZXN0ID0gdGhpcy5tYW5hZ2VyLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIWRlc3QpIHJldHVybjtcbiAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgY3R4LnJlc3VtZSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG5cbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgc3dpdGNoIChraW5kKSB7XG4gICAgICBjYXNlICdsYW50ZXJuJzpcbiAgICAgICAgdGhpcy5zeW50aExhbnRlcm5DbGljayhjdHgsIGRlc3QsIG5vdyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAncnVzdGxlJzpcbiAgICAgICAgdGhpcy5zeW50aE1hcFJ1c3RsZShjdHgsIGRlc3QsIG5vdyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZmVycnknOlxuICAgICAgICB0aGlzLnN5bnRoRmVycnlCZWxsKGN0eCwgZGVzdCwgbm93KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdwYXRyb2wnOlxuICAgICAgICB0aGlzLnN5bnRoUGF0cm9sQWxlcnQoY3R4LCBkZXN0LCBub3cpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3NhbmN0dWFyeSc6XG4gICAgICAgIHRoaXMuc3ludGhTYW5jdHVhcnlDaG9yZChjdHgsIGRlc3QsIG5vdyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnc3VwcGx5JzpcbiAgICAgICAgdGhpcy5zeW50aFN1cHBseUNoaW1lKGN0eCwgZGVzdCwgbm93KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdkZWNveSc6XG4gICAgICAgIHRoaXMuc3ludGhEZWNveUZsYXJlKGN0eCwgZGVzdCwgbm93KTtcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW50aExhbnRlcm5DbGljayhjdHg6IEF1ZGlvQ29udGV4dCwgZGVzdDogR2Fpbk5vZGUsIHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNjIwLCB0KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMzQwLCB0ICsgMC4wNyk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMjIsIHQpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4wODUpO1xuICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChkZXN0KTtcbiAgICBvc2Muc3RhcnQodCk7XG4gICAgb3NjLnN0b3AodCArIDAuMDkpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW50aE1hcFJ1c3RsZShjdHg6IEF1ZGlvQ29udGV4dCwgZGVzdDogR2Fpbk5vZGUsIHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGJ1ZmZlclNpemUgPSBNYXRoLmZsb29yKGN0eC5zYW1wbGVSYXRlICogMC4xMSk7XG4gICAgY29uc3QgYnVmZmVyID0gY3R4LmNyZWF0ZUJ1ZmZlcigxLCBidWZmZXJTaXplLCBjdHguc2FtcGxlUmF0ZSk7XG4gICAgY29uc3QgZGF0YSA9IGJ1ZmZlci5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGJ1ZmZlclNpemU7IGkrKykge1xuICAgICAgZGF0YVtpXSA9IChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogKDEgLSBpIC8gYnVmZmVyU2l6ZSk7XG4gICAgfVxuICAgIGNvbnN0IHNyYyA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBzcmMuYnVmZmVyID0gYnVmZmVyO1xuICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxNDAwLCB0KTtcbiAgICBmaWx0ZXIuUS5zZXRWYWx1ZUF0VGltZSgxLjIsIHQpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE4LCB0KTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMTEpO1xuICAgIHNyYy5jb25uZWN0KGZpbHRlcik7XG4gICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGRlc3QpO1xuICAgIHNyYy5zdGFydCh0KTtcbiAgfVxuXG4gIHByaXZhdGUgc3ludGhGZXJyeUJlbGwoY3R4OiBBdWRpb0NvbnRleHQsIGRlc3Q6IEdhaW5Ob2RlLCB0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBmcmVxcyA9IFs1MjMuMjUsIDEwNDYuNSwgMTU2OF07XG4gICAgZnJlcXMuZm9yRWFjaCgoZiwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZiwgdCk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNiAvIChpZHggKyAxKSwgdCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuNjUgLyAoaWR4ICsgMSkpO1xuICAgICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoZGVzdCk7XG4gICAgICBvc2Muc3RhcnQodCk7XG4gICAgICBvc2Muc3RvcCh0ICsgMC43KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3ludGhQYXRyb2xBbGVydChjdHg6IEF1ZGlvQ29udGV4dCwgZGVzdDogR2Fpbk5vZGUsIHQ6IG51bWJlcik6IHZvaWQge1xuICAgIFswLCAwLjE2XS5mb3JFYWNoKChvZmZzZXQpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTk2LCB0ICsgb2Zmc2V0KTtcbiAgICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgxNDYuOCwgdCArIG9mZnNldCArIDAuMTIpO1xuICAgICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgZmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDUyMCwgdCArIG9mZnNldCk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4yMiwgdCArIG9mZnNldCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIG9mZnNldCArIDAuMTQpO1xuICAgICAgb3NjLmNvbm5lY3QoZmlsdGVyKTtcbiAgICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGRlc3QpO1xuICAgICAgb3NjLnN0YXJ0KHQgKyBvZmZzZXQpO1xuICAgICAgb3NjLnN0b3AodCArIG9mZnNldCArIDAuMTUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW50aFNhbmN0dWFyeUNob3JkKGN0eDogQXVkaW9Db250ZXh0LCBkZXN0OiBHYWluTm9kZSwgdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgbm90ZXMgPSBbMjkzLjY2LCA0NDAsIDU4Ny4zMywgNzM5Ljk5XTsgLy8gRCBtYWpvciB3YXJtIGNob3JkXG4gICAgbm90ZXMuZm9yRWFjaCgoZnJlcSwgaSkgPT4ge1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCB0ICsgaSAqIDAuMDU1KTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgdCArIGkgKiAwLjA1NSk7XG4gICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4xNCwgdCArIGkgKiAwLjA1NSArIDAuMDQpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyBpICogMC4wNTUgKyAxLjA1KTtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGRlc3QpO1xuICAgICAgb3NjLnN0YXJ0KHQgKyBpICogMC4wNTUpO1xuICAgICAgb3NjLnN0b3AodCArIGkgKiAwLjA1NSArIDEuMSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN5bnRoU3VwcGx5Q2hpbWUoY3R4OiBBdWRpb0NvbnRleHQsIGRlc3Q6IEdhaW5Ob2RlLCB0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBbNDQwLCA1NTQuMzddLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCB0ICsgaSAqIDAuMDcpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTYsIHQgKyBpICogMC4wNyk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIGkgKiAwLjA3ICsgMC4zMik7XG4gICAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChkZXN0KTtcbiAgICAgIG9zYy5zdGFydCh0ICsgaSAqIDAuMDcpO1xuICAgICAgb3NjLnN0b3AodCArIGkgKiAwLjA3ICsgMC4zNSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN5bnRoRGVjb3lGbGFyZShjdHg6IEF1ZGlvQ29udGV4dCwgZGVzdDogR2Fpbk5vZGUsIHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgzNjAsIHQpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg1MjAsIHQgKyAwLjE0KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMzIwLCB0ICsgMC4zMik7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTUsIHQpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4zNCk7XG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGRlc3QpO1xuICAgIG9zYy5zdGFydCh0KTtcbiAgICBvc2Muc3RvcCh0ICsgMC4zNik7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBnZXRTdGF0aW9uRGVmLCBST1VURV9FREdFUywgV0FZU1RBVElPTlMgfSBmcm9tICcuLi9tYXBEYXRhJztcbmltcG9ydCB0eXBlIHsgUmVsYXlTaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IEZsb2F0aW5nQ2FsbG91dCwgV2F5c3RhdGlvbkRlZiB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFN0YXRpb25WaXN1YWwge1xuICBkZWY6IFdheXN0YXRpb25EZWY7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGhhbG86IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGxhbnRlcm5PcmI6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGxhdW5kcnlCYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIG5hbWVQbGF0ZUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBuYW1lVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIG9jY0JhZGdlQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIG9jY1RleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgRmxvYXRpbmdUZXh0SXRlbSB7XG4gIHRleHRPYmo6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbiAgc3RhcnRZOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBNYXBTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogUmVsYXlTaW11bGF0aW9uO1xuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgc3RhckdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBmb2dHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcm91dGVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZW50aXR5R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGNvbXBhc3NDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHN0YXRpb25WaXN1YWxzOiBNYXA8c3RyaW5nLCBTdGF0aW9uVmlzdWFsPiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSBwYXRyb2xIaXRab25lczogTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLlpvbmU+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIGZsb2F0aW5nSXRlbXM6IEZsb2F0aW5nVGV4dEl0ZW1bXSA9IFtdO1xuICBwcml2YXRlIGFuaW1UaW1lID0gMDtcblxuICAvLyBTdGFyZmllbGQgcG9zaXRpb25zIGluIG5vcm1hbGl6ZWQgc2t5IHNwYWNlXG4gIHByaXZhdGUgc3RhcnM6IEFycmF5PHsgbng6IG51bWJlcjsgbnk6IG51bWJlcjsgcjogbnVtYmVyOyBwaGFzZTogbnVtYmVyIH0+ID0gW107XG5cbiAgcHJpdmF0ZSBvblNpbUNoYW5nZSA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLnJlZnJlc2hTdGF0aW9uVmlzdWFscygpO1xuICB9O1xuXG4gIHByaXZhdGUgb25DYWxsb3V0ID0gKGM6IEZsb2F0aW5nQ2FsbG91dCk6IHZvaWQgPT4ge1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ0NhbGxvdXQoYyk7XG4gIH07XG5cbiAgcHJpdmF0ZSBvblJlc2l6ZSA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLmxheW91dEFsbCgpO1xuICB9O1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRTaW11bGF0aW9uKHNpbTogUmVsYXlTaW11bGF0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX3ZhbGxleScsICdhc3NldHMvYmFja2dyb3VuZHMvdHdpbGlnaHRfdmFsbGV5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3Rfc2FmZWhvdXNlJywgJ2Fzc2V0cy9zcHJpdGVzL3N0YXRpb25fc2FmZWhvdXNlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RfY2h1cmNoJywgJ2Fzc2V0cy9zcHJpdGVzL3N0YXRpb25fY2h1cmNoLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RfZmVycnknLCAnYXNzZXRzL3Nwcml0ZXMvc3RhdGlvbl9mZXJyeS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3N0X3NhbmN0dWFyeScsICdhc3NldHMvc3ByaXRlcy9zdGF0aW9uX3NhbmN0dWFyeS5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5hbmltVGltZSA9IDA7XG4gICAgdGhpcy5zdGF0aW9uVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMucGF0cm9sSGl0Wm9uZXMuY2xlYXIoKTtcbiAgICB0aGlzLmZsb2F0aW5nSXRlbXMgPSBbXTtcblxuICAgIC8vIERldGVybWluaXN0aWMgc3RhcmZpZWxkIGluIHVwcGVyIHNreVxuICAgIHRoaXMuc3RhcnMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQyOyBpKyspIHtcbiAgICAgIGNvbnN0IHNlZWQgPSAoaSAqIDkzMDEgKyA0OTI5NykgJSAyMzMyODA7XG4gICAgICBjb25zdCByMSA9IHNlZWQgLyAyMzMyODA7XG4gICAgICBjb25zdCByMiA9ICgoc2VlZCAqIDM3KSAlIDIzMzI4MCkgLyAyMzMyODA7XG4gICAgICB0aGlzLnN0YXJzLnB1c2goe1xuICAgICAgICBueDogMC4wNCArIHIxICogMC45MixcbiAgICAgICAgbnk6IDAuMDMgKyByMiAqIDAuMjQsXG4gICAgICAgIHI6IDAuOSArIChpICUgMykgKiAwLjY1LFxuICAgICAgICBwaGFzZTogaSAqIDAuN1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gMS4gVHdpbGlnaHQgVmFsbGV5IEJhY2tkcm9wXG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2JnX3ZhbGxleScpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBUd2lua2xpbmcgU3RhcnMgJiBOb3J0aCBTdGFyXG4gICAgdGhpcy5zdGFyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcblxuICAgIC8vIDMuIERyaWZ0aW5nIEZvZyBCYW5rcyAmIFJpdmVyIFJpc2Ugc2hpbW1lclxuICAgIHRoaXMuZm9nR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcblxuICAgIC8vIDQuIENyaXNwIE1hcCBSb3V0ZXNcbiAgICB0aGlzLnJvdXRlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg2KTtcblxuICAgIC8vIDUuIFdheXN0YXRpb24gU3ByaXRlcyAmIExhYmVsc1xuICAgIGZvciAoY29uc3QgZGVmIG9mIFdBWVNUQVRJT05TKSB7XG4gICAgICBjb25zdCB2aXN1YWwgPSB0aGlzLmNyZWF0ZVN0YXRpb25WaXN1YWwoZGVmKTtcbiAgICAgIHRoaXMuc3RhdGlvblZpc3VhbHMuc2V0KGRlZi5pZCwgdmlzdWFsKTtcbiAgICB9XG5cbiAgICAvLyA2LiBQYXRyb2wgQ2xpY2sgWm9uZXMgKGZvciBkaXJlY3QgRGVjb3kgcGxhY2VtZW50IG9uIHBhdHJvbGxlZCByb2FkcylcbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgUk9VVEVfRURHRVMpIHtcbiAgICAgIGNvbnN0IHpvbmUgPSB0aGlzLmFkZFxuICAgICAgICAuem9uZSgwLCAwLCA1NiwgNTYpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSlcbiAgICAgICAgLnNldERlcHRoKDE0KTtcbiAgICAgIHpvbmUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMuc2ltIHx8IHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc2ltLnBoYXNlICE9PSAnZHVzaycpIHJldHVybjtcbiAgICAgICAgY29uc3QgcGF0cm9sID0gdGhpcy5zaW0uZ2V0UGF0cm9sT25FZGdlKGVkZ2UuaWQpO1xuICAgICAgICBpZiAocGF0cm9sICYmICFwYXRyb2wuZGlzdHJhY3RlZCkge1xuICAgICAgICAgIHRoaXMuc2ltLmRlcGxveURlY295KGVkZ2UuaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIHRoaXMucGF0cm9sSGl0Wm9uZXMuc2V0KGVkZ2UuaWQsIHpvbmUpO1xuICAgIH1cblxuICAgIC8vIDcuIEFuaW1hdGVkIFRyYXZlbGVyIEdyb3VwcywgUGF0cm9sIFN3ZWVwcyAmIERlY295IEZsYXJlc1xuICAgIHRoaXMuZW50aXR5R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNik7XG5cbiAgICAvLyA4LiBTdWJ0bGUgTm9ydGggU3RhciBDb21wYXNzIFJvc2UgKHRvcC1sZWZ0IG9mIHBsYXlhYmxlIG1hcClcbiAgICB0aGlzLmNvbXBhc3NDb250YWluZXIgPSB0aGlzLmNyZWF0ZUNvbXBhc3NSb3NlKCkuc2V0RGVwdGgoMTgpO1xuXG4gICAgLy8gQmluZCBsaXN0ZW5lcnMgYW5kIGNsZWFuIHVwIG9uIHNodXRkb3duXG4gICAgdGhpcy5zaW0ub24oJ2NoYW5nZScsIHRoaXMub25TaW1DaGFuZ2UpO1xuICAgIHRoaXMuc2ltLm9uKCdjYWxsb3V0JywgdGhpcy5vbkNhbGxvdXQpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25SZXNpemUpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5vZmYoJ2NoYW5nZScsIHRoaXMub25TaW1DaGFuZ2UpO1xuICAgICAgdGhpcy5zaW0ub2ZmKCdjYWxsb3V0JywgdGhpcy5vbkNhbGxvdXQpO1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25SZXNpemUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5sYXlvdXRBbGwoKTtcbiAgICB0aGlzLnJlZnJlc2hTdGF0aW9uVmlzdWFscygpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRTcHJpdGVLZXlGb3JUeXBlKHR5cGU6IFdheXN0YXRpb25EZWZbJ3R5cGUnXSk6IHN0cmluZyB7XG4gICAgc3dpdGNoICh0eXBlKSB7XG4gICAgICBjYXNlICdjaHVyY2gnOlxuICAgICAgICByZXR1cm4gJ3N0X2NodXJjaCc7XG4gICAgICBjYXNlICdmZXJyeSc6XG4gICAgICAgIHJldHVybiAnc3RfZmVycnknO1xuICAgICAgY2FzZSAnc2FuY3R1YXJ5JzpcbiAgICAgICAgcmV0dXJuICdzdF9zYW5jdHVhcnknO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgcmV0dXJuICdzdF9zYWZlaG91c2UnO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlU3RhdGlvblZpc3VhbChkZWY6IFdheXN0YXRpb25EZWYpOiBTdGF0aW9uVmlzdWFsIHtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTApO1xuXG4gICAgY29uc3QgaGFsbyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAzNCwgMHhmNGJkNjAsIDAuMTYpO1xuICAgIGhhbG8uc2V0U3Ryb2tlU3R5bGUoMiwgMHhmZmQ5OGEsIDAuNTUpO1xuXG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAtNCwgdGhpcy5nZXRTcHJpdGVLZXlGb3JUeXBlKGRlZi50eXBlKSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0U2NhbGUoMC4yNCk7XG5cbiAgICBjb25zdCBsYW50ZXJuT3JiID0gdGhpcy5hZGQuY2lyY2xlKDIyLCAtMTQsIDYsIDB4ZjRiZDYwLCAxKTtcbiAgICBsYW50ZXJuT3JiLnNldFN0cm9rZVN0eWxlKDEuNSwgMHgwYjEwMjAsIDAuOSk7XG5cbiAgICBjb25zdCBsYXVuZHJ5QmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoLTIyLCAtMTYsICdcdTI2OTEnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBjb2xvcjogJyNmM2U5ZDYnLFxuICAgICAgICBzdHJva2U6ICcjMGIxMDIwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXRWaXNpYmxlKEJvb2xlYW4oZGVmLmhhc0xhdW5kcnkpKTtcblxuICAgIGNvbnN0IG5hbWVQbGF0ZUJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMjksIDEwOCwgMTksIDB4MGIxMDIwLCAwLjg0KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEsIDB4ZjRiZDYwLCAwLjM1KTtcblxuICAgIGNvbnN0IG5hbWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDI5LCBkZWYubmFtZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2YzZTlkNidcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIG5hbWVQbGF0ZUJnLndpZHRoID0gTWF0aC5tYXgoODIsIG5hbWVUZXh0LndpZHRoICsgMTQpO1xuXG4gICAgY29uc3Qgb2NjQmFkZ2VCZyA9IHRoaXMuYWRkLmNpcmNsZSgyNCwgMTAsIDExLCAweDE2MjAzZCwgMC45NSk7XG4gICAgb2NjQmFkZ2VCZy5zZXRTdHJva2VTdHlsZSgxLjUsIDB4ZmZkOThhLCAwLjkpO1xuXG4gICAgY29uc3Qgb2NjVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgyNCwgMTAsICcwJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDk4YSdcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIGNvbnRhaW5lci5hZGQoW1xuICAgICAgaGFsbyxcbiAgICAgIHNwcml0ZSxcbiAgICAgIGxhbnRlcm5PcmIsXG4gICAgICBsYXVuZHJ5QmFkZ2UsXG4gICAgICBuYW1lUGxhdGVCZyxcbiAgICAgIG5hbWVUZXh0LFxuICAgICAgb2NjQmFkZ2VCZyxcbiAgICAgIG9jY1RleHRcbiAgICBdKTtcblxuICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgLmNpcmNsZSgwLCAwLCAzNCwgMHhmZmZmZmYsIDAuMDAxKVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBoaXRab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnNlbGVjdFN0YXRpb24oZGVmLmlkKTtcbiAgICB9KTtcbiAgICBjb250YWluZXIuYWRkKGhpdFpvbmUpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIGRlZixcbiAgICAgIGNvbnRhaW5lcixcbiAgICAgIHNwcml0ZSxcbiAgICAgIGhhbG8sXG4gICAgICBsYW50ZXJuT3JiLFxuICAgICAgbGF1bmRyeUJhZGdlLFxuICAgICAgbmFtZVBsYXRlQmcsXG4gICAgICBuYW1lVGV4dCxcbiAgICAgIG9jY0JhZGdlQmcsXG4gICAgICBvY2NUZXh0XG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQ29tcGFzc1Jvc2UoKTogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lciB7XG4gICAgY29uc3QgYyA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDIyLCAweDBiMTAyMCwgMC42OCk7XG4gICAgcmluZy5zZXRTdHJva2VTdHlsZSgxLjQsIDB4ZjRiZDYwLCAwLjU1KTtcbiAgICBjb25zdCB0aWNrcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGlja3MubGluZVN0eWxlKDEsIDB4ZjRiZDYwLCAwLjQ1KTtcbiAgICB0aWNrcy5saW5lQmV0d2VlbigtMTksIDAsIC0xNCwgMCk7XG4gICAgdGlja3MubGluZUJldHdlZW4oMTQsIDAsIDE5LCAwKTtcbiAgICB0aWNrcy5saW5lQmV0d2VlbigwLCAxNCwgMCwgMTkpO1xuICAgIGNvbnN0IGFycm93ID0gdGhpcy5hZGQudHJpYW5nbGUoMCwgLTEsIDAsIC0xMSwgLTQuNSwgNSwgNC41LCA1LCAweGZmZDk4YSwgMC45NSk7XG4gICAgY29uc3QgbkxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC0xNSwgJ04nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZkOThhJyxcbiAgICAgICAgc3Ryb2tlOiAnIzBiMTAyMCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogM1xuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKTtcbiAgICBjLmFkZChbcmluZywgdGlja3MsIGFycm93LCBuTGFiZWxdKTtcbiAgICByZXR1cm4gYztcbiAgfVxuXG4gIHByaXZhdGUgbWFwVG9TY3JlZW4obng6IG51bWJlciwgbnk6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGNvbnN0IGlzQ29tcGFjdCA9IHcgPD0gOTAwIHx8IGggPD0gNDgwO1xuICAgIGNvbnN0IHJpZ2h0UmVzZXJ2ZSA9IHRoaXMuc2ltPy5zY3JlZW4gPT09ICdwbGF5aW5nJyA/IChpc0NvbXBhY3QgPyAyNDggOiAzMDgpIDogMDtcbiAgICBjb25zdCBsZWZ0UGFkID0gaXNDb21wYWN0ID8gMjYgOiA0NDtcbiAgICBjb25zdCB0b3BQYWQgPSBpc0NvbXBhY3QgPyA0OCA6IDYyO1xuICAgIGNvbnN0IGJvdHRvbVBhZCA9IGlzQ29tcGFjdCA/IDU0IDogNjg7XG5cbiAgICBjb25zdCB1c2FibGVXID0gTWF0aC5tYXgoMjYwLCB3IC0gcmlnaHRSZXNlcnZlIC0gbGVmdFBhZCk7XG4gICAgY29uc3QgdXNhYmxlSCA9IE1hdGgubWF4KDIwMCwgaCAtIHRvcFBhZCAtIGJvdHRvbVBhZCk7XG5cbiAgICAvLyBSZW1hcCBvdXIgZGVzaWduZWQgbnggaW4gWzAuMTIuLjAuNjhdIGNsZWFubHkgYWNyb3NzIHVzYWJsZVdcbiAgICBjb25zdCBub3JtWCA9IChueCAtIDAuMDgpIC8gMC42NDtcbiAgICBjb25zdCBub3JtWSA9IChueSAtIDAuMTQpIC8gMC43ODtcblxuICAgIHJldHVybiB7XG4gICAgICB4OiBsZWZ0UGFkICsgbm9ybVggKiB1c2FibGVXLFxuICAgICAgeTogdG9wUGFkICsgbm9ybVkgKiB1c2FibGVIXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0QWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIC8vIENvdmVyLWZpdCB0d2lsaWdodCBiYWNrZHJvcFxuICAgIGlmICh0aGlzLmJnSW1hZ2UgJiYgdGhpcy5iZ0ltYWdlLndpZHRoID4gMCkge1xuICAgICAgY29uc3Qgc2NhbGVYID0gdyAvIHRoaXMuYmdJbWFnZS53aWR0aDtcbiAgICAgIGNvbnN0IHNjYWxlWSA9IGggLyB0aGlzLmJnSW1hZ2UuaGVpZ2h0O1xuICAgICAgY29uc3QgY292ZXJTY2FsZSA9IE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKTtcbiAgICAgIHRoaXMuYmdJbWFnZS5zZXRQb3NpdGlvbih3IC8gMiwgaCAvIDIpLnNldFNjYWxlKGNvdmVyU2NhbGUpO1xuICAgIH1cblxuICAgIGNvbnN0IGlzQ29tcGFjdCA9IHcgPD0gOTAwIHx8IGggPD0gNDgwO1xuICAgIGNvbnN0IHNwcml0ZVNjYWxlID0gaXNDb21wYWN0ID8gMC4xOSA6IDAuMjU7XG5cbiAgICBmb3IgKGNvbnN0IHZpc3VhbCBvZiB0aGlzLnN0YXRpb25WaXN1YWxzLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLm1hcFRvU2NyZWVuKHZpc3VhbC5kZWYubngsIHZpc3VhbC5kZWYubnkpO1xuICAgICAgdmlzdWFsLmNvbnRhaW5lci5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkpO1xuICAgICAgdmlzdWFsLnNwcml0ZS5zZXRTY2FsZShzcHJpdGVTY2FsZSk7XG4gICAgICB2aXN1YWwubmFtZVBsYXRlQmcuc2V0UG9zaXRpb24oMCwgaXNDb21wYWN0ID8gMjMgOiAzMCk7XG4gICAgICB2aXN1YWwubmFtZVRleHQuc2V0UG9zaXRpb24oMCwgaXNDb21wYWN0ID8gMjMgOiAzMCk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBlZGdlIG9mIFJPVVRFX0VER0VTKSB7XG4gICAgICBjb25zdCB6b25lID0gdGhpcy5wYXRyb2xIaXRab25lcy5nZXQoZWRnZS5pZCk7XG4gICAgICBpZiAoIXpvbmUpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcDEgPSB0aGlzLm1hcFRvU2NyZWVuKGdldFN0YXRpb25EZWYoZWRnZS5mcm9tKS5ueCwgZ2V0U3RhdGlvbkRlZihlZGdlLmZyb20pLm55KTtcbiAgICAgIGNvbnN0IHAyID0gdGhpcy5tYXBUb1NjcmVlbihnZXRTdGF0aW9uRGVmKGVkZ2UudG8pLm54LCBnZXRTdGF0aW9uRGVmKGVkZ2UudG8pLm55KTtcbiAgICAgIHpvbmUuc2V0UG9zaXRpb24oKHAxLnggKyBwMi54KSAvIDIsIChwMS55ICsgcDIueSkgLyAyKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5jb21wYXNzQ29udGFpbmVyKSB7XG4gICAgICB0aGlzLmNvbXBhc3NDb250YWluZXIuc2V0UG9zaXRpb24oaXNDb21wYWN0ID8gMzQgOiA0NiwgaXNDb21wYWN0ID8gODIgOiAxMDIpO1xuICAgICAgdGhpcy5jb21wYXNzQ29udGFpbmVyLnNldFZpc2libGUodGhpcy5zaW0/LnNjcmVlbiA9PT0gJ3BsYXlpbmcnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hTdGF0aW9uVmlzdWFscygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2ltKSByZXR1cm47XG4gICAgdGhpcy5sYXlvdXRBbGwoKTtcblxuICAgIGNvbnN0IHNlbGVjdGVkSWQgPSB0aGlzLnNpbS5zZWxlY3RlZFN0YXRpb25JZDtcblxuICAgIGZvciAoY29uc3QgdmlzdWFsIG9mIHRoaXMuc3RhdGlvblZpc3VhbHMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHsgZGVmIH0gPSB2aXN1YWw7XG4gICAgICBjb25zdCBzdCA9IHRoaXMuc2ltLnN0YXRpb25zW2RlZi5pZF07XG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gc2VsZWN0ZWRJZCA9PT0gZGVmLmlkO1xuICAgICAgY29uc3Qgb2NjID0gdGhpcy5zaW0uZ2V0U3RhdGlvbk9jY3VwYW5jeShkZWYuaWQpO1xuICAgICAgY29uc3Qgd2FpdGluZ0dyb3VwcyA9IHRoaXMuc2ltXG4gICAgICAgIC5nZXRHcm91cHNBdFN0YXRpb24oZGVmLmlkKVxuICAgICAgICAuZmlsdGVyKChnKSA9PiBnLnN0YXR1cyA9PT0gJ3dhaXRpbmcnKTtcblxuICAgICAgLy8gTGFudGVybiBvcmIgY29sb3JcbiAgICAgIGxldCBsYW50ZXJuQ29sb3IgPSAweGY0YmQ2MDtcbiAgICAgIGlmIChzdC5sYW50ZXJuID09PSAnYmx1ZScpIGxhbnRlcm5Db2xvciA9IDB4NmViM2U4O1xuICAgICAgaWYgKHN0LmxhbnRlcm4gPT09ICdyZWQnKSBsYW50ZXJuQ29sb3IgPSAweGUzNjU1YjtcbiAgICAgIGlmIChzdC5mbG9vZGVkKSBsYW50ZXJuQ29sb3IgPSAweDVkOGZjNDtcbiAgICAgIHZpc3VhbC5sYW50ZXJuT3JiLnNldEZpbGxTdHlsZShsYW50ZXJuQ29sb3IsIDEpO1xuXG4gICAgICAvLyBMYXVuZHJ5IGluZGljYXRvciB0aW50XG4gICAgICBpZiAoZGVmLmhhc0xhdW5kcnkpIHtcbiAgICAgICAgdmlzdWFsLmxhdW5kcnlCYWRnZS5zZXRDb2xvcihzdC5sYXVuZHJ5ID09PSAnY29hdF93YXJuJyA/ICcjZmZkOThhJyA6ICcjY2ZkOGU4Jyk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNlbGVjdGlvbiAmIGFjdGl2ZSB0cmF2ZWxlciBnbG93XG4gICAgICBpZiAoaXNTZWxlY3RlZCkge1xuICAgICAgICB2aXN1YWwuaGFsby5zZXRGaWxsU3R5bGUoMHhmZmQ5OGEsIDAuMjgpO1xuICAgICAgICB2aXN1YWwuaGFsby5zZXRTdHJva2VTdHlsZSgyLjUsIDB4ZmZkOThhLCAwLjk1KTtcbiAgICAgIH0gZWxzZSBpZiAod2FpdGluZ0dyb3Vwcy5sZW5ndGggPiAwICYmIHRoaXMuc2ltLnBoYXNlID09PSAnZHVzaycpIHtcbiAgICAgICAgdmlzdWFsLmhhbG8uc2V0RmlsbFN0eWxlKDB4ZjRiZDYwLCAwLjE4KTtcbiAgICAgICAgdmlzdWFsLmhhbG8uc2V0U3Ryb2tlU3R5bGUoMiwgMHhmNGJkNjAsIDAuNjUpO1xuICAgICAgfSBlbHNlIGlmIChkZWYudHlwZSA9PT0gJ3NhbmN0dWFyeScpIHtcbiAgICAgICAgdmlzdWFsLmhhbG8uc2V0RmlsbFN0eWxlKDB4OGJjNDljLCAwLjE2KTtcbiAgICAgICAgdmlzdWFsLmhhbG8uc2V0U3Ryb2tlU3R5bGUoMS41LCAweDhiYzQ5YywgMC41NSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXN1YWwuaGFsby5zZXRGaWxsU3R5bGUoMHgwYjEwMjAsIDAuMTIpO1xuICAgICAgICB2aXN1YWwuaGFsby5zZXRTdHJva2VTdHlsZSgxLCAweGY0YmQ2MCwgMC4yNSk7XG4gICAgICB9XG5cbiAgICAgIC8vIE9jY3VwYW5jeSBjb3VudCBiYWRnZVxuICAgICAgY29uc3Qgc2hvd09jYyA9IG9jYyA+IDAgfHwgZGVmLnR5cGUgPT09ICdzYW5jdHVhcnknO1xuICAgICAgdmlzdWFsLm9jY0JhZGdlQmcuc2V0VmlzaWJsZShzaG93T2NjKTtcbiAgICAgIHZpc3VhbC5vY2NUZXh0LnNldFZpc2libGUoc2hvd09jYyk7XG4gICAgICBpZiAoc2hvd09jYykge1xuICAgICAgICBjb25zdCBjYXAgPSB0aGlzLnNpbS5nZXRFZmZlY3RpdmVDYXBhY2l0eShkZWYuaWQpO1xuICAgICAgICB2aXN1YWwub2NjVGV4dC5zZXRUZXh0KGRlZi50eXBlID09PSAnc2FuY3R1YXJ5JyA/IGAke29jY31gIDogYCR7b2NjfS8ke2NhcH1gKTtcbiAgICAgICAgdmlzdWFsLm9jY0JhZGdlQmcuc2V0RmlsbFN0eWxlKG9jYyA+IGNhcCA/IDB4N2EyMjFkIDogMHgxNjIwM2QsIDAuOTUpO1xuICAgICAgfVxuXG4gICAgICAvLyBGbG9vZGVkIGZlcnJ5IHZpc3VhbCB0aW50XG4gICAgICBpZiAoc3QuZmxvb2RlZCkge1xuICAgICAgICB2aXN1YWwuc3ByaXRlLnNldFRpbnQoMHg2ZTllZDQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzdWFsLnNwcml0ZS5jbGVhclRpbnQoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdDYWxsb3V0KGM6IEZsb2F0aW5nQ2FsbG91dCk6IHZvaWQge1xuICAgIGNvbnN0IHBvcyA9IHRoaXMubWFwVG9TY3JlZW4oYy5ueCwgYy5ueSk7XG4gICAgY29uc3QgdGV4dE9iaiA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwb3MueCwgcG9zLnksIGMudGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBjLmNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMDgwYzE4JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0XG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgyNCk7XG5cbiAgICB0aGlzLmZsb2F0aW5nSXRlbXMucHVzaCh7XG4gICAgICB0ZXh0T2JqLFxuICAgICAgbGlmZTogMCxcbiAgICAgIG1heExpZmU6IDIuMixcbiAgICAgIHN0YXJ0WTogcG9zLnlcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuYW5pbVRpbWUgKz0gZHQ7XG5cbiAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIH1cblxuICAgIHRoaXMuZHJhd1NreUFuZFBvbGFyaXMoKTtcbiAgICB0aGlzLmRyYXdGb2dBbmRGbG9vZHMoKTtcbiAgICB0aGlzLmRyYXdSb3V0ZXMoKTtcbiAgICB0aGlzLmRyYXdFbnRpdGllcygpO1xuICAgIHRoaXMudXBkYXRlRmxvYXRpbmdDYWxsb3V0cyhkdCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdTa3lBbmRQb2xhcmlzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLnN0YXJHZng7XG4gICAgZy5jbGVhcigpO1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLnN0YXJzKSB7XG4gICAgICBjb25zdCB0d2lua2xlID0gMC4zNSArIDAuNjUgKiAoMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDIuMSArIHMucGhhc2UpKTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZmMWNmLCB0d2lua2xlICogMC43NSk7XG4gICAgICBnLmZpbGxDaXJjbGUocy5ueCAqIHcsIHMubnkgKiBoLCBzLnIpO1xuICAgIH1cblxuICAgIC8vIEJyaWdodCBOb3J0aCBTdGFyIChQb2xhcmlzKSBwdWxzaW5nIGdlbnRseSBiZWxvdyB0b3AgSFVEIGJldHdlZW4gdGhlIHNhbmN0dWFyaWVzXG4gICAgY29uc3QgcG9sID0gdGhpcy5tYXBUb1NjcmVlbigwLjQxLCAwLjE1NSk7XG4gICAgY29uc3QgcHVsc2UgPSAwLjg1ICsgMC4yNSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAyLjQpO1xuICAgIGcuZmlsbFN0eWxlKDB4ZmZkOThhLCAwLjIgKiBwdWxzZSk7XG4gICAgZy5maWxsQ2lyY2xlKHBvbC54LCBwb2wueSwgMTcgKiBwdWxzZSk7XG4gICAgZy5maWxsU3R5bGUoMHhmZmY2ZGMsIDAuOTgpO1xuICAgIGcuZmlsbENpcmNsZShwb2wueCwgcG9sLnksIDMuNCk7XG4gICAgZy5saW5lU3R5bGUoMS4zLCAweGZmZjZkYywgMC44Mik7XG4gICAgZy5saW5lQmV0d2Vlbihwb2wueCAtIDExICogcHVsc2UsIHBvbC55LCBwb2wueCArIDExICogcHVsc2UsIHBvbC55KTtcbiAgICBnLmxpbmVCZXR3ZWVuKHBvbC54LCBwb2wueSAtIDExICogcHVsc2UsIHBvbC54LCBwb2wueSArIDExICogcHVsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Rm9nQW5kRmxvb2RzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmZvZ0dmeDtcbiAgICBnLmNsZWFyKCk7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuXG4gICAgLy8gVGhpY2sgRm9nIEJhbmtzIG92ZXIgZm9nZ2VkIGVkZ2VzXG4gICAgZm9yIChjb25zdCBlZGdlSWQgb2YgdGhpcy5zaW0uZm9nRWRnZUlkcykge1xuICAgICAgY29uc3QgZWRnZSA9IFJPVVRFX0VER0VTLmZpbmQoKGUpID0+IGUuaWQgPT09IGVkZ2VJZCk7XG4gICAgICBpZiAoIWVkZ2UpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcDEgPSB0aGlzLm1hcFRvU2NyZWVuKGdldFN0YXRpb25EZWYoZWRnZS5mcm9tKS5ueCwgZ2V0U3RhdGlvbkRlZihlZGdlLmZyb20pLm55KTtcbiAgICAgIGNvbnN0IHAyID0gdGhpcy5tYXBUb1NjcmVlbihnZXRTdGF0aW9uRGVmKGVkZ2UudG8pLm54LCBnZXRTdGF0aW9uRGVmKGVkZ2UudG8pLm55KTtcbiAgICAgIGNvbnN0IG14ID0gKHAxLnggKyBwMi54KSAvIDI7XG4gICAgICBjb25zdCBteSA9IChwMS55ICsgcDIueSkgLyAyO1xuICAgICAgY29uc3QgZHJpZnQgPSBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMC43ICsgbXggKiAwLjAxKSAqIDg7XG5cbiAgICAgIGcuZmlsbFN0eWxlKDB4YjljYmU4LCAwLjEzKTtcbiAgICAgIGcuZmlsbEVsbGlwc2UobXggKyBkcmlmdCwgbXksIDkyLCAzNCk7XG4gICAgICBnLmZpbGxTdHlsZSgweGQ4ZTRmNSwgMC4xKTtcbiAgICAgIGcuZmlsbEVsbGlwc2UobXggLSBkcmlmdCAqIDAuNywgbXkgKyA3LCA2OCwgMjQpO1xuICAgIH1cblxuICAgIC8vIFN1ZGRlbiBSaXZlciBSaXNlIHJpcHBsZXMgYXJvdW5kIGZsb29kZWQgZmVycnlcbiAgICBmb3IgKGNvbnN0IHN0IG9mIE9iamVjdC52YWx1ZXModGhpcy5zaW0uc3RhdGlvbnMpKSB7XG4gICAgICBpZiAoIXN0LmZsb29kZWQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZGVmID0gZ2V0U3RhdGlvbkRlZihzdC5pZCk7XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLm1hcFRvU2NyZWVuKGRlZi5ueCwgZGVmLm55KTtcbiAgICAgIGNvbnN0IHdhdmUgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMy41KTtcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4N2NiOGU4LCAwLjUgKyB3YXZlICogMC4zNSk7XG4gICAgICBnLnN0cm9rZUVsbGlwc2UocG9zLngsIHBvcy55ICsgMTAsIDg4ICsgd2F2ZSAqIDEyLCAyNik7XG4gICAgICBnLmxpbmVTdHlsZSgxLjUsIDB4YjhkY2Y3LCAwLjQ1KTtcbiAgICAgIGcuc3Ryb2tlRWxsaXBzZShwb3MueCwgcG9zLnkgKyAxNCwgNjIgLSB3YXZlICogNiwgMTgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JvdXRlcygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5yb3V0ZUdmeDtcbiAgICBnLmNsZWFyKCk7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuXG4gICAgY29uc3QgcGxhbm5lZEVkZ2VJZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICBmb3IgKGNvbnN0IGdycCBvZiB0aGlzLnNpbS5ncm91cHMpIHtcbiAgICAgIGlmIChncnAuc3RhdHVzID09PSAnd2FpdGluZycgJiYgZ3JwLnBsYW5uZWRUYXJnZXRJZCkge1xuICAgICAgICBjb25zdCBlID0gUk9VVEVfRURHRVMuZmluZChcbiAgICAgICAgICAoZWQpID0+XG4gICAgICAgICAgICAoZWQuZnJvbSA9PT0gZ3JwLmN1cnJlbnROb2RlSWQgJiYgZWQudG8gPT09IGdycC5wbGFubmVkVGFyZ2V0SWQpIHx8XG4gICAgICAgICAgICAoZWQuYmlkaXJlY3Rpb25hbCAmJlxuICAgICAgICAgICAgICBlZC50byA9PT0gZ3JwLmN1cnJlbnROb2RlSWQgJiZcbiAgICAgICAgICAgICAgZWQuZnJvbSA9PT0gZ3JwLnBsYW5uZWRUYXJnZXRJZClcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKGUpIHBsYW5uZWRFZGdlSWRzLmFkZChlLmlkKTtcbiAgICAgIH0gZWxzZSBpZiAoZ3JwLnN0YXR1cyA9PT0gJ21vdmluZycgJiYgZ3JwLm1vdmVFZGdlSWQpIHtcbiAgICAgICAgcGxhbm5lZEVkZ2VJZHMuYWRkKGdycC5tb3ZlRWRnZUlkKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgUk9VVEVfRURHRVMpIHtcbiAgICAgIGNvbnN0IHAxID0gdGhpcy5tYXBUb1NjcmVlbihnZXRTdGF0aW9uRGVmKGVkZ2UuZnJvbSkubngsIGdldFN0YXRpb25EZWYoZWRnZS5mcm9tKS5ueSk7XG4gICAgICBjb25zdCBwMiA9IHRoaXMubWFwVG9TY3JlZW4oZ2V0U3RhdGlvbkRlZihlZGdlLnRvKS5ueCwgZ2V0U3RhdGlvbkRlZihlZGdlLnRvKS5ueSk7XG4gICAgICBjb25zdCBwYXRyb2wgPSB0aGlzLnNpbS5nZXRQYXRyb2xPbkVkZ2UoZWRnZS5pZCk7XG4gICAgICBjb25zdCBpc1BsYW5uZWQgPSBwbGFubmVkRWRnZUlkcy5oYXMoZWRnZS5pZCk7XG4gICAgICBjb25zdCBpc0ZvZyA9IHRoaXMuc2ltLmZvZ0VkZ2VJZHMuaGFzKGVkZ2UuaWQpO1xuICAgICAgY29uc3Qgb3JpZ2luRmxvb2RlZCA9XG4gICAgICAgIGVkZ2UuaXNSaXZlckNyb3NzaW5nICYmIHRoaXMuc2ltLnN0YXRpb25zW2VkZ2UuZnJvbV0/LmZsb29kZWQ7XG5cbiAgICAgIGxldCBjb2xvciA9IDB4ZDhjOGE4O1xuICAgICAgbGV0IGFscGhhID0gMC4zNjtcbiAgICAgIGxldCB3aWR0aCA9IDI7XG5cbiAgICAgIGlmIChvcmlnaW5GbG9vZGVkKSB7XG4gICAgICAgIGNvbG9yID0gMHg1YzhkYzQ7XG4gICAgICAgIGFscGhhID0gMC40NTtcbiAgICAgIH0gZWxzZSBpZiAoaXNQbGFubmVkKSB7XG4gICAgICAgIGNvbG9yID0gMHhmZmQ5OGE7XG4gICAgICAgIGFscGhhID0gMC45MjtcbiAgICAgICAgd2lkdGggPSAzLjU7XG4gICAgICB9IGVsc2UgaWYgKHBhdHJvbCAmJiAhcGF0cm9sLmRpc3RyYWN0ZWQpIHtcbiAgICAgICAgY29sb3IgPSAweGUzNjU1YjtcbiAgICAgICAgYWxwaGEgPSAwLjcyO1xuICAgICAgICB3aWR0aCA9IDIuNjtcbiAgICAgIH0gZWxzZSBpZiAoaXNGb2cpIHtcbiAgICAgICAgY29sb3IgPSAweGJmZTBmYTtcbiAgICAgICAgYWxwaGEgPSAwLjU1O1xuICAgICAgICB3aWR0aCA9IDIuMjtcbiAgICAgIH1cblxuICAgICAgLy8gRHJhdyBkYXNoZWQgb3Igc29saWQgbGluZVxuICAgICAgaWYgKGlzUGxhbm5lZCkge1xuICAgICAgICBnLmxpbmVTdHlsZSh3aWR0aCArIDQsIDB4ZjRiZDYwLCAwLjE2KTtcbiAgICAgICAgZy5saW5lQmV0d2VlbihwMS54LCBwMS55LCBwMi54LCBwMi55KTtcbiAgICAgICAgZy5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCBhbHBoYSk7XG4gICAgICAgIGcubGluZUJldHdlZW4ocDEueCwgcDEueSwgcDIueCwgcDIueSk7XG5cbiAgICAgICAgLy8gTW92aW5nIG5vcnRod2FyZCBjaGV2cm9uIGhpbnRcbiAgICAgICAgY29uc3QgdCA9ICh0aGlzLmFuaW1UaW1lICogMC40NSkgJSAxO1xuICAgICAgICBjb25zdCBjeCA9IFBoYXNlci5NYXRoLkxpbmVhcihwMS54LCBwMi54LCB0KTtcbiAgICAgICAgY29uc3QgY3kgPSBQaGFzZXIuTWF0aC5MaW5lYXIocDEueSwgcDIueSwgdCk7XG4gICAgICAgIGcuZmlsbFN0eWxlKDB4ZmZmMmNmLCAwLjk1KTtcbiAgICAgICAgZy5maWxsQ2lyY2xlKGN4LCBjeSwgMy4yKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZHJhd0Rhc2hlZExpbmUoZywgcDEueCwgcDEueSwgcDIueCwgcDIueSwgY29sb3IsIGFscGhhLCB3aWR0aCwgNywgNik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RGFzaGVkTGluZShcbiAgICBnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgeDE6IG51bWJlcixcbiAgICB5MTogbnVtYmVyLFxuICAgIHgyOiBudW1iZXIsXG4gICAgeTI6IG51bWJlcixcbiAgICBjb2xvcjogbnVtYmVyLFxuICAgIGFscGhhOiBudW1iZXIsXG4gICAgd2lkdGg6IG51bWJlcixcbiAgICBkYXNoTGVuOiBudW1iZXIsXG4gICAgZ2FwTGVuOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgZHggPSB4MiAtIHgxO1xuICAgIGNvbnN0IGR5ID0geTIgLSB5MTtcbiAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgIGlmIChkaXN0IDwgMSkgcmV0dXJuO1xuICAgIGNvbnN0IHN0ZXBzID0gZGlzdCAvIChkYXNoTGVuICsgZ2FwTGVuKTtcbiAgICBnLmxpbmVTdHlsZSh3aWR0aCwgY29sb3IsIGFscGhhKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgIGNvbnN0IHQwID0gKGkgKiAoZGFzaExlbiArIGdhcExlbikpIC8gZGlzdDtcbiAgICAgIGNvbnN0IHQxID0gTWF0aC5taW4oMSwgKGkgKiAoZGFzaExlbiArIGdhcExlbikgKyBkYXNoTGVuKSAvIGRpc3QpO1xuICAgICAgZy5saW5lQmV0d2Vlbih4MSArIGR4ICogdDAsIHkxICsgZHkgKiB0MCwgeDEgKyBkeCAqIHQxLCB5MSArIGR5ICogdDEpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0VudGl0aWVzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmVudGl0eUdmeDtcbiAgICBnLmNsZWFyKCk7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuXG4gICAgLy8gMS4gUGF0cm9sIFpvbmVzICYgRGVjb3kgRmxhcmVzXG4gICAgZm9yIChjb25zdCBwYXRyb2wgb2YgdGhpcy5zaW0ucGF0cm9scykge1xuICAgICAgY29uc3QgZWRnZSA9IFJPVVRFX0VER0VTLmZpbmQoKGUpID0+IGUuaWQgPT09IHBhdHJvbC5lZGdlSWQpO1xuICAgICAgaWYgKCFlZGdlKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHAxID0gdGhpcy5tYXBUb1NjcmVlbihnZXRTdGF0aW9uRGVmKGVkZ2UuZnJvbSkubngsIGdldFN0YXRpb25EZWYoZWRnZS5mcm9tKS5ueSk7XG4gICAgICBjb25zdCBwMiA9IHRoaXMubWFwVG9TY3JlZW4oZ2V0U3RhdGlvbkRlZihlZGdlLnRvKS5ueCwgZ2V0U3RhdGlvbkRlZihlZGdlLnRvKS5ueSk7XG5cbiAgICAgIGlmIChwYXRyb2wuZGlzdHJhY3RlZCkge1xuICAgICAgICAvLyBEZWNveSBsYW50ZXJuIGZsYXJlIHB1bGxlZCBvZmYgdG8gdGhlIHNpZGVcbiAgICAgICAgY29uc3QgbXggPSAocDEueCArIHAyLngpIC8gMiArIDI0O1xuICAgICAgICBjb25zdCBteSA9IChwMS55ICsgcDIueSkgLyAyIC0gODtcbiAgICAgICAgY29uc3QgcHVsc2UgPSAwLjcgKyAwLjMgKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNCk7XG4gICAgICAgIGcuZmlsbFN0eWxlKDB4NmViM2U4LCAwLjI1ICogcHVsc2UpO1xuICAgICAgICBnLmZpbGxDaXJjbGUobXgsIG15LCAxNSk7XG4gICAgICAgIGcuZmlsbFN0eWxlKDB4ZmZkOThhLCAwLjk1KTtcbiAgICAgICAgZy5maWxsQ2lyY2xlKG14LCBteSwgNC41KTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHN3ZWVwVCA9IDAuMjUgKyAwLjUgKiAoMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDEuOSArIHBhdHJvbC5zd2VlcFBoYXNlICogTWF0aC5QSSAqIDIpKTtcbiAgICAgIGNvbnN0IHB4ID0gUGhhc2VyLk1hdGguTGluZWFyKHAxLngsIHAyLngsIHN3ZWVwVCk7XG4gICAgICBjb25zdCBweSA9IFBoYXNlci5NYXRoLkxpbmVhcihwMS55LCBwMi55LCBzd2VlcFQpO1xuICAgICAgY29uc3QgcmFkaXVzID0gMTUgKyAzICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDQpO1xuXG4gICAgICBnLmZpbGxTdHlsZSgweGUzNjU1YiwgMC4yMik7XG4gICAgICBnLmZpbGxDaXJjbGUocHgsIHB5LCByYWRpdXMpO1xuICAgICAgZy5saW5lU3R5bGUoMS44LCAweGZmOGI4MiwgMC44NSk7XG4gICAgICBnLnN0cm9rZUNpcmNsZShweCwgcHksIHJhZGl1cyAqIDAuNzUpO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmI4YjEsIDAuOTUpO1xuICAgICAgZy5maWxsQ2lyY2xlKHB4LCBweSwgMy41KTtcbiAgICB9XG5cbiAgICAvLyAyLiBUcmF2ZWxpbmcgR3JvdXBzICh0aW55IHdhcm0gZ2xvd2luZyBsYW50ZXJuIGNsdXN0ZXJzIGdsaWRpbmcgYWxvbmcgcm91dGVzKVxuICAgIGZvciAoY29uc3QgZ3JwIG9mIHRoaXMuc2ltLmdyb3Vwcykge1xuICAgICAgaWYgKGdycC5zdGF0dXMgIT09ICdtb3ZpbmcnIHx8ICFncnAubW92ZUZyb21JZCB8fCAhZ3JwLm1vdmVUb0lkKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHAxID0gdGhpcy5tYXBUb1NjcmVlbihnZXRTdGF0aW9uRGVmKGdycC5tb3ZlRnJvbUlkKS5ueCwgZ2V0U3RhdGlvbkRlZihncnAubW92ZUZyb21JZCkubnkpO1xuICAgICAgY29uc3QgcDIgPSB0aGlzLm1hcFRvU2NyZWVuKGdldFN0YXRpb25EZWYoZ3JwLm1vdmVUb0lkKS5ueCwgZ2V0U3RhdGlvbkRlZihncnAubW92ZVRvSWQpLm55KTtcbiAgICAgIGNvbnN0IHQgPSBQaGFzZXIuTWF0aC5DbGFtcChncnAubW92ZVByb2dyZXNzLCAwLCAxKTtcbiAgICAgIGNvbnN0IGd4ID0gUGhhc2VyLk1hdGguTGluZWFyKHAxLngsIHAyLngsIHQpO1xuICAgICAgY29uc3QgZ3kgPSBQaGFzZXIuTWF0aC5MaW5lYXIocDEueSwgcDIueSwgdCk7XG5cbiAgICAgIGNvbnN0IGFscGhhID0gZ3JwLmluRm9nID8gMC41NSA6IDAuOTY7XG4gICAgICBjb25zdCBsYW50ZXJuQ29sb3IgPSBncnAucmV0cmVhdGluZyA/IDB4ZmY5YjhhIDogMHhmZmQ5OGE7XG5cbiAgICAgIC8vIFNvZnQgd2FybSBoYWxvXG4gICAgICBnLmZpbGxTdHlsZShsYW50ZXJuQ29sb3IsIDAuMjQgKiBhbHBoYSk7XG4gICAgICBnLmZpbGxDaXJjbGUoZ3gsIGd5LCAxNSk7XG5cbiAgICAgIC8vIENsdXN0ZXIgb2YgdGlueSBsYW50ZXJuIGRvdHMgbWF0Y2hpbmcgZ3JvdXAgc2l6ZVxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBncnAuc2l6ZTsgaSsrKSB7XG4gICAgICAgIGNvbnN0IG9mZnNldFggPSAoaSAtIChncnAuc2l6ZSAtIDEpIC8gMikgKiA3O1xuICAgICAgICBjb25zdCBib2IgPSBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNyArIGkgKiAyKSAqIDEuODtcbiAgICAgICAgZy5maWxsU3R5bGUoMHhmZmY3ZGMsIGFscGhhKTtcbiAgICAgICAgZy5maWxsQ2lyY2xlKGd4ICsgb2Zmc2V0WCwgZ3kgKyBib2IsIDMuNik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVGbG9hdGluZ0NhbGxvdXRzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5mbG9hdGluZ0l0ZW1zLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBpdGVtID0gdGhpcy5mbG9hdGluZ0l0ZW1zW2ldO1xuICAgICAgaXRlbS5saWZlICs9IGR0O1xuICAgICAgY29uc3QgcHJvZ3Jlc3MgPSBpdGVtLmxpZmUgLyBpdGVtLm1heExpZmU7XG4gICAgICBpZiAocHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICBpdGVtLnRleHRPYmouZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmZsb2F0aW5nSXRlbXMuc3BsaWNlKGksIDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaXRlbS50ZXh0T2JqLnNldFkoaXRlbS5zdGFydFkgLSBwcm9ncmVzcyAqIDM0KTtcbiAgICAgICAgaXRlbS50ZXh0T2JqLnNldEFscGhhKDEgLSBNYXRoLnBvdyhwcm9ncmVzcywgMikpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IE5pZ2h0U2NlbmFyaW8sIFJvdXRlRWRnZSwgV2F5c3RhdGlvbkRlZiB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTUFYX05JR0hUUyA9IDU7XG5leHBvcnQgY29uc3QgVE9UQUxfVFJBVkVMRVJTID0gMTA7XG5cbmV4cG9ydCBjb25zdCBXQVlTVEFUSU9OUzogV2F5c3RhdGlvbkRlZltdID0gW1xuICAvLyBUaWVyIDQgXHUyMDE0IE5vcnRoZXJuICYgQ2FuYWRpYW4gU2FuY3R1YXJpZXMgKHRvcCwgYmVuZWF0aCBQb2xhcmlzKVxuICB7XG4gICAgaWQ6ICdzYW5jdHVhcnlfd2VzdCcsXG4gICAgbmFtZTogJ0xha2V2aWV3IFNhbmN0dWFyeScsXG4gICAgdHlwZTogJ3NhbmN0dWFyeScsXG4gICAgbng6IDAuMjUsXG4gICAgbnk6IDAuMjAsXG4gICAgY2FwYWNpdHk6IDEyLFxuICAgIGxvcmU6ICdOb3J0aGVybiBsYWtlc2hvcmUgYmVhY29uIHdlbGNvbWluZyB0cmF2ZWxlcnMgYWNyb3NzIHRoZSBib3JkZXIuJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdzYW5jdHVhcnlfZWFzdCcsXG4gICAgbmFtZTogJ1N0LiBDbGFpciBIYXJib3InLFxuICAgIHR5cGU6ICdzYW5jdHVhcnknLFxuICAgIG54OiAwLjU2LFxuICAgIG55OiAwLjIwLFxuICAgIGNhcGFjaXR5OiAxMixcbiAgICBsb3JlOiAnQ2FuYWRpYW4gYm9yZGVyIGhhcmJvciB3aGVyZSB3YXJtIGJlbGxzIHNpZ25hbCBzYWZlIHBhc3NhZ2UuJ1xuICB9LFxuXG4gIC8vIFRpZXIgMyBcdTIwMTQgTm9ydGhlcm4gV29vZHNcbiAge1xuICAgIGlkOiAnY2h1cmNoX25vcnRoJyxcbiAgICBuYW1lOiAnQmlyY2h3b29kIENoYXBlbCcsXG4gICAgdHlwZTogJ2NodXJjaCcsXG4gICAgbng6IDAuMTYsXG4gICAgbnk6IDAuMzcsXG4gICAgY2FwYWNpdHk6IDMsXG4gICAgaGFzQm9va0Ryb3A6IHRydWUsXG4gICAgaGFzQmFja3VwU2hlbHRlcjogdHJ1ZSxcbiAgICBsb3JlOiAnUXVpZXQgd29vZGxhbmQgY2hhcGVsIHdpdGggYSBoaWRkZW4gYm9vay1kcm9wIGNhY2hlIGFuZCBjZWxsYXIgc2hlbHRlci4nXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hhcmJvcl9pbm4nLFxuICAgIG5hbWU6ICdTdGFybGlnaHQgV2F5c3RhdGlvbicsXG4gICAgdHlwZTogJ3NhZmVob3VzZScsXG4gICAgbng6IDAuNDEsXG4gICAgbnk6IDAuMzcsXG4gICAgY2FwYWNpdHk6IDQsXG4gICAgaGFzTGF1bmRyeTogdHJ1ZSxcbiAgICBsb3JlOiAnSGlsbHRvcCBmYXJtaG91c2Ugd2hvc2Ugd2FzaGxpbmVzIGNhcnJ5IGNvZGVkIHF1aWx0IHNpZ25hbHMgbm9ydGguJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdwaW5lX2JsdWZmJyxcbiAgICBuYW1lOiAnQ2VkYXIgQmx1ZmYgTG9kZ2UnLFxuICAgIHR5cGU6ICdzYWZlaG91c2UnLFxuICAgIG54OiAwLjY0LFxuICAgIG55OiAwLjM3LFxuICAgIGNhcGFjaXR5OiAzLFxuICAgIGhhc0JhY2t1cFNoZWx0ZXI6IHRydWUsXG4gICAgbG9yZTogJ1RpbWJlciBsb2RnZSB3aXRoIGEgZGlzY3JlZXQgcm9vdC1jZWxsYXIgYmFja3VwIHNoZWx0ZXIuJ1xuICB9LFxuXG4gIC8vIFRpZXIgMiBcdTIwMTQgUml2ZXIgQ3Jvc3NpbmdzIChtaWRncm91bmQgd2luZGluZyByaXZlcilcbiAge1xuICAgIGlkOiAnZmVycnlfd2VzdCcsXG4gICAgbmFtZTogJ1dpbGxvdyBCZW5kIEZlcnJ5JyxcbiAgICB0eXBlOiAnZmVycnknLFxuICAgIG54OiAwLjI3LFxuICAgIG55OiAwLjU1LFxuICAgIGNhcGFjaXR5OiAzLFxuICAgIGRlZmF1bHRGZXJyeVdpbmRvdzogJ2Vhcmx5JyxcbiAgICBsb3JlOiAnU2hhbGxvdy1kcmFmdCB3b29kZW4gZmVycnkgY3Jvc3Npbmc7IHNlbnNpdGl2ZSB0byBzdWRkZW4gcml2ZXIgcmlzZXMuJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdmZXJyeV9lYXN0JyxcbiAgICBuYW1lOiAnU3RvbmVmb3JkIEZlcnJ5JyxcbiAgICB0eXBlOiAnZmVycnknLFxuICAgIG54OiAwLjU0LFxuICAgIG55OiAwLjU1LFxuICAgIGNhcGFjaXR5OiAzLFxuICAgIGRlZmF1bHRGZXJyeVdpbmRvdzogJ2xhdGUnLFxuICAgIGxvcmU6ICdTdG9uZS1waWVyIGNyb3NzaW5nIHdpdGggc3RlYWR5IGR1c2sgYW5kIG1pZG5pZ2h0IHRpbWV0YWJsZXMuJ1xuICB9LFxuXG4gIC8vIFRpZXIgMSBcdTIwMTQgU291dGhlcm4gTWlkbGFuZHNcbiAge1xuICAgIGlkOiAnY2h1cmNoX29haycsXG4gICAgbmFtZTogJ09sZCBPYWsgQ2hhcGVsJyxcbiAgICB0eXBlOiAnY2h1cmNoJyxcbiAgICBueDogMC4xNixcbiAgICBueTogMC43MSxcbiAgICBjYXBhY2l0eTogMyxcbiAgICBoYXNCb29rRHJvcDogdHJ1ZSxcbiAgICBsb3JlOiAnUnVyYWwgbWVldGluZ2hvdXNlIHdpdGggYSBoaWRkZW4gYm9vayBkcm9wIHN0b2NrZWQgd2l0aCBibGFua2V0cyBhbmQgcmF0aW9ucy4nXG4gIH0sXG4gIHtcbiAgICBpZDogJ21pbGxfaG91c2UnLFxuICAgIG5hbWU6ICdCcmFtYmxlIE1pbGwnLFxuICAgIHR5cGU6ICdzYWZlaG91c2UnLFxuICAgIG54OiAwLjQxLFxuICAgIG55OiAwLjcxLFxuICAgIGNhcGFjaXR5OiA0LFxuICAgIGhhc0xhdW5kcnk6IHRydWUsXG4gICAgaGFzQmFja3VwU2hlbHRlcjogdHJ1ZSxcbiAgICBsb3JlOiAnT2xkIGdyaXN0bWlsbCB3aXRoIGNvZGVkIHdhc2hsaW5lcyBhbmQgYW4gZW1lcmdlbmN5IGdyYWluLWxvZnQgc2hlbHRlci4nXG4gIH0sXG4gIHtcbiAgICBpZDogJ3JpZGdlX2Zhcm0nLFxuICAgIG5hbWU6ICdMYW50ZXJuIFJpZGdlJyxcbiAgICB0eXBlOiAnc2FmZWhvdXNlJyxcbiAgICBueDogMC42NCxcbiAgICBueTogMC43MSxcbiAgICBjYXBhY2l0eTogMyxcbiAgICBoYXNMYXVuZHJ5OiB0cnVlLFxuICAgIGxvcmU6ICdSaWRnZSBmYXJtc3RlYWQgb3Zlcmxvb2tpbmcgdGhlIGVhc3Rlcm4gcml2ZXIgcm9hZC4nXG4gIH0sXG5cbiAgLy8gVGllciAwIFx1MjAxNCBTb3V0aGVybiBTdGFnaW5nXG4gIHtcbiAgICBpZDogJ3NvdXRoX2NyZWVrJyxcbiAgICBuYW1lOiAnQ2VkYXIgQ3JlZWsnLFxuICAgIHR5cGU6ICdzYWZlaG91c2UnLFxuICAgIG54OiAwLjI3LFxuICAgIG55OiAwLjg2LFxuICAgIGNhcGFjaXR5OiA0LFxuICAgIGxvcmU6ICdTb3V0aGVybiBib3JkZXJsYW5kIHdheXN0YXRpb24gd2hlcmUgdHdpbGlnaHQgZGVwYXJ0dXJlcyBiZWdpbi4nXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NvdXRoX2hvbGxvdycsXG4gICAgbmFtZTogJ1BpbmUgSG9sbG93JyxcbiAgICB0eXBlOiAnc2FmZWhvdXNlJyxcbiAgICBueDogMC41NCxcbiAgICBueTogMC44NixcbiAgICBjYXBhY2l0eTogNCxcbiAgICBsb3JlOiAnSGlkZGVuIHZhbGxleSBiYXJuIHNoZWx0ZXJpbmcgbmV3bHkgYXJyaXZlZCB0cmF2ZWxlcnMuJ1xuICB9XG5dO1xuXG5leHBvcnQgY29uc3QgUk9VVEVfRURHRVM6IFJvdXRlRWRnZVtdID0gW1xuICAvLyBUaWVyIDAgLT4gVGllciAxXG4gIHsgaWQ6ICdlX3NjX2NvJywgZnJvbTogJ3NvdXRoX2NyZWVrJywgdG86ICdjaHVyY2hfb2FrJyB9LFxuICB7IGlkOiAnZV9zY19taCcsIGZyb206ICdzb3V0aF9jcmVlaycsIHRvOiAnbWlsbF9ob3VzZScgfSxcbiAgeyBpZDogJ2Vfc2hfbWgnLCBmcm9tOiAnc291dGhfaG9sbG93JywgdG86ICdtaWxsX2hvdXNlJyB9LFxuICB7IGlkOiAnZV9zaF9yZicsIGZyb206ICdzb3V0aF9ob2xsb3cnLCB0bzogJ3JpZGdlX2Zhcm0nIH0sXG5cbiAgLy8gVGllciAxIC0+IFRpZXIgMiAoUml2ZXIgRG9ja3MpXG4gIHsgaWQ6ICdlX2NvX2Z3JywgZnJvbTogJ2NodXJjaF9vYWsnLCB0bzogJ2ZlcnJ5X3dlc3QnIH0sXG4gIHsgaWQ6ICdlX21oX2Z3JywgZnJvbTogJ21pbGxfaG91c2UnLCB0bzogJ2ZlcnJ5X3dlc3QnIH0sXG4gIHsgaWQ6ICdlX21oX2ZlJywgZnJvbTogJ21pbGxfaG91c2UnLCB0bzogJ2ZlcnJ5X2Vhc3QnIH0sXG4gIHsgaWQ6ICdlX3JmX2ZlJywgZnJvbTogJ3JpZGdlX2Zhcm0nLCB0bzogJ2ZlcnJ5X2Vhc3QnIH0sXG5cbiAgLy8gUml2ZXJiYW5rIExhdGVyYWwgRGV0b3VyIChiaWRpcmVjdGlvbmFsKVxuICB7IGlkOiAnZV9md19mZScsIGZyb206ICdmZXJyeV93ZXN0JywgdG86ICdmZXJyeV9lYXN0JywgYmlkaXJlY3Rpb25hbDogdHJ1ZSB9LFxuXG4gIC8vIFRpZXIgMiAtPiBUaWVyIDMgKFJpdmVyIENyb3NzaW5ncylcbiAgeyBpZDogJ2VfZndfY24nLCBmcm9tOiAnZmVycnlfd2VzdCcsIHRvOiAnY2h1cmNoX25vcnRoJywgaXNSaXZlckNyb3NzaW5nOiB0cnVlIH0sXG4gIHsgaWQ6ICdlX2Z3X2hpJywgZnJvbTogJ2ZlcnJ5X3dlc3QnLCB0bzogJ2hhcmJvcl9pbm4nLCBpc1JpdmVyQ3Jvc3Npbmc6IHRydWUgfSxcbiAgeyBpZDogJ2VfZmVfaGknLCBmcm9tOiAnZmVycnlfZWFzdCcsIHRvOiAnaGFyYm9yX2lubicsIGlzUml2ZXJDcm9zc2luZzogdHJ1ZSB9LFxuICB7IGlkOiAnZV9mZV9wYicsIGZyb206ICdmZXJyeV9lYXN0JywgdG86ICdwaW5lX2JsdWZmJywgaXNSaXZlckNyb3NzaW5nOiB0cnVlIH0sXG5cbiAgLy8gVGllciAzIC0+IFRpZXIgNCAoU2FuY3R1YXJpZXMpXG4gIHsgaWQ6ICdlX2NuX3N3JywgZnJvbTogJ2NodXJjaF9ub3J0aCcsIHRvOiAnc2FuY3R1YXJ5X3dlc3QnIH0sXG4gIHsgaWQ6ICdlX2hpX3N3JywgZnJvbTogJ2hhcmJvcl9pbm4nLCB0bzogJ3NhbmN0dWFyeV93ZXN0JyB9LFxuICB7IGlkOiAnZV9oaV9zZScsIGZyb206ICdoYXJib3JfaW5uJywgdG86ICdzYW5jdHVhcnlfZWFzdCcgfSxcbiAgeyBpZDogJ2VfcGJfc2UnLCBmcm9tOiAncGluZV9ibHVmZicsIHRvOiAnc2FuY3R1YXJ5X2Vhc3QnIH1cbl07XG5cbmV4cG9ydCBjb25zdCBOSUdIVF9TQ0VOQVJJT1M6IE5pZ2h0U2NlbmFyaW9bXSA9IFtcbiAge1xuICAgIG5pZ2h0OiAxLFxuICAgIHRpdGxlOiAnQ2xlYXIgRHVzayBPdmVyIHRoZSBWYWxsZXknLFxuICAgIGZvcmVjYXN0OlxuICAgICAgJ1RoaWNrIGZvZyBzZXR0bGVzIGFsb25nIE9sZCBPYWsgQ2hhcGVsIHJvYWQsIGNvbmNlYWxpbmcgdHJhdmVsZXJzLiBBIHBhdHJvbCBzd2VlcHMgdGhlIHJvYWQgYmV0d2VlbiBQaW5lIEhvbGxvdyBhbmQgQnJhbWJsZSBNaWxsLicsXG4gICAgZGVjb3lzR3JhbnRlZDogMixcbiAgICBwYXRyb2xzOiBbXG4gICAgICB7IGlkOiAncDFfMScsIGVkZ2VJZDogJ2Vfc2hfbWgnLCB3aW5kb3c6ICdhbGwnLCBsYWJlbDogJ1NvdXRoIFJvYWQgUGF0cm9sJyB9XG4gICAgXSxcbiAgICBmb2dFZGdlSWRzOiBbJ2Vfc2NfY28nLCAnZV9md19jbiddLFxuICAgIGZsb29kZWRTdGF0aW9uSWRzOiBbXSxcbiAgICBhcnJpdmFsczogW1xuICAgICAgeyBpZDogJ2cxJywgbmFtZTogJ1JpdmVyIFF1YXJ0ZXQnLCBzaXplOiAyLCBzdGF0aW9uSWQ6ICdzb3V0aF9jcmVlaycsIHN0YW1pbmE6IDMgfSxcbiAgICAgIHsgaWQ6ICdnMicsIG5hbWU6ICdNZWFkb3dicm9vayBQYWlyJywgc2l6ZTogMiwgc3RhdGlvbklkOiAnc291dGhfaG9sbG93Jywgc3RhbWluYTogMyB9XG4gICAgXVxuICB9LFxuICB7XG4gICAgbmlnaHQ6IDIsXG4gICAgdGl0bGU6ICdSaXZlcmJhbmsgUGF0cm9scyAmIE1pc3QnLFxuICAgIGZvcmVjYXN0OlxuICAgICAgJ1BhdHJvbHMgd2F0Y2ggV2lsbG93IEJlbmQgRmVycnkgZHVyaW5nIEVhcmx5IER1c2sgXHUyMDE0IHN3aXRjaCBpdHMgZmVycnkgdGltZXRhYmxlIHRvIExhdGUgTmlnaHQgb3IgZGVwbG95IGEgRGVjb3khIFR3byBtb3JlIGdyb3VwcyBhcnJpdmUgYXQgZHVzay4nLFxuICAgIGRlY295c0dyYW50ZWQ6IDIsXG4gICAgcGF0cm9sczogW1xuICAgICAgeyBpZDogJ3AyXzEnLCBlZGdlSWQ6ICdlX2Z3X2hpJywgd2luZG93OiAnZWFybHknLCBsYWJlbDogJ0Vhcmx5IFJpdmVyIFBhdHJvbCcgfSxcbiAgICAgIHsgaWQ6ICdwMl8yJywgZWRnZUlkOiAnZV9yZl9mZScsIHdpbmRvdzogJ2FsbCcsIGxhYmVsOiAnUmlkZ2UgUm9hZCBQYXRyb2wnIH1cbiAgICBdLFxuICAgIGZvZ0VkZ2VJZHM6IFsnZV9taF9mZScsICdlX2ZlX2hpJ10sXG4gICAgZmxvb2RlZFN0YXRpb25JZHM6IFtdLFxuICAgIGFycml2YWxzOiBbXG4gICAgICB7IGlkOiAnZzMnLCBuYW1lOiAnQ2VkYXIgR3VpZGVzJywgc2l6ZTogMiwgc3RhdGlvbklkOiAnc291dGhfY3JlZWsnLCBzdGFtaW5hOiAzIH0sXG4gICAgICB7IGlkOiAnZzQnLCBuYW1lOiAnTG9uZSBXYXlmYXJlcicsIHNpemU6IDEsIHN0YXRpb25JZDogJ3NvdXRoX2hvbGxvdycsIHN0YW1pbmE6IDMgfVxuICAgIF1cbiAgfSxcbiAge1xuICAgIG5pZ2h0OiAzLFxuICAgIHRpdGxlOiAnU3VkZGVuIFJpdmVyIFJpc2UnLFxuICAgIGZvcmVjYXN0OlxuICAgICAgJ0hlYXZ5IHVwc3RyZWFtIHJhaW4gZmxvb2RzIFdpbGxvdyBCZW5kIEZlcnJ5ISBSZXJvdXRlIHRyYXZlbGVycyBhY3Jvc3MgU3RvbmVmb3JkIEZlcnJ5IG9yIGFsb25nIHRoZSByaXZlcmJhbmsgdHJhaWwuIEZpbmFsIGdyb3VwcyBlbnRlciB0aGUgbmV0d29yay4nLFxuICAgIGRlY295c0dyYW50ZWQ6IDIsXG4gICAgcGF0cm9sczogW1xuICAgICAgeyBpZDogJ3AzXzEnLCBlZGdlSWQ6ICdlX21oX2ZlJywgd2luZG93OiAnYWxsJywgbGFiZWw6ICdNaWxsZm9yZCBQYXRyb2wnIH0sXG4gICAgICB7IGlkOiAncDNfMicsIGVkZ2VJZDogJ2VfZmVfcGInLCB3aW5kb3c6ICdsYXRlJywgbGFiZWw6ICdMYXRlIEJsdWZmIFBhdHJvbCcgfVxuICAgIF0sXG4gICAgZm9nRWRnZUlkczogWydlX2ZlX2hpJywgJ2VfY25fc3cnXSxcbiAgICBmbG9vZGVkU3RhdGlvbklkczogWydmZXJyeV93ZXN0J10sXG4gICAgYXJyaXZhbHM6IFtcbiAgICAgIHsgaWQ6ICdnNScsIG5hbWU6ICdPYWsgR3JvdmUgS2luJywgc2l6ZTogMiwgc3RhdGlvbklkOiAnc291dGhfaG9sbG93Jywgc3RhbWluYTogMyB9LFxuICAgICAgeyBpZDogJ2c2JywgbmFtZTogJ0xhbnRlcm4gUnVubmVyJywgc2l6ZTogMSwgc3RhdGlvbklkOiAnc291dGhfY3JlZWsnLCBzdGFtaW5hOiAzIH1cbiAgICBdXG4gIH0sXG4gIHtcbiAgICBuaWdodDogNCxcbiAgICB0aXRsZTogJ05vcnRoZXJuIFJpZGdlIFdhdGNoJyxcbiAgICBmb3JlY2FzdDpcbiAgICAgICdSaXZlciB3YXRlcnMgcmVjZWRlIGFuZCBXaWxsb3cgQmVuZCBGZXJyeSByZW9wZW5zLiBQYXRyb2xzIHRpZ2h0ZW4gYXJvdW5kIHRoZSBub3J0aGVybiBib3JkZXIgcm9hZHMgXHUyMDE0IHVzZSBmb2csIGRlY295cywgYW5kIGNvZGVkIHdhc2hsaW5lcy4nLFxuICAgIGRlY295c0dyYW50ZWQ6IDIsXG4gICAgcGF0cm9sczogW1xuICAgICAgeyBpZDogJ3A0XzEnLCBlZGdlSWQ6ICdlX2hpX3N3Jywgd2luZG93OiAnYWxsJywgbGFiZWw6ICdMYWtldmlldyBQYXRyb2wnIH0sXG4gICAgICB7IGlkOiAncDRfMicsIGVkZ2VJZDogJ2VfcGJfc2UnLCB3aW5kb3c6ICdhbGwnLCBsYWJlbDogJ0hhcmJvciBSb2FkIFBhdHJvbCcgfVxuICAgIF0sXG4gICAgZm9nRWRnZUlkczogWydlX2NuX3N3JywgJ2VfZndfaGknLCAnZV9taF9mdyddLFxuICAgIGZsb29kZWRTdGF0aW9uSWRzOiBbXSxcbiAgICBhcnJpdmFsczogW11cbiAgfSxcbiAge1xuICAgIG5pZ2h0OiA1LFxuICAgIHRpdGxlOiAnRmluYWwgTmlnaHQgQmVmb3JlIERhd24nLFxuICAgIGZvcmVjYXN0OlxuICAgICAgJ0xhc3Qgd2F0Y2ggYmVmb3JlIHRoZSBzcHJpbmcgdGhhdyEgQnJpbmcgYWxsIHJlbWFpbmluZyB0cmF2ZWxlcnMgYWNyb3NzIHRoZSBib3JkZXIgdG8gTGFrZXZpZXcgU2FuY3R1YXJ5IG9yIFN0LiBDbGFpciBIYXJib3IuJyxcbiAgICBkZWNveXNHcmFudGVkOiAyLFxuICAgIHBhdHJvbHM6IFtcbiAgICAgIHsgaWQ6ICdwNV8xJywgZWRnZUlkOiAnZV9oaV9zZScsIHdpbmRvdzogJ2FsbCcsIGxhYmVsOiAnQm9yZGVyIENyb3NzaW5nIFBhdHJvbCcgfSxcbiAgICAgIHsgaWQ6ICdwNV8yJywgZWRnZUlkOiAnZV9mZV9oaScsIHdpbmRvdzogJ2Vhcmx5JywgbGFiZWw6ICdFYXJseSBTdG9uZWZvcmQgUGF0cm9sJyB9XG4gICAgXSxcbiAgICBmb2dFZGdlSWRzOiBbJ2VfY25fc3cnLCAnZV9oaV9zdycsICdlX3BiX3NlJ10sXG4gICAgZmxvb2RlZFN0YXRpb25JZHM6IFtdLFxuICAgIGFycml2YWxzOiBbXVxuICB9XG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0U3RhdGlvbkRlZihpZDogc3RyaW5nKTogV2F5c3RhdGlvbkRlZiB7XG4gIGNvbnN0IGZvdW5kID0gV0FZU1RBVElPTlMuZmluZCgocykgPT4gcy5pZCA9PT0gaWQpO1xuICBpZiAoIWZvdW5kKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKGBVbmtub3duIHdheXN0YXRpb246ICR7aWR9YCk7XG4gIH1cbiAgcmV0dXJuIGZvdW5kO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0T3V0Z29pbmdFZGdlcyhzdGF0aW9uSWQ6IHN0cmluZyk6IEFycmF5PHsgZWRnZTogUm91dGVFZGdlOyB0YXJnZXRJZDogc3RyaW5nIH0+IHtcbiAgY29uc3QgcmVzdWx0czogQXJyYXk8eyBlZGdlOiBSb3V0ZUVkZ2U7IHRhcmdldElkOiBzdHJpbmcgfT4gPSBbXTtcbiAgZm9yIChjb25zdCBlZGdlIG9mIFJPVVRFX0VER0VTKSB7XG4gICAgaWYgKGVkZ2UuZnJvbSA9PT0gc3RhdGlvbklkKSB7XG4gICAgICByZXN1bHRzLnB1c2goeyBlZGdlLCB0YXJnZXRJZDogZWRnZS50byB9KTtcbiAgICB9IGVsc2UgaWYgKGVkZ2UuYmlkaXJlY3Rpb25hbCAmJiBlZGdlLnRvID09PSBzdGF0aW9uSWQpIHtcbiAgICAgIHJlc3VsdHMucHVzaCh7IGVkZ2UsIHRhcmdldElkOiBlZGdlLmZyb20gfSk7XG4gICAgfVxuICB9XG4gIHJldHVybiByZXN1bHRzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZmluZEVkZ2VCZXR3ZWVuKGZyb21JZDogc3RyaW5nLCB0b0lkOiBzdHJpbmcpOiBSb3V0ZUVkZ2UgfCBudWxsIHtcbiAgZm9yIChjb25zdCBlZGdlIG9mIFJPVVRFX0VER0VTKSB7XG4gICAgaWYgKGVkZ2UuZnJvbSA9PT0gZnJvbUlkICYmIGVkZ2UudG8gPT09IHRvSWQpIHJldHVybiBlZGdlO1xuICAgIGlmIChlZGdlLmJpZGlyZWN0aW9uYWwgJiYgZWRnZS5mcm9tID09PSB0b0lkICYmIGVkZ2UudG8gPT09IGZyb21JZCkgcmV0dXJuIGVkZ2U7XG4gIH1cbiAgcmV0dXJuIG51bGw7XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIGZpbmRFZGdlQmV0d2VlbixcbiAgZ2V0T3V0Z29pbmdFZGdlcyxcbiAgZ2V0U3RhdGlvbkRlZixcbiAgTUFYX05JR0hUUyxcbiAgTklHSFRfU0NFTkFSSU9TLFxuICBST1VURV9FREdFUyxcbiAgVE9UQUxfVFJBVkVMRVJTLFxuICBXQVlTVEFUSU9OU1xufSBmcm9tICcuL21hcERhdGEnO1xuaW1wb3J0IHR5cGUgeyBTZnhLaW5kIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7XG4gIEFjdGl2ZVBhdHJvbCxcbiAgRGF3bkV2ZW50TG9nLFxuICBGZXJyeVdpbmRvdyxcbiAgRmxvYXRpbmdDYWxsb3V0LFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgTGFudGVyblNpZ25hbCxcbiAgTmlnaHRTY2VuYXJpbyxcbiAgUGhhc2VTdGF0ZSxcbiAgU2NyZWVuU3RhdGUsXG4gIFRyYXZlbGVyR3JvdXAsXG4gIFdheXN0YXRpb25TdGF0ZVxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW11bGF0aW9uRXZlbnRzIHtcbiAgY2hhbmdlOiAoKSA9PiB2b2lkO1xuICBzZng6IChraW5kOiBTZnhLaW5kKSA9PiB2b2lkO1xuICBjYWxsb3V0OiAoYzogRmxvYXRpbmdDYWxsb3V0KSA9PiB2b2lkO1xuICBkYXduOiAoKSA9PiB2b2lkO1xuICBnYW1lb3ZlcjogKHZpY3Rvcnk6IGJvb2xlYW4pID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBSZWxheVNpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltdWxhdGlvbkV2ZW50cz4ge1xuICBwdWJsaWMgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyBwaGFzZTogUGhhc2VTdGF0ZSA9ICdkdXNrJztcbiAgcHVibGljIG5pZ2h0ID0gMTtcbiAgcHVibGljIHNlY3JlY3kgPSAxMDA7XG4gIHB1YmxpYyBzdXBwbGllcyA9IDQ7XG4gIHB1YmxpYyBkZWNveXNSZW1haW5pbmcgPSAyO1xuICBwdWJsaWMgc2NvcmUgPSAwO1xuICBwdWJsaWMgc2VsZWN0ZWRTdGF0aW9uSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgdmljdG9yeSA9IGZhbHNlO1xuICBwdWJsaWMgZW5kUmVhc29uID0gJyc7XG4gIHB1YmxpYyBmYXN0UGFjZSA9IGZhbHNlO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG5cbiAgcHVibGljIG5pZ2h0RWxhcHNlZCA9IDA7XG4gIHB1YmxpYyByZWFkb25seSBuaWdodER1cmF0aW9uID0gNi41O1xuXG4gIHB1YmxpYyBzdGF0aW9uczogUmVjb3JkPHN0cmluZywgV2F5c3RhdGlvblN0YXRlPiA9IHt9O1xuICBwdWJsaWMgZ3JvdXBzOiBUcmF2ZWxlckdyb3VwW10gPSBbXTtcbiAgcHVibGljIHBhdHJvbHM6IEFjdGl2ZVBhdHJvbFtdID0gW107XG4gIHB1YmxpYyBmb2dFZGdlSWRzOiBTZXQ8c3RyaW5nPiA9IG5ldyBTZXQoKTtcbiAgcHVibGljIGRlY295c09uRWRnZXM6IFNldDxzdHJpbmc+ID0gbmV3IFNldCgpO1xuICBwdWJsaWMgZGF3bkV2ZW50czogRGF3bkV2ZW50TG9nW10gPSBbXTtcblxuICBwcml2YXRlIG5leHRDYWxsb3V0SWQgPSAxO1xuICBwcml2YXRlIGhhc0V2ZXJQbG90dGVkUm91dGUgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuaW5pdEZyZXNoU3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0RnJlc2hTdGF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICd0aXRsZSc7XG4gICAgdGhpcy5waGFzZSA9ICdkdXNrJztcbiAgICB0aGlzLm5pZ2h0ID0gMTtcbiAgICB0aGlzLnNlY3JlY3kgPSAxMDA7XG4gICAgdGhpcy5zdXBwbGllcyA9IDQ7XG4gICAgdGhpcy5kZWNveXNSZW1haW5pbmcgPSAyO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuc2VsZWN0ZWRTdGF0aW9uSWQgPSAnc291dGhfY3JlZWsnO1xuICAgIHRoaXMudmljdG9yeSA9IGZhbHNlO1xuICAgIHRoaXMuZW5kUmVhc29uID0gJyc7XG4gICAgdGhpcy5mYXN0UGFjZSA9IGZhbHNlO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5uaWdodEVsYXBzZWQgPSAwO1xuICAgIHRoaXMuZ3JvdXBzID0gW107XG4gICAgdGhpcy5wYXRyb2xzID0gW107XG4gICAgdGhpcy5mb2dFZGdlSWRzLmNsZWFyKCk7XG4gICAgdGhpcy5kZWNveXNPbkVkZ2VzLmNsZWFyKCk7XG4gICAgdGhpcy5kYXduRXZlbnRzID0gW107XG4gICAgdGhpcy5oYXNFdmVyUGxvdHRlZFJvdXRlID0gZmFsc2U7XG5cbiAgICB0aGlzLnN0YXRpb25zID0ge307XG4gICAgZm9yIChjb25zdCBkZWYgb2YgV0FZU1RBVElPTlMpIHtcbiAgICAgIHRoaXMuc3RhdGlvbnNbZGVmLmlkXSA9IHtcbiAgICAgICAgaWQ6IGRlZi5pZCxcbiAgICAgICAgbGFudGVybjogJ2FtYmVyJyxcbiAgICAgICAgbGF1bmRyeTogJ3F1aWx0X3NhZmUnLFxuICAgICAgICBmZXJyeVdpbmRvdzogZGVmLmRlZmF1bHRGZXJyeVdpbmRvdyA/PyAnZWFybHknLFxuICAgICAgICBmbG9vZGVkOiBmYWxzZSxcbiAgICAgICAgYm9va0Ryb3BBdmFpbGFibGU6IEJvb2xlYW4oZGVmLmhhc0Jvb2tEcm9wKSxcbiAgICAgICAgYmFja3VwU2hlbHRlckFjdGl2ZTogZmFsc2UsXG4gICAgICAgIGJhY2t1cFNoZWx0ZXJVc2VkOiBmYWxzZSxcbiAgICAgICAgZXh0cmFDYXBhY2l0eTogMFxuICAgICAgfTtcbiAgICB9XG5cbiAgICB0aGlzLmxvYWROaWdodFNjZW5hcmlvKDEpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdDYW1wYWlnbigpOiB2b2lkIHtcbiAgICB0aGlzLmluaXRGcmVzaFN0YXRlKCk7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5zZWxlY3RlZFN0YXRpb25JZCA9ICdzb3V0aF9jcmVlayc7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAncnVzdGxlJyk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTY2VuYXJpbyhuaWdodE51bSA9IHRoaXMubmlnaHQpOiBOaWdodFNjZW5hcmlvIHtcbiAgICByZXR1cm4gTklHSFRfU0NFTkFSSU9TW01hdGgubWluKG5pZ2h0TnVtIC0gMSwgTklHSFRfU0NFTkFSSU9TLmxlbmd0aCAtIDEpXTtcbiAgfVxuXG4gIHByaXZhdGUgbG9hZE5pZ2h0U2NlbmFyaW8obmlnaHROdW06IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMubmlnaHQgPSBuaWdodE51bTtcbiAgICB0aGlzLnBoYXNlID0gJ2R1c2snO1xuICAgIHRoaXMubmlnaHRFbGFwc2VkID0gMDtcbiAgICB0aGlzLmRhd25FdmVudHMgPSBbXTtcbiAgICB0aGlzLmRlY295c09uRWRnZXMuY2xlYXIoKTtcblxuICAgIGNvbnN0IHNjZW5hcmlvID0gdGhpcy5nZXRTY2VuYXJpbyhuaWdodE51bSk7XG4gICAgdGhpcy5kZWNveXNSZW1haW5pbmcgPSBzY2VuYXJpby5kZWNveXNHcmFudGVkO1xuXG4gICAgdGhpcy5mb2dFZGdlSWRzID0gbmV3IFNldChzY2VuYXJpby5mb2dFZGdlSWRzKTtcbiAgICB0aGlzLnBhdHJvbHMgPSBzY2VuYXJpby5wYXRyb2xzLm1hcCgocCwgaWR4KSA9PiAoe1xuICAgICAgLi4ucCxcbiAgICAgIGRpc3RyYWN0ZWQ6IGZhbHNlLFxuICAgICAgc3dlZXBQaGFzZTogKGlkeCAqIDAuMzcpICUgMVxuICAgIH0pKTtcblxuICAgIGZvciAoY29uc3Qgc3Qgb2YgT2JqZWN0LnZhbHVlcyh0aGlzLnN0YXRpb25zKSkge1xuICAgICAgc3QuZmxvb2RlZCA9IHNjZW5hcmlvLmZsb29kZWRTdGF0aW9uSWRzLmluY2x1ZGVzKHN0LmlkKTtcbiAgICAgIHN0LmJhY2t1cFNoZWx0ZXJBY3RpdmUgPSBmYWxzZTtcbiAgICAgIHN0LmV4dHJhQ2FwYWNpdHkgPSAwO1xuICAgICAgaWYgKHN0LmxhbnRlcm4gPT09ICdyZWQnKSB7XG4gICAgICAgIHN0LmxhbnRlcm4gPSAnYW1iZXInO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgYXJyIG9mIHNjZW5hcmlvLmFycml2YWxzKSB7XG4gICAgICB0aGlzLmdyb3Vwcy5wdXNoKHtcbiAgICAgICAgaWQ6IGFyci5pZCxcbiAgICAgICAgbmFtZTogYXJyLm5hbWUsXG4gICAgICAgIHNpemU6IGFyci5zaXplLFxuICAgICAgICBjdXJyZW50Tm9kZUlkOiBhcnIuc3RhdGlvbklkLFxuICAgICAgICBwbGFubmVkVGFyZ2V0SWQ6IG51bGwsXG4gICAgICAgIHN0YW1pbmE6IGFyci5zdGFtaW5hLFxuICAgICAgICBtYXhTdGFtaW5hOiAzLFxuICAgICAgICBzdGF0dXM6ICd3YWl0aW5nJyxcbiAgICAgICAgbW92ZUZyb21JZDogbnVsbCxcbiAgICAgICAgbW92ZVRvSWQ6IG51bGwsXG4gICAgICAgIG1vdmVFZGdlSWQ6IG51bGwsXG4gICAgICAgIG1vdmVQcm9ncmVzczogMCxcbiAgICAgICAgbW92ZVNwZWVkOiAwLjIyLFxuICAgICAgICBpbkZvZzogZmFsc2UsXG4gICAgICAgIHJldHJlYXRpbmc6IGZhbHNlLFxuICAgICAgICBlbmNvdW50ZXJlZFBhdHJvbDogZmFsc2UsXG4gICAgICAgIHN0ZWFsdGhCb251czogZmFsc2UsXG4gICAgICAgIGRlcGFydHVyZVdpbmRvdzogJ2Vhcmx5J1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBnIG9mIHRoaXMuZ3JvdXBzKSB7XG4gICAgICBpZiAoZy5zdGF0dXMgIT09ICdzYW5jdHVhcnknKSB7XG4gICAgICAgIGcuc3RhdHVzID0gJ3dhaXRpbmcnO1xuICAgICAgICBnLnBsYW5uZWRUYXJnZXRJZCA9IG51bGw7XG4gICAgICAgIGcubW92ZUZyb21JZCA9IG51bGw7XG4gICAgICAgIGcubW92ZVRvSWQgPSBudWxsO1xuICAgICAgICBnLm1vdmVFZGdlSWQgPSBudWxsO1xuICAgICAgICBnLm1vdmVQcm9ncmVzcyA9IDA7XG4gICAgICAgIGcucmV0cmVhdGluZyA9IGZhbHNlO1xuICAgICAgICBnLmVuY291bnRlcmVkUGF0cm9sID0gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQXV0by1zZWxlY3QgZmlyc3Qgc3RhdGlvbiB3aXRoIHdhaXRpbmcgdHJhdmVsZXJzXG4gICAgY29uc3QgZmlyc3RXYWl0aW5nID0gdGhpcy5ncm91cHMuZmluZCgoZykgPT4gZy5zdGF0dXMgPT09ICd3YWl0aW5nJyk7XG4gICAgaWYgKGZpcnN0V2FpdGluZykge1xuICAgICAgdGhpcy5zZWxlY3RlZFN0YXRpb25JZCA9IGZpcnN0V2FpdGluZy5jdXJyZW50Tm9kZUlkO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRTYW5jdHVhcnlDb3VudCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLmdyb3Vwc1xuICAgICAgLmZpbHRlcigoZykgPT4gZy5zdGF0dXMgPT09ICdzYW5jdHVhcnknKVxuICAgICAgLnJlZHVjZSgoYWNjLCBnKSA9PiBhY2MgKyBnLnNpemUsIDApO1xuICB9XG5cbiAgcHVibGljIGdldEdyb3Vwc0F0U3RhdGlvbihzdGF0aW9uSWQ6IHN0cmluZyk6IFRyYXZlbGVyR3JvdXBbXSB7XG4gICAgcmV0dXJuIHRoaXMuZ3JvdXBzLmZpbHRlcihcbiAgICAgIChnKSA9PiBnLmN1cnJlbnROb2RlSWQgPT09IHN0YXRpb25JZCAmJiBnLnN0YXR1cyAhPT0gJ21vdmluZydcbiAgICApO1xuICB9XG5cbiAgcHVibGljIGdldFN0YXRpb25PY2N1cGFuY3koc3RhdGlvbklkOiBzdHJpbmcpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLmdldEdyb3Vwc0F0U3RhdGlvbihzdGF0aW9uSWQpLnJlZHVjZSgoc3VtLCBnKSA9PiBzdW0gKyBnLnNpemUsIDApO1xuICB9XG5cbiAgcHVibGljIGdldEVmZmVjdGl2ZUNhcGFjaXR5KHN0YXRpb25JZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgICBjb25zdCBkZWYgPSBnZXRTdGF0aW9uRGVmKHN0YXRpb25JZCk7XG4gICAgY29uc3Qgc3QgPSB0aGlzLnN0YXRpb25zW3N0YXRpb25JZF07XG4gICAgcmV0dXJuIGRlZi5jYXBhY2l0eSArIChzdD8uZXh0cmFDYXBhY2l0eSA/PyAwKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRQbGFubmVkSW5jb21pbmdDb3VudChzdGF0aW9uSWQ6IHN0cmluZyk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuZ3JvdXBzXG4gICAgICAuZmlsdGVyKChnKSA9PiBnLnN0YXR1cyA9PT0gJ3dhaXRpbmcnICYmIGcucGxhbm5lZFRhcmdldElkID09PSBzdGF0aW9uSWQpXG4gICAgICAucmVkdWNlKChzdW0sIGcpID0+IHN1bSArIGcuc2l6ZSwgMCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0UGF0cm9sT25FZGdlKGVkZ2VJZDogc3RyaW5nKTogQWN0aXZlUGF0cm9sIHwgdW5kZWZpbmVkIHtcbiAgICByZXR1cm4gdGhpcy5wYXRyb2xzLmZpbmQoKHApID0+IHAuZWRnZUlkID09PSBlZGdlSWQpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdFN0YXRpb24oc3RhdGlvbklkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIC8vIFF1aWNrLXBsb3Qgc2hvcnRjdXQgZHVyaW5nIGR1c2s6IGlmIGEgc3RhdGlvbiB3aXRoIHdhaXRpbmcgdHJhdmVsZXJzIGlzIGFscmVhZHkgc2VsZWN0ZWRcbiAgICAvLyBhbmQgdGhlIHBsYXllciB0YXBzIGEgY29ubmVjdGVkIG5vcnRod2FyZCBzdGF0aW9uLCBhc3NpZ24gdGhlIHJvdXRlIGltbWVkaWF0ZWx5IVxuICAgIGlmIChcbiAgICAgIHRoaXMucGhhc2UgPT09ICdkdXNrJyAmJlxuICAgICAgc3RhdGlvbklkICYmXG4gICAgICB0aGlzLnNlbGVjdGVkU3RhdGlvbklkICYmXG4gICAgICBzdGF0aW9uSWQgIT09IHRoaXMuc2VsZWN0ZWRTdGF0aW9uSWRcbiAgICApIHtcbiAgICAgIGNvbnN0IGVkZ2UgPSBmaW5kRWRnZUJldHdlZW4odGhpcy5zZWxlY3RlZFN0YXRpb25JZCwgc3RhdGlvbklkKTtcbiAgICAgIGNvbnN0IHdhaXRpbmdIZXJlID0gdGhpcy5nZXRHcm91cHNBdFN0YXRpb24odGhpcy5zZWxlY3RlZFN0YXRpb25JZCkuZmlsdGVyKFxuICAgICAgICAoZykgPT4gZy5zdGF0dXMgPT09ICd3YWl0aW5nJ1xuICAgICAgKTtcbiAgICAgIGlmIChlZGdlICYmIHdhaXRpbmdIZXJlLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgdGFyZ2V0R3JvdXAgPVxuICAgICAgICAgIHdhaXRpbmdIZXJlLmZpbmQoKGcpID0+IGcucGxhbm5lZFRhcmdldElkID09PSBudWxsKSA/PyB3YWl0aW5nSGVyZVswXTtcbiAgICAgICAgaWYgKHRoaXMuYXNzaWduUm91dGUodGFyZ2V0R3JvdXAuaWQsIHN0YXRpb25JZCkpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnNlbGVjdGVkU3RhdGlvbklkID0gc3RhdGlvbklkO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3J1c3RsZScpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBwdWJsaWMgYXNzaWduUm91dGUoZ3JvdXBJZDogc3RyaW5nLCB0YXJnZXRTdGF0aW9uSWQ6IHN0cmluZyB8IG51bGwpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBoYXNlICE9PSAnZHVzaycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBncm91cCA9IHRoaXMuZ3JvdXBzLmZpbmQoKGcpID0+IGcuaWQgPT09IGdyb3VwSWQpO1xuICAgIGlmICghZ3JvdXAgfHwgZ3JvdXAuc3RhdHVzICE9PSAnd2FpdGluZycpIHJldHVybiBmYWxzZTtcblxuICAgIGlmICh0YXJnZXRTdGF0aW9uSWQgPT09IG51bGwpIHtcbiAgICAgIGdyb3VwLnBsYW5uZWRUYXJnZXRJZCA9IG51bGw7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdsYW50ZXJuJyk7XG4gICAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgY29uc3QgZWRnZSA9IGZpbmRFZGdlQmV0d2Vlbihncm91cC5jdXJyZW50Tm9kZUlkLCB0YXJnZXRTdGF0aW9uSWQpO1xuICAgIGlmICghZWRnZSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3Qgb3JpZ2luU3QgPSB0aGlzLnN0YXRpb25zW2dyb3VwLmN1cnJlbnROb2RlSWRdO1xuICAgIGlmIChvcmlnaW5TdC5mbG9vZGVkICYmIGVkZ2UuaXNSaXZlckNyb3NzaW5nKSB7XG4gICAgICBjb25zdCBkZWYgPSBnZXRTdGF0aW9uRGVmKGdyb3VwLmN1cnJlbnROb2RlSWQpO1xuICAgICAgdGhpcy5wdXNoQ2FsbG91dChkZWYubngsIGRlZi5ueSAtIDAuMDUsICdSaXZlciBGbG9vZGVkIFx1MjAxNCBSZXJvdXRlIScsICcjZmZiOGIxJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdwYXRyb2wnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBpZiAoZ3JvdXAuc3RhbWluYSA8PSAwKSB7XG4gICAgICBjb25zdCBkZWYgPSBnZXRTdGF0aW9uRGVmKGdyb3VwLmN1cnJlbnROb2RlSWQpO1xuICAgICAgdGhpcy5wdXNoQ2FsbG91dChkZWYubngsIGRlZi5ueSAtIDAuMDUsICdFeGhhdXN0ZWQgXHUyMDE0IFNoYXJlIFN1cHBsaWVzIScsICcjZmZkOThhJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdwYXRyb2wnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBTZXR0aW5nIGEgcm91dGUgc3dpdGNoZXMgYSBCbHVlIChIb2xkKSBsYW50ZXJuIGJhY2sgdG8gQW1iZXIgKFByb2NlZWQpXG4gICAgaWYgKG9yaWdpblN0LmxhbnRlcm4gPT09ICdibHVlJykge1xuICAgICAgb3JpZ2luU3QubGFudGVybiA9ICdhbWJlcic7XG4gICAgfVxuXG4gICAgZ3JvdXAucGxhbm5lZFRhcmdldElkID0gdGFyZ2V0U3RhdGlvbklkO1xuICAgIHRoaXMuaGFzRXZlclBsb3R0ZWRSb3V0ZSA9IHRydWU7XG4gICAgdGhpcy5lbWl0KCdzZngnLCBlZGdlLmlzUml2ZXJDcm9zc2luZyA/ICdmZXJyeScgOiAnbGFudGVybicpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgc2V0TGFudGVyblNpZ25hbChzdGF0aW9uSWQ6IHN0cmluZywgc2lnbmFsOiBMYW50ZXJuU2lnbmFsKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5waGFzZSAhPT0gJ2R1c2snKSByZXR1cm47XG4gICAgY29uc3Qgc3QgPSB0aGlzLnN0YXRpb25zW3N0YXRpb25JZF07XG4gICAgaWYgKCFzdCkgcmV0dXJuO1xuICAgIHN0LmxhbnRlcm4gPSBzaWduYWw7XG4gICAgaWYgKHNpZ25hbCA9PT0gJ2JsdWUnKSB7XG4gICAgICAvLyBIb2xkIHNpZ25hbCBrZWVwcyBncm91cHMgYXQgdGhpcyBzdGF0aW9uIHNoZWx0ZXJlZCB0b25pZ2h0XG4gICAgICBmb3IgKGNvbnN0IGcgb2YgdGhpcy5nZXRHcm91cHNBdFN0YXRpb24oc3RhdGlvbklkKSkge1xuICAgICAgICBpZiAoZy5zdGF0dXMgPT09ICd3YWl0aW5nJykgZy5wbGFubmVkVGFyZ2V0SWQgPSBudWxsO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdsYW50ZXJuJyk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVMYXVuZHJ5U2lnbmFsKHN0YXRpb25JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5waGFzZSAhPT0gJ2R1c2snKSByZXR1cm47XG4gICAgY29uc3QgZGVmID0gZ2V0U3RhdGlvbkRlZihzdGF0aW9uSWQpO1xuICAgIGNvbnN0IHN0ID0gdGhpcy5zdGF0aW9uc1tzdGF0aW9uSWRdO1xuICAgIGlmICghZGVmLmhhc0xhdW5kcnkgfHwgIXN0KSByZXR1cm47XG4gICAgc3QubGF1bmRyeSA9IHN0LmxhdW5kcnkgPT09ICdxdWlsdF9zYWZlJyA/ICdjb2F0X3dhcm4nIDogJ3F1aWx0X3NhZmUnO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3J1c3RsZScpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBwdWJsaWMgc2V0RmVycnlXaW5kb3coc3RhdGlvbklkOiBzdHJpbmcsIHdpbmRvdzogRmVycnlXaW5kb3cpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBoYXNlICE9PSAnZHVzaycpIHJldHVybjtcbiAgICBjb25zdCBkZWYgPSBnZXRTdGF0aW9uRGVmKHN0YXRpb25JZCk7XG4gICAgY29uc3Qgc3QgPSB0aGlzLnN0YXRpb25zW3N0YXRpb25JZF07XG4gICAgaWYgKGRlZi50eXBlICE9PSAnZmVycnknIHx8ICFzdCkgcmV0dXJuO1xuICAgIHN0LmZlcnJ5V2luZG93ID0gd2luZG93O1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2ZlcnJ5Jyk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIHB1YmxpYyBkZXBsb3lEZWNveShlZGdlSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGhhc2UgIT09ICdkdXNrJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmRlY295c1JlbWFpbmluZyA8PSAwKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcGF0cm9sID0gdGhpcy5wYXRyb2xzLmZpbmQoKHApID0+IHAuZWRnZUlkID09PSBlZGdlSWQgJiYgIXAuZGlzdHJhY3RlZCk7XG4gICAgaWYgKCFwYXRyb2wpIHJldHVybiBmYWxzZTtcblxuICAgIHBhdHJvbC5kaXN0cmFjdGVkID0gdHJ1ZTtcbiAgICB0aGlzLmRlY295c09uRWRnZXMuYWRkKGVkZ2VJZCk7XG4gICAgdGhpcy5kZWNveXNSZW1haW5pbmcgLT0gMTtcblxuICAgIGNvbnN0IGVkZ2UgPSBST1VURV9FREdFUy5maW5kKChlKSA9PiBlLmlkID09PSBlZGdlSWQpO1xuICAgIGlmIChlZGdlKSB7XG4gICAgICBjb25zdCBhID0gZ2V0U3RhdGlvbkRlZihlZGdlLmZyb20pO1xuICAgICAgY29uc3QgYiA9IGdldFN0YXRpb25EZWYoZWRnZS50byk7XG4gICAgICB0aGlzLnB1c2hDYWxsb3V0KChhLm54ICsgYi5ueCkgLyAyLCAoYS5ueSArIGIubnkpIC8gMiwgJ0RlY295IFNlbnQhJywgJyNmZmQ5OGEnKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZGVjb3knKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHNoYXJlU3VwcGxpZXMoZ3JvdXBJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5waGFzZSAhPT0gJ2R1c2snKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuc3VwcGxpZXMgPD0gMCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGdyb3VwID0gdGhpcy5ncm91cHMuZmluZCgoZykgPT4gZy5pZCA9PT0gZ3JvdXBJZCk7XG4gICAgaWYgKCFncm91cCB8fCBncm91cC5zdGFtaW5hID49IGdyb3VwLm1heFN0YW1pbmEpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuc3VwcGxpZXMgLT0gMTtcbiAgICBncm91cC5zdGFtaW5hID0gTWF0aC5taW4oZ3JvdXAubWF4U3RhbWluYSwgZ3JvdXAuc3RhbWluYSArIDIpO1xuICAgIGNvbnN0IGRlZiA9IGdldFN0YXRpb25EZWYoZ3JvdXAuY3VycmVudE5vZGVJZCk7XG4gICAgdGhpcy5wdXNoQ2FsbG91dChkZWYubngsIGRlZi5ueSAtIDAuMDUsICcrMiBTdGFtaW5hJywgJyNjMmViZDAnKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzdXBwbHknKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGFjdGl2YXRlQmFja3VwU2hlbHRlcihzdGF0aW9uSWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGhhc2UgIT09ICdkdXNrJykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGRlZiA9IGdldFN0YXRpb25EZWYoc3RhdGlvbklkKTtcbiAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGlvbnNbc3RhdGlvbklkXTtcbiAgICBpZiAoIWRlZi5oYXNCYWNrdXBTaGVsdGVyIHx8ICFzdCB8fCBzdC5iYWNrdXBTaGVsdGVyVXNlZCB8fCB0aGlzLnN1cHBsaWVzIDw9IDApIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnN1cHBsaWVzIC09IDE7XG4gICAgc3QuYmFja3VwU2hlbHRlckFjdGl2ZSA9IHRydWU7XG4gICAgc3QuYmFja3VwU2hlbHRlclVzZWQgPSB0cnVlO1xuICAgIHN0LmV4dHJhQ2FwYWNpdHkgPSAzO1xuICAgIHRoaXMucHVzaENhbGxvdXQoZGVmLm54LCBkZWYubnkgLSAwLjA1LCAnQmFja3VwIFNoZWx0ZXIgT3BlbiAoKzMgQ2FwKScsICcjYzJlYmQwJyk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc3VwcGx5Jyk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVGYXN0UGFjZSgpOiB2b2lkIHtcbiAgICB0aGlzLmZhc3RQYWNlID0gIXRoaXMuZmFzdFBhY2U7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnKTtcbiAgfVxuXG4gIHB1YmxpYyBiZWdpbk5pZ2h0V2F0Y2goKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5waGFzZSAhPT0gJ2R1c2snKSByZXR1cm47XG5cbiAgICB0aGlzLnBoYXNlID0gJ25pZ2h0JztcbiAgICB0aGlzLm5pZ2h0RWxhcHNlZCA9IDA7XG4gICAgdGhpcy5kYXduRXZlbnRzID0gW107XG5cbiAgICBsZXQgbW92aW5nQ291bnQgPSAwO1xuXG4gICAgZm9yIChjb25zdCBnIG9mIHRoaXMuZ3JvdXBzKSB7XG4gICAgICBpZiAoZy5zdGF0dXMgIT09ICd3YWl0aW5nJykgY29udGludWU7XG4gICAgICBjb25zdCBvcmlnaW5TdCA9IHRoaXMuc3RhdGlvbnNbZy5jdXJyZW50Tm9kZUlkXTtcblxuICAgICAgaWYgKGcucGxhbm5lZFRhcmdldElkICYmIG9yaWdpblN0LmxhbnRlcm4gIT09ICdibHVlJykge1xuICAgICAgICBjb25zdCBlZGdlID0gZmluZEVkZ2VCZXR3ZWVuKGcuY3VycmVudE5vZGVJZCwgZy5wbGFubmVkVGFyZ2V0SWQpO1xuICAgICAgICBpZiAoZWRnZSkge1xuICAgICAgICAgIGcuc3RhdHVzID0gJ21vdmluZyc7XG4gICAgICAgICAgZy5tb3ZlRnJvbUlkID0gZy5jdXJyZW50Tm9kZUlkO1xuICAgICAgICAgIGcubW92ZVRvSWQgPSBnLnBsYW5uZWRUYXJnZXRJZDtcbiAgICAgICAgICBnLm1vdmVFZGdlSWQgPSBlZGdlLmlkO1xuICAgICAgICAgIGcubW92ZVByb2dyZXNzID0gMDtcbiAgICAgICAgICBnLmluRm9nID0gdGhpcy5mb2dFZGdlSWRzLmhhcyhlZGdlLmlkKTtcbiAgICAgICAgICBnLm1vdmVTcGVlZCA9IGcuaW5Gb2cgPyAwLjE3NSA6IDAuMjM1O1xuICAgICAgICAgIGcucmV0cmVhdGluZyA9IGZhbHNlO1xuICAgICAgICAgIGcuZW5jb3VudGVyZWRQYXRyb2wgPSBmYWxzZTtcbiAgICAgICAgICBnLnN0ZWFsdGhCb251cyA9IG9yaWdpblN0LmxhdW5kcnkgPT09ICdjb2F0X3dhcm4nO1xuICAgICAgICAgIGcuZGVwYXJ0dXJlV2luZG93ID0gb3JpZ2luU3QuZmVycnlXaW5kb3c7XG4gICAgICAgICAgZy5zdGFtaW5hID0gTWF0aC5tYXgoMCwgZy5zdGFtaW5hIC0gMSk7XG4gICAgICAgICAgbW92aW5nQ291bnQgKz0gMTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBIb2xkaW5nIC8gcmVzdGluZyBhdCBzdGF0aW9uXG4gICAgICBnLnN0YXR1cyA9ICdzaGVsdGVyZWQnO1xuICAgICAgaWYgKG9yaWdpblN0LmxhbnRlcm4gPT09ICdibHVlJyB8fCBnLnN0YW1pbmEgPCBnLm1heFN0YW1pbmEpIHtcbiAgICAgICAgZy5zdGFtaW5hID0gTWF0aC5taW4oZy5tYXhTdGFtaW5hLCBnLnN0YW1pbmEgKyAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAobW92aW5nQ291bnQgPT09IDApIHtcbiAgICAgIHRoaXMuZGF3bkV2ZW50cy5wdXNoKHtcbiAgICAgICAga2luZDogJ3NoZWx0ZXInLFxuICAgICAgICB0ZXh0OiAnQWxsIGdyb3VwcyBoZWxkIHF1aWV0bHkgdW5kZXIgY292ZXIgdGhyb3VnaCB0aGUgd2F0Y2guJ1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZmVycnknKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgaWYgKHRoaXMucGhhc2UgIT09ICduaWdodCcpIHJldHVybjtcblxuICAgIGNvbnN0IHNjYWxlZER0ID0gTWF0aC5taW4oZHQsIDAuMSkgKiAodGhpcy5mYXN0UGFjZSA/IDIgOiAxKTtcbiAgICB0aGlzLm5pZ2h0RWxhcHNlZCArPSBzY2FsZWREdDtcblxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBhdHJvbHMpIHtcbiAgICAgIHAuc3dlZXBQaGFzZSA9IChwLnN3ZWVwUGhhc2UgKyBzY2FsZWREdCAqIDAuMzUpICUgMTtcbiAgICB9XG5cbiAgICBsZXQgYW55TW92aW5nID0gZmFsc2U7XG5cbiAgICBmb3IgKGNvbnN0IGcgb2YgdGhpcy5ncm91cHMpIHtcbiAgICAgIGlmIChnLnN0YXR1cyAhPT0gJ21vdmluZycgfHwgIWcubW92ZUZyb21JZCB8fCAhZy5tb3ZlVG9JZCB8fCAhZy5tb3ZlRWRnZUlkKSB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgYW55TW92aW5nID0gdHJ1ZTtcblxuICAgICAgaWYgKCFnLnJldHJlYXRpbmcpIHtcbiAgICAgICAgZy5tb3ZlUHJvZ3Jlc3MgKz0gc2NhbGVkRHQgKiBnLm1vdmVTcGVlZDtcblxuICAgICAgICAvLyBNaWQtcm91dGUgcGF0cm9sIGNoZWNrXG4gICAgICAgIGlmICghZy5lbmNvdW50ZXJlZFBhdHJvbCAmJiBnLm1vdmVQcm9ncmVzcyA+PSAwLjQ2KSB7XG4gICAgICAgICAgY29uc3QgcGF0cm9sID0gdGhpcy5wYXRyb2xzLmZpbmQoXG4gICAgICAgICAgICAocCkgPT4gcC5lZGdlSWQgPT09IGcubW92ZUVkZ2VJZCAmJiAhcC5kaXN0cmFjdGVkXG4gICAgICAgICAgKTtcbiAgICAgICAgICBpZiAocGF0cm9sKSB7XG4gICAgICAgICAgICBnLmVuY291bnRlcmVkUGF0cm9sID0gdHJ1ZTtcbiAgICAgICAgICAgIGNvbnN0IGZyb21EZWYgPSBnZXRTdGF0aW9uRGVmKGcubW92ZUZyb21JZCk7XG4gICAgICAgICAgICBjb25zdCB0b0RlZiA9IGdldFN0YXRpb25EZWYoZy5tb3ZlVG9JZCk7XG4gICAgICAgICAgICBjb25zdCBtaWRYID0gKGZyb21EZWYubnggKyB0b0RlZi5ueCkgLyAyO1xuICAgICAgICAgICAgY29uc3QgbWlkWSA9IChmcm9tRGVmLm55ICsgdG9EZWYubnkpIC8gMjtcblxuICAgICAgICAgICAgY29uc3QgdGltZWRQYXN0RmVycnkgPVxuICAgICAgICAgICAgICBmcm9tRGVmLnR5cGUgPT09ICdmZXJyeScgJiZcbiAgICAgICAgICAgICAgcGF0cm9sLndpbmRvdyAhPT0gJ2FsbCcgJiZcbiAgICAgICAgICAgICAgcGF0cm9sLndpbmRvdyAhPT0gZy5kZXBhcnR1cmVXaW5kb3c7XG5cbiAgICAgICAgICAgIGlmIChnLmluRm9nKSB7XG4gICAgICAgICAgICAgIHRoaXMucHVzaENhbGxvdXQobWlkWCwgbWlkWSAtIDAuMDMsICdIaWRkZW4gaW4gRm9nJywgJyNiZmUwZmEnKTtcbiAgICAgICAgICAgICAgdGhpcy5kYXduRXZlbnRzLnB1c2goe1xuICAgICAgICAgICAgICAgIGtpbmQ6ICdmb2cnLFxuICAgICAgICAgICAgICAgIHRleHQ6IGAke2cubmFtZX0gc2xpcHBlZCB1bnNlZW4gcGFzdCAke3BhdHJvbC5sYWJlbH0gYmVuZWF0aCB0aGljayBmb2cuYFxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAodGltZWRQYXN0RmVycnkpIHtcbiAgICAgICAgICAgICAgdGhpcy5wdXNoQ2FsbG91dChtaWRYLCBtaWRZIC0gMC4wMywgJ1RpbWVkIFBhc3QgUGF0cm9sJywgJyNjMmViZDAnKTtcbiAgICAgICAgICAgICAgdGhpcy5kYXduRXZlbnRzLnB1c2goe1xuICAgICAgICAgICAgICAgIGtpbmQ6ICdpbmZvJyxcbiAgICAgICAgICAgICAgICB0ZXh0OiBgJHtnLm5hbWV9IGNyb3NzZWQgb24gdGhlICR7Zy5kZXBhcnR1cmVXaW5kb3d9IGZlcnJ5IHdpbmRvdywgYXZvaWRpbmcgJHtwYXRyb2wubGFiZWx9LmBcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGcuc3RlYWx0aEJvbnVzKSB7XG4gICAgICAgICAgICAgIHRoaXMuc2VjcmVjeSA9IE1hdGgubWF4KDAsIHRoaXMuc2VjcmVjeSAtIDUpO1xuICAgICAgICAgICAgICB0aGlzLnB1c2hDYWxsb3V0KG1pZFgsIG1pZFkgLSAwLjAzLCAnV2FzaGxpbmUgV2FybmluZyAoLTUlKScsICcjZmZkOThhJyk7XG4gICAgICAgICAgICAgIHRoaXMuZGF3bkV2ZW50cy5wdXNoKHtcbiAgICAgICAgICAgICAgICBraW5kOiAncGF0cm9sJyxcbiAgICAgICAgICAgICAgICB0ZXh0OiBgQ29kZWQgbGF1bmRyeSB3YXJuZWQgJHtnLm5hbWV9IG9mICR7cGF0cm9sLmxhYmVsfTsgdGhleSBzbGlwcGVkIHBhc3QgKC01JSBTZWNyZWN5KS5gXG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgdGhpcy5zZWNyZWN5ID0gTWF0aC5tYXgoMCwgdGhpcy5zZWNyZWN5IC0gMjApO1xuICAgICAgICAgICAgICBnLnJldHJlYXRpbmcgPSB0cnVlO1xuICAgICAgICAgICAgICB0aGlzLnB1c2hDYWxsb3V0KG1pZFgsIG1pZFkgLSAwLjA0LCAnUGF0cm9sIEFsZXJ0ISBSZXRyZWF0aW5nJywgJyNmZmI4YjEnKTtcbiAgICAgICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAncGF0cm9sJyk7XG4gICAgICAgICAgICAgIHRoaXMuZGF3bkV2ZW50cy5wdXNoKHtcbiAgICAgICAgICAgICAgICBraW5kOiAncGF0cm9sJyxcbiAgICAgICAgICAgICAgICB0ZXh0OiBgJHtnLm5hbWV9IG1ldCAke3BhdHJvbC5sYWJlbH0gYW5kIHJldHJlYXRlZCBzYWZlbHkgdG8gJHtmcm9tRGVmLm5hbWV9ICgtMjAlIFNlY3JlY3kpLmBcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGcubW92ZVByb2dyZXNzID49IDEpIHtcbiAgICAgICAgICB0aGlzLmNvbXBsZXRlQXJyaXZhbChnKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUmV0cmVhdGluZyBiYWNrIHRvIG9yaWdpblxuICAgICAgICBnLm1vdmVQcm9ncmVzcyAtPSBzY2FsZWREdCAqIChnLm1vdmVTcGVlZCAqIDEuMik7XG4gICAgICAgIGlmIChnLm1vdmVQcm9ncmVzcyA8PSAwKSB7XG4gICAgICAgICAgZy5tb3ZlUHJvZ3Jlc3MgPSAwO1xuICAgICAgICAgIGcuc3RhdHVzID0gJ3NoZWx0ZXJlZCc7XG4gICAgICAgICAgZy5wbGFubmVkVGFyZ2V0SWQgPSBudWxsO1xuICAgICAgICAgIGcubW92ZUZyb21JZCA9IG51bGw7XG4gICAgICAgICAgZy5tb3ZlVG9JZCA9IG51bGw7XG4gICAgICAgICAgZy5tb3ZlRWRnZUlkID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmICghYW55TW92aW5nICYmIHRoaXMubmlnaHRFbGFwc2VkID49IDEuMikge1xuICAgICAgdGhpcy5maW5pc2hOaWdodCgpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5uaWdodEVsYXBzZWQgPj0gdGhpcy5uaWdodER1cmF0aW9uICYmICFhbnlNb3ZpbmcpIHtcbiAgICAgIHRoaXMuZmluaXNoTmlnaHQoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlQXJyaXZhbChnOiBUcmF2ZWxlckdyb3VwKTogdm9pZCB7XG4gICAgY29uc3QgZGVzdElkID0gZy5tb3ZlVG9JZCE7XG4gICAgY29uc3QgZGVzdERlZiA9IGdldFN0YXRpb25EZWYoZGVzdElkKTtcbiAgICBjb25zdCBkZXN0U3QgPSB0aGlzLnN0YXRpb25zW2Rlc3RJZF07XG5cbiAgICBnLmN1cnJlbnROb2RlSWQgPSBkZXN0SWQ7XG4gICAgZy5wbGFubmVkVGFyZ2V0SWQgPSBudWxsO1xuICAgIGcubW92ZUZyb21JZCA9IG51bGw7XG4gICAgZy5tb3ZlVG9JZCA9IG51bGw7XG4gICAgZy5tb3ZlRWRnZUlkID0gbnVsbDtcbiAgICBnLm1vdmVQcm9ncmVzcyA9IDA7XG5cbiAgICBpZiAoZGVzdERlZi50eXBlID09PSAnc2FuY3R1YXJ5Jykge1xuICAgICAgZy5zdGF0dXMgPSAnc2FuY3R1YXJ5JztcbiAgICAgIHRoaXMuc2NvcmUgKz0gZy5zaXplICogMTUwO1xuICAgICAgdGhpcy5wdXNoQ2FsbG91dChkZXN0RGVmLm54LCBkZXN0RGVmLm55IC0gMC4wNSwgYCR7Zy5uYW1lfTogU2FuY3R1YXJ5IWAsICcjZmZkOThhJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdzYW5jdHVhcnknKTtcbiAgICAgIHRoaXMuZGF3bkV2ZW50cy5wdXNoKHtcbiAgICAgICAga2luZDogJ3NhbmN0dWFyeScsXG4gICAgICAgIHRleHQ6IGAke2cubmFtZX0gKCR7Zy5zaXplfSkgcmVhY2hlZCAke2Rlc3REZWYubmFtZX0gc2FmZWx5IWBcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGcuc3RhdHVzID0gJ3NoZWx0ZXJlZCc7XG4gICAgdGhpcy5zY29yZSArPSBnLnNpemUgKiAzNTtcblxuICAgIC8vIENodXJjaCBIaWRkZW4gQm9vayBEcm9wXG4gICAgaWYgKGRlc3REZWYudHlwZSA9PT0gJ2NodXJjaCcgJiYgZGVzdFN0LmJvb2tEcm9wQXZhaWxhYmxlKSB7XG4gICAgICBkZXN0U3QuYm9va0Ryb3BBdmFpbGFibGUgPSBmYWxzZTtcbiAgICAgIHRoaXMuc3VwcGxpZXMgKz0gMjtcbiAgICAgIGcuc3RhbWluYSA9IE1hdGgubWluKGcubWF4U3RhbWluYSwgZy5zdGFtaW5hICsgMSk7XG4gICAgICB0aGlzLnB1c2hDYWxsb3V0KGRlc3REZWYubngsIGRlc3REZWYubnkgLSAwLjA1LCAnKzIgQm9vay1Ecm9wIFN1cHBsaWVzJywgJyNjMmViZDAnKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3N1cHBseScpO1xuICAgICAgdGhpcy5kYXduRXZlbnRzLnB1c2goe1xuICAgICAgICBraW5kOiAnc3VwcGx5JyxcbiAgICAgICAgdGV4dDogYCR7Zy5uYW1lfSByZXRyaWV2ZWQgdGhlIGhpZGRlbiBib29rIGRyb3AgYXQgJHtkZXN0RGVmLm5hbWV9ICgrMiBTdXBwbGllcykuYFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZGF3bkV2ZW50cy5wdXNoKHtcbiAgICAgICAga2luZDogJ2luZm8nLFxuICAgICAgICB0ZXh0OiBgJHtnLm5hbWV9IGFycml2ZWQgc2FmZWx5IGF0ICR7ZGVzdERlZi5uYW1lfS5gXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayB3YXlzdGF0aW9uIGNhcGFjaXR5ICh1bmxlc3MgUmVkIHNodXR0ZXIgZGl2ZXJ0ZWQgdG8gYmFja3VwIHNoZWx0ZXIpXG4gICAgY29uc3Qgb2NjID0gdGhpcy5nZXRTdGF0aW9uT2NjdXBhbmN5KGRlc3RJZCk7XG4gICAgY29uc3QgY2FwID0gdGhpcy5nZXRFZmZlY3RpdmVDYXBhY2l0eShkZXN0SWQpO1xuICAgIGlmIChvY2MgPiBjYXApIHtcbiAgICAgIGlmIChkZXN0U3QubGFudGVybiA9PT0gJ3JlZCcgJiYgZGVzdERlZi5oYXNCYWNrdXBTaGVsdGVyKSB7XG4gICAgICAgIHRoaXMucHVzaENhbGxvdXQoZGVzdERlZi5ueCwgZGVzdERlZi5ueSAtIDAuMDYsICdEaXZlcnRlZCB0byBCYWNrdXAgU2hlbHRlcicsICcjYmZlMGZhJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNlY3JlY3kgPSBNYXRoLm1heCgwLCB0aGlzLnNlY3JlY3kgLSAxMCk7XG4gICAgICAgIHRoaXMucHVzaENhbGxvdXQoZGVzdERlZi5ueCwgZGVzdERlZi5ueSAtIDAuMDYsICdPdmVyIENhcGFjaXR5ICgtMTAlKScsICcjZmZiOGIxJyk7XG4gICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3BhdHJvbCcpO1xuICAgICAgICB0aGlzLmRhd25FdmVudHMucHVzaCh7XG4gICAgICAgICAga2luZDogJ3NoZWx0ZXInLFxuICAgICAgICAgIHRleHQ6IGAke2Rlc3REZWYubmFtZX0gZXhjZWVkZWQgc2hlbHRlciBjYXBhY2l0eSAoJHtvY2N9LyR7Y2FwfSksIHJhaXNpbmcgc3VzcGljaW9uICgtMTAlIFNlY3JlY3kpLmBcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hOaWdodCgpOiB2b2lkIHtcbiAgICBjb25zdCBzYW5jdHVhcnlDb3VudCA9IHRoaXMuZ2V0U2FuY3R1YXJ5Q291bnQoKTtcblxuICAgIGlmICh0aGlzLnNlY3JlY3kgPD0gMCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9XG4gICAgICAgICdQYXRyb2wgYWxlcnRzIGNvbXByb21pc2VkIHRoZSBuZXR3b3JrIHNlY3JlY3kuIFJlZ3JvdXAgYXQgZHVzayBhbmQgY29vcmRpbmF0ZSBkZWNveXMgYW5kIGZvZyBjb3Zlci4nO1xuICAgICAgdGhpcy5lbWl0KCdnYW1lb3ZlcicsIGZhbHNlKTtcbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHNhbmN0dWFyeUNvdW50ID49IFRPVEFMX1RSQVZFTEVSUykge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy52aWN0b3J5ID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gdGhpcy5zZWNyZWN5ICogNSArIHRoaXMuc3VwcGxpZXMgKiA0MCArIChNQVhfTklHSFRTIC0gdGhpcy5uaWdodCkgKiAxMjA7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9IGBBbGwgJHtUT1RBTF9UUkFWRUxFUlN9IHRyYXZlbGVycyByZWFjaGVkIG5vcnRoZXJuIGFuZCBDYW5hZGlhbiBzYW5jdHVhcmllcyBzYWZlbHkgaW4gJHt0aGlzLm5pZ2h0fSBuaWdodHMgd2l0aCAke3RoaXMuc2VjcmVjeX0lIHNlY3JlY3kgcHJlc2VydmVkLmA7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdzYW5jdHVhcnknKTtcbiAgICAgIHRoaXMuZW1pdCgnZ2FtZW92ZXInLCB0cnVlKTtcbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubmlnaHQgPj0gTUFYX05JR0hUUykge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9IGBEYXduIGJyb2tlIGFmdGVyIE5pZ2h0ICR7TUFYX05JR0hUU30gd2l0aCAke1RPVEFMX1RSQVZFTEVSUyAtIHNhbmN0dWFyeUNvdW50fSB0cmF2ZWxlcihzKSBzdGlsbCBzb3V0aCBvZiB0aGUgYm9yZGVyLiBQbGFuIG5vcnRod2FyZCByb3V0ZXMgZWFjaCBuaWdodCB0byByZWFjaCBzYW5jdHVhcnkgaW4gdGltZS5gO1xuICAgICAgdGhpcy5lbWl0KCdnYW1lb3ZlcicsIGZhbHNlKTtcbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5waGFzZSA9ICdkYXduJztcbiAgICB0aGlzLmVtaXQoJ2Rhd24nKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScpO1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VUb05leHREdXNrKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGhhc2UgIT09ICdkYXduJykgcmV0dXJuO1xuICAgIHRoaXMubG9hZE5pZ2h0U2NlbmFyaW8odGhpcy5uaWdodCArIDEpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3J1c3RsZScpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJyk7XG4gIH1cblxuICBwdWJsaWMgZ2V0TmlnaHQxR3VpZGVUZXh0KCk6IHN0cmluZyB8IG51bGwge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMubmlnaHQgIT09IDEgfHwgdGhpcy5waGFzZSAhPT0gJ2R1c2snKSB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgY29uc3Qgd2FpdGluZyA9IHRoaXMuZ3JvdXBzLmZpbHRlcigoZykgPT4gZy5zdGF0dXMgPT09ICd3YWl0aW5nJyk7XG4gICAgY29uc3QgcGxvdHRlZCA9IHdhaXRpbmcuZmlsdGVyKChnKSA9PiBnLnBsYW5uZWRUYXJnZXRJZCAhPT0gbnVsbCk7XG5cbiAgICBpZiAoIXRoaXMuaGFzRXZlclBsb3R0ZWRSb3V0ZSAmJiBwbG90dGVkLmxlbmd0aCA9PT0gMCkge1xuICAgICAgcmV0dXJuICdTdGVwIDE6IENlZGFyIENyZWVrIGlzIHNlbGVjdGVkLiBUYXAgT2xkIE9hayBDaGFwZWwgKGluIGZvZykgb3IgQnJhbWJsZSBNaWxsIHRvIHBsb3QgdG9uaWdodFx1MjAxOXMgbm9ydGh3YXJkIHJvdXRlLic7XG4gICAgfVxuICAgIGlmIChwbG90dGVkLmxlbmd0aCA8IHdhaXRpbmcubGVuZ3RoKSB7XG4gICAgICBjb25zdCBuZXh0R3JvdXAgPSB3YWl0aW5nLmZpbmQoKGcpID0+IGcucGxhbm5lZFRhcmdldElkID09PSBudWxsKTtcbiAgICAgIGNvbnN0IHN0TmFtZSA9IG5leHRHcm91cCA/IGdldFN0YXRpb25EZWYobmV4dEdyb3VwLmN1cnJlbnROb2RlSWQpLm5hbWUgOiAnUGluZSBIb2xsb3cnO1xuICAgICAgcmV0dXJuIGBTdGVwIDI6IFRhcCAke3N0TmFtZX0gdG8gcGxvdCBhIHJvdXRlIGZvciAke25leHRHcm91cD8ubmFtZSA/PyAndGhlIHNlY29uZCBncm91cCd9IChvciBwbGFjZSBhIERlY295IG9uIHRoZSBwYXRyb2xsZWQgcm9hZCkuYDtcbiAgICB9XG4gICAgcmV0dXJuICdTdGVwIDM6IFJvdXRlcyBwbG90dGVkISBUYXAgQmVnaW4gTmlnaHQgV2F0Y2ggdG8gZ3VpZGUgdHJhdmVsZXJzIG5vcnRoIHVuZGVyIHRoZSBzdGFycy4nO1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBzZWwgPSB0aGlzLnNlbGVjdGVkU3RhdGlvbklkID8gZ2V0U3RhdGlvbkRlZih0aGlzLnNlbGVjdGVkU3RhdGlvbklkKSA6IFdBWVNUQVRJT05TWzBdO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgcGhhc2U6IHRoaXMucGhhc2UsXG4gICAgICBuaWdodDogdGhpcy5uaWdodCxcbiAgICAgIG1heE5pZ2h0czogTUFYX05JR0hUUyxcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbCh0aGlzLnNlY3JlY3kgLyAyMCkpLFxuICAgICAgc2VjcmVjeTogdGhpcy5zZWNyZWN5LFxuICAgICAgc3VwcGxpZXM6IHRoaXMuc3VwcGxpZXMsXG4gICAgICBkZWNveXNSZW1haW5pbmc6IHRoaXMuZGVjb3lzUmVtYWluaW5nLFxuICAgICAgc2FuY3R1YXJ5Q291bnQ6IHRoaXMuZ2V0U2FuY3R1YXJ5Q291bnQoKSxcbiAgICAgIHRvdGFsVHJhdmVsZXJzOiBUT1RBTF9UUkFWRUxFUlMsXG4gICAgICBzZWxlY3RlZFN0YXRpb25JZDogdGhpcy5zZWxlY3RlZFN0YXRpb25JZCxcbiAgICAgIHZpY3Rvcnk6IHRoaXMudmljdG9yeSxcbiAgICAgIGVuZFJlYXNvbjogdGhpcy5lbmRSZWFzb24sXG4gICAgICBuaWdodEVsYXBzZWQ6IHRoaXMubmlnaHRFbGFwc2VkLFxuICAgICAgbmlnaHREdXJhdGlvbjogdGhpcy5uaWdodER1cmF0aW9uLFxuICAgICAgZmFzdFBhY2U6IHRoaXMuZmFzdFBhY2UsXG4gICAgICBwbGF5ZXI6IHsgeDogc2VsLm54LCB5OiBzZWwubnkgfVxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgZ2V0T3V0Z29pbmdGb3JTdGF0aW9uKHN0YXRpb25JZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIGdldE91dGdvaW5nRWRnZXMoc3RhdGlvbklkKTtcbiAgfVxuXG4gIHByaXZhdGUgcHVzaENhbGxvdXQobng6IG51bWJlciwgbnk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdjYWxsb3V0Jywge1xuICAgICAgaWQ6IHRoaXMubmV4dENhbGxvdXRJZCsrLFxuICAgICAgbngsXG4gICAgICBueSxcbiAgICAgIHRleHQsXG4gICAgICBjb2xvcixcbiAgICAgIGNyZWF0ZWRBdDogcGVyZm9ybWFuY2Uubm93KClcbiAgICB9KTtcbiAgfVxufVxuIiwgImltcG9ydCB7IGdldFN0YXRpb25EZWYsIFJPVVRFX0VER0VTIH0gZnJvbSAnLi9tYXBEYXRhJztcbmltcG9ydCB0eXBlIHsgUmVsYXlBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBSZWxheVNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBCZXN0UmVjb3JkLCBGZXJyeVdpbmRvdywgTGFudGVyblNpZ25hbCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgUmVsYXlVSSB7XG4gIHByaXZhdGUgc2ltOiBSZWxheVNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IFJlbGF5QXVkaW87XG4gIHByaXZhdGUgYmVzdFJlY29yZDogQmVzdFJlY29yZDtcblxuICBwcml2YXRlIGh1ZEJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYmFyJykhO1xuICBwcml2YXRlIGh1ZE5pZ2h0VmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1uaWdodC12YWwnKSE7XG4gIHByaXZhdGUgaHVkUGhhc2VWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXBoYXNlLXZhbCcpITtcbiAgcHJpdmF0ZSBodWRTYW5jdHVhcnlWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNhbmN0dWFyeS12YWwnKSE7XG4gIHByaXZhdGUgaHVkU2VjcmVjeVZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2VjcmVjeS12YWwnKSE7XG4gIHByaXZhdGUgaHVkU3VwcGxpZXNWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXN1cHBsaWVzLXZhbCcpITtcbiAgcHJpdmF0ZSBodWREZWNveXNWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRlY295cy12YWwnKSE7XG5cbiAgcHJpdmF0ZSBkaXNwYXRjaFBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3BhdGNoLXBhbmVsJykhO1xuICBwcml2YXRlIGRpc3BhdGNoQ29udGVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNwYXRjaC1jb250ZW50JykhO1xuXG4gIHByaXZhdGUgYm90dG9tQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1iYXInKSE7XG4gIHByaXZhdGUgZ3VpZGVCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ3VpZGUtYmFubmVyJykhO1xuICBwcml2YXRlIGd1aWRlVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdndWlkZS10ZXh0JykhO1xuICBwcml2YXRlIGJ0bkFkdmFuY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFkdmFuY2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHRpdGxlU2NyZWVuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLXNjcmVlbicpITtcbiAgcHJpdmF0ZSB0aXRsZUJlc3RSb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtYmVzdC1yb3cnKSE7XG4gIHByaXZhdGUgdGl0bGVCZXN0VmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWJlc3QtdmFsJykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZGF3bk1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rhd24tbW9kYWwnKSE7XG4gIHByaXZhdGUgZGF3bkV5ZWJyb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGF3bi1leWVicm93JykhO1xuICBwcml2YXRlIGRhd25UaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkYXduLXRpdGxlJykhO1xuICBwcml2YXRlIGRhd25FdmVudHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGF3bi1ldmVudHMnKSE7XG4gIHByaXZhdGUgZGF3bkZvcmVjYXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rhd24tZm9yZWNhc3QnKSE7XG4gIHByaXZhdGUgYnRuTmV4dER1c2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW5leHQtZHVzaycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZW5kTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW1vZGFsJykhO1xuICBwcml2YXRlIGVuZEVtYmxlbSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZW1ibGVtJykhO1xuICBwcml2YXRlIGVuZEV5ZWJyb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWV5ZWJyb3cnKSE7XG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZFN1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN1bW1hcnknKSE7XG4gIHByaXZhdGUgZW5kU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXRzJykhO1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGhlbHBNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoZWxwLW1vZGFsJykhO1xuICBwcml2YXRlIGJ0bkhlbHAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5DbG9zZUhlbHAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWhlbHAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBSZWxheVNpbXVsYXRpb24sIGF1ZGlvOiBSZWxheUF1ZGlvLCBiZXN0UmVjb3JkOiBCZXN0UmVjb3JkKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMuYmVzdFJlY29yZCA9IGJlc3RSZWNvcmQ7XG5cbiAgICB0aGlzLmJpbmRTdGF0aWNCdXR0b25zKCk7XG4gICAgdGhpcy5zaW0ub24oJ2NoYW5nZScsICgpID0+IHRoaXMucmVuZGVyKCkpO1xuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0QmVzdFJlY29yZChyZWNvcmQ6IEJlc3RSZWNvcmQpOiB2b2lkIHtcbiAgICB0aGlzLmJlc3RSZWNvcmQgPSByZWNvcmQ7XG4gICAgdGhpcy5yZW5kZXJUaXRsZUJlc3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFN0YXRpY0J1dHRvbnMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdDYW1wYWlnbigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5BZHZhbmNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBpZiAodGhpcy5zaW0ucGhhc2UgPT09ICdkdXNrJykge1xuICAgICAgICB0aGlzLnNpbS5iZWdpbk5pZ2h0V2F0Y2goKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU3BlZWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS50b2dnbGVGYXN0UGFjZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5OZXh0RHVzay5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLmFkdmFuY2VUb05leHREdXNrKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3Q2FtcGFpZ24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG9zZUhlbHAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdTI3MTUnIDogJ1x1MjY2QSc7XG4gICAgICB0aGlzLmJ0bk11dGUuc2V0QXR0cmlidXRlKCdhcmlhLXByZXNzZWQnLCBTdHJpbmcobXV0ZWQpKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVGl0bGVCZXN0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmJlc3RSZWNvcmQudmljdG9yaWVzID4gMCkge1xuICAgICAgdGhpcy50aXRsZUJlc3RSb3cuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnRpdGxlQmVzdFZhbC50ZXh0Q29udGVudCA9IGAke3RoaXMuYmVzdFJlY29yZC5iZXN0U2NvcmV9IHB0cyAoJHt0aGlzLmJlc3RSZWNvcmQuYmVzdE5pZ2h0c30gbmlnaHRzKWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVCZXN0Um93LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG4gICAgY29uc3QgaXNUaXRsZSA9IHNuYXAuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHNuYXAuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgaXNHYW1lT3ZlciA9IHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInO1xuXG4gICAgdGhpcy50aXRsZVNjcmVlbi5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy5odWRCYXIuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5kaXNwYXRjaFBhbmVsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuYm90dG9tQmFyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuZGF3bk1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICEoaXNQbGF5aW5nICYmIHNuYXAucGhhc2UgPT09ICdkYXduJykpO1xuICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzR2FtZU92ZXIpO1xuXG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5hdWRpby5pc011dGVkKCkgPyAnXHUyNzE1JyA6ICdcdTI2NkEnO1xuICAgIHRoaXMucmVuZGVyVGl0bGVCZXN0KCk7XG5cbiAgICBpZiAoaXNQbGF5aW5nKSB7XG4gICAgICB0aGlzLnJlbmRlckh1ZCgpO1xuICAgICAgdGhpcy5yZW5kZXJEaXNwYXRjaFBhbmVsKCk7XG4gICAgICB0aGlzLnJlbmRlckJvdHRvbUJhcigpO1xuICAgICAgaWYgKHNuYXAucGhhc2UgPT09ICdkYXduJykge1xuICAgICAgICB0aGlzLnJlbmRlckRhd25SZXBvcnQoKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGlzR2FtZU92ZXIpIHtcbiAgICAgIHRoaXMucmVuZGVyRW5kU2NyZWVuKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJIdWQoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG4gICAgdGhpcy5odWROaWdodFZhbC50ZXh0Q29udGVudCA9IGBOaWdodCAke3NuYXAubmlnaHR9IC8gJHtzbmFwLm1heE5pZ2h0c31gO1xuICAgIHRoaXMuaHVkUGhhc2VWYWwudGV4dENvbnRlbnQgPVxuICAgICAgc25hcC5waGFzZSA9PT0gJ2R1c2snXG4gICAgICAgID8gJ0R1c2sgUGxhbm5pbmcnXG4gICAgICAgIDogc25hcC5waGFzZSA9PT0gJ25pZ2h0J1xuICAgICAgICAgID8gJ05pZ2h0IFdhdGNoJ1xuICAgICAgICAgIDogJ0Rhd24gUmVwb3J0JztcbiAgICB0aGlzLmh1ZFNhbmN0dWFyeVZhbC50ZXh0Q29udGVudCA9IGAke3NuYXAuc2FuY3R1YXJ5Q291bnR9IC8gJHtzbmFwLnRvdGFsVHJhdmVsZXJzfWA7XG4gICAgdGhpcy5odWRTZWNyZWN5VmFsLnRleHRDb250ZW50ID0gYCR7c25hcC5zZWNyZWN5fSVgO1xuICAgIHRoaXMuaHVkU2VjcmVjeVZhbC5zdHlsZS5jb2xvciA9XG4gICAgICBzbmFwLnNlY3JlY3kgPD0gMzAgPyAnI2ZmYjhiMScgOiBzbmFwLnNlY3JlY3kgPD0gNjAgPyAnI2ZmZDk4YScgOiAnI2YzZTlkNic7XG4gICAgdGhpcy5odWRTdXBwbGllc1ZhbC50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnN1cHBsaWVzKTtcbiAgICB0aGlzLmh1ZERlY295c1ZhbC50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLmRlY295c1JlbWFpbmluZyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckJvdHRvbUJhcigpOiB2b2lkIHtcbiAgICBjb25zdCBndWlkZSA9IHRoaXMuc2ltLmdldE5pZ2h0MUd1aWRlVGV4dCgpO1xuICAgIGlmIChndWlkZSkge1xuICAgICAgdGhpcy5ndWlkZUJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZ3VpZGVUZXh0LnRleHRDb250ZW50ID0gZ3VpZGU7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZ3VpZGVCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2ltLnBoYXNlID09PSAnZHVzaycpIHtcbiAgICAgIHRoaXMuYnRuQWR2YW5jZS5kaXNhYmxlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5idG5BZHZhbmNlLnRleHRDb250ZW50ID0gJ0JlZ2luIE5pZ2h0IFdhdGNoJztcbiAgICAgIHRoaXMuYnRuU3BlZWQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnNpbS5waGFzZSA9PT0gJ25pZ2h0Jykge1xuICAgICAgdGhpcy5idG5BZHZhbmNlLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYnRuQWR2YW5jZS50ZXh0Q29udGVudCA9ICdXYXRjaCBpbiBQcm9ncmVzc1x1MjAyNic7XG4gICAgICB0aGlzLmJ0blNwZWVkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5idG5TcGVlZC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0aGlzLnNpbS5mYXN0UGFjZSk7XG4gICAgICB0aGlzLmJ0blNwZWVkLnRleHRDb250ZW50ID0gdGhpcy5zaW0uZmFzdFBhY2UgPyAnMlx1MDBENyBQYWNlIChPbiknIDogJzJcdTAwRDcgUGFjZSc7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEaXNwYXRjaFBhbmVsKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXRpb25JZCA9IHRoaXMuc2ltLnNlbGVjdGVkU3RhdGlvbklkO1xuICAgIGlmICghc3RhdGlvbklkKSB7XG4gICAgICB0aGlzLnJlbmRlck92ZXJ2aWV3RGlzcGF0Y2goKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBkZWYgPSBnZXRTdGF0aW9uRGVmKHN0YXRpb25JZCk7XG4gICAgY29uc3Qgc3QgPSB0aGlzLnNpbS5zdGF0aW9uc1tzdGF0aW9uSWRdO1xuICAgIGNvbnN0IGdyb3Vwc0hlcmUgPSB0aGlzLnNpbS5nZXRHcm91cHNBdFN0YXRpb24oc3RhdGlvbklkKTtcbiAgICBjb25zdCBvY2MgPSB0aGlzLnNpbS5nZXRTdGF0aW9uT2NjdXBhbmN5KHN0YXRpb25JZCk7XG4gICAgY29uc3QgY2FwID0gdGhpcy5zaW0uZ2V0RWZmZWN0aXZlQ2FwYWNpdHkoc3RhdGlvbklkKTtcbiAgICBjb25zdCBpbmNvbWluZyA9IHRoaXMuc2ltLmdldFBsYW5uZWRJbmNvbWluZ0NvdW50KHN0YXRpb25JZCk7XG4gICAgY29uc3Qgb3V0Z29pbmcgPSB0aGlzLnNpbS5nZXRPdXRnb2luZ0ZvclN0YXRpb24oc3RhdGlvbklkKTtcbiAgICBjb25zdCBpc0R1c2sgPSB0aGlzLnNpbS5waGFzZSA9PT0gJ2R1c2snO1xuXG4gICAgY29uc3QgdHlwZUxhYmVsID1cbiAgICAgIGRlZi50eXBlID09PSAnc2FuY3R1YXJ5J1xuICAgICAgICA/ICdOb3J0aGVybiBTYW5jdHVhcnknXG4gICAgICAgIDogZGVmLnR5cGUgPT09ICdjaHVyY2gnXG4gICAgICAgICAgPyAnUnVyYWwgQ2h1cmNoJ1xuICAgICAgICAgIDogZGVmLnR5cGUgPT09ICdmZXJyeSdcbiAgICAgICAgICAgID8gJ1JpdmVyLUZlcnJ5IERvY2snXG4gICAgICAgICAgICA6ICdTYWZlLUhvdXNlIFdheXN0YXRpb24nO1xuXG4gICAgbGV0IGh0bWwgPSBgXG4gICAgICA8cCBjbGFzcz1cImRpc3BhdGNoLWV5ZWJyb3dcIj4ke3R5cGVMYWJlbH08L3A+XG4gICAgICA8aDMgY2xhc3M9XCJkaXNwYXRjaC10aXRsZVwiPiR7ZGVmLm5hbWV9PC9oMz5cbiAgICAgIDxkaXYgY2xhc3M9XCJkaXNwYXRjaC1tZXRhXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidGFnLWJhZGdlXCI+U2hlbHRlciAke29jY30vJHtjYXB9JHtpbmNvbWluZyA+IDAgPyBgICgrJHtpbmNvbWluZ30pYCA6ICcnfTwvc3Bhbj5cbiAgICAgICAgJHtzdC5mbG9vZGVkID8gJzxzcGFuIGNsYXNzPVwidGFnLWJhZGdlIHRhZy13YXJuXCI+U3VkZGVuIFJpdmVyIFJpc2U8L3NwYW4+JyA6ICcnfVxuICAgICAgICAke3N0LmJvb2tEcm9wQXZhaWxhYmxlID8gJzxzcGFuIGNsYXNzPVwidGFnLWJhZGdlIHRhZy1nb29kXCI+Qm9vayBEcm9wICgrMik8L3NwYW4+JyA6ICcnfVxuICAgICAgICAke3N0LmJhY2t1cFNoZWx0ZXJBY3RpdmUgPyAnPHNwYW4gY2xhc3M9XCJ0YWctYmFkZ2UgdGFnLWluZm9cIj5CYWNrdXAgT3Blbjwvc3Bhbj4nIDogJyd9XG4gICAgICA8L2Rpdj5cbiAgICAgIDxwIGNsYXNzPVwiZGlzcGF0Y2gtZGVzY1wiPiR7ZGVmLmxvcmV9PC9wPlxuICAgIGA7XG5cbiAgICAvLyBUcmF2ZWxlcnMgJiBSb3V0ZSBBc3NpZ25tZW50XG4gICAgaWYgKGdyb3Vwc0hlcmUubGVuZ3RoID4gMCAmJiBkZWYudHlwZSAhPT0gJ3NhbmN0dWFyeScpIHtcbiAgICAgIGh0bWwgKz0gYDxkaXYgY2xhc3M9XCJkaXNwYXRjaC1zZWN0aW9uXCI+PGg0PlRyYXZlbGVycyBQcmVzZW50PC9oND5gO1xuICAgICAgZm9yIChjb25zdCBncnAgb2YgZ3JvdXBzSGVyZSkge1xuICAgICAgICBodG1sICs9IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ3JvdXAtY2FyZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdyb3VwLWNhcmQtaGVhZFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImdyb3VwLW5hbWVcIj4ke2dycC5uYW1lfSAoJHtncnAuc2l6ZX0pPC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImdyb3VwLXN0YW1pbmFcIj5TdGFtaW5hICR7Z3JwLnN0YW1pbmF9LyR7Z3JwLm1heFN0YW1pbmF9PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG5cbiAgICAgICAgaWYgKGlzRHVzayAmJiBncnAuc3RhdHVzID09PSAnd2FpdGluZycpIHtcbiAgICAgICAgICBpZiAoZ3JwLnN0YW1pbmEgPCBncnAubWF4U3RhbWluYSkge1xuICAgICAgICAgICAgaHRtbCArPSBgXG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjaGlwLWJ0blwiIGRhdGEtYWN0aW9uPVwic3VwcGx5XCIgZGF0YS1ncm91cD1cIiR7Z3JwLmlkfVwiICR7dGhpcy5zaW0uc3VwcGxpZXMgPD0gMCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAgICAgU2hhcmUgQmxhbmtldHMgJmFtcDsgUmF0aW9ucyAoKzIgU3RhbWluYSlcbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICBgO1xuICAgICAgICAgIH1cbiAgICAgICAgICBodG1sICs9IGA8ZGl2IGNsYXNzPVwicm91dGUtbGlzdFwiPmA7XG4gICAgICAgICAgZm9yIChjb25zdCB7IGVkZ2UsIHRhcmdldElkIH0gb2Ygb3V0Z29pbmcpIHtcbiAgICAgICAgICAgIGNvbnN0IHRhcmdldERlZiA9IGdldFN0YXRpb25EZWYodGFyZ2V0SWQpO1xuICAgICAgICAgICAgY29uc3QgcGF0cm9sID0gdGhpcy5zaW0uZ2V0UGF0cm9sT25FZGdlKGVkZ2UuaWQpO1xuICAgICAgICAgICAgY29uc3QgaXNGb2cgPSB0aGlzLnNpbS5mb2dFZGdlSWRzLmhhcyhlZGdlLmlkKTtcbiAgICAgICAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBncnAucGxhbm5lZFRhcmdldElkID09PSB0YXJnZXRJZDtcbiAgICAgICAgICAgIGNvbnN0IGJsb2NrZWRCeUZsb29kID0gc3QuZmxvb2RlZCAmJiBlZGdlLmlzUml2ZXJDcm9zc2luZztcblxuICAgICAgICAgICAgbGV0IGJhZGdlID0gJyc7XG4gICAgICAgICAgICBpZiAoYmxvY2tlZEJ5Rmxvb2QpIHtcbiAgICAgICAgICAgICAgYmFkZ2UgPSAnPHNwYW4gY2xhc3M9XCJyb3V0ZS1iYWRnZSB0YWctd2FyblwiPkZsb29kZWQ8L3NwYW4+JztcbiAgICAgICAgICAgIH0gZWxzZSBpZiAocGF0cm9sICYmICFwYXRyb2wuZGlzdHJhY3RlZCkge1xuICAgICAgICAgICAgICBjb25zdCB3aW5UYWcgPSBwYXRyb2wud2luZG93ID09PSAnYWxsJyA/ICdQYXRyb2wnIDogYCR7cGF0cm9sLndpbmRvd30gUGF0cm9sYDtcbiAgICAgICAgICAgICAgYmFkZ2UgPSBgPHNwYW4gY2xhc3M9XCJyb3V0ZS1iYWRnZSB0YWctd2FyblwiPiR7d2luVGFnfTwvc3Bhbj5gO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChwYXRyb2wgJiYgcGF0cm9sLmRpc3RyYWN0ZWQpIHtcbiAgICAgICAgICAgICAgYmFkZ2UgPSAnPHNwYW4gY2xhc3M9XCJyb3V0ZS1iYWRnZSB0YWctaW5mb1wiPkRlY295ZWQ8L3NwYW4+JztcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoaXNGb2cpIHtcbiAgICAgICAgICAgICAgYmFkZ2UgPSAnPHNwYW4gY2xhc3M9XCJyb3V0ZS1iYWRnZSB0YWctaW5mb1wiPkZvZyBDb3Zlcjwvc3Bhbj4nO1xuICAgICAgICAgICAgfSBlbHNlIGlmICh0YXJnZXREZWYudHlwZSA9PT0gJ3NhbmN0dWFyeScpIHtcbiAgICAgICAgICAgICAgYmFkZ2UgPSAnPHNwYW4gY2xhc3M9XCJyb3V0ZS1iYWRnZSB0YWctZ29vZFwiPlNhbmN0dWFyeSBcdTI2MDU8L3NwYW4+JztcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaHRtbCArPSBgXG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJyb3V0ZS1idG4gJHtpc1NlbGVjdGVkID8gJ3NlbGVjdGVkJyA6ICcnfVwiIGRhdGEtYWN0aW9uPVwicm91dGVcIiBkYXRhLWdyb3VwPVwiJHtncnAuaWR9XCIgZGF0YS10YXJnZXQ9XCIke3RhcmdldElkfVwiICR7YmxvY2tlZEJ5Rmxvb2QgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgICAgIDxzcGFuPlx1MjE5MiAke3RhcmdldERlZi5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAke2JhZGdlfVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIGA7XG4gICAgICAgICAgfVxuICAgICAgICAgIGh0bWwgKz0gYFxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInJvdXRlLWJ0biAke2dycC5wbGFubmVkVGFyZ2V0SWQgPT09IG51bGwgPyAnc2VsZWN0ZWQnIDogJyd9XCIgZGF0YS1hY3Rpb249XCJyb3V0ZVwiIGRhdGEtZ3JvdXA9XCIke2dycC5pZH1cIiBkYXRhLXRhcmdldD1cIlwiPlxuICAgICAgICAgICAgICA8c3Bhbj5Ib2xkICZhbXA7IFJlc3QgSGVyZSAoKzEgU3RhbWluYSk8L3NwYW4+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5gO1xuICAgICAgICB9XG4gICAgICAgIGh0bWwgKz0gYDwvZGl2PmA7XG4gICAgICB9XG4gICAgICBodG1sICs9IGA8L2Rpdj5gO1xuICAgIH1cblxuICAgIC8vIENvZGVkIExhbnRlcm4gU2lnbmFsXG4gICAgaWYgKGRlZi50eXBlICE9PSAnc2FuY3R1YXJ5Jykge1xuICAgICAgaHRtbCArPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJkaXNwYXRjaC1zZWN0aW9uXCI+XG4gICAgICAgICAgPGg0PkNvZGVkIExhbnRlcm4gU2lnbmFsPC9oND5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYnRuLXJvd1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNoaXAtYnRuICR7c3QubGFudGVybiA9PT0gJ2FtYmVyJyA/ICdhY3RpdmUtYW1iZXInIDogJyd9XCIgZGF0YS1hY3Rpb249XCJsYW50ZXJuXCIgZGF0YS12YWw9XCJhbWJlclwiICR7IWlzRHVzayA/ICdkaXNhYmxlZCcgOiAnJ30+QW1iZXIgXHUwMEI3IEdvPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hpcC1idG4gJHtzdC5sYW50ZXJuID09PSAnYmx1ZScgPyAnYWN0aXZlLWJsdWUnIDogJyd9XCIgZGF0YS1hY3Rpb249XCJsYW50ZXJuXCIgZGF0YS12YWw9XCJibHVlXCIgJHshaXNEdXNrID8gJ2Rpc2FibGVkJyA6ICcnfT5CbHVlIFx1MDBCNyBIb2xkPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hpcC1idG4gJHtzdC5sYW50ZXJuID09PSAncmVkJyA/ICdhY3RpdmUtcmVkJyA6ICcnfVwiIGRhdGEtYWN0aW9uPVwibGFudGVyblwiIGRhdGEtdmFsPVwicmVkXCIgJHshaXNEdXNrID8gJ2Rpc2FibGVkJyA6ICcnfT5SZWQgXHUwMEI3IFNodXR0ZXI8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIC8vIFJpdmVyLUZlcnJ5IFRpbWV0YWJsZVxuICAgIGlmIChkZWYudHlwZSA9PT0gJ2ZlcnJ5Jykge1xuICAgICAgaHRtbCArPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJkaXNwYXRjaC1zZWN0aW9uXCI+XG4gICAgICAgICAgPGg0PlJpdmVyLUZlcnJ5IFRpbWV0YWJsZTwvaDQ+XG4gICAgICAgICAgPHAgY2xhc3M9XCJkaXNwYXRjaC1kZXNjXCI+Q2hvb3NlIGNyb3NzaW5nIHdpbmRvdyBvcHBvc2l0ZSByaXZlcmJhbmsgcGF0cm9scy48L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImJ0bi1yb3dcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjaGlwLWJ0biAke3N0LmZlcnJ5V2luZG93ID09PSAnZWFybHknID8gJ2FjdGl2ZS1hbWJlcicgOiAnJ31cIiBkYXRhLWFjdGlvbj1cImZlcnJ5XCIgZGF0YS12YWw9XCJlYXJseVwiICR7IWlzRHVzayA/ICdkaXNhYmxlZCcgOiAnJ30+RWFybHkgRHVzazwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNoaXAtYnRuICR7c3QuZmVycnlXaW5kb3cgPT09ICdsYXRlJyA/ICdhY3RpdmUtYmx1ZScgOiAnJ31cIiBkYXRhLWFjdGlvbj1cImZlcnJ5XCIgZGF0YS12YWw9XCJsYXRlXCIgJHshaXNEdXNrID8gJ2Rpc2FibGVkJyA6ICcnfT5MYXRlIE5pZ2h0PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG5cbiAgICAvLyBDb2RlZCBMYXVuZHJ5IFNpZ25hbFxuICAgIGlmIChkZWYuaGFzTGF1bmRyeSkge1xuICAgICAgY29uc3QgaXNXYXJuID0gc3QubGF1bmRyeSA9PT0gJ2NvYXRfd2Fybic7XG4gICAgICBodG1sICs9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImRpc3BhdGNoLXNlY3Rpb25cIj5cbiAgICAgICAgICA8aDQ+Q29kZWQgV2FzaGxpbmUgU2lnbmFsPC9oND5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hpcC1idG4gJHtpc1dhcm4gPyAnYWN0aXZlLWFtYmVyJyA6ICcnfVwiIGRhdGEtYWN0aW9uPVwibGF1bmRyeVwiICR7IWlzRHVzayA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAke2lzV2FybiA/ICdEYXJrIENvYXQgXHUwMEI3IFBhdHJvbCBXYXJuaW5nIEFjdGl2ZScgOiAnU3RhciBRdWlsdCBcdTAwQjcgSGFuZyBQYXRyb2wgV2FybmluZyd9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG5cbiAgICAvLyBFbWVyZ2VuY3kgQmFja3VwIFNoZWx0ZXJcbiAgICBpZiAoZGVmLmhhc0JhY2t1cFNoZWx0ZXIgJiYgIXN0LmJhY2t1cFNoZWx0ZXJVc2VkKSB7XG4gICAgICBodG1sICs9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImRpc3BhdGNoLXNlY3Rpb25cIj5cbiAgICAgICAgICA8aDQ+RW1lcmdlbmN5IEJhY2t1cCBTaGVsdGVyPC9oND5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hpcC1idG5cIiBkYXRhLWFjdGlvbj1cImJhY2t1cFwiICR7IWlzRHVzayB8fCB0aGlzLnNpbS5zdXBwbGllcyA8PSAwID8gJ2Rpc2FibGVkJyA6ICcnfT5cbiAgICAgICAgICAgIE9wZW4gQmFja3VwIFNoZWx0ZXIgKCszIENhcCwgMSBTdXBwbHkpXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgUGF0cm9sIERlY295cyBvbiBhZGphY2VudCByb3V0ZXNcbiAgICBjb25zdCBhZGphY2VudFBhdHJvbHMgPSBvdXRnb2luZ1xuICAgICAgLm1hcCgobykgPT4gKHsgZWRnZTogby5lZGdlLCBwYXRyb2w6IHRoaXMuc2ltLmdldFBhdHJvbE9uRWRnZShvLmVkZ2UuaWQpIH0pKVxuICAgICAgLmZpbHRlcigoaXRlbSkgPT4gaXRlbS5wYXRyb2wgJiYgIWl0ZW0ucGF0cm9sLmRpc3RyYWN0ZWQpO1xuXG4gICAgaWYgKGFkamFjZW50UGF0cm9scy5sZW5ndGggPiAwICYmIGlzRHVzaykge1xuICAgICAgaHRtbCArPSBgPGRpdiBjbGFzcz1cImRpc3BhdGNoLXNlY3Rpb25cIj48aDQ+RGVjb3kgU2NoZWR1bGUgKCR7dGhpcy5zaW0uZGVjb3lzUmVtYWluaW5nfSBsZWZ0KTwvaDQ+YDtcbiAgICAgIGZvciAoY29uc3QgeyBlZGdlLCBwYXRyb2wgfSBvZiBhZGphY2VudFBhdHJvbHMpIHtcbiAgICAgICAgaWYgKCFwYXRyb2wpIGNvbnRpbnVlO1xuICAgICAgICBodG1sICs9IGBcbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2hpcC1idG5cIiBkYXRhLWFjdGlvbj1cImRlY295XCIgZGF0YS1lZGdlPVwiJHtlZGdlLmlkfVwiICR7dGhpcy5zaW0uZGVjb3lzUmVtYWluaW5nIDw9IDAgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgU2VuZCBEZWNveSBcdTIxOTIgJHtwYXRyb2wubGFiZWx9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGA7XG4gICAgICB9XG4gICAgICBodG1sICs9IGA8L2Rpdj5gO1xuICAgIH1cblxuICAgIC8vIE5pZ2h0IEZvcmVjYXN0IFN1bW1hcnlcbiAgICBjb25zdCBzY2VuYXJpbyA9IHRoaXMuc2ltLmdldFNjZW5hcmlvKCk7XG4gICAgaHRtbCArPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZGlzcGF0Y2gtc2VjdGlvblwiPlxuICAgICAgICA8aDQ+TmlnaHQgJHtzY2VuYXJpby5uaWdodH0gRm9yZWNhc3Q8L2g0PlxuICAgICAgICA8cCBjbGFzcz1cImRpc3BhdGNoLWRlc2NcIj4ke3NjZW5hcmlvLmZvcmVjYXN0fTwvcD5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmRpc3BhdGNoQ29udGVudC5pbm5lckhUTUwgPSBodG1sO1xuICAgIHRoaXMud2lyZURpc3BhdGNoQWN0aW9ucyhzdGF0aW9uSWQpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJPdmVydmlld0Rpc3BhdGNoKCk6IHZvaWQge1xuICAgIGNvbnN0IHNjZW5hcmlvID0gdGhpcy5zaW0uZ2V0U2NlbmFyaW8oKTtcbiAgICBjb25zdCBhY3RpdmVQYXRyb2xzID0gdGhpcy5zaW0ucGF0cm9scy5maWx0ZXIoKHApID0+ICFwLmRpc3RyYWN0ZWQpO1xuICAgIGxldCBodG1sID0gYFxuICAgICAgPHAgY2xhc3M9XCJkaXNwYXRjaC1leWVicm93XCI+TmlnaHQgJHtzY2VuYXJpby5uaWdodH0gRGlzcGF0Y2g8L3A+XG4gICAgICA8aDMgY2xhc3M9XCJkaXNwYXRjaC10aXRsZVwiPiR7c2NlbmFyaW8udGl0bGV9PC9oMz5cbiAgICAgIDxwIGNsYXNzPVwiZGlzcGF0Y2gtZGVzY1wiPiR7c2NlbmFyaW8uZm9yZWNhc3R9PC9wPlxuICAgIGA7XG4gICAgaWYgKGFjdGl2ZVBhdHJvbHMubGVuZ3RoID4gMCAmJiB0aGlzLnNpbS5waGFzZSA9PT0gJ2R1c2snKSB7XG4gICAgICBodG1sICs9IGA8ZGl2IGNsYXNzPVwiZGlzcGF0Y2gtc2VjdGlvblwiPjxoND5BY3RpdmUgUGF0cm9sczwvaDQ+YDtcbiAgICAgIGZvciAoY29uc3QgcCBvZiBhY3RpdmVQYXRyb2xzKSB7XG4gICAgICAgIGNvbnN0IGUgPSBST1VURV9FREdFUy5maW5kKChlZCkgPT4gZWQuaWQgPT09IHAuZWRnZUlkKTtcbiAgICAgICAgY29uc3QgbGFiZWwgPSBlXG4gICAgICAgICAgPyBgJHtnZXRTdGF0aW9uRGVmKGUuZnJvbSkubmFtZX0gXHUyMTkyICR7Z2V0U3RhdGlvbkRlZihlLnRvKS5uYW1lfWBcbiAgICAgICAgICA6IHAubGFiZWw7XG4gICAgICAgIGh0bWwgKz0gYFxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjaGlwLWJ0blwiIGRhdGEtYWN0aW9uPVwiZGVjb3lcIiBkYXRhLWVkZ2U9XCIke3AuZWRnZUlkfVwiICR7dGhpcy5zaW0uZGVjb3lzUmVtYWluaW5nIDw9IDAgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgRGVjb3k6ICR7bGFiZWx9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGA7XG4gICAgICB9XG4gICAgICBodG1sICs9IGA8L2Rpdj5gO1xuICAgIH1cbiAgICB0aGlzLmRpc3BhdGNoQ29udGVudC5pbm5lckhUTUwgPSBodG1sO1xuICAgIHRoaXMud2lyZURpc3BhdGNoQWN0aW9ucygnJyk7XG4gIH1cblxuICBwcml2YXRlIHdpcmVEaXNwYXRjaEFjdGlvbnMoc3RhdGlvbklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmRpc3BhdGNoQ29udGVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignYnV0dG9uW2RhdGEtYWN0aW9uXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBhY3Rpb24gPSBidG4uZGF0YXNldC5hY3Rpb247XG4gICAgICAgIGlmIChhY3Rpb24gPT09ICdyb3V0ZScpIHtcbiAgICAgICAgICBjb25zdCBncm91cElkID0gYnRuLmRhdGFzZXQuZ3JvdXAgPz8gJyc7XG4gICAgICAgICAgY29uc3QgdGFyZ2V0ID0gYnRuLmRhdGFzZXQudGFyZ2V0IHx8IG51bGw7XG4gICAgICAgICAgdGhpcy5zaW0uYXNzaWduUm91dGUoZ3JvdXBJZCwgdGFyZ2V0KTtcbiAgICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdsYW50ZXJuJyAmJiBzdGF0aW9uSWQpIHtcbiAgICAgICAgICB0aGlzLnNpbS5zZXRMYW50ZXJuU2lnbmFsKHN0YXRpb25JZCwgYnRuLmRhdGFzZXQudmFsIGFzIExhbnRlcm5TaWduYWwpO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ2ZlcnJ5JyAmJiBzdGF0aW9uSWQpIHtcbiAgICAgICAgICB0aGlzLnNpbS5zZXRGZXJyeVdpbmRvdyhzdGF0aW9uSWQsIGJ0bi5kYXRhc2V0LnZhbCBhcyBGZXJyeVdpbmRvdyk7XG4gICAgICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSAnbGF1bmRyeScgJiYgc3RhdGlvbklkKSB7XG4gICAgICAgICAgdGhpcy5zaW0udG9nZ2xlTGF1bmRyeVNpZ25hbChzdGF0aW9uSWQpO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ3N1cHBseScpIHtcbiAgICAgICAgICB0aGlzLnNpbS5zaGFyZVN1cHBsaWVzKGJ0bi5kYXRhc2V0Lmdyb3VwID8/ICcnKTtcbiAgICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09ICdiYWNrdXAnICYmIHN0YXRpb25JZCkge1xuICAgICAgICAgIHRoaXMuc2ltLmFjdGl2YXRlQmFja3VwU2hlbHRlcihzdGF0aW9uSWQpO1xuICAgICAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gJ2RlY295Jykge1xuICAgICAgICAgIHRoaXMuc2ltLmRlcGxveURlY295KGJ0bi5kYXRhc2V0LmVkZ2UgPz8gJycpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGF3blJlcG9ydCgpOiB2b2lkIHtcbiAgICBjb25zdCBuZXh0U2NlbmFyaW8gPSB0aGlzLnNpbS5nZXRTY2VuYXJpbyh0aGlzLnNpbS5uaWdodCArIDEpO1xuICAgIHRoaXMuZGF3bkV5ZWJyb3cudGV4dENvbnRlbnQgPSBgRGF3biBSZXBvcnQgXHUwMEI3IE5pZ2h0ICR7dGhpcy5zaW0ubmlnaHR9YDtcbiAgICB0aGlzLmRhd25UaXRsZS50ZXh0Q29udGVudCA9IGAke3RoaXMuc2ltLmdldFNhbmN0dWFyeUNvdW50KCl9IC8gJHt0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLnRvdGFsVHJhdmVsZXJzfSBUcmF2ZWxlcnMgaW4gU2FuY3R1YXJ5YDtcblxuICAgIHRoaXMuZGF3bkV2ZW50cy5pbm5lckhUTUwgPSB0aGlzLnNpbS5kYXduRXZlbnRzXG4gICAgICAubWFwKChldikgPT4gYDxsaT4ke2V2LnRleHR9PC9saT5gKVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgdGhpcy5kYXduRm9yZWNhc3QuaW5uZXJIVE1MID0gYDxzdHJvbmc+TmV4dCBEdXNrIChOaWdodCAke25leHRTY2VuYXJpby5uaWdodH0gXHUyMDE0ICR7bmV4dFNjZW5hcmlvLnRpdGxlfSk6PC9zdHJvbmc+ICR7bmV4dFNjZW5hcmlvLmZvcmVjYXN0fWA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckVuZFNjcmVlbigpOiB2b2lkIHtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICB0aGlzLmVuZEVtYmxlbS50ZXh0Q29udGVudCA9IHNuYXAudmljdG9yeSA/ICdcdTI2MDUnIDogJ1x1MjVEMCc7XG4gICAgdGhpcy5lbmRFeWVicm93LnRleHRDb250ZW50ID0gc25hcC52aWN0b3J5ID8gJ0Rhd24gT3ZlciB0aGUgQm9yZGVyJyA6ICdXYXRjaCBJbnRlcnJ1cHRlZCc7XG4gICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9IHNuYXAudmljdG9yeSA/ICdBbGwgVHJhdmVsZXJzIFJlYWNoZWQgU2FuY3R1YXJ5JyA6ICdOZXR3b3JrIENvbXByb21pc2VkJztcbiAgICB0aGlzLmVuZFN1bW1hcnkudGV4dENvbnRlbnQgPSBzbmFwLmVuZFJlYXNvbjtcblxuICAgIHRoaXMuZW5kU3RhdHMuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC1ib3gtbGFiZWxcIj5TYW5jdHVhcnk8L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC1ib3gtdmFsXCI+JHtzbmFwLnNhbmN0dWFyeUNvdW50fS8ke3NuYXAudG90YWxUcmF2ZWxlcnN9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LWJveC1sYWJlbFwiPlNlY3JlY3k8L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC1ib3gtdmFsXCI+JHtzbmFwLnNlY3JlY3l9JTwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwic3RhdC1ib3gtbGFiZWxcIj5TY29yZTwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LWJveC12YWxcIj4ke3NuYXAuc2NvcmV9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFRO0FBRTNELGVBQU87QUFBQSxNQUNUO0FBU0EsZUFBUyxXQUFXLFNBQVMsS0FBSztBQUNoQyxZQUFJLEVBQUUsUUFBUSxpQkFBaUIsRUFBRyxTQUFRLFVBQVUsSUFBSSxPQUFPO0FBQUEsWUFDMUQsUUFBTyxRQUFRLFFBQVEsR0FBRztBQUFBLE1BQ2pDO0FBU0EsZUFBU0EsZ0JBQWU7QUFDdEIsYUFBSyxVQUFVLElBQUksT0FBTztBQUMxQixhQUFLLGVBQWU7QUFBQSxNQUN0QjtBQVNBLE1BQUFBLGNBQWEsVUFBVSxhQUFhLFNBQVMsYUFBYTtBQUN4RCxZQUFJLFFBQVEsQ0FBQyxHQUNULFFBQ0E7QUFFSixZQUFJLEtBQUssaUJBQWlCLEVBQUcsUUFBTztBQUVwQyxhQUFLLFFBQVMsU0FBUyxLQUFLLFNBQVU7QUFDcEMsY0FBSSxJQUFJLEtBQUssUUFBUSxJQUFJLEVBQUcsT0FBTSxLQUFLLFNBQVMsS0FBSyxNQUFNLENBQUMsSUFBSSxJQUFJO0FBQUEsUUFDdEU7QUFFQSxZQUFJLE9BQU8sdUJBQXVCO0FBQ2hDLGlCQUFPLE1BQU0sT0FBTyxPQUFPLHNCQUFzQixNQUFNLENBQUM7QUFBQSxRQUMxRDtBQUVBLGVBQU87QUFBQSxNQUNUO0FBU0EsTUFBQUEsY0FBYSxVQUFVLFlBQVksU0FBUyxVQUFVLE9BQU87QUFDM0QsWUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRLE9BQ2hDLFdBQVcsS0FBSyxRQUFRLEdBQUc7QUFFL0IsWUFBSSxDQUFDLFNBQVUsUUFBTyxDQUFDO0FBQ3ZCLFlBQUksU0FBUyxHQUFJLFFBQU8sQ0FBQyxTQUFTLEVBQUU7QUFFcEMsaUJBQVMsSUFBSSxHQUFHLElBQUksU0FBUyxRQUFRLEtBQUssSUFBSSxNQUFNLENBQUMsR0FBRyxJQUFJLEdBQUcsS0FBSztBQUNsRSxhQUFHLENBQUMsSUFBSSxTQUFTLENBQUMsRUFBRTtBQUFBLFFBQ3RCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFTQSxNQUFBQSxjQUFhLFVBQVUsZ0JBQWdCLFNBQVMsY0FBYyxPQUFPO0FBQ25FLFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUSxPQUNoQyxZQUFZLEtBQUssUUFBUSxHQUFHO0FBRWhDLFlBQUksQ0FBQyxVQUFXLFFBQU87QUFDdkIsWUFBSSxVQUFVLEdBQUksUUFBTztBQUN6QixlQUFPLFVBQVU7QUFBQSxNQUNuQjtBQVNBLE1BQUFBLGNBQWEsVUFBVSxPQUFPLFNBQVMsS0FBSyxPQUFPLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTtBQUNyRSxZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLEtBQUssUUFBUSxHQUFHLEVBQUcsUUFBTztBQUUvQixZQUFJLFlBQVksS0FBSyxRQUFRLEdBQUcsR0FDNUIsTUFBTSxVQUFVLFFBQ2hCLE1BQ0E7QUFFSixZQUFJLFVBQVUsSUFBSTtBQUNoQixjQUFJLFVBQVUsS0FBTSxNQUFLLGVBQWUsT0FBTyxVQUFVLElBQUksUUFBVyxJQUFJO0FBRTVFLGtCQUFRLEtBQUs7QUFBQSxZQUNYLEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLE9BQU8sR0FBRztBQUFBLFlBQ3JELEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsRUFBRSxHQUFHO0FBQUEsWUFDekQsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLEVBQUUsR0FBRztBQUFBLFlBQzdELEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFlBQ2pFLEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHO0FBQUEsWUFDckUsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLElBQUksSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFVBQzNFO0FBRUEsZUFBSyxJQUFJLEdBQUcsT0FBTyxJQUFJLE1BQU0sTUFBSyxDQUFDLEdBQUcsSUFBSSxLQUFLLEtBQUs7QUFDbEQsaUJBQUssSUFBSSxDQUFDLElBQUksVUFBVSxDQUFDO0FBQUEsVUFDM0I7QUFFQSxvQkFBVSxHQUFHLE1BQU0sVUFBVSxTQUFTLElBQUk7QUFBQSxRQUM1QyxPQUFPO0FBQ0wsY0FBSSxTQUFTLFVBQVUsUUFDbkI7QUFFSixlQUFLLElBQUksR0FBRyxJQUFJLFFBQVEsS0FBSztBQUMzQixnQkFBSSxVQUFVLENBQUMsRUFBRSxLQUFNLE1BQUssZUFBZSxPQUFPLFVBQVUsQ0FBQyxFQUFFLElBQUksUUFBVyxJQUFJO0FBRWxGLG9CQUFRLEtBQUs7QUFBQSxjQUNYLEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLE9BQU87QUFBRztBQUFBLGNBQ3BELEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLFNBQVMsRUFBRTtBQUFHO0FBQUEsY0FDeEQsS0FBSztBQUFHLDBCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsU0FBUyxJQUFJLEVBQUU7QUFBRztBQUFBLGNBQzVELEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLFNBQVMsSUFBSSxJQUFJLEVBQUU7QUFBRztBQUFBLGNBQ2hFO0FBQ0Usb0JBQUksQ0FBQyxLQUFNLE1BQUssSUFBSSxHQUFHLE9BQU8sSUFBSSxNQUFNLE1BQUssQ0FBQyxHQUFHLElBQUksS0FBSyxLQUFLO0FBQzdELHVCQUFLLElBQUksQ0FBQyxJQUFJLFVBQVUsQ0FBQztBQUFBLGdCQUMzQjtBQUVBLDBCQUFVLENBQUMsRUFBRSxHQUFHLE1BQU0sVUFBVSxDQUFDLEVBQUUsU0FBUyxJQUFJO0FBQUEsWUFDcEQ7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBV0EsTUFBQUEsY0FBYSxVQUFVLEtBQUssU0FBUyxHQUFHLE9BQU8sSUFBSSxTQUFTO0FBQzFELGVBQU8sWUFBWSxNQUFNLE9BQU8sSUFBSSxTQUFTLEtBQUs7QUFBQSxNQUNwRDtBQVdBLE1BQUFBLGNBQWEsVUFBVSxPQUFPLFNBQVMsS0FBSyxPQUFPLElBQUksU0FBUztBQUM5RCxlQUFPLFlBQVksTUFBTSxPQUFPLElBQUksU0FBUyxJQUFJO0FBQUEsTUFDbkQ7QUFZQSxNQUFBQSxjQUFhLFVBQVUsaUJBQWlCLFNBQVMsZUFBZSxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3hGLFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsS0FBSyxRQUFRLEdBQUcsRUFBRyxRQUFPO0FBQy9CLFlBQUksQ0FBQyxJQUFJO0FBQ1AscUJBQVcsTUFBTSxHQUFHO0FBQ3BCLGlCQUFPO0FBQUEsUUFDVDtBQUVBLFlBQUksWUFBWSxLQUFLLFFBQVEsR0FBRztBQUVoQyxZQUFJLFVBQVUsSUFBSTtBQUNoQixjQUNFLFVBQVUsT0FBTyxPQUNoQixDQUFDLFFBQVEsVUFBVSxVQUNuQixDQUFDLFdBQVcsVUFBVSxZQUFZLFVBQ25DO0FBQ0EsdUJBQVcsTUFBTSxHQUFHO0FBQUEsVUFDdEI7QUFBQSxRQUNGLE9BQU87QUFDTCxtQkFBUyxJQUFJLEdBQUcsU0FBUyxDQUFDLEdBQUcsU0FBUyxVQUFVLFFBQVEsSUFBSSxRQUFRLEtBQUs7QUFDdkUsZ0JBQ0UsVUFBVSxDQUFDLEVBQUUsT0FBTyxNQUNuQixRQUFRLENBQUMsVUFBVSxDQUFDLEVBQUUsUUFDdEIsV0FBVyxVQUFVLENBQUMsRUFBRSxZQUFZLFNBQ3JDO0FBQ0EscUJBQU8sS0FBSyxVQUFVLENBQUMsQ0FBQztBQUFBLFlBQzFCO0FBQUEsVUFDRjtBQUtBLGNBQUksT0FBTyxPQUFRLE1BQUssUUFBUSxHQUFHLElBQUksT0FBTyxXQUFXLElBQUksT0FBTyxDQUFDLElBQUk7QUFBQSxjQUNwRSxZQUFXLE1BQU0sR0FBRztBQUFBLFFBQzNCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFTQSxNQUFBQSxjQUFhLFVBQVUscUJBQXFCLFNBQVMsbUJBQW1CLE9BQU87QUFDN0UsWUFBSTtBQUVKLFlBQUksT0FBTztBQUNULGdCQUFNLFNBQVMsU0FBUyxRQUFRO0FBQ2hDLGNBQUksS0FBSyxRQUFRLEdBQUcsRUFBRyxZQUFXLE1BQU0sR0FBRztBQUFBLFFBQzdDLE9BQU87QUFDTCxlQUFLLFVBQVUsSUFBSSxPQUFPO0FBQzFCLGVBQUssZUFBZTtBQUFBLFFBQ3RCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFLQSxNQUFBQSxjQUFhLFVBQVUsTUFBTUEsY0FBYSxVQUFVO0FBQ3BELE1BQUFBLGNBQWEsVUFBVSxjQUFjQSxjQUFhLFVBQVU7QUFLNUQsTUFBQUEsY0FBYSxXQUFXO0FBS3hCLE1BQUFBLGNBQWEsZUFBZUE7QUFLNUIsVUFBSSxnQkFBZ0IsT0FBTyxRQUFRO0FBQ2pDLGVBQU8sVUFBVUE7QUFBQSxNQUNuQjtBQUFBO0FBQUE7OztBQy9VQSxNQUFBQyxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixvQkFBUSxLQUFLO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLENBQUMsUUFBUTtBQUNQLHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG1CQUFPLEdBQUc7QUFBQSxVQUNaO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNKLENBQUM7QUFBQSxFQUNIO0FBRUEsV0FBUyxpQkFBb0IsS0FBYSxjQUFvQjtBQUM1RCxRQUFJO0FBQ0YsWUFBTSxNQUFNLFdBQVcsY0FBYyxRQUFRLEdBQUc7QUFDaEQsVUFBSSxRQUFRLFFBQVEsUUFBUSxPQUFXLFFBQU87QUFDOUMsYUFBTyxLQUFLLE1BQU0sR0FBRztBQUFBLElBQ3ZCLFFBQVE7QUFDTixhQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Y7QUFFQSxXQUFTLGtCQUFrQixLQUFhLE9BQXNCO0FBQzVELFFBQUk7QUFDRixVQUFJLFVBQVUsUUFBVztBQUN2QixtQkFBVyxjQUFjLFdBQVcsR0FBRztBQUN2QztBQUFBLE1BQ0Y7QUFDQSxZQUFNLGFBQWEsS0FBSyxVQUFVLEtBQUs7QUFDdkMsVUFBSSxlQUFlLFFBQVc7QUFDNUIsbUJBQVcsY0FBYyxRQUFRLEtBQUssVUFBVTtBQUFBLE1BQ2xEO0FBQUEsSUFDRixRQUFRO0FBQUEsSUFFUjtBQUFBLEVBQ0Y7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLGNBQTZCO0FBQzNFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGNBQU0sUUFBUSxNQUFNO0FBQUEsVUFBZ0I7QUFBQSxVQUFTLE1BQzNDLFFBQVEsSUFBTyxLQUFLLFlBQVk7QUFBQSxRQUNsQztBQUNBLGVBQU8sVUFBVSxRQUFRLFVBQVUsU0FBWSxlQUFlO0FBQUEsTUFDaEUsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQ0EsV0FBTyxpQkFBaUIsS0FBSyxZQUFZO0FBQUEsRUFDM0M7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLE9BQXNCO0FBQ3BFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGVBQU8sTUFBTSxnQkFBZ0IsU0FBUyxNQUFNLFFBQVEsSUFBSSxLQUFLLEtBQUssQ0FBQztBQUFBLE1BQ3JFLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUNBLHNCQUFrQixLQUFLLEtBQUs7QUFDNUIsV0FBTztBQUFBLEVBQ1Q7OztBQ3hGQSxXQUFTLFFBQVEsR0FBbUI7QUFDbEMsV0FBTyxPQUFPLFNBQVMsQ0FBQyxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxHQUFHLENBQUMsQ0FBQyxJQUFJO0FBQUEsRUFDNUQ7QUFFQSxpQkFBZSxjQUFjLEtBQXNDO0FBQ2pFLFVBQU0sTUFBTSxNQUFNLFVBQTBCLEtBQUssSUFBSTtBQUNyRCxXQUFPLE9BQU8sUUFBUSxZQUFZLE1BQU07QUFBQSxFQUMxQztBQUVBLFdBQVMsZUFBZSxLQUFhLE9BQXNCO0FBQ3pELFNBQUssVUFBVSxLQUFLLEtBQUs7QUFBQSxFQUMzQjtBQUdPLFdBQVMsWUFBWSxVQUF3QixDQUFDLEdBQWlCO0FBQ3BFLFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksUUFBUSxRQUFRLFFBQVEsU0FBUyxLQUFLO0FBQzFDLFVBQU0saUJBQWlCLFFBQVE7QUFDL0IsVUFBTSxxQkFBcUIsS0FBSyxJQUFJLEdBQUcsUUFBUSxzQkFBc0IsRUFBRTtBQUN2RSxVQUFNLE1BQU0sUUFBUSxRQUFRLE1BQU0sWUFBWSxJQUFJO0FBRWxELFFBQUksTUFBMkI7QUFDL0IsUUFBSSxhQUE4QjtBQUNsQyxRQUFJLFVBQTJCO0FBQy9CLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxXQUFXO0FBQ2YsUUFBSSxvQkFBb0I7QUFFeEIsVUFBTSxXQUFXLG9CQUFJLElBQXlCO0FBQzlDLFVBQU0sVUFBVSxvQkFBSSxJQUF5QjtBQUM3QyxVQUFNLGVBQWUsb0JBQUksSUFBMkI7QUFDcEQsVUFBTSxpQkFBaUIsb0JBQUksSUFBWTtBQUN2QyxVQUFNLGlCQUFpQixvQkFBSSxJQUF5QztBQUNwRSxVQUFNLFlBQVksb0JBQUksSUFBb0I7QUFFMUMsUUFBSSxhQUlPO0FBQ1gsUUFBSSxhQUF5RDtBQUM3RCxRQUFJLGdCQUErQjtBQUNuQyxRQUFJLGdCQUFnQjtBQUVwQixRQUFJLGdCQUFnQjtBQUNsQixXQUFLLGNBQWMsY0FBYyxFQUFFLEtBQUssQ0FBQyxVQUFVO0FBQ2pELFlBQUksQ0FBQyxZQUFZLENBQUMscUJBQXFCLFVBQVUsTUFBTTtBQUNyRCxrQkFBUTtBQUNSLG9CQUFVO0FBQUEsUUFDWjtBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFlBQWtCO0FBQ3pCLFVBQUksV0FBWSxZQUFXLEtBQUssUUFBUSxRQUFRLElBQUk7QUFDcEQsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQ2xDLFVBQUksUUFBUyxTQUFRLEtBQUssUUFBUTtBQUFBLElBQ3BDO0FBRUEsYUFBUyxnQkFBcUM7QUFDNUMsVUFBSSxTQUFVLFFBQU87QUFDckIsVUFBSSxJQUFLLFFBQU87QUFDaEIsWUFBTSxPQUNKLFFBQVEsa0JBQ1AsTUFBTTtBQUNMLGNBQU0sV0FDSixXQUFXLGdCQUNWLFdBQ0U7QUFDTCxZQUFJLENBQUMsU0FBVSxPQUFNLElBQUksTUFBTSwwQkFBMEI7QUFDekQsZUFBTyxJQUFJLFNBQVM7QUFBQSxNQUN0QjtBQUNGLFVBQUk7QUFDRixjQUFNLEtBQUs7QUFDWCxxQkFBYSxJQUFJLFdBQVc7QUFDNUIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGtCQUFVLElBQUksV0FBVztBQUN6QixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsZ0JBQVEsUUFBUSxVQUFVO0FBQzFCLG1CQUFXLFFBQVEsSUFBSSxXQUFXO0FBQ2xDLGtCQUFVO0FBQ1YsZUFBTztBQUFBLE1BQ1QsUUFBUTtBQUNOLGNBQU07QUFDTixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFFQSxtQkFBZSxXQUFXLEtBQWdEO0FBQ3hFLFVBQUk7QUFFRixjQUFNLE1BQU0sTUFBTSxNQUFNLE9BQU8sR0FBRyxDQUFDO0FBQ25DLFlBQUksQ0FBQyxJQUFJLEdBQUksUUFBTztBQUNwQixlQUFPLE1BQU0sSUFBSSxZQUFZO0FBQUEsTUFDL0IsUUFBUTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLGNBQWMsVUFBK0M7QUFDMUUsVUFBSSxTQUFVLFFBQU87QUFDckIsWUFBTSxTQUFTLFFBQVEsSUFBSSxRQUFRO0FBQ25DLFVBQUksT0FBUSxRQUFPO0FBQ25CLFlBQU0sV0FBVyxlQUFlLElBQUksUUFBUTtBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUVyQixZQUFNLFFBQVEsWUFBWTtBQUN4QixZQUFJO0FBQ0YsZ0JBQU0sY0FBYyxhQUFhLElBQUksUUFBUTtBQUM3QyxjQUFJLGFBQWE7QUFDZixrQkFBTTtBQUNOLGdCQUFJLFNBQVUsUUFBTztBQUNyQixrQkFBTSxZQUFZLFFBQVEsSUFBSSxRQUFRO0FBQ3RDLGdCQUFJLFVBQVcsUUFBTztBQUFBLFVBQ3hCO0FBQ0EsZ0JBQU0sV0FBVyxjQUFjO0FBQy9CLGNBQUksQ0FBQyxTQUFVLFFBQU87QUFDdEIsY0FBSSxRQUFRLFNBQVMsSUFBSSxRQUFRO0FBQ2pDLGNBQUksQ0FBQyxPQUFPO0FBQ1YsZ0JBQUksZUFBZSxJQUFJLFFBQVEsRUFBRyxRQUFPO0FBQ3pDLGtCQUFNLFVBQVUsTUFBTSxXQUFXLFFBQVE7QUFDekMsZ0JBQUksQ0FBQyxXQUFXLFNBQVUsUUFBTztBQUNqQyxvQkFBUTtBQUFBLFVBQ1Y7QUFFQSxnQkFBTSxNQUFNLE1BQU0sU0FBUyxnQkFBZ0IsTUFBTSxNQUFNLENBQUMsQ0FBQztBQUN6RCxjQUFJLFNBQVUsUUFBTztBQUNyQixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsa0JBQVEsSUFBSSxVQUFVLEdBQUc7QUFDekIsaUJBQU87QUFBQSxRQUNULFFBQVE7QUFDTixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsaUJBQU87QUFBQSxRQUNULFVBQUU7QUFDQSx5QkFBZSxPQUFPLFFBQVE7QUFBQSxRQUNoQztBQUFBLE1BQ0YsR0FBRztBQUNILHFCQUFlLElBQUksVUFBVSxJQUFJO0FBQ2pDLGFBQU87QUFBQSxJQUNUO0FBRUEsYUFBUyxRQUFRLFNBQVMsR0FBUztBQUNqQztBQUNBLG1CQUFhO0FBQ2Isc0JBQWdCO0FBQ2hCLFVBQUksQ0FBQyxXQUFZO0FBQ2pCLFlBQU0sU0FBUztBQUNmLG1CQUFhO0FBQ2IsVUFBSTtBQUNGLFlBQUksU0FBUyxLQUFLLE9BQU8sT0FBTyxLQUFLLEtBQUsseUJBQXlCO0FBQ2pFLGdCQUFNLElBQUksSUFBSTtBQUNkLGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsQ0FBQztBQUMxQyxpQkFBTyxLQUFLLEtBQUssaUJBQWlCLE9BQU8sS0FBSyxLQUFLLE9BQU8sQ0FBQztBQUMzRCxpQkFBTyxLQUFLLEtBQUssd0JBQXdCLEdBQUcsSUFBSSxTQUFTLEdBQUk7QUFDN0QsaUJBQU8sT0FBTyxLQUFLLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDdEMsT0FBTztBQUNMLGlCQUFPLE9BQU8sS0FBSztBQUFBLFFBQ3JCO0FBQUEsTUFDRixRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFFQSxhQUFTLFlBQVksS0FBYSxNQUFzQixLQUFtQjtBQUN6RSxzQkFBZ0I7QUFDaEIsV0FBSyxjQUFjLEdBQUcsRUFBRSxLQUFLLENBQUMsV0FBVztBQUN2QyxZQUFJLFFBQVEsaUJBQWlCLGtCQUFrQixLQUFLO0FBQ2xELDBCQUFnQjtBQUFBLFFBQ2xCO0FBQ0EsWUFBSSxZQUFZLFFBQVEsaUJBQWlCLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxTQUFTO0FBQ3BFO0FBQUEsUUFDRjtBQUNBLFlBQUksSUFBSSxVQUFVLGFBQWE7QUFDN0IsdUJBQWEsRUFBQyxLQUFLLEtBQUk7QUFDdkI7QUFBQSxRQUNGO0FBQ0EsY0FBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGNBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsY0FBTSxZQUFZLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsZUFBTyxTQUFTO0FBQ2hCLGVBQU8sT0FBTyxLQUFLLFFBQVE7QUFDM0IsZUFBTyxRQUFRLElBQUk7QUFDbkIsYUFBSyxRQUFRLE9BQU87QUFDcEIsY0FBTSxTQUFTLEtBQUssSUFBSSxHQUFHLEtBQUssVUFBVSxDQUFDO0FBQzNDLFlBQUksU0FBUyxLQUFLLEtBQUssS0FBSyx5QkFBeUI7QUFDbkQsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsZUFBSyxLQUFLLGlCQUFpQixHQUFHLENBQUM7QUFDL0IsZUFBSyxLQUFLLHdCQUF3QixXQUFXLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDaEUsT0FBTztBQUNMLGVBQUssS0FBSyxRQUFRO0FBQUEsUUFDcEI7QUFDQSxlQUFPLFVBQVUsTUFBTTtBQUNyQixjQUFJLFlBQVksV0FBVyxRQUFRO0FBQ2pDLHlCQUFhO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLE1BQU07QUFDYixxQkFBYSxFQUFDLEtBQUssUUFBUSxLQUFJO0FBQUEsTUFDakMsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFFBQVEsVUFBa0IsT0FBdUIsQ0FBQyxHQUFTO0FBQ2xFLFVBQUksU0FBVTtBQUNkLFVBQUksWUFBWSxRQUFRLFlBQVksa0JBQWtCLFNBQVU7QUFDaEUsY0FBUSxLQUFLLFVBQVUsQ0FBQztBQUN4QixZQUFNLE1BQU0sRUFBRTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxhQUFhO0FBQy9DLHFCQUFhLEVBQUMsS0FBSyxVQUFVLEtBQUk7QUFDakM7QUFBQSxNQUNGO0FBQ0Esa0JBQVksVUFBVSxNQUFNLEdBQUc7QUFBQSxJQUNqQztBQUVBLG1CQUFlLFNBQXdCO0FBQ3JDLFVBQUksU0FBVTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxTQUFVO0FBQ2YsVUFBSSxTQUFTLFVBQVUsYUFBYTtBQUNsQyxZQUFJO0FBQ0YsZ0JBQU0sU0FBUyxPQUFPO0FBQUEsUUFDeEIsUUFBUTtBQUNOO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxVQUFJLFNBQVMsVUFBVSxXQUFXO0FBQ2hDLGNBQU0sTUFBTTtBQUNaLFlBQUksY0FBYyxDQUFDLFVBQVU7QUFDM0IsZ0JBQU0sRUFBQyxLQUFLLEtBQUksSUFBSTtBQUNwQix1QkFBYTtBQUNiLHNCQUFZLEtBQUssTUFBTSxhQUFhO0FBQUEsUUFDdEM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLFVBQU0sUUFBUSxJQUFJLGdCQUFnQjtBQUNsQyxVQUFNLE1BQU8sV0FBaUM7QUFDOUMsUUFBSSxLQUFLLGtCQUFrQjtBQUN6QixZQUFNLFlBQVksTUFBTTtBQUN0QixhQUFLLE9BQU87QUFBQSxNQUNkO0FBQ0EsVUFBSSxpQkFBaUIsZUFBZSxXQUFXLEVBQUMsUUFBUSxNQUFNLE9BQU0sQ0FBQztBQUNyRSxVQUFJLGlCQUFpQixXQUFXLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQUEsSUFDbkU7QUFFQSxXQUFPO0FBQUEsTUFDTCxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQTtBQUFBLE1BQ0EsTUFBTSxLQUFLLFFBQVE7QUFDakIsWUFBSSxTQUFVLFFBQU8sRUFBQyxRQUFRLENBQUMsR0FBRyxRQUFRLE9BQU8sS0FBSyxNQUFNLEVBQUM7QUFDN0QsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sU0FBbUIsQ0FBQztBQUMxQixjQUFNLFFBQVE7QUFBQSxVQUNaLE9BQU8sUUFBUSxNQUFNLEVBQUUsSUFBSSxDQUFDLENBQUMsS0FBSyxHQUFHLE1BQU07QUFDekMsMkJBQWUsSUFBSSxHQUFHO0FBQ3RCLGtCQUFNLFFBQVEsWUFBWTtBQUN4QixvQkFBTSxRQUFRLE1BQU0sV0FBVyxHQUFHO0FBQ2xDLGtCQUFJLENBQUMsU0FBUyxVQUFVO0FBQ3RCLHVCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsY0FDRjtBQUNBLGtCQUFJLEtBQUs7QUFDUCxvQkFBSTtBQUNGLHdCQUFNLE1BQU0sTUFBTSxJQUFJLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3BELHNCQUFJLFVBQVU7QUFDWiwyQkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGtCQUNGO0FBQ0EsMEJBQVEsSUFBSSxLQUFLLEdBQUc7QUFDcEIseUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRixRQUFRO0FBQ04seUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRjtBQUFBLGNBQ0Y7QUFDQSx1QkFBUyxJQUFJLEtBQUssS0FBSztBQUN2QixxQkFBTyxLQUFLLEdBQUc7QUFBQSxZQUNqQixHQUFHO0FBQ0gsa0JBQU0sVUFBVSxLQUFLLFFBQVEsTUFBTTtBQUNqQyxrQkFBSSxhQUFhLElBQUksR0FBRyxNQUFNLFNBQVM7QUFDckMsNkJBQWEsT0FBTyxHQUFHO0FBQUEsY0FDekI7QUFBQSxZQUNGLENBQUM7QUFDRCx5QkFBYSxJQUFJLEtBQUssT0FBTztBQUM3QixtQkFBTztBQUFBLFVBQ1QsQ0FBQztBQUFBLFFBQ0g7QUFDQSxlQUFPLEVBQUMsUUFBUSxPQUFNO0FBQUEsTUFDeEI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsUUFBUSxVQUFVLE9BQU8sQ0FBQyxHQUFHO0FBQzNCLFlBQUksWUFBWSxNQUFPO0FBQ3ZCLGNBQU0sV0FBVyxjQUFjO0FBQy9CLFlBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxlQUFlLENBQUMsUUFBUztBQUM3RCxjQUFNLFNBQVMsS0FBSyxZQUFZO0FBQ2hDLGNBQU0sSUFBSSxJQUFJO0FBQ2QsY0FBTSxPQUFPLFVBQVUsSUFBSSxRQUFRO0FBQ25DLFlBQUksU0FBUyxLQUFLLFNBQVMsVUFBYSxJQUFJLE9BQU8sT0FBUTtBQUMzRCxrQkFBVSxJQUFJLFVBQVUsQ0FBQztBQUV6QixhQUFLLGNBQWMsUUFBUSxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQzVDLGNBQUksWUFBWSxTQUFTLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxRQUFTO0FBQ3RELGdCQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsZ0JBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsaUJBQU8sU0FBUztBQUNoQixnQkFBTSxXQUFXLEtBQUssUUFBUTtBQUM5QixnQkFBTSxTQUFTLEtBQUssVUFBVTtBQUM5QixjQUFJLE9BQU8sY0FBYztBQUN2QixtQkFBTyxhQUFhLFFBQ2xCLFNBQVMsSUFDTCxLQUFLLElBQUksTUFBTSxZQUFZLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSyxNQUFNLElBQzFEO0FBQUEsVUFDUjtBQUNBLGVBQUssS0FBSyxRQUFRLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsaUJBQU8sUUFBUSxJQUFJO0FBQ25CLGVBQUssUUFBUSxPQUFPO0FBQ3BCLGlCQUFPLE1BQU07QUFBQSxRQUNmLENBQUM7QUFBQSxNQUNIO0FBQUEsTUFDQSxTQUFTLE1BQU07QUFDYiw0QkFBb0I7QUFDcEIsZ0JBQVEsUUFBUSxJQUFJO0FBQ3BCLGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUFBLE1BQzFEO0FBQUEsTUFDQSxhQUFhO0FBQ1gsNEJBQW9CO0FBQ3BCLGdCQUFRLENBQUM7QUFDVCxrQkFBVTtBQUNWLFlBQUksZUFBZ0IsZ0JBQWUsZ0JBQWdCLEtBQUs7QUFDeEQsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUFBLE1BQ2YsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLGFBQWEsUUFBUTtBQUNuQixvQkFBWSxRQUFRLE1BQU07QUFDMUIsa0JBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxVQUFVO0FBQ1IsbUJBQVc7QUFDWCxnQkFBUTtBQUNSLGNBQU0sTUFBTTtBQUNaLGNBQU0sVUFBVTtBQUNoQixjQUFNO0FBQ04scUJBQWE7QUFDYixrQkFBVTtBQUNWLGtCQUFVO0FBQ1YsYUFBSyxTQUFTLFFBQVEsRUFBRSxNQUFNLE1BQU07QUFBQSxRQUFDLENBQUM7QUFBQSxNQUN4QztBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUNqYk8sTUFBTSxhQUFOLE1BQWlCO0FBQUEsSUFDZDtBQUFBLElBQ0EsU0FBUztBQUFBLElBQ1QsYUFBYTtBQUFBLElBRXJCLGNBQWM7QUFDWixXQUFLLFVBQVUsWUFBWTtBQUFBLFFBQ3pCLFdBQVc7QUFBQSxRQUNYLFdBQVc7QUFBQSxRQUNYLGdCQUFnQjtBQUFBLFFBQ2hCLG9CQUFvQjtBQUFBLE1BQ3RCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFQSxNQUFhLG9CQUFtQztBQUM5QyxXQUFLLFFBQVEsT0FBTztBQUNwQixVQUFJLENBQUMsS0FBSyxRQUFRO0FBQ2hCLGFBQUssU0FBUztBQUNkLFlBQUk7QUFDRixnQkFBTSxLQUFLLFFBQVEsS0FBSyxFQUFFLEtBQUssa0NBQWtDLENBQUM7QUFBQSxRQUNwRSxRQUFRO0FBQUEsUUFFUjtBQUFBLE1BQ0Y7QUFDQSxVQUFJLENBQUMsS0FBSyxZQUFZO0FBQ3BCLGFBQUssYUFBYTtBQUNsQixhQUFLLFFBQVEsUUFBUSxPQUFPLEVBQUUsTUFBTSxNQUFNLFFBQVEsTUFBTSxRQUFRLElBQUksQ0FBQztBQUFBLE1BQ3ZFO0FBQUEsSUFDRjtBQUFBLElBRU8sYUFBc0I7QUFDM0IsYUFBTyxLQUFLLFFBQVEsV0FBVztBQUFBLElBQ2pDO0FBQUEsSUFFTyxVQUFtQjtBQUN4QixhQUFPLEtBQUssUUFBUSxRQUFRO0FBQUEsSUFDOUI7QUFBQSxJQUVPLFFBQVEsTUFBcUI7QUFDbEMsVUFBSSxLQUFLLFFBQVEsUUFBUSxFQUFHO0FBQzVCLFlBQU0sTUFBTSxLQUFLLFFBQVE7QUFDekIsWUFBTSxPQUFPLEtBQUssUUFBUTtBQUMxQixVQUFJLENBQUMsT0FBTyxDQUFDLEtBQU07QUFDbkIsVUFBSSxJQUFJLFVBQVUsYUFBYTtBQUM3QixZQUFJLE9BQU8sRUFBRSxNQUFNLE1BQU07QUFBQSxRQUFDLENBQUM7QUFBQSxNQUM3QjtBQUVBLFlBQU0sTUFBTSxJQUFJO0FBQ2hCLGNBQVEsTUFBTTtBQUFBLFFBQ1osS0FBSztBQUNILGVBQUssa0JBQWtCLEtBQUssTUFBTSxHQUFHO0FBQ3JDO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxlQUFlLEtBQUssTUFBTSxHQUFHO0FBQ2xDO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxlQUFlLEtBQUssTUFBTSxHQUFHO0FBQ2xDO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxpQkFBaUIsS0FBSyxNQUFNLEdBQUc7QUFDcEM7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLG9CQUFvQixLQUFLLE1BQU0sR0FBRztBQUN2QztBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssaUJBQWlCLEtBQUssTUFBTSxHQUFHO0FBQ3BDO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxnQkFBZ0IsS0FBSyxNQUFNLEdBQUc7QUFDbkM7QUFBQSxNQUNKO0FBQUEsSUFDRjtBQUFBLElBRVEsa0JBQWtCLEtBQW1CLE1BQWdCLEdBQWlCO0FBQzVFLFlBQU0sTUFBTSxJQUFJLGlCQUFpQjtBQUNqQyxZQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLFVBQUksT0FBTztBQUNYLFVBQUksVUFBVSxlQUFlLEtBQUssQ0FBQztBQUNuQyxVQUFJLFVBQVUsNkJBQTZCLEtBQUssSUFBSSxJQUFJO0FBQ3hELFdBQUssS0FBSyxlQUFlLE1BQU0sQ0FBQztBQUNoQyxXQUFLLEtBQUssNkJBQTZCLE1BQU8sSUFBSSxLQUFLO0FBQ3ZELFVBQUksUUFBUSxJQUFJO0FBQ2hCLFdBQUssUUFBUSxJQUFJO0FBQ2pCLFVBQUksTUFBTSxDQUFDO0FBQ1gsVUFBSSxLQUFLLElBQUksSUFBSTtBQUFBLElBQ25CO0FBQUEsSUFFUSxlQUFlLEtBQW1CLE1BQWdCLEdBQWlCO0FBQ3pFLFlBQU0sYUFBYSxLQUFLLE1BQU0sSUFBSSxhQUFhLElBQUk7QUFDbkQsWUFBTSxTQUFTLElBQUksYUFBYSxHQUFHLFlBQVksSUFBSSxVQUFVO0FBQzdELFlBQU0sT0FBTyxPQUFPLGVBQWUsQ0FBQztBQUNwQyxlQUFTLElBQUksR0FBRyxJQUFJLFlBQVksS0FBSztBQUNuQyxhQUFLLENBQUMsS0FBSyxLQUFLLE9BQU8sSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJO0FBQUEsTUFDL0M7QUFDQSxZQUFNLE1BQU0sSUFBSSxtQkFBbUI7QUFDbkMsVUFBSSxTQUFTO0FBQ2IsWUFBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGFBQU8sT0FBTztBQUNkLGFBQU8sVUFBVSxlQUFlLE1BQU0sQ0FBQztBQUN2QyxhQUFPLEVBQUUsZUFBZSxLQUFLLENBQUM7QUFDOUIsWUFBTSxPQUFPLElBQUksV0FBVztBQUM1QixXQUFLLEtBQUssZUFBZSxNQUFNLENBQUM7QUFDaEMsV0FBSyxLQUFLLDZCQUE2QixNQUFPLElBQUksSUFBSTtBQUN0RCxVQUFJLFFBQVEsTUFBTTtBQUNsQixhQUFPLFFBQVEsSUFBSTtBQUNuQixXQUFLLFFBQVEsSUFBSTtBQUNqQixVQUFJLE1BQU0sQ0FBQztBQUFBLElBQ2I7QUFBQSxJQUVRLGVBQWUsS0FBbUIsTUFBZ0IsR0FBaUI7QUFDekUsWUFBTSxRQUFRLENBQUMsUUFBUSxRQUFRLElBQUk7QUFDbkMsWUFBTSxRQUFRLENBQUMsR0FBRyxRQUFRO0FBQ3hCLGNBQU0sTUFBTSxJQUFJLGlCQUFpQjtBQUNqQyxjQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLFlBQUksT0FBTztBQUNYLFlBQUksVUFBVSxlQUFlLEdBQUcsQ0FBQztBQUNqQyxhQUFLLEtBQUssZUFBZSxRQUFRLE1BQU0sSUFBSSxDQUFDO0FBQzVDLGFBQUssS0FBSyw2QkFBNkIsTUFBTyxJQUFJLFFBQVEsTUFBTSxFQUFFO0FBQ2xFLFlBQUksUUFBUSxJQUFJO0FBQ2hCLGFBQUssUUFBUSxJQUFJO0FBQ2pCLFlBQUksTUFBTSxDQUFDO0FBQ1gsWUFBSSxLQUFLLElBQUksR0FBRztBQUFBLE1BQ2xCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxpQkFBaUIsS0FBbUIsTUFBZ0IsR0FBaUI7QUFDM0UsT0FBQyxHQUFHLElBQUksRUFBRSxRQUFRLENBQUMsV0FBVztBQUM1QixjQUFNLE1BQU0sSUFBSSxpQkFBaUI7QUFDakMsY0FBTSxPQUFPLElBQUksV0FBVztBQUM1QixZQUFJLE9BQU87QUFDWCxZQUFJLFVBQVUsZUFBZSxLQUFLLElBQUksTUFBTTtBQUM1QyxZQUFJLFVBQVUsNkJBQTZCLE9BQU8sSUFBSSxTQUFTLElBQUk7QUFDbkUsY0FBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGVBQU8sT0FBTztBQUNkLGVBQU8sVUFBVSxlQUFlLEtBQUssSUFBSSxNQUFNO0FBQy9DLGFBQUssS0FBSyxlQUFlLE1BQU0sSUFBSSxNQUFNO0FBQ3pDLGFBQUssS0FBSyw2QkFBNkIsTUFBTyxJQUFJLFNBQVMsSUFBSTtBQUMvRCxZQUFJLFFBQVEsTUFBTTtBQUNsQixlQUFPLFFBQVEsSUFBSTtBQUNuQixhQUFLLFFBQVEsSUFBSTtBQUNqQixZQUFJLE1BQU0sSUFBSSxNQUFNO0FBQ3BCLFlBQUksS0FBSyxJQUFJLFNBQVMsSUFBSTtBQUFBLE1BQzVCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxvQkFBb0IsS0FBbUIsTUFBZ0IsR0FBaUI7QUFDOUUsWUFBTSxRQUFRLENBQUMsUUFBUSxLQUFLLFFBQVEsTUFBTTtBQUMxQyxZQUFNLFFBQVEsQ0FBQyxNQUFNLE1BQU07QUFDekIsY0FBTSxNQUFNLElBQUksaUJBQWlCO0FBQ2pDLGNBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsWUFBSSxPQUFPO0FBQ1gsWUFBSSxVQUFVLGVBQWUsTUFBTSxJQUFJLElBQUksS0FBSztBQUNoRCxhQUFLLEtBQUssZUFBZSxNQUFPLElBQUksSUFBSSxLQUFLO0FBQzdDLGFBQUssS0FBSyx3QkFBd0IsTUFBTSxJQUFJLElBQUksUUFBUSxJQUFJO0FBQzVELGFBQUssS0FBSyw2QkFBNkIsTUFBTyxJQUFJLElBQUksUUFBUSxJQUFJO0FBQ2xFLFlBQUksUUFBUSxJQUFJO0FBQ2hCLGFBQUssUUFBUSxJQUFJO0FBQ2pCLFlBQUksTUFBTSxJQUFJLElBQUksS0FBSztBQUN2QixZQUFJLEtBQUssSUFBSSxJQUFJLFFBQVEsR0FBRztBQUFBLE1BQzlCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxpQkFBaUIsS0FBbUIsTUFBZ0IsR0FBaUI7QUFDM0UsT0FBQyxLQUFLLE1BQU0sRUFBRSxRQUFRLENBQUMsTUFBTSxNQUFNO0FBQ2pDLGNBQU0sTUFBTSxJQUFJLGlCQUFpQjtBQUNqQyxjQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLFlBQUksT0FBTztBQUNYLFlBQUksVUFBVSxlQUFlLE1BQU0sSUFBSSxJQUFJLElBQUk7QUFDL0MsYUFBSyxLQUFLLGVBQWUsTUFBTSxJQUFJLElBQUksSUFBSTtBQUMzQyxhQUFLLEtBQUssNkJBQTZCLE1BQU8sSUFBSSxJQUFJLE9BQU8sSUFBSTtBQUNqRSxZQUFJLFFBQVEsSUFBSTtBQUNoQixhQUFLLFFBQVEsSUFBSTtBQUNqQixZQUFJLE1BQU0sSUFBSSxJQUFJLElBQUk7QUFDdEIsWUFBSSxLQUFLLElBQUksSUFBSSxPQUFPLElBQUk7QUFBQSxNQUM5QixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEsZ0JBQWdCLEtBQW1CLE1BQWdCLEdBQWlCO0FBQzFFLFlBQU0sTUFBTSxJQUFJLGlCQUFpQjtBQUNqQyxZQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLFVBQUksT0FBTztBQUNYLFVBQUksVUFBVSxlQUFlLEtBQUssQ0FBQztBQUNuQyxVQUFJLFVBQVUsNkJBQTZCLEtBQUssSUFBSSxJQUFJO0FBQ3hELFVBQUksVUFBVSw2QkFBNkIsS0FBSyxJQUFJLElBQUk7QUFDeEQsV0FBSyxLQUFLLGVBQWUsTUFBTSxDQUFDO0FBQ2hDLFdBQUssS0FBSyw2QkFBNkIsTUFBTyxJQUFJLElBQUk7QUFDdEQsVUFBSSxRQUFRLElBQUk7QUFDaEIsV0FBSyxRQUFRLElBQUk7QUFDakIsVUFBSSxNQUFNLENBQUM7QUFDWCxVQUFJLEtBQUssSUFBSSxJQUFJO0FBQUEsSUFDbkI7QUFBQSxFQUNGOzs7QUMxTUEsc0JBQW1COzs7QUNFWixNQUFNLGFBQWE7QUFDbkIsTUFBTSxrQkFBa0I7QUFFeEIsTUFBTSxjQUErQjtBQUFBO0FBQUEsSUFFMUM7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLElBQ1I7QUFBQTtBQUFBLElBR0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLFVBQVU7QUFBQSxNQUNWLGFBQWE7QUFBQSxNQUNiLGtCQUFrQjtBQUFBLE1BQ2xCLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixVQUFVO0FBQUEsTUFDVixrQkFBa0I7QUFBQSxNQUNsQixNQUFNO0FBQUEsSUFDUjtBQUFBO0FBQUEsSUFHQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osVUFBVTtBQUFBLE1BQ1Ysb0JBQW9CO0FBQUEsTUFDcEIsTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixVQUFVO0FBQUEsTUFDVixvQkFBb0I7QUFBQSxNQUNwQixNQUFNO0FBQUEsSUFDUjtBQUFBO0FBQUEsSUFHQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osVUFBVTtBQUFBLE1BQ1YsYUFBYTtBQUFBLE1BQ2IsTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixrQkFBa0I7QUFBQSxNQUNsQixNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLE1BQU07QUFBQSxJQUNSO0FBQUE7QUFBQSxJQUdBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxJQUNSO0FBQUEsRUFDRjtBQUVPLE1BQU0sY0FBMkI7QUFBQTtBQUFBLElBRXRDLEVBQUUsSUFBSSxXQUFXLE1BQU0sZUFBZSxJQUFJLGFBQWE7QUFBQSxJQUN2RCxFQUFFLElBQUksV0FBVyxNQUFNLGVBQWUsSUFBSSxhQUFhO0FBQUEsSUFDdkQsRUFBRSxJQUFJLFdBQVcsTUFBTSxnQkFBZ0IsSUFBSSxhQUFhO0FBQUEsSUFDeEQsRUFBRSxJQUFJLFdBQVcsTUFBTSxnQkFBZ0IsSUFBSSxhQUFhO0FBQUE7QUFBQSxJQUd4RCxFQUFFLElBQUksV0FBVyxNQUFNLGNBQWMsSUFBSSxhQUFhO0FBQUEsSUFDdEQsRUFBRSxJQUFJLFdBQVcsTUFBTSxjQUFjLElBQUksYUFBYTtBQUFBLElBQ3RELEVBQUUsSUFBSSxXQUFXLE1BQU0sY0FBYyxJQUFJLGFBQWE7QUFBQSxJQUN0RCxFQUFFLElBQUksV0FBVyxNQUFNLGNBQWMsSUFBSSxhQUFhO0FBQUE7QUFBQSxJQUd0RCxFQUFFLElBQUksV0FBVyxNQUFNLGNBQWMsSUFBSSxjQUFjLGVBQWUsS0FBSztBQUFBO0FBQUEsSUFHM0UsRUFBRSxJQUFJLFdBQVcsTUFBTSxjQUFjLElBQUksZ0JBQWdCLGlCQUFpQixLQUFLO0FBQUEsSUFDL0UsRUFBRSxJQUFJLFdBQVcsTUFBTSxjQUFjLElBQUksY0FBYyxpQkFBaUIsS0FBSztBQUFBLElBQzdFLEVBQUUsSUFBSSxXQUFXLE1BQU0sY0FBYyxJQUFJLGNBQWMsaUJBQWlCLEtBQUs7QUFBQSxJQUM3RSxFQUFFLElBQUksV0FBVyxNQUFNLGNBQWMsSUFBSSxjQUFjLGlCQUFpQixLQUFLO0FBQUE7QUFBQSxJQUc3RSxFQUFFLElBQUksV0FBVyxNQUFNLGdCQUFnQixJQUFJLGlCQUFpQjtBQUFBLElBQzVELEVBQUUsSUFBSSxXQUFXLE1BQU0sY0FBYyxJQUFJLGlCQUFpQjtBQUFBLElBQzFELEVBQUUsSUFBSSxXQUFXLE1BQU0sY0FBYyxJQUFJLGlCQUFpQjtBQUFBLElBQzFELEVBQUUsSUFBSSxXQUFXLE1BQU0sY0FBYyxJQUFJLGlCQUFpQjtBQUFBLEVBQzVEO0FBRU8sTUFBTSxrQkFBbUM7QUFBQSxJQUM5QztBQUFBLE1BQ0UsT0FBTztBQUFBLE1BQ1AsT0FBTztBQUFBLE1BQ1AsVUFDRTtBQUFBLE1BQ0YsZUFBZTtBQUFBLE1BQ2YsU0FBUztBQUFBLFFBQ1AsRUFBRSxJQUFJLFFBQVEsUUFBUSxXQUFXLFFBQVEsT0FBTyxPQUFPLG9CQUFvQjtBQUFBLE1BQzdFO0FBQUEsTUFDQSxZQUFZLENBQUMsV0FBVyxTQUFTO0FBQUEsTUFDakMsbUJBQW1CLENBQUM7QUFBQSxNQUNwQixVQUFVO0FBQUEsUUFDUixFQUFFLElBQUksTUFBTSxNQUFNLGlCQUFpQixNQUFNLEdBQUcsV0FBVyxlQUFlLFNBQVMsRUFBRTtBQUFBLFFBQ2pGLEVBQUUsSUFBSSxNQUFNLE1BQU0sb0JBQW9CLE1BQU0sR0FBRyxXQUFXLGdCQUFnQixTQUFTLEVBQUU7QUFBQSxNQUN2RjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxVQUNFO0FBQUEsTUFDRixlQUFlO0FBQUEsTUFDZixTQUFTO0FBQUEsUUFDUCxFQUFFLElBQUksUUFBUSxRQUFRLFdBQVcsUUFBUSxTQUFTLE9BQU8scUJBQXFCO0FBQUEsUUFDOUUsRUFBRSxJQUFJLFFBQVEsUUFBUSxXQUFXLFFBQVEsT0FBTyxPQUFPLG9CQUFvQjtBQUFBLE1BQzdFO0FBQUEsTUFDQSxZQUFZLENBQUMsV0FBVyxTQUFTO0FBQUEsTUFDakMsbUJBQW1CLENBQUM7QUFBQSxNQUNwQixVQUFVO0FBQUEsUUFDUixFQUFFLElBQUksTUFBTSxNQUFNLGdCQUFnQixNQUFNLEdBQUcsV0FBVyxlQUFlLFNBQVMsRUFBRTtBQUFBLFFBQ2hGLEVBQUUsSUFBSSxNQUFNLE1BQU0saUJBQWlCLE1BQU0sR0FBRyxXQUFXLGdCQUFnQixTQUFTLEVBQUU7QUFBQSxNQUNwRjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxVQUNFO0FBQUEsTUFDRixlQUFlO0FBQUEsTUFDZixTQUFTO0FBQUEsUUFDUCxFQUFFLElBQUksUUFBUSxRQUFRLFdBQVcsUUFBUSxPQUFPLE9BQU8sa0JBQWtCO0FBQUEsUUFDekUsRUFBRSxJQUFJLFFBQVEsUUFBUSxXQUFXLFFBQVEsUUFBUSxPQUFPLG9CQUFvQjtBQUFBLE1BQzlFO0FBQUEsTUFDQSxZQUFZLENBQUMsV0FBVyxTQUFTO0FBQUEsTUFDakMsbUJBQW1CLENBQUMsWUFBWTtBQUFBLE1BQ2hDLFVBQVU7QUFBQSxRQUNSLEVBQUUsSUFBSSxNQUFNLE1BQU0saUJBQWlCLE1BQU0sR0FBRyxXQUFXLGdCQUFnQixTQUFTLEVBQUU7QUFBQSxRQUNsRixFQUFFLElBQUksTUFBTSxNQUFNLGtCQUFrQixNQUFNLEdBQUcsV0FBVyxlQUFlLFNBQVMsRUFBRTtBQUFBLE1BQ3BGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLFVBQ0U7QUFBQSxNQUNGLGVBQWU7QUFBQSxNQUNmLFNBQVM7QUFBQSxRQUNQLEVBQUUsSUFBSSxRQUFRLFFBQVEsV0FBVyxRQUFRLE9BQU8sT0FBTyxrQkFBa0I7QUFBQSxRQUN6RSxFQUFFLElBQUksUUFBUSxRQUFRLFdBQVcsUUFBUSxPQUFPLE9BQU8scUJBQXFCO0FBQUEsTUFDOUU7QUFBQSxNQUNBLFlBQVksQ0FBQyxXQUFXLFdBQVcsU0FBUztBQUFBLE1BQzVDLG1CQUFtQixDQUFDO0FBQUEsTUFDcEIsVUFBVSxDQUFDO0FBQUEsSUFDYjtBQUFBLElBQ0E7QUFBQSxNQUNFLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLFVBQ0U7QUFBQSxNQUNGLGVBQWU7QUFBQSxNQUNmLFNBQVM7QUFBQSxRQUNQLEVBQUUsSUFBSSxRQUFRLFFBQVEsV0FBVyxRQUFRLE9BQU8sT0FBTyx5QkFBeUI7QUFBQSxRQUNoRixFQUFFLElBQUksUUFBUSxRQUFRLFdBQVcsUUFBUSxTQUFTLE9BQU8seUJBQXlCO0FBQUEsTUFDcEY7QUFBQSxNQUNBLFlBQVksQ0FBQyxXQUFXLFdBQVcsU0FBUztBQUFBLE1BQzVDLG1CQUFtQixDQUFDO0FBQUEsTUFDcEIsVUFBVSxDQUFDO0FBQUEsSUFDYjtBQUFBLEVBQ0Y7QUFFTyxXQUFTLGNBQWMsSUFBMkI7QUFDdkQsVUFBTSxRQUFRLFlBQVksS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLEVBQUU7QUFDakQsUUFBSSxDQUFDLE9BQU87QUFDVixZQUFNLElBQUksTUFBTSx1QkFBdUIsRUFBRSxFQUFFO0FBQUEsSUFDN0M7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMsaUJBQWlCLFdBQWlFO0FBQ2hHLFVBQU0sVUFBd0QsQ0FBQztBQUMvRCxlQUFXLFFBQVEsYUFBYTtBQUM5QixVQUFJLEtBQUssU0FBUyxXQUFXO0FBQzNCLGdCQUFRLEtBQUssRUFBRSxNQUFNLFVBQVUsS0FBSyxHQUFHLENBQUM7QUFBQSxNQUMxQyxXQUFXLEtBQUssaUJBQWlCLEtBQUssT0FBTyxXQUFXO0FBQ3RELGdCQUFRLEtBQUssRUFBRSxNQUFNLFVBQVUsS0FBSyxLQUFLLENBQUM7QUFBQSxNQUM1QztBQUFBLElBQ0Y7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMsZ0JBQWdCLFFBQWdCLE1BQWdDO0FBQzlFLGVBQVcsUUFBUSxhQUFhO0FBQzlCLFVBQUksS0FBSyxTQUFTLFVBQVUsS0FBSyxPQUFPLEtBQU0sUUFBTztBQUNyRCxVQUFJLEtBQUssaUJBQWlCLEtBQUssU0FBUyxRQUFRLEtBQUssT0FBTyxPQUFRLFFBQU87QUFBQSxJQUM3RTtBQUNBLFdBQU87QUFBQSxFQUNUOzs7QUR0UE8sTUFBTSxXQUFOLGNBQXVCLGNBQUFDLFFBQU8sTUFBTTtBQUFBLElBQ2pDO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQSxpQkFBNkMsb0JBQUksSUFBSTtBQUFBLElBQ3JELGlCQUF1RCxvQkFBSSxJQUFJO0FBQUEsSUFDL0QsZ0JBQW9DLENBQUM7QUFBQSxJQUNyQyxXQUFXO0FBQUE7QUFBQSxJQUdYLFFBQXFFLENBQUM7QUFBQSxJQUV0RSxjQUFjLE1BQVk7QUFDaEMsV0FBSyxzQkFBc0I7QUFBQSxJQUM3QjtBQUFBLElBRVEsWUFBWSxDQUFDLE1BQTZCO0FBQ2hELFdBQUsscUJBQXFCLENBQUM7QUFBQSxJQUM3QjtBQUFBLElBRVEsV0FBVyxNQUFZO0FBQzdCLFdBQUssVUFBVTtBQUFBLElBQ2pCO0FBQUEsSUFFQSxjQUFjO0FBQ1osWUFBTSxFQUFFLEtBQUssV0FBVyxDQUFDO0FBQUEsSUFDM0I7QUFBQSxJQUVPLGVBQWUsS0FBNEI7QUFDaEQsV0FBSyxNQUFNO0FBQUEsSUFDYjtBQUFBLElBRU8sVUFBZ0I7QUFDckIsV0FBSyxLQUFLLE1BQU0sYUFBYSx3Q0FBd0M7QUFDckUsV0FBSyxLQUFLLE1BQU0sZ0JBQWdCLHNDQUFzQztBQUN0RSxXQUFLLEtBQUssTUFBTSxhQUFhLG1DQUFtQztBQUNoRSxXQUFLLEtBQUssTUFBTSxZQUFZLGtDQUFrQztBQUM5RCxXQUFLLEtBQUssTUFBTSxnQkFBZ0Isc0NBQXNDO0FBQUEsSUFDeEU7QUFBQSxJQUVPLFNBQWU7QUFDcEIsV0FBSyxXQUFXO0FBQ2hCLFdBQUssZUFBZSxNQUFNO0FBQzFCLFdBQUssZUFBZSxNQUFNO0FBQzFCLFdBQUssZ0JBQWdCLENBQUM7QUFHdEIsV0FBSyxRQUFRLENBQUM7QUFDZCxlQUFTLElBQUksR0FBRyxJQUFJLElBQUksS0FBSztBQUMzQixjQUFNLFFBQVEsSUFBSSxPQUFPLFNBQVM7QUFDbEMsY0FBTSxLQUFLLE9BQU87QUFDbEIsY0FBTSxLQUFPLE9BQU8sS0FBTSxTQUFVO0FBQ3BDLGFBQUssTUFBTSxLQUFLO0FBQUEsVUFDZCxJQUFJLE9BQU8sS0FBSztBQUFBLFVBQ2hCLElBQUksT0FBTyxLQUFLO0FBQUEsVUFDaEIsR0FBRyxNQUFPLElBQUksSUFBSztBQUFBLFVBQ25CLE9BQU8sSUFBSTtBQUFBLFFBQ2IsQ0FBQztBQUFBLE1BQ0g7QUFHQSxXQUFLLFVBQVUsS0FBSyxJQUFJLE1BQU0sR0FBRyxHQUFHLFdBQVcsRUFBRSxVQUFVLEtBQUssR0FBRyxFQUFFLFNBQVMsQ0FBQztBQUcvRSxXQUFLLFVBQVUsS0FBSyxJQUFJLFNBQVMsRUFBRSxTQUFTLENBQUM7QUFHN0MsV0FBSyxTQUFTLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxDQUFDO0FBRzVDLFdBQUssV0FBVyxLQUFLLElBQUksU0FBUyxFQUFFLFNBQVMsQ0FBQztBQUc5QyxpQkFBVyxPQUFPLGFBQWE7QUFDN0IsY0FBTSxTQUFTLEtBQUssb0JBQW9CLEdBQUc7QUFDM0MsYUFBSyxlQUFlLElBQUksSUFBSSxJQUFJLE1BQU07QUFBQSxNQUN4QztBQUdBLGlCQUFXLFFBQVEsYUFBYTtBQUM5QixjQUFNLE9BQU8sS0FBSyxJQUNmLEtBQUssR0FBRyxHQUFHLElBQUksRUFBRSxFQUNqQixlQUFlLEVBQUUsZUFBZSxLQUFLLENBQUMsRUFDdEMsU0FBUyxFQUFFO0FBQ2QsYUFBSyxHQUFHLGVBQWUsTUFBTTtBQUMzQixjQUFJLENBQUMsS0FBSyxPQUFPLEtBQUssSUFBSSxXQUFXLGFBQWEsS0FBSyxJQUFJLFVBQVUsT0FBUTtBQUM3RSxnQkFBTSxTQUFTLEtBQUssSUFBSSxnQkFBZ0IsS0FBSyxFQUFFO0FBQy9DLGNBQUksVUFBVSxDQUFDLE9BQU8sWUFBWTtBQUNoQyxpQkFBSyxJQUFJLFlBQVksS0FBSyxFQUFFO0FBQUEsVUFDOUI7QUFBQSxRQUNGLENBQUM7QUFDRCxhQUFLLGVBQWUsSUFBSSxLQUFLLElBQUksSUFBSTtBQUFBLE1BQ3ZDO0FBR0EsV0FBSyxZQUFZLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxFQUFFO0FBR2hELFdBQUssbUJBQW1CLEtBQUssa0JBQWtCLEVBQUUsU0FBUyxFQUFFO0FBRzVELFdBQUssSUFBSSxHQUFHLFVBQVUsS0FBSyxXQUFXO0FBQ3RDLFdBQUssSUFBSSxHQUFHLFdBQVcsS0FBSyxTQUFTO0FBQ3JDLFdBQUssTUFBTSxHQUFHLFVBQVUsS0FBSyxRQUFRO0FBRXJDLFdBQUssT0FBTyxLQUFLLFlBQVksTUFBTTtBQUNqQyxhQUFLLElBQUksSUFBSSxVQUFVLEtBQUssV0FBVztBQUN2QyxhQUFLLElBQUksSUFBSSxXQUFXLEtBQUssU0FBUztBQUN0QyxhQUFLLE1BQU0sSUFBSSxVQUFVLEtBQUssUUFBUTtBQUFBLE1BQ3hDLENBQUM7QUFFRCxXQUFLLFVBQVU7QUFDZixXQUFLLHNCQUFzQjtBQUFBLElBQzdCO0FBQUEsSUFFUSxvQkFBb0IsTUFBcUM7QUFDL0QsY0FBUSxNQUFNO0FBQUEsUUFDWixLQUFLO0FBQ0gsaUJBQU87QUFBQSxRQUNULEtBQUs7QUFDSCxpQkFBTztBQUFBLFFBQ1QsS0FBSztBQUNILGlCQUFPO0FBQUEsUUFDVDtBQUNFLGlCQUFPO0FBQUEsTUFDWDtBQUFBLElBQ0Y7QUFBQSxJQUVRLG9CQUFvQixLQUFtQztBQUM3RCxZQUFNLFlBQVksS0FBSyxJQUFJLFVBQVUsR0FBRyxDQUFDLEVBQUUsU0FBUyxFQUFFO0FBRXRELFlBQU0sT0FBTyxLQUFLLElBQUksT0FBTyxHQUFHLEdBQUcsSUFBSSxVQUFVLElBQUk7QUFDckQsV0FBSyxlQUFlLEdBQUcsVUFBVSxJQUFJO0FBRXJDLFlBQU0sU0FBUyxLQUFLLElBQ2pCLE1BQU0sR0FBRyxJQUFJLEtBQUssb0JBQW9CLElBQUksSUFBSSxDQUFDLEVBQy9DLFVBQVUsS0FBSyxHQUFHLEVBQ2xCLFNBQVMsSUFBSTtBQUVoQixZQUFNLGFBQWEsS0FBSyxJQUFJLE9BQU8sSUFBSSxLQUFLLEdBQUcsVUFBVSxDQUFDO0FBQzFELGlCQUFXLGVBQWUsS0FBSyxRQUFVLEdBQUc7QUFFNUMsWUFBTSxlQUFlLEtBQUssSUFDdkIsS0FBSyxLQUFLLEtBQUssVUFBSztBQUFBLFFBQ25CLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLE9BQU87QUFBQSxRQUNQLFFBQVE7QUFBQSxRQUNSLGlCQUFpQjtBQUFBLE1BQ25CLENBQUMsRUFDQSxVQUFVLEtBQUssR0FBRyxFQUNsQixXQUFXLFFBQVEsSUFBSSxVQUFVLENBQUM7QUFFckMsWUFBTSxjQUFjLEtBQUssSUFDdEIsVUFBVSxHQUFHLElBQUksS0FBSyxJQUFJLFFBQVUsSUFBSSxFQUN4QyxlQUFlLEdBQUcsVUFBVSxJQUFJO0FBRW5DLFlBQU0sV0FBVyxLQUFLLElBQ25CLEtBQUssR0FBRyxJQUFJLElBQUksTUFBTTtBQUFBLFFBQ3JCLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLFdBQVc7QUFBQSxRQUNYLE9BQU87QUFBQSxNQUNULENBQUMsRUFDQSxVQUFVLEtBQUssR0FBRztBQUVyQixrQkFBWSxRQUFRLEtBQUssSUFBSSxJQUFJLFNBQVMsUUFBUSxFQUFFO0FBRXBELFlBQU0sYUFBYSxLQUFLLElBQUksT0FBTyxJQUFJLElBQUksSUFBSSxTQUFVLElBQUk7QUFDN0QsaUJBQVcsZUFBZSxLQUFLLFVBQVUsR0FBRztBQUU1QyxZQUFNLFVBQVUsS0FBSyxJQUNsQixLQUFLLElBQUksSUFBSSxLQUFLO0FBQUEsUUFDakIsWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1gsT0FBTztBQUFBLE1BQ1QsQ0FBQyxFQUNBLFVBQVUsS0FBSyxHQUFHO0FBRXJCLGdCQUFVLElBQUk7QUFBQSxRQUNaO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0YsQ0FBQztBQUVELFlBQU0sVUFBVSxLQUFLLElBQ2xCLE9BQU8sR0FBRyxHQUFHLElBQUksVUFBVSxJQUFLLEVBQ2hDLGVBQWUsRUFBRSxlQUFlLEtBQUssQ0FBQztBQUN6QyxjQUFRLEdBQUcsZUFBZSxNQUFNO0FBQzlCLGFBQUssSUFBSSxjQUFjLElBQUksRUFBRTtBQUFBLE1BQy9CLENBQUM7QUFDRCxnQkFBVSxJQUFJLE9BQU87QUFFckIsYUFBTztBQUFBLFFBQ0w7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsb0JBQWtEO0FBQ3hELFlBQU0sSUFBSSxLQUFLLElBQUksVUFBVSxHQUFHLENBQUM7QUFDakMsWUFBTSxPQUFPLEtBQUssSUFBSSxPQUFPLEdBQUcsR0FBRyxJQUFJLFFBQVUsSUFBSTtBQUNyRCxXQUFLLGVBQWUsS0FBSyxVQUFVLElBQUk7QUFDdkMsWUFBTSxRQUFRLEtBQUssSUFBSSxTQUFTO0FBQ2hDLFlBQU0sVUFBVSxHQUFHLFVBQVUsSUFBSTtBQUNqQyxZQUFNLFlBQVksS0FBSyxHQUFHLEtBQUssQ0FBQztBQUNoQyxZQUFNLFlBQVksSUFBSSxHQUFHLElBQUksQ0FBQztBQUM5QixZQUFNLFlBQVksR0FBRyxJQUFJLEdBQUcsRUFBRTtBQUM5QixZQUFNLFFBQVEsS0FBSyxJQUFJLFNBQVMsR0FBRyxJQUFJLEdBQUcsS0FBSyxNQUFNLEdBQUcsS0FBSyxHQUFHLFVBQVUsSUFBSTtBQUM5RSxZQUFNLFNBQVMsS0FBSyxJQUNqQixLQUFLLEdBQUcsS0FBSyxLQUFLO0FBQUEsUUFDakIsWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1gsT0FBTztBQUFBLFFBQ1AsUUFBUTtBQUFBLFFBQ1IsaUJBQWlCO0FBQUEsTUFDbkIsQ0FBQyxFQUNBLFVBQVUsS0FBSyxDQUFDO0FBQ25CLFFBQUUsSUFBSSxDQUFDLE1BQU0sT0FBTyxPQUFPLE1BQU0sQ0FBQztBQUNsQyxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRVEsWUFBWSxJQUFZLElBQXNDO0FBQ3BFLFlBQU0sSUFBSSxLQUFLLE1BQU07QUFDckIsWUFBTSxJQUFJLEtBQUssTUFBTTtBQUNyQixZQUFNLFlBQVksS0FBSyxPQUFPLEtBQUs7QUFDbkMsWUFBTSxlQUFlLEtBQUssS0FBSyxXQUFXLFlBQWEsWUFBWSxNQUFNLE1BQU87QUFDaEYsWUFBTSxVQUFVLFlBQVksS0FBSztBQUNqQyxZQUFNLFNBQVMsWUFBWSxLQUFLO0FBQ2hDLFlBQU0sWUFBWSxZQUFZLEtBQUs7QUFFbkMsWUFBTSxVQUFVLEtBQUssSUFBSSxLQUFLLElBQUksZUFBZSxPQUFPO0FBQ3hELFlBQU0sVUFBVSxLQUFLLElBQUksS0FBSyxJQUFJLFNBQVMsU0FBUztBQUdwRCxZQUFNLFNBQVMsS0FBSyxRQUFRO0FBQzVCLFlBQU0sU0FBUyxLQUFLLFFBQVE7QUFFNUIsYUFBTztBQUFBLFFBQ0wsR0FBRyxVQUFVLFFBQVE7QUFBQSxRQUNyQixHQUFHLFNBQVMsUUFBUTtBQUFBLE1BQ3RCO0FBQUEsSUFDRjtBQUFBLElBRVEsWUFBa0I7QUFDeEIsWUFBTSxJQUFJLEtBQUssTUFBTTtBQUNyQixZQUFNLElBQUksS0FBSyxNQUFNO0FBR3JCLFVBQUksS0FBSyxXQUFXLEtBQUssUUFBUSxRQUFRLEdBQUc7QUFDMUMsY0FBTSxTQUFTLElBQUksS0FBSyxRQUFRO0FBQ2hDLGNBQU0sU0FBUyxJQUFJLEtBQUssUUFBUTtBQUNoQyxjQUFNLGFBQWEsS0FBSyxJQUFJLFFBQVEsTUFBTTtBQUMxQyxhQUFLLFFBQVEsWUFBWSxJQUFJLEdBQUcsSUFBSSxDQUFDLEVBQUUsU0FBUyxVQUFVO0FBQUEsTUFDNUQ7QUFFQSxZQUFNLFlBQVksS0FBSyxPQUFPLEtBQUs7QUFDbkMsWUFBTSxjQUFjLFlBQVksT0FBTztBQUV2QyxpQkFBVyxVQUFVLEtBQUssZUFBZSxPQUFPLEdBQUc7QUFDakQsY0FBTSxNQUFNLEtBQUssWUFBWSxPQUFPLElBQUksSUFBSSxPQUFPLElBQUksRUFBRTtBQUN6RCxlQUFPLFVBQVUsWUFBWSxJQUFJLEdBQUcsSUFBSSxDQUFDO0FBQ3pDLGVBQU8sT0FBTyxTQUFTLFdBQVc7QUFDbEMsZUFBTyxZQUFZLFlBQVksR0FBRyxZQUFZLEtBQUssRUFBRTtBQUNyRCxlQUFPLFNBQVMsWUFBWSxHQUFHLFlBQVksS0FBSyxFQUFFO0FBQUEsTUFDcEQ7QUFFQSxpQkFBVyxRQUFRLGFBQWE7QUFDOUIsY0FBTSxPQUFPLEtBQUssZUFBZSxJQUFJLEtBQUssRUFBRTtBQUM1QyxZQUFJLENBQUMsS0FBTTtBQUNYLGNBQU0sS0FBSyxLQUFLLFlBQVksY0FBYyxLQUFLLElBQUksRUFBRSxJQUFJLGNBQWMsS0FBSyxJQUFJLEVBQUUsRUFBRTtBQUNwRixjQUFNLEtBQUssS0FBSyxZQUFZLGNBQWMsS0FBSyxFQUFFLEVBQUUsSUFBSSxjQUFjLEtBQUssRUFBRSxFQUFFLEVBQUU7QUFDaEYsYUFBSyxhQUFhLEdBQUcsSUFBSSxHQUFHLEtBQUssSUFBSSxHQUFHLElBQUksR0FBRyxLQUFLLENBQUM7QUFBQSxNQUN2RDtBQUVBLFVBQUksS0FBSyxrQkFBa0I7QUFDekIsYUFBSyxpQkFBaUIsWUFBWSxZQUFZLEtBQUssSUFBSSxZQUFZLEtBQUssR0FBRztBQUMzRSxhQUFLLGlCQUFpQixXQUFXLEtBQUssS0FBSyxXQUFXLFNBQVM7QUFBQSxNQUNqRTtBQUFBLElBQ0Y7QUFBQSxJQUVRLHdCQUE4QjtBQUNwQyxVQUFJLENBQUMsS0FBSyxJQUFLO0FBQ2YsV0FBSyxVQUFVO0FBRWYsWUFBTSxhQUFhLEtBQUssSUFBSTtBQUU1QixpQkFBVyxVQUFVLEtBQUssZUFBZSxPQUFPLEdBQUc7QUFDakQsY0FBTSxFQUFFLElBQUksSUFBSTtBQUNoQixjQUFNLEtBQUssS0FBSyxJQUFJLFNBQVMsSUFBSSxFQUFFO0FBQ25DLGNBQU0sYUFBYSxlQUFlLElBQUk7QUFDdEMsY0FBTSxNQUFNLEtBQUssSUFBSSxvQkFBb0IsSUFBSSxFQUFFO0FBQy9DLGNBQU0sZ0JBQWdCLEtBQUssSUFDeEIsbUJBQW1CLElBQUksRUFBRSxFQUN6QixPQUFPLENBQUMsTUFBTSxFQUFFLFdBQVcsU0FBUztBQUd2QyxZQUFJLGVBQWU7QUFDbkIsWUFBSSxHQUFHLFlBQVksT0FBUSxnQkFBZTtBQUMxQyxZQUFJLEdBQUcsWUFBWSxNQUFPLGdCQUFlO0FBQ3pDLFlBQUksR0FBRyxRQUFTLGdCQUFlO0FBQy9CLGVBQU8sV0FBVyxhQUFhLGNBQWMsQ0FBQztBQUc5QyxZQUFJLElBQUksWUFBWTtBQUNsQixpQkFBTyxhQUFhLFNBQVMsR0FBRyxZQUFZLGNBQWMsWUFBWSxTQUFTO0FBQUEsUUFDakY7QUFHQSxZQUFJLFlBQVk7QUFDZCxpQkFBTyxLQUFLLGFBQWEsVUFBVSxJQUFJO0FBQ3ZDLGlCQUFPLEtBQUssZUFBZSxLQUFLLFVBQVUsSUFBSTtBQUFBLFFBQ2hELFdBQVcsY0FBYyxTQUFTLEtBQUssS0FBSyxJQUFJLFVBQVUsUUFBUTtBQUNoRSxpQkFBTyxLQUFLLGFBQWEsVUFBVSxJQUFJO0FBQ3ZDLGlCQUFPLEtBQUssZUFBZSxHQUFHLFVBQVUsSUFBSTtBQUFBLFFBQzlDLFdBQVcsSUFBSSxTQUFTLGFBQWE7QUFDbkMsaUJBQU8sS0FBSyxhQUFhLFNBQVUsSUFBSTtBQUN2QyxpQkFBTyxLQUFLLGVBQWUsS0FBSyxTQUFVLElBQUk7QUFBQSxRQUNoRCxPQUFPO0FBQ0wsaUJBQU8sS0FBSyxhQUFhLFFBQVUsSUFBSTtBQUN2QyxpQkFBTyxLQUFLLGVBQWUsR0FBRyxVQUFVLElBQUk7QUFBQSxRQUM5QztBQUdBLGNBQU0sVUFBVSxNQUFNLEtBQUssSUFBSSxTQUFTO0FBQ3hDLGVBQU8sV0FBVyxXQUFXLE9BQU87QUFDcEMsZUFBTyxRQUFRLFdBQVcsT0FBTztBQUNqQyxZQUFJLFNBQVM7QUFDWCxnQkFBTSxNQUFNLEtBQUssSUFBSSxxQkFBcUIsSUFBSSxFQUFFO0FBQ2hELGlCQUFPLFFBQVEsUUFBUSxJQUFJLFNBQVMsY0FBYyxHQUFHLEdBQUcsS0FBSyxHQUFHLEdBQUcsSUFBSSxHQUFHLEVBQUU7QUFDNUUsaUJBQU8sV0FBVyxhQUFhLE1BQU0sTUFBTSxVQUFXLFNBQVUsSUFBSTtBQUFBLFFBQ3RFO0FBR0EsWUFBSSxHQUFHLFNBQVM7QUFDZCxpQkFBTyxPQUFPLFFBQVEsT0FBUTtBQUFBLFFBQ2hDLE9BQU87QUFDTCxpQkFBTyxPQUFPLFVBQVU7QUFBQSxRQUMxQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxxQkFBcUIsR0FBMEI7QUFDckQsWUFBTSxNQUFNLEtBQUssWUFBWSxFQUFFLElBQUksRUFBRSxFQUFFO0FBQ3ZDLFlBQU0sVUFBVSxLQUFLLElBQ2xCLEtBQUssSUFBSSxHQUFHLElBQUksR0FBRyxFQUFFLE1BQU07QUFBQSxRQUMxQixZQUFZO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixXQUFXO0FBQUEsUUFDWCxPQUFPLEVBQUU7QUFBQSxRQUNULFFBQVE7QUFBQSxRQUNSLGlCQUFpQjtBQUFBLE1BQ25CLENBQUMsRUFDQSxVQUFVLEtBQUssR0FBRyxFQUNsQixTQUFTLEVBQUU7QUFFZCxXQUFLLGNBQWMsS0FBSztBQUFBLFFBQ3RCO0FBQUEsUUFDQSxNQUFNO0FBQUEsUUFDTixTQUFTO0FBQUEsUUFDVCxRQUFRLElBQUk7QUFBQSxNQUNkLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFTyxPQUFPLE9BQWUsT0FBcUI7QUFDaEQsWUFBTSxLQUFLLEtBQUssSUFBSSxRQUFRLEtBQU0sR0FBRztBQUNyQyxXQUFLLFlBQVk7QUFFakIsVUFBSSxLQUFLLEtBQUs7QUFDWixhQUFLLElBQUksS0FBSyxFQUFFO0FBQUEsTUFDbEI7QUFFQSxXQUFLLGtCQUFrQjtBQUN2QixXQUFLLGlCQUFpQjtBQUN0QixXQUFLLFdBQVc7QUFDaEIsV0FBSyxhQUFhO0FBQ2xCLFdBQUssdUJBQXVCLEVBQUU7QUFBQSxJQUNoQztBQUFBLElBRVEsb0JBQTBCO0FBQ2hDLFlBQU0sSUFBSSxLQUFLO0FBQ2YsUUFBRSxNQUFNO0FBQ1IsWUFBTSxJQUFJLEtBQUssTUFBTTtBQUNyQixZQUFNLElBQUksS0FBSyxNQUFNO0FBRXJCLGlCQUFXLEtBQUssS0FBSyxPQUFPO0FBQzFCLGNBQU0sVUFBVSxPQUFPLFFBQVEsTUFBTSxNQUFNLEtBQUssSUFBSSxLQUFLLFdBQVcsTUFBTSxFQUFFLEtBQUs7QUFDakYsVUFBRSxVQUFVLFVBQVUsVUFBVSxJQUFJO0FBQ3BDLFVBQUUsV0FBVyxFQUFFLEtBQUssR0FBRyxFQUFFLEtBQUssR0FBRyxFQUFFLENBQUM7QUFBQSxNQUN0QztBQUdBLFlBQU0sTUFBTSxLQUFLLFlBQVksTUFBTSxLQUFLO0FBQ3hDLFlBQU0sUUFBUSxPQUFPLE9BQU8sS0FBSyxJQUFJLEtBQUssV0FBVyxHQUFHO0FBQ3hELFFBQUUsVUFBVSxVQUFVLE1BQU0sS0FBSztBQUNqQyxRQUFFLFdBQVcsSUFBSSxHQUFHLElBQUksR0FBRyxLQUFLLEtBQUs7QUFDckMsUUFBRSxVQUFVLFVBQVUsSUFBSTtBQUMxQixRQUFFLFdBQVcsSUFBSSxHQUFHLElBQUksR0FBRyxHQUFHO0FBQzlCLFFBQUUsVUFBVSxLQUFLLFVBQVUsSUFBSTtBQUMvQixRQUFFLFlBQVksSUFBSSxJQUFJLEtBQUssT0FBTyxJQUFJLEdBQUcsSUFBSSxJQUFJLEtBQUssT0FBTyxJQUFJLENBQUM7QUFDbEUsUUFBRSxZQUFZLElBQUksR0FBRyxJQUFJLElBQUksS0FBSyxPQUFPLElBQUksR0FBRyxJQUFJLElBQUksS0FBSyxLQUFLO0FBQUEsSUFDcEU7QUFBQSxJQUVRLG1CQUF5QjtBQUMvQixZQUFNLElBQUksS0FBSztBQUNmLFFBQUUsTUFBTTtBQUNSLFVBQUksQ0FBQyxLQUFLLElBQUs7QUFHZixpQkFBVyxVQUFVLEtBQUssSUFBSSxZQUFZO0FBQ3hDLGNBQU0sT0FBTyxZQUFZLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxNQUFNO0FBQ3BELFlBQUksQ0FBQyxLQUFNO0FBQ1gsY0FBTSxLQUFLLEtBQUssWUFBWSxjQUFjLEtBQUssSUFBSSxFQUFFLElBQUksY0FBYyxLQUFLLElBQUksRUFBRSxFQUFFO0FBQ3BGLGNBQU0sS0FBSyxLQUFLLFlBQVksY0FBYyxLQUFLLEVBQUUsRUFBRSxJQUFJLGNBQWMsS0FBSyxFQUFFLEVBQUUsRUFBRTtBQUNoRixjQUFNLE1BQU0sR0FBRyxJQUFJLEdBQUcsS0FBSztBQUMzQixjQUFNLE1BQU0sR0FBRyxJQUFJLEdBQUcsS0FBSztBQUMzQixjQUFNLFFBQVEsS0FBSyxJQUFJLEtBQUssV0FBVyxNQUFNLEtBQUssSUFBSSxJQUFJO0FBRTFELFVBQUUsVUFBVSxVQUFVLElBQUk7QUFDMUIsVUFBRSxZQUFZLEtBQUssT0FBTyxJQUFJLElBQUksRUFBRTtBQUNwQyxVQUFFLFVBQVUsVUFBVSxHQUFHO0FBQ3pCLFVBQUUsWUFBWSxLQUFLLFFBQVEsS0FBSyxLQUFLLEdBQUcsSUFBSSxFQUFFO0FBQUEsTUFDaEQ7QUFHQSxpQkFBVyxNQUFNLE9BQU8sT0FBTyxLQUFLLElBQUksUUFBUSxHQUFHO0FBQ2pELFlBQUksQ0FBQyxHQUFHLFFBQVM7QUFDakIsY0FBTSxNQUFNLGNBQWMsR0FBRyxFQUFFO0FBQy9CLGNBQU0sTUFBTSxLQUFLLFlBQVksSUFBSSxJQUFJLElBQUksRUFBRTtBQUMzQyxjQUFNLE9BQU8sTUFBTSxNQUFNLEtBQUssSUFBSSxLQUFLLFdBQVcsR0FBRztBQUNyRCxVQUFFLFVBQVUsR0FBRyxTQUFVLE1BQU0sT0FBTyxJQUFJO0FBQzFDLFVBQUUsY0FBYyxJQUFJLEdBQUcsSUFBSSxJQUFJLElBQUksS0FBSyxPQUFPLElBQUksRUFBRTtBQUNyRCxVQUFFLFVBQVUsS0FBSyxVQUFVLElBQUk7QUFDL0IsVUFBRSxjQUFjLElBQUksR0FBRyxJQUFJLElBQUksSUFBSSxLQUFLLE9BQU8sR0FBRyxFQUFFO0FBQUEsTUFDdEQ7QUFBQSxJQUNGO0FBQUEsSUFFUSxhQUFtQjtBQUN6QixZQUFNLElBQUksS0FBSztBQUNmLFFBQUUsTUFBTTtBQUNSLFVBQUksQ0FBQyxLQUFLLElBQUs7QUFFZixZQUFNLGlCQUFpQixvQkFBSSxJQUFZO0FBQ3ZDLGlCQUFXLE9BQU8sS0FBSyxJQUFJLFFBQVE7QUFDakMsWUFBSSxJQUFJLFdBQVcsYUFBYSxJQUFJLGlCQUFpQjtBQUNuRCxnQkFBTSxJQUFJLFlBQVk7QUFBQSxZQUNwQixDQUFDLE9BQ0UsR0FBRyxTQUFTLElBQUksaUJBQWlCLEdBQUcsT0FBTyxJQUFJLG1CQUMvQyxHQUFHLGlCQUNGLEdBQUcsT0FBTyxJQUFJLGlCQUNkLEdBQUcsU0FBUyxJQUFJO0FBQUEsVUFDdEI7QUFDQSxjQUFJLEVBQUcsZ0JBQWUsSUFBSSxFQUFFLEVBQUU7QUFBQSxRQUNoQyxXQUFXLElBQUksV0FBVyxZQUFZLElBQUksWUFBWTtBQUNwRCx5QkFBZSxJQUFJLElBQUksVUFBVTtBQUFBLFFBQ25DO0FBQUEsTUFDRjtBQUVBLGlCQUFXLFFBQVEsYUFBYTtBQUM5QixjQUFNLEtBQUssS0FBSyxZQUFZLGNBQWMsS0FBSyxJQUFJLEVBQUUsSUFBSSxjQUFjLEtBQUssSUFBSSxFQUFFLEVBQUU7QUFDcEYsY0FBTSxLQUFLLEtBQUssWUFBWSxjQUFjLEtBQUssRUFBRSxFQUFFLElBQUksY0FBYyxLQUFLLEVBQUUsRUFBRSxFQUFFO0FBQ2hGLGNBQU0sU0FBUyxLQUFLLElBQUksZ0JBQWdCLEtBQUssRUFBRTtBQUMvQyxjQUFNLFlBQVksZUFBZSxJQUFJLEtBQUssRUFBRTtBQUM1QyxjQUFNLFFBQVEsS0FBSyxJQUFJLFdBQVcsSUFBSSxLQUFLLEVBQUU7QUFDN0MsY0FBTSxnQkFDSixLQUFLLG1CQUFtQixLQUFLLElBQUksU0FBUyxLQUFLLElBQUksR0FBRztBQUV4RCxZQUFJLFFBQVE7QUFDWixZQUFJLFFBQVE7QUFDWixZQUFJLFFBQVE7QUFFWixZQUFJLGVBQWU7QUFDakIsa0JBQVE7QUFDUixrQkFBUTtBQUFBLFFBQ1YsV0FBVyxXQUFXO0FBQ3BCLGtCQUFRO0FBQ1Isa0JBQVE7QUFDUixrQkFBUTtBQUFBLFFBQ1YsV0FBVyxVQUFVLENBQUMsT0FBTyxZQUFZO0FBQ3ZDLGtCQUFRO0FBQ1Isa0JBQVE7QUFDUixrQkFBUTtBQUFBLFFBQ1YsV0FBVyxPQUFPO0FBQ2hCLGtCQUFRO0FBQ1Isa0JBQVE7QUFDUixrQkFBUTtBQUFBLFFBQ1Y7QUFHQSxZQUFJLFdBQVc7QUFDYixZQUFFLFVBQVUsUUFBUSxHQUFHLFVBQVUsSUFBSTtBQUNyQyxZQUFFLFlBQVksR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQ3BDLFlBQUUsVUFBVSxPQUFPLE9BQU8sS0FBSztBQUMvQixZQUFFLFlBQVksR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBR3BDLGdCQUFNLElBQUssS0FBSyxXQUFXLE9BQVE7QUFDbkMsZ0JBQU0sS0FBSyxjQUFBQSxRQUFPLEtBQUssT0FBTyxHQUFHLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFDM0MsZ0JBQU0sS0FBSyxjQUFBQSxRQUFPLEtBQUssT0FBTyxHQUFHLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFDM0MsWUFBRSxVQUFVLFVBQVUsSUFBSTtBQUMxQixZQUFFLFdBQVcsSUFBSSxJQUFJLEdBQUc7QUFBQSxRQUMxQixPQUFPO0FBQ0wsZUFBSyxlQUFlLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLE9BQU8sT0FBTyxPQUFPLEdBQUcsQ0FBQztBQUFBLFFBQzFFO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGVBQ04sR0FDQSxJQUNBLElBQ0EsSUFDQSxJQUNBLE9BQ0EsT0FDQSxPQUNBLFNBQ0EsUUFDTTtBQUNOLFlBQU0sS0FBSyxLQUFLO0FBQ2hCLFlBQU0sS0FBSyxLQUFLO0FBQ2hCLFlBQU0sT0FBTyxLQUFLLE1BQU0sSUFBSSxFQUFFO0FBQzlCLFVBQUksT0FBTyxFQUFHO0FBQ2QsWUFBTSxRQUFRLFFBQVEsVUFBVTtBQUNoQyxRQUFFLFVBQVUsT0FBTyxPQUFPLEtBQUs7QUFDL0IsZUFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBTSxLQUFNLEtBQUssVUFBVSxVQUFXO0FBQ3RDLGNBQU0sS0FBSyxLQUFLLElBQUksSUFBSSxLQUFLLFVBQVUsVUFBVSxXQUFXLElBQUk7QUFDaEUsVUFBRSxZQUFZLEtBQUssS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEtBQUssS0FBSyxFQUFFO0FBQUEsTUFDdEU7QUFBQSxJQUNGO0FBQUEsSUFFUSxlQUFxQjtBQUMzQixZQUFNLElBQUksS0FBSztBQUNmLFFBQUUsTUFBTTtBQUNSLFVBQUksQ0FBQyxLQUFLLElBQUs7QUFHZixpQkFBVyxVQUFVLEtBQUssSUFBSSxTQUFTO0FBQ3JDLGNBQU0sT0FBTyxZQUFZLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxPQUFPLE1BQU07QUFDM0QsWUFBSSxDQUFDLEtBQU07QUFDWCxjQUFNLEtBQUssS0FBSyxZQUFZLGNBQWMsS0FBSyxJQUFJLEVBQUUsSUFBSSxjQUFjLEtBQUssSUFBSSxFQUFFLEVBQUU7QUFDcEYsY0FBTSxLQUFLLEtBQUssWUFBWSxjQUFjLEtBQUssRUFBRSxFQUFFLElBQUksY0FBYyxLQUFLLEVBQUUsRUFBRSxFQUFFO0FBRWhGLFlBQUksT0FBTyxZQUFZO0FBRXJCLGdCQUFNLE1BQU0sR0FBRyxJQUFJLEdBQUcsS0FBSyxJQUFJO0FBQy9CLGdCQUFNLE1BQU0sR0FBRyxJQUFJLEdBQUcsS0FBSyxJQUFJO0FBQy9CLGdCQUFNLFFBQVEsTUFBTSxNQUFNLEtBQUssSUFBSSxLQUFLLFdBQVcsQ0FBQztBQUNwRCxZQUFFLFVBQVUsU0FBVSxPQUFPLEtBQUs7QUFDbEMsWUFBRSxXQUFXLElBQUksSUFBSSxFQUFFO0FBQ3ZCLFlBQUUsVUFBVSxVQUFVLElBQUk7QUFDMUIsWUFBRSxXQUFXLElBQUksSUFBSSxHQUFHO0FBQ3hCO0FBQUEsUUFDRjtBQUVBLGNBQU0sU0FBUyxPQUFPLE9BQU8sTUFBTSxNQUFNLEtBQUssSUFBSSxLQUFLLFdBQVcsTUFBTSxPQUFPLGFBQWEsS0FBSyxLQUFLLENBQUM7QUFDdkcsY0FBTSxLQUFLLGNBQUFBLFFBQU8sS0FBSyxPQUFPLEdBQUcsR0FBRyxHQUFHLEdBQUcsTUFBTTtBQUNoRCxjQUFNLEtBQUssY0FBQUEsUUFBTyxLQUFLLE9BQU8sR0FBRyxHQUFHLEdBQUcsR0FBRyxNQUFNO0FBQ2hELGNBQU0sU0FBUyxLQUFLLElBQUksS0FBSyxJQUFJLEtBQUssV0FBVyxDQUFDO0FBRWxELFVBQUUsVUFBVSxVQUFVLElBQUk7QUFDMUIsVUFBRSxXQUFXLElBQUksSUFBSSxNQUFNO0FBQzNCLFVBQUUsVUFBVSxLQUFLLFVBQVUsSUFBSTtBQUMvQixVQUFFLGFBQWEsSUFBSSxJQUFJLFNBQVMsSUFBSTtBQUNwQyxVQUFFLFVBQVUsVUFBVSxJQUFJO0FBQzFCLFVBQUUsV0FBVyxJQUFJLElBQUksR0FBRztBQUFBLE1BQzFCO0FBR0EsaUJBQVcsT0FBTyxLQUFLLElBQUksUUFBUTtBQUNqQyxZQUFJLElBQUksV0FBVyxZQUFZLENBQUMsSUFBSSxjQUFjLENBQUMsSUFBSSxTQUFVO0FBQ2pFLGNBQU0sS0FBSyxLQUFLLFlBQVksY0FBYyxJQUFJLFVBQVUsRUFBRSxJQUFJLGNBQWMsSUFBSSxVQUFVLEVBQUUsRUFBRTtBQUM5RixjQUFNLEtBQUssS0FBSyxZQUFZLGNBQWMsSUFBSSxRQUFRLEVBQUUsSUFBSSxjQUFjLElBQUksUUFBUSxFQUFFLEVBQUU7QUFDMUYsY0FBTSxJQUFJLGNBQUFBLFFBQU8sS0FBSyxNQUFNLElBQUksY0FBYyxHQUFHLENBQUM7QUFDbEQsY0FBTSxLQUFLLGNBQUFBLFFBQU8sS0FBSyxPQUFPLEdBQUcsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUMzQyxjQUFNLEtBQUssY0FBQUEsUUFBTyxLQUFLLE9BQU8sR0FBRyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBRTNDLGNBQU0sUUFBUSxJQUFJLFFBQVEsT0FBTztBQUNqQyxjQUFNLGVBQWUsSUFBSSxhQUFhLFdBQVc7QUFHakQsVUFBRSxVQUFVLGNBQWMsT0FBTyxLQUFLO0FBQ3RDLFVBQUUsV0FBVyxJQUFJLElBQUksRUFBRTtBQUd2QixpQkFBUyxJQUFJLEdBQUcsSUFBSSxJQUFJLE1BQU0sS0FBSztBQUNqQyxnQkFBTSxXQUFXLEtBQUssSUFBSSxPQUFPLEtBQUssS0FBSztBQUMzQyxnQkFBTSxNQUFNLEtBQUssSUFBSSxLQUFLLFdBQVcsSUFBSSxJQUFJLENBQUMsSUFBSTtBQUNsRCxZQUFFLFVBQVUsVUFBVSxLQUFLO0FBQzNCLFlBQUUsV0FBVyxLQUFLLFNBQVMsS0FBSyxLQUFLLEdBQUc7QUFBQSxRQUMxQztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSx1QkFBdUIsSUFBa0I7QUFDL0MsZUFBUyxJQUFJLEtBQUssY0FBYyxTQUFTLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFDdkQsY0FBTSxPQUFPLEtBQUssY0FBYyxDQUFDO0FBQ2pDLGFBQUssUUFBUTtBQUNiLGNBQU0sV0FBVyxLQUFLLE9BQU8sS0FBSztBQUNsQyxZQUFJLFlBQVksR0FBRztBQUNqQixlQUFLLFFBQVEsUUFBUTtBQUNyQixlQUFLLGNBQWMsT0FBTyxHQUFHLENBQUM7QUFBQSxRQUNoQyxPQUFPO0FBQ0wsZUFBSyxRQUFRLEtBQUssS0FBSyxTQUFTLFdBQVcsRUFBRTtBQUM3QyxlQUFLLFFBQVEsU0FBUyxJQUFJLEtBQUssSUFBSSxVQUFVLENBQUMsQ0FBQztBQUFBLFFBQ2pEO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUU3b0JBLHFCQUF5QjtBQUd6QixNQUFPLHdCQUFRLGFBQUFDOzs7QUMrQlIsTUFBTSxrQkFBTixjQUE4QixzQkFBK0I7QUFBQSxJQUMzRCxTQUFzQjtBQUFBLElBQ3RCLFFBQW9CO0FBQUEsSUFDcEIsUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsV0FBVztBQUFBLElBQ1gsa0JBQWtCO0FBQUEsSUFDbEIsUUFBUTtBQUFBLElBQ1Isb0JBQW1DO0FBQUEsSUFDbkMsVUFBVTtBQUFBLElBQ1YsWUFBWTtBQUFBLElBQ1osV0FBVztBQUFBLElBQ1gsU0FBUztBQUFBLElBRVQsZUFBZTtBQUFBLElBQ04sZ0JBQWdCO0FBQUEsSUFFekIsV0FBNEMsQ0FBQztBQUFBLElBQzdDLFNBQTBCLENBQUM7QUFBQSxJQUMzQixVQUEwQixDQUFDO0FBQUEsSUFDM0IsYUFBMEIsb0JBQUksSUFBSTtBQUFBLElBQ2xDLGdCQUE2QixvQkFBSSxJQUFJO0FBQUEsSUFDckMsYUFBNkIsQ0FBQztBQUFBLElBRTdCLGdCQUFnQjtBQUFBLElBQ2hCLHNCQUFzQjtBQUFBLElBRTlCLGNBQWM7QUFDWixZQUFNO0FBQ04sV0FBSyxlQUFlO0FBQUEsSUFDdEI7QUFBQSxJQUVPLGlCQUF1QjtBQUM1QixXQUFLLFNBQVM7QUFDZCxXQUFLLFFBQVE7QUFDYixXQUFLLFFBQVE7QUFDYixXQUFLLFVBQVU7QUFDZixXQUFLLFdBQVc7QUFDaEIsV0FBSyxrQkFBa0I7QUFDdkIsV0FBSyxRQUFRO0FBQ2IsV0FBSyxvQkFBb0I7QUFDekIsV0FBSyxVQUFVO0FBQ2YsV0FBSyxZQUFZO0FBQ2pCLFdBQUssV0FBVztBQUNoQixXQUFLLFNBQVM7QUFDZCxXQUFLLGVBQWU7QUFDcEIsV0FBSyxTQUFTLENBQUM7QUFDZixXQUFLLFVBQVUsQ0FBQztBQUNoQixXQUFLLFdBQVcsTUFBTTtBQUN0QixXQUFLLGNBQWMsTUFBTTtBQUN6QixXQUFLLGFBQWEsQ0FBQztBQUNuQixXQUFLLHNCQUFzQjtBQUUzQixXQUFLLFdBQVcsQ0FBQztBQUNqQixpQkFBVyxPQUFPLGFBQWE7QUFDN0IsYUFBSyxTQUFTLElBQUksRUFBRSxJQUFJO0FBQUEsVUFDdEIsSUFBSSxJQUFJO0FBQUEsVUFDUixTQUFTO0FBQUEsVUFDVCxTQUFTO0FBQUEsVUFDVCxhQUFhLElBQUksc0JBQXNCO0FBQUEsVUFDdkMsU0FBUztBQUFBLFVBQ1QsbUJBQW1CLFFBQVEsSUFBSSxXQUFXO0FBQUEsVUFDMUMscUJBQXFCO0FBQUEsVUFDckIsbUJBQW1CO0FBQUEsVUFDbkIsZUFBZTtBQUFBLFFBQ2pCO0FBQUEsTUFDRjtBQUVBLFdBQUssa0JBQWtCLENBQUM7QUFDeEIsV0FBSyxLQUFLLFFBQVE7QUFBQSxJQUNwQjtBQUFBLElBRU8sbUJBQXlCO0FBQzlCLFdBQUssZUFBZTtBQUNwQixXQUFLLFNBQVM7QUFDZCxXQUFLLG9CQUFvQjtBQUN6QixXQUFLLEtBQUssT0FBTyxRQUFRO0FBQ3pCLFdBQUssS0FBSyxRQUFRO0FBQUEsSUFDcEI7QUFBQSxJQUVPLFlBQVksV0FBVyxLQUFLLE9BQXNCO0FBQ3ZELGFBQU8sZ0JBQWdCLEtBQUssSUFBSSxXQUFXLEdBQUcsZ0JBQWdCLFNBQVMsQ0FBQyxDQUFDO0FBQUEsSUFDM0U7QUFBQSxJQUVRLGtCQUFrQixVQUF3QjtBQUNoRCxXQUFLLFFBQVE7QUFDYixXQUFLLFFBQVE7QUFDYixXQUFLLGVBQWU7QUFDcEIsV0FBSyxhQUFhLENBQUM7QUFDbkIsV0FBSyxjQUFjLE1BQU07QUFFekIsWUFBTSxXQUFXLEtBQUssWUFBWSxRQUFRO0FBQzFDLFdBQUssa0JBQWtCLFNBQVM7QUFFaEMsV0FBSyxhQUFhLElBQUksSUFBSSxTQUFTLFVBQVU7QUFDN0MsV0FBSyxVQUFVLFNBQVMsUUFBUSxJQUFJLENBQUMsR0FBRyxTQUFTO0FBQUEsUUFDL0MsR0FBRztBQUFBLFFBQ0gsWUFBWTtBQUFBLFFBQ1osWUFBYSxNQUFNLE9BQVE7QUFBQSxNQUM3QixFQUFFO0FBRUYsaUJBQVcsTUFBTSxPQUFPLE9BQU8sS0FBSyxRQUFRLEdBQUc7QUFDN0MsV0FBRyxVQUFVLFNBQVMsa0JBQWtCLFNBQVMsR0FBRyxFQUFFO0FBQ3RELFdBQUcsc0JBQXNCO0FBQ3pCLFdBQUcsZ0JBQWdCO0FBQ25CLFlBQUksR0FBRyxZQUFZLE9BQU87QUFDeEIsYUFBRyxVQUFVO0FBQUEsUUFDZjtBQUFBLE1BQ0Y7QUFFQSxpQkFBVyxPQUFPLFNBQVMsVUFBVTtBQUNuQyxhQUFLLE9BQU8sS0FBSztBQUFBLFVBQ2YsSUFBSSxJQUFJO0FBQUEsVUFDUixNQUFNLElBQUk7QUFBQSxVQUNWLE1BQU0sSUFBSTtBQUFBLFVBQ1YsZUFBZSxJQUFJO0FBQUEsVUFDbkIsaUJBQWlCO0FBQUEsVUFDakIsU0FBUyxJQUFJO0FBQUEsVUFDYixZQUFZO0FBQUEsVUFDWixRQUFRO0FBQUEsVUFDUixZQUFZO0FBQUEsVUFDWixVQUFVO0FBQUEsVUFDVixZQUFZO0FBQUEsVUFDWixjQUFjO0FBQUEsVUFDZCxXQUFXO0FBQUEsVUFDWCxPQUFPO0FBQUEsVUFDUCxZQUFZO0FBQUEsVUFDWixtQkFBbUI7QUFBQSxVQUNuQixjQUFjO0FBQUEsVUFDZCxpQkFBaUI7QUFBQSxRQUNuQixDQUFDO0FBQUEsTUFDSDtBQUVBLGlCQUFXLEtBQUssS0FBSyxRQUFRO0FBQzNCLFlBQUksRUFBRSxXQUFXLGFBQWE7QUFDNUIsWUFBRSxTQUFTO0FBQ1gsWUFBRSxrQkFBa0I7QUFDcEIsWUFBRSxhQUFhO0FBQ2YsWUFBRSxXQUFXO0FBQ2IsWUFBRSxhQUFhO0FBQ2YsWUFBRSxlQUFlO0FBQ2pCLFlBQUUsYUFBYTtBQUNmLFlBQUUsb0JBQW9CO0FBQUEsUUFDeEI7QUFBQSxNQUNGO0FBR0EsWUFBTSxlQUFlLEtBQUssT0FBTyxLQUFLLENBQUMsTUFBTSxFQUFFLFdBQVcsU0FBUztBQUNuRSxVQUFJLGNBQWM7QUFDaEIsYUFBSyxvQkFBb0IsYUFBYTtBQUFBLE1BQ3hDO0FBQUEsSUFDRjtBQUFBLElBRU8sb0JBQTRCO0FBQ2pDLGFBQU8sS0FBSyxPQUNULE9BQU8sQ0FBQyxNQUFNLEVBQUUsV0FBVyxXQUFXLEVBQ3RDLE9BQU8sQ0FBQyxLQUFLLE1BQU0sTUFBTSxFQUFFLE1BQU0sQ0FBQztBQUFBLElBQ3ZDO0FBQUEsSUFFTyxtQkFBbUIsV0FBb0M7QUFDNUQsYUFBTyxLQUFLLE9BQU87QUFBQSxRQUNqQixDQUFDLE1BQU0sRUFBRSxrQkFBa0IsYUFBYSxFQUFFLFdBQVc7QUFBQSxNQUN2RDtBQUFBLElBQ0Y7QUFBQSxJQUVPLG9CQUFvQixXQUEyQjtBQUNwRCxhQUFPLEtBQUssbUJBQW1CLFNBQVMsRUFBRSxPQUFPLENBQUMsS0FBSyxNQUFNLE1BQU0sRUFBRSxNQUFNLENBQUM7QUFBQSxJQUM5RTtBQUFBLElBRU8scUJBQXFCLFdBQTJCO0FBQ3JELFlBQU0sTUFBTSxjQUFjLFNBQVM7QUFDbkMsWUFBTSxLQUFLLEtBQUssU0FBUyxTQUFTO0FBQ2xDLGFBQU8sSUFBSSxZQUFZLElBQUksaUJBQWlCO0FBQUEsSUFDOUM7QUFBQSxJQUVPLHdCQUF3QixXQUEyQjtBQUN4RCxhQUFPLEtBQUssT0FDVCxPQUFPLENBQUMsTUFBTSxFQUFFLFdBQVcsYUFBYSxFQUFFLG9CQUFvQixTQUFTLEVBQ3ZFLE9BQU8sQ0FBQyxLQUFLLE1BQU0sTUFBTSxFQUFFLE1BQU0sQ0FBQztBQUFBLElBQ3ZDO0FBQUEsSUFFTyxnQkFBZ0IsUUFBMEM7QUFDL0QsYUFBTyxLQUFLLFFBQVEsS0FBSyxDQUFDLE1BQU0sRUFBRSxXQUFXLE1BQU07QUFBQSxJQUNyRDtBQUFBLElBRU8sY0FBYyxXQUFnQztBQUNuRCxVQUFJLEtBQUssV0FBVyxVQUFXO0FBSS9CLFVBQ0UsS0FBSyxVQUFVLFVBQ2YsYUFDQSxLQUFLLHFCQUNMLGNBQWMsS0FBSyxtQkFDbkI7QUFDQSxjQUFNLE9BQU8sZ0JBQWdCLEtBQUssbUJBQW1CLFNBQVM7QUFDOUQsY0FBTSxjQUFjLEtBQUssbUJBQW1CLEtBQUssaUJBQWlCLEVBQUU7QUFBQSxVQUNsRSxDQUFDLE1BQU0sRUFBRSxXQUFXO0FBQUEsUUFDdEI7QUFDQSxZQUFJLFFBQVEsWUFBWSxTQUFTLEdBQUc7QUFDbEMsZ0JBQU0sY0FDSixZQUFZLEtBQUssQ0FBQyxNQUFNLEVBQUUsb0JBQW9CLElBQUksS0FBSyxZQUFZLENBQUM7QUFDdEUsY0FBSSxLQUFLLFlBQVksWUFBWSxJQUFJLFNBQVMsR0FBRztBQUMvQztBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUVBLFdBQUssb0JBQW9CO0FBQ3pCLFdBQUssS0FBSyxPQUFPLFFBQVE7QUFDekIsV0FBSyxLQUFLLFFBQVE7QUFBQSxJQUNwQjtBQUFBLElBRU8sWUFBWSxTQUFpQixpQkFBeUM7QUFDM0UsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsT0FBUSxRQUFPO0FBQy9ELFlBQU0sUUFBUSxLQUFLLE9BQU8sS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLE9BQU87QUFDdEQsVUFBSSxDQUFDLFNBQVMsTUFBTSxXQUFXLFVBQVcsUUFBTztBQUVqRCxVQUFJLG9CQUFvQixNQUFNO0FBQzVCLGNBQU0sa0JBQWtCO0FBQ3hCLGFBQUssS0FBSyxPQUFPLFNBQVM7QUFDMUIsYUFBSyxLQUFLLFFBQVE7QUFDbEIsZUFBTztBQUFBLE1BQ1Q7QUFFQSxZQUFNLE9BQU8sZ0JBQWdCLE1BQU0sZUFBZSxlQUFlO0FBQ2pFLFVBQUksQ0FBQyxLQUFNLFFBQU87QUFFbEIsWUFBTSxXQUFXLEtBQUssU0FBUyxNQUFNLGFBQWE7QUFDbEQsVUFBSSxTQUFTLFdBQVcsS0FBSyxpQkFBaUI7QUFDNUMsY0FBTSxNQUFNLGNBQWMsTUFBTSxhQUFhO0FBQzdDLGFBQUssWUFBWSxJQUFJLElBQUksSUFBSSxLQUFLLE1BQU0saUNBQTRCLFNBQVM7QUFDN0UsYUFBSyxLQUFLLE9BQU8sUUFBUTtBQUN6QixlQUFPO0FBQUEsTUFDVDtBQUVBLFVBQUksTUFBTSxXQUFXLEdBQUc7QUFDdEIsY0FBTSxNQUFNLGNBQWMsTUFBTSxhQUFhO0FBQzdDLGFBQUssWUFBWSxJQUFJLElBQUksSUFBSSxLQUFLLE1BQU0sb0NBQStCLFNBQVM7QUFDaEYsYUFBSyxLQUFLLE9BQU8sUUFBUTtBQUN6QixlQUFPO0FBQUEsTUFDVDtBQUdBLFVBQUksU0FBUyxZQUFZLFFBQVE7QUFDL0IsaUJBQVMsVUFBVTtBQUFBLE1BQ3JCO0FBRUEsWUFBTSxrQkFBa0I7QUFDeEIsV0FBSyxzQkFBc0I7QUFDM0IsV0FBSyxLQUFLLE9BQU8sS0FBSyxrQkFBa0IsVUFBVSxTQUFTO0FBQzNELFdBQUssS0FBSyxRQUFRO0FBQ2xCLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxpQkFBaUIsV0FBbUIsUUFBNkI7QUFDdEUsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsT0FBUTtBQUN4RCxZQUFNLEtBQUssS0FBSyxTQUFTLFNBQVM7QUFDbEMsVUFBSSxDQUFDLEdBQUk7QUFDVCxTQUFHLFVBQVU7QUFDYixVQUFJLFdBQVcsUUFBUTtBQUVyQixtQkFBVyxLQUFLLEtBQUssbUJBQW1CLFNBQVMsR0FBRztBQUNsRCxjQUFJLEVBQUUsV0FBVyxVQUFXLEdBQUUsa0JBQWtCO0FBQUEsUUFDbEQ7QUFBQSxNQUNGO0FBQ0EsV0FBSyxLQUFLLE9BQU8sU0FBUztBQUMxQixXQUFLLEtBQUssUUFBUTtBQUFBLElBQ3BCO0FBQUEsSUFFTyxvQkFBb0IsV0FBeUI7QUFDbEQsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsT0FBUTtBQUN4RCxZQUFNLE1BQU0sY0FBYyxTQUFTO0FBQ25DLFlBQU0sS0FBSyxLQUFLLFNBQVMsU0FBUztBQUNsQyxVQUFJLENBQUMsSUFBSSxjQUFjLENBQUMsR0FBSTtBQUM1QixTQUFHLFVBQVUsR0FBRyxZQUFZLGVBQWUsY0FBYztBQUN6RCxXQUFLLEtBQUssT0FBTyxRQUFRO0FBQ3pCLFdBQUssS0FBSyxRQUFRO0FBQUEsSUFDcEI7QUFBQSxJQUVPLGVBQWUsV0FBbUJDLFNBQTJCO0FBQ2xFLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxVQUFVLE9BQVE7QUFDeEQsWUFBTSxNQUFNLGNBQWMsU0FBUztBQUNuQyxZQUFNLEtBQUssS0FBSyxTQUFTLFNBQVM7QUFDbEMsVUFBSSxJQUFJLFNBQVMsV0FBVyxDQUFDLEdBQUk7QUFDakMsU0FBRyxjQUFjQTtBQUNqQixXQUFLLEtBQUssT0FBTyxPQUFPO0FBQ3hCLFdBQUssS0FBSyxRQUFRO0FBQUEsSUFDcEI7QUFBQSxJQUVPLFlBQVksUUFBeUI7QUFDMUMsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsT0FBUSxRQUFPO0FBQy9ELFVBQUksS0FBSyxtQkFBbUIsRUFBRyxRQUFPO0FBQ3RDLFlBQU0sU0FBUyxLQUFLLFFBQVEsS0FBSyxDQUFDLE1BQU0sRUFBRSxXQUFXLFVBQVUsQ0FBQyxFQUFFLFVBQVU7QUFDNUUsVUFBSSxDQUFDLE9BQVEsUUFBTztBQUVwQixhQUFPLGFBQWE7QUFDcEIsV0FBSyxjQUFjLElBQUksTUFBTTtBQUM3QixXQUFLLG1CQUFtQjtBQUV4QixZQUFNLE9BQU8sWUFBWSxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sTUFBTTtBQUNwRCxVQUFJLE1BQU07QUFDUixjQUFNLElBQUksY0FBYyxLQUFLLElBQUk7QUFDakMsY0FBTSxJQUFJLGNBQWMsS0FBSyxFQUFFO0FBQy9CLGFBQUssYUFBYSxFQUFFLEtBQUssRUFBRSxNQUFNLElBQUksRUFBRSxLQUFLLEVBQUUsTUFBTSxHQUFHLGVBQWUsU0FBUztBQUFBLE1BQ2pGO0FBQ0EsV0FBSyxLQUFLLE9BQU8sT0FBTztBQUN4QixXQUFLLEtBQUssUUFBUTtBQUNsQixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRU8sY0FBYyxTQUEwQjtBQUM3QyxVQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssVUFBVSxPQUFRLFFBQU87QUFDL0QsVUFBSSxLQUFLLFlBQVksRUFBRyxRQUFPO0FBQy9CLFlBQU0sUUFBUSxLQUFLLE9BQU8sS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLE9BQU87QUFDdEQsVUFBSSxDQUFDLFNBQVMsTUFBTSxXQUFXLE1BQU0sV0FBWSxRQUFPO0FBRXhELFdBQUssWUFBWTtBQUNqQixZQUFNLFVBQVUsS0FBSyxJQUFJLE1BQU0sWUFBWSxNQUFNLFVBQVUsQ0FBQztBQUM1RCxZQUFNLE1BQU0sY0FBYyxNQUFNLGFBQWE7QUFDN0MsV0FBSyxZQUFZLElBQUksSUFBSSxJQUFJLEtBQUssTUFBTSxjQUFjLFNBQVM7QUFDL0QsV0FBSyxLQUFLLE9BQU8sUUFBUTtBQUN6QixXQUFLLEtBQUssUUFBUTtBQUNsQixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRU8sc0JBQXNCLFdBQTRCO0FBQ3ZELFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxVQUFVLE9BQVEsUUFBTztBQUMvRCxZQUFNLE1BQU0sY0FBYyxTQUFTO0FBQ25DLFlBQU0sS0FBSyxLQUFLLFNBQVMsU0FBUztBQUNsQyxVQUFJLENBQUMsSUFBSSxvQkFBb0IsQ0FBQyxNQUFNLEdBQUcscUJBQXFCLEtBQUssWUFBWSxHQUFHO0FBQzlFLGVBQU87QUFBQSxNQUNUO0FBRUEsV0FBSyxZQUFZO0FBQ2pCLFNBQUcsc0JBQXNCO0FBQ3pCLFNBQUcsb0JBQW9CO0FBQ3ZCLFNBQUcsZ0JBQWdCO0FBQ25CLFdBQUssWUFBWSxJQUFJLElBQUksSUFBSSxLQUFLLE1BQU0sZ0NBQWdDLFNBQVM7QUFDakYsV0FBSyxLQUFLLE9BQU8sUUFBUTtBQUN6QixXQUFLLEtBQUssUUFBUTtBQUNsQixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRU8saUJBQXVCO0FBQzVCLFdBQUssV0FBVyxDQUFDLEtBQUs7QUFDdEIsV0FBSyxLQUFLLFFBQVE7QUFBQSxJQUNwQjtBQUFBLElBRU8sa0JBQXdCO0FBQzdCLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxVQUFVLE9BQVE7QUFFeEQsV0FBSyxRQUFRO0FBQ2IsV0FBSyxlQUFlO0FBQ3BCLFdBQUssYUFBYSxDQUFDO0FBRW5CLFVBQUksY0FBYztBQUVsQixpQkFBVyxLQUFLLEtBQUssUUFBUTtBQUMzQixZQUFJLEVBQUUsV0FBVyxVQUFXO0FBQzVCLGNBQU0sV0FBVyxLQUFLLFNBQVMsRUFBRSxhQUFhO0FBRTlDLFlBQUksRUFBRSxtQkFBbUIsU0FBUyxZQUFZLFFBQVE7QUFDcEQsZ0JBQU0sT0FBTyxnQkFBZ0IsRUFBRSxlQUFlLEVBQUUsZUFBZTtBQUMvRCxjQUFJLE1BQU07QUFDUixjQUFFLFNBQVM7QUFDWCxjQUFFLGFBQWEsRUFBRTtBQUNqQixjQUFFLFdBQVcsRUFBRTtBQUNmLGNBQUUsYUFBYSxLQUFLO0FBQ3BCLGNBQUUsZUFBZTtBQUNqQixjQUFFLFFBQVEsS0FBSyxXQUFXLElBQUksS0FBSyxFQUFFO0FBQ3JDLGNBQUUsWUFBWSxFQUFFLFFBQVEsUUFBUTtBQUNoQyxjQUFFLGFBQWE7QUFDZixjQUFFLG9CQUFvQjtBQUN0QixjQUFFLGVBQWUsU0FBUyxZQUFZO0FBQ3RDLGNBQUUsa0JBQWtCLFNBQVM7QUFDN0IsY0FBRSxVQUFVLEtBQUssSUFBSSxHQUFHLEVBQUUsVUFBVSxDQUFDO0FBQ3JDLDJCQUFlO0FBQ2Y7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUdBLFVBQUUsU0FBUztBQUNYLFlBQUksU0FBUyxZQUFZLFVBQVUsRUFBRSxVQUFVLEVBQUUsWUFBWTtBQUMzRCxZQUFFLFVBQVUsS0FBSyxJQUFJLEVBQUUsWUFBWSxFQUFFLFVBQVUsQ0FBQztBQUFBLFFBQ2xEO0FBQUEsTUFDRjtBQUVBLFVBQUksZ0JBQWdCLEdBQUc7QUFDckIsYUFBSyxXQUFXLEtBQUs7QUFBQSxVQUNuQixNQUFNO0FBQUEsVUFDTixNQUFNO0FBQUEsUUFDUixDQUFDO0FBQUEsTUFDSDtBQUVBLFdBQUssS0FBSyxPQUFPLE9BQU87QUFDeEIsV0FBSyxLQUFLLFFBQVE7QUFBQSxJQUNwQjtBQUFBLElBRU8sS0FBSyxJQUFrQjtBQUM1QixVQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssT0FBUTtBQUM5QyxVQUFJLEtBQUssVUFBVSxRQUFTO0FBRTVCLFlBQU0sV0FBVyxLQUFLLElBQUksSUFBSSxHQUFHLEtBQUssS0FBSyxXQUFXLElBQUk7QUFDMUQsV0FBSyxnQkFBZ0I7QUFFckIsaUJBQVcsS0FBSyxLQUFLLFNBQVM7QUFDNUIsVUFBRSxjQUFjLEVBQUUsYUFBYSxXQUFXLFFBQVE7QUFBQSxNQUNwRDtBQUVBLFVBQUksWUFBWTtBQUVoQixpQkFBVyxLQUFLLEtBQUssUUFBUTtBQUMzQixZQUFJLEVBQUUsV0FBVyxZQUFZLENBQUMsRUFBRSxjQUFjLENBQUMsRUFBRSxZQUFZLENBQUMsRUFBRSxZQUFZO0FBQzFFO0FBQUEsUUFDRjtBQUNBLG9CQUFZO0FBRVosWUFBSSxDQUFDLEVBQUUsWUFBWTtBQUNqQixZQUFFLGdCQUFnQixXQUFXLEVBQUU7QUFHL0IsY0FBSSxDQUFDLEVBQUUscUJBQXFCLEVBQUUsZ0JBQWdCLE1BQU07QUFDbEQsa0JBQU0sU0FBUyxLQUFLLFFBQVE7QUFBQSxjQUMxQixDQUFDLE1BQU0sRUFBRSxXQUFXLEVBQUUsY0FBYyxDQUFDLEVBQUU7QUFBQSxZQUN6QztBQUNBLGdCQUFJLFFBQVE7QUFDVixnQkFBRSxvQkFBb0I7QUFDdEIsb0JBQU0sVUFBVSxjQUFjLEVBQUUsVUFBVTtBQUMxQyxvQkFBTSxRQUFRLGNBQWMsRUFBRSxRQUFRO0FBQ3RDLG9CQUFNLFFBQVEsUUFBUSxLQUFLLE1BQU0sTUFBTTtBQUN2QyxvQkFBTSxRQUFRLFFBQVEsS0FBSyxNQUFNLE1BQU07QUFFdkMsb0JBQU0saUJBQ0osUUFBUSxTQUFTLFdBQ2pCLE9BQU8sV0FBVyxTQUNsQixPQUFPLFdBQVcsRUFBRTtBQUV0QixrQkFBSSxFQUFFLE9BQU87QUFDWCxxQkFBSyxZQUFZLE1BQU0sT0FBTyxNQUFNLGlCQUFpQixTQUFTO0FBQzlELHFCQUFLLFdBQVcsS0FBSztBQUFBLGtCQUNuQixNQUFNO0FBQUEsa0JBQ04sTUFBTSxHQUFHLEVBQUUsSUFBSSx3QkFBd0IsT0FBTyxLQUFLO0FBQUEsZ0JBQ3JELENBQUM7QUFBQSxjQUNILFdBQVcsZ0JBQWdCO0FBQ3pCLHFCQUFLLFlBQVksTUFBTSxPQUFPLE1BQU0scUJBQXFCLFNBQVM7QUFDbEUscUJBQUssV0FBVyxLQUFLO0FBQUEsa0JBQ25CLE1BQU07QUFBQSxrQkFDTixNQUFNLEdBQUcsRUFBRSxJQUFJLG1CQUFtQixFQUFFLGVBQWUsMkJBQTJCLE9BQU8sS0FBSztBQUFBLGdCQUM1RixDQUFDO0FBQUEsY0FDSCxXQUFXLEVBQUUsY0FBYztBQUN6QixxQkFBSyxVQUFVLEtBQUssSUFBSSxHQUFHLEtBQUssVUFBVSxDQUFDO0FBQzNDLHFCQUFLLFlBQVksTUFBTSxPQUFPLE1BQU0sMEJBQTBCLFNBQVM7QUFDdkUscUJBQUssV0FBVyxLQUFLO0FBQUEsa0JBQ25CLE1BQU07QUFBQSxrQkFDTixNQUFNLHdCQUF3QixFQUFFLElBQUksT0FBTyxPQUFPLEtBQUs7QUFBQSxnQkFDekQsQ0FBQztBQUFBLGNBQ0gsT0FBTztBQUNMLHFCQUFLLFVBQVUsS0FBSyxJQUFJLEdBQUcsS0FBSyxVQUFVLEVBQUU7QUFDNUMsa0JBQUUsYUFBYTtBQUNmLHFCQUFLLFlBQVksTUFBTSxPQUFPLE1BQU0sNEJBQTRCLFNBQVM7QUFDekUscUJBQUssS0FBSyxPQUFPLFFBQVE7QUFDekIscUJBQUssV0FBVyxLQUFLO0FBQUEsa0JBQ25CLE1BQU07QUFBQSxrQkFDTixNQUFNLEdBQUcsRUFBRSxJQUFJLFFBQVEsT0FBTyxLQUFLLDRCQUE0QixRQUFRLElBQUk7QUFBQSxnQkFDN0UsQ0FBQztBQUFBLGNBQ0g7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUVBLGNBQUksRUFBRSxnQkFBZ0IsR0FBRztBQUN2QixpQkFBSyxnQkFBZ0IsQ0FBQztBQUFBLFVBQ3hCO0FBQUEsUUFDRixPQUFPO0FBRUwsWUFBRSxnQkFBZ0IsWUFBWSxFQUFFLFlBQVk7QUFDNUMsY0FBSSxFQUFFLGdCQUFnQixHQUFHO0FBQ3ZCLGNBQUUsZUFBZTtBQUNqQixjQUFFLFNBQVM7QUFDWCxjQUFFLGtCQUFrQjtBQUNwQixjQUFFLGFBQWE7QUFDZixjQUFFLFdBQVc7QUFDYixjQUFFLGFBQWE7QUFBQSxVQUNqQjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBRUEsVUFBSSxDQUFDLGFBQWEsS0FBSyxnQkFBZ0IsS0FBSztBQUMxQyxhQUFLLFlBQVk7QUFBQSxNQUNuQixXQUFXLEtBQUssZ0JBQWdCLEtBQUssaUJBQWlCLENBQUMsV0FBVztBQUNoRSxhQUFLLFlBQVk7QUFBQSxNQUNuQjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGdCQUFnQixHQUF3QjtBQUM5QyxZQUFNLFNBQVMsRUFBRTtBQUNqQixZQUFNLFVBQVUsY0FBYyxNQUFNO0FBQ3BDLFlBQU0sU0FBUyxLQUFLLFNBQVMsTUFBTTtBQUVuQyxRQUFFLGdCQUFnQjtBQUNsQixRQUFFLGtCQUFrQjtBQUNwQixRQUFFLGFBQWE7QUFDZixRQUFFLFdBQVc7QUFDYixRQUFFLGFBQWE7QUFDZixRQUFFLGVBQWU7QUFFakIsVUFBSSxRQUFRLFNBQVMsYUFBYTtBQUNoQyxVQUFFLFNBQVM7QUFDWCxhQUFLLFNBQVMsRUFBRSxPQUFPO0FBQ3ZCLGFBQUssWUFBWSxRQUFRLElBQUksUUFBUSxLQUFLLE1BQU0sR0FBRyxFQUFFLElBQUksZ0JBQWdCLFNBQVM7QUFDbEYsYUFBSyxLQUFLLE9BQU8sV0FBVztBQUM1QixhQUFLLFdBQVcsS0FBSztBQUFBLFVBQ25CLE1BQU07QUFBQSxVQUNOLE1BQU0sR0FBRyxFQUFFLElBQUksS0FBSyxFQUFFLElBQUksYUFBYSxRQUFRLElBQUk7QUFBQSxRQUNyRCxDQUFDO0FBQ0Q7QUFBQSxNQUNGO0FBRUEsUUFBRSxTQUFTO0FBQ1gsV0FBSyxTQUFTLEVBQUUsT0FBTztBQUd2QixVQUFJLFFBQVEsU0FBUyxZQUFZLE9BQU8sbUJBQW1CO0FBQ3pELGVBQU8sb0JBQW9CO0FBQzNCLGFBQUssWUFBWTtBQUNqQixVQUFFLFVBQVUsS0FBSyxJQUFJLEVBQUUsWUFBWSxFQUFFLFVBQVUsQ0FBQztBQUNoRCxhQUFLLFlBQVksUUFBUSxJQUFJLFFBQVEsS0FBSyxNQUFNLHlCQUF5QixTQUFTO0FBQ2xGLGFBQUssS0FBSyxPQUFPLFFBQVE7QUFDekIsYUFBSyxXQUFXLEtBQUs7QUFBQSxVQUNuQixNQUFNO0FBQUEsVUFDTixNQUFNLEdBQUcsRUFBRSxJQUFJLHNDQUFzQyxRQUFRLElBQUk7QUFBQSxRQUNuRSxDQUFDO0FBQUEsTUFDSCxPQUFPO0FBQ0wsYUFBSyxXQUFXLEtBQUs7QUFBQSxVQUNuQixNQUFNO0FBQUEsVUFDTixNQUFNLEdBQUcsRUFBRSxJQUFJLHNCQUFzQixRQUFRLElBQUk7QUFBQSxRQUNuRCxDQUFDO0FBQUEsTUFDSDtBQUdBLFlBQU0sTUFBTSxLQUFLLG9CQUFvQixNQUFNO0FBQzNDLFlBQU0sTUFBTSxLQUFLLHFCQUFxQixNQUFNO0FBQzVDLFVBQUksTUFBTSxLQUFLO0FBQ2IsWUFBSSxPQUFPLFlBQVksU0FBUyxRQUFRLGtCQUFrQjtBQUN4RCxlQUFLLFlBQVksUUFBUSxJQUFJLFFBQVEsS0FBSyxNQUFNLDhCQUE4QixTQUFTO0FBQUEsUUFDekYsT0FBTztBQUNMLGVBQUssVUFBVSxLQUFLLElBQUksR0FBRyxLQUFLLFVBQVUsRUFBRTtBQUM1QyxlQUFLLFlBQVksUUFBUSxJQUFJLFFBQVEsS0FBSyxNQUFNLHdCQUF3QixTQUFTO0FBQ2pGLGVBQUssS0FBSyxPQUFPLFFBQVE7QUFDekIsZUFBSyxXQUFXLEtBQUs7QUFBQSxZQUNuQixNQUFNO0FBQUEsWUFDTixNQUFNLEdBQUcsUUFBUSxJQUFJLCtCQUErQixHQUFHLElBQUksR0FBRztBQUFBLFVBQ2hFLENBQUM7QUFBQSxRQUNIO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGNBQW9CO0FBQzFCLFlBQU0saUJBQWlCLEtBQUssa0JBQWtCO0FBRTlDLFVBQUksS0FBSyxXQUFXLEdBQUc7QUFDckIsYUFBSyxTQUFTO0FBQ2QsYUFBSyxVQUFVO0FBQ2YsYUFBSyxZQUNIO0FBQ0YsYUFBSyxLQUFLLFlBQVksS0FBSztBQUMzQixhQUFLLEtBQUssUUFBUTtBQUNsQjtBQUFBLE1BQ0Y7QUFFQSxVQUFJLGtCQUFrQixpQkFBaUI7QUFDckMsYUFBSyxTQUFTO0FBQ2QsYUFBSyxVQUFVO0FBQ2YsYUFBSyxTQUFTLEtBQUssVUFBVSxJQUFJLEtBQUssV0FBVyxNQUFNLGFBQWEsS0FBSyxTQUFTO0FBQ2xGLGFBQUssWUFBWSxPQUFPLGVBQWUsa0VBQWtFLEtBQUssS0FBSyxnQkFBZ0IsS0FBSyxPQUFPO0FBQy9JLGFBQUssS0FBSyxPQUFPLFdBQVc7QUFDNUIsYUFBSyxLQUFLLFlBQVksSUFBSTtBQUMxQixhQUFLLEtBQUssUUFBUTtBQUNsQjtBQUFBLE1BQ0Y7QUFFQSxVQUFJLEtBQUssU0FBUyxZQUFZO0FBQzVCLGFBQUssU0FBUztBQUNkLGFBQUssVUFBVTtBQUNmLGFBQUssWUFBWSwwQkFBMEIsVUFBVSxTQUFTLGtCQUFrQixjQUFjO0FBQzlGLGFBQUssS0FBSyxZQUFZLEtBQUs7QUFDM0IsYUFBSyxLQUFLLFFBQVE7QUFDbEI7QUFBQSxNQUNGO0FBRUEsV0FBSyxRQUFRO0FBQ2IsV0FBSyxLQUFLLE1BQU07QUFDaEIsV0FBSyxLQUFLLFFBQVE7QUFBQSxJQUNwQjtBQUFBLElBRU8sb0JBQTBCO0FBQy9CLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxVQUFVLE9BQVE7QUFDeEQsV0FBSyxrQkFBa0IsS0FBSyxRQUFRLENBQUM7QUFDckMsV0FBSyxLQUFLLE9BQU8sUUFBUTtBQUN6QixXQUFLLEtBQUssUUFBUTtBQUFBLElBQ3BCO0FBQUEsSUFFTyxxQkFBb0M7QUFDekMsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsS0FBSyxLQUFLLFVBQVUsUUFBUTtBQUMxRSxlQUFPO0FBQUEsTUFDVDtBQUNBLFlBQU0sVUFBVSxLQUFLLE9BQU8sT0FBTyxDQUFDLE1BQU0sRUFBRSxXQUFXLFNBQVM7QUFDaEUsWUFBTSxVQUFVLFFBQVEsT0FBTyxDQUFDLE1BQU0sRUFBRSxvQkFBb0IsSUFBSTtBQUVoRSxVQUFJLENBQUMsS0FBSyx1QkFBdUIsUUFBUSxXQUFXLEdBQUc7QUFDckQsZUFBTztBQUFBLE1BQ1Q7QUFDQSxVQUFJLFFBQVEsU0FBUyxRQUFRLFFBQVE7QUFDbkMsY0FBTSxZQUFZLFFBQVEsS0FBSyxDQUFDLE1BQU0sRUFBRSxvQkFBb0IsSUFBSTtBQUNoRSxjQUFNLFNBQVMsWUFBWSxjQUFjLFVBQVUsYUFBYSxFQUFFLE9BQU87QUFDekUsZUFBTyxlQUFlLE1BQU0sd0JBQXdCLFdBQVcsUUFBUSxrQkFBa0I7QUFBQSxNQUMzRjtBQUNBLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxjQUFpQztBQUN0QyxZQUFNLE1BQU0sS0FBSyxvQkFBb0IsY0FBYyxLQUFLLGlCQUFpQixJQUFJLFlBQVksQ0FBQztBQUMxRixhQUFPO0FBQUEsUUFDTCxRQUFRLEtBQUs7QUFBQSxRQUNiLE9BQU8sS0FBSztBQUFBLFFBQ1osT0FBTyxLQUFLO0FBQUEsUUFDWixXQUFXO0FBQUEsUUFDWCxPQUFPLEtBQUs7QUFBQSxRQUNaLE9BQU8sS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLEtBQUssVUFBVSxFQUFFLENBQUM7QUFBQSxRQUMvQyxTQUFTLEtBQUs7QUFBQSxRQUNkLFVBQVUsS0FBSztBQUFBLFFBQ2YsaUJBQWlCLEtBQUs7QUFBQSxRQUN0QixnQkFBZ0IsS0FBSyxrQkFBa0I7QUFBQSxRQUN2QyxnQkFBZ0I7QUFBQSxRQUNoQixtQkFBbUIsS0FBSztBQUFBLFFBQ3hCLFNBQVMsS0FBSztBQUFBLFFBQ2QsV0FBVyxLQUFLO0FBQUEsUUFDaEIsY0FBYyxLQUFLO0FBQUEsUUFDbkIsZUFBZSxLQUFLO0FBQUEsUUFDcEIsVUFBVSxLQUFLO0FBQUEsUUFDZixRQUFRLEVBQUUsR0FBRyxJQUFJLElBQUksR0FBRyxJQUFJLEdBQUc7QUFBQSxNQUNqQztBQUFBLElBQ0Y7QUFBQSxJQUVPLHNCQUFzQixXQUFtQjtBQUM5QyxhQUFPLGlCQUFpQixTQUFTO0FBQUEsSUFDbkM7QUFBQSxJQUVRLFlBQVksSUFBWSxJQUFZLE1BQWMsT0FBcUI7QUFDN0UsV0FBSyxLQUFLLFdBQVc7QUFBQSxRQUNuQixJQUFJLEtBQUs7QUFBQSxRQUNUO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQSxXQUFXLFlBQVksSUFBSTtBQUFBLE1BQzdCLENBQUM7QUFBQSxJQUNIO0FBQUEsRUFDRjs7O0FDanJCTyxNQUFNLFVBQU4sTUFBYztBQUFBLElBQ1g7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBRUEsU0FBUyxTQUFTLGVBQWUsU0FBUztBQUFBLElBQzFDLGNBQWMsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUNyRCxjQUFjLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDckQsa0JBQWtCLFNBQVMsZUFBZSxtQkFBbUI7QUFBQSxJQUM3RCxnQkFBZ0IsU0FBUyxlQUFlLGlCQUFpQjtBQUFBLElBQ3pELGlCQUFpQixTQUFTLGVBQWUsa0JBQWtCO0FBQUEsSUFDM0QsZUFBZSxTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFFdkQsZ0JBQWdCLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN4RCxrQkFBa0IsU0FBUyxlQUFlLGtCQUFrQjtBQUFBLElBRTVELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFFOUMsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGVBQWUsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLElBQ3ZELGVBQWUsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLElBQ3ZELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUU5QyxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGNBQWMsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUVyRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFFbEQsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN2RCxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFFcEQsWUFBWSxLQUFzQixPQUFtQixZQUF3QjtBQUMzRSxXQUFLLE1BQU07QUFDWCxXQUFLLFFBQVE7QUFDYixXQUFLLGFBQWE7QUFFbEIsV0FBSyxrQkFBa0I7QUFDdkIsV0FBSyxJQUFJLEdBQUcsVUFBVSxNQUFNLEtBQUssT0FBTyxDQUFDO0FBQ3pDLFdBQUssT0FBTztBQUFBLElBQ2Q7QUFBQSxJQUVPLGNBQWMsUUFBMEI7QUFDN0MsV0FBSyxhQUFhO0FBQ2xCLFdBQUssZ0JBQWdCO0FBQUEsSUFDdkI7QUFBQSxJQUVRLG9CQUEwQjtBQUNoQyxXQUFLLFNBQVMsaUJBQWlCLFNBQVMsTUFBTTtBQUM1QyxhQUFLLEtBQUssTUFBTSxrQkFBa0I7QUFDbEMsYUFBSyxJQUFJLGlCQUFpQjtBQUFBLE1BQzVCLENBQUM7QUFFRCxXQUFLLFdBQVcsaUJBQWlCLFNBQVMsTUFBTTtBQUM5QyxhQUFLLEtBQUssTUFBTSxrQkFBa0I7QUFDbEMsWUFBSSxLQUFLLElBQUksVUFBVSxRQUFRO0FBQzdCLGVBQUssSUFBSSxnQkFBZ0I7QUFBQSxRQUMzQjtBQUFBLE1BQ0YsQ0FBQztBQUVELFdBQUssU0FBUyxpQkFBaUIsU0FBUyxNQUFNO0FBQzVDLGFBQUssSUFBSSxlQUFlO0FBQUEsTUFDMUIsQ0FBQztBQUVELFdBQUssWUFBWSxpQkFBaUIsU0FBUyxNQUFNO0FBQy9DLGFBQUssSUFBSSxrQkFBa0I7QUFBQSxNQUM3QixDQUFDO0FBRUQsV0FBSyxXQUFXLGlCQUFpQixTQUFTLE1BQU07QUFDOUMsYUFBSyxLQUFLLE1BQU0sa0JBQWtCO0FBQ2xDLGFBQUssSUFBSSxpQkFBaUI7QUFBQSxNQUM1QixDQUFDO0FBRUQsV0FBSyxRQUFRLGlCQUFpQixTQUFTLE1BQU07QUFDM0MsYUFBSyxVQUFVLFVBQVUsT0FBTyxRQUFRO0FBQUEsTUFDMUMsQ0FBQztBQUVELFdBQUssYUFBYSxpQkFBaUIsU0FBUyxNQUFNO0FBQ2hELGFBQUssVUFBVSxVQUFVLElBQUksUUFBUTtBQUFBLE1BQ3ZDLENBQUM7QUFFRCxXQUFLLFFBQVEsaUJBQWlCLFNBQVMsTUFBTTtBQUMzQyxjQUFNLFFBQVEsS0FBSyxNQUFNLFdBQVc7QUFDcEMsYUFBSyxRQUFRLGNBQWMsUUFBUSxXQUFNO0FBQ3pDLGFBQUssUUFBUSxhQUFhLGdCQUFnQixPQUFPLEtBQUssQ0FBQztBQUFBLE1BQ3pELENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxrQkFBd0I7QUFDOUIsVUFBSSxLQUFLLFdBQVcsWUFBWSxHQUFHO0FBQ2pDLGFBQUssYUFBYSxVQUFVLE9BQU8sUUFBUTtBQUMzQyxhQUFLLGFBQWEsY0FBYyxHQUFHLEtBQUssV0FBVyxTQUFTLFNBQVMsS0FBSyxXQUFXLFVBQVU7QUFBQSxNQUNqRyxPQUFPO0FBQ0wsYUFBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQUEsTUFDMUM7QUFBQSxJQUNGO0FBQUEsSUFFTyxTQUFlO0FBQ3BCLFlBQU0sT0FBTyxLQUFLLElBQUksWUFBWTtBQUNsQyxZQUFNLFVBQVUsS0FBSyxXQUFXO0FBQ2hDLFlBQU0sWUFBWSxLQUFLLFdBQVc7QUFDbEMsWUFBTSxhQUFhLEtBQUssV0FBVztBQUVuQyxXQUFLLFlBQVksVUFBVSxPQUFPLFVBQVUsQ0FBQyxPQUFPO0FBQ3BELFdBQUssT0FBTyxVQUFVLE9BQU8sVUFBVSxDQUFDLFNBQVM7QUFDakQsV0FBSyxjQUFjLFVBQVUsT0FBTyxVQUFVLENBQUMsU0FBUztBQUN4RCxXQUFLLFVBQVUsVUFBVSxPQUFPLFVBQVUsQ0FBQyxTQUFTO0FBQ3BELFdBQUssVUFBVSxVQUFVLE9BQU8sVUFBVSxFQUFFLGFBQWEsS0FBSyxVQUFVLE9BQU87QUFDL0UsV0FBSyxTQUFTLFVBQVUsT0FBTyxVQUFVLENBQUMsVUFBVTtBQUVwRCxXQUFLLFFBQVEsY0FBYyxLQUFLLE1BQU0sUUFBUSxJQUFJLFdBQU07QUFDeEQsV0FBSyxnQkFBZ0I7QUFFckIsVUFBSSxXQUFXO0FBQ2IsYUFBSyxVQUFVO0FBQ2YsYUFBSyxvQkFBb0I7QUFDekIsYUFBSyxnQkFBZ0I7QUFDckIsWUFBSSxLQUFLLFVBQVUsUUFBUTtBQUN6QixlQUFLLGlCQUFpQjtBQUFBLFFBQ3hCO0FBQUEsTUFDRixXQUFXLFlBQVk7QUFDckIsYUFBSyxnQkFBZ0I7QUFBQSxNQUN2QjtBQUFBLElBQ0Y7QUFBQSxJQUVRLFlBQWtCO0FBQ3hCLFlBQU0sT0FBTyxLQUFLLElBQUksWUFBWTtBQUNsQyxXQUFLLFlBQVksY0FBYyxTQUFTLEtBQUssS0FBSyxNQUFNLEtBQUssU0FBUztBQUN0RSxXQUFLLFlBQVksY0FDZixLQUFLLFVBQVUsU0FDWCxrQkFDQSxLQUFLLFVBQVUsVUFDYixnQkFDQTtBQUNSLFdBQUssZ0JBQWdCLGNBQWMsR0FBRyxLQUFLLGNBQWMsTUFBTSxLQUFLLGNBQWM7QUFDbEYsV0FBSyxjQUFjLGNBQWMsR0FBRyxLQUFLLE9BQU87QUFDaEQsV0FBSyxjQUFjLE1BQU0sUUFDdkIsS0FBSyxXQUFXLEtBQUssWUFBWSxLQUFLLFdBQVcsS0FBSyxZQUFZO0FBQ3BFLFdBQUssZUFBZSxjQUFjLE9BQU8sS0FBSyxRQUFRO0FBQ3RELFdBQUssYUFBYSxjQUFjLE9BQU8sS0FBSyxlQUFlO0FBQUEsSUFDN0Q7QUFBQSxJQUVRLGtCQUF3QjtBQUM5QixZQUFNLFFBQVEsS0FBSyxJQUFJLG1CQUFtQjtBQUMxQyxVQUFJLE9BQU87QUFDVCxhQUFLLFlBQVksVUFBVSxPQUFPLFFBQVE7QUFDMUMsYUFBSyxVQUFVLGNBQWM7QUFBQSxNQUMvQixPQUFPO0FBQ0wsYUFBSyxZQUFZLFVBQVUsSUFBSSxRQUFRO0FBQUEsTUFDekM7QUFFQSxVQUFJLEtBQUssSUFBSSxVQUFVLFFBQVE7QUFDN0IsYUFBSyxXQUFXLFdBQVc7QUFDM0IsYUFBSyxXQUFXLGNBQWM7QUFDOUIsYUFBSyxTQUFTLFVBQVUsSUFBSSxRQUFRO0FBQUEsTUFDdEMsV0FBVyxLQUFLLElBQUksVUFBVSxTQUFTO0FBQ3JDLGFBQUssV0FBVyxXQUFXO0FBQzNCLGFBQUssV0FBVyxjQUFjO0FBQzlCLGFBQUssU0FBUyxVQUFVLE9BQU8sUUFBUTtBQUN2QyxhQUFLLFNBQVMsVUFBVSxPQUFPLFVBQVUsS0FBSyxJQUFJLFFBQVE7QUFDMUQsYUFBSyxTQUFTLGNBQWMsS0FBSyxJQUFJLFdBQVcsb0JBQWlCO0FBQUEsTUFDbkU7QUFBQSxJQUNGO0FBQUEsSUFFUSxzQkFBNEI7QUFDbEMsWUFBTSxZQUFZLEtBQUssSUFBSTtBQUMzQixVQUFJLENBQUMsV0FBVztBQUNkLGFBQUssdUJBQXVCO0FBQzVCO0FBQUEsTUFDRjtBQUVBLFlBQU0sTUFBTSxjQUFjLFNBQVM7QUFDbkMsWUFBTSxLQUFLLEtBQUssSUFBSSxTQUFTLFNBQVM7QUFDdEMsWUFBTSxhQUFhLEtBQUssSUFBSSxtQkFBbUIsU0FBUztBQUN4RCxZQUFNLE1BQU0sS0FBSyxJQUFJLG9CQUFvQixTQUFTO0FBQ2xELFlBQU0sTUFBTSxLQUFLLElBQUkscUJBQXFCLFNBQVM7QUFDbkQsWUFBTSxXQUFXLEtBQUssSUFBSSx3QkFBd0IsU0FBUztBQUMzRCxZQUFNLFdBQVcsS0FBSyxJQUFJLHNCQUFzQixTQUFTO0FBQ3pELFlBQU0sU0FBUyxLQUFLLElBQUksVUFBVTtBQUVsQyxZQUFNLFlBQ0osSUFBSSxTQUFTLGNBQ1QsdUJBQ0EsSUFBSSxTQUFTLFdBQ1gsaUJBQ0EsSUFBSSxTQUFTLFVBQ1gscUJBQ0E7QUFFVixVQUFJLE9BQU87QUFBQSxvQ0FDcUIsU0FBUztBQUFBLG1DQUNWLElBQUksSUFBSTtBQUFBO0FBQUEsMENBRUQsR0FBRyxJQUFJLEdBQUcsR0FBRyxXQUFXLElBQUksTUFBTSxRQUFRLE1BQU0sRUFBRTtBQUFBLFVBQ2xGLEdBQUcsVUFBVSw4REFBOEQsRUFBRTtBQUFBLFVBQzdFLEdBQUcsb0JBQW9CLDJEQUEyRCxFQUFFO0FBQUEsVUFDcEYsR0FBRyxzQkFBc0Isd0RBQXdELEVBQUU7QUFBQTtBQUFBLGlDQUU1RCxJQUFJLElBQUk7QUFBQTtBQUlyQyxVQUFJLFdBQVcsU0FBUyxLQUFLLElBQUksU0FBUyxhQUFhO0FBQ3JELGdCQUFRO0FBQ1IsbUJBQVcsT0FBTyxZQUFZO0FBQzVCLGtCQUFRO0FBQUE7QUFBQTtBQUFBLHlDQUd5QixJQUFJLElBQUksS0FBSyxJQUFJLElBQUk7QUFBQSxvREFDVixJQUFJLE9BQU8sSUFBSSxJQUFJLFVBQVU7QUFBQTtBQUFBO0FBSXpFLGNBQUksVUFBVSxJQUFJLFdBQVcsV0FBVztBQUN0QyxnQkFBSSxJQUFJLFVBQVUsSUFBSSxZQUFZO0FBQ2hDLHNCQUFRO0FBQUEsMEVBQ3NELElBQUksRUFBRSxLQUFLLEtBQUssSUFBSSxZQUFZLElBQUksYUFBYSxFQUFFO0FBQUE7QUFBQTtBQUFBO0FBQUEsWUFJbkg7QUFDQSxvQkFBUTtBQUNSLHVCQUFXLEVBQUUsTUFBTSxTQUFTLEtBQUssVUFBVTtBQUN6QyxvQkFBTSxZQUFZLGNBQWMsUUFBUTtBQUN4QyxvQkFBTSxTQUFTLEtBQUssSUFBSSxnQkFBZ0IsS0FBSyxFQUFFO0FBQy9DLG9CQUFNLFFBQVEsS0FBSyxJQUFJLFdBQVcsSUFBSSxLQUFLLEVBQUU7QUFDN0Msb0JBQU0sYUFBYSxJQUFJLG9CQUFvQjtBQUMzQyxvQkFBTSxpQkFBaUIsR0FBRyxXQUFXLEtBQUs7QUFFMUMsa0JBQUksUUFBUTtBQUNaLGtCQUFJLGdCQUFnQjtBQUNsQix3QkFBUTtBQUFBLGNBQ1YsV0FBVyxVQUFVLENBQUMsT0FBTyxZQUFZO0FBQ3ZDLHNCQUFNLFNBQVMsT0FBTyxXQUFXLFFBQVEsV0FBVyxHQUFHLE9BQU8sTUFBTTtBQUNwRSx3QkFBUSxzQ0FBc0MsTUFBTTtBQUFBLGNBQ3RELFdBQVcsVUFBVSxPQUFPLFlBQVk7QUFDdEMsd0JBQVE7QUFBQSxjQUNWLFdBQVcsT0FBTztBQUNoQix3QkFBUTtBQUFBLGNBQ1YsV0FBVyxVQUFVLFNBQVMsYUFBYTtBQUN6Qyx3QkFBUTtBQUFBLGNBQ1Y7QUFFQSxzQkFBUTtBQUFBLHlDQUNxQixhQUFhLGFBQWEsRUFBRSxxQ0FBcUMsSUFBSSxFQUFFLGtCQUFrQixRQUFRLEtBQUssaUJBQWlCLGFBQWEsRUFBRTtBQUFBLCtCQUNySixVQUFVLElBQUk7QUFBQSxrQkFDdEIsS0FBSztBQUFBO0FBQUE7QUFBQSxZQUdiO0FBQ0Esb0JBQVE7QUFBQSx1Q0FDcUIsSUFBSSxvQkFBb0IsT0FBTyxhQUFhLEVBQUUscUNBQXFDLElBQUksRUFBRTtBQUFBO0FBQUE7QUFBQTtBQUFBLFVBSXhIO0FBQ0Esa0JBQVE7QUFBQSxRQUNWO0FBQ0EsZ0JBQVE7QUFBQSxNQUNWO0FBR0EsVUFBSSxJQUFJLFNBQVMsYUFBYTtBQUM1QixnQkFBUTtBQUFBO0FBQUE7QUFBQTtBQUFBLHNDQUl3QixHQUFHLFlBQVksVUFBVSxpQkFBaUIsRUFBRSw0Q0FBNEMsQ0FBQyxTQUFTLGFBQWEsRUFBRTtBQUFBLHNDQUNqSCxHQUFHLFlBQVksU0FBUyxnQkFBZ0IsRUFBRSwyQ0FBMkMsQ0FBQyxTQUFTLGFBQWEsRUFBRTtBQUFBLHNDQUM5RyxHQUFHLFlBQVksUUFBUSxlQUFlLEVBQUUsMENBQTBDLENBQUMsU0FBUyxhQUFhLEVBQUU7QUFBQTtBQUFBO0FBQUE7QUFBQSxNQUk3STtBQUdBLFVBQUksSUFBSSxTQUFTLFNBQVM7QUFDeEIsZ0JBQVE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLHNDQUt3QixHQUFHLGdCQUFnQixVQUFVLGlCQUFpQixFQUFFLDBDQUEwQyxDQUFDLFNBQVMsYUFBYSxFQUFFO0FBQUEsc0NBQ25ILEdBQUcsZ0JBQWdCLFNBQVMsZ0JBQWdCLEVBQUUseUNBQXlDLENBQUMsU0FBUyxhQUFhLEVBQUU7QUFBQTtBQUFBO0FBQUE7QUFBQSxNQUlsSjtBQUdBLFVBQUksSUFBSSxZQUFZO0FBQ2xCLGNBQU0sU0FBUyxHQUFHLFlBQVk7QUFDOUIsZ0JBQVE7QUFBQTtBQUFBO0FBQUEsb0NBR3NCLFNBQVMsaUJBQWlCLEVBQUUsMkJBQTJCLENBQUMsU0FBUyxhQUFhLEVBQUU7QUFBQSxjQUN0RyxTQUFTLHlDQUFzQyxxQ0FBa0M7QUFBQTtBQUFBO0FBQUE7QUFBQSxNQUkzRjtBQUdBLFVBQUksSUFBSSxvQkFBb0IsQ0FBQyxHQUFHLG1CQUFtQjtBQUNqRCxnQkFBUTtBQUFBO0FBQUE7QUFBQSwwREFHNEMsQ0FBQyxVQUFVLEtBQUssSUFBSSxZQUFZLElBQUksYUFBYSxFQUFFO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxNQUt6RztBQUdBLFlBQU0sa0JBQWtCLFNBQ3JCLElBQUksQ0FBQyxPQUFPLEVBQUUsTUFBTSxFQUFFLE1BQU0sUUFBUSxLQUFLLElBQUksZ0JBQWdCLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUMxRSxPQUFPLENBQUMsU0FBUyxLQUFLLFVBQVUsQ0FBQyxLQUFLLE9BQU8sVUFBVTtBQUUxRCxVQUFJLGdCQUFnQixTQUFTLEtBQUssUUFBUTtBQUN4QyxnQkFBUSxxREFBcUQsS0FBSyxJQUFJLGVBQWU7QUFDckYsbUJBQVcsRUFBRSxNQUFNLE9BQU8sS0FBSyxpQkFBaUI7QUFDOUMsY0FBSSxDQUFDLE9BQVE7QUFDYixrQkFBUTtBQUFBLG9FQUNvRCxLQUFLLEVBQUUsS0FBSyxLQUFLLElBQUksbUJBQW1CLElBQUksYUFBYSxFQUFFO0FBQUEsZ0NBQ3BHLE9BQU8sS0FBSztBQUFBO0FBQUE7QUFBQSxRQUdqQztBQUNBLGdCQUFRO0FBQUEsTUFDVjtBQUdBLFlBQU0sV0FBVyxLQUFLLElBQUksWUFBWTtBQUN0QyxjQUFRO0FBQUE7QUFBQSxvQkFFUSxTQUFTLEtBQUs7QUFBQSxtQ0FDQyxTQUFTLFFBQVE7QUFBQTtBQUFBO0FBSWhELFdBQUssZ0JBQWdCLFlBQVk7QUFDakMsV0FBSyxvQkFBb0IsU0FBUztBQUFBLElBQ3BDO0FBQUEsSUFFUSx5QkFBK0I7QUFDckMsWUFBTSxXQUFXLEtBQUssSUFBSSxZQUFZO0FBQ3RDLFlBQU0sZ0JBQWdCLEtBQUssSUFBSSxRQUFRLE9BQU8sQ0FBQyxNQUFNLENBQUMsRUFBRSxVQUFVO0FBQ2xFLFVBQUksT0FBTztBQUFBLDBDQUMyQixTQUFTLEtBQUs7QUFBQSxtQ0FDckIsU0FBUyxLQUFLO0FBQUEsaUNBQ2hCLFNBQVMsUUFBUTtBQUFBO0FBRTlDLFVBQUksY0FBYyxTQUFTLEtBQUssS0FBSyxJQUFJLFVBQVUsUUFBUTtBQUN6RCxnQkFBUTtBQUNSLG1CQUFXLEtBQUssZUFBZTtBQUM3QixnQkFBTSxJQUFJLFlBQVksS0FBSyxDQUFDLE9BQU8sR0FBRyxPQUFPLEVBQUUsTUFBTTtBQUNyRCxnQkFBTSxRQUFRLElBQ1YsR0FBRyxjQUFjLEVBQUUsSUFBSSxFQUFFLElBQUksV0FBTSxjQUFjLEVBQUUsRUFBRSxFQUFFLElBQUksS0FDM0QsRUFBRTtBQUNOLGtCQUFRO0FBQUEsb0VBQ29ELEVBQUUsTUFBTSxLQUFLLEtBQUssSUFBSSxtQkFBbUIsSUFBSSxhQUFhLEVBQUU7QUFBQSxxQkFDM0csS0FBSztBQUFBO0FBQUE7QUFBQSxRQUdwQjtBQUNBLGdCQUFRO0FBQUEsTUFDVjtBQUNBLFdBQUssZ0JBQWdCLFlBQVk7QUFDakMsV0FBSyxvQkFBb0IsRUFBRTtBQUFBLElBQzdCO0FBQUEsSUFFUSxvQkFBb0IsV0FBeUI7QUFDbkQsV0FBSyxnQkFBZ0IsaUJBQW9DLHFCQUFxQixFQUFFLFFBQVEsQ0FBQyxRQUFRO0FBQy9GLFlBQUksaUJBQWlCLFNBQVMsTUFBTTtBQUNsQyxnQkFBTSxTQUFTLElBQUksUUFBUTtBQUMzQixjQUFJLFdBQVcsU0FBUztBQUN0QixrQkFBTSxVQUFVLElBQUksUUFBUSxTQUFTO0FBQ3JDLGtCQUFNLFNBQVMsSUFBSSxRQUFRLFVBQVU7QUFDckMsaUJBQUssSUFBSSxZQUFZLFNBQVMsTUFBTTtBQUFBLFVBQ3RDLFdBQVcsV0FBVyxhQUFhLFdBQVc7QUFDNUMsaUJBQUssSUFBSSxpQkFBaUIsV0FBVyxJQUFJLFFBQVEsR0FBb0I7QUFBQSxVQUN2RSxXQUFXLFdBQVcsV0FBVyxXQUFXO0FBQzFDLGlCQUFLLElBQUksZUFBZSxXQUFXLElBQUksUUFBUSxHQUFrQjtBQUFBLFVBQ25FLFdBQVcsV0FBVyxhQUFhLFdBQVc7QUFDNUMsaUJBQUssSUFBSSxvQkFBb0IsU0FBUztBQUFBLFVBQ3hDLFdBQVcsV0FBVyxVQUFVO0FBQzlCLGlCQUFLLElBQUksY0FBYyxJQUFJLFFBQVEsU0FBUyxFQUFFO0FBQUEsVUFDaEQsV0FBVyxXQUFXLFlBQVksV0FBVztBQUMzQyxpQkFBSyxJQUFJLHNCQUFzQixTQUFTO0FBQUEsVUFDMUMsV0FBVyxXQUFXLFNBQVM7QUFDN0IsaUJBQUssSUFBSSxZQUFZLElBQUksUUFBUSxRQUFRLEVBQUU7QUFBQSxVQUM3QztBQUFBLFFBQ0YsQ0FBQztBQUFBLE1BQ0gsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLG1CQUF5QjtBQUMvQixZQUFNLGVBQWUsS0FBSyxJQUFJLFlBQVksS0FBSyxJQUFJLFFBQVEsQ0FBQztBQUM1RCxXQUFLLFlBQVksY0FBYywwQkFBdUIsS0FBSyxJQUFJLEtBQUs7QUFDcEUsV0FBSyxVQUFVLGNBQWMsR0FBRyxLQUFLLElBQUksa0JBQWtCLENBQUMsTUFBTSxLQUFLLElBQUksWUFBWSxFQUFFLGNBQWM7QUFFdkcsV0FBSyxXQUFXLFlBQVksS0FBSyxJQUFJLFdBQ2xDLElBQUksQ0FBQyxPQUFPLE9BQU8sR0FBRyxJQUFJLE9BQU8sRUFDakMsS0FBSyxFQUFFO0FBRVYsV0FBSyxhQUFhLFlBQVksNEJBQTRCLGFBQWEsS0FBSyxXQUFNLGFBQWEsS0FBSyxlQUFlLGFBQWEsUUFBUTtBQUFBLElBQzFJO0FBQUEsSUFFUSxrQkFBd0I7QUFDOUIsWUFBTSxPQUFPLEtBQUssSUFBSSxZQUFZO0FBQ2xDLFdBQUssVUFBVSxjQUFjLEtBQUssVUFBVSxXQUFNO0FBQ2xELFdBQUssV0FBVyxjQUFjLEtBQUssVUFBVSx5QkFBeUI7QUFDdEUsV0FBSyxTQUFTLGNBQWMsS0FBSyxVQUFVLG9DQUFvQztBQUMvRSxXQUFLLFdBQVcsY0FBYyxLQUFLO0FBRW5DLFdBQUssU0FBUyxZQUFZO0FBQUE7QUFBQTtBQUFBLHFDQUdPLEtBQUssY0FBYyxJQUFJLEtBQUssY0FBYztBQUFBO0FBQUE7QUFBQTtBQUFBLHFDQUkxQyxLQUFLLE9BQU87QUFBQTtBQUFBO0FBQUE7QUFBQSxxQ0FJWixLQUFLLEtBQUs7QUFBQTtBQUFBO0FBQUEsSUFHN0M7QUFBQSxFQUNGOzs7QVIzYkEsTUFBTSxlQUEyQjtBQUFBLElBQy9CLFdBQVc7QUFBQSxJQUNYLFlBQVk7QUFBQSxJQUNaLFdBQVc7QUFBQSxFQUNiO0FBRUEsaUJBQWUsT0FBc0I7QUFFbkMsUUFBSSxTQUFTLE9BQU8sT0FBTztBQUN6QixVQUFJO0FBQ0YsY0FBTSxTQUFTLE1BQU07QUFBQSxNQUN2QixRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFFQSxVQUFNLFFBQVEsSUFBSSxXQUFXO0FBQzdCLFVBQU0sTUFBTSxJQUFJLGdCQUFnQjtBQUVoQyxRQUFJLGFBQWEsTUFBTSxVQUFzQix5QkFBeUIsWUFBWTtBQUNsRixRQUFJLENBQUMsY0FBYyxPQUFPLGVBQWUsVUFBVTtBQUNqRCxtQkFBYSxFQUFFLEdBQUcsYUFBYTtBQUFBLElBQ2pDO0FBRUEsVUFBTSxLQUFLLElBQUksUUFBUSxLQUFLLE9BQU8sVUFBVTtBQUU3QyxRQUFJLEdBQUcsT0FBTyxDQUFDLFNBQVMsTUFBTSxRQUFRLElBQUksQ0FBQztBQUMzQyxRQUFJLEdBQUcsWUFBWSxPQUFPLFlBQVk7QUFDcEMsVUFBSSxTQUFTO0FBQ1gsY0FBTSxPQUFPLElBQUksWUFBWTtBQUM3QixjQUFNLFVBQXNCO0FBQUEsVUFDMUIsV0FBVyxLQUFLLElBQUksV0FBVyxXQUFXLEtBQUssS0FBSztBQUFBLFVBQ3BELFlBQVksS0FBSyxJQUFJLFdBQVcsWUFBWSxLQUFLLEtBQUs7QUFBQSxVQUN0RCxXQUFXLFdBQVcsWUFBWTtBQUFBLFFBQ3BDO0FBQ0EscUJBQWE7QUFDYixXQUFHLGNBQWMsT0FBTztBQUN4QixjQUFNLFVBQVUseUJBQXlCLE9BQU87QUFBQSxNQUNsRDtBQUFBLElBQ0YsQ0FBQztBQUVELFVBQU0sV0FBVyxJQUFJLFNBQVM7QUFDOUIsYUFBUyxlQUFlLEdBQUc7QUFFM0IsVUFBTSxPQUFPLElBQUksZUFBQUMsUUFBTyxLQUFLO0FBQUEsTUFDM0IsTUFBTSxlQUFBQSxRQUFPO0FBQUEsTUFDYixRQUFRO0FBQUEsTUFDUixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLE9BQU8sT0FBTztBQUFBLFFBQ2QsUUFBUSxPQUFPO0FBQUEsTUFDakI7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLGNBQWM7QUFBQSxRQUNkLFdBQVc7QUFBQSxNQUNiO0FBQUEsTUFDQSxPQUFPLENBQUMsUUFBUTtBQUFBLElBQ2xCLENBQUM7QUFHRCxTQUFLLFFBQVEsaUJBQWlCLG9CQUFvQixDQUFDLE9BQU87QUFDeEQsU0FBRyxlQUFlO0FBQUEsSUFDcEIsQ0FBQztBQUdELFdBQU8saUJBQWlCLFdBQVcsQ0FBQyxPQUFPO0FBQ3pDLFVBQUksR0FBRyxTQUFTLFdBQVcsR0FBRyxTQUFTLFNBQVM7QUFDOUMsWUFBSSxJQUFJLFdBQVcsYUFBYSxJQUFJLFVBQVUsUUFBUTtBQUNwRCxhQUFHLGVBQWU7QUFDbEIsZUFBSyxNQUFNLGtCQUFrQjtBQUM3QixjQUFJLGdCQUFnQjtBQUFBLFFBQ3RCLFdBQVcsSUFBSSxXQUFXLGFBQWEsSUFBSSxVQUFVLFFBQVE7QUFDM0QsYUFBRyxlQUFlO0FBQ2xCLGNBQUksa0JBQWtCO0FBQUEsUUFDeEI7QUFBQSxNQUNGLFdBQVcsR0FBRyxTQUFTLFFBQVE7QUFDN0IsY0FBTSxXQUFXO0FBQ2pCLFdBQUcsT0FBTztBQUFBLE1BQ1o7QUFBQSxJQUNGLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sSUFBSSxZQUFZO0FBQUEsTUFDekI7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxTQUFTLElBQUk7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLE1BQU0sQ0FBQztBQUN0RCxpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLE1BQU07QUFBQSxRQUNqQjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFNBQVM7QUFBQSxNQUNmO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxTQUFTO0FBQUEsTUFDZjtBQUFBLE1BQ0EsWUFBWTtBQUNWLFlBQUksaUJBQWlCO0FBQUEsTUFDdkI7QUFBQSxNQUNBLGNBQWMsV0FBMEI7QUFDdEMsWUFBSSxjQUFjLFNBQVM7QUFBQSxNQUM3QjtBQUFBLE1BQ0Esa0JBQWtCO0FBQ2hCLFlBQUksZ0JBQWdCO0FBQUEsTUFDdEI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJ3aW5kb3ciLCAiUGhhc2VyIl0KfQo=
