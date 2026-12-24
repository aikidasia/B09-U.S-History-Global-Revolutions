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

  // ../tmp/pf-build-phaser-shim-XBpWgV/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-XBpWgV/phaser-global-shim.cjs"(exports, module) {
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

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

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

  // src/sim/simulation.ts
  var START_YEAR = 1945;
  var END_YEAR = 1975;
  var GRID_COLS = 6;
  var GRID_ROWS = 5;
  var HISTORICAL_MILESTONES = [
    {
      year: 1945,
      title: "1945 \u2014 GI Bill Enacted",
      summary: "Returning WWII veterans seek federally backed mortgages and college tuition. Your housing-credit and tuition rules set who builds generational wealth."
    },
    {
      year: 1949,
      title: "1949 \u2014 Postwar Housing Boom",
      summary: "Tract home construction accelerates along the metropolitan rim. Watch how credit access shapes suburban vs. inner-ring home equity."
    },
    {
      year: 1956,
      title: "1956 \u2014 Interstate Highway Act",
      summary: "Federal transport funds arrive. Highway Priority carves expressways through inner-ring neighborhoods; Transit Priority strengthens rail corridors."
    },
    {
      year: 1962,
      title: "1962 \u2014 Urban Crossroads",
      summary: "Tax bases and neighborhood wealth diverge sharply. Use Commercial Enterprise and Downtown Renewal zoning to bolster the urban core."
    },
    {
      year: 1968,
      title: "1968 \u2014 Fair Housing Era",
      summary: "Two decades of compounding home equity reveal the long-term legacy of postwar lending maps and infrastructure routing."
    }
  ];
  var PARCEL_TEMPLATES = [
    // Row 0 — Northern Suburban Rim
    { col: 0, row: 0, name: "Oakridge Acres", zone: "undeveloped", isMinority: false, isCorridor: false },
    { col: 1, row: 0, name: "Cedar Heights", zone: "suburban", isMinority: false, isCorridor: false },
    { col: 2, row: 0, name: "Meadowbrook Park", zone: "suburban", isMinority: false, isCorridor: false },
    { col: 3, row: 0, name: "Fairview Terrace", zone: "undeveloped", isMinority: false, isCorridor: false },
    { col: 4, row: 0, name: "Pinecrest Hills", zone: "undeveloped", isMinority: false, isCorridor: false },
    { col: 5, row: 0, name: "Northgate Estates", zone: "undeveloped", isMinority: false, isCorridor: false },
    // Row 1 — Upper Inner Ring & Suburban Edge
    { col: 0, row: 1, name: "Westfield Manor", zone: "suburban", isMinority: false, isCorridor: false },
    { col: 1, row: 1, name: "Bronzeville North", zone: "inner_ring", isMinority: true, isCorridor: false },
    { col: 2, row: 1, name: "Civic Center North", zone: "downtown", isMinority: false, isCorridor: false, isTransitNode: true },
    { col: 3, row: 1, name: "Midtown Exchange", zone: "commercial", isMinority: false, isCorridor: false },
    { col: 4, row: 1, name: "Elmwood Gardens", zone: "suburban", isMinority: false, isCorridor: false },
    { col: 5, row: 1, name: "Eastbrook Farms", zone: "undeveloped", isMinority: false, isCorridor: false },
    // Row 2 — Primary East-West Infrastructure Corridor & Core
    { col: 0, row: 2, name: "Suncrest Suburbs", zone: "suburban", isMinority: false, isCorridor: true, isTransitNode: true },
    { col: 1, row: 2, name: "St. Clair Quarter", zone: "inner_ring", isMinority: true, isCorridor: true, isHighwayNode: true },
    { col: 2, row: 2, name: "Downtown Renewal Core", zone: "downtown", isMinority: false, isCorridor: true, isTransitNode: true },
    { col: 3, row: 2, name: "Union Square Core", zone: "downtown", isMinority: false, isCorridor: true },
    { col: 4, row: 2, name: "Harborview Row", zone: "inner_ring", isMinority: true, isCorridor: true, isHighwayNode: true },
    { col: 5, row: 2, name: "Rolling Meadows", zone: "suburban", isMinority: false, isCorridor: true, isTransitNode: true },
    // Row 3 — Lower Inner Ring & Commercial Belt
    { col: 0, row: 3, name: "Riverbend Tracts", zone: "undeveloped", isMinority: false, isCorridor: false },
    { col: 1, row: 3, name: "Mill Creek Ward", zone: "inner_ring", isMinority: true, isCorridor: false },
    { col: 2, row: 3, name: "Southside Commons", zone: "inner_ring", isMinority: true, isCorridor: false, isTransitNode: true },
    { col: 3, row: 3, name: "Old Market District", zone: "inner_ring", isMinority: true, isCorridor: false },
    { col: 4, row: 3, name: "Enterprise Plaza", zone: "commercial", isMinority: false, isCorridor: false },
    { col: 5, row: 3, name: "Sycamore Valley", zone: "undeveloped", isMinority: false, isCorridor: false },
    // Row 4 — Southern Riverfront & Outer Suburbs
    { col: 0, row: 4, name: "Clearwater Downs", zone: "undeveloped", isMinority: false, isCorridor: false },
    { col: 1, row: 4, name: "Southport Village", zone: "suburban", isMinority: false, isCorridor: false },
    { col: 2, row: 4, name: "Riverfront Commerce", zone: "commercial", isMinority: false, isCorridor: false },
    { col: 3, row: 4, name: "Willow Creek", zone: "suburban", isMinority: false, isCorridor: false },
    { col: 4, row: 4, name: "Greenbriar Woods", zone: "undeveloped", isMinority: false, isCorridor: false },
    { col: 5, row: 4, name: "Parkway Estates", zone: "undeveloped", isMinority: false, isCorridor: false }
  ];
  var MetroSimulation = class {
    year = START_YEAR;
    policies;
    parcels = [];
    history = [];
    recentMilestone = HISTORICAL_MILESTONES[0];
    constructor(initialPolicies) {
      this.policies = {
        housingCredit: initialPolicies?.housingCredit ?? "redlined",
        tuitionAccess: initialPolicies?.tuitionAccess ?? "restricted",
        infrastructure: initialPolicies?.infrastructure ?? "highway"
      };
      this.reset(this.policies);
    }
    reset(policies) {
      if (policies) {
        this.policies = {
          housingCredit: policies.housingCredit ?? this.policies.housingCredit,
          tuitionAccess: policies.tuitionAccess ?? this.policies.tuitionAccess,
          infrastructure: policies.infrastructure ?? this.policies.infrastructure
        };
      }
      this.year = START_YEAR;
      this.parcels = PARCEL_TEMPLATES.map((tpl) => {
        const baseEquity = tpl.zone === "downtown" ? 12 : tpl.zone === "commercial" ? 10.5 : tpl.zone === "suburban" ? 8.5 : tpl.zone === "inner_ring" ? 7.2 : 4.5;
        const basePop = tpl.zone === "inner_ring" ? 4200 : tpl.zone === "downtown" ? 3100 : tpl.zone === "suburban" ? 1800 : tpl.zone === "commercial" ? 1400 : 350;
        const baseTax = tpl.zone === "downtown" ? 74 : tpl.zone === "commercial" ? 66 : tpl.zone === "inner_ring" ? 52 : tpl.zone === "suburban" ? 44 : 15;
        return {
          id: `p_${tpl.col}_${tpl.row}`,
          col: tpl.col,
          row: tpl.row,
          name: tpl.name,
          zone: tpl.zone,
          baseZone: tpl.zone,
          isMinorityNeighborhood: tpl.isMinority,
          isCorridor: tpl.isCorridor,
          isBisectedByHighway: false,
          hasTransitStation: Boolean(tpl.isTransitNode),
          hasHighwayInterchange: Boolean(tpl.isHighwayNode),
          holcGrade: "B",
          homeEquity: baseEquity,
          population: basePop,
          taxContribution: baseTax,
          developmentLevel: tpl.zone === "undeveloped" ? 0.12 : 0.72
        };
      });
      this.syncPolicyEffectsOnParcels();
      this.recentMilestone = HISTORICAL_MILESTONES[0];
      this.history = [this.computeSnapshot()];
    }
    setPolicy(partial) {
      this.policies = { ...this.policies, ...partial };
      this.syncPolicyEffectsOnParcels();
    }
    rezoneParcel(parcelId, newZone) {
      const parcel = this.parcels.find((p) => p.id === parcelId);
      if (!parcel) return false;
      if (parcel.zone === newZone) return false;
      parcel.zone = newZone;
      parcel.developmentLevel = Math.max(parcel.developmentLevel, 0.55);
      if (newZone === "commercial") {
        parcel.taxContribution = Math.min(100, parcel.taxContribution + 14);
        parcel.homeEquity += 0.8;
      } else if (newZone === "downtown") {
        parcel.taxContribution = Math.min(100, parcel.taxContribution + 18);
        parcel.population = Math.round(parcel.population * 1.12);
      } else if (newZone === "suburban") {
        parcel.population = Math.max(parcel.population, 1600);
        parcel.taxContribution = Math.max(36, parcel.taxContribution);
      }
      this.syncPolicyEffectsOnParcels();
      return true;
    }
    syncPolicyEffectsOnParcels() {
      const isRedlined = this.policies.housingCredit === "redlined";
      const isHighway = this.policies.infrastructure === "highway";
      const highwayActive = isHighway && this.year >= 1956;
      for (const p of this.parcels) {
        if (isRedlined) {
          if (p.isMinorityNeighborhood) {
            p.holcGrade = "D";
          } else if (p.zone === "suburban") {
            p.holcGrade = "A";
          } else if (p.zone === "downtown" || p.zone === "commercial") {
            p.holcGrade = "B";
          } else {
            p.holcGrade = "B";
          }
        } else {
          if (p.zone === "downtown" || p.zone === "commercial") {
            p.holcGrade = "A";
          } else if (p.isMinorityNeighborhood) {
            p.holcGrade = "B";
          } else if (p.zone === "suburban") {
            p.holcGrade = "A";
          } else {
            p.holcGrade = "B";
          }
        }
        p.isBisectedByHighway = p.isMinorityNeighborhood && p.isCorridor && highwayActive;
      }
    }
    advanceYear() {
      if (this.year >= END_YEAR) return null;
      this.year += 1;
      this.syncPolicyEffectsOnParcels();
      const isEquitableCredit = this.policies.housingCredit === "equitable";
      const isBroadTuition = this.policies.tuitionAccess === "broad";
      const isTransit = this.policies.infrastructure === "transit";
      const postHighwayAct = this.year >= 1956;
      let commercialCount = 0;
      let downtownCount = 0;
      let suburbanCount = 0;
      for (const p of this.parcels) {
        if (p.zone === "commercial") commercialCount++;
        if (p.zone === "downtown") downtownCount++;
        if (p.zone === "suburban") suburbanCount++;
      }
      const commercialSynergy = Math.min(1.3, 0.85 + commercialCount * 0.08);
      const renewalSynergy = Math.min(1.25, 0.85 + downtownCount * 0.09);
      const expansionChance = isTransit ? 0.07 : postHighwayAct ? 0.24 : 0.14;
      let expandedThisYear = 0;
      for (const p of this.parcels) {
        if (p.zone === "undeveloped" && expandedThisYear < 1) {
          const hash = (this.year * 17 + p.col * 31 + p.row * 13) % 100 / 100;
          if (hash < expansionChance) {
            p.zone = "suburban";
            p.developmentLevel = 0.48;
            p.population = 1550;
            p.homeEquity = Math.max(p.homeEquity, 9.5);
            p.taxContribution = 42;
            expandedThisYear++;
          }
        }
      }
      for (const p of this.parcels) {
        const tuitionBonus = isBroadTuition ? 0.42 : p.isMinorityNeighborhood ? 0.06 : 0.34;
        if (p.isMinorityNeighborhood) {
          if (isEquitableCredit) {
            let growth = 1.12 + tuitionBonus;
            if (isTransit) growth += 0.28;
            if (p.isBisectedByHighway) growth -= 0.72;
            if (p.zone === "commercial" || p.zone === "downtown") growth += 0.18;
            p.homeEquity = Math.min(62, Math.max(4, p.homeEquity + growth));
            p.taxContribution = Math.min(
              98,
              Math.max(18, p.taxContribution + (isTransit ? 1.4 : -0.35) + (commercialSynergy - 1) * 2.2)
            );
            p.population = Math.round(p.population * (p.isBisectedByHighway ? 0.96 : 1.012));
          } else {
            let growth = 0.16 + tuitionBonus * 0.35;
            if (p.isBisectedByHighway) {
              growth -= 0.48;
              p.population = Math.max(1200, Math.round(p.population * 0.935));
              p.taxContribution = Math.max(14, p.taxContribution - 2.3);
            } else {
              p.population = Math.max(1800, Math.round(p.population * (isTransit ? 1.005 : 0.985)));
              p.taxContribution = Math.max(
                18,
                Math.min(82, p.taxContribution + (isTransit ? 0.4 : -1.1))
              );
            }
            p.homeEquity = Math.min(34, Math.max(3.5, p.homeEquity + growth));
          }
        } else if (p.zone === "suburban") {
          let growth = isEquitableCredit ? 1.02 : 1.24;
          growth += tuitionBonus * 0.85;
          if (!isTransit) growth += postHighwayAct ? 0.48 : 0.22;
          else growth -= 0.12;
          p.homeEquity = Math.min(68, Math.max(6, p.homeEquity + growth));
          p.population = Math.min(7200, Math.round(p.population * (isTransit ? 1.018 : 1.045)));
          p.taxContribution = Math.min(88, p.taxContribution + (isTransit ? 0.5 : 0.9));
          p.developmentLevel = Math.min(1, p.developmentLevel + (isTransit ? 0.03 : 0.07));
        } else if (p.zone === "downtown") {
          let taxDelta = isTransit ? 1.55 : postHighwayAct ? -1.85 : -0.9;
          taxDelta += (commercialSynergy - 1) * 3 + (isEquitableCredit ? 0.45 : -0.35);
          p.taxContribution = Math.min(100, Math.max(22, p.taxContribution + taxDelta));
          p.homeEquity = Math.min(60, Math.max(7, p.homeEquity + (isTransit ? 1.05 : 0.32) + tuitionBonus * 0.6));
          p.population = Math.max(1400, Math.round(p.population * (isTransit ? 1.016 : 0.982)));
        } else if (p.zone === "commercial") {
          let taxDelta = (isTransit ? 1.45 : 0.25) * renewalSynergy + (isEquitableCredit ? 0.5 : -0.2);
          p.taxContribution = Math.min(100, Math.max(28, p.taxContribution + taxDelta));
          p.homeEquity = Math.min(58, Math.max(8, p.homeEquity + (isTransit ? 0.95 : 0.55) + tuitionBonus * 0.5));
        } else {
          p.homeEquity = Math.min(18, p.homeEquity + 0.15);
        }
        if (p.zone === "downtown" && !isTransit && suburbanCount > 11) {
          p.taxContribution = Math.max(20, p.taxContribution - 0.45);
        }
      }
      this.syncPolicyEffectsOnParcels();
      const milestone = HISTORICAL_MILESTONES.find((m) => m.year === this.year);
      if (milestone) {
        this.recentMilestone = milestone;
      }
      const snap = this.computeSnapshot();
      this.history.push(snap);
      return snap;
    }
    computeSnapshot() {
      const yearsElapsed = this.year - START_YEAR;
      const progress = yearsElapsed / (END_YEAR - START_YEAR);
      const majorityParcels = this.parcels.filter(
        (p) => !p.isMinorityNeighborhood && (p.zone === "suburban" || p.zone === "downtown" || p.zone === "commercial")
      );
      const minorityParcels = this.parcels.filter((p) => p.isMinorityNeighborhood);
      const avg = (arr, fn) => arr.length === 0 ? 0 : arr.reduce((sum, p) => sum + fn(p), 0) / arr.length;
      const majorityEquity = Number(avg(majorityParcels, (p) => p.homeEquity).toFixed(1));
      const minorityEquity = Number(avg(minorityParcels, (p) => p.homeEquity).toFixed(1));
      const equityGapRatio = Number((majorityEquity / Math.max(1, minorityEquity)).toFixed(2));
      const equityGapDollars = Number(Math.max(0, majorityEquity - minorityEquity).toFixed(1));
      const prevSnap = this.history[this.history.length - 1];
      let collegeGradRate = 6.2;
      if (prevSnap && yearsElapsed > 0) {
        const tuitionStep = this.policies.tuitionAccess === "broad" ? 0.88 : 0.34;
        const equityBoost = this.policies.housingCredit === "equitable" ? 0.18 : -0.04;
        collegeGradRate = Math.min(42, Math.max(6, prevSnap.collegeGradRate + tuitionStep + equityBoost));
      }
      collegeGradRate = Number(collegeGradRate.toFixed(1));
      const coreParcels = this.parcels.filter(
        (p) => p.zone === "downtown" || p.zone === "commercial" || p.isMinorityNeighborhood
      );
      const urbanCoreVitality = Math.round(
        Math.min(100, Math.max(10, avg(coreParcels, (p) => p.taxContribution)))
      );
      const suburbanParcels = this.parcels.filter((p) => p.zone === "suburban");
      const suburbanShare = suburbanParcels.length / this.parcels.length;
      const highwaySprawlBoost = this.policies.infrastructure === "highway" ? 24 * progress : -6 * progress;
      const suburbanSprawl = Math.round(
        Math.min(100, Math.max(12, suburbanShare * 115 + highwaySprawlBoost + 8))
      );
      const transitRidership = Math.round(
        Math.min(
          100,
          Math.max(
            10,
            (this.policies.infrastructure === "transit" ? 54 + progress * 34 : 42 - progress * 24) + (urbanCoreVitality - 50) * 0.25
          )
        )
      );
      return {
        year: this.year,
        majorityEquity,
        minorityEquity,
        equityGapRatio,
        equityGapDollars,
        collegeGradRate,
        urbanCoreVitality,
        suburbanSprawl,
        transitRidership
      };
    }
    getCurrentSnapshot() {
      return this.history[this.history.length - 1] ?? this.computeSnapshot();
    }
    getPolicyAuditSummary() {
      const finalSnap = this.getCurrentSnapshot();
      const startSnap = this.history[0] ?? finalSnap;
      const equityScore = Math.max(0, Math.min(40, 44 - (finalSnap.equityGapRatio - 1) * 14));
      const coreScore = Math.min(35, finalSnap.urbanCoreVitality * 0.35);
      const eduScore = Math.min(25, finalSnap.collegeGradRate / 36 * 25);
      const score = Math.round(equityScore + coreScore + eduScore);
      let grade = "C";
      let headline = "Uneven Postwar Expansion";
      if (score >= 82) {
        grade = "A";
        headline = "Inclusive Metropolitan Prosperity";
      } else if (score >= 68) {
        grade = "B";
        headline = "Balanced Growth with Remaining Gaps";
      } else if (score >= 52) {
        grade = "C";
        headline = "Suburban Boom, Fractured Urban Core";
      } else {
        grade = "D";
        headline = "Deepening Redlining & Urban Disinvestment";
      }
      const equityFinding = finalSnap.equityGapRatio <= 1.45 ? `Equitable GI Bill lending narrowed the home-equity ratio to ${finalSnap.equityGapRatio.toFixed(2)}x ($${finalSnap.minorityEquity}k vs $${finalSnap.majorityEquity}k), enabling broad generational wealth.` : `Discriminatory credit rules widened the home-equity ratio to ${finalSnap.equityGapRatio.toFixed(2)}x ($${finalSnap.minorityEquity}k in inner-ring minority districts vs $${finalSnap.majorityEquity}k in majority suburbs).`;
      const infrastructureFinding = this.policies.infrastructure === "transit" ? `Transit Priority preserved inner-ring communities and lifted Urban-Core Tax Vitality to ${finalSnap.urbanCoreVitality}/100 while moderating sprawl (${finalSnap.suburbanSprawl}/100).` : `Interstate Highway Priority fueled suburban sprawl (${finalSnap.suburbanSprawl}/100) while bisected inner-ring districts eroded Urban-Core Tax Vitality to ${finalSnap.urbanCoreVitality}/100.`;
      const educationFinding = this.policies.tuitionAccess === "broad" ? `Broad GI Bill tuition access raised regional college graduation to ${finalSnap.collegeGradRate}%, lifting upward mobility across neighborhoods.` : `Restricted GI Bill tuition access held college graduation to ${finalSnap.collegeGradRate}%, limiting postwar wage and mobility gains.`;
      const historicalTakeaway = "Between 1945 and 1975, federal mortgage underwriting, GI Bill education benefits, and the 1956 Interstate Highway Act reshaped American cities\u2014demonstrating how policy maps directly determine who accumulates generational wealth.";
      return {
        grade,
        headline,
        equityFinding,
        infrastructureFinding,
        educationFinding,
        historicalTakeaway,
        finalSnapshot: finalSnap,
        startSnapshot: startSnap,
        score
      };
    }
  };

  // src/scenes/MetroMapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MetroMapScene = class extends import_phaser.default.Scene {
    sim;
    bus;
    overlayMode = "zoning";
    activeTool = "inspect";
    selectedParcelId = "p_2_2";
    hoveredParcelId = null;
    bgImage;
    overlayGfx;
    corridorGfx;
    reticleGfx;
    vehicleGfx;
    parcelSprites = /* @__PURE__ */ new Map();
    parcelLabels = /* @__PURE__ */ new Map();
    vehicles = [];
    // Isometric layout metrics (computed dynamically on resize)
    tileW = 112;
    tileH = 56;
    originX = 640;
    originY = 180;
    onResizeBound;
    constructor() {
      super({ key: "MetroMapScene" });
    }
    bindContext(sim, bus) {
      this.sim = sim;
      this.bus = bus;
    }
    preload() {
      this.load.image("bg_drafting", "assets/backgrounds/drafting_map_bg.png");
      this.load.image("spr_downtown", "assets/sprites/downtown_core.png");
      this.load.image("spr_inner_ring", "assets/sprites/inner_ring_neighborhood.png");
      this.load.image("spr_suburban", "assets/sprites/suburban_tract.png");
      this.load.image("spr_commercial", "assets/sprites/commercial_enterprise.png");
      this.load.image("spr_transit", "assets/sprites/transit_station.png");
      this.load.image("spr_highway", "assets/sprites/highway_interchange.png");
    }
    create() {
      this.parcelSprites.clear();
      this.parcelLabels.clear();
      this.selectedParcelId = "p_2_2";
      this.hoveredParcelId = null;
      this.bgImage = this.add.image(0, 0, "bg_drafting").setOrigin(0.5, 0.5).setDepth(0);
      this.overlayGfx = this.add.graphics().setDepth(2);
      this.corridorGfx = this.add.graphics().setDepth(4);
      this.vehicleGfx = this.add.graphics().setDepth(18);
      this.reticleGfx = this.add.graphics().setDepth(20);
      this.vehicles = [
        { t: 0.08, speed: 0.12, dir: 1, branch: "ew", color: 1926315 },
        { t: 0.42, speed: 0.12, dir: -1, branch: "ew", color: 1926315 },
        { t: 0.76, speed: 0.12, dir: 1, branch: "ew", color: 1926315 },
        { t: 0.22, speed: 0.14, dir: 1, branch: "ns", color: 1926315 },
        { t: 0.68, speed: 0.14, dir: -1, branch: "ns", color: 1926315 }
      ];
      this.input.on("pointermove", (pointer) => {
        const hit = this.pickParcelAt(pointer.x, pointer.y);
        const nextId = hit ? hit.id : null;
        if (nextId !== this.hoveredParcelId) {
          this.hoveredParcelId = nextId;
          this.drawReticle();
        }
      });
      this.input.on("pointerdown", (pointer) => {
        const hit = this.pickParcelAt(pointer.x, pointer.y);
        if (!hit) return;
        this.selectedParcelId = hit.id;
        this.bus.emit("parcel:clicked", { parcel: hit, tool: this.activeTool });
        this.drawReticle();
      });
      this.onResizeBound = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
      });
      this.layoutScene(this.scale.width, this.scale.height);
      this.refreshMap(false);
      this.bus.emit("scene:ready");
    }
    setOverlay(mode) {
      this.overlayMode = mode;
      this.refreshMap(false);
    }
    setTool(tool) {
      this.activeTool = tool;
    }
    getSelectedParcelId() {
      return this.selectedParcelId;
    }
    setSelectedParcelId(id) {
      this.selectedParcelId = id;
      this.drawReticle();
    }
    layoutScene(width, height) {
      if (!this.bgImage) return;
      const scaleX = width / this.bgImage.width;
      const scaleY = height / this.bgImage.height;
      const bgScale = Math.max(scaleX, scaleY);
      this.bgImage.setPosition(width / 2, height / 2).setScale(bgScale);
      const isNarrow = width <= 780 || height <= 520;
      const leftMargin = isNarrow ? 175 : Math.min(255, width * 0.2);
      const rightMargin = isNarrow ? 24 : Math.min(330, width * 0.26);
      const topMargin = isNarrow ? 54 : 74;
      const bottomMargin = isNarrow ? 56 : 82;
      const availW = Math.max(280, width - leftMargin - rightMargin);
      const availH = Math.max(200, height - topMargin - bottomMargin);
      const spanUnits = (GRID_COLS + GRID_ROWS) * 0.5;
      const maxTileW = availW / (spanUnits + 0.55);
      const maxTileH = availH / (spanUnits + 0.85);
      this.tileW = Math.max(58, Math.min(138, Math.min(maxTileW, maxTileH * 2)));
      this.tileH = this.tileW * 0.5;
      const centerX = leftMargin + availW * 0.5;
      const centerY = topMargin + availH * 0.5;
      const centerIsoX = (2.5 - 2) * (this.tileW * 0.5);
      const centerIsoY = (2.5 + 2) * (this.tileH * 0.5);
      this.originX = centerX - centerIsoX;
      this.originY = centerY - centerIsoY;
      this.refreshMap(false);
    }
    gridToScreen(col, row) {
      return {
        x: this.originX + (col - row) * (this.tileW * 0.5),
        y: this.originY + (col + row) * (this.tileH * 0.5)
      };
    }
    pickParcelAt(px, py) {
      if (!this.sim) return null;
      const dx = px - this.originX;
      const dy = py - this.originY;
      const halfW = this.tileW * 0.5;
      const halfH = this.tileH * 0.5;
      const col = Math.round((dx / halfW + dy / halfH) * 0.5);
      const row = Math.round((dy / halfH - dx / halfW) * 0.5);
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) {
        return null;
      }
      return this.sim.parcels.find((p) => p.col === col && p.row === row) ?? null;
    }
    refreshMap(animateNew) {
      if (!this.sim || !this.overlayGfx) return;
      this.overlayGfx.clear();
      this.corridorGfx.clear();
      const isHighway = this.sim.policies.infrastructure === "highway";
      const highwayBuilt = isHighway && this.sim.year >= 1956;
      for (const p of this.sim.parcels) {
        const pos = this.gridToScreen(p.col, p.row);
        const { fill, alpha, stroke, hatched } = this.getParcelOverlayStyle(p);
        this.drawDiamond(this.overlayGfx, pos.x, pos.y, this.tileW * 0.96, this.tileH * 0.96, fill, alpha, stroke, hatched);
        const texKey = this.getParcelTextureKey(p, isHighway, highwayBuilt);
        let spr = this.parcelSprites.get(p.id);
        if (texKey) {
          const depth = 6 + (p.col + p.row);
          const targetScale = this.tileW * 0.92 / 256;
          if (!spr) {
            spr = this.add.image(pos.x, pos.y - this.tileH * 0.12, texKey).setOrigin(0.5, 0.58).setDepth(depth);
            this.parcelSprites.set(p.id, spr);
            if (animateNew) {
              spr.setScale(targetScale * 0.65).setAlpha(0.2);
              this.tweens.add({
                targets: spr,
                scaleX: targetScale,
                scaleY: targetScale,
                alpha: 1,
                duration: 240,
                ease: "Back.easeOut"
              });
            } else {
              spr.setScale(targetScale).setAlpha(1);
            }
          } else {
            if (spr.texture.key !== texKey) {
              spr.setTexture(texKey);
              if (animateNew) {
                spr.setScale(targetScale * 0.78);
                this.tweens.add({
                  targets: spr,
                  scaleX: targetScale,
                  scaleY: targetScale,
                  duration: 200,
                  ease: "Back.easeOut"
                });
              } else {
                spr.setScale(targetScale);
              }
            } else {
              spr.setScale(targetScale);
            }
            spr.setPosition(pos.x, pos.y - this.tileH * 0.12).setDepth(depth).setVisible(true);
          }
          if (this.overlayMode === "redlining" && p.holcGrade === "D") {
            spr.setAlpha(0.82);
          } else if (p.isBisectedByHighway && this.overlayMode === "infrastructure") {
            spr.setAlpha(0.76);
          } else {
            spr.setAlpha(1);
          }
        } else if (spr) {
          spr.setVisible(false);
        }
        this.updateParcelLabel(p, pos.x, pos.y);
      }
      this.drawInfrastructureCorridors(isHighway, highwayBuilt);
      this.drawReticle();
    }
    getParcelTextureKey(p, isHighway, highwayBuilt) {
      if (isHighway && highwayBuilt && p.hasHighwayInterchange) {
        return "spr_highway";
      }
      if (!isHighway && p.hasTransitStation && p.zone !== "downtown") {
        return "spr_transit";
      }
      switch (p.zone) {
        case "downtown":
          return "spr_downtown";
        case "inner_ring":
          return "spr_inner_ring";
        case "suburban":
          return "spr_suburban";
        case "commercial":
          return "spr_commercial";
        case "undeveloped":
        default:
          return null;
      }
    }
    getParcelOverlayStyle(p) {
      if (this.overlayMode === "zoning") {
        switch (p.zone) {
          case "downtown":
            return { fill: 2319479, alpha: 0.32, stroke: 1781054, hatched: false };
          case "inner_ring":
            return { fill: 12867381, alpha: 0.28, stroke: 6040346, hatched: false };
          case "suburban":
            return { fill: 646e4, alpha: 0.28, stroke: 2902827, hatched: false };
          case "commercial":
            return { fill: 13933354, alpha: 0.32, stroke: 7229202, hatched: false };
          case "undeveloped":
          default:
            return { fill: 15130315, alpha: 0.22, stroke: 8096921, hatched: false };
        }
      }
      if (this.overlayMode === "redlining") {
        switch (p.holcGrade) {
          case "A":
            return { fill: 3050327, alpha: 0.38, stroke: 1791029, hatched: false };
          case "B":
            return { fill: 2783920, alpha: 0.34, stroke: 1592174, hatched: false };
          case "C":
            return { fill: 14264372, alpha: 0.38, stroke: 8215828, hatched: false };
          case "D":
          default:
            return { fill: 12071474, alpha: 0.44, stroke: 8131861, hatched: true };
        }
      }
      if (this.overlayMode === "infrastructure") {
        const isHighway = this.sim.policies.infrastructure === "highway";
        if (p.isBisectedByHighway) {
          return { fill: 13186084, alpha: 0.5, stroke: 8000010, hatched: true };
        }
        if (!isHighway && (p.hasTransitStation || p.isCorridor || p.col === 2)) {
          return { fill: 1926315, alpha: 0.34, stroke: 1063782, hatched: false };
        }
        if (isHighway && p.isCorridor) {
          return { fill: 14244651, alpha: 0.36, stroke: 8203280, hatched: false };
        }
        return { fill: 14472384, alpha: 0.16, stroke: 8096921, hatched: false };
      }
      const t = import_phaser.default.Math.Clamp((p.homeEquity - 6) / 44, 0, 1);
      const fill = t < 0.25 ? 12075058 : t < 0.5 ? 14256694 : t < 0.75 ? 7907427 : 2062940;
      return { fill, alpha: 0.44, stroke: 1781054, hatched: false };
    }
    drawDiamond(gfx, cx, cy, w, h, fillColor, fillAlpha, strokeColor, hatched) {
      const hw = w * 0.5;
      const hh = h * 0.5;
      gfx.fillStyle(fillColor, fillAlpha);
      gfx.beginPath();
      gfx.moveTo(cx, cy - hh);
      gfx.lineTo(cx + hw, cy);
      gfx.lineTo(cx, cy + hh);
      gfx.lineTo(cx - hw, cy);
      gfx.closePath();
      gfx.fillPath();
      if (hatched) {
        gfx.lineStyle(1.4, strokeColor, 0.55);
        for (let step = -2; step <= 2; step++) {
          const frac = step * 0.22;
          const x1 = cx + frac * hw - hw * 0.38;
          const y1 = cy - hh * 0.38 + Math.abs(frac) * hh * 0.2;
          const x2 = cx + frac * hw + hw * 0.38;
          const y2 = cy + hh * 0.38 - Math.abs(frac) * hh * 0.2;
          gfx.lineBetween(x1, y1, x2, y2);
        }
      }
      gfx.lineStyle(1.25, strokeColor, 0.58);
      gfx.beginPath();
      gfx.moveTo(cx, cy - hh);
      gfx.lineTo(cx + hw, cy);
      gfx.lineTo(cx, cy + hh);
      gfx.lineTo(cx - hw, cy);
      gfx.closePath();
      gfx.strokePath();
    }
    drawInfrastructureCorridors(isHighway, highwayBuilt) {
      this.corridorGfx.setDepth(this.overlayMode === "infrastructure" ? 16 : 4);
      const ewStart = this.gridToScreen(0, 2);
      const ewEnd = this.gridToScreen(GRID_COLS - 1, 2);
      const nsStart = this.gridToScreen(2, 0);
      const nsEnd = this.gridToScreen(2, GRID_ROWS - 1);
      if (!isHighway) {
        this.corridorGfx.lineStyle(5, 1926315, 0.82);
        this.corridorGfx.lineBetween(ewStart.x, ewStart.y, ewEnd.x, ewEnd.y);
        this.corridorGfx.lineBetween(nsStart.x, nsStart.y, nsEnd.x, nsEnd.y);
        this.corridorGfx.lineStyle(1.5, 16117730, 0.9);
        this.corridorGfx.lineBetween(ewStart.x, ewStart.y, ewEnd.x, ewEnd.y);
        this.corridorGfx.lineBetween(nsStart.x, nsStart.y, nsEnd.x, nsEnd.y);
        for (const p of this.sim.parcels) {
          if (p.hasTransitStation) {
            const pos = this.gridToScreen(p.col, p.row);
            this.corridorGfx.fillStyle(16117730, 1);
            this.corridorGfx.fillCircle(pos.x, pos.y + this.tileH * 0.22, 5.5);
            this.corridorGfx.lineStyle(2.2, 1926315, 1);
            this.corridorGfx.strokeCircle(pos.x, pos.y + this.tileH * 0.22, 5.5);
          }
        }
      } else {
        const alpha = highwayBuilt ? 0.9 : 0.45;
        const lineW = highwayBuilt ? 7 : 4;
        this.corridorGfx.lineStyle(lineW, 13911591, alpha);
        this.corridorGfx.lineBetween(ewStart.x, ewStart.y, ewEnd.x, ewEnd.y);
        this.corridorGfx.lineBetween(nsStart.x, nsStart.y, nsEnd.x, nsEnd.y);
        this.corridorGfx.lineStyle(1.5, 16246728, alpha);
        this.corridorGfx.lineBetween(ewStart.x, ewStart.y, ewEnd.x, ewEnd.y);
        this.corridorGfx.lineBetween(nsStart.x, nsStart.y, nsEnd.x, nsEnd.y);
      }
    }
    updateParcelLabel(p, x, y) {
      let txt = this.parcelLabels.get(p.id);
      let labelStr = "";
      let bgColor = "rgba(27,45,62,0.82)";
      if (this.overlayMode === "redlining") {
        labelStr = p.holcGrade === "D" ? "D \xB7 REDLINED" : `GRADE ${p.holcGrade}`;
        bgColor = p.holcGrade === "D" ? "rgba(155,28,28,0.92)" : "rgba(27,45,62,0.82)";
      } else if (this.overlayMode === "wealth") {
        labelStr = `$${p.homeEquity.toFixed(0)}k`;
        bgColor = p.homeEquity < 15 ? "rgba(155,44,32,0.9)" : "rgba(26,84,62,0.88)";
      } else if (this.overlayMode === "infrastructure" && p.isBisectedByHighway) {
        labelStr = "BISECTED";
        bgColor = "rgba(170,34,20,0.94)";
      }
      if (!labelStr) {
        if (txt) txt.setVisible(false);
        return;
      }
      if (!txt) {
        txt = this.add.text(x, y + this.tileH * 0.28, labelStr, {
          fontFamily: "SpaceMono, monospace",
          fontSize: "10px",
          fontStyle: "bold",
          color: "#f5efe2",
          backgroundColor: bgColor,
          padding: { x: 4, y: 1 }
        }).setOrigin(0.5, 0.5).setDepth(22);
        this.parcelLabels.set(p.id, txt);
      } else {
        txt.setText(labelStr).setBackgroundColor(bgColor).setPosition(x, y + this.tileH * 0.28).setVisible(true);
      }
    }
    drawReticle() {
      if (!this.reticleGfx || !this.sim) return;
      this.reticleGfx.clear();
      if (this.hoveredParcelId && this.hoveredParcelId !== this.selectedParcelId) {
        const hp = this.sim.parcels.find((p) => p.id === this.hoveredParcelId);
        if (hp) {
          const pos = this.gridToScreen(hp.col, hp.row);
          this.drawDiamond(
            this.reticleGfx,
            pos.x,
            pos.y,
            this.tileW * 0.99,
            this.tileH * 0.99,
            16777215,
            0.12,
            1781054,
            false
          );
        }
      }
      if (this.selectedParcelId) {
        const sp = this.sim.parcels.find((p) => p.id === this.selectedParcelId);
        if (sp) {
          const pos = this.gridToScreen(sp.col, sp.row);
          const hw = this.tileW * 0.51;
          const hh = this.tileH * 0.51;
          this.reticleGfx.lineStyle(3, 1781054, 0.95);
          this.reticleGfx.beginPath();
          this.reticleGfx.moveTo(pos.x, pos.y - hh);
          this.reticleGfx.lineTo(pos.x + hw, pos.y);
          this.reticleGfx.lineTo(pos.x, pos.y + hh);
          this.reticleGfx.lineTo(pos.x - hw, pos.y);
          this.reticleGfx.closePath();
          this.reticleGfx.strokePath();
        }
      }
    }
    update(_time, delta) {
      if (!this.sim || !this.vehicleGfx) return;
      const dt = Math.min(0.05, delta / 1e3);
      this.vehicleGfx.clear();
      const isHighway = this.sim.policies.infrastructure === "highway";
      const ewStart = this.gridToScreen(0, 2);
      const ewEnd = this.gridToScreen(GRID_COLS - 1, 2);
      const nsStart = this.gridToScreen(2, 0);
      const nsEnd = this.gridToScreen(2, GRID_ROWS - 1);
      for (const v of this.vehicles) {
        v.t += v.speed * v.dir * dt * (isHighway ? 1.45 : 0.95);
        if (v.t > 1) {
          v.t = 1;
          v.dir = -1;
        } else if (v.t < 0) {
          v.t = 0;
          v.dir = 1;
        }
        const p1 = v.branch === "ew" ? ewStart : nsStart;
        const p2 = v.branch === "ew" ? ewEnd : nsEnd;
        const vx = import_phaser.default.Math.Linear(p1.x, p2.x, v.t);
        const vy = import_phaser.default.Math.Linear(p1.y, p2.y, v.t);
        if (!isHighway) {
          this.vehicleGfx.fillStyle(16117730, 1);
          this.vehicleGfx.fillCircle(vx, vy, 4.2);
          this.vehicleGfx.lineStyle(2, 1926315, 1);
          this.vehicleGfx.strokeCircle(vx, vy, 4.2);
        } else {
          this.vehicleGfx.fillStyle(13911591, 1);
          this.vehicleGfx.fillCircle(vx, vy, 3.4);
          this.vehicleGfx.lineStyle(1.2, 16117730, 1);
          this.vehicleGfx.strokeCircle(vx, vy, 3.4);
        }
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    bus;
    chartTab = "equity";
    activeOverlay = "zoning";
    activeTool = "inspect";
    isPlaying = false;
    speed = 1;
    muted = false;
    mobileDossierOpen = false;
    // Cached DOM references
    hudRoot = document.getElementById("hud-root");
    titleOverlay = document.getElementById("title-overlay");
    summaryOverlay = document.getElementById("summary-overlay");
    rightDossier = document.getElementById("right-dossier");
    elYear = document.getElementById("hud-year");
    elPlayPause = document.getElementById("btn-play-pause");
    elSpeed = document.getElementById("btn-speed");
    elMute = document.getElementById("btn-mute");
    elOverlayTag = document.getElementById("overlay-tag");
    elOverlayLegend = document.getElementById("overlay-legend");
    elToolHint = document.getElementById("tool-hint");
    elInspectorCard = document.getElementById("inspector-card");
    elInspGrade = document.getElementById("insp-grade");
    elInspName = document.getElementById("insp-name");
    elInspMeta = document.getElementById("insp-meta");
    elInspEquity = document.getElementById("insp-equity");
    elInspTax = document.getElementById("insp-tax");
    elInspPop = document.getElementById("insp-pop");
    elInspStatus = document.getElementById("insp-status");
    elKpiGap = document.getElementById("kpi-gap");
    elKpiGapSub = document.getElementById("kpi-gap-sub");
    elKpiGrad = document.getElementById("kpi-grad");
    elKpiCore = document.getElementById("kpi-core");
    elKpiSprawl = document.getElementById("kpi-sprawl");
    elYearProgress = document.getElementById("lbl-year-progress");
    elMilestoneTitle = document.getElementById("milestone-title");
    elMilestoneText = document.getElementById("milestone-text");
    elChartTitle = document.getElementById("chart-title");
    elTrendSvg = document.getElementById("trend-svg");
    constructor(sim, bus) {
      this.sim = sim;
      this.bus = bus;
      this.bindEvents();
      this.updateResponsiveDrawer();
      window.addEventListener("resize", () => this.updateResponsiveDrawer());
    }
    bindEvents() {
      document.getElementById("btn-start-game")?.addEventListener("click", () => {
        this.bus.emit("ui:start", { preset: "balanced" });
      });
      document.getElementById("btn-start-equitable")?.addEventListener("click", () => {
        this.bus.emit("ui:start", { preset: "equitable_transit" });
      });
      document.getElementById("btn-start-redlined")?.addEventListener("click", () => {
        this.bus.emit("ui:start", { preset: "redlined_highway" });
      });
      this.elPlayPause.addEventListener("click", () => this.bus.emit("ui:togglePlay"));
      document.getElementById("btn-step")?.addEventListener("click", () => this.bus.emit("ui:stepYear"));
      this.elSpeed.addEventListener("click", () => this.bus.emit("ui:toggleSpeed"));
      this.elMute.addEventListener("click", () => this.bus.emit("ui:toggleMute"));
      document.getElementById("btn-reset-top")?.addEventListener("click", () => this.bus.emit("ui:reset", {}));
      document.getElementById("btn-mobile-dossier")?.addEventListener("click", () => {
        this.mobileDossierOpen = !this.mobileDossierOpen;
        this.rightDossier.classList.toggle("mobile-collapsed", !this.mobileDossierOpen);
      });
      document.querySelectorAll(".overlay-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.dataset.overlay;
          if (mode) this.bus.emit("ui:setOverlay", mode);
        });
      });
      document.querySelectorAll(".tool-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tool = btn.dataset.tool;
          if (tool) this.bus.emit("ui:setTool", tool);
        });
      });
      document.getElementById("pol-credit-equitable")?.addEventListener(
        "click",
        () => this.bus.emit("ui:setPolicy", { housingCredit: "equitable" })
      );
      document.getElementById("pol-credit-redlined")?.addEventListener(
        "click",
        () => this.bus.emit("ui:setPolicy", { housingCredit: "redlined" })
      );
      document.getElementById("pol-tuition-broad")?.addEventListener(
        "click",
        () => this.bus.emit("ui:setPolicy", { tuitionAccess: "broad" })
      );
      document.getElementById("pol-tuition-restricted")?.addEventListener(
        "click",
        () => this.bus.emit("ui:setPolicy", { tuitionAccess: "restricted" })
      );
      document.getElementById("pol-infra-transit")?.addEventListener(
        "click",
        () => this.bus.emit("ui:setPolicy", { infrastructure: "transit" })
      );
      document.getElementById("pol-infra-highway")?.addEventListener(
        "click",
        () => this.bus.emit("ui:setPolicy", { infrastructure: "highway" })
      );
      document.getElementById("tab-equity")?.addEventListener("click", () => {
        this.chartTab = "equity";
        document.getElementById("tab-equity")?.classList.add("active");
        document.getElementById("tab-vitality")?.classList.remove("active");
        this.renderChart();
      });
      document.getElementById("tab-vitality")?.addEventListener("click", () => {
        this.chartTab = "vitality";
        document.getElementById("tab-vitality")?.classList.add("active");
        document.getElementById("tab-equity")?.classList.remove("active");
        this.renderChart();
      });
      document.getElementById("btn-retry-equitable")?.addEventListener("click", () => {
        this.hideSummary();
        this.bus.emit("ui:reset", { preset: "equitable_transit" });
      });
      document.getElementById("btn-retry-redlined")?.addEventListener("click", () => {
        this.hideSummary();
        this.bus.emit("ui:reset", { preset: "redlined_highway" });
      });
      document.getElementById("btn-retry-inspect")?.addEventListener("click", () => {
        this.hideSummary();
      });
    }
    updateResponsiveDrawer() {
      const compact = window.innerHeight <= 520 || window.innerWidth <= 780;
      if (compact) {
        this.rightDossier.classList.toggle("mobile-collapsed", !this.mobileDossierOpen);
      } else {
        this.rightDossier.classList.remove("mobile-collapsed");
      }
    }
    showTitle() {
      this.titleOverlay.classList.remove("hidden");
      this.hudRoot.classList.add("hidden");
      this.summaryOverlay.classList.add("hidden");
    }
    showGameplay() {
      this.titleOverlay.classList.add("hidden");
      this.hudRoot.classList.remove("hidden");
      this.summaryOverlay.classList.add("hidden");
    }
    showSummary() {
      const audit = this.sim.getPolicyAuditSummary();
      const s = audit.finalSnapshot;
      const p = this.sim.policies;
      document.getElementById("sum-headline").textContent = audit.headline;
      document.getElementById("sum-grade").textContent = audit.grade;
      document.getElementById("sum-score").textContent = `${audit.score} / 100`;
      document.getElementById("sum-policy-recap").textContent = `Credit: ${p.housingCredit === "equitable" ? "Equitable GI Bill" : "Redlined"} \xB7 Tuition: ${p.tuitionAccess === "broad" ? "Broad" : "Restricted"} \xB7 Infra: ${p.infrastructure === "transit" ? "Transit Priority" : "Interstate Highway"}`;
      document.getElementById("sum-gap").textContent = `${s.equityGapRatio.toFixed(2)}x`;
      document.getElementById("sum-gap-detail").textContent = `$${s.majorityEquity}k vs $${s.minorityEquity}k`;
      document.getElementById("sum-grad").textContent = `${s.collegeGradRate}%`;
      document.getElementById("sum-core").textContent = `${s.urbanCoreVitality}/100`;
      document.getElementById("sum-sprawl").textContent = `${s.suburbanSprawl}/100`;
      document.getElementById("sum-find-equity").textContent = audit.equityFinding;
      document.getElementById("sum-find-infra").textContent = audit.infrastructureFinding;
      document.getElementById("sum-find-edu").textContent = audit.educationFinding;
      document.getElementById("sum-find-history").textContent = audit.historicalTakeaway;
      this.summaryOverlay.classList.remove("hidden");
    }
    hideSummary() {
      this.summaryOverlay.classList.add("hidden");
    }
    setPlaybackState(playing, speed) {
      this.isPlaying = playing;
      this.speed = speed;
      this.elPlayPause.textContent = playing ? "Pause" : this.sim.year >= END_YEAR ? "Done" : "Play";
      this.elSpeed.textContent = `${speed}x`;
    }
    setMuted(muted) {
      this.muted = muted;
      this.elMute.textContent = muted ? "Sound: Off" : "Sound: On";
    }
    setOverlayState(mode) {
      this.activeOverlay = mode;
      document.querySelectorAll(".overlay-btn").forEach((btn) => {
        btn.classList.toggle("btn-active", btn.dataset.overlay === mode);
      });
      const tags = {
        zoning: "ZONING",
        redlining: "HOLC CREDIT",
        infrastructure: "CORRIDORS",
        wealth: "HOME EQUITY"
      };
      this.elOverlayTag.textContent = tags[mode];
      const legends = {
        zoning: [
          ["#236477", "Downtown"],
          ["#c45735", "Inner-Ring"],
          ["#629260", "Suburban"],
          ["#d49b2a", "Commercial"]
        ],
        redlining: [
          ["#2e8b57", "Grade A"],
          ["#2a7ab0", "Grade B"],
          ["#b83232", "Grade D Redlined"]
        ],
        infrastructure: [
          ["#1d64ab", "Transit Rail"],
          ["#d44627", "Interstate Hwy"],
          ["#9b1c1c", "Bisected Block"]
        ],
        wealth: [
          ["#b84032", "<$17k"],
          ["#d98a36", "$17\u201328k"],
          ["#78a863", "$28\u201339k"],
          ["#1f7a5c", "$39k+"]
        ]
      };
      this.elOverlayLegend.innerHTML = legends[mode].map(
        ([color, label]) => `<span class="legend-item"><span class="swatch" style="background:${color}"></span>${label}</span>`
      ).join("");
    }
    setToolState(tool) {
      this.activeTool = tool;
      document.querySelectorAll(".tool-btn").forEach((btn) => {
        btn.classList.toggle("btn-active", btn.dataset.tool === tool);
      });
      const hints = {
        inspect: "Tap Parcel",
        suburban: "Zone Homes",
        commercial: "Zone Commerce",
        downtown: "Zone Renewal"
      };
      this.elToolHint.textContent = hints[tool];
    }
    updateInspector(parcel) {
      if (!parcel) {
        this.elInspectorCard.classList.add("hidden");
        return;
      }
      this.elInspectorCard.classList.remove("hidden");
      this.elInspName.textContent = parcel.name;
      const zoneNames = {
        downtown: "Downtown Renewal",
        inner_ring: "Inner-Ring Neighborhood",
        suburban: "Suburban Expansion",
        commercial: "Commercial Enterprise",
        undeveloped: "Undeveloped Reserve"
      };
      const tag = parcel.isMinorityNeighborhood ? " \xB7 Historic Minority Ward" : "";
      this.elInspMeta.textContent = `${zoneNames[parcel.zone]}${tag}`;
      this.elInspGrade.textContent = `Grade ${parcel.holcGrade}`;
      this.elInspGrade.className = `grade-pill grade-${parcel.holcGrade}`;
      this.elInspEquity.textContent = `$${parcel.homeEquity.toFixed(1)}k`;
      this.elInspTax.textContent = `${Math.round(parcel.taxContribution)}/100`;
      this.elInspPop.textContent = parcel.population.toLocaleString();
      this.elInspStatus.textContent = parcel.isBisectedByHighway ? "Hwy Bisected" : parcel.holcGrade === "D" ? "Redlined" : parcel.hasTransitStation && this.sim.policies.infrastructure === "transit" ? "Transit Hub" : "Growing";
    }
    syncAll(selectedParcel) {
      const snap = this.sim.getCurrentSnapshot();
      const p = this.sim.policies;
      this.elYear.textContent = String(this.sim.year);
      this.elYearProgress.textContent = `${this.sim.year - START_YEAR} / ${END_YEAR - START_YEAR} Yrs`;
      document.getElementById("lbl-credit-status").textContent = p.housingCredit === "equitable" ? "Equitable" : "Redlined";
      document.getElementById("pol-credit-equitable").className = `btn toggle-btn ${p.housingCredit === "equitable" ? "selected-good" : ""}`;
      document.getElementById("pol-credit-redlined").className = `btn toggle-btn ${p.housingCredit === "redlined" ? "selected-warn" : ""}`;
      document.getElementById("lbl-tuition-status").textContent = p.tuitionAccess === "broad" ? "Broad" : "Restricted";
      document.getElementById("pol-tuition-broad").className = `btn toggle-btn ${p.tuitionAccess === "broad" ? "selected-good" : ""}`;
      document.getElementById("pol-tuition-restricted").className = `btn toggle-btn ${p.tuitionAccess === "restricted" ? "selected-warn" : ""}`;
      document.getElementById("lbl-infra-status").textContent = p.infrastructure === "transit" ? "Transit" : "Highway";
      document.getElementById("pol-infra-transit").className = `btn toggle-btn ${p.infrastructure === "transit" ? "selected-good" : ""}`;
      document.getElementById("pol-infra-highway").className = `btn toggle-btn ${p.infrastructure === "highway" ? "selected-warn" : ""}`;
      this.elKpiGap.textContent = `${snap.equityGapRatio.toFixed(2)}x`;
      this.elKpiGapSub.textContent = `$${snap.majorityEquity}k vs $${snap.minorityEquity}k`;
      this.elKpiGrad.textContent = `${snap.collegeGradRate}%`;
      this.elKpiCore.textContent = `${snap.urbanCoreVitality}/100`;
      this.elKpiSprawl.textContent = `${snap.suburbanSprawl}/100`;
      if (this.sim.recentMilestone) {
        this.elMilestoneTitle.textContent = this.sim.recentMilestone.title;
        this.elMilestoneText.textContent = this.sim.recentMilestone.summary;
      }
      this.setPlaybackState(this.isPlaying, this.speed);
      this.updateInspector(selectedParcel);
      this.renderChart();
    }
    renderChart() {
      const history = this.sim.history;
      const W = 280;
      const H = 112;
      const padL = 28;
      const padR = 10;
      const padT = 12;
      const padB = 20;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;
      const xForYear = (yr) => padL + (yr - START_YEAR) / (END_YEAR - START_YEAR) * plotW;
      let svg = `<rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="rgba(245,239,226,0.55)" stroke="rgba(43,86,118,0.25)" stroke-width="1"/>`;
      for (let i = 1; i <= 3; i++) {
        const gy = padT + plotH * i / 4;
        svg += `<line x1="${padL}" y1="${gy}" x2="${padL + plotW}" y2="${gy}" stroke="rgba(43,86,118,0.16)" stroke-dasharray="2,2"/>`;
      }
      const x1956 = xForYear(1956);
      svg += `<line x1="${x1956}" y1="${padT}" x2="${x1956}" y2="${padT + plotH}" stroke="rgba(196,87,53,0.45)" stroke-dasharray="3,2"/>`;
      svg += `<text x="${x1956 + 2}" y="${padT + 9}" font-size="7.5" fill="#9e3d21" font-family="SpaceMono">1956 Hwy</text>`;
      svg += `<text x="${padL}" y="${H - 6}" font-size="8" fill="#4b6072" font-family="SpaceMono">1945</text>`;
      svg += `<text x="${padL + plotW / 2 - 10}" y="${H - 6}" font-size="8" fill="#4b6072" font-family="SpaceMono">1960</text>`;
      svg += `<text x="${padL + plotW - 22}" y="${H - 6}" font-size="8" fill="#4b6072" font-family="SpaceMono">1975</text>`;
      if (this.chartTab === "equity") {
        this.elChartTitle.textContent = "Home Equity ($k)";
        const maxVal = 65;
        const yForVal = (v) => padT + plotH - Math.min(maxVal, v) / maxVal * plotH;
        svg += `<text x="2" y="${padT + 6}" font-size="7.5" fill="#4b6072" font-family="SpaceMono">$65k</text>`;
        svg += `<text x="2" y="${padT + plotH}" font-size="7.5" fill="#4b6072" font-family="SpaceMono">$0</text>`;
        if (history.length > 0) {
          const majPts = history.map((h) => `${xForYear(h.year).toFixed(1)},${yForVal(h.majorityEquity).toFixed(1)}`);
          const minPts = history.map((h) => `${xForYear(h.year).toFixed(1)},${yForVal(h.minorityEquity).toFixed(1)}`);
          const polyPts = [...majPts, ...[...minPts].reverse()].join(" ");
          svg += `<polygon points="${polyPts}" fill="rgba(180,44,44,0.16)" />`;
          svg += `<polyline fill="none" stroke="#236477" stroke-width="2.2" points="${majPts.join(" ")}"/>`;
          svg += `<polyline fill="none" stroke="#c45735" stroke-width="2.2" points="${minPts.join(" ")}"/>`;
          const last = history[history.length - 1];
          svg += `<circle cx="${xForYear(last.year)}" cy="${yForVal(last.majorityEquity)}" r="3" fill="#236477"/>`;
          svg += `<circle cx="${xForYear(last.year)}" cy="${yForVal(last.minorityEquity)}" r="3" fill="#c45735"/>`;
        }
        svg += `<rect x="${padL + 4}" y="${padT + plotH - 13}" width="7" height="7" fill="#236477"/>`;
        svg += `<text x="${padL + 14}" y="${padT + plotH - 7}" font-size="7.5" fill="#1b2d3e" font-family="SpaceMono">Suburb/Maj</text>`;
        svg += `<rect x="${padL + 84}" y="${padT + plotH - 13}" width="7" height="7" fill="#c45735"/>`;
        svg += `<text x="${padL + 94}" y="${padT + plotH - 7}" font-size="7.5" fill="#1b2d3e" font-family="SpaceMono">Inner-Ring</text>`;
      } else {
        this.elChartTitle.textContent = "Core Tax & Grad %";
        const maxVal = 100;
        const yForVal = (v) => padT + plotH - Math.min(maxVal, v) / maxVal * plotH;
        svg += `<text x="4" y="${padT + 6}" font-size="7.5" fill="#4b6072" font-family="SpaceMono">100</text>`;
        svg += `<text x="12" y="${padT + plotH}" font-size="7.5" fill="#4b6072" font-family="SpaceMono">0</text>`;
        if (history.length > 0) {
          const corePts = history.map((h) => `${xForYear(h.year).toFixed(1)},${yForVal(h.urbanCoreVitality).toFixed(1)}`);
          const gradPts = history.map((h) => `${xForYear(h.year).toFixed(1)},${yForVal(h.collegeGradRate).toFixed(1)}`);
          const sprawlPts = history.map((h) => `${xForYear(h.year).toFixed(1)},${yForVal(h.suburbanSprawl).toFixed(1)}`);
          svg += `<polyline fill="none" stroke="#1d64ab" stroke-width="2.2" points="${corePts.join(" ")}"/>`;
          svg += `<polyline fill="none" stroke="#4c8055" stroke-width="2.0" points="${gradPts.join(" ")}"/>`;
          svg += `<polyline fill="none" stroke="#c88b22" stroke-width="1.6" stroke-dasharray="3,2" points="${sprawlPts.join(" ")}"/>`;
        }
        svg += `<rect x="${padL + 4}" y="${padT + plotH - 13}" width="7" height="7" fill="#1d64ab"/>`;
        svg += `<text x="${padL + 13}" y="${padT + plotH - 7}" font-size="7" fill="#1b2d3e" font-family="SpaceMono">Core Tax</text>`;
        svg += `<rect x="${padL + 66}" y="${padT + plotH - 13}" width="7" height="7" fill="#4c8055"/>`;
        svg += `<text x="${padL + 75}" y="${padT + plotH - 7}" font-size="7" fill="#1b2d3e" font-family="SpaceMono">Grad%</text>`;
        svg += `<rect x="${padL + 114}" y="${padT + plotH - 13}" width="7" height="7" fill="#c88b22"/>`;
        svg += `<text x="${padL + 123}" y="${padT + plotH - 7}" font-size="7" fill="#1b2d3e" font-family="SpaceMono">Sprawl</text>`;
      }
      this.elTrendSvg.innerHTML = svg;
    }
  };

  // src/main.ts
  var SECONDS_PER_YEAR_1X = 1.35;
  var SuburbanBlueprintApp = class {
    sim;
    bus = new eventemitter3_default();
    mapScene;
    hud;
    phaserGame;
    audio = createAudio({ bgmVolume: 0.36, sfxVolume: 0.65 });
    screen = "title";
    playing = false;
    speed = 1;
    yearAccumulator = 0;
    overlay = "zoning";
    audioInitialized = false;
    bgmStarted = false;
    lastTickTime = 0;
    rafId = 0;
    constructor() {
      this.sim = new MetroSimulation({
        housingCredit: "redlined",
        tuitionAccess: "restricted",
        infrastructure: "highway"
      });
      this.mapScene = new MetroMapScene();
      this.mapScene.bindContext(this.sim, this.bus);
      this.hud = new HudController(this.sim, this.bus);
      this.phaserGame = new import_phaser2.default.Game({
        type: import_phaser2.default.AUTO,
        parent: "game-container",
        width: window.innerWidth,
        height: window.innerHeight,
        backgroundColor: "#f5efe2",
        scale: {
          mode: import_phaser2.default.Scale.RESIZE,
          autoCenter: import_phaser2.default.Scale.NO_CENTER
        },
        render: {
          antialias: true,
          mipmapFilter: "LINEAR_MIPMAP_LINEAR"
        },
        scene: [this.mapScene]
      });
      this.wireEvents();
      this.wireKeyboard();
      this.registerWindowHandle();
      this.hud.setOverlayState(this.overlay);
      this.hud.setToolState("inspect");
      this.hud.showTitle();
      this.lastTickTime = performance.now();
      this.loop(this.lastTickTime);
    }
    async ensureAudioReady() {
      this.audio.unlock();
      if (!this.audioInitialized) {
        this.audioInitialized = true;
        await this.audio.load({
          bgm: "assets/audio/midcentury_bgm.mp3",
          stamp: "assets/audio/stamp.wav",
          toggle: "assets/audio/toggle.wav",
          tick: "assets/audio/tick.wav",
          zone: "assets/audio/zone.wav",
          milestone: "assets/audio/milestone.wav",
          report: "assets/audio/report.wav"
        });
      }
      if (!this.bgmStarted && !this.audio.isMuted()) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    playSfx(key) {
      if (!this.audioInitialized) return;
      this.audio.playSfx(key, { volume: 0.65 });
    }
    wireEvents() {
      this.bus.on("scene:ready", () => {
        this.syncAll();
      });
      this.bus.on("ui:start", ({ preset }) => {
        void this.ensureAudioReady().then(() => this.playSfx("stamp"));
        this.applyPreset(preset ?? "balanced");
        this.screen = "playing";
        this.playing = false;
        this.hud.showGameplay();
        this.syncAll();
      });
      this.bus.on("ui:togglePlay", () => {
        void this.ensureAudioReady();
        if (this.sim.year >= END_YEAR) {
          this.hud.showSummary();
          return;
        }
        this.playing = !this.playing;
        this.playSfx("toggle");
        this.hud.setPlaybackState(this.playing, this.speed);
        this.syncWindowState();
      });
      this.bus.on("ui:stepYear", () => {
        void this.ensureAudioReady();
        this.playing = false;
        this.stepOneYear();
      });
      this.bus.on("ui:toggleSpeed", () => {
        void this.ensureAudioReady();
        this.speed = this.speed === 1 ? 2 : 1;
        this.playSfx("toggle");
        this.hud.setPlaybackState(this.playing, this.speed);
      });
      this.bus.on("ui:toggleMute", () => {
        void this.ensureAudioReady();
        const nowMuted = this.audio.toggleMute();
        this.hud.setMuted(nowMuted);
        if (!nowMuted && !this.bgmStarted) {
          this.bgmStarted = true;
          this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 400 });
        }
      });
      this.bus.on("ui:reset", ({ preset }) => {
        void this.ensureAudioReady();
        this.resetSimulation(preset);
      });
      this.bus.on("ui:setOverlay", (mode) => {
        void this.ensureAudioReady();
        this.setOverlay(mode);
      });
      this.bus.on("ui:setTool", (tool) => {
        void this.ensureAudioReady();
        this.mapScene.setTool(tool);
        this.hud.setToolState(tool);
        this.playSfx("toggle");
      });
      this.bus.on("ui:setPolicy", (partial) => {
        void this.ensureAudioReady();
        this.setPolicy(partial);
      });
      this.bus.on("parcel:clicked", ({ parcel, tool }) => {
        void this.ensureAudioReady();
        if (tool !== "inspect") {
          const changed = this.sim.rezoneParcel(parcel.id, tool);
          if (changed) {
            this.playSfx("zone");
            this.mapScene.refreshMap(true);
          } else {
            this.playSfx("toggle");
          }
        } else {
          this.playSfx("toggle");
        }
        this.hud.updateInspector(parcel);
        this.hud.syncAll(parcel);
        this.syncWindowState();
      });
    }
    wireKeyboard() {
      window.addEventListener("keydown", (e) => {
        if (this.screen === "title") {
          if (e.code === "Enter" || e.code === "Space") {
            e.preventDefault();
            this.bus.emit("ui:start", { preset: "balanced" });
          }
          return;
        }
        if (e.code === "Space") {
          e.preventDefault();
          this.bus.emit("ui:togglePlay");
        } else if (e.code === "KeyN") {
          this.bus.emit("ui:stepYear");
        } else if (e.code === "Digit1") {
          this.setOverlay("zoning");
        } else if (e.code === "Digit2") {
          this.setOverlay("redlining");
        } else if (e.code === "Digit3") {
          this.setOverlay("infrastructure");
        } else if (e.code === "Digit4") {
          this.setOverlay("wealth");
        } else if (e.code === "KeyM") {
          this.bus.emit("ui:toggleMute");
        }
      });
    }
    applyPreset(preset) {
      if (preset === "equitable_transit") {
        this.sim.reset({
          housingCredit: "equitable",
          tuitionAccess: "broad",
          infrastructure: "transit"
        });
      } else if (preset === "redlined_highway") {
        this.sim.reset({
          housingCredit: "redlined",
          tuitionAccess: "restricted",
          infrastructure: "highway"
        });
      } else {
        this.sim.reset({
          housingCredit: "redlined",
          tuitionAccess: "broad",
          infrastructure: "transit"
        });
      }
      this.yearAccumulator = 0;
    }
    resetSimulation(preset) {
      this.playing = false;
      this.screen = "playing";
      this.yearAccumulator = 0;
      if (preset) {
        this.applyPreset(preset);
      } else {
        this.sim.reset();
      }
      this.playSfx("stamp");
      this.hud.showGameplay();
      this.mapScene.refreshMap(true);
      this.syncAll();
    }
    setPolicy(partial) {
      this.sim.setPolicy(partial);
      this.playSfx("stamp");
      this.mapScene.refreshMap(true);
      this.syncAll();
    }
    setOverlay(mode) {
      this.overlay = mode;
      this.mapScene.setOverlay(mode);
      this.hud.setOverlayState(mode);
      this.playSfx("toggle");
      this.syncWindowState();
    }
    stepOneYear() {
      const prevMilestoneYear = this.sim.recentMilestone?.year ?? 0;
      const snap = this.sim.advanceYear();
      if (!snap) return;
      this.mapScene.refreshMap(true);
      if (this.sim.year >= END_YEAR) {
        this.playing = false;
        this.screen = "gameover";
        this.playSfx("report");
        this.syncAll();
        this.hud.showSummary();
      } else if (this.sim.recentMilestone && this.sim.recentMilestone.year !== prevMilestoneYear) {
        this.playSfx("milestone");
        this.syncAll();
      } else {
        this.playSfx("tick");
        this.syncAll();
      }
    }
    getSelectedParcel() {
      const id = this.mapScene.getSelectedParcelId();
      return this.sim.parcels.find((p) => p.id === id) ?? this.sim.parcels[14] ?? null;
    }
    syncAll() {
      this.hud.setPlaybackState(this.playing, this.speed);
      this.hud.syncAll(this.getSelectedParcel());
      this.syncWindowState();
    }
    advanceSimulationSeconds(dtSeconds) {
      if (this.screen !== "playing" || !this.playing) return;
      const stepInterval = SECONDS_PER_YEAR_1X / this.speed;
      this.yearAccumulator += dtSeconds;
      while (this.yearAccumulator >= stepInterval && this.sim.year < END_YEAR) {
        this.yearAccumulator -= stepInterval;
        this.stepOneYear();
        if (this.sim.year >= END_YEAR) {
          this.yearAccumulator = 0;
          break;
        }
      }
    }
    loop = (now) => {
      const dt = Math.min(0.1, (now - this.lastTickTime) / 1e3);
      this.lastTickTime = now;
      this.advanceSimulationSeconds(dt);
      this.rafId = requestAnimationFrame(this.loop);
    };
    syncWindowState() {
      if (!window.game) return;
      const snap = this.sim.getCurrentSnapshot();
      const audit = this.sim.getPolicyAuditSummary();
      window.game.state = {
        screen: this.screen,
        score: audit.score,
        lives: 1,
        year: this.sim.year,
        playing: this.playing,
        overlay: this.overlay,
        policies: { ...this.sim.policies },
        metrics: snap,
        selectedParcelId: this.mapScene.getSelectedParcelId(),
        player: { x: 0, y: 0 }
      };
    }
    registerWindowHandle() {
      const snap = this.sim.getCurrentSnapshot();
      window.game = {
        state: {
          screen: this.screen,
          score: this.sim.getPolicyAuditSummary().score,
          lives: 1,
          year: this.sim.year,
          playing: this.playing,
          overlay: this.overlay,
          policies: { ...this.sim.policies },
          metrics: snap,
          selectedParcelId: this.mapScene.getSelectedParcelId(),
          player: { x: 0, y: 0 }
        },
        sim: (seconds) => {
          if (this.screen === "playing" && !this.playing) {
            this.playing = true;
          }
          this.advanceSimulationSeconds(seconds);
          this.syncWindowState();
        },
        pause: () => {
          this.playing = false;
          this.hud.setPlaybackState(this.playing, this.speed);
          this.syncWindowState();
        },
        resume: () => {
          if (this.screen === "playing" && this.sim.year < END_YEAR) {
            this.playing = true;
            this.hud.setPlaybackState(this.playing, this.speed);
            this.syncWindowState();
          }
        },
        start: () => {
          this.bus.emit("ui:start", { preset: "balanced" });
        },
        stepYear: () => {
          this.stepOneYear();
        },
        reset: (preset) => {
          this.resetSimulation(preset);
        },
        setPolicy: (partial) => {
          this.setPolicy(partial);
        },
        setOverlay: (mode) => {
          this.setOverlay(mode);
        }
      };
    }
  };
  document.fonts.ready.finally(() => {
    new SuburbanBlueprintApp();
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVhCcFdnVi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvc2ltL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3NjZW5lcy9NZXRyb01hcFNjZW5lLnRzIiwgIi4uL3NyYy91aS9IdWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgY3JlYXRlQXVkaW8gfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcbmltcG9ydCB7XG4gIERpc3RyaWN0UGFyY2VsLFxuICBHYW1lU2NyZWVuLFxuICBPdmVybGF5TW9kZSxcbiAgUG9saWN5U3RhdGUsXG4gIFpvbmluZ1Rvb2wsXG59IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgRU5EX1lFQVIsIE1ldHJvU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgTWV0cm9NYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01ldHJvTWFwU2NlbmUnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvSHVkQ29udHJvbGxlcic7XG5cbmNvbnN0IFNFQ09ORFNfUEVSX1lFQVJfMVggPSAxLjM1O1xuXG5jbGFzcyBTdWJ1cmJhbkJsdWVwcmludEFwcCB7XG4gIHByaXZhdGUgc2ltOiBNZXRyb1NpbXVsYXRpb247XG4gIHByaXZhdGUgYnVzID0gbmV3IEV2ZW50RW1pdHRlcigpO1xuICBwcml2YXRlIG1hcFNjZW5lOiBNZXRyb01hcFNjZW5lO1xuICBwcml2YXRlIGh1ZDogSHVkQ29udHJvbGxlcjtcbiAgcHJpdmF0ZSBwaGFzZXJHYW1lOiBQaGFzZXIuR2FtZTtcbiAgcHJpdmF0ZSBhdWRpbyA9IGNyZWF0ZUF1ZGlvKHsgYmdtVm9sdW1lOiAwLjM2LCBzZnhWb2x1bWU6IDAuNjUgfSk7XG5cbiAgcHJpdmF0ZSBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwcml2YXRlIHBsYXlpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzcGVlZDogMSB8IDIgPSAxO1xuICBwcml2YXRlIHllYXJBY2N1bXVsYXRvciA9IDA7XG4gIHByaXZhdGUgb3ZlcmxheTogT3ZlcmxheU1vZGUgPSAnem9uaW5nJztcbiAgcHJpdmF0ZSBhdWRpb0luaXRpYWxpemVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RUaWNrVGltZSA9IDA7XG4gIHByaXZhdGUgcmFmSWQgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuc2ltID0gbmV3IE1ldHJvU2ltdWxhdGlvbih7XG4gICAgICBob3VzaW5nQ3JlZGl0OiAncmVkbGluZWQnLFxuICAgICAgdHVpdGlvbkFjY2VzczogJ3Jlc3RyaWN0ZWQnLFxuICAgICAgaW5mcmFzdHJ1Y3R1cmU6ICdoaWdod2F5JyxcbiAgICB9KTtcblxuICAgIHRoaXMubWFwU2NlbmUgPSBuZXcgTWV0cm9NYXBTY2VuZSgpO1xuICAgIHRoaXMubWFwU2NlbmUuYmluZENvbnRleHQodGhpcy5zaW0sIHRoaXMuYnVzKTtcbiAgICB0aGlzLmh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHRoaXMuc2ltLCB0aGlzLmJ1cyk7XG5cbiAgICB0aGlzLnBoYXNlckdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJyNmNWVmZTInLFxuICAgICAgc2NhbGU6IHtcbiAgICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICAgIH0sXG4gICAgICByZW5kZXI6IHtcbiAgICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICB9LFxuICAgICAgc2NlbmU6IFt0aGlzLm1hcFNjZW5lXSxcbiAgICB9KTtcblxuICAgIHRoaXMud2lyZUV2ZW50cygpO1xuICAgIHRoaXMud2lyZUtleWJvYXJkKCk7XG4gICAgdGhpcy5yZWdpc3RlcldpbmRvd0hhbmRsZSgpO1xuICAgIHRoaXMuaHVkLnNldE92ZXJsYXlTdGF0ZSh0aGlzLm92ZXJsYXkpO1xuICAgIHRoaXMuaHVkLnNldFRvb2xTdGF0ZSgnaW5zcGVjdCcpO1xuICAgIHRoaXMuaHVkLnNob3dUaXRsZSgpO1xuXG4gICAgdGhpcy5sYXN0VGlja1RpbWUgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICB0aGlzLmxvb3AodGhpcy5sYXN0VGlja1RpbWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBlbnN1cmVBdWRpb1JlYWR5KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmF1ZGlvSW5pdGlhbGl6ZWQpIHtcbiAgICAgIHRoaXMuYXVkaW9Jbml0aWFsaXplZCA9IHRydWU7XG4gICAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vbWlkY2VudHVyeV9iZ20ubXAzJyxcbiAgICAgICAgc3RhbXA6ICdhc3NldHMvYXVkaW8vc3RhbXAud2F2JyxcbiAgICAgICAgdG9nZ2xlOiAnYXNzZXRzL2F1ZGlvL3RvZ2dsZS53YXYnLFxuICAgICAgICB0aWNrOiAnYXNzZXRzL2F1ZGlvL3RpY2sud2F2JyxcbiAgICAgICAgem9uZTogJ2Fzc2V0cy9hdWRpby96b25lLndhdicsXG4gICAgICAgIG1pbGVzdG9uZTogJ2Fzc2V0cy9hdWRpby9taWxlc3RvbmUud2F2JyxcbiAgICAgICAgcmVwb3J0OiAnYXNzZXRzL2F1ZGlvL3JlcG9ydC53YXYnLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICghdGhpcy5iZ21TdGFydGVkICYmICF0aGlzLmF1ZGlvLmlzTXV0ZWQoKSkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcGxheVNmeChrZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hdWRpb0luaXRpYWxpemVkKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyB2b2x1bWU6IDAuNjUgfSk7XG4gIH1cblxuICBwcml2YXRlIHdpcmVFdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5idXMub24oJ3NjZW5lOnJlYWR5JywgKCkgPT4ge1xuICAgICAgdGhpcy5zeW5jQWxsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ1cy5vbigndWk6c3RhcnQnLCAoeyBwcmVzZXQgfTogeyBwcmVzZXQ/OiAnZXF1aXRhYmxlX3RyYW5zaXQnIHwgJ3JlZGxpbmVkX2hpZ2h3YXknIHwgJ2JhbGFuY2VkJyB9KSA9PiB7XG4gICAgICB2b2lkIHRoaXMuZW5zdXJlQXVkaW9SZWFkeSgpLnRoZW4oKCkgPT4gdGhpcy5wbGF5U2Z4KCdzdGFtcCcpKTtcbiAgICAgIHRoaXMuYXBwbHlQcmVzZXQocHJlc2V0ID8/ICdiYWxhbmNlZCcpO1xuICAgICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB0aGlzLnBsYXlpbmcgPSBmYWxzZTtcbiAgICAgIHRoaXMuaHVkLnNob3dHYW1lcGxheSgpO1xuICAgICAgdGhpcy5zeW5jQWxsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ1cy5vbigndWk6dG9nZ2xlUGxheScsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5lbnN1cmVBdWRpb1JlYWR5KCk7XG4gICAgICBpZiAodGhpcy5zaW0ueWVhciA+PSBFTkRfWUVBUikge1xuICAgICAgICB0aGlzLmh1ZC5zaG93U3VtbWFyeSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICB0aGlzLnBsYXlpbmcgPSAhdGhpcy5wbGF5aW5nO1xuICAgICAgdGhpcy5wbGF5U2Z4KCd0b2dnbGUnKTtcbiAgICAgIHRoaXMuaHVkLnNldFBsYXliYWNrU3RhdGUodGhpcy5wbGF5aW5nLCB0aGlzLnNwZWVkKTtcbiAgICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ1cy5vbigndWk6c3RlcFllYXInLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuZW5zdXJlQXVkaW9SZWFkeSgpO1xuICAgICAgdGhpcy5wbGF5aW5nID0gZmFsc2U7XG4gICAgICB0aGlzLnN0ZXBPbmVZZWFyKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ1cy5vbigndWk6dG9nZ2xlU3BlZWQnLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuZW5zdXJlQXVkaW9SZWFkeSgpO1xuICAgICAgdGhpcy5zcGVlZCA9IHRoaXMuc3BlZWQgPT09IDEgPyAyIDogMTtcbiAgICAgIHRoaXMucGxheVNmeCgndG9nZ2xlJyk7XG4gICAgICB0aGlzLmh1ZC5zZXRQbGF5YmFja1N0YXRlKHRoaXMucGxheWluZywgdGhpcy5zcGVlZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ1cy5vbigndWk6dG9nZ2xlTXV0ZScsICgpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5lbnN1cmVBdWRpb1JlYWR5KCk7XG4gICAgICBjb25zdCBub3dNdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5odWQuc2V0TXV0ZWQobm93TXV0ZWQpO1xuICAgICAgaWYgKCFub3dNdXRlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogNDAwIH0pO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idXMub24oJ3VpOnJlc2V0JywgKHsgcHJlc2V0IH06IHsgcHJlc2V0PzogJ2VxdWl0YWJsZV90cmFuc2l0JyB8ICdyZWRsaW5lZF9oaWdod2F5JyB8ICdiYWxhbmNlZCcgfSkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmVuc3VyZUF1ZGlvUmVhZHkoKTtcbiAgICAgIHRoaXMucmVzZXRTaW11bGF0aW9uKHByZXNldCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ1cy5vbigndWk6c2V0T3ZlcmxheScsIChtb2RlOiBPdmVybGF5TW9kZSkgPT4ge1xuICAgICAgdm9pZCB0aGlzLmVuc3VyZUF1ZGlvUmVhZHkoKTtcbiAgICAgIHRoaXMuc2V0T3ZlcmxheShtb2RlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnVzLm9uKCd1aTpzZXRUb29sJywgKHRvb2w6IFpvbmluZ1Rvb2wpID0+IHtcbiAgICAgIHZvaWQgdGhpcy5lbnN1cmVBdWRpb1JlYWR5KCk7XG4gICAgICB0aGlzLm1hcFNjZW5lLnNldFRvb2wodG9vbCk7XG4gICAgICB0aGlzLmh1ZC5zZXRUb29sU3RhdGUodG9vbCk7XG4gICAgICB0aGlzLnBsYXlTZngoJ3RvZ2dsZScpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idXMub24oJ3VpOnNldFBvbGljeScsIChwYXJ0aWFsOiBQYXJ0aWFsPFBvbGljeVN0YXRlPikgPT4ge1xuICAgICAgdm9pZCB0aGlzLmVuc3VyZUF1ZGlvUmVhZHkoKTtcbiAgICAgIHRoaXMuc2V0UG9saWN5KHBhcnRpYWwpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idXMub24oJ3BhcmNlbDpjbGlja2VkJywgKHsgcGFyY2VsLCB0b29sIH06IHsgcGFyY2VsOiBEaXN0cmljdFBhcmNlbDsgdG9vbDogWm9uaW5nVG9vbCB9KSA9PiB7XG4gICAgICB2b2lkIHRoaXMuZW5zdXJlQXVkaW9SZWFkeSgpO1xuICAgICAgaWYgKHRvb2wgIT09ICdpbnNwZWN0Jykge1xuICAgICAgICBjb25zdCBjaGFuZ2VkID0gdGhpcy5zaW0ucmV6b25lUGFyY2VsKHBhcmNlbC5pZCwgdG9vbCk7XG4gICAgICAgIGlmIChjaGFuZ2VkKSB7XG4gICAgICAgICAgdGhpcy5wbGF5U2Z4KCd6b25lJyk7XG4gICAgICAgICAgdGhpcy5tYXBTY2VuZS5yZWZyZXNoTWFwKHRydWUpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMucGxheVNmeCgndG9nZ2xlJyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMucGxheVNmeCgndG9nZ2xlJyk7XG4gICAgICB9XG4gICAgICB0aGlzLmh1ZC51cGRhdGVJbnNwZWN0b3IocGFyY2VsKTtcbiAgICAgIHRoaXMuaHVkLnN5bmNBbGwocGFyY2VsKTtcbiAgICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHdpcmVLZXlib2FyZCgpOiB2b2lkIHtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgICAgaWYgKGUuY29kZSA9PT0gJ0VudGVyJyB8fCBlLmNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5idXMuZW1pdCgndWk6c3RhcnQnLCB7IHByZXNldDogJ2JhbGFuY2VkJyB9KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5idXMuZW1pdCgndWk6dG9nZ2xlUGxheScpO1xuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdLZXlOJykge1xuICAgICAgICB0aGlzLmJ1cy5lbWl0KCd1aTpzdGVwWWVhcicpO1xuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdEaWdpdDEnKSB7XG4gICAgICAgIHRoaXMuc2V0T3ZlcmxheSgnem9uaW5nJyk7XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0RpZ2l0MicpIHtcbiAgICAgICAgdGhpcy5zZXRPdmVybGF5KCdyZWRsaW5pbmcnKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnRGlnaXQzJykge1xuICAgICAgICB0aGlzLnNldE92ZXJsYXkoJ2luZnJhc3RydWN0dXJlJyk7XG4gICAgICB9IGVsc2UgaWYgKGUuY29kZSA9PT0gJ0RpZ2l0NCcpIHtcbiAgICAgICAgdGhpcy5zZXRPdmVybGF5KCd3ZWFsdGgnKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnS2V5TScpIHtcbiAgICAgICAgdGhpcy5idXMuZW1pdCgndWk6dG9nZ2xlTXV0ZScpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseVByZXNldChwcmVzZXQ/OiAnZXF1aXRhYmxlX3RyYW5zaXQnIHwgJ3JlZGxpbmVkX2hpZ2h3YXknIHwgJ2JhbGFuY2VkJyk6IHZvaWQge1xuICAgIGlmIChwcmVzZXQgPT09ICdlcXVpdGFibGVfdHJhbnNpdCcpIHtcbiAgICAgIHRoaXMuc2ltLnJlc2V0KHtcbiAgICAgICAgaG91c2luZ0NyZWRpdDogJ2VxdWl0YWJsZScsXG4gICAgICAgIHR1aXRpb25BY2Nlc3M6ICdicm9hZCcsXG4gICAgICAgIGluZnJhc3RydWN0dXJlOiAndHJhbnNpdCcsXG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKHByZXNldCA9PT0gJ3JlZGxpbmVkX2hpZ2h3YXknKSB7XG4gICAgICB0aGlzLnNpbS5yZXNldCh7XG4gICAgICAgIGhvdXNpbmdDcmVkaXQ6ICdyZWRsaW5lZCcsXG4gICAgICAgIHR1aXRpb25BY2Nlc3M6ICdyZXN0cmljdGVkJyxcbiAgICAgICAgaW5mcmFzdHJ1Y3R1cmU6ICdoaWdod2F5JyxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBEZWZhdWx0IGJhbGFuY2VkIHN0YXJ0aW5nIHBvaW50IChoaXN0b3JpY2FsIDE5NDUgYmFzZWxpbmUgcmVhZHkgZm9yIHBvbGljeSBleHBlcmltZW50YXRpb24pXG4gICAgICB0aGlzLnNpbS5yZXNldCh7XG4gICAgICAgIGhvdXNpbmdDcmVkaXQ6ICdyZWRsaW5lZCcsXG4gICAgICAgIHR1aXRpb25BY2Nlc3M6ICdicm9hZCcsXG4gICAgICAgIGluZnJhc3RydWN0dXJlOiAndHJhbnNpdCcsXG4gICAgICB9KTtcbiAgICB9XG4gICAgdGhpcy55ZWFyQWNjdW11bGF0b3IgPSAwO1xuICB9XG5cbiAgcHVibGljIHJlc2V0U2ltdWxhdGlvbihwcmVzZXQ/OiAnZXF1aXRhYmxlX3RyYW5zaXQnIHwgJ3JlZGxpbmVkX2hpZ2h3YXknIHwgJ2JhbGFuY2VkJyk6IHZvaWQge1xuICAgIHRoaXMucGxheWluZyA9IGZhbHNlO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMueWVhckFjY3VtdWxhdG9yID0gMDtcbiAgICBpZiAocHJlc2V0KSB7XG4gICAgICB0aGlzLmFwcGx5UHJlc2V0KHByZXNldCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2ltLnJlc2V0KCk7XG4gICAgfVxuICAgIHRoaXMucGxheVNmeCgnc3RhbXAnKTtcbiAgICB0aGlzLmh1ZC5zaG93R2FtZXBsYXkoKTtcbiAgICB0aGlzLm1hcFNjZW5lLnJlZnJlc2hNYXAodHJ1ZSk7XG4gICAgdGhpcy5zeW5jQWxsKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0UG9saWN5KHBhcnRpYWw6IFBhcnRpYWw8UG9saWN5U3RhdGU+KTogdm9pZCB7XG4gICAgdGhpcy5zaW0uc2V0UG9saWN5KHBhcnRpYWwpO1xuICAgIHRoaXMucGxheVNmeCgnc3RhbXAnKTtcbiAgICB0aGlzLm1hcFNjZW5lLnJlZnJlc2hNYXAodHJ1ZSk7XG4gICAgdGhpcy5zeW5jQWxsKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0T3ZlcmxheShtb2RlOiBPdmVybGF5TW9kZSk6IHZvaWQge1xuICAgIHRoaXMub3ZlcmxheSA9IG1vZGU7XG4gICAgdGhpcy5tYXBTY2VuZS5zZXRPdmVybGF5KG1vZGUpO1xuICAgIHRoaXMuaHVkLnNldE92ZXJsYXlTdGF0ZShtb2RlKTtcbiAgICB0aGlzLnBsYXlTZngoJ3RvZ2dsZScpO1xuICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc3RlcE9uZVllYXIoKTogdm9pZCB7XG4gICAgY29uc3QgcHJldk1pbGVzdG9uZVllYXIgPSB0aGlzLnNpbS5yZWNlbnRNaWxlc3RvbmU/LnllYXIgPz8gMDtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uYWR2YW5jZVllYXIoKTtcbiAgICBpZiAoIXNuYXApIHJldHVybjtcblxuICAgIHRoaXMubWFwU2NlbmUucmVmcmVzaE1hcCh0cnVlKTtcblxuICAgIGlmICh0aGlzLnNpbS55ZWFyID49IEVORF9ZRUFSKSB7XG4gICAgICB0aGlzLnBsYXlpbmcgPSBmYWxzZTtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMucGxheVNmeCgncmVwb3J0Jyk7XG4gICAgICB0aGlzLnN5bmNBbGwoKTtcbiAgICAgIHRoaXMuaHVkLnNob3dTdW1tYXJ5KCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnNpbS5yZWNlbnRNaWxlc3RvbmUgJiYgdGhpcy5zaW0ucmVjZW50TWlsZXN0b25lLnllYXIgIT09IHByZXZNaWxlc3RvbmVZZWFyKSB7XG4gICAgICB0aGlzLnBsYXlTZngoJ21pbGVzdG9uZScpO1xuICAgICAgdGhpcy5zeW5jQWxsKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGxheVNmeCgndGljaycpO1xuICAgICAgdGhpcy5zeW5jQWxsKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBnZXRTZWxlY3RlZFBhcmNlbCgpOiBEaXN0cmljdFBhcmNlbCB8IG51bGwge1xuICAgIGNvbnN0IGlkID0gdGhpcy5tYXBTY2VuZS5nZXRTZWxlY3RlZFBhcmNlbElkKCk7XG4gICAgcmV0dXJuIHRoaXMuc2ltLnBhcmNlbHMuZmluZCgocCkgPT4gcC5pZCA9PT0gaWQpID8/IHRoaXMuc2ltLnBhcmNlbHNbMTRdID8/IG51bGw7XG4gIH1cblxuICBwcml2YXRlIHN5bmNBbGwoKTogdm9pZCB7XG4gICAgdGhpcy5odWQuc2V0UGxheWJhY2tTdGF0ZSh0aGlzLnBsYXlpbmcsIHRoaXMuc3BlZWQpO1xuICAgIHRoaXMuaHVkLnN5bmNBbGwodGhpcy5nZXRTZWxlY3RlZFBhcmNlbCgpKTtcbiAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlU2ltdWxhdGlvblNlY29uZHMoZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCAhdGhpcy5wbGF5aW5nKSByZXR1cm47XG4gICAgY29uc3Qgc3RlcEludGVydmFsID0gU0VDT05EU19QRVJfWUVBUl8xWCAvIHRoaXMuc3BlZWQ7XG4gICAgdGhpcy55ZWFyQWNjdW11bGF0b3IgKz0gZHRTZWNvbmRzO1xuICAgIHdoaWxlICh0aGlzLnllYXJBY2N1bXVsYXRvciA+PSBzdGVwSW50ZXJ2YWwgJiYgdGhpcy5zaW0ueWVhciA8IEVORF9ZRUFSKSB7XG4gICAgICB0aGlzLnllYXJBY2N1bXVsYXRvciAtPSBzdGVwSW50ZXJ2YWw7XG4gICAgICB0aGlzLnN0ZXBPbmVZZWFyKCk7XG4gICAgICBpZiAodGhpcy5zaW0ueWVhciA+PSBFTkRfWUVBUikge1xuICAgICAgICB0aGlzLnllYXJBY2N1bXVsYXRvciA9IDA7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbG9vcCA9IChub3c6IG51bWJlcik6IHZvaWQgPT4ge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4xLCAobm93IC0gdGhpcy5sYXN0VGlja1RpbWUpIC8gMTAwMCk7XG4gICAgdGhpcy5sYXN0VGlja1RpbWUgPSBub3c7XG4gICAgdGhpcy5hZHZhbmNlU2ltdWxhdGlvblNlY29uZHMoZHQpO1xuICAgIHRoaXMucmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGhpcy5sb29wKTtcbiAgfTtcblxuICBwcml2YXRlIHN5bmNXaW5kb3dTdGF0ZSgpOiB2b2lkIHtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldEN1cnJlbnRTbmFwc2hvdCgpO1xuICAgIGNvbnN0IGF1ZGl0ID0gdGhpcy5zaW0uZ2V0UG9saWN5QXVkaXRTdW1tYXJ5KCk7XG4gICAgd2luZG93LmdhbWUuc3RhdGUgPSB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IGF1ZGl0LnNjb3JlLFxuICAgICAgbGl2ZXM6IDEsXG4gICAgICB5ZWFyOiB0aGlzLnNpbS55ZWFyLFxuICAgICAgcGxheWluZzogdGhpcy5wbGF5aW5nLFxuICAgICAgb3ZlcmxheTogdGhpcy5vdmVybGF5LFxuICAgICAgcG9saWNpZXM6IHsgLi4udGhpcy5zaW0ucG9saWNpZXMgfSxcbiAgICAgIG1ldHJpY3M6IHNuYXAsXG4gICAgICBzZWxlY3RlZFBhcmNlbElkOiB0aGlzLm1hcFNjZW5lLmdldFNlbGVjdGVkUGFyY2VsSWQoKSxcbiAgICAgIHBsYXllcjogeyB4OiAwLCB5OiAwIH0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgcmVnaXN0ZXJXaW5kb3dIYW5kbGUoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldEN1cnJlbnRTbmFwc2hvdCgpO1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgc3RhdGU6IHtcbiAgICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHRoaXMuc2ltLmdldFBvbGljeUF1ZGl0U3VtbWFyeSgpLnNjb3JlLFxuICAgICAgICBsaXZlczogMSxcbiAgICAgICAgeWVhcjogdGhpcy5zaW0ueWVhcixcbiAgICAgICAgcGxheWluZzogdGhpcy5wbGF5aW5nLFxuICAgICAgICBvdmVybGF5OiB0aGlzLm92ZXJsYXksXG4gICAgICAgIHBvbGljaWVzOiB7IC4uLnRoaXMuc2ltLnBvbGljaWVzIH0sXG4gICAgICAgIG1ldHJpY3M6IHNuYXAsXG4gICAgICAgIHNlbGVjdGVkUGFyY2VsSWQ6IHRoaXMubWFwU2NlbmUuZ2V0U2VsZWN0ZWRQYXJjZWxJZCgpLFxuICAgICAgICBwbGF5ZXI6IHsgeDogMCwgeTogMCB9LFxuICAgICAgfSxcbiAgICAgIHNpbTogKHNlY29uZHM6IG51bWJlcikgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5wbGF5aW5nKSB7XG4gICAgICAgICAgdGhpcy5wbGF5aW5nID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmFkdmFuY2VTaW11bGF0aW9uU2Vjb25kcyhzZWNvbmRzKTtcbiAgICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICAgIH0sXG4gICAgICBwYXVzZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBsYXlpbmcgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5odWQuc2V0UGxheWJhY2tTdGF0ZSh0aGlzLnBsYXlpbmcsIHRoaXMuc3BlZWQpO1xuICAgICAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZTogKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLnNpbS55ZWFyIDwgRU5EX1lFQVIpIHtcbiAgICAgICAgICB0aGlzLnBsYXlpbmcgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuaHVkLnNldFBsYXliYWNrU3RhdGUodGhpcy5wbGF5aW5nLCB0aGlzLnNwZWVkKTtcbiAgICAgICAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgc3RhcnQ6ICgpID0+IHtcbiAgICAgICAgdGhpcy5idXMuZW1pdCgndWk6c3RhcnQnLCB7IHByZXNldDogJ2JhbGFuY2VkJyB9KTtcbiAgICAgIH0sXG4gICAgICBzdGVwWWVhcjogKCkgPT4ge1xuICAgICAgICB0aGlzLnN0ZXBPbmVZZWFyKCk7XG4gICAgICB9LFxuICAgICAgcmVzZXQ6IChwcmVzZXQpID0+IHtcbiAgICAgICAgdGhpcy5yZXNldFNpbXVsYXRpb24ocHJlc2V0KTtcbiAgICAgIH0sXG4gICAgICBzZXRQb2xpY3k6IChwYXJ0aWFsKSA9PiB7XG4gICAgICAgIHRoaXMuc2V0UG9saWN5KHBhcnRpYWwpO1xuICAgICAgfSxcbiAgICAgIHNldE92ZXJsYXk6IChtb2RlKSA9PiB7XG4gICAgICAgIHRoaXMuc2V0T3ZlcmxheShtb2RlKTtcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxufVxuXG5kb2N1bWVudC5mb250cy5yZWFkeS5maW5hbGx5KCgpID0+IHtcbiAgbmV3IFN1YnVyYmFuQmx1ZXByaW50QXBwKCk7XG59KTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHtcbiAgRGlzdHJpY3RQYXJjZWwsXG4gIEhpc3RvcmljYWxNaWxlc3RvbmUsXG4gIEhvbGNHcmFkZSxcbiAgUG9saWN5QXVkaXRTdW1tYXJ5LFxuICBQb2xpY3lTdGF0ZSxcbiAgWWVhclNuYXBzaG90LFxuICBab25lVHlwZSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU1RBUlRfWUVBUiA9IDE5NDU7XG5leHBvcnQgY29uc3QgRU5EX1lFQVIgPSAxOTc1O1xuZXhwb3J0IGNvbnN0IEdSSURfQ09MUyA9IDY7XG5leHBvcnQgY29uc3QgR1JJRF9ST1dTID0gNTtcblxuZXhwb3J0IGNvbnN0IEhJU1RPUklDQUxfTUlMRVNUT05FUzogSGlzdG9yaWNhbE1pbGVzdG9uZVtdID0gW1xuICB7XG4gICAgeWVhcjogMTk0NSxcbiAgICB0aXRsZTogJzE5NDUgXHUyMDE0IEdJIEJpbGwgRW5hY3RlZCcsXG4gICAgc3VtbWFyeTpcbiAgICAgICdSZXR1cm5pbmcgV1dJSSB2ZXRlcmFucyBzZWVrIGZlZGVyYWxseSBiYWNrZWQgbW9ydGdhZ2VzIGFuZCBjb2xsZWdlIHR1aXRpb24uIFlvdXIgaG91c2luZy1jcmVkaXQgYW5kIHR1aXRpb24gcnVsZXMgc2V0IHdobyBidWlsZHMgZ2VuZXJhdGlvbmFsIHdlYWx0aC4nLFxuICB9LFxuICB7XG4gICAgeWVhcjogMTk0OSxcbiAgICB0aXRsZTogJzE5NDkgXHUyMDE0IFBvc3R3YXIgSG91c2luZyBCb29tJyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ1RyYWN0IGhvbWUgY29uc3RydWN0aW9uIGFjY2VsZXJhdGVzIGFsb25nIHRoZSBtZXRyb3BvbGl0YW4gcmltLiBXYXRjaCBob3cgY3JlZGl0IGFjY2VzcyBzaGFwZXMgc3VidXJiYW4gdnMuIGlubmVyLXJpbmcgaG9tZSBlcXVpdHkuJyxcbiAgfSxcbiAge1xuICAgIHllYXI6IDE5NTYsXG4gICAgdGl0bGU6ICcxOTU2IFx1MjAxNCBJbnRlcnN0YXRlIEhpZ2h3YXkgQWN0JyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ0ZlZGVyYWwgdHJhbnNwb3J0IGZ1bmRzIGFycml2ZS4gSGlnaHdheSBQcmlvcml0eSBjYXJ2ZXMgZXhwcmVzc3dheXMgdGhyb3VnaCBpbm5lci1yaW5nIG5laWdoYm9yaG9vZHM7IFRyYW5zaXQgUHJpb3JpdHkgc3RyZW5ndGhlbnMgcmFpbCBjb3JyaWRvcnMuJyxcbiAgfSxcbiAge1xuICAgIHllYXI6IDE5NjIsXG4gICAgdGl0bGU6ICcxOTYyIFx1MjAxNCBVcmJhbiBDcm9zc3JvYWRzJyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ1RheCBiYXNlcyBhbmQgbmVpZ2hib3Job29kIHdlYWx0aCBkaXZlcmdlIHNoYXJwbHkuIFVzZSBDb21tZXJjaWFsIEVudGVycHJpc2UgYW5kIERvd250b3duIFJlbmV3YWwgem9uaW5nIHRvIGJvbHN0ZXIgdGhlIHVyYmFuIGNvcmUuJyxcbiAgfSxcbiAge1xuICAgIHllYXI6IDE5NjgsXG4gICAgdGl0bGU6ICcxOTY4IFx1MjAxNCBGYWlyIEhvdXNpbmcgRXJhJyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ1R3byBkZWNhZGVzIG9mIGNvbXBvdW5kaW5nIGhvbWUgZXF1aXR5IHJldmVhbCB0aGUgbG9uZy10ZXJtIGxlZ2FjeSBvZiBwb3N0d2FyIGxlbmRpbmcgbWFwcyBhbmQgaW5mcmFzdHJ1Y3R1cmUgcm91dGluZy4nLFxuICB9LFxuXTtcblxuaW50ZXJmYWNlIFBhcmNlbFRlbXBsYXRlIHtcbiAgY29sOiBudW1iZXI7XG4gIHJvdzogbnVtYmVyO1xuICBuYW1lOiBzdHJpbmc7XG4gIHpvbmU6IFpvbmVUeXBlO1xuICBpc01pbm9yaXR5OiBib29sZWFuO1xuICBpc0NvcnJpZG9yOiBib29sZWFuO1xuICBpc1RyYW5zaXROb2RlPzogYm9vbGVhbjtcbiAgaXNIaWdod2F5Tm9kZT86IGJvb2xlYW47XG59XG5cbmNvbnN0IFBBUkNFTF9URU1QTEFURVM6IFBhcmNlbFRlbXBsYXRlW10gPSBbXG4gIC8vIFJvdyAwIFx1MjAxNCBOb3J0aGVybiBTdWJ1cmJhbiBSaW1cbiAgeyBjb2w6IDAsIHJvdzogMCwgbmFtZTogJ09ha3JpZGdlIEFjcmVzJywgem9uZTogJ3VuZGV2ZWxvcGVkJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IGZhbHNlIH0sXG4gIHsgY29sOiAxLCByb3c6IDAsIG5hbWU6ICdDZWRhciBIZWlnaHRzJywgem9uZTogJ3N1YnVyYmFuJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IGZhbHNlIH0sXG4gIHsgY29sOiAyLCByb3c6IDAsIG5hbWU6ICdNZWFkb3dicm9vayBQYXJrJywgem9uZTogJ3N1YnVyYmFuJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IGZhbHNlIH0sXG4gIHsgY29sOiAzLCByb3c6IDAsIG5hbWU6ICdGYWlydmlldyBUZXJyYWNlJywgem9uZTogJ3VuZGV2ZWxvcGVkJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IGZhbHNlIH0sXG4gIHsgY29sOiA0LCByb3c6IDAsIG5hbWU6ICdQaW5lY3Jlc3QgSGlsbHMnLCB6b25lOiAndW5kZXZlbG9wZWQnLCBpc01pbm9yaXR5OiBmYWxzZSwgaXNDb3JyaWRvcjogZmFsc2UgfSxcbiAgeyBjb2w6IDUsIHJvdzogMCwgbmFtZTogJ05vcnRoZ2F0ZSBFc3RhdGVzJywgem9uZTogJ3VuZGV2ZWxvcGVkJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IGZhbHNlIH0sXG5cbiAgLy8gUm93IDEgXHUyMDE0IFVwcGVyIElubmVyIFJpbmcgJiBTdWJ1cmJhbiBFZGdlXG4gIHsgY29sOiAwLCByb3c6IDEsIG5hbWU6ICdXZXN0ZmllbGQgTWFub3InLCB6b25lOiAnc3VidXJiYW4nLCBpc01pbm9yaXR5OiBmYWxzZSwgaXNDb3JyaWRvcjogZmFsc2UgfSxcbiAgeyBjb2w6IDEsIHJvdzogMSwgbmFtZTogJ0Jyb256ZXZpbGxlIE5vcnRoJywgem9uZTogJ2lubmVyX3JpbmcnLCBpc01pbm9yaXR5OiB0cnVlLCBpc0NvcnJpZG9yOiBmYWxzZSB9LFxuICB7IGNvbDogMiwgcm93OiAxLCBuYW1lOiAnQ2l2aWMgQ2VudGVyIE5vcnRoJywgem9uZTogJ2Rvd250b3duJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IGZhbHNlLCBpc1RyYW5zaXROb2RlOiB0cnVlIH0sXG4gIHsgY29sOiAzLCByb3c6IDEsIG5hbWU6ICdNaWR0b3duIEV4Y2hhbmdlJywgem9uZTogJ2NvbW1lcmNpYWwnLCBpc01pbm9yaXR5OiBmYWxzZSwgaXNDb3JyaWRvcjogZmFsc2UgfSxcbiAgeyBjb2w6IDQsIHJvdzogMSwgbmFtZTogJ0VsbXdvb2QgR2FyZGVucycsIHpvbmU6ICdzdWJ1cmJhbicsIGlzTWlub3JpdHk6IGZhbHNlLCBpc0NvcnJpZG9yOiBmYWxzZSB9LFxuICB7IGNvbDogNSwgcm93OiAxLCBuYW1lOiAnRWFzdGJyb29rIEZhcm1zJywgem9uZTogJ3VuZGV2ZWxvcGVkJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IGZhbHNlIH0sXG5cbiAgLy8gUm93IDIgXHUyMDE0IFByaW1hcnkgRWFzdC1XZXN0IEluZnJhc3RydWN0dXJlIENvcnJpZG9yICYgQ29yZVxuICB7IGNvbDogMCwgcm93OiAyLCBuYW1lOiAnU3VuY3Jlc3QgU3VidXJicycsIHpvbmU6ICdzdWJ1cmJhbicsIGlzTWlub3JpdHk6IGZhbHNlLCBpc0NvcnJpZG9yOiB0cnVlLCBpc1RyYW5zaXROb2RlOiB0cnVlIH0sXG4gIHsgY29sOiAxLCByb3c6IDIsIG5hbWU6ICdTdC4gQ2xhaXIgUXVhcnRlcicsIHpvbmU6ICdpbm5lcl9yaW5nJywgaXNNaW5vcml0eTogdHJ1ZSwgaXNDb3JyaWRvcjogdHJ1ZSwgaXNIaWdod2F5Tm9kZTogdHJ1ZSB9LFxuICB7IGNvbDogMiwgcm93OiAyLCBuYW1lOiAnRG93bnRvd24gUmVuZXdhbCBDb3JlJywgem9uZTogJ2Rvd250b3duJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IHRydWUsIGlzVHJhbnNpdE5vZGU6IHRydWUgfSxcbiAgeyBjb2w6IDMsIHJvdzogMiwgbmFtZTogJ1VuaW9uIFNxdWFyZSBDb3JlJywgem9uZTogJ2Rvd250b3duJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IHRydWUgfSxcbiAgeyBjb2w6IDQsIHJvdzogMiwgbmFtZTogJ0hhcmJvcnZpZXcgUm93Jywgem9uZTogJ2lubmVyX3JpbmcnLCBpc01pbm9yaXR5OiB0cnVlLCBpc0NvcnJpZG9yOiB0cnVlLCBpc0hpZ2h3YXlOb2RlOiB0cnVlIH0sXG4gIHsgY29sOiA1LCByb3c6IDIsIG5hbWU6ICdSb2xsaW5nIE1lYWRvd3MnLCB6b25lOiAnc3VidXJiYW4nLCBpc01pbm9yaXR5OiBmYWxzZSwgaXNDb3JyaWRvcjogdHJ1ZSwgaXNUcmFuc2l0Tm9kZTogdHJ1ZSB9LFxuXG4gIC8vIFJvdyAzIFx1MjAxNCBMb3dlciBJbm5lciBSaW5nICYgQ29tbWVyY2lhbCBCZWx0XG4gIHsgY29sOiAwLCByb3c6IDMsIG5hbWU6ICdSaXZlcmJlbmQgVHJhY3RzJywgem9uZTogJ3VuZGV2ZWxvcGVkJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IGZhbHNlIH0sXG4gIHsgY29sOiAxLCByb3c6IDMsIG5hbWU6ICdNaWxsIENyZWVrIFdhcmQnLCB6b25lOiAnaW5uZXJfcmluZycsIGlzTWlub3JpdHk6IHRydWUsIGlzQ29ycmlkb3I6IGZhbHNlIH0sXG4gIHsgY29sOiAyLCByb3c6IDMsIG5hbWU6ICdTb3V0aHNpZGUgQ29tbW9ucycsIHpvbmU6ICdpbm5lcl9yaW5nJywgaXNNaW5vcml0eTogdHJ1ZSwgaXNDb3JyaWRvcjogZmFsc2UsIGlzVHJhbnNpdE5vZGU6IHRydWUgfSxcbiAgeyBjb2w6IDMsIHJvdzogMywgbmFtZTogJ09sZCBNYXJrZXQgRGlzdHJpY3QnLCB6b25lOiAnaW5uZXJfcmluZycsIGlzTWlub3JpdHk6IHRydWUsIGlzQ29ycmlkb3I6IGZhbHNlIH0sXG4gIHsgY29sOiA0LCByb3c6IDMsIG5hbWU6ICdFbnRlcnByaXNlIFBsYXphJywgem9uZTogJ2NvbW1lcmNpYWwnLCBpc01pbm9yaXR5OiBmYWxzZSwgaXNDb3JyaWRvcjogZmFsc2UgfSxcbiAgeyBjb2w6IDUsIHJvdzogMywgbmFtZTogJ1N5Y2Ftb3JlIFZhbGxleScsIHpvbmU6ICd1bmRldmVsb3BlZCcsIGlzTWlub3JpdHk6IGZhbHNlLCBpc0NvcnJpZG9yOiBmYWxzZSB9LFxuXG4gIC8vIFJvdyA0IFx1MjAxNCBTb3V0aGVybiBSaXZlcmZyb250ICYgT3V0ZXIgU3VidXJic1xuICB7IGNvbDogMCwgcm93OiA0LCBuYW1lOiAnQ2xlYXJ3YXRlciBEb3ducycsIHpvbmU6ICd1bmRldmVsb3BlZCcsIGlzTWlub3JpdHk6IGZhbHNlLCBpc0NvcnJpZG9yOiBmYWxzZSB9LFxuICB7IGNvbDogMSwgcm93OiA0LCBuYW1lOiAnU291dGhwb3J0IFZpbGxhZ2UnLCB6b25lOiAnc3VidXJiYW4nLCBpc01pbm9yaXR5OiBmYWxzZSwgaXNDb3JyaWRvcjogZmFsc2UgfSxcbiAgeyBjb2w6IDIsIHJvdzogNCwgbmFtZTogJ1JpdmVyZnJvbnQgQ29tbWVyY2UnLCB6b25lOiAnY29tbWVyY2lhbCcsIGlzTWlub3JpdHk6IGZhbHNlLCBpc0NvcnJpZG9yOiBmYWxzZSB9LFxuICB7IGNvbDogMywgcm93OiA0LCBuYW1lOiAnV2lsbG93IENyZWVrJywgem9uZTogJ3N1YnVyYmFuJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IGZhbHNlIH0sXG4gIHsgY29sOiA0LCByb3c6IDQsIG5hbWU6ICdHcmVlbmJyaWFyIFdvb2RzJywgem9uZTogJ3VuZGV2ZWxvcGVkJywgaXNNaW5vcml0eTogZmFsc2UsIGlzQ29ycmlkb3I6IGZhbHNlIH0sXG4gIHsgY29sOiA1LCByb3c6IDQsIG5hbWU6ICdQYXJrd2F5IEVzdGF0ZXMnLCB6b25lOiAndW5kZXZlbG9wZWQnLCBpc01pbm9yaXR5OiBmYWxzZSwgaXNDb3JyaWRvcjogZmFsc2UgfSxcbl07XG5cbmV4cG9ydCBjbGFzcyBNZXRyb1NpbXVsYXRpb24ge1xuICBwdWJsaWMgeWVhciA9IFNUQVJUX1lFQVI7XG4gIHB1YmxpYyBwb2xpY2llczogUG9saWN5U3RhdGU7XG4gIHB1YmxpYyBwYXJjZWxzOiBEaXN0cmljdFBhcmNlbFtdID0gW107XG4gIHB1YmxpYyBoaXN0b3J5OiBZZWFyU25hcHNob3RbXSA9IFtdO1xuICBwdWJsaWMgcmVjZW50TWlsZXN0b25lOiBIaXN0b3JpY2FsTWlsZXN0b25lIHwgbnVsbCA9IEhJU1RPUklDQUxfTUlMRVNUT05FU1swXTtcblxuICBjb25zdHJ1Y3Rvcihpbml0aWFsUG9saWNpZXM/OiBQYXJ0aWFsPFBvbGljeVN0YXRlPikge1xuICAgIHRoaXMucG9saWNpZXMgPSB7XG4gICAgICBob3VzaW5nQ3JlZGl0OiBpbml0aWFsUG9saWNpZXM/LmhvdXNpbmdDcmVkaXQgPz8gJ3JlZGxpbmVkJyxcbiAgICAgIHR1aXRpb25BY2Nlc3M6IGluaXRpYWxQb2xpY2llcz8udHVpdGlvbkFjY2VzcyA/PyAncmVzdHJpY3RlZCcsXG4gICAgICBpbmZyYXN0cnVjdHVyZTogaW5pdGlhbFBvbGljaWVzPy5pbmZyYXN0cnVjdHVyZSA/PyAnaGlnaHdheScsXG4gICAgfTtcbiAgICB0aGlzLnJlc2V0KHRoaXMucG9saWNpZXMpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0KHBvbGljaWVzPzogUGFydGlhbDxQb2xpY3lTdGF0ZT4pOiB2b2lkIHtcbiAgICBpZiAocG9saWNpZXMpIHtcbiAgICAgIHRoaXMucG9saWNpZXMgPSB7XG4gICAgICAgIGhvdXNpbmdDcmVkaXQ6IHBvbGljaWVzLmhvdXNpbmdDcmVkaXQgPz8gdGhpcy5wb2xpY2llcy5ob3VzaW5nQ3JlZGl0LFxuICAgICAgICB0dWl0aW9uQWNjZXNzOiBwb2xpY2llcy50dWl0aW9uQWNjZXNzID8/IHRoaXMucG9saWNpZXMudHVpdGlvbkFjY2VzcyxcbiAgICAgICAgaW5mcmFzdHJ1Y3R1cmU6IHBvbGljaWVzLmluZnJhc3RydWN0dXJlID8/IHRoaXMucG9saWNpZXMuaW5mcmFzdHJ1Y3R1cmUsXG4gICAgICB9O1xuICAgIH1cbiAgICB0aGlzLnllYXIgPSBTVEFSVF9ZRUFSO1xuICAgIHRoaXMucGFyY2VscyA9IFBBUkNFTF9URU1QTEFURVMubWFwKCh0cGwpID0+IHtcbiAgICAgIGNvbnN0IGJhc2VFcXVpdHkgPVxuICAgICAgICB0cGwuem9uZSA9PT0gJ2Rvd250b3duJ1xuICAgICAgICAgID8gMTIuMFxuICAgICAgICAgIDogdHBsLnpvbmUgPT09ICdjb21tZXJjaWFsJ1xuICAgICAgICAgICAgPyAxMC41XG4gICAgICAgICAgICA6IHRwbC56b25lID09PSAnc3VidXJiYW4nXG4gICAgICAgICAgICAgID8gOC41XG4gICAgICAgICAgICAgIDogdHBsLnpvbmUgPT09ICdpbm5lcl9yaW5nJ1xuICAgICAgICAgICAgICAgID8gNy4yXG4gICAgICAgICAgICAgICAgOiA0LjU7XG5cbiAgICAgIGNvbnN0IGJhc2VQb3AgPVxuICAgICAgICB0cGwuem9uZSA9PT0gJ2lubmVyX3JpbmcnXG4gICAgICAgICAgPyA0MjAwXG4gICAgICAgICAgOiB0cGwuem9uZSA9PT0gJ2Rvd250b3duJ1xuICAgICAgICAgICAgPyAzMTAwXG4gICAgICAgICAgICA6IHRwbC56b25lID09PSAnc3VidXJiYW4nXG4gICAgICAgICAgICAgID8gMTgwMFxuICAgICAgICAgICAgICA6IHRwbC56b25lID09PSAnY29tbWVyY2lhbCdcbiAgICAgICAgICAgICAgICA/IDE0MDBcbiAgICAgICAgICAgICAgICA6IDM1MDtcblxuICAgICAgY29uc3QgYmFzZVRheCA9XG4gICAgICAgIHRwbC56b25lID09PSAnZG93bnRvd24nXG4gICAgICAgICAgPyA3NFxuICAgICAgICAgIDogdHBsLnpvbmUgPT09ICdjb21tZXJjaWFsJ1xuICAgICAgICAgICAgPyA2NlxuICAgICAgICAgICAgOiB0cGwuem9uZSA9PT0gJ2lubmVyX3JpbmcnXG4gICAgICAgICAgICAgID8gNTJcbiAgICAgICAgICAgICAgOiB0cGwuem9uZSA9PT0gJ3N1YnVyYmFuJ1xuICAgICAgICAgICAgICAgID8gNDRcbiAgICAgICAgICAgICAgICA6IDE1O1xuXG4gICAgICByZXR1cm4ge1xuICAgICAgICBpZDogYHBfJHt0cGwuY29sfV8ke3RwbC5yb3d9YCxcbiAgICAgICAgY29sOiB0cGwuY29sLFxuICAgICAgICByb3c6IHRwbC5yb3csXG4gICAgICAgIG5hbWU6IHRwbC5uYW1lLFxuICAgICAgICB6b25lOiB0cGwuem9uZSxcbiAgICAgICAgYmFzZVpvbmU6IHRwbC56b25lLFxuICAgICAgICBpc01pbm9yaXR5TmVpZ2hib3Job29kOiB0cGwuaXNNaW5vcml0eSxcbiAgICAgICAgaXNDb3JyaWRvcjogdHBsLmlzQ29ycmlkb3IsXG4gICAgICAgIGlzQmlzZWN0ZWRCeUhpZ2h3YXk6IGZhbHNlLFxuICAgICAgICBoYXNUcmFuc2l0U3RhdGlvbjogQm9vbGVhbih0cGwuaXNUcmFuc2l0Tm9kZSksXG4gICAgICAgIGhhc0hpZ2h3YXlJbnRlcmNoYW5nZTogQm9vbGVhbih0cGwuaXNIaWdod2F5Tm9kZSksXG4gICAgICAgIGhvbGNHcmFkZTogJ0InIGFzIEhvbGNHcmFkZSxcbiAgICAgICAgaG9tZUVxdWl0eTogYmFzZUVxdWl0eSxcbiAgICAgICAgcG9wdWxhdGlvbjogYmFzZVBvcCxcbiAgICAgICAgdGF4Q29udHJpYnV0aW9uOiBiYXNlVGF4LFxuICAgICAgICBkZXZlbG9wbWVudExldmVsOiB0cGwuem9uZSA9PT0gJ3VuZGV2ZWxvcGVkJyA/IDAuMTIgOiAwLjcyLFxuICAgICAgfTtcbiAgICB9KTtcblxuICAgIHRoaXMuc3luY1BvbGljeUVmZmVjdHNPblBhcmNlbHMoKTtcbiAgICB0aGlzLnJlY2VudE1pbGVzdG9uZSA9IEhJU1RPUklDQUxfTUlMRVNUT05FU1swXTtcbiAgICB0aGlzLmhpc3RvcnkgPSBbdGhpcy5jb21wdXRlU25hcHNob3QoKV07XG4gIH1cblxuICBwdWJsaWMgc2V0UG9saWN5KHBhcnRpYWw6IFBhcnRpYWw8UG9saWN5U3RhdGU+KTogdm9pZCB7XG4gICAgdGhpcy5wb2xpY2llcyA9IHsgLi4udGhpcy5wb2xpY2llcywgLi4ucGFydGlhbCB9O1xuICAgIHRoaXMuc3luY1BvbGljeUVmZmVjdHNPblBhcmNlbHMoKTtcbiAgfVxuXG4gIHB1YmxpYyByZXpvbmVQYXJjZWwocGFyY2VsSWQ6IHN0cmluZywgbmV3Wm9uZTogWm9uZVR5cGUpOiBib29sZWFuIHtcbiAgICBjb25zdCBwYXJjZWwgPSB0aGlzLnBhcmNlbHMuZmluZCgocCkgPT4gcC5pZCA9PT0gcGFyY2VsSWQpO1xuICAgIGlmICghcGFyY2VsKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHBhcmNlbC56b25lID09PSBuZXdab25lKSByZXR1cm4gZmFsc2U7XG5cbiAgICBwYXJjZWwuem9uZSA9IG5ld1pvbmU7XG4gICAgcGFyY2VsLmRldmVsb3BtZW50TGV2ZWwgPSBNYXRoLm1heChwYXJjZWwuZGV2ZWxvcG1lbnRMZXZlbCwgMC41NSk7XG5cbiAgICBpZiAobmV3Wm9uZSA9PT0gJ2NvbW1lcmNpYWwnKSB7XG4gICAgICBwYXJjZWwudGF4Q29udHJpYnV0aW9uID0gTWF0aC5taW4oMTAwLCBwYXJjZWwudGF4Q29udHJpYnV0aW9uICsgMTQpO1xuICAgICAgcGFyY2VsLmhvbWVFcXVpdHkgKz0gMC44O1xuICAgIH0gZWxzZSBpZiAobmV3Wm9uZSA9PT0gJ2Rvd250b3duJykge1xuICAgICAgcGFyY2VsLnRheENvbnRyaWJ1dGlvbiA9IE1hdGgubWluKDEwMCwgcGFyY2VsLnRheENvbnRyaWJ1dGlvbiArIDE4KTtcbiAgICAgIHBhcmNlbC5wb3B1bGF0aW9uID0gTWF0aC5yb3VuZChwYXJjZWwucG9wdWxhdGlvbiAqIDEuMTIpO1xuICAgIH0gZWxzZSBpZiAobmV3Wm9uZSA9PT0gJ3N1YnVyYmFuJykge1xuICAgICAgcGFyY2VsLnBvcHVsYXRpb24gPSBNYXRoLm1heChwYXJjZWwucG9wdWxhdGlvbiwgMTYwMCk7XG4gICAgICBwYXJjZWwudGF4Q29udHJpYnV0aW9uID0gTWF0aC5tYXgoMzYsIHBhcmNlbC50YXhDb250cmlidXRpb24pO1xuICAgIH1cblxuICAgIHRoaXMuc3luY1BvbGljeUVmZmVjdHNPblBhcmNlbHMoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jUG9saWN5RWZmZWN0c09uUGFyY2VscygpOiB2b2lkIHtcbiAgICBjb25zdCBpc1JlZGxpbmVkID0gdGhpcy5wb2xpY2llcy5ob3VzaW5nQ3JlZGl0ID09PSAncmVkbGluZWQnO1xuICAgIGNvbnN0IGlzSGlnaHdheSA9IHRoaXMucG9saWNpZXMuaW5mcmFzdHJ1Y3R1cmUgPT09ICdoaWdod2F5JztcbiAgICBjb25zdCBoaWdod2F5QWN0aXZlID0gaXNIaWdod2F5ICYmIHRoaXMueWVhciA+PSAxOTU2O1xuXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucGFyY2Vscykge1xuICAgICAgLy8gSE9MQyAvIENyZWRpdCBHcmFkaW5nXG4gICAgICBpZiAoaXNSZWRsaW5lZCkge1xuICAgICAgICBpZiAocC5pc01pbm9yaXR5TmVpZ2hib3Job29kKSB7XG4gICAgICAgICAgcC5ob2xjR3JhZGUgPSAnRCc7XG4gICAgICAgIH0gZWxzZSBpZiAocC56b25lID09PSAnc3VidXJiYW4nKSB7XG4gICAgICAgICAgcC5ob2xjR3JhZGUgPSAnQSc7XG4gICAgICAgIH0gZWxzZSBpZiAocC56b25lID09PSAnZG93bnRvd24nIHx8IHAuem9uZSA9PT0gJ2NvbW1lcmNpYWwnKSB7XG4gICAgICAgICAgcC5ob2xjR3JhZGUgPSAnQic7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcC5ob2xjR3JhZGUgPSAnQic7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIEVxdWl0YWJsZSBHSSBCaWxsIE1vcnRnYWdlc1xuICAgICAgICBpZiAocC56b25lID09PSAnZG93bnRvd24nIHx8IHAuem9uZSA9PT0gJ2NvbW1lcmNpYWwnKSB7XG4gICAgICAgICAgcC5ob2xjR3JhZGUgPSAnQSc7XG4gICAgICAgIH0gZWxzZSBpZiAocC5pc01pbm9yaXR5TmVpZ2hib3Job29kKSB7XG4gICAgICAgICAgcC5ob2xjR3JhZGUgPSAnQic7XG4gICAgICAgIH0gZWxzZSBpZiAocC56b25lID09PSAnc3VidXJiYW4nKSB7XG4gICAgICAgICAgcC5ob2xjR3JhZGUgPSAnQSc7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcC5ob2xjR3JhZGUgPSAnQic7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gSGlnaHdheSBiaXNlY3Rpb24gb2YgaW5uZXItcmluZyBjb3JyaWRvciBibG9ja3Mgb25jZSAxOTU2IEludGVyc3RhdGUgQWN0IGFycml2ZXMgKG9yIHBsYW5uZWQgY29ycmlkb3IgcHJldmlldylcbiAgICAgIHAuaXNCaXNlY3RlZEJ5SGlnaHdheSA9IHAuaXNNaW5vcml0eU5laWdoYm9yaG9vZCAmJiBwLmlzQ29ycmlkb3IgJiYgaGlnaHdheUFjdGl2ZTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYWR2YW5jZVllYXIoKTogWWVhclNuYXBzaG90IHwgbnVsbCB7XG4gICAgaWYgKHRoaXMueWVhciA+PSBFTkRfWUVBUikgcmV0dXJuIG51bGw7XG5cbiAgICB0aGlzLnllYXIgKz0gMTtcbiAgICB0aGlzLnN5bmNQb2xpY3lFZmZlY3RzT25QYXJjZWxzKCk7XG5cbiAgICBjb25zdCBpc0VxdWl0YWJsZUNyZWRpdCA9IHRoaXMucG9saWNpZXMuaG91c2luZ0NyZWRpdCA9PT0gJ2VxdWl0YWJsZSc7XG4gICAgY29uc3QgaXNCcm9hZFR1aXRpb24gPSB0aGlzLnBvbGljaWVzLnR1aXRpb25BY2Nlc3MgPT09ICdicm9hZCc7XG4gICAgY29uc3QgaXNUcmFuc2l0ID0gdGhpcy5wb2xpY2llcy5pbmZyYXN0cnVjdHVyZSA9PT0gJ3RyYW5zaXQnO1xuICAgIGNvbnN0IHBvc3RIaWdod2F5QWN0ID0gdGhpcy55ZWFyID49IDE5NTY7XG5cbiAgICAvLyBDb3VudCB6b25pbmcgY29tcG9zaXRpb24gZm9yIG5ldHdvcmsgc3luZXJnaWVzXG4gICAgbGV0IGNvbW1lcmNpYWxDb3VudCA9IDA7XG4gICAgbGV0IGRvd250b3duQ291bnQgPSAwO1xuICAgIGxldCBzdWJ1cmJhbkNvdW50ID0gMDtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wYXJjZWxzKSB7XG4gICAgICBpZiAocC56b25lID09PSAnY29tbWVyY2lhbCcpIGNvbW1lcmNpYWxDb3VudCsrO1xuICAgICAgaWYgKHAuem9uZSA9PT0gJ2Rvd250b3duJykgZG93bnRvd25Db3VudCsrO1xuICAgICAgaWYgKHAuem9uZSA9PT0gJ3N1YnVyYmFuJykgc3VidXJiYW5Db3VudCsrO1xuICAgIH1cblxuICAgIGNvbnN0IGNvbW1lcmNpYWxTeW5lcmd5ID0gTWF0aC5taW4oMS4zLCAwLjg1ICsgY29tbWVyY2lhbENvdW50ICogMC4wOCk7XG4gICAgY29uc3QgcmVuZXdhbFN5bmVyZ3kgPSBNYXRoLm1pbigxLjI1LCAwLjg1ICsgZG93bnRvd25Db3VudCAqIDAuMDkpO1xuXG4gICAgLy8gT3JnYW5pYyBzdWJ1cmJhbiBleHBhbnNpb24gb2YgdW5kZXZlbG9wZWQgb3V0ZXIgcGFyY2Vsc1xuICAgIGNvbnN0IGV4cGFuc2lvbkNoYW5jZSA9IGlzVHJhbnNpdCA/IDAuMDcgOiBwb3N0SGlnaHdheUFjdCA/IDAuMjQgOiAwLjE0O1xuICAgIGxldCBleHBhbmRlZFRoaXNZZWFyID0gMDtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wYXJjZWxzKSB7XG4gICAgICBpZiAocC56b25lID09PSAndW5kZXZlbG9wZWQnICYmIGV4cGFuZGVkVGhpc1llYXIgPCAxKSB7XG4gICAgICAgIC8vIERldGVybWluaXN0aWMgcHNldWRvLXJhbmRvbSB0cmlnZ2VyIGJhc2VkIG9uIHllYXIgYW5kIGNvb3JkaW5hdGVzXG4gICAgICAgIGNvbnN0IGhhc2ggPSAoKHRoaXMueWVhciAqIDE3ICsgcC5jb2wgKiAzMSArIHAucm93ICogMTMpICUgMTAwKSAvIDEwMDtcbiAgICAgICAgaWYgKGhhc2ggPCBleHBhbnNpb25DaGFuY2UpIHtcbiAgICAgICAgICBwLnpvbmUgPSAnc3VidXJiYW4nO1xuICAgICAgICAgIHAuZGV2ZWxvcG1lbnRMZXZlbCA9IDAuNDg7XG4gICAgICAgICAgcC5wb3B1bGF0aW9uID0gMTU1MDtcbiAgICAgICAgICBwLmhvbWVFcXVpdHkgPSBNYXRoLm1heChwLmhvbWVFcXVpdHksIDkuNSk7XG4gICAgICAgICAgcC50YXhDb250cmlidXRpb24gPSA0MjtcbiAgICAgICAgICBleHBhbmRlZFRoaXNZZWFyKys7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgZWFjaCBwYXJjZWwncyBob21lIGVxdWl0eSwgcG9wdWxhdGlvbiwgYW5kIHRheCBjb250cmlidXRpb25cbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wYXJjZWxzKSB7XG4gICAgICBjb25zdCB0dWl0aW9uQm9udXMgPSBpc0Jyb2FkVHVpdGlvbiA/IDAuNDIgOiBwLmlzTWlub3JpdHlOZWlnaGJvcmhvb2QgPyAwLjA2IDogMC4zNDtcblxuICAgICAgaWYgKHAuaXNNaW5vcml0eU5laWdoYm9yaG9vZCkge1xuICAgICAgICBpZiAoaXNFcXVpdGFibGVDcmVkaXQpIHtcbiAgICAgICAgICAvLyBFcXVpdGFibGUgR0kgQmlsbCBtb3J0Z2FnZXMgZnVlbCBzdGVhZHkgZ2VuZXJhdGlvbmFsIGVxdWl0eVxuICAgICAgICAgIGxldCBncm93dGggPSAxLjEyICsgdHVpdGlvbkJvbnVzO1xuICAgICAgICAgIGlmIChpc1RyYW5zaXQpIGdyb3d0aCArPSAwLjI4O1xuICAgICAgICAgIGlmIChwLmlzQmlzZWN0ZWRCeUhpZ2h3YXkpIGdyb3d0aCAtPSAwLjcyO1xuICAgICAgICAgIGlmIChwLnpvbmUgPT09ICdjb21tZXJjaWFsJyB8fCBwLnpvbmUgPT09ICdkb3dudG93bicpIGdyb3d0aCArPSAwLjE4O1xuICAgICAgICAgIHAuaG9tZUVxdWl0eSA9IE1hdGgubWluKDYyLCBNYXRoLm1heCg0LCBwLmhvbWVFcXVpdHkgKyBncm93dGgpKTtcbiAgICAgICAgICBwLnRheENvbnRyaWJ1dGlvbiA9IE1hdGgubWluKFxuICAgICAgICAgICAgOTgsXG4gICAgICAgICAgICBNYXRoLm1heCgxOCwgcC50YXhDb250cmlidXRpb24gKyAoaXNUcmFuc2l0ID8gMS40IDogLTAuMzUpICsgKGNvbW1lcmNpYWxTeW5lcmd5IC0gMSkgKiAyLjIpXG4gICAgICAgICAgKTtcbiAgICAgICAgICBwLnBvcHVsYXRpb24gPSBNYXRoLnJvdW5kKHAucG9wdWxhdGlvbiAqIChwLmlzQmlzZWN0ZWRCeUhpZ2h3YXkgPyAwLjk2IDogMS4wMTIpKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBSZWRsaW5lZCBsZW5kaW5nIHN0YXJ2ZXMgaW5uZXItcmluZyBtaW5vcml0eSBuZWlnaGJvcmhvb2RzIG9mIG1vcnRnYWdlIGNhcGl0YWxcbiAgICAgICAgICBsZXQgZ3Jvd3RoID0gMC4xNiArIHR1aXRpb25Cb251cyAqIDAuMzU7XG4gICAgICAgICAgaWYgKHAuaXNCaXNlY3RlZEJ5SGlnaHdheSkge1xuICAgICAgICAgICAgLy8gSW50ZXJzdGF0ZSBkaXNwbGFjZW1lbnQgY2F1c2VzIGRpcmVjdCBlcXVpdHkgJiBwb3B1bGF0aW9uIGxvc3NcbiAgICAgICAgICAgIGdyb3d0aCAtPSAwLjQ4O1xuICAgICAgICAgICAgcC5wb3B1bGF0aW9uID0gTWF0aC5tYXgoMTIwMCwgTWF0aC5yb3VuZChwLnBvcHVsYXRpb24gKiAwLjkzNSkpO1xuICAgICAgICAgICAgcC50YXhDb250cmlidXRpb24gPSBNYXRoLm1heCgxNCwgcC50YXhDb250cmlidXRpb24gLSAyLjMpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBwLnBvcHVsYXRpb24gPSBNYXRoLm1heCgxODAwLCBNYXRoLnJvdW5kKHAucG9wdWxhdGlvbiAqIChpc1RyYW5zaXQgPyAxLjAwNSA6IDAuOTg1KSkpO1xuICAgICAgICAgICAgcC50YXhDb250cmlidXRpb24gPSBNYXRoLm1heChcbiAgICAgICAgICAgICAgMTgsXG4gICAgICAgICAgICAgIE1hdGgubWluKDgyLCBwLnRheENvbnRyaWJ1dGlvbiArIChpc1RyYW5zaXQgPyAwLjQgOiAtMS4xKSlcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHAuaG9tZUVxdWl0eSA9IE1hdGgubWluKDM0LCBNYXRoLm1heCgzLjUsIHAuaG9tZUVxdWl0eSArIGdyb3d0aCkpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHAuem9uZSA9PT0gJ3N1YnVyYmFuJykge1xuICAgICAgICAvLyBQb3N0d2FyIHN1YnVyYmFuIHRyYWN0cyB0aHJpdmUgb24gRkhBL0dJIEJpbGwgbW9ydGdhZ2VzLCBhbXBsaWZpZWQgYnkgaGlnaHdheXNcbiAgICAgICAgbGV0IGdyb3d0aCA9IGlzRXF1aXRhYmxlQ3JlZGl0ID8gMS4wMiA6IDEuMjQ7XG4gICAgICAgIGdyb3d0aCArPSB0dWl0aW9uQm9udXMgKiAwLjg1O1xuICAgICAgICBpZiAoIWlzVHJhbnNpdCkgZ3Jvd3RoICs9IHBvc3RIaWdod2F5QWN0ID8gMC40OCA6IDAuMjI7XG4gICAgICAgIGVsc2UgZ3Jvd3RoIC09IDAuMTI7XG4gICAgICAgIHAuaG9tZUVxdWl0eSA9IE1hdGgubWluKDY4LCBNYXRoLm1heCg2LCBwLmhvbWVFcXVpdHkgKyBncm93dGgpKTtcbiAgICAgICAgcC5wb3B1bGF0aW9uID0gTWF0aC5taW4oNzIwMCwgTWF0aC5yb3VuZChwLnBvcHVsYXRpb24gKiAoaXNUcmFuc2l0ID8gMS4wMTggOiAxLjA0NSkpKTtcbiAgICAgICAgcC50YXhDb250cmlidXRpb24gPSBNYXRoLm1pbig4OCwgcC50YXhDb250cmlidXRpb24gKyAoaXNUcmFuc2l0ID8gMC41IDogMC45KSk7XG4gICAgICAgIHAuZGV2ZWxvcG1lbnRMZXZlbCA9IE1hdGgubWluKDEsIHAuZGV2ZWxvcG1lbnRMZXZlbCArIChpc1RyYW5zaXQgPyAwLjAzIDogMC4wNykpO1xuICAgICAgfSBlbHNlIGlmIChwLnpvbmUgPT09ICdkb3dudG93bicpIHtcbiAgICAgICAgLy8gVXJiYW4gY29yZSB2aXRhbGl0eSBkZXBlbmRzIGhlYXZpbHkgb24gVHJhbnNpdCBQcmlvcml0eSAmIGJhbGFuY2VkIGNvbW1lcmNpYWwgem9uaW5nXG4gICAgICAgIGxldCB0YXhEZWx0YSA9IGlzVHJhbnNpdCA/IDEuNTUgOiBwb3N0SGlnaHdheUFjdCA/IC0xLjg1IDogLTAuOTtcbiAgICAgICAgdGF4RGVsdGEgKz0gKGNvbW1lcmNpYWxTeW5lcmd5IC0gMS4wKSAqIDMuMCArIChpc0VxdWl0YWJsZUNyZWRpdCA/IDAuNDUgOiAtMC4zNSk7XG4gICAgICAgIHAudGF4Q29udHJpYnV0aW9uID0gTWF0aC5taW4oMTAwLCBNYXRoLm1heCgyMiwgcC50YXhDb250cmlidXRpb24gKyB0YXhEZWx0YSkpO1xuICAgICAgICBwLmhvbWVFcXVpdHkgPSBNYXRoLm1pbig2MCwgTWF0aC5tYXgoNywgcC5ob21lRXF1aXR5ICsgKGlzVHJhbnNpdCA/IDEuMDUgOiAwLjMyKSArIHR1aXRpb25Cb251cyAqIDAuNikpO1xuICAgICAgICBwLnBvcHVsYXRpb24gPSBNYXRoLm1heCgxNDAwLCBNYXRoLnJvdW5kKHAucG9wdWxhdGlvbiAqIChpc1RyYW5zaXQgPyAxLjAxNiA6IDAuOTgyKSkpO1xuICAgICAgfSBlbHNlIGlmIChwLnpvbmUgPT09ICdjb21tZXJjaWFsJykge1xuICAgICAgICBsZXQgdGF4RGVsdGEgPSAoaXNUcmFuc2l0ID8gMS40NSA6IDAuMjUpICogcmVuZXdhbFN5bmVyZ3kgKyAoaXNFcXVpdGFibGVDcmVkaXQgPyAwLjUgOiAtMC4yKTtcbiAgICAgICAgcC50YXhDb250cmlidXRpb24gPSBNYXRoLm1pbigxMDAsIE1hdGgubWF4KDI4LCBwLnRheENvbnRyaWJ1dGlvbiArIHRheERlbHRhKSk7XG4gICAgICAgIHAuaG9tZUVxdWl0eSA9IE1hdGgubWluKDU4LCBNYXRoLm1heCg4LCBwLmhvbWVFcXVpdHkgKyAoaXNUcmFuc2l0ID8gMC45NSA6IDAuNTUpICsgdHVpdGlvbkJvbnVzICogMC41KSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBVbmRldmVsb3BlZFxuICAgICAgICBwLmhvbWVFcXVpdHkgPSBNYXRoLm1pbigxOCwgcC5ob21lRXF1aXR5ICsgMC4xNSk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNsaWdodCBzcHJhd2wgZHJhZyBvbiBkb3dudG93biBpZiBzdWJ1cmJhbiBjb3VudCBpcyB2ZXJ5IGhpZ2ggdW5kZXIgaGlnaHdheXNcbiAgICAgIGlmIChwLnpvbmUgPT09ICdkb3dudG93bicgJiYgIWlzVHJhbnNpdCAmJiBzdWJ1cmJhbkNvdW50ID4gMTEpIHtcbiAgICAgICAgcC50YXhDb250cmlidXRpb24gPSBNYXRoLm1heCgyMCwgcC50YXhDb250cmlidXRpb24gLSAwLjQ1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnN5bmNQb2xpY3lFZmZlY3RzT25QYXJjZWxzKCk7XG5cbiAgICBjb25zdCBtaWxlc3RvbmUgPSBISVNUT1JJQ0FMX01JTEVTVE9ORVMuZmluZCgobSkgPT4gbS55ZWFyID09PSB0aGlzLnllYXIpO1xuICAgIGlmIChtaWxlc3RvbmUpIHtcbiAgICAgIHRoaXMucmVjZW50TWlsZXN0b25lID0gbWlsZXN0b25lO1xuICAgIH1cblxuICAgIGNvbnN0IHNuYXAgPSB0aGlzLmNvbXB1dGVTbmFwc2hvdCgpO1xuICAgIHRoaXMuaGlzdG9yeS5wdXNoKHNuYXApO1xuICAgIHJldHVybiBzbmFwO1xuICB9XG5cbiAgcHVibGljIGNvbXB1dGVTbmFwc2hvdCgpOiBZZWFyU25hcHNob3Qge1xuICAgIGNvbnN0IHllYXJzRWxhcHNlZCA9IHRoaXMueWVhciAtIFNUQVJUX1lFQVI7XG4gICAgY29uc3QgcHJvZ3Jlc3MgPSB5ZWFyc0VsYXBzZWQgLyAoRU5EX1lFQVIgLSBTVEFSVF9ZRUFSKTtcblxuICAgIGNvbnN0IG1ham9yaXR5UGFyY2VscyA9IHRoaXMucGFyY2Vscy5maWx0ZXIoXG4gICAgICAocCkgPT4gIXAuaXNNaW5vcml0eU5laWdoYm9yaG9vZCAmJiAocC56b25lID09PSAnc3VidXJiYW4nIHx8IHAuem9uZSA9PT0gJ2Rvd250b3duJyB8fCBwLnpvbmUgPT09ICdjb21tZXJjaWFsJylcbiAgICApO1xuICAgIGNvbnN0IG1pbm9yaXR5UGFyY2VscyA9IHRoaXMucGFyY2Vscy5maWx0ZXIoKHApID0+IHAuaXNNaW5vcml0eU5laWdoYm9yaG9vZCk7XG5cbiAgICBjb25zdCBhdmcgPSAoYXJyOiBEaXN0cmljdFBhcmNlbFtdLCBmbjogKHA6IERpc3RyaWN0UGFyY2VsKSA9PiBudW1iZXIpOiBudW1iZXIgPT5cbiAgICAgIGFyci5sZW5ndGggPT09IDAgPyAwIDogYXJyLnJlZHVjZSgoc3VtLCBwKSA9PiBzdW0gKyBmbihwKSwgMCkgLyBhcnIubGVuZ3RoO1xuXG4gICAgY29uc3QgbWFqb3JpdHlFcXVpdHkgPSBOdW1iZXIoYXZnKG1ham9yaXR5UGFyY2VscywgKHApID0+IHAuaG9tZUVxdWl0eSkudG9GaXhlZCgxKSk7XG4gICAgY29uc3QgbWlub3JpdHlFcXVpdHkgPSBOdW1iZXIoYXZnKG1pbm9yaXR5UGFyY2VscywgKHApID0+IHAuaG9tZUVxdWl0eSkudG9GaXhlZCgxKSk7XG4gICAgY29uc3QgZXF1aXR5R2FwUmF0aW8gPSBOdW1iZXIoKG1ham9yaXR5RXF1aXR5IC8gTWF0aC5tYXgoMSwgbWlub3JpdHlFcXVpdHkpKS50b0ZpeGVkKDIpKTtcbiAgICBjb25zdCBlcXVpdHlHYXBEb2xsYXJzID0gTnVtYmVyKE1hdGgubWF4KDAsIG1ham9yaXR5RXF1aXR5IC0gbWlub3JpdHlFcXVpdHkpLnRvRml4ZWQoMSkpO1xuXG4gICAgLy8gQ29sbGVnZSBncmFkdWF0aW9uIHJhdGUgKGhpc3RvcmljYWwgVVMgYmFzZWxpbmUgfjYlIGluIDE5NDUgLT4gcmlzZXMgd2l0aCBHSSBCaWxsIHR1aXRpb24gYWNjZXNzKVxuICAgIGNvbnN0IHByZXZTbmFwID0gdGhpcy5oaXN0b3J5W3RoaXMuaGlzdG9yeS5sZW5ndGggLSAxXTtcbiAgICBsZXQgY29sbGVnZUdyYWRSYXRlID0gNi4yO1xuICAgIGlmIChwcmV2U25hcCAmJiB5ZWFyc0VsYXBzZWQgPiAwKSB7XG4gICAgICBjb25zdCB0dWl0aW9uU3RlcCA9IHRoaXMucG9saWNpZXMudHVpdGlvbkFjY2VzcyA9PT0gJ2Jyb2FkJyA/IDAuODggOiAwLjM0O1xuICAgICAgY29uc3QgZXF1aXR5Qm9vc3QgPSB0aGlzLnBvbGljaWVzLmhvdXNpbmdDcmVkaXQgPT09ICdlcXVpdGFibGUnID8gMC4xOCA6IC0wLjA0O1xuICAgICAgY29sbGVnZUdyYWRSYXRlID0gTWF0aC5taW4oNDIsIE1hdGgubWF4KDYsIHByZXZTbmFwLmNvbGxlZ2VHcmFkUmF0ZSArIHR1aXRpb25TdGVwICsgZXF1aXR5Qm9vc3QpKTtcbiAgICB9XG4gICAgY29sbGVnZUdyYWRSYXRlID0gTnVtYmVyKGNvbGxlZ2VHcmFkUmF0ZS50b0ZpeGVkKDEpKTtcblxuICAgIC8vIFVyYmFuLWNvcmUgdGF4IHZpdGFsaXR5IChkb3dudG93biArIGNvbW1lcmNpYWwgKyBpbm5lci1yaW5nIHdlaWdodGVkKVxuICAgIGNvbnN0IGNvcmVQYXJjZWxzID0gdGhpcy5wYXJjZWxzLmZpbHRlcihcbiAgICAgIChwKSA9PiBwLnpvbmUgPT09ICdkb3dudG93bicgfHwgcC56b25lID09PSAnY29tbWVyY2lhbCcgfHwgcC5pc01pbm9yaXR5TmVpZ2hib3Job29kXG4gICAgKTtcbiAgICBjb25zdCB1cmJhbkNvcmVWaXRhbGl0eSA9IE1hdGgucm91bmQoXG4gICAgICBNYXRoLm1pbigxMDAsIE1hdGgubWF4KDEwLCBhdmcoY29yZVBhcmNlbHMsIChwKSA9PiBwLnRheENvbnRyaWJ1dGlvbikpKVxuICAgICk7XG5cbiAgICAvLyBTdWJ1cmJhbiBzcHJhd2wgaW5kZXggKDAtMTAwKVxuICAgIGNvbnN0IHN1YnVyYmFuUGFyY2VscyA9IHRoaXMucGFyY2Vscy5maWx0ZXIoKHApID0+IHAuem9uZSA9PT0gJ3N1YnVyYmFuJyk7XG4gICAgY29uc3Qgc3VidXJiYW5TaGFyZSA9IHN1YnVyYmFuUGFyY2Vscy5sZW5ndGggLyB0aGlzLnBhcmNlbHMubGVuZ3RoO1xuICAgIGNvbnN0IGhpZ2h3YXlTcHJhd2xCb29zdCA9IHRoaXMucG9saWNpZXMuaW5mcmFzdHJ1Y3R1cmUgPT09ICdoaWdod2F5JyA/IDI0ICogcHJvZ3Jlc3MgOiAtNiAqIHByb2dyZXNzO1xuICAgIGNvbnN0IHN1YnVyYmFuU3ByYXdsID0gTWF0aC5yb3VuZChcbiAgICAgIE1hdGgubWluKDEwMCwgTWF0aC5tYXgoMTIsIHN1YnVyYmFuU2hhcmUgKiAxMTUgKyBoaWdod2F5U3ByYXdsQm9vc3QgKyA4KSlcbiAgICApO1xuXG4gICAgY29uc3QgdHJhbnNpdFJpZGVyc2hpcCA9IE1hdGgucm91bmQoXG4gICAgICBNYXRoLm1pbihcbiAgICAgICAgMTAwLFxuICAgICAgICBNYXRoLm1heChcbiAgICAgICAgICAxMCxcbiAgICAgICAgICAodGhpcy5wb2xpY2llcy5pbmZyYXN0cnVjdHVyZSA9PT0gJ3RyYW5zaXQnID8gNTQgKyBwcm9ncmVzcyAqIDM0IDogNDIgLSBwcm9ncmVzcyAqIDI0KSArXG4gICAgICAgICAgICAodXJiYW5Db3JlVml0YWxpdHkgLSA1MCkgKiAwLjI1XG4gICAgICAgIClcbiAgICAgIClcbiAgICApO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHllYXI6IHRoaXMueWVhcixcbiAgICAgIG1ham9yaXR5RXF1aXR5LFxuICAgICAgbWlub3JpdHlFcXVpdHksXG4gICAgICBlcXVpdHlHYXBSYXRpbyxcbiAgICAgIGVxdWl0eUdhcERvbGxhcnMsXG4gICAgICBjb2xsZWdlR3JhZFJhdGUsXG4gICAgICB1cmJhbkNvcmVWaXRhbGl0eSxcbiAgICAgIHN1YnVyYmFuU3ByYXdsLFxuICAgICAgdHJhbnNpdFJpZGVyc2hpcCxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGdldEN1cnJlbnRTbmFwc2hvdCgpOiBZZWFyU25hcHNob3Qge1xuICAgIHJldHVybiB0aGlzLmhpc3RvcnlbdGhpcy5oaXN0b3J5Lmxlbmd0aCAtIDFdID8/IHRoaXMuY29tcHV0ZVNuYXBzaG90KCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0UG9saWN5QXVkaXRTdW1tYXJ5KCk6IFBvbGljeUF1ZGl0U3VtbWFyeSB7XG4gICAgY29uc3QgZmluYWxTbmFwID0gdGhpcy5nZXRDdXJyZW50U25hcHNob3QoKTtcbiAgICBjb25zdCBzdGFydFNuYXAgPSB0aGlzLmhpc3RvcnlbMF0gPz8gZmluYWxTbmFwO1xuXG4gICAgLy8gQ29tcG9zaXRlIHBvbGljeSBvdXRjb21lIHNjb3JlICgwLTEwMCk6IHJld2FyZHMgY2xvc2luZyB0aGUgZXF1aXR5IGdhcCwgaGlnaCBjb2xsZWdlIGdyYWQgcmF0ZSwgc3Ryb25nIHVyYmFuIGNvcmUgdml0YWxpdHlcbiAgICBjb25zdCBlcXVpdHlTY29yZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDQwLCA0NCAtIChmaW5hbFNuYXAuZXF1aXR5R2FwUmF0aW8gLSAxKSAqIDE0KSk7XG4gICAgY29uc3QgY29yZVNjb3JlID0gTWF0aC5taW4oMzUsIGZpbmFsU25hcC51cmJhbkNvcmVWaXRhbGl0eSAqIDAuMzUpO1xuICAgIGNvbnN0IGVkdVNjb3JlID0gTWF0aC5taW4oMjUsIChmaW5hbFNuYXAuY29sbGVnZUdyYWRSYXRlIC8gMzYpICogMjUpO1xuICAgIGNvbnN0IHNjb3JlID0gTWF0aC5yb3VuZChlcXVpdHlTY29yZSArIGNvcmVTY29yZSArIGVkdVNjb3JlKTtcblxuICAgIGxldCBncmFkZSA9ICdDJztcbiAgICBsZXQgaGVhZGxpbmUgPSAnVW5ldmVuIFBvc3R3YXIgRXhwYW5zaW9uJztcbiAgICBpZiAoc2NvcmUgPj0gODIpIHtcbiAgICAgIGdyYWRlID0gJ0EnO1xuICAgICAgaGVhZGxpbmUgPSAnSW5jbHVzaXZlIE1ldHJvcG9saXRhbiBQcm9zcGVyaXR5JztcbiAgICB9IGVsc2UgaWYgKHNjb3JlID49IDY4KSB7XG4gICAgICBncmFkZSA9ICdCJztcbiAgICAgIGhlYWRsaW5lID0gJ0JhbGFuY2VkIEdyb3d0aCB3aXRoIFJlbWFpbmluZyBHYXBzJztcbiAgICB9IGVsc2UgaWYgKHNjb3JlID49IDUyKSB7XG4gICAgICBncmFkZSA9ICdDJztcbiAgICAgIGhlYWRsaW5lID0gJ1N1YnVyYmFuIEJvb20sIEZyYWN0dXJlZCBVcmJhbiBDb3JlJztcbiAgICB9IGVsc2Uge1xuICAgICAgZ3JhZGUgPSAnRCc7XG4gICAgICBoZWFkbGluZSA9ICdEZWVwZW5pbmcgUmVkbGluaW5nICYgVXJiYW4gRGlzaW52ZXN0bWVudCc7XG4gICAgfVxuXG4gICAgY29uc3QgZXF1aXR5RmluZGluZyA9XG4gICAgICBmaW5hbFNuYXAuZXF1aXR5R2FwUmF0aW8gPD0gMS40NVxuICAgICAgICA/IGBFcXVpdGFibGUgR0kgQmlsbCBsZW5kaW5nIG5hcnJvd2VkIHRoZSBob21lLWVxdWl0eSByYXRpbyB0byAke2ZpbmFsU25hcC5lcXVpdHlHYXBSYXRpby50b0ZpeGVkKDIpfXggKCQke2ZpbmFsU25hcC5taW5vcml0eUVxdWl0eX1rIHZzICQke2ZpbmFsU25hcC5tYWpvcml0eUVxdWl0eX1rKSwgZW5hYmxpbmcgYnJvYWQgZ2VuZXJhdGlvbmFsIHdlYWx0aC5gXG4gICAgICAgIDogYERpc2NyaW1pbmF0b3J5IGNyZWRpdCBydWxlcyB3aWRlbmVkIHRoZSBob21lLWVxdWl0eSByYXRpbyB0byAke2ZpbmFsU25hcC5lcXVpdHlHYXBSYXRpby50b0ZpeGVkKDIpfXggKCQke2ZpbmFsU25hcC5taW5vcml0eUVxdWl0eX1rIGluIGlubmVyLXJpbmcgbWlub3JpdHkgZGlzdHJpY3RzIHZzICQke2ZpbmFsU25hcC5tYWpvcml0eUVxdWl0eX1rIGluIG1ham9yaXR5IHN1YnVyYnMpLmA7XG5cbiAgICBjb25zdCBpbmZyYXN0cnVjdHVyZUZpbmRpbmcgPVxuICAgICAgdGhpcy5wb2xpY2llcy5pbmZyYXN0cnVjdHVyZSA9PT0gJ3RyYW5zaXQnXG4gICAgICAgID8gYFRyYW5zaXQgUHJpb3JpdHkgcHJlc2VydmVkIGlubmVyLXJpbmcgY29tbXVuaXRpZXMgYW5kIGxpZnRlZCBVcmJhbi1Db3JlIFRheCBWaXRhbGl0eSB0byAke2ZpbmFsU25hcC51cmJhbkNvcmVWaXRhbGl0eX0vMTAwIHdoaWxlIG1vZGVyYXRpbmcgc3ByYXdsICgke2ZpbmFsU25hcC5zdWJ1cmJhblNwcmF3bH0vMTAwKS5gXG4gICAgICAgIDogYEludGVyc3RhdGUgSGlnaHdheSBQcmlvcml0eSBmdWVsZWQgc3VidXJiYW4gc3ByYXdsICgke2ZpbmFsU25hcC5zdWJ1cmJhblNwcmF3bH0vMTAwKSB3aGlsZSBiaXNlY3RlZCBpbm5lci1yaW5nIGRpc3RyaWN0cyBlcm9kZWQgVXJiYW4tQ29yZSBUYXggVml0YWxpdHkgdG8gJHtmaW5hbFNuYXAudXJiYW5Db3JlVml0YWxpdHl9LzEwMC5gO1xuXG4gICAgY29uc3QgZWR1Y2F0aW9uRmluZGluZyA9XG4gICAgICB0aGlzLnBvbGljaWVzLnR1aXRpb25BY2Nlc3MgPT09ICdicm9hZCdcbiAgICAgICAgPyBgQnJvYWQgR0kgQmlsbCB0dWl0aW9uIGFjY2VzcyByYWlzZWQgcmVnaW9uYWwgY29sbGVnZSBncmFkdWF0aW9uIHRvICR7ZmluYWxTbmFwLmNvbGxlZ2VHcmFkUmF0ZX0lLCBsaWZ0aW5nIHVwd2FyZCBtb2JpbGl0eSBhY3Jvc3MgbmVpZ2hib3Job29kcy5gXG4gICAgICAgIDogYFJlc3RyaWN0ZWQgR0kgQmlsbCB0dWl0aW9uIGFjY2VzcyBoZWxkIGNvbGxlZ2UgZ3JhZHVhdGlvbiB0byAke2ZpbmFsU25hcC5jb2xsZWdlR3JhZFJhdGV9JSwgbGltaXRpbmcgcG9zdHdhciB3YWdlIGFuZCBtb2JpbGl0eSBnYWlucy5gO1xuXG4gICAgY29uc3QgaGlzdG9yaWNhbFRha2Vhd2F5ID1cbiAgICAgICdCZXR3ZWVuIDE5NDUgYW5kIDE5NzUsIGZlZGVyYWwgbW9ydGdhZ2UgdW5kZXJ3cml0aW5nLCBHSSBCaWxsIGVkdWNhdGlvbiBiZW5lZml0cywgYW5kIHRoZSAxOTU2IEludGVyc3RhdGUgSGlnaHdheSBBY3QgcmVzaGFwZWQgQW1lcmljYW4gY2l0aWVzXHUyMDE0ZGVtb25zdHJhdGluZyBob3cgcG9saWN5IG1hcHMgZGlyZWN0bHkgZGV0ZXJtaW5lIHdobyBhY2N1bXVsYXRlcyBnZW5lcmF0aW9uYWwgd2VhbHRoLic7XG5cbiAgICByZXR1cm4ge1xuICAgICAgZ3JhZGUsXG4gICAgICBoZWFkbGluZSxcbiAgICAgIGVxdWl0eUZpbmRpbmcsXG4gICAgICBpbmZyYXN0cnVjdHVyZUZpbmRpbmcsXG4gICAgICBlZHVjYXRpb25GaW5kaW5nLFxuICAgICAgaGlzdG9yaWNhbFRha2Vhd2F5LFxuICAgICAgZmluYWxTbmFwc2hvdDogZmluYWxTbmFwLFxuICAgICAgc3RhcnRTbmFwc2hvdDogc3RhcnRTbmFwLFxuICAgICAgc2NvcmUsXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBEaXN0cmljdFBhcmNlbCxcbiAgT3ZlcmxheU1vZGUsXG4gIFpvbmluZ1Rvb2wsXG59IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IEdSSURfQ09MUywgR1JJRF9ST1dTLCBNZXRyb1NpbXVsYXRpb24gfSBmcm9tICcuLi9zaW0vc2ltdWxhdGlvbic7XG5cbmludGVyZmFjZSBNb3ZpbmdWZWhpY2xlIHtcbiAgdDogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xuICBkaXI6IDEgfCAtMTtcbiAgYnJhbmNoOiAnZXcnIHwgJ25zJztcbiAgY29sb3I6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIE1ldHJvTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IE1ldHJvU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBidXMhOiBFdmVudEVtaXR0ZXI7XG4gIHByaXZhdGUgb3ZlcmxheU1vZGU6IE92ZXJsYXlNb2RlID0gJ3pvbmluZyc7XG4gIHByaXZhdGUgYWN0aXZlVG9vbDogWm9uaW5nVG9vbCA9ICdpbnNwZWN0JztcbiAgcHJpdmF0ZSBzZWxlY3RlZFBhcmNlbElkOiBzdHJpbmcgfCBudWxsID0gJ3BfMl8yJztcbiAgcHJpdmF0ZSBob3ZlcmVkUGFyY2VsSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgYmdJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBvdmVybGF5R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGNvcnJpZG9yR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHJldGljbGVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdmVoaWNsZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBwYXJjZWxTcHJpdGVzID0gbmV3IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBwYXJjZWxMYWJlbHMgPSBuZXcgTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ+KCk7XG4gIHByaXZhdGUgdmVoaWNsZXM6IE1vdmluZ1ZlaGljbGVbXSA9IFtdO1xuXG4gIC8vIElzb21ldHJpYyBsYXlvdXQgbWV0cmljcyAoY29tcHV0ZWQgZHluYW1pY2FsbHkgb24gcmVzaXplKVxuICBwcml2YXRlIHRpbGVXID0gMTEyO1xuICBwcml2YXRlIHRpbGVIID0gNTY7XG4gIHByaXZhdGUgb3JpZ2luWCA9IDY0MDtcbiAgcHJpdmF0ZSBvcmlnaW5ZID0gMTgwO1xuXG4gIHByaXZhdGUgb25SZXNpemVCb3VuZD86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ01ldHJvTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRDb250ZXh0KHNpbTogTWV0cm9TaW11bGF0aW9uLCBidXM6IEV2ZW50RW1pdHRlcik6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYnVzID0gYnVzO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19kcmFmdGluZycsICdhc3NldHMvYmFja2dyb3VuZHMvZHJhZnRpbmdfbWFwX2JnLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3ByX2Rvd250b3duJywgJ2Fzc2V0cy9zcHJpdGVzL2Rvd250b3duX2NvcmUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzcHJfaW5uZXJfcmluZycsICdhc3NldHMvc3ByaXRlcy9pbm5lcl9yaW5nX25laWdoYm9yaG9vZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Nwcl9zdWJ1cmJhbicsICdhc3NldHMvc3ByaXRlcy9zdWJ1cmJhbl90cmFjdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Nwcl9jb21tZXJjaWFsJywgJ2Fzc2V0cy9zcHJpdGVzL2NvbW1lcmNpYWxfZW50ZXJwcmlzZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Nwcl90cmFuc2l0JywgJ2Fzc2V0cy9zcHJpdGVzL3RyYW5zaXRfc3RhdGlvbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Nwcl9oaWdod2F5JywgJ2Fzc2V0cy9zcHJpdGVzL2hpZ2h3YXlfaW50ZXJjaGFuZ2UucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMucGFyY2VsU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMucGFyY2VsTGFiZWxzLmNsZWFyKCk7XG4gICAgdGhpcy5zZWxlY3RlZFBhcmNlbElkID0gJ3BfMl8yJztcbiAgICB0aGlzLmhvdmVyZWRQYXJjZWxJZCA9IG51bGw7XG5cbiAgICAvLyBEcmFmdGluZyB0YWJsZSBiYWNrZ3JvdW5kXG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2JnX2RyYWZ0aW5nJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIExheWVyZWQgYXJjaGl0ZWN0dXJhbCBncmFwaGljc1xuICAgIHRoaXMub3ZlcmxheUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5jb3JyaWRvckdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgdGhpcy52ZWhpY2xlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxOCk7XG4gICAgdGhpcy5yZXRpY2xlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyMCk7XG5cbiAgICAvLyBDcmVhdGUgYW1iaWVudCB0cmFuc2l0IHRyYWlucyAvIGhpZ2h3YXkgY29tbXV0ZXIgdmVoaWNsZXNcbiAgICB0aGlzLnZlaGljbGVzID0gW1xuICAgICAgeyB0OiAwLjA4LCBzcGVlZDogMC4xMiwgZGlyOiAxLCBicmFuY2g6ICdldycsIGNvbG9yOiAweDFkNjRhYiB9LFxuICAgICAgeyB0OiAwLjQyLCBzcGVlZDogMC4xMiwgZGlyOiAtMSwgYnJhbmNoOiAnZXcnLCBjb2xvcjogMHgxZDY0YWIgfSxcbiAgICAgIHsgdDogMC43Niwgc3BlZWQ6IDAuMTIsIGRpcjogMSwgYnJhbmNoOiAnZXcnLCBjb2xvcjogMHgxZDY0YWIgfSxcbiAgICAgIHsgdDogMC4yMiwgc3BlZWQ6IDAuMTQsIGRpcjogMSwgYnJhbmNoOiAnbnMnLCBjb2xvcjogMHgxZDY0YWIgfSxcbiAgICAgIHsgdDogMC42OCwgc3BlZWQ6IDAuMTQsIGRpcjogLTEsIGJyYW5jaDogJ25zJywgY29sb3I6IDB4MWQ2NGFiIH0sXG4gICAgXTtcblxuICAgIC8vIFBvaW50ZXIgaW50ZXJhY3Rpb24gZm9yIGlzb21ldHJpYyBncmlkIHBpY2tpbmdcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgY29uc3QgaGl0ID0gdGhpcy5waWNrUGFyY2VsQXQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgY29uc3QgbmV4dElkID0gaGl0ID8gaGl0LmlkIDogbnVsbDtcbiAgICAgIGlmIChuZXh0SWQgIT09IHRoaXMuaG92ZXJlZFBhcmNlbElkKSB7XG4gICAgICAgIHRoaXMuaG92ZXJlZFBhcmNlbElkID0gbmV4dElkO1xuICAgICAgICB0aGlzLmRyYXdSZXRpY2xlKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgY29uc3QgaGl0ID0gdGhpcy5waWNrUGFyY2VsQXQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgaWYgKCFoaXQpIHJldHVybjtcbiAgICAgIHRoaXMuc2VsZWN0ZWRQYXJjZWxJZCA9IGhpdC5pZDtcbiAgICAgIHRoaXMuYnVzLmVtaXQoJ3BhcmNlbDpjbGlja2VkJywgeyBwYXJjZWw6IGhpdCwgdG9vbDogdGhpcy5hY3RpdmVUb29sIH0pO1xuICAgICAgdGhpcy5kcmF3UmV0aWNsZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFNjZW5lKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMub25SZXNpemVCb3VuZCkge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMubGF5b3V0U2NlbmUodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMucmVmcmVzaE1hcChmYWxzZSk7XG4gICAgdGhpcy5idXMuZW1pdCgnc2NlbmU6cmVhZHknKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRPdmVybGF5KG1vZGU6IE92ZXJsYXlNb2RlKTogdm9pZCB7XG4gICAgdGhpcy5vdmVybGF5TW9kZSA9IG1vZGU7XG4gICAgdGhpcy5yZWZyZXNoTWFwKGZhbHNlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRUb29sKHRvb2w6IFpvbmluZ1Rvb2wpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVRvb2wgPSB0b29sO1xuICB9XG5cbiAgcHVibGljIGdldFNlbGVjdGVkUGFyY2VsSWQoKTogc3RyaW5nIHwgbnVsbCB7XG4gICAgcmV0dXJuIHRoaXMuc2VsZWN0ZWRQYXJjZWxJZDtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTZWxlY3RlZFBhcmNlbElkKGlkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZFBhcmNlbElkID0gaWQ7XG4gICAgdGhpcy5kcmF3UmV0aWNsZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRTY2VuZSh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5iZ0ltYWdlKSByZXR1cm47XG5cbiAgICAvLyBDb3ZlciBiYWNrZ3JvdW5kIHNlYW1sZXNzbHlcbiAgICBjb25zdCBzY2FsZVggPSB3aWR0aCAvIHRoaXMuYmdJbWFnZS53aWR0aDtcbiAgICBjb25zdCBzY2FsZVkgPSBoZWlnaHQgLyB0aGlzLmJnSW1hZ2UuaGVpZ2h0O1xuICAgIGNvbnN0IGJnU2NhbGUgPSBNYXRoLm1heChzY2FsZVgsIHNjYWxlWSk7XG4gICAgdGhpcy5iZ0ltYWdlLnNldFBvc2l0aW9uKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMikuc2V0U2NhbGUoYmdTY2FsZSk7XG5cbiAgICAvLyBSZXNlcnZlIGNsZWFuIHZpc3VhbCBzcGFjZSBiZXR3ZWVuIGxlZnQgb3ZlcmxheSBwYW5lbCBhbmQgcmlnaHQgcG9saWN5IGRvc3NpZXIgb24gZGVza3RvcFxuICAgIGNvbnN0IGlzTmFycm93ID0gd2lkdGggPD0gNzgwIHx8IGhlaWdodCA8PSA1MjA7XG4gICAgY29uc3QgbGVmdE1hcmdpbiA9IGlzTmFycm93ID8gMTc1IDogTWF0aC5taW4oMjU1LCB3aWR0aCAqIDAuMik7XG4gICAgY29uc3QgcmlnaHRNYXJnaW4gPSBpc05hcnJvdyA/IDI0IDogTWF0aC5taW4oMzMwLCB3aWR0aCAqIDAuMjYpO1xuICAgIGNvbnN0IHRvcE1hcmdpbiA9IGlzTmFycm93ID8gNTQgOiA3NDtcbiAgICBjb25zdCBib3R0b21NYXJnaW4gPSBpc05hcnJvdyA/IDU2IDogODI7XG5cbiAgICBjb25zdCBhdmFpbFcgPSBNYXRoLm1heCgyODAsIHdpZHRoIC0gbGVmdE1hcmdpbiAtIHJpZ2h0TWFyZ2luKTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgyMDAsIGhlaWdodCAtIHRvcE1hcmdpbiAtIGJvdHRvbU1hcmdpbik7XG5cbiAgICAvLyBUb3RhbCBpc29tZXRyaWMgZGlhbW9uZCBib3VuZGluZyBib3ggaXMgKChHUklEX0NPTFMgKyBHUklEX1JPV1MpIC8gMikgKiB0aWxlVyB3aWRlXG4gICAgLy8gYW5kICgoR1JJRF9DT0xTICsgR1JJRF9ST1dTKSAvIDIpICogdGlsZUggdGFsbC5cbiAgICBjb25zdCBzcGFuVW5pdHMgPSAoR1JJRF9DT0xTICsgR1JJRF9ST1dTKSAqIDAuNTsgLy8gNS41XG4gICAgY29uc3QgbWF4VGlsZVcgPSBhdmFpbFcgLyAoc3BhblVuaXRzICsgMC41NSk7XG4gICAgY29uc3QgbWF4VGlsZUggPSBhdmFpbEggLyAoc3BhblVuaXRzICsgMC44NSk7XG4gICAgdGhpcy50aWxlVyA9IE1hdGgubWF4KDU4LCBNYXRoLm1pbigxMzgsIE1hdGgubWluKG1heFRpbGVXLCBtYXhUaWxlSCAqIDIpKSk7XG4gICAgdGhpcy50aWxlSCA9IHRoaXMudGlsZVcgKiAwLjU7XG5cbiAgICBjb25zdCBjZW50ZXJYID0gbGVmdE1hcmdpbiArIGF2YWlsVyAqIDAuNTtcbiAgICBjb25zdCBjZW50ZXJZID0gdG9wTWFyZ2luICsgYXZhaWxIICogMC41O1xuXG4gICAgLy8gT2Zmc2V0IHNvIHRoZSBjZW50ZXIgb2YgdGhlIDZ4NSBncmlkIChjb2w9Mi41LCByb3c9Mi4wKSBzaXRzIHNxdWFyZWx5IGF0IChjZW50ZXJYLCBjZW50ZXJZKVxuICAgIGNvbnN0IGNlbnRlcklzb1ggPSAoMi41IC0gMi4wKSAqICh0aGlzLnRpbGVXICogMC41KTtcbiAgICBjb25zdCBjZW50ZXJJc29ZID0gKDIuNSArIDIuMCkgKiAodGhpcy50aWxlSCAqIDAuNSk7XG4gICAgdGhpcy5vcmlnaW5YID0gY2VudGVyWCAtIGNlbnRlcklzb1g7XG4gICAgdGhpcy5vcmlnaW5ZID0gY2VudGVyWSAtIGNlbnRlcklzb1k7XG5cbiAgICB0aGlzLnJlZnJlc2hNYXAoZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSBncmlkVG9TY3JlZW4oY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5vcmlnaW5YICsgKGNvbCAtIHJvdykgKiAodGhpcy50aWxlVyAqIDAuNSksXG4gICAgICB5OiB0aGlzLm9yaWdpblkgKyAoY29sICsgcm93KSAqICh0aGlzLnRpbGVIICogMC41KSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBwaWNrUGFyY2VsQXQocHg6IG51bWJlciwgcHk6IG51bWJlcik6IERpc3RyaWN0UGFyY2VsIHwgbnVsbCB7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgZHggPSBweCAtIHRoaXMub3JpZ2luWDtcbiAgICBjb25zdCBkeSA9IHB5IC0gdGhpcy5vcmlnaW5ZO1xuICAgIGNvbnN0IGhhbGZXID0gdGhpcy50aWxlVyAqIDAuNTtcbiAgICBjb25zdCBoYWxmSCA9IHRoaXMudGlsZUggKiAwLjU7XG4gICAgY29uc3QgY29sID0gTWF0aC5yb3VuZCgoZHggLyBoYWxmVyArIGR5IC8gaGFsZkgpICogMC41KTtcbiAgICBjb25zdCByb3cgPSBNYXRoLnJvdW5kKChkeSAvIGhhbGZIIC0gZHggLyBoYWxmVykgKiAwLjUpO1xuXG4gICAgaWYgKGNvbCA8IDAgfHwgY29sID49IEdSSURfQ09MUyB8fCByb3cgPCAwIHx8IHJvdyA+PSBHUklEX1JPV1MpIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcy5zaW0ucGFyY2Vscy5maW5kKChwKSA9PiBwLmNvbCA9PT0gY29sICYmIHAucm93ID09PSByb3cpID8/IG51bGw7XG4gIH1cblxuICBwdWJsaWMgcmVmcmVzaE1hcChhbmltYXRlTmV3OiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNpbSB8fCAhdGhpcy5vdmVybGF5R2Z4KSByZXR1cm47XG5cbiAgICB0aGlzLm92ZXJsYXlHZnguY2xlYXIoKTtcbiAgICB0aGlzLmNvcnJpZG9yR2Z4LmNsZWFyKCk7XG5cbiAgICBjb25zdCBpc0hpZ2h3YXkgPSB0aGlzLnNpbS5wb2xpY2llcy5pbmZyYXN0cnVjdHVyZSA9PT0gJ2hpZ2h3YXknO1xuICAgIGNvbnN0IGhpZ2h3YXlCdWlsdCA9IGlzSGlnaHdheSAmJiB0aGlzLnNpbS55ZWFyID49IDE5NTY7XG5cbiAgICAvLyAxLiBEcmF3IElzb21ldHJpYyBCYXNlICYgT3ZlcmxheSBEaWFtb25kIFBsYXRlc1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnNpbS5wYXJjZWxzKSB7XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb1NjcmVlbihwLmNvbCwgcC5yb3cpO1xuICAgICAgY29uc3QgeyBmaWxsLCBhbHBoYSwgc3Ryb2tlLCBoYXRjaGVkIH0gPSB0aGlzLmdldFBhcmNlbE92ZXJsYXlTdHlsZShwKTtcbiAgICAgIHRoaXMuZHJhd0RpYW1vbmQodGhpcy5vdmVybGF5R2Z4LCBwb3MueCwgcG9zLnksIHRoaXMudGlsZVcgKiAwLjk2LCB0aGlzLnRpbGVIICogMC45NiwgZmlsbCwgYWxwaGEsIHN0cm9rZSwgaGF0Y2hlZCk7XG5cbiAgICAgIC8vIFVwZGF0ZSBvciBjcmVhdGUgc3ByaXRlIGZvciBkZXZlbG9wZWQgcGFyY2Vsc1xuICAgICAgY29uc3QgdGV4S2V5ID0gdGhpcy5nZXRQYXJjZWxUZXh0dXJlS2V5KHAsIGlzSGlnaHdheSwgaGlnaHdheUJ1aWx0KTtcbiAgICAgIGxldCBzcHIgPSB0aGlzLnBhcmNlbFNwcml0ZXMuZ2V0KHAuaWQpO1xuXG4gICAgICBpZiAodGV4S2V5KSB7XG4gICAgICAgIGNvbnN0IGRlcHRoID0gNiArIChwLmNvbCArIHAucm93KTtcbiAgICAgICAgY29uc3QgdGFyZ2V0U2NhbGUgPSAodGhpcy50aWxlVyAqIDAuOTIpIC8gMjU2O1xuICAgICAgICBpZiAoIXNwcikge1xuICAgICAgICAgIHNwciA9IHRoaXMuYWRkLmltYWdlKHBvcy54LCBwb3MueSAtIHRoaXMudGlsZUggKiAwLjEyLCB0ZXhLZXkpLnNldE9yaWdpbigwLjUsIDAuNTgpLnNldERlcHRoKGRlcHRoKTtcbiAgICAgICAgICB0aGlzLnBhcmNlbFNwcml0ZXMuc2V0KHAuaWQsIHNwcik7XG4gICAgICAgICAgaWYgKGFuaW1hdGVOZXcpIHtcbiAgICAgICAgICAgIHNwci5zZXRTY2FsZSh0YXJnZXRTY2FsZSAqIDAuNjUpLnNldEFscGhhKDAuMik7XG4gICAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgICB0YXJnZXRzOiBzcHIsXG4gICAgICAgICAgICAgIHNjYWxlWDogdGFyZ2V0U2NhbGUsXG4gICAgICAgICAgICAgIHNjYWxlWTogdGFyZ2V0U2NhbGUsXG4gICAgICAgICAgICAgIGFscGhhOiAxLFxuICAgICAgICAgICAgICBkdXJhdGlvbjogMjQwLFxuICAgICAgICAgICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzcHIuc2V0U2NhbGUodGFyZ2V0U2NhbGUpLnNldEFscGhhKDEpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpZiAoc3ByLnRleHR1cmUua2V5ICE9PSB0ZXhLZXkpIHtcbiAgICAgICAgICAgIHNwci5zZXRUZXh0dXJlKHRleEtleSk7XG4gICAgICAgICAgICBpZiAoYW5pbWF0ZU5ldykge1xuICAgICAgICAgICAgICBzcHIuc2V0U2NhbGUodGFyZ2V0U2NhbGUgKiAwLjc4KTtcbiAgICAgICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgICAgICB0YXJnZXRzOiBzcHIsXG4gICAgICAgICAgICAgICAgc2NhbGVYOiB0YXJnZXRTY2FsZSxcbiAgICAgICAgICAgICAgICBzY2FsZVk6IHRhcmdldFNjYWxlLFxuICAgICAgICAgICAgICAgIGR1cmF0aW9uOiAyMDAsXG4gICAgICAgICAgICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc3ByLnNldFNjYWxlKHRhcmdldFNjYWxlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgc3ByLnNldFNjYWxlKHRhcmdldFNjYWxlKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgc3ByLnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSAtIHRoaXMudGlsZUggKiAwLjEyKS5zZXREZXB0aChkZXB0aCkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFN1YnRsZSB0aW50IGN1ZSBvbiBiaXNlY3RlZC9yZWRsaW5lZCBibG9ja3Mgd2hlbiBpbnNwZWN0aW5nIHJlZGxpbmluZy93ZWFsdGhcbiAgICAgICAgaWYgKHRoaXMub3ZlcmxheU1vZGUgPT09ICdyZWRsaW5pbmcnICYmIHAuaG9sY0dyYWRlID09PSAnRCcpIHtcbiAgICAgICAgICBzcHIuc2V0QWxwaGEoMC44Mik7XG4gICAgICAgIH0gZWxzZSBpZiAocC5pc0Jpc2VjdGVkQnlIaWdod2F5ICYmIHRoaXMub3ZlcmxheU1vZGUgPT09ICdpbmZyYXN0cnVjdHVyZScpIHtcbiAgICAgICAgICBzcHIuc2V0QWxwaGEoMC43Nik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgc3ByLnNldEFscGhhKDEpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHNwcikge1xuICAgICAgICBzcHIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9XG5cbiAgICAgIC8vIENvbmNpc2Ugb3ZlcmxheSBiYWRnZSBsYWJlbCAoSE9MQyBHcmFkZSBvciBFcXVpdHkgJGspXG4gICAgICB0aGlzLnVwZGF0ZVBhcmNlbExhYmVsKHAsIHBvcy54LCBwb3MueSk7XG4gICAgfVxuXG4gICAgLy8gMi4gRHJhdyBJbmZyYXN0cnVjdHVyZSBDb3JyaWRvcnMgKFRyYW5zaXQgUmFpbCBMaW5lIHZzIDE5NTYgSW50ZXJzdGF0ZSBIaWdod2F5KVxuICAgIHRoaXMuZHJhd0luZnJhc3RydWN0dXJlQ29ycmlkb3JzKGlzSGlnaHdheSwgaGlnaHdheUJ1aWx0KTtcblxuICAgIC8vIDMuIERyYXcgSG92ZXIgJiBTZWxlY3Rpb24gUmV0aWNsZVxuICAgIHRoaXMuZHJhd1JldGljbGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0UGFyY2VsVGV4dHVyZUtleShcbiAgICBwOiBEaXN0cmljdFBhcmNlbCxcbiAgICBpc0hpZ2h3YXk6IGJvb2xlYW4sXG4gICAgaGlnaHdheUJ1aWx0OiBib29sZWFuXG4gICk6IHN0cmluZyB8IG51bGwge1xuICAgIGlmIChpc0hpZ2h3YXkgJiYgaGlnaHdheUJ1aWx0ICYmIHAuaGFzSGlnaHdheUludGVyY2hhbmdlKSB7XG4gICAgICByZXR1cm4gJ3Nwcl9oaWdod2F5JztcbiAgICB9XG4gICAgaWYgKCFpc0hpZ2h3YXkgJiYgcC5oYXNUcmFuc2l0U3RhdGlvbiAmJiBwLnpvbmUgIT09ICdkb3dudG93bicpIHtcbiAgICAgIHJldHVybiAnc3ByX3RyYW5zaXQnO1xuICAgIH1cbiAgICBzd2l0Y2ggKHAuem9uZSkge1xuICAgICAgY2FzZSAnZG93bnRvd24nOlxuICAgICAgICByZXR1cm4gJ3Nwcl9kb3dudG93bic7XG4gICAgICBjYXNlICdpbm5lcl9yaW5nJzpcbiAgICAgICAgcmV0dXJuICdzcHJfaW5uZXJfcmluZyc7XG4gICAgICBjYXNlICdzdWJ1cmJhbic6XG4gICAgICAgIHJldHVybiAnc3ByX3N1YnVyYmFuJztcbiAgICAgIGNhc2UgJ2NvbW1lcmNpYWwnOlxuICAgICAgICByZXR1cm4gJ3Nwcl9jb21tZXJjaWFsJztcbiAgICAgIGNhc2UgJ3VuZGV2ZWxvcGVkJzpcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0UGFyY2VsT3ZlcmxheVN0eWxlKHA6IERpc3RyaWN0UGFyY2VsKToge1xuICAgIGZpbGw6IG51bWJlcjtcbiAgICBhbHBoYTogbnVtYmVyO1xuICAgIHN0cm9rZTogbnVtYmVyO1xuICAgIGhhdGNoZWQ6IGJvb2xlYW47XG4gIH0ge1xuICAgIGlmICh0aGlzLm92ZXJsYXlNb2RlID09PSAnem9uaW5nJykge1xuICAgICAgc3dpdGNoIChwLnpvbmUpIHtcbiAgICAgICAgY2FzZSAnZG93bnRvd24nOlxuICAgICAgICAgIHJldHVybiB7IGZpbGw6IDB4MjM2NDc3LCBhbHBoYTogMC4zMiwgc3Ryb2tlOiAweDFiMmQzZSwgaGF0Y2hlZDogZmFsc2UgfTtcbiAgICAgICAgY2FzZSAnaW5uZXJfcmluZyc6XG4gICAgICAgICAgcmV0dXJuIHsgZmlsbDogMHhjNDU3MzUsIGFscGhhOiAwLjI4LCBzdHJva2U6IDB4NWMyYjFhLCBoYXRjaGVkOiBmYWxzZSB9O1xuICAgICAgICBjYXNlICdzdWJ1cmJhbic6XG4gICAgICAgICAgcmV0dXJuIHsgZmlsbDogMHg2MjkyNjAsIGFscGhhOiAwLjI4LCBzdHJva2U6IDB4MmM0YjJiLCBoYXRjaGVkOiBmYWxzZSB9O1xuICAgICAgICBjYXNlICdjb21tZXJjaWFsJzpcbiAgICAgICAgICByZXR1cm4geyBmaWxsOiAweGQ0OWIyYSwgYWxwaGE6IDAuMzIsIHN0cm9rZTogMHg2ZTRmMTIsIGhhdGNoZWQ6IGZhbHNlIH07XG4gICAgICAgIGNhc2UgJ3VuZGV2ZWxvcGVkJzpcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICByZXR1cm4geyBmaWxsOiAweGU2ZGVjYiwgYWxwaGE6IDAuMjIsIHN0cm9rZTogMHg3YjhjOTksIGhhdGNoZWQ6IGZhbHNlIH07XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMub3ZlcmxheU1vZGUgPT09ICdyZWRsaW5pbmcnKSB7XG4gICAgICBzd2l0Y2ggKHAuaG9sY0dyYWRlKSB7XG4gICAgICAgIGNhc2UgJ0EnOlxuICAgICAgICAgIHJldHVybiB7IGZpbGw6IDB4MmU4YjU3LCBhbHBoYTogMC4zOCwgc3Ryb2tlOiAweDFiNTQzNSwgaGF0Y2hlZDogZmFsc2UgfTtcbiAgICAgICAgY2FzZSAnQic6XG4gICAgICAgICAgcmV0dXJuIHsgZmlsbDogMHgyYTdhYjAsIGFscGhhOiAwLjM0LCBzdHJva2U6IDB4MTg0YjZlLCBoYXRjaGVkOiBmYWxzZSB9O1xuICAgICAgICBjYXNlICdDJzpcbiAgICAgICAgICByZXR1cm4geyBmaWxsOiAweGQ5YTgzNCwgYWxwaGE6IDAuMzgsIHN0cm9rZTogMHg3ZDVkMTQsIGhhdGNoZWQ6IGZhbHNlIH07XG4gICAgICAgIGNhc2UgJ0QnOlxuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIHJldHVybiB7IGZpbGw6IDB4YjgzMjMyLCBhbHBoYTogMC40NCwgc3Ryb2tlOiAweDdjMTUxNSwgaGF0Y2hlZDogdHJ1ZSB9O1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLm92ZXJsYXlNb2RlID09PSAnaW5mcmFzdHJ1Y3R1cmUnKSB7XG4gICAgICBjb25zdCBpc0hpZ2h3YXkgPSB0aGlzLnNpbS5wb2xpY2llcy5pbmZyYXN0cnVjdHVyZSA9PT0gJ2hpZ2h3YXknO1xuICAgICAgaWYgKHAuaXNCaXNlY3RlZEJ5SGlnaHdheSkge1xuICAgICAgICByZXR1cm4geyBmaWxsOiAweGM5MzQyNCwgYWxwaGE6IDAuNSwgc3Ryb2tlOiAweDdhMTIwYSwgaGF0Y2hlZDogdHJ1ZSB9O1xuICAgICAgfVxuICAgICAgaWYgKCFpc0hpZ2h3YXkgJiYgKHAuaGFzVHJhbnNpdFN0YXRpb24gfHwgcC5pc0NvcnJpZG9yIHx8IHAuY29sID09PSAyKSkge1xuICAgICAgICByZXR1cm4geyBmaWxsOiAweDFkNjRhYiwgYWxwaGE6IDAuMzQsIHN0cm9rZTogMHgxMDNiNjYsIGhhdGNoZWQ6IGZhbHNlIH07XG4gICAgICB9XG4gICAgICBpZiAoaXNIaWdod2F5ICYmIHAuaXNDb3JyaWRvcikge1xuICAgICAgICByZXR1cm4geyBmaWxsOiAweGQ5NWIyYiwgYWxwaGE6IDAuMzYsIHN0cm9rZTogMHg3ZDJjMTAsIGhhdGNoZWQ6IGZhbHNlIH07XG4gICAgICB9XG4gICAgICByZXR1cm4geyBmaWxsOiAweGRjZDRjMCwgYWxwaGE6IDAuMTYsIHN0cm9rZTogMHg3YjhjOTksIGhhdGNoZWQ6IGZhbHNlIH07XG4gICAgfVxuXG4gICAgLy8gJ3dlYWx0aCcgaGVhdG1hcCAoJDRrIC0+ICQ2MGspXG4gICAgY29uc3QgdCA9IFBoYXNlci5NYXRoLkNsYW1wKChwLmhvbWVFcXVpdHkgLSA2KSAvIDQ0LCAwLCAxKTtcbiAgICBjb25zdCBmaWxsID1cbiAgICAgIHQgPCAwLjI1XG4gICAgICAgID8gMHhiODQwMzJcbiAgICAgICAgOiB0IDwgMC41XG4gICAgICAgICAgPyAweGQ5OGEzNlxuICAgICAgICAgIDogdCA8IDAuNzVcbiAgICAgICAgICAgID8gMHg3OGE4NjNcbiAgICAgICAgICAgIDogMHgxZjdhNWM7XG4gICAgcmV0dXJuIHsgZmlsbCwgYWxwaGE6IDAuNDQsIHN0cm9rZTogMHgxYjJkM2UsIGhhdGNoZWQ6IGZhbHNlIH07XG4gIH1cblxuICBwcml2YXRlIGRyYXdEaWFtb25kKFxuICAgIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIGN4OiBudW1iZXIsXG4gICAgY3k6IG51bWJlcixcbiAgICB3OiBudW1iZXIsXG4gICAgaDogbnVtYmVyLFxuICAgIGZpbGxDb2xvcjogbnVtYmVyLFxuICAgIGZpbGxBbHBoYTogbnVtYmVyLFxuICAgIHN0cm9rZUNvbG9yOiBudW1iZXIsXG4gICAgaGF0Y2hlZDogYm9vbGVhblxuICApOiB2b2lkIHtcbiAgICBjb25zdCBodyA9IHcgKiAwLjU7XG4gICAgY29uc3QgaGggPSBoICogMC41O1xuXG4gICAgZ2Z4LmZpbGxTdHlsZShmaWxsQ29sb3IsIGZpbGxBbHBoYSk7XG4gICAgZ2Z4LmJlZ2luUGF0aCgpO1xuICAgIGdmeC5tb3ZlVG8oY3gsIGN5IC0gaGgpO1xuICAgIGdmeC5saW5lVG8oY3ggKyBodywgY3kpO1xuICAgIGdmeC5saW5lVG8oY3gsIGN5ICsgaGgpO1xuICAgIGdmeC5saW5lVG8oY3ggLSBodywgY3kpO1xuICAgIGdmeC5jbG9zZVBhdGgoKTtcbiAgICBnZnguZmlsbFBhdGgoKTtcblxuICAgIC8vIFJlZGxpbmluZyAvIERpc3BsYWNlbWVudCBkaWFnb25hbCBhcmNoaXRlY3R1cmFsIGhhdGNoaW5nXG4gICAgaWYgKGhhdGNoZWQpIHtcbiAgICAgIGdmeC5saW5lU3R5bGUoMS40LCBzdHJva2VDb2xvciwgMC41NSk7XG4gICAgICBmb3IgKGxldCBzdGVwID0gLTI7IHN0ZXAgPD0gMjsgc3RlcCsrKSB7XG4gICAgICAgIGNvbnN0IGZyYWMgPSBzdGVwICogMC4yMjtcbiAgICAgICAgY29uc3QgeDEgPSBjeCArIGZyYWMgKiBodyAtIGh3ICogMC4zODtcbiAgICAgICAgY29uc3QgeTEgPSBjeSAtIGhoICogMC4zOCArIE1hdGguYWJzKGZyYWMpICogaGggKiAwLjI7XG4gICAgICAgIGNvbnN0IHgyID0gY3ggKyBmcmFjICogaHcgKyBodyAqIDAuMzg7XG4gICAgICAgIGNvbnN0IHkyID0gY3kgKyBoaCAqIDAuMzggLSBNYXRoLmFicyhmcmFjKSAqIGhoICogMC4yO1xuICAgICAgICBnZngubGluZUJldHdlZW4oeDEsIHkxLCB4MiwgeTIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGdmeC5saW5lU3R5bGUoMS4yNSwgc3Ryb2tlQ29sb3IsIDAuNTgpO1xuICAgIGdmeC5iZWdpblBhdGgoKTtcbiAgICBnZngubW92ZVRvKGN4LCBjeSAtIGhoKTtcbiAgICBnZngubGluZVRvKGN4ICsgaHcsIGN5KTtcbiAgICBnZngubGluZVRvKGN4LCBjeSArIGhoKTtcbiAgICBnZngubGluZVRvKGN4IC0gaHcsIGN5KTtcbiAgICBnZnguY2xvc2VQYXRoKCk7XG4gICAgZ2Z4LnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0luZnJhc3RydWN0dXJlQ29ycmlkb3JzKGlzSGlnaHdheTogYm9vbGVhbiwgaGlnaHdheUJ1aWx0OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5jb3JyaWRvckdmeC5zZXREZXB0aCh0aGlzLm92ZXJsYXlNb2RlID09PSAnaW5mcmFzdHJ1Y3R1cmUnID8gMTYgOiA0KTtcbiAgICBjb25zdCBld1N0YXJ0ID0gdGhpcy5ncmlkVG9TY3JlZW4oMCwgMik7XG4gICAgY29uc3QgZXdFbmQgPSB0aGlzLmdyaWRUb1NjcmVlbihHUklEX0NPTFMgLSAxLCAyKTtcbiAgICBjb25zdCBuc1N0YXJ0ID0gdGhpcy5ncmlkVG9TY3JlZW4oMiwgMCk7XG4gICAgY29uc3QgbnNFbmQgPSB0aGlzLmdyaWRUb1NjcmVlbigyLCBHUklEX1JPV1MgLSAxKTtcblxuICAgIGlmICghaXNIaWdod2F5KSB7XG4gICAgICAvLyBDb2JhbHQtQmx1ZSBQdWJsaWMgVHJhbnNpdCBDb21tdXRlciBSYWlsIExpbmVcbiAgICAgIHRoaXMuY29ycmlkb3JHZngubGluZVN0eWxlKDUsIDB4MWQ2NGFiLCAwLjgyKTtcbiAgICAgIHRoaXMuY29ycmlkb3JHZngubGluZUJldHdlZW4oZXdTdGFydC54LCBld1N0YXJ0LnksIGV3RW5kLngsIGV3RW5kLnkpO1xuICAgICAgdGhpcy5jb3JyaWRvckdmeC5saW5lQmV0d2Vlbihuc1N0YXJ0LngsIG5zU3RhcnQueSwgbnNFbmQueCwgbnNFbmQueSk7XG5cbiAgICAgIC8vIElubmVyIHdoaXRlIHJhaWwgY2VudGVyIHN0cmlwZVxuICAgICAgdGhpcy5jb3JyaWRvckdmeC5saW5lU3R5bGUoMS41LCAweGY1ZWZlMiwgMC45KTtcbiAgICAgIHRoaXMuY29ycmlkb3JHZngubGluZUJldHdlZW4oZXdTdGFydC54LCBld1N0YXJ0LnksIGV3RW5kLngsIGV3RW5kLnkpO1xuICAgICAgdGhpcy5jb3JyaWRvckdmeC5saW5lQmV0d2Vlbihuc1N0YXJ0LngsIG5zU3RhcnQueSwgbnNFbmQueCwgbnNFbmQueSk7XG5cbiAgICAgIC8vIFN0YXRpb24gbm9kZXNcbiAgICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnNpbS5wYXJjZWxzKSB7XG4gICAgICAgIGlmIChwLmhhc1RyYW5zaXRTdGF0aW9uKSB7XG4gICAgICAgICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9TY3JlZW4ocC5jb2wsIHAucm93KTtcbiAgICAgICAgICB0aGlzLmNvcnJpZG9yR2Z4LmZpbGxTdHlsZSgweGY1ZWZlMiwgMSk7XG4gICAgICAgICAgdGhpcy5jb3JyaWRvckdmeC5maWxsQ2lyY2xlKHBvcy54LCBwb3MueSArIHRoaXMudGlsZUggKiAwLjIyLCA1LjUpO1xuICAgICAgICAgIHRoaXMuY29ycmlkb3JHZngubGluZVN0eWxlKDIuMiwgMHgxZDY0YWIsIDEpO1xuICAgICAgICAgIHRoaXMuY29ycmlkb3JHZnguc3Ryb2tlQ2lyY2xlKHBvcy54LCBwb3MueSArIHRoaXMudGlsZUggKiAwLjIyLCA1LjUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIDE5NTYgSW50ZXJzdGF0ZSBIaWdod2F5IENvcnJpZG9yIChkYXNoZWQgYmx1ZXByaW50IHBsYW4gYmVmb3JlIDE5NTYsIGZ1bGwgYm9sZCB2ZXJtaWxpb24gZXhwcmVzc3dheSBmcm9tIDE5NTYrKVxuICAgICAgY29uc3QgYWxwaGEgPSBoaWdod2F5QnVpbHQgPyAwLjkgOiAwLjQ1O1xuICAgICAgY29uc3QgbGluZVcgPSBoaWdod2F5QnVpbHQgPyA3IDogNDtcbiAgICAgIHRoaXMuY29ycmlkb3JHZngubGluZVN0eWxlKGxpbmVXLCAweGQ0NDYyNywgYWxwaGEpO1xuICAgICAgdGhpcy5jb3JyaWRvckdmeC5saW5lQmV0d2Vlbihld1N0YXJ0LngsIGV3U3RhcnQueSwgZXdFbmQueCwgZXdFbmQueSk7XG4gICAgICB0aGlzLmNvcnJpZG9yR2Z4LmxpbmVCZXR3ZWVuKG5zU3RhcnQueCwgbnNTdGFydC55LCBuc0VuZC54LCBuc0VuZC55KTtcblxuICAgICAgLy8gQ2VudGVyIGFzcGhhbHQgbGFuZSBzdHJpcGVcbiAgICAgIHRoaXMuY29ycmlkb3JHZngubGluZVN0eWxlKDEuNSwgMHhmN2U3YzgsIGFscGhhKTtcbiAgICAgIHRoaXMuY29ycmlkb3JHZngubGluZUJldHdlZW4oZXdTdGFydC54LCBld1N0YXJ0LnksIGV3RW5kLngsIGV3RW5kLnkpO1xuICAgICAgdGhpcy5jb3JyaWRvckdmeC5saW5lQmV0d2Vlbihuc1N0YXJ0LngsIG5zU3RhcnQueSwgbnNFbmQueCwgbnNFbmQueSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQYXJjZWxMYWJlbChwOiBEaXN0cmljdFBhcmNlbCwgeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBsZXQgdHh0ID0gdGhpcy5wYXJjZWxMYWJlbHMuZ2V0KHAuaWQpO1xuICAgIGxldCBsYWJlbFN0ciA9ICcnO1xuICAgIGxldCBiZ0NvbG9yID0gJ3JnYmEoMjcsNDUsNjIsMC44MiknO1xuXG4gICAgaWYgKHRoaXMub3ZlcmxheU1vZGUgPT09ICdyZWRsaW5pbmcnKSB7XG4gICAgICBsYWJlbFN0ciA9IHAuaG9sY0dyYWRlID09PSAnRCcgPyAnRCBcdTAwQjcgUkVETElORUQnIDogYEdSQURFICR7cC5ob2xjR3JhZGV9YDtcbiAgICAgIGJnQ29sb3IgPSBwLmhvbGNHcmFkZSA9PT0gJ0QnID8gJ3JnYmEoMTU1LDI4LDI4LDAuOTIpJyA6ICdyZ2JhKDI3LDQ1LDYyLDAuODIpJztcbiAgICB9IGVsc2UgaWYgKHRoaXMub3ZlcmxheU1vZGUgPT09ICd3ZWFsdGgnKSB7XG4gICAgICBsYWJlbFN0ciA9IGAkJHtwLmhvbWVFcXVpdHkudG9GaXhlZCgwKX1rYDtcbiAgICAgIGJnQ29sb3IgPSBwLmhvbWVFcXVpdHkgPCAxNSA/ICdyZ2JhKDE1NSw0NCwzMiwwLjkpJyA6ICdyZ2JhKDI2LDg0LDYyLDAuODgpJztcbiAgICB9IGVsc2UgaWYgKHRoaXMub3ZlcmxheU1vZGUgPT09ICdpbmZyYXN0cnVjdHVyZScgJiYgcC5pc0Jpc2VjdGVkQnlIaWdod2F5KSB7XG4gICAgICBsYWJlbFN0ciA9ICdCSVNFQ1RFRCc7XG4gICAgICBiZ0NvbG9yID0gJ3JnYmEoMTcwLDM0LDIwLDAuOTQpJztcbiAgICB9XG5cbiAgICBpZiAoIWxhYmVsU3RyKSB7XG4gICAgICBpZiAodHh0KSB0eHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKCF0eHQpIHtcbiAgICAgIHR4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KHgsIHkgKyB0aGlzLnRpbGVIICogMC4yOCwgbGFiZWxTdHIsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZjVlZmUyJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IGJnQ29sb3IsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA0LCB5OiAxIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgyMik7XG4gICAgICB0aGlzLnBhcmNlbExhYmVscy5zZXQocC5pZCwgdHh0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdHh0XG4gICAgICAgIC5zZXRUZXh0KGxhYmVsU3RyKVxuICAgICAgICAuc2V0QmFja2dyb3VuZENvbG9yKGJnQ29sb3IpXG4gICAgICAgIC5zZXRQb3NpdGlvbih4LCB5ICsgdGhpcy50aWxlSCAqIDAuMjgpXG4gICAgICAgIC5zZXRWaXNpYmxlKHRydWUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JldGljbGUoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnJldGljbGVHZnggfHwgIXRoaXMuc2ltKSByZXR1cm47XG4gICAgdGhpcy5yZXRpY2xlR2Z4LmNsZWFyKCk7XG5cbiAgICBpZiAodGhpcy5ob3ZlcmVkUGFyY2VsSWQgJiYgdGhpcy5ob3ZlcmVkUGFyY2VsSWQgIT09IHRoaXMuc2VsZWN0ZWRQYXJjZWxJZCkge1xuICAgICAgY29uc3QgaHAgPSB0aGlzLnNpbS5wYXJjZWxzLmZpbmQoKHApID0+IHAuaWQgPT09IHRoaXMuaG92ZXJlZFBhcmNlbElkKTtcbiAgICAgIGlmIChocCkge1xuICAgICAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb1NjcmVlbihocC5jb2wsIGhwLnJvdyk7XG4gICAgICAgIHRoaXMuZHJhd0RpYW1vbmQoXG4gICAgICAgICAgdGhpcy5yZXRpY2xlR2Z4LFxuICAgICAgICAgIHBvcy54LFxuICAgICAgICAgIHBvcy55LFxuICAgICAgICAgIHRoaXMudGlsZVcgKiAwLjk5LFxuICAgICAgICAgIHRoaXMudGlsZUggKiAwLjk5LFxuICAgICAgICAgIDB4ZmZmZmZmLFxuICAgICAgICAgIDAuMTIsXG4gICAgICAgICAgMHgxYjJkM2UsXG4gICAgICAgICAgZmFsc2VcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zZWxlY3RlZFBhcmNlbElkKSB7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuc2ltLnBhcmNlbHMuZmluZCgocCkgPT4gcC5pZCA9PT0gdGhpcy5zZWxlY3RlZFBhcmNlbElkKTtcbiAgICAgIGlmIChzcCkge1xuICAgICAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb1NjcmVlbihzcC5jb2wsIHNwLnJvdyk7XG4gICAgICAgIGNvbnN0IGh3ID0gdGhpcy50aWxlVyAqIDAuNTE7XG4gICAgICAgIGNvbnN0IGhoID0gdGhpcy50aWxlSCAqIDAuNTE7XG4gICAgICAgIHRoaXMucmV0aWNsZUdmeC5saW5lU3R5bGUoMywgMHgxYjJkM2UsIDAuOTUpO1xuICAgICAgICB0aGlzLnJldGljbGVHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMucmV0aWNsZUdmeC5tb3ZlVG8ocG9zLngsIHBvcy55IC0gaGgpO1xuICAgICAgICB0aGlzLnJldGljbGVHZngubGluZVRvKHBvcy54ICsgaHcsIHBvcy55KTtcbiAgICAgICAgdGhpcy5yZXRpY2xlR2Z4LmxpbmVUbyhwb3MueCwgcG9zLnkgKyBoaCk7XG4gICAgICAgIHRoaXMucmV0aWNsZUdmeC5saW5lVG8ocG9zLnggLSBodywgcG9zLnkpO1xuICAgICAgICB0aGlzLnJldGljbGVHZnguY2xvc2VQYXRoKCk7XG4gICAgICAgIHRoaXMucmV0aWNsZUdmeC5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNpbSB8fCAhdGhpcy52ZWhpY2xlR2Z4KSByZXR1cm47XG5cbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIGRlbHRhIC8gMTAwMCk7XG4gICAgdGhpcy52ZWhpY2xlR2Z4LmNsZWFyKCk7XG5cbiAgICBjb25zdCBpc0hpZ2h3YXkgPSB0aGlzLnNpbS5wb2xpY2llcy5pbmZyYXN0cnVjdHVyZSA9PT0gJ2hpZ2h3YXknO1xuICAgIGNvbnN0IGV3U3RhcnQgPSB0aGlzLmdyaWRUb1NjcmVlbigwLCAyKTtcbiAgICBjb25zdCBld0VuZCA9IHRoaXMuZ3JpZFRvU2NyZWVuKEdSSURfQ09MUyAtIDEsIDIpO1xuICAgIGNvbnN0IG5zU3RhcnQgPSB0aGlzLmdyaWRUb1NjcmVlbigyLCAwKTtcbiAgICBjb25zdCBuc0VuZCA9IHRoaXMuZ3JpZFRvU2NyZWVuKDIsIEdSSURfUk9XUyAtIDEpO1xuXG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMudmVoaWNsZXMpIHtcbiAgICAgIHYudCArPSB2LnNwZWVkICogdi5kaXIgKiBkdCAqIChpc0hpZ2h3YXkgPyAxLjQ1IDogMC45NSk7XG4gICAgICBpZiAodi50ID4gMSkge1xuICAgICAgICB2LnQgPSAxO1xuICAgICAgICB2LmRpciA9IC0xO1xuICAgICAgfSBlbHNlIGlmICh2LnQgPCAwKSB7XG4gICAgICAgIHYudCA9IDA7XG4gICAgICAgIHYuZGlyID0gMTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgcDEgPSB2LmJyYW5jaCA9PT0gJ2V3JyA/IGV3U3RhcnQgOiBuc1N0YXJ0O1xuICAgICAgY29uc3QgcDIgPSB2LmJyYW5jaCA9PT0gJ2V3JyA/IGV3RW5kIDogbnNFbmQ7XG4gICAgICBjb25zdCB2eCA9IFBoYXNlci5NYXRoLkxpbmVhcihwMS54LCBwMi54LCB2LnQpO1xuICAgICAgY29uc3QgdnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIocDEueSwgcDIueSwgdi50KTtcblxuICAgICAgaWYgKCFpc0hpZ2h3YXkpIHtcbiAgICAgICAgLy8gU3RyZWFtbGluZWQgc2lsdmVyLWFuZC1jb2JhbHQgY29tbXV0ZXIgcmFpbCBjYXJcbiAgICAgICAgdGhpcy52ZWhpY2xlR2Z4LmZpbGxTdHlsZSgweGY1ZWZlMiwgMSk7XG4gICAgICAgIHRoaXMudmVoaWNsZUdmeC5maWxsQ2lyY2xlKHZ4LCB2eSwgNC4yKTtcbiAgICAgICAgdGhpcy52ZWhpY2xlR2Z4LmxpbmVTdHlsZSgyLCAweDFkNjRhYiwgMSk7XG4gICAgICAgIHRoaXMudmVoaWNsZUdmeC5zdHJva2VDaXJjbGUodngsIHZ5LCA0LjIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gMTk1MHMgaGlnaHdheSBjb21tdXRlciBzZWRhbiBkb3RcbiAgICAgICAgdGhpcy52ZWhpY2xlR2Z4LmZpbGxTdHlsZSgweGQ0NDYyNywgMSk7XG4gICAgICAgIHRoaXMudmVoaWNsZUdmeC5maWxsQ2lyY2xlKHZ4LCB2eSwgMy40KTtcbiAgICAgICAgdGhpcy52ZWhpY2xlR2Z4LmxpbmVTdHlsZSgxLjIsIDB4ZjVlZmUyLCAxKTtcbiAgICAgICAgdGhpcy52ZWhpY2xlR2Z4LnN0cm9rZUNpcmNsZSh2eCwgdnksIDMuNCk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIERpc3RyaWN0UGFyY2VsLFxuICBPdmVybGF5TW9kZSxcbiAgUG9saWN5U3RhdGUsXG4gIFpvbmluZ1Rvb2wsXG59IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IEVORF9ZRUFSLCBNZXRyb1NpbXVsYXRpb24sIFNUQVJUX1lFQVIgfSBmcm9tICcuLi9zaW0vc2ltdWxhdGlvbic7XG5cbnR5cGUgQ2hhcnRUYWIgPSAnZXF1aXR5JyB8ICd2aXRhbGl0eSc7XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IE1ldHJvU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBidXM6IEV2ZW50RW1pdHRlcjtcbiAgcHJpdmF0ZSBjaGFydFRhYjogQ2hhcnRUYWIgPSAnZXF1aXR5JztcbiAgcHJpdmF0ZSBhY3RpdmVPdmVybGF5OiBPdmVybGF5TW9kZSA9ICd6b25pbmcnO1xuICBwcml2YXRlIGFjdGl2ZVRvb2w6IFpvbmluZ1Rvb2wgPSAnaW5zcGVjdCc7XG4gIHByaXZhdGUgaXNQbGF5aW5nID0gZmFsc2U7XG4gIHByaXZhdGUgc3BlZWQ6IDEgfCAyID0gMTtcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIG1vYmlsZURvc3NpZXJPcGVuID0gZmFsc2U7XG5cbiAgLy8gQ2FjaGVkIERPTSByZWZlcmVuY2VzXG4gIHByaXZhdGUgaHVkUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcm9vdCcpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBzdW1tYXJ5T3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LW92ZXJsYXknKSE7XG4gIHByaXZhdGUgcmlnaHREb3NzaWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JpZ2h0LWRvc3NpZXInKSE7XG5cbiAgcHJpdmF0ZSBlbFllYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXllYXInKSE7XG4gIHByaXZhdGUgZWxQbGF5UGF1c2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBsYXktcGF1c2UnKSE7XG4gIHByaXZhdGUgZWxTcGVlZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQnKSE7XG4gIHByaXZhdGUgZWxNdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykhO1xuICBwcml2YXRlIGVsT3ZlcmxheVRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvdmVybGF5LXRhZycpITtcbiAgcHJpdmF0ZSBlbE92ZXJsYXlMZWdlbmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3ZlcmxheS1sZWdlbmQnKSE7XG4gIHByaXZhdGUgZWxUb29sSGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b29sLWhpbnQnKSE7XG5cbiAgcHJpdmF0ZSBlbEluc3BlY3RvckNhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcGVjdG9yLWNhcmQnKSE7XG4gIHByaXZhdGUgZWxJbnNwR3JhZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1ncmFkZScpITtcbiAgcHJpdmF0ZSBlbEluc3BOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtbmFtZScpITtcbiAgcHJpdmF0ZSBlbEluc3BNZXRhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtbWV0YScpITtcbiAgcHJpdmF0ZSBlbEluc3BFcXVpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1lcXVpdHknKSE7XG4gIHByaXZhdGUgZWxJbnNwVGF4ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtdGF4JykhO1xuICBwcml2YXRlIGVsSW5zcFBvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXBvcCcpITtcbiAgcHJpdmF0ZSBlbEluc3BTdGF0dXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1zdGF0dXMnKSE7XG5cbiAgcHJpdmF0ZSBlbEtwaUdhcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdrcGktZ2FwJykhO1xuICBwcml2YXRlIGVsS3BpR2FwU3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2twaS1nYXAtc3ViJykhO1xuICBwcml2YXRlIGVsS3BpR3JhZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdrcGktZ3JhZCcpITtcbiAgcHJpdmF0ZSBlbEtwaUNvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgna3BpLWNvcmUnKSE7XG4gIHByaXZhdGUgZWxLcGlTcHJhd2wgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgna3BpLXNwcmF3bCcpITtcbiAgcHJpdmF0ZSBlbFllYXJQcm9ncmVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwteWVhci1wcm9ncmVzcycpITtcblxuICBwcml2YXRlIGVsTWlsZXN0b25lVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWlsZXN0b25lLXRpdGxlJykhO1xuICBwcml2YXRlIGVsTWlsZXN0b25lVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtaWxlc3RvbmUtdGV4dCcpITtcblxuICBwcml2YXRlIGVsQ2hhcnRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGFydC10aXRsZScpITtcbiAgcHJpdmF0ZSBlbFRyZW5kU3ZnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RyZW5kLXN2ZycpITtcblxuICBjb25zdHJ1Y3RvcihzaW06IE1ldHJvU2ltdWxhdGlvbiwgYnVzOiBFdmVudEVtaXR0ZXIpIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmJ1cyA9IGJ1cztcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnVwZGF0ZVJlc3BvbnNpdmVEcmF3ZXIoKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgKCkgPT4gdGhpcy51cGRhdGVSZXNwb25zaXZlRHJhd2VyKCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIC8vIFRpdGxlIHNjcmVlbiBidXR0b25zXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5idXMuZW1pdCgndWk6c3RhcnQnLCB7IHByZXNldDogJ2JhbGFuY2VkJyB9KTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWVxdWl0YWJsZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYnVzLmVtaXQoJ3VpOnN0YXJ0JywgeyBwcmVzZXQ6ICdlcXVpdGFibGVfdHJhbnNpdCcgfSk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1yZWRsaW5lZCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYnVzLmVtaXQoJ3VpOnN0YXJ0JywgeyBwcmVzZXQ6ICdyZWRsaW5lZF9oaWdod2F5JyB9KTtcbiAgICB9KTtcblxuICAgIC8vIFBsYXliYWNrIGNvbnRyb2xzXG4gICAgdGhpcy5lbFBsYXlQYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYnVzLmVtaXQoJ3VpOnRvZ2dsZVBsYXknKSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGVwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5idXMuZW1pdCgndWk6c3RlcFllYXInKSk7XG4gICAgdGhpcy5lbFNwZWVkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5idXMuZW1pdCgndWk6dG9nZ2xlU3BlZWQnKSk7XG4gICAgdGhpcy5lbE11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmJ1cy5lbWl0KCd1aTp0b2dnbGVNdXRlJykpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzZXQtdG9wJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5idXMuZW1pdCgndWk6cmVzZXQnLCB7fSkpO1xuXG4gICAgLy8gTW9iaWxlIHBvbGljeSBkcmF3ZXIgdG9nZ2xlXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tb2JpbGUtZG9zc2llcicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMubW9iaWxlRG9zc2llck9wZW4gPSAhdGhpcy5tb2JpbGVEb3NzaWVyT3BlbjtcbiAgICAgIHRoaXMucmlnaHREb3NzaWVyLmNsYXNzTGlzdC50b2dnbGUoJ21vYmlsZS1jb2xsYXBzZWQnLCAhdGhpcy5tb2JpbGVEb3NzaWVyT3Blbik7XG4gICAgfSk7XG5cbiAgICAvLyBPdmVybGF5IHN3aXRjaGVyIGJ1dHRvbnNcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLm92ZXJsYXktYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IG1vZGUgPSBidG4uZGF0YXNldC5vdmVybGF5IGFzIE92ZXJsYXlNb2RlO1xuICAgICAgICBpZiAobW9kZSkgdGhpcy5idXMuZW1pdCgndWk6c2V0T3ZlcmxheScsIG1vZGUpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBab25pbmcgdG9vbCBidXR0b25zXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy50b29sLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB0b29sID0gYnRuLmRhdGFzZXQudG9vbCBhcyBab25pbmdUb29sO1xuICAgICAgICBpZiAodG9vbCkgdGhpcy5idXMuZW1pdCgndWk6c2V0VG9vbCcsIHRvb2wpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBQb2xpY3kgbGV2ZXIgYnV0dG9uc1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb2wtY3JlZGl0LWVxdWl0YWJsZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+XG4gICAgICB0aGlzLmJ1cy5lbWl0KCd1aTpzZXRQb2xpY3knLCB7IGhvdXNpbmdDcmVkaXQ6ICdlcXVpdGFibGUnIH0gYXMgUGFydGlhbDxQb2xpY3lTdGF0ZT4pXG4gICAgKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9sLWNyZWRpdC1yZWRsaW5lZCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+XG4gICAgICB0aGlzLmJ1cy5lbWl0KCd1aTpzZXRQb2xpY3knLCB7IGhvdXNpbmdDcmVkaXQ6ICdyZWRsaW5lZCcgfSBhcyBQYXJ0aWFsPFBvbGljeVN0YXRlPilcbiAgICApO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb2wtdHVpdGlvbi1icm9hZCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+XG4gICAgICB0aGlzLmJ1cy5lbWl0KCd1aTpzZXRQb2xpY3knLCB7IHR1aXRpb25BY2Nlc3M6ICdicm9hZCcgfSBhcyBQYXJ0aWFsPFBvbGljeVN0YXRlPilcbiAgICApO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb2wtdHVpdGlvbi1yZXN0cmljdGVkJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT5cbiAgICAgIHRoaXMuYnVzLmVtaXQoJ3VpOnNldFBvbGljeScsIHsgdHVpdGlvbkFjY2VzczogJ3Jlc3RyaWN0ZWQnIH0gYXMgUGFydGlhbDxQb2xpY3lTdGF0ZT4pXG4gICAgKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9sLWluZnJhLXRyYW5zaXQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PlxuICAgICAgdGhpcy5idXMuZW1pdCgndWk6c2V0UG9saWN5JywgeyBpbmZyYXN0cnVjdHVyZTogJ3RyYW5zaXQnIH0gYXMgUGFydGlhbDxQb2xpY3lTdGF0ZT4pXG4gICAgKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9sLWluZnJhLWhpZ2h3YXknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PlxuICAgICAgdGhpcy5idXMuZW1pdCgndWk6c2V0UG9saWN5JywgeyBpbmZyYXN0cnVjdHVyZTogJ2hpZ2h3YXknIH0gYXMgUGFydGlhbDxQb2xpY3lTdGF0ZT4pXG4gICAgKTtcblxuICAgIC8vIENoYXJ0IHRhYnNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGFiLWVxdWl0eScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2hhcnRUYWIgPSAnZXF1aXR5JztcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YWItZXF1aXR5Jyk/LmNsYXNzTGlzdC5hZGQoJ2FjdGl2ZScpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhYi12aXRhbGl0eScpPy5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgICAgIHRoaXMucmVuZGVyQ2hhcnQoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGFiLXZpdGFsaXR5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jaGFydFRhYiA9ICd2aXRhbGl0eSc7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGFiLXZpdGFsaXR5Jyk/LmNsYXNzTGlzdC5hZGQoJ2FjdGl2ZScpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhYi1lcXVpdHknKT8uY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJyk7XG4gICAgICB0aGlzLnJlbmRlckNoYXJ0KCk7XG4gICAgfSk7XG5cbiAgICAvLyAxOTc1IFN1bW1hcnkgYnV0dG9uc1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmV0cnktZXF1aXRhYmxlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5oaWRlU3VtbWFyeSgpO1xuICAgICAgdGhpcy5idXMuZW1pdCgndWk6cmVzZXQnLCB7IHByZXNldDogJ2VxdWl0YWJsZV90cmFuc2l0JyB9KTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJldHJ5LXJlZGxpbmVkJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5oaWRlU3VtbWFyeSgpO1xuICAgICAgdGhpcy5idXMuZW1pdCgndWk6cmVzZXQnLCB7IHByZXNldDogJ3JlZGxpbmVkX2hpZ2h3YXknIH0pO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmV0cnktaW5zcGVjdCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuaGlkZVN1bW1hcnkoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUmVzcG9uc2l2ZURyYXdlcigpOiB2b2lkIHtcbiAgICBjb25zdCBjb21wYWN0ID0gd2luZG93LmlubmVySGVpZ2h0IDw9IDUyMCB8fCB3aW5kb3cuaW5uZXJXaWR0aCA8PSA3ODA7XG4gICAgaWYgKGNvbXBhY3QpIHtcbiAgICAgIHRoaXMucmlnaHREb3NzaWVyLmNsYXNzTGlzdC50b2dnbGUoJ21vYmlsZS1jb2xsYXBzZWQnLCAhdGhpcy5tb2JpbGVEb3NzaWVyT3Blbik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucmlnaHREb3NzaWVyLmNsYXNzTGlzdC5yZW1vdmUoJ21vYmlsZS1jb2xsYXBzZWQnKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hvd1RpdGxlKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkUm9vdC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnN1bW1hcnlPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIHNob3dHYW1lcGxheSgpOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmh1ZFJvb3QuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5zdW1tYXJ5T3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93U3VtbWFyeSgpOiB2b2lkIHtcbiAgICBjb25zdCBhdWRpdCA9IHRoaXMuc2ltLmdldFBvbGljeUF1ZGl0U3VtbWFyeSgpO1xuICAgIGNvbnN0IHMgPSBhdWRpdC5maW5hbFNuYXBzaG90O1xuICAgIGNvbnN0IHAgPSB0aGlzLnNpbS5wb2xpY2llcztcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0taGVhZGxpbmUnKSEudGV4dENvbnRlbnQgPSBhdWRpdC5oZWFkbGluZTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLWdyYWRlJykhLnRleHRDb250ZW50ID0gYXVkaXQuZ3JhZGU7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1zY29yZScpIS50ZXh0Q29udGVudCA9IGAke2F1ZGl0LnNjb3JlfSAvIDEwMGA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1wb2xpY3ktcmVjYXAnKSEudGV4dENvbnRlbnQgPVxuICAgICAgYENyZWRpdDogJHtwLmhvdXNpbmdDcmVkaXQgPT09ICdlcXVpdGFibGUnID8gJ0VxdWl0YWJsZSBHSSBCaWxsJyA6ICdSZWRsaW5lZCd9IFx1MDBCNyBgICtcbiAgICAgIGBUdWl0aW9uOiAke3AudHVpdGlvbkFjY2VzcyA9PT0gJ2Jyb2FkJyA/ICdCcm9hZCcgOiAnUmVzdHJpY3RlZCd9IFx1MDBCNyBgICtcbiAgICAgIGBJbmZyYTogJHtwLmluZnJhc3RydWN0dXJlID09PSAndHJhbnNpdCcgPyAnVHJhbnNpdCBQcmlvcml0eScgOiAnSW50ZXJzdGF0ZSBIaWdod2F5J31gO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1nYXAnKSEudGV4dENvbnRlbnQgPSBgJHtzLmVxdWl0eUdhcFJhdGlvLnRvRml4ZWQoMil9eGA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1nYXAtZGV0YWlsJykhLnRleHRDb250ZW50ID0gYCQke3MubWFqb3JpdHlFcXVpdHl9ayB2cyAkJHtzLm1pbm9yaXR5RXF1aXR5fWtgO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tZ3JhZCcpIS50ZXh0Q29udGVudCA9IGAke3MuY29sbGVnZUdyYWRSYXRlfSVgO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tY29yZScpIS50ZXh0Q29udGVudCA9IGAke3MudXJiYW5Db3JlVml0YWxpdHl9LzEwMGA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1zcHJhd2wnKSEudGV4dENvbnRlbnQgPSBgJHtzLnN1YnVyYmFuU3ByYXdsfS8xMDBgO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1maW5kLWVxdWl0eScpIS50ZXh0Q29udGVudCA9IGF1ZGl0LmVxdWl0eUZpbmRpbmc7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1maW5kLWluZnJhJykhLnRleHRDb250ZW50ID0gYXVkaXQuaW5mcmFzdHJ1Y3R1cmVGaW5kaW5nO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tZmluZC1lZHUnKSEudGV4dENvbnRlbnQgPSBhdWRpdC5lZHVjYXRpb25GaW5kaW5nO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tZmluZC1oaXN0b3J5JykhLnRleHRDb250ZW50ID0gYXVkaXQuaGlzdG9yaWNhbFRha2Vhd2F5O1xuXG4gICAgdGhpcy5zdW1tYXJ5T3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBoaWRlU3VtbWFyeSgpOiB2b2lkIHtcbiAgICB0aGlzLnN1bW1hcnlPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIHNldFBsYXliYWNrU3RhdGUocGxheWluZzogYm9vbGVhbiwgc3BlZWQ6IDEgfCAyKTogdm9pZCB7XG4gICAgdGhpcy5pc1BsYXlpbmcgPSBwbGF5aW5nO1xuICAgIHRoaXMuc3BlZWQgPSBzcGVlZDtcbiAgICB0aGlzLmVsUGxheVBhdXNlLnRleHRDb250ZW50ID0gcGxheWluZyA/ICdQYXVzZScgOiB0aGlzLnNpbS55ZWFyID49IEVORF9ZRUFSID8gJ0RvbmUnIDogJ1BsYXknO1xuICAgIHRoaXMuZWxTcGVlZC50ZXh0Q29udGVudCA9IGAke3NwZWVkfXhgO1xuICB9XG5cbiAgcHVibGljIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5tdXRlZCA9IG11dGVkO1xuICAgIHRoaXMuZWxNdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnU291bmQ6IE9mZicgOiAnU291bmQ6IE9uJztcbiAgfVxuXG4gIHB1YmxpYyBzZXRPdmVybGF5U3RhdGUobW9kZTogT3ZlcmxheU1vZGUpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZU92ZXJsYXkgPSBtb2RlO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcub3ZlcmxheS1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdidG4tYWN0aXZlJywgYnRuLmRhdGFzZXQub3ZlcmxheSA9PT0gbW9kZSk7XG4gICAgfSk7XG5cbiAgICBjb25zdCB0YWdzOiBSZWNvcmQ8T3ZlcmxheU1vZGUsIHN0cmluZz4gPSB7XG4gICAgICB6b25pbmc6ICdaT05JTkcnLFxuICAgICAgcmVkbGluaW5nOiAnSE9MQyBDUkVESVQnLFxuICAgICAgaW5mcmFzdHJ1Y3R1cmU6ICdDT1JSSURPUlMnLFxuICAgICAgd2VhbHRoOiAnSE9NRSBFUVVJVFknLFxuICAgIH07XG4gICAgdGhpcy5lbE92ZXJsYXlUYWcudGV4dENvbnRlbnQgPSB0YWdzW21vZGVdO1xuXG4gICAgY29uc3QgbGVnZW5kczogUmVjb3JkPE92ZXJsYXlNb2RlLCBBcnJheTxbc3RyaW5nLCBzdHJpbmddPj4gPSB7XG4gICAgICB6b25pbmc6IFtcbiAgICAgICAgWycjMjM2NDc3JywgJ0Rvd250b3duJ10sXG4gICAgICAgIFsnI2M0NTczNScsICdJbm5lci1SaW5nJ10sXG4gICAgICAgIFsnIzYyOTI2MCcsICdTdWJ1cmJhbiddLFxuICAgICAgICBbJyNkNDliMmEnLCAnQ29tbWVyY2lhbCddLFxuICAgICAgXSxcbiAgICAgIHJlZGxpbmluZzogW1xuICAgICAgICBbJyMyZThiNTcnLCAnR3JhZGUgQSddLFxuICAgICAgICBbJyMyYTdhYjAnLCAnR3JhZGUgQiddLFxuICAgICAgICBbJyNiODMyMzInLCAnR3JhZGUgRCBSZWRsaW5lZCddLFxuICAgICAgXSxcbiAgICAgIGluZnJhc3RydWN0dXJlOiBbXG4gICAgICAgIFsnIzFkNjRhYicsICdUcmFuc2l0IFJhaWwnXSxcbiAgICAgICAgWycjZDQ0NjI3JywgJ0ludGVyc3RhdGUgSHd5J10sXG4gICAgICAgIFsnIzliMWMxYycsICdCaXNlY3RlZCBCbG9jayddLFxuICAgICAgXSxcbiAgICAgIHdlYWx0aDogW1xuICAgICAgICBbJyNiODQwMzInLCAnPCQxN2snXSxcbiAgICAgICAgWycjZDk4YTM2JywgJyQxN1x1MjAxMzI4ayddLFxuICAgICAgICBbJyM3OGE4NjMnLCAnJDI4XHUyMDEzMzlrJ10sXG4gICAgICAgIFsnIzFmN2E1YycsICckMzlrKyddLFxuICAgICAgXSxcbiAgICB9O1xuXG4gICAgdGhpcy5lbE92ZXJsYXlMZWdlbmQuaW5uZXJIVE1MID0gbGVnZW5kc1ttb2RlXVxuICAgICAgLm1hcChcbiAgICAgICAgKFtjb2xvciwgbGFiZWxdKSA9PlxuICAgICAgICAgIGA8c3BhbiBjbGFzcz1cImxlZ2VuZC1pdGVtXCI+PHNwYW4gY2xhc3M9XCJzd2F0Y2hcIiBzdHlsZT1cImJhY2tncm91bmQ6JHtjb2xvcn1cIj48L3NwYW4+JHtsYWJlbH08L3NwYW4+YFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuICB9XG5cbiAgcHVibGljIHNldFRvb2xTdGF0ZSh0b29sOiBab25pbmdUb29sKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVUb29sID0gdG9vbDtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnRvb2wtYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYnRuLWFjdGl2ZScsIGJ0bi5kYXRhc2V0LnRvb2wgPT09IHRvb2wpO1xuICAgIH0pO1xuICAgIGNvbnN0IGhpbnRzOiBSZWNvcmQ8Wm9uaW5nVG9vbCwgc3RyaW5nPiA9IHtcbiAgICAgIGluc3BlY3Q6ICdUYXAgUGFyY2VsJyxcbiAgICAgIHN1YnVyYmFuOiAnWm9uZSBIb21lcycsXG4gICAgICBjb21tZXJjaWFsOiAnWm9uZSBDb21tZXJjZScsXG4gICAgICBkb3dudG93bjogJ1pvbmUgUmVuZXdhbCcsXG4gICAgfTtcbiAgICB0aGlzLmVsVG9vbEhpbnQudGV4dENvbnRlbnQgPSBoaW50c1t0b29sXTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVJbnNwZWN0b3IocGFyY2VsOiBEaXN0cmljdFBhcmNlbCB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAoIXBhcmNlbCkge1xuICAgICAgdGhpcy5lbEluc3BlY3RvckNhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuZWxJbnNwZWN0b3JDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWxJbnNwTmFtZS50ZXh0Q29udGVudCA9IHBhcmNlbC5uYW1lO1xuXG4gICAgY29uc3Qgem9uZU5hbWVzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICAgICAgZG93bnRvd246ICdEb3dudG93biBSZW5ld2FsJyxcbiAgICAgIGlubmVyX3Jpbmc6ICdJbm5lci1SaW5nIE5laWdoYm9yaG9vZCcsXG4gICAgICBzdWJ1cmJhbjogJ1N1YnVyYmFuIEV4cGFuc2lvbicsXG4gICAgICBjb21tZXJjaWFsOiAnQ29tbWVyY2lhbCBFbnRlcnByaXNlJyxcbiAgICAgIHVuZGV2ZWxvcGVkOiAnVW5kZXZlbG9wZWQgUmVzZXJ2ZScsXG4gICAgfTtcblxuICAgIGNvbnN0IHRhZyA9IHBhcmNlbC5pc01pbm9yaXR5TmVpZ2hib3Job29kID8gJyBcdTAwQjcgSGlzdG9yaWMgTWlub3JpdHkgV2FyZCcgOiAnJztcbiAgICB0aGlzLmVsSW5zcE1ldGEudGV4dENvbnRlbnQgPSBgJHt6b25lTmFtZXNbcGFyY2VsLnpvbmVdfSR7dGFnfWA7XG4gICAgdGhpcy5lbEluc3BHcmFkZS50ZXh0Q29udGVudCA9IGBHcmFkZSAke3BhcmNlbC5ob2xjR3JhZGV9YDtcbiAgICB0aGlzLmVsSW5zcEdyYWRlLmNsYXNzTmFtZSA9IGBncmFkZS1waWxsIGdyYWRlLSR7cGFyY2VsLmhvbGNHcmFkZX1gO1xuICAgIHRoaXMuZWxJbnNwRXF1aXR5LnRleHRDb250ZW50ID0gYCQke3BhcmNlbC5ob21lRXF1aXR5LnRvRml4ZWQoMSl9a2A7XG4gICAgdGhpcy5lbEluc3BUYXgudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKHBhcmNlbC50YXhDb250cmlidXRpb24pfS8xMDBgO1xuICAgIHRoaXMuZWxJbnNwUG9wLnRleHRDb250ZW50ID0gcGFyY2VsLnBvcHVsYXRpb24udG9Mb2NhbGVTdHJpbmcoKTtcbiAgICB0aGlzLmVsSW5zcFN0YXR1cy50ZXh0Q29udGVudCA9IHBhcmNlbC5pc0Jpc2VjdGVkQnlIaWdod2F5XG4gICAgICA/ICdId3kgQmlzZWN0ZWQnXG4gICAgICA6IHBhcmNlbC5ob2xjR3JhZGUgPT09ICdEJ1xuICAgICAgICA/ICdSZWRsaW5lZCdcbiAgICAgICAgOiBwYXJjZWwuaGFzVHJhbnNpdFN0YXRpb24gJiYgdGhpcy5zaW0ucG9saWNpZXMuaW5mcmFzdHJ1Y3R1cmUgPT09ICd0cmFuc2l0J1xuICAgICAgICAgID8gJ1RyYW5zaXQgSHViJ1xuICAgICAgICAgIDogJ0dyb3dpbmcnO1xuICB9XG5cbiAgcHVibGljIHN5bmNBbGwoc2VsZWN0ZWRQYXJjZWw6IERpc3RyaWN0UGFyY2VsIHwgbnVsbCk6IHZvaWQge1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLnNpbS5nZXRDdXJyZW50U25hcHNob3QoKTtcbiAgICBjb25zdCBwID0gdGhpcy5zaW0ucG9saWNpZXM7XG5cbiAgICAvLyBZZWFyICYgcHJvZ3Jlc3NcbiAgICB0aGlzLmVsWWVhci50ZXh0Q29udGVudCA9IFN0cmluZyh0aGlzLnNpbS55ZWFyKTtcbiAgICB0aGlzLmVsWWVhclByb2dyZXNzLnRleHRDb250ZW50ID0gYCR7dGhpcy5zaW0ueWVhciAtIFNUQVJUX1lFQVJ9IC8gJHtFTkRfWUVBUiAtIFNUQVJUX1lFQVJ9IFlyc2A7XG5cbiAgICAvLyBQb2xpY3kgdG9nZ2xlIGFjdGl2ZSBzdGF0ZXNcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGJsLWNyZWRpdC1zdGF0dXMnKSEudGV4dENvbnRlbnQgPVxuICAgICAgcC5ob3VzaW5nQ3JlZGl0ID09PSAnZXF1aXRhYmxlJyA/ICdFcXVpdGFibGUnIDogJ1JlZGxpbmVkJztcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9sLWNyZWRpdC1lcXVpdGFibGUnKSEuY2xhc3NOYW1lID1cbiAgICAgIGBidG4gdG9nZ2xlLWJ0biAke3AuaG91c2luZ0NyZWRpdCA9PT0gJ2VxdWl0YWJsZScgPyAnc2VsZWN0ZWQtZ29vZCcgOiAnJ31gO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb2wtY3JlZGl0LXJlZGxpbmVkJykhLmNsYXNzTmFtZSA9XG4gICAgICBgYnRuIHRvZ2dsZS1idG4gJHtwLmhvdXNpbmdDcmVkaXQgPT09ICdyZWRsaW5lZCcgPyAnc2VsZWN0ZWQtd2FybicgOiAnJ31gO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xibC10dWl0aW9uLXN0YXR1cycpIS50ZXh0Q29udGVudCA9XG4gICAgICBwLnR1aXRpb25BY2Nlc3MgPT09ICdicm9hZCcgPyAnQnJvYWQnIDogJ1Jlc3RyaWN0ZWQnO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb2wtdHVpdGlvbi1icm9hZCcpIS5jbGFzc05hbWUgPVxuICAgICAgYGJ0biB0b2dnbGUtYnRuICR7cC50dWl0aW9uQWNjZXNzID09PSAnYnJvYWQnID8gJ3NlbGVjdGVkLWdvb2QnIDogJyd9YDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9sLXR1aXRpb24tcmVzdHJpY3RlZCcpIS5jbGFzc05hbWUgPVxuICAgICAgYGJ0biB0b2dnbGUtYnRuICR7cC50dWl0aW9uQWNjZXNzID09PSAncmVzdHJpY3RlZCcgPyAnc2VsZWN0ZWQtd2FybicgOiAnJ31gO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xibC1pbmZyYS1zdGF0dXMnKSEudGV4dENvbnRlbnQgPVxuICAgICAgcC5pbmZyYXN0cnVjdHVyZSA9PT0gJ3RyYW5zaXQnID8gJ1RyYW5zaXQnIDogJ0hpZ2h3YXknO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb2wtaW5mcmEtdHJhbnNpdCcpIS5jbGFzc05hbWUgPVxuICAgICAgYGJ0biB0b2dnbGUtYnRuICR7cC5pbmZyYXN0cnVjdHVyZSA9PT0gJ3RyYW5zaXQnID8gJ3NlbGVjdGVkLWdvb2QnIDogJyd9YDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9sLWluZnJhLWhpZ2h3YXknKSEuY2xhc3NOYW1lID1cbiAgICAgIGBidG4gdG9nZ2xlLWJ0biAke3AuaW5mcmFzdHJ1Y3R1cmUgPT09ICdoaWdod2F5JyA/ICdzZWxlY3RlZC13YXJuJyA6ICcnfWA7XG5cbiAgICAvLyBNZXRyaWNzIEtQSXNcbiAgICB0aGlzLmVsS3BpR2FwLnRleHRDb250ZW50ID0gYCR7c25hcC5lcXVpdHlHYXBSYXRpby50b0ZpeGVkKDIpfXhgO1xuICAgIHRoaXMuZWxLcGlHYXBTdWIudGV4dENvbnRlbnQgPSBgJCR7c25hcC5tYWpvcml0eUVxdWl0eX1rIHZzICQke3NuYXAubWlub3JpdHlFcXVpdHl9a2A7XG4gICAgdGhpcy5lbEtwaUdyYWQudGV4dENvbnRlbnQgPSBgJHtzbmFwLmNvbGxlZ2VHcmFkUmF0ZX0lYDtcbiAgICB0aGlzLmVsS3BpQ29yZS50ZXh0Q29udGVudCA9IGAke3NuYXAudXJiYW5Db3JlVml0YWxpdHl9LzEwMGA7XG4gICAgdGhpcy5lbEtwaVNwcmF3bC50ZXh0Q29udGVudCA9IGAke3NuYXAuc3VidXJiYW5TcHJhd2x9LzEwMGA7XG5cbiAgICAvLyBNaWxlc3RvbmUgYmFubmVyXG4gICAgaWYgKHRoaXMuc2ltLnJlY2VudE1pbGVzdG9uZSkge1xuICAgICAgdGhpcy5lbE1pbGVzdG9uZVRpdGxlLnRleHRDb250ZW50ID0gdGhpcy5zaW0ucmVjZW50TWlsZXN0b25lLnRpdGxlO1xuICAgICAgdGhpcy5lbE1pbGVzdG9uZVRleHQudGV4dENvbnRlbnQgPSB0aGlzLnNpbS5yZWNlbnRNaWxlc3RvbmUuc3VtbWFyeTtcbiAgICB9XG5cbiAgICB0aGlzLnNldFBsYXliYWNrU3RhdGUodGhpcy5pc1BsYXlpbmcsIHRoaXMuc3BlZWQpO1xuICAgIHRoaXMudXBkYXRlSW5zcGVjdG9yKHNlbGVjdGVkUGFyY2VsKTtcbiAgICB0aGlzLnJlbmRlckNoYXJ0KCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNoYXJ0KCk6IHZvaWQge1xuICAgIGNvbnN0IGhpc3RvcnkgPSB0aGlzLnNpbS5oaXN0b3J5O1xuICAgIGNvbnN0IFcgPSAyODA7XG4gICAgY29uc3QgSCA9IDExMjtcbiAgICBjb25zdCBwYWRMID0gMjg7XG4gICAgY29uc3QgcGFkUiA9IDEwO1xuICAgIGNvbnN0IHBhZFQgPSAxMjtcbiAgICBjb25zdCBwYWRCID0gMjA7XG4gICAgY29uc3QgcGxvdFcgPSBXIC0gcGFkTCAtIHBhZFI7XG4gICAgY29uc3QgcGxvdEggPSBIIC0gcGFkVCAtIHBhZEI7XG5cbiAgICBjb25zdCB4Rm9yWWVhciA9ICh5cjogbnVtYmVyKTogbnVtYmVyID0+XG4gICAgICBwYWRMICsgKCh5ciAtIFNUQVJUX1lFQVIpIC8gKEVORF9ZRUFSIC0gU1RBUlRfWUVBUikpICogcGxvdFc7XG5cbiAgICAvLyBHcmlkbGluZXNcbiAgICBsZXQgc3ZnID0gYDxyZWN0IHg9XCIke3BhZEx9XCIgeT1cIiR7cGFkVH1cIiB3aWR0aD1cIiR7cGxvdFd9XCIgaGVpZ2h0PVwiJHtwbG90SH1cIiBmaWxsPVwicmdiYSgyNDUsMjM5LDIyNiwwLjU1KVwiIHN0cm9rZT1cInJnYmEoNDMsODYsMTE4LDAuMjUpXCIgc3Ryb2tlLXdpZHRoPVwiMVwiLz5gO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDw9IDM7IGkrKykge1xuICAgICAgY29uc3QgZ3kgPSBwYWRUICsgKHBsb3RIICogaSkgLyA0O1xuICAgICAgc3ZnICs9IGA8bGluZSB4MT1cIiR7cGFkTH1cIiB5MT1cIiR7Z3l9XCIgeDI9XCIke3BhZEwgKyBwbG90V31cIiB5Mj1cIiR7Z3l9XCIgc3Ryb2tlPVwicmdiYSg0Myw4NiwxMTgsMC4xNilcIiBzdHJva2UtZGFzaGFycmF5PVwiMiwyXCIvPmA7XG4gICAgfVxuICAgIC8vIDE5NTYgSW50ZXJzdGF0ZSBIaWdod2F5IHZlcnRpY2FsIHJlZmVyZW5jZSBtYXJrZXJcbiAgICBjb25zdCB4MTk1NiA9IHhGb3JZZWFyKDE5NTYpO1xuICAgIHN2ZyArPSBgPGxpbmUgeDE9XCIke3gxOTU2fVwiIHkxPVwiJHtwYWRUfVwiIHgyPVwiJHt4MTk1Nn1cIiB5Mj1cIiR7cGFkVCArIHBsb3RIfVwiIHN0cm9rZT1cInJnYmEoMTk2LDg3LDUzLDAuNDUpXCIgc3Ryb2tlLWRhc2hhcnJheT1cIjMsMlwiLz5gO1xuICAgIHN2ZyArPSBgPHRleHQgeD1cIiR7eDE5NTYgKyAyfVwiIHk9XCIke3BhZFQgKyA5fVwiIGZvbnQtc2l6ZT1cIjcuNVwiIGZpbGw9XCIjOWUzZDIxXCIgZm9udC1mYW1pbHk9XCJTcGFjZU1vbm9cIj4xOTU2IEh3eTwvdGV4dD5gO1xuXG4gICAgLy8gWC1heGlzIGxhYmVsc1xuICAgIHN2ZyArPSBgPHRleHQgeD1cIiR7cGFkTH1cIiB5PVwiJHtIIC0gNn1cIiBmb250LXNpemU9XCI4XCIgZmlsbD1cIiM0YjYwNzJcIiBmb250LWZhbWlseT1cIlNwYWNlTW9ub1wiPjE5NDU8L3RleHQ+YDtcbiAgICBzdmcgKz0gYDx0ZXh0IHg9XCIke3BhZEwgKyBwbG90VyAvIDIgLSAxMH1cIiB5PVwiJHtIIC0gNn1cIiBmb250LXNpemU9XCI4XCIgZmlsbD1cIiM0YjYwNzJcIiBmb250LWZhbWlseT1cIlNwYWNlTW9ub1wiPjE5NjA8L3RleHQ+YDtcbiAgICBzdmcgKz0gYDx0ZXh0IHg9XCIke3BhZEwgKyBwbG90VyAtIDIyfVwiIHk9XCIke0ggLSA2fVwiIGZvbnQtc2l6ZT1cIjhcIiBmaWxsPVwiIzRiNjA3MlwiIGZvbnQtZmFtaWx5PVwiU3BhY2VNb25vXCI+MTk3NTwvdGV4dD5gO1xuXG4gICAgaWYgKHRoaXMuY2hhcnRUYWIgPT09ICdlcXVpdHknKSB7XG4gICAgICB0aGlzLmVsQ2hhcnRUaXRsZS50ZXh0Q29udGVudCA9ICdIb21lIEVxdWl0eSAoJGspJztcbiAgICAgIGNvbnN0IG1heFZhbCA9IDY1O1xuICAgICAgY29uc3QgeUZvclZhbCA9ICh2OiBudW1iZXIpOiBudW1iZXIgPT4gcGFkVCArIHBsb3RIIC0gKE1hdGgubWluKG1heFZhbCwgdikgLyBtYXhWYWwpICogcGxvdEg7XG5cbiAgICAgIHN2ZyArPSBgPHRleHQgeD1cIjJcIiB5PVwiJHtwYWRUICsgNn1cIiBmb250LXNpemU9XCI3LjVcIiBmaWxsPVwiIzRiNjA3MlwiIGZvbnQtZmFtaWx5PVwiU3BhY2VNb25vXCI+JDY1azwvdGV4dD5gO1xuICAgICAgc3ZnICs9IGA8dGV4dCB4PVwiMlwiIHk9XCIke3BhZFQgKyBwbG90SH1cIiBmb250LXNpemU9XCI3LjVcIiBmaWxsPVwiIzRiNjA3MlwiIGZvbnQtZmFtaWx5PVwiU3BhY2VNb25vXCI+JDA8L3RleHQ+YDtcblxuICAgICAgaWYgKGhpc3RvcnkubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCBtYWpQdHMgPSBoaXN0b3J5Lm1hcCgoaCkgPT4gYCR7eEZvclllYXIoaC55ZWFyKS50b0ZpeGVkKDEpfSwke3lGb3JWYWwoaC5tYWpvcml0eUVxdWl0eSkudG9GaXhlZCgxKX1gKTtcbiAgICAgICAgY29uc3QgbWluUHRzID0gaGlzdG9yeS5tYXAoKGgpID0+IGAke3hGb3JZZWFyKGgueWVhcikudG9GaXhlZCgxKX0sJHt5Rm9yVmFsKGgubWlub3JpdHlFcXVpdHkpLnRvRml4ZWQoMSl9YCk7XG5cbiAgICAgICAgLy8gU2hhZGVkIEhvbWUtRXF1aXR5IEdhcCBiYW5kIGJldHdlZW4gdGhlIHR3byBjdXJ2ZXNcbiAgICAgICAgY29uc3QgcG9seVB0cyA9IFsuLi5tYWpQdHMsIC4uLlsuLi5taW5QdHNdLnJldmVyc2UoKV0uam9pbignICcpO1xuICAgICAgICBzdmcgKz0gYDxwb2x5Z29uIHBvaW50cz1cIiR7cG9seVB0c31cIiBmaWxsPVwicmdiYSgxODAsNDQsNDQsMC4xNilcIiAvPmA7XG5cbiAgICAgICAgc3ZnICs9IGA8cG9seWxpbmUgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjMjM2NDc3XCIgc3Ryb2tlLXdpZHRoPVwiMi4yXCIgcG9pbnRzPVwiJHttYWpQdHMuam9pbignICcpfVwiLz5gO1xuICAgICAgICBzdmcgKz0gYDxwb2x5bGluZSBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiNjNDU3MzVcIiBzdHJva2Utd2lkdGg9XCIyLjJcIiBwb2ludHM9XCIke21pblB0cy5qb2luKCcgJyl9XCIvPmA7XG5cbiAgICAgICAgY29uc3QgbGFzdCA9IGhpc3RvcnlbaGlzdG9yeS5sZW5ndGggLSAxXTtcbiAgICAgICAgc3ZnICs9IGA8Y2lyY2xlIGN4PVwiJHt4Rm9yWWVhcihsYXN0LnllYXIpfVwiIGN5PVwiJHt5Rm9yVmFsKGxhc3QubWFqb3JpdHlFcXVpdHkpfVwiIHI9XCIzXCIgZmlsbD1cIiMyMzY0NzdcIi8+YDtcbiAgICAgICAgc3ZnICs9IGA8Y2lyY2xlIGN4PVwiJHt4Rm9yWWVhcihsYXN0LnllYXIpfVwiIGN5PVwiJHt5Rm9yVmFsKGxhc3QubWlub3JpdHlFcXVpdHkpfVwiIHI9XCIzXCIgZmlsbD1cIiNjNDU3MzVcIi8+YDtcbiAgICAgIH1cblxuICAgICAgLy8gTGVnZW5kXG4gICAgICBzdmcgKz0gYDxyZWN0IHg9XCIke3BhZEwgKyA0fVwiIHk9XCIke3BhZFQgKyBwbG90SCAtIDEzfVwiIHdpZHRoPVwiN1wiIGhlaWdodD1cIjdcIiBmaWxsPVwiIzIzNjQ3N1wiLz5gO1xuICAgICAgc3ZnICs9IGA8dGV4dCB4PVwiJHtwYWRMICsgMTR9XCIgeT1cIiR7cGFkVCArIHBsb3RIIC0gN31cIiBmb250LXNpemU9XCI3LjVcIiBmaWxsPVwiIzFiMmQzZVwiIGZvbnQtZmFtaWx5PVwiU3BhY2VNb25vXCI+U3VidXJiL01hajwvdGV4dD5gO1xuICAgICAgc3ZnICs9IGA8cmVjdCB4PVwiJHtwYWRMICsgODR9XCIgeT1cIiR7cGFkVCArIHBsb3RIIC0gMTN9XCIgd2lkdGg9XCI3XCIgaGVpZ2h0PVwiN1wiIGZpbGw9XCIjYzQ1NzM1XCIvPmA7XG4gICAgICBzdmcgKz0gYDx0ZXh0IHg9XCIke3BhZEwgKyA5NH1cIiB5PVwiJHtwYWRUICsgcGxvdEggLSA3fVwiIGZvbnQtc2l6ZT1cIjcuNVwiIGZpbGw9XCIjMWIyZDNlXCIgZm9udC1mYW1pbHk9XCJTcGFjZU1vbm9cIj5Jbm5lci1SaW5nPC90ZXh0PmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZWxDaGFydFRpdGxlLnRleHRDb250ZW50ID0gJ0NvcmUgVGF4ICYgR3JhZCAlJztcbiAgICAgIGNvbnN0IG1heFZhbCA9IDEwMDtcbiAgICAgIGNvbnN0IHlGb3JWYWwgPSAodjogbnVtYmVyKTogbnVtYmVyID0+IHBhZFQgKyBwbG90SCAtIChNYXRoLm1pbihtYXhWYWwsIHYpIC8gbWF4VmFsKSAqIHBsb3RIO1xuXG4gICAgICBzdmcgKz0gYDx0ZXh0IHg9XCI0XCIgeT1cIiR7cGFkVCArIDZ9XCIgZm9udC1zaXplPVwiNy41XCIgZmlsbD1cIiM0YjYwNzJcIiBmb250LWZhbWlseT1cIlNwYWNlTW9ub1wiPjEwMDwvdGV4dD5gO1xuICAgICAgc3ZnICs9IGA8dGV4dCB4PVwiMTJcIiB5PVwiJHtwYWRUICsgcGxvdEh9XCIgZm9udC1zaXplPVwiNy41XCIgZmlsbD1cIiM0YjYwNzJcIiBmb250LWZhbWlseT1cIlNwYWNlTW9ub1wiPjA8L3RleHQ+YDtcblxuICAgICAgaWYgKGhpc3RvcnkubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCBjb3JlUHRzID0gaGlzdG9yeS5tYXAoKGgpID0+IGAke3hGb3JZZWFyKGgueWVhcikudG9GaXhlZCgxKX0sJHt5Rm9yVmFsKGgudXJiYW5Db3JlVml0YWxpdHkpLnRvRml4ZWQoMSl9YCk7XG4gICAgICAgIGNvbnN0IGdyYWRQdHMgPSBoaXN0b3J5Lm1hcCgoaCkgPT4gYCR7eEZvclllYXIoaC55ZWFyKS50b0ZpeGVkKDEpfSwke3lGb3JWYWwoaC5jb2xsZWdlR3JhZFJhdGUpLnRvRml4ZWQoMSl9YCk7XG4gICAgICAgIGNvbnN0IHNwcmF3bFB0cyA9IGhpc3RvcnkubWFwKChoKSA9PiBgJHt4Rm9yWWVhcihoLnllYXIpLnRvRml4ZWQoMSl9LCR7eUZvclZhbChoLnN1YnVyYmFuU3ByYXdsKS50b0ZpeGVkKDEpfWApO1xuXG4gICAgICAgIHN2ZyArPSBgPHBvbHlsaW5lIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzFkNjRhYlwiIHN0cm9rZS13aWR0aD1cIjIuMlwiIHBvaW50cz1cIiR7Y29yZVB0cy5qb2luKCcgJyl9XCIvPmA7XG4gICAgICAgIHN2ZyArPSBgPHBvbHlsaW5lIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzRjODA1NVwiIHN0cm9rZS13aWR0aD1cIjIuMFwiIHBvaW50cz1cIiR7Z3JhZFB0cy5qb2luKCcgJyl9XCIvPmA7XG4gICAgICAgIHN2ZyArPSBgPHBvbHlsaW5lIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiI2M4OGIyMlwiIHN0cm9rZS13aWR0aD1cIjEuNlwiIHN0cm9rZS1kYXNoYXJyYXk9XCIzLDJcIiBwb2ludHM9XCIke3NwcmF3bFB0cy5qb2luKCcgJyl9XCIvPmA7XG4gICAgICB9XG5cbiAgICAgIHN2ZyArPSBgPHJlY3QgeD1cIiR7cGFkTCArIDR9XCIgeT1cIiR7cGFkVCArIHBsb3RIIC0gMTN9XCIgd2lkdGg9XCI3XCIgaGVpZ2h0PVwiN1wiIGZpbGw9XCIjMWQ2NGFiXCIvPmA7XG4gICAgICBzdmcgKz0gYDx0ZXh0IHg9XCIke3BhZEwgKyAxM31cIiB5PVwiJHtwYWRUICsgcGxvdEggLSA3fVwiIGZvbnQtc2l6ZT1cIjdcIiBmaWxsPVwiIzFiMmQzZVwiIGZvbnQtZmFtaWx5PVwiU3BhY2VNb25vXCI+Q29yZSBUYXg8L3RleHQ+YDtcbiAgICAgIHN2ZyArPSBgPHJlY3QgeD1cIiR7cGFkTCArIDY2fVwiIHk9XCIke3BhZFQgKyBwbG90SCAtIDEzfVwiIHdpZHRoPVwiN1wiIGhlaWdodD1cIjdcIiBmaWxsPVwiIzRjODA1NVwiLz5gO1xuICAgICAgc3ZnICs9IGA8dGV4dCB4PVwiJHtwYWRMICsgNzV9XCIgeT1cIiR7cGFkVCArIHBsb3RIIC0gN31cIiBmb250LXNpemU9XCI3XCIgZmlsbD1cIiMxYjJkM2VcIiBmb250LWZhbWlseT1cIlNwYWNlTW9ub1wiPkdyYWQlPC90ZXh0PmA7XG4gICAgICBzdmcgKz0gYDxyZWN0IHg9XCIke3BhZEwgKyAxMTR9XCIgeT1cIiR7cGFkVCArIHBsb3RIIC0gMTN9XCIgd2lkdGg9XCI3XCIgaGVpZ2h0PVwiN1wiIGZpbGw9XCIjYzg4YjIyXCIvPmA7XG4gICAgICBzdmcgKz0gYDx0ZXh0IHg9XCIke3BhZEwgKyAxMjN9XCIgeT1cIiR7cGFkVCArIHBsb3RIIC0gN31cIiBmb250LXNpemU9XCI3XCIgZmlsbD1cIiMxYjJkM2VcIiBmb250LWZhbWlseT1cIlNwYWNlTW9ub1wiPlNwcmF3bDwvdGV4dD5gO1xuICAgIH1cblxuICAgIHRoaXMuZWxUcmVuZFN2Zy5pbm5lckhUTUwgPSBzdmc7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FBQUEsaUJBQzNELENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRSxHQUFJLFNBQVEsUUFBUSxHQUFHLEVBQUUsS0FBSyxRQUFRO0FBQUEsWUFDaEUsU0FBUSxRQUFRLEdBQUcsSUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEdBQUcsUUFBUTtBQUUzRCxlQUFPO0FBQUEsTUFDVDtBQVNBLGVBQVMsV0FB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LEVBQUUsR0FBRyxHQUFHLEdBQUcsRUFBRTtBQUFBLE1BQ3ZCO0FBQUEsSUFDRjtBQUFBLElBRVEsdUJBQTZCO0FBQ25DLFlBQU0sT0FBTyxLQUFLLElBQUksbUJBQW1CO0FBQ3pDLGFBQU8sT0FBTztBQUFBLFFBQ1osT0FBTztBQUFBLFVBQ0wsUUFBUSxLQUFLO0FBQUEsVUFDYixPQUFPLEtBQUssSUFBSSxzQkFBc0IsRUFBRTtBQUFBLFVBQ3hDLE9BQU87QUFBQSxVQUNQLE1BQU0sS0FBSyxJQUFJO0FBQUEsVUFDZixTQUFTLEtBQUs7QUFBQSxVQUNkLFNBQVMsS0FBSztBQUFBLFVBQ2QsVUFBVSxFQUFFLEdBQUcsS0FBSyxJQUFJLFNBQVM7QUFBQSxVQUNqQyxTQUFTO0FBQUEsVUFDVCxrQkFBa0IsS0FBSyxTQUFTLG9CQUFvQjtBQUFBLFVBQ3BELFFBQVEsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDdkI7QUFBQSxRQUNBLEtBQUssQ0FBQyxZQUFvQjtBQUN4QixjQUFJLEtBQUssV0FBVyxhQUFhLENBQUMsS0FBSyxTQUFTO0FBQzlDLGlCQUFLLFVBQVU7QUFBQSxVQUNqQjtBQUNBLGVBQUsseUJBQXlCLE9BQU87QUFDckMsZUFBSyxnQkFBZ0I7QUFBQSxRQUN2QjtBQUFBLFFBQ0EsT0FBTyxNQUFNO0FBQ1gsZUFBSyxVQUFVO0FBQ2YsZUFBSyxJQUFJLGlCQUFpQixLQUFLLFNBQVMsS0FBSyxLQUFLO0FBQ2xELGVBQUssZ0JBQWdCO0FBQUEsUUFDdkI7QUFBQSxRQUNBLFFBQVEsTUFBTTtBQUNaLGNBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxJQUFJLE9BQU8sVUFBVTtBQUN6RCxpQkFBSyxVQUFVO0FBQ2YsaUJBQUssSUFBSSxpQkFBaUIsS0FBSyxTQUFTLEtBQUssS0FBSztBQUNsRCxpQkFBSyxnQkFBZ0I7QUFBQSxVQUN2QjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLE9BQU8sTUFBTTtBQUNYLGVBQUssSUFBSSxLQUFLLFlBQVksRUFBRSxRQUFRLFdBQVcsQ0FBQztBQUFBLFFBQ2xEO0FBQUEsUUFDQSxVQUFVLE1BQU07QUFDZCxlQUFLLFlBQVk7QUFBQSxRQUNuQjtBQUFBLFFBQ0EsT0FBTyxDQUFDLFdBQVc7QUFDakIsZUFBSyxnQkFBZ0IsTUFBTTtBQUFBLFFBQzdCO0FBQUEsUUFDQSxXQUFXLENBQUMsWUFBWTtBQUN0QixlQUFLLFVBQVUsT0FBTztBQUFBLFFBQ3hCO0FBQUEsUUFDQSxZQUFZLENBQUMsU0FBUztBQUNwQixlQUFLLFdBQVcsSUFBSTtBQUFBLFFBQ3RCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsV0FBUyxNQUFNLE1BQU0sUUFBUSxNQUFNO0FBQ2pDLFFBQUkscUJBQXFCO0FBQUEsRUFDM0IsQ0FBQzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
