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

  // ../tmp/pf-build-phaser-shim-Lu5Q1W/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-Lu5Q1W/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/ChartScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/worldData.ts
  var CHART_WIDTH = 2048;
  var CHART_HEIGHT = 1024;
  var SEASONS = [
    { id: "spring", label: "Spring", subtitle: "Planting Season", durationSec: 22 },
    { id: "summer", label: "Summer", subtitle: "Fair Trade Winds", durationSec: 22 },
    { id: "autumn", label: "Autumn", subtitle: "Harvest Rush (+50% Crops)", durationSec: 22 },
    { id: "winter", label: "Winter", subtitle: "Northern Freeze (-40% North)", durationSec: 20 }
  ];
  var REGION_INFO = {
    new_england: {
      name: "New England",
      badgeClass: "region-ne",
      colorHex: "#2c4a58",
      soilNote: "Rocky glacial soil, cold winters, dense pine forests & deep harbors."
    },
    middle: {
      name: "Middle Colonies",
      badgeClass: "region-mid",
      colorHex: "#8f6b24",
      soilNote: 'Fertile river valleys ("Breadbasket"), iron ore hills & moderate climate.'
    },
    southern: {
      name: "Southern Colonies",
      badgeClass: "region-south",
      colorHex: "#3e6438",
      soilNote: "Warm tidewater lowlands, rich alluvial soil & long growing season."
    }
  };
  var COMMODITIES = {
    timber: {
      id: "timber",
      name: "Timber",
      spriteKey: "comm_timber",
      imgPath: "assets/sprites/comm_timber.png",
      baseValue: 6,
      enumerated: false,
      warmCrop: false,
      viableRegions: ["new_england"],
      colorHex: "#7d522d"
    },
    fish: {
      id: "fish",
      name: "Cod & Fish",
      spriteKey: "comm_fish",
      imgPath: "assets/sprites/comm_fish.png",
      baseValue: 6,
      enumerated: false,
      warmCrop: false,
      viableRegions: ["new_england"],
      colorHex: "#36647a"
    },
    wheat: {
      id: "wheat",
      name: "Wheat",
      spriteKey: "comm_wheat",
      imgPath: "assets/sprites/comm_wheat.png",
      baseValue: 7,
      enumerated: false,
      warmCrop: false,
      viableRegions: ["middle"],
      colorHex: "#b38222"
    },
    iron: {
      id: "iron",
      name: "Pig Iron",
      spriteKey: "comm_iron",
      imgPath: "assets/sprites/comm_iron.png",
      baseValue: 8,
      enumerated: false,
      warmCrop: false,
      viableRegions: ["middle"],
      colorHex: "#4f5459"
    },
    tobacco: {
      id: "tobacco",
      name: "Tobacco",
      spriteKey: "comm_tobacco",
      imgPath: "assets/sprites/comm_tobacco.png",
      baseValue: 10,
      enumerated: true,
      warmCrop: true,
      viableRegions: ["southern"],
      colorHex: "#784421"
    },
    rice: {
      id: "rice",
      name: "Rice",
      spriteKey: "comm_rice",
      imgPath: "assets/sprites/comm_rice.png",
      baseValue: 9,
      enumerated: true,
      warmCrop: true,
      viableRegions: ["southern"],
      colorHex: "#8d8c52"
    },
    indigo: {
      id: "indigo",
      name: "Indigo",
      spriteKey: "comm_indigo",
      imgPath: "assets/sprites/comm_indigo.png",
      baseValue: 11,
      enumerated: true,
      warmCrop: true,
      viableRegions: ["southern"],
      colorHex: "#2c3d7a"
    }
  };
  var COMMODITY_ORDER = [
    "timber",
    "fish",
    "wheat",
    "iron",
    "tobacco",
    "rice",
    "indigo"
  ];
  var PORTS = [
    {
      id: "portsmouth",
      name: "Portsmouth",
      region: "new_england",
      isCustomsHub: false,
      nx: 0.655,
      ny: 0.088,
      dockOffsetX: 38,
      dockOffsetY: 18,
      geography: "Rocky granite coast, cold winters, dense white-pine forests & sheltered shipyards.",
      viableCommodities: ["timber", "fish"],
      startingIndustries: ["timber"]
    },
    {
      id: "boston",
      name: "Boston",
      region: "new_england",
      isCustomsHub: true,
      nx: 0.585,
      ny: 0.145,
      dockOffsetX: 40,
      dockOffsetY: 22,
      geography: "Deep natural harbor, rocky hills & rich Atlantic cod banks. Official Crown Customs port.",
      viableCommodities: ["timber", "fish"],
      startingIndustries: ["fish"]
    },
    {
      id: "new_york",
      name: "New York",
      region: "middle",
      isCustomsHub: true,
      nx: 0.492,
      ny: 0.215,
      dockOffsetX: 40,
      dockOffsetY: 18,
      geography: "Navigable Hudson River valley, fertile farms & iron forges. Official Crown Customs port.",
      viableCommodities: ["wheat", "iron"],
      startingIndustries: ["wheat"]
    },
    {
      id: "philadelphia",
      name: "Philadelphia",
      region: "middle",
      isCustomsHub: false,
      nx: 0.422,
      ny: 0.365,
      dockOffsetX: 44,
      dockOffsetY: 14,
      geography: 'Fertile Delaware Valley loam ("Colonial Breadbasket"), grain mills & ironworks.',
      viableCommodities: ["wheat", "iron"],
      startingIndustries: ["wheat"]
    },
    {
      id: "williamsburg",
      name: "Williamsburg",
      region: "southern",
      isCustomsHub: false,
      nx: 0.375,
      ny: 0.515,
      dockOffsetX: 52,
      dockOffsetY: 14,
      geography: "Warm Chesapeake tidewater, long frost-free growing season & rich river-bottom soil.",
      viableCommodities: ["tobacco", "rice", "indigo"],
      startingIndustries: ["tobacco"]
    },
    {
      id: "charleston",
      name: "Charleston",
      region: "southern",
      isCustomsHub: true,
      nx: 0.392,
      ny: 0.715,
      dockOffsetX: 50,
      dockOffsetY: 14,
      geography: "Subtropical coastal lowlands, tidal marshes & deep harbor. Official Crown Customs port.",
      viableCommodities: ["tobacco", "rice", "indigo"],
      startingIndustries: ["indigo"]
    }
  ];
  var VESSEL_SPECS = {
    sloop: {
      label: "Merchant Sloop",
      capacity: 6,
      speedPxPerSec: 120,
      buyCost: 110,
      spriteKey: "sloop_merchant",
      imgPath: "assets/sprites/sloop_merchant.png"
    },
    brigantine: {
      label: "Merchant Brigantine",
      capacity: 12,
      speedPxPerSec: 155,
      upgradeCost: 145,
      spriteKey: "sloop_brigantine",
      imgPath: "assets/sprites/sloop_brigantine.png"
    }
  };
  var WAREHOUSE_CAPACITIES = [0, 14, 24, 38];
  var WAREHOUSE_COSTS = [0, 0, 75, 130];
  function explainGeographyMismatch(port, commodity) {
    if (port.region === "new_england" && commodity.warmCrop) {
      return `CROP FAILED! ${commodity.name} withers immediately in ${port.name}'s rocky New England soil and short, cold growing season. Try Timber or Cod & Fish instead.`;
    }
    if (port.region === "middle" && commodity.warmCrop) {
      return `CROP FAILED! ${commodity.name} needs the warm, frost-free Southern tidewater climate\u2014Middle Colony winters are too cold. Try Wheat or Pig Iron instead.`;
    }
    if (port.region === "southern" && (commodity.id === "timber" || commodity.id === "fish")) {
      return `${port.name} lacks New England's dense white-pine timber yards and northern cod banks. Focus Southern ports on Tobacco, Rice, or Indigo.`;
    }
    if (port.region === "new_england" && (commodity.id === "wheat" || commodity.id === "iron")) {
      return `Rocky New England hills cannot support large-scale ${commodity.name}. Assign Timber or Cod & Fish here, and grow ${commodity.name} in the Middle Colonies.`;
    }
    return `${commodity.name} does not match ${port.name}'s regional geography (${REGION_INFO[port.region].name}).`;
  }

  // src/scenes/ChartScene.ts
  var ChartScene = class extends import_phaser.default.Scene {
    sim;
    onReadyCallback;
    onTickCallback;
    chartBg;
    routesGfx;
    fxGfx;
    portVisuals = /* @__PURE__ */ new Map();
    vesselVisuals = /* @__PURE__ */ new Map();
    patrolVisuals = /* @__PURE__ */ new Map();
    weatherParticles = [];
    resizeHandler;
    simListenersBound = false;
    constructor() {
      super({ key: "ChartScene" });
    }
    bindRuntime(sim, onReady, onTick) {
      this.sim = sim;
      this.onReadyCallback = onReady;
      this.onTickCallback = onTick;
    }
    preload() {
      this.load.image("atlantic_chart", "assets/backgrounds/atlantic_chart.png");
      this.load.image("sloop_merchant", "assets/sprites/sloop_merchant.png");
      this.load.image("sloop_brigantine", "assets/sprites/sloop_brigantine.png");
      this.load.image("royal_patrol", "assets/sprites/royal_patrol.png");
      this.load.image("port_harbor", "assets/sprites/port_harbor.png");
      for (const cid of COMMODITY_ORDER) {
        const c = COMMODITIES[cid];
        this.load.image(c.spriteKey, c.imgPath);
      }
    }
    create() {
      this.portVisuals.clear();
      this.vesselVisuals.clear();
      this.patrolVisuals.clear();
      this.chartBg = this.add.image(CHART_WIDTH * 0.5, CHART_HEIGHT * 0.5, "atlantic_chart");
      this.chartBg.setOrigin(0.5, 0.5);
      this.chartBg.setDepth(0);
      this.createRegionInscriptions();
      this.routesGfx = this.add.graphics().setDepth(2);
      for (const def of PORTS) {
        this.createPortMarker(def.id);
      }
      for (const patrol of this.sim.patrols) {
        this.createPatrolVisual(patrol.id);
      }
      this.syncVesselVisuals();
      this.fxGfx = this.add.graphics().setDepth(20);
      this.initWeatherParticles();
      this.input.on("pointerdown", (_pointer, currentlyOver) => {
        if (currentlyOver.length === 0 && this.sim.screen === "playing") {
          this.sim.selectPort(null);
          this.sim.selectVessel(null);
        }
      });
      if (!this.simListenersBound) {
        this.simListenersBound = true;
        this.sim.on("mapCallout", ({ x, y, text, color }) => this.spawnCallout(x, y, text, color));
        this.sim.on("cropFailed", ({ x, y }) => {
          this.cameras.main.shake(180, 4e-3);
          this.spawnBurstRing(x, y, 9840932);
        });
        this.sim.on("patrolIntercept", ({ x, y }) => {
          this.cameras.main.shake(220, 5e-3);
          this.spawnBurstRing(x, y, 11872290);
        });
        this.sim.on("stateChanged", () => {
          if (this.scene.isActive()) {
            this.syncVesselVisuals();
            this.refreshPortMarkers();
          }
        });
      }
      this.layoutCamera();
      this.resizeHandler = () => this.layoutCamera();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) this.scale.off("resize", this.resizeHandler);
      });
      this.refreshPortMarkers();
      this.onReadyCallback?.();
    }
    createRegionInscriptions() {
      const labels = [
        {
          x: CHART_WIDTH * 0.29,
          y: CHART_HEIGHT * 0.14,
          text: "NEW ENGLAND",
          sub: "Timber \xB7 Shipyards \xB7 Cod",
          color: "#233b47"
        },
        {
          x: CHART_WIDTH * 0.25,
          y: CHART_HEIGHT * 0.36,
          text: "MIDDLE COLONIES",
          sub: "Wheat \xB7 Grain \xB7 Iron",
          color: "#6b4e16"
        },
        {
          x: CHART_WIDTH * 0.21,
          y: CHART_HEIGHT * 0.69,
          text: "SOUTHERN COLONIES",
          sub: "Tobacco \xB7 Rice \xB7 Indigo",
          color: "#2c4a28"
        }
      ];
      for (const l of labels) {
        this.add.text(l.x, l.y, l.text, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "26px",
          fontStyle: "bold",
          color: l.color,
          letterSpacing: 3
        }).setOrigin(0.5).setAlpha(0.72).setDepth(1);
        this.add.text(l.x, l.y + 24, l.sub, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "16px",
          fontStyle: "italic",
          color: "#3d3024"
        }).setOrigin(0.5).setAlpha(0.7).setDepth(1);
      }
    }
    createPortMarker(portId) {
      const port = this.sim.ports.get(portId);
      if (!port) return;
      const x = port.def.nx * CHART_WIDTH;
      const y = port.def.ny * CHART_HEIGHT;
      const reg = REGION_INFO[port.def.region];
      const container = this.add.container(x, y).setDepth(6);
      const ring = this.add.circle(0, 0, 38, import_phaser.default.Display.Color.HexStringToColor(reg.colorHex).color, 0.14);
      ring.setStrokeStyle(3, import_phaser.default.Display.Color.HexStringToColor(reg.colorHex).color, 0.85);
      container.add(ring);
      const harborImg = this.add.image(0, -4, "port_harbor").setDisplaySize(54, 54);
      container.add(harborImg);
      const plate = this.add.rectangle(0, 32, 134, 24, 16182226, 0.92);
      plate.setStrokeStyle(1.5, 7361844, 0.9);
      container.add(plate);
      const nameText = this.add.text(0, 32, port.def.isCustomsHub ? `\u2693 ${port.def.name}` : port.def.name, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#221b14"
      }).setOrigin(0.5);
      container.add(nameText);
      const stockText = this.add.text(0, 50, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#3c2e1f",
        backgroundColor: "#f6ebd2cc",
        padding: { x: 4, y: 1 }
      }).setOrigin(0.5);
      container.add(stockText);
      const hitZone = this.add.circle(0, 4, 46, 0, 0).setInteractive({ useHandCursor: true });
      hitZone.on("pointerdown", () => {
        if (this.sim.screen !== "playing") return;
        this.sim.selectPort(portId);
      });
      container.add(hitZone);
      this.portVisuals.set(portId, {
        container,
        ring,
        badgeIcons: [],
        stockText
      });
    }
    refreshPortMarkers() {
      for (const [portId, vis] of this.portVisuals.entries()) {
        const port = this.sim.ports.get(portId);
        if (!port) continue;
        const isSelected = this.sim.selectedPortId === portId;
        vis.ring.setScale(isSelected ? 1.18 : 1);
        vis.ring.setStrokeStyle(
          isSelected ? 4 : 2.5,
          isSelected ? 13934636 : import_phaser.default.Display.Color.HexStringToColor(REGION_INFO[port.def.region].colorHex).color,
          1
        );
        for (const b of vis.badgeIcons) b.destroy();
        vis.badgeIcons = [];
        const count = port.industries.length;
        port.industries.forEach((cid, i) => {
          const offsetX = (i - (count - 1) * 0.5) * 28;
          const icon = this.add.image(offsetX, -38, COMMODITIES[cid].spriteKey).setDisplaySize(26, 26);
          vis.container.add(icon);
          vis.badgeIcons.push(icon);
        });
        const totalStock = COMMODITY_ORDER.reduce((a, c) => a + port.stockpile[c], 0);
        vis.stockText.setText(totalStock > 0 ? `Stock: ${totalStock}` : "");
      }
    }
    createPatrolVisual(patrolId) {
      const patrol = this.sim.patrols.find((p) => p.id === patrolId);
      if (!patrol) return;
      const container = this.add.container(patrol.x, patrol.y).setDepth(9);
      const ring = this.add.circle(0, 0, patrol.detectRadius, 9840932, 0.08);
      ring.setStrokeStyle(2, 9840932, 0.42);
      container.add(ring);
      const sprite = this.add.image(0, 0, "royal_patrol").setDisplaySize(64, 64);
      container.add(sprite);
      const label = this.add.text(0, 32, patrol.name, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#7a1915",
        backgroundColor: "#f6ebd2cc",
        padding: { x: 4, y: 1 }
      }).setOrigin(0.5);
      container.add(label);
      this.patrolVisuals.set(patrolId, { container, sprite, ring });
    }
    syncVesselVisuals() {
      const activeIds = new Set(this.sim.vessels.map((v) => v.id));
      for (const [id, vis] of this.vesselVisuals.entries()) {
        if (!activeIds.has(id)) {
          vis.container.destroy();
          this.vesselVisuals.delete(id);
        }
      }
      for (const v of this.sim.vessels) {
        let vis = this.vesselVisuals.get(v.id);
        const spec = VESSEL_SPECS[v.vesselClass];
        if (!vis) {
          const container = this.add.container(v.x, v.y).setDepth(12);
          const selectRing = this.add.circle(0, 0, 32, 13934636, 0.16);
          selectRing.setStrokeStyle(3, 13934636, 0.95);
          selectRing.setVisible(false);
          container.add(selectRing);
          const sprite = this.add.image(0, 0, spec.spriteKey).setDisplaySize(54, 54);
          container.add(sprite);
          const cargoIcon = this.add.image(20, -20, "comm_timber").setDisplaySize(22, 22).setVisible(false);
          container.add(cargoIcon);
          const hit = this.add.circle(0, 0, 34, 0, 0).setInteractive({ useHandCursor: true });
          hit.on("pointerdown", () => {
            if (this.sim.screen !== "playing") return;
            this.sim.selectVessel(v.id);
          });
          container.add(hit);
          vis = { container, sprite, cargoIcon, selectRing, wakeTimer: 0 };
          this.vesselVisuals.set(v.id, vis);
        }
        if (vis.sprite.texture.key !== spec.spriteKey) {
          vis.sprite.setTexture(spec.spriteKey);
          vis.sprite.setDisplaySize(v.vesselClass === "brigantine" ? 66 : 54, v.vesselClass === "brigantine" ? 66 : 54);
        }
        vis.selectRing.setVisible(this.sim.selectedVesselId === v.id);
      }
    }
    initWeatherParticles() {
      this.weatherParticles = [];
      for (let i = 0; i < 28; i++) {
        this.weatherParticles.push({
          x: Math.random() * CHART_WIDTH,
          y: Math.random() * CHART_HEIGHT,
          vx: 14 + Math.random() * 22,
          vy: 16 + Math.random() * 26,
          size: 2.5 + Math.random() * 3,
          alpha: 0.25 + Math.random() * 0.4
        });
      }
    }
    layoutCamera() {
      const w = this.scale.width;
      const h = this.scale.height;
      if (w <= 0 || h <= 0) return;
      const zoomX = w / CHART_WIDTH;
      const zoomY = h / CHART_HEIGHT;
      const zoom = Math.max(zoomX, zoomY);
      this.cameras.main.setZoom(zoom);
      this.cameras.main.centerOn(CHART_WIDTH * 0.49, CHART_HEIGHT * 0.49);
    }
    spawnCallout(x, y, text, color) {
      const label = this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color,
        backgroundColor: "#f8f0dce6",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5).setDepth(25);
      this.tweens.add({
        targets: label,
        y: y - 46,
        alpha: 0,
        duration: 2100,
        ease: "Cubic.easeOut",
        onComplete: () => label.destroy()
      });
    }
    spawnBurstRing(x, y, color) {
      const ring = this.add.circle(x, y, 16, color, 0.25).setDepth(24);
      ring.setStrokeStyle(4, color, 0.9);
      this.tweens.add({
        targets: ring,
        scale: 3.4,
        alpha: 0,
        duration: 650,
        ease: "Quad.easeOut",
        onComplete: () => ring.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.sim.step(dt);
      this.onTickCallback?.();
      this.drawSeaLanes();
      this.updateVesselSprites(dt);
      this.updatePatrolSprites();
      this.drawWeatherAndWakes(dt);
    }
    drawSeaLanes() {
      this.routesGfx.clear();
      for (const v of this.sim.vessels) {
        const isSelected = this.sim.selectedVesselId === v.id;
        const color = v.mode === "smuggle" ? 9840932 : isSelected ? 13934636 : 2772316;
        const alpha = isSelected ? 0.9 : 0.48;
        const width = isSelected ? 4 : 2.5;
        this.routesGfx.lineStyle(width, color, alpha);
        const steps = 20;
        for (let i = 0; i < steps; i += 2) {
          const p1 = this.sim.getSeaLanePoint(v.originPortId, v.destPortId, i / steps, v.mode);
          const p2 = this.sim.getSeaLanePoint(v.originPortId, v.destPortId, (i + 1.2) / steps, v.mode);
          this.routesGfx.beginPath();
          this.routesGfx.moveTo(p1.x, p1.y);
          this.routesGfx.lineTo(p2.x, p2.y);
          this.routesGfx.strokePath();
        }
      }
    }
    updateVesselSprites(dt) {
      for (const v of this.sim.vessels) {
        const vis = this.vesselVisuals.get(v.id);
        if (!vis) continue;
        vis.container.setPosition(v.x, v.y);
        const movingLeft = Math.cos(v.angle) < 0;
        vis.sprite.setFlipX(movingLeft);
        vis.sprite.setRotation(Math.sin(this.time.now * 4e-3 + v.x * 0.02) * 0.06);
        if (v.carrying) {
          vis.cargoIcon.setVisible(true);
          const key = COMMODITIES[v.carrying.commodity].spriteKey;
          if (vis.cargoIcon.texture.key !== key) vis.cargoIcon.setTexture(key);
        } else {
          vis.cargoIcon.setVisible(false);
        }
        vis.wakeTimer += dt;
        if (vis.wakeTimer > 0.25 && v.statusText !== "Awaiting cargo") {
          vis.wakeTimer = 0;
          const wake = this.add.circle(v.x, v.y + 14, 5, 16315363, 0.55).setDepth(4);
          this.tweens.add({
            targets: wake,
            scale: 2.6,
            alpha: 0,
            duration: 750,
            onComplete: () => wake.destroy()
          });
        }
      }
    }
    updatePatrolSprites() {
      for (const p of this.sim.patrols) {
        const vis = this.patrolVisuals.get(p.id);
        if (!vis) continue;
        const prevX = vis.container.x;
        vis.container.setPosition(p.x, p.y);
        if (Math.abs(p.x - prevX) > 0.1) {
          vis.sprite.setFlipX(p.x < prevX);
        }
        vis.sprite.setRotation(Math.sin(this.time.now * 3e-3 + p.y * 0.01) * 0.05);
      }
    }
    drawWeatherAndWakes(dt) {
      this.fxGfx.clear();
      const season = this.sim.currentSeason;
      if (season !== "autumn" && season !== "winter") return;
      for (const pt of this.weatherParticles) {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        if (pt.x > CHART_WIDTH) pt.x = 0;
        if (pt.y > CHART_HEIGHT) pt.y = 0;
        if (season === "winter") {
          if (pt.y < CHART_HEIGHT * 0.58) {
            this.fxGfx.fillStyle(16777215, pt.alpha * 0.85);
            this.fxGfx.fillCircle(pt.x, pt.y, pt.size);
          }
        } else if (season === "autumn") {
          if (pt.x < CHART_WIDTH * 0.65) {
            this.fxGfx.fillStyle(12742185, pt.alpha * 0.7);
            this.fxGfx.fillEllipse(pt.x, pt.y, pt.size * 2.2, pt.size * 1.1);
          }
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim/TradeSim.ts
  var SHIP_NAMES = [
    "Sloop Abigail",
    "Sloop Providence",
    "Sloop Mayflower II",
    "Sloop Endeavour",
    "Sloop Fairwind"
  ];
  function emptyStockpile() {
    return {
      timber: 0,
      fish: 0,
      wheat: 0,
      iron: 0,
      tobacco: 0,
      rice: 0,
      indigo: 0
    };
  }
  var TradeSim = class extends eventemitter3_default {
    screen = "title";
    gold = 180;
    score = 0;
    reputation = 3;
    maxReputation = 5;
    contractsCompleted = 0;
    contractsTarget = 6;
    year = 1;
    seasonIndex = 0;
    // 0..3
    seasonElapsed = 0;
    speedMultiplier = 1;
    paused = false;
    ports = /* @__PURE__ */ new Map();
    vessels = [];
    patrols = [];
    contracts = [];
    selectedPortId = null;
    selectedVesselId = null;
    lastFailureReason = null;
    nextContractSeq = 1;
    nextShipSeq = 1;
    constructor() {
      super();
      this.resetWorld();
    }
    resetWorld() {
      this.gold = 180;
      this.score = 0;
      this.reputation = 3;
      this.contractsCompleted = 0;
      this.year = 1;
      this.seasonIndex = 0;
      this.seasonElapsed = 0;
      this.speedMultiplier = 1;
      this.paused = false;
      this.selectedPortId = null;
      this.selectedVesselId = null;
      this.lastFailureReason = null;
      this.nextContractSeq = 1;
      this.nextShipSeq = 1;
      this.ports.clear();
      for (const def of PORTS) {
        const stock = emptyStockpile();
        for (const ind of def.startingIndustries) {
          stock[ind] = 4;
        }
        this.ports.set(def.id, {
          def,
          industries: [...def.startingIndustries],
          warehouseLevel: 1,
          stockpile: stock,
          productionAccum: emptyStockpile()
        });
      }
      this.vessels = [];
      this.spawnVessel("portsmouth", "charleston", "timber", "legal");
      this.spawnVessel("philadelphia", "boston", "wheat", "legal");
      this.patrols = [
        {
          id: "patrol_north",
          name: "HMS Vigilant",
          waypoints: [
            { nx: 0.72, ny: 0.14 },
            { nx: 0.62, ny: 0.28 },
            { nx: 0.54, ny: 0.44 },
            { nx: 0.66, ny: 0.34 }
          ],
          segmentIndex: 0,
          t: 0,
          x: 0.72 * CHART_WIDTH,
          y: 0.14 * CHART_HEIGHT,
          detectRadius: 112
        },
        {
          id: "patrol_south",
          name: "HMS Crown",
          waypoints: [
            { nx: 0.5, ny: 0.52 },
            { nx: 0.56, ny: 0.72 },
            { nx: 0.47, ny: 0.85 },
            { nx: 0.45, ny: 0.64 }
          ],
          segmentIndex: 0,
          t: 0.3,
          x: 0.5 * CHART_WIDTH,
          y: 0.52 * CHART_HEIGHT,
          detectRadius: 112
        }
      ];
      this.contracts = [];
      this.contracts.push(this.createInitialContract(0));
      this.contracts.push(this.createInitialContract(1));
      this.emit("stateChanged");
    }
    startGame() {
      this.resetWorld();
      this.screen = "playing";
      this.emit("sfx", "bell");
      this.emit("alert", {
        type: "info",
        text: "Welcome, Factor! Click any port to assign regional industries, or select a sloop to route cargo for Crown Contracts."
      });
      this.emit("stateChanged");
    }
    get currentSeason() {
      return SEASONS[this.seasonIndex].id;
    }
    getPortWorldPos(portId) {
      const p = this.ports.get(portId);
      if (!p) return { x: 0, y: 0, dockX: 0, dockY: 0 };
      const x = p.def.nx * CHART_WIDTH;
      const y = p.def.ny * CHART_HEIGHT;
      return { x, y, dockX: x + p.def.dockOffsetX, dockY: y + p.def.dockOffsetY };
    }
    /**
     * Compute a smooth curved offshore sea lane (Quadratic Bezier) between two ports
     * so sloops stay in the Atlantic ocean and never cross inland peninsulas.
     */
    getSeaLanePoint(fromId, toId, t, mode) {
      const a = this.getPortWorldPos(fromId);
      const b = this.getPortWorldPos(toId);
      const p0x = a.dockX;
      const p0y = a.dockY;
      const p2x = b.dockX;
      const p2y = b.dockY;
      const dist = Math.hypot(p2x - p0x, p2y - p0y);
      const bulge = Math.max(70, dist * (mode === "legal" ? 0.34 : 0.22));
      const midX = (p0x + p2x) * 0.5;
      const midY = (p0y + p2y) * 0.5;
      const cx = Math.min(CHART_WIDTH * 0.84, Math.max(p0x, p2x) * 0.35 + midX * 0.65 + bulge);
      const cy = midY;
      const u = 1 - t;
      const x = u * u * p0x + 2 * u * t * cx + t * t * p2x;
      const y = u * u * p0y + 2 * u * t * cy + t * t * p2y;
      const dx = 2 * u * (cx - p0x) + 2 * t * (p2x - cx);
      const dy = 2 * u * (cy - p0y) + 2 * t * (p2y - cy);
      return { x, y, dx, dy };
    }
    getSeaLaneLength(fromId, toId, mode) {
      let len = 0;
      let prev = this.getSeaLanePoint(fromId, toId, 0, mode);
      const steps = 12;
      for (let i = 1; i <= steps; i++) {
        const pt = this.getSeaLanePoint(fromId, toId, i / steps, mode);
        len += Math.hypot(pt.x - prev.x, pt.y - prev.y);
        prev = pt;
      }
      return Math.max(120, len);
    }
    spawnVessel(originPortId, destPortId, commodity, mode) {
      const idx = this.nextShipSeq++;
      const name = SHIP_NAMES[(idx - 1) % SHIP_NAMES.length] || `Sloop #${idx}`;
      const pos = this.getPortWorldPos(originPortId);
      const vessel = {
        id: `ship_${idx}`,
        name,
        vesselClass: "sloop",
        originPortId,
        destPortId,
        commodity,
        mode,
        leg: "to_dest",
        progress: 0.08 * (idx % 3),
        x: pos.dockX,
        y: pos.dockY,
        angle: 0,
        carrying: null,
        statusText: "Loading at dock",
        interceptCooldown: 0
      };
      this.tryLoadVessel(vessel);
      this.vessels.push(vessel);
      return vessel;
    }
    assignIndustry(portId, commodity) {
      const port = this.ports.get(portId);
      if (!port) return { ok: false, message: "Port not found." };
      const comm = COMMODITIES[commodity];
      if (port.industries.includes(commodity)) {
        if (port.industries.length <= 1) {
          return { ok: false, message: `${port.def.name} must keep at least one active industry.` };
        }
        port.industries = port.industries.filter((c) => c !== commodity);
        this.emit("sfx", "parchment");
        this.emit("alert", {
          type: "info",
          text: `Closed ${comm.name} works at ${port.def.name}.`
        });
        this.emit("stateChanged");
        return { ok: true, message: `Removed ${comm.name}.` };
      }
      if (!port.def.viableCommodities.includes(commodity)) {
        const reason = explainGeographyMismatch(port.def, comm);
        this.lastFailureReason = reason;
        const pos2 = this.getPortWorldPos(portId);
        this.emit("sfx", "horn");
        this.emit("cropFailed", { portId, x: pos2.x, y: pos2.y, reason });
        this.emit("mapCallout", {
          x: pos2.x,
          y: pos2.y - 26,
          text: comm.warmCrop ? `\u2717 ${comm.name} Withered!` : `\u2717 Unsuitable Geography`,
          color: "#b52822"
        });
        this.emit("alert", { type: "error", text: reason });
        this.emit("stateChanged");
        return { ok: false, message: reason };
      }
      const maxSlots = port.warehouseLevel >= 2 ? 3 : 2;
      if (port.industries.length >= maxSlots) {
        const msg = `${port.def.name} has ${maxSlots}/${maxSlots} industry slots full. Upgrade its Warehouse to unlock a 3rd slot, or click an active industry to replace it.`;
        this.emit("alert", { type: "info", text: msg });
        return { ok: false, message: msg };
      }
      const buildCost = 25;
      if (this.gold < buildCost) {
        const msg = `Need \xA3${buildCost} Sterling to establish ${comm.name} at ${port.def.name}.`;
        this.emit("alert", { type: "error", text: msg });
        return { ok: false, message: msg };
      }
      this.gold -= buildCost;
      port.industries.push(commodity);
      port.stockpile[commodity] = Math.min(
        WAREHOUSE_CAPACITIES[port.warehouseLevel],
        port.stockpile[commodity] + 2
      );
      const pos = this.getPortWorldPos(portId);
      this.emit("sfx", "coin");
      this.emit("mapCallout", {
        x: pos.x,
        y: pos.y - 26,
        text: `+ ${comm.name} Established`,
        color: "#255c31"
      });
      this.emit("alert", {
        type: "success",
        text: `${comm.name} established in ${port.def.name}! Producing steady yields for regional trade.`
      });
      this.emit("stateChanged");
      return { ok: true, message: `${comm.name} established.` };
    }
    upgradeWarehouse(portId) {
      const port = this.ports.get(portId);
      if (!port || port.warehouseLevel >= 3) return false;
      const nextLvl = port.warehouseLevel + 1;
      const cost = WAREHOUSE_COSTS[nextLvl];
      if (this.gold < cost) {
        this.emit("alert", { type: "error", text: `Need \xA3${cost} to upgrade ${port.def.name} Warehouse.` });
        return false;
      }
      this.gold -= cost;
      port.warehouseLevel = nextLvl;
      const pos = this.getPortWorldPos(portId);
      this.emit("sfx", "coin");
      this.emit("mapCallout", {
        x: pos.x,
        y: pos.y - 28,
        text: `Warehouse Lvl ${nextLvl}!`,
        color: "#8f6b24"
      });
      this.emit("alert", {
        type: "success",
        text: `${port.def.name} Warehouse expanded to Level ${nextLvl} (Capacity ${WAREHOUSE_CAPACITIES[nextLvl]}).`
      });
      this.emit("stateChanged");
      return true;
    }
    buySloop() {
      if (this.vessels.length >= 5) {
        this.emit("alert", { type: "info", text: "Fleet limit reached (5 vessels)." });
        return false;
      }
      const cost = VESSEL_SPECS.sloop.buyCost;
      if (this.gold < cost) {
        this.emit("alert", { type: "error", text: `Need \xA3${cost} Sterling to commission a new Merchant Sloop.` });
        return false;
      }
      this.gold -= cost;
      const v = this.spawnVessel("charleston", "boston", "auto", "legal");
      this.selectedVesselId = v.id;
      this.selectedPortId = null;
      this.emit("sfx", "sail");
      this.emit("alert", {
        type: "success",
        text: `Commissioned ${v.name}! Set its trade route in the Inspector.`
      });
      this.emit("stateChanged");
      return true;
    }
    upgradeVesselToBrigantine(vesselId) {
      const v = this.vessels.find((s) => s.id === vesselId);
      if (!v || v.vesselClass === "brigantine") return false;
      const cost = VESSEL_SPECS.brigantine.upgradeCost;
      if (this.gold < cost) {
        this.emit("alert", { type: "error", text: `Need \xA3${cost} to refit ${v.name} into a Brigantine.` });
        return false;
      }
      this.gold -= cost;
      v.vesselClass = "brigantine";
      v.name = v.name.replace("Sloop", "Brigantine");
      this.emit("sfx", "bell");
      this.emit("mapCallout", {
        x: v.x,
        y: v.y - 24,
        text: "Upgraded to Brigantine!",
        color: "#8f6b24"
      });
      this.emit("alert", {
        type: "success",
        text: `${v.name} refitted! Cargo capacity doubled (12) and faster coastal speed.`
      });
      this.emit("stateChanged");
      return true;
    }
    updateVesselRoute(vesselId, originPortId, destPortId, commodity, mode) {
      const v = this.vessels.find((s) => s.id === vesselId);
      if (!v || originPortId === destPortId) return;
      const routeChanged = v.originPortId !== originPortId || v.destPortId !== destPortId;
      v.originPortId = originPortId;
      v.destPortId = destPortId;
      v.commodity = commodity;
      v.mode = mode;
      if (routeChanged) {
        v.leg = "to_dest";
        v.progress = 0;
        v.carrying = null;
        this.tryLoadVessel(v);
      }
      this.emit("sfx", "sail");
      this.emit("stateChanged");
    }
    selectPort(portId) {
      this.selectedPortId = portId;
      if (portId) {
        this.selectedVesselId = null;
        this.emit("sfx", "parchment");
      }
      this.emit("stateChanged");
    }
    selectVessel(vesselId) {
      this.selectedVesselId = vesselId;
      if (vesselId) {
        this.selectedPortId = null;
        this.emit("sfx", "parchment");
      }
      this.emit("stateChanged");
    }
    toggleSpeed() {
      this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
      this.emit("sfx", "parchment");
      this.emit("stateChanged");
    }
    setPaused(p) {
      this.paused = p;
      this.emit("stateChanged");
    }
    /**
     * Main fixed-step simulation advance (seconds).
     */
    step(rawDt) {
      if (rawDt <= 0) return;
      if (this.screen === "title") {
        this.stepPatrols(rawDt * 0.6);
        this.stepVessels(rawDt * 0.5, true);
        return;
      }
      if (this.screen !== "playing" || this.paused) return;
      const dt = rawDt * this.speedMultiplier;
      this.stepSeason(dt);
      this.stepProduction(dt);
      this.stepPatrols(dt);
      this.stepVessels(dt, false);
    }
    stepSeason(dt) {
      const cur = SEASONS[this.seasonIndex];
      this.seasonElapsed += dt;
      if (this.seasonElapsed >= cur.durationSec) {
        this.seasonElapsed -= cur.durationSec;
        this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
        if (this.seasonIndex === 0) {
          this.year += 1;
        }
        const next = SEASONS[this.seasonIndex];
        this.emit("sfx", "season");
        this.emit("seasonChanged", next.id, this.year);
        this.emit("alert", {
          type: "info",
          text: `${next.label}, Year ${this.year}: ${next.subtitle}.`
        });
        this.checkContractDeadlines();
        this.emit("stateChanged");
      }
    }
    stepProduction(dt) {
      const season = this.currentSeason;
      let changed = false;
      for (const port of this.ports.values()) {
        const cap = WAREHOUSE_CAPACITIES[port.warehouseLevel];
        const totalStored = COMMODITY_ORDER.reduce((acc, c) => acc + port.stockpile[c], 0);
        if (totalStored >= cap) continue;
        for (const commId of port.industries) {
          const comm = COMMODITIES[commId];
          let rate = 0.48 * (1 + (port.warehouseLevel - 1) * 0.18);
          if (season === "autumn" && (comm.warmCrop || commId === "wheat")) {
            rate *= 1.5;
          } else if (season === "winter" && port.def.region === "new_england") {
            rate *= 0.6;
          } else if (season === "winter" && port.def.region === "middle" && commId === "wheat") {
            rate *= 0.7;
          }
          port.productionAccum[commId] += rate * dt;
          if (port.productionAccum[commId] >= 1) {
            const gained = Math.floor(port.productionAccum[commId]);
            port.productionAccum[commId] -= gained;
            const space = Math.max(0, cap - totalStored);
            const actual = Math.min(gained, space);
            if (actual > 0) {
              port.stockpile[commId] += actual;
              changed = true;
            }
          }
        }
      }
      if (changed) {
        this.emit("stateChanged");
      }
    }
    stepPatrols(dt) {
      const speed = 78;
      for (const p of this.patrols) {
        const a = p.waypoints[p.segmentIndex];
        const b = p.waypoints[(p.segmentIndex + 1) % p.waypoints.length];
        const ax = a.nx * CHART_WIDTH;
        const ay = a.ny * CHART_HEIGHT;
        const bx = b.nx * CHART_WIDTH;
        const by = b.ny * CHART_HEIGHT;
        const segLen = Math.max(10, Math.hypot(bx - ax, by - ay));
        p.t += speed * dt / segLen;
        if (p.t >= 1) {
          p.t -= 1;
          p.segmentIndex = (p.segmentIndex + 1) % p.waypoints.length;
        }
        const na = p.waypoints[p.segmentIndex];
        const nb = p.waypoints[(p.segmentIndex + 1) % p.waypoints.length];
        p.x = (na.nx + (nb.nx - na.nx) * p.t) * CHART_WIDTH;
        p.y = (na.ny + (nb.ny - na.ny) * p.t) * CHART_HEIGHT;
      }
    }
    stepVessels(dt, demoMode) {
      const season = this.currentSeason;
      const windMult = season === "summer" ? 1.15 : season === "winter" ? 0.85 : 1;
      for (const v of this.vessels) {
        if (v.interceptCooldown > 0) v.interceptCooldown = Math.max(0, v.interceptCooldown - dt);
        const fromId = v.leg === "to_dest" ? v.originPortId : v.destPortId;
        const toId = v.leg === "to_dest" ? v.destPortId : v.originPortId;
        const spec = VESSEL_SPECS[v.vesselClass];
        const modeMult = v.mode === "smuggle" ? 1.24 : 0.94;
        const laneLen = this.getSeaLaneLength(fromId, toId, v.mode);
        const speed = spec.speedPxPerSec * windMult * modeMult;
        if (!demoMode && v.leg === "to_dest" && v.progress === 0 && !v.carrying) {
          this.tryLoadVessel(v);
          if (!v.carrying) {
            const pos = this.getPortWorldPos(v.originPortId);
            v.x = pos.dockX;
            v.y = pos.dockY;
            v.statusText = "Awaiting cargo";
            continue;
          }
        }
        v.progress += speed * dt / laneLen;
        const pt = this.getSeaLanePoint(fromId, toId, Math.min(1, v.progress), v.mode);
        v.x = pt.x;
        v.y = pt.y;
        v.angle = Math.atan2(pt.dy, pt.dx);
        if (!demoMode && v.mode === "smuggle" && v.carrying && COMMODITIES[v.carrying.commodity].enumerated && v.interceptCooldown <= 0) {
          for (const patrol of this.patrols) {
            const d = Math.hypot(v.x - patrol.x, v.y - patrol.y);
            if (d < patrol.detectRadius) {
              this.handlePatrolInterception(v, patrol);
              break;
            }
          }
        }
        if (v.progress >= 1) {
          v.progress = 0;
          if (v.leg === "to_dest") {
            if (!demoMode) this.deliverCargo(v);
            v.leg = "to_origin";
            v.statusText = `Returning to ${this.ports.get(v.originPortId)?.def.name ?? ""}`;
          } else {
            v.leg = "to_dest";
            if (!demoMode) this.tryLoadVessel(v);
          }
        }
      }
    }
    tryLoadVessel(v) {
      const origin = this.ports.get(v.originPortId);
      if (!origin) return;
      const cap = VESSEL_SPECS[v.vesselClass].capacity;
      let chosen = null;
      if (v.commodity !== "auto") {
        if (origin.stockpile[v.commodity] > 0) chosen = v.commodity;
      } else {
        const needed = this.contracts.filter((c) => !c.completed && c.destPortId === v.destPortId).flatMap((c) => c.items.filter((i) => i.delivered < i.required).map((i) => i.commodity));
        for (const n of needed) {
          if (origin.stockpile[n] > 0) {
            chosen = n;
            break;
          }
        }
        if (!chosen) {
          let bestAmt = 0;
          for (const c of COMMODITY_ORDER) {
            if (origin.stockpile[c] > bestAmt) {
              bestAmt = origin.stockpile[c];
              chosen = c;
            }
          }
        }
      }
      if (chosen && origin.stockpile[chosen] > 0) {
        const take = Math.min(cap, origin.stockpile[chosen]);
        origin.stockpile[chosen] -= take;
        v.carrying = { commodity: chosen, amount: take };
        v.statusText = `Hauling ${take} ${COMMODITIES[chosen].name}`;
      } else {
        v.carrying = null;
        v.statusText = "Awaiting cargo";
      }
    }
    deliverCargo(v) {
      if (!v.carrying) return;
      const dest = this.ports.get(v.destPortId);
      const origin = this.ports.get(v.originPortId);
      if (!dest) return;
      const { commodity, amount } = v.carrying;
      const comm = COMMODITIES[commodity];
      v.carrying = null;
      const crossRegionMult = origin && origin.def.region !== dest.def.region ? 1.35 : 1;
      let gross = Math.round(amount * comm.baseValue * crossRegionMult);
      let taxNote = "";
      if (comm.enumerated && v.mode === "legal") {
        const duty = Math.round(gross * 0.15);
        gross -= duty;
        taxNote = ` (-\xA3${duty} Duty)`;
      } else if (comm.enumerated && v.mode === "smuggle") {
        gross = Math.round(gross * 1.15);
        taxNote = " (Smuggled!)";
      }
      this.gold += gross;
      this.score += gross;
      const pos = this.getPortWorldPos(dest.def.id);
      this.emit("sfx", "coin");
      this.emit("mapCallout", {
        x: pos.x,
        y: pos.y - 24,
        text: `+\xA3${gross} (${amount} ${comm.name})${taxNote}`,
        color: "#255c31"
      });
      for (const contract of this.contracts) {
        if (contract.completed || contract.destPortId !== dest.def.id) continue;
        for (const item of contract.items) {
          if (item.commodity === commodity && item.delivered < item.required) {
            item.delivered = Math.min(item.required, item.delivered + amount);
          }
        }
        if (contract.items.every((i) => i.delivered >= i.required)) {
          this.completeContract(contract);
        }
      }
      this.emit("stateChanged");
    }
    handlePatrolInterception(v, patrol) {
      const lost = v.carrying;
      v.carrying = null;
      v.interceptCooldown = 9;
      const fine = Math.min(this.gold, 35);
      this.gold -= fine;
      this.emit("sfx", "horn");
      this.emit("patrolIntercept", { vesselId: v.id, x: v.x, y: v.y });
      this.emit("mapCallout", {
        x: v.x,
        y: v.y - 26,
        text: `SEIZED! -\xA3${fine}`,
        color: "#b52822"
      });
      this.emit("alert", {
        type: "error",
        text: `${patrol.name} intercepted ${v.name} smuggling ${lost ? COMMODITIES[lost.commodity].name : "goods"}! Cargo confiscated & \xA3${fine} Navigation Act fine levied.`
      });
      this.emit("stateChanged");
    }
    completeContract(contract) {
      contract.completed = true;
      this.contractsCompleted += 1;
      this.gold += contract.rewardGold;
      this.score += contract.rewardGold * 2;
      this.reputation = Math.min(this.maxReputation, this.reputation + 1);
      this.emit("sfx", "bell");
      this.emit("alert", {
        type: "success",
        text: `Crown Contract Fulfilled: "${contract.title}"! Earned \xA3${contract.rewardGold} & +1 Reputation.`
      });
      if (this.contractsCompleted >= this.contractsTarget) {
        this.screen = "gameover";
        this.emit(
          "gameOver",
          true,
          `You fulfilled all ${this.contractsTarget} Royal Crown Contracts and mastered colonial regional specialization across the Thirteen Colonies!`
        );
        this.emit("stateChanged");
        return;
      }
      this.contracts = this.contracts.filter((c) => !c.completed);
      while (this.contracts.length < 2) {
        this.contracts.push(this.generateDynamicContract());
      }
    }
    checkContractDeadlines() {
      const expired = [];
      for (const c of this.contracts) {
        if (c.completed) continue;
        if (this.year > c.deadlineYear || this.year === c.deadlineYear && this.seasonIndex > c.deadlineSeasonIndex) {
          expired.push(c);
        }
      }
      for (const c of expired) {
        this.reputation = Math.max(0, this.reputation - 1);
        this.emit("sfx", "horn");
        this.emit("alert", {
          type: "error",
          text: `Contract Expired: "${c.title}" missed its Crown deadline! -1 Reputation.`
        });
      }
      if (expired.length > 0) {
        this.contracts = this.contracts.filter((c) => !expired.includes(c));
        if (this.reputation <= 0) {
          this.screen = "gameover";
          this.emit(
            "gameOver",
            false,
            "Your Royal Factor Charter was revoked after too many missed Crown deadlines. Reorganize your regional ports and try again!"
          );
          return;
        }
        while (this.contracts.length < 2) {
          this.contracts.push(this.generateDynamicContract());
        }
      }
    }
    createInitialContract(idx) {
      const seq = this.nextContractSeq++;
      if (idx === 0) {
        return {
          id: `contract_${seq}`,
          title: "Southern Shipyard Timber",
          destPortId: "charleston",
          items: [{ commodity: "timber", required: 10, delivered: 0 }],
          rewardGold: 95,
          deadlineYear: 1,
          deadlineSeasonIndex: 3,
          // End of Winter Yr 1
          completed: false
        };
      }
      return {
        id: `contract_${seq}`,
        title: "Boston Winter Grain",
        destPortId: "boston",
        items: [{ commodity: "wheat", required: 10, delivered: 0 }],
        rewardGold: 105,
        deadlineYear: 2,
        deadlineSeasonIndex: 0,
        // Spring Yr 2
        completed: false
      };
    }
    generateDynamicContract() {
      const seq = this.nextContractSeq++;
      const templates = [
        {
          title: "Royal Navy Tobacco Export",
          destPortId: "boston",
          items: [{ commodity: "tobacco", required: 10, delivered: 0 }],
          rewardGold: 135
        },
        {
          title: "New York Dye & Grain",
          destPortId: "new_york",
          items: [
            { commodity: "indigo", required: 8 },
            { commodity: "fish", required: 8 }
          ],
          rewardGold: 150
        },
        {
          title: "Charleston Iron & Timber",
          destPortId: "charleston",
          items: [
            { commodity: "iron", required: 8 },
            { commodity: "timber", required: 8 }
          ],
          rewardGold: 145
        },
        {
          title: "Philadelphia Carolina Rice",
          destPortId: "philadelphia",
          items: [{ commodity: "rice", required: 12 }],
          rewardGold: 130
        },
        {
          title: "Williamsburg Northern Cod",
          destPortId: "williamsburg",
          items: [
            { commodity: "fish", required: 10 },
            { commodity: "wheat", required: 8 }
          ],
          rewardGold: 140
        }
      ];
      const tpl = templates[(seq - 3) % templates.length];
      let totalSeasons = (this.year - 1) * 4 + this.seasonIndex + 3;
      const deadlineYear = Math.floor(totalSeasons / 4) + 1;
      const deadlineSeasonIndex = totalSeasons % 4;
      return {
        id: `contract_${seq}`,
        title: tpl.title,
        destPortId: tpl.destPortId,
        items: tpl.items.map((i) => ({ commodity: i.commodity, required: i.required, delivered: 0 })),
        rewardGold: tpl.rewardGold,
        deadlineYear,
        deadlineSeasonIndex,
        completed: false
      };
    }
    getSnapshot() {
      const cur = SEASONS[this.seasonIndex];
      return {
        screen: this.screen,
        score: this.score,
        gold: this.gold,
        reputation: this.reputation,
        maxReputation: this.maxReputation,
        contractsCompleted: this.contractsCompleted,
        contractsTarget: this.contractsTarget,
        year: this.year,
        season: cur.id,
        seasonProgress: Math.min(1, this.seasonElapsed / cur.durationSec),
        speedMultiplier: this.speedMultiplier,
        paused: this.paused,
        portsCount: this.ports.size,
        vesselsCount: this.vessels.length,
        selectedPortId: this.selectedPortId,
        selectedVesselId: this.selectedVesselId,
        lastFailureReason: this.lastFailureReason
      };
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    onToggleMute;
    isMuted;
    onStartClicked;
    hudRoot = document.getElementById("hud-root");
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start");
    ledgerModal = document.getElementById("ledger-modal");
    gameoverModal = document.getElementById("gameover-modal");
    seasonLabel = document.getElementById("season-label");
    seasonFill = document.getElementById("season-fill");
    hudGold = document.getElementById("hud-gold");
    hudRep = document.getElementById("hud-rep");
    btnSpeed = document.getElementById("btn-speed");
    btnPause = document.getElementById("btn-pause");
    btnLedger = document.getElementById("btn-ledger");
    btnMute = document.getElementById("btn-mute");
    inspectorPanel = document.getElementById("inspector-panel");
    contractsList = document.getElementById("contracts-list");
    contractsDone = document.getElementById("contracts-done");
    fleetBar = document.getElementById("fleet-bar");
    alertBanner = document.getElementById("alert-banner");
    alertTimer = null;
    lastInspectorKey = "";
    constructor(sim, opts) {
      this.sim = sim;
      this.onStartClicked = opts.onStartClicked;
      this.onToggleMute = opts.onToggleMute;
      this.isMuted = opts.isMuted;
      this.bindEvents();
    }
    setReady() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Start Voyage";
    }
    bindEvents() {
      const triggerStart = () => {
        if (this.btnStart.disabled || this.sim.screen !== "title") return;
        this.titleOverlay.classList.add("hud-hidden");
        this.hudRoot.classList.remove("hud-hidden");
        this.onStartClicked();
      };
      this.btnStart.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerStart();
      });
      this.titleOverlay.addEventListener("click", () => triggerStart());
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          triggerStart();
        }
      });
      this.btnSpeed.addEventListener("click", () => this.sim.toggleSpeed());
      this.btnPause.addEventListener("click", () => this.sim.setPaused(!this.sim.paused));
      const closeLedger = () => this.ledgerModal.classList.add("hud-hidden");
      this.btnLedger.addEventListener("click", () => {
        this.ledgerModal.classList.remove("hud-hidden");
        this.sim.emit("sfx", "parchment");
      });
      document.getElementById("btn-close-ledger")?.addEventListener("click", closeLedger);
      document.getElementById("btn-close-ledger-2")?.addEventListener("click", closeLedger);
      this.btnMute.addEventListener("click", () => {
        const muted = this.onToggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      document.getElementById("btn-restart")?.addEventListener("click", () => {
        this.gameoverModal.classList.add("hud-hidden");
        this.hudRoot.classList.remove("hud-hidden");
        this.sim.startGame();
      });
      this.sim.on("stateChanged", () => this.render());
      this.sim.on("alert", ({ type, text }) => this.showAlert(type, text));
      this.sim.on("gameOver", (won, reason) => this.showGameOver(won, reason));
    }
    showAlert(type, text) {
      this.alertBanner.className = `visible ${type}`;
      this.alertBanner.textContent = text;
      if (this.alertTimer !== null) window.clearTimeout(this.alertTimer);
      this.alertTimer = window.setTimeout(() => {
        this.alertBanner.classList.remove("visible");
      }, type === "error" ? 5600 : 4e3);
    }
    showGameOver(won, reason) {
      document.getElementById("gameover-eyebrow").textContent = won ? "Royal Commendation" : "Charter Revoked";
      document.getElementById("gameover-title").textContent = won ? "Grand Colonial Factor" : "Charter Lost";
      document.getElementById("gameover-desc").textContent = reason;
      document.getElementById("gameover-stats").textContent = `Treasury: \xA3${this.sim.gold} \xB7 Contracts: ${this.sim.contractsCompleted}/${this.sim.contractsTarget} \xB7 Year ${this.sim.year}`;
      this.gameoverModal.classList.remove("hud-hidden");
    }
    updateProgressTick() {
      const cur = SEASONS[this.sim.seasonIndex];
      const pct = Math.min(100, Math.round(this.sim.seasonElapsed / cur.durationSec * 100));
      this.seasonFill.style.width = `${pct}%`;
    }
    render() {
      if (this.sim.screen === "playing") {
        this.titleOverlay.classList.add("hud-hidden");
        this.hudRoot.classList.remove("hud-hidden");
      }
      const cur = SEASONS[this.sim.seasonIndex];
      this.seasonLabel.textContent = `${cur.label} \xB7 Yr ${this.sim.year}`;
      this.updateProgressTick();
      this.hudGold.textContent = `\xA3${this.sim.gold}`;
      this.hudRep.textContent = `${this.sim.reputation} / ${this.sim.maxReputation}`;
      this.btnSpeed.textContent = `${this.sim.speedMultiplier}\xD7`;
      this.btnSpeed.classList.toggle("active", this.sim.speedMultiplier === 2);
      this.btnPause.textContent = this.sim.paused ? "Resume" : "Pause";
      this.btnPause.classList.toggle("active", this.sim.paused);
      this.btnMute.textContent = this.isMuted() ? "Sound: Off" : "Sound: On";
      this.renderContracts();
      this.renderFleetBar();
      this.renderInspector();
    }
    renderContracts() {
      this.contractsDone.textContent = `${this.sim.contractsCompleted} / ${this.sim.contractsTarget}`;
      this.contractsList.innerHTML = "";
      for (const c of this.sim.contracts) {
        const destName = this.sim.ports.get(c.destPortId)?.def.name ?? c.destPortId;
        const deadlineLabel = `${SEASONS[c.deadlineSeasonIndex].label} Yr ${c.deadlineYear}`;
        const card = document.createElement("div");
        card.className = "contract-card";
        let itemsHtml = "";
        for (const item of c.items) {
          const comm = COMMODITIES[item.commodity];
          const pct = Math.min(100, Math.round(item.delivered / item.required * 100));
          itemsHtml += `
          <div class="contract-item">
            <div class="contract-item-left">
              <img src="${comm.imgPath}" alt="${comm.name}">
              <span>${comm.name} \u2192 <strong>${destName}</strong></span>
            </div>
            <strong>${item.delivered}/${item.required}</strong>
          </div>
          <div class="contract-prog-track"><div class="contract-prog-fill" style="width:${pct}%"></div></div>
        `;
        }
        card.innerHTML = `
        <div class="contract-top">
          <span>${c.title}</span>
          <span style="color:#a67417;">+\xA3${c.rewardGold}</span>
        </div>
        <div class="contract-deadline">Due: End of ${deadlineLabel}</div>
        ${itemsHtml}
      `;
        this.contractsList.appendChild(card);
      }
    }
    renderFleetBar() {
      this.fleetBar.innerHTML = "";
      for (const v of this.sim.vessels) {
        const spec = VESSEL_SPECS[v.vesselClass];
        const oName = this.sim.ports.get(v.originPortId)?.def.name ?? "";
        const dName = this.sim.ports.get(v.destPortId)?.def.name ?? "";
        const btn = document.createElement("button");
        btn.className = `ship-pill${this.sim.selectedVesselId === v.id ? " selected" : ""}${v.mode === "smuggle" ? " smuggling" : ""}`;
        btn.innerHTML = `
        <img src="${spec.imgPath}" alt="${v.name}">
        <span><strong>${v.name}</strong> \xB7 ${oName} \u2192 ${dName}${v.mode === "smuggle" ? " (Smuggle)" : ""}</span>
      `;
        btn.addEventListener("click", () => this.sim.selectVessel(v.id));
        this.fleetBar.appendChild(btn);
      }
      if (this.sim.vessels.length < 5) {
        const buyBtn = document.createElement("button");
        buyBtn.className = "ink-btn crimson";
        buyBtn.textContent = `+ Buy Sloop (\xA3${VESSEL_SPECS.sloop.buyCost})`;
        buyBtn.disabled = this.sim.gold < VESSEL_SPECS.sloop.buyCost;
        buyBtn.addEventListener("click", () => this.sim.buySloop());
        this.fleetBar.appendChild(buyBtn);
      }
    }
    renderInspector() {
      if (this.sim.selectedPortId) {
        const port = this.sim.ports.get(this.sim.selectedPortId);
        if (!port) {
          this.inspectorPanel.classList.remove("open");
          return;
        }
        this.inspectorPanel.classList.add("open");
        const reg = REGION_INFO[port.def.region];
        const cap = WAREHOUSE_CAPACITIES[port.warehouseLevel];
        const totalStored = COMMODITY_ORDER.reduce((a, c) => a + port.stockpile[c], 0);
        const maxSlots = port.warehouseLevel >= 2 ? 3 : 2;
        const stockChips = COMMODITY_ORDER.filter((c) => port.stockpile[c] > 0).map((c) => {
          const comm = COMMODITIES[c];
          return `<span class="stock-chip"><img src="${comm.imgPath}" alt="${comm.name}">${comm.name}: ${port.stockpile[c]}</span>`;
        }).join("") || '<span style="font-size:12px;color:#5a4a3a;">Warehouse empty \u2014 producing\u2026</span>';
        const nextCost = port.warehouseLevel < 3 ? WAREHOUSE_COSTS[port.warehouseLevel + 1] : 0;
        const upgradeHtml = port.warehouseLevel < 3 ? `<button class="ink-btn" id="btn-upg-wh" ${this.sim.gold < nextCost ? "disabled" : ""}>Expand Warehouse Lvl ${port.warehouseLevel + 1} (\xA3${nextCost})</button>` : `<span style="font-size:12px;font-weight:700;color:#2f5737;">Warehouse Maxed (Cap ${cap})</span>`;
        this.inspectorPanel.innerHTML = `
        <div class="panel-header">
          <div>
            <h3 class="panel-title">${port.def.name}</h3>
            <span class="region-badge ${reg.badgeClass}">${reg.name}</span>
            ${port.def.isCustomsHub ? '<span class="customs-badge">Crown Customs</span>' : ""}
          </div>
          <button class="close-btn" id="btn-close-insp">\xD7</button>
        </div>
        <div class="geo-box"><strong>Geography:</strong> ${port.def.geography}</div>
        <div class="section-label">Warehouse (${totalStored} / ${cap})</div>
        <div class="stockpile-grid">${stockChips}</div>
        ${upgradeHtml}
        <div class="section-label">Assign Industries (${port.industries.length}/${maxSlots} \xB7 \xA325 each)</div>
        <div class="industry-grid" id="ind-grid"></div>
      `;
        document.getElementById("btn-close-insp")?.addEventListener("click", () => this.sim.selectPort(null));
        document.getElementById("btn-upg-wh")?.addEventListener("click", () => this.sim.upgradeWarehouse(port.def.id));
        const grid = document.getElementById("ind-grid");
        for (const cid of COMMODITY_ORDER) {
          const comm = COMMODITIES[cid];
          const active = port.industries.includes(cid);
          const btn = document.createElement("button");
          btn.className = `comm-btn${active ? " assigned" : ""}`;
          btn.innerHTML = `
          <img src="${comm.imgPath}" alt="${comm.name}">
          <div>
            ${comm.name}
            <span class="comm-sub">${active ? "Active (Click to remove)" : comm.enumerated ? "Enumerated" : "Colonial Good"}</span>
          </div>
        `;
          btn.addEventListener("click", () => this.sim.assignIndustry(port.def.id, cid));
          grid.appendChild(btn);
        }
        this.lastInspectorKey = `port_${port.def.id}`;
        return;
      }
      if (this.sim.selectedVesselId) {
        const v = this.sim.vessels.find((s) => s.id === this.sim.selectedVesselId);
        if (!v) {
          this.inspectorPanel.classList.remove("open");
          return;
        }
        this.inspectorPanel.classList.add("open");
        const spec = VESSEL_SPECS[v.vesselClass];
        const key = `ship_${v.id}_${v.originPortId}_${v.destPortId}_${v.commodity}_${v.mode}_${v.vesselClass}_${this.sim.gold >= VESSEL_SPECS.brigantine.upgradeCost}`;
        if (this.lastInspectorKey === key) {
          const st = document.getElementById("ship-status-live");
          if (st) st.textContent = v.statusText;
          return;
        }
        this.lastInspectorKey = key;
        const portOptions = (selectedId) => PORTS.map(
          (p) => `<option value="${p.id}"${p.id === selectedId ? " selected" : ""}>${p.name} (${REGION_INFO[p.region].name})</option>`
        ).join("");
        const commOptions = `<option value="auto"${v.commodity === "auto" ? " selected" : ""}>Auto-Select Needed Cargo</option>` + COMMODITY_ORDER.map(
          (c) => `<option value="${c}"${v.commodity === c ? " selected" : ""}>${COMMODITIES[c].name}${COMMODITIES[c].enumerated ? " (Enumerated)" : ""}</option>`
        ).join("");
        const upgHtml = v.vesselClass === "sloop" ? `<button class="ink-btn crimson" id="btn-upg-ship" ${this.sim.gold < VESSEL_SPECS.brigantine.upgradeCost ? "disabled" : ""}>Refit to Brigantine (\xA3${VESSEL_SPECS.brigantine.upgradeCost} \xB7 12 Cargo)</button>` : `<span style="font-size:12px;font-weight:700;color:#8f6b24;">Brigantine Class (Max Capacity: 12)</span>`;
        this.inspectorPanel.innerHTML = `
        <div class="panel-header">
          <div>
            <h3 class="panel-title">${v.name}</h3>
            <span class="region-badge region-ne">${spec.label} \xB7 Cap ${spec.capacity}</span>
          </div>
          <button class="close-btn" id="btn-close-insp">\xD7</button>
        </div>
        <div class="geo-box" id="ship-status-live">${v.statusText}</div>
        <div class="route-row">
          <label class="section-label" for="sel-origin">Origin Port (Load)</label>
          <select class="route-select" id="sel-origin">${portOptions(v.originPortId)}</select>
        </div>
        <div class="route-row">
          <label class="section-label" for="sel-dest">Destination Port (Deliver)</label>
          <select class="route-select" id="sel-dest">${portOptions(v.destPortId)}</select>
        </div>
        <div class="route-row">
          <label class="section-label" for="sel-comm">Cargo Manifest</label>
          <select class="route-select" id="sel-comm">${commOptions}</select>
        </div>
        <div class="section-label">Navigation Act Clearance</div>
        <div class="mode-toggle">
          <button class="ink-btn${v.mode === "legal" ? " active" : ""}" id="btn-mode-legal">Legal Customs</button>
          <button class="ink-btn${v.mode === "smuggle" ? " crimson" : ""}" id="btn-mode-smuggle">Smuggle</button>
        </div>
        <div style="font-size:11.5px;color:#5a4a3a;line-height:1.3;">
          ${v.mode === "legal" ? "Clears Crown Customs safely. Enumerated crops pay 15% duty." : "Faster & tax-free (+15% black market), but Royal Patrols seize Enumerated crops!"}
        </div>
        ${upgHtml}
      `;
        document.getElementById("btn-close-insp")?.addEventListener("click", () => this.sim.selectVessel(null));
        document.getElementById("btn-upg-ship")?.addEventListener("click", () => this.sim.upgradeVesselToBrigantine(v.id));
        const applyRoute = (modeOverride) => {
          const o = document.getElementById("sel-origin").value;
          const d = document.getElementById("sel-dest").value;
          const c = document.getElementById("sel-comm").value;
          const m = modeOverride ?? v.mode;
          if (o === d) {
            this.showAlert("error", "Origin and Destination must be different ports.");
            return;
          }
          this.sim.updateVesselRoute(v.id, o, d, c, m);
        };
        document.getElementById("sel-origin")?.addEventListener("change", () => applyRoute());
        document.getElementById("sel-dest")?.addEventListener("change", () => applyRoute());
        document.getElementById("sel-comm")?.addEventListener("change", () => applyRoute());
        document.getElementById("btn-mode-legal")?.addEventListener("click", () => applyRoute("legal"));
        document.getElementById("btn-mode-smuggle")?.addEventListener("click", () => applyRoute("smuggle"));
        return;
      }
      this.inspectorPanel.classList.remove("open");
      this.lastInspectorKey = "";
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
    const audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: "colonial_trade_winds_mute"
    });
    const audioLoadPromise = audio.load({
      bgm: "assets/audio/bgm_seaboard.mp3",
      bell: "assets/audio/sfx_bell.wav",
      parchment: "assets/audio/sfx_parchment.wav",
      coin: "assets/audio/sfx_coin.wav",
      sail: "assets/audio/sfx_sail.wav",
      horn: "assets/audio/sfx_horn.wav",
      season: "assets/audio/sfx_season.wav"
    });
    let bgmStarted = false;
    const ensureAudioUnlocked = async () => {
      await audio.unlock();
      await audioLoadPromise;
      if (!bgmStarted) {
        bgmStarted = true;
        audio.playBgm("bgm", { loop: true, fadeMs: 600 });
      }
    };
    window.addEventListener(
      "pointerdown",
      () => {
        void ensureAudioUnlocked();
      },
      { once: true }
    );
    const sim = new TradeSim();
    sim.on("sfx", (key) => {
      if (bgmStarted || audio.context) {
        audio.playSfx(key);
      }
    });
    const hud = new HudController(sim, {
      onStartClicked: () => {
        void ensureAudioUnlocked();
        sim.startGame();
      },
      onToggleMute: () => {
        audio.toggleMute();
        return audio.isMuted();
      },
      isMuted: () => audio.isMuted()
    });
    const chartScene = new ChartScene();
    chartScene.bindRuntime(
      sim,
      () => {
        hud.setReady();
        hud.render();
      },
      () => {
        if (sim.screen === "playing") {
          hud.updateProgressTick();
        }
      }
    );
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1c282b",
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [chartScene]
    };
    const game = new import_phaser2.default.Game(config);
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        hud.render();
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      start() {
        sim.startGame();
      },
      selectPort(portId) {
        sim.selectPort(portId);
      },
      assignIndustry(portId, commodity) {
        return sim.assignIndustry(portId, commodity);
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUx1NVExVy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9DaGFydFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhL3dvcmxkRGF0YS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zaW0vVHJhZGVTaW0udHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGNyZWF0ZUF1ZGlvIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5pbXBvcnQgeyBDaGFydFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQ2hhcnRTY2VuZSc7XG5pbXBvcnQgeyBUcmFkZVNpbSB9IGZyb20gJy4vc2ltL1RyYWRlU2ltJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgaWYgZm9udCBsb2FkaW5nIGZhaWxzXG4gICAgfVxuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICBtdXRlU3RvcmFnZUtleTogJ2NvbG9uaWFsX3RyYWRlX3dpbmRzX211dGUnLFxuICB9KTtcblxuICBjb25zdCBhdWRpb0xvYWRQcm9taXNlID0gYXVkaW8ubG9hZCh7XG4gICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9zZWFib2FyZC5tcDMnLFxuICAgIGJlbGw6ICdhc3NldHMvYXVkaW8vc2Z4X2JlbGwud2F2JyxcbiAgICBwYXJjaG1lbnQ6ICdhc3NldHMvYXVkaW8vc2Z4X3BhcmNobWVudC53YXYnLFxuICAgIGNvaW46ICdhc3NldHMvYXVkaW8vc2Z4X2NvaW4ud2F2JyxcbiAgICBzYWlsOiAnYXNzZXRzL2F1ZGlvL3NmeF9zYWlsLndhdicsXG4gICAgaG9ybjogJ2Fzc2V0cy9hdWRpby9zZnhfaG9ybi53YXYnLFxuICAgIHNlYXNvbjogJ2Fzc2V0cy9hdWRpby9zZnhfc2Vhc29uLndhdicsXG4gIH0pO1xuXG4gIGxldCBiZ21TdGFydGVkID0gZmFsc2U7XG4gIGNvbnN0IGVuc3VyZUF1ZGlvVW5sb2NrZWQgPSBhc3luYyAoKSA9PiB7XG4gICAgYXdhaXQgYXVkaW8udW5sb2NrKCk7XG4gICAgYXdhaXQgYXVkaW9Mb2FkUHJvbWlzZTtcbiAgICBpZiAoIWJnbVN0YXJ0ZWQpIHtcbiAgICAgIGJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH07XG5cbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3BvaW50ZXJkb3duJyxcbiAgICAoKSA9PiB7XG4gICAgICB2b2lkIGVuc3VyZUF1ZGlvVW5sb2NrZWQoKTtcbiAgICB9LFxuICAgIHsgb25jZTogdHJ1ZSB9XG4gICk7XG5cbiAgY29uc3Qgc2ltID0gbmV3IFRyYWRlU2ltKCk7XG4gIHNpbS5vbignc2Z4JywgKGtleSkgPT4ge1xuICAgIGlmIChiZ21TdGFydGVkIHx8IGF1ZGlvLmNvbnRleHQpIHtcbiAgICAgIGF1ZGlvLnBsYXlTZngoa2V5KTtcbiAgICB9XG4gIH0pO1xuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHNpbSwge1xuICAgIG9uU3RhcnRDbGlja2VkOiAoKSA9PiB7XG4gICAgICB2b2lkIGVuc3VyZUF1ZGlvVW5sb2NrZWQoKTtcbiAgICAgIHNpbS5zdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIG9uVG9nZ2xlTXV0ZTogKCkgPT4ge1xuICAgICAgYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgcmV0dXJuIGF1ZGlvLmlzTXV0ZWQoKTtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IGF1ZGlvLmlzTXV0ZWQoKSxcbiAgfSk7XG5cbiAgY29uc3QgY2hhcnRTY2VuZSA9IG5ldyBDaGFydFNjZW5lKCk7XG4gIGNoYXJ0U2NlbmUuYmluZFJ1bnRpbWUoXG4gICAgc2ltLFxuICAgICgpID0+IHtcbiAgICAgIGh1ZC5zZXRSZWFkeSgpO1xuICAgICAgaHVkLnJlbmRlcigpO1xuICAgIH0sXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKHNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICBodWQudXBkYXRlUHJvZ3Jlc3NUaWNrKCk7XG4gICAgICB9XG4gICAgfVxuICApO1xuXG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxYzI4MmInLFxuICAgIHJlbmRlcjoge1xuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgIH0sXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgc2NlbmU6IFtjaGFydFNjZW5lXSxcbiAgfTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKGNvbmZpZyk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgcGxheXRlc3RpbmcgJiBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgICBodWQucmVuZGVyKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIHN0YXJ0KCkge1xuICAgICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0sXG4gICAgc2VsZWN0UG9ydChwb3J0SWQpIHtcbiAgICAgIHNpbS5zZWxlY3RQb3J0KHBvcnRJZCk7XG4gICAgfSxcbiAgICBhc3NpZ25JbmR1c3RyeShwb3J0SWQsIGNvbW1vZGl0eSkge1xuICAgICAgcmV0dXJuIHNpbS5hc3NpZ25JbmR1c3RyeShwb3J0SWQsIGNvbW1vZGl0eSk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgQ0hBUlRfSEVJR0hULFxuICBDSEFSVF9XSURUSCxcbiAgQ09NTU9ESVRJRVMsXG4gIENPTU1PRElUWV9PUkRFUixcbiAgUE9SVFMsXG4gIFJFR0lPTl9JTkZPLFxuICBWRVNTRUxfU1BFQ1MsXG59IGZyb20gJy4uL2RhdGEvd29ybGREYXRhJztcbmltcG9ydCB7IFRyYWRlU2ltIH0gZnJvbSAnLi4vc2ltL1RyYWRlU2ltJztcblxuaW50ZXJmYWNlIFBvcnRWaXN1YWwge1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGJhZGdlSWNvbnM6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZVtdO1xuICBzdG9ja1RleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgVmVzc2VsVmlzdWFsIHtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgY2FyZ29JY29uOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHNlbGVjdFJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHdha2VUaW1lcjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUGF0cm9sVmlzdWFsIHtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbn1cblxuZXhwb3J0IGNsYXNzIENoYXJ0U2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFRyYWRlU2ltO1xuICBwcml2YXRlIG9uUmVhZHlDYWxsYmFjaz86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25UaWNrQ2FsbGJhY2s/OiAoKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgY2hhcnRCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByb3V0ZXNHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZnhHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSBwb3J0VmlzdWFscyA9IG5ldyBNYXA8c3RyaW5nLCBQb3J0VmlzdWFsPigpO1xuICBwcml2YXRlIHZlc3NlbFZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgVmVzc2VsVmlzdWFsPigpO1xuICBwcml2YXRlIHBhdHJvbFZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgUGF0cm9sVmlzdWFsPigpO1xuICBwcml2YXRlIHdlYXRoZXJQYXJ0aWNsZXM6IEFycmF5PHtcbiAgICB4OiBudW1iZXI7XG4gICAgeTogbnVtYmVyO1xuICAgIHZ4OiBudW1iZXI7XG4gICAgdnk6IG51bWJlcjtcbiAgICBzaXplOiBudW1iZXI7XG4gICAgYWxwaGE6IG51bWJlcjtcbiAgfT4gPSBbXTtcblxuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIHNpbUxpc3RlbmVyc0JvdW5kID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdDaGFydFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kUnVudGltZShzaW06IFRyYWRlU2ltLCBvblJlYWR5OiAoKSA9PiB2b2lkLCBvblRpY2s6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uUmVhZHlDYWxsYmFjayA9IG9uUmVhZHk7XG4gICAgdGhpcy5vblRpY2tDYWxsYmFjayA9IG9uVGljaztcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYXRsYW50aWNfY2hhcnQnLCAnYXNzZXRzL2JhY2tncm91bmRzL2F0bGFudGljX2NoYXJ0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2xvb3BfbWVyY2hhbnQnLCAnYXNzZXRzL3Nwcml0ZXMvc2xvb3BfbWVyY2hhbnQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzbG9vcF9icmlnYW50aW5lJywgJ2Fzc2V0cy9zcHJpdGVzL3Nsb29wX2JyaWdhbnRpbmUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyb3lhbF9wYXRyb2wnLCAnYXNzZXRzL3Nwcml0ZXMvcm95YWxfcGF0cm9sLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncG9ydF9oYXJib3InLCAnYXNzZXRzL3Nwcml0ZXMvcG9ydF9oYXJib3IucG5nJyk7XG5cbiAgICBmb3IgKGNvbnN0IGNpZCBvZiBDT01NT0RJVFlfT1JERVIpIHtcbiAgICAgIGNvbnN0IGMgPSBDT01NT0RJVElFU1tjaWRdO1xuICAgICAgdGhpcy5sb2FkLmltYWdlKGMuc3ByaXRlS2V5LCBjLmltZ1BhdGgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5wb3J0VmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMudmVzc2VsVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMucGF0cm9sVmlzdWFscy5jbGVhcigpO1xuXG4gICAgLy8gQmFzZSAxOHRoLWNlbnR1cnkgbWFyaXRpbWUgY2hhcnRcbiAgICB0aGlzLmNoYXJ0QmcgPSB0aGlzLmFkZC5pbWFnZShDSEFSVF9XSURUSCAqIDAuNSwgQ0hBUlRfSEVJR0hUICogMC41LCAnYXRsYW50aWNfY2hhcnQnKTtcbiAgICB0aGlzLmNoYXJ0Qmcuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICB0aGlzLmNoYXJ0Qmcuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBTdWJ0bGUgcmVnaW9uYWwgcGFyY2htZW50IGJhbm5lcnMgaW5rZWQgZGlyZWN0bHkgb24gdGhlIGlubGFuZCBtYXBcbiAgICB0aGlzLmNyZWF0ZVJlZ2lvbkluc2NyaXB0aW9ucygpO1xuXG4gICAgLy8gRG90dGVkIHNlYSBsYW5lIHJvdXRlcyBsYXllclxuICAgIHRoaXMucm91dGVzR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcblxuICAgIC8vIEJ1aWxkIFBvcnQgbWFya2Vyc1xuICAgIGZvciAoY29uc3QgZGVmIG9mIFBPUlRTKSB7XG4gICAgICB0aGlzLmNyZWF0ZVBvcnRNYXJrZXIoZGVmLmlkKTtcbiAgICB9XG5cbiAgICAvLyBCdWlsZCBSb3lhbCBQYXRyb2wgdmlzdWFsc1xuICAgIGZvciAoY29uc3QgcGF0cm9sIG9mIHRoaXMuc2ltLnBhdHJvbHMpIHtcbiAgICAgIHRoaXMuY3JlYXRlUGF0cm9sVmlzdWFsKHBhdHJvbC5pZCk7XG4gICAgfVxuXG4gICAgLy8gU3luYyBpbml0aWFsIHZlc3NlbHNcbiAgICB0aGlzLnN5bmNWZXNzZWxWaXN1YWxzKCk7XG5cbiAgICAvLyBXZWF0aGVyIC8gd2FrZSAvIGF0bW9zcGhlcmljIG92ZXJsYXlcbiAgICB0aGlzLmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyMCk7XG4gICAgdGhpcy5pbml0V2VhdGhlclBhcnRpY2xlcygpO1xuXG4gICAgLy8gQ2xpY2sgZW1wdHkgb2NlYW4gdG8gY2xlYXIgc2VsZWN0aW9uXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAoX3BvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyLCBjdXJyZW50bHlPdmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuR2FtZU9iamVjdFtdKSA9PiB7XG4gICAgICBpZiAoY3VycmVudGx5T3Zlci5sZW5ndGggPT09IDAgJiYgdGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgdGhpcy5zaW0uc2VsZWN0UG9ydChudWxsKTtcbiAgICAgICAgdGhpcy5zaW0uc2VsZWN0VmVzc2VsKG51bGwpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgaWYgKCF0aGlzLnNpbUxpc3RlbmVyc0JvdW5kKSB7XG4gICAgICB0aGlzLnNpbUxpc3RlbmVyc0JvdW5kID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2ltLm9uKCdtYXBDYWxsb3V0JywgKHsgeCwgeSwgdGV4dCwgY29sb3IgfSkgPT4gdGhpcy5zcGF3bkNhbGxvdXQoeCwgeSwgdGV4dCwgY29sb3IpKTtcbiAgICAgIHRoaXMuc2ltLm9uKCdjcm9wRmFpbGVkJywgKHsgeCwgeSB9KSA9PiB7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDE4MCwgMC4wMDQpO1xuICAgICAgICB0aGlzLnNwYXduQnVyc3RSaW5nKHgsIHksIDB4OTYyOTI0KTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5zaW0ub24oJ3BhdHJvbEludGVyY2VwdCcsICh7IHgsIHkgfSkgPT4ge1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyMjAsIDAuMDA1KTtcbiAgICAgICAgdGhpcy5zcGF3bkJ1cnN0UmluZyh4LCB5LCAweGI1MjgyMik7XG4gICAgICB9KTtcbiAgICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjZW5lLmlzQWN0aXZlKCkpIHtcbiAgICAgICAgICB0aGlzLnN5bmNWZXNzZWxWaXN1YWxzKCk7XG4gICAgICAgICAgdGhpcy5yZWZyZXNoUG9ydE1hcmtlcnMoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gUmVzcG9uc2l2ZSBjYW1lcmEgZnJhbWluZ1xuICAgIHRoaXMubGF5b3V0Q2FtZXJhKCk7XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy5sYXlvdXRDYW1lcmEoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJlZnJlc2hQb3J0TWFya2VycygpO1xuICAgIHRoaXMub25SZWFkeUNhbGxiYWNrPy4oKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUmVnaW9uSW5zY3JpcHRpb25zKCk6IHZvaWQge1xuICAgIGNvbnN0IGxhYmVsczogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlcjsgdGV4dDogc3RyaW5nOyBzdWI6IHN0cmluZzsgY29sb3I6IHN0cmluZyB9PiA9IFtcbiAgICAgIHtcbiAgICAgICAgeDogQ0hBUlRfV0lEVEggKiAwLjI5LFxuICAgICAgICB5OiBDSEFSVF9IRUlHSFQgKiAwLjE0LFxuICAgICAgICB0ZXh0OiAnTkVXIEVOR0xBTkQnLFxuICAgICAgICBzdWI6ICdUaW1iZXIgXHUwMEI3IFNoaXB5YXJkcyBcdTAwQjcgQ29kJyxcbiAgICAgICAgY29sb3I6ICcjMjMzYjQ3JyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHg6IENIQVJUX1dJRFRIICogMC4yNSxcbiAgICAgICAgeTogQ0hBUlRfSEVJR0hUICogMC4zNixcbiAgICAgICAgdGV4dDogJ01JRERMRSBDT0xPTklFUycsXG4gICAgICAgIHN1YjogJ1doZWF0IFx1MDBCNyBHcmFpbiBcdTAwQjcgSXJvbicsXG4gICAgICAgIGNvbG9yOiAnIzZiNGUxNicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB4OiBDSEFSVF9XSURUSCAqIDAuMjEsXG4gICAgICAgIHk6IENIQVJUX0hFSUdIVCAqIDAuNjksXG4gICAgICAgIHRleHQ6ICdTT1VUSEVSTiBDT0xPTklFUycsXG4gICAgICAgIHN1YjogJ1RvYmFjY28gXHUwMEI3IFJpY2UgXHUwMEI3IEluZGlnbycsXG4gICAgICAgIGNvbG9yOiAnIzJjNGEyOCcsXG4gICAgICB9LFxuICAgIF07XG5cbiAgICBmb3IgKGNvbnN0IGwgb2YgbGFiZWxzKSB7XG4gICAgICB0aGlzLmFkZFxuICAgICAgICAudGV4dChsLngsIGwueSwgbC50ZXh0LCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcyNnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogbC5jb2xvcixcbiAgICAgICAgICBsZXR0ZXJTcGFjaW5nOiAzLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldEFscGhhKDAuNzIpXG4gICAgICAgIC5zZXREZXB0aCgxKTtcblxuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLnRleHQobC54LCBsLnkgKyAyNCwgbC5zdWIsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2l0YWxpYycsXG4gICAgICAgICAgY29sb3I6ICcjM2QzMDI0JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXRBbHBoYSgwLjcpXG4gICAgICAgIC5zZXREZXB0aCgxKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBvcnRNYXJrZXIocG9ydElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBwb3J0ID0gdGhpcy5zaW0ucG9ydHMuZ2V0KHBvcnRJZCk7XG4gICAgaWYgKCFwb3J0KSByZXR1cm47XG4gICAgY29uc3QgeCA9IHBvcnQuZGVmLm54ICogQ0hBUlRfV0lEVEg7XG4gICAgY29uc3QgeSA9IHBvcnQuZGVmLm55ICogQ0hBUlRfSEVJR0hUO1xuICAgIGNvbnN0IHJlZyA9IFJFR0lPTl9JTkZPW3BvcnQuZGVmLnJlZ2lvbl07XG5cbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoeCwgeSkuc2V0RGVwdGgoNik7XG5cbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDM4LCBQaGFzZXIuRGlzcGxheS5Db2xvci5IZXhTdHJpbmdUb0NvbG9yKHJlZy5jb2xvckhleCkuY29sb3IsIDAuMTQpO1xuICAgIHJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgUGhhc2VyLkRpc3BsYXkuQ29sb3IuSGV4U3RyaW5nVG9Db2xvcihyZWcuY29sb3JIZXgpLmNvbG9yLCAwLjg1KTtcbiAgICBjb250YWluZXIuYWRkKHJpbmcpO1xuXG4gICAgY29uc3QgaGFyYm9ySW1nID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTQsICdwb3J0X2hhcmJvcicpLnNldERpc3BsYXlTaXplKDU0LCA1NCk7XG4gICAgY29udGFpbmVyLmFkZChoYXJib3JJbWcpO1xuXG4gICAgLy8gSW5rZWQgcGFyY2htZW50IG5hbWVwbGF0ZVxuICAgIGNvbnN0IHBsYXRlID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDMyLCAxMzQsIDI0LCAweGY2ZWJkMiwgMC45Mik7XG4gICAgcGxhdGUuc2V0U3Ryb2tlU3R5bGUoMS41LCAweDcwNTUzNCwgMC45KTtcbiAgICBjb250YWluZXIuYWRkKHBsYXRlKTtcblxuICAgIGNvbnN0IG5hbWVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDMyLCBwb3J0LmRlZi5pc0N1c3RvbXNIdWIgPyBgXHUyNjkzICR7cG9ydC5kZWYubmFtZX1gIDogcG9ydC5kZWYubmFtZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzIyMWIxNCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGNvbnRhaW5lci5hZGQobmFtZVRleHQpO1xuXG4gICAgY29uc3Qgc3RvY2tUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDUwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzNjMmUxZicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNmNmViZDJjYycsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb250YWluZXIuYWRkKHN0b2NrVGV4dCk7XG5cbiAgICAvLyBJbnRlcmFjdGl2ZSBoaXQgY2lyY2xlIChnZW5lcm91cyBmb3IgdG91Y2ggJiBtb3VzZSlcbiAgICBjb25zdCBoaXRab25lID0gdGhpcy5hZGQuY2lyY2xlKDAsIDQsIDQ2LCAweDAwMDAwMCwgMCkuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIGhpdFpvbmUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLnNpbS5zZWxlY3RQb3J0KHBvcnRJZCk7XG4gICAgfSk7XG4gICAgY29udGFpbmVyLmFkZChoaXRab25lKTtcblxuICAgIHRoaXMucG9ydFZpc3VhbHMuc2V0KHBvcnRJZCwge1xuICAgICAgY29udGFpbmVyLFxuICAgICAgcmluZyxcbiAgICAgIGJhZGdlSWNvbnM6IFtdLFxuICAgICAgc3RvY2tUZXh0LFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoUG9ydE1hcmtlcnMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBbcG9ydElkLCB2aXNdIG9mIHRoaXMucG9ydFZpc3VhbHMuZW50cmllcygpKSB7XG4gICAgICBjb25zdCBwb3J0ID0gdGhpcy5zaW0ucG9ydHMuZ2V0KHBvcnRJZCk7XG4gICAgICBpZiAoIXBvcnQpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gdGhpcy5zaW0uc2VsZWN0ZWRQb3J0SWQgPT09IHBvcnRJZDtcbiAgICAgIHZpcy5yaW5nLnNldFNjYWxlKGlzU2VsZWN0ZWQgPyAxLjE4IDogMS4wKTtcbiAgICAgIHZpcy5yaW5nLnNldFN0cm9rZVN0eWxlKFxuICAgICAgICBpc1NlbGVjdGVkID8gNCA6IDIuNSxcbiAgICAgICAgaXNTZWxlY3RlZCA/IDB4ZDRhMDJjIDogUGhhc2VyLkRpc3BsYXkuQ29sb3IuSGV4U3RyaW5nVG9Db2xvcihSRUdJT05fSU5GT1twb3J0LmRlZi5yZWdpb25dLmNvbG9ySGV4KS5jb2xvcixcbiAgICAgICAgMVxuICAgICAgKTtcblxuICAgICAgLy8gUmVidWlsZCBzbWFsbCBjb21tb2RpdHkgYmFkZ2VzIGZsb2F0aW5nIGFib3ZlIHRoZSBwb3J0XG4gICAgICBmb3IgKGNvbnN0IGIgb2YgdmlzLmJhZGdlSWNvbnMpIGIuZGVzdHJveSgpO1xuICAgICAgdmlzLmJhZGdlSWNvbnMgPSBbXTtcblxuICAgICAgY29uc3QgY291bnQgPSBwb3J0LmluZHVzdHJpZXMubGVuZ3RoO1xuICAgICAgcG9ydC5pbmR1c3RyaWVzLmZvckVhY2goKGNpZCwgaSkgPT4ge1xuICAgICAgICBjb25zdCBvZmZzZXRYID0gKGkgLSAoY291bnQgLSAxKSAqIDAuNSkgKiAyODtcbiAgICAgICAgY29uc3QgaWNvbiA9IHRoaXMuYWRkXG4gICAgICAgICAgLmltYWdlKG9mZnNldFgsIC0zOCwgQ09NTU9ESVRJRVNbY2lkXS5zcHJpdGVLZXkpXG4gICAgICAgICAgLnNldERpc3BsYXlTaXplKDI2LCAyNik7XG4gICAgICAgIHZpcy5jb250YWluZXIuYWRkKGljb24pO1xuICAgICAgICB2aXMuYmFkZ2VJY29ucy5wdXNoKGljb24pO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IHRvdGFsU3RvY2sgPSBDT01NT0RJVFlfT1JERVIucmVkdWNlKChhLCBjKSA9PiBhICsgcG9ydC5zdG9ja3BpbGVbY10sIDApO1xuICAgICAgdmlzLnN0b2NrVGV4dC5zZXRUZXh0KHRvdGFsU3RvY2sgPiAwID8gYFN0b2NrOiAke3RvdGFsU3RvY2t9YCA6ICcnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBhdHJvbFZpc3VhbChwYXRyb2xJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgcGF0cm9sID0gdGhpcy5zaW0ucGF0cm9scy5maW5kKChwKSA9PiBwLmlkID09PSBwYXRyb2xJZCk7XG4gICAgaWYgKCFwYXRyb2wpIHJldHVybjtcblxuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcihwYXRyb2wueCwgcGF0cm9sLnkpLnNldERlcHRoKDkpO1xuICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgcGF0cm9sLmRldGVjdFJhZGl1cywgMHg5NjI5MjQsIDAuMDgpO1xuICAgIHJpbmcuc2V0U3Ryb2tlU3R5bGUoMiwgMHg5NjI5MjQsIDAuNDIpO1xuICAgIGNvbnRhaW5lci5hZGQocmluZyk7XG5cbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAncm95YWxfcGF0cm9sJykuc2V0RGlzcGxheVNpemUoNjQsIDY0KTtcbiAgICBjb250YWluZXIuYWRkKHNwcml0ZSk7XG5cbiAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAzMiwgcGF0cm9sLm5hbWUsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyM3YTE5MTUnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZjZlYmQyY2MnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29udGFpbmVyLmFkZChsYWJlbCk7XG5cbiAgICB0aGlzLnBhdHJvbFZpc3VhbHMuc2V0KHBhdHJvbElkLCB7IGNvbnRhaW5lciwgc3ByaXRlLCByaW5nIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVmVzc2VsVmlzdWFscygpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0KHRoaXMuc2ltLnZlc3NlbHMubWFwKCh2KSA9PiB2LmlkKSk7XG4gICAgZm9yIChjb25zdCBbaWQsIHZpc10gb2YgdGhpcy52ZXNzZWxWaXN1YWxzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICB2aXMuY29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy52ZXNzZWxWaXN1YWxzLmRlbGV0ZShpZCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMuc2ltLnZlc3NlbHMpIHtcbiAgICAgIGxldCB2aXMgPSB0aGlzLnZlc3NlbFZpc3VhbHMuZ2V0KHYuaWQpO1xuICAgICAgY29uc3Qgc3BlYyA9IFZFU1NFTF9TUEVDU1t2LnZlc3NlbENsYXNzXTtcbiAgICAgIGlmICghdmlzKSB7XG4gICAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcih2LngsIHYueSkuc2V0RGVwdGgoMTIpO1xuICAgICAgICBjb25zdCBzZWxlY3RSaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDMyLCAweGQ0YTAyYywgMC4xNik7XG4gICAgICAgIHNlbGVjdFJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgMHhkNGEwMmMsIDAuOTUpO1xuICAgICAgICBzZWxlY3RSaW5nLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICBjb250YWluZXIuYWRkKHNlbGVjdFJpbmcpO1xuXG4gICAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsIHNwZWMuc3ByaXRlS2V5KS5zZXREaXNwbGF5U2l6ZSg1NCwgNTQpO1xuICAgICAgICBjb250YWluZXIuYWRkKHNwcml0ZSk7XG5cbiAgICAgICAgY29uc3QgY2FyZ29JY29uID0gdGhpcy5hZGQuaW1hZ2UoMjAsIC0yMCwgJ2NvbW1fdGltYmVyJykuc2V0RGlzcGxheVNpemUoMjIsIDIyKS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgY29udGFpbmVyLmFkZChjYXJnb0ljb24pO1xuXG4gICAgICAgIGNvbnN0IGhpdCA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAzNCwgMHgwMDAwMDAsIDApLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgICAgaGl0Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgICAgICB0aGlzLnNpbS5zZWxlY3RWZXNzZWwodi5pZCk7XG4gICAgICAgIH0pO1xuICAgICAgICBjb250YWluZXIuYWRkKGhpdCk7XG5cbiAgICAgICAgdmlzID0geyBjb250YWluZXIsIHNwcml0ZSwgY2FyZ29JY29uLCBzZWxlY3RSaW5nLCB3YWtlVGltZXI6IDAgfTtcbiAgICAgICAgdGhpcy52ZXNzZWxWaXN1YWxzLnNldCh2LmlkLCB2aXMpO1xuICAgICAgfVxuXG4gICAgICBpZiAodmlzLnNwcml0ZS50ZXh0dXJlLmtleSAhPT0gc3BlYy5zcHJpdGVLZXkpIHtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRUZXh0dXJlKHNwZWMuc3ByaXRlS2V5KTtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXREaXNwbGF5U2l6ZSh2LnZlc3NlbENsYXNzID09PSAnYnJpZ2FudGluZScgPyA2NiA6IDU0LCB2LnZlc3NlbENsYXNzID09PSAnYnJpZ2FudGluZScgPyA2NiA6IDU0KTtcbiAgICAgIH1cbiAgICAgIHZpcy5zZWxlY3RSaW5nLnNldFZpc2libGUodGhpcy5zaW0uc2VsZWN0ZWRWZXNzZWxJZCA9PT0gdi5pZCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBpbml0V2VhdGhlclBhcnRpY2xlcygpOiB2b2lkIHtcbiAgICB0aGlzLndlYXRoZXJQYXJ0aWNsZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI4OyBpKyspIHtcbiAgICAgIHRoaXMud2VhdGhlclBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSAqIENIQVJUX1dJRFRILFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogQ0hBUlRfSEVJR0hULFxuICAgICAgICB2eDogMTQgKyBNYXRoLnJhbmRvbSgpICogMjIsXG4gICAgICAgIHZ5OiAxNiArIE1hdGgucmFuZG9tKCkgKiAyNixcbiAgICAgICAgc2l6ZTogMi41ICsgTWF0aC5yYW5kb20oKSAqIDMsXG4gICAgICAgIGFscGhhOiAwLjI1ICsgTWF0aC5yYW5kb20oKSAqIDAuNCxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0Q2FtZXJhKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBpZiAodyA8PSAwIHx8IGggPD0gMCkgcmV0dXJuO1xuXG4gICAgLy8gRml0IHRoZSBjb2FzdGFsIGNoYXJ0IGNsZWFubHkgc28gYWxsIDYgcG9ydHMgKG54IDAuMzYuLjAuNjcsIG55IDAuMDguLjAuODIpIGFyZSBhbHdheXMgbGVnaWJsZVxuICAgIGNvbnN0IHpvb21YID0gdyAvIENIQVJUX1dJRFRIO1xuICAgIGNvbnN0IHpvb21ZID0gaCAvIENIQVJUX0hFSUdIVDtcbiAgICBjb25zdCB6b29tID0gTWF0aC5tYXgoem9vbVgsIHpvb21ZKTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRab29tKHpvb20pO1xuICAgIC8vIEZvY3VzIHNsaWdodGx5IGxlZnQgb2YgY2VudGVyIHdoZXJlIGNvYXN0bGluZSArIHRyYWRlIGxhbmVzIHNpdFxuICAgIHRoaXMuY2FtZXJhcy5tYWluLmNlbnRlck9uKENIQVJUX1dJRFRIICogMC40OSwgQ0hBUlRfSEVJR0hUICogMC40OSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduQ2FsbG91dCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZjhmMGRjZTYnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgyNSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogbGFiZWwsXG4gICAgICB5OiB5IC0gNDYsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAyMTAwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gbGFiZWwuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkJ1cnN0UmluZyh4OiBudW1iZXIsIHk6IG51bWJlciwgY29sb3I6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoeCwgeSwgMTYsIGNvbG9yLCAwLjI1KS5zZXREZXB0aCgyNCk7XG4gICAgcmluZy5zZXRTdHJva2VTdHlsZSg0LCBjb2xvciwgMC45KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogcmluZyxcbiAgICAgIHNjYWxlOiAzLjQsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiA2NTAsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHJpbmcuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YSAvIDEwMDApO1xuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIHRoaXMub25UaWNrQ2FsbGJhY2s/LigpO1xuXG4gICAgdGhpcy5kcmF3U2VhTGFuZXMoKTtcbiAgICB0aGlzLnVwZGF0ZVZlc3NlbFNwcml0ZXMoZHQpO1xuICAgIHRoaXMudXBkYXRlUGF0cm9sU3ByaXRlcygpO1xuICAgIHRoaXMuZHJhd1dlYXRoZXJBbmRXYWtlcyhkdCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdTZWFMYW5lcygpOiB2b2lkIHtcbiAgICB0aGlzLnJvdXRlc0dmeC5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgdiBvZiB0aGlzLnNpbS52ZXNzZWxzKSB7XG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gdGhpcy5zaW0uc2VsZWN0ZWRWZXNzZWxJZCA9PT0gdi5pZDtcbiAgICAgIGNvbnN0IGNvbG9yID0gdi5tb2RlID09PSAnc211Z2dsZScgPyAweDk2MjkyNCA6IGlzU2VsZWN0ZWQgPyAweGQ0YTAyYyA6IDB4MmE0ZDVjO1xuICAgICAgY29uc3QgYWxwaGEgPSBpc1NlbGVjdGVkID8gMC45IDogMC40ODtcbiAgICAgIGNvbnN0IHdpZHRoID0gaXNTZWxlY3RlZCA/IDQgOiAyLjU7XG5cbiAgICAgIHRoaXMucm91dGVzR2Z4LmxpbmVTdHlsZSh3aWR0aCwgY29sb3IsIGFscGhhKTtcbiAgICAgIGNvbnN0IHN0ZXBzID0gMjA7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpICs9IDIpIHtcbiAgICAgICAgY29uc3QgcDEgPSB0aGlzLnNpbS5nZXRTZWFMYW5lUG9pbnQodi5vcmlnaW5Qb3J0SWQsIHYuZGVzdFBvcnRJZCwgaSAvIHN0ZXBzLCB2Lm1vZGUpO1xuICAgICAgICBjb25zdCBwMiA9IHRoaXMuc2ltLmdldFNlYUxhbmVQb2ludCh2Lm9yaWdpblBvcnRJZCwgdi5kZXN0UG9ydElkLCAoaSArIDEuMikgLyBzdGVwcywgdi5tb2RlKTtcbiAgICAgICAgdGhpcy5yb3V0ZXNHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMucm91dGVzR2Z4Lm1vdmVUbyhwMS54LCBwMS55KTtcbiAgICAgICAgdGhpcy5yb3V0ZXNHZngubGluZVRvKHAyLngsIHAyLnkpO1xuICAgICAgICB0aGlzLnJvdXRlc0dmeC5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVWZXNzZWxTcHJpdGVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHYgb2YgdGhpcy5zaW0udmVzc2Vscykge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy52ZXNzZWxWaXN1YWxzLmdldCh2LmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0UG9zaXRpb24odi54LCB2LnkpO1xuICAgICAgLy8gRmxpcCBob3Jpem9udGFsbHkgYmFzZWQgb24gdHJhdmVsIGRpcmVjdGlvbiAocHJlc2VydmUgdXByaWdodCBzYWlscylcbiAgICAgIGNvbnN0IG1vdmluZ0xlZnQgPSBNYXRoLmNvcyh2LmFuZ2xlKSA8IDA7XG4gICAgICB2aXMuc3ByaXRlLnNldEZsaXBYKG1vdmluZ0xlZnQpO1xuICAgICAgLy8gR2VudGxlIHdhdmUgcm9ja1xuICAgICAgdmlzLnNwcml0ZS5zZXRSb3RhdGlvbihNYXRoLnNpbih0aGlzLnRpbWUubm93ICogMC4wMDQgKyB2LnggKiAwLjAyKSAqIDAuMDYpO1xuXG4gICAgICBpZiAodi5jYXJyeWluZykge1xuICAgICAgICB2aXMuY2FyZ29JY29uLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIGNvbnN0IGtleSA9IENPTU1PRElUSUVTW3YuY2FycnlpbmcuY29tbW9kaXR5XS5zcHJpdGVLZXk7XG4gICAgICAgIGlmICh2aXMuY2FyZ29JY29uLnRleHR1cmUua2V5ICE9PSBrZXkpIHZpcy5jYXJnb0ljb24uc2V0VGV4dHVyZShrZXkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLmNhcmdvSWNvbi5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cblxuICAgICAgdmlzLndha2VUaW1lciArPSBkdDtcbiAgICAgIGlmICh2aXMud2FrZVRpbWVyID4gMC4yNSAmJiB2LnN0YXR1c1RleHQgIT09ICdBd2FpdGluZyBjYXJnbycpIHtcbiAgICAgICAgdmlzLndha2VUaW1lciA9IDA7XG4gICAgICAgIGNvbnN0IHdha2UgPSB0aGlzLmFkZC5jaXJjbGUodi54LCB2LnkgKyAxNCwgNSwgMHhmOGYzZTMsIDAuNTUpLnNldERlcHRoKDQpO1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHdha2UsXG4gICAgICAgICAgc2NhbGU6IDIuNixcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBkdXJhdGlvbjogNzUwLFxuICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHdha2UuZGVzdHJveSgpLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBhdHJvbFNwcml0ZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMuc2ltLnBhdHJvbHMpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMucGF0cm9sVmlzdWFscy5nZXQocC5pZCk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG4gICAgICBjb25zdCBwcmV2WCA9IHZpcy5jb250YWluZXIueDtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0UG9zaXRpb24ocC54LCBwLnkpO1xuICAgICAgaWYgKE1hdGguYWJzKHAueCAtIHByZXZYKSA+IDAuMSkge1xuICAgICAgICB2aXMuc3ByaXRlLnNldEZsaXBYKHAueCA8IHByZXZYKTtcbiAgICAgIH1cbiAgICAgIHZpcy5zcHJpdGUuc2V0Um90YXRpb24oTWF0aC5zaW4odGhpcy50aW1lLm5vdyAqIDAuMDAzICsgcC55ICogMC4wMSkgKiAwLjA1KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdXZWF0aGVyQW5kV2FrZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZnhHZnguY2xlYXIoKTtcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLnNpbS5jdXJyZW50U2Vhc29uO1xuICAgIGlmIChzZWFzb24gIT09ICdhdXR1bW4nICYmIHNlYXNvbiAhPT0gJ3dpbnRlcicpIHJldHVybjtcblxuICAgIGZvciAoY29uc3QgcHQgb2YgdGhpcy53ZWF0aGVyUGFydGljbGVzKSB7XG4gICAgICBwdC54ICs9IHB0LnZ4ICogZHQ7XG4gICAgICBwdC55ICs9IHB0LnZ5ICogZHQ7XG4gICAgICBpZiAocHQueCA+IENIQVJUX1dJRFRIKSBwdC54ID0gMDtcbiAgICAgIGlmIChwdC55ID4gQ0hBUlRfSEVJR0hUKSBwdC55ID0gMDtcblxuICAgICAgaWYgKHNlYXNvbiA9PT0gJ3dpbnRlcicpIHtcbiAgICAgICAgLy8gR2VudGxlIG5vcnRoZXJuIHNub3cgZmx1cnJpZXMgKG1vc3RseSB1cHBlciBoYWxmIG9mIGNoYXJ0KVxuICAgICAgICBpZiAocHQueSA8IENIQVJUX0hFSUdIVCAqIDAuNTgpIHtcbiAgICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxTdHlsZSgweGZmZmZmZiwgcHQuYWxwaGEgKiAwLjg1KTtcbiAgICAgICAgICB0aGlzLmZ4R2Z4LmZpbGxDaXJjbGUocHQueCwgcHQueSwgcHQuc2l6ZSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoc2Vhc29uID09PSAnYXV0dW1uJykge1xuICAgICAgICAvLyBXYXJtIGFtYmVyIGhhcnZlc3QgbGVhdmVzIGRyaWZ0aW5nIG92ZXIgbGFuZFxuICAgICAgICBpZiAocHQueCA8IENIQVJUX1dJRFRIICogMC42NSkge1xuICAgICAgICAgIHRoaXMuZnhHZnguZmlsbFN0eWxlKDB4YzI2ZTI5LCBwdC5hbHBoYSAqIDAuNyk7XG4gICAgICAgICAgdGhpcy5meEdmeC5maWxsRWxsaXBzZShwdC54LCBwdC55LCBwdC5zaXplICogMi4yLCBwdC5zaXplICogMS4xKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IENvbW1vZGl0eURlZiwgQ29tbW9kaXR5SWQsIFBvcnREZWYsIFJlZ2lvbklkLCBTZWFzb25JZCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IENIQVJUX1dJRFRIID0gMjA0ODtcbmV4cG9ydCBjb25zdCBDSEFSVF9IRUlHSFQgPSAxMDI0O1xuXG5leHBvcnQgY29uc3QgU0VBU09OUzogQXJyYXk8e1xuICBpZDogU2Vhc29uSWQ7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIHN1YnRpdGxlOiBzdHJpbmc7XG4gIGR1cmF0aW9uU2VjOiBudW1iZXI7XG59PiA9IFtcbiAgeyBpZDogJ3NwcmluZycsIGxhYmVsOiAnU3ByaW5nJywgc3VidGl0bGU6ICdQbGFudGluZyBTZWFzb24nLCBkdXJhdGlvblNlYzogMjIgfSxcbiAgeyBpZDogJ3N1bW1lcicsIGxhYmVsOiAnU3VtbWVyJywgc3VidGl0bGU6ICdGYWlyIFRyYWRlIFdpbmRzJywgZHVyYXRpb25TZWM6IDIyIH0sXG4gIHsgaWQ6ICdhdXR1bW4nLCBsYWJlbDogJ0F1dHVtbicsIHN1YnRpdGxlOiAnSGFydmVzdCBSdXNoICgrNTAlIENyb3BzKScsIGR1cmF0aW9uU2VjOiAyMiB9LFxuICB7IGlkOiAnd2ludGVyJywgbGFiZWw6ICdXaW50ZXInLCBzdWJ0aXRsZTogJ05vcnRoZXJuIEZyZWV6ZSAoLTQwJSBOb3J0aCknLCBkdXJhdGlvblNlYzogMjAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBSRUdJT05fSU5GTzogUmVjb3JkPFxuICBSZWdpb25JZCxcbiAgeyBuYW1lOiBzdHJpbmc7IGJhZGdlQ2xhc3M6IHN0cmluZzsgY29sb3JIZXg6IHN0cmluZzsgc29pbE5vdGU6IHN0cmluZyB9XG4+ID0ge1xuICBuZXdfZW5nbGFuZDoge1xuICAgIG5hbWU6ICdOZXcgRW5nbGFuZCcsXG4gICAgYmFkZ2VDbGFzczogJ3JlZ2lvbi1uZScsXG4gICAgY29sb3JIZXg6ICcjMmM0YTU4JyxcbiAgICBzb2lsTm90ZTogJ1JvY2t5IGdsYWNpYWwgc29pbCwgY29sZCB3aW50ZXJzLCBkZW5zZSBwaW5lIGZvcmVzdHMgJiBkZWVwIGhhcmJvcnMuJyxcbiAgfSxcbiAgbWlkZGxlOiB7XG4gICAgbmFtZTogJ01pZGRsZSBDb2xvbmllcycsXG4gICAgYmFkZ2VDbGFzczogJ3JlZ2lvbi1taWQnLFxuICAgIGNvbG9ySGV4OiAnIzhmNmIyNCcsXG4gICAgc29pbE5vdGU6ICdGZXJ0aWxlIHJpdmVyIHZhbGxleXMgKFwiQnJlYWRiYXNrZXRcIiksIGlyb24gb3JlIGhpbGxzICYgbW9kZXJhdGUgY2xpbWF0ZS4nLFxuICB9LFxuICBzb3V0aGVybjoge1xuICAgIG5hbWU6ICdTb3V0aGVybiBDb2xvbmllcycsXG4gICAgYmFkZ2VDbGFzczogJ3JlZ2lvbi1zb3V0aCcsXG4gICAgY29sb3JIZXg6ICcjM2U2NDM4JyxcbiAgICBzb2lsTm90ZTogJ1dhcm0gdGlkZXdhdGVyIGxvd2xhbmRzLCByaWNoIGFsbHV2aWFsIHNvaWwgJiBsb25nIGdyb3dpbmcgc2Vhc29uLicsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgQ09NTU9ESVRJRVM6IFJlY29yZDxDb21tb2RpdHlJZCwgQ29tbW9kaXR5RGVmPiA9IHtcbiAgdGltYmVyOiB7XG4gICAgaWQ6ICd0aW1iZXInLFxuICAgIG5hbWU6ICdUaW1iZXInLFxuICAgIHNwcml0ZUtleTogJ2NvbW1fdGltYmVyJyxcbiAgICBpbWdQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvY29tbV90aW1iZXIucG5nJyxcbiAgICBiYXNlVmFsdWU6IDYsXG4gICAgZW51bWVyYXRlZDogZmFsc2UsXG4gICAgd2FybUNyb3A6IGZhbHNlLFxuICAgIHZpYWJsZVJlZ2lvbnM6IFsnbmV3X2VuZ2xhbmQnXSxcbiAgICBjb2xvckhleDogJyM3ZDUyMmQnLFxuICB9LFxuICBmaXNoOiB7XG4gICAgaWQ6ICdmaXNoJyxcbiAgICBuYW1lOiAnQ29kICYgRmlzaCcsXG4gICAgc3ByaXRlS2V5OiAnY29tbV9maXNoJyxcbiAgICBpbWdQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvY29tbV9maXNoLnBuZycsXG4gICAgYmFzZVZhbHVlOiA2LFxuICAgIGVudW1lcmF0ZWQ6IGZhbHNlLFxuICAgIHdhcm1Dcm9wOiBmYWxzZSxcbiAgICB2aWFibGVSZWdpb25zOiBbJ25ld19lbmdsYW5kJ10sXG4gICAgY29sb3JIZXg6ICcjMzY2NDdhJyxcbiAgfSxcbiAgd2hlYXQ6IHtcbiAgICBpZDogJ3doZWF0JyxcbiAgICBuYW1lOiAnV2hlYXQnLFxuICAgIHNwcml0ZUtleTogJ2NvbW1fd2hlYXQnLFxuICAgIGltZ1BhdGg6ICdhc3NldHMvc3ByaXRlcy9jb21tX3doZWF0LnBuZycsXG4gICAgYmFzZVZhbHVlOiA3LFxuICAgIGVudW1lcmF0ZWQ6IGZhbHNlLFxuICAgIHdhcm1Dcm9wOiBmYWxzZSxcbiAgICB2aWFibGVSZWdpb25zOiBbJ21pZGRsZSddLFxuICAgIGNvbG9ySGV4OiAnI2IzODIyMicsXG4gIH0sXG4gIGlyb246IHtcbiAgICBpZDogJ2lyb24nLFxuICAgIG5hbWU6ICdQaWcgSXJvbicsXG4gICAgc3ByaXRlS2V5OiAnY29tbV9pcm9uJyxcbiAgICBpbWdQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvY29tbV9pcm9uLnBuZycsXG4gICAgYmFzZVZhbHVlOiA4LFxuICAgIGVudW1lcmF0ZWQ6IGZhbHNlLFxuICAgIHdhcm1Dcm9wOiBmYWxzZSxcbiAgICB2aWFibGVSZWdpb25zOiBbJ21pZGRsZSddLFxuICAgIGNvbG9ySGV4OiAnIzRmNTQ1OScsXG4gIH0sXG4gIHRvYmFjY286IHtcbiAgICBpZDogJ3RvYmFjY28nLFxuICAgIG5hbWU6ICdUb2JhY2NvJyxcbiAgICBzcHJpdGVLZXk6ICdjb21tX3RvYmFjY28nLFxuICAgIGltZ1BhdGg6ICdhc3NldHMvc3ByaXRlcy9jb21tX3RvYmFjY28ucG5nJyxcbiAgICBiYXNlVmFsdWU6IDEwLFxuICAgIGVudW1lcmF0ZWQ6IHRydWUsXG4gICAgd2FybUNyb3A6IHRydWUsXG4gICAgdmlhYmxlUmVnaW9uczogWydzb3V0aGVybiddLFxuICAgIGNvbG9ySGV4OiAnIzc4NDQyMScsXG4gIH0sXG4gIHJpY2U6IHtcbiAgICBpZDogJ3JpY2UnLFxuICAgIG5hbWU6ICdSaWNlJyxcbiAgICBzcHJpdGVLZXk6ICdjb21tX3JpY2UnLFxuICAgIGltZ1BhdGg6ICdhc3NldHMvc3ByaXRlcy9jb21tX3JpY2UucG5nJyxcbiAgICBiYXNlVmFsdWU6IDksXG4gICAgZW51bWVyYXRlZDogdHJ1ZSxcbiAgICB3YXJtQ3JvcDogdHJ1ZSxcbiAgICB2aWFibGVSZWdpb25zOiBbJ3NvdXRoZXJuJ10sXG4gICAgY29sb3JIZXg6ICcjOGQ4YzUyJyxcbiAgfSxcbiAgaW5kaWdvOiB7XG4gICAgaWQ6ICdpbmRpZ28nLFxuICAgIG5hbWU6ICdJbmRpZ28nLFxuICAgIHNwcml0ZUtleTogJ2NvbW1faW5kaWdvJyxcbiAgICBpbWdQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvY29tbV9pbmRpZ28ucG5nJyxcbiAgICBiYXNlVmFsdWU6IDExLFxuICAgIGVudW1lcmF0ZWQ6IHRydWUsXG4gICAgd2FybUNyb3A6IHRydWUsXG4gICAgdmlhYmxlUmVnaW9uczogWydzb3V0aGVybiddLFxuICAgIGNvbG9ySGV4OiAnIzJjM2Q3YScsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgQ09NTU9ESVRZX09SREVSOiBDb21tb2RpdHlJZFtdID0gW1xuICAndGltYmVyJyxcbiAgJ2Zpc2gnLFxuICAnd2hlYXQnLFxuICAnaXJvbicsXG4gICd0b2JhY2NvJyxcbiAgJ3JpY2UnLFxuICAnaW5kaWdvJyxcbl07XG5cbmV4cG9ydCBjb25zdCBQT1JUUzogUG9ydERlZltdID0gW1xuICB7XG4gICAgaWQ6ICdwb3J0c21vdXRoJyxcbiAgICBuYW1lOiAnUG9ydHNtb3V0aCcsXG4gICAgcmVnaW9uOiAnbmV3X2VuZ2xhbmQnLFxuICAgIGlzQ3VzdG9tc0h1YjogZmFsc2UsXG4gICAgbng6IDAuNjU1LFxuICAgIG55OiAwLjA4OCxcbiAgICBkb2NrT2Zmc2V0WDogMzgsXG4gICAgZG9ja09mZnNldFk6IDE4LFxuICAgIGdlb2dyYXBoeTogJ1JvY2t5IGdyYW5pdGUgY29hc3QsIGNvbGQgd2ludGVycywgZGVuc2Ugd2hpdGUtcGluZSBmb3Jlc3RzICYgc2hlbHRlcmVkIHNoaXB5YXJkcy4nLFxuICAgIHZpYWJsZUNvbW1vZGl0aWVzOiBbJ3RpbWJlcicsICdmaXNoJ10sXG4gICAgc3RhcnRpbmdJbmR1c3RyaWVzOiBbJ3RpbWJlciddLFxuICB9LFxuICB7XG4gICAgaWQ6ICdib3N0b24nLFxuICAgIG5hbWU6ICdCb3N0b24nLFxuICAgIHJlZ2lvbjogJ25ld19lbmdsYW5kJyxcbiAgICBpc0N1c3RvbXNIdWI6IHRydWUsXG4gICAgbng6IDAuNTg1LFxuICAgIG55OiAwLjE0NSxcbiAgICBkb2NrT2Zmc2V0WDogNDAsXG4gICAgZG9ja09mZnNldFk6IDIyLFxuICAgIGdlb2dyYXBoeTogJ0RlZXAgbmF0dXJhbCBoYXJib3IsIHJvY2t5IGhpbGxzICYgcmljaCBBdGxhbnRpYyBjb2QgYmFua3MuIE9mZmljaWFsIENyb3duIEN1c3RvbXMgcG9ydC4nLFxuICAgIHZpYWJsZUNvbW1vZGl0aWVzOiBbJ3RpbWJlcicsICdmaXNoJ10sXG4gICAgc3RhcnRpbmdJbmR1c3RyaWVzOiBbJ2Zpc2gnXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbmV3X3lvcmsnLFxuICAgIG5hbWU6ICdOZXcgWW9yaycsXG4gICAgcmVnaW9uOiAnbWlkZGxlJyxcbiAgICBpc0N1c3RvbXNIdWI6IHRydWUsXG4gICAgbng6IDAuNDkyLFxuICAgIG55OiAwLjIxNSxcbiAgICBkb2NrT2Zmc2V0WDogNDAsXG4gICAgZG9ja09mZnNldFk6IDE4LFxuICAgIGdlb2dyYXBoeTogJ05hdmlnYWJsZSBIdWRzb24gUml2ZXIgdmFsbGV5LCBmZXJ0aWxlIGZhcm1zICYgaXJvbiBmb3JnZXMuIE9mZmljaWFsIENyb3duIEN1c3RvbXMgcG9ydC4nLFxuICAgIHZpYWJsZUNvbW1vZGl0aWVzOiBbJ3doZWF0JywgJ2lyb24nXSxcbiAgICBzdGFydGluZ0luZHVzdHJpZXM6IFsnd2hlYXQnXSxcbiAgfSxcbiAge1xuICAgIGlkOiAncGhpbGFkZWxwaGlhJyxcbiAgICBuYW1lOiAnUGhpbGFkZWxwaGlhJyxcbiAgICByZWdpb246ICdtaWRkbGUnLFxuICAgIGlzQ3VzdG9tc0h1YjogZmFsc2UsXG4gICAgbng6IDAuNDIyLFxuICAgIG55OiAwLjM2NSxcbiAgICBkb2NrT2Zmc2V0WDogNDQsXG4gICAgZG9ja09mZnNldFk6IDE0LFxuICAgIGdlb2dyYXBoeTogJ0ZlcnRpbGUgRGVsYXdhcmUgVmFsbGV5IGxvYW0gKFwiQ29sb25pYWwgQnJlYWRiYXNrZXRcIiksIGdyYWluIG1pbGxzICYgaXJvbndvcmtzLicsXG4gICAgdmlhYmxlQ29tbW9kaXRpZXM6IFsnd2hlYXQnLCAnaXJvbiddLFxuICAgIHN0YXJ0aW5nSW5kdXN0cmllczogWyd3aGVhdCddLFxuICB9LFxuICB7XG4gICAgaWQ6ICd3aWxsaWFtc2J1cmcnLFxuICAgIG5hbWU6ICdXaWxsaWFtc2J1cmcnLFxuICAgIHJlZ2lvbjogJ3NvdXRoZXJuJyxcbiAgICBpc0N1c3RvbXNIdWI6IGZhbHNlLFxuICAgIG54OiAwLjM3NSxcbiAgICBueTogMC41MTUsXG4gICAgZG9ja09mZnNldFg6IDUyLFxuICAgIGRvY2tPZmZzZXRZOiAxNCxcbiAgICBnZW9ncmFwaHk6ICdXYXJtIENoZXNhcGVha2UgdGlkZXdhdGVyLCBsb25nIGZyb3N0LWZyZWUgZ3Jvd2luZyBzZWFzb24gJiByaWNoIHJpdmVyLWJvdHRvbSBzb2lsLicsXG4gICAgdmlhYmxlQ29tbW9kaXRpZXM6IFsndG9iYWNjbycsICdyaWNlJywgJ2luZGlnbyddLFxuICAgIHN0YXJ0aW5nSW5kdXN0cmllczogWyd0b2JhY2NvJ10sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NoYXJsZXN0b24nLFxuICAgIG5hbWU6ICdDaGFybGVzdG9uJyxcbiAgICByZWdpb246ICdzb3V0aGVybicsXG4gICAgaXNDdXN0b21zSHViOiB0cnVlLFxuICAgIG54OiAwLjM5MixcbiAgICBueTogMC43MTUsXG4gICAgZG9ja09mZnNldFg6IDUwLFxuICAgIGRvY2tPZmZzZXRZOiAxNCxcbiAgICBnZW9ncmFwaHk6ICdTdWJ0cm9waWNhbCBjb2FzdGFsIGxvd2xhbmRzLCB0aWRhbCBtYXJzaGVzICYgZGVlcCBoYXJib3IuIE9mZmljaWFsIENyb3duIEN1c3RvbXMgcG9ydC4nLFxuICAgIHZpYWJsZUNvbW1vZGl0aWVzOiBbJ3RvYmFjY28nLCAncmljZScsICdpbmRpZ28nXSxcbiAgICBzdGFydGluZ0luZHVzdHJpZXM6IFsnaW5kaWdvJ10sXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgVkVTU0VMX1NQRUNTID0ge1xuICBzbG9vcDoge1xuICAgIGxhYmVsOiAnTWVyY2hhbnQgU2xvb3AnLFxuICAgIGNhcGFjaXR5OiA2LFxuICAgIHNwZWVkUHhQZXJTZWM6IDEyMCxcbiAgICBidXlDb3N0OiAxMTAsXG4gICAgc3ByaXRlS2V5OiAnc2xvb3BfbWVyY2hhbnQnLFxuICAgIGltZ1BhdGg6ICdhc3NldHMvc3ByaXRlcy9zbG9vcF9tZXJjaGFudC5wbmcnLFxuICB9LFxuICBicmlnYW50aW5lOiB7XG4gICAgbGFiZWw6ICdNZXJjaGFudCBCcmlnYW50aW5lJyxcbiAgICBjYXBhY2l0eTogMTIsXG4gICAgc3BlZWRQeFBlclNlYzogMTU1LFxuICAgIHVwZ3JhZGVDb3N0OiAxNDUsXG4gICAgc3ByaXRlS2V5OiAnc2xvb3BfYnJpZ2FudGluZScsXG4gICAgaW1nUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL3Nsb29wX2JyaWdhbnRpbmUucG5nJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBXQVJFSE9VU0VfQ0FQQUNJVElFUyA9IFswLCAxNCwgMjQsIDM4XTtcbmV4cG9ydCBjb25zdCBXQVJFSE9VU0VfQ09TVFMgPSBbMCwgMCwgNzUsIDEzMF07XG5cbmV4cG9ydCBmdW5jdGlvbiBleHBsYWluR2VvZ3JhcGh5TWlzbWF0Y2gocG9ydDogUG9ydERlZiwgY29tbW9kaXR5OiBDb21tb2RpdHlEZWYpOiBzdHJpbmcge1xuICBpZiAocG9ydC5yZWdpb24gPT09ICduZXdfZW5nbGFuZCcgJiYgY29tbW9kaXR5Lndhcm1Dcm9wKSB7XG4gICAgcmV0dXJuIGBDUk9QIEZBSUxFRCEgJHtjb21tb2RpdHkubmFtZX0gd2l0aGVycyBpbW1lZGlhdGVseSBpbiAke3BvcnQubmFtZX0ncyByb2NreSBOZXcgRW5nbGFuZCBzb2lsIGFuZCBzaG9ydCwgY29sZCBncm93aW5nIHNlYXNvbi4gVHJ5IFRpbWJlciBvciBDb2QgJiBGaXNoIGluc3RlYWQuYDtcbiAgfVxuICBpZiAocG9ydC5yZWdpb24gPT09ICdtaWRkbGUnICYmIGNvbW1vZGl0eS53YXJtQ3JvcCkge1xuICAgIHJldHVybiBgQ1JPUCBGQUlMRUQhICR7Y29tbW9kaXR5Lm5hbWV9IG5lZWRzIHRoZSB3YXJtLCBmcm9zdC1mcmVlIFNvdXRoZXJuIHRpZGV3YXRlciBjbGltYXRlXHUyMDE0TWlkZGxlIENvbG9ueSB3aW50ZXJzIGFyZSB0b28gY29sZC4gVHJ5IFdoZWF0IG9yIFBpZyBJcm9uIGluc3RlYWQuYDtcbiAgfVxuICBpZiAocG9ydC5yZWdpb24gPT09ICdzb3V0aGVybicgJiYgKGNvbW1vZGl0eS5pZCA9PT0gJ3RpbWJlcicgfHwgY29tbW9kaXR5LmlkID09PSAnZmlzaCcpKSB7XG4gICAgcmV0dXJuIGAke3BvcnQubmFtZX0gbGFja3MgTmV3IEVuZ2xhbmQncyBkZW5zZSB3aGl0ZS1waW5lIHRpbWJlciB5YXJkcyBhbmQgbm9ydGhlcm4gY29kIGJhbmtzLiBGb2N1cyBTb3V0aGVybiBwb3J0cyBvbiBUb2JhY2NvLCBSaWNlLCBvciBJbmRpZ28uYDtcbiAgfVxuICBpZiAocG9ydC5yZWdpb24gPT09ICduZXdfZW5nbGFuZCcgJiYgKGNvbW1vZGl0eS5pZCA9PT0gJ3doZWF0JyB8fCBjb21tb2RpdHkuaWQgPT09ICdpcm9uJykpIHtcbiAgICByZXR1cm4gYFJvY2t5IE5ldyBFbmdsYW5kIGhpbGxzIGNhbm5vdCBzdXBwb3J0IGxhcmdlLXNjYWxlICR7Y29tbW9kaXR5Lm5hbWV9LiBBc3NpZ24gVGltYmVyIG9yIENvZCAmIEZpc2ggaGVyZSwgYW5kIGdyb3cgJHtjb21tb2RpdHkubmFtZX0gaW4gdGhlIE1pZGRsZSBDb2xvbmllcy5gO1xuICB9XG4gIHJldHVybiBgJHtjb21tb2RpdHkubmFtZX0gZG9lcyBub3QgbWF0Y2ggJHtwb3J0Lm5hbWV9J3MgcmVnaW9uYWwgZ2VvZ3JhcGh5ICgke1JFR0lPTl9JTkZPW3BvcnQucmVnaW9uXS5uYW1lfSkuYDtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQ0hBUlRfSEVJR0hULFxuICBDSEFSVF9XSURUSCxcbiAgQ09NTU9ESVRJRVMsXG4gIENPTU1PRElUWV9PUkRFUixcbiAgUE9SVFMsXG4gIFNFQVNPTlMsXG4gIFZFU1NFTF9TUEVDUyxcbiAgV0FSRUhPVVNFX0NBUEFDSVRJRVMsXG4gIFdBUkVIT1VTRV9DT1NUUyxcbiAgZXhwbGFpbkdlb2dyYXBoeU1pc21hdGNoLFxufSBmcm9tICcuLi9kYXRhL3dvcmxkRGF0YSc7XG5pbXBvcnQge1xuICBDb21tb2RpdHlJZCxcbiAgQ3Jvd25Db250cmFjdCxcbiAgR2FtZVNuYXBzaG90LFxuICBQYXRyb2xTdGF0ZSxcbiAgUG9ydFN0YXRlLFxuICBTZWFzb25JZCxcbiAgU2hpcHBpbmdNb2RlLFxuICBWZXNzZWxTdGF0ZSxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIHN0YXRlQ2hhbmdlZDogKCkgPT4gdm9pZDtcbiAgYWxlcnQ6IChwYXlsb2FkOiB7IHR5cGU6ICdlcnJvcicgfCAnaW5mbycgfCAnc3VjY2Vzcyc7IHRleHQ6IHN0cmluZyB9KSA9PiB2b2lkO1xuICBtYXBDYWxsb3V0OiAocGF5bG9hZDogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgdGV4dDogc3RyaW5nOyBjb2xvcjogc3RyaW5nIH0pID0+IHZvaWQ7XG4gIHNmeDogKGtleTogJ2JlbGwnIHwgJ3BhcmNobWVudCcgfCAnY29pbicgfCAnc2FpbCcgfCAnaG9ybicgfCAnc2Vhc29uJykgPT4gdm9pZDtcbiAgY3JvcEZhaWxlZDogKHBheWxvYWQ6IHsgcG9ydElkOiBzdHJpbmc7IHg6IG51bWJlcjsgeTogbnVtYmVyOyByZWFzb246IHN0cmluZyB9KSA9PiB2b2lkO1xuICBwYXRyb2xJbnRlcmNlcHQ6IChwYXlsb2FkOiB7IHZlc3NlbElkOiBzdHJpbmc7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0pID0+IHZvaWQ7XG4gIHNlYXNvbkNoYW5nZWQ6IChzZWFzb246IFNlYXNvbklkLCB5ZWFyOiBudW1iZXIpID0+IHZvaWQ7XG4gIGdhbWVPdmVyOiAod29uOiBib29sZWFuLCByZWFzb246IHN0cmluZykgPT4gdm9pZDtcbn1cblxuY29uc3QgU0hJUF9OQU1FUyA9IFtcbiAgJ1Nsb29wIEFiaWdhaWwnLFxuICAnU2xvb3AgUHJvdmlkZW5jZScsXG4gICdTbG9vcCBNYXlmbG93ZXIgSUknLFxuICAnU2xvb3AgRW5kZWF2b3VyJyxcbiAgJ1Nsb29wIEZhaXJ3aW5kJyxcbl07XG5cbmZ1bmN0aW9uIGVtcHR5U3RvY2twaWxlKCk6IFJlY29yZDxDb21tb2RpdHlJZCwgbnVtYmVyPiB7XG4gIHJldHVybiB7XG4gICAgdGltYmVyOiAwLFxuICAgIGZpc2g6IDAsXG4gICAgd2hlYXQ6IDAsXG4gICAgaXJvbjogMCxcbiAgICB0b2JhY2NvOiAwLFxuICAgIHJpY2U6IDAsXG4gICAgaW5kaWdvOiAwLFxuICB9O1xufVxuXG5leHBvcnQgY2xhc3MgVHJhZGVTaW0gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInID0gJ3RpdGxlJztcbiAgcHVibGljIGdvbGQgPSAxODA7XG4gIHB1YmxpYyBzY29yZSA9IDA7XG4gIHB1YmxpYyByZXB1dGF0aW9uID0gMztcbiAgcHVibGljIHJlYWRvbmx5IG1heFJlcHV0YXRpb24gPSA1O1xuICBwdWJsaWMgY29udHJhY3RzQ29tcGxldGVkID0gMDtcbiAgcHVibGljIHJlYWRvbmx5IGNvbnRyYWN0c1RhcmdldCA9IDY7XG4gIHB1YmxpYyB5ZWFyID0gMTtcbiAgcHVibGljIHNlYXNvbkluZGV4ID0gMDsgLy8gMC4uM1xuICBwdWJsaWMgc2Vhc29uRWxhcHNlZCA9IDA7XG4gIHB1YmxpYyBzcGVlZE11bHRpcGxpZXI6IDEgfCAyID0gMTtcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuXG4gIHB1YmxpYyBwb3J0cyA9IG5ldyBNYXA8c3RyaW5nLCBQb3J0U3RhdGU+KCk7XG4gIHB1YmxpYyB2ZXNzZWxzOiBWZXNzZWxTdGF0ZVtdID0gW107XG4gIHB1YmxpYyBwYXRyb2xzOiBQYXRyb2xTdGF0ZVtdID0gW107XG4gIHB1YmxpYyBjb250cmFjdHM6IENyb3duQ29udHJhY3RbXSA9IFtdO1xuXG4gIHB1YmxpYyBzZWxlY3RlZFBvcnRJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBzZWxlY3RlZFZlc3NlbElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGxhc3RGYWlsdXJlUmVhc29uOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIG5leHRDb250cmFjdFNlcSA9IDE7XG4gIHByaXZhdGUgbmV4dFNoaXBTZXEgPSAxO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5yZXNldFdvcmxkKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXRXb3JsZCgpOiB2b2lkIHtcbiAgICB0aGlzLmdvbGQgPSAxODA7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5yZXB1dGF0aW9uID0gMztcbiAgICB0aGlzLmNvbnRyYWN0c0NvbXBsZXRlZCA9IDA7XG4gICAgdGhpcy55ZWFyID0gMTtcbiAgICB0aGlzLnNlYXNvbkluZGV4ID0gMDtcbiAgICB0aGlzLnNlYXNvbkVsYXBzZWQgPSAwO1xuICAgIHRoaXMuc3BlZWRNdWx0aXBsaWVyID0gMTtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc2VsZWN0ZWRQb3J0SWQgPSBudWxsO1xuICAgIHRoaXMuc2VsZWN0ZWRWZXNzZWxJZCA9IG51bGw7XG4gICAgdGhpcy5sYXN0RmFpbHVyZVJlYXNvbiA9IG51bGw7XG4gICAgdGhpcy5uZXh0Q29udHJhY3RTZXEgPSAxO1xuICAgIHRoaXMubmV4dFNoaXBTZXEgPSAxO1xuXG4gICAgdGhpcy5wb3J0cy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgZGVmIG9mIFBPUlRTKSB7XG4gICAgICBjb25zdCBzdG9jayA9IGVtcHR5U3RvY2twaWxlKCk7XG4gICAgICAvLyBHaXZlIGVhY2ggcG9ydCBtb2Rlc3Qgc3RhcnRpbmcgaW52ZW50b3J5IGZvciBpdHMgbmF0aXZlIHN0YXJ0aW5nIGluZHVzdHJ5XG4gICAgICBmb3IgKGNvbnN0IGluZCBvZiBkZWYuc3RhcnRpbmdJbmR1c3RyaWVzKSB7XG4gICAgICAgIHN0b2NrW2luZF0gPSA0O1xuICAgICAgfVxuICAgICAgdGhpcy5wb3J0cy5zZXQoZGVmLmlkLCB7XG4gICAgICAgIGRlZixcbiAgICAgICAgaW5kdXN0cmllczogWy4uLmRlZi5zdGFydGluZ0luZHVzdHJpZXNdLFxuICAgICAgICB3YXJlaG91c2VMZXZlbDogMSxcbiAgICAgICAgc3RvY2twaWxlOiBzdG9jayxcbiAgICAgICAgcHJvZHVjdGlvbkFjY3VtOiBlbXB0eVN0b2NrcGlsZSgpLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy52ZXNzZWxzID0gW107XG4gICAgdGhpcy5zcGF3blZlc3NlbCgncG9ydHNtb3V0aCcsICdjaGFybGVzdG9uJywgJ3RpbWJlcicsICdsZWdhbCcpO1xuICAgIHRoaXMuc3Bhd25WZXNzZWwoJ3BoaWxhZGVscGhpYScsICdib3N0b24nLCAnd2hlYXQnLCAnbGVnYWwnKTtcblxuICAgIC8vIFR3byBSb3lhbCBOYXZ5IFBhdHJvbCBmcmlnYXRlcyBzYWlsaW5nIG9mZnNob3JlIGxhbmVzXG4gICAgdGhpcy5wYXRyb2xzID0gW1xuICAgICAge1xuICAgICAgICBpZDogJ3BhdHJvbF9ub3J0aCcsXG4gICAgICAgIG5hbWU6ICdITVMgVmlnaWxhbnQnLFxuICAgICAgICB3YXlwb2ludHM6IFtcbiAgICAgICAgICB7IG54OiAwLjcyLCBueTogMC4xNCB9LFxuICAgICAgICAgIHsgbng6IDAuNjIsIG55OiAwLjI4IH0sXG4gICAgICAgICAgeyBueDogMC41NCwgbnk6IDAuNDQgfSxcbiAgICAgICAgICB7IG54OiAwLjY2LCBueTogMC4zNCB9LFxuICAgICAgICBdLFxuICAgICAgICBzZWdtZW50SW5kZXg6IDAsXG4gICAgICAgIHQ6IDAsXG4gICAgICAgIHg6IDAuNzIgKiBDSEFSVF9XSURUSCxcbiAgICAgICAgeTogMC4xNCAqIENIQVJUX0hFSUdIVCxcbiAgICAgICAgZGV0ZWN0UmFkaXVzOiAxMTIsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3BhdHJvbF9zb3V0aCcsXG4gICAgICAgIG5hbWU6ICdITVMgQ3Jvd24nLFxuICAgICAgICB3YXlwb2ludHM6IFtcbiAgICAgICAgICB7IG54OiAwLjUwLCBueTogMC41MiB9LFxuICAgICAgICAgIHsgbng6IDAuNTYsIG55OiAwLjcyIH0sXG4gICAgICAgICAgeyBueDogMC40Nywgbnk6IDAuODUgfSxcbiAgICAgICAgICB7IG54OiAwLjQ1LCBueTogMC42NCB9LFxuICAgICAgICBdLFxuICAgICAgICBzZWdtZW50SW5kZXg6IDAsXG4gICAgICAgIHQ6IDAuMyxcbiAgICAgICAgeDogMC41MCAqIENIQVJUX1dJRFRILFxuICAgICAgICB5OiAwLjUyICogQ0hBUlRfSEVJR0hULFxuICAgICAgICBkZXRlY3RSYWRpdXM6IDExMixcbiAgICAgIH0sXG4gICAgXTtcblxuICAgIHRoaXMuY29udHJhY3RzID0gW107XG4gICAgdGhpcy5jb250cmFjdHMucHVzaCh0aGlzLmNyZWF0ZUluaXRpYWxDb250cmFjdCgwKSk7XG4gICAgdGhpcy5jb250cmFjdHMucHVzaCh0aGlzLmNyZWF0ZUluaXRpYWxDb250cmFjdCgxKSk7XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0V29ybGQoKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdiZWxsJyk7XG4gICAgdGhpcy5lbWl0KCdhbGVydCcsIHtcbiAgICAgIHR5cGU6ICdpbmZvJyxcbiAgICAgIHRleHQ6ICdXZWxjb21lLCBGYWN0b3IhIENsaWNrIGFueSBwb3J0IHRvIGFzc2lnbiByZWdpb25hbCBpbmR1c3RyaWVzLCBvciBzZWxlY3QgYSBzbG9vcCB0byByb3V0ZSBjYXJnbyBmb3IgQ3Jvd24gQ29udHJhY3RzLicsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXQgY3VycmVudFNlYXNvbigpOiBTZWFzb25JZCB7XG4gICAgcmV0dXJuIFNFQVNPTlNbdGhpcy5zZWFzb25JbmRleF0uaWQ7XG4gIH1cblxuICBwdWJsaWMgZ2V0UG9ydFdvcmxkUG9zKHBvcnRJZDogc3RyaW5nKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgZG9ja1g6IG51bWJlcjsgZG9ja1k6IG51bWJlciB9IHtcbiAgICBjb25zdCBwID0gdGhpcy5wb3J0cy5nZXQocG9ydElkKTtcbiAgICBpZiAoIXApIHJldHVybiB7IHg6IDAsIHk6IDAsIGRvY2tYOiAwLCBkb2NrWTogMCB9O1xuICAgIGNvbnN0IHggPSBwLmRlZi5ueCAqIENIQVJUX1dJRFRIO1xuICAgIGNvbnN0IHkgPSBwLmRlZi5ueSAqIENIQVJUX0hFSUdIVDtcbiAgICByZXR1cm4geyB4LCB5LCBkb2NrWDogeCArIHAuZGVmLmRvY2tPZmZzZXRYLCBkb2NrWTogeSArIHAuZGVmLmRvY2tPZmZzZXRZIH07XG4gIH1cblxuICAvKipcbiAgICogQ29tcHV0ZSBhIHNtb290aCBjdXJ2ZWQgb2Zmc2hvcmUgc2VhIGxhbmUgKFF1YWRyYXRpYyBCZXppZXIpIGJldHdlZW4gdHdvIHBvcnRzXG4gICAqIHNvIHNsb29wcyBzdGF5IGluIHRoZSBBdGxhbnRpYyBvY2VhbiBhbmQgbmV2ZXIgY3Jvc3MgaW5sYW5kIHBlbmluc3VsYXMuXG4gICAqL1xuICBwdWJsaWMgZ2V0U2VhTGFuZVBvaW50KFxuICAgIGZyb21JZDogc3RyaW5nLFxuICAgIHRvSWQ6IHN0cmluZyxcbiAgICB0OiBudW1iZXIsXG4gICAgbW9kZTogU2hpcHBpbmdNb2RlXG4gICk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IGR4OiBudW1iZXI7IGR5OiBudW1iZXIgfSB7XG4gICAgY29uc3QgYSA9IHRoaXMuZ2V0UG9ydFdvcmxkUG9zKGZyb21JZCk7XG4gICAgY29uc3QgYiA9IHRoaXMuZ2V0UG9ydFdvcmxkUG9zKHRvSWQpO1xuICAgIGNvbnN0IHAweCA9IGEuZG9ja1g7XG4gICAgY29uc3QgcDB5ID0gYS5kb2NrWTtcbiAgICBjb25zdCBwMnggPSBiLmRvY2tYO1xuICAgIGNvbnN0IHAyeSA9IGIuZG9ja1k7XG5cbiAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChwMnggLSBwMHgsIHAyeSAtIHAweSk7XG4gICAgLy8gQ3VydmUgZWFzdHdhcmQgaW50byB0aGUgQXRsYW50aWM7IGxlZ2FsIGN1c3RvbXMgcm91dGVzIHN3aW5nIHNsaWdodGx5IGZ1cnRoZXIgb2Zmc2hvcmVcbiAgICBjb25zdCBidWxnZSA9IE1hdGgubWF4KDcwLCBkaXN0ICogKG1vZGUgPT09ICdsZWdhbCcgPyAwLjM0IDogMC4yMikpO1xuICAgIGNvbnN0IG1pZFggPSAocDB4ICsgcDJ4KSAqIDAuNTtcbiAgICBjb25zdCBtaWRZID0gKHAweSArIHAyeSkgKiAwLjU7XG4gICAgLy8gUHVzaCBjb250cm9sIHBvaW50IHNlYXdhcmQgKHBvc2l0aXZlIFggaW4gb3VyIGNoYXJ0KVxuICAgIGNvbnN0IGN4ID0gTWF0aC5taW4oQ0hBUlRfV0lEVEggKiAwLjg0LCBNYXRoLm1heChwMHgsIHAyeCkgKiAwLjM1ICsgbWlkWCAqIDAuNjUgKyBidWxnZSk7XG4gICAgY29uc3QgY3kgPSBtaWRZO1xuXG4gICAgY29uc3QgdSA9IDEgLSB0O1xuICAgIGNvbnN0IHggPSB1ICogdSAqIHAweCArIDIgKiB1ICogdCAqIGN4ICsgdCAqIHQgKiBwMng7XG4gICAgY29uc3QgeSA9IHUgKiB1ICogcDB5ICsgMiAqIHUgKiB0ICogY3kgKyB0ICogdCAqIHAyeTtcbiAgICBjb25zdCBkeCA9IDIgKiB1ICogKGN4IC0gcDB4KSArIDIgKiB0ICogKHAyeCAtIGN4KTtcbiAgICBjb25zdCBkeSA9IDIgKiB1ICogKGN5IC0gcDB5KSArIDIgKiB0ICogKHAyeSAtIGN5KTtcbiAgICByZXR1cm4geyB4LCB5LCBkeCwgZHkgfTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTZWFMYW5lTGVuZ3RoKGZyb21JZDogc3RyaW5nLCB0b0lkOiBzdHJpbmcsIG1vZGU6IFNoaXBwaW5nTW9kZSk6IG51bWJlciB7XG4gICAgbGV0IGxlbiA9IDA7XG4gICAgbGV0IHByZXYgPSB0aGlzLmdldFNlYUxhbmVQb2ludChmcm9tSWQsIHRvSWQsIDAsIG1vZGUpO1xuICAgIGNvbnN0IHN0ZXBzID0gMTI7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPD0gc3RlcHM7IGkrKykge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLmdldFNlYUxhbmVQb2ludChmcm9tSWQsIHRvSWQsIGkgLyBzdGVwcywgbW9kZSk7XG4gICAgICBsZW4gKz0gTWF0aC5oeXBvdChwdC54IC0gcHJldi54LCBwdC55IC0gcHJldi55KTtcbiAgICAgIHByZXYgPSBwdDtcbiAgICB9XG4gICAgcmV0dXJuIE1hdGgubWF4KDEyMCwgbGVuKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25WZXNzZWwoXG4gICAgb3JpZ2luUG9ydElkOiBzdHJpbmcsXG4gICAgZGVzdFBvcnRJZDogc3RyaW5nLFxuICAgIGNvbW1vZGl0eTogQ29tbW9kaXR5SWQgfCAnYXV0bycsXG4gICAgbW9kZTogU2hpcHBpbmdNb2RlXG4gICk6IFZlc3NlbFN0YXRlIHtcbiAgICBjb25zdCBpZHggPSB0aGlzLm5leHRTaGlwU2VxKys7XG4gICAgY29uc3QgbmFtZSA9IFNISVBfTkFNRVNbKGlkeCAtIDEpICUgU0hJUF9OQU1FUy5sZW5ndGhdIHx8IGBTbG9vcCAjJHtpZHh9YDtcbiAgICBjb25zdCBwb3MgPSB0aGlzLmdldFBvcnRXb3JsZFBvcyhvcmlnaW5Qb3J0SWQpO1xuICAgIGNvbnN0IHZlc3NlbDogVmVzc2VsU3RhdGUgPSB7XG4gICAgICBpZDogYHNoaXBfJHtpZHh9YCxcbiAgICAgIG5hbWUsXG4gICAgICB2ZXNzZWxDbGFzczogJ3Nsb29wJyxcbiAgICAgIG9yaWdpblBvcnRJZCxcbiAgICAgIGRlc3RQb3J0SWQsXG4gICAgICBjb21tb2RpdHksXG4gICAgICBtb2RlLFxuICAgICAgbGVnOiAndG9fZGVzdCcsXG4gICAgICBwcm9ncmVzczogMC4wOCAqIChpZHggJSAzKSxcbiAgICAgIHg6IHBvcy5kb2NrWCxcbiAgICAgIHk6IHBvcy5kb2NrWSxcbiAgICAgIGFuZ2xlOiAwLFxuICAgICAgY2Fycnlpbmc6IG51bGwsXG4gICAgICBzdGF0dXNUZXh0OiAnTG9hZGluZyBhdCBkb2NrJyxcbiAgICAgIGludGVyY2VwdENvb2xkb3duOiAwLFxuICAgIH07XG4gICAgdGhpcy50cnlMb2FkVmVzc2VsKHZlc3NlbCk7XG4gICAgdGhpcy52ZXNzZWxzLnB1c2godmVzc2VsKTtcbiAgICByZXR1cm4gdmVzc2VsO1xuICB9XG5cbiAgcHVibGljIGFzc2lnbkluZHVzdHJ5KHBvcnRJZDogc3RyaW5nLCBjb21tb2RpdHk6IENvbW1vZGl0eUlkKTogeyBvazogYm9vbGVhbjsgbWVzc2FnZTogc3RyaW5nIH0ge1xuICAgIGNvbnN0IHBvcnQgPSB0aGlzLnBvcnRzLmdldChwb3J0SWQpO1xuICAgIGlmICghcG9ydCkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnUG9ydCBub3QgZm91bmQuJyB9O1xuXG4gICAgY29uc3QgY29tbSA9IENPTU1PRElUSUVTW2NvbW1vZGl0eV07XG4gICAgLy8gQWxyZWFkeSBhc3NpZ25lZD8gVG9nZ2xlIG9mZiBpZiBtb3JlIHRoYW4gMSBpbmR1c3RyeSwgb3IgaW5mb3JtXG4gICAgaWYgKHBvcnQuaW5kdXN0cmllcy5pbmNsdWRlcyhjb21tb2RpdHkpKSB7XG4gICAgICBpZiAocG9ydC5pbmR1c3RyaWVzLmxlbmd0aCA8PSAxKSB7XG4gICAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogYCR7cG9ydC5kZWYubmFtZX0gbXVzdCBrZWVwIGF0IGxlYXN0IG9uZSBhY3RpdmUgaW5kdXN0cnkuYCB9O1xuICAgICAgfVxuICAgICAgcG9ydC5pbmR1c3RyaWVzID0gcG9ydC5pbmR1c3RyaWVzLmZpbHRlcigoYykgPT4gYyAhPT0gY29tbW9kaXR5KTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3BhcmNobWVudCcpO1xuICAgICAgdGhpcy5lbWl0KCdhbGVydCcsIHtcbiAgICAgICAgdHlwZTogJ2luZm8nLFxuICAgICAgICB0ZXh0OiBgQ2xvc2VkICR7Y29tbS5uYW1lfSB3b3JrcyBhdCAke3BvcnQuZGVmLm5hbWV9LmAsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgICByZXR1cm4geyBvazogdHJ1ZSwgbWVzc2FnZTogYFJlbW92ZWQgJHtjb21tLm5hbWV9LmAgfTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayByZWdpb25hbCBnZW9ncmFwaHkgdmlhYmlsaXR5IVxuICAgIGlmICghcG9ydC5kZWYudmlhYmxlQ29tbW9kaXRpZXMuaW5jbHVkZXMoY29tbW9kaXR5KSkge1xuICAgICAgY29uc3QgcmVhc29uID0gZXhwbGFpbkdlb2dyYXBoeU1pc21hdGNoKHBvcnQuZGVmLCBjb21tKTtcbiAgICAgIHRoaXMubGFzdEZhaWx1cmVSZWFzb24gPSByZWFzb247XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLmdldFBvcnRXb3JsZFBvcyhwb3J0SWQpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnaG9ybicpO1xuICAgICAgdGhpcy5lbWl0KCdjcm9wRmFpbGVkJywgeyBwb3J0SWQsIHg6IHBvcy54LCB5OiBwb3MueSwgcmVhc29uIH0pO1xuICAgICAgdGhpcy5lbWl0KCdtYXBDYWxsb3V0Jywge1xuICAgICAgICB4OiBwb3MueCxcbiAgICAgICAgeTogcG9zLnkgLSAyNixcbiAgICAgICAgdGV4dDogY29tbS53YXJtQ3JvcCA/IGBcdTI3MTcgJHtjb21tLm5hbWV9IFdpdGhlcmVkIWAgOiBgXHUyNzE3IFVuc3VpdGFibGUgR2VvZ3JhcGh5YCxcbiAgICAgICAgY29sb3I6ICcjYjUyODIyJyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5lbWl0KCdhbGVydCcsIHsgdHlwZTogJ2Vycm9yJywgdGV4dDogcmVhc29uIH0pO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogcmVhc29uIH07XG4gICAgfVxuXG4gICAgY29uc3QgbWF4U2xvdHMgPSBwb3J0LndhcmVob3VzZUxldmVsID49IDIgPyAzIDogMjtcbiAgICBpZiAocG9ydC5pbmR1c3RyaWVzLmxlbmd0aCA+PSBtYXhTbG90cykge1xuICAgICAgY29uc3QgbXNnID0gYCR7cG9ydC5kZWYubmFtZX0gaGFzICR7bWF4U2xvdHN9LyR7bWF4U2xvdHN9IGluZHVzdHJ5IHNsb3RzIGZ1bGwuIFVwZ3JhZGUgaXRzIFdhcmVob3VzZSB0byB1bmxvY2sgYSAzcmQgc2xvdCwgb3IgY2xpY2sgYW4gYWN0aXZlIGluZHVzdHJ5IHRvIHJlcGxhY2UgaXQuYDtcbiAgICAgIHRoaXMuZW1pdCgnYWxlcnQnLCB7IHR5cGU6ICdpbmZvJywgdGV4dDogbXNnIH0pO1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBtc2cgfTtcbiAgICB9XG5cbiAgICBjb25zdCBidWlsZENvc3QgPSAyNTtcbiAgICBpZiAodGhpcy5nb2xkIDwgYnVpbGRDb3N0KSB7XG4gICAgICBjb25zdCBtc2cgPSBgTmVlZCBcdTAwQTMke2J1aWxkQ29zdH0gU3RlcmxpbmcgdG8gZXN0YWJsaXNoICR7Y29tbS5uYW1lfSBhdCAke3BvcnQuZGVmLm5hbWV9LmA7XG4gICAgICB0aGlzLmVtaXQoJ2FsZXJ0JywgeyB0eXBlOiAnZXJyb3InLCB0ZXh0OiBtc2cgfSk7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IG1zZyB9O1xuICAgIH1cblxuICAgIHRoaXMuZ29sZCAtPSBidWlsZENvc3Q7XG4gICAgcG9ydC5pbmR1c3RyaWVzLnB1c2goY29tbW9kaXR5KTtcbiAgICBwb3J0LnN0b2NrcGlsZVtjb21tb2RpdHldID0gTWF0aC5taW4oXG4gICAgICBXQVJFSE9VU0VfQ0FQQUNJVElFU1twb3J0LndhcmVob3VzZUxldmVsXSxcbiAgICAgIHBvcnQuc3RvY2twaWxlW2NvbW1vZGl0eV0gKyAyXG4gICAgKTtcbiAgICBjb25zdCBwb3MgPSB0aGlzLmdldFBvcnRXb3JsZFBvcyhwb3J0SWQpO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NvaW4nKTtcbiAgICB0aGlzLmVtaXQoJ21hcENhbGxvdXQnLCB7XG4gICAgICB4OiBwb3MueCxcbiAgICAgIHk6IHBvcy55IC0gMjYsXG4gICAgICB0ZXh0OiBgKyAke2NvbW0ubmFtZX0gRXN0YWJsaXNoZWRgLFxuICAgICAgY29sb3I6ICcjMjU1YzMxJyxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ2FsZXJ0Jywge1xuICAgICAgdHlwZTogJ3N1Y2Nlc3MnLFxuICAgICAgdGV4dDogYCR7Y29tbS5uYW1lfSBlc3RhYmxpc2hlZCBpbiAke3BvcnQuZGVmLm5hbWV9ISBQcm9kdWNpbmcgc3RlYWR5IHlpZWxkcyBmb3IgcmVnaW9uYWwgdHJhZGUuYCxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBgJHtjb21tLm5hbWV9IGVzdGFibGlzaGVkLmAgfTtcbiAgfVxuXG4gIHB1YmxpYyB1cGdyYWRlV2FyZWhvdXNlKHBvcnRJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcG9ydCA9IHRoaXMucG9ydHMuZ2V0KHBvcnRJZCk7XG4gICAgaWYgKCFwb3J0IHx8IHBvcnQud2FyZWhvdXNlTGV2ZWwgPj0gMykgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IG5leHRMdmwgPSBwb3J0LndhcmVob3VzZUxldmVsICsgMTtcbiAgICBjb25zdCBjb3N0ID0gV0FSRUhPVVNFX0NPU1RTW25leHRMdmxdO1xuICAgIGlmICh0aGlzLmdvbGQgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoJ2FsZXJ0JywgeyB0eXBlOiAnZXJyb3InLCB0ZXh0OiBgTmVlZCBcdTAwQTMke2Nvc3R9IHRvIHVwZ3JhZGUgJHtwb3J0LmRlZi5uYW1lfSBXYXJlaG91c2UuYCB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5nb2xkIC09IGNvc3Q7XG4gICAgcG9ydC53YXJlaG91c2VMZXZlbCA9IG5leHRMdmw7XG4gICAgY29uc3QgcG9zID0gdGhpcy5nZXRQb3J0V29ybGRQb3MocG9ydElkKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgdGhpcy5lbWl0KCdtYXBDYWxsb3V0Jywge1xuICAgICAgeDogcG9zLngsXG4gICAgICB5OiBwb3MueSAtIDI4LFxuICAgICAgdGV4dDogYFdhcmVob3VzZSBMdmwgJHtuZXh0THZsfSFgLFxuICAgICAgY29sb3I6ICcjOGY2YjI0JyxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ2FsZXJ0Jywge1xuICAgICAgdHlwZTogJ3N1Y2Nlc3MnLFxuICAgICAgdGV4dDogYCR7cG9ydC5kZWYubmFtZX0gV2FyZWhvdXNlIGV4cGFuZGVkIHRvIExldmVsICR7bmV4dEx2bH0gKENhcGFjaXR5ICR7V0FSRUhPVVNFX0NBUEFDSVRJRVNbbmV4dEx2bF19KS5gLFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgYnV5U2xvb3AoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMudmVzc2Vscy5sZW5ndGggPj0gNSkge1xuICAgICAgdGhpcy5lbWl0KCdhbGVydCcsIHsgdHlwZTogJ2luZm8nLCB0ZXh0OiAnRmxlZXQgbGltaXQgcmVhY2hlZCAoNSB2ZXNzZWxzKS4nIH0pO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCBjb3N0ID0gVkVTU0VMX1NQRUNTLnNsb29wLmJ1eUNvc3Q7XG4gICAgaWYgKHRoaXMuZ29sZCA8IGNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCgnYWxlcnQnLCB7IHR5cGU6ICdlcnJvcicsIHRleHQ6IGBOZWVkIFx1MDBBMyR7Y29zdH0gU3RlcmxpbmcgdG8gY29tbWlzc2lvbiBhIG5ldyBNZXJjaGFudCBTbG9vcC5gIH0pO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLmdvbGQgLT0gY29zdDtcbiAgICBjb25zdCB2ID0gdGhpcy5zcGF3blZlc3NlbCgnY2hhcmxlc3RvbicsICdib3N0b24nLCAnYXV0bycsICdsZWdhbCcpO1xuICAgIHRoaXMuc2VsZWN0ZWRWZXNzZWxJZCA9IHYuaWQ7XG4gICAgdGhpcy5zZWxlY3RlZFBvcnRJZCA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc2FpbCcpO1xuICAgIHRoaXMuZW1pdCgnYWxlcnQnLCB7XG4gICAgICB0eXBlOiAnc3VjY2VzcycsXG4gICAgICB0ZXh0OiBgQ29tbWlzc2lvbmVkICR7di5uYW1lfSEgU2V0IGl0cyB0cmFkZSByb3V0ZSBpbiB0aGUgSW5zcGVjdG9yLmAsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB1cGdyYWRlVmVzc2VsVG9CcmlnYW50aW5lKHZlc3NlbElkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBjb25zdCB2ID0gdGhpcy52ZXNzZWxzLmZpbmQoKHMpID0+IHMuaWQgPT09IHZlc3NlbElkKTtcbiAgICBpZiAoIXYgfHwgdi52ZXNzZWxDbGFzcyA9PT0gJ2JyaWdhbnRpbmUnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IFZFU1NFTF9TUEVDUy5icmlnYW50aW5lLnVwZ3JhZGVDb3N0O1xuICAgIGlmICh0aGlzLmdvbGQgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoJ2FsZXJ0JywgeyB0eXBlOiAnZXJyb3InLCB0ZXh0OiBgTmVlZCBcdTAwQTMke2Nvc3R9IHRvIHJlZml0ICR7di5uYW1lfSBpbnRvIGEgQnJpZ2FudGluZS5gIH0pO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLmdvbGQgLT0gY29zdDtcbiAgICB2LnZlc3NlbENsYXNzID0gJ2JyaWdhbnRpbmUnO1xuICAgIHYubmFtZSA9IHYubmFtZS5yZXBsYWNlKCdTbG9vcCcsICdCcmlnYW50aW5lJyk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuICAgIHRoaXMuZW1pdCgnbWFwQ2FsbG91dCcsIHtcbiAgICAgIHg6IHYueCxcbiAgICAgIHk6IHYueSAtIDI0LFxuICAgICAgdGV4dDogJ1VwZ3JhZGVkIHRvIEJyaWdhbnRpbmUhJyxcbiAgICAgIGNvbG9yOiAnIzhmNmIyNCcsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KCdhbGVydCcsIHtcbiAgICAgIHR5cGU6ICdzdWNjZXNzJyxcbiAgICAgIHRleHQ6IGAke3YubmFtZX0gcmVmaXR0ZWQhIENhcmdvIGNhcGFjaXR5IGRvdWJsZWQgKDEyKSBhbmQgZmFzdGVyIGNvYXN0YWwgc3BlZWQuYCxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZVZlc3NlbFJvdXRlKFxuICAgIHZlc3NlbElkOiBzdHJpbmcsXG4gICAgb3JpZ2luUG9ydElkOiBzdHJpbmcsXG4gICAgZGVzdFBvcnRJZDogc3RyaW5nLFxuICAgIGNvbW1vZGl0eTogQ29tbW9kaXR5SWQgfCAnYXV0bycsXG4gICAgbW9kZTogU2hpcHBpbmdNb2RlXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHYgPSB0aGlzLnZlc3NlbHMuZmluZCgocykgPT4gcy5pZCA9PT0gdmVzc2VsSWQpO1xuICAgIGlmICghdiB8fCBvcmlnaW5Qb3J0SWQgPT09IGRlc3RQb3J0SWQpIHJldHVybjtcbiAgICBjb25zdCByb3V0ZUNoYW5nZWQgPSB2Lm9yaWdpblBvcnRJZCAhPT0gb3JpZ2luUG9ydElkIHx8IHYuZGVzdFBvcnRJZCAhPT0gZGVzdFBvcnRJZDtcbiAgICB2Lm9yaWdpblBvcnRJZCA9IG9yaWdpblBvcnRJZDtcbiAgICB2LmRlc3RQb3J0SWQgPSBkZXN0UG9ydElkO1xuICAgIHYuY29tbW9kaXR5ID0gY29tbW9kaXR5O1xuICAgIHYubW9kZSA9IG1vZGU7XG4gICAgaWYgKHJvdXRlQ2hhbmdlZCkge1xuICAgICAgdi5sZWcgPSAndG9fZGVzdCc7XG4gICAgICB2LnByb2dyZXNzID0gMDtcbiAgICAgIHYuY2FycnlpbmcgPSBudWxsO1xuICAgICAgdGhpcy50cnlMb2FkVmVzc2VsKHYpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdzYWlsJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RQb3J0KHBvcnRJZDogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRQb3J0SWQgPSBwb3J0SWQ7XG4gICAgaWYgKHBvcnRJZCkge1xuICAgICAgdGhpcy5zZWxlY3RlZFZlc3NlbElkID0gbnVsbDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3BhcmNobWVudCcpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdFZlc3NlbCh2ZXNzZWxJZDogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRWZXNzZWxJZCA9IHZlc3NlbElkO1xuICAgIGlmICh2ZXNzZWxJZCkge1xuICAgICAgdGhpcy5zZWxlY3RlZFBvcnRJZCA9IG51bGw7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdwYXJjaG1lbnQnKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVTcGVlZCgpOiB2b2lkIHtcbiAgICB0aGlzLnNwZWVkTXVsdGlwbGllciA9IHRoaXMuc3BlZWRNdWx0aXBsaWVyID09PSAxID8gMiA6IDE7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAncGFyY2htZW50Jyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQYXVzZWQocDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgLyoqXG4gICAqIE1haW4gZml4ZWQtc3RlcCBzaW11bGF0aW9uIGFkdmFuY2UgKHNlY29uZHMpLlxuICAgKi9cbiAgcHVibGljIHN0ZXAocmF3RHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChyYXdEdCA8PSAwKSByZXR1cm47XG5cbiAgICAvLyBPbiB0aXRsZSBzY3JlZW4sIGdlbnRseSBhbmltYXRlIHNoaXBzICYgcGF0cm9scyBmb3IgYSBsaXZlIG1hcCBiYWNrZHJvcFxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5zdGVwUGF0cm9scyhyYXdEdCAqIDAuNik7XG4gICAgICB0aGlzLnN0ZXBWZXNzZWxzKHJhd0R0ICogMC41LCB0cnVlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuO1xuXG4gICAgY29uc3QgZHQgPSByYXdEdCAqIHRoaXMuc3BlZWRNdWx0aXBsaWVyO1xuICAgIHRoaXMuc3RlcFNlYXNvbihkdCk7XG4gICAgdGhpcy5zdGVwUHJvZHVjdGlvbihkdCk7XG4gICAgdGhpcy5zdGVwUGF0cm9scyhkdCk7XG4gICAgdGhpcy5zdGVwVmVzc2VscyhkdCwgZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwU2Vhc29uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjdXIgPSBTRUFTT05TW3RoaXMuc2Vhc29uSW5kZXhdO1xuICAgIHRoaXMuc2Vhc29uRWxhcHNlZCArPSBkdDtcbiAgICBpZiAodGhpcy5zZWFzb25FbGFwc2VkID49IGN1ci5kdXJhdGlvblNlYykge1xuICAgICAgdGhpcy5zZWFzb25FbGFwc2VkIC09IGN1ci5kdXJhdGlvblNlYztcbiAgICAgIHRoaXMuc2Vhc29uSW5kZXggPSAodGhpcy5zZWFzb25JbmRleCArIDEpICUgU0VBU09OUy5sZW5ndGg7XG4gICAgICBpZiAodGhpcy5zZWFzb25JbmRleCA9PT0gMCkge1xuICAgICAgICB0aGlzLnllYXIgKz0gMTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IG5leHQgPSBTRUFTT05TW3RoaXMuc2Vhc29uSW5kZXhdO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc2Vhc29uJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NlYXNvbkNoYW5nZWQnLCBuZXh0LmlkLCB0aGlzLnllYXIpO1xuICAgICAgdGhpcy5lbWl0KCdhbGVydCcsIHtcbiAgICAgICAgdHlwZTogJ2luZm8nLFxuICAgICAgICB0ZXh0OiBgJHtuZXh0LmxhYmVsfSwgWWVhciAke3RoaXMueWVhcn06ICR7bmV4dC5zdWJ0aXRsZX0uYCxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5jaGVja0NvbnRyYWN0RGVhZGxpbmVzKCk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RlcFByb2R1Y3Rpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNlYXNvbiA9IHRoaXMuY3VycmVudFNlYXNvbjtcbiAgICBsZXQgY2hhbmdlZCA9IGZhbHNlO1xuXG4gICAgZm9yIChjb25zdCBwb3J0IG9mIHRoaXMucG9ydHMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IGNhcCA9IFdBUkVIT1VTRV9DQVBBQ0lUSUVTW3BvcnQud2FyZWhvdXNlTGV2ZWxdO1xuICAgICAgY29uc3QgdG90YWxTdG9yZWQgPSBDT01NT0RJVFlfT1JERVIucmVkdWNlKChhY2MsIGMpID0+IGFjYyArIHBvcnQuc3RvY2twaWxlW2NdLCAwKTtcbiAgICAgIGlmICh0b3RhbFN0b3JlZCA+PSBjYXApIGNvbnRpbnVlO1xuXG4gICAgICBmb3IgKGNvbnN0IGNvbW1JZCBvZiBwb3J0LmluZHVzdHJpZXMpIHtcbiAgICAgICAgY29uc3QgY29tbSA9IENPTU1PRElUSUVTW2NvbW1JZF07XG4gICAgICAgIC8vIEJhc2UgcmF0ZTogfjAuNDggdW5pdHMvc2VjICh+Mi4xcyBwZXIgdW5pdClcbiAgICAgICAgbGV0IHJhdGUgPSAwLjQ4ICogKDEgKyAocG9ydC53YXJlaG91c2VMZXZlbCAtIDEpICogMC4xOCk7XG4gICAgICAgIGlmIChzZWFzb24gPT09ICdhdXR1bW4nICYmIChjb21tLndhcm1Dcm9wIHx8IGNvbW1JZCA9PT0gJ3doZWF0JykpIHtcbiAgICAgICAgICByYXRlICo9IDEuNTsgLy8gQXV0dW1uIGhhcnZlc3QgcnVzaCFcbiAgICAgICAgfSBlbHNlIGlmIChzZWFzb24gPT09ICd3aW50ZXInICYmIHBvcnQuZGVmLnJlZ2lvbiA9PT0gJ25ld19lbmdsYW5kJykge1xuICAgICAgICAgIHJhdGUgKj0gMC42OyAvLyBOb3J0aGVybiB3aW50ZXIgZnJlZXplXG4gICAgICAgIH0gZWxzZSBpZiAoc2Vhc29uID09PSAnd2ludGVyJyAmJiBwb3J0LmRlZi5yZWdpb24gPT09ICdtaWRkbGUnICYmIGNvbW1JZCA9PT0gJ3doZWF0Jykge1xuICAgICAgICAgIHJhdGUgKj0gMC43O1xuICAgICAgICB9XG5cbiAgICAgICAgcG9ydC5wcm9kdWN0aW9uQWNjdW1bY29tbUlkXSArPSByYXRlICogZHQ7XG4gICAgICAgIGlmIChwb3J0LnByb2R1Y3Rpb25BY2N1bVtjb21tSWRdID49IDEpIHtcbiAgICAgICAgICBjb25zdCBnYWluZWQgPSBNYXRoLmZsb29yKHBvcnQucHJvZHVjdGlvbkFjY3VtW2NvbW1JZF0pO1xuICAgICAgICAgIHBvcnQucHJvZHVjdGlvbkFjY3VtW2NvbW1JZF0gLT0gZ2FpbmVkO1xuICAgICAgICAgIGNvbnN0IHNwYWNlID0gTWF0aC5tYXgoMCwgY2FwIC0gdG90YWxTdG9yZWQpO1xuICAgICAgICAgIGNvbnN0IGFjdHVhbCA9IE1hdGgubWluKGdhaW5lZCwgc3BhY2UpO1xuICAgICAgICAgIGlmIChhY3R1YWwgPiAwKSB7XG4gICAgICAgICAgICBwb3J0LnN0b2NrcGlsZVtjb21tSWRdICs9IGFjdHVhbDtcbiAgICAgICAgICAgIGNoYW5nZWQgPSB0cnVlO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChjaGFuZ2VkKSB7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RlcFBhdHJvbHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNwZWVkID0gNzg7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucGF0cm9scykge1xuICAgICAgY29uc3QgYSA9IHAud2F5cG9pbnRzW3Auc2VnbWVudEluZGV4XTtcbiAgICAgIGNvbnN0IGIgPSBwLndheXBvaW50c1socC5zZWdtZW50SW5kZXggKyAxKSAlIHAud2F5cG9pbnRzLmxlbmd0aF07XG4gICAgICBjb25zdCBheCA9IGEubnggKiBDSEFSVF9XSURUSDtcbiAgICAgIGNvbnN0IGF5ID0gYS5ueSAqIENIQVJUX0hFSUdIVDtcbiAgICAgIGNvbnN0IGJ4ID0gYi5ueCAqIENIQVJUX1dJRFRIO1xuICAgICAgY29uc3QgYnkgPSBiLm55ICogQ0hBUlRfSEVJR0hUO1xuICAgICAgY29uc3Qgc2VnTGVuID0gTWF0aC5tYXgoMTAsIE1hdGguaHlwb3QoYnggLSBheCwgYnkgLSBheSkpO1xuICAgICAgcC50ICs9IChzcGVlZCAqIGR0KSAvIHNlZ0xlbjtcbiAgICAgIGlmIChwLnQgPj0gMSkge1xuICAgICAgICBwLnQgLT0gMTtcbiAgICAgICAgcC5zZWdtZW50SW5kZXggPSAocC5zZWdtZW50SW5kZXggKyAxKSAlIHAud2F5cG9pbnRzLmxlbmd0aDtcbiAgICAgIH1cbiAgICAgIGNvbnN0IG5hID0gcC53YXlwb2ludHNbcC5zZWdtZW50SW5kZXhdO1xuICAgICAgY29uc3QgbmIgPSBwLndheXBvaW50c1socC5zZWdtZW50SW5kZXggKyAxKSAlIHAud2F5cG9pbnRzLmxlbmd0aF07XG4gICAgICBwLnggPSAobmEubnggKyAobmIubnggLSBuYS5ueCkgKiBwLnQpICogQ0hBUlRfV0lEVEg7XG4gICAgICBwLnkgPSAobmEubnkgKyAobmIubnkgLSBuYS5ueSkgKiBwLnQpICogQ0hBUlRfSEVJR0hUO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RlcFZlc3NlbHMoZHQ6IG51bWJlciwgZGVtb01vZGU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLmN1cnJlbnRTZWFzb247XG4gICAgY29uc3Qgd2luZE11bHQgPSBzZWFzb24gPT09ICdzdW1tZXInID8gMS4xNSA6IHNlYXNvbiA9PT0gJ3dpbnRlcicgPyAwLjg1IDogMS4wO1xuXG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMudmVzc2Vscykge1xuICAgICAgaWYgKHYuaW50ZXJjZXB0Q29vbGRvd24gPiAwKSB2LmludGVyY2VwdENvb2xkb3duID0gTWF0aC5tYXgoMCwgdi5pbnRlcmNlcHRDb29sZG93biAtIGR0KTtcblxuICAgICAgY29uc3QgZnJvbUlkID0gdi5sZWcgPT09ICd0b19kZXN0JyA/IHYub3JpZ2luUG9ydElkIDogdi5kZXN0UG9ydElkO1xuICAgICAgY29uc3QgdG9JZCA9IHYubGVnID09PSAndG9fZGVzdCcgPyB2LmRlc3RQb3J0SWQgOiB2Lm9yaWdpblBvcnRJZDtcbiAgICAgIGNvbnN0IHNwZWMgPSBWRVNTRUxfU1BFQ1Nbdi52ZXNzZWxDbGFzc107XG4gICAgICBjb25zdCBtb2RlTXVsdCA9IHYubW9kZSA9PT0gJ3NtdWdnbGUnID8gMS4yNCA6IDAuOTQ7XG4gICAgICBjb25zdCBsYW5lTGVuID0gdGhpcy5nZXRTZWFMYW5lTGVuZ3RoKGZyb21JZCwgdG9JZCwgdi5tb2RlKTtcbiAgICAgIGNvbnN0IHNwZWVkID0gc3BlYy5zcGVlZFB4UGVyU2VjICogd2luZE11bHQgKiBtb2RlTXVsdDtcblxuICAgICAgLy8gSWYgd2FpdGluZyBhdCBvcmlnaW4gd2l0aCBubyBjYXJnbyBpbiByZWFsIGdhbWVwbGF5LCB0cnkgbG9hZGluZyBwZXJpb2RpY2FsbHlcbiAgICAgIGlmICghZGVtb01vZGUgJiYgdi5sZWcgPT09ICd0b19kZXN0JyAmJiB2LnByb2dyZXNzID09PSAwICYmICF2LmNhcnJ5aW5nKSB7XG4gICAgICAgIHRoaXMudHJ5TG9hZFZlc3NlbCh2KTtcbiAgICAgICAgaWYgKCF2LmNhcnJ5aW5nKSB7XG4gICAgICAgICAgY29uc3QgcG9zID0gdGhpcy5nZXRQb3J0V29ybGRQb3Modi5vcmlnaW5Qb3J0SWQpO1xuICAgICAgICAgIHYueCA9IHBvcy5kb2NrWDtcbiAgICAgICAgICB2LnkgPSBwb3MuZG9ja1k7XG4gICAgICAgICAgdi5zdGF0dXNUZXh0ID0gJ0F3YWl0aW5nIGNhcmdvJztcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICB2LnByb2dyZXNzICs9IChzcGVlZCAqIGR0KSAvIGxhbmVMZW47XG4gICAgICBjb25zdCBwdCA9IHRoaXMuZ2V0U2VhTGFuZVBvaW50KGZyb21JZCwgdG9JZCwgTWF0aC5taW4oMSwgdi5wcm9ncmVzcyksIHYubW9kZSk7XG4gICAgICB2LnggPSBwdC54O1xuICAgICAgdi55ID0gcHQueTtcbiAgICAgIHYuYW5nbGUgPSBNYXRoLmF0YW4yKHB0LmR5LCBwdC5keCk7XG5cbiAgICAgIC8vIENoZWNrIFJveWFsIFBhdHJvbCBpbnRlcmNlcHRpb24gb24gc211Z2dsaW5nIGVudW1lcmF0ZWQgZ29vZHMhXG4gICAgICBpZiAoXG4gICAgICAgICFkZW1vTW9kZSAmJlxuICAgICAgICB2Lm1vZGUgPT09ICdzbXVnZ2xlJyAmJlxuICAgICAgICB2LmNhcnJ5aW5nICYmXG4gICAgICAgIENPTU1PRElUSUVTW3YuY2FycnlpbmcuY29tbW9kaXR5XS5lbnVtZXJhdGVkICYmXG4gICAgICAgIHYuaW50ZXJjZXB0Q29vbGRvd24gPD0gMFxuICAgICAgKSB7XG4gICAgICAgIGZvciAoY29uc3QgcGF0cm9sIG9mIHRoaXMucGF0cm9scykge1xuICAgICAgICAgIGNvbnN0IGQgPSBNYXRoLmh5cG90KHYueCAtIHBhdHJvbC54LCB2LnkgLSBwYXRyb2wueSk7XG4gICAgICAgICAgaWYgKGQgPCBwYXRyb2wuZGV0ZWN0UmFkaXVzKSB7XG4gICAgICAgICAgICB0aGlzLmhhbmRsZVBhdHJvbEludGVyY2VwdGlvbih2LCBwYXRyb2wpO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICh2LnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgdi5wcm9ncmVzcyA9IDA7XG4gICAgICAgIGlmICh2LmxlZyA9PT0gJ3RvX2Rlc3QnKSB7XG4gICAgICAgICAgaWYgKCFkZW1vTW9kZSkgdGhpcy5kZWxpdmVyQ2FyZ28odik7XG4gICAgICAgICAgdi5sZWcgPSAndG9fb3JpZ2luJztcbiAgICAgICAgICB2LnN0YXR1c1RleHQgPSBgUmV0dXJuaW5nIHRvICR7dGhpcy5wb3J0cy5nZXQodi5vcmlnaW5Qb3J0SWQpPy5kZWYubmFtZSA/PyAnJ31gO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHYubGVnID0gJ3RvX2Rlc3QnO1xuICAgICAgICAgIGlmICghZGVtb01vZGUpIHRoaXMudHJ5TG9hZFZlc3NlbCh2KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJ5TG9hZFZlc3NlbCh2OiBWZXNzZWxTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IG9yaWdpbiA9IHRoaXMucG9ydHMuZ2V0KHYub3JpZ2luUG9ydElkKTtcbiAgICBpZiAoIW9yaWdpbikgcmV0dXJuO1xuICAgIGNvbnN0IGNhcCA9IFZFU1NFTF9TUEVDU1t2LnZlc3NlbENsYXNzXS5jYXBhY2l0eTtcblxuICAgIGxldCBjaG9zZW46IENvbW1vZGl0eUlkIHwgbnVsbCA9IG51bGw7XG4gICAgaWYgKHYuY29tbW9kaXR5ICE9PSAnYXV0bycpIHtcbiAgICAgIGlmIChvcmlnaW4uc3RvY2twaWxlW3YuY29tbW9kaXR5XSA+IDApIGNob3NlbiA9IHYuY29tbW9kaXR5O1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBQaWNrIGNvbW1vZGl0eSBuZWVkZWQgYnkgYW4gYWN0aXZlIGNvbnRyYWN0IGF0IGRlc3RQb3J0LCBvciBoaWdoZXN0IHN0b2NrcGlsZVxuICAgICAgY29uc3QgbmVlZGVkID0gdGhpcy5jb250cmFjdHNcbiAgICAgICAgLmZpbHRlcigoYykgPT4gIWMuY29tcGxldGVkICYmIGMuZGVzdFBvcnRJZCA9PT0gdi5kZXN0UG9ydElkKVxuICAgICAgICAuZmxhdE1hcCgoYykgPT4gYy5pdGVtcy5maWx0ZXIoKGkpID0+IGkuZGVsaXZlcmVkIDwgaS5yZXF1aXJlZCkubWFwKChpKSA9PiBpLmNvbW1vZGl0eSkpO1xuICAgICAgZm9yIChjb25zdCBuIG9mIG5lZWRlZCkge1xuICAgICAgICBpZiAob3JpZ2luLnN0b2NrcGlsZVtuXSA+IDApIHtcbiAgICAgICAgICBjaG9zZW4gPSBuO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoIWNob3Nlbikge1xuICAgICAgICBsZXQgYmVzdEFtdCA9IDA7XG4gICAgICAgIGZvciAoY29uc3QgYyBvZiBDT01NT0RJVFlfT1JERVIpIHtcbiAgICAgICAgICBpZiAob3JpZ2luLnN0b2NrcGlsZVtjXSA+IGJlc3RBbXQpIHtcbiAgICAgICAgICAgIGJlc3RBbXQgPSBvcmlnaW4uc3RvY2twaWxlW2NdO1xuICAgICAgICAgICAgY2hvc2VuID0gYztcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoY2hvc2VuICYmIG9yaWdpbi5zdG9ja3BpbGVbY2hvc2VuXSA+IDApIHtcbiAgICAgIGNvbnN0IHRha2UgPSBNYXRoLm1pbihjYXAsIG9yaWdpbi5zdG9ja3BpbGVbY2hvc2VuXSk7XG4gICAgICBvcmlnaW4uc3RvY2twaWxlW2Nob3Nlbl0gLT0gdGFrZTtcbiAgICAgIHYuY2FycnlpbmcgPSB7IGNvbW1vZGl0eTogY2hvc2VuLCBhbW91bnQ6IHRha2UgfTtcbiAgICAgIHYuc3RhdHVzVGV4dCA9IGBIYXVsaW5nICR7dGFrZX0gJHtDT01NT0RJVElFU1tjaG9zZW5dLm5hbWV9YDtcbiAgICB9IGVsc2Uge1xuICAgICAgdi5jYXJyeWluZyA9IG51bGw7XG4gICAgICB2LnN0YXR1c1RleHQgPSAnQXdhaXRpbmcgY2FyZ28nO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZGVsaXZlckNhcmdvKHY6IFZlc3NlbFN0YXRlKTogdm9pZCB7XG4gICAgaWYgKCF2LmNhcnJ5aW5nKSByZXR1cm47XG4gICAgY29uc3QgZGVzdCA9IHRoaXMucG9ydHMuZ2V0KHYuZGVzdFBvcnRJZCk7XG4gICAgY29uc3Qgb3JpZ2luID0gdGhpcy5wb3J0cy5nZXQodi5vcmlnaW5Qb3J0SWQpO1xuICAgIGlmICghZGVzdCkgcmV0dXJuO1xuXG4gICAgY29uc3QgeyBjb21tb2RpdHksIGFtb3VudCB9ID0gdi5jYXJyeWluZztcbiAgICBjb25zdCBjb21tID0gQ09NTU9ESVRJRVNbY29tbW9kaXR5XTtcbiAgICB2LmNhcnJ5aW5nID0gbnVsbDtcblxuICAgIC8vIENyb3NzLXJlZ2lvbiB0cmFkZSBib251cyFcbiAgICBjb25zdCBjcm9zc1JlZ2lvbk11bHQgPSBvcmlnaW4gJiYgb3JpZ2luLmRlZi5yZWdpb24gIT09IGRlc3QuZGVmLnJlZ2lvbiA/IDEuMzUgOiAxLjA7XG4gICAgbGV0IGdyb3NzID0gTWF0aC5yb3VuZChhbW91bnQgKiBjb21tLmJhc2VWYWx1ZSAqIGNyb3NzUmVnaW9uTXVsdCk7XG4gICAgbGV0IHRheE5vdGUgPSAnJztcblxuICAgIC8vIE5hdmlnYXRpb24gQWN0czogRW51bWVyYXRlZCBnb29kcyBsZWdhbGx5IGNsZWFyZWQgcGF5IDE1JSBDcm93biBjdXN0b21zIGR1dHlcbiAgICBpZiAoY29tbS5lbnVtZXJhdGVkICYmIHYubW9kZSA9PT0gJ2xlZ2FsJykge1xuICAgICAgY29uc3QgZHV0eSA9IE1hdGgucm91bmQoZ3Jvc3MgKiAwLjE1KTtcbiAgICAgIGdyb3NzIC09IGR1dHk7XG4gICAgICB0YXhOb3RlID0gYCAoLVx1MDBBMyR7ZHV0eX0gRHV0eSlgO1xuICAgIH0gZWxzZSBpZiAoY29tbS5lbnVtZXJhdGVkICYmIHYubW9kZSA9PT0gJ3NtdWdnbGUnKSB7XG4gICAgICBncm9zcyA9IE1hdGgucm91bmQoZ3Jvc3MgKiAxLjE1KTsgLy8gVGF4LWZyZWUgYmxhY2sgbWFya2V0IHByZW1pdW1cbiAgICAgIHRheE5vdGUgPSAnIChTbXVnZ2xlZCEpJztcbiAgICB9XG5cbiAgICB0aGlzLmdvbGQgKz0gZ3Jvc3M7XG4gICAgdGhpcy5zY29yZSArPSBncm9zcztcblxuICAgIGNvbnN0IHBvcyA9IHRoaXMuZ2V0UG9ydFdvcmxkUG9zKGRlc3QuZGVmLmlkKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgdGhpcy5lbWl0KCdtYXBDYWxsb3V0Jywge1xuICAgICAgeDogcG9zLngsXG4gICAgICB5OiBwb3MueSAtIDI0LFxuICAgICAgdGV4dDogYCtcdTAwQTMke2dyb3NzfSAoJHthbW91bnR9ICR7Y29tbS5uYW1lfSkke3RheE5vdGV9YCxcbiAgICAgIGNvbG9yOiAnIzI1NWMzMScsXG4gICAgfSk7XG5cbiAgICAvLyBDcmVkaXQgYWN0aXZlIENyb3duIENvbnRyYWN0cyB0YXJnZXRpbmcgdGhpcyBwb3J0XG4gICAgZm9yIChjb25zdCBjb250cmFjdCBvZiB0aGlzLmNvbnRyYWN0cykge1xuICAgICAgaWYgKGNvbnRyYWN0LmNvbXBsZXRlZCB8fCBjb250cmFjdC5kZXN0UG9ydElkICE9PSBkZXN0LmRlZi5pZCkgY29udGludWU7XG4gICAgICBmb3IgKGNvbnN0IGl0ZW0gb2YgY29udHJhY3QuaXRlbXMpIHtcbiAgICAgICAgaWYgKGl0ZW0uY29tbW9kaXR5ID09PSBjb21tb2RpdHkgJiYgaXRlbS5kZWxpdmVyZWQgPCBpdGVtLnJlcXVpcmVkKSB7XG4gICAgICAgICAgaXRlbS5kZWxpdmVyZWQgPSBNYXRoLm1pbihpdGVtLnJlcXVpcmVkLCBpdGVtLmRlbGl2ZXJlZCArIGFtb3VudCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChjb250cmFjdC5pdGVtcy5ldmVyeSgoaSkgPT4gaS5kZWxpdmVyZWQgPj0gaS5yZXF1aXJlZCkpIHtcbiAgICAgICAgdGhpcy5jb21wbGV0ZUNvbnRyYWN0KGNvbnRyYWN0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVQYXRyb2xJbnRlcmNlcHRpb24odjogVmVzc2VsU3RhdGUsIHBhdHJvbDogUGF0cm9sU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBsb3N0ID0gdi5jYXJyeWluZztcbiAgICB2LmNhcnJ5aW5nID0gbnVsbDtcbiAgICB2LmludGVyY2VwdENvb2xkb3duID0gOTtcbiAgICBjb25zdCBmaW5lID0gTWF0aC5taW4odGhpcy5nb2xkLCAzNSk7XG4gICAgdGhpcy5nb2xkIC09IGZpbmU7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdob3JuJyk7XG4gICAgdGhpcy5lbWl0KCdwYXRyb2xJbnRlcmNlcHQnLCB7IHZlc3NlbElkOiB2LmlkLCB4OiB2LngsIHk6IHYueSB9KTtcbiAgICB0aGlzLmVtaXQoJ21hcENhbGxvdXQnLCB7XG4gICAgICB4OiB2LngsXG4gICAgICB5OiB2LnkgLSAyNixcbiAgICAgIHRleHQ6IGBTRUlaRUQhIC1cdTAwQTMke2ZpbmV9YCxcbiAgICAgIGNvbG9yOiAnI2I1MjgyMicsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KCdhbGVydCcsIHtcbiAgICAgIHR5cGU6ICdlcnJvcicsXG4gICAgICB0ZXh0OiBgJHtwYXRyb2wubmFtZX0gaW50ZXJjZXB0ZWQgJHt2Lm5hbWV9IHNtdWdnbGluZyAke2xvc3QgPyBDT01NT0RJVElFU1tsb3N0LmNvbW1vZGl0eV0ubmFtZSA6ICdnb29kcyd9ISBDYXJnbyBjb25maXNjYXRlZCAmIFx1MDBBMyR7ZmluZX0gTmF2aWdhdGlvbiBBY3QgZmluZSBsZXZpZWQuYCxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wbGV0ZUNvbnRyYWN0KGNvbnRyYWN0OiBDcm93bkNvbnRyYWN0KTogdm9pZCB7XG4gICAgY29udHJhY3QuY29tcGxldGVkID0gdHJ1ZTtcbiAgICB0aGlzLmNvbnRyYWN0c0NvbXBsZXRlZCArPSAxO1xuICAgIHRoaXMuZ29sZCArPSBjb250cmFjdC5yZXdhcmRHb2xkO1xuICAgIHRoaXMuc2NvcmUgKz0gY29udHJhY3QucmV3YXJkR29sZCAqIDI7XG4gICAgdGhpcy5yZXB1dGF0aW9uID0gTWF0aC5taW4odGhpcy5tYXhSZXB1dGF0aW9uLCB0aGlzLnJlcHV0YXRpb24gKyAxKTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2JlbGwnKTtcbiAgICB0aGlzLmVtaXQoJ2FsZXJ0Jywge1xuICAgICAgdHlwZTogJ3N1Y2Nlc3MnLFxuICAgICAgdGV4dDogYENyb3duIENvbnRyYWN0IEZ1bGZpbGxlZDogXCIke2NvbnRyYWN0LnRpdGxlfVwiISBFYXJuZWQgXHUwMEEzJHtjb250cmFjdC5yZXdhcmRHb2xkfSAmICsxIFJlcHV0YXRpb24uYCxcbiAgICB9KTtcblxuICAgIGlmICh0aGlzLmNvbnRyYWN0c0NvbXBsZXRlZCA+PSB0aGlzLmNvbnRyYWN0c1RhcmdldCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAnZ2FtZU92ZXInLFxuICAgICAgICB0cnVlLFxuICAgICAgICBgWW91IGZ1bGZpbGxlZCBhbGwgJHt0aGlzLmNvbnRyYWN0c1RhcmdldH0gUm95YWwgQ3Jvd24gQ29udHJhY3RzIGFuZCBtYXN0ZXJlZCBjb2xvbmlhbCByZWdpb25hbCBzcGVjaWFsaXphdGlvbiBhY3Jvc3MgdGhlIFRoaXJ0ZWVuIENvbG9uaWVzIWBcbiAgICAgICk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFJlcGxhY2Ugd2l0aCBhIGZyZXNoIGNvbnRyYWN0XG4gICAgdGhpcy5jb250cmFjdHMgPSB0aGlzLmNvbnRyYWN0cy5maWx0ZXIoKGMpID0+ICFjLmNvbXBsZXRlZCk7XG4gICAgd2hpbGUgKHRoaXMuY29udHJhY3RzLmxlbmd0aCA8IDIpIHtcbiAgICAgIHRoaXMuY29udHJhY3RzLnB1c2godGhpcy5nZW5lcmF0ZUR5bmFtaWNDb250cmFjdCgpKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNoZWNrQ29udHJhY3REZWFkbGluZXMoKTogdm9pZCB7XG4gICAgY29uc3QgZXhwaXJlZDogQ3Jvd25Db250cmFjdFtdID0gW107XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY29udHJhY3RzKSB7XG4gICAgICBpZiAoYy5jb21wbGV0ZWQpIGNvbnRpbnVlO1xuICAgICAgaWYgKFxuICAgICAgICB0aGlzLnllYXIgPiBjLmRlYWRsaW5lWWVhciB8fFxuICAgICAgICAodGhpcy55ZWFyID09PSBjLmRlYWRsaW5lWWVhciAmJiB0aGlzLnNlYXNvbkluZGV4ID4gYy5kZWFkbGluZVNlYXNvbkluZGV4KVxuICAgICAgKSB7XG4gICAgICAgIGV4cGlyZWQucHVzaChjKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGMgb2YgZXhwaXJlZCkge1xuICAgICAgdGhpcy5yZXB1dGF0aW9uID0gTWF0aC5tYXgoMCwgdGhpcy5yZXB1dGF0aW9uIC0gMSk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdob3JuJyk7XG4gICAgICB0aGlzLmVtaXQoJ2FsZXJ0Jywge1xuICAgICAgICB0eXBlOiAnZXJyb3InLFxuICAgICAgICB0ZXh0OiBgQ29udHJhY3QgRXhwaXJlZDogXCIke2MudGl0bGV9XCIgbWlzc2VkIGl0cyBDcm93biBkZWFkbGluZSEgLTEgUmVwdXRhdGlvbi5gLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgaWYgKGV4cGlyZWQubGVuZ3RoID4gMCkge1xuICAgICAgdGhpcy5jb250cmFjdHMgPSB0aGlzLmNvbnRyYWN0cy5maWx0ZXIoKGMpID0+ICFleHBpcmVkLmluY2x1ZGVzKGMpKTtcbiAgICAgIGlmICh0aGlzLnJlcHV0YXRpb24gPD0gMCkge1xuICAgICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgICAnZ2FtZU92ZXInLFxuICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICdZb3VyIFJveWFsIEZhY3RvciBDaGFydGVyIHdhcyByZXZva2VkIGFmdGVyIHRvbyBtYW55IG1pc3NlZCBDcm93biBkZWFkbGluZXMuIFJlb3JnYW5pemUgeW91ciByZWdpb25hbCBwb3J0cyBhbmQgdHJ5IGFnYWluISdcbiAgICAgICAgKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgd2hpbGUgKHRoaXMuY29udHJhY3RzLmxlbmd0aCA8IDIpIHtcbiAgICAgICAgdGhpcy5jb250cmFjdHMucHVzaCh0aGlzLmdlbmVyYXRlRHluYW1pY0NvbnRyYWN0KCkpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbENvbnRyYWN0KGlkeDogbnVtYmVyKTogQ3Jvd25Db250cmFjdCB7XG4gICAgY29uc3Qgc2VxID0gdGhpcy5uZXh0Q29udHJhY3RTZXErKztcbiAgICBpZiAoaWR4ID09PSAwKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBpZDogYGNvbnRyYWN0XyR7c2VxfWAsXG4gICAgICAgIHRpdGxlOiAnU291dGhlcm4gU2hpcHlhcmQgVGltYmVyJyxcbiAgICAgICAgZGVzdFBvcnRJZDogJ2NoYXJsZXN0b24nLFxuICAgICAgICBpdGVtczogW3sgY29tbW9kaXR5OiAndGltYmVyJywgcmVxdWlyZWQ6IDEwLCBkZWxpdmVyZWQ6IDAgfV0sXG4gICAgICAgIHJld2FyZEdvbGQ6IDk1LFxuICAgICAgICBkZWFkbGluZVllYXI6IDEsXG4gICAgICAgIGRlYWRsaW5lU2Vhc29uSW5kZXg6IDMsIC8vIEVuZCBvZiBXaW50ZXIgWXIgMVxuICAgICAgICBjb21wbGV0ZWQ6IGZhbHNlLFxuICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgIGlkOiBgY29udHJhY3RfJHtzZXF9YCxcbiAgICAgIHRpdGxlOiAnQm9zdG9uIFdpbnRlciBHcmFpbicsXG4gICAgICBkZXN0UG9ydElkOiAnYm9zdG9uJyxcbiAgICAgIGl0ZW1zOiBbeyBjb21tb2RpdHk6ICd3aGVhdCcsIHJlcXVpcmVkOiAxMCwgZGVsaXZlcmVkOiAwIH1dLFxuICAgICAgcmV3YXJkR29sZDogMTA1LFxuICAgICAgZGVhZGxpbmVZZWFyOiAyLFxuICAgICAgZGVhZGxpbmVTZWFzb25JbmRleDogMCwgLy8gU3ByaW5nIFlyIDJcbiAgICAgIGNvbXBsZXRlZDogZmFsc2UsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZ2VuZXJhdGVEeW5hbWljQ29udHJhY3QoKTogQ3Jvd25Db250cmFjdCB7XG4gICAgY29uc3Qgc2VxID0gdGhpcy5uZXh0Q29udHJhY3RTZXErKztcbiAgICBjb25zdCB0ZW1wbGF0ZXM6IEFycmF5PHtcbiAgICAgIHRpdGxlOiBzdHJpbmc7XG4gICAgICBkZXN0UG9ydElkOiBzdHJpbmc7XG4gICAgICBpdGVtczogQXJyYXk8eyBjb21tb2RpdHk6IENvbW1vZGl0eUlkOyByZXF1aXJlZDogbnVtYmVyIH0+O1xuICAgICAgcmV3YXJkR29sZDogbnVtYmVyO1xuICAgIH0+ID0gW1xuICAgICAge1xuICAgICAgICB0aXRsZTogJ1JveWFsIE5hdnkgVG9iYWNjbyBFeHBvcnQnLFxuICAgICAgICBkZXN0UG9ydElkOiAnYm9zdG9uJyxcbiAgICAgICAgaXRlbXM6IFt7IGNvbW1vZGl0eTogJ3RvYmFjY28nLCByZXF1aXJlZDogMTAsIGRlbGl2ZXJlZDogMCB9IGFzIGFueV0sXG4gICAgICAgIHJld2FyZEdvbGQ6IDEzNSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHRpdGxlOiAnTmV3IFlvcmsgRHllICYgR3JhaW4nLFxuICAgICAgICBkZXN0UG9ydElkOiAnbmV3X3lvcmsnLFxuICAgICAgICBpdGVtczogW1xuICAgICAgICAgIHsgY29tbW9kaXR5OiAnaW5kaWdvJywgcmVxdWlyZWQ6IDggfSxcbiAgICAgICAgICB7IGNvbW1vZGl0eTogJ2Zpc2gnLCByZXF1aXJlZDogOCB9LFxuICAgICAgICBdLFxuICAgICAgICByZXdhcmRHb2xkOiAxNTAsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB0aXRsZTogJ0NoYXJsZXN0b24gSXJvbiAmIFRpbWJlcicsXG4gICAgICAgIGRlc3RQb3J0SWQ6ICdjaGFybGVzdG9uJyxcbiAgICAgICAgaXRlbXM6IFtcbiAgICAgICAgICB7IGNvbW1vZGl0eTogJ2lyb24nLCByZXF1aXJlZDogOCB9LFxuICAgICAgICAgIHsgY29tbW9kaXR5OiAndGltYmVyJywgcmVxdWlyZWQ6IDggfSxcbiAgICAgICAgXSxcbiAgICAgICAgcmV3YXJkR29sZDogMTQ1LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdGl0bGU6ICdQaGlsYWRlbHBoaWEgQ2Fyb2xpbmEgUmljZScsXG4gICAgICAgIGRlc3RQb3J0SWQ6ICdwaGlsYWRlbHBoaWEnLFxuICAgICAgICBpdGVtczogW3sgY29tbW9kaXR5OiAncmljZScsIHJlcXVpcmVkOiAxMiB9XSxcbiAgICAgICAgcmV3YXJkR29sZDogMTMwLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdGl0bGU6ICdXaWxsaWFtc2J1cmcgTm9ydGhlcm4gQ29kJyxcbiAgICAgICAgZGVzdFBvcnRJZDogJ3dpbGxpYW1zYnVyZycsXG4gICAgICAgIGl0ZW1zOiBbXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICdmaXNoJywgcmVxdWlyZWQ6IDEwIH0sXG4gICAgICAgICAgeyBjb21tb2RpdHk6ICd3aGVhdCcsIHJlcXVpcmVkOiA4IH0sXG4gICAgICAgIF0sXG4gICAgICAgIHJld2FyZEdvbGQ6IDE0MCxcbiAgICAgIH0sXG4gICAgXTtcblxuICAgIGNvbnN0IHRwbCA9IHRlbXBsYXRlc1soc2VxIC0gMykgJSB0ZW1wbGF0ZXMubGVuZ3RoXTtcbiAgICAvLyBHaXZlIDMgc2Vhc29ucyBmcm9tIGN1cnJlbnQgdGltZVxuICAgIGxldCB0b3RhbFNlYXNvbnMgPSAodGhpcy55ZWFyIC0gMSkgKiA0ICsgdGhpcy5zZWFzb25JbmRleCArIDM7XG4gICAgY29uc3QgZGVhZGxpbmVZZWFyID0gTWF0aC5mbG9vcih0b3RhbFNlYXNvbnMgLyA0KSArIDE7XG4gICAgY29uc3QgZGVhZGxpbmVTZWFzb25JbmRleCA9IHRvdGFsU2Vhc29ucyAlIDQ7XG5cbiAgICByZXR1cm4ge1xuICAgICAgaWQ6IGBjb250cmFjdF8ke3NlcX1gLFxuICAgICAgdGl0bGU6IHRwbC50aXRsZSxcbiAgICAgIGRlc3RQb3J0SWQ6IHRwbC5kZXN0UG9ydElkLFxuICAgICAgaXRlbXM6IHRwbC5pdGVtcy5tYXAoKGkpID0+ICh7IGNvbW1vZGl0eTogaS5jb21tb2RpdHksIHJlcXVpcmVkOiBpLnJlcXVpcmVkLCBkZWxpdmVyZWQ6IDAgfSkpLFxuICAgICAgcmV3YXJkR29sZDogdHBsLnJld2FyZEdvbGQsXG4gICAgICBkZWFkbGluZVllYXIsXG4gICAgICBkZWFkbGluZVNlYXNvbkluZGV4LFxuICAgICAgY29tcGxldGVkOiBmYWxzZSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEdhbWVTbmFwc2hvdCB7XG4gICAgY29uc3QgY3VyID0gU0VBU09OU1t0aGlzLnNlYXNvbkluZGV4XTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgZ29sZDogdGhpcy5nb2xkLFxuICAgICAgcmVwdXRhdGlvbjogdGhpcy5yZXB1dGF0aW9uLFxuICAgICAgbWF4UmVwdXRhdGlvbjogdGhpcy5tYXhSZXB1dGF0aW9uLFxuICAgICAgY29udHJhY3RzQ29tcGxldGVkOiB0aGlzLmNvbnRyYWN0c0NvbXBsZXRlZCxcbiAgICAgIGNvbnRyYWN0c1RhcmdldDogdGhpcy5jb250cmFjdHNUYXJnZXQsXG4gICAgICB5ZWFyOiB0aGlzLnllYXIsXG4gICAgICBzZWFzb246IGN1ci5pZCxcbiAgICAgIHNlYXNvblByb2dyZXNzOiBNYXRoLm1pbigxLCB0aGlzLnNlYXNvbkVsYXBzZWQgLyBjdXIuZHVyYXRpb25TZWMpLFxuICAgICAgc3BlZWRNdWx0aXBsaWVyOiB0aGlzLnNwZWVkTXVsdGlwbGllcixcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBwb3J0c0NvdW50OiB0aGlzLnBvcnRzLnNpemUsXG4gICAgICB2ZXNzZWxzQ291bnQ6IHRoaXMudmVzc2Vscy5sZW5ndGgsXG4gICAgICBzZWxlY3RlZFBvcnRJZDogdGhpcy5zZWxlY3RlZFBvcnRJZCxcbiAgICAgIHNlbGVjdGVkVmVzc2VsSWQ6IHRoaXMuc2VsZWN0ZWRWZXNzZWxJZCxcbiAgICAgIGxhc3RGYWlsdXJlUmVhc29uOiB0aGlzLmxhc3RGYWlsdXJlUmVhc29uLFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBDT01NT0RJVElFUyxcbiAgQ09NTU9ESVRZX09SREVSLFxuICBQT1JUUyxcbiAgUkVHSU9OX0lORk8sXG4gIFNFQVNPTlMsXG4gIFZFU1NFTF9TUEVDUyxcbiAgV0FSRUhPVVNFX0NBUEFDSVRJRVMsXG4gIFdBUkVIT1VTRV9DT1NUUyxcbn0gZnJvbSAnLi4vZGF0YS93b3JsZERhdGEnO1xuaW1wb3J0IHsgVHJhZGVTaW0gfSBmcm9tICcuLi9zaW0vVHJhZGVTaW0nO1xuaW1wb3J0IHsgQ29tbW9kaXR5SWQsIFNoaXBwaW5nTW9kZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogVHJhZGVTaW07XG4gIHByaXZhdGUgb25Ub2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xuICBwcml2YXRlIGlzTXV0ZWQ6ICgpID0+IGJvb2xlYW47XG4gIHByaXZhdGUgb25TdGFydENsaWNrZWQ6ICgpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBodWRSb290ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1yb290JykhO1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGxlZGdlck1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci1tb2RhbCcpITtcbiAgcHJpdmF0ZSBnYW1lb3Zlck1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLW1vZGFsJykhO1xuXG4gIHByaXZhdGUgc2Vhc29uTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLWxhYmVsJykhO1xuICBwcml2YXRlIHNlYXNvbkZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLWZpbGwnKSE7XG4gIHByaXZhdGUgaHVkR29sZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZ29sZCcpITtcbiAgcHJpdmF0ZSBodWRSZXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJlcCcpITtcbiAgcHJpdmF0ZSBidG5TcGVlZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5MZWRnZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxlZGdlcicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGluc3BlY3RvclBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3BlY3Rvci1wYW5lbCcpITtcbiAgcHJpdmF0ZSBjb250cmFjdHNMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRyYWN0cy1saXN0JykhO1xuICBwcml2YXRlIGNvbnRyYWN0c0RvbmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29udHJhY3RzLWRvbmUnKSE7XG4gIHByaXZhdGUgZmxlZXRCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmxlZXQtYmFyJykhO1xuICBwcml2YXRlIGFsZXJ0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsZXJ0LWJhbm5lcicpITtcblxuICBwcml2YXRlIGFsZXJ0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RJbnNwZWN0b3JLZXkgPSAnJztcblxuICBjb25zdHJ1Y3RvcihcbiAgICBzaW06IFRyYWRlU2ltLFxuICAgIG9wdHM6IHtcbiAgICAgIG9uU3RhcnRDbGlja2VkOiAoKSA9PiB2b2lkO1xuICAgICAgb25Ub2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xuICAgICAgaXNNdXRlZDogKCkgPT4gYm9vbGVhbjtcbiAgICB9XG4gICkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMub25TdGFydENsaWNrZWQgPSBvcHRzLm9uU3RhcnRDbGlja2VkO1xuICAgIHRoaXMub25Ub2dnbGVNdXRlID0gb3B0cy5vblRvZ2dsZU11dGU7XG4gICAgdGhpcy5pc011dGVkID0gb3B0cy5pc011dGVkO1xuXG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0UmVhZHkoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5kaXNhYmxlZCA9IGZhbHNlO1xuICAgIHRoaXMuYnRuU3RhcnQudGV4dENvbnRlbnQgPSAnU3RhcnQgVm95YWdlJztcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCB0cmlnZ2VyU3RhcnQgPSAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5idG5TdGFydC5kaXNhYmxlZCB8fCB0aGlzLnNpbS5zY3JlZW4gIT09ICd0aXRsZScpIHJldHVybjtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2h1ZC1oaWRkZW4nKTtcbiAgICAgIHRoaXMuaHVkUm9vdC5jbGFzc0xpc3QucmVtb3ZlKCdodWQtaGlkZGVuJyk7XG4gICAgICB0aGlzLm9uU3RhcnRDbGlja2VkKCk7XG4gICAgfTtcblxuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgIHRyaWdnZXJTdGFydCgpO1xuICAgIH0pO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdHJpZ2dlclN0YXJ0KCkpO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdHJpZ2dlclN0YXJ0KCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNwZWVkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0udG9nZ2xlU3BlZWQoKSk7XG4gICAgdGhpcy5idG5QYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnNldFBhdXNlZCghdGhpcy5zaW0ucGF1c2VkKSk7XG5cbiAgICBjb25zdCBjbG9zZUxlZGdlciA9ICgpID0+IHRoaXMubGVkZ2VyTW9kYWwuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgIHRoaXMuYnRuTGVkZ2VyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5sZWRnZXJNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdodWQtaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5lbWl0KCdzZngnLCAncGFyY2htZW50Jyk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1sZWRnZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBjbG9zZUxlZGdlcik7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1sZWRnZXItMicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGNsb3NlTGVkZ2VyKTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5vblRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmdhbWVvdmVyTW9kYWwuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgICAgdGhpcy5odWRSb290LmNsYXNzTGlzdC5yZW1vdmUoJ2h1ZC1oaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHRoaXMucmVuZGVyKCkpO1xuICAgIHRoaXMuc2ltLm9uKCdhbGVydCcsICh7IHR5cGUsIHRleHQgfSkgPT4gdGhpcy5zaG93QWxlcnQodHlwZSwgdGV4dCkpO1xuICAgIHRoaXMuc2ltLm9uKCdnYW1lT3ZlcicsICh3b24sIHJlYXNvbikgPT4gdGhpcy5zaG93R2FtZU92ZXIod29uLCByZWFzb24pKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93QWxlcnQodHlwZTogJ2Vycm9yJyB8ICdpbmZvJyB8ICdzdWNjZXNzJywgdGV4dDogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5hbGVydEJhbm5lci5jbGFzc05hbWUgPSBgdmlzaWJsZSAke3R5cGV9YDtcbiAgICB0aGlzLmFsZXJ0QmFubmVyLnRleHRDb250ZW50ID0gdGV4dDtcbiAgICBpZiAodGhpcy5hbGVydFRpbWVyICE9PSBudWxsKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuYWxlcnRUaW1lcik7XG4gICAgdGhpcy5hbGVydFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5hbGVydEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfSwgdHlwZSA9PT0gJ2Vycm9yJyA/IDU2MDAgOiA0MDAwKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd0dhbWVPdmVyKHdvbjogYm9vbGVhbiwgcmVhc29uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItZXllYnJvdycpIS50ZXh0Q29udGVudCA9IHdvblxuICAgICAgPyAnUm95YWwgQ29tbWVuZGF0aW9uJ1xuICAgICAgOiAnQ2hhcnRlciBSZXZva2VkJztcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItdGl0bGUnKSEudGV4dENvbnRlbnQgPSB3b25cbiAgICAgID8gJ0dyYW5kIENvbG9uaWFsIEZhY3RvcidcbiAgICAgIDogJ0NoYXJ0ZXIgTG9zdCc7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLWRlc2MnKSEudGV4dENvbnRlbnQgPSByZWFzb247XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLXN0YXRzJykhLnRleHRDb250ZW50ID1cbiAgICAgIGBUcmVhc3VyeTogXHUwMEEzJHt0aGlzLnNpbS5nb2xkfSBcdTAwQjcgQ29udHJhY3RzOiAke3RoaXMuc2ltLmNvbnRyYWN0c0NvbXBsZXRlZH0vJHt0aGlzLnNpbS5jb250cmFjdHNUYXJnZXR9IFx1MDBCNyBZZWFyICR7dGhpcy5zaW0ueWVhcn1gO1xuICAgIHRoaXMuZ2FtZW92ZXJNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdodWQtaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlUHJvZ3Jlc3NUaWNrKCk6IHZvaWQge1xuICAgIGNvbnN0IGN1ciA9IFNFQVNPTlNbdGhpcy5zaW0uc2Vhc29uSW5kZXhdO1xuICAgIGNvbnN0IHBjdCA9IE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCgodGhpcy5zaW0uc2Vhc29uRWxhcHNlZCAvIGN1ci5kdXJhdGlvblNlYykgKiAxMDApKTtcbiAgICB0aGlzLnNlYXNvbkZpbGwuc3R5bGUud2lkdGggPSBgJHtwY3R9JWA7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgICAgdGhpcy5odWRSb290LmNsYXNzTGlzdC5yZW1vdmUoJ2h1ZC1oaWRkZW4nKTtcbiAgICB9XG5cbiAgICBjb25zdCBjdXIgPSBTRUFTT05TW3RoaXMuc2ltLnNlYXNvbkluZGV4XTtcbiAgICB0aGlzLnNlYXNvbkxhYmVsLnRleHRDb250ZW50ID0gYCR7Y3VyLmxhYmVsfSBcdTAwQjcgWXIgJHt0aGlzLnNpbS55ZWFyfWA7XG4gICAgdGhpcy51cGRhdGVQcm9ncmVzc1RpY2soKTtcbiAgICB0aGlzLmh1ZEdvbGQudGV4dENvbnRlbnQgPSBgXHUwMEEzJHt0aGlzLnNpbS5nb2xkfWA7XG4gICAgdGhpcy5odWRSZXAudGV4dENvbnRlbnQgPSBgJHt0aGlzLnNpbS5yZXB1dGF0aW9ufSAvICR7dGhpcy5zaW0ubWF4UmVwdXRhdGlvbn1gO1xuICAgIHRoaXMuYnRuU3BlZWQudGV4dENvbnRlbnQgPSBgJHt0aGlzLnNpbS5zcGVlZE11bHRpcGxpZXJ9XHUwMEQ3YDtcbiAgICB0aGlzLmJ0blNwZWVkLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRoaXMuc2ltLnNwZWVkTXVsdGlwbGllciA9PT0gMik7XG4gICAgdGhpcy5idG5QYXVzZS50ZXh0Q29udGVudCA9IHRoaXMuc2ltLnBhdXNlZCA/ICdSZXN1bWUnIDogJ1BhdXNlJztcbiAgICB0aGlzLmJ0blBhdXNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHRoaXMuc2ltLnBhdXNlZCk7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5pc011dGVkKCkgPyAnU291bmQ6IE9mZicgOiAnU291bmQ6IE9uJztcblxuICAgIHRoaXMucmVuZGVyQ29udHJhY3RzKCk7XG4gICAgdGhpcy5yZW5kZXJGbGVldEJhcigpO1xuICAgIHRoaXMucmVuZGVySW5zcGVjdG9yKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNvbnRyYWN0cygpOiB2b2lkIHtcbiAgICB0aGlzLmNvbnRyYWN0c0RvbmUudGV4dENvbnRlbnQgPSBgJHt0aGlzLnNpbS5jb250cmFjdHNDb21wbGV0ZWR9IC8gJHt0aGlzLnNpbS5jb250cmFjdHNUYXJnZXR9YDtcbiAgICB0aGlzLmNvbnRyYWN0c0xpc3QuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5zaW0uY29udHJhY3RzKSB7XG4gICAgICBjb25zdCBkZXN0TmFtZSA9IHRoaXMuc2ltLnBvcnRzLmdldChjLmRlc3RQb3J0SWQpPy5kZWYubmFtZSA/PyBjLmRlc3RQb3J0SWQ7XG4gICAgICBjb25zdCBkZWFkbGluZUxhYmVsID0gYCR7U0VBU09OU1tjLmRlYWRsaW5lU2Vhc29uSW5kZXhdLmxhYmVsfSBZciAke2MuZGVhZGxpbmVZZWFyfWA7XG4gICAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjYXJkLmNsYXNzTmFtZSA9ICdjb250cmFjdC1jYXJkJztcblxuICAgICAgbGV0IGl0ZW1zSHRtbCA9ICcnO1xuICAgICAgZm9yIChjb25zdCBpdGVtIG9mIGMuaXRlbXMpIHtcbiAgICAgICAgY29uc3QgY29tbSA9IENPTU1PRElUSUVTW2l0ZW0uY29tbW9kaXR5XTtcbiAgICAgICAgY29uc3QgcGN0ID0gTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKChpdGVtLmRlbGl2ZXJlZCAvIGl0ZW0ucmVxdWlyZWQpICogMTAwKSk7XG4gICAgICAgIGl0ZW1zSHRtbCArPSBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyYWN0LWl0ZW1cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb250cmFjdC1pdGVtLWxlZnRcIj5cbiAgICAgICAgICAgICAgPGltZyBzcmM9XCIke2NvbW0uaW1nUGF0aH1cIiBhbHQ9XCIke2NvbW0ubmFtZX1cIj5cbiAgICAgICAgICAgICAgPHNwYW4+JHtjb21tLm5hbWV9IFx1MjE5MiA8c3Ryb25nPiR7ZGVzdE5hbWV9PC9zdHJvbmc+PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8c3Ryb25nPiR7aXRlbS5kZWxpdmVyZWR9LyR7aXRlbS5yZXF1aXJlZH08L3N0cm9uZz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJhY3QtcHJvZy10cmFja1wiPjxkaXYgY2xhc3M9XCJjb250cmFjdC1wcm9nLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7cGN0fSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH1cblxuICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cmFjdC10b3BcIj5cbiAgICAgICAgICA8c3Bhbj4ke2MudGl0bGV9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIHN0eWxlPVwiY29sb3I6I2E2NzQxNztcIj4rXHUwMEEzJHtjLnJld2FyZEdvbGR9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyYWN0LWRlYWRsaW5lXCI+RHVlOiBFbmQgb2YgJHtkZWFkbGluZUxhYmVsfTwvZGl2PlxuICAgICAgICAke2l0ZW1zSHRtbH1cbiAgICAgIGA7XG4gICAgICB0aGlzLmNvbnRyYWN0c0xpc3QuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJGbGVldEJhcigpOiB2b2lkIHtcbiAgICB0aGlzLmZsZWV0QmFyLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgdiBvZiB0aGlzLnNpbS52ZXNzZWxzKSB7XG4gICAgICBjb25zdCBzcGVjID0gVkVTU0VMX1NQRUNTW3YudmVzc2VsQ2xhc3NdO1xuICAgICAgY29uc3Qgb05hbWUgPSB0aGlzLnNpbS5wb3J0cy5nZXQodi5vcmlnaW5Qb3J0SWQpPy5kZWYubmFtZSA/PyAnJztcbiAgICAgIGNvbnN0IGROYW1lID0gdGhpcy5zaW0ucG9ydHMuZ2V0KHYuZGVzdFBvcnRJZCk/LmRlZi5uYW1lID8/ICcnO1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gYHNoaXAtcGlsbCR7dGhpcy5zaW0uc2VsZWN0ZWRWZXNzZWxJZCA9PT0gdi5pZCA/ICcgc2VsZWN0ZWQnIDogJyd9JHt2Lm1vZGUgPT09ICdzbXVnZ2xlJyA/ICcgc211Z2dsaW5nJyA6ICcnfWA7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8aW1nIHNyYz1cIiR7c3BlYy5pbWdQYXRofVwiIGFsdD1cIiR7di5uYW1lfVwiPlxuICAgICAgICA8c3Bhbj48c3Ryb25nPiR7di5uYW1lfTwvc3Ryb25nPiBcdTAwQjcgJHtvTmFtZX0gXHUyMTkyICR7ZE5hbWV9JHt2Lm1vZGUgPT09ICdzbXVnZ2xlJyA/ICcgKFNtdWdnbGUpJyA6ICcnfTwvc3Bhbj5cbiAgICAgIGA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS5zZWxlY3RWZXNzZWwodi5pZCkpO1xuICAgICAgdGhpcy5mbGVldEJhci5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNpbS52ZXNzZWxzLmxlbmd0aCA8IDUpIHtcbiAgICAgIGNvbnN0IGJ1eUJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnV5QnRuLmNsYXNzTmFtZSA9ICdpbmstYnRuIGNyaW1zb24nO1xuICAgICAgYnV5QnRuLnRleHRDb250ZW50ID0gYCsgQnV5IFNsb29wIChcdTAwQTMke1ZFU1NFTF9TUEVDUy5zbG9vcC5idXlDb3N0fSlgO1xuICAgICAgYnV5QnRuLmRpc2FibGVkID0gdGhpcy5zaW0uZ29sZCA8IFZFU1NFTF9TUEVDUy5zbG9vcC5idXlDb3N0O1xuICAgICAgYnV5QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uYnV5U2xvb3AoKSk7XG4gICAgICB0aGlzLmZsZWV0QmFyLmFwcGVuZENoaWxkKGJ1eUJ0bik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJJbnNwZWN0b3IoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2ltLnNlbGVjdGVkUG9ydElkKSB7XG4gICAgICBjb25zdCBwb3J0ID0gdGhpcy5zaW0ucG9ydHMuZ2V0KHRoaXMuc2ltLnNlbGVjdGVkUG9ydElkKTtcbiAgICAgIGlmICghcG9ydCkge1xuICAgICAgICB0aGlzLmluc3BlY3RvclBhbmVsLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5pbnNwZWN0b3JQYW5lbC5jbGFzc0xpc3QuYWRkKCdvcGVuJyk7XG4gICAgICBjb25zdCByZWcgPSBSRUdJT05fSU5GT1twb3J0LmRlZi5yZWdpb25dO1xuICAgICAgY29uc3QgY2FwID0gV0FSRUhPVVNFX0NBUEFDSVRJRVNbcG9ydC53YXJlaG91c2VMZXZlbF07XG4gICAgICBjb25zdCB0b3RhbFN0b3JlZCA9IENPTU1PRElUWV9PUkRFUi5yZWR1Y2UoKGEsIGMpID0+IGEgKyBwb3J0LnN0b2NrcGlsZVtjXSwgMCk7XG4gICAgICBjb25zdCBtYXhTbG90cyA9IHBvcnQud2FyZWhvdXNlTGV2ZWwgPj0gMiA/IDMgOiAyO1xuXG4gICAgICBjb25zdCBzdG9ja0NoaXBzID0gQ09NTU9ESVRZX09SREVSLmZpbHRlcigoYykgPT4gcG9ydC5zdG9ja3BpbGVbY10gPiAwKVxuICAgICAgICAubWFwKChjKSA9PiB7XG4gICAgICAgICAgY29uc3QgY29tbSA9IENPTU1PRElUSUVTW2NdO1xuICAgICAgICAgIHJldHVybiBgPHNwYW4gY2xhc3M9XCJzdG9jay1jaGlwXCI+PGltZyBzcmM9XCIke2NvbW0uaW1nUGF0aH1cIiBhbHQ9XCIke2NvbW0ubmFtZX1cIj4ke2NvbW0ubmFtZX06ICR7cG9ydC5zdG9ja3BpbGVbY119PC9zcGFuPmA7XG4gICAgICAgIH0pXG4gICAgICAgIC5qb2luKCcnKSB8fCAnPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTJweDtjb2xvcjojNWE0YTNhO1wiPldhcmVob3VzZSBlbXB0eSBcdTIwMTQgcHJvZHVjaW5nXHUyMDI2PC9zcGFuPic7XG5cbiAgICAgIGNvbnN0IG5leHRDb3N0ID0gcG9ydC53YXJlaG91c2VMZXZlbCA8IDMgPyBXQVJFSE9VU0VfQ09TVFNbcG9ydC53YXJlaG91c2VMZXZlbCArIDFdIDogMDtcbiAgICAgIGNvbnN0IHVwZ3JhZGVIdG1sID1cbiAgICAgICAgcG9ydC53YXJlaG91c2VMZXZlbCA8IDNcbiAgICAgICAgICA/IGA8YnV0dG9uIGNsYXNzPVwiaW5rLWJ0blwiIGlkPVwiYnRuLXVwZy13aFwiICR7dGhpcy5zaW0uZ29sZCA8IG5leHRDb3N0ID8gJ2Rpc2FibGVkJyA6ICcnfT5FeHBhbmQgV2FyZWhvdXNlIEx2bCAke3BvcnQud2FyZWhvdXNlTGV2ZWwgKyAxfSAoXHUwMEEzJHtuZXh0Q29zdH0pPC9idXR0b24+YFxuICAgICAgICAgIDogYDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEycHg7Zm9udC13ZWlnaHQ6NzAwO2NvbG9yOiMyZjU3Mzc7XCI+V2FyZWhvdXNlIE1heGVkIChDYXAgJHtjYXB9KTwvc3Bhbj5gO1xuXG4gICAgICB0aGlzLmluc3BlY3RvclBhbmVsLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLWhlYWRlclwiPlxuICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8aDMgY2xhc3M9XCJwYW5lbC10aXRsZVwiPiR7cG9ydC5kZWYubmFtZX08L2gzPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJyZWdpb24tYmFkZ2UgJHtyZWcuYmFkZ2VDbGFzc31cIj4ke3JlZy5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICAgICR7cG9ydC5kZWYuaXNDdXN0b21zSHViID8gJzxzcGFuIGNsYXNzPVwiY3VzdG9tcy1iYWRnZVwiPkNyb3duIEN1c3RvbXM8L3NwYW4+JyA6ICcnfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJjbG9zZS1idG5cIiBpZD1cImJ0bi1jbG9zZS1pbnNwXCI+XHUwMEQ3PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2VvLWJveFwiPjxzdHJvbmc+R2VvZ3JhcGh5Ojwvc3Ryb25nPiAke3BvcnQuZGVmLmdlb2dyYXBoeX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tbGFiZWxcIj5XYXJlaG91c2UgKCR7dG90YWxTdG9yZWR9IC8gJHtjYXB9KTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RvY2twaWxlLWdyaWRcIj4ke3N0b2NrQ2hpcHN9PC9kaXY+XG4gICAgICAgICR7dXBncmFkZUh0bWx9XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+QXNzaWduIEluZHVzdHJpZXMgKCR7cG9ydC5pbmR1c3RyaWVzLmxlbmd0aH0vJHttYXhTbG90c30gXHUwMEI3IFx1MDBBMzI1IGVhY2gpPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJpbmR1c3RyeS1ncmlkXCIgaWQ9XCJpbmQtZ3JpZFwiPjwvZGl2PlxuICAgICAgYDtcblxuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1pbnNwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2VsZWN0UG9ydChudWxsKSk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXVwZy13aCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnVwZ3JhZGVXYXJlaG91c2UocG9ydC5kZWYuaWQpKTtcblxuICAgICAgY29uc3QgZ3JpZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbmQtZ3JpZCcpITtcbiAgICAgIGZvciAoY29uc3QgY2lkIG9mIENPTU1PRElUWV9PUkRFUikge1xuICAgICAgICBjb25zdCBjb21tID0gQ09NTU9ESVRJRVNbY2lkXTtcbiAgICAgICAgY29uc3QgYWN0aXZlID0gcG9ydC5pbmR1c3RyaWVzLmluY2x1ZGVzKGNpZCk7XG4gICAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBidG4uY2xhc3NOYW1lID0gYGNvbW0tYnRuJHthY3RpdmUgPyAnIGFzc2lnbmVkJyA6ICcnfWA7XG4gICAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgICAgPGltZyBzcmM9XCIke2NvbW0uaW1nUGF0aH1cIiBhbHQ9XCIke2NvbW0ubmFtZX1cIj5cbiAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgJHtjb21tLm5hbWV9XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNvbW0tc3ViXCI+JHthY3RpdmUgPyAnQWN0aXZlIChDbGljayB0byByZW1vdmUpJyA6IGNvbW0uZW51bWVyYXRlZCA/ICdFbnVtZXJhdGVkJyA6ICdDb2xvbmlhbCBHb29kJ308L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLmFzc2lnbkluZHVzdHJ5KHBvcnQuZGVmLmlkLCBjaWQpKTtcbiAgICAgICAgZ3JpZC5hcHBlbmRDaGlsZChidG4pO1xuICAgICAgfVxuICAgICAgdGhpcy5sYXN0SW5zcGVjdG9yS2V5ID0gYHBvcnRfJHtwb3J0LmRlZi5pZH1gO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNpbS5zZWxlY3RlZFZlc3NlbElkKSB7XG4gICAgICBjb25zdCB2ID0gdGhpcy5zaW0udmVzc2Vscy5maW5kKChzKSA9PiBzLmlkID09PSB0aGlzLnNpbS5zZWxlY3RlZFZlc3NlbElkKTtcbiAgICAgIGlmICghdikge1xuICAgICAgICB0aGlzLmluc3BlY3RvclBhbmVsLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5pbnNwZWN0b3JQYW5lbC5jbGFzc0xpc3QuYWRkKCdvcGVuJyk7XG4gICAgICBjb25zdCBzcGVjID0gVkVTU0VMX1NQRUNTW3YudmVzc2VsQ2xhc3NdO1xuICAgICAgY29uc3Qga2V5ID0gYHNoaXBfJHt2LmlkfV8ke3Yub3JpZ2luUG9ydElkfV8ke3YuZGVzdFBvcnRJZH1fJHt2LmNvbW1vZGl0eX1fJHt2Lm1vZGV9XyR7di52ZXNzZWxDbGFzc31fJHt0aGlzLnNpbS5nb2xkID49IFZFU1NFTF9TUEVDUy5icmlnYW50aW5lLnVwZ3JhZGVDb3N0fWA7XG4gICAgICAvLyBBdm9pZCB0ZWFyaW5nIGRvd24gPHNlbGVjdD4gd2hpbGUgdXNlciBpbnRlcmFjdHMgaWYgbm90aGluZyBzdHJ1Y3R1cmFsIGNoYW5nZWRcbiAgICAgIGlmICh0aGlzLmxhc3RJbnNwZWN0b3JLZXkgPT09IGtleSkge1xuICAgICAgICBjb25zdCBzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaGlwLXN0YXR1cy1saXZlJyk7XG4gICAgICAgIGlmIChzdCkgc3QudGV4dENvbnRlbnQgPSB2LnN0YXR1c1RleHQ7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHRoaXMubGFzdEluc3BlY3RvcktleSA9IGtleTtcblxuICAgICAgY29uc3QgcG9ydE9wdGlvbnMgPSAoc2VsZWN0ZWRJZDogc3RyaW5nKSA9PlxuICAgICAgICBQT1JUUy5tYXAoXG4gICAgICAgICAgKHApID0+IGA8b3B0aW9uIHZhbHVlPVwiJHtwLmlkfVwiJHtwLmlkID09PSBzZWxlY3RlZElkID8gJyBzZWxlY3RlZCcgOiAnJ30+JHtwLm5hbWV9ICgke1JFR0lPTl9JTkZPW3AucmVnaW9uXS5uYW1lfSk8L29wdGlvbj5gXG4gICAgICAgICkuam9pbignJyk7XG5cbiAgICAgIGNvbnN0IGNvbW1PcHRpb25zID1cbiAgICAgICAgYDxvcHRpb24gdmFsdWU9XCJhdXRvXCIke3YuY29tbW9kaXR5ID09PSAnYXV0bycgPyAnIHNlbGVjdGVkJyA6ICcnfT5BdXRvLVNlbGVjdCBOZWVkZWQgQ2FyZ288L29wdGlvbj5gICtcbiAgICAgICAgQ09NTU9ESVRZX09SREVSLm1hcChcbiAgICAgICAgICAoYykgPT5cbiAgICAgICAgICAgIGA8b3B0aW9uIHZhbHVlPVwiJHtjfVwiJHt2LmNvbW1vZGl0eSA9PT0gYyA/ICcgc2VsZWN0ZWQnIDogJyd9PiR7Q09NTU9ESVRJRVNbY10ubmFtZX0ke0NPTU1PRElUSUVTW2NdLmVudW1lcmF0ZWQgPyAnIChFbnVtZXJhdGVkKScgOiAnJ308L29wdGlvbj5gXG4gICAgICAgICkuam9pbignJyk7XG5cbiAgICAgIGNvbnN0IHVwZ0h0bWwgPVxuICAgICAgICB2LnZlc3NlbENsYXNzID09PSAnc2xvb3AnXG4gICAgICAgICAgPyBgPGJ1dHRvbiBjbGFzcz1cImluay1idG4gY3JpbXNvblwiIGlkPVwiYnRuLXVwZy1zaGlwXCIgJHt0aGlzLnNpbS5nb2xkIDwgVkVTU0VMX1NQRUNTLmJyaWdhbnRpbmUudXBncmFkZUNvc3QgPyAnZGlzYWJsZWQnIDogJyd9PlJlZml0IHRvIEJyaWdhbnRpbmUgKFx1MDBBMyR7VkVTU0VMX1NQRUNTLmJyaWdhbnRpbmUudXBncmFkZUNvc3R9IFx1MDBCNyAxMiBDYXJnbyk8L2J1dHRvbj5gXG4gICAgICAgICAgOiBgPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTJweDtmb250LXdlaWdodDo3MDA7Y29sb3I6IzhmNmIyNDtcIj5CcmlnYW50aW5lIENsYXNzIChNYXggQ2FwYWNpdHk6IDEyKTwvc3Bhbj5gO1xuXG4gICAgICB0aGlzLmluc3BlY3RvclBhbmVsLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInBhbmVsLWhlYWRlclwiPlxuICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8aDMgY2xhc3M9XCJwYW5lbC10aXRsZVwiPiR7di5uYW1lfTwvaDM+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInJlZ2lvbi1iYWRnZSByZWdpb24tbmVcIj4ke3NwZWMubGFiZWx9IFx1MDBCNyBDYXAgJHtzcGVjLmNhcGFjaXR5fTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiY2xvc2UtYnRuXCIgaWQ9XCJidG4tY2xvc2UtaW5zcFwiPlx1MDBENzwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdlby1ib3hcIiBpZD1cInNoaXAtc3RhdHVzLWxpdmVcIj4ke3Yuc3RhdHVzVGV4dH08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJvdXRlLXJvd1wiPlxuICAgICAgICAgIDxsYWJlbCBjbGFzcz1cInNlY3Rpb24tbGFiZWxcIiBmb3I9XCJzZWwtb3JpZ2luXCI+T3JpZ2luIFBvcnQgKExvYWQpPC9sYWJlbD5cbiAgICAgICAgICA8c2VsZWN0IGNsYXNzPVwicm91dGUtc2VsZWN0XCIgaWQ9XCJzZWwtb3JpZ2luXCI+JHtwb3J0T3B0aW9ucyh2Lm9yaWdpblBvcnRJZCl9PC9zZWxlY3Q+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicm91dGUtcm93XCI+XG4gICAgICAgICAgPGxhYmVsIGNsYXNzPVwic2VjdGlvbi1sYWJlbFwiIGZvcj1cInNlbC1kZXN0XCI+RGVzdGluYXRpb24gUG9ydCAoRGVsaXZlcik8L2xhYmVsPlxuICAgICAgICAgIDxzZWxlY3QgY2xhc3M9XCJyb3V0ZS1zZWxlY3RcIiBpZD1cInNlbC1kZXN0XCI+JHtwb3J0T3B0aW9ucyh2LmRlc3RQb3J0SWQpfTwvc2VsZWN0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJvdXRlLXJvd1wiPlxuICAgICAgICAgIDxsYWJlbCBjbGFzcz1cInNlY3Rpb24tbGFiZWxcIiBmb3I9XCJzZWwtY29tbVwiPkNhcmdvIE1hbmlmZXN0PC9sYWJlbD5cbiAgICAgICAgICA8c2VsZWN0IGNsYXNzPVwicm91dGUtc2VsZWN0XCIgaWQ9XCJzZWwtY29tbVwiPiR7Y29tbU9wdGlvbnN9PC9zZWxlY3Q+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1sYWJlbFwiPk5hdmlnYXRpb24gQWN0IENsZWFyYW5jZTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kZS10b2dnbGVcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaW5rLWJ0biR7di5tb2RlID09PSAnbGVnYWwnID8gJyBhY3RpdmUnIDogJyd9XCIgaWQ9XCJidG4tbW9kZS1sZWdhbFwiPkxlZ2FsIEN1c3RvbXM8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaW5rLWJ0biR7di5tb2RlID09PSAnc211Z2dsZScgPyAnIGNyaW1zb24nIDogJyd9XCIgaWQ9XCJidG4tbW9kZS1zbXVnZ2xlXCI+U211Z2dsZTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMS41cHg7Y29sb3I6IzVhNGEzYTtsaW5lLWhlaWdodDoxLjM7XCI+XG4gICAgICAgICAgJHtcbiAgICAgICAgICAgIHYubW9kZSA9PT0gJ2xlZ2FsJ1xuICAgICAgICAgICAgICA/ICdDbGVhcnMgQ3Jvd24gQ3VzdG9tcyBzYWZlbHkuIEVudW1lcmF0ZWQgY3JvcHMgcGF5IDE1JSBkdXR5LidcbiAgICAgICAgICAgICAgOiAnRmFzdGVyICYgdGF4LWZyZWUgKCsxNSUgYmxhY2sgbWFya2V0KSwgYnV0IFJveWFsIFBhdHJvbHMgc2VpemUgRW51bWVyYXRlZCBjcm9wcyEnXG4gICAgICAgICAgfVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgJHt1cGdIdG1sfVxuICAgICAgYDtcblxuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1pbnNwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2VsZWN0VmVzc2VsKG51bGwpKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdXBnLXNoaXAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNpbS51cGdyYWRlVmVzc2VsVG9CcmlnYW50aW5lKHYuaWQpKTtcblxuICAgICAgY29uc3QgYXBwbHlSb3V0ZSA9IChtb2RlT3ZlcnJpZGU/OiBTaGlwcGluZ01vZGUpID0+IHtcbiAgICAgICAgY29uc3QgbyA9IChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLW9yaWdpbicpIGFzIEhUTUxTZWxlY3RFbGVtZW50KS52YWx1ZTtcbiAgICAgICAgY29uc3QgZCA9IChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLWRlc3QnKSBhcyBIVE1MU2VsZWN0RWxlbWVudCkudmFsdWU7XG4gICAgICAgIGNvbnN0IGMgPSAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlbC1jb21tJykgYXMgSFRNTFNlbGVjdEVsZW1lbnQpLnZhbHVlIGFzIENvbW1vZGl0eUlkIHwgJ2F1dG8nO1xuICAgICAgICBjb25zdCBtID0gbW9kZU92ZXJyaWRlID8/IHYubW9kZTtcbiAgICAgICAgaWYgKG8gPT09IGQpIHtcbiAgICAgICAgICB0aGlzLnNob3dBbGVydCgnZXJyb3InLCAnT3JpZ2luIGFuZCBEZXN0aW5hdGlvbiBtdXN0IGJlIGRpZmZlcmVudCBwb3J0cy4nKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zaW0udXBkYXRlVmVzc2VsUm91dGUodi5pZCwgbywgZCwgYywgbSk7XG4gICAgICB9O1xuXG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLW9yaWdpbicpPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoKSA9PiBhcHBseVJvdXRlKCkpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlbC1kZXN0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IGFwcGx5Um91dGUoKSk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLWNvbW0nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKCkgPT4gYXBwbHlSb3V0ZSgpKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbW9kZS1sZWdhbCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IGFwcGx5Um91dGUoJ2xlZ2FsJykpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tb2RlLXNtdWdnbGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiBhcHBseVJvdXRlKCdzbXVnZ2xlJykpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuaW5zcGVjdG9yUGFuZWwuY2xhc3NMaXN0LnJlbW92ZSgnb3BlbicpO1xuICAgIHRoaXMubGFzdEluc3BlY3RvcktleSA9ICcnO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFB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O0FBQUEsUUFDekI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLFVBQU0sU0FBdUM7QUFBQSxNQUMzQyxNQUFNLGVBQUFDLFFBQU87QUFBQSxNQUNiLFFBQVE7QUFBQSxNQUNSLE9BQU8sT0FBTztBQUFBLE1BQ2QsUUFBUSxPQUFPO0FBQUEsTUFDZixpQkFBaUI7QUFBQSxNQUNqQixRQUFRO0FBQUEsUUFDTixjQUFjO0FBQUEsUUFDZCxXQUFXO0FBQUEsTUFDYjtBQUFBLE1BQ0EsT0FBTztBQUFBLFFBQ0wsTUFBTSxlQUFBQSxRQUFPLE1BQU07QUFBQSxRQUNuQixZQUFZLGVBQUFBLFFBQU8sTUFBTTtBQUFBLE1BQzNCO0FBQUEsTUFDQSxPQUFPLENBQUMsVUFBVTtBQUFBLElBQ3BCO0FBRUEsVUFBTSxPQUFPLElBQUksZUFBQUEsUUFBTyxLQUFLLE1BQU07QUFHbkMsU0FBSyxRQUFRLGlCQUFpQixvQkFBb0IsQ0FBQyxNQUFNO0FBQ3ZELFFBQUUsZUFBZTtBQUFBLElBQ25CLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sSUFBSSxZQUFZO0FBQUEsTUFDekI7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLElBQUksQ0FBQztBQUNuRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFBQSxRQUNiO0FBQ0EsWUFBSSxPQUFPO0FBQUEsTUFDYjtBQUFBLE1BQ0EsUUFBUTtBQUNOLFlBQUksVUFBVSxJQUFJO0FBQUEsTUFDcEI7QUFBQSxNQUNBLFNBQVM7QUFDUCxZQUFJLFVBQVUsS0FBSztBQUFBLE1BQ3JCO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxVQUFVO0FBQUEsTUFDaEI7QUFBQSxNQUNBLFdBQVcsUUFBUTtBQUNqQixZQUFJLFdBQVcsTUFBTTtBQUFBLE1BQ3ZCO0FBQUEsTUFDQSxlQUFlLFFBQVEsV0FBVztBQUNoQyxlQUFPLElBQUksZUFBZSxRQUFRLFNBQVM7QUFBQSxNQUM3QztBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgInBvcyIsICJQaGFzZXIiXQp9Cg==
