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

  // ../tmp/pf-build-phaser-shim-2q4v5M/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-2q4v5M/phaser-global-shim.cjs"(exports, module) {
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

  // src/data.ts
  var RATIFICATION_TARGET = 9;
  var CONCERNS = {
    standing_armies: {
      id: "standing_armies",
      label: "Standing Armies",
      shortLabel: "Standing Armies",
      delegateQuote: "\u201CWill a peacetime national army threaten citizens\u2019 liberties, or can Congress keep the military under civilian control?\u201D",
      hint: "Match with Defense/Militia essays or a Bill of Rights safeguard."
    },
    federal_supremacy: {
      id: "federal_supremacy",
      label: "Federal Supremacy",
      shortLabel: "Federal Supremacy",
      delegateQuote: "\u201CIf national law is supreme, what protects state sovereignty and local self-government from being swallowed?\u201D",
      hint: "Match with Divided Powers or State Sovereignty broadsides."
    },
    press_freedom: {
      id: "press_freedom",
      label: "Press Freedom",
      shortLabel: "Press Freedom",
      delegateQuote: "\u201CThe Constitution contains no explicit guarantee for a free press or open public speech!\u201D",
      hint: "Match with Press Freedom essays and address liberty objections."
    },
    executive_power: {
      id: "executive_power",
      label: "Executive Power",
      shortLabel: "Executive Power",
      delegateQuote: "\u201CDoes a single President risk becoming an elected monarch without strict constitutional checks?\u201D",
      hint: "Match with Checks & Balances or Term/Veto Limit broadsides."
    },
    trial_by_jury: {
      id: "trial_by_jury",
      label: "Trial by Jury",
      shortLabel: "Trial by Jury",
      delegateQuote: "\u201CCitizens fear distant federal courts stripping away local civil jury trials and due process.\u201D",
      hint: "Match with Judicial Safeguards or Jury Rights broadsides."
    },
    taxation_commerce: {
      id: "taxation_commerce",
      label: "Taxation & Commerce",
      shortLabel: "Tax & Commerce",
      delegateQuote: "\u201CCan a unified Congress settle war debts and trade disputes without imposing oppressive taxes on farmers?\u201D",
      hint: "Match with Unified Commerce or Tax Accountability broadsides."
    }
  };
  var STATE_CONVENTIONS = [
    {
      id: "DE",
      name: "Delaware",
      abbr: "DE",
      date: "Dec 1787",
      startSupport: 65,
      rounds: 2,
      libertyObjections: 0,
      concerns: ["taxation_commerce", "federal_supremacy"],
      flavor: "Small trading state eager for unified commerce and equal Senate representation."
    },
    {
      id: "PA",
      name: "Pennsylvania",
      abbr: "PA",
      date: "Dec 1787",
      startSupport: 54,
      rounds: 2,
      libertyObjections: 1,
      concerns: ["federal_supremacy", "press_freedom"],
      flavor: "Fierce pamphlet debates between Philadelphia merchants and backcountry delegates."
    },
    {
      id: "CT",
      name: "Connecticut",
      abbr: "CT",
      date: "Jan 1788",
      startSupport: 58,
      rounds: 2,
      libertyObjections: 0,
      concerns: ["taxation_commerce", "executive_power"],
      flavor: "Seeking relief from neighboring state tariffs through national trade rules."
    },
    {
      id: "GA",
      name: "Georgia",
      abbr: "GA",
      date: "Jan 1788",
      startSupport: 60,
      rounds: 2,
      libertyObjections: 0,
      concerns: ["standing_armies", "federal_supremacy"],
      flavor: "Frontier settlements seek a coordinated national defense."
    },
    {
      id: "MA",
      name: "Massachusetts",
      abbr: "MA",
      date: "Feb 1788",
      startSupport: 42,
      rounds: 3,
      libertyObjections: 2,
      concerns: ["standing_armies", "trial_by_jury", "press_freedom"],
      flavor: "Closely divided convention\u2014delegates demand recommended liberty amendments!"
    },
    {
      id: "MD",
      name: "Maryland",
      abbr: "MD",
      date: "Apr 1788",
      startSupport: 50,
      rounds: 2,
      libertyObjections: 1,
      concerns: ["trial_by_jury", "taxation_commerce"],
      flavor: "Chesapeake planters weigh court protections against commercial stability."
    },
    {
      id: "SC",
      name: "South Carolina",
      abbr: "SC",
      date: "May 1788",
      startSupport: 48,
      rounds: 2,
      libertyObjections: 1,
      concerns: ["executive_power", "federal_supremacy"],
      flavor: "Delegates scrutinize executive authority and state autonomy."
    },
    {
      id: "NH",
      name: "New Hampshire",
      abbr: "NH",
      date: "Jun 1788",
      startSupport: 44,
      rounds: 3,
      libertyObjections: 2,
      concerns: ["press_freedom", "standing_armies", "taxation_commerce"],
      flavor: "Pivotal ninth-state contender\u2014liberty objections must be answered to avoid deadlock."
    },
    {
      id: "VA",
      name: "Virginia",
      abbr: "VA",
      date: "Jun 1788",
      startSupport: 36,
      rounds: 3,
      libertyObjections: 3,
      concerns: ["federal_supremacy", "trial_by_jury", "press_freedom"],
      flavor: "The largest state! Intense Anti-Federalist opposition demands a Bill of Rights compromise."
    },
    {
      id: "NY",
      name: "New York",
      abbr: "NY",
      date: "Jul 1788",
      startSupport: 34,
      rounds: 3,
      libertyObjections: 3,
      concerns: ["executive_power", "standing_armies", "federal_supremacy"],
      flavor: "Heart of the Federalist essay campaign\u2014only balanced persuasion and liberty pledges can win."
    },
    {
      id: "NC",
      name: "North Carolina",
      abbr: "NC",
      date: "Aug 1788",
      startSupport: 32,
      rounds: 3,
      libertyObjections: 3,
      concerns: ["press_freedom", "trial_by_jury", "standing_armies"],
      flavor: "Firmly refuses ratification until explicit individual rights are pledged."
    }
  ];
  var BROADSIDE_CATALOG = [
    // Federalist Essays (6 — one primary per concern)
    {
      id: "fed_defense",
      type: "federalist",
      editionTag: "FEDERALIST ESSAY",
      title: "Civilian Control of Arms",
      concernId: "standing_armies",
      summary: "Congress limits military funding to two-year terms, keeping armed forces answerable to the people.",
      baseSwing: 36,
      libertyRelief: 0,
      subBonus: 15
    },
    {
      id: "fed_union",
      type: "federalist",
      editionTag: "FEDERALIST ESSAY",
      title: "Compound Republic",
      concernId: "federal_supremacy",
      summary: "Enumerated national powers leave local laws and reserved authority firmly in state hands.",
      baseSwing: 36,
      libertyRelief: 0,
      subBonus: 15
    },
    {
      id: "fed_press",
      type: "federalist",
      editionTag: "FEDERALIST ESSAY",
      title: "Public Opinion & Free Press",
      concernId: "press_freedom",
      summary: "An open republic with no power granted to censor printers relies on watchful citizens.",
      baseSwing: 34,
      libertyRelief: 0,
      subBonus: 15
    },
    {
      id: "fed_checks",
      type: "federalist",
      editionTag: "FEDERALIST ESSAY",
      title: "Checks & Balances",
      concernId: "executive_power",
      summary: "Ambition counteracts ambition: veto overrides, Senate consent, and impeachment restrain the President.",
      baseSwing: 38,
      libertyRelief: 0,
      subBonus: 15
    },
    {
      id: "fed_courts",
      type: "federalist",
      editionTag: "FEDERALIST ESSAY",
      title: "Independent Judiciary",
      concernId: "trial_by_jury",
      summary: "Constitutional courts uphold criminal jury trials and guard citizens from legislative overreach.",
      baseSwing: 36,
      libertyRelief: 0,
      subBonus: 15
    },
    {
      id: "fed_commerce",
      type: "federalist",
      editionTag: "FEDERALIST ESSAY",
      title: "Unified Trade & Credit",
      concernId: "taxation_commerce",
      summary: "One national tariff ends interstate trade wars, pays war debts, and revives colonial harbors.",
      baseSwing: 38,
      libertyRelief: 0,
      subBonus: 15
    },
    // Anti-Federalist Critiques (6 — one primary per concern, relieve Liberty Objections!)
    {
      id: "anti_militia",
      type: "antifederalist",
      editionTag: "ANTI-FEDERALIST CRITIQUE",
      title: "Guard Against Standing Armies",
      concernId: "standing_armies",
      summary: "Demands strict peacetime army bans and explicit protection for citizen militias.",
      baseSwing: 24,
      libertyRelief: 2,
      subBonus: 18
    },
    {
      id: "anti_states",
      type: "antifederalist",
      editionTag: "ANTI-FEDERALIST CRITIQUE",
      title: "Defend State Sovereignty",
      concernId: "federal_supremacy",
      summary: "Insists all powers not expressly delegated remain with the states and the people.",
      baseSwing: 24,
      libertyRelief: 2,
      subBonus: 18
    },
    {
      id: "anti_press",
      type: "antifederalist",
      editionTag: "ANTI-FEDERALIST CRITIQUE",
      title: "Charter for a Free Press",
      concernId: "press_freedom",
      summary: "Calls for written guarantees of speech, assembly, and uncensored colonial newspapers.",
      baseSwing: 24,
      libertyRelief: 2,
      subBonus: 20
    },
    {
      id: "anti_exec",
      type: "antifederalist",
      editionTag: "ANTI-FEDERALIST CRITIQUE",
      title: "Restrain the Chief Magistrate",
      concernId: "executive_power",
      summary: "Warns against unchecked pardons and perpetual re-election without clear constitutional bounds.",
      baseSwing: 24,
      libertyRelief: 2,
      subBonus: 18
    },
    {
      id: "anti_jury",
      type: "antifederalist",
      editionTag: "ANTI-FEDERALIST CRITIQUE",
      title: "Right to Local Jury Trials",
      concernId: "trial_by_jury",
      summary: "Demands guaranteed civil and criminal juries in the citizen\u2019s own vicinage.",
      baseSwing: 24,
      libertyRelief: 2,
      subBonus: 18
    },
    {
      id: "anti_tax",
      type: "antifederalist",
      editionTag: "ANTI-FEDERALIST CRITIQUE",
      title: "Fair Limits on Federal Taxes",
      concernId: "taxation_commerce",
      summary: "Calls for transparent representation before direct taxes fall on rural households.",
      baseSwing: 24,
      libertyRelief: 2,
      subBonus: 18
    }
  ];

  // src/engine.ts
  var RatificationEngine = class extends eventemitter3_default {
    state;
    cardSeq = 1;
    rngSeed = 1787;
    constructor(initialBestScore = 0) {
      super();
      this.state = this.createInitialState(initialBestScore);
    }
    nextRand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    createInitialState(bestScore) {
      const states = STATE_CONVENTIONS.map((cfg, idx) => ({
        id: cfg.id,
        name: cfg.name,
        abbr: cfg.abbr,
        date: cfg.date,
        status: idx === 0 ? "active" : "pending",
        support: cfg.startSupport,
        roundsLeft: cfg.rounds,
        maxRounds: cfg.rounds,
        libertyObjections: cfg.libertyObjections,
        concerns: [...cfg.concerns],
        activeConcernIndex: 0,
        flavor: cfg.flavor,
        subDriveUsed: false
      }));
      return {
        screen: "title",
        victory: false,
        lossReason: null,
        score: 0,
        bestScore,
        ratifiedCount: 0,
        deadlockedCount: 0,
        ratificationTarget: RATIFICATION_TARGET,
        subscriptions: 100,
        maxSubscriptions: 200,
        ink: 4,
        maxInk: 5,
        typeMetal: 4,
        maxTypeMetal: 5,
        shortage: null,
        activeStateIndex: 0,
        states,
        hand: [],
        placedCardUid: null,
        billOfRightsAttached: false,
        lastResult: null,
        turnCount: 0,
        editionsPublished: 0,
        protestsActive: false,
        paused: false
      };
    }
    setBestScore(best) {
      if (best > this.state.bestScore) {
        this.state.bestScore = best;
        this.emit("change", this.state);
      }
    }
    getActiveState() {
      if (this.state.activeStateIndex < 0 || this.state.activeStateIndex >= this.state.states.length) {
        return null;
      }
      return this.state.states[this.state.activeStateIndex];
    }
    getActiveConcern() {
      const st = this.getActiveState();
      if (!st) return null;
      return st.concerns[st.activeConcernIndex % st.concerns.length];
    }
    startNewGame() {
      const best = this.state.bestScore;
      this.rngSeed = 1787 + Math.floor(Math.random() * 900);
      this.cardSeq = 1;
      this.state = this.createInitialState(best);
      this.state.screen = "playing";
      this.drawHandForActiveState();
      this.emit("change", this.state);
    }
    returnToTitle() {
      const best = this.state.bestScore;
      this.state = this.createInitialState(best);
      this.state.screen = "title";
      this.emit("change", this.state);
    }
    makeCardInstance(template) {
      return {
        ...template,
        uid: `card_${this.cardSeq++}`
      };
    }
    drawHandForActiveState() {
      const concern = this.getActiveConcern();
      if (!concern) {
        this.state.hand = [];
        return;
      }
      const fedMatch = BROADSIDE_CATALOG.find((c) => c.type === "federalist" && c.concernId === concern);
      const antiMatch = BROADSIDE_CATALOG.find((c) => c.type === "antifederalist" && c.concernId === concern);
      const otherFeds = BROADSIDE_CATALOG.filter((c) => c.type === "federalist" && c.concernId !== concern);
      const otherAntis = BROADSIDE_CATALOG.filter((c) => c.type === "antifederalist" && c.concernId !== concern);
      const distractorFed = otherFeds[Math.floor(this.nextRand() * otherFeds.length)];
      const distractorAnti = otherAntis[Math.floor(this.nextRand() * otherAntis.length)];
      const picked = [fedMatch, antiMatch, distractorFed, distractorAnti].map(
        (t) => this.makeCardInstance(t)
      );
      for (let i = picked.length - 1; i > 0; i--) {
        const j = Math.floor(this.nextRand() * (i + 1));
        [picked[i], picked[j]] = [picked[j], picked[i]];
      }
      this.state.hand = picked;
      this.state.placedCardUid = null;
      this.state.billOfRightsAttached = false;
    }
    placeCard(uid) {
      if (this.state.screen !== "playing" || this.state.paused) return;
      if (uid === null) {
        this.state.placedCardUid = null;
        this.emit("change", this.state);
        return;
      }
      const card = this.state.hand.find((c) => c.uid === uid);
      if (!card) return;
      this.state.placedCardUid = uid;
      this.emit("card_placed", card);
      this.emit("change", this.state);
    }
    getPlacedCard() {
      if (!this.state.placedCardUid) return null;
      return this.state.hand.find((c) => c.uid === this.state.placedCardUid) || null;
    }
    canAffordBillOfRights() {
      return this.state.ink >= 2 && this.state.typeMetal >= 1 || this.state.ink >= 1 && this.state.typeMetal >= 1 && this.state.subscriptions >= 25;
    }
    toggleBillOfRights() {
      if (this.state.screen !== "playing" || this.state.paused) return false;
      if (!this.state.billOfRightsAttached && !this.canAffordBillOfRights()) {
        return false;
      }
      this.state.billOfRightsAttached = !this.state.billOfRightsAttached;
      this.emit("wax_toggled", this.state.billOfRightsAttached);
      this.emit("change", this.state);
      return true;
    }
    canPublish() {
      if (this.state.screen !== "playing") return { ok: false, reason: "Press closed" };
      if (!this.state.placedCardUid) return { ok: false, reason: "Place a broadside first" };
      if (this.state.ink < 1) return { ok: false, reason: "Out of Ink! Dispatch a Courier." };
      if (this.state.typeMetal < 1) return { ok: false, reason: "Out of Lead Type! Dispatch a Courier." };
      return { ok: true };
    }
    publishPlacedCard() {
      const check = this.canPublish();
      if (!check.ok) return null;
      const st = this.getActiveState();
      const card = this.getPlacedCard();
      const activeConcern = this.getActiveConcern();
      if (!st || !card || !activeConcern) return null;
      const useBoR = this.state.billOfRightsAttached;
      this.state.ink = Math.max(0, this.state.ink - 1);
      this.state.typeMetal = Math.max(0, this.state.typeMetal - 1);
      let borSubCost = 0;
      if (useBoR) {
        if (this.state.ink >= 1) {
          this.state.ink -= 1;
        } else {
          borSubCost = 20;
        }
      }
      const isMatch = card.concernId === activeConcern;
      const highLibertyPressure = st.libertyObjections >= 2;
      let outcome = "solid";
      let supportDelta = 0;
      let subsDelta = -borSubCost;
      let libertyDelta = 0;
      let headline = "";
      let detail = "";
      let shortageTriggered = null;
      if (!isMatch) {
        outcome = "backlash";
        supportDelta = useBoR ? 4 : -8;
        subsDelta -= 24;
        this.state.protestsActive = true;
        shortageTriggered = this.state.turnCount % 2 === 0 ? "ink" : "type";
        this.state.shortage = shortageTriggered;
        if (shortageTriggered === "ink") {
          this.state.ink = Math.max(0, this.state.ink - 1);
        } else {
          this.state.typeMetal = Math.max(0, this.state.typeMetal - 1);
        }
        headline = `PUBLIC BACKLASH IN ${st.name.toUpperCase()}!`;
        detail = `Delegates wanted ${CONCERNS[activeConcern].label}, not ${CONCERNS[card.concernId].label}. Local protests disrupt ${shortageTriggered === "ink" ? "ink" : "lead type"} shipments!`;
      } else if (card.type === "federalist" && highLibertyPressure && !useBoR) {
        outcome = "stall";
        supportDelta = 10;
        subsDelta -= 12;
        this.state.protestsActive = true;
        headline = `LIBERTY STALL IN ${st.name.toUpperCase()}!`;
        detail = `Anti-Federalists block the vote! Stamp the Bill of Rights Compromise or publish a Liberty Critique to break the stall.`;
      } else {
        this.state.protestsActive = false;
        this.state.shortage = null;
        supportDelta = card.baseSwing;
        subsDelta += card.subBonus;
        if (card.type === "antifederalist") {
          const relief = Math.min(st.libertyObjections, card.libertyRelief);
          libertyDelta = -relief;
          st.libertyObjections = Math.max(0, st.libertyObjections - relief);
          if (relief > 0) {
            supportDelta += 12;
            outcome = "triumph";
            headline = `LIBERTY OBJECTIONS EASED IN ${st.name.toUpperCase()}!`;
            detail = `Balanced press wins skeptical delegates (+${supportDelta}% Ratification, -${relief} Liberty Objection).`;
          } else {
            outcome = "solid";
            headline = `CRITIQUE PUBLISHED IN ${st.name.toUpperCase()}`;
            detail = `Readers appreciate open debate on ${CONCERNS[activeConcern].label} (+${supportDelta}% Ratification).`;
          }
        } else {
          outcome = "triumph";
          headline = `FEDERALIST DISPATCH SWAYS ${st.name.toUpperCase()}!`;
          detail = `Persuasive argument on ${CONCERNS[activeConcern].label} surges ratification (+${supportDelta}%).`;
        }
        if (useBoR) {
          const hadLiberty = st.libertyObjections > 0;
          const cleared = st.libertyObjections;
          libertyDelta -= cleared;
          st.libertyObjections = 0;
          const borBonus = hadLiberty ? 28 : 14;
          supportDelta += borBonus;
          subsDelta += 10;
          outcome = "triumph";
          headline = `BILL OF RIGHTS COMPROMISE SWEEPS ${st.name.toUpperCase()}!`;
          detail = hadLiberty ? `Explicit liberty amendments unite both factions (+${supportDelta}% Ratification, Objections Cleared!).` : `Constitutional safeguard pledge boosts trust (+${supportDelta}% Ratification).`;
        }
      }
      st.support = Math.max(0, Math.min(100, st.support + supportDelta));
      st.roundsLeft = Math.max(0, st.roundsLeft - 1);
      this.state.subscriptions = Math.max(
        0,
        Math.min(this.state.maxSubscriptions, this.state.subscriptions + subsDelta)
      );
      this.state.turnCount += 1;
      this.state.editionsPublished += 1;
      if (outcome === "triumph") {
        this.state.score += 120 + (useBoR ? 60 : 0);
      } else if (outcome === "solid") {
        this.state.score += 75;
      } else if (outcome === "stall") {
        this.state.score += 20;
      }
      let stateChanged;
      if (st.support >= 100) {
        st.status = "ratified";
        this.state.ratifiedCount += 1;
        this.state.score += 250 + st.roundsLeft * 50;
        this.state.ink = Math.min(this.state.maxInk, this.state.ink + 1);
        this.state.typeMetal = Math.min(this.state.maxTypeMetal, this.state.typeMetal + 1);
        stateChanged = "ratified";
        headline = `${st.name.toUpperCase()} RATIFIES THE CONSTITUTION!`;
        detail = `${this.state.ratifiedCount} of ${this.state.ratificationTarget} states secured. Fresh ink & type arrive for the next convention.`;
      } else if (st.roundsLeft <= 0) {
        st.status = "deadlocked";
        this.state.deadlockedCount += 1;
        this.state.subscriptions = Math.max(0, this.state.subscriptions - 15);
        stateChanged = "deadlocked";
        headline = `${st.name.toUpperCase()} CONVENTION DEADLOCKS!`;
        detail = `Ratification stalled at ${st.support}%. The press moves on to the next pivotal state.`;
      } else {
        st.activeConcernIndex = (st.activeConcernIndex + 1) % st.concerns.length;
      }
      const result = {
        outcome,
        headline,
        detail,
        supportDelta,
        subsDelta,
        libertyDelta,
        stateChanged,
        shortageTriggered,
        usedBillOfRights: useBoR
      };
      this.state.lastResult = result;
      this.emit("published", result, card);
      if (outcome === "backlash") {
        this.emit("backlash", shortageTriggered);
      }
      if (stateChanged === "ratified") {
        this.emit("state_ratified", st.name, this.state.ratifiedCount);
      } else if (stateChanged === "deadlocked") {
        this.emit("state_deadlocked", st.name);
      }
      this.evaluateCampaignProgress(stateChanged !== void 0);
      this.emit("change", this.state);
      return result;
    }
    evaluateCampaignProgress(stateFinished) {
      if (this.state.ratifiedCount >= this.state.ratificationTarget) {
        this.state.screen = "gameover";
        this.state.victory = true;
        this.state.score += this.state.subscriptions * 4;
        if (this.state.score > this.state.bestScore) {
          this.state.bestScore = this.state.score;
        }
        this.emit("gameover", true, this.state.score);
        return;
      }
      if (this.state.subscriptions <= 0) {
        this.state.screen = "gameover";
        this.state.victory = false;
        this.state.lossReason = "Your newspaper ran out of subscriptions after mounting public backlash and had to close its doors.";
        if (this.state.score > this.state.bestScore) {
          this.state.bestScore = this.state.score;
        }
        this.emit("gameover", false, this.state.score);
        return;
      }
      if (stateFinished) {
        const nextIdx = this.state.states.findIndex((s) => s.status === "pending");
        const remainingPending = this.state.states.filter((s) => s.status === "pending").length;
        if (nextIdx === -1 || this.state.ratifiedCount + remainingPending < this.state.ratificationTarget) {
          this.state.screen = "gameover";
          this.state.victory = false;
          this.state.lossReason = `Too many pivotal state conventions deadlocked (${this.state.ratifiedCount} of ${this.state.ratificationTarget} ratified). The Union fell short of the 9-state threshold.`;
          if (this.state.score > this.state.bestScore) {
            this.state.bestScore = this.state.score;
          }
          this.emit("gameover", false, this.state.score);
          return;
        }
        this.state.activeStateIndex = nextIdx;
        this.state.states[nextIdx].status = "active";
        this.state.protestsActive = false;
        this.state.shortage = null;
      }
      this.drawHandForActiveState();
    }
    dispatchCourier() {
      if (this.state.screen !== "playing" || this.state.paused) return false;
      if (this.state.subscriptions < 15) return false;
      if (this.state.ink >= this.state.maxInk && this.state.typeMetal >= this.state.maxTypeMetal && !this.state.shortage) {
        return false;
      }
      this.state.subscriptions = Math.max(0, this.state.subscriptions - 15);
      this.state.ink = Math.min(this.state.maxInk, this.state.ink + 2);
      this.state.typeMetal = Math.min(this.state.maxTypeMetal, this.state.typeMetal + 2);
      this.state.shortage = null;
      this.state.protestsActive = false;
      this.state.lastResult = {
        outcome: "solid",
        headline: "COURIER DELIVERED FRESH SUPPLIES!",
        detail: "Swift post riders restocked +2 Ink and +2 Lead Type (-15 Subscriptions).",
        supportDelta: 0,
        subsDelta: -15,
        libertyDelta: 0,
        usedBillOfRights: false
      };
      this.emit("courier_dispatched");
      this.emit("change", this.state);
      return true;
    }
    runSubscriptionDrive() {
      if (this.state.screen !== "playing" || this.state.paused) return false;
      const st = this.getActiveState();
      if (!st || st.subDriveUsed) return false;
      if (this.state.ink < 1) return false;
      this.state.ink -= 1;
      st.subDriveUsed = true;
      this.state.subscriptions = Math.min(this.state.maxSubscriptions, this.state.subscriptions + 30);
      this.state.lastResult = {
        outcome: "solid",
        headline: "SUBSCRIPTION DRIVE SUCCEEDS!",
        detail: `Town criers sold special colonial almanacs across ${st.name} (+30 Subscriptions, -1 Ink).`,
        supportDelta: 0,
        subsDelta: 30,
        libertyDelta: 0,
        usedBillOfRights: false
      };
      this.emit("sub_drive");
      this.emit("change", this.state);
      return true;
    }
    setPaused(paused) {
      this.state.paused = paused;
      this.emit("change", this.state);
    }
  };

  // src/phaserScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser.default.Textures.WrapMode.REPEAT && f?.u0 === 0 && f?.v0 === 1 && f?.u1 === 1 && f?.v1 === 0;
      if (submitter._renderOptions) {
        submitter._renderOptions.wrapFrame = !hwRepeat;
      }
      if (hwRepeat && this.uvMatrix?.quad) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  var CounterScene = class extends import_phaser.default.Scene {
    engine;
    woodBg;
    vignette;
    candleGlow;
    inkwell;
    typeTray;
    gavel;
    courierPouch;
    pressStamp;
    waxSeal;
    dustMotes = [];
    pressRestPos = { x: 0, y: 0 };
    waxRestPos = { x: 0, y: 0 };
    pressBedPos = { x: 0, y: 0 };
    onResizeBound;
    unsubscribers = [];
    simTime = 0;
    constructor(engine) {
      super({ key: "CounterScene" });
      this.engine = engine;
    }
    preload() {
      this.load.image("counter_wood", "assets/backgrounds/counter_wood.png");
      this.load.image("inkwell_quill", "assets/sprites/inkwell_quill.png");
      this.load.image("press_stamp", "assets/sprites/press_stamp.png");
      this.load.image("wax_seal", "assets/sprites/wax_seal.png");
      this.load.image("type_tray", "assets/sprites/type_tray.png");
      this.load.image("gavel", "assets/sprites/gavel.png");
      this.load.image("courier_pouch", "assets/sprites/courier_pouch.png");
    }
    create() {
      this.dustMotes = [];
      this.unsubscribers = [];
      const w = this.scale.width;
      const h = this.scale.height;
      this.woodBg = this.add.tileSprite(w / 2, h / 2, w, h, "counter_wood");
      this.woodBg.setOrigin(0.5, 0.5);
      this.woodBg.setDepth(0);
      this.candleGlow = this.add.circle(w * 0.45, h * 0.32, Math.max(w, h) * 0.48, 16765578, 0.08);
      this.candleGlow.setBlendMode(import_phaser.default.BlendModes.ADD);
      this.candleGlow.setDepth(1);
      this.vignette = this.add.graphics();
      this.vignette.setDepth(2);
      this.inkwell = this.add.image(0, 0, "inkwell_quill").setDepth(4).setAlpha(0.95);
      this.typeTray = this.add.image(0, 0, "type_tray").setDepth(4).setAlpha(0.95);
      this.gavel = this.add.image(0, 0, "gavel").setDepth(4).setAlpha(0.92);
      this.courierPouch = this.add.image(0, 0, "courier_pouch").setDepth(4).setAlpha(0.92);
      this.waxSeal = this.add.image(0, 0, "wax_seal").setDepth(6).setAlpha(0.96);
      this.pressStamp = this.add.image(0, 0, "press_stamp").setDepth(8).setAlpha(0.98);
      for (let i = 0; i < 18; i++) {
        const mote = this.add.circle(
          import_phaser.default.Math.Between(0, Math.max(1, Math.floor(w))),
          import_phaser.default.Math.Between(0, Math.max(1, Math.floor(h))),
          import_phaser.default.Math.FloatBetween(1.2, 2.8),
          16245685,
          import_phaser.default.Math.FloatBetween(0.12, 0.34)
        );
        mote.setDepth(3);
        this.dustMotes.push({
          obj: mote,
          vx: import_phaser.default.Math.FloatBetween(-6, 8),
          vy: import_phaser.default.Math.FloatBetween(-9, -3),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      if (!this.textures.exists("ink_drop")) {
        const gfx = this.make.graphics({ x: 0, y: 0 });
        gfx.fillStyle(16777215, 1);
        gfx.fillCircle(6, 6, 5);
        gfx.generateTexture("ink_drop", 12, 12);
        gfx.destroy();
      }
      this.layoutProps(w, h);
      this.onResizeBound = (gameSize) => {
        this.layoutProps(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      const onPublished = (result) => this.animatePressSlam(result);
      const onWax = (attached) => this.animateWaxSeal(attached);
      const onRatified = () => this.animateGavelCelebration();
      const onBacklash = () => this.animateBacklashShake();
      const onCourier = () => this.animateCourierArrival();
      this.engine.on("published", onPublished);
      this.engine.on("wax_toggled", onWax);
      this.engine.on("state_ratified", onRatified);
      this.engine.on("backlash", onBacklash);
      this.engine.on("courier_dispatched", onCourier);
      this.unsubscribers.push(
        () => this.engine.off("published", onPublished),
        () => this.engine.off("wax_toggled", onWax),
        () => this.engine.off("state_ratified", onRatified),
        () => this.engine.off("backlash", onBacklash),
        () => this.engine.off("courier_dispatched", onCourier)
      );
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
        this.unsubscribers.forEach((fn) => fn());
        this.unsubscribers = [];
      });
    }
    layoutProps(w, h) {
      if (this.woodBg) {
        this.woodBg.setPosition(w / 2, h / 2);
        this.woodBg.setSize(w, h);
      }
      if (this.candleGlow) {
        this.candleGlow.setPosition(w * 0.48, h * 0.34);
        this.candleGlow.setRadius(Math.max(w, h) * 0.45);
      }
      if (this.vignette) {
        this.vignette.clear();
        this.vignette.fillStyle(1444869, 0.36);
        this.vignette.fillRect(0, 0, w, Math.max(24, h * 0.06));
        this.vignette.fillRect(0, h - Math.max(24, h * 0.06), w, Math.max(24, h * 0.06));
        this.vignette.fillRect(0, 0, Math.max(20, w * 0.04), h);
        this.vignette.fillRect(w - Math.max(20, w * 0.04), 0, Math.max(20, w * 0.04), h);
      }
      const compact = h < 500 || w < 860;
      const propScale = compact ? 0.28 : 0.44;
      this.pressBedPos = { x: w * 0.67, y: h * 0.46 };
      if (this.gavel) {
        this.gavel.setPosition(w * 0.055, h * 0.24).setScale(propScale * 0.92).setAngle(-18);
      }
      if (this.inkwell) {
        this.inkwell.setPosition(w * 0.055, h * 0.54).setScale(propScale * 0.95).setAngle(8);
      }
      if (this.typeTray) {
        this.typeTray.setPosition(w * 0.945, h * 0.23).setScale(propScale * 0.72).setAngle(90);
      }
      if (this.courierPouch) {
        this.courierPouch.setPosition(w * 0.945, h * 0.56).setScale(propScale * 0.88).setAngle(-12);
      }
      this.pressRestPos = { x: w * 0.935, y: h * 0.41 };
      if (this.pressStamp) {
        this.pressStamp.setPosition(this.pressRestPos.x, this.pressRestPos.y).setScale(propScale * 0.65).setAngle(4);
      }
      this.waxRestPos = { x: w * 0.055, y: h * 0.39 };
      if (this.waxSeal) {
        this.waxSeal.setPosition(this.waxRestPos.x, this.waxRestPos.y).setScale(propScale * 0.68).setAngle(-6);
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      this.stepVisuals(dt);
    }
    stepVisuals(dt) {
      this.simTime += dt;
      const w = this.scale.width;
      const h = this.scale.height;
      if (this.candleGlow) {
        this.candleGlow.setAlpha(0.075 + Math.sin(this.simTime * 3.1) * 0.015);
      }
      for (const m of this.dustMotes) {
        m.obj.x += (m.vx + Math.sin(this.simTime * 0.8 + m.phase) * 4) * dt;
        m.obj.y += m.vy * dt;
        if (m.obj.y < -6) {
          m.obj.y = h + 6;
          m.obj.x = import_phaser.default.Math.Between(0, Math.max(1, Math.floor(w)));
        }
        if (m.obj.x < -6) m.obj.x = w + 6;
        if (m.obj.x > w + 6) m.obj.x = -6;
      }
    }
    spawnBurst(x, y, tint, count, speed = 150) {
      for (let i = 0; i < count; i++) {
        const p = this.add.image(x, y, "ink_drop").setTint(tint).setDepth(12);
        const angle = import_phaser.default.Math.FloatBetween(0, Math.PI * 2);
        const dist = import_phaser.default.Math.FloatBetween(speed * 0.35, speed);
        const size = import_phaser.default.Math.FloatBetween(0.45, 1.35);
        p.setScale(size);
        this.tweens.add({
          targets: p,
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist,
          alpha: 0,
          scale: 0.1,
          duration: import_phaser.default.Math.Between(360, 680),
          ease: "Cubic.easeOut",
          onComplete: () => p.destroy()
        });
      }
    }
    animatePressSlam(result) {
      if (!this.pressStamp) return;
      this.tweens.killTweensOf(this.pressStamp);
      const baseScale = this.pressStamp.scaleX;
      this.tweens.add({
        targets: this.pressStamp,
        x: this.pressBedPos.x,
        y: this.pressBedPos.y,
        scale: baseScale * 1.32,
        angle: 0,
        duration: 150,
        ease: "Cubic.easeIn",
        onComplete: () => {
          if (!this.pressStamp) return;
          this.cameras.main.shake(140, result.outcome === "backlash" ? 8e-3 : 4e-3);
          const tint = result.outcome === "backlash" ? 11019300 : result.usedBillOfRights ? 13935672 : 1914199;
          this.spawnBurst(this.pressBedPos.x, this.pressBedPos.y, tint, 18, 170);
          this.tweens.add({
            targets: this.pressStamp,
            scale: baseScale * 0.92,
            duration: 75,
            yoyo: true,
            onComplete: () => {
              if (!this.pressStamp) return;
              this.tweens.add({
                targets: this.pressStamp,
                x: this.pressRestPos.x,
                y: this.pressRestPos.y,
                scale: baseScale,
                angle: 4,
                duration: 280,
                ease: "Back.easeOut"
              });
            }
          });
        }
      });
    }
    animateWaxSeal(attached) {
      if (!this.waxSeal) return;
      this.tweens.killTweensOf(this.waxSeal);
      const baseScale = this.scale.height < 500 || this.scale.width < 860 ? 0.28 * 0.68 : 0.44 * 0.68;
      if (attached) {
        this.spawnBurst(this.waxRestPos.x, this.waxRestPos.y, 13908795, 10, 95);
        this.tweens.add({
          targets: this.waxSeal,
          scale: baseScale * 1.25,
          angle: 12,
          duration: 130,
          yoyo: true,
          ease: "Quad.easeOut"
        });
      } else {
        this.waxSeal.setScale(baseScale).setAngle(-6);
      }
    }
    animateGavelCelebration() {
      if (this.gavel) {
        this.tweens.killTweensOf(this.gavel);
        this.tweens.add({
          targets: this.gavel,
          angle: 16,
          scale: this.gavel.scaleX * 1.22,
          duration: 120,
          yoyo: true,
          repeat: 1,
          ease: "Quad.easeInOut"
        });
      }
      this.spawnBurst(this.scale.width * 0.5, this.scale.height * 0.35, 15251784, 28, 240);
    }
    animateBacklashShake() {
      this.cameras.main.shake(220, 9e-3);
      if (this.inkwell) {
        this.tweens.add({
          targets: this.inkwell,
          angle: 22,
          duration: 80,
          yoyo: true,
          repeat: 2
        });
      }
      if (this.typeTray) {
        this.tweens.add({
          targets: this.typeTray,
          angle: 98,
          duration: 80,
          yoyo: true,
          repeat: 2
        });
      }
    }
    animateCourierArrival() {
      if (!this.courierPouch) return;
      this.tweens.killTweensOf(this.courierPouch);
      this.spawnBurst(this.courierPouch.x, this.courierPouch.y, 15913337, 12, 110);
      this.tweens.add({
        targets: this.courierPouch,
        scale: this.courierPouch.scaleX * 1.25,
        angle: 6,
        duration: 150,
        yoyo: true,
        ease: "Back.easeOut"
      });
    }
  };

  // src/ui.ts
  var PressUI = class {
    engine;
    audio;
    root;
    guideOpen = false;
    isCoarsePointer = false;
    draggingUid = null;
    bgmStarted = false;
    // Cached DOM references
    titleOverlay;
    gameHud;
    gameoverOverlay;
    guideOverlay;
    tallyCountEl;
    stateStripEl;
    subsEl;
    inkPipsEl;
    typePipsEl;
    scoreEl;
    muteBtn;
    stateTitleEl;
    stateDateEl;
    stateFlavorEl;
    supportBarEl;
    supportPctEl;
    roundsEl;
    concernLabelEl;
    concernQuoteEl;
    libertyBadgeEl;
    libertyAlertEl;
    pressBedEl;
    pressSlotEl;
    borBtn;
    publishBtn;
    courierBtn;
    subDriveBtn;
    shortageBannerEl;
    feedbackBannerEl;
    feedbackHeadlineEl;
    feedbackDetailEl;
    hintBarEl;
    handTrayEl;
    titleBestEl;
    gameoverHeadingEl;
    gameoverSubEl;
    gameoverStatsEl;
    gameoverNoteEl;
    constructor(engine, audio, root) {
      this.engine = engine;
      this.audio = audio;
      this.root = root;
      this.isCoarsePointer = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
      this.buildDOM();
      this.bindEvents();
      this.render(this.engine.state);
    }
    ensureAudioStarted() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("theme", { loop: true, volume: 0.28, fadeMs: 600 });
      }
    }
    buildDOM() {
      const interactWord = this.isCoarsePointer ? "Tap" : "Click or drag";
      this.root.innerHTML = `
      <!-- LIVE GAMEPLAY HUD -->
      <div id="game-hud" class="hud-shell hidden">
        <!-- TOP LEDGER BAR -->
        <header class="top-ledger" aria-label="Ratification Ledger">
          <div class="ledger-group tally-group">
            <div class="ledger-title">RATIFICATION TALLY</div>
            <div class="tally-row">
              <span id="tally-count" class="tally-count">0 / 9</span>
              <div id="state-strip" class="state-strip" aria-label="State conventions"></div>
            </div>
          </div>

          <div class="ledger-group resources-group">
            <div class="stat-pill" title="Newspaper Subscriptions (0 = Bankruptcy)">
              <span class="stat-label">SUBS</span>
              <span id="subs-val" class="stat-value">100</span>
            </div>
            <div class="stat-pill" title="Printing Ink Supply">
              <span class="stat-label">INK</span>
              <span id="ink-pips" class="pip-row"></span>
            </div>
            <div class="stat-pill" title="Lead Printing Type Supply">
              <span class="stat-label">TYPE</span>
              <span id="type-pips" class="pip-row"></span>
            </div>
            <div class="stat-pill score-pill">
              <span class="stat-label">SCORE</span>
              <span id="score-val" class="stat-value">0</span>
            </div>
          </div>

          <div class="ledger-actions">
            <button id="btn-guide" class="icon-btn" type="button" aria-label="How to Play">? Guide</button>
            <button id="btn-mute" class="icon-btn" type="button" aria-label="Toggle Sound">Sound: On</button>
          </div>
        </header>

        <!-- DIEGETIC FEEDBACK / GAZETTE BANNER -->
        <div id="feedback-banner" class="feedback-banner hidden" role="status" aria-live="polite">
          <strong id="feedback-headline"></strong>
          <span id="feedback-detail"></span>
        </div>

        <!-- CENTER WOODEN COUNTER WORKSPACE -->
        <main class="counter-workspace">
          <!-- LEFT: ACTIVE STATE CONVENTION DISPATCH -->
          <section class="parchment-panel convention-panel" aria-label="State Ratifying Convention">
            <div class="panel-header-row">
              <div>
                <div class="kicker">ACTIVE RATIFYING CONVENTION</div>
                <h2 id="state-title" class="state-title">Delaware</h2>
              </div>
              <div class="meta-right">
                <span id="state-date" class="date-stamp">Dec 1787</span>
                <span id="rounds-left" class="rounds-badge">2 Editions Left</span>
              </div>
            </div>

            <p id="state-flavor" class="state-flavor"></p>

            <div class="meter-block">
              <div class="meter-label-row">
                <span>RATIFICATION SUPPORT</span>
                <strong id="support-pct">65% / 100%</strong>
              </div>
              <div class="meter-track">
                <div id="support-bar" class="meter-fill" style="width: 65%"></div>
              </div>
            </div>

            <div class="concern-box">
              <div class="concern-header">
                <span class="concern-kicker">CONSTITUTIONAL CONCERN</span>
                <span id="concern-label" class="concern-pill">Taxation &amp; Commerce</span>
              </div>
              <p id="concern-quote" class="concern-quote"></p>
            </div>

            <div class="liberty-row">
              <div class="liberty-status">
                <span class="liberty-kicker">ANTI-FEDERALIST LIBERTY OBJECTIONS:</span>
                <span id="liberty-badge" class="liberty-badge">LOW</span>
              </div>
              <div id="liberty-alert" class="liberty-alert hidden">
                Liberty Stall Risk! Stamp the Bill of Rights or print a Liberty Critique.
              </div>
            </div>
          </section>

          <!-- RIGHT: THE WOODEN PRESS BED -->
          <section class="parchment-panel press-panel" aria-label="Printing Press Bed">
            <div class="panel-header-row">
              <div>
                <div class="kicker">WOODEN PRESS BED</div>
                <h2 class="press-title">Compose Next Edition</h2>
              </div>
              <div id="shortage-banner" class="shortage-badge hidden">SHORTAGE</div>
            </div>

            <div id="press-bed" class="press-bed" tabindex="0" aria-label="Press bed drop zone">
              <div id="press-slot" class="press-slot-empty">
                ${interactWord} a broadside below to place it on the press bed.
              </div>
            </div>

            <div class="press-controls">
              <button id="btn-bor" class="bor-btn" type="button">
                <img src="assets/sprites/wax_seal.png" alt="" class="btn-sprite-icon" />
                <span class="bor-btn-text">
                  <strong>Bill of Rights Seal</strong>
                  <small>+Compromise \xB7 Clears Objections (-1 Ink)</small>
                </span>
              </button>

              <button id="btn-publish" class="publish-btn" type="button" disabled>
                PRINT &amp; PUBLISH
              </button>
            </div>

            <div class="supply-actions">
              <button id="btn-courier" class="supply-btn" type="button">
                <img src="assets/sprites/courier_pouch.png" alt="" class="mini-icon" />
                <span>Courier (+2 Ink/Type \xB7 -15 Subs)</span>
              </button>
              <button id="btn-subdrive" class="supply-btn" type="button">
                <img src="assets/sprites/inkwell_quill.png" alt="" class="mini-icon" />
                <span>Almanac Drive (+30 Subs \xB7 -1 Ink)</span>
              </button>
            </div>
          </section>
        </main>

        <!-- CONCISE HINT RIBBON -->
        <div id="hint-bar" class="hint-bar"></div>

        <!-- BOTTOM: BROADSIDE COUNTER TRAY -->
        <section class="broadside-tray" aria-label="Available Broadsides">
          <div id="hand-tray" class="hand-grid"></div>
        </section>
      </div>

      <!-- TITLE SCREEN OVERLAY -->
      <div id="title-overlay" class="modal-backdrop">
        <div class="broadsheet-modal title-modal">
          <div class="masthead-rule">PHILADELPHIA \xB7 1787\u20131788 \xB7 SPECIAL GAZETTE EDITION</div>
          <h1 class="masthead-title">THE RATIFICATION PRESS</h1>
          <p class="masthead-subtitle">
            Arrange Federalist essays, Anti-Federalist critiques, and the Bill of Rights compromise on your wooden counter to secure <strong>9 ratified states</strong>.
          </p>

          <div class="primer-grid">
            <div class="primer-card">
              <span class="primer-num">I</span>
              <strong>Match the Concern</strong>
              <p>Read each state convention\u2019s Constitutional Concern and place a matching broadside on the Press Bed.</p>
            </div>
            <div class="primer-card">
              <span class="primer-num">II</span>
              <strong>Break Liberty Stalls</strong>
              <p>When Liberty Objections run High, stamp the <em>Bill of Rights Seal</em> or publish a Critique to prevent deadlock.</p>
            </div>
            <div class="primer-card">
              <span class="primer-num">III</span>
              <strong>Avoid Public Backlash</strong>
              <p>Mismatched essays spark protests, subscription drops, and ink/type shortages. Dispatch Couriers to restock!</p>
            </div>
          </div>

          <div class="title-footer">
            <button id="btn-start" class="primary-cta" type="button">OPEN THE PRESS</button>
            <div id="title-best" class="best-score-note hidden"></div>
          </div>
        </div>
      </div>

      <!-- HOW TO PLAY MODAL -->
      <div id="guide-overlay" class="modal-backdrop hidden">
        <div class="broadsheet-modal guide-modal">
          <div class="masthead-rule">PUBLISHER\u2019S HANDBOOK \xB7 1787\u20131788</div>
          <h2 class="modal-heading">How to Run The Ratification Press</h2>
          <ul class="guide-list">
            <li><strong>Win Condition:</strong> Ratify <strong>9 of 11 states</strong> before subscriptions drop to 0 or too many pivotal conventions deadlock.</li>
            <li><strong>Match Concerns:</strong> Each state debates a Constitutional Concern (e.g., <em>Standing Armies</em>, <em>Federal Supremacy</em>, <em>Press Freedom</em>). ${interactWord} a broadside matching that concern onto the Press Bed, then click <strong>PRINT &amp; PUBLISH</strong>.</li>
            <li><strong>Federalist vs. Anti-Federalist:</strong> Federalist essays deliver strong Ratification swings; Anti-Federalist critiques ease Liberty Objections and grow subscriptions.</li>
            <li><strong>Bill of Rights Compromise:</strong> When a state\u2019s Liberty Objections are <strong>HIGH</strong> or <strong>CRITICAL</strong>, pure Federalist essays stall. Click the <strong>Bill of Rights Seal</strong> to add explicit liberty amendments and sweep the vote!</li>
            <li><strong>Manage Backlash &amp; Supplies:</strong> Mismatched essays trigger protests, subscription loss, and Ink/Type shortages. Use <strong>Courier</strong> to restock supplies or <strong>Almanac Drive</strong> to rally subscriptions.</li>
          </ul>
          <div class="modal-actions">
            <button id="btn-close-guide" class="primary-cta" type="button">BACK TO COUNTER</button>
          </div>
        </div>
      </div>

      <!-- GAME OVER / VICTORY MODAL -->
      <div id="gameover-overlay" class="modal-backdrop hidden">
        <div class="broadsheet-modal gameover-modal">
          <div class="masthead-rule">CONVENTION FINAL DISPATCH \xB7 1788</div>
          <h2 id="gameover-heading" class="modal-heading">THE CONSTITUTION IS RATIFIED!</h2>
          <p id="gameover-sub" class="gameover-sub"></p>
          <div id="gameover-stats" class="gameover-stats"></div>
          <p id="gameover-note" class="gameover-note"></p>
          <div class="modal-actions">
            <button id="btn-play-again" class="primary-cta" type="button">PRINT NEW EDITION</button>
          </div>
        </div>
      </div>
    `;
      this.titleOverlay = this.q("#title-overlay");
      this.gameHud = this.q("#game-hud");
      this.gameoverOverlay = this.q("#gameover-overlay");
      this.guideOverlay = this.q("#guide-overlay");
      this.tallyCountEl = this.q("#tally-count");
      this.stateStripEl = this.q("#state-strip");
      this.subsEl = this.q("#subs-val");
      this.inkPipsEl = this.q("#ink-pips");
      this.typePipsEl = this.q("#type-pips");
      this.scoreEl = this.q("#score-val");
      this.muteBtn = this.q("#btn-mute");
      this.stateTitleEl = this.q("#state-title");
      this.stateDateEl = this.q("#state-date");
      this.stateFlavorEl = this.q("#state-flavor");
      this.supportBarEl = this.q("#support-bar");
      this.supportPctEl = this.q("#support-pct");
      this.roundsEl = this.q("#rounds-left");
      this.concernLabelEl = this.q("#concern-label");
      this.concernQuoteEl = this.q("#concern-quote");
      this.libertyBadgeEl = this.q("#liberty-badge");
      this.libertyAlertEl = this.q("#liberty-alert");
      this.pressBedEl = this.q("#press-bed");
      this.pressSlotEl = this.q("#press-slot");
      this.borBtn = this.q("#btn-bor");
      this.publishBtn = this.q("#btn-publish");
      this.courierBtn = this.q("#btn-courier");
      this.subDriveBtn = this.q("#btn-subdrive");
      this.shortageBannerEl = this.q("#shortage-banner");
      this.feedbackBannerEl = this.q("#feedback-banner");
      this.feedbackHeadlineEl = this.q("#feedback-headline");
      this.feedbackDetailEl = this.q("#feedback-detail");
      this.hintBarEl = this.q("#hint-bar");
      this.handTrayEl = this.q("#hand-tray");
      this.titleBestEl = this.q("#title-best");
      this.gameoverHeadingEl = this.q("#gameover-heading");
      this.gameoverSubEl = this.q("#gameover-sub");
      this.gameoverStatsEl = this.q("#gameover-stats");
      this.gameoverNoteEl = this.q("#gameover-note");
    }
    q(selector) {
      const el = this.root.querySelector(selector);
      if (!el) throw new Error(`Missing UI element: ${selector}`);
      return el;
    }
    bindEvents() {
      const unlockOnce = () => this.ensureAudioStarted();
      window.addEventListener("pointerdown", unlockOnce, { passive: true });
      window.addEventListener("keydown", unlockOnce, { passive: true });
      this.q("#btn-start").addEventListener("click", () => {
        this.ensureAudioStarted();
        this.audio.playSfx("paper", { volume: 0.65 });
        this.engine.startNewGame();
      });
      this.q("#btn-play-again").addEventListener("click", () => {
        this.ensureAudioStarted();
        this.audio.playSfx("paper", { volume: 0.65 });
        this.engine.startNewGame();
      });
      this.q("#btn-guide").addEventListener("click", () => {
        this.ensureAudioStarted();
        this.audio.playSfx("quill", { volume: 0.5 });
        this.guideOpen = true;
        this.guideOverlay.classList.remove("hidden");
      });
      this.q("#btn-close-guide").addEventListener("click", () => {
        this.audio.playSfx("paper", { volume: 0.5 });
        this.guideOpen = false;
        this.guideOverlay.classList.add("hidden");
      });
      this.muteBtn.addEventListener("click", () => {
        this.ensureAudioStarted();
        const muted = this.audio.toggleMute();
        this.muteBtn.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      this.borBtn.addEventListener("click", () => {
        this.ensureAudioStarted();
        const toggled = this.engine.toggleBillOfRights();
        if (toggled) {
          this.audio.playSfx("wax", { volume: 0.7 });
        }
      });
      this.publishBtn.addEventListener("click", () => {
        this.ensureAudioStarted();
        this.engine.publishPlacedCard();
      });
      this.courierBtn.addEventListener("click", () => {
        this.ensureAudioStarted();
        if (this.engine.dispatchCourier()) {
          this.audio.playSfx("courier", { volume: 0.7 });
        }
      });
      this.subDriveBtn.addEventListener("click", () => {
        this.ensureAudioStarted();
        if (this.engine.runSubscriptionDrive()) {
          this.audio.playSfx("quill", { volume: 0.7 });
        }
      });
      this.pressBedEl.addEventListener("dragover", (e) => {
        e.preventDefault();
        this.pressBedEl.classList.add("drag-over");
      });
      this.pressBedEl.addEventListener("dragleave", () => {
        this.pressBedEl.classList.remove("drag-over");
      });
      this.pressBedEl.addEventListener("drop", (e) => {
        e.preventDefault();
        this.pressBedEl.classList.remove("drag-over");
        const uid = e.dataTransfer?.getData("text/plain") || this.draggingUid;
        if (uid) {
          this.ensureAudioStarted();
          this.engine.placeCard(uid);
        }
      });
      this.pressBedEl.addEventListener("click", () => {
        if (this.engine.state.placedCardUid) {
          this.audio.playSfx("paper", { volume: 0.45 });
          this.engine.placeCard(null);
        }
      });
      window.addEventListener("keydown", (e) => {
        if (this.guideOpen) {
          if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.guideOpen = false;
            this.guideOverlay.classList.add("hidden");
          }
          return;
        }
        if (this.engine.state.screen === "title") {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.ensureAudioStarted();
            this.engine.startNewGame();
          }
          return;
        }
        if (this.engine.state.screen === "gameover") {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.ensureAudioStarted();
            this.engine.startNewGame();
          }
          return;
        }
        if (this.engine.state.screen === "playing") {
          if (e.key >= "1" && e.key <= "4") {
            const idx = Number(e.key) - 1;
            const card = this.engine.state.hand[idx];
            if (card) {
              this.engine.placeCard(card.uid);
            }
          } else if (e.key.toLowerCase() === "b") {
            if (this.engine.toggleBillOfRights()) {
              this.audio.playSfx("wax", { volume: 0.7 });
            }
          } else if (e.key === "Enter" || e.key === " ") {
            if (this.engine.canPublish().ok) {
              e.preventDefault();
              this.engine.publishPlacedCard();
            }
          } else if (e.key.toLowerCase() === "c") {
            if (this.engine.dispatchCourier()) {
              this.audio.playSfx("courier", { volume: 0.7 });
            }
          } else if (e.key.toLowerCase() === "m") {
            const muted = this.audio.toggleMute();
            this.muteBtn.textContent = muted ? "Sound: Off" : "Sound: On";
          }
        }
      });
      this.engine.on("change", (state) => this.render(state));
      this.engine.on("card_placed", () => {
        this.audio.playSfx("paper", { volume: 0.65, jitter: 0.08 });
      });
      this.engine.on("published", (result) => {
        this.audio.playSfx("stamp", { volume: 0.8 });
        if (result.outcome === "backlash") {
          setTimeout(() => this.audio.playSfx("backlash", { volume: 0.7 }), 140);
        }
      });
      this.engine.on("state_ratified", () => {
        setTimeout(() => this.audio.playSfx("gavel", { volume: 0.85 }), 180);
      });
      this.engine.on("gameover", (victory) => {
        if (victory) {
          setTimeout(() => this.audio.playSfx("victory", { volume: 0.8 }), 250);
        } else {
          setTimeout(() => this.audio.playSfx("backlash", { volume: 0.8 }), 200);
        }
      });
    }
    renderPips(el, current, max, kind) {
      let html = "";
      for (let i = 0; i < max; i++) {
        const filled = i < current;
        html += `<span class="pip ${kind} ${filled ? "filled" : "empty"}"></span>`;
      }
      el.innerHTML = html;
    }
    renderCardInner(card, idx) {
      const concern = CONCERNS[card.concernId];
      const typeClass = card.type === "federalist" ? "fed" : "anti";
      const effectLine = card.type === "federalist" ? `+${card.baseSwing}% Ratify \xB7 +${card.subBonus} Subs` : `+${card.baseSwing}% Ratify \xB7 -${card.libertyRelief} Objection`;
      return `
      <div class="card-top-row">
        <span class="edition-stamp ${typeClass}">${card.editionTag}</span>
        ${idx !== void 0 ? `<span class="card-key">${idx + 1}</span>` : ""}
      </div>
      <div class="card-title">${card.title}</div>
      <div class="card-concern-tag">Topic: ${concern.shortLabel}</div>
      <p class="card-summary">${card.summary}</p>
      <div class="card-footer ${typeClass}">${effectLine}</div>
    `;
    }
    render(state) {
      this.titleOverlay.classList.toggle("hidden", state.screen !== "title");
      this.gameHud.classList.toggle("hidden", state.screen === "title");
      this.gameoverOverlay.classList.toggle("hidden", state.screen !== "gameover");
      if (state.bestScore > 0) {
        this.titleBestEl.textContent = `Highest Publisher Score: ${state.bestScore}`;
        this.titleBestEl.classList.remove("hidden");
      } else {
        this.titleBestEl.classList.add("hidden");
      }
      this.muteBtn.textContent = this.audio.isMuted() ? "Sound: Off" : "Sound: On";
      if (state.screen === "gameover") {
        this.renderGameOver(state);
      }
      if (state.screen === "title") return;
      this.tallyCountEl.textContent = `${state.ratifiedCount} / ${state.ratificationTarget}`;
      this.subsEl.textContent = String(state.subscriptions);
      this.subsEl.classList.toggle("danger-text", state.subscriptions <= 30);
      this.scoreEl.textContent = String(state.score);
      this.renderPips(this.inkPipsEl, state.ink, state.maxInk, "ink");
      this.renderPips(this.typePipsEl, state.typeMetal, state.maxTypeMetal, "type");
      this.stateStripEl.innerHTML = state.states.map((s) => {
        const mark = s.status === "ratified" ? "\u2713" : s.status === "deadlocked" ? "\u2715" : "";
        return `<span class="state-chip ${s.status}" title="${s.name} (${s.status})">${s.abbr}${mark}</span>`;
      }).join("");
      const activeState = this.engine.getActiveState();
      const activeConcernId = this.engine.getActiveConcern();
      if (activeState && activeConcernId) {
        const concern = CONCERNS[activeConcernId];
        this.stateTitleEl.textContent = activeState.name;
        this.stateDateEl.textContent = activeState.date;
        this.stateFlavorEl.textContent = activeState.flavor;
        this.supportPctEl.textContent = `${activeState.support}% / 100%`;
        this.supportBarEl.style.width = `${activeState.support}%`;
        this.roundsEl.textContent = `${activeState.roundsLeft} ${activeState.roundsLeft === 1 ? "Edition" : "Editions"} Left`;
        this.roundsEl.classList.toggle("urgent", activeState.roundsLeft === 1);
        this.concernLabelEl.textContent = concern.label;
        this.concernQuoteEl.textContent = concern.delegateQuote;
        const libLevel = activeState.libertyObjections;
        const libLabels = ["NONE", "MODERATE", "HIGH (STALL RISK)", "CRITICAL (STALL)"];
        const libClasses = ["low", "mod", "high", "crit"];
        this.libertyBadgeEl.textContent = libLabels[Math.min(3, libLevel)];
        this.libertyBadgeEl.className = `liberty-badge ${libClasses[Math.min(3, libLevel)]}`;
        this.libertyAlertEl.classList.toggle("hidden", libLevel < 2);
        if (state.ink < 1 || state.typeMetal < 1) {
          this.hintBarEl.textContent = 'Out of printing supplies! Click "Courier" to restock Ink & Lead Type.';
          this.hintBarEl.classList.add("warn");
        } else if (libLevel >= 2 && !state.billOfRightsAttached) {
          this.hintBarEl.textContent = `Tip: ${activeState.name} has high Liberty Objections\u2014stamp the Bill of Rights Seal or publish a matching Anti-Federalist Critique!`;
          this.hintBarEl.classList.add("warn");
        } else {
          this.hintBarEl.textContent = `Match "${concern.label}" with a broadside below, then click PRINT & PUBLISH.`;
          this.hintBarEl.classList.remove("warn");
        }
      }
      if (state.shortage) {
        this.shortageBannerEl.textContent = state.shortage === "ink" ? "INK SHORTAGE" : "TYPE SHORTAGE";
        this.shortageBannerEl.classList.remove("hidden");
      } else {
        this.shortageBannerEl.classList.add("hidden");
      }
      const placed = this.engine.getPlacedCard();
      if (placed) {
        this.pressBedEl.classList.add("has-card");
        this.pressSlotEl.className = `placed-card ${placed.type === "federalist" ? "fed" : "anti"}`;
        this.pressSlotEl.innerHTML = `
        ${this.renderCardInner(placed)}
        ${state.billOfRightsAttached ? `<div class="bor-stamp-overlay"><img src="assets/sprites/wax_seal.png" alt="" /><span>BILL OF RIGHTS ATTACHED</span></div>` : ""}
        <div class="remove-note">Click to return to tray</div>
      `;
      } else {
        this.pressBedEl.classList.remove("has-card");
        this.pressSlotEl.className = "press-slot-empty";
        this.pressSlotEl.textContent = this.isCoarsePointer ? "Tap a broadside below to set it on the press bed." : "Click or drag a broadside below onto the press bed.";
      }
      this.borBtn.classList.toggle("active", state.billOfRightsAttached);
      this.borBtn.disabled = !state.billOfRightsAttached && !this.engine.canAffordBillOfRights();
      const pubCheck = this.engine.canPublish();
      this.publishBtn.disabled = !pubCheck.ok;
      this.publishBtn.textContent = state.billOfRightsAttached ? "STAMP & PUBLISH COMPROMISE" : "PRINT & PUBLISH";
      const canCourier = state.subscriptions >= 15 && (state.ink < state.maxInk || state.typeMetal < state.maxTypeMetal || state.shortage !== null);
      this.courierBtn.disabled = !canCourier;
      const canSubDrive = Boolean(activeState && !activeState.subDriveUsed && state.ink >= 1);
      this.subDriveBtn.disabled = !canSubDrive;
      if (state.lastResult) {
        this.feedbackBannerEl.classList.remove("hidden", "triumph", "solid", "stall", "backlash");
        this.feedbackBannerEl.classList.add(state.lastResult.outcome);
        this.feedbackHeadlineEl.textContent = state.lastResult.headline;
        this.feedbackDetailEl.textContent = state.lastResult.detail;
      } else {
        this.feedbackBannerEl.classList.add("hidden");
      }
      this.handTrayEl.innerHTML = "";
      state.hand.forEach((card, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.draggable = true;
        btn.className = `broadside-card ${card.type === "federalist" ? "fed" : "anti"} ${state.placedCardUid === card.uid ? "selected" : ""}`;
        btn.innerHTML = this.renderCardInner(card, idx);
        btn.addEventListener("click", () => {
          this.ensureAudioStarted();
          if (state.placedCardUid === card.uid) {
            this.engine.placeCard(null);
          } else {
            this.engine.placeCard(card.uid);
          }
        });
        btn.addEventListener("dragstart", (e) => {
          this.draggingUid = card.uid;
          e.dataTransfer?.setData("text/plain", card.uid);
          btn.classList.add("dragging");
        });
        btn.addEventListener("dragend", () => {
          this.draggingUid = null;
          btn.classList.remove("dragging");
        });
        this.handTrayEl.appendChild(btn);
      });
    }
    renderGameOver(state) {
      if (state.victory) {
        this.gameoverHeadingEl.textContent = "THE CONSTITUTION IS RATIFIED!";
        this.gameoverSubEl.textContent = "Your colonial press navigated the fierce 1787\u20131788 ratification debates and secured the 9-state threshold.";
        this.gameoverNoteEl.textContent = "Historical Note: Pairing Federalist arguments for a stronger union with the Anti-Federalist demand for a Bill of Rights broke the deadlock in pivotal conventions like Massachusetts, Virginia, and New York.";
      } else {
        this.gameoverHeadingEl.textContent = "RATIFICATION STALLED";
        this.gameoverSubEl.textContent = state.lossReason || "The ratification campaign fell short.";
        this.gameoverNoteEl.textContent = "Tip: Match each state\u2019s Constitutional Concern to avoid backlash, and use the Bill of Rights Compromise Seal whenever Liberty Objections are High or Critical.";
      }
      this.gameoverStatsEl.innerHTML = `
      <div class="go-stat"><span>States Ratified</span><strong>${state.ratifiedCount} / ${state.ratificationTarget}</strong></div>
      <div class="go-stat"><span>Subscriptions</span><strong>${state.subscriptions}</strong></div>
      <div class="go-stat"><span>Editions Printed</span><strong>${state.editionsPublished}</strong></div>
      <div class="go-stat"><span>Final Score</span><strong>${state.score}</strong></div>
    `;
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const saved = await loadState("ratification_press_v1", { bestScore: 0 });
    const engine = new RatificationEngine(saved?.bestScore ?? 0);
    const audio = createAudio({
      bgmVolume: 0.35,
      sfxVolume: 0.85,
      muteStorageKey: "ratification_press_mute"
    });
    void audio.load({
      theme: "assets/audio/colonial_theme.mp3",
      paper: "assets/audio/sfx_paper.wav",
      stamp: "assets/audio/sfx_stamp.wav",
      quill: "assets/audio/sfx_quill.wav",
      wax: "assets/audio/sfx_wax.wav",
      gavel: "assets/audio/sfx_gavel.wav",
      backlash: "assets/audio/sfx_backlash.wav",
      courier: "assets/audio/sfx_courier.wav",
      victory: "assets/audio/sfx_victory.wav"
    });
    engine.on("gameover", (_victory, score) => {
      if (score >= engine.state.bestScore) {
        void saveState("ratification_press_v1", { bestScore: engine.state.bestScore });
      }
    });
    const counterScene = new CounterScene(engine);
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "phaser-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#2c1a0e",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: (game) => {
          enableTileSpriteHardwareRepeat(game);
          const canvas = game.canvas;
          if (canvas) {
            canvas.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
            });
          }
        }
      },
      scene: [counterScene]
    });
    const uiRoot = document.getElementById("ui-root");
    if (!uiRoot) throw new Error("Missing #ui-root");
    new PressUI(engine, audio, uiRoot);
    const buildHandleState = () => {
      const active = engine.getActiveState();
      return {
        screen: engine.state.screen,
        score: engine.state.score,
        lives: Math.max(0, 3 - engine.state.deadlockedCount),
        ratifiedCount: engine.state.ratifiedCount,
        deadlockedCount: engine.state.deadlockedCount,
        subscriptions: engine.state.subscriptions,
        ink: engine.state.ink,
        typeMetal: engine.state.typeMetal,
        activeState: active ? active.name : null,
        victory: engine.state.victory,
        player: {
          subscriptions: engine.state.subscriptions,
          ink: engine.state.ink,
          typeMetal: engine.state.typeMetal,
          ratifiedCount: engine.state.ratifiedCount
        }
      };
    };
    window.game = {
      get state() {
        return buildHandleState();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          counterScene.stepVisuals(dt);
        }
      },
      pause() {
        engine.setPaused(true);
        phaserGame.scene.pause("CounterScene");
      },
      resume() {
        engine.setPaused(false);
        phaserGame.scene.resume("CounterScene");
      },
      start() {
        engine.startNewGame();
      },
      reset() {
        engine.startNewGame();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTJxNHY1TS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZGF0YS50cyIsICIuLi9zcmMvZW5naW5lLnRzIiwgIi4uL3NyYy9waGFzZXJTY2VuZS50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGNyZWF0ZUF1ZGlvIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgUmF0aWZpY2F0aW9uRW5naW5lIH0gZnJvbSAnLi9lbmdpbmUnO1xuaW1wb3J0IHsgQ291bnRlclNjZW5lLCBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQgfSBmcm9tICcuL3BoYXNlclNjZW5lJztcbmltcG9ydCB7IFByZXNzVUkgfSBmcm9tICcuL3VpJztcbmltcG9ydCB7IEdhbWVIYW5kbGUgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzPy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBmb250LWxvYWRpbmcgcmVqZWN0aW9ucyBvbiBoZWFkbGVzcyBlbmdpbmVzXG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2F2ZWQgPSBhd2FpdCBsb2FkU3RhdGU8eyBiZXN0U2NvcmU6IG51bWJlciB9PigncmF0aWZpY2F0aW9uX3ByZXNzX3YxJywgeyBiZXN0U2NvcmU6IDAgfSk7XG4gIGNvbnN0IGVuZ2luZSA9IG5ldyBSYXRpZmljYXRpb25FbmdpbmUoc2F2ZWQ/LmJlc3RTY29yZSA/PyAwKTtcblxuICBjb25zdCBhdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICBiZ21Wb2x1bWU6IDAuMzUsXG4gICAgc2Z4Vm9sdW1lOiAwLjg1LFxuICAgIG11dGVTdG9yYWdlS2V5OiAncmF0aWZpY2F0aW9uX3ByZXNzX211dGUnXG4gIH0pO1xuXG4gIC8vIExvYWQgbXVzaWMgYW5kIHRhY3RpbGUgU0ZYIGFzeW5jaHJvbm91c2x5XG4gIHZvaWQgYXVkaW8ubG9hZCh7XG4gICAgdGhlbWU6ICdhc3NldHMvYXVkaW8vY29sb25pYWxfdGhlbWUubXAzJyxcbiAgICBwYXBlcjogJ2Fzc2V0cy9hdWRpby9zZnhfcGFwZXIud2F2JyxcbiAgICBzdGFtcDogJ2Fzc2V0cy9hdWRpby9zZnhfc3RhbXAud2F2JyxcbiAgICBxdWlsbDogJ2Fzc2V0cy9hdWRpby9zZnhfcXVpbGwud2F2JyxcbiAgICB3YXg6ICdhc3NldHMvYXVkaW8vc2Z4X3dheC53YXYnLFxuICAgIGdhdmVsOiAnYXNzZXRzL2F1ZGlvL3NmeF9nYXZlbC53YXYnLFxuICAgIGJhY2tsYXNoOiAnYXNzZXRzL2F1ZGlvL3NmeF9iYWNrbGFzaC53YXYnLFxuICAgIGNvdXJpZXI6ICdhc3NldHMvYXVkaW8vc2Z4X2NvdXJpZXIud2F2JyxcbiAgICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdidcbiAgfSk7XG5cbiAgZW5naW5lLm9uKCdnYW1lb3ZlcicsIChfdmljdG9yeSwgc2NvcmUpID0+IHtcbiAgICBpZiAoc2NvcmUgPj0gZW5naW5lLnN0YXRlLmJlc3RTY29yZSkge1xuICAgICAgdm9pZCBzYXZlU3RhdGUoJ3JhdGlmaWNhdGlvbl9wcmVzc192MScsIHsgYmVzdFNjb3JlOiBlbmdpbmUuc3RhdGUuYmVzdFNjb3JlIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgY29uc3QgY291bnRlclNjZW5lID0gbmV3IENvdW50ZXJTY2VuZShlbmdpbmUpO1xuXG4gIGNvbnN0IHBoYXNlckdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ3BoYXNlci1yb290JyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzJjMWEwZScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJ1xuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogKGdhbWUpID0+IHtcbiAgICAgICAgZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWUpO1xuICAgICAgICBjb25zdCBjYW52YXMgPSBnYW1lLmNhbnZhcztcbiAgICAgICAgaWYgKGNhbnZhcykge1xuICAgICAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0sXG4gICAgc2NlbmU6IFtjb3VudGVyU2NlbmVdXG4gIH0pO1xuXG4gIGNvbnN0IHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290Jyk7XG4gIGlmICghdWlSb290KSB0aHJvdyBuZXcgRXJyb3IoJ01pc3NpbmcgI3VpLXJvb3QnKTtcbiAgbmV3IFByZXNzVUkoZW5naW5lLCBhdWRpbywgdWlSb290KTtcblxuICBjb25zdCBidWlsZEhhbmRsZVN0YXRlID0gKCk6IEdhbWVIYW5kbGVbJ3N0YXRlJ10gPT4ge1xuICAgIGNvbnN0IGFjdGl2ZSA9IGVuZ2luZS5nZXRBY3RpdmVTdGF0ZSgpO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IGVuZ2luZS5zdGF0ZS5zY3JlZW4sXG4gICAgICBzY29yZTogZW5naW5lLnN0YXRlLnNjb3JlLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIDMgLSBlbmdpbmUuc3RhdGUuZGVhZGxvY2tlZENvdW50KSxcbiAgICAgIHJhdGlmaWVkQ291bnQ6IGVuZ2luZS5zdGF0ZS5yYXRpZmllZENvdW50LFxuICAgICAgZGVhZGxvY2tlZENvdW50OiBlbmdpbmUuc3RhdGUuZGVhZGxvY2tlZENvdW50LFxuICAgICAgc3Vic2NyaXB0aW9uczogZW5naW5lLnN0YXRlLnN1YnNjcmlwdGlvbnMsXG4gICAgICBpbms6IGVuZ2luZS5zdGF0ZS5pbmssXG4gICAgICB0eXBlTWV0YWw6IGVuZ2luZS5zdGF0ZS50eXBlTWV0YWwsXG4gICAgICBhY3RpdmVTdGF0ZTogYWN0aXZlID8gYWN0aXZlLm5hbWUgOiBudWxsLFxuICAgICAgdmljdG9yeTogZW5naW5lLnN0YXRlLnZpY3RvcnksXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgc3Vic2NyaXB0aW9uczogZW5naW5lLnN0YXRlLnN1YnNjcmlwdGlvbnMsXG4gICAgICAgIGluazogZW5naW5lLnN0YXRlLmluayxcbiAgICAgICAgdHlwZU1ldGFsOiBlbmdpbmUuc3RhdGUudHlwZU1ldGFsLFxuICAgICAgICByYXRpZmllZENvdW50OiBlbmdpbmUuc3RhdGUucmF0aWZpZWRDb3VudFxuICAgICAgfVxuICAgIH07XG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIGJ1aWxkSGFuZGxlU3RhdGUoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIGNvdW50ZXJTY2VuZS5zdGVwVmlzdWFscyhkdCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIGVuZ2luZS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgICBwaGFzZXJHYW1lLnNjZW5lLnBhdXNlKCdDb3VudGVyU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIGVuZ2luZS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgICAgcGhhc2VyR2FtZS5zY2VuZS5yZXN1bWUoJ0NvdW50ZXJTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnQoKSB7XG4gICAgICBlbmdpbmUuc3RhcnROZXdHYW1lKCk7XG4gICAgfSxcbiAgICByZXNldCgpIHtcbiAgICAgIGVuZ2luZS5zdGFydE5ld0dhbWUoKTtcbiAgICB9XG4gIH07XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgeyBCcm9hZHNpZGVDYXJkLCBDb25jZXJuRGVmLCBDb25jZXJuSWQsIFN0YXRlQ29udmVudGlvbkNvbmZpZyB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgUkFUSUZJQ0FUSU9OX1RBUkdFVCA9IDk7XG5cbmV4cG9ydCBjb25zdCBDT05DRVJOUzogUmVjb3JkPENvbmNlcm5JZCwgQ29uY2VybkRlZj4gPSB7XG4gIHN0YW5kaW5nX2FybWllczoge1xuICAgIGlkOiAnc3RhbmRpbmdfYXJtaWVzJyxcbiAgICBsYWJlbDogJ1N0YW5kaW5nIEFybWllcycsXG4gICAgc2hvcnRMYWJlbDogJ1N0YW5kaW5nIEFybWllcycsXG4gICAgZGVsZWdhdGVRdW90ZTogJ1x1MjAxQ1dpbGwgYSBwZWFjZXRpbWUgbmF0aW9uYWwgYXJteSB0aHJlYXRlbiBjaXRpemVuc1x1MjAxOSBsaWJlcnRpZXMsIG9yIGNhbiBDb25ncmVzcyBrZWVwIHRoZSBtaWxpdGFyeSB1bmRlciBjaXZpbGlhbiBjb250cm9sP1x1MjAxRCcsXG4gICAgaGludDogJ01hdGNoIHdpdGggRGVmZW5zZS9NaWxpdGlhIGVzc2F5cyBvciBhIEJpbGwgb2YgUmlnaHRzIHNhZmVndWFyZC4nXG4gIH0sXG4gIGZlZGVyYWxfc3VwcmVtYWN5OiB7XG4gICAgaWQ6ICdmZWRlcmFsX3N1cHJlbWFjeScsXG4gICAgbGFiZWw6ICdGZWRlcmFsIFN1cHJlbWFjeScsXG4gICAgc2hvcnRMYWJlbDogJ0ZlZGVyYWwgU3VwcmVtYWN5JyxcbiAgICBkZWxlZ2F0ZVF1b3RlOiAnXHUyMDFDSWYgbmF0aW9uYWwgbGF3IGlzIHN1cHJlbWUsIHdoYXQgcHJvdGVjdHMgc3RhdGUgc292ZXJlaWdudHkgYW5kIGxvY2FsIHNlbGYtZ292ZXJubWVudCBmcm9tIGJlaW5nIHN3YWxsb3dlZD9cdTIwMUQnLFxuICAgIGhpbnQ6ICdNYXRjaCB3aXRoIERpdmlkZWQgUG93ZXJzIG9yIFN0YXRlIFNvdmVyZWlnbnR5IGJyb2Fkc2lkZXMuJ1xuICB9LFxuICBwcmVzc19mcmVlZG9tOiB7XG4gICAgaWQ6ICdwcmVzc19mcmVlZG9tJyxcbiAgICBsYWJlbDogJ1ByZXNzIEZyZWVkb20nLFxuICAgIHNob3J0TGFiZWw6ICdQcmVzcyBGcmVlZG9tJyxcbiAgICBkZWxlZ2F0ZVF1b3RlOiAnXHUyMDFDVGhlIENvbnN0aXR1dGlvbiBjb250YWlucyBubyBleHBsaWNpdCBndWFyYW50ZWUgZm9yIGEgZnJlZSBwcmVzcyBvciBvcGVuIHB1YmxpYyBzcGVlY2ghXHUyMDFEJyxcbiAgICBoaW50OiAnTWF0Y2ggd2l0aCBQcmVzcyBGcmVlZG9tIGVzc2F5cyBhbmQgYWRkcmVzcyBsaWJlcnR5IG9iamVjdGlvbnMuJ1xuICB9LFxuICBleGVjdXRpdmVfcG93ZXI6IHtcbiAgICBpZDogJ2V4ZWN1dGl2ZV9wb3dlcicsXG4gICAgbGFiZWw6ICdFeGVjdXRpdmUgUG93ZXInLFxuICAgIHNob3J0TGFiZWw6ICdFeGVjdXRpdmUgUG93ZXInLFxuICAgIGRlbGVnYXRlUXVvdGU6ICdcdTIwMUNEb2VzIGEgc2luZ2xlIFByZXNpZGVudCByaXNrIGJlY29taW5nIGFuIGVsZWN0ZWQgbW9uYXJjaCB3aXRob3V0IHN0cmljdCBjb25zdGl0dXRpb25hbCBjaGVja3M/XHUyMDFEJyxcbiAgICBoaW50OiAnTWF0Y2ggd2l0aCBDaGVja3MgJiBCYWxhbmNlcyBvciBUZXJtL1ZldG8gTGltaXQgYnJvYWRzaWRlcy4nXG4gIH0sXG4gIHRyaWFsX2J5X2p1cnk6IHtcbiAgICBpZDogJ3RyaWFsX2J5X2p1cnknLFxuICAgIGxhYmVsOiAnVHJpYWwgYnkgSnVyeScsXG4gICAgc2hvcnRMYWJlbDogJ1RyaWFsIGJ5IEp1cnknLFxuICAgIGRlbGVnYXRlUXVvdGU6ICdcdTIwMUNDaXRpemVucyBmZWFyIGRpc3RhbnQgZmVkZXJhbCBjb3VydHMgc3RyaXBwaW5nIGF3YXkgbG9jYWwgY2l2aWwganVyeSB0cmlhbHMgYW5kIGR1ZSBwcm9jZXNzLlx1MjAxRCcsXG4gICAgaGludDogJ01hdGNoIHdpdGggSnVkaWNpYWwgU2FmZWd1YXJkcyBvciBKdXJ5IFJpZ2h0cyBicm9hZHNpZGVzLidcbiAgfSxcbiAgdGF4YXRpb25fY29tbWVyY2U6IHtcbiAgICBpZDogJ3RheGF0aW9uX2NvbW1lcmNlJyxcbiAgICBsYWJlbDogJ1RheGF0aW9uICYgQ29tbWVyY2UnLFxuICAgIHNob3J0TGFiZWw6ICdUYXggJiBDb21tZXJjZScsXG4gICAgZGVsZWdhdGVRdW90ZTogJ1x1MjAxQ0NhbiBhIHVuaWZpZWQgQ29uZ3Jlc3Mgc2V0dGxlIHdhciBkZWJ0cyBhbmQgdHJhZGUgZGlzcHV0ZXMgd2l0aG91dCBpbXBvc2luZyBvcHByZXNzaXZlIHRheGVzIG9uIGZhcm1lcnM/XHUyMDFEJyxcbiAgICBoaW50OiAnTWF0Y2ggd2l0aCBVbmlmaWVkIENvbW1lcmNlIG9yIFRheCBBY2NvdW50YWJpbGl0eSBicm9hZHNpZGVzLidcbiAgfVxufTtcblxuZXhwb3J0IGNvbnN0IFNUQVRFX0NPTlZFTlRJT05TOiBTdGF0ZUNvbnZlbnRpb25Db25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAnREUnLFxuICAgIG5hbWU6ICdEZWxhd2FyZScsXG4gICAgYWJicjogJ0RFJyxcbiAgICBkYXRlOiAnRGVjIDE3ODcnLFxuICAgIHN0YXJ0U3VwcG9ydDogNjUsXG4gICAgcm91bmRzOiAyLFxuICAgIGxpYmVydHlPYmplY3Rpb25zOiAwLFxuICAgIGNvbmNlcm5zOiBbJ3RheGF0aW9uX2NvbW1lcmNlJywgJ2ZlZGVyYWxfc3VwcmVtYWN5J10sXG4gICAgZmxhdm9yOiAnU21hbGwgdHJhZGluZyBzdGF0ZSBlYWdlciBmb3IgdW5pZmllZCBjb21tZXJjZSBhbmQgZXF1YWwgU2VuYXRlIHJlcHJlc2VudGF0aW9uLidcbiAgfSxcbiAge1xuICAgIGlkOiAnUEEnLFxuICAgIG5hbWU6ICdQZW5uc3lsdmFuaWEnLFxuICAgIGFiYnI6ICdQQScsXG4gICAgZGF0ZTogJ0RlYyAxNzg3JyxcbiAgICBzdGFydFN1cHBvcnQ6IDU0LFxuICAgIHJvdW5kczogMixcbiAgICBsaWJlcnR5T2JqZWN0aW9uczogMSxcbiAgICBjb25jZXJuczogWydmZWRlcmFsX3N1cHJlbWFjeScsICdwcmVzc19mcmVlZG9tJ10sXG4gICAgZmxhdm9yOiAnRmllcmNlIHBhbXBobGV0IGRlYmF0ZXMgYmV0d2VlbiBQaGlsYWRlbHBoaWEgbWVyY2hhbnRzIGFuZCBiYWNrY291bnRyeSBkZWxlZ2F0ZXMuJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdDVCcsXG4gICAgbmFtZTogJ0Nvbm5lY3RpY3V0JyxcbiAgICBhYmJyOiAnQ1QnLFxuICAgIGRhdGU6ICdKYW4gMTc4OCcsXG4gICAgc3RhcnRTdXBwb3J0OiA1OCxcbiAgICByb3VuZHM6IDIsXG4gICAgbGliZXJ0eU9iamVjdGlvbnM6IDAsXG4gICAgY29uY2VybnM6IFsndGF4YXRpb25fY29tbWVyY2UnLCAnZXhlY3V0aXZlX3Bvd2VyJ10sXG4gICAgZmxhdm9yOiAnU2Vla2luZyByZWxpZWYgZnJvbSBuZWlnaGJvcmluZyBzdGF0ZSB0YXJpZmZzIHRocm91Z2ggbmF0aW9uYWwgdHJhZGUgcnVsZXMuJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdHQScsXG4gICAgbmFtZTogJ0dlb3JnaWEnLFxuICAgIGFiYnI6ICdHQScsXG4gICAgZGF0ZTogJ0phbiAxNzg4JyxcbiAgICBzdGFydFN1cHBvcnQ6IDYwLFxuICAgIHJvdW5kczogMixcbiAgICBsaWJlcnR5T2JqZWN0aW9uczogMCxcbiAgICBjb25jZXJuczogWydzdGFuZGluZ19hcm1pZXMnLCAnZmVkZXJhbF9zdXByZW1hY3knXSxcbiAgICBmbGF2b3I6ICdGcm9udGllciBzZXR0bGVtZW50cyBzZWVrIGEgY29vcmRpbmF0ZWQgbmF0aW9uYWwgZGVmZW5zZS4nXG4gIH0sXG4gIHtcbiAgICBpZDogJ01BJyxcbiAgICBuYW1lOiAnTWFzc2FjaHVzZXR0cycsXG4gICAgYWJicjogJ01BJyxcbiAgICBkYXRlOiAnRmViIDE3ODgnLFxuICAgIHN0YXJ0U3VwcG9ydDogNDIsXG4gICAgcm91bmRzOiAzLFxuICAgIGxpYmVydHlPYmplY3Rpb25zOiAyLFxuICAgIGNvbmNlcm5zOiBbJ3N0YW5kaW5nX2FybWllcycsICd0cmlhbF9ieV9qdXJ5JywgJ3ByZXNzX2ZyZWVkb20nXSxcbiAgICBmbGF2b3I6ICdDbG9zZWx5IGRpdmlkZWQgY29udmVudGlvblx1MjAxNGRlbGVnYXRlcyBkZW1hbmQgcmVjb21tZW5kZWQgbGliZXJ0eSBhbWVuZG1lbnRzISdcbiAgfSxcbiAge1xuICAgIGlkOiAnTUQnLFxuICAgIG5hbWU6ICdNYXJ5bGFuZCcsXG4gICAgYWJicjogJ01EJyxcbiAgICBkYXRlOiAnQXByIDE3ODgnLFxuICAgIHN0YXJ0U3VwcG9ydDogNTAsXG4gICAgcm91bmRzOiAyLFxuICAgIGxpYmVydHlPYmplY3Rpb25zOiAxLFxuICAgIGNvbmNlcm5zOiBbJ3RyaWFsX2J5X2p1cnknLCAndGF4YXRpb25fY29tbWVyY2UnXSxcbiAgICBmbGF2b3I6ICdDaGVzYXBlYWtlIHBsYW50ZXJzIHdlaWdoIGNvdXJ0IHByb3RlY3Rpb25zIGFnYWluc3QgY29tbWVyY2lhbCBzdGFiaWxpdHkuJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdTQycsXG4gICAgbmFtZTogJ1NvdXRoIENhcm9saW5hJyxcbiAgICBhYmJyOiAnU0MnLFxuICAgIGRhdGU6ICdNYXkgMTc4OCcsXG4gICAgc3RhcnRTdXBwb3J0OiA0OCxcbiAgICByb3VuZHM6IDIsXG4gICAgbGliZXJ0eU9iamVjdGlvbnM6IDEsXG4gICAgY29uY2VybnM6IFsnZXhlY3V0aXZlX3Bvd2VyJywgJ2ZlZGVyYWxfc3VwcmVtYWN5J10sXG4gICAgZmxhdm9yOiAnRGVsZWdhdGVzIHNjcnV0aW5pemUgZXhlY3V0aXZlIGF1dGhvcml0eSBhbmQgc3RhdGUgYXV0b25vbXkuJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdOSCcsXG4gICAgbmFtZTogJ05ldyBIYW1wc2hpcmUnLFxuICAgIGFiYnI6ICdOSCcsXG4gICAgZGF0ZTogJ0p1biAxNzg4JyxcbiAgICBzdGFydFN1cHBvcnQ6IDQ0LFxuICAgIHJvdW5kczogMyxcbiAgICBsaWJlcnR5T2JqZWN0aW9uczogMixcbiAgICBjb25jZXJuczogWydwcmVzc19mcmVlZG9tJywgJ3N0YW5kaW5nX2FybWllcycsICd0YXhhdGlvbl9jb21tZXJjZSddLFxuICAgIGZsYXZvcjogJ1Bpdm90YWwgbmludGgtc3RhdGUgY29udGVuZGVyXHUyMDE0bGliZXJ0eSBvYmplY3Rpb25zIG11c3QgYmUgYW5zd2VyZWQgdG8gYXZvaWQgZGVhZGxvY2suJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdWQScsXG4gICAgbmFtZTogJ1ZpcmdpbmlhJyxcbiAgICBhYmJyOiAnVkEnLFxuICAgIGRhdGU6ICdKdW4gMTc4OCcsXG4gICAgc3RhcnRTdXBwb3J0OiAzNixcbiAgICByb3VuZHM6IDMsXG4gICAgbGliZXJ0eU9iamVjdGlvbnM6IDMsXG4gICAgY29uY2VybnM6IFsnZmVkZXJhbF9zdXByZW1hY3knLCAndHJpYWxfYnlfanVyeScsICdwcmVzc19mcmVlZG9tJ10sXG4gICAgZmxhdm9yOiAnVGhlIGxhcmdlc3Qgc3RhdGUhIEludGVuc2UgQW50aS1GZWRlcmFsaXN0IG9wcG9zaXRpb24gZGVtYW5kcyBhIEJpbGwgb2YgUmlnaHRzIGNvbXByb21pc2UuJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdOWScsXG4gICAgbmFtZTogJ05ldyBZb3JrJyxcbiAgICBhYmJyOiAnTlknLFxuICAgIGRhdGU6ICdKdWwgMTc4OCcsXG4gICAgc3RhcnRTdXBwb3J0OiAzNCxcbiAgICByb3VuZHM6IDMsXG4gICAgbGliZXJ0eU9iamVjdGlvbnM6IDMsXG4gICAgY29uY2VybnM6IFsnZXhlY3V0aXZlX3Bvd2VyJywgJ3N0YW5kaW5nX2FybWllcycsICdmZWRlcmFsX3N1cHJlbWFjeSddLFxuICAgIGZsYXZvcjogJ0hlYXJ0IG9mIHRoZSBGZWRlcmFsaXN0IGVzc2F5IGNhbXBhaWduXHUyMDE0b25seSBiYWxhbmNlZCBwZXJzdWFzaW9uIGFuZCBsaWJlcnR5IHBsZWRnZXMgY2FuIHdpbi4nXG4gIH0sXG4gIHtcbiAgICBpZDogJ05DJyxcbiAgICBuYW1lOiAnTm9ydGggQ2Fyb2xpbmEnLFxuICAgIGFiYnI6ICdOQycsXG4gICAgZGF0ZTogJ0F1ZyAxNzg4JyxcbiAgICBzdGFydFN1cHBvcnQ6IDMyLFxuICAgIHJvdW5kczogMyxcbiAgICBsaWJlcnR5T2JqZWN0aW9uczogMyxcbiAgICBjb25jZXJuczogWydwcmVzc19mcmVlZG9tJywgJ3RyaWFsX2J5X2p1cnknLCAnc3RhbmRpbmdfYXJtaWVzJ10sXG4gICAgZmxhdm9yOiAnRmlybWx5IHJlZnVzZXMgcmF0aWZpY2F0aW9uIHVudGlsIGV4cGxpY2l0IGluZGl2aWR1YWwgcmlnaHRzIGFyZSBwbGVkZ2VkLidcbiAgfVxuXTtcblxuZXhwb3J0IGNvbnN0IEJST0FEU0lERV9DQVRBTE9HOiBPbWl0PEJyb2Fkc2lkZUNhcmQsICd1aWQnPltdID0gW1xuICAvLyBGZWRlcmFsaXN0IEVzc2F5cyAoNiBcdTIwMTQgb25lIHByaW1hcnkgcGVyIGNvbmNlcm4pXG4gIHtcbiAgICBpZDogJ2ZlZF9kZWZlbnNlJyxcbiAgICB0eXBlOiAnZmVkZXJhbGlzdCcsXG4gICAgZWRpdGlvblRhZzogJ0ZFREVSQUxJU1QgRVNTQVknLFxuICAgIHRpdGxlOiAnQ2l2aWxpYW4gQ29udHJvbCBvZiBBcm1zJyxcbiAgICBjb25jZXJuSWQ6ICdzdGFuZGluZ19hcm1pZXMnLFxuICAgIHN1bW1hcnk6ICdDb25ncmVzcyBsaW1pdHMgbWlsaXRhcnkgZnVuZGluZyB0byB0d28teWVhciB0ZXJtcywga2VlcGluZyBhcm1lZCBmb3JjZXMgYW5zd2VyYWJsZSB0byB0aGUgcGVvcGxlLicsXG4gICAgYmFzZVN3aW5nOiAzNixcbiAgICBsaWJlcnR5UmVsaWVmOiAwLFxuICAgIHN1YkJvbnVzOiAxNVxuICB9LFxuICB7XG4gICAgaWQ6ICdmZWRfdW5pb24nLFxuICAgIHR5cGU6ICdmZWRlcmFsaXN0JyxcbiAgICBlZGl0aW9uVGFnOiAnRkVERVJBTElTVCBFU1NBWScsXG4gICAgdGl0bGU6ICdDb21wb3VuZCBSZXB1YmxpYycsXG4gICAgY29uY2VybklkOiAnZmVkZXJhbF9zdXByZW1hY3knLFxuICAgIHN1bW1hcnk6ICdFbnVtZXJhdGVkIG5hdGlvbmFsIHBvd2VycyBsZWF2ZSBsb2NhbCBsYXdzIGFuZCByZXNlcnZlZCBhdXRob3JpdHkgZmlybWx5IGluIHN0YXRlIGhhbmRzLicsXG4gICAgYmFzZVN3aW5nOiAzNixcbiAgICBsaWJlcnR5UmVsaWVmOiAwLFxuICAgIHN1YkJvbnVzOiAxNVxuICB9LFxuICB7XG4gICAgaWQ6ICdmZWRfcHJlc3MnLFxuICAgIHR5cGU6ICdmZWRlcmFsaXN0JyxcbiAgICBlZGl0aW9uVGFnOiAnRkVERVJBTElTVCBFU1NBWScsXG4gICAgdGl0bGU6ICdQdWJsaWMgT3BpbmlvbiAmIEZyZWUgUHJlc3MnLFxuICAgIGNvbmNlcm5JZDogJ3ByZXNzX2ZyZWVkb20nLFxuICAgIHN1bW1hcnk6ICdBbiBvcGVuIHJlcHVibGljIHdpdGggbm8gcG93ZXIgZ3JhbnRlZCB0byBjZW5zb3IgcHJpbnRlcnMgcmVsaWVzIG9uIHdhdGNoZnVsIGNpdGl6ZW5zLicsXG4gICAgYmFzZVN3aW5nOiAzNCxcbiAgICBsaWJlcnR5UmVsaWVmOiAwLFxuICAgIHN1YkJvbnVzOiAxNVxuICB9LFxuICB7XG4gICAgaWQ6ICdmZWRfY2hlY2tzJyxcbiAgICB0eXBlOiAnZmVkZXJhbGlzdCcsXG4gICAgZWRpdGlvblRhZzogJ0ZFREVSQUxJU1QgRVNTQVknLFxuICAgIHRpdGxlOiAnQ2hlY2tzICYgQmFsYW5jZXMnLFxuICAgIGNvbmNlcm5JZDogJ2V4ZWN1dGl2ZV9wb3dlcicsXG4gICAgc3VtbWFyeTogJ0FtYml0aW9uIGNvdW50ZXJhY3RzIGFtYml0aW9uOiB2ZXRvIG92ZXJyaWRlcywgU2VuYXRlIGNvbnNlbnQsIGFuZCBpbXBlYWNobWVudCByZXN0cmFpbiB0aGUgUHJlc2lkZW50LicsXG4gICAgYmFzZVN3aW5nOiAzOCxcbiAgICBsaWJlcnR5UmVsaWVmOiAwLFxuICAgIHN1YkJvbnVzOiAxNVxuICB9LFxuICB7XG4gICAgaWQ6ICdmZWRfY291cnRzJyxcbiAgICB0eXBlOiAnZmVkZXJhbGlzdCcsXG4gICAgZWRpdGlvblRhZzogJ0ZFREVSQUxJU1QgRVNTQVknLFxuICAgIHRpdGxlOiAnSW5kZXBlbmRlbnQgSnVkaWNpYXJ5JyxcbiAgICBjb25jZXJuSWQ6ICd0cmlhbF9ieV9qdXJ5JyxcbiAgICBzdW1tYXJ5OiAnQ29uc3RpdHV0aW9uYWwgY291cnRzIHVwaG9sZCBjcmltaW5hbCBqdXJ5IHRyaWFscyBhbmQgZ3VhcmQgY2l0aXplbnMgZnJvbSBsZWdpc2xhdGl2ZSBvdmVycmVhY2guJyxcbiAgICBiYXNlU3dpbmc6IDM2LFxuICAgIGxpYmVydHlSZWxpZWY6IDAsXG4gICAgc3ViQm9udXM6IDE1XG4gIH0sXG4gIHtcbiAgICBpZDogJ2ZlZF9jb21tZXJjZScsXG4gICAgdHlwZTogJ2ZlZGVyYWxpc3QnLFxuICAgIGVkaXRpb25UYWc6ICdGRURFUkFMSVNUIEVTU0FZJyxcbiAgICB0aXRsZTogJ1VuaWZpZWQgVHJhZGUgJiBDcmVkaXQnLFxuICAgIGNvbmNlcm5JZDogJ3RheGF0aW9uX2NvbW1lcmNlJyxcbiAgICBzdW1tYXJ5OiAnT25lIG5hdGlvbmFsIHRhcmlmZiBlbmRzIGludGVyc3RhdGUgdHJhZGUgd2FycywgcGF5cyB3YXIgZGVidHMsIGFuZCByZXZpdmVzIGNvbG9uaWFsIGhhcmJvcnMuJyxcbiAgICBiYXNlU3dpbmc6IDM4LFxuICAgIGxpYmVydHlSZWxpZWY6IDAsXG4gICAgc3ViQm9udXM6IDE1XG4gIH0sXG5cbiAgLy8gQW50aS1GZWRlcmFsaXN0IENyaXRpcXVlcyAoNiBcdTIwMTQgb25lIHByaW1hcnkgcGVyIGNvbmNlcm4sIHJlbGlldmUgTGliZXJ0eSBPYmplY3Rpb25zISlcbiAge1xuICAgIGlkOiAnYW50aV9taWxpdGlhJyxcbiAgICB0eXBlOiAnYW50aWZlZGVyYWxpc3QnLFxuICAgIGVkaXRpb25UYWc6ICdBTlRJLUZFREVSQUxJU1QgQ1JJVElRVUUnLFxuICAgIHRpdGxlOiAnR3VhcmQgQWdhaW5zdCBTdGFuZGluZyBBcm1pZXMnLFxuICAgIGNvbmNlcm5JZDogJ3N0YW5kaW5nX2FybWllcycsXG4gICAgc3VtbWFyeTogJ0RlbWFuZHMgc3RyaWN0IHBlYWNldGltZSBhcm15IGJhbnMgYW5kIGV4cGxpY2l0IHByb3RlY3Rpb24gZm9yIGNpdGl6ZW4gbWlsaXRpYXMuJyxcbiAgICBiYXNlU3dpbmc6IDI0LFxuICAgIGxpYmVydHlSZWxpZWY6IDIsXG4gICAgc3ViQm9udXM6IDE4XG4gIH0sXG4gIHtcbiAgICBpZDogJ2FudGlfc3RhdGVzJyxcbiAgICB0eXBlOiAnYW50aWZlZGVyYWxpc3QnLFxuICAgIGVkaXRpb25UYWc6ICdBTlRJLUZFREVSQUxJU1QgQ1JJVElRVUUnLFxuICAgIHRpdGxlOiAnRGVmZW5kIFN0YXRlIFNvdmVyZWlnbnR5JyxcbiAgICBjb25jZXJuSWQ6ICdmZWRlcmFsX3N1cHJlbWFjeScsXG4gICAgc3VtbWFyeTogJ0luc2lzdHMgYWxsIHBvd2VycyBub3QgZXhwcmVzc2x5IGRlbGVnYXRlZCByZW1haW4gd2l0aCB0aGUgc3RhdGVzIGFuZCB0aGUgcGVvcGxlLicsXG4gICAgYmFzZVN3aW5nOiAyNCxcbiAgICBsaWJlcnR5UmVsaWVmOiAyLFxuICAgIHN1YkJvbnVzOiAxOFxuICB9LFxuICB7XG4gICAgaWQ6ICdhbnRpX3ByZXNzJyxcbiAgICB0eXBlOiAnYW50aWZlZGVyYWxpc3QnLFxuICAgIGVkaXRpb25UYWc6ICdBTlRJLUZFREVSQUxJU1QgQ1JJVElRVUUnLFxuICAgIHRpdGxlOiAnQ2hhcnRlciBmb3IgYSBGcmVlIFByZXNzJyxcbiAgICBjb25jZXJuSWQ6ICdwcmVzc19mcmVlZG9tJyxcbiAgICBzdW1tYXJ5OiAnQ2FsbHMgZm9yIHdyaXR0ZW4gZ3VhcmFudGVlcyBvZiBzcGVlY2gsIGFzc2VtYmx5LCBhbmQgdW5jZW5zb3JlZCBjb2xvbmlhbCBuZXdzcGFwZXJzLicsXG4gICAgYmFzZVN3aW5nOiAyNCxcbiAgICBsaWJlcnR5UmVsaWVmOiAyLFxuICAgIHN1YkJvbnVzOiAyMFxuICB9LFxuICB7XG4gICAgaWQ6ICdhbnRpX2V4ZWMnLFxuICAgIHR5cGU6ICdhbnRpZmVkZXJhbGlzdCcsXG4gICAgZWRpdGlvblRhZzogJ0FOVEktRkVERVJBTElTVCBDUklUSVFVRScsXG4gICAgdGl0bGU6ICdSZXN0cmFpbiB0aGUgQ2hpZWYgTWFnaXN0cmF0ZScsXG4gICAgY29uY2VybklkOiAnZXhlY3V0aXZlX3Bvd2VyJyxcbiAgICBzdW1tYXJ5OiAnV2FybnMgYWdhaW5zdCB1bmNoZWNrZWQgcGFyZG9ucyBhbmQgcGVycGV0dWFsIHJlLWVsZWN0aW9uIHdpdGhvdXQgY2xlYXIgY29uc3RpdHV0aW9uYWwgYm91bmRzLicsXG4gICAgYmFzZVN3aW5nOiAyNCxcbiAgICBsaWJlcnR5UmVsaWVmOiAyLFxuICAgIHN1YkJvbnVzOiAxOFxuICB9LFxuICB7XG4gICAgaWQ6ICdhbnRpX2p1cnknLFxuICAgIHR5cGU6ICdhbnRpZmVkZXJhbGlzdCcsXG4gICAgZWRpdGlvblRhZzogJ0FOVEktRkVERVJBTElTVCBDUklUSVFVRScsXG4gICAgdGl0bGU6ICdSaWdodCB0byBMb2NhbCBKdXJ5IFRyaWFscycsXG4gICAgY29uY2VybklkOiAndHJpYWxfYnlfanVyeScsXG4gICAgc3VtbWFyeTogJ0RlbWFuZHMgZ3VhcmFudGVlZCBjaXZpbCBhbmQgY3JpbWluYWwganVyaWVzIGluIHRoZSBjaXRpemVuXHUyMDE5cyBvd24gdmljaW5hZ2UuJyxcbiAgICBiYXNlU3dpbmc6IDI0LFxuICAgIGxpYmVydHlSZWxpZWY6IDIsXG4gICAgc3ViQm9udXM6IDE4XG4gIH0sXG4gIHtcbiAgICBpZDogJ2FudGlfdGF4JyxcbiAgICB0eXBlOiAnYW50aWZlZGVyYWxpc3QnLFxuICAgIGVkaXRpb25UYWc6ICdBTlRJLUZFREVSQUxJU1QgQ1JJVElRVUUnLFxuICAgIHRpdGxlOiAnRmFpciBMaW1pdHMgb24gRmVkZXJhbCBUYXhlcycsXG4gICAgY29uY2VybklkOiAndGF4YXRpb25fY29tbWVyY2UnLFxuICAgIHN1bW1hcnk6ICdDYWxscyBmb3IgdHJhbnNwYXJlbnQgcmVwcmVzZW50YXRpb24gYmVmb3JlIGRpcmVjdCB0YXhlcyBmYWxsIG9uIHJ1cmFsIGhvdXNlaG9sZHMuJyxcbiAgICBiYXNlU3dpbmc6IDI0LFxuICAgIGxpYmVydHlSZWxpZWY6IDIsXG4gICAgc3ViQm9udXM6IDE4XG4gIH1cbl07XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IEJST0FEU0lERV9DQVRBTE9HLCBDT05DRVJOUywgUkFUSUZJQ0FUSU9OX1RBUkdFVCwgU1RBVEVfQ09OVkVOVElPTlMgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHtcbiAgQnJvYWRzaWRlQ2FyZCxcbiAgQ29uY2VybklkLFxuICBFbmdpbmVTdGF0ZSxcbiAgUHVibGlzaFJlc3VsdCxcbiAgU3RhdGVQcm9ncmVzc1xufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBFbmdpbmVFdmVudHMge1xuICBjaGFuZ2U6IChzdGF0ZTogRW5naW5lU3RhdGUpID0+IHZvaWQ7XG4gIGNhcmRfcGxhY2VkOiAoY2FyZDogQnJvYWRzaWRlQ2FyZCkgPT4gdm9pZDtcbiAgd2F4X3RvZ2dsZWQ6IChhdHRhY2hlZDogYm9vbGVhbikgPT4gdm9pZDtcbiAgcHVibGlzaGVkOiAocmVzdWx0OiBQdWJsaXNoUmVzdWx0LCBjYXJkOiBCcm9hZHNpZGVDYXJkKSA9PiB2b2lkO1xuICBzdGF0ZV9yYXRpZmllZDogKHN0YXRlTmFtZTogc3RyaW5nLCB0b3RhbFJhdGlmaWVkOiBudW1iZXIpID0+IHZvaWQ7XG4gIHN0YXRlX2RlYWRsb2NrZWQ6IChzdGF0ZU5hbWU6IHN0cmluZykgPT4gdm9pZDtcbiAgYmFja2xhc2g6IChzaG9ydGFnZTogJ2luaycgfCAndHlwZScgfCBudWxsKSA9PiB2b2lkO1xuICBjb3VyaWVyX2Rpc3BhdGNoZWQ6ICgpID0+IHZvaWQ7XG4gIHN1Yl9kcml2ZTogKCkgPT4gdm9pZDtcbiAgZ2FtZW92ZXI6ICh2aWN0b3J5OiBib29sZWFuLCBzY29yZTogbnVtYmVyKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgUmF0aWZpY2F0aW9uRW5naW5lIGV4dGVuZHMgRXZlbnRFbWl0dGVyPEVuZ2luZUV2ZW50cz4ge1xuICBwdWJsaWMgc3RhdGU6IEVuZ2luZVN0YXRlO1xuICBwcml2YXRlIGNhcmRTZXEgPSAxO1xuICBwcml2YXRlIHJuZ1NlZWQgPSAxNzg3O1xuXG4gIGNvbnN0cnVjdG9yKGluaXRpYWxCZXN0U2NvcmUgPSAwKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUoaW5pdGlhbEJlc3RTY29yZSk7XG4gIH1cblxuICBwcml2YXRlIG5leHRSYW5kKCk6IG51bWJlciB7XG4gICAgLy8gRGV0ZXJtaW5pc3RpYyBMQ0cgZm9yIHJlcHJvZHVjaWJsZSBzaW11bGF0aW9uc1xuICAgIHRoaXMucm5nU2VlZCA9ICh0aGlzLnJuZ1NlZWQgKiAxNjY0NTI1ICsgMTAxMzkwNDIyMykgPj4+IDA7XG4gICAgcmV0dXJuIHRoaXMucm5nU2VlZCAvIDQyOTQ5NjcyOTY7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUluaXRpYWxTdGF0ZShiZXN0U2NvcmU6IG51bWJlcik6IEVuZ2luZVN0YXRlIHtcbiAgICBjb25zdCBzdGF0ZXM6IFN0YXRlUHJvZ3Jlc3NbXSA9IFNUQVRFX0NPTlZFTlRJT05TLm1hcCgoY2ZnLCBpZHgpID0+ICh7XG4gICAgICBpZDogY2ZnLmlkLFxuICAgICAgbmFtZTogY2ZnLm5hbWUsXG4gICAgICBhYmJyOiBjZmcuYWJicixcbiAgICAgIGRhdGU6IGNmZy5kYXRlLFxuICAgICAgc3RhdHVzOiBpZHggPT09IDAgPyAnYWN0aXZlJyA6ICdwZW5kaW5nJyxcbiAgICAgIHN1cHBvcnQ6IGNmZy5zdGFydFN1cHBvcnQsXG4gICAgICByb3VuZHNMZWZ0OiBjZmcucm91bmRzLFxuICAgICAgbWF4Um91bmRzOiBjZmcucm91bmRzLFxuICAgICAgbGliZXJ0eU9iamVjdGlvbnM6IGNmZy5saWJlcnR5T2JqZWN0aW9ucyxcbiAgICAgIGNvbmNlcm5zOiBbLi4uY2ZnLmNvbmNlcm5zXSxcbiAgICAgIGFjdGl2ZUNvbmNlcm5JbmRleDogMCxcbiAgICAgIGZsYXZvcjogY2ZnLmZsYXZvcixcbiAgICAgIHN1YkRyaXZlVXNlZDogZmFsc2VcbiAgICB9KSk7XG5cbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiAndGl0bGUnLFxuICAgICAgdmljdG9yeTogZmFsc2UsXG4gICAgICBsb3NzUmVhc29uOiBudWxsLFxuICAgICAgc2NvcmU6IDAsXG4gICAgICBiZXN0U2NvcmUsXG4gICAgICByYXRpZmllZENvdW50OiAwLFxuICAgICAgZGVhZGxvY2tlZENvdW50OiAwLFxuICAgICAgcmF0aWZpY2F0aW9uVGFyZ2V0OiBSQVRJRklDQVRJT05fVEFSR0VULFxuICAgICAgc3Vic2NyaXB0aW9uczogMTAwLFxuICAgICAgbWF4U3Vic2NyaXB0aW9uczogMjAwLFxuICAgICAgaW5rOiA0LFxuICAgICAgbWF4SW5rOiA1LFxuICAgICAgdHlwZU1ldGFsOiA0LFxuICAgICAgbWF4VHlwZU1ldGFsOiA1LFxuICAgICAgc2hvcnRhZ2U6IG51bGwsXG4gICAgICBhY3RpdmVTdGF0ZUluZGV4OiAwLFxuICAgICAgc3RhdGVzLFxuICAgICAgaGFuZDogW10sXG4gICAgICBwbGFjZWRDYXJkVWlkOiBudWxsLFxuICAgICAgYmlsbE9mUmlnaHRzQXR0YWNoZWQ6IGZhbHNlLFxuICAgICAgbGFzdFJlc3VsdDogbnVsbCxcbiAgICAgIHR1cm5Db3VudDogMCxcbiAgICAgIGVkaXRpb25zUHVibGlzaGVkOiAwLFxuICAgICAgcHJvdGVzdHNBY3RpdmU6IGZhbHNlLFxuICAgICAgcGF1c2VkOiBmYWxzZVxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgc2V0QmVzdFNjb3JlKGJlc3Q6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChiZXN0ID4gdGhpcy5zdGF0ZS5iZXN0U2NvcmUpIHtcbiAgICAgIHRoaXMuc3RhdGUuYmVzdFNjb3JlID0gYmVzdDtcbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGdldEFjdGl2ZVN0YXRlKCk6IFN0YXRlUHJvZ3Jlc3MgfCBudWxsIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5hY3RpdmVTdGF0ZUluZGV4IDwgMCB8fCB0aGlzLnN0YXRlLmFjdGl2ZVN0YXRlSW5kZXggPj0gdGhpcy5zdGF0ZS5zdGF0ZXMubGVuZ3RoKSB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXMuc3RhdGUuc3RhdGVzW3RoaXMuc3RhdGUuYWN0aXZlU3RhdGVJbmRleF07XG4gIH1cblxuICBwdWJsaWMgZ2V0QWN0aXZlQ29uY2VybigpOiBDb25jZXJuSWQgfCBudWxsIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuZ2V0QWN0aXZlU3RhdGUoKTtcbiAgICBpZiAoIXN0KSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gc3QuY29uY2VybnNbc3QuYWN0aXZlQ29uY2VybkluZGV4ICUgc3QuY29uY2VybnMubGVuZ3RoXTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0dhbWUoKTogdm9pZCB7XG4gICAgY29uc3QgYmVzdCA9IHRoaXMuc3RhdGUuYmVzdFNjb3JlO1xuICAgIHRoaXMucm5nU2VlZCA9IDE3ODcgKyBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiA5MDApO1xuICAgIHRoaXMuY2FyZFNlcSA9IDE7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKGJlc3QpO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuZHJhd0hhbmRGb3JBY3RpdmVTdGF0ZSgpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgcmV0dXJuVG9UaXRsZSgpOiB2b2lkIHtcbiAgICBjb25zdCBiZXN0ID0gdGhpcy5zdGF0ZS5iZXN0U2NvcmU7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKGJlc3QpO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3RpdGxlJztcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBtYWtlQ2FyZEluc3RhbmNlKHRlbXBsYXRlOiBPbWl0PEJyb2Fkc2lkZUNhcmQsICd1aWQnPik6IEJyb2Fkc2lkZUNhcmQge1xuICAgIHJldHVybiB7XG4gICAgICAuLi50ZW1wbGF0ZSxcbiAgICAgIHVpZDogYGNhcmRfJHt0aGlzLmNhcmRTZXErK31gXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0hhbmRGb3JBY3RpdmVTdGF0ZSgpOiB2b2lkIHtcbiAgICBjb25zdCBjb25jZXJuID0gdGhpcy5nZXRBY3RpdmVDb25jZXJuKCk7XG4gICAgaWYgKCFjb25jZXJuKSB7XG4gICAgICB0aGlzLnN0YXRlLmhhbmQgPSBbXTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBBbHdheXMgaW5jbHVkZSB0aGUgbWF0Y2hpbmcgRmVkZXJhbGlzdCBlc3NheSBhbmQgbWF0Y2hpbmcgQW50aS1GZWRlcmFsaXN0IGNyaXRpcXVlLFxuICAgIC8vIHBsdXMgMiBub24tbWF0Y2hpbmcgcml2YWwgZXNzYXlzICgxIEZlZCwgMSBBbnRpKSBzaHVmZmxlZCBpbnRvIHRoZSA0LWNhcmQgY291bnRlciB0cmF5LlxuICAgIGNvbnN0IGZlZE1hdGNoID0gQlJPQURTSURFX0NBVEFMT0cuZmluZCgoYykgPT4gYy50eXBlID09PSAnZmVkZXJhbGlzdCcgJiYgYy5jb25jZXJuSWQgPT09IGNvbmNlcm4pITtcbiAgICBjb25zdCBhbnRpTWF0Y2ggPSBCUk9BRFNJREVfQ0FUQUxPRy5maW5kKChjKSA9PiBjLnR5cGUgPT09ICdhbnRpZmVkZXJhbGlzdCcgJiYgYy5jb25jZXJuSWQgPT09IGNvbmNlcm4pITtcblxuICAgIGNvbnN0IG90aGVyRmVkcyA9IEJST0FEU0lERV9DQVRBTE9HLmZpbHRlcigoYykgPT4gYy50eXBlID09PSAnZmVkZXJhbGlzdCcgJiYgYy5jb25jZXJuSWQgIT09IGNvbmNlcm4pO1xuICAgIGNvbnN0IG90aGVyQW50aXMgPSBCUk9BRFNJREVfQ0FUQUxPRy5maWx0ZXIoKGMpID0+IGMudHlwZSA9PT0gJ2FudGlmZWRlcmFsaXN0JyAmJiBjLmNvbmNlcm5JZCAhPT0gY29uY2Vybik7XG5cbiAgICBjb25zdCBkaXN0cmFjdG9yRmVkID0gb3RoZXJGZWRzW01hdGguZmxvb3IodGhpcy5uZXh0UmFuZCgpICogb3RoZXJGZWRzLmxlbmd0aCldO1xuICAgIGNvbnN0IGRpc3RyYWN0b3JBbnRpID0gb3RoZXJBbnRpc1tNYXRoLmZsb29yKHRoaXMubmV4dFJhbmQoKSAqIG90aGVyQW50aXMubGVuZ3RoKV07XG5cbiAgICBjb25zdCBwaWNrZWQgPSBbZmVkTWF0Y2gsIGFudGlNYXRjaCwgZGlzdHJhY3RvckZlZCwgZGlzdHJhY3RvckFudGldLm1hcCgodCkgPT5cbiAgICAgIHRoaXMubWFrZUNhcmRJbnN0YW5jZSh0KVxuICAgICk7XG5cbiAgICAvLyBGaXNoZXItWWF0ZXMgc2h1ZmZsZVxuICAgIGZvciAobGV0IGkgPSBwaWNrZWQubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgICAgY29uc3QgaiA9IE1hdGguZmxvb3IodGhpcy5uZXh0UmFuZCgpICogKGkgKyAxKSk7XG4gICAgICBbcGlja2VkW2ldLCBwaWNrZWRbal1dID0gW3BpY2tlZFtqXSwgcGlja2VkW2ldXTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLmhhbmQgPSBwaWNrZWQ7XG4gICAgdGhpcy5zdGF0ZS5wbGFjZWRDYXJkVWlkID0gbnVsbDtcbiAgICB0aGlzLnN0YXRlLmJpbGxPZlJpZ2h0c0F0dGFjaGVkID0gZmFsc2U7XG4gIH1cblxuICBwdWJsaWMgcGxhY2VDYXJkKHVpZDogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGF1c2VkKSByZXR1cm47XG4gICAgaWYgKHVpZCA9PT0gbnVsbCkge1xuICAgICAgdGhpcy5zdGF0ZS5wbGFjZWRDYXJkVWlkID0gbnVsbDtcbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGNhcmQgPSB0aGlzLnN0YXRlLmhhbmQuZmluZCgoYykgPT4gYy51aWQgPT09IHVpZCk7XG4gICAgaWYgKCFjYXJkKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5wbGFjZWRDYXJkVWlkID0gdWlkO1xuICAgIHRoaXMuZW1pdCgnY2FyZF9wbGFjZWQnLCBjYXJkKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGdldFBsYWNlZENhcmQoKTogQnJvYWRzaWRlQ2FyZCB8IG51bGwge1xuICAgIGlmICghdGhpcy5zdGF0ZS5wbGFjZWRDYXJkVWlkKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gdGhpcy5zdGF0ZS5oYW5kLmZpbmQoKGMpID0+IGMudWlkID09PSB0aGlzLnN0YXRlLnBsYWNlZENhcmRVaWQpIHx8IG51bGw7XG4gIH1cblxuICBwdWJsaWMgY2FuQWZmb3JkQmlsbE9mUmlnaHRzKCk6IGJvb2xlYW4ge1xuICAgIC8vIE5lZWRzIDIgaW5rICgxIGZvciBicm9hZHNpZGUgKyAxIGZvciBzZWFsKSBhbmQgMSB0eXBlLCBPUiAxIGluayArIDEgdHlwZSArIDIwIGV4dHJhIHN1YnNcbiAgICByZXR1cm4gKFxuICAgICAgKHRoaXMuc3RhdGUuaW5rID49IDIgJiYgdGhpcy5zdGF0ZS50eXBlTWV0YWwgPj0gMSkgfHxcbiAgICAgICh0aGlzLnN0YXRlLmluayA+PSAxICYmIHRoaXMuc3RhdGUudHlwZU1ldGFsID49IDEgJiYgdGhpcy5zdGF0ZS5zdWJzY3JpcHRpb25zID49IDI1KVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlQmlsbE9mUmlnaHRzKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGF1c2VkKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKCF0aGlzLnN0YXRlLmJpbGxPZlJpZ2h0c0F0dGFjaGVkICYmICF0aGlzLmNhbkFmZm9yZEJpbGxPZlJpZ2h0cygpKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuYmlsbE9mUmlnaHRzQXR0YWNoZWQgPSAhdGhpcy5zdGF0ZS5iaWxsT2ZSaWdodHNBdHRhY2hlZDtcbiAgICB0aGlzLmVtaXQoJ3dheF90b2dnbGVkJywgdGhpcy5zdGF0ZS5iaWxsT2ZSaWdodHNBdHRhY2hlZCk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBjYW5QdWJsaXNoKCk6IHsgb2s6IGJvb2xlYW47IHJlYXNvbj86IHN0cmluZyB9IHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdQcmVzcyBjbG9zZWQnIH07XG4gICAgaWYgKCF0aGlzLnN0YXRlLnBsYWNlZENhcmRVaWQpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnUGxhY2UgYSBicm9hZHNpZGUgZmlyc3QnIH07XG4gICAgaWYgKHRoaXMuc3RhdGUuaW5rIDwgMSkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdPdXQgb2YgSW5rISBEaXNwYXRjaCBhIENvdXJpZXIuJyB9O1xuICAgIGlmICh0aGlzLnN0YXRlLnR5cGVNZXRhbCA8IDEpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnT3V0IG9mIExlYWQgVHlwZSEgRGlzcGF0Y2ggYSBDb3VyaWVyLicgfTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICB9XG5cbiAgcHVibGljIHB1Ymxpc2hQbGFjZWRDYXJkKCk6IFB1Ymxpc2hSZXN1bHQgfCBudWxsIHtcbiAgICBjb25zdCBjaGVjayA9IHRoaXMuY2FuUHVibGlzaCgpO1xuICAgIGlmICghY2hlY2sub2spIHJldHVybiBudWxsO1xuXG4gICAgY29uc3Qgc3QgPSB0aGlzLmdldEFjdGl2ZVN0YXRlKCk7XG4gICAgY29uc3QgY2FyZCA9IHRoaXMuZ2V0UGxhY2VkQ2FyZCgpO1xuICAgIGNvbnN0IGFjdGl2ZUNvbmNlcm4gPSB0aGlzLmdldEFjdGl2ZUNvbmNlcm4oKTtcbiAgICBpZiAoIXN0IHx8ICFjYXJkIHx8ICFhY3RpdmVDb25jZXJuKSByZXR1cm4gbnVsbDtcblxuICAgIGNvbnN0IHVzZUJvUiA9IHRoaXMuc3RhdGUuYmlsbE9mUmlnaHRzQXR0YWNoZWQ7XG5cbiAgICAvLyBTcGVuZCBzdXBwbGllc1xuICAgIHRoaXMuc3RhdGUuaW5rID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5pbmsgLSAxKTtcbiAgICB0aGlzLnN0YXRlLnR5cGVNZXRhbCA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUudHlwZU1ldGFsIC0gMSk7XG4gICAgbGV0IGJvclN1YkNvc3QgPSAwO1xuICAgIGlmICh1c2VCb1IpIHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLmluayA+PSAxKSB7XG4gICAgICAgIHRoaXMuc3RhdGUuaW5rIC09IDE7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBib3JTdWJDb3N0ID0gMjA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgaXNNYXRjaCA9IGNhcmQuY29uY2VybklkID09PSBhY3RpdmVDb25jZXJuO1xuICAgIGNvbnN0IGhpZ2hMaWJlcnR5UHJlc3N1cmUgPSBzdC5saWJlcnR5T2JqZWN0aW9ucyA+PSAyO1xuICAgIGxldCBvdXRjb21lOiBQdWJsaXNoUmVzdWx0WydvdXRjb21lJ10gPSAnc29saWQnO1xuICAgIGxldCBzdXBwb3J0RGVsdGEgPSAwO1xuICAgIGxldCBzdWJzRGVsdGEgPSAtYm9yU3ViQ29zdDtcbiAgICBsZXQgbGliZXJ0eURlbHRhID0gMDtcbiAgICBsZXQgaGVhZGxpbmUgPSAnJztcbiAgICBsZXQgZGV0YWlsID0gJyc7XG4gICAgbGV0IHNob3J0YWdlVHJpZ2dlcmVkOiAnaW5rJyB8ICd0eXBlJyB8IG51bGwgPSBudWxsO1xuXG4gICAgaWYgKCFpc01hdGNoKSB7XG4gICAgICAvLyBNaXNtYXRjaGVkIGVzc2F5IC0+IFBVQkxJQyBCQUNLTEFTSCFcbiAgICAgIG91dGNvbWUgPSAnYmFja2xhc2gnO1xuICAgICAgc3VwcG9ydERlbHRhID0gdXNlQm9SID8gNCA6IC04O1xuICAgICAgc3Vic0RlbHRhIC09IDI0O1xuICAgICAgdGhpcy5zdGF0ZS5wcm90ZXN0c0FjdGl2ZSA9IHRydWU7XG4gICAgICBzaG9ydGFnZVRyaWdnZXJlZCA9IHRoaXMuc3RhdGUudHVybkNvdW50ICUgMiA9PT0gMCA/ICdpbmsnIDogJ3R5cGUnO1xuICAgICAgdGhpcy5zdGF0ZS5zaG9ydGFnZSA9IHNob3J0YWdlVHJpZ2dlcmVkO1xuICAgICAgaWYgKHNob3J0YWdlVHJpZ2dlcmVkID09PSAnaW5rJykge1xuICAgICAgICB0aGlzLnN0YXRlLmluayA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuaW5rIC0gMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnN0YXRlLnR5cGVNZXRhbCA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUudHlwZU1ldGFsIC0gMSk7XG4gICAgICB9XG4gICAgICBoZWFkbGluZSA9IGBQVUJMSUMgQkFDS0xBU0ggSU4gJHtzdC5uYW1lLnRvVXBwZXJDYXNlKCl9IWA7XG4gICAgICBkZXRhaWwgPSBgRGVsZWdhdGVzIHdhbnRlZCAke0NPTkNFUk5TW2FjdGl2ZUNvbmNlcm5dLmxhYmVsfSwgbm90ICR7Q09OQ0VSTlNbY2FyZC5jb25jZXJuSWRdLmxhYmVsfS4gTG9jYWwgcHJvdGVzdHMgZGlzcnVwdCAke3Nob3J0YWdlVHJpZ2dlcmVkID09PSAnaW5rJyA/ICdpbmsnIDogJ2xlYWQgdHlwZSd9IHNoaXBtZW50cyFgO1xuICAgIH0gZWxzZSBpZiAoY2FyZC50eXBlID09PSAnZmVkZXJhbGlzdCcgJiYgaGlnaExpYmVydHlQcmVzc3VyZSAmJiAhdXNlQm9SKSB7XG4gICAgICAvLyBNYXRjaGVkIEZlZGVyYWxpc3QgZXNzYXksIEJVVCBpZ25vcmVkIGhpZ2ggQW50aS1GZWRlcmFsaXN0IGxpYmVydHkgb2JqZWN0aW9ucyAtPiBMSUJFUlRZIFNUQUxMIVxuICAgICAgb3V0Y29tZSA9ICdzdGFsbCc7XG4gICAgICBzdXBwb3J0RGVsdGEgPSAxMDtcbiAgICAgIHN1YnNEZWx0YSAtPSAxMjtcbiAgICAgIHRoaXMuc3RhdGUucHJvdGVzdHNBY3RpdmUgPSB0cnVlO1xuICAgICAgaGVhZGxpbmUgPSBgTElCRVJUWSBTVEFMTCBJTiAke3N0Lm5hbWUudG9VcHBlckNhc2UoKX0hYDtcbiAgICAgIGRldGFpbCA9IGBBbnRpLUZlZGVyYWxpc3RzIGJsb2NrIHRoZSB2b3RlISBTdGFtcCB0aGUgQmlsbCBvZiBSaWdodHMgQ29tcHJvbWlzZSBvciBwdWJsaXNoIGEgTGliZXJ0eSBDcml0aXF1ZSB0byBicmVhayB0aGUgc3RhbGwuYDtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gV2VsbC1tYXRjaGVkIGVkaXRpb24hXG4gICAgICB0aGlzLnN0YXRlLnByb3Rlc3RzQWN0aXZlID0gZmFsc2U7XG4gICAgICB0aGlzLnN0YXRlLnNob3J0YWdlID0gbnVsbDtcbiAgICAgIHN1cHBvcnREZWx0YSA9IGNhcmQuYmFzZVN3aW5nO1xuICAgICAgc3Vic0RlbHRhICs9IGNhcmQuc3ViQm9udXM7XG5cbiAgICAgIGlmIChjYXJkLnR5cGUgPT09ICdhbnRpZmVkZXJhbGlzdCcpIHtcbiAgICAgICAgY29uc3QgcmVsaWVmID0gTWF0aC5taW4oc3QubGliZXJ0eU9iamVjdGlvbnMsIGNhcmQubGliZXJ0eVJlbGllZik7XG4gICAgICAgIGxpYmVydHlEZWx0YSA9IC1yZWxpZWY7XG4gICAgICAgIHN0LmxpYmVydHlPYmplY3Rpb25zID0gTWF0aC5tYXgoMCwgc3QubGliZXJ0eU9iamVjdGlvbnMgLSByZWxpZWYpO1xuICAgICAgICBpZiAocmVsaWVmID4gMCkge1xuICAgICAgICAgIHN1cHBvcnREZWx0YSArPSAxMjtcbiAgICAgICAgICBvdXRjb21lID0gJ3RyaXVtcGgnO1xuICAgICAgICAgIGhlYWRsaW5lID0gYExJQkVSVFkgT0JKRUNUSU9OUyBFQVNFRCBJTiAke3N0Lm5hbWUudG9VcHBlckNhc2UoKX0hYDtcbiAgICAgICAgICBkZXRhaWwgPSBgQmFsYW5jZWQgcHJlc3Mgd2lucyBza2VwdGljYWwgZGVsZWdhdGVzICgrJHtzdXBwb3J0RGVsdGF9JSBSYXRpZmljYXRpb24sIC0ke3JlbGllZn0gTGliZXJ0eSBPYmplY3Rpb24pLmA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgb3V0Y29tZSA9ICdzb2xpZCc7XG4gICAgICAgICAgaGVhZGxpbmUgPSBgQ1JJVElRVUUgUFVCTElTSEVEIElOICR7c3QubmFtZS50b1VwcGVyQ2FzZSgpfWA7XG4gICAgICAgICAgZGV0YWlsID0gYFJlYWRlcnMgYXBwcmVjaWF0ZSBvcGVuIGRlYmF0ZSBvbiAke0NPTkNFUk5TW2FjdGl2ZUNvbmNlcm5dLmxhYmVsfSAoKyR7c3VwcG9ydERlbHRhfSUgUmF0aWZpY2F0aW9uKS5gO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBvdXRjb21lID0gJ3RyaXVtcGgnO1xuICAgICAgICBoZWFkbGluZSA9IGBGRURFUkFMSVNUIERJU1BBVENIIFNXQVlTICR7c3QubmFtZS50b1VwcGVyQ2FzZSgpfSFgO1xuICAgICAgICBkZXRhaWwgPSBgUGVyc3Vhc2l2ZSBhcmd1bWVudCBvbiAke0NPTkNFUk5TW2FjdGl2ZUNvbmNlcm5dLmxhYmVsfSBzdXJnZXMgcmF0aWZpY2F0aW9uICgrJHtzdXBwb3J0RGVsdGF9JSkuYDtcbiAgICAgIH1cblxuICAgICAgaWYgKHVzZUJvUikge1xuICAgICAgICBjb25zdCBoYWRMaWJlcnR5ID0gc3QubGliZXJ0eU9iamVjdGlvbnMgPiAwO1xuICAgICAgICBjb25zdCBjbGVhcmVkID0gc3QubGliZXJ0eU9iamVjdGlvbnM7XG4gICAgICAgIGxpYmVydHlEZWx0YSAtPSBjbGVhcmVkO1xuICAgICAgICBzdC5saWJlcnR5T2JqZWN0aW9ucyA9IDA7XG4gICAgICAgIGNvbnN0IGJvckJvbnVzID0gaGFkTGliZXJ0eSA/IDI4IDogMTQ7XG4gICAgICAgIHN1cHBvcnREZWx0YSArPSBib3JCb251cztcbiAgICAgICAgc3Vic0RlbHRhICs9IDEwO1xuICAgICAgICBvdXRjb21lID0gJ3RyaXVtcGgnO1xuICAgICAgICBoZWFkbGluZSA9IGBCSUxMIE9GIFJJR0hUUyBDT01QUk9NSVNFIFNXRUVQUyAke3N0Lm5hbWUudG9VcHBlckNhc2UoKX0hYDtcbiAgICAgICAgZGV0YWlsID0gaGFkTGliZXJ0eVxuICAgICAgICAgID8gYEV4cGxpY2l0IGxpYmVydHkgYW1lbmRtZW50cyB1bml0ZSBib3RoIGZhY3Rpb25zICgrJHtzdXBwb3J0RGVsdGF9JSBSYXRpZmljYXRpb24sIE9iamVjdGlvbnMgQ2xlYXJlZCEpLmBcbiAgICAgICAgICA6IGBDb25zdGl0dXRpb25hbCBzYWZlZ3VhcmQgcGxlZGdlIGJvb3N0cyB0cnVzdCAoKyR7c3VwcG9ydERlbHRhfSUgUmF0aWZpY2F0aW9uKS5gO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFwcGx5IGRlbHRhc1xuICAgIHN0LnN1cHBvcnQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHN0LnN1cHBvcnQgKyBzdXBwb3J0RGVsdGEpKTtcbiAgICBzdC5yb3VuZHNMZWZ0ID0gTWF0aC5tYXgoMCwgc3Qucm91bmRzTGVmdCAtIDEpO1xuICAgIHRoaXMuc3RhdGUuc3Vic2NyaXB0aW9ucyA9IE1hdGgubWF4KFxuICAgICAgMCxcbiAgICAgIE1hdGgubWluKHRoaXMuc3RhdGUubWF4U3Vic2NyaXB0aW9ucywgdGhpcy5zdGF0ZS5zdWJzY3JpcHRpb25zICsgc3Vic0RlbHRhKVxuICAgICk7XG4gICAgdGhpcy5zdGF0ZS50dXJuQ291bnQgKz0gMTtcbiAgICB0aGlzLnN0YXRlLmVkaXRpb25zUHVibGlzaGVkICs9IDE7XG5cbiAgICBpZiAob3V0Y29tZSA9PT0gJ3RyaXVtcGgnKSB7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDEyMCArICh1c2VCb1IgPyA2MCA6IDApO1xuICAgIH0gZWxzZSBpZiAob3V0Y29tZSA9PT0gJ3NvbGlkJykge1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSA3NTtcbiAgICB9IGVsc2UgaWYgKG91dGNvbWUgPT09ICdzdGFsbCcpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMjA7XG4gICAgfVxuXG4gICAgbGV0IHN0YXRlQ2hhbmdlZDogJ3JhdGlmaWVkJyB8ICdkZWFkbG9ja2VkJyB8IHVuZGVmaW5lZDtcblxuICAgIC8vIENoZWNrIGlmIHN0YXRlIHJhdGlmaWVkIG9yIGRlYWRsb2NrZWRcbiAgICBpZiAoc3Quc3VwcG9ydCA+PSAxMDApIHtcbiAgICAgIHN0LnN0YXR1cyA9ICdyYXRpZmllZCc7XG4gICAgICB0aGlzLnN0YXRlLnJhdGlmaWVkQ291bnQgKz0gMTtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgKz0gMjUwICsgc3Qucm91bmRzTGVmdCAqIDUwO1xuICAgICAgLy8gTW9kZXN0IHN1cHBseSByZXN0b2NrIGJldHdlZW4gY29udmVudGlvbnNcbiAgICAgIHRoaXMuc3RhdGUuaW5rID0gTWF0aC5taW4odGhpcy5zdGF0ZS5tYXhJbmssIHRoaXMuc3RhdGUuaW5rICsgMSk7XG4gICAgICB0aGlzLnN0YXRlLnR5cGVNZXRhbCA9IE1hdGgubWluKHRoaXMuc3RhdGUubWF4VHlwZU1ldGFsLCB0aGlzLnN0YXRlLnR5cGVNZXRhbCArIDEpO1xuICAgICAgc3RhdGVDaGFuZ2VkID0gJ3JhdGlmaWVkJztcbiAgICAgIGhlYWRsaW5lID0gYCR7c3QubmFtZS50b1VwcGVyQ2FzZSgpfSBSQVRJRklFUyBUSEUgQ09OU1RJVFVUSU9OIWA7XG4gICAgICBkZXRhaWwgPSBgJHt0aGlzLnN0YXRlLnJhdGlmaWVkQ291bnR9IG9mICR7dGhpcy5zdGF0ZS5yYXRpZmljYXRpb25UYXJnZXR9IHN0YXRlcyBzZWN1cmVkLiBGcmVzaCBpbmsgJiB0eXBlIGFycml2ZSBmb3IgdGhlIG5leHQgY29udmVudGlvbi5gO1xuICAgIH0gZWxzZSBpZiAoc3Qucm91bmRzTGVmdCA8PSAwKSB7XG4gICAgICBzdC5zdGF0dXMgPSAnZGVhZGxvY2tlZCc7XG4gICAgICB0aGlzLnN0YXRlLmRlYWRsb2NrZWRDb3VudCArPSAxO1xuICAgICAgdGhpcy5zdGF0ZS5zdWJzY3JpcHRpb25zID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5zdWJzY3JpcHRpb25zIC0gMTUpO1xuICAgICAgc3RhdGVDaGFuZ2VkID0gJ2RlYWRsb2NrZWQnO1xuICAgICAgaGVhZGxpbmUgPSBgJHtzdC5uYW1lLnRvVXBwZXJDYXNlKCl9IENPTlZFTlRJT04gREVBRExPQ0tTIWA7XG4gICAgICBkZXRhaWwgPSBgUmF0aWZpY2F0aW9uIHN0YWxsZWQgYXQgJHtzdC5zdXBwb3J0fSUuIFRoZSBwcmVzcyBtb3ZlcyBvbiB0byB0aGUgbmV4dCBwaXZvdGFsIHN0YXRlLmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIEFkdmFuY2UgdG8gdGhlIG5leHQgY29uc3RpdHV0aW9uYWwgY29uY2VybiBpbiB0aGlzIHN0YXRlXG4gICAgICBzdC5hY3RpdmVDb25jZXJuSW5kZXggPSAoc3QuYWN0aXZlQ29uY2VybkluZGV4ICsgMSkgJSBzdC5jb25jZXJucy5sZW5ndGg7XG4gICAgfVxuXG4gICAgY29uc3QgcmVzdWx0OiBQdWJsaXNoUmVzdWx0ID0ge1xuICAgICAgb3V0Y29tZSxcbiAgICAgIGhlYWRsaW5lLFxuICAgICAgZGV0YWlsLFxuICAgICAgc3VwcG9ydERlbHRhLFxuICAgICAgc3Vic0RlbHRhLFxuICAgICAgbGliZXJ0eURlbHRhLFxuICAgICAgc3RhdGVDaGFuZ2VkLFxuICAgICAgc2hvcnRhZ2VUcmlnZ2VyZWQsXG4gICAgICB1c2VkQmlsbE9mUmlnaHRzOiB1c2VCb1JcbiAgICB9O1xuICAgIHRoaXMuc3RhdGUubGFzdFJlc3VsdCA9IHJlc3VsdDtcblxuICAgIHRoaXMuZW1pdCgncHVibGlzaGVkJywgcmVzdWx0LCBjYXJkKTtcbiAgICBpZiAob3V0Y29tZSA9PT0gJ2JhY2tsYXNoJykge1xuICAgICAgdGhpcy5lbWl0KCdiYWNrbGFzaCcsIHNob3J0YWdlVHJpZ2dlcmVkKTtcbiAgICB9XG4gICAgaWYgKHN0YXRlQ2hhbmdlZCA9PT0gJ3JhdGlmaWVkJykge1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZV9yYXRpZmllZCcsIHN0Lm5hbWUsIHRoaXMuc3RhdGUucmF0aWZpZWRDb3VudCk7XG4gICAgfSBlbHNlIGlmIChzdGF0ZUNoYW5nZWQgPT09ICdkZWFkbG9ja2VkJykge1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZV9kZWFkbG9ja2VkJywgc3QubmFtZSk7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgd2luL2xvc3Mgb3IgYWR2YW5jZSB0byBuZXh0IHN0YXRlXG4gICAgdGhpcy5ldmFsdWF0ZUNhbXBhaWduUHJvZ3Jlc3Moc3RhdGVDaGFuZ2VkICE9PSB1bmRlZmluZWQpO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHJlc3VsdDtcbiAgfVxuXG4gIHByaXZhdGUgZXZhbHVhdGVDYW1wYWlnblByb2dyZXNzKHN0YXRlRmluaXNoZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICAvLyAxLiBWaWN0b3J5IGNoZWNrOiA5IHJhdGlmaWVkIHN0YXRlcyFcbiAgICBpZiAodGhpcy5zdGF0ZS5yYXRpZmllZENvdW50ID49IHRoaXMuc3RhdGUucmF0aWZpY2F0aW9uVGFyZ2V0KSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSB0cnVlO1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSB0aGlzLnN0YXRlLnN1YnNjcmlwdGlvbnMgKiA0O1xuICAgICAgaWYgKHRoaXMuc3RhdGUuc2NvcmUgPiB0aGlzLnN0YXRlLmJlc3RTY29yZSkge1xuICAgICAgICB0aGlzLnN0YXRlLmJlc3RTY29yZSA9IHRoaXMuc3RhdGUuc2NvcmU7XG4gICAgICB9XG4gICAgICB0aGlzLmVtaXQoJ2dhbWVvdmVyJywgdHJ1ZSwgdGhpcy5zdGF0ZS5zY29yZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gMi4gQmFua3J1cHRjeSBjaGVja1xuICAgIGlmICh0aGlzLnN0YXRlLnN1YnNjcmlwdGlvbnMgPD0gMCkge1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zdGF0ZS52aWN0b3J5ID0gZmFsc2U7XG4gICAgICB0aGlzLnN0YXRlLmxvc3NSZWFzb24gPVxuICAgICAgICAnWW91ciBuZXdzcGFwZXIgcmFuIG91dCBvZiBzdWJzY3JpcHRpb25zIGFmdGVyIG1vdW50aW5nIHB1YmxpYyBiYWNrbGFzaCBhbmQgaGFkIHRvIGNsb3NlIGl0cyBkb29ycy4nO1xuICAgICAgaWYgKHRoaXMuc3RhdGUuc2NvcmUgPiB0aGlzLnN0YXRlLmJlc3RTY29yZSkge1xuICAgICAgICB0aGlzLnN0YXRlLmJlc3RTY29yZSA9IHRoaXMuc3RhdGUuc2NvcmU7XG4gICAgICB9XG4gICAgICB0aGlzLmVtaXQoJ2dhbWVvdmVyJywgZmFsc2UsIHRoaXMuc3RhdGUuc2NvcmUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDMuIEFkdmFuY2UgdG8gbmV4dCBwZW5kaW5nIHN0YXRlIGlmIGN1cnJlbnQgZmluaXNoZWRcbiAgICBpZiAoc3RhdGVGaW5pc2hlZCkge1xuICAgICAgY29uc3QgbmV4dElkeCA9IHRoaXMuc3RhdGUuc3RhdGVzLmZpbmRJbmRleCgocykgPT4gcy5zdGF0dXMgPT09ICdwZW5kaW5nJyk7XG4gICAgICBjb25zdCByZW1haW5pbmdQZW5kaW5nID0gdGhpcy5zdGF0ZS5zdGF0ZXMuZmlsdGVyKChzKSA9PiBzLnN0YXR1cyA9PT0gJ3BlbmRpbmcnKS5sZW5ndGg7XG5cbiAgICAgIGlmIChuZXh0SWR4ID09PSAtMSB8fCB0aGlzLnN0YXRlLnJhdGlmaWVkQ291bnQgKyByZW1haW5pbmdQZW5kaW5nIDwgdGhpcy5zdGF0ZS5yYXRpZmljYXRpb25UYXJnZXQpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zdGF0ZS5sb3NzUmVhc29uID0gYFRvbyBtYW55IHBpdm90YWwgc3RhdGUgY29udmVudGlvbnMgZGVhZGxvY2tlZCAoJHt0aGlzLnN0YXRlLnJhdGlmaWVkQ291bnR9IG9mICR7dGhpcy5zdGF0ZS5yYXRpZmljYXRpb25UYXJnZXR9IHJhdGlmaWVkKS4gVGhlIFVuaW9uIGZlbGwgc2hvcnQgb2YgdGhlIDktc3RhdGUgdGhyZXNob2xkLmA7XG4gICAgICAgIGlmICh0aGlzLnN0YXRlLnNjb3JlID4gdGhpcy5zdGF0ZS5iZXN0U2NvcmUpIHtcbiAgICAgICAgICB0aGlzLnN0YXRlLmJlc3RTY29yZSA9IHRoaXMuc3RhdGUuc2NvcmU7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5lbWl0KCdnYW1lb3ZlcicsIGZhbHNlLCB0aGlzLnN0YXRlLnNjb3JlKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZVN0YXRlSW5kZXggPSBuZXh0SWR4O1xuICAgICAgdGhpcy5zdGF0ZS5zdGF0ZXNbbmV4dElkeF0uc3RhdHVzID0gJ2FjdGl2ZSc7XG4gICAgICB0aGlzLnN0YXRlLnByb3Rlc3RzQWN0aXZlID0gZmFsc2U7XG4gICAgICB0aGlzLnN0YXRlLnNob3J0YWdlID0gbnVsbDtcbiAgICB9XG5cbiAgICAvLyBEcmF3IGZyZXNoIGhhbmQgZm9yIHRoZSBjdXJyZW50IHN0YXRlICYgY29uY2VyblxuICAgIHRoaXMuZHJhd0hhbmRGb3JBY3RpdmVTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIGRpc3BhdGNoQ291cmllcigpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBhdXNlZCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLnN1YnNjcmlwdGlvbnMgPCAxNSkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLnN0YXRlLmluayA+PSB0aGlzLnN0YXRlLm1heEluayAmJiB0aGlzLnN0YXRlLnR5cGVNZXRhbCA+PSB0aGlzLnN0YXRlLm1heFR5cGVNZXRhbCAmJiAhdGhpcy5zdGF0ZS5zaG9ydGFnZSkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuc3Vic2NyaXB0aW9ucyA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuc3Vic2NyaXB0aW9ucyAtIDE1KTtcbiAgICB0aGlzLnN0YXRlLmluayA9IE1hdGgubWluKHRoaXMuc3RhdGUubWF4SW5rLCB0aGlzLnN0YXRlLmluayArIDIpO1xuICAgIHRoaXMuc3RhdGUudHlwZU1ldGFsID0gTWF0aC5taW4odGhpcy5zdGF0ZS5tYXhUeXBlTWV0YWwsIHRoaXMuc3RhdGUudHlwZU1ldGFsICsgMik7XG4gICAgdGhpcy5zdGF0ZS5zaG9ydGFnZSA9IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5wcm90ZXN0c0FjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuc3RhdGUubGFzdFJlc3VsdCA9IHtcbiAgICAgIG91dGNvbWU6ICdzb2xpZCcsXG4gICAgICBoZWFkbGluZTogJ0NPVVJJRVIgREVMSVZFUkVEIEZSRVNIIFNVUFBMSUVTIScsXG4gICAgICBkZXRhaWw6ICdTd2lmdCBwb3N0IHJpZGVycyByZXN0b2NrZWQgKzIgSW5rIGFuZCArMiBMZWFkIFR5cGUgKC0xNSBTdWJzY3JpcHRpb25zKS4nLFxuICAgICAgc3VwcG9ydERlbHRhOiAwLFxuICAgICAgc3Vic0RlbHRhOiAtMTUsXG4gICAgICBsaWJlcnR5RGVsdGE6IDAsXG4gICAgICB1c2VkQmlsbE9mUmlnaHRzOiBmYWxzZVxuICAgIH07XG4gICAgdGhpcy5lbWl0KCdjb3VyaWVyX2Rpc3BhdGNoZWQnKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHJ1blN1YnNjcmlwdGlvbkRyaXZlKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGF1c2VkKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgc3QgPSB0aGlzLmdldEFjdGl2ZVN0YXRlKCk7XG4gICAgaWYgKCFzdCB8fCBzdC5zdWJEcml2ZVVzZWQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS5pbmsgPCAxKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnN0YXRlLmluayAtPSAxO1xuICAgIHN0LnN1YkRyaXZlVXNlZCA9IHRydWU7XG4gICAgdGhpcy5zdGF0ZS5zdWJzY3JpcHRpb25zID0gTWF0aC5taW4odGhpcy5zdGF0ZS5tYXhTdWJzY3JpcHRpb25zLCB0aGlzLnN0YXRlLnN1YnNjcmlwdGlvbnMgKyAzMCk7XG4gICAgdGhpcy5zdGF0ZS5sYXN0UmVzdWx0ID0ge1xuICAgICAgb3V0Y29tZTogJ3NvbGlkJyxcbiAgICAgIGhlYWRsaW5lOiAnU1VCU0NSSVBUSU9OIERSSVZFIFNVQ0NFRURTIScsXG4gICAgICBkZXRhaWw6IGBUb3duIGNyaWVycyBzb2xkIHNwZWNpYWwgY29sb25pYWwgYWxtYW5hY3MgYWNyb3NzICR7c3QubmFtZX0gKCszMCBTdWJzY3JpcHRpb25zLCAtMSBJbmspLmAsXG4gICAgICBzdXBwb3J0RGVsdGE6IDAsXG4gICAgICBzdWJzRGVsdGE6IDMwLFxuICAgICAgbGliZXJ0eURlbHRhOiAwLFxuICAgICAgdXNlZEJpbGxPZlJpZ2h0czogZmFsc2VcbiAgICB9O1xuICAgIHRoaXMuZW1pdCgnc3ViX2RyaXZlJyk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQocGF1c2VkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSBwYXVzZWQ7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFJhdGlmaWNhdGlvbkVuZ2luZSB9IGZyb20gJy4vZW5naW5lJztcbmltcG9ydCB7IFB1Ymxpc2hSZXN1bHQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGZ1bmN0aW9uIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lOiBQaGFzZXIuR2FtZSk6IHZvaWQge1xuICBjb25zdCBub2RlcyA9IChnYW1lLnJlbmRlcmVyIGFzIHVua25vd24gYXMgeyByZW5kZXJOb2Rlcz86IHsgZ2V0Tm9kZT86IChrOiBzdHJpbmcpID0+IFJlY29yZDxzdHJpbmcsIHVua25vd24+IH0gfSlcbiAgICA/LnJlbmRlck5vZGVzO1xuICBjb25zdCBzdWJtaXR0ZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdTdWJtaXR0ZXJUaWxlU3ByaXRlJykgYXNcbiAgICB8IHsgX3JlbmRlck9wdGlvbnM/OiB7IHdyYXBGcmFtZTogYm9vbGVhbiB9IH1cbiAgICB8IHVuZGVmaW5lZDtcbiAgY29uc3QgdGV4dHVyZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdUZXh0dXJlclRpbGVTcHJpdGUnKSBhc1xuICAgIHwge1xuICAgICAgICBfaHdSZXBlYXRQYXRjaGVkPzogYm9vbGVhbjtcbiAgICAgICAgcnVuOiAoY3R4OiB1bmtub3duLCBnbzogeyBpc0Nyb3BwZWQ/OiBib29sZWFuIH0sIGVsOiB1bmtub3duKSA9PiB2b2lkO1xuICAgICAgICBmcmFtZT86IHtcbiAgICAgICAgICBzb3VyY2U/OiB7IGdsVGV4dHVyZT86IHsgd3JhcFM6IG51bWJlcjsgd3JhcFQ6IG51bWJlciB9IH07XG4gICAgICAgICAgdTA6IG51bWJlcjtcbiAgICAgICAgICB2MDogbnVtYmVyO1xuICAgICAgICAgIHUxOiBudW1iZXI7XG4gICAgICAgICAgdjE6IG51bWJlcjtcbiAgICAgICAgfTtcbiAgICAgICAgdXZNYXRyaXg/OiB7IHF1YWQ6IG51bWJlcltdIH07XG4gICAgICB9XG4gICAgfCB1bmRlZmluZWQ7XG4gIGlmICghc3VibWl0dGVyIHx8ICF0ZXh0dXJlciB8fCB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAoY3R4OiB1bmtub3duLCBnbzogeyBpc0Nyb3BwZWQ/OiBib29sZWFuIH0sIGVsOiB1bmtub3duKSB7XG4gICAgb3JpZ1J1bi5jYWxsKHRoaXMsIGN0eCwgZ28sIGVsKTtcbiAgICBjb25zdCBmID0gdGhpcy5mcmFtZTtcbiAgICBjb25zdCBnbFRleCA9IGY/LnNvdXJjZT8uZ2xUZXh0dXJlO1xuICAgIGNvbnN0IGh3UmVwZWF0ID1cbiAgICAgICFnby5pc0Nyb3BwZWQgJiZcbiAgICAgIGdsVGV4Py53cmFwUyA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZ2xUZXg/LndyYXBUID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBmPy51MCA9PT0gMCAmJlxuICAgICAgZj8udjAgPT09IDEgJiZcbiAgICAgIGY/LnUxID09PSAxICYmXG4gICAgICBmPy52MSA9PT0gMDtcbiAgICBpZiAoc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zKSB7XG4gICAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIH1cbiAgICBpZiAoaHdSZXBlYXQgJiYgdGhpcy51dk1hdHJpeD8ucXVhZCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmV4cG9ydCBjbGFzcyBDb3VudGVyU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGVuZ2luZTogUmF0aWZpY2F0aW9uRW5naW5lO1xuICBwcml2YXRlIHdvb2RCZz86IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIHZpZ25ldHRlPzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGNhbmRsZUdsb3c/OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBwcml2YXRlIGlua3dlbGw/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgdHlwZVRyYXk/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZ2F2ZWw/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY291cmllclBvdWNoPzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHByZXNzU3RhbXA/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgd2F4U2VhbD86IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBkdXN0TW90ZXM6IHsgb2JqOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjOyB2eDogbnVtYmVyOyB2eTogbnVtYmVyOyBwaGFzZTogbnVtYmVyIH1bXSA9IFtdO1xuICBwcml2YXRlIHByZXNzUmVzdFBvcyA9IHsgeDogMCwgeTogMCB9O1xuICBwcml2YXRlIHdheFJlc3RQb3MgPSB7IHg6IDAsIHk6IDAgfTtcbiAgcHJpdmF0ZSBwcmVzc0JlZFBvcyA9IHsgeDogMCwgeTogMCB9O1xuICBwcml2YXRlIG9uUmVzaXplQm91bmQ/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG4gIHByaXZhdGUgdW5zdWJzY3JpYmVyczogKCgpID0+IHZvaWQpW10gPSBbXTtcbiAgcHJpdmF0ZSBzaW1UaW1lID0gMDtcblxuICBjb25zdHJ1Y3RvcihlbmdpbmU6IFJhdGlmaWNhdGlvbkVuZ2luZSkge1xuICAgIHN1cGVyKHsga2V5OiAnQ291bnRlclNjZW5lJyB9KTtcbiAgICB0aGlzLmVuZ2luZSA9IGVuZ2luZTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY291bnRlcl93b29kJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9jb3VudGVyX3dvb2QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdpbmt3ZWxsX3F1aWxsJywgJ2Fzc2V0cy9zcHJpdGVzL2lua3dlbGxfcXVpbGwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwcmVzc19zdGFtcCcsICdhc3NldHMvc3ByaXRlcy9wcmVzc19zdGFtcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dheF9zZWFsJywgJ2Fzc2V0cy9zcHJpdGVzL3dheF9zZWFsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndHlwZV90cmF5JywgJ2Fzc2V0cy9zcHJpdGVzL3R5cGVfdHJheS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dhdmVsJywgJ2Fzc2V0cy9zcHJpdGVzL2dhdmVsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY291cmllcl9wb3VjaCcsICdhc3NldHMvc3ByaXRlcy9jb3VyaWVyX3BvdWNoLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmR1c3RNb3RlcyA9IFtdO1xuICAgIHRoaXMudW5zdWJzY3JpYmVycyA9IFtdO1xuXG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gU2VhbWxlc3Mgd29vZGVuIGNvdW50ZXIgc3VyZmFjZVxuICAgIHRoaXMud29vZEJnID0gdGhpcy5hZGQudGlsZVNwcml0ZSh3IC8gMiwgaCAvIDIsIHcsIGgsICdjb3VudGVyX3dvb2QnKTtcbiAgICB0aGlzLndvb2RCZy5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIHRoaXMud29vZEJnLnNldERlcHRoKDApO1xuXG4gICAgLy8gU3VidGxlIHdhcm0gY2FuZGxlbGlnaHQgcG9vbCBpbiB1cHBlci1sZWZ0L2NlbnRlclxuICAgIHRoaXMuY2FuZGxlR2xvdyA9IHRoaXMuYWRkLmNpcmNsZSh3ICogMC40NSwgaCAqIDAuMzIsIE1hdGgubWF4KHcsIGgpICogMC40OCwgMHhmZmQyOGEsIDAuMDgpO1xuICAgIHRoaXMuY2FuZGxlR2xvdy5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcbiAgICB0aGlzLmNhbmRsZUdsb3cuc2V0RGVwdGgoMSk7XG5cbiAgICAvLyBFZGdlIHZpZ25ldHRlIGZvciBjb3p5IGNhbmRsZWxpdCBwcmludHNob3AgZGVwdGhcbiAgICB0aGlzLnZpZ25ldHRlID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLnZpZ25ldHRlLnNldERlcHRoKDIpO1xuXG4gICAgLy8gVGFjdGlsZSB0b3AtZG93biB3b29kZW4gY291bnRlciBwcm9wc1xuICAgIHRoaXMuaW5rd2VsbCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdpbmt3ZWxsX3F1aWxsJykuc2V0RGVwdGgoNCkuc2V0QWxwaGEoMC45NSk7XG4gICAgdGhpcy50eXBlVHJheSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICd0eXBlX3RyYXknKS5zZXREZXB0aCg0KS5zZXRBbHBoYSgwLjk1KTtcbiAgICB0aGlzLmdhdmVsID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2dhdmVsJykuc2V0RGVwdGgoNCkuc2V0QWxwaGEoMC45Mik7XG4gICAgdGhpcy5jb3VyaWVyUG91Y2ggPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY291cmllcl9wb3VjaCcpLnNldERlcHRoKDQpLnNldEFscGhhKDAuOTIpO1xuICAgIHRoaXMud2F4U2VhbCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICd3YXhfc2VhbCcpLnNldERlcHRoKDYpLnNldEFscGhhKDAuOTYpO1xuICAgIHRoaXMucHJlc3NTdGFtcCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdwcmVzc19zdGFtcCcpLnNldERlcHRoKDgpLnNldEFscGhhKDAuOTgpO1xuXG4gICAgLy8gRmxvYXRpbmcgd2FybSBwYXJjaG1lbnQgZHVzdCBtb3Rlc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTg7IGkrKykge1xuICAgICAgY29uc3QgbW90ZSA9IHRoaXMuYWRkLmNpcmNsZShcbiAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHcpKSksXG4gICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oMCwgTWF0aC5tYXgoMSwgTWF0aC5mbG9vcihoKSkpLFxuICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMS4yLCAyLjgpLFxuICAgICAgICAweGY3ZTNiNSxcbiAgICAgICAgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuMTIsIDAuMzQpXG4gICAgICApO1xuICAgICAgbW90ZS5zZXREZXB0aCgzKTtcbiAgICAgIHRoaXMuZHVzdE1vdGVzLnB1c2goe1xuICAgICAgICBvYmo6IG1vdGUsXG4gICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTYsIDgpLFxuICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC05LCAtMyksXG4gICAgICAgIHBoYXNlOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMCwgTWF0aC5QSSAqIDIpXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBDcmVhdGUgc2ltcGxlIDh4OCBzb2Z0IGRvdCB0ZXh0dXJlIGZvciBwYXJ0aWNsZXMgKGd1YXJkIGFnYWluc3QgdGV4dHVyZSByZXVzZSBvbiByZXN0YXJ0KVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2lua19kcm9wJykpIHtcbiAgICAgIGNvbnN0IGdmeCA9IHRoaXMubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnZnguZmlsbFN0eWxlKDB4ZmZmZmZmLCAxKTtcbiAgICAgIGdmeC5maWxsQ2lyY2xlKDYsIDYsIDUpO1xuICAgICAgZ2Z4LmdlbmVyYXRlVGV4dHVyZSgnaW5rX2Ryb3AnLCAxMiwgMTIpO1xuICAgICAgZ2Z4LmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICB0aGlzLmxheW91dFByb3BzKHcsIGgpO1xuXG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFByb3BzKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcblxuICAgIC8vIEJpbmQgZW5naW5lIHZpc3VhbCBmZWVkYmFjayBldmVudHNcbiAgICBjb25zdCBvblB1Ymxpc2hlZCA9IChyZXN1bHQ6IFB1Ymxpc2hSZXN1bHQpID0+IHRoaXMuYW5pbWF0ZVByZXNzU2xhbShyZXN1bHQpO1xuICAgIGNvbnN0IG9uV2F4ID0gKGF0dGFjaGVkOiBib29sZWFuKSA9PiB0aGlzLmFuaW1hdGVXYXhTZWFsKGF0dGFjaGVkKTtcbiAgICBjb25zdCBvblJhdGlmaWVkID0gKCkgPT4gdGhpcy5hbmltYXRlR2F2ZWxDZWxlYnJhdGlvbigpO1xuICAgIGNvbnN0IG9uQmFja2xhc2ggPSAoKSA9PiB0aGlzLmFuaW1hdGVCYWNrbGFzaFNoYWtlKCk7XG4gICAgY29uc3Qgb25Db3VyaWVyID0gKCkgPT4gdGhpcy5hbmltYXRlQ291cmllckFycml2YWwoKTtcblxuICAgIHRoaXMuZW5naW5lLm9uKCdwdWJsaXNoZWQnLCBvblB1Ymxpc2hlZCk7XG4gICAgdGhpcy5lbmdpbmUub24oJ3dheF90b2dnbGVkJywgb25XYXgpO1xuICAgIHRoaXMuZW5naW5lLm9uKCdzdGF0ZV9yYXRpZmllZCcsIG9uUmF0aWZpZWQpO1xuICAgIHRoaXMuZW5naW5lLm9uKCdiYWNrbGFzaCcsIG9uQmFja2xhc2gpO1xuICAgIHRoaXMuZW5naW5lLm9uKCdjb3VyaWVyX2Rpc3BhdGNoZWQnLCBvbkNvdXJpZXIpO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXJzLnB1c2goXG4gICAgICAoKSA9PiB0aGlzLmVuZ2luZS5vZmYoJ3B1Ymxpc2hlZCcsIG9uUHVibGlzaGVkKSxcbiAgICAgICgpID0+IHRoaXMuZW5naW5lLm9mZignd2F4X3RvZ2dsZWQnLCBvbldheCksXG4gICAgICAoKSA9PiB0aGlzLmVuZ2luZS5vZmYoJ3N0YXRlX3JhdGlmaWVkJywgb25SYXRpZmllZCksXG4gICAgICAoKSA9PiB0aGlzLmVuZ2luZS5vZmYoJ2JhY2tsYXNoJywgb25CYWNrbGFzaCksXG4gICAgICAoKSA9PiB0aGlzLmVuZ2luZS5vZmYoJ2NvdXJpZXJfZGlzcGF0Y2hlZCcsIG9uQ291cmllcilcbiAgICApO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5vblJlc2l6ZUJvdW5kKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgICAgfVxuICAgICAgdGhpcy51bnN1YnNjcmliZXJzLmZvckVhY2goKGZuKSA9PiBmbigpKTtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVycyA9IFtdO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRQcm9wcyh3OiBudW1iZXIsIGg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLndvb2RCZykge1xuICAgICAgdGhpcy53b29kQmcuc2V0UG9zaXRpb24odyAvIDIsIGggLyAyKTtcbiAgICAgIHRoaXMud29vZEJnLnNldFNpemUodywgaCk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuY2FuZGxlR2xvdykge1xuICAgICAgdGhpcy5jYW5kbGVHbG93LnNldFBvc2l0aW9uKHcgKiAwLjQ4LCBoICogMC4zNCk7XG4gICAgICB0aGlzLmNhbmRsZUdsb3cuc2V0UmFkaXVzKE1hdGgubWF4KHcsIGgpICogMC40NSk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudmlnbmV0dGUpIHtcbiAgICAgIHRoaXMudmlnbmV0dGUuY2xlYXIoKTtcbiAgICAgIHRoaXMudmlnbmV0dGUuZmlsbFN0eWxlKDB4MTYwYzA1LCAwLjM2KTtcbiAgICAgIHRoaXMudmlnbmV0dGUuZmlsbFJlY3QoMCwgMCwgdywgTWF0aC5tYXgoMjQsIGggKiAwLjA2KSk7XG4gICAgICB0aGlzLnZpZ25ldHRlLmZpbGxSZWN0KDAsIGggLSBNYXRoLm1heCgyNCwgaCAqIDAuMDYpLCB3LCBNYXRoLm1heCgyNCwgaCAqIDAuMDYpKTtcbiAgICAgIHRoaXMudmlnbmV0dGUuZmlsbFJlY3QoMCwgMCwgTWF0aC5tYXgoMjAsIHcgKiAwLjA0KSwgaCk7XG4gICAgICB0aGlzLnZpZ25ldHRlLmZpbGxSZWN0KHcgLSBNYXRoLm1heCgyMCwgdyAqIDAuMDQpLCAwLCBNYXRoLm1heCgyMCwgdyAqIDAuMDQpLCBoKTtcbiAgICB9XG5cbiAgICBjb25zdCBjb21wYWN0ID0gaCA8IDUwMCB8fCB3IDwgODYwO1xuICAgIGNvbnN0IHByb3BTY2FsZSA9IGNvbXBhY3QgPyAwLjI4IDogMC40NDtcblxuICAgIHRoaXMucHJlc3NCZWRQb3MgPSB7IHg6IHcgKiAwLjY3LCB5OiBoICogMC40NiB9O1xuXG4gICAgLy8gUG9zaXRpb24gcHJvcHMgbmVhdGx5IGluIHRoZSBvdXRlciB0YWJsZXRvcCBtYXJnaW5zIHNvIHRoZXkgZnJhbWUgdGhlIHdvcmtzcGFjZVxuICAgIGlmICh0aGlzLmdhdmVsKSB7XG4gICAgICB0aGlzLmdhdmVsLnNldFBvc2l0aW9uKHcgKiAwLjA1NSwgaCAqIDAuMjQpLnNldFNjYWxlKHByb3BTY2FsZSAqIDAuOTIpLnNldEFuZ2xlKC0xOCk7XG4gICAgfVxuICAgIGlmICh0aGlzLmlua3dlbGwpIHtcbiAgICAgIHRoaXMuaW5rd2VsbC5zZXRQb3NpdGlvbih3ICogMC4wNTUsIGggKiAwLjU0KS5zZXRTY2FsZShwcm9wU2NhbGUgKiAwLjk1KS5zZXRBbmdsZSg4KTtcbiAgICB9XG4gICAgaWYgKHRoaXMudHlwZVRyYXkpIHtcbiAgICAgIHRoaXMudHlwZVRyYXkuc2V0UG9zaXRpb24odyAqIDAuOTQ1LCBoICogMC4yMykuc2V0U2NhbGUocHJvcFNjYWxlICogMC43Mikuc2V0QW5nbGUoOTApO1xuICAgIH1cbiAgICBpZiAodGhpcy5jb3VyaWVyUG91Y2gpIHtcbiAgICAgIHRoaXMuY291cmllclBvdWNoLnNldFBvc2l0aW9uKHcgKiAwLjk0NSwgaCAqIDAuNTYpLnNldFNjYWxlKHByb3BTY2FsZSAqIDAuODgpLnNldEFuZ2xlKC0xMik7XG4gICAgfVxuXG4gICAgdGhpcy5wcmVzc1Jlc3RQb3MgPSB7IHg6IHcgKiAwLjkzNSwgeTogaCAqIDAuNDEgfTtcbiAgICBpZiAodGhpcy5wcmVzc1N0YW1wKSB7XG4gICAgICB0aGlzLnByZXNzU3RhbXAuc2V0UG9zaXRpb24odGhpcy5wcmVzc1Jlc3RQb3MueCwgdGhpcy5wcmVzc1Jlc3RQb3MueSkuc2V0U2NhbGUocHJvcFNjYWxlICogMC42NSkuc2V0QW5nbGUoNCk7XG4gICAgfVxuXG4gICAgdGhpcy53YXhSZXN0UG9zID0geyB4OiB3ICogMC4wNTUsIHk6IGggKiAwLjM5IH07XG4gICAgaWYgKHRoaXMud2F4U2VhbCkge1xuICAgICAgdGhpcy53YXhTZWFsLnNldFBvc2l0aW9uKHRoaXMud2F4UmVzdFBvcy54LCB0aGlzLndheFJlc3RQb3MueSkuc2V0U2NhbGUocHJvcFNjYWxlICogMC42OCkuc2V0QW5nbGUoLTYpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEsIDUwKSAvIDEwMDA7XG4gICAgdGhpcy5zdGVwVmlzdWFscyhkdCk7XG4gIH1cblxuICBwdWJsaWMgc3RlcFZpc3VhbHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2ltVGltZSArPSBkdDtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG5cbiAgICBpZiAodGhpcy5jYW5kbGVHbG93KSB7XG4gICAgICB0aGlzLmNhbmRsZUdsb3cuc2V0QWxwaGEoMC4wNzUgKyBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiAzLjEpICogMC4wMTUpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLmR1c3RNb3Rlcykge1xuICAgICAgbS5vYmoueCArPSAobS52eCArIE1hdGguc2luKHRoaXMuc2ltVGltZSAqIDAuOCArIG0ucGhhc2UpICogNCkgKiBkdDtcbiAgICAgIG0ub2JqLnkgKz0gbS52eSAqIGR0O1xuICAgICAgaWYgKG0ub2JqLnkgPCAtNikge1xuICAgICAgICBtLm9iai55ID0gaCArIDY7XG4gICAgICAgIG0ub2JqLnggPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIE1hdGgubWF4KDEsIE1hdGguZmxvb3IodykpKTtcbiAgICAgIH1cbiAgICAgIGlmIChtLm9iai54IDwgLTYpIG0ub2JqLnggPSB3ICsgNjtcbiAgICAgIGlmIChtLm9iai54ID4gdyArIDYpIG0ub2JqLnggPSAtNjtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduQnVyc3QoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRpbnQ6IG51bWJlciwgY291bnQ6IG51bWJlciwgc3BlZWQgPSAxNTApOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmFkZC5pbWFnZSh4LCB5LCAnaW5rX2Ryb3AnKS5zZXRUaW50KHRpbnQpLnNldERlcHRoKDEyKTtcbiAgICAgIGNvbnN0IGFuZ2xlID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oc3BlZWQgKiAwLjM1LCBzcGVlZCk7XG4gICAgICBjb25zdCBzaXplID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuNDUsIDEuMzUpO1xuICAgICAgcC5zZXRTY2FsZShzaXplKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHAsXG4gICAgICAgIHg6IHggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0LFxuICAgICAgICB5OiB5ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCxcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIHNjYWxlOiAwLjEsXG4gICAgICAgIGR1cmF0aW9uOiBQaGFzZXIuTWF0aC5CZXR3ZWVuKDM2MCwgNjgwKSxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBwLmRlc3Ryb3koKVxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhbmltYXRlUHJlc3NTbGFtKHJlc3VsdDogUHVibGlzaFJlc3VsdCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5wcmVzc1N0YW1wKSByZXR1cm47XG4gICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKHRoaXMucHJlc3NTdGFtcCk7XG4gICAgY29uc3QgYmFzZVNjYWxlID0gdGhpcy5wcmVzc1N0YW1wLnNjYWxlWDtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnByZXNzU3RhbXAsXG4gICAgICB4OiB0aGlzLnByZXNzQmVkUG9zLngsXG4gICAgICB5OiB0aGlzLnByZXNzQmVkUG9zLnksXG4gICAgICBzY2FsZTogYmFzZVNjYWxlICogMS4zMixcbiAgICAgIGFuZ2xlOiAwLFxuICAgICAgZHVyYXRpb246IDE1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlSW4nLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMucHJlc3NTdGFtcCkgcmV0dXJuO1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxNDAsIHJlc3VsdC5vdXRjb21lID09PSAnYmFja2xhc2gnID8gMC4wMDggOiAwLjAwNCk7XG4gICAgICAgIGNvbnN0IHRpbnQgPVxuICAgICAgICAgIHJlc3VsdC5vdXRjb21lID09PSAnYmFja2xhc2gnXG4gICAgICAgICAgICA/IDB4YTgyNDI0XG4gICAgICAgICAgICA6IHJlc3VsdC51c2VkQmlsbE9mUmlnaHRzXG4gICAgICAgICAgICAgID8gMHhkNGE0MzhcbiAgICAgICAgICAgICAgOiAweDFkMzU1NztcbiAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KHRoaXMucHJlc3NCZWRQb3MueCwgdGhpcy5wcmVzc0JlZFBvcy55LCB0aW50LCAxOCwgMTcwKTtcblxuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHRoaXMucHJlc3NTdGFtcCxcbiAgICAgICAgICBzY2FsZTogYmFzZVNjYWxlICogMC45MixcbiAgICAgICAgICBkdXJhdGlvbjogNzUsXG4gICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgICBpZiAoIXRoaXMucHJlc3NTdGFtcCkgcmV0dXJuO1xuICAgICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgICAgdGFyZ2V0czogdGhpcy5wcmVzc1N0YW1wLFxuICAgICAgICAgICAgICB4OiB0aGlzLnByZXNzUmVzdFBvcy54LFxuICAgICAgICAgICAgICB5OiB0aGlzLnByZXNzUmVzdFBvcy55LFxuICAgICAgICAgICAgICBzY2FsZTogYmFzZVNjYWxlLFxuICAgICAgICAgICAgICBhbmdsZTogNCxcbiAgICAgICAgICAgICAgZHVyYXRpb246IDI4MCxcbiAgICAgICAgICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCdcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGFuaW1hdGVXYXhTZWFsKGF0dGFjaGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLndheFNlYWwpIHJldHVybjtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy53YXhTZWFsKTtcbiAgICBjb25zdCBiYXNlU2NhbGUgPSB0aGlzLnNjYWxlLmhlaWdodCA8IDUwMCB8fCB0aGlzLnNjYWxlLndpZHRoIDwgODYwID8gMC4yOCAqIDAuNjggOiAwLjQ0ICogMC42ODtcbiAgICBpZiAoYXR0YWNoZWQpIHtcbiAgICAgIHRoaXMuc3Bhd25CdXJzdCh0aGlzLndheFJlc3RQb3MueCwgdGhpcy53YXhSZXN0UG9zLnksIDB4ZDQzYjNiLCAxMCwgOTUpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogdGhpcy53YXhTZWFsLFxuICAgICAgICBzY2FsZTogYmFzZVNjYWxlICogMS4yNSxcbiAgICAgICAgYW5nbGU6IDEyLFxuICAgICAgICBkdXJhdGlvbjogMTMwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0J1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMud2F4U2VhbC5zZXRTY2FsZShiYXNlU2NhbGUpLnNldEFuZ2xlKC02KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFuaW1hdGVHYXZlbENlbGVicmF0aW9uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmdhdmVsKSB7XG4gICAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy5nYXZlbCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB0aGlzLmdhdmVsLFxuICAgICAgICBhbmdsZTogMTYsXG4gICAgICAgIHNjYWxlOiB0aGlzLmdhdmVsLnNjYWxlWCAqIDEuMjIsXG4gICAgICAgIGR1cmF0aW9uOiAxMjAsXG4gICAgICAgIHlveW86IHRydWUsXG4gICAgICAgIHJlcGVhdDogMSxcbiAgICAgICAgZWFzZTogJ1F1YWQuZWFzZUluT3V0J1xuICAgICAgfSk7XG4gICAgfVxuICAgIHRoaXMuc3Bhd25CdXJzdCh0aGlzLnNjYWxlLndpZHRoICogMC41LCB0aGlzLnNjYWxlLmhlaWdodCAqIDAuMzUsIDB4ZThiOTQ4LCAyOCwgMjQwKTtcbiAgfVxuXG4gIHByaXZhdGUgYW5pbWF0ZUJhY2tsYXNoU2hha2UoKTogdm9pZCB7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjIwLCAwLjAwOSk7XG4gICAgaWYgKHRoaXMuaW5rd2VsbCkge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogdGhpcy5pbmt3ZWxsLFxuICAgICAgICBhbmdsZTogMjIsXG4gICAgICAgIGR1cmF0aW9uOiA4MCxcbiAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgcmVwZWF0OiAyXG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKHRoaXMudHlwZVRyYXkpIHtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHRoaXMudHlwZVRyYXksXG4gICAgICAgIGFuZ2xlOiA5OCxcbiAgICAgICAgZHVyYXRpb246IDgwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICByZXBlYXQ6IDJcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYW5pbWF0ZUNvdXJpZXJBcnJpdmFsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jb3VyaWVyUG91Y2gpIHJldHVybjtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy5jb3VyaWVyUG91Y2gpO1xuICAgIHRoaXMuc3Bhd25CdXJzdCh0aGlzLmNvdXJpZXJQb3VjaC54LCB0aGlzLmNvdXJpZXJQb3VjaC55LCAweGYyZDE3OSwgMTIsIDExMCk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuY291cmllclBvdWNoLFxuICAgICAgc2NhbGU6IHRoaXMuY291cmllclBvdWNoLnNjYWxlWCAqIDEuMjUsXG4gICAgICBhbmdsZTogNixcbiAgICAgIGR1cmF0aW9uOiAxNTAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCdcbiAgICB9KTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuaW1wb3J0IHsgQ09OQ0VSTlMgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgUmF0aWZpY2F0aW9uRW5naW5lIH0gZnJvbSAnLi9lbmdpbmUnO1xuaW1wb3J0IHsgQnJvYWRzaWRlQ2FyZCwgRW5naW5lU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIFByZXNzVUkge1xuICBwcml2YXRlIGVuZ2luZTogUmF0aWZpY2F0aW9uRW5naW5lO1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgcm9vdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ3VpZGVPcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgaXNDb2Fyc2VQb2ludGVyID0gZmFsc2U7XG4gIHByaXZhdGUgZHJhZ2dpbmdVaWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICAvLyBDYWNoZWQgRE9NIHJlZmVyZW5jZXNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBnYW1lSHVkITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ2FtZW92ZXJPdmVybGF5ITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ3VpZGVPdmVybGF5ITogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0YWxseUNvdW50RWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGF0ZVN0cmlwRWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdWJzRWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBpbmtQaXBzRWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0eXBlUGlwc0VsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc2NvcmVFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG11dGVCdG4hOiBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHN0YXRlVGl0bGVFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YXRlRGF0ZUVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc3RhdGVGbGF2b3JFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN1cHBvcnRCYXJFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN1cHBvcnRQY3RFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJvdW5kc0VsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY29uY2VybkxhYmVsRWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjb25jZXJuUXVvdGVFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGxpYmVydHlCYWRnZUVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgbGliZXJ0eUFsZXJ0RWwhOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIHByZXNzQmVkRWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBwcmVzc1Nsb3RFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJvckJ0biE6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHB1Ymxpc2hCdG4hOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBjb3VyaWVyQnRuITogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgc3ViRHJpdmVCdG4hOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBzaG9ydGFnZUJhbm5lckVsITogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBmZWVkYmFja0Jhbm5lckVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZmVlZGJhY2tIZWFkbGluZUVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZmVlZGJhY2tEZXRhaWxFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGhpbnRCYXJFbCE6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGhhbmRUcmF5RWwhOiBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIHRpdGxlQmVzdEVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ2FtZW92ZXJIZWFkaW5nRWwhOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBnYW1lb3ZlclN1YkVsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ2FtZW92ZXJTdGF0c0VsITogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ2FtZW92ZXJOb3RlRWwhOiBIVE1MRWxlbWVudDtcblxuICBjb25zdHJ1Y3RvcihlbmdpbmU6IFJhdGlmaWNhdGlvbkVuZ2luZSwgYXVkaW86IEF1ZGlvTWFuYWdlciwgcm9vdDogSFRNTEVsZW1lbnQpIHtcbiAgICB0aGlzLmVuZ2luZSA9IGVuZ2luZTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5yb290ID0gcm9vdDtcbiAgICB0aGlzLmlzQ29hcnNlUG9pbnRlciA9XG4gICAgICB0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG5cbiAgICB0aGlzLmJ1aWxkRE9NKCk7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5yZW5kZXIodGhpcy5lbmdpbmUuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBlbnN1cmVBdWRpb1N0YXJ0ZWQoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgndGhlbWUnLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4yOCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZERPTSgpOiB2b2lkIHtcbiAgICBjb25zdCBpbnRlcmFjdFdvcmQgPSB0aGlzLmlzQ29hcnNlUG9pbnRlciA/ICdUYXAnIDogJ0NsaWNrIG9yIGRyYWcnO1xuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8IS0tIExJVkUgR0FNRVBMQVkgSFVEIC0tPlxuICAgICAgPGRpdiBpZD1cImdhbWUtaHVkXCIgY2xhc3M9XCJodWQtc2hlbGwgaGlkZGVuXCI+XG4gICAgICAgIDwhLS0gVE9QIExFREdFUiBCQVIgLS0+XG4gICAgICAgIDxoZWFkZXIgY2xhc3M9XCJ0b3AtbGVkZ2VyXCIgYXJpYS1sYWJlbD1cIlJhdGlmaWNhdGlvbiBMZWRnZXJcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWdyb3VwIHRhbGx5LWdyb3VwXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLXRpdGxlXCI+UkFUSUZJQ0FUSU9OIFRBTExZPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidGFsbHktcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGlkPVwidGFsbHktY291bnRcIiBjbGFzcz1cInRhbGx5LWNvdW50XCI+MCAvIDk8L3NwYW4+XG4gICAgICAgICAgICAgIDxkaXYgaWQ9XCJzdGF0ZS1zdHJpcFwiIGNsYXNzPVwic3RhdGUtc3RyaXBcIiBhcmlhLWxhYmVsPVwiU3RhdGUgY29udmVudGlvbnNcIj48L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxlZGdlci1ncm91cCByZXNvdXJjZXMtZ3JvdXBcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXBpbGxcIiB0aXRsZT1cIk5ld3NwYXBlciBTdWJzY3JpcHRpb25zICgwID0gQmFua3J1cHRjeSlcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LWxhYmVsXCI+U1VCUzwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gaWQ9XCJzdWJzLXZhbFwiIGNsYXNzPVwic3RhdC12YWx1ZVwiPjEwMDwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtcGlsbFwiIHRpdGxlPVwiUHJpbnRpbmcgSW5rIFN1cHBseVwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtbGFiZWxcIj5JTks8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGlkPVwiaW5rLXBpcHNcIiBjbGFzcz1cInBpcC1yb3dcIj48L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXBpbGxcIiB0aXRsZT1cIkxlYWQgUHJpbnRpbmcgVHlwZSBTdXBwbHlcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGF0LWxhYmVsXCI+VFlQRTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gaWQ9XCJ0eXBlLXBpcHNcIiBjbGFzcz1cInBpcC1yb3dcIj48L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXBpbGwgc2NvcmUtcGlsbFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInN0YXQtbGFiZWxcIj5TQ09SRTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gaWQ9XCJzY29yZS12YWxcIiBjbGFzcz1cInN0YXQtdmFsdWVcIj4wPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLWFjdGlvbnNcIj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tZ3VpZGVcIiBjbGFzcz1cImljb24tYnRuXCIgdHlwZT1cImJ1dHRvblwiIGFyaWEtbGFiZWw9XCJIb3cgdG8gUGxheVwiPj8gR3VpZGU8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tbXV0ZVwiIGNsYXNzPVwiaWNvbi1idG5cIiB0eXBlPVwiYnV0dG9uXCIgYXJpYS1sYWJlbD1cIlRvZ2dsZSBTb3VuZFwiPlNvdW5kOiBPbjwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2hlYWRlcj5cblxuICAgICAgICA8IS0tIERJRUdFVElDIEZFRURCQUNLIC8gR0FaRVRURSBCQU5ORVIgLS0+XG4gICAgICAgIDxkaXYgaWQ9XCJmZWVkYmFjay1iYW5uZXJcIiBjbGFzcz1cImZlZWRiYWNrLWJhbm5lciBoaWRkZW5cIiByb2xlPVwic3RhdHVzXCIgYXJpYS1saXZlPVwicG9saXRlXCI+XG4gICAgICAgICAgPHN0cm9uZyBpZD1cImZlZWRiYWNrLWhlYWRsaW5lXCI+PC9zdHJvbmc+XG4gICAgICAgICAgPHNwYW4gaWQ9XCJmZWVkYmFjay1kZXRhaWxcIj48L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDwhLS0gQ0VOVEVSIFdPT0RFTiBDT1VOVEVSIFdPUktTUEFDRSAtLT5cbiAgICAgICAgPG1haW4gY2xhc3M9XCJjb3VudGVyLXdvcmtzcGFjZVwiPlxuICAgICAgICAgIDwhLS0gTEVGVDogQUNUSVZFIFNUQVRFIENPTlZFTlRJT04gRElTUEFUQ0ggLS0+XG4gICAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJwYXJjaG1lbnQtcGFuZWwgY29udmVudGlvbi1wYW5lbFwiIGFyaWEtbGFiZWw9XCJTdGF0ZSBSYXRpZnlpbmcgQ29udmVudGlvblwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLWhlYWRlci1yb3dcIj5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwia2lja2VyXCI+QUNUSVZFIFJBVElGWUlORyBDT05WRU5USU9OPC9kaXY+XG4gICAgICAgICAgICAgICAgPGgyIGlkPVwic3RhdGUtdGl0bGVcIiBjbGFzcz1cInN0YXRlLXRpdGxlXCI+RGVsYXdhcmU8L2gyPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGEtcmlnaHRcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBpZD1cInN0YXRlLWRhdGVcIiBjbGFzcz1cImRhdGUtc3RhbXBcIj5EZWMgMTc4Nzwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhbiBpZD1cInJvdW5kcy1sZWZ0XCIgY2xhc3M9XCJyb3VuZHMtYmFkZ2VcIj4yIEVkaXRpb25zIExlZnQ8L3NwYW4+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxwIGlkPVwic3RhdGUtZmxhdm9yXCIgY2xhc3M9XCJzdGF0ZS1mbGF2b3JcIj48L3A+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1ibG9ja1wiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItbGFiZWwtcm93XCI+XG4gICAgICAgICAgICAgICAgPHNwYW4+UkFUSUZJQ0FUSU9OIFNVUFBPUlQ8L3NwYW4+XG4gICAgICAgICAgICAgICAgPHN0cm9uZyBpZD1cInN1cHBvcnQtcGN0XCI+NjUlIC8gMTAwJTwvc3Ryb25nPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRyYWNrXCI+XG4gICAgICAgICAgICAgICAgPGRpdiBpZD1cInN1cHBvcnQtYmFyXCIgY2xhc3M9XCJtZXRlci1maWxsXCIgc3R5bGU9XCJ3aWR0aDogNjUlXCI+PC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb25jZXJuLWJveFwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29uY2Vybi1oZWFkZXJcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNvbmNlcm4ta2lja2VyXCI+Q09OU1RJVFVUSU9OQUwgQ09OQ0VSTjwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhbiBpZD1cImNvbmNlcm4tbGFiZWxcIiBjbGFzcz1cImNvbmNlcm4tcGlsbFwiPlRheGF0aW9uICZhbXA7IENvbW1lcmNlPC9zcGFuPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPHAgaWQ9XCJjb25jZXJuLXF1b3RlXCIgY2xhc3M9XCJjb25jZXJuLXF1b3RlXCI+PC9wPlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJsaWJlcnR5LXJvd1wiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGliZXJ0eS1zdGF0dXNcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImxpYmVydHkta2lja2VyXCI+QU5USS1GRURFUkFMSVNUIExJQkVSVFkgT0JKRUNUSU9OUzo8L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4gaWQ9XCJsaWJlcnR5LWJhZGdlXCIgY2xhc3M9XCJsaWJlcnR5LWJhZGdlXCI+TE9XPC9zcGFuPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBpZD1cImxpYmVydHktYWxlcnRcIiBjbGFzcz1cImxpYmVydHktYWxlcnQgaGlkZGVuXCI+XG4gICAgICAgICAgICAgICAgTGliZXJ0eSBTdGFsbCBSaXNrISBTdGFtcCB0aGUgQmlsbCBvZiBSaWdodHMgb3IgcHJpbnQgYSBMaWJlcnR5IENyaXRpcXVlLlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvc2VjdGlvbj5cblxuICAgICAgICAgIDwhLS0gUklHSFQ6IFRIRSBXT09ERU4gUFJFU1MgQkVEIC0tPlxuICAgICAgICAgIDxzZWN0aW9uIGNsYXNzPVwicGFyY2htZW50LXBhbmVsIHByZXNzLXBhbmVsXCIgYXJpYS1sYWJlbD1cIlByaW50aW5nIFByZXNzIEJlZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLWhlYWRlci1yb3dcIj5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwia2lja2VyXCI+V09PREVOIFBSRVNTIEJFRDwvZGl2PlxuICAgICAgICAgICAgICAgIDxoMiBjbGFzcz1cInByZXNzLXRpdGxlXCI+Q29tcG9zZSBOZXh0IEVkaXRpb248L2gyPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBpZD1cInNob3J0YWdlLWJhbm5lclwiIGNsYXNzPVwic2hvcnRhZ2UtYmFkZ2UgaGlkZGVuXCI+U0hPUlRBR0U8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGlkPVwicHJlc3MtYmVkXCIgY2xhc3M9XCJwcmVzcy1iZWRcIiB0YWJpbmRleD1cIjBcIiBhcmlhLWxhYmVsPVwiUHJlc3MgYmVkIGRyb3Agem9uZVwiPlxuICAgICAgICAgICAgICA8ZGl2IGlkPVwicHJlc3Mtc2xvdFwiIGNsYXNzPVwicHJlc3Mtc2xvdC1lbXB0eVwiPlxuICAgICAgICAgICAgICAgICR7aW50ZXJhY3RXb3JkfSBhIGJyb2Fkc2lkZSBiZWxvdyB0byBwbGFjZSBpdCBvbiB0aGUgcHJlc3MgYmVkLlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJlc3MtY29udHJvbHNcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1ib3JcIiBjbGFzcz1cImJvci1idG5cIiB0eXBlPVwiYnV0dG9uXCI+XG4gICAgICAgICAgICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy93YXhfc2VhbC5wbmdcIiBhbHQ9XCJcIiBjbGFzcz1cImJ0bi1zcHJpdGUtaWNvblwiIC8+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJib3ItYnRuLXRleHRcIj5cbiAgICAgICAgICAgICAgICAgIDxzdHJvbmc+QmlsbCBvZiBSaWdodHMgU2VhbDwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgPHNtYWxsPitDb21wcm9taXNlIFx1MDBCNyBDbGVhcnMgT2JqZWN0aW9ucyAoLTEgSW5rKTwvc21hbGw+XG4gICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICA8L2J1dHRvbj5cblxuICAgICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXB1Ymxpc2hcIiBjbGFzcz1cInB1Ymxpc2gtYnRuXCIgdHlwZT1cImJ1dHRvblwiIGRpc2FibGVkPlxuICAgICAgICAgICAgICAgIFBSSU5UICZhbXA7IFBVQkxJU0hcbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN1cHBseS1hY3Rpb25zXCI+XG4gICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tY291cmllclwiIGNsYXNzPVwic3VwcGx5LWJ0blwiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL2NvdXJpZXJfcG91Y2gucG5nXCIgYWx0PVwiXCIgY2xhc3M9XCJtaW5pLWljb25cIiAvPlxuICAgICAgICAgICAgICAgIDxzcGFuPkNvdXJpZXIgKCsyIEluay9UeXBlIFx1MDBCNyAtMTUgU3Vicyk8L3NwYW4+XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXN1YmRyaXZlXCIgY2xhc3M9XCJzdXBwbHktYnRuXCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvaW5rd2VsbF9xdWlsbC5wbmdcIiBhbHQ9XCJcIiBjbGFzcz1cIm1pbmktaWNvblwiIC8+XG4gICAgICAgICAgICAgICAgPHNwYW4+QWxtYW5hYyBEcml2ZSAoKzMwIFN1YnMgXHUwMEI3IC0xIEluayk8L3NwYW4+XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgICA8L21haW4+XG5cbiAgICAgICAgPCEtLSBDT05DSVNFIEhJTlQgUklCQk9OIC0tPlxuICAgICAgICA8ZGl2IGlkPVwiaGludC1iYXJcIiBjbGFzcz1cImhpbnQtYmFyXCI+PC9kaXY+XG5cbiAgICAgICAgPCEtLSBCT1RUT006IEJST0FEU0lERSBDT1VOVEVSIFRSQVkgLS0+XG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwiYnJvYWRzaWRlLXRyYXlcIiBhcmlhLWxhYmVsPVwiQXZhaWxhYmxlIEJyb2Fkc2lkZXNcIj5cbiAgICAgICAgICA8ZGl2IGlkPVwiaGFuZC10cmF5XCIgY2xhc3M9XCJoYW5kLWdyaWRcIj48L2Rpdj5cbiAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDwhLS0gVElUTEUgU0NSRUVOIE9WRVJMQVkgLS0+XG4gICAgICA8ZGl2IGlkPVwidGl0bGUtb3ZlcmxheVwiIGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImJyb2Fkc2hlZXQtbW9kYWwgdGl0bGUtbW9kYWxcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWFzdGhlYWQtcnVsZVwiPlBISUxBREVMUEhJQSBcdTAwQjcgMTc4N1x1MjAxMzE3ODggXHUwMEI3IFNQRUNJQUwgR0FaRVRURSBFRElUSU9OPC9kaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwibWFzdGhlYWQtdGl0bGVcIj5USEUgUkFUSUZJQ0FUSU9OIFBSRVNTPC9oMT5cbiAgICAgICAgICA8cCBjbGFzcz1cIm1hc3RoZWFkLXN1YnRpdGxlXCI+XG4gICAgICAgICAgICBBcnJhbmdlIEZlZGVyYWxpc3QgZXNzYXlzLCBBbnRpLUZlZGVyYWxpc3QgY3JpdGlxdWVzLCBhbmQgdGhlIEJpbGwgb2YgUmlnaHRzIGNvbXByb21pc2Ugb24geW91ciB3b29kZW4gY291bnRlciB0byBzZWN1cmUgPHN0cm9uZz45IHJhdGlmaWVkIHN0YXRlczwvc3Ryb25nPi5cbiAgICAgICAgICA8L3A+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJpbWVyLWdyaWRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwcmltZXItY2FyZFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInByaW1lci1udW1cIj5JPC9zcGFuPlxuICAgICAgICAgICAgICA8c3Ryb25nPk1hdGNoIHRoZSBDb25jZXJuPC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxwPlJlYWQgZWFjaCBzdGF0ZSBjb252ZW50aW9uXHUyMDE5cyBDb25zdGl0dXRpb25hbCBDb25jZXJuIGFuZCBwbGFjZSBhIG1hdGNoaW5nIGJyb2Fkc2lkZSBvbiB0aGUgUHJlc3MgQmVkLjwvcD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInByaW1lci1jYXJkXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicHJpbWVyLW51bVwiPklJPC9zcGFuPlxuICAgICAgICAgICAgICA8c3Ryb25nPkJyZWFrIExpYmVydHkgU3RhbGxzPC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxwPldoZW4gTGliZXJ0eSBPYmplY3Rpb25zIHJ1biBIaWdoLCBzdGFtcCB0aGUgPGVtPkJpbGwgb2YgUmlnaHRzIFNlYWw8L2VtPiBvciBwdWJsaXNoIGEgQ3JpdGlxdWUgdG8gcHJldmVudCBkZWFkbG9jay48L3A+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwcmltZXItY2FyZFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInByaW1lci1udW1cIj5JSUk8L3NwYW4+XG4gICAgICAgICAgICAgIDxzdHJvbmc+QXZvaWQgUHVibGljIEJhY2tsYXNoPC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxwPk1pc21hdGNoZWQgZXNzYXlzIHNwYXJrIHByb3Rlc3RzLCBzdWJzY3JpcHRpb24gZHJvcHMsIGFuZCBpbmsvdHlwZSBzaG9ydGFnZXMuIERpc3BhdGNoIENvdXJpZXJzIHRvIHJlc3RvY2shPC9wPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtZm9vdGVyXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXN0YXJ0XCIgY2xhc3M9XCJwcmltYXJ5LWN0YVwiIHR5cGU9XCJidXR0b25cIj5PUEVOIFRIRSBQUkVTUzwvYnV0dG9uPlxuICAgICAgICAgICAgPGRpdiBpZD1cInRpdGxlLWJlc3RcIiBjbGFzcz1cImJlc3Qtc2NvcmUtbm90ZSBoaWRkZW5cIj48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPCEtLSBIT1cgVE8gUExBWSBNT0RBTCAtLT5cbiAgICAgIDxkaXYgaWQ9XCJndWlkZS1vdmVybGF5XCIgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcCBoaWRkZW5cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImJyb2Fkc2hlZXQtbW9kYWwgZ3VpZGUtbW9kYWxcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWFzdGhlYWQtcnVsZVwiPlBVQkxJU0hFUlx1MjAxOVMgSEFOREJPT0sgXHUwMEI3IDE3ODdcdTIwMTMxNzg4PC9kaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtaGVhZGluZ1wiPkhvdyB0byBSdW4gVGhlIFJhdGlmaWNhdGlvbiBQcmVzczwvaDI+XG4gICAgICAgICAgPHVsIGNsYXNzPVwiZ3VpZGUtbGlzdFwiPlxuICAgICAgICAgICAgPGxpPjxzdHJvbmc+V2luIENvbmRpdGlvbjo8L3N0cm9uZz4gUmF0aWZ5IDxzdHJvbmc+OSBvZiAxMSBzdGF0ZXM8L3N0cm9uZz4gYmVmb3JlIHN1YnNjcmlwdGlvbnMgZHJvcCB0byAwIG9yIHRvbyBtYW55IHBpdm90YWwgY29udmVudGlvbnMgZGVhZGxvY2suPC9saT5cbiAgICAgICAgICAgIDxsaT48c3Ryb25nPk1hdGNoIENvbmNlcm5zOjwvc3Ryb25nPiBFYWNoIHN0YXRlIGRlYmF0ZXMgYSBDb25zdGl0dXRpb25hbCBDb25jZXJuIChlLmcuLCA8ZW0+U3RhbmRpbmcgQXJtaWVzPC9lbT4sIDxlbT5GZWRlcmFsIFN1cHJlbWFjeTwvZW0+LCA8ZW0+UHJlc3MgRnJlZWRvbTwvZW0+KS4gJHtpbnRlcmFjdFdvcmR9IGEgYnJvYWRzaWRlIG1hdGNoaW5nIHRoYXQgY29uY2VybiBvbnRvIHRoZSBQcmVzcyBCZWQsIHRoZW4gY2xpY2sgPHN0cm9uZz5QUklOVCAmYW1wOyBQVUJMSVNIPC9zdHJvbmc+LjwvbGk+XG4gICAgICAgICAgICA8bGk+PHN0cm9uZz5GZWRlcmFsaXN0IHZzLiBBbnRpLUZlZGVyYWxpc3Q6PC9zdHJvbmc+IEZlZGVyYWxpc3QgZXNzYXlzIGRlbGl2ZXIgc3Ryb25nIFJhdGlmaWNhdGlvbiBzd2luZ3M7IEFudGktRmVkZXJhbGlzdCBjcml0aXF1ZXMgZWFzZSBMaWJlcnR5IE9iamVjdGlvbnMgYW5kIGdyb3cgc3Vic2NyaXB0aW9ucy48L2xpPlxuICAgICAgICAgICAgPGxpPjxzdHJvbmc+QmlsbCBvZiBSaWdodHMgQ29tcHJvbWlzZTo8L3N0cm9uZz4gV2hlbiBhIHN0YXRlXHUyMDE5cyBMaWJlcnR5IE9iamVjdGlvbnMgYXJlIDxzdHJvbmc+SElHSDwvc3Ryb25nPiBvciA8c3Ryb25nPkNSSVRJQ0FMPC9zdHJvbmc+LCBwdXJlIEZlZGVyYWxpc3QgZXNzYXlzIHN0YWxsLiBDbGljayB0aGUgPHN0cm9uZz5CaWxsIG9mIFJpZ2h0cyBTZWFsPC9zdHJvbmc+IHRvIGFkZCBleHBsaWNpdCBsaWJlcnR5IGFtZW5kbWVudHMgYW5kIHN3ZWVwIHRoZSB2b3RlITwvbGk+XG4gICAgICAgICAgICA8bGk+PHN0cm9uZz5NYW5hZ2UgQmFja2xhc2ggJmFtcDsgU3VwcGxpZXM6PC9zdHJvbmc+IE1pc21hdGNoZWQgZXNzYXlzIHRyaWdnZXIgcHJvdGVzdHMsIHN1YnNjcmlwdGlvbiBsb3NzLCBhbmQgSW5rL1R5cGUgc2hvcnRhZ2VzLiBVc2UgPHN0cm9uZz5Db3VyaWVyPC9zdHJvbmc+IHRvIHJlc3RvY2sgc3VwcGxpZXMgb3IgPHN0cm9uZz5BbG1hbmFjIERyaXZlPC9zdHJvbmc+IHRvIHJhbGx5IHN1YnNjcmlwdGlvbnMuPC9saT5cbiAgICAgICAgICA8L3VsPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNsb3NlLWd1aWRlXCIgY2xhc3M9XCJwcmltYXJ5LWN0YVwiIHR5cGU9XCJidXR0b25cIj5CQUNLIFRPIENPVU5URVI8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPCEtLSBHQU1FIE9WRVIgLyBWSUNUT1JZIE1PREFMIC0tPlxuICAgICAgPGRpdiBpZD1cImdhbWVvdmVyLW92ZXJsYXlcIiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wIGhpZGRlblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYnJvYWRzaGVldC1tb2RhbCBnYW1lb3Zlci1tb2RhbFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtYXN0aGVhZC1ydWxlXCI+Q09OVkVOVElPTiBGSU5BTCBESVNQQVRDSCBcdTAwQjcgMTc4ODwvZGl2PlxuICAgICAgICAgIDxoMiBpZD1cImdhbWVvdmVyLWhlYWRpbmdcIiBjbGFzcz1cIm1vZGFsLWhlYWRpbmdcIj5USEUgQ09OU1RJVFVUSU9OIElTIFJBVElGSUVEITwvaDI+XG4gICAgICAgICAgPHAgaWQ9XCJnYW1lb3Zlci1zdWJcIiBjbGFzcz1cImdhbWVvdmVyLXN1YlwiPjwvcD5cbiAgICAgICAgICA8ZGl2IGlkPVwiZ2FtZW92ZXItc3RhdHNcIiBjbGFzcz1cImdhbWVvdmVyLXN0YXRzXCI+PC9kaXY+XG4gICAgICAgICAgPHAgaWQ9XCJnYW1lb3Zlci1ub3RlXCIgY2xhc3M9XCJnYW1lb3Zlci1ub3RlXCI+PC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXBsYXktYWdhaW5cIiBjbGFzcz1cInByaW1hcnktY3RhXCIgdHlwZT1cImJ1dHRvblwiPlBSSU5UIE5FVyBFRElUSU9OPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMudGl0bGVPdmVybGF5ID0gdGhpcy5xKCcjdGl0bGUtb3ZlcmxheScpO1xuICAgIHRoaXMuZ2FtZUh1ZCA9IHRoaXMucSgnI2dhbWUtaHVkJyk7XG4gICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkgPSB0aGlzLnEoJyNnYW1lb3Zlci1vdmVybGF5Jyk7XG4gICAgdGhpcy5ndWlkZU92ZXJsYXkgPSB0aGlzLnEoJyNndWlkZS1vdmVybGF5Jyk7XG5cbiAgICB0aGlzLnRhbGx5Q291bnRFbCA9IHRoaXMucSgnI3RhbGx5LWNvdW50Jyk7XG4gICAgdGhpcy5zdGF0ZVN0cmlwRWwgPSB0aGlzLnEoJyNzdGF0ZS1zdHJpcCcpO1xuICAgIHRoaXMuc3Vic0VsID0gdGhpcy5xKCcjc3Vicy12YWwnKTtcbiAgICB0aGlzLmlua1BpcHNFbCA9IHRoaXMucSgnI2luay1waXBzJyk7XG4gICAgdGhpcy50eXBlUGlwc0VsID0gdGhpcy5xKCcjdHlwZS1waXBzJyk7XG4gICAgdGhpcy5zY29yZUVsID0gdGhpcy5xKCcjc2NvcmUtdmFsJyk7XG4gICAgdGhpcy5tdXRlQnRuID0gdGhpcy5xKCcjYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAgIHRoaXMuc3RhdGVUaXRsZUVsID0gdGhpcy5xKCcjc3RhdGUtdGl0bGUnKTtcbiAgICB0aGlzLnN0YXRlRGF0ZUVsID0gdGhpcy5xKCcjc3RhdGUtZGF0ZScpO1xuICAgIHRoaXMuc3RhdGVGbGF2b3JFbCA9IHRoaXMucSgnI3N0YXRlLWZsYXZvcicpO1xuICAgIHRoaXMuc3VwcG9ydEJhckVsID0gdGhpcy5xKCcjc3VwcG9ydC1iYXInKTtcbiAgICB0aGlzLnN1cHBvcnRQY3RFbCA9IHRoaXMucSgnI3N1cHBvcnQtcGN0Jyk7XG4gICAgdGhpcy5yb3VuZHNFbCA9IHRoaXMucSgnI3JvdW5kcy1sZWZ0Jyk7XG4gICAgdGhpcy5jb25jZXJuTGFiZWxFbCA9IHRoaXMucSgnI2NvbmNlcm4tbGFiZWwnKTtcbiAgICB0aGlzLmNvbmNlcm5RdW90ZUVsID0gdGhpcy5xKCcjY29uY2Vybi1xdW90ZScpO1xuICAgIHRoaXMubGliZXJ0eUJhZGdlRWwgPSB0aGlzLnEoJyNsaWJlcnR5LWJhZGdlJyk7XG4gICAgdGhpcy5saWJlcnR5QWxlcnRFbCA9IHRoaXMucSgnI2xpYmVydHktYWxlcnQnKTtcblxuICAgIHRoaXMucHJlc3NCZWRFbCA9IHRoaXMucSgnI3ByZXNzLWJlZCcpO1xuICAgIHRoaXMucHJlc3NTbG90RWwgPSB0aGlzLnEoJyNwcmVzcy1zbG90Jyk7XG4gICAgdGhpcy5ib3JCdG4gPSB0aGlzLnEoJyNidG4tYm9yJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5wdWJsaXNoQnRuID0gdGhpcy5xKCcjYnRuLXB1Ymxpc2gnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmNvdXJpZXJCdG4gPSB0aGlzLnEoJyNidG4tY291cmllcicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuc3ViRHJpdmVCdG4gPSB0aGlzLnEoJyNidG4tc3ViZHJpdmUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLnNob3J0YWdlQmFubmVyRWwgPSB0aGlzLnEoJyNzaG9ydGFnZS1iYW5uZXInKTtcblxuICAgIHRoaXMuZmVlZGJhY2tCYW5uZXJFbCA9IHRoaXMucSgnI2ZlZWRiYWNrLWJhbm5lcicpO1xuICAgIHRoaXMuZmVlZGJhY2tIZWFkbGluZUVsID0gdGhpcy5xKCcjZmVlZGJhY2staGVhZGxpbmUnKTtcbiAgICB0aGlzLmZlZWRiYWNrRGV0YWlsRWwgPSB0aGlzLnEoJyNmZWVkYmFjay1kZXRhaWwnKTtcbiAgICB0aGlzLmhpbnRCYXJFbCA9IHRoaXMucSgnI2hpbnQtYmFyJyk7XG4gICAgdGhpcy5oYW5kVHJheUVsID0gdGhpcy5xKCcjaGFuZC10cmF5Jyk7XG5cbiAgICB0aGlzLnRpdGxlQmVzdEVsID0gdGhpcy5xKCcjdGl0bGUtYmVzdCcpO1xuICAgIHRoaXMuZ2FtZW92ZXJIZWFkaW5nRWwgPSB0aGlzLnEoJyNnYW1lb3Zlci1oZWFkaW5nJyk7XG4gICAgdGhpcy5nYW1lb3ZlclN1YkVsID0gdGhpcy5xKCcjZ2FtZW92ZXItc3ViJyk7XG4gICAgdGhpcy5nYW1lb3ZlclN0YXRzRWwgPSB0aGlzLnEoJyNnYW1lb3Zlci1zdGF0cycpO1xuICAgIHRoaXMuZ2FtZW92ZXJOb3RlRWwgPSB0aGlzLnEoJyNnYW1lb3Zlci1ub3RlJyk7XG4gIH1cblxuICBwcml2YXRlIHEoc2VsZWN0b3I6IHN0cmluZyk6IEhUTUxFbGVtZW50IHtcbiAgICBjb25zdCBlbCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKHNlbGVjdG9yKTtcbiAgICBpZiAoIWVsKSB0aHJvdyBuZXcgRXJyb3IoYE1pc3NpbmcgVUkgZWxlbWVudDogJHtzZWxlY3Rvcn1gKTtcbiAgICByZXR1cm4gZWwgYXMgSFRNTEVsZW1lbnQ7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgLy8gRmlyc3QgdXNlciBnZXN0dXJlIHVubG9ja3MgYXVkaW8gZXZlcnl3aGVyZVxuICAgIGNvbnN0IHVubG9ja09uY2UgPSAoKSA9PiB0aGlzLmVuc3VyZUF1ZGlvU3RhcnRlZCgpO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIHVubG9ja09uY2UsIHsgcGFzc2l2ZTogdHJ1ZSB9KTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHVubG9ja09uY2UsIHsgcGFzc2l2ZTogdHJ1ZSB9KTtcblxuICAgIHRoaXMucSgnI2J0bi1zdGFydCcpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbnN1cmVBdWRpb1N0YXJ0ZWQoKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGFwZXInLCB7IHZvbHVtZTogMC42NSB9KTtcbiAgICAgIHRoaXMuZW5naW5lLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5xKCcjYnRuLXBsYXktYWdhaW4nKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZW5zdXJlQXVkaW9TdGFydGVkKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BhcGVyJywgeyB2b2x1bWU6IDAuNjUgfSk7XG4gICAgICB0aGlzLmVuZ2luZS5zdGFydE5ld0dhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucSgnI2J0bi1ndWlkZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbnN1cmVBdWRpb1N0YXJ0ZWQoKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncXVpbGwnLCB7IHZvbHVtZTogMC41IH0pO1xuICAgICAgdGhpcy5ndWlkZU9wZW4gPSB0cnVlO1xuICAgICAgdGhpcy5ndWlkZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnEoJyNidG4tY2xvc2UtZ3VpZGUnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGFwZXInLCB7IHZvbHVtZTogMC41IH0pO1xuICAgICAgdGhpcy5ndWlkZU9wZW4gPSBmYWxzZTtcbiAgICAgIHRoaXMuZ3VpZGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5tdXRlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbnN1cmVBdWRpb1N0YXJ0ZWQoKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLm11dGVCdG4udGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICAgIH0pO1xuXG4gICAgdGhpcy5ib3JCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuc3VyZUF1ZGlvU3RhcnRlZCgpO1xuICAgICAgY29uc3QgdG9nZ2xlZCA9IHRoaXMuZW5naW5lLnRvZ2dsZUJpbGxPZlJpZ2h0cygpO1xuICAgICAgaWYgKHRvZ2dsZWQpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd3YXgnLCB7IHZvbHVtZTogMC43IH0pO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5wdWJsaXNoQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbnN1cmVBdWRpb1N0YXJ0ZWQoKTtcbiAgICAgIHRoaXMuZW5naW5lLnB1Ymxpc2hQbGFjZWRDYXJkKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmNvdXJpZXJCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuc3VyZUF1ZGlvU3RhcnRlZCgpO1xuICAgICAgaWYgKHRoaXMuZW5naW5lLmRpc3BhdGNoQ291cmllcigpKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY291cmllcicsIHsgdm9sdW1lOiAwLjcgfSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnN1YkRyaXZlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5lbnN1cmVBdWRpb1N0YXJ0ZWQoKTtcbiAgICAgIGlmICh0aGlzLmVuZ2luZS5ydW5TdWJzY3JpcHRpb25Ecml2ZSgpKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncXVpbGwnLCB7IHZvbHVtZTogMC43IH0pO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gRHJhZy1hbmQtZHJvcCBzdXBwb3J0IG9udG8gUHJlc3MgQmVkXG4gICAgdGhpcy5wcmVzc0JlZEVsLmFkZEV2ZW50TGlzdGVuZXIoJ2RyYWdvdmVyJywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHRoaXMucHJlc3NCZWRFbC5jbGFzc0xpc3QuYWRkKCdkcmFnLW92ZXInKTtcbiAgICB9KTtcbiAgICB0aGlzLnByZXNzQmVkRWwuYWRkRXZlbnRMaXN0ZW5lcignZHJhZ2xlYXZlJywgKCkgPT4ge1xuICAgICAgdGhpcy5wcmVzc0JlZEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2RyYWctb3ZlcicpO1xuICAgIH0pO1xuICAgIHRoaXMucHJlc3NCZWRFbC5hZGRFdmVudExpc3RlbmVyKCdkcm9wJywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHRoaXMucHJlc3NCZWRFbC5jbGFzc0xpc3QucmVtb3ZlKCdkcmFnLW92ZXInKTtcbiAgICAgIGNvbnN0IHVpZCA9IGUuZGF0YVRyYW5zZmVyPy5nZXREYXRhKCd0ZXh0L3BsYWluJykgfHwgdGhpcy5kcmFnZ2luZ1VpZDtcbiAgICAgIGlmICh1aWQpIHtcbiAgICAgICAgdGhpcy5lbnN1cmVBdWRpb1N0YXJ0ZWQoKTtcbiAgICAgICAgdGhpcy5lbmdpbmUucGxhY2VDYXJkKHVpZCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBDbGlja2luZyBwbGFjZWQgY2FyZCBpbiBwcmVzcyBiZWQgcmVtb3ZlcyBpdFxuICAgIHRoaXMucHJlc3NCZWRFbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmVuZ2luZS5zdGF0ZS5wbGFjZWRDYXJkVWlkKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGFwZXInLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICAgICAgdGhpcy5lbmdpbmUucGxhY2VDYXJkKG51bGwpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuZ3VpZGVPcGVuKSB7XG4gICAgICAgIGlmIChlLmtleSA9PT0gJ0VzY2FwZScgfHwgZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLmd1aWRlT3BlbiA9IGZhbHNlO1xuICAgICAgICAgIHRoaXMuZ3VpZGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuZW5naW5lLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICBpZiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLmVuc3VyZUF1ZGlvU3RhcnRlZCgpO1xuICAgICAgICAgIHRoaXMuZW5naW5lLnN0YXJ0TmV3R2FtZSgpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuZW5naW5lLnN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgICBpZiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLmVuc3VyZUF1ZGlvU3RhcnRlZCgpO1xuICAgICAgICAgIHRoaXMuZW5naW5lLnN0YXJ0TmV3R2FtZSgpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuZW5naW5lLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIGlmIChlLmtleSA+PSAnMScgJiYgZS5rZXkgPD0gJzQnKSB7XG4gICAgICAgICAgY29uc3QgaWR4ID0gTnVtYmVyKGUua2V5KSAtIDE7XG4gICAgICAgICAgY29uc3QgY2FyZCA9IHRoaXMuZW5naW5lLnN0YXRlLmhhbmRbaWR4XTtcbiAgICAgICAgICBpZiAoY2FyZCkge1xuICAgICAgICAgICAgdGhpcy5lbmdpbmUucGxhY2VDYXJkKGNhcmQudWlkKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gJ2InKSB7XG4gICAgICAgICAgaWYgKHRoaXMuZW5naW5lLnRvZ2dsZUJpbGxPZlJpZ2h0cygpKSB7XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3dheCcsIHsgdm9sdW1lOiAwLjcgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpIHtcbiAgICAgICAgICBpZiAodGhpcy5lbmdpbmUuY2FuUHVibGlzaCgpLm9rKSB7XG4gICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB0aGlzLmVuZ2luZS5wdWJsaXNoUGxhY2VkQ2FyZCgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChlLmtleS50b0xvd2VyQ2FzZSgpID09PSAnYycpIHtcbiAgICAgICAgICBpZiAodGhpcy5lbmdpbmUuZGlzcGF0Y2hDb3VyaWVyKCkpIHtcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY291cmllcicsIHsgdm9sdW1lOiAwLjcgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKGUua2V5LnRvTG93ZXJDYXNlKCkgPT09ICdtJykge1xuICAgICAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICAgICAgdGhpcy5tdXRlQnRuLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnU291bmQ6IE9mZicgOiAnU291bmQ6IE9uJztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gU3Vic2NyaWJlIHRvIGVuZ2luZSBzdGF0ZSAmIGF1ZGlvIGV2ZW50c1xuICAgIHRoaXMuZW5naW5lLm9uKCdjaGFuZ2UnLCAoc3RhdGUpID0+IHRoaXMucmVuZGVyKHN0YXRlKSk7XG4gICAgdGhpcy5lbmdpbmUub24oJ2NhcmRfcGxhY2VkJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwYXBlcicsIHsgdm9sdW1lOiAwLjY1LCBqaXR0ZXI6IDAuMDggfSk7XG4gICAgfSk7XG4gICAgdGhpcy5lbmdpbmUub24oJ3B1Ymxpc2hlZCcsIChyZXN1bHQpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc3RhbXAnLCB7IHZvbHVtZTogMC44IH0pO1xuICAgICAgaWYgKHJlc3VsdC5vdXRjb21lID09PSAnYmFja2xhc2gnKSB7XG4gICAgICAgIHNldFRpbWVvdXQoKCkgPT4gdGhpcy5hdWRpby5wbGF5U2Z4KCdiYWNrbGFzaCcsIHsgdm9sdW1lOiAwLjcgfSksIDE0MCk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgdGhpcy5lbmdpbmUub24oJ3N0YXRlX3JhdGlmaWVkJywgKCkgPT4ge1xuICAgICAgc2V0VGltZW91dCgoKSA9PiB0aGlzLmF1ZGlvLnBsYXlTZngoJ2dhdmVsJywgeyB2b2x1bWU6IDAuODUgfSksIDE4MCk7XG4gICAgfSk7XG4gICAgdGhpcy5lbmdpbmUub24oJ2dhbWVvdmVyJywgKHZpY3RvcnkpID0+IHtcbiAgICAgIGlmICh2aWN0b3J5KSB7XG4gICAgICAgIHNldFRpbWVvdXQoKCkgPT4gdGhpcy5hdWRpby5wbGF5U2Z4KCd2aWN0b3J5JywgeyB2b2x1bWU6IDAuOCB9KSwgMjUwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNldFRpbWVvdXQoKCkgPT4gdGhpcy5hdWRpby5wbGF5U2Z4KCdiYWNrbGFzaCcsIHsgdm9sdW1lOiAwLjggfSksIDIwMCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclBpcHMoZWw6IEhUTUxFbGVtZW50LCBjdXJyZW50OiBudW1iZXIsIG1heDogbnVtYmVyLCBraW5kOiAnaW5rJyB8ICd0eXBlJyk6IHZvaWQge1xuICAgIGxldCBodG1sID0gJyc7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBtYXg7IGkrKykge1xuICAgICAgY29uc3QgZmlsbGVkID0gaSA8IGN1cnJlbnQ7XG4gICAgICBodG1sICs9IGA8c3BhbiBjbGFzcz1cInBpcCAke2tpbmR9ICR7ZmlsbGVkID8gJ2ZpbGxlZCcgOiAnZW1wdHknfVwiPjwvc3Bhbj5gO1xuICAgIH1cbiAgICBlbC5pbm5lckhUTUwgPSBodG1sO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDYXJkSW5uZXIoY2FyZDogQnJvYWRzaWRlQ2FyZCwgaWR4PzogbnVtYmVyKTogc3RyaW5nIHtcbiAgICBjb25zdCBjb25jZXJuID0gQ09OQ0VSTlNbY2FyZC5jb25jZXJuSWRdO1xuICAgIGNvbnN0IHR5cGVDbGFzcyA9IGNhcmQudHlwZSA9PT0gJ2ZlZGVyYWxpc3QnID8gJ2ZlZCcgOiAnYW50aSc7XG4gICAgY29uc3QgZWZmZWN0TGluZSA9XG4gICAgICBjYXJkLnR5cGUgPT09ICdmZWRlcmFsaXN0J1xuICAgICAgICA/IGArJHtjYXJkLmJhc2VTd2luZ30lIFJhdGlmeSBcdTAwQjcgKyR7Y2FyZC5zdWJCb251c30gU3Vic2BcbiAgICAgICAgOiBgKyR7Y2FyZC5iYXNlU3dpbmd9JSBSYXRpZnkgXHUwMEI3IC0ke2NhcmQubGliZXJ0eVJlbGllZn0gT2JqZWN0aW9uYDtcblxuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10b3Atcm93XCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiZWRpdGlvbi1zdGFtcCAke3R5cGVDbGFzc31cIj4ke2NhcmQuZWRpdGlvblRhZ308L3NwYW4+XG4gICAgICAgICR7aWR4ICE9PSB1bmRlZmluZWQgPyBgPHNwYW4gY2xhc3M9XCJjYXJkLWtleVwiPiR7aWR4ICsgMX08L3NwYW4+YCA6ICcnfVxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiY2FyZC10aXRsZVwiPiR7Y2FyZC50aXRsZX08L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWNvbmNlcm4tdGFnXCI+VG9waWM6ICR7Y29uY2Vybi5zaG9ydExhYmVsfTwvZGl2PlxuICAgICAgPHAgY2xhc3M9XCJjYXJkLXN1bW1hcnlcIj4ke2NhcmQuc3VtbWFyeX08L3A+XG4gICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1mb290ZXIgJHt0eXBlQ2xhc3N9XCI+JHtlZmZlY3RMaW5lfTwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0YXRlOiBFbmdpbmVTdGF0ZSk6IHZvaWQge1xuICAgIC8vIFNjcmVlbiB2aXNpYmlsaXR5XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc3RhdGUuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLmdhbWVIdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKTtcbiAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdGF0ZS5zY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuXG4gICAgaWYgKHN0YXRlLmJlc3RTY29yZSA+IDApIHtcbiAgICAgIHRoaXMudGl0bGVCZXN0RWwudGV4dENvbnRlbnQgPSBgSGlnaGVzdCBQdWJsaXNoZXIgU2NvcmU6ICR7c3RhdGUuYmVzdFNjb3JlfWA7XG4gICAgICB0aGlzLnRpdGxlQmVzdEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRpdGxlQmVzdEVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIHRoaXMubXV0ZUJ0bi50ZXh0Q29udGVudCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG5cbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLnJlbmRlckdhbWVPdmVyKHN0YXRlKTtcbiAgICB9XG5cbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSByZXR1cm47XG5cbiAgICAvLyBUb3AgTGVkZ2VyXG4gICAgdGhpcy50YWxseUNvdW50RWwudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5yYXRpZmllZENvdW50fSAvICR7c3RhdGUucmF0aWZpY2F0aW9uVGFyZ2V0fWA7XG4gICAgdGhpcy5zdWJzRWwudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUuc3Vic2NyaXB0aW9ucyk7XG4gICAgdGhpcy5zdWJzRWwuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyLXRleHQnLCBzdGF0ZS5zdWJzY3JpcHRpb25zIDw9IDMwKTtcbiAgICB0aGlzLnNjb3JlRWwudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUuc2NvcmUpO1xuICAgIHRoaXMucmVuZGVyUGlwcyh0aGlzLmlua1BpcHNFbCwgc3RhdGUuaW5rLCBzdGF0ZS5tYXhJbmssICdpbmsnKTtcbiAgICB0aGlzLnJlbmRlclBpcHModGhpcy50eXBlUGlwc0VsLCBzdGF0ZS50eXBlTWV0YWwsIHN0YXRlLm1heFR5cGVNZXRhbCwgJ3R5cGUnKTtcblxuICAgIHRoaXMuc3RhdGVTdHJpcEVsLmlubmVySFRNTCA9IHN0YXRlLnN0YXRlc1xuICAgICAgLm1hcCgocykgPT4ge1xuICAgICAgICBjb25zdCBtYXJrID0gcy5zdGF0dXMgPT09ICdyYXRpZmllZCcgPyAnXHUyNzEzJyA6IHMuc3RhdHVzID09PSAnZGVhZGxvY2tlZCcgPyAnXHUyNzE1JyA6ICcnO1xuICAgICAgICByZXR1cm4gYDxzcGFuIGNsYXNzPVwic3RhdGUtY2hpcCAke3Muc3RhdHVzfVwiIHRpdGxlPVwiJHtzLm5hbWV9ICgke3Muc3RhdHVzfSlcIj4ke3MuYWJicn0ke21hcmt9PC9zcGFuPmA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgLy8gQWN0aXZlIFN0YXRlIENvbnZlbnRpb25cbiAgICBjb25zdCBhY3RpdmVTdGF0ZSA9IHRoaXMuZW5naW5lLmdldEFjdGl2ZVN0YXRlKCk7XG4gICAgY29uc3QgYWN0aXZlQ29uY2VybklkID0gdGhpcy5lbmdpbmUuZ2V0QWN0aXZlQ29uY2VybigpO1xuICAgIGlmIChhY3RpdmVTdGF0ZSAmJiBhY3RpdmVDb25jZXJuSWQpIHtcbiAgICAgIGNvbnN0IGNvbmNlcm4gPSBDT05DRVJOU1thY3RpdmVDb25jZXJuSWRdO1xuICAgICAgdGhpcy5zdGF0ZVRpdGxlRWwudGV4dENvbnRlbnQgPSBhY3RpdmVTdGF0ZS5uYW1lO1xuICAgICAgdGhpcy5zdGF0ZURhdGVFbC50ZXh0Q29udGVudCA9IGFjdGl2ZVN0YXRlLmRhdGU7XG4gICAgICB0aGlzLnN0YXRlRmxhdm9yRWwudGV4dENvbnRlbnQgPSBhY3RpdmVTdGF0ZS5mbGF2b3I7XG4gICAgICB0aGlzLnN1cHBvcnRQY3RFbC50ZXh0Q29udGVudCA9IGAke2FjdGl2ZVN0YXRlLnN1cHBvcnR9JSAvIDEwMCVgO1xuICAgICAgdGhpcy5zdXBwb3J0QmFyRWwuc3R5bGUud2lkdGggPSBgJHthY3RpdmVTdGF0ZS5zdXBwb3J0fSVgO1xuICAgICAgdGhpcy5yb3VuZHNFbC50ZXh0Q29udGVudCA9IGAke2FjdGl2ZVN0YXRlLnJvdW5kc0xlZnR9ICR7YWN0aXZlU3RhdGUucm91bmRzTGVmdCA9PT0gMSA/ICdFZGl0aW9uJyA6ICdFZGl0aW9ucyd9IExlZnRgO1xuICAgICAgdGhpcy5yb3VuZHNFbC5jbGFzc0xpc3QudG9nZ2xlKCd1cmdlbnQnLCBhY3RpdmVTdGF0ZS5yb3VuZHNMZWZ0ID09PSAxKTtcblxuICAgICAgdGhpcy5jb25jZXJuTGFiZWxFbC50ZXh0Q29udGVudCA9IGNvbmNlcm4ubGFiZWw7XG4gICAgICB0aGlzLmNvbmNlcm5RdW90ZUVsLnRleHRDb250ZW50ID0gY29uY2Vybi5kZWxlZ2F0ZVF1b3RlO1xuXG4gICAgICBjb25zdCBsaWJMZXZlbCA9IGFjdGl2ZVN0YXRlLmxpYmVydHlPYmplY3Rpb25zO1xuICAgICAgY29uc3QgbGliTGFiZWxzID0gWydOT05FJywgJ01PREVSQVRFJywgJ0hJR0ggKFNUQUxMIFJJU0spJywgJ0NSSVRJQ0FMIChTVEFMTCknXTtcbiAgICAgIGNvbnN0IGxpYkNsYXNzZXMgPSBbJ2xvdycsICdtb2QnLCAnaGlnaCcsICdjcml0J107XG4gICAgICB0aGlzLmxpYmVydHlCYWRnZUVsLnRleHRDb250ZW50ID0gbGliTGFiZWxzW01hdGgubWluKDMsIGxpYkxldmVsKV07XG4gICAgICB0aGlzLmxpYmVydHlCYWRnZUVsLmNsYXNzTmFtZSA9IGBsaWJlcnR5LWJhZGdlICR7bGliQ2xhc3Nlc1tNYXRoLm1pbigzLCBsaWJMZXZlbCldfWA7XG4gICAgICB0aGlzLmxpYmVydHlBbGVydEVsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIGxpYkxldmVsIDwgMik7XG5cbiAgICAgIC8vIENvbnRleHR1YWwgc2luZ2xlLWxpbmUgaGludFxuICAgICAgaWYgKHN0YXRlLmluayA8IDEgfHwgc3RhdGUudHlwZU1ldGFsIDwgMSkge1xuICAgICAgICB0aGlzLmhpbnRCYXJFbC50ZXh0Q29udGVudCA9ICdPdXQgb2YgcHJpbnRpbmcgc3VwcGxpZXMhIENsaWNrIFwiQ291cmllclwiIHRvIHJlc3RvY2sgSW5rICYgTGVhZCBUeXBlLic7XG4gICAgICAgIHRoaXMuaGludEJhckVsLmNsYXNzTGlzdC5hZGQoJ3dhcm4nKTtcbiAgICAgIH0gZWxzZSBpZiAobGliTGV2ZWwgPj0gMiAmJiAhc3RhdGUuYmlsbE9mUmlnaHRzQXR0YWNoZWQpIHtcbiAgICAgICAgdGhpcy5oaW50QmFyRWwudGV4dENvbnRlbnQgPSBgVGlwOiAke2FjdGl2ZVN0YXRlLm5hbWV9IGhhcyBoaWdoIExpYmVydHkgT2JqZWN0aW9uc1x1MjAxNHN0YW1wIHRoZSBCaWxsIG9mIFJpZ2h0cyBTZWFsIG9yIHB1Ymxpc2ggYSBtYXRjaGluZyBBbnRpLUZlZGVyYWxpc3QgQ3JpdGlxdWUhYDtcbiAgICAgICAgdGhpcy5oaW50QmFyRWwuY2xhc3NMaXN0LmFkZCgnd2FybicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5oaW50QmFyRWwudGV4dENvbnRlbnQgPSBgTWF0Y2ggXCIke2NvbmNlcm4ubGFiZWx9XCIgd2l0aCBhIGJyb2Fkc2lkZSBiZWxvdywgdGhlbiBjbGljayBQUklOVCAmIFBVQkxJU0guYDtcbiAgICAgICAgdGhpcy5oaW50QmFyRWwuY2xhc3NMaXN0LnJlbW92ZSgnd2FybicpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNob3J0YWdlIGluZGljYXRvclxuICAgIGlmIChzdGF0ZS5zaG9ydGFnZSkge1xuICAgICAgdGhpcy5zaG9ydGFnZUJhbm5lckVsLnRleHRDb250ZW50ID1cbiAgICAgICAgc3RhdGUuc2hvcnRhZ2UgPT09ICdpbmsnID8gJ0lOSyBTSE9SVEFHRScgOiAnVFlQRSBTSE9SVEFHRSc7XG4gICAgICB0aGlzLnNob3J0YWdlQmFubmVyRWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2hvcnRhZ2VCYW5uZXJFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBQcmVzcyBCZWRcbiAgICBjb25zdCBwbGFjZWQgPSB0aGlzLmVuZ2luZS5nZXRQbGFjZWRDYXJkKCk7XG4gICAgaWYgKHBsYWNlZCkge1xuICAgICAgdGhpcy5wcmVzc0JlZEVsLmNsYXNzTGlzdC5hZGQoJ2hhcy1jYXJkJyk7XG4gICAgICB0aGlzLnByZXNzU2xvdEVsLmNsYXNzTmFtZSA9IGBwbGFjZWQtY2FyZCAke3BsYWNlZC50eXBlID09PSAnZmVkZXJhbGlzdCcgPyAnZmVkJyA6ICdhbnRpJ31gO1xuICAgICAgdGhpcy5wcmVzc1Nsb3RFbC5pbm5lckhUTUwgPSBgXG4gICAgICAgICR7dGhpcy5yZW5kZXJDYXJkSW5uZXIocGxhY2VkKX1cbiAgICAgICAgJHtcbiAgICAgICAgICBzdGF0ZS5iaWxsT2ZSaWdodHNBdHRhY2hlZFxuICAgICAgICAgICAgPyBgPGRpdiBjbGFzcz1cImJvci1zdGFtcC1vdmVybGF5XCI+PGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy93YXhfc2VhbC5wbmdcIiBhbHQ9XCJcIiAvPjxzcGFuPkJJTEwgT0YgUklHSFRTIEFUVEFDSEVEPC9zcGFuPjwvZGl2PmBcbiAgICAgICAgICAgIDogJydcbiAgICAgICAgfVxuICAgICAgICA8ZGl2IGNsYXNzPVwicmVtb3ZlLW5vdGVcIj5DbGljayB0byByZXR1cm4gdG8gdHJheTwvZGl2PlxuICAgICAgYDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wcmVzc0JlZEVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hhcy1jYXJkJyk7XG4gICAgICB0aGlzLnByZXNzU2xvdEVsLmNsYXNzTmFtZSA9ICdwcmVzcy1zbG90LWVtcHR5JztcbiAgICAgIHRoaXMucHJlc3NTbG90RWwudGV4dENvbnRlbnQgPSB0aGlzLmlzQ29hcnNlUG9pbnRlclxuICAgICAgICA/ICdUYXAgYSBicm9hZHNpZGUgYmVsb3cgdG8gc2V0IGl0IG9uIHRoZSBwcmVzcyBiZWQuJ1xuICAgICAgICA6ICdDbGljayBvciBkcmFnIGEgYnJvYWRzaWRlIGJlbG93IG9udG8gdGhlIHByZXNzIGJlZC4nO1xuICAgIH1cblxuICAgIC8vIEJpbGwgb2YgUmlnaHRzIGJ1dHRvblxuICAgIHRoaXMuYm9yQnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHN0YXRlLmJpbGxPZlJpZ2h0c0F0dGFjaGVkKTtcbiAgICB0aGlzLmJvckJ0bi5kaXNhYmxlZCA9ICFzdGF0ZS5iaWxsT2ZSaWdodHNBdHRhY2hlZCAmJiAhdGhpcy5lbmdpbmUuY2FuQWZmb3JkQmlsbE9mUmlnaHRzKCk7XG5cbiAgICAvLyBQdWJsaXNoIGJ1dHRvblxuICAgIGNvbnN0IHB1YkNoZWNrID0gdGhpcy5lbmdpbmUuY2FuUHVibGlzaCgpO1xuICAgIHRoaXMucHVibGlzaEJ0bi5kaXNhYmxlZCA9ICFwdWJDaGVjay5vaztcbiAgICB0aGlzLnB1Ymxpc2hCdG4udGV4dENvbnRlbnQgPSBzdGF0ZS5iaWxsT2ZSaWdodHNBdHRhY2hlZFxuICAgICAgPyAnU1RBTVAgJiBQVUJMSVNIIENPTVBST01JU0UnXG4gICAgICA6ICdQUklOVCAmIFBVQkxJU0gnO1xuXG4gICAgLy8gU3VwcGx5IGFjdGlvbiBidXR0b25zXG4gICAgY29uc3QgY2FuQ291cmllciA9XG4gICAgICBzdGF0ZS5zdWJzY3JpcHRpb25zID49IDE1ICYmXG4gICAgICAoc3RhdGUuaW5rIDwgc3RhdGUubWF4SW5rIHx8IHN0YXRlLnR5cGVNZXRhbCA8IHN0YXRlLm1heFR5cGVNZXRhbCB8fCBzdGF0ZS5zaG9ydGFnZSAhPT0gbnVsbCk7XG4gICAgdGhpcy5jb3VyaWVyQnRuLmRpc2FibGVkID0gIWNhbkNvdXJpZXI7XG5cbiAgICBjb25zdCBjYW5TdWJEcml2ZSA9IEJvb2xlYW4oYWN0aXZlU3RhdGUgJiYgIWFjdGl2ZVN0YXRlLnN1YkRyaXZlVXNlZCAmJiBzdGF0ZS5pbmsgPj0gMSk7XG4gICAgdGhpcy5zdWJEcml2ZUJ0bi5kaXNhYmxlZCA9ICFjYW5TdWJEcml2ZTtcblxuICAgIC8vIEZlZWRiYWNrIEJhbm5lclxuICAgIGlmIChzdGF0ZS5sYXN0UmVzdWx0KSB7XG4gICAgICB0aGlzLmZlZWRiYWNrQmFubmVyRWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJywgJ3RyaXVtcGgnLCAnc29saWQnLCAnc3RhbGwnLCAnYmFja2xhc2gnKTtcbiAgICAgIHRoaXMuZmVlZGJhY2tCYW5uZXJFbC5jbGFzc0xpc3QuYWRkKHN0YXRlLmxhc3RSZXN1bHQub3V0Y29tZSk7XG4gICAgICB0aGlzLmZlZWRiYWNrSGVhZGxpbmVFbC50ZXh0Q29udGVudCA9IHN0YXRlLmxhc3RSZXN1bHQuaGVhZGxpbmU7XG4gICAgICB0aGlzLmZlZWRiYWNrRGV0YWlsRWwudGV4dENvbnRlbnQgPSBzdGF0ZS5sYXN0UmVzdWx0LmRldGFpbDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5mZWVkYmFja0Jhbm5lckVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIEJyb2Fkc2lkZSBIYW5kIFRyYXlcbiAgICB0aGlzLmhhbmRUcmF5RWwuaW5uZXJIVE1MID0gJyc7XG4gICAgc3RhdGUuaGFuZC5mb3JFYWNoKChjYXJkLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5kcmFnZ2FibGUgPSB0cnVlO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9IGBicm9hZHNpZGUtY2FyZCAke2NhcmQudHlwZSA9PT0gJ2ZlZGVyYWxpc3QnID8gJ2ZlZCcgOiAnYW50aSd9ICR7XG4gICAgICAgIHN0YXRlLnBsYWNlZENhcmRVaWQgPT09IGNhcmQudWlkID8gJ3NlbGVjdGVkJyA6ICcnXG4gICAgICB9YDtcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSB0aGlzLnJlbmRlckNhcmRJbm5lcihjYXJkLCBpZHgpO1xuXG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZW5zdXJlQXVkaW9TdGFydGVkKCk7XG4gICAgICAgIGlmIChzdGF0ZS5wbGFjZWRDYXJkVWlkID09PSBjYXJkLnVpZCkge1xuICAgICAgICAgIHRoaXMuZW5naW5lLnBsYWNlQ2FyZChudWxsKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmVuZ2luZS5wbGFjZUNhcmQoY2FyZC51aWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2RyYWdzdGFydCcsIChlKSA9PiB7XG4gICAgICAgIHRoaXMuZHJhZ2dpbmdVaWQgPSBjYXJkLnVpZDtcbiAgICAgICAgZS5kYXRhVHJhbnNmZXI/LnNldERhdGEoJ3RleHQvcGxhaW4nLCBjYXJkLnVpZCk7XG4gICAgICAgIGJ0bi5jbGFzc0xpc3QuYWRkKCdkcmFnZ2luZycpO1xuICAgICAgfSk7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignZHJhZ2VuZCcsICgpID0+IHtcbiAgICAgICAgdGhpcy5kcmFnZ2luZ1VpZCA9IG51bGw7XG4gICAgICAgIGJ0bi5jbGFzc0xpc3QucmVtb3ZlKCdkcmFnZ2luZycpO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMuaGFuZFRyYXlFbC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHYW1lT3ZlcihzdGF0ZTogRW5naW5lU3RhdGUpOiB2b2lkIHtcbiAgICBpZiAoc3RhdGUudmljdG9yeSkge1xuICAgICAgdGhpcy5nYW1lb3ZlckhlYWRpbmdFbC50ZXh0Q29udGVudCA9ICdUSEUgQ09OU1RJVFVUSU9OIElTIFJBVElGSUVEISc7XG4gICAgICB0aGlzLmdhbWVvdmVyU3ViRWwudGV4dENvbnRlbnQgPVxuICAgICAgICAnWW91ciBjb2xvbmlhbCBwcmVzcyBuYXZpZ2F0ZWQgdGhlIGZpZXJjZSAxNzg3XHUyMDEzMTc4OCByYXRpZmljYXRpb24gZGViYXRlcyBhbmQgc2VjdXJlZCB0aGUgOS1zdGF0ZSB0aHJlc2hvbGQuJztcbiAgICAgIHRoaXMuZ2FtZW92ZXJOb3RlRWwudGV4dENvbnRlbnQgPVxuICAgICAgICAnSGlzdG9yaWNhbCBOb3RlOiBQYWlyaW5nIEZlZGVyYWxpc3QgYXJndW1lbnRzIGZvciBhIHN0cm9uZ2VyIHVuaW9uIHdpdGggdGhlIEFudGktRmVkZXJhbGlzdCBkZW1hbmQgZm9yIGEgQmlsbCBvZiBSaWdodHMgYnJva2UgdGhlIGRlYWRsb2NrIGluIHBpdm90YWwgY29udmVudGlvbnMgbGlrZSBNYXNzYWNodXNldHRzLCBWaXJnaW5pYSwgYW5kIE5ldyBZb3JrLic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZ2FtZW92ZXJIZWFkaW5nRWwudGV4dENvbnRlbnQgPSAnUkFUSUZJQ0FUSU9OIFNUQUxMRUQnO1xuICAgICAgdGhpcy5nYW1lb3ZlclN1YkVsLnRleHRDb250ZW50ID0gc3RhdGUubG9zc1JlYXNvbiB8fCAnVGhlIHJhdGlmaWNhdGlvbiBjYW1wYWlnbiBmZWxsIHNob3J0Lic7XG4gICAgICB0aGlzLmdhbWVvdmVyTm90ZUVsLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1RpcDogTWF0Y2ggZWFjaCBzdGF0ZVx1MjAxOXMgQ29uc3RpdHV0aW9uYWwgQ29uY2VybiB0byBhdm9pZCBiYWNrbGFzaCwgYW5kIHVzZSB0aGUgQmlsbCBvZiBSaWdodHMgQ29tcHJvbWlzZSBTZWFsIHdoZW5ldmVyIExpYmVydHkgT2JqZWN0aW9ucyBhcmUgSGlnaCBvciBDcml0aWNhbC4nO1xuICAgIH1cblxuICAgIHRoaXMuZ2FtZW92ZXJTdGF0c0VsLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJnby1zdGF0XCI+PHNwYW4+U3RhdGVzIFJhdGlmaWVkPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5yYXRpZmllZENvdW50fSAvICR7c3RhdGUucmF0aWZpY2F0aW9uVGFyZ2V0fTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImdvLXN0YXRcIj48c3Bhbj5TdWJzY3JpcHRpb25zPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5zdWJzY3JpcHRpb25zfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImdvLXN0YXRcIj48c3Bhbj5FZGl0aW9ucyBQcmludGVkPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5lZGl0aW9uc1B1Ymxpc2hlZH08L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJnby1zdGF0XCI+PHNwYW4+RmluYWwgU2NvcmU8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLnNjb3JlfTwvc3Ryb25nPjwvZGl2PlxuICAgIGA7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtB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O0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLGtCQXNHUixZQUFZO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLHFMQWlGdUosWUFBWTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQTBCN0wsV0FBSyxlQUFlLEtBQUssRUFBRSxnQkFBZ0I7QUFDM0MsV0FBSyxVQUFVLEtBQUssRUFBRSxXQUFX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QUNsQixXQUFXLE9BQU8sTUFBTTtBQUFBLFVBQ3hCLGVBQWUsT0FBTyxNQUFNO0FBQUEsUUFDOUI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxpQkFBaUI7QUFBQSxNQUMxQjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5Qix1QkFBYSxZQUFZLEVBQUU7QUFBQSxRQUM3QjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixlQUFPLFVBQVUsSUFBSTtBQUNyQixtQkFBVyxNQUFNLE1BQU0sY0FBYztBQUFBLE1BQ3ZDO0FBQUEsTUFDQSxTQUFTO0FBQ1AsZUFBTyxVQUFVLEtBQUs7QUFDdEIsbUJBQVcsTUFBTSxPQUFPLGNBQWM7QUFBQSxNQUN4QztBQUFBLE1BQ0EsUUFBUTtBQUNOLGVBQU8sYUFBYTtBQUFBLE1BQ3RCO0FBQUEsTUFDQSxRQUFRO0FBQ04sZUFBTyxhQUFhO0FBQUEsTUFDdEI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
