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

  // ../tmp/pf-build-phaser-shim-xqAky0/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-xqAky0/phaser-global-shim.cjs"(exports, module) {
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
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "black_star_blueprint_muted",
        defaultSfxMinGapMs: 40
      });
    }
    async initOnGesture() {
      this.mgr.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.mgr.load({
          bgm: "assets/audio/highlife_theme.mp3",
          click: "assets/audio/sfx_click.wav",
          build: "assets/audio/sfx_build.wav",
          turn: "assets/audio/sfx_turn.wav",
          alert: "assets/audio/sfx_alert.wav",
          fanfare: "assets/audio/sfx_fanfare.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    play(key) {
      if (!this.loaded) return;
      this.mgr.playSfx(key, { jitter: 0.04 });
    }
    toggleMute() {
      return this.mgr.toggleMute();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };
  var gameAudio = new GameAudio();

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/gameData.ts
  var TERM_DATES = [
    "Mar 1957",
    "Sep 1957",
    "Mar 1958",
    "Sep 1958",
    "Mar 1959",
    "Sep 1959",
    "Mar 1960",
    "Sep 1960",
    "Mar 1961",
    "Sep 1961",
    "Mar 1962",
    "Sep 1962",
    "Mar 1963",
    "Sep 1963",
    "Mar 1964",
    "Sep 1964"
  ];
  function computeElectricity(s) {
    const baseByStage = [12, 42, 88];
    const base = baseByStage[s.stages.dam];
    const waterFactor = Math.max(0.35, s.voltaWater / 100);
    return Math.round(base * waterFactor * (1 + s.energyEfficiencyBonus));
  }
  function isNonAlignedBalanced(alignment) {
    return Math.abs(alignment) <= 15;
  }
  var REGIONS = {
    dam: {
      id: "dam",
      name: "Akosombo Hydroelectric Dam",
      shortName: "Akosombo Dam",
      textureKey: "node_dam",
      frameSize: 256,
      mapX: 0.8,
      mapY: 0.55,
      stageNames: ["Volta Survey Cofferdam", "Concrete Spillway Works", "Akosombo Hydro Powerhouse"],
      description: "Harness the Volta River to generate clean sovereign power (MW) for Ghanaian industry. Watch Volta Water levels during Harmattan droughts.",
      actions: [
        {
          id: "dam_upgrade",
          label: "Construct Next Dam Stage",
          cost: 22,
          effectSummary: "+30\u201346 MW capacity \u2022 +14 Sovereign Growth",
          canRun: (s) => {
            if (s.stages.dam >= 2) return { ok: false, reason: "Akosombo Dam completed" };
            if (s.usedActionsThisTerm.includes("dam_upgrade")) return { ok: false, reason: "Done this term" };
            if (s.treasury < 22) return { ok: false, reason: "Need \xA322M" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury -= 22;
            s.stages.dam = Math.min(2, s.stages.dam + 1);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 14);
            s.electricity = computeElectricity(s);
            return `Akosombo upgraded to Stage ${s.stages.dam + 1}! +14 Growth`;
          }
        },
        {
          id: "dam_sluice",
          label: "Volta Watershed & Sluice Management",
          cost: 8,
          effectSummary: "+18% Volta Water Level \u2022 Drought resilience",
          canRun: (s) => {
            if (s.voltaWater >= 98) return { ok: false, reason: "Reservoir full" };
            if (s.usedActionsThisTerm.includes("dam_sluice")) return { ok: false, reason: "Done this term" };
            if (s.treasury < 8) return { ok: false, reason: "Need \xA38M" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury -= 8;
            s.voltaWater = Math.min(100, s.voltaWater + 18);
            s.electricity = computeElectricity(s);
            return "Volta water reserves restored (+18%)!";
          }
        },
        {
          id: "dam_loan_build",
          label: "International Hydro Syndicate Loan",
          cost: 0,
          effectSummary: "+\xA320M Treasury \u2022 +16 Foreign Debt",
          canRun: (s) => {
            if (s.usedActionsThisTerm.includes("dam_loan_build")) return { ok: false, reason: "Done this term" };
            if (s.foreignDebt >= 88) return { ok: false, reason: "Debt ceiling near!" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury += 20;
            s.foreignDebt = Math.min(100, s.foreignDebt + 16);
            return "Secured \xA320M hydro syndicate loan (+16 Debt).";
          }
        }
      ]
    },
    cocoa: {
      id: "cocoa",
      name: "Cocoa & Value-Added Belt",
      shortName: "Cocoa Belt",
      textureKey: "node_cocoa",
      frameSize: 256,
      mapX: 0.42,
      mapY: 0.54,
      stageNames: ["Raw Cocoa Plantations", "Cooperative Marketing Board", "Domestic Chocolate & Processing Plant"],
      description: "Raw cocoa exports swing wildly with global prices. Pair Akosombo Electricity with local processing plants to stabilize sovereign income.",
      actions: [
        {
          id: "cocoa_upgrade",
          label: "Build Value-Added Processing",
          cost: 18,
          effectSummary: "Requires 25+ MW for Stage 3 \u2022 Stabilizes income \u2022 +12 Growth",
          canRun: (s) => {
            if (s.stages.cocoa >= 2) return { ok: false, reason: "Full processing built" };
            if (s.usedActionsThisTerm.includes("cocoa_upgrade")) return { ok: false, reason: "Done this term" };
            if (s.stages.cocoa === 1 && s.electricity < 25) return { ok: false, reason: "Needs 25+ MW Power" };
            if (s.treasury < 18) return { ok: false, reason: "Need \xA318M" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury -= 18;
            s.stages.cocoa = Math.min(2, s.stages.cocoa + 1);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 12);
            return `Cocoa Belt upgraded to Stage ${s.stages.cocoa + 1}! +12 Growth`;
          }
        },
        {
          id: "cocoa_coop",
          label: "Farmer Cooperative Support",
          cost: 9,
          effectSummary: "+\xA34M next export yield \u2022 +4 Sovereign Growth",
          canRun: (s) => {
            if (s.usedActionsThisTerm.includes("cocoa_coop")) return { ok: false, reason: "Done this term" };
            if (s.treasury < 9) return { ok: false, reason: "Need \xA39M" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury -= 9;
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 4);
            s.cocoaPrice = Math.min(145, s.cocoaPrice + 8);
            return "Cooperative harvest graded premium (+4 Growth)!";
          }
        }
      ]
    },
    port: {
      id: "port",
      name: "Tema & Takoradi Ports",
      shortName: "Coastal Ports",
      textureKey: "node_port",
      frameSize: 512,
      mapX: 0.38,
      mapY: 0.83,
      stageNames: ["Surfboat & Timber Jetty", "Deep-Water Cargo Quay", "Modern Tema\u2013Takoradi Hub"],
      description: "Ghana\u2019s Atlantic gateway. Expanding deep-water berths relieves Port Bottlenecks and multiplies export & trade revenues.",
      actions: [
        {
          id: "port_upgrade",
          label: "Expand Deep-Water Berths",
          cost: 16,
          effectSummary: "+20% Trade Revenue \u2022 Clears Bottleneck \u2022 +10 Growth",
          canRun: (s) => {
            if (s.stages.port >= 2) return { ok: false, reason: "Max port capacity" };
            if (s.usedActionsThisTerm.includes("port_upgrade")) return { ok: false, reason: "Done this term" };
            if (s.treasury < 16) return { ok: false, reason: "Need \xA316M" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury -= 16;
            s.stages.port = Math.min(2, s.stages.port + 1);
            s.portBottleneck = false;
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 10);
            return `Tema\u2013Takoradi Ports expanded to Stage ${s.stages.port + 1}! +10 Growth`;
          }
        },
        {
          id: "port_clear",
          label: "Emergency Harbor Shift & Cranes",
          cost: 7,
          effectSummary: "Clears Port Bottleneck \u2022 +\xA35M immediate customs",
          canRun: (s) => {
            if (!s.portBottleneck) return { ok: false, reason: "No bottleneck active" };
            if (s.usedActionsThisTerm.includes("port_clear")) return { ok: false, reason: "Done this term" };
            if (s.treasury < 7) return { ok: false, reason: "Need \xA37M" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury -= 7;
            s.treasury += 5;
            s.portBottleneck = false;
            return "Port bottleneck cleared! Cargo moving smoothly.";
          }
        }
      ]
    },
    school: {
      id: "school",
      name: "Universal Primary Schools",
      shortName: "Schools",
      textureKey: "node_school",
      frameSize: 512,
      mapX: 0.57,
      mapY: 0.34,
      stageNames: ["Courtyard Primary Classrooms", "National Modernist Schools", "University & Teacher College"],
      description: "Universal free education powers long-term Ghanaian self-reliance. Expanding enrollment increases Teacher Demand\u2014fund teacher training!",
      actions: [
        {
          id: "school_upgrade",
          label: "Expand National School Network",
          cost: 15,
          effectSummary: "+22% Literacy \u2022 +11 Growth \u2022 -14% Teacher Supply",
          canRun: (s) => {
            if (s.stages.school >= 2) return { ok: false, reason: "University campus built" };
            if (s.usedActionsThisTerm.includes("school_upgrade")) return { ok: false, reason: "Done this term" };
            if (s.treasury < 15) return { ok: false, reason: "Need \xA315M" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury -= 15;
            s.stages.school = Math.min(2, s.stages.school + 1);
            s.education = Math.min(100, s.education + 22);
            s.teacherSupply = Math.max(30, s.teacherSupply - 14);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 11);
            return `Schools expanded to Stage ${s.stages.school + 1}! Watch teacher supply.`;
          }
        },
        {
          id: "school_teachers",
          label: "Train & Hire New Teachers",
          cost: 8,
          effectSummary: "+22% Teacher Supply \u2022 +6% Literacy \u2022 +3 Growth",
          canRun: (s) => {
            if (s.teacherSupply >= 98) return { ok: false, reason: "Teachers fully staffed" };
            if (s.usedActionsThisTerm.includes("school_teachers")) return { ok: false, reason: "Done this term" };
            if (s.treasury < 8) return { ok: false, reason: "Need \xA38M" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury -= 8;
            s.teacherSupply = Math.min(100, s.teacherSupply + 22);
            s.education = Math.min(100, s.education + 6);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 3);
            return "New Ghanaian teachers graduated (+22% Teacher Supply)!";
          }
        }
      ]
    },
    accra: {
      id: "accra",
      name: "Accra Capital & Summit Hall",
      shortName: "Accra Summit",
      textureKey: "node_accra",
      frameSize: 512,
      mapX: 0.68,
      mapY: 0.79,
      stageNames: ["Black Star Independence Arch", "Civic Assembly & Trade Ministry", "Pan-African Summit Complex"],
      description: "Host Pan-African solidarity conferences and steer Ghana\u2019s Non-Aligned Trade Strategy\u2014forging equal ties with both Western & Eastern blocs.",
      actions: [
        {
          id: "accra_summit",
          label: "Host Pan-African Solidarity Summit",
          cost: 14,
          effectSummary: "Upgrades Accra \u2022 +12 Sovereign Growth \u2022 Balances Diplomacy",
          canRun: (s) => {
            if (s.usedActionsThisTerm.includes("accra_summit")) return { ok: false, reason: "Done this term" };
            if (s.treasury < 14) return { ok: false, reason: "Need \xA314M" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury -= 14;
            s.summitsHosted += 1;
            if (s.stages.accra < 2) {
              s.stages.accra = Math.min(2, s.stages.accra + 1);
            }
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 12);
            if (s.alignment > 0) s.alignment = Math.max(0, s.alignment - 8);
            else if (s.alignment < 0) s.alignment = Math.min(0, s.alignment + 8);
            return "Pan-African Summit in Accra applauded across the continent! +12 Growth";
          }
        },
        {
          id: "accra_repay_debt",
          label: "Retire Foreign Debt Tranche",
          cost: 12,
          effectSummary: "-14 Foreign Debt \u2022 +3 Sovereign Growth",
          canRun: (s) => {
            if (s.foreignDebt <= 0) return { ok: false, reason: "Zero foreign debt" };
            if (s.usedActionsThisTerm.includes("accra_repay_debt")) return { ok: false, reason: "Done this term" };
            if (s.treasury < 12) return { ok: false, reason: "Need \xA312M" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury -= 12;
            s.foreignDebt = Math.max(0, s.foreignDebt - 14);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 3);
            return "Foreign debt tranche retired (-14 Debt, +3 Growth)!";
          }
        },
        {
          id: "accra_nonaligned_envoy",
          label: "Non-Aligned Trade Mission",
          cost: 6,
          effectSummary: "Re-centers West\u2194East Trade \u2022 +\xA39M Equal Trade Pact",
          canRun: (s) => {
            if (s.usedActionsThisTerm.includes("accra_nonaligned_envoy")) return { ok: false, reason: "Done this term" };
            if (s.treasury < 6) return { ok: false, reason: "Need \xA36M" };
            return { ok: true };
          },
          apply: (s) => {
            s.treasury -= 6;
            s.treasury += 9;
            if (s.alignment > 0) s.alignment = Math.max(0, s.alignment - 14);
            else if (s.alignment < 0) s.alignment = Math.min(0, s.alignment + 14);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 2);
            return "Equal West & East trade pact signed (+\xA33M net, Balanced)!";
          }
        }
      ]
    }
  };
  var DYNAMIC_EVENTS = [
    {
      id: "cocoa_crash",
      kicker: "Global Commodity Alert",
      title: "Sudden Drop in Global Cocoa Demand",
      description: "Speculators in London and New York have driven raw cocoa bean prices down sharply. Regions relying solely on raw exports face a revenue squeeze.",
      choices: [
        {
          id: "buffer_fund",
          label: "Activate Cocoa Stabilization Reserve",
          effectText: "-\xA38M Treasury \u2022 Cushions price drop (-14 index instead of -28) \u2022 +3 Growth",
          apply: (s) => {
            s.treasury -= 8;
            s.cocoaPrice = Math.max(55, s.cocoaPrice - 14);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 3);
            return "Stabilization reserve protected farmers during cocoa slump.";
          }
        },
        {
          id: "ride_market",
          label: "Absorb Open-Market Crash",
          effectText: "Global Cocoa Price -28 \u2022 Value-added factories still pay full yield",
          apply: (s) => {
            s.cocoaPrice = Math.max(55, s.cocoaPrice - 28);
            return "Global cocoa prices tumbled\u2014domestic processing is key!";
          }
        }
      ]
    },
    {
      id: "volta_drought",
      kicker: "Volta Basin Weather Dispatch",
      title: "Severe Harmattan Drought Lowers Volta River",
      description: "Prolonged dry winds from the north have lowered tributary inflows into the Volta basin, threatening Akosombo hydroelectric generation.",
      choices: [
        {
          id: "ration_water",
          label: "Fund Upstream Conservation & Sluices",
          effectText: "-\xA39M Treasury \u2022 Water drops only -8% instead of -24%",
          apply: (s) => {
            s.treasury -= 9;
            s.voltaWater = Math.max(30, s.voltaWater - 8);
            s.electricity = computeElectricity(s);
            return "Watershed conservation cushioned the Volta drought.";
          }
        },
        {
          id: "accept_drought",
          label: "Reduce Turbine Flow Temporarily",
          effectText: "Volta Water -24% \u2022 Preserves Treasury",
          apply: (s) => {
            s.voltaWater = Math.max(30, s.voltaWater - 24);
            s.electricity = computeElectricity(s);
            return "Volta water levels dropped sharply\u2014MW output reduced.";
          }
        }
      ]
    },
    {
      id: "enrollment_surge",
      kicker: "Ministry of Education Bulletin",
      title: "Historic Primary School Enrollment Surge",
      description: "Families across Ashanti, Northern, and Coastal regions are enrolling children in record numbers. Classrooms urgently need trained teachers.",
      choices: [
        {
          id: "emergency_college",
          label: "Launch Fast-Track Teacher Colleges",
          effectText: "-\xA310M Treasury \u2022 +10% Literacy \u2022 +12% Teacher Supply \u2022 +5 Growth",
          apply: (s) => {
            s.treasury -= 10;
            s.education = Math.min(100, s.education + 10);
            s.teacherSupply = Math.min(100, s.teacherSupply + 12);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 5);
            return "Fast-track colleges met the enrollment surge (+5 Growth)!";
          }
        },
        {
          id: "double_shifts",
          label: "Run Double-Shift Classrooms",
          effectText: "+8% Literacy \u2022 -18% Teacher Supply (overcrowding risk)",
          apply: (s) => {
            s.education = Math.min(100, s.education + 8);
            s.teacherSupply = Math.max(25, s.teacherSupply - 18);
            return "Double shifts kept doors open, but teachers are stretched thin.";
          }
        }
      ]
    },
    {
      id: "port_bottleneck",
      kicker: "Tema\u2013Takoradi Maritime Notice",
      title: "Coastal Port Bottleneck Delays Exports",
      description: "Timber, bauxite, and cocoa freighters are queuing outside the breakwater due to limited deep-water berths and crane capacity.",
      choices: [
        {
          id: "night_shifts",
          label: "Authorize 24-Hour Harbor Shifts",
          effectText: "-\xA37M Treasury \u2022 Prevents Bottleneck \u2022 +3 Growth",
          apply: (s) => {
            s.treasury -= 7;
            s.portBottleneck = false;
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 3);
            return "Round-the-clock dockworkers cleared the harbor backlog!";
          }
        },
        {
          id: "delay_berths",
          label: "Queue Freighters Offshore",
          effectText: "Port Bottleneck active (-25% export income until cleared)",
          apply: (s) => {
            s.portBottleneck = true;
            return "Port bottleneck active\u2014clear or expand Tema/Takoradi Ports.";
          }
        }
      ]
    },
    {
      id: "western_envoy",
      kicker: "Diplomatic Cable \u2022 Non-Aligned Desk",
      title: "Western Industrial Credit Offer",
      description: "Western trade envoys offer immediate machinery credits for port cranes and dam steel, but leaning too far West may upset non-aligned trade symmetry.",
      choices: [
        {
          id: "accept_west",
          label: "Accept Western Credit Package",
          effectText: "+\xA316M Treasury \u2022 +10 Foreign Debt \u2022 Shifts Alignment -16 (West)",
          apply: (s) => {
            s.treasury += 16;
            s.foreignDebt = Math.min(100, s.foreignDebt + 10);
            s.alignment = Math.max(-50, s.alignment - 16);
            return "Western machinery credit signed (Alignment shifted West).";
          }
        },
        {
          id: "equal_terms_west",
          label: "Insist on Sovereign Non-Aligned Terms",
          effectText: "+\xA36M Cash Trade \u2022 Zero Debt \u2022 Keeps Balance Centered \u2022 +4 Growth",
          apply: (s) => {
            s.treasury += 6;
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 4);
            return "Non-aligned terms upheld (+\xA36M, +4 Growth)!";
          }
        }
      ]
    },
    {
      id: "eastern_envoy",
      kicker: "Diplomatic Cable \u2022 Non-Aligned Desk",
      title: "Eastern Bloc Technical & Barter Delegation",
      description: "Eastern bloc engineers propose bartering cocoa shipments for hydroelectric turbines and tractors. Pairing this with Western trade preserves non-alignment.",
      choices: [
        {
          id: "accept_east",
          label: "Sign Technical Barter Agreement",
          effectText: "+\xA314M Treasury \u2022 +6 Foreign Debt \u2022 Shifts Alignment +16 (East)",
          apply: (s) => {
            s.treasury += 14;
            s.foreignDebt = Math.min(100, s.foreignDebt + 6);
            s.alignment = Math.min(50, s.alignment + 16);
            return "Eastern barter agreement signed (Alignment shifted East).";
          }
        },
        {
          id: "student_exchange",
          label: "Negotiate Engineering Scholarships Instead",
          effectText: "+8% Literacy \u2022 +6% Teacher Supply \u2022 Keeps Balance Centered",
          apply: (s) => {
            s.education = Math.min(100, s.education + 8);
            s.teacherSupply = Math.min(100, s.teacherSupply + 6);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 4);
            return "Ghanaian engineering scholars depart for technical training!";
          }
        }
      ]
    },
    {
      id: "energy_breakthrough",
      kicker: "Volta Engineering Corps",
      title: "Hydroelectric Efficiency Breakthrough",
      description: "Ghanaian civil engineers have designed improved penstock intake geometry that extracts more megawatts per cubic meter of Volta river flow.",
      choices: [
        {
          id: "deploy_turbines",
          label: "Retrofit Turbines Nationwide",
          effectText: "-\xA36M Treasury \u2022 +20% permanent MW efficiency \u2022 +6 Growth",
          apply: (s) => {
            s.treasury -= 6;
            s.energyEfficiencyBonus += 0.2;
            s.electricity = computeElectricity(s);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 6);
            return "Turbine efficiency boosted +20% permanently (+6 Growth)!";
          }
        },
        {
          id: "publish_blueprint",
          label: "Share Blueprint Across West Africa",
          effectText: "+10% MW efficiency \u2022 +8 Sovereign Growth \u2022 Free",
          apply: (s) => {
            s.energyEfficiencyBonus += 0.1;
            s.electricity = computeElectricity(s);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 8);
            return "West African engineering partnership acclaimed (+8 Growth)!";
          }
        }
      ]
    },
    {
      id: "jubilee_budget",
      kicker: "Accra Treasury Review",
      title: "Independence Jubilee Budget Stretch",
      description: "Civic celebrations, regional road links, and new public clinics are stretching the national budget ahead of next quarter\u2019s cocoa receipts.",
      choices: [
        {
          id: "civic_bonds",
          label: "Issue Domestic Black Star Savings Bonds",
          effectText: "+\xA312M Treasury \u2022 Zero Foreign Debt \u2022 +4 Sovereign Growth",
          apply: (s) => {
            s.treasury += 12;
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 4);
            return "Citizens subscribed to Black Star Bonds (+\xA312M, 0 Foreign Debt)!";
          }
        },
        {
          id: "trim_jubilee",
          label: "Streamline Ministries & Trim Overhead",
          effectText: "+\xA38M Treasury \u2022 -5 Foreign Debt",
          apply: (s) => {
            s.treasury += 8;
            s.foreignDebt = Math.max(0, s.foreignDebt - 5);
            return "Fiscal discipline strengthened the treasury (+\xA38M, -5 Debt).";
          }
        }
      ]
    },
    {
      id: "pan_african_congress",
      kicker: "Accra Summit Hall",
      title: "Pan-African Solidarity Conference",
      description: "Delegates from across newly decolonizing Africa gather in Accra to forge continental rail, radio, and mutual trade solidarity.",
      choices: [
        {
          id: "host_grand",
          label: "Host Full Continental Solidarity Forum",
          effectText: "-\xA310M Treasury \u2022 +12 Sovereign Growth \u2022 Centers Non-Aligned Balance",
          apply: (s) => {
            s.treasury -= 10;
            s.summitsHosted += 1;
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 12);
            s.alignment = Math.round(s.alignment * 0.5);
            return "Accra Summit inspired continental unity (+12 Growth)!";
          }
        },
        {
          id: "trade_charter",
          label: "Focus on West African Customs Charter",
          effectText: "+\xA37M Treasury \u2022 +6 Sovereign Growth",
          apply: (s) => {
            s.treasury += 7;
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 6);
            return "Regional trade charter boosted customs (+\xA37M, +6 Growth)!";
          }
        }
      ]
    },
    {
      id: "monsoon_replenish",
      kicker: "Volta River Authority",
      title: "Abundant Seasonal Rains Fill the Volta",
      description: "Strong equatorial rains have replenished the Volta tributaries, creating ideal conditions for hydroelectric generation and cocoa flowering.",
      choices: [
        {
          id: "store_reservoir",
          label: "Maximize Akosombo Reservoir Storage",
          effectText: "+22% Volta Water \u2022 +4 Sovereign Growth",
          apply: (s) => {
            s.voltaWater = Math.min(100, s.voltaWater + 22);
            s.electricity = computeElectricity(s);
            s.sovereignGrowth = Math.min(100, s.sovereignGrowth + 4);
            return "Akosombo reservoir replenished (+22% Volta Water)!";
          }
        },
        {
          id: "irrigate_cocoa",
          label: "Channel Runoff to Cocoa & Food Farms",
          effectText: "+10% Volta Water \u2022 +\xA310M Bumper Harvest",
          apply: (s) => {
            s.voltaWater = Math.min(100, s.voltaWater + 10);
            s.electricity = computeElectricity(s);
            s.treasury += 10;
            return "Bumper harvest delivered +\xA310M to the treasury!";
          }
        }
      ]
    }
  ];

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    engine;
    onReadyCallback;
    mapImg;
    powerLinesGfx;
    oceanGfx;
    nodes = {};
    ships = [];
    mapScale = 1;
    mapLeft = 0;
    mapTop = 0;
    mapW = 2048;
    mapH = 1024;
    animClock = 0;
    // Bound listener refs for clean teardown
    onResizeBound;
    onStateChangedBound;
    onNodeUpgradedBound;
    onFloatingTextBound;
    constructor() {
      super({ key: "MapScene" });
    }
    bindEngine(engine, onReady) {
      this.engine = engine;
      this.onReadyCallback = onReady;
    }
    preload() {
      if (!this.textures.exists("ghana_map")) {
        this.load.image("ghana_map", "assets/backgrounds/ghana_map.png");
      }
      if (!this.textures.exists("node_dam")) {
        this.load.spritesheet("node_dam", "assets/sprites/node_dam_4x1.png", {
          frameWidth: 256,
          frameHeight: 256
        });
      }
      if (!this.textures.exists("node_cocoa")) {
        this.load.spritesheet("node_cocoa", "assets/sprites/node_cocoa_4x1.png", {
          frameWidth: 256,
          frameHeight: 256
        });
      }
      if (!this.textures.exists("node_port")) {
        this.load.spritesheet("node_port", "assets/sprites/node_port_4x1.png", {
          frameWidth: 512,
          frameHeight: 512
        });
      }
      if (!this.textures.exists("node_school")) {
        this.load.spritesheet("node_school", "assets/sprites/node_school_4x1.png", {
          frameWidth: 512,
          frameHeight: 512
        });
      }
      if (!this.textures.exists("node_accra")) {
        this.load.spritesheet("node_accra", "assets/sprites/node_accra_4x1.png", {
          frameWidth: 512,
          frameHeight: 512
        });
      }
    }
    create() {
      this.nodes = {};
      this.ships = [];
      this.animClock = 0;
      this.mapImg = this.add.image(0, 0, "ghana_map").setOrigin(0.5, 0.5).setDepth(0);
      this.oceanGfx = this.add.graphics().setDepth(2);
      this.powerLinesGfx = this.add.graphics().setDepth(4);
      for (let i = 0; i < 3; i++) {
        const gfx = this.add.graphics().setDepth(5);
        this.drawShipGraphic(gfx, i % 2 === 0 ? 12725549 : 1802126);
        this.ships.push({
          gfx,
          t: i * 0.34,
          speed: 0.022 + i * 6e-3,
          dir: i % 2 === 0 ? 1 : -1,
          laneY: 0.9 + i * 0.025
        });
      }
      Object.keys(REGIONS).forEach((id) => {
        this.createRegionNode(id);
      });
      this.input.on("pointerdown", (_pointer, currentlyOver) => {
        if (currentlyOver.length === 0 && this.engine?.state.screen === "playing") {
          this.engine.selectNode(null);
        }
      });
      this.layoutScene(this.scale.width, this.scale.height);
      this.onResizeBound = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      if (this.engine) {
        this.onStateChangedBound = (s) => this.syncFromState(s);
        this.onNodeUpgradedBound = (nodeId) => this.playUpgradePulse(nodeId);
        this.onFloatingTextBound = (nodeId, text, color) => this.spawnFloatingText(nodeId, text, color);
        this.engine.on("stateChanged", this.onStateChangedBound);
        this.engine.on("nodeUpgraded", this.onNodeUpgradedBound);
        this.engine.on("floatingText", this.onFloatingTextBound);
        this.syncFromState(this.engine.state);
      }
      this.events.once("shutdown", () => this.cleanupListeners());
      this.events.once("destroy", () => this.cleanupListeners());
      if (this.onReadyCallback) {
        this.onReadyCallback();
      }
    }
    cleanupListeners() {
      if (this.onResizeBound) {
        this.scale.off("resize", this.onResizeBound);
        this.onResizeBound = void 0;
      }
      if (this.engine) {
        if (this.onStateChangedBound) this.engine.off("stateChanged", this.onStateChangedBound);
        if (this.onNodeUpgradedBound) this.engine.off("nodeUpgraded", this.onNodeUpgradedBound);
        if (this.onFloatingTextBound) this.engine.off("floatingText", this.onFloatingTextBound);
      }
    }
    drawShipGraphic(gfx, hullColor) {
      gfx.clear();
      gfx.fillStyle(1449240, 0.35);
      gfx.fillEllipse(0, 5, 28, 7);
      gfx.fillStyle(hullColor, 1);
      gfx.fillRoundedRect(-12, -2, 24, 7, 3);
      gfx.fillStyle(16512228, 1);
      gfx.fillRect(-5, -8, 10, 6);
      gfx.fillStyle(15117598, 1);
      gfx.fillRect(-2, -12, 4, 4);
    }
    createRegionNode(id) {
      const def = REGIONS[id];
      const container = this.add.container(0, 0).setDepth(10);
      const ring = this.add.graphics();
      const sprite = this.add.sprite(0, 0, def.textureKey, 0).setOrigin(0.5, 0.96);
      const plate = this.add.graphics();
      const label = this.add.text(0, 14, def.shortName, {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "15px",
        color: "#fbf4e4",
        align: "center"
      }).setOrigin(0.5, 0.5);
      const stagePip = this.add.text(0, 30, "Stage 1/3", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "11px",
        color: "#e6ad1e",
        align: "center"
      }).setOrigin(0.5, 0.5);
      container.add([ring, sprite, plate, label, stagePip]);
      const hitArea = new import_phaser.default.Geom.Circle(0, -34, 68);
      container.setInteractive(hitArea, import_phaser.default.Geom.Circle.Contains);
      container.input.cursor = "pointer";
      container.on("pointerdown", () => {
        if (this.engine?.state.screen === "playing") {
          this.engine.selectNode(id);
        }
      });
      container.on("pointerover", () => {
        this.tweens.add({
          targets: sprite,
          scaleX: this.getNodeSpriteScale() * 1.07,
          scaleY: this.getNodeSpriteScale() * 1.07,
          duration: 120,
          ease: "Quad.easeOut"
        });
      });
      container.on("pointerout", () => {
        this.tweens.add({
          targets: sprite,
          scaleX: this.getNodeSpriteScale(),
          scaleY: this.getNodeSpriteScale(),
          duration: 120,
          ease: "Quad.easeOut"
        });
      });
      this.nodes[id] = { id, container, sprite, ring, plate, label, stagePip };
      this.redrawLabelPlate(this.nodes[id], false);
    }
    getNodeSpriteScale() {
      const base = Math.max(0.42, Math.min(0.86, this.mapScale * 0.92));
      return base;
    }
    redrawLabelPlate(nv, selected) {
      const w = Math.max(114, nv.label.width + 24);
      nv.plate.clear();
      nv.plate.fillStyle(1449240, selected ? 0.96 : 0.86);
      nv.plate.fillRoundedRect(-w / 2, 2, w, 38, 8);
      nv.plate.lineStyle(2, selected ? 15117598 : 5138006, 1);
      nv.plate.strokeRoundedRect(-w / 2, 2, w, 38, 8);
      nv.ring.clear();
      if (selected) {
        nv.ring.lineStyle(4, 15117598, 0.95);
        nv.ring.strokeEllipse(0, -14, 128 * this.getNodeSpriteScale(), 64 * this.getNodeSpriteScale());
        nv.ring.lineStyle(2, 16512228, 0.65);
        nv.ring.strokeEllipse(0, -14, 146 * this.getNodeSpriteScale(), 74 * this.getNodeSpriteScale());
      } else {
        nv.ring.lineStyle(2, 15117598, 0.35);
        nv.ring.strokeEllipse(0, -14, 114 * this.getNodeSpriteScale(), 56 * this.getNodeSpriteScale());
      }
    }
    mapToWorld(nx, ny) {
      return {
        x: this.mapLeft + nx * this.mapW * this.mapScale,
        y: this.mapTop + ny * this.mapH * this.mapScale
      };
    }
    layoutScene(viewW, viewH) {
      if (!this.mapImg) return;
      const scaleX = viewW / this.mapW;
      const scaleY = viewH / this.mapH;
      this.mapScale = Math.max(scaleX, scaleY);
      this.mapImg.setPosition(viewW / 2, viewH / 2);
      this.mapImg.setScale(this.mapScale);
      this.mapLeft = viewW / 2 - this.mapW * this.mapScale / 2;
      this.mapTop = viewH / 2 - this.mapH * this.mapScale / 2;
      const spriteScale = this.getNodeSpriteScale();
      const compact = viewH < 460 || viewW < 860;
      const topSafe = compact ? 74 : 96;
      const bottomSafe = compact ? viewH - 58 : viewH - 84;
      const leftSafe = 78;
      const rightSafe = viewW - 78;
      Object.keys(REGIONS).forEach((id) => {
        const def = REGIONS[id];
        const nv = this.nodes[id];
        if (!nv) return;
        const pos = this.mapToWorld(def.mapX, def.mapY);
        const cx = import_phaser.default.Math.Clamp(pos.x, leftSafe, rightSafe);
        const cy = import_phaser.default.Math.Clamp(pos.y, topSafe + 40, bottomSafe);
        nv.container.setPosition(cx, cy);
        nv.sprite.setScale(spriteScale);
        nv.label.setFontSize(compact ? "13px" : "15px");
        nv.stagePip.setFontSize(compact ? "10px" : "11px");
        this.redrawLabelPlate(nv, this.engine?.state.selectedNode === id);
      });
    }
    syncFromState(state) {
      Object.keys(REGIONS).forEach((id) => {
        const nv = this.nodes[id];
        if (!nv) return;
        const stage = state.stages[id];
        nv.sprite.setFrame(stage);
        nv.stagePip.setText(`Stage ${stage + 1}/3`);
        this.redrawLabelPlate(nv, state.selectedNode === id);
      });
    }
    playUpgradePulse(nodeId) {
      const nv = this.nodes[nodeId];
      if (!nv) return;
      const base = this.getNodeSpriteScale();
      this.tweens.add({
        targets: nv.sprite,
        scaleX: base * 1.22,
        scaleY: base * 1.22,
        duration: 180,
        yoyo: true,
        ease: "Back.easeOut"
      });
    }
    spawnFloatingText(nodeId, text, color) {
      const nv = this.nodes[nodeId];
      if (!nv) return;
      const popup = this.add.text(nv.container.x, nv.container.y - 60, text, {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "18px",
        color,
        stroke: "#161d18",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(30);
      this.tweens.add({
        targets: popup,
        y: popup.y - 46,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.easeOut",
        onComplete: () => popup.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animClock += dt;
      for (const ship of this.ships) {
        ship.t = (ship.t + ship.speed * dt) % 1;
        const nx = ship.dir === 1 ? 0.08 + ship.t * 0.84 : 0.92 - ship.t * 0.84;
        const bob = Math.sin(this.animClock * 2.5 + ship.t * 14) * 2.5;
        const pos = this.mapToWorld(nx, ship.laneY);
        ship.gfx.setPosition(pos.x, pos.y + bob);
        ship.gfx.setScale(ship.dir * Math.max(0.75, this.mapScale * 0.9), Math.max(0.75, this.mapScale * 0.9));
      }
      this.oceanGfx.clear();
      this.oceanGfx.lineStyle(2, 16777215, 0.22);
      for (let i = 0; i < 7; i++) {
        const nx = 0.1 + i * 0.13 + Math.sin(this.animClock * 0.8 + i) * 0.015;
        const ny = 0.89 + i % 2 * 0.04;
        const p = this.mapToWorld(nx, ny);
        const len = 24 + Math.sin(this.animClock * 2 + i) * 8;
        this.oceanGfx.lineBetween(p.x - len / 2, p.y, p.x + len / 2, p.y);
      }
      this.powerLinesGfx.clear();
      const dam = this.nodes.dam;
      const cocoa = this.nodes.cocoa;
      const accra = this.nodes.accra;
      if (dam && cocoa && accra && this.engine) {
        const mw = this.engine.state.electricity;
        const alpha = Math.min(0.85, 0.25 + mw / 110);
        const lineWidth = mw >= 35 ? 3 : 2;
        this.powerLinesGfx.lineStyle(lineWidth, 15117598, alpha);
        this.powerLinesGfx.lineBetween(dam.container.x, dam.container.y - 20, cocoa.container.x, cocoa.container.y - 20);
        this.powerLinesGfx.lineBetween(dam.container.x, dam.container.y - 20, accra.container.x, accra.container.y - 20);
        const pulseT = this.animClock * (0.45 + mw * 8e-3) % 1;
        const sx1 = import_phaser.default.Math.Linear(dam.container.x, cocoa.container.x, pulseT);
        const sy1 = import_phaser.default.Math.Linear(dam.container.y - 20, cocoa.container.y - 20, pulseT);
        const sx2 = import_phaser.default.Math.Linear(dam.container.x, accra.container.x, pulseT);
        const sy2 = import_phaser.default.Math.Linear(dam.container.y - 20, accra.container.y - 20, pulseT);
        this.powerLinesGfx.fillStyle(16774064, 0.95);
        this.powerLinesGfx.fillCircle(sx1, sy1, 4.5);
        this.powerLinesGfx.fillCircle(sx2, sy2, 4.5);
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/sim/engine.ts
  var GameEngine = class extends eventemitter3_default {
    state;
    constructor() {
      super();
      this.state = this.createInitialState("title");
    }
    createInitialState(screen) {
      const s = {
        screen,
        term: 1,
        maxTerms: 16,
        treasury: 46,
        sovereignGrowth: 15,
        foreignDebt: 12,
        voltaWater: 82,
        electricity: 10,
        cocoaPrice: 100,
        education: 20,
        teacherSupply: 85,
        alignment: 0,
        summitsHosted: 0,
        portBottleneck: false,
        energyEfficiencyBonus: 0,
        stages: {
          dam: 0,
          cocoa: 0,
          port: 0,
          school: 0,
          accra: 0
        },
        usedActionsThisTerm: [],
        usedEventIds: [],
        activeEvent: null,
        selectedNode: null,
        outcome: "none",
        lastTermSummary: "March 1957: Tap any region on the map to begin your national blueprint.",
        score: 150
      };
      s.electricity = computeElectricity(s);
      return s;
    }
    startNewGame() {
      this.state = this.createInitialState("playing");
      this.state.selectedNode = "dam";
      this.emit("sfx", "fanfare");
      this.emit("stateChanged", this.state);
      this.emit("toast", "March 1957 \u2014 Ghana is independent! Select regions to invest.");
    }
    resetToTitle() {
      this.state = this.createInitialState("title");
      this.emit("stateChanged", this.state);
    }
    selectNode(nodeId) {
      if (this.state.screen !== "playing") return;
      if (this.state.selectedNode !== nodeId) {
        this.state.selectedNode = nodeId;
        if (nodeId) this.emit("sfx", "click");
        this.emit("stateChanged", this.state);
      }
    }
    executeAction(nodeId, actionId) {
      if (this.state.screen !== "playing" || this.state.activeEvent) return false;
      const region = REGIONS[nodeId];
      const action = region.actions.find((a) => a.id === actionId);
      if (!action) return false;
      const check = action.canRun(this.state);
      if (!check.ok) {
        this.emit("toast", check.reason || "Action unavailable");
        return false;
      }
      const prevStage = this.state.stages[nodeId];
      const prevGrowth = this.state.sovereignGrowth;
      const msg = action.apply(this.state);
      this.state.usedActionsThisTerm.push(action.id);
      this.state.electricity = computeElectricity(this.state);
      this.updateScore();
      const stageChanged = this.state.stages[nodeId] > prevStage;
      if (stageChanged) {
        this.emit("nodeUpgraded", nodeId, this.state.stages[nodeId]);
      }
      const growthDiff = this.state.sovereignGrowth - prevGrowth;
      if (growthDiff > 0) {
        this.emit("floatingText", nodeId, `+${growthDiff} Growth`, "#2ecc71");
      } else if (action.cost === 0) {
        this.emit("floatingText", nodeId, `+\xA320M`, "#e6ad1e");
      } else {
        this.emit("floatingText", nodeId, `Invested!`, "#f8d26a");
      }
      this.emit("sfx", actionId === "accra_summit" ? "fanfare" : "build");
      this.emit("toast", msg);
      this.checkEndConditions();
      this.emit("stateChanged", this.state);
      return true;
    }
    resolveEventChoice(choiceId) {
      const evt = this.state.activeEvent;
      if (!evt || this.state.screen !== "playing") return false;
      const choice = evt.choices.find((c) => c.id === choiceId);
      if (!choice) return false;
      const msg = choice.apply(this.state);
      this.state.activeEvent = null;
      this.state.electricity = computeElectricity(this.state);
      this.updateScore();
      this.emit("sfx", "click");
      this.emit("toast", msg);
      this.checkEndConditions();
      this.emit("stateChanged", this.state);
      return true;
    }
    advanceTerm() {
      if (this.state.screen !== "playing" || this.state.activeEvent) return;
      const s = this.state;
      const wave = Math.sin(s.term * 1.45) * 14 + (s.term % 3 === 0 ? -9 : 6);
      s.cocoaPrice = Math.round(Math.max(55, Math.min(145, s.cocoaPrice + wave)));
      const waterDrift = s.term % 2 === 0 ? -5 : 4;
      s.voltaWater = Math.max(30, Math.min(100, s.voltaWater + waterDrift));
      s.electricity = computeElectricity(s);
      const portMult = (1 + s.stages.port * 0.2) * (s.portBottleneck ? 0.75 : 1);
      const rawCocoaIncome = Math.round(8 * (s.cocoaPrice / 100) * portMult);
      let valueAddedIncome = 0;
      if (s.stages.cocoa >= 1) {
        const powerRatio = s.stages.cocoa === 2 ? Math.min(1, s.electricity / 35) : Math.min(1, s.electricity / 14);
        valueAddedIncome = Math.round((s.stages.cocoa === 2 ? 15 : 7) * powerRatio * portMult);
      }
      const balanced = isNonAlignedBalanced(s.alignment);
      const nonAlignedBonus = balanced ? 6 : 0;
      const debtInterest = Math.round(s.foreignDebt * 0.14);
      const netIncome = rawCocoaIncome + valueAddedIncome + nonAlignedBonus - debtInterest;
      s.treasury += netIncome;
      let growthGain = 0;
      if (balanced) growthGain += 2;
      if (s.stages.cocoa >= 2 && s.electricity >= 30) growthGain += 3;
      if (s.education >= 45 && s.teacherSupply >= 65) growthGain += 2;
      if (s.teacherSupply < 55) growthGain -= 2;
      if (s.foreignDebt >= 75) growthGain -= 2;
      s.sovereignGrowth = Math.max(0, Math.min(100, s.sovereignGrowth + growthGain));
      if (s.stages.school >= 1) {
        s.teacherSupply = Math.max(25, s.teacherSupply - s.stages.school * 3);
      }
      if (s.treasury < 0) {
        s.foreignDebt = Math.min(100, s.foreignDebt + 8);
      }
      s.term += 1;
      s.usedActionsThisTerm = [];
      const sign = netIncome >= 0 ? "+" : "";
      s.lastTermSummary = `Term ${s.term}: ${sign}\xA3${netIncome}M net (Cocoa \xA3${rawCocoaIncome}M, Industry \xA3${valueAddedIncome}M${balanced ? ", Non-Aligned +\xA36M" : ""}, Debt -\xA3${debtInterest}M)`;
      this.updateScore();
      this.emit("sfx", "turn");
      this.emit("floatingText", "cocoa", `+\xA3${rawCocoaIncome + valueAddedIncome}M`, "#e6ad1e");
      if (growthGain > 0) {
        this.emit("floatingText", "accra", `+${growthGain} Growth`, "#2ecc71");
      }
      if (this.checkEndConditions()) {
        this.emit("stateChanged", s);
        return;
      }
      const nextEvent = this.pickNextEvent();
      if (nextEvent) {
        s.activeEvent = nextEvent;
        s.usedEventIds.push(nextEvent.id);
        this.emit("sfx", "alert");
      } else {
        this.emit("toast", s.lastTermSummary);
      }
      this.emit("stateChanged", s);
    }
    pickNextEvent() {
      const s = this.state;
      const remaining = DYNAMIC_EVENTS.filter((e) => !s.usedEventIds.includes(e.id));
      if (remaining.length === 0) return null;
      const preferredOrder = [
        "cocoa_crash",
        "volta_drought",
        "enrollment_surge",
        "western_envoy",
        "eastern_envoy",
        "port_bottleneck",
        "energy_breakthrough",
        "pan_african_congress",
        "jubilee_budget",
        "monsoon_replenish"
      ];
      for (const id of preferredOrder) {
        const found = remaining.find((e) => e.id === id);
        if (found) return found;
      }
      return remaining[0];
    }
    updateScore() {
      const s = this.state;
      const stageSum = Object.values(s.stages).reduce((acc, v) => acc + v, 0);
      s.score = Math.max(
        0,
        Math.round(
          s.sovereignGrowth * 12 + stageSum * 45 + s.summitsHosted * 40 + Math.max(0, s.treasury) * 3 - s.foreignDebt * 4
        )
      );
    }
    checkEndConditions() {
      const s = this.state;
      if (s.screen !== "playing") return true;
      if (s.foreignDebt >= 100) {
        s.screen = "gameover";
        s.outcome = "debt_crisis";
        s.activeEvent = null;
        this.emit("sfx", "alert");
        return true;
      }
      if (s.treasury <= -25) {
        s.screen = "gameover";
        s.outcome = "collapse";
        s.activeEvent = null;
        this.emit("sfx", "alert");
        return true;
      }
      if (s.sovereignGrowth >= 100) {
        s.screen = "gameover";
        s.outcome = "victory";
        s.activeEvent = null;
        this.emit("sfx", "fanfare");
        return true;
      }
      if (s.term > s.maxTerms) {
        s.term = s.maxTerms;
        s.screen = "gameover";
        s.activeEvent = null;
        if (s.sovereignGrowth >= 85 && s.foreignDebt < 85) {
          s.outcome = "victory";
          this.emit("sfx", "fanfare");
        } else {
          s.outcome = "incomplete";
          this.emit("sfx", "alert");
        }
        return true;
      }
      return false;
    }
  };

  // src/ui/hud.ts
  var HudController = class {
    engine;
    toastTimer = null;
    // Cached DOM references
    topHud = document.getElementById("top-hud");
    bottomBar = document.getElementById("bottom-bar");
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start-game");
    btnAdvance = document.getElementById("btn-advance-term");
    btnHelp = document.getElementById("btn-help");
    btnMute = document.getElementById("btn-mute");
    hudDate = document.getElementById("hud-date");
    hudTerm = document.getElementById("hud-term");
    valTreasury = document.getElementById("val-treasury");
    valGrowth = document.getElementById("val-growth");
    barGrowth = document.getElementById("bar-growth");
    valDebt = document.getElementById("val-debt");
    barDebt = document.getElementById("bar-debt");
    valPower = document.getElementById("val-power");
    valEdu = document.getElementById("val-edu");
    valAlign = document.getElementById("val-align");
    pillTreasury = document.getElementById("pill-treasury");
    pillDebt = document.getElementById("pill-debt");
    pillPower = document.getElementById("pill-power");
    pillEdu = document.getElementById("pill-edu");
    pillAlign = document.getElementById("pill-align");
    toastEl = document.getElementById("term-toast");
    inspectorPanel = document.getElementById("inspector-panel");
    inspTitle = document.getElementById("insp-title");
    inspStage = document.getElementById("insp-stage");
    inspDesc = document.getElementById("insp-desc");
    inspStats = document.getElementById("insp-stats");
    inspActions = document.getElementById("insp-actions");
    btnCloseInsp = document.getElementById("btn-close-insp");
    eventModal = document.getElementById("event-modal");
    evtKicker = document.getElementById("evt-kicker");
    evtTitle = document.getElementById("evt-title");
    evtDesc = document.getElementById("evt-desc");
    evtChoices = document.getElementById("evt-choices");
    helpModal = document.getElementById("help-modal");
    btnCloseHelp = document.getElementById("btn-close-help");
    btnHelpOk = document.getElementById("btn-help-ok");
    endModal = document.getElementById("end-modal");
    endKicker = document.getElementById("end-kicker");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endStats = document.getElementById("end-stats");
    btnPlayAgain = document.getElementById("btn-play-again");
    quickPills = Array.from(document.querySelectorAll(".quick-pill"));
    constructor(engine) {
      this.engine = engine;
      this.bindEvents();
      this.render(this.engine.state);
    }
    enableStartButton() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Begin 1957 Development";
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        void gameAudio.initOnGesture();
        this.engine.startNewGame();
      });
      this.btnAdvance.addEventListener("click", () => {
        void gameAudio.initOnGesture();
        this.engine.advanceTerm();
      });
      this.btnCloseInsp.addEventListener("click", () => {
        this.engine.selectNode(null);
      });
      this.btnHelp.addEventListener("click", () => {
        gameAudio.play("click");
        this.helpModal.classList.remove("hidden");
      });
      const closeHelp = () => {
        gameAudio.play("click");
        this.helpModal.classList.add("hidden");
      };
      this.btnCloseHelp.addEventListener("click", closeHelp);
      this.btnHelpOk.addEventListener("click", closeHelp);
      this.btnMute.addEventListener("click", () => {
        void gameAudio.initOnGesture();
        const muted = gameAudio.toggleMute();
        this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      this.btnPlayAgain.addEventListener("click", () => {
        void gameAudio.initOnGesture();
        this.engine.startNewGame();
      });
      this.quickPills.forEach((btn) => {
        btn.addEventListener("click", () => {
          const nodeId = btn.dataset.node;
          if (nodeId) this.engine.selectNode(nodeId);
        });
      });
      this.engine.on("stateChanged", (s) => this.render(s));
      this.engine.on("toast", (msg) => this.showToast(msg));
      this.engine.on("sfx", (key) => gameAudio.play(key));
    }
    showToast(msg) {
      if (this.engine.state.activeEvent || this.engine.state.screen !== "playing") {
        this.toastEl.classList.remove("visible");
        this.toastEl.classList.add("hidden");
        return;
      }
      this.toastEl.textContent = msg;
      this.toastEl.classList.remove("hidden");
      this.toastEl.classList.add("visible");
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastEl.classList.remove("visible");
      }, 3600);
    }
    render(s) {
      this.btnMute.textContent = gameAudio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
      const playing = s.screen === "playing";
      this.titleOverlay.classList.toggle("hidden", s.screen !== "title");
      this.topHud.classList.toggle("hidden", !playing);
      this.bottomBar.classList.toggle("hidden", !playing);
      this.endModal.classList.toggle("hidden", s.screen !== "gameover");
      if (!playing || s.activeEvent) {
        this.toastEl.classList.remove("visible");
        this.toastEl.classList.add("hidden");
      }
      if (s.screen === "gameover") {
        this.renderEndModal(s);
        this.inspectorPanel.classList.add("hidden");
        this.eventModal.classList.add("hidden");
        return;
      }
      if (!playing) return;
      const dateStr = TERM_DATES[Math.min(s.term - 1, TERM_DATES.length - 1)] || "Sep 1964";
      this.hudDate.textContent = dateStr;
      this.hudTerm.textContent = `Term ${s.term} / ${s.maxTerms}`;
      this.valTreasury.textContent = `\xA3${s.treasury}M`;
      this.pillTreasury.className = "meter-pill" + (s.treasury < 10 ? " warn" : s.treasury < 0 ? " danger" : "");
      this.valGrowth.textContent = `${s.sovereignGrowth}/100`;
      this.barGrowth.style.width = `${Math.min(100, s.sovereignGrowth)}%`;
      this.valDebt.textContent = `${s.foreignDebt}/100`;
      this.barDebt.style.width = `${Math.min(100, s.foreignDebt)}%`;
      this.barDebt.style.background = s.foreignDebt >= 75 ? "#ef4444" : s.foreignDebt >= 50 ? "#f39c12" : "#e6ad1e";
      this.pillDebt.className = "meter-pill" + (s.foreignDebt >= 75 ? " danger" : s.foreignDebt >= 50 ? " warn" : "");
      this.valPower.textContent = `${s.electricity}MW \u2022 ${s.voltaWater}%`;
      this.pillPower.className = "meter-pill" + (s.voltaWater < 50 ? " warn" : s.electricity >= 40 ? " good" : "");
      this.valEdu.textContent = `${s.education}% \u2022 ${s.teacherSupply}%`;
      this.pillEdu.className = "meter-pill" + (s.teacherSupply < 60 ? " warn" : s.education >= 50 ? " good" : "");
      const balanced = isNonAlignedBalanced(s.alignment);
      const alignLabel = balanced ? "Balanced (+\xA36M)" : s.alignment < 0 ? `West ${Math.abs(s.alignment)}` : `East ${s.alignment}`;
      this.valAlign.textContent = alignLabel;
      this.pillAlign.className = "meter-pill" + (balanced ? " good" : " warn");
      this.quickPills.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.node === s.selectedNode);
      });
      this.btnAdvance.disabled = Boolean(s.activeEvent);
      this.btnAdvance.textContent = s.term >= s.maxTerms ? "Final Review \u2192" : `Advance Term (${s.term + 1}/${s.maxTerms}) \u2192`;
      if (s.selectedNode && !s.activeEvent) {
        this.renderInspector(s, s.selectedNode);
        this.inspectorPanel.classList.remove("hidden");
      } else {
        this.inspectorPanel.classList.add("hidden");
      }
      if (s.activeEvent) {
        this.renderEventModal(s);
        this.eventModal.classList.remove("hidden");
      } else {
        this.eventModal.classList.add("hidden");
      }
    }
    renderInspector(s, nodeId) {
      const def = REGIONS[nodeId];
      const stage = s.stages[nodeId];
      this.inspTitle.textContent = def.name;
      this.inspStage.textContent = `Stage ${stage + 1} / 3 \u2022 ${def.stageNames[stage]}`;
      this.inspDesc.textContent = def.description;
      const chips = [];
      if (nodeId === "dam") {
        chips.push(`\u26A1 Output: ${s.electricity} MW`);
        chips.push(`\u{1F4A7} Volta Water: ${s.voltaWater}%`);
      } else if (nodeId === "cocoa") {
        chips.push(`\u{1F4C8} Global Cocoa Index: ${s.cocoaPrice}`);
        chips.push(`\u{1F36B} Processing: Stage ${stage + 1}/3`);
      } else if (nodeId === "port") {
        chips.push(`\u2693 Trade Bonus: +${stage * 20}%`);
        chips.push(s.portBottleneck ? "\u26A0 Bottleneck Active" : "\u2713 Berths Clear");
      } else if (nodeId === "school") {
        chips.push(`\u{1F4DA} Literacy: ${s.education}%`);
        chips.push(`\u{1F469}\u200D\u{1F3EB} Teachers: ${s.teacherSupply}%`);
      } else if (nodeId === "accra") {
        chips.push(`\u2605 Summits Hosted: ${s.summitsHosted}`);
        chips.push(
          isNonAlignedBalanced(s.alignment) ? "\u2696 Non-Aligned Bonus Active" : `\u2696 Lean: ${s.alignment < 0 ? "West" : "East"} (${Math.abs(s.alignment)})`
        );
      }
      this.inspStats.innerHTML = chips.map((c) => `<span class="local-chip">${c}</span>`).join("");
      this.inspActions.innerHTML = "";
      for (const act of def.actions) {
        const check = act.canRun(s);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "action-btn";
        btn.disabled = !check.ok;
        const costText = act.cost > 0 ? `\xA3${act.cost}M` : "Loan";
        btn.innerHTML = `
        <div class="action-top">
          <span class="action-name">${act.label}</span>
          <span class="action-cost">${costText}</span>
        </div>
        <div class="action-effect">${check.ok ? act.effectSummary : check.reason || act.effectSummary}</div>
      `;
        btn.addEventListener("click", () => {
          this.engine.executeAction(nodeId, act.id);
        });
        this.inspActions.appendChild(btn);
      }
    }
    renderEventModal(s) {
      const evt = s.activeEvent;
      if (!evt) return;
      this.evtKicker.textContent = evt.kicker;
      this.evtTitle.textContent = evt.title;
      this.evtDesc.textContent = evt.description;
      this.evtChoices.innerHTML = "";
      for (const ch of evt.choices) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.innerHTML = `
        <span class="choice-title">${ch.label}</span>
        <span class="choice-meta">${ch.effectText}</span>
      `;
        btn.addEventListener("click", () => {
          this.engine.resolveEventChoice(ch.id);
        });
        this.evtChoices.appendChild(btn);
      }
    }
    renderEndModal(s) {
      if (s.outcome === "victory") {
        this.endKicker.textContent = "Sovereign Milestone Achieved \u2022 Ghana";
        this.endTitle.textContent = "Black Star Blueprint Fulfilled!";
        this.endDesc.textContent = "By pairing Akosombo hydroelectricity with value-added cocoa processing, universal schools, expanded ports, and non-aligned Pan-African diplomacy, Ghana built a resilient sovereign foundation.";
      } else if (s.outcome === "debt_crisis") {
        this.endKicker.textContent = "Fiscal Crisis \u2022 Sovereignty Compromised";
        this.endTitle.textContent = "Foreign Debt Ceiling Breached";
        this.endDesc.textContent = "Unsustainable foreign loans overwhelmed the treasury. Next run, balance non-aligned trade pacts, retire debt tranches in Accra, and stabilize income with powered cocoa processing.";
      } else if (s.outcome === "collapse") {
        this.endKicker.textContent = "Treasury Insolvency";
        this.endTitle.textContent = "Economic Collapse";
        this.endDesc.textContent = "Deep treasury deficits stalled national projects. Expand Tema\u2013Takoradi Ports and local value-added industry early to weather global cocoa price crashes.";
      } else {
        this.endKicker.textContent = "1964 Development Review";
        this.endTitle.textContent = "Blueprint Incomplete";
        this.endDesc.textContent = "Your term concluded before reaching the 85+ Sovereign Growth benchmark. Focus on completing the Akosombo Dam, Universal Schools, and Pan-African Summits.";
      }
      const stats = [
        { label: "Sovereign Growth", val: `${s.sovereignGrowth} / 100` },
        { label: "Foreign Debt", val: `${s.foreignDebt} / 100` },
        { label: "Akosombo Power", val: `${s.electricity} MW` },
        { label: "National Literacy", val: `${s.education}%` },
        { label: "Pan-African Summits", val: `${s.summitsHosted}` },
        { label: "Blueprint Score", val: `${s.score}` }
      ];
      this.endStats.innerHTML = stats.map(
        (st) => `
      <div class="summary-stat">
        <div class="summary-stat-label">${st.label}</div>
        <div class="summary-stat-val">${st.val}</div>
      </div>`
      ).join("");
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
    const engine = new GameEngine();
    const hud = new HudController(engine);
    const mapScene = new MapScene();
    mapScene.bindEngine(engine, () => {
      hud.enableStartButton();
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#14221d",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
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
      if (engine.state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        const startBtn = document.getElementById("btn-start-game");
        if (startBtn && !startBtn.disabled) {
          e.preventDefault();
          void gameAudio.initOnGesture();
          engine.startNewGame();
        }
        return;
      }
      if (engine.state.screen !== "playing") return;
      const nodeOrder = ["dam", "cocoa", "port", "school", "accra"];
      const keyMap = {
        "1": "dam",
        "2": "cocoa",
        "3": "port",
        "4": "school",
        "5": "accra"
      };
      if (keyMap[e.key]) {
        engine.selectNode(keyMap[e.key]);
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        const idx = engine.state.selectedNode ? nodeOrder.indexOf(engine.state.selectedNode) : -1;
        engine.selectNode(nodeOrder[(idx + 1) % nodeOrder.length]);
      } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        const idx = engine.state.selectedNode ? nodeOrder.indexOf(engine.state.selectedNode) : 0;
        engine.selectNode(nodeOrder[(idx - 1 + nodeOrder.length) % nodeOrder.length]);
      } else if (e.key === "Escape") {
        document.getElementById("help-modal")?.classList.add("hidden");
        engine.selectNode(null);
      } else if (e.key === "m" || e.key === "M") {
        gameAudio.toggleMute();
        hud.render(engine.state);
      } else if (e.key === "Enter" && engine.state.activeEvent) {
        e.preventDefault();
        const first = engine.state.activeEvent.choices[0];
        if (first) engine.resolveEventChoice(first.id);
      } else if (e.key === "Enter" && !engine.state.activeEvent) {
        e.preventDefault();
        engine.advanceTerm();
      }
    });
    window.game = {
      get state() {
        const s = engine.state;
        return {
          screen: s.screen,
          score: s.score,
          lives: Math.max(0, 100 - s.foreignDebt),
          player: {
            term: s.term,
            treasury: s.treasury,
            sovereignGrowth: s.sovereignGrowth,
            foreignDebt: s.foreignDebt,
            selectedNode: s.selectedNode
          }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          mapScene.update(i * 16.67, 16.67);
        }
      },
      pause() {
        game.loop.sleep();
      },
      resume() {
        game.loop.wake();
      },
      selectNode(nodeId) {
        engine.selectNode(nodeId);
      },
      advanceTerm() {
        engine.advanceTerm();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXhxQWt5MC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEvZ2FtZURhdGEudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltL2VuZ2luZS50cyIsICIuLi9zcmMvdWkvaHVkLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBnYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgR2FtZUVuZ2luZSB9IGZyb20gJy4vc2ltL2VuZ2luZSc7XG5pbXBvcnQgdHlwZSB7IE5vZGVJZCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvaHVkJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBQcm9jZWVkIGNsZWFubHkgaWYgZm9udCBjaGVjayBmYWlsc1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGVuZ2luZSA9IG5ldyBHYW1lRW5naW5lKCk7XG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKGVuZ2luZSk7XG4gIGNvbnN0IG1hcFNjZW5lID0gbmV3IE1hcFNjZW5lKCk7XG5cbiAgbWFwU2NlbmUuYmluZEVuZ2luZShlbmdpbmUsICgpID0+IHtcbiAgICBodWQuZW5hYmxlU3RhcnRCdXR0b24oKTtcbiAgfSk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMTQyMjFkJyxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBXZWJHTCBjb250ZXh0IGxvc3Mgc2FmZWd1YXJkXG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcblxuICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgZm9yIGRlc2t0b3AgYWNjZXNzaWJpbGl0eVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgaWYgKGVuZ2luZS5zdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICBjb25zdCBzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgbnVsbDtcbiAgICAgIGlmIChzdGFydEJ0biAmJiAhc3RhcnRCdG4uZGlzYWJsZWQpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB2b2lkIGdhbWVBdWRpby5pbml0T25HZXN0dXJlKCk7XG4gICAgICAgIGVuZ2luZS5zdGFydE5ld0dhbWUoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGVuZ2luZS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm9kZU9yZGVyOiBOb2RlSWRbXSA9IFsnZGFtJywgJ2NvY29hJywgJ3BvcnQnLCAnc2Nob29sJywgJ2FjY3JhJ107XG4gICAgY29uc3Qga2V5TWFwOiBSZWNvcmQ8c3RyaW5nLCBOb2RlSWQ+ID0ge1xuICAgICAgJzEnOiAnZGFtJyxcbiAgICAgICcyJzogJ2NvY29hJyxcbiAgICAgICczJzogJ3BvcnQnLFxuICAgICAgJzQnOiAnc2Nob29sJyxcbiAgICAgICc1JzogJ2FjY3JhJyxcbiAgICB9O1xuICAgIGlmIChrZXlNYXBbZS5rZXldKSB7XG4gICAgICBlbmdpbmUuc2VsZWN0Tm9kZShrZXlNYXBbZS5rZXldKTtcbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnQXJyb3dSaWdodCcgfHwgZS5rZXkgPT09ICdkJyB8fCBlLmtleSA9PT0gJ0QnKSB7XG4gICAgICBjb25zdCBpZHggPSBlbmdpbmUuc3RhdGUuc2VsZWN0ZWROb2RlID8gbm9kZU9yZGVyLmluZGV4T2YoZW5naW5lLnN0YXRlLnNlbGVjdGVkTm9kZSkgOiAtMTtcbiAgICAgIGVuZ2luZS5zZWxlY3ROb2RlKG5vZGVPcmRlclsoaWR4ICsgMSkgJSBub2RlT3JkZXIubGVuZ3RoXSk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0Fycm93TGVmdCcgfHwgZS5rZXkgPT09ICdhJyB8fCBlLmtleSA9PT0gJ0EnKSB7XG4gICAgICBjb25zdCBpZHggPSBlbmdpbmUuc3RhdGUuc2VsZWN0ZWROb2RlID8gbm9kZU9yZGVyLmluZGV4T2YoZW5naW5lLnN0YXRlLnNlbGVjdGVkTm9kZSkgOiAwO1xuICAgICAgZW5naW5lLnNlbGVjdE5vZGUobm9kZU9yZGVyWyhpZHggLSAxICsgbm9kZU9yZGVyLmxlbmd0aCkgJSBub2RlT3JkZXIubGVuZ3RoXSk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoZWxwLW1vZGFsJyk/LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgZW5naW5lLnNlbGVjdE5vZGUobnVsbCk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ20nIHx8IGUua2V5ID09PSAnTScpIHtcbiAgICAgIGdhbWVBdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICBodWQucmVuZGVyKGVuZ2luZS5zdGF0ZSk7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VudGVyJyAmJiBlbmdpbmUuc3RhdGUuYWN0aXZlRXZlbnQpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIGNvbnN0IGZpcnN0ID0gZW5naW5lLnN0YXRlLmFjdGl2ZUV2ZW50LmNob2ljZXNbMF07XG4gICAgICBpZiAoZmlyc3QpIGVuZ2luZS5yZXNvbHZlRXZlbnRDaG9pY2UoZmlyc3QuaWQpO1xuICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdFbnRlcicgJiYgIWVuZ2luZS5zdGF0ZS5hY3RpdmVFdmVudCkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgZW5naW5lLmFkdmFuY2VUZXJtKCk7XG4gICAgfVxuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBmLWluc3BlY3QgYW5kIHBmLXBsYXl0ZXN0XG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IHMgPSBlbmdpbmUuc3RhdGU7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBzY3JlZW46IHMuc2NyZWVuLFxuICAgICAgICBzY29yZTogcy5zY29yZSxcbiAgICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIDEwMCAtIHMuZm9yZWlnbkRlYnQpLFxuICAgICAgICBwbGF5ZXI6IHtcbiAgICAgICAgICB0ZXJtOiBzLnRlcm0sXG4gICAgICAgICAgdHJlYXN1cnk6IHMudHJlYXN1cnksXG4gICAgICAgICAgc292ZXJlaWduR3Jvd3RoOiBzLnNvdmVyZWlnbkdyb3d0aCxcbiAgICAgICAgICBmb3JlaWduRGVidDogcy5mb3JlaWduRGVidCxcbiAgICAgICAgICBzZWxlY3RlZE5vZGU6IHMuc2VsZWN0ZWROb2RlLFxuICAgICAgICB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBtYXBTY2VuZS51cGRhdGUoaSAqIDE2LjY3LCAxNi42Nyk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIGdhbWUubG9vcC5zbGVlcCgpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgZ2FtZS5sb29wLndha2UoKTtcbiAgICB9LFxuICAgIHNlbGVjdE5vZGUobm9kZUlkOiBOb2RlSWQgfCBudWxsKSB7XG4gICAgICBlbmdpbmUuc2VsZWN0Tm9kZShub2RlSWQpO1xuICAgIH0sXG4gICAgYWR2YW5jZVRlcm0oKSB7XG4gICAgICBlbmdpbmUuYWR2YW5jZVRlcm0oKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID0gJ2NsaWNrJyB8ICdidWlsZCcgfCAndHVybicgfCAnYWxlcnQnIHwgJ2ZhbmZhcmUnO1xuXG5jbGFzcyBHYW1lQXVkaW8ge1xuICBwcml2YXRlIG1ncjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1nciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYmxhY2tfc3Rhcl9ibHVlcHJpbnRfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0MCxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXRPbkdlc3R1cmUoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkge1xuICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgYXdhaXQgdGhpcy5tZ3IubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9oaWdobGlmZV90aGVtZS5tcDMnLFxuICAgICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICAgICAgYnVpbGQ6ICdhc3NldHMvYXVkaW8vc2Z4X2J1aWxkLndhdicsXG4gICAgICAgIHR1cm46ICdhc3NldHMvYXVkaW8vc2Z4X3R1cm4ud2F2JyxcbiAgICAgICAgYWxlcnQ6ICdhc3NldHMvYXVkaW8vc2Z4X2FsZXJ0LndhdicsXG4gICAgICAgIGZhbmZhcmU6ICdhc3NldHMvYXVkaW8vc2Z4X2ZhbmZhcmUud2F2JyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubWdyLnBsYXlTZngoa2V5LCB7IGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxufVxuXG5leHBvcnQgY29uc3QgZ2FtZUF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFJFR0lPTlMgfSBmcm9tICcuLi9kYXRhL2dhbWVEYXRhJztcbmltcG9ydCB0eXBlIHsgR2FtZUVuZ2luZSB9IGZyb20gJy4uL3NpbS9lbmdpbmUnO1xuaW1wb3J0IHR5cGUgeyBOb2RlSWQsIFNpbVN0YXRlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgTm9kZVZpc3VhbCB7XG4gIGlkOiBOb2RlSWQ7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICByaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHBsYXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3RhZ2VQaXA6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgU2hpcFZpc3VhbCB7XG4gIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICB0OiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIGRpcjogMSB8IC0xO1xuICBsYW5lWTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGVuZ2luZSE6IEdhbWVFbmdpbmU7XG4gIHByaXZhdGUgb25SZWFkeUNhbGxiYWNrPzogKCkgPT4gdm9pZDtcblxuICBwcml2YXRlIG1hcEltZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBwb3dlckxpbmVzR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG9jZWFuR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG5vZGVzOiBQYXJ0aWFsPFJlY29yZDxOb2RlSWQsIE5vZGVWaXN1YWw+PiA9IHt9O1xuICBwcml2YXRlIHNoaXBzOiBTaGlwVmlzdWFsW10gPSBbXTtcblxuICBwcml2YXRlIG1hcFNjYWxlID0gMTtcbiAgcHJpdmF0ZSBtYXBMZWZ0ID0gMDtcbiAgcHJpdmF0ZSBtYXBUb3AgPSAwO1xuICBwcml2YXRlIG1hcFcgPSAyMDQ4O1xuICBwcml2YXRlIG1hcEggPSAxMDI0O1xuICBwcml2YXRlIGFuaW1DbG9jayA9IDA7XG5cbiAgLy8gQm91bmQgbGlzdGVuZXIgcmVmcyBmb3IgY2xlYW4gdGVhcmRvd25cbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uU3RhdGVDaGFuZ2VkQm91bmQ/OiAoc3RhdGU6IFNpbVN0YXRlKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uTm9kZVVwZ3JhZGVkQm91bmQ/OiAobm9kZUlkOiBOb2RlSWQsIG5ld1N0YWdlOiBudW1iZXIpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25GbG9hdGluZ1RleHRCb3VuZD86IChub2RlSWQ6IE5vZGVJZCwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRFbmdpbmUoZW5naW5lOiBHYW1lRW5naW5lLCBvblJlYWR5PzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMuZW5naW5lID0gZW5naW5lO1xuICAgIHRoaXMub25SZWFkeUNhbGxiYWNrID0gb25SZWFkeTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnZ2hhbmFfbWFwJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnZ2hhbmFfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9naGFuYV9tYXAucG5nJyk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ25vZGVfZGFtJykpIHtcbiAgICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnbm9kZV9kYW0nLCAnYXNzZXRzL3Nwcml0ZXMvbm9kZV9kYW1fNHgxLnBuZycsIHtcbiAgICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgICBmcmFtZUhlaWdodDogMjU2LFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ25vZGVfY29jb2EnKSkge1xuICAgICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdub2RlX2NvY29hJywgJ2Fzc2V0cy9zcHJpdGVzL25vZGVfY29jb2FfNHgxLnBuZycsIHtcbiAgICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgICBmcmFtZUhlaWdodDogMjU2LFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ25vZGVfcG9ydCcpKSB7XG4gICAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ25vZGVfcG9ydCcsICdhc3NldHMvc3ByaXRlcy9ub2RlX3BvcnRfNHgxLnBuZycsIHtcbiAgICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ25vZGVfc2Nob29sJykpIHtcbiAgICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnbm9kZV9zY2hvb2wnLCAnYXNzZXRzL3Nwcml0ZXMvbm9kZV9zY2hvb2xfNHgxLnBuZycsIHtcbiAgICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ25vZGVfYWNjcmEnKSkge1xuICAgICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdub2RlX2FjY3JhJywgJ2Fzc2V0cy9zcHJpdGVzL25vZGVfYWNjcmFfNHgxLnBuZycsIHtcbiAgICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMubm9kZXMgPSB7fTtcbiAgICB0aGlzLnNoaXBzID0gW107XG4gICAgdGhpcy5hbmltQ2xvY2sgPSAwO1xuXG4gICAgLy8gQmFzZSBHaGFuYSBwYWludGVkIG1hcFxuICAgIHRoaXMubWFwSW1nID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2doYW5hX21hcCcpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBTdWJ0bGUgYW5pbWF0ZWQgb2NlYW4gd2F2ZXMgJiBwb3dlciB0cmFuc21pc3Npb24gbGluZXMgbGF5ZXJcbiAgICB0aGlzLm9jZWFuR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLnBvd2VyTGluZXNHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQpO1xuXG4gICAgLy8gQW5pbWF0ZWQgQXRsYW50aWMgbWVyY2hhbnQgc2hpcHMgc2FpbGluZyBuZWFyIFRlbWEvVGFrb3JhZGkgY29hc3RcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgICAgY29uc3QgZ2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcbiAgICAgIHRoaXMuZHJhd1NoaXBHcmFwaGljKGdmeCwgaSAlIDIgPT09IDAgPyAweGMyMmQyZCA6IDB4MWI3ZjhlKTtcbiAgICAgIHRoaXMuc2hpcHMucHVzaCh7XG4gICAgICAgIGdmeCxcbiAgICAgICAgdDogaSAqIDAuMzQsXG4gICAgICAgIHNwZWVkOiAwLjAyMiArIGkgKiAwLjAwNixcbiAgICAgICAgZGlyOiBpICUgMiA9PT0gMCA/IDEgOiAtMSxcbiAgICAgICAgbGFuZVk6IDAuOTAgKyBpICogMC4wMjUsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBDcmVhdGUgNSBpbnRlcmFjdGl2ZSByZWdpb24gbm9kZXNcbiAgICAoT2JqZWN0LmtleXMoUkVHSU9OUykgYXMgTm9kZUlkW10pLmZvckVhY2goKGlkKSA9PiB7XG4gICAgICB0aGlzLmNyZWF0ZVJlZ2lvbk5vZGUoaWQpO1xuICAgIH0pO1xuXG4gICAgLy8gQ2xpY2tpbmcgZW1wdHkgbWFwIGNsZWFycyBzZWxlY3Rpb25cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChfcG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIsIGN1cnJlbnRseU92ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10pID0+IHtcbiAgICAgIGlmIChjdXJyZW50bHlPdmVyLmxlbmd0aCA9PT0gMCAmJiB0aGlzLmVuZ2luZT8uc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgdGhpcy5lbmdpbmUuc2VsZWN0Tm9kZShudWxsKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIExheW91dCBvbmNlIG5vdyAmIG9uIHJlc2l6ZVxuICAgIHRoaXMubGF5b3V0U2NlbmUodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuXG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFNjZW5lKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcblxuICAgIGlmICh0aGlzLmVuZ2luZSkge1xuICAgICAgdGhpcy5vblN0YXRlQ2hhbmdlZEJvdW5kID0gKHM6IFNpbVN0YXRlKSA9PiB0aGlzLnN5bmNGcm9tU3RhdGUocyk7XG4gICAgICB0aGlzLm9uTm9kZVVwZ3JhZGVkQm91bmQgPSAobm9kZUlkOiBOb2RlSWQpID0+IHRoaXMucGxheVVwZ3JhZGVQdWxzZShub2RlSWQpO1xuICAgICAgdGhpcy5vbkZsb2F0aW5nVGV4dEJvdW5kID0gKG5vZGVJZDogTm9kZUlkLCB0ZXh0OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpID0+XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQobm9kZUlkLCB0ZXh0LCBjb2xvcik7XG5cbiAgICAgIHRoaXMuZW5naW5lLm9uKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLm9uU3RhdGVDaGFuZ2VkQm91bmQpO1xuICAgICAgdGhpcy5lbmdpbmUub24oJ25vZGVVcGdyYWRlZCcsIHRoaXMub25Ob2RlVXBncmFkZWRCb3VuZCk7XG4gICAgICB0aGlzLmVuZ2luZS5vbignZmxvYXRpbmdUZXh0JywgdGhpcy5vbkZsb2F0aW5nVGV4dEJvdW5kKTtcbiAgICAgIHRoaXMuc3luY0Zyb21TdGF0ZSh0aGlzLmVuZ2luZS5zdGF0ZSk7XG4gICAgfVxuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB0aGlzLmNsZWFudXBMaXN0ZW5lcnMoKSk7XG4gICAgdGhpcy5ldmVudHMub25jZSgnZGVzdHJveScsICgpID0+IHRoaXMuY2xlYW51cExpc3RlbmVycygpKTtcblxuICAgIGlmICh0aGlzLm9uUmVhZHlDYWxsYmFjaykge1xuICAgICAgdGhpcy5vblJlYWR5Q2FsbGJhY2soKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNsZWFudXBMaXN0ZW5lcnMoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMub25SZXNpemVCb3VuZCkge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgICB0aGlzLm9uUmVzaXplQm91bmQgPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIGlmICh0aGlzLmVuZ2luZSkge1xuICAgICAgaWYgKHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCkgdGhpcy5lbmdpbmUub2ZmKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLm9uU3RhdGVDaGFuZ2VkQm91bmQpO1xuICAgICAgaWYgKHRoaXMub25Ob2RlVXBncmFkZWRCb3VuZCkgdGhpcy5lbmdpbmUub2ZmKCdub2RlVXBncmFkZWQnLCB0aGlzLm9uTm9kZVVwZ3JhZGVkQm91bmQpO1xuICAgICAgaWYgKHRoaXMub25GbG9hdGluZ1RleHRCb3VuZCkgdGhpcy5lbmdpbmUub2ZmKCdmbG9hdGluZ1RleHQnLCB0aGlzLm9uRmxvYXRpbmdUZXh0Qm91bmQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1NoaXBHcmFwaGljKGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLCBodWxsQ29sb3I6IG51bWJlcik6IHZvaWQge1xuICAgIGdmeC5jbGVhcigpO1xuICAgIC8vIFRpbnkgc3R5bGl6ZWQgbWlkLWNlbnR1cnkgY2FyZ28gZnJlaWdodGVyXG4gICAgZ2Z4LmZpbGxTdHlsZSgweDE2MWQxOCwgMC4zNSk7XG4gICAgZ2Z4LmZpbGxFbGxpcHNlKDAsIDUsIDI4LCA3KTtcbiAgICBnZnguZmlsbFN0eWxlKGh1bGxDb2xvciwgMSk7XG4gICAgZ2Z4LmZpbGxSb3VuZGVkUmVjdCgtMTIsIC0yLCAyNCwgNywgMyk7XG4gICAgZ2Z4LmZpbGxTdHlsZSgweGZiZjRlNCwgMSk7XG4gICAgZ2Z4LmZpbGxSZWN0KC01LCAtOCwgMTAsIDYpO1xuICAgIGdmeC5maWxsU3R5bGUoMHhlNmFkMWUsIDEpO1xuICAgIGdmeC5maWxsUmVjdCgtMiwgLTEyLCA0LCA0KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlUmVnaW9uTm9kZShpZDogTm9kZUlkKTogdm9pZCB7XG4gICAgY29uc3QgZGVmID0gUkVHSU9OU1tpZF07XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEwKTtcblxuICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuc3ByaXRlKDAsIDAsIGRlZi50ZXh0dXJlS2V5LCAwKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuOTYpO1xuXG4gICAgY29uc3QgcGxhdGUgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGNvbnN0IGxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDE0LCBkZWYuc2hvcnROYW1lLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdDaGFrcmFQZXRjaCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZiZjRlNCcsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIGNvbnN0IHN0YWdlUGlwID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDMwLCAnU3RhZ2UgMS8zJywge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBjb2xvcjogJyNlNmFkMWUnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICBjb250YWluZXIuYWRkKFtyaW5nLCBzcHJpdGUsIHBsYXRlLCBsYWJlbCwgc3RhZ2VQaXBdKTtcblxuICAgIC8vIEdlbmVyb3VzIGludGVyYWN0aXZlIGhpdCBhcmVhIGZvciBjb21mb3J0YWJsZSB0b3VjaCAmIG1vdXNlIGNsaWNrc1xuICAgIGNvbnN0IGhpdEFyZWEgPSBuZXcgUGhhc2VyLkdlb20uQ2lyY2xlKDAsIC0zNCwgNjgpO1xuICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZShoaXRBcmVhLCBQaGFzZXIuR2VvbS5DaXJjbGUuQ29udGFpbnMpO1xuICAgIGNvbnRhaW5lci5pbnB1dCEuY3Vyc29yID0gJ3BvaW50ZXInO1xuXG4gICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmVuZ2luZT8uc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgdGhpcy5lbmdpbmUuc2VsZWN0Tm9kZShpZCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBjb250YWluZXIub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgICBzY2FsZVg6IHRoaXMuZ2V0Tm9kZVNwcml0ZVNjYWxlKCkgKiAxLjA3LFxuICAgICAgICBzY2FsZVk6IHRoaXMuZ2V0Tm9kZVNwcml0ZVNjYWxlKCkgKiAxLjA3LFxuICAgICAgICBkdXJhdGlvbjogMTIwLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgY29udGFpbmVyLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgICBzY2FsZVg6IHRoaXMuZ2V0Tm9kZVNwcml0ZVNjYWxlKCksXG4gICAgICAgIHNjYWxlWTogdGhpcy5nZXROb2RlU3ByaXRlU2NhbGUoKSxcbiAgICAgICAgZHVyYXRpb246IDEyMCxcbiAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMubm9kZXNbaWRdID0geyBpZCwgY29udGFpbmVyLCBzcHJpdGUsIHJpbmcsIHBsYXRlLCBsYWJlbCwgc3RhZ2VQaXAgfTtcbiAgICB0aGlzLnJlZHJhd0xhYmVsUGxhdGUodGhpcy5ub2Rlc1tpZF0hLCBmYWxzZSk7XG4gIH1cblxuICBwcml2YXRlIGdldE5vZGVTcHJpdGVTY2FsZSgpOiBudW1iZXIge1xuICAgIC8vIEFsbCA1IHNwcml0ZXNoZWV0cyBoYXZlIH4yNTBweCBvcGFxdWUgc3ViamVjdCB3aWR0aCByZWdhcmRsZXNzIG9mIDI1NiBvciA1MTIgZnJhbWUgY2VsbFxuICAgIGNvbnN0IGJhc2UgPSBNYXRoLm1heCgwLjQyLCBNYXRoLm1pbigwLjg2LCB0aGlzLm1hcFNjYWxlICogMC45MikpO1xuICAgIHJldHVybiBiYXNlO1xuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdMYWJlbFBsYXRlKG52OiBOb2RlVmlzdWFsLCBzZWxlY3RlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHcgPSBNYXRoLm1heCgxMTQsIG52LmxhYmVsLndpZHRoICsgMjQpO1xuICAgIG52LnBsYXRlLmNsZWFyKCk7XG4gICAgbnYucGxhdGUuZmlsbFN0eWxlKDB4MTYxZDE4LCBzZWxlY3RlZCA/IDAuOTYgOiAwLjg2KTtcbiAgICBudi5wbGF0ZS5maWxsUm91bmRlZFJlY3QoLXcgLyAyLCAyLCB3LCAzOCwgOCk7XG4gICAgbnYucGxhdGUubGluZVN0eWxlKDIsIHNlbGVjdGVkID8gMHhlNmFkMWUgOiAweDRlNjY1NiwgMSk7XG4gICAgbnYucGxhdGUuc3Ryb2tlUm91bmRlZFJlY3QoLXcgLyAyLCAyLCB3LCAzOCwgOCk7XG5cbiAgICBudi5yaW5nLmNsZWFyKCk7XG4gICAgaWYgKHNlbGVjdGVkKSB7XG4gICAgICBudi5yaW5nLmxpbmVTdHlsZSg0LCAweGU2YWQxZSwgMC45NSk7XG4gICAgICBudi5yaW5nLnN0cm9rZUVsbGlwc2UoMCwgLTE0LCAxMjggKiB0aGlzLmdldE5vZGVTcHJpdGVTY2FsZSgpLCA2NCAqIHRoaXMuZ2V0Tm9kZVNwcml0ZVNjYWxlKCkpO1xuICAgICAgbnYucmluZy5saW5lU3R5bGUoMiwgMHhmYmY0ZTQsIDAuNjUpO1xuICAgICAgbnYucmluZy5zdHJva2VFbGxpcHNlKDAsIC0xNCwgMTQ2ICogdGhpcy5nZXROb2RlU3ByaXRlU2NhbGUoKSwgNzQgKiB0aGlzLmdldE5vZGVTcHJpdGVTY2FsZSgpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgbnYucmluZy5saW5lU3R5bGUoMiwgMHhlNmFkMWUsIDAuMzUpO1xuICAgICAgbnYucmluZy5zdHJva2VFbGxpcHNlKDAsIC0xNCwgMTE0ICogdGhpcy5nZXROb2RlU3ByaXRlU2NhbGUoKSwgNTYgKiB0aGlzLmdldE5vZGVTcHJpdGVTY2FsZSgpKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG1hcFRvV29ybGQobng6IG51bWJlciwgbnk6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMubWFwTGVmdCArIG54ICogdGhpcy5tYXBXICogdGhpcy5tYXBTY2FsZSxcbiAgICAgIHk6IHRoaXMubWFwVG9wICsgbnkgKiB0aGlzLm1hcEggKiB0aGlzLm1hcFNjYWxlLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgbGF5b3V0U2NlbmUodmlld1c6IG51bWJlciwgdmlld0g6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5tYXBJbWcpIHJldHVybjtcbiAgICAvLyBDb3Zlci1maXQgbWFwIHNvIG5vIGxldHRlcmJveGluZyB3aGlsZSBrZWVwaW5nIGFsbCA1IG5vZGVzIHdlbGwgaW5zaWRlIHZpZXdwb3J0XG4gICAgY29uc3Qgc2NhbGVYID0gdmlld1cgLyB0aGlzLm1hcFc7XG4gICAgY29uc3Qgc2NhbGVZID0gdmlld0ggLyB0aGlzLm1hcEg7XG4gICAgdGhpcy5tYXBTY2FsZSA9IE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKTtcblxuICAgIHRoaXMubWFwSW1nLnNldFBvc2l0aW9uKHZpZXdXIC8gMiwgdmlld0ggLyAyKTtcbiAgICB0aGlzLm1hcEltZy5zZXRTY2FsZSh0aGlzLm1hcFNjYWxlKTtcblxuICAgIHRoaXMubWFwTGVmdCA9IHZpZXdXIC8gMiAtICh0aGlzLm1hcFcgKiB0aGlzLm1hcFNjYWxlKSAvIDI7XG4gICAgdGhpcy5tYXBUb3AgPSB2aWV3SCAvIDIgLSAodGhpcy5tYXBIICogdGhpcy5tYXBTY2FsZSkgLyAyO1xuXG4gICAgY29uc3Qgc3ByaXRlU2NhbGUgPSB0aGlzLmdldE5vZGVTcHJpdGVTY2FsZSgpO1xuICAgIGNvbnN0IGNvbXBhY3QgPSB2aWV3SCA8IDQ2MCB8fCB2aWV3VyA8IDg2MDtcblxuICAgIC8vIFNhZmUgdmVydGljYWwgYmFuZCBmb3Igbm9kZXMgc28gdGhleSBuZXZlciBoaWRlIHVuZGVyIHRvcCBIVUQgb3IgYm90dG9tIGJ1dHRvbnNcbiAgICBjb25zdCB0b3BTYWZlID0gY29tcGFjdCA/IDc0IDogOTY7XG4gICAgY29uc3QgYm90dG9tU2FmZSA9IGNvbXBhY3QgPyB2aWV3SCAtIDU4IDogdmlld0ggLSA4NDtcbiAgICBjb25zdCBsZWZ0U2FmZSA9IDc4O1xuICAgIGNvbnN0IHJpZ2h0U2FmZSA9IHZpZXdXIC0gNzg7XG5cbiAgICAoT2JqZWN0LmtleXMoUkVHSU9OUykgYXMgTm9kZUlkW10pLmZvckVhY2goKGlkKSA9PiB7XG4gICAgICBjb25zdCBkZWYgPSBSRUdJT05TW2lkXTtcbiAgICAgIGNvbnN0IG52ID0gdGhpcy5ub2Rlc1tpZF07XG4gICAgICBpZiAoIW52KSByZXR1cm47XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLm1hcFRvV29ybGQoZGVmLm1hcFgsIGRlZi5tYXBZKTtcbiAgICAgIGNvbnN0IGN4ID0gUGhhc2VyLk1hdGguQ2xhbXAocG9zLngsIGxlZnRTYWZlLCByaWdodFNhZmUpO1xuICAgICAgY29uc3QgY3kgPSBQaGFzZXIuTWF0aC5DbGFtcChwb3MueSwgdG9wU2FmZSArIDQwLCBib3R0b21TYWZlKTtcbiAgICAgIG52LmNvbnRhaW5lci5zZXRQb3NpdGlvbihjeCwgY3kpO1xuICAgICAgbnYuc3ByaXRlLnNldFNjYWxlKHNwcml0ZVNjYWxlKTtcbiAgICAgIG52LmxhYmVsLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTNweCcgOiAnMTVweCcpO1xuICAgICAgbnYuc3RhZ2VQaXAuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcxMHB4JyA6ICcxMXB4Jyk7XG4gICAgICB0aGlzLnJlZHJhd0xhYmVsUGxhdGUobnYsIHRoaXMuZW5naW5lPy5zdGF0ZS5zZWxlY3RlZE5vZGUgPT09IGlkKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jRnJvbVN0YXRlKHN0YXRlOiBTaW1TdGF0ZSk6IHZvaWQge1xuICAgIChPYmplY3Qua2V5cyhSRUdJT05TKSBhcyBOb2RlSWRbXSkuZm9yRWFjaCgoaWQpID0+IHtcbiAgICAgIGNvbnN0IG52ID0gdGhpcy5ub2Rlc1tpZF07XG4gICAgICBpZiAoIW52KSByZXR1cm47XG4gICAgICBjb25zdCBzdGFnZSA9IHN0YXRlLnN0YWdlc1tpZF07XG4gICAgICBudi5zcHJpdGUuc2V0RnJhbWUoc3RhZ2UpO1xuICAgICAgbnYuc3RhZ2VQaXAuc2V0VGV4dChgU3RhZ2UgJHtzdGFnZSArIDF9LzNgKTtcbiAgICAgIHRoaXMucmVkcmF3TGFiZWxQbGF0ZShudiwgc3RhdGUuc2VsZWN0ZWROb2RlID09PSBpZCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHBsYXlVcGdyYWRlUHVsc2Uobm9kZUlkOiBOb2RlSWQpOiB2b2lkIHtcbiAgICBjb25zdCBudiA9IHRoaXMubm9kZXNbbm9kZUlkXTtcbiAgICBpZiAoIW52KSByZXR1cm47XG4gICAgY29uc3QgYmFzZSA9IHRoaXMuZ2V0Tm9kZVNwcml0ZVNjYWxlKCk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IG52LnNwcml0ZSxcbiAgICAgIHNjYWxlWDogYmFzZSAqIDEuMjIsXG4gICAgICBzY2FsZVk6IGJhc2UgKiAxLjIyLFxuICAgICAgZHVyYXRpb246IDE4MCxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQobm9kZUlkOiBOb2RlSWQsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IG52ID0gdGhpcy5ub2Rlc1tub2RlSWRdO1xuICAgIGlmICghbnYpIHJldHVybjtcbiAgICBjb25zdCBwb3B1cCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChudi5jb250YWluZXIueCwgbnYuY29udGFpbmVyLnkgLSA2MCwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnQ2hha3JhUGV0Y2gsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzE2MWQxOCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDMwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBwb3B1cCxcbiAgICAgIHk6IHBvcHVwLnkgLSA0NixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDEzNTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBwb3B1cC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuYW5pbUNsb2NrICs9IGR0O1xuXG4gICAgLy8gMS4gQW5pbWF0ZSBBdGxhbnRpYyBjYXJnbyBzaGlwc1xuICAgIGZvciAoY29uc3Qgc2hpcCBvZiB0aGlzLnNoaXBzKSB7XG4gICAgICBzaGlwLnQgPSAoc2hpcC50ICsgc2hpcC5zcGVlZCAqIGR0KSAlIDE7XG4gICAgICBjb25zdCBueCA9IHNoaXAuZGlyID09PSAxID8gMC4wOCArIHNoaXAudCAqIDAuODQgOiAwLjkyIC0gc2hpcC50ICogMC44NDtcbiAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMuYW5pbUNsb2NrICogMi41ICsgc2hpcC50ICogMTQpICogMi41O1xuICAgICAgY29uc3QgcG9zID0gdGhpcy5tYXBUb1dvcmxkKG54LCBzaGlwLmxhbmVZKTtcbiAgICAgIHNoaXAuZ2Z4LnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSArIGJvYik7XG4gICAgICBzaGlwLmdmeC5zZXRTY2FsZShzaGlwLmRpciAqIE1hdGgubWF4KDAuNzUsIHRoaXMubWFwU2NhbGUgKiAwLjkpLCBNYXRoLm1heCgwLjc1LCB0aGlzLm1hcFNjYWxlICogMC45KSk7XG4gICAgfVxuXG4gICAgLy8gMi4gU3VidGxlIG9jZWFuIHNoaW1tZXIgcmlwcGxlc1xuICAgIHRoaXMub2NlYW5HZnguY2xlYXIoKTtcbiAgICB0aGlzLm9jZWFuR2Z4LmxpbmVTdHlsZSgyLCAweGZmZmZmZiwgMC4yMik7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA3OyBpKyspIHtcbiAgICAgIGNvbnN0IG54ID0gMC4xICsgaSAqIDAuMTMgKyBNYXRoLnNpbih0aGlzLmFuaW1DbG9jayAqIDAuOCArIGkpICogMC4wMTU7XG4gICAgICBjb25zdCBueSA9IDAuODkgKyAoaSAlIDIpICogMC4wNDtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLm1hcFRvV29ybGQobngsIG55KTtcbiAgICAgIGNvbnN0IGxlbiA9IDI0ICsgTWF0aC5zaW4odGhpcy5hbmltQ2xvY2sgKiAyICsgaSkgKiA4O1xuICAgICAgdGhpcy5vY2VhbkdmeC5saW5lQmV0d2VlbihwLnggLSBsZW4gLyAyLCBwLnksIHAueCArIGxlbiAvIDIsIHAueSk7XG4gICAgfVxuXG4gICAgLy8gMy4gUHVsc2luZyBIeWRyb2VsZWN0cmljIFRyYW5zbWlzc2lvbiBMaW5lcyBmcm9tIEFrb3NvbWJvIERhbSB0byBDb2NvYSBCZWx0ICYgQWNjcmFcbiAgICB0aGlzLnBvd2VyTGluZXNHZnguY2xlYXIoKTtcbiAgICBjb25zdCBkYW0gPSB0aGlzLm5vZGVzLmRhbTtcbiAgICBjb25zdCBjb2NvYSA9IHRoaXMubm9kZXMuY29jb2E7XG4gICAgY29uc3QgYWNjcmEgPSB0aGlzLm5vZGVzLmFjY3JhO1xuICAgIGlmIChkYW0gJiYgY29jb2EgJiYgYWNjcmEgJiYgdGhpcy5lbmdpbmUpIHtcbiAgICAgIGNvbnN0IG13ID0gdGhpcy5lbmdpbmUuc3RhdGUuZWxlY3RyaWNpdHk7XG4gICAgICBjb25zdCBhbHBoYSA9IE1hdGgubWluKDAuODUsIDAuMjUgKyBtdyAvIDExMCk7XG4gICAgICBjb25zdCBsaW5lV2lkdGggPSBtdyA+PSAzNSA/IDMgOiAyO1xuICAgICAgdGhpcy5wb3dlckxpbmVzR2Z4LmxpbmVTdHlsZShsaW5lV2lkdGgsIDB4ZTZhZDFlLCBhbHBoYSk7XG4gICAgICB0aGlzLnBvd2VyTGluZXNHZngubGluZUJldHdlZW4oZGFtLmNvbnRhaW5lci54LCBkYW0uY29udGFpbmVyLnkgLSAyMCwgY29jb2EuY29udGFpbmVyLngsIGNvY29hLmNvbnRhaW5lci55IC0gMjApO1xuICAgICAgdGhpcy5wb3dlckxpbmVzR2Z4LmxpbmVCZXR3ZWVuKGRhbS5jb250YWluZXIueCwgZGFtLmNvbnRhaW5lci55IC0gMjAsIGFjY3JhLmNvbnRhaW5lci54LCBhY2NyYS5jb250YWluZXIueSAtIDIwKTtcblxuICAgICAgLy8gVHJhdmVsbGluZyBlbmVyZ3kgc3BhcmtzIGFsb25nIHRyYW5zbWlzc2lvbiBsaW5lc1xuICAgICAgY29uc3QgcHVsc2VUID0gKHRoaXMuYW5pbUNsb2NrICogKDAuNDUgKyBtdyAqIDAuMDA4KSkgJSAxO1xuICAgICAgY29uc3Qgc3gxID0gUGhhc2VyLk1hdGguTGluZWFyKGRhbS5jb250YWluZXIueCwgY29jb2EuY29udGFpbmVyLngsIHB1bHNlVCk7XG4gICAgICBjb25zdCBzeTEgPSBQaGFzZXIuTWF0aC5MaW5lYXIoZGFtLmNvbnRhaW5lci55IC0gMjAsIGNvY29hLmNvbnRhaW5lci55IC0gMjAsIHB1bHNlVCk7XG4gICAgICBjb25zdCBzeDIgPSBQaGFzZXIuTWF0aC5MaW5lYXIoZGFtLmNvbnRhaW5lci54LCBhY2NyYS5jb250YWluZXIueCwgcHVsc2VUKTtcbiAgICAgIGNvbnN0IHN5MiA9IFBoYXNlci5NYXRoLkxpbmVhcihkYW0uY29udGFpbmVyLnkgLSAyMCwgYWNjcmEuY29udGFpbmVyLnkgLSAyMCwgcHVsc2VUKTtcbiAgICAgIHRoaXMucG93ZXJMaW5lc0dmeC5maWxsU3R5bGUoMHhmZmYzYjAsIDAuOTUpO1xuICAgICAgdGhpcy5wb3dlckxpbmVzR2Z4LmZpbGxDaXJjbGUoc3gxLCBzeTEsIDQuNSk7XG4gICAgICB0aGlzLnBvd2VyTGluZXNHZnguZmlsbENpcmNsZShzeDIsIHN5MiwgNC41KTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IEdhbWVFdmVudCwgTm9kZUlkLCBSZWdpb25EZWZpbml0aW9uLCBTaW1TdGF0ZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFRFUk1fREFURVM6IHN0cmluZ1tdID0gW1xuICAnTWFyIDE5NTcnLCAnU2VwIDE5NTcnLFxuICAnTWFyIDE5NTgnLCAnU2VwIDE5NTgnLFxuICAnTWFyIDE5NTknLCAnU2VwIDE5NTknLFxuICAnTWFyIDE5NjAnLCAnU2VwIDE5NjAnLFxuICAnTWFyIDE5NjEnLCAnU2VwIDE5NjEnLFxuICAnTWFyIDE5NjInLCAnU2VwIDE5NjInLFxuICAnTWFyIDE5NjMnLCAnU2VwIDE5NjMnLFxuICAnTWFyIDE5NjQnLCAnU2VwIDE5NjQnLFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVFbGVjdHJpY2l0eShzOiBTaW1TdGF0ZSk6IG51bWJlciB7XG4gIGNvbnN0IGJhc2VCeVN0YWdlID0gWzEyLCA0MiwgODhdO1xuICBjb25zdCBiYXNlID0gYmFzZUJ5U3RhZ2Vbcy5zdGFnZXMuZGFtXTtcbiAgY29uc3Qgd2F0ZXJGYWN0b3IgPSBNYXRoLm1heCgwLjM1LCBzLnZvbHRhV2F0ZXIgLyAxMDApO1xuICByZXR1cm4gTWF0aC5yb3VuZChiYXNlICogd2F0ZXJGYWN0b3IgKiAoMSArIHMuZW5lcmd5RWZmaWNpZW5jeUJvbnVzKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc05vbkFsaWduZWRCYWxhbmNlZChhbGlnbm1lbnQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICByZXR1cm4gTWF0aC5hYnMoYWxpZ25tZW50KSA8PSAxNTtcbn1cblxuZXhwb3J0IGNvbnN0IFJFR0lPTlM6IFJlY29yZDxOb2RlSWQsIFJlZ2lvbkRlZmluaXRpb24+ID0ge1xuICBkYW06IHtcbiAgICBpZDogJ2RhbScsXG4gICAgbmFtZTogJ0Frb3NvbWJvIEh5ZHJvZWxlY3RyaWMgRGFtJyxcbiAgICBzaG9ydE5hbWU6ICdBa29zb21ibyBEYW0nLFxuICAgIHRleHR1cmVLZXk6ICdub2RlX2RhbScsXG4gICAgZnJhbWVTaXplOiAyNTYsXG4gICAgbWFwWDogMC44MCxcbiAgICBtYXBZOiAwLjU1LFxuICAgIHN0YWdlTmFtZXM6IFsnVm9sdGEgU3VydmV5IENvZmZlcmRhbScsICdDb25jcmV0ZSBTcGlsbHdheSBXb3JrcycsICdBa29zb21ibyBIeWRybyBQb3dlcmhvdXNlJ10sXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnSGFybmVzcyB0aGUgVm9sdGEgUml2ZXIgdG8gZ2VuZXJhdGUgY2xlYW4gc292ZXJlaWduIHBvd2VyIChNVykgZm9yIEdoYW5haWFuIGluZHVzdHJ5LiBXYXRjaCBWb2x0YSBXYXRlciBsZXZlbHMgZHVyaW5nIEhhcm1hdHRhbiBkcm91Z2h0cy4nLFxuICAgIGFjdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkYW1fdXBncmFkZScsXG4gICAgICAgIGxhYmVsOiAnQ29uc3RydWN0IE5leHQgRGFtIFN0YWdlJyxcbiAgICAgICAgY29zdDogMjIsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrMzBcdTIwMTM0NiBNVyBjYXBhY2l0eSBcdTIwMjIgKzE0IFNvdmVyZWlnbiBHcm93dGgnLFxuICAgICAgICBjYW5SdW46IChzKSA9PiB7XG4gICAgICAgICAgaWYgKHMuc3RhZ2VzLmRhbSA+PSAyKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0Frb3NvbWJvIERhbSBjb21wbGV0ZWQnIH07XG4gICAgICAgICAgaWYgKHMudXNlZEFjdGlvbnNUaGlzVGVybS5pbmNsdWRlcygnZGFtX3VwZ3JhZGUnKSkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdEb25lIHRoaXMgdGVybScgfTtcbiAgICAgICAgICBpZiAocy50cmVhc3VyeSA8IDIyKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ05lZWQgXHUwMEEzMjJNJyB9O1xuICAgICAgICAgIHJldHVybiB7IG9rOiB0cnVlIH07XG4gICAgICAgIH0sXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gMjI7XG4gICAgICAgICAgcy5zdGFnZXMuZGFtID0gTWF0aC5taW4oMiwgcy5zdGFnZXMuZGFtICsgMSkgYXMgMCB8IDEgfCAyO1xuICAgICAgICAgIHMuc292ZXJlaWduR3Jvd3RoID0gTWF0aC5taW4oMTAwLCBzLnNvdmVyZWlnbkdyb3d0aCArIDE0KTtcbiAgICAgICAgICBzLmVsZWN0cmljaXR5ID0gY29tcHV0ZUVsZWN0cmljaXR5KHMpO1xuICAgICAgICAgIHJldHVybiBgQWtvc29tYm8gdXBncmFkZWQgdG8gU3RhZ2UgJHtzLnN0YWdlcy5kYW0gKyAxfSEgKzE0IEdyb3d0aGA7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2RhbV9zbHVpY2UnLFxuICAgICAgICBsYWJlbDogJ1ZvbHRhIFdhdGVyc2hlZCAmIFNsdWljZSBNYW5hZ2VtZW50JyxcbiAgICAgICAgY29zdDogOCxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJysxOCUgVm9sdGEgV2F0ZXIgTGV2ZWwgXHUyMDIyIERyb3VnaHQgcmVzaWxpZW5jZScsXG4gICAgICAgIGNhblJ1bjogKHMpID0+IHtcbiAgICAgICAgICBpZiAocy52b2x0YVdhdGVyID49IDk4KSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ1Jlc2Vydm9pciBmdWxsJyB9O1xuICAgICAgICAgIGlmIChzLnVzZWRBY3Rpb25zVGhpc1Rlcm0uaW5jbHVkZXMoJ2RhbV9zbHVpY2UnKSkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdEb25lIHRoaXMgdGVybScgfTtcbiAgICAgICAgICBpZiAocy50cmVhc3VyeSA8IDgpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTmVlZCBcdTAwQTM4TScgfTtcbiAgICAgICAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICAgICAgICB9LFxuICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5IC09IDg7XG4gICAgICAgICAgcy52b2x0YVdhdGVyID0gTWF0aC5taW4oMTAwLCBzLnZvbHRhV2F0ZXIgKyAxOCk7XG4gICAgICAgICAgcy5lbGVjdHJpY2l0eSA9IGNvbXB1dGVFbGVjdHJpY2l0eShzKTtcbiAgICAgICAgICByZXR1cm4gJ1ZvbHRhIHdhdGVyIHJlc2VydmVzIHJlc3RvcmVkICgrMTglKSEnO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkYW1fbG9hbl9idWlsZCcsXG4gICAgICAgIGxhYmVsOiAnSW50ZXJuYXRpb25hbCBIeWRybyBTeW5kaWNhdGUgTG9hbicsXG4gICAgICAgIGNvc3Q6IDAsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrXHUwMEEzMjBNIFRyZWFzdXJ5IFx1MjAyMiArMTYgRm9yZWlnbiBEZWJ0JyxcbiAgICAgICAgY2FuUnVuOiAocykgPT4ge1xuICAgICAgICAgIGlmIChzLnVzZWRBY3Rpb25zVGhpc1Rlcm0uaW5jbHVkZXMoJ2RhbV9sb2FuX2J1aWxkJykpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnRG9uZSB0aGlzIHRlcm0nIH07XG4gICAgICAgICAgaWYgKHMuZm9yZWlnbkRlYnQgPj0gODgpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnRGVidCBjZWlsaW5nIG5lYXIhJyB9O1xuICAgICAgICAgIHJldHVybiB7IG9rOiB0cnVlIH07XG4gICAgICAgIH0sXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgKz0gMjA7XG4gICAgICAgICAgcy5mb3JlaWduRGVidCA9IE1hdGgubWluKDEwMCwgcy5mb3JlaWduRGVidCArIDE2KTtcbiAgICAgICAgICByZXR1cm4gJ1NlY3VyZWQgXHUwMEEzMjBNIGh5ZHJvIHN5bmRpY2F0ZSBsb2FuICgrMTYgRGVidCkuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICBjb2NvYToge1xuICAgIGlkOiAnY29jb2EnLFxuICAgIG5hbWU6ICdDb2NvYSAmIFZhbHVlLUFkZGVkIEJlbHQnLFxuICAgIHNob3J0TmFtZTogJ0NvY29hIEJlbHQnLFxuICAgIHRleHR1cmVLZXk6ICdub2RlX2NvY29hJyxcbiAgICBmcmFtZVNpemU6IDI1NixcbiAgICBtYXBYOiAwLjQyLFxuICAgIG1hcFk6IDAuNTQsXG4gICAgc3RhZ2VOYW1lczogWydSYXcgQ29jb2EgUGxhbnRhdGlvbnMnLCAnQ29vcGVyYXRpdmUgTWFya2V0aW5nIEJvYXJkJywgJ0RvbWVzdGljIENob2NvbGF0ZSAmIFByb2Nlc3NpbmcgUGxhbnQnXSxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdSYXcgY29jb2EgZXhwb3J0cyBzd2luZyB3aWxkbHkgd2l0aCBnbG9iYWwgcHJpY2VzLiBQYWlyIEFrb3NvbWJvIEVsZWN0cmljaXR5IHdpdGggbG9jYWwgcHJvY2Vzc2luZyBwbGFudHMgdG8gc3RhYmlsaXplIHNvdmVyZWlnbiBpbmNvbWUuJyxcbiAgICBhY3Rpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29jb2FfdXBncmFkZScsXG4gICAgICAgIGxhYmVsOiAnQnVpbGQgVmFsdWUtQWRkZWQgUHJvY2Vzc2luZycsXG4gICAgICAgIGNvc3Q6IDE4LFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnUmVxdWlyZXMgMjUrIE1XIGZvciBTdGFnZSAzIFx1MjAyMiBTdGFiaWxpemVzIGluY29tZSBcdTIwMjIgKzEyIEdyb3d0aCcsXG4gICAgICAgIGNhblJ1bjogKHMpID0+IHtcbiAgICAgICAgICBpZiAocy5zdGFnZXMuY29jb2EgPj0gMikgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdGdWxsIHByb2Nlc3NpbmcgYnVpbHQnIH07XG4gICAgICAgICAgaWYgKHMudXNlZEFjdGlvbnNUaGlzVGVybS5pbmNsdWRlcygnY29jb2FfdXBncmFkZScpKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0RvbmUgdGhpcyB0ZXJtJyB9O1xuICAgICAgICAgIGlmIChzLnN0YWdlcy5jb2NvYSA9PT0gMSAmJiBzLmVsZWN0cmljaXR5IDwgMjUpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTmVlZHMgMjUrIE1XIFBvd2VyJyB9O1xuICAgICAgICAgIGlmIChzLnRyZWFzdXJ5IDwgMTgpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTmVlZCBcdTAwQTMxOE0nIH07XG4gICAgICAgICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgICAgICAgfSxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSAtPSAxODtcbiAgICAgICAgICBzLnN0YWdlcy5jb2NvYSA9IE1hdGgubWluKDIsIHMuc3RhZ2VzLmNvY29hICsgMSkgYXMgMCB8IDEgfCAyO1xuICAgICAgICAgIHMuc292ZXJlaWduR3Jvd3RoID0gTWF0aC5taW4oMTAwLCBzLnNvdmVyZWlnbkdyb3d0aCArIDEyKTtcbiAgICAgICAgICByZXR1cm4gYENvY29hIEJlbHQgdXBncmFkZWQgdG8gU3RhZ2UgJHtzLnN0YWdlcy5jb2NvYSArIDF9ISArMTIgR3Jvd3RoYDtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29jb2FfY29vcCcsXG4gICAgICAgIGxhYmVsOiAnRmFybWVyIENvb3BlcmF0aXZlIFN1cHBvcnQnLFxuICAgICAgICBjb3N0OiA5LFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnK1x1MDBBMzRNIG5leHQgZXhwb3J0IHlpZWxkIFx1MjAyMiArNCBTb3ZlcmVpZ24gR3Jvd3RoJyxcbiAgICAgICAgY2FuUnVuOiAocykgPT4ge1xuICAgICAgICAgIGlmIChzLnVzZWRBY3Rpb25zVGhpc1Rlcm0uaW5jbHVkZXMoJ2NvY29hX2Nvb3AnKSkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdEb25lIHRoaXMgdGVybScgfTtcbiAgICAgICAgICBpZiAocy50cmVhc3VyeSA8IDkpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTmVlZCBcdTAwQTM5TScgfTtcbiAgICAgICAgICByZXR1cm4geyBvazogdHJ1ZSB9O1xuICAgICAgICB9LFxuICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5IC09IDk7XG4gICAgICAgICAgcy5zb3ZlcmVpZ25Hcm93dGggPSBNYXRoLm1pbigxMDAsIHMuc292ZXJlaWduR3Jvd3RoICsgNCk7XG4gICAgICAgICAgcy5jb2NvYVByaWNlID0gTWF0aC5taW4oMTQ1LCBzLmNvY29hUHJpY2UgKyA4KTtcbiAgICAgICAgICByZXR1cm4gJ0Nvb3BlcmF0aXZlIGhhcnZlc3QgZ3JhZGVkIHByZW1pdW0gKCs0IEdyb3d0aCkhJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICBwb3J0OiB7XG4gICAgaWQ6ICdwb3J0JyxcbiAgICBuYW1lOiAnVGVtYSAmIFRha29yYWRpIFBvcnRzJyxcbiAgICBzaG9ydE5hbWU6ICdDb2FzdGFsIFBvcnRzJyxcbiAgICB0ZXh0dXJlS2V5OiAnbm9kZV9wb3J0JyxcbiAgICBmcmFtZVNpemU6IDUxMixcbiAgICBtYXBYOiAwLjM4LFxuICAgIG1hcFk6IDAuODMsXG4gICAgc3RhZ2VOYW1lczogWydTdXJmYm9hdCAmIFRpbWJlciBKZXR0eScsICdEZWVwLVdhdGVyIENhcmdvIFF1YXknLCAnTW9kZXJuIFRlbWFcdTIwMTNUYWtvcmFkaSBIdWInXSxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdHaGFuYVx1MjAxOXMgQXRsYW50aWMgZ2F0ZXdheS4gRXhwYW5kaW5nIGRlZXAtd2F0ZXIgYmVydGhzIHJlbGlldmVzIFBvcnQgQm90dGxlbmVja3MgYW5kIG11bHRpcGxpZXMgZXhwb3J0ICYgdHJhZGUgcmV2ZW51ZXMuJyxcbiAgICBhY3Rpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncG9ydF91cGdyYWRlJyxcbiAgICAgICAgbGFiZWw6ICdFeHBhbmQgRGVlcC1XYXRlciBCZXJ0aHMnLFxuICAgICAgICBjb3N0OiAxNixcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJysyMCUgVHJhZGUgUmV2ZW51ZSBcdTIwMjIgQ2xlYXJzIEJvdHRsZW5lY2sgXHUyMDIyICsxMCBHcm93dGgnLFxuICAgICAgICBjYW5SdW46IChzKSA9PiB7XG4gICAgICAgICAgaWYgKHMuc3RhZ2VzLnBvcnQgPj0gMikgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdNYXggcG9ydCBjYXBhY2l0eScgfTtcbiAgICAgICAgICBpZiAocy51c2VkQWN0aW9uc1RoaXNUZXJtLmluY2x1ZGVzKCdwb3J0X3VwZ3JhZGUnKSkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdEb25lIHRoaXMgdGVybScgfTtcbiAgICAgICAgICBpZiAocy50cmVhc3VyeSA8IDE2KSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ05lZWQgXHUwMEEzMTZNJyB9O1xuICAgICAgICAgIHJldHVybiB7IG9rOiB0cnVlIH07XG4gICAgICAgIH0sXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gMTY7XG4gICAgICAgICAgcy5zdGFnZXMucG9ydCA9IE1hdGgubWluKDIsIHMuc3RhZ2VzLnBvcnQgKyAxKSBhcyAwIHwgMSB8IDI7XG4gICAgICAgICAgcy5wb3J0Qm90dGxlbmVjayA9IGZhbHNlO1xuICAgICAgICAgIHMuc292ZXJlaWduR3Jvd3RoID0gTWF0aC5taW4oMTAwLCBzLnNvdmVyZWlnbkdyb3d0aCArIDEwKTtcbiAgICAgICAgICByZXR1cm4gYFRlbWFcdTIwMTNUYWtvcmFkaSBQb3J0cyBleHBhbmRlZCB0byBTdGFnZSAke3Muc3RhZ2VzLnBvcnQgKyAxfSEgKzEwIEdyb3d0aGA7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3BvcnRfY2xlYXInLFxuICAgICAgICBsYWJlbDogJ0VtZXJnZW5jeSBIYXJib3IgU2hpZnQgJiBDcmFuZXMnLFxuICAgICAgICBjb3N0OiA3LFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnQ2xlYXJzIFBvcnQgQm90dGxlbmVjayBcdTIwMjIgK1x1MDBBMzVNIGltbWVkaWF0ZSBjdXN0b21zJyxcbiAgICAgICAgY2FuUnVuOiAocykgPT4ge1xuICAgICAgICAgIGlmICghcy5wb3J0Qm90dGxlbmVjaykgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdObyBib3R0bGVuZWNrIGFjdGl2ZScgfTtcbiAgICAgICAgICBpZiAocy51c2VkQWN0aW9uc1RoaXNUZXJtLmluY2x1ZGVzKCdwb3J0X2NsZWFyJykpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnRG9uZSB0aGlzIHRlcm0nIH07XG4gICAgICAgICAgaWYgKHMudHJlYXN1cnkgPCA3KSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ05lZWQgXHUwMEEzN00nIH07XG4gICAgICAgICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgICAgICAgfSxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSAtPSA3O1xuICAgICAgICAgIHMudHJlYXN1cnkgKz0gNTtcbiAgICAgICAgICBzLnBvcnRCb3R0bGVuZWNrID0gZmFsc2U7XG4gICAgICAgICAgcmV0dXJuICdQb3J0IGJvdHRsZW5lY2sgY2xlYXJlZCEgQ2FyZ28gbW92aW5nIHNtb290aGx5Lic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgc2Nob29sOiB7XG4gICAgaWQ6ICdzY2hvb2wnLFxuICAgIG5hbWU6ICdVbml2ZXJzYWwgUHJpbWFyeSBTY2hvb2xzJyxcbiAgICBzaG9ydE5hbWU6ICdTY2hvb2xzJyxcbiAgICB0ZXh0dXJlS2V5OiAnbm9kZV9zY2hvb2wnLFxuICAgIGZyYW1lU2l6ZTogNTEyLFxuICAgIG1hcFg6IDAuNTcsXG4gICAgbWFwWTogMC4zNCxcbiAgICBzdGFnZU5hbWVzOiBbJ0NvdXJ0eWFyZCBQcmltYXJ5IENsYXNzcm9vbXMnLCAnTmF0aW9uYWwgTW9kZXJuaXN0IFNjaG9vbHMnLCAnVW5pdmVyc2l0eSAmIFRlYWNoZXIgQ29sbGVnZSddLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1VuaXZlcnNhbCBmcmVlIGVkdWNhdGlvbiBwb3dlcnMgbG9uZy10ZXJtIEdoYW5haWFuIHNlbGYtcmVsaWFuY2UuIEV4cGFuZGluZyBlbnJvbGxtZW50IGluY3JlYXNlcyBUZWFjaGVyIERlbWFuZFx1MjAxNGZ1bmQgdGVhY2hlciB0cmFpbmluZyEnLFxuICAgIGFjdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzY2hvb2xfdXBncmFkZScsXG4gICAgICAgIGxhYmVsOiAnRXhwYW5kIE5hdGlvbmFsIFNjaG9vbCBOZXR3b3JrJyxcbiAgICAgICAgY29zdDogMTUsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICcrMjIlIExpdGVyYWN5IFx1MjAyMiArMTEgR3Jvd3RoIFx1MjAyMiAtMTQlIFRlYWNoZXIgU3VwcGx5JyxcbiAgICAgICAgY2FuUnVuOiAocykgPT4ge1xuICAgICAgICAgIGlmIChzLnN0YWdlcy5zY2hvb2wgPj0gMikgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdVbml2ZXJzaXR5IGNhbXB1cyBidWlsdCcgfTtcbiAgICAgICAgICBpZiAocy51c2VkQWN0aW9uc1RoaXNUZXJtLmluY2x1ZGVzKCdzY2hvb2xfdXBncmFkZScpKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0RvbmUgdGhpcyB0ZXJtJyB9O1xuICAgICAgICAgIGlmIChzLnRyZWFzdXJ5IDwgMTUpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTmVlZCBcdTAwQTMxNU0nIH07XG4gICAgICAgICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgICAgICAgfSxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSAtPSAxNTtcbiAgICAgICAgICBzLnN0YWdlcy5zY2hvb2wgPSBNYXRoLm1pbigyLCBzLnN0YWdlcy5zY2hvb2wgKyAxKSBhcyAwIHwgMSB8IDI7XG4gICAgICAgICAgcy5lZHVjYXRpb24gPSBNYXRoLm1pbigxMDAsIHMuZWR1Y2F0aW9uICsgMjIpO1xuICAgICAgICAgIHMudGVhY2hlclN1cHBseSA9IE1hdGgubWF4KDMwLCBzLnRlYWNoZXJTdXBwbHkgLSAxNCk7XG4gICAgICAgICAgcy5zb3ZlcmVpZ25Hcm93dGggPSBNYXRoLm1pbigxMDAsIHMuc292ZXJlaWduR3Jvd3RoICsgMTEpO1xuICAgICAgICAgIHJldHVybiBgU2Nob29scyBleHBhbmRlZCB0byBTdGFnZSAke3Muc3RhZ2VzLnNjaG9vbCArIDF9ISBXYXRjaCB0ZWFjaGVyIHN1cHBseS5gO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzY2hvb2xfdGVhY2hlcnMnLFxuICAgICAgICBsYWJlbDogJ1RyYWluICYgSGlyZSBOZXcgVGVhY2hlcnMnLFxuICAgICAgICBjb3N0OiA4LFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnKzIyJSBUZWFjaGVyIFN1cHBseSBcdTIwMjIgKzYlIExpdGVyYWN5IFx1MjAyMiArMyBHcm93dGgnLFxuICAgICAgICBjYW5SdW46IChzKSA9PiB7XG4gICAgICAgICAgaWYgKHMudGVhY2hlclN1cHBseSA+PSA5OCkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdUZWFjaGVycyBmdWxseSBzdGFmZmVkJyB9O1xuICAgICAgICAgIGlmIChzLnVzZWRBY3Rpb25zVGhpc1Rlcm0uaW5jbHVkZXMoJ3NjaG9vbF90ZWFjaGVycycpKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0RvbmUgdGhpcyB0ZXJtJyB9O1xuICAgICAgICAgIGlmIChzLnRyZWFzdXJ5IDwgOCkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdOZWVkIFx1MDBBMzhNJyB9O1xuICAgICAgICAgIHJldHVybiB7IG9rOiB0cnVlIH07XG4gICAgICAgIH0sXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gODtcbiAgICAgICAgICBzLnRlYWNoZXJTdXBwbHkgPSBNYXRoLm1pbigxMDAsIHMudGVhY2hlclN1cHBseSArIDIyKTtcbiAgICAgICAgICBzLmVkdWNhdGlvbiA9IE1hdGgubWluKDEwMCwgcy5lZHVjYXRpb24gKyA2KTtcbiAgICAgICAgICBzLnNvdmVyZWlnbkdyb3d0aCA9IE1hdGgubWluKDEwMCwgcy5zb3ZlcmVpZ25Hcm93dGggKyAzKTtcbiAgICAgICAgICByZXR1cm4gJ05ldyBHaGFuYWlhbiB0ZWFjaGVycyBncmFkdWF0ZWQgKCsyMiUgVGVhY2hlciBTdXBwbHkpISc7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgYWNjcmE6IHtcbiAgICBpZDogJ2FjY3JhJyxcbiAgICBuYW1lOiAnQWNjcmEgQ2FwaXRhbCAmIFN1bW1pdCBIYWxsJyxcbiAgICBzaG9ydE5hbWU6ICdBY2NyYSBTdW1taXQnLFxuICAgIHRleHR1cmVLZXk6ICdub2RlX2FjY3JhJyxcbiAgICBmcmFtZVNpemU6IDUxMixcbiAgICBtYXBYOiAwLjY4LFxuICAgIG1hcFk6IDAuNzksXG4gICAgc3RhZ2VOYW1lczogWydCbGFjayBTdGFyIEluZGVwZW5kZW5jZSBBcmNoJywgJ0NpdmljIEFzc2VtYmx5ICYgVHJhZGUgTWluaXN0cnknLCAnUGFuLUFmcmljYW4gU3VtbWl0IENvbXBsZXgnXSxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdIb3N0IFBhbi1BZnJpY2FuIHNvbGlkYXJpdHkgY29uZmVyZW5jZXMgYW5kIHN0ZWVyIEdoYW5hXHUyMDE5cyBOb24tQWxpZ25lZCBUcmFkZSBTdHJhdGVneVx1MjAxNGZvcmdpbmcgZXF1YWwgdGllcyB3aXRoIGJvdGggV2VzdGVybiAmIEVhc3Rlcm4gYmxvY3MuJyxcbiAgICBhY3Rpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYWNjcmFfc3VtbWl0JyxcbiAgICAgICAgbGFiZWw6ICdIb3N0IFBhbi1BZnJpY2FuIFNvbGlkYXJpdHkgU3VtbWl0JyxcbiAgICAgICAgY29zdDogMTQsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICdVcGdyYWRlcyBBY2NyYSBcdTIwMjIgKzEyIFNvdmVyZWlnbiBHcm93dGggXHUyMDIyIEJhbGFuY2VzIERpcGxvbWFjeScsXG4gICAgICAgIGNhblJ1bjogKHMpID0+IHtcbiAgICAgICAgICBpZiAocy51c2VkQWN0aW9uc1RoaXNUZXJtLmluY2x1ZGVzKCdhY2NyYV9zdW1taXQnKSkgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdEb25lIHRoaXMgdGVybScgfTtcbiAgICAgICAgICBpZiAocy50cmVhc3VyeSA8IDE0KSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ05lZWQgXHUwMEEzMTRNJyB9O1xuICAgICAgICAgIHJldHVybiB7IG9rOiB0cnVlIH07XG4gICAgICAgIH0sXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gMTQ7XG4gICAgICAgICAgcy5zdW1taXRzSG9zdGVkICs9IDE7XG4gICAgICAgICAgaWYgKHMuc3RhZ2VzLmFjY3JhIDwgMikge1xuICAgICAgICAgICAgcy5zdGFnZXMuYWNjcmEgPSBNYXRoLm1pbigyLCBzLnN0YWdlcy5hY2NyYSArIDEpIGFzIDAgfCAxIHwgMjtcbiAgICAgICAgICB9XG4gICAgICAgICAgcy5zb3ZlcmVpZ25Hcm93dGggPSBNYXRoLm1pbigxMDAsIHMuc292ZXJlaWduR3Jvd3RoICsgMTIpO1xuICAgICAgICAgIC8vIFB1bGxzIGFsaWdubWVudCBnZW50bHkgdG93YXJkIDAgKG5vbi1hbGlnbmVkIGNlbnRlcilcbiAgICAgICAgICBpZiAocy5hbGlnbm1lbnQgPiAwKSBzLmFsaWdubWVudCA9IE1hdGgubWF4KDAsIHMuYWxpZ25tZW50IC0gOCk7XG4gICAgICAgICAgZWxzZSBpZiAocy5hbGlnbm1lbnQgPCAwKSBzLmFsaWdubWVudCA9IE1hdGgubWluKDAsIHMuYWxpZ25tZW50ICsgOCk7XG4gICAgICAgICAgcmV0dXJuICdQYW4tQWZyaWNhbiBTdW1taXQgaW4gQWNjcmEgYXBwbGF1ZGVkIGFjcm9zcyB0aGUgY29udGluZW50ISArMTIgR3Jvd3RoJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYWNjcmFfcmVwYXlfZGVidCcsXG4gICAgICAgIGxhYmVsOiAnUmV0aXJlIEZvcmVpZ24gRGVidCBUcmFuY2hlJyxcbiAgICAgICAgY29zdDogMTIsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICctMTQgRm9yZWlnbiBEZWJ0IFx1MjAyMiArMyBTb3ZlcmVpZ24gR3Jvd3RoJyxcbiAgICAgICAgY2FuUnVuOiAocykgPT4ge1xuICAgICAgICAgIGlmIChzLmZvcmVpZ25EZWJ0IDw9IDApIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnWmVybyBmb3JlaWduIGRlYnQnIH07XG4gICAgICAgICAgaWYgKHMudXNlZEFjdGlvbnNUaGlzVGVybS5pbmNsdWRlcygnYWNjcmFfcmVwYXlfZGVidCcpKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0RvbmUgdGhpcyB0ZXJtJyB9O1xuICAgICAgICAgIGlmIChzLnRyZWFzdXJ5IDwgMTIpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnTmVlZCBcdTAwQTMxMk0nIH07XG4gICAgICAgICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgICAgICAgfSxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSAtPSAxMjtcbiAgICAgICAgICBzLmZvcmVpZ25EZWJ0ID0gTWF0aC5tYXgoMCwgcy5mb3JlaWduRGVidCAtIDE0KTtcbiAgICAgICAgICBzLnNvdmVyZWlnbkdyb3d0aCA9IE1hdGgubWluKDEwMCwgcy5zb3ZlcmVpZ25Hcm93dGggKyAzKTtcbiAgICAgICAgICByZXR1cm4gJ0ZvcmVpZ24gZGVidCB0cmFuY2hlIHJldGlyZWQgKC0xNCBEZWJ0LCArMyBHcm93dGgpISc7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2FjY3JhX25vbmFsaWduZWRfZW52b3knLFxuICAgICAgICBsYWJlbDogJ05vbi1BbGlnbmVkIFRyYWRlIE1pc3Npb24nLFxuICAgICAgICBjb3N0OiA2LFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnUmUtY2VudGVycyBXZXN0XHUyMTk0RWFzdCBUcmFkZSBcdTIwMjIgK1x1MDBBMzlNIEVxdWFsIFRyYWRlIFBhY3QnLFxuICAgICAgICBjYW5SdW46IChzKSA9PiB7XG4gICAgICAgICAgaWYgKHMudXNlZEFjdGlvbnNUaGlzVGVybS5pbmNsdWRlcygnYWNjcmFfbm9uYWxpZ25lZF9lbnZveScpKSByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0RvbmUgdGhpcyB0ZXJtJyB9O1xuICAgICAgICAgIGlmIChzLnRyZWFzdXJ5IDwgNikgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdOZWVkIFx1MDBBMzZNJyB9O1xuICAgICAgICAgIHJldHVybiB7IG9rOiB0cnVlIH07XG4gICAgICAgIH0sXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gNjtcbiAgICAgICAgICBzLnRyZWFzdXJ5ICs9IDk7XG4gICAgICAgICAgaWYgKHMuYWxpZ25tZW50ID4gMCkgcy5hbGlnbm1lbnQgPSBNYXRoLm1heCgwLCBzLmFsaWdubWVudCAtIDE0KTtcbiAgICAgICAgICBlbHNlIGlmIChzLmFsaWdubWVudCA8IDApIHMuYWxpZ25tZW50ID0gTWF0aC5taW4oMCwgcy5hbGlnbm1lbnQgKyAxNCk7XG4gICAgICAgICAgcy5zb3ZlcmVpZ25Hcm93dGggPSBNYXRoLm1pbigxMDAsIHMuc292ZXJlaWduR3Jvd3RoICsgMik7XG4gICAgICAgICAgcmV0dXJuICdFcXVhbCBXZXN0ICYgRWFzdCB0cmFkZSBwYWN0IHNpZ25lZCAoK1x1MDBBMzNNIG5ldCwgQmFsYW5jZWQpISc7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgRFlOQU1JQ19FVkVOVFM6IEdhbWVFdmVudFtdID0gW1xuICB7XG4gICAgaWQ6ICdjb2NvYV9jcmFzaCcsXG4gICAga2lja2VyOiAnR2xvYmFsIENvbW1vZGl0eSBBbGVydCcsXG4gICAgdGl0bGU6ICdTdWRkZW4gRHJvcCBpbiBHbG9iYWwgQ29jb2EgRGVtYW5kJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdTcGVjdWxhdG9ycyBpbiBMb25kb24gYW5kIE5ldyBZb3JrIGhhdmUgZHJpdmVuIHJhdyBjb2NvYSBiZWFuIHByaWNlcyBkb3duIHNoYXJwbHkuIFJlZ2lvbnMgcmVseWluZyBzb2xlbHkgb24gcmF3IGV4cG9ydHMgZmFjZSBhIHJldmVudWUgc3F1ZWV6ZS4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdidWZmZXJfZnVuZCcsXG4gICAgICAgIGxhYmVsOiAnQWN0aXZhdGUgQ29jb2EgU3RhYmlsaXphdGlvbiBSZXNlcnZlJyxcbiAgICAgICAgZWZmZWN0VGV4dDogJy1cdTAwQTM4TSBUcmVhc3VyeSBcdTIwMjIgQ3VzaGlvbnMgcHJpY2UgZHJvcCAoLTE0IGluZGV4IGluc3RlYWQgb2YgLTI4KSBcdTIwMjIgKzMgR3Jvd3RoJyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSAtPSA4O1xuICAgICAgICAgIHMuY29jb2FQcmljZSA9IE1hdGgubWF4KDU1LCBzLmNvY29hUHJpY2UgLSAxNCk7XG4gICAgICAgICAgcy5zb3ZlcmVpZ25Hcm93dGggPSBNYXRoLm1pbigxMDAsIHMuc292ZXJlaWduR3Jvd3RoICsgMyk7XG4gICAgICAgICAgcmV0dXJuICdTdGFiaWxpemF0aW9uIHJlc2VydmUgcHJvdGVjdGVkIGZhcm1lcnMgZHVyaW5nIGNvY29hIHNsdW1wLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3JpZGVfbWFya2V0JyxcbiAgICAgICAgbGFiZWw6ICdBYnNvcmIgT3Blbi1NYXJrZXQgQ3Jhc2gnLFxuICAgICAgICBlZmZlY3RUZXh0OiAnR2xvYmFsIENvY29hIFByaWNlIC0yOCBcdTIwMjIgVmFsdWUtYWRkZWQgZmFjdG9yaWVzIHN0aWxsIHBheSBmdWxsIHlpZWxkJyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy5jb2NvYVByaWNlID0gTWF0aC5tYXgoNTUsIHMuY29jb2FQcmljZSAtIDI4KTtcbiAgICAgICAgICByZXR1cm4gJ0dsb2JhbCBjb2NvYSBwcmljZXMgdHVtYmxlZFx1MjAxNGRvbWVzdGljIHByb2Nlc3NpbmcgaXMga2V5ISc7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3ZvbHRhX2Ryb3VnaHQnLFxuICAgIGtpY2tlcjogJ1ZvbHRhIEJhc2luIFdlYXRoZXIgRGlzcGF0Y2gnLFxuICAgIHRpdGxlOiAnU2V2ZXJlIEhhcm1hdHRhbiBEcm91Z2h0IExvd2VycyBWb2x0YSBSaXZlcicsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnUHJvbG9uZ2VkIGRyeSB3aW5kcyBmcm9tIHRoZSBub3J0aCBoYXZlIGxvd2VyZWQgdHJpYnV0YXJ5IGluZmxvd3MgaW50byB0aGUgVm9sdGEgYmFzaW4sIHRocmVhdGVuaW5nIEFrb3NvbWJvIGh5ZHJvZWxlY3RyaWMgZ2VuZXJhdGlvbi4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyYXRpb25fd2F0ZXInLFxuICAgICAgICBsYWJlbDogJ0Z1bmQgVXBzdHJlYW0gQ29uc2VydmF0aW9uICYgU2x1aWNlcycsXG4gICAgICAgIGVmZmVjdFRleHQ6ICctXHUwMEEzOU0gVHJlYXN1cnkgXHUyMDIyIFdhdGVyIGRyb3BzIG9ubHkgLTglIGluc3RlYWQgb2YgLTI0JScsXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gOTtcbiAgICAgICAgICBzLnZvbHRhV2F0ZXIgPSBNYXRoLm1heCgzMCwgcy52b2x0YVdhdGVyIC0gOCk7XG4gICAgICAgICAgcy5lbGVjdHJpY2l0eSA9IGNvbXB1dGVFbGVjdHJpY2l0eShzKTtcbiAgICAgICAgICByZXR1cm4gJ1dhdGVyc2hlZCBjb25zZXJ2YXRpb24gY3VzaGlvbmVkIHRoZSBWb2x0YSBkcm91Z2h0Lic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2FjY2VwdF9kcm91Z2h0JyxcbiAgICAgICAgbGFiZWw6ICdSZWR1Y2UgVHVyYmluZSBGbG93IFRlbXBvcmFyaWx5JyxcbiAgICAgICAgZWZmZWN0VGV4dDogJ1ZvbHRhIFdhdGVyIC0yNCUgXHUyMDIyIFByZXNlcnZlcyBUcmVhc3VyeScsXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudm9sdGFXYXRlciA9IE1hdGgubWF4KDMwLCBzLnZvbHRhV2F0ZXIgLSAyNCk7XG4gICAgICAgICAgcy5lbGVjdHJpY2l0eSA9IGNvbXB1dGVFbGVjdHJpY2l0eShzKTtcbiAgICAgICAgICByZXR1cm4gJ1ZvbHRhIHdhdGVyIGxldmVscyBkcm9wcGVkIHNoYXJwbHlcdTIwMTRNVyBvdXRwdXQgcmVkdWNlZC4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbnJvbGxtZW50X3N1cmdlJyxcbiAgICBraWNrZXI6ICdNaW5pc3RyeSBvZiBFZHVjYXRpb24gQnVsbGV0aW4nLFxuICAgIHRpdGxlOiAnSGlzdG9yaWMgUHJpbWFyeSBTY2hvb2wgRW5yb2xsbWVudCBTdXJnZScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRmFtaWxpZXMgYWNyb3NzIEFzaGFudGksIE5vcnRoZXJuLCBhbmQgQ29hc3RhbCByZWdpb25zIGFyZSBlbnJvbGxpbmcgY2hpbGRyZW4gaW4gcmVjb3JkIG51bWJlcnMuIENsYXNzcm9vbXMgdXJnZW50bHkgbmVlZCB0cmFpbmVkIHRlYWNoZXJzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2VtZXJnZW5jeV9jb2xsZWdlJyxcbiAgICAgICAgbGFiZWw6ICdMYXVuY2ggRmFzdC1UcmFjayBUZWFjaGVyIENvbGxlZ2VzJyxcbiAgICAgICAgZWZmZWN0VGV4dDogJy1cdTAwQTMxME0gVHJlYXN1cnkgXHUyMDIyICsxMCUgTGl0ZXJhY3kgXHUyMDIyICsxMiUgVGVhY2hlciBTdXBwbHkgXHUyMDIyICs1IEdyb3d0aCcsXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gMTA7XG4gICAgICAgICAgcy5lZHVjYXRpb24gPSBNYXRoLm1pbigxMDAsIHMuZWR1Y2F0aW9uICsgMTApO1xuICAgICAgICAgIHMudGVhY2hlclN1cHBseSA9IE1hdGgubWluKDEwMCwgcy50ZWFjaGVyU3VwcGx5ICsgMTIpO1xuICAgICAgICAgIHMuc292ZXJlaWduR3Jvd3RoID0gTWF0aC5taW4oMTAwLCBzLnNvdmVyZWlnbkdyb3d0aCArIDUpO1xuICAgICAgICAgIHJldHVybiAnRmFzdC10cmFjayBjb2xsZWdlcyBtZXQgdGhlIGVucm9sbG1lbnQgc3VyZ2UgKCs1IEdyb3d0aCkhJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZG91YmxlX3NoaWZ0cycsXG4gICAgICAgIGxhYmVsOiAnUnVuIERvdWJsZS1TaGlmdCBDbGFzc3Jvb21zJyxcbiAgICAgICAgZWZmZWN0VGV4dDogJys4JSBMaXRlcmFjeSBcdTIwMjIgLTE4JSBUZWFjaGVyIFN1cHBseSAob3ZlcmNyb3dkaW5nIHJpc2spJyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy5lZHVjYXRpb24gPSBNYXRoLm1pbigxMDAsIHMuZWR1Y2F0aW9uICsgOCk7XG4gICAgICAgICAgcy50ZWFjaGVyU3VwcGx5ID0gTWF0aC5tYXgoMjUsIHMudGVhY2hlclN1cHBseSAtIDE4KTtcbiAgICAgICAgICByZXR1cm4gJ0RvdWJsZSBzaGlmdHMga2VwdCBkb29ycyBvcGVuLCBidXQgdGVhY2hlcnMgYXJlIHN0cmV0Y2hlZCB0aGluLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BvcnRfYm90dGxlbmVjaycsXG4gICAga2lja2VyOiAnVGVtYVx1MjAxM1Rha29yYWRpIE1hcml0aW1lIE5vdGljZScsXG4gICAgdGl0bGU6ICdDb2FzdGFsIFBvcnQgQm90dGxlbmVjayBEZWxheXMgRXhwb3J0cycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnVGltYmVyLCBiYXV4aXRlLCBhbmQgY29jb2EgZnJlaWdodGVycyBhcmUgcXVldWluZyBvdXRzaWRlIHRoZSBicmVha3dhdGVyIGR1ZSB0byBsaW1pdGVkIGRlZXAtd2F0ZXIgYmVydGhzIGFuZCBjcmFuZSBjYXBhY2l0eS4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICduaWdodF9zaGlmdHMnLFxuICAgICAgICBsYWJlbDogJ0F1dGhvcml6ZSAyNC1Ib3VyIEhhcmJvciBTaGlmdHMnLFxuICAgICAgICBlZmZlY3RUZXh0OiAnLVx1MDBBMzdNIFRyZWFzdXJ5IFx1MjAyMiBQcmV2ZW50cyBCb3R0bGVuZWNrIFx1MjAyMiArMyBHcm93dGgnLFxuICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5IC09IDc7XG4gICAgICAgICAgcy5wb3J0Qm90dGxlbmVjayA9IGZhbHNlO1xuICAgICAgICAgIHMuc292ZXJlaWduR3Jvd3RoID0gTWF0aC5taW4oMTAwLCBzLnNvdmVyZWlnbkdyb3d0aCArIDMpO1xuICAgICAgICAgIHJldHVybiAnUm91bmQtdGhlLWNsb2NrIGRvY2t3b3JrZXJzIGNsZWFyZWQgdGhlIGhhcmJvciBiYWNrbG9nISc7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2RlbGF5X2JlcnRocycsXG4gICAgICAgIGxhYmVsOiAnUXVldWUgRnJlaWdodGVycyBPZmZzaG9yZScsXG4gICAgICAgIGVmZmVjdFRleHQ6ICdQb3J0IEJvdHRsZW5lY2sgYWN0aXZlICgtMjUlIGV4cG9ydCBpbmNvbWUgdW50aWwgY2xlYXJlZCknLFxuICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICBzLnBvcnRCb3R0bGVuZWNrID0gdHJ1ZTtcbiAgICAgICAgICByZXR1cm4gJ1BvcnQgYm90dGxlbmVjayBhY3RpdmVcdTIwMTRjbGVhciBvciBleHBhbmQgVGVtYS9UYWtvcmFkaSBQb3J0cy4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICd3ZXN0ZXJuX2Vudm95JyxcbiAgICBraWNrZXI6ICdEaXBsb21hdGljIENhYmxlIFx1MjAyMiBOb24tQWxpZ25lZCBEZXNrJyxcbiAgICB0aXRsZTogJ1dlc3Rlcm4gSW5kdXN0cmlhbCBDcmVkaXQgT2ZmZXInLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1dlc3Rlcm4gdHJhZGUgZW52b3lzIG9mZmVyIGltbWVkaWF0ZSBtYWNoaW5lcnkgY3JlZGl0cyBmb3IgcG9ydCBjcmFuZXMgYW5kIGRhbSBzdGVlbCwgYnV0IGxlYW5pbmcgdG9vIGZhciBXZXN0IG1heSB1cHNldCBub24tYWxpZ25lZCB0cmFkZSBzeW1tZXRyeS4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhY2NlcHRfd2VzdCcsXG4gICAgICAgIGxhYmVsOiAnQWNjZXB0IFdlc3Rlcm4gQ3JlZGl0IFBhY2thZ2UnLFxuICAgICAgICBlZmZlY3RUZXh0OiAnK1x1MDBBMzE2TSBUcmVhc3VyeSBcdTIwMjIgKzEwIEZvcmVpZ24gRGVidCBcdTIwMjIgU2hpZnRzIEFsaWdubWVudCAtMTYgKFdlc3QpJyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSArPSAxNjtcbiAgICAgICAgICBzLmZvcmVpZ25EZWJ0ID0gTWF0aC5taW4oMTAwLCBzLmZvcmVpZ25EZWJ0ICsgMTApO1xuICAgICAgICAgIHMuYWxpZ25tZW50ID0gTWF0aC5tYXgoLTUwLCBzLmFsaWdubWVudCAtIDE2KTtcbiAgICAgICAgICByZXR1cm4gJ1dlc3Rlcm4gbWFjaGluZXJ5IGNyZWRpdCBzaWduZWQgKEFsaWdubWVudCBzaGlmdGVkIFdlc3QpLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2VxdWFsX3Rlcm1zX3dlc3QnLFxuICAgICAgICBsYWJlbDogJ0luc2lzdCBvbiBTb3ZlcmVpZ24gTm9uLUFsaWduZWQgVGVybXMnLFxuICAgICAgICBlZmZlY3RUZXh0OiAnK1x1MDBBMzZNIENhc2ggVHJhZGUgXHUyMDIyIFplcm8gRGVidCBcdTIwMjIgS2VlcHMgQmFsYW5jZSBDZW50ZXJlZCBcdTIwMjIgKzQgR3Jvd3RoJyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSArPSA2O1xuICAgICAgICAgIHMuc292ZXJlaWduR3Jvd3RoID0gTWF0aC5taW4oMTAwLCBzLnNvdmVyZWlnbkdyb3d0aCArIDQpO1xuICAgICAgICAgIHJldHVybiAnTm9uLWFsaWduZWQgdGVybXMgdXBoZWxkICgrXHUwMEEzNk0sICs0IEdyb3d0aCkhJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZWFzdGVybl9lbnZveScsXG4gICAga2lja2VyOiAnRGlwbG9tYXRpYyBDYWJsZSBcdTIwMjIgTm9uLUFsaWduZWQgRGVzaycsXG4gICAgdGl0bGU6ICdFYXN0ZXJuIEJsb2MgVGVjaG5pY2FsICYgQmFydGVyIERlbGVnYXRpb24nLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0Vhc3Rlcm4gYmxvYyBlbmdpbmVlcnMgcHJvcG9zZSBiYXJ0ZXJpbmcgY29jb2Egc2hpcG1lbnRzIGZvciBoeWRyb2VsZWN0cmljIHR1cmJpbmVzIGFuZCB0cmFjdG9ycy4gUGFpcmluZyB0aGlzIHdpdGggV2VzdGVybiB0cmFkZSBwcmVzZXJ2ZXMgbm9uLWFsaWdubWVudC4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhY2NlcHRfZWFzdCcsXG4gICAgICAgIGxhYmVsOiAnU2lnbiBUZWNobmljYWwgQmFydGVyIEFncmVlbWVudCcsXG4gICAgICAgIGVmZmVjdFRleHQ6ICcrXHUwMEEzMTRNIFRyZWFzdXJ5IFx1MjAyMiArNiBGb3JlaWduIERlYnQgXHUyMDIyIFNoaWZ0cyBBbGlnbm1lbnQgKzE2IChFYXN0KScsXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgKz0gMTQ7XG4gICAgICAgICAgcy5mb3JlaWduRGVidCA9IE1hdGgubWluKDEwMCwgcy5mb3JlaWduRGVidCArIDYpO1xuICAgICAgICAgIHMuYWxpZ25tZW50ID0gTWF0aC5taW4oNTAsIHMuYWxpZ25tZW50ICsgMTYpO1xuICAgICAgICAgIHJldHVybiAnRWFzdGVybiBiYXJ0ZXIgYWdyZWVtZW50IHNpZ25lZCAoQWxpZ25tZW50IHNoaWZ0ZWQgRWFzdCkuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnc3R1ZGVudF9leGNoYW5nZScsXG4gICAgICAgIGxhYmVsOiAnTmVnb3RpYXRlIEVuZ2luZWVyaW5nIFNjaG9sYXJzaGlwcyBJbnN0ZWFkJyxcbiAgICAgICAgZWZmZWN0VGV4dDogJys4JSBMaXRlcmFjeSBcdTIwMjIgKzYlIFRlYWNoZXIgU3VwcGx5IFx1MjAyMiBLZWVwcyBCYWxhbmNlIENlbnRlcmVkJyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy5lZHVjYXRpb24gPSBNYXRoLm1pbigxMDAsIHMuZWR1Y2F0aW9uICsgOCk7XG4gICAgICAgICAgcy50ZWFjaGVyU3VwcGx5ID0gTWF0aC5taW4oMTAwLCBzLnRlYWNoZXJTdXBwbHkgKyA2KTtcbiAgICAgICAgICBzLnNvdmVyZWlnbkdyb3d0aCA9IE1hdGgubWluKDEwMCwgcy5zb3ZlcmVpZ25Hcm93dGggKyA0KTtcbiAgICAgICAgICByZXR1cm4gJ0doYW5haWFuIGVuZ2luZWVyaW5nIHNjaG9sYXJzIGRlcGFydCBmb3IgdGVjaG5pY2FsIHRyYWluaW5nISc7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2VuZXJneV9icmVha3Rocm91Z2gnLFxuICAgIGtpY2tlcjogJ1ZvbHRhIEVuZ2luZWVyaW5nIENvcnBzJyxcbiAgICB0aXRsZTogJ0h5ZHJvZWxlY3RyaWMgRWZmaWNpZW5jeSBCcmVha3Rocm91Z2gnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0doYW5haWFuIGNpdmlsIGVuZ2luZWVycyBoYXZlIGRlc2lnbmVkIGltcHJvdmVkIHBlbnN0b2NrIGludGFrZSBnZW9tZXRyeSB0aGF0IGV4dHJhY3RzIG1vcmUgbWVnYXdhdHRzIHBlciBjdWJpYyBtZXRlciBvZiBWb2x0YSByaXZlciBmbG93LicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2RlcGxveV90dXJiaW5lcycsXG4gICAgICAgIGxhYmVsOiAnUmV0cm9maXQgVHVyYmluZXMgTmF0aW9ud2lkZScsXG4gICAgICAgIGVmZmVjdFRleHQ6ICctXHUwMEEzNk0gVHJlYXN1cnkgXHUyMDIyICsyMCUgcGVybWFuZW50IE1XIGVmZmljaWVuY3kgXHUyMDIyICs2IEdyb3d0aCcsXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gNjtcbiAgICAgICAgICBzLmVuZXJneUVmZmljaWVuY3lCb251cyArPSAwLjI7XG4gICAgICAgICAgcy5lbGVjdHJpY2l0eSA9IGNvbXB1dGVFbGVjdHJpY2l0eShzKTtcbiAgICAgICAgICBzLnNvdmVyZWlnbkdyb3d0aCA9IE1hdGgubWluKDEwMCwgcy5zb3ZlcmVpZ25Hcm93dGggKyA2KTtcbiAgICAgICAgICByZXR1cm4gJ1R1cmJpbmUgZWZmaWNpZW5jeSBib29zdGVkICsyMCUgcGVybWFuZW50bHkgKCs2IEdyb3d0aCkhJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncHVibGlzaF9ibHVlcHJpbnQnLFxuICAgICAgICBsYWJlbDogJ1NoYXJlIEJsdWVwcmludCBBY3Jvc3MgV2VzdCBBZnJpY2EnLFxuICAgICAgICBlZmZlY3RUZXh0OiAnKzEwJSBNVyBlZmZpY2llbmN5IFx1MjAyMiArOCBTb3ZlcmVpZ24gR3Jvd3RoIFx1MjAyMiBGcmVlJyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy5lbmVyZ3lFZmZpY2llbmN5Qm9udXMgKz0gMC4xO1xuICAgICAgICAgIHMuZWxlY3RyaWNpdHkgPSBjb21wdXRlRWxlY3RyaWNpdHkocyk7XG4gICAgICAgICAgcy5zb3ZlcmVpZ25Hcm93dGggPSBNYXRoLm1pbigxMDAsIHMuc292ZXJlaWduR3Jvd3RoICsgOCk7XG4gICAgICAgICAgcmV0dXJuICdXZXN0IEFmcmljYW4gZW5naW5lZXJpbmcgcGFydG5lcnNoaXAgYWNjbGFpbWVkICgrOCBHcm93dGgpISc7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2p1YmlsZWVfYnVkZ2V0JyxcbiAgICBraWNrZXI6ICdBY2NyYSBUcmVhc3VyeSBSZXZpZXcnLFxuICAgIHRpdGxlOiAnSW5kZXBlbmRlbmNlIEp1YmlsZWUgQnVkZ2V0IFN0cmV0Y2gnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0NpdmljIGNlbGVicmF0aW9ucywgcmVnaW9uYWwgcm9hZCBsaW5rcywgYW5kIG5ldyBwdWJsaWMgY2xpbmljcyBhcmUgc3RyZXRjaGluZyB0aGUgbmF0aW9uYWwgYnVkZ2V0IGFoZWFkIG9mIG5leHQgcXVhcnRlclx1MjAxOXMgY29jb2EgcmVjZWlwdHMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY2l2aWNfYm9uZHMnLFxuICAgICAgICBsYWJlbDogJ0lzc3VlIERvbWVzdGljIEJsYWNrIFN0YXIgU2F2aW5ncyBCb25kcycsXG4gICAgICAgIGVmZmVjdFRleHQ6ICcrXHUwMEEzMTJNIFRyZWFzdXJ5IFx1MjAyMiBaZXJvIEZvcmVpZ24gRGVidCBcdTIwMjIgKzQgU292ZXJlaWduIEdyb3d0aCcsXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgKz0gMTI7XG4gICAgICAgICAgcy5zb3ZlcmVpZ25Hcm93dGggPSBNYXRoLm1pbigxMDAsIHMuc292ZXJlaWduR3Jvd3RoICsgNCk7XG4gICAgICAgICAgcmV0dXJuICdDaXRpemVucyBzdWJzY3JpYmVkIHRvIEJsYWNrIFN0YXIgQm9uZHMgKCtcdTAwQTMxMk0sIDAgRm9yZWlnbiBEZWJ0KSEnO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0cmltX2p1YmlsZWUnLFxuICAgICAgICBsYWJlbDogJ1N0cmVhbWxpbmUgTWluaXN0cmllcyAmIFRyaW0gT3ZlcmhlYWQnLFxuICAgICAgICBlZmZlY3RUZXh0OiAnK1x1MDBBMzhNIFRyZWFzdXJ5IFx1MjAyMiAtNSBGb3JlaWduIERlYnQnLFxuICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5ICs9IDg7XG4gICAgICAgICAgcy5mb3JlaWduRGVidCA9IE1hdGgubWF4KDAsIHMuZm9yZWlnbkRlYnQgLSA1KTtcbiAgICAgICAgICByZXR1cm4gJ0Zpc2NhbCBkaXNjaXBsaW5lIHN0cmVuZ3RoZW5lZCB0aGUgdHJlYXN1cnkgKCtcdTAwQTM4TSwgLTUgRGVidCkuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAncGFuX2FmcmljYW5fY29uZ3Jlc3MnLFxuICAgIGtpY2tlcjogJ0FjY3JhIFN1bW1pdCBIYWxsJyxcbiAgICB0aXRsZTogJ1Bhbi1BZnJpY2FuIFNvbGlkYXJpdHkgQ29uZmVyZW5jZScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRGVsZWdhdGVzIGZyb20gYWNyb3NzIG5ld2x5IGRlY29sb25pemluZyBBZnJpY2EgZ2F0aGVyIGluIEFjY3JhIHRvIGZvcmdlIGNvbnRpbmVudGFsIHJhaWwsIHJhZGlvLCBhbmQgbXV0dWFsIHRyYWRlIHNvbGlkYXJpdHkuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnaG9zdF9ncmFuZCcsXG4gICAgICAgIGxhYmVsOiAnSG9zdCBGdWxsIENvbnRpbmVudGFsIFNvbGlkYXJpdHkgRm9ydW0nLFxuICAgICAgICBlZmZlY3RUZXh0OiAnLVx1MDBBMzEwTSBUcmVhc3VyeSBcdTIwMjIgKzEyIFNvdmVyZWlnbiBHcm93dGggXHUyMDIyIENlbnRlcnMgTm9uLUFsaWduZWQgQmFsYW5jZScsXG4gICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gMTA7XG4gICAgICAgICAgcy5zdW1taXRzSG9zdGVkICs9IDE7XG4gICAgICAgICAgcy5zb3ZlcmVpZ25Hcm93dGggPSBNYXRoLm1pbigxMDAsIHMuc292ZXJlaWduR3Jvd3RoICsgMTIpO1xuICAgICAgICAgIHMuYWxpZ25tZW50ID0gTWF0aC5yb3VuZChzLmFsaWdubWVudCAqIDAuNSk7XG4gICAgICAgICAgcmV0dXJuICdBY2NyYSBTdW1taXQgaW5zcGlyZWQgY29udGluZW50YWwgdW5pdHkgKCsxMiBHcm93dGgpISc7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3RyYWRlX2NoYXJ0ZXInLFxuICAgICAgICBsYWJlbDogJ0ZvY3VzIG9uIFdlc3QgQWZyaWNhbiBDdXN0b21zIENoYXJ0ZXInLFxuICAgICAgICBlZmZlY3RUZXh0OiAnK1x1MDBBMzdNIFRyZWFzdXJ5IFx1MjAyMiArNiBTb3ZlcmVpZ24gR3Jvd3RoJyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSArPSA3O1xuICAgICAgICAgIHMuc292ZXJlaWduR3Jvd3RoID0gTWF0aC5taW4oMTAwLCBzLnNvdmVyZWlnbkdyb3d0aCArIDYpO1xuICAgICAgICAgIHJldHVybiAnUmVnaW9uYWwgdHJhZGUgY2hhcnRlciBib29zdGVkIGN1c3RvbXMgKCtcdTAwQTM3TSwgKzYgR3Jvd3RoKSEnO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtb25zb29uX3JlcGxlbmlzaCcsXG4gICAga2lja2VyOiAnVm9sdGEgUml2ZXIgQXV0aG9yaXR5JyxcbiAgICB0aXRsZTogJ0FidW5kYW50IFNlYXNvbmFsIFJhaW5zIEZpbGwgdGhlIFZvbHRhJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdTdHJvbmcgZXF1YXRvcmlhbCByYWlucyBoYXZlIHJlcGxlbmlzaGVkIHRoZSBWb2x0YSB0cmlidXRhcmllcywgY3JlYXRpbmcgaWRlYWwgY29uZGl0aW9ucyBmb3IgaHlkcm9lbGVjdHJpYyBnZW5lcmF0aW9uIGFuZCBjb2NvYSBmbG93ZXJpbmcuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc3RvcmVfcmVzZXJ2b2lyJyxcbiAgICAgICAgbGFiZWw6ICdNYXhpbWl6ZSBBa29zb21ibyBSZXNlcnZvaXIgU3RvcmFnZScsXG4gICAgICAgIGVmZmVjdFRleHQ6ICcrMjIlIFZvbHRhIFdhdGVyIFx1MjAyMiArNCBTb3ZlcmVpZ24gR3Jvd3RoJyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy52b2x0YVdhdGVyID0gTWF0aC5taW4oMTAwLCBzLnZvbHRhV2F0ZXIgKyAyMik7XG4gICAgICAgICAgcy5lbGVjdHJpY2l0eSA9IGNvbXB1dGVFbGVjdHJpY2l0eShzKTtcbiAgICAgICAgICBzLnNvdmVyZWlnbkdyb3d0aCA9IE1hdGgubWluKDEwMCwgcy5zb3ZlcmVpZ25Hcm93dGggKyA0KTtcbiAgICAgICAgICByZXR1cm4gJ0Frb3NvbWJvIHJlc2Vydm9pciByZXBsZW5pc2hlZCAoKzIyJSBWb2x0YSBXYXRlcikhJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnaXJyaWdhdGVfY29jb2EnLFxuICAgICAgICBsYWJlbDogJ0NoYW5uZWwgUnVub2ZmIHRvIENvY29hICYgRm9vZCBGYXJtcycsXG4gICAgICAgIGVmZmVjdFRleHQ6ICcrMTAlIFZvbHRhIFdhdGVyIFx1MjAyMiArXHUwMEEzMTBNIEJ1bXBlciBIYXJ2ZXN0JyxcbiAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgcy52b2x0YVdhdGVyID0gTWF0aC5taW4oMTAwLCBzLnZvbHRhV2F0ZXIgKyAxMCk7XG4gICAgICAgICAgcy5lbGVjdHJpY2l0eSA9IGNvbXB1dGVFbGVjdHJpY2l0eShzKTtcbiAgICAgICAgICBzLnRyZWFzdXJ5ICs9IDEwO1xuICAgICAgICAgIHJldHVybiAnQnVtcGVyIGhhcnZlc3QgZGVsaXZlcmVkICtcdTAwQTMxME0gdG8gdGhlIHRyZWFzdXJ5ISc7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBjb21wdXRlRWxlY3RyaWNpdHksXG4gIERZTkFNSUNfRVZFTlRTLFxuICBpc05vbkFsaWduZWRCYWxhbmNlZCxcbiAgUkVHSU9OUyxcbn0gZnJvbSAnLi4vZGF0YS9nYW1lRGF0YSc7XG5pbXBvcnQgdHlwZSB7IEdhbWVFdmVudCwgTm9kZUlkLCBTaW1TdGF0ZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBFbmdpbmVFdmVudHMge1xuICBzdGF0ZUNoYW5nZWQ6IChzdGF0ZTogU2ltU3RhdGUpID0+IHZvaWQ7XG4gIHRvYXN0OiAobWVzc2FnZTogc3RyaW5nKSA9PiB2b2lkO1xuICBub2RlVXBncmFkZWQ6IChub2RlSWQ6IE5vZGVJZCwgbmV3U3RhZ2U6IG51bWJlcikgPT4gdm9pZDtcbiAgZmxvYXRpbmdUZXh0OiAobm9kZUlkOiBOb2RlSWQsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZykgPT4gdm9pZDtcbiAgc2Z4OiAoa2V5OiAnY2xpY2snIHwgJ2J1aWxkJyB8ICd0dXJuJyB8ICdhbGVydCcgfCAnZmFuZmFyZScpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBHYW1lRW5naW5lIGV4dGVuZHMgRXZlbnRFbWl0dGVyPEVuZ2luZUV2ZW50cz4ge1xuICBwdWJsaWMgc3RhdGU6IFNpbVN0YXRlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKCd0aXRsZScpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsU3RhdGUoc2NyZWVuOiBTaW1TdGF0ZVsnc2NyZWVuJ10pOiBTaW1TdGF0ZSB7XG4gICAgY29uc3QgczogU2ltU3RhdGUgPSB7XG4gICAgICBzY3JlZW4sXG4gICAgICB0ZXJtOiAxLFxuICAgICAgbWF4VGVybXM6IDE2LFxuICAgICAgdHJlYXN1cnk6IDQ2LFxuICAgICAgc292ZXJlaWduR3Jvd3RoOiAxNSxcbiAgICAgIGZvcmVpZ25EZWJ0OiAxMixcbiAgICAgIHZvbHRhV2F0ZXI6IDgyLFxuICAgICAgZWxlY3RyaWNpdHk6IDEwLFxuICAgICAgY29jb2FQcmljZTogMTAwLFxuICAgICAgZWR1Y2F0aW9uOiAyMCxcbiAgICAgIHRlYWNoZXJTdXBwbHk6IDg1LFxuICAgICAgYWxpZ25tZW50OiAwLFxuICAgICAgc3VtbWl0c0hvc3RlZDogMCxcbiAgICAgIHBvcnRCb3R0bGVuZWNrOiBmYWxzZSxcbiAgICAgIGVuZXJneUVmZmljaWVuY3lCb251czogMCxcbiAgICAgIHN0YWdlczoge1xuICAgICAgICBkYW06IDAsXG4gICAgICAgIGNvY29hOiAwLFxuICAgICAgICBwb3J0OiAwLFxuICAgICAgICBzY2hvb2w6IDAsXG4gICAgICAgIGFjY3JhOiAwLFxuICAgICAgfSxcbiAgICAgIHVzZWRBY3Rpb25zVGhpc1Rlcm06IFtdLFxuICAgICAgdXNlZEV2ZW50SWRzOiBbXSxcbiAgICAgIGFjdGl2ZUV2ZW50OiBudWxsLFxuICAgICAgc2VsZWN0ZWROb2RlOiBudWxsLFxuICAgICAgb3V0Y29tZTogJ25vbmUnLFxuICAgICAgbGFzdFRlcm1TdW1tYXJ5OiAnTWFyY2ggMTk1NzogVGFwIGFueSByZWdpb24gb24gdGhlIG1hcCB0byBiZWdpbiB5b3VyIG5hdGlvbmFsIGJsdWVwcmludC4nLFxuICAgICAgc2NvcmU6IDE1MCxcbiAgICB9O1xuICAgIHMuZWxlY3RyaWNpdHkgPSBjb21wdXRlRWxlY3RyaWNpdHkocyk7XG4gICAgcmV0dXJuIHM7XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgncGxheWluZycpO1xuICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWROb2RlID0gJ2RhbSc7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZmFuZmFyZScpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsICdNYXJjaCAxOTU3IFx1MjAxNCBHaGFuYSBpcyBpbmRlcGVuZGVudCEgU2VsZWN0IHJlZ2lvbnMgdG8gaW52ZXN0LicpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0VG9UaXRsZSgpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUoJ3RpdGxlJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3ROb2RlKG5vZGVJZDogTm9kZUlkIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUuc2VsZWN0ZWROb2RlICE9PSBub2RlSWQpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWROb2RlID0gbm9kZUlkO1xuICAgICAgaWYgKG5vZGVJZCkgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGV4ZWN1dGVBY3Rpb24obm9kZUlkOiBOb2RlSWQsIGFjdGlvbklkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50KSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcmVnaW9uID0gUkVHSU9OU1tub2RlSWRdO1xuICAgIGNvbnN0IGFjdGlvbiA9IHJlZ2lvbi5hY3Rpb25zLmZpbmQoKGEpID0+IGEuaWQgPT09IGFjdGlvbklkKTtcbiAgICBpZiAoIWFjdGlvbikgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgY2hlY2sgPSBhY3Rpb24uY2FuUnVuKHRoaXMuc3RhdGUpO1xuICAgIGlmICghY2hlY2sub2spIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBjaGVjay5yZWFzb24gfHwgJ0FjdGlvbiB1bmF2YWlsYWJsZScpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGNvbnN0IHByZXZTdGFnZSA9IHRoaXMuc3RhdGUuc3RhZ2VzW25vZGVJZF07XG4gICAgY29uc3QgcHJldkdyb3d0aCA9IHRoaXMuc3RhdGUuc292ZXJlaWduR3Jvd3RoO1xuICAgIGNvbnN0IG1zZyA9IGFjdGlvbi5hcHBseSh0aGlzLnN0YXRlKTtcbiAgICB0aGlzLnN0YXRlLnVzZWRBY3Rpb25zVGhpc1Rlcm0ucHVzaChhY3Rpb24uaWQpO1xuICAgIHRoaXMuc3RhdGUuZWxlY3RyaWNpdHkgPSBjb21wdXRlRWxlY3RyaWNpdHkodGhpcy5zdGF0ZSk7XG4gICAgdGhpcy51cGRhdGVTY29yZSgpO1xuXG4gICAgY29uc3Qgc3RhZ2VDaGFuZ2VkID0gdGhpcy5zdGF0ZS5zdGFnZXNbbm9kZUlkXSA+IHByZXZTdGFnZTtcbiAgICBpZiAoc3RhZ2VDaGFuZ2VkKSB7XG4gICAgICB0aGlzLmVtaXQoJ25vZGVVcGdyYWRlZCcsIG5vZGVJZCwgdGhpcy5zdGF0ZS5zdGFnZXNbbm9kZUlkXSk7XG4gICAgfVxuXG4gICAgY29uc3QgZ3Jvd3RoRGlmZiA9IHRoaXMuc3RhdGUuc292ZXJlaWduR3Jvd3RoIC0gcHJldkdyb3d0aDtcbiAgICBpZiAoZ3Jvd3RoRGlmZiA+IDApIHtcbiAgICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0Jywgbm9kZUlkLCBgKyR7Z3Jvd3RoRGlmZn0gR3Jvd3RoYCwgJyMyZWNjNzEnKTtcbiAgICB9IGVsc2UgaWYgKGFjdGlvbi5jb3N0ID09PSAwKSB7XG4gICAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIG5vZGVJZCwgYCtcdTAwQTMyME1gLCAnI2U2YWQxZScpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ2Zsb2F0aW5nVGV4dCcsIG5vZGVJZCwgYEludmVzdGVkIWAsICcjZjhkMjZhJyk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdzZngnLCBhY3Rpb25JZCA9PT0gJ2FjY3JhX3N1bW1pdCcgPyAnZmFuZmFyZScgOiAnYnVpbGQnKTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgbXNnKTtcbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZUV2ZW50Q2hvaWNlKGNob2ljZUlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBjb25zdCBldnQgPSB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50O1xuICAgIGlmICghZXZ0IHx8IHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjaG9pY2UgPSBldnQuY2hvaWNlcy5maW5kKChjKSA9PiBjLmlkID09PSBjaG9pY2VJZCk7XG4gICAgaWYgKCFjaG9pY2UpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IG1zZyA9IGNob2ljZS5hcHBseSh0aGlzLnN0YXRlKTtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICB0aGlzLnN0YXRlLmVsZWN0cmljaXR5ID0gY29tcHV0ZUVsZWN0cmljaXR5KHRoaXMuc3RhdGUpO1xuICAgIHRoaXMudXBkYXRlU2NvcmUoKTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIG1zZyk7XG4gICAgdGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VUZXJtKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlRXZlbnQpIHJldHVybjtcblxuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuXG4gICAgLy8gMS4gRGV0ZXJtaW5pc3RpYy1mcmllbmRseSB2b2xhdGlsZSBnbG9iYWwgY29jb2EgcHJpY2UgZHJpZnRcbiAgICBjb25zdCB3YXZlID0gTWF0aC5zaW4ocy50ZXJtICogMS40NSkgKiAxNCArICgocy50ZXJtICUgMyA9PT0gMCkgPyAtOSA6IDYpO1xuICAgIHMuY29jb2FQcmljZSA9IE1hdGgucm91bmQoTWF0aC5tYXgoNTUsIE1hdGgubWluKDE0NSwgcy5jb2NvYVByaWNlICsgd2F2ZSkpKTtcblxuICAgIC8vIDIuIE5hdHVyYWwgVm9sdGEgd2F0ZXIgZHJpZnQgKHNsaWdodCBkcnkgcHJlc3N1cmUgZHVyaW5nIGRyeSB0ZXJtcylcbiAgICBjb25zdCB3YXRlckRyaWZ0ID0gcy50ZXJtICUgMiA9PT0gMCA/IC01IDogNDtcbiAgICBzLnZvbHRhV2F0ZXIgPSBNYXRoLm1heCgzMCwgTWF0aC5taW4oMTAwLCBzLnZvbHRhV2F0ZXIgKyB3YXRlckRyaWZ0KSk7XG4gICAgcy5lbGVjdHJpY2l0eSA9IGNvbXB1dGVFbGVjdHJpY2l0eShzKTtcblxuICAgIC8vIDMuIENhbGN1bGF0ZSBUZXJtIFJldmVudWVzXG4gICAgY29uc3QgcG9ydE11bHQgPSAoMSArIHMuc3RhZ2VzLnBvcnQgKiAwLjIpICogKHMucG9ydEJvdHRsZW5lY2sgPyAwLjc1IDogMS4wKTtcbiAgICBjb25zdCByYXdDb2NvYUluY29tZSA9IE1hdGgucm91bmQoKDggKiAocy5jb2NvYVByaWNlIC8gMTAwKSkgKiBwb3J0TXVsdCk7XG5cbiAgICAvLyBWYWx1ZS1hZGRlZCBsb2NhbCBpbmR1c3RyeSBpbmNvbWUgKHJlcXVpcmVzIGVsZWN0cmljaXR5IHRvIHJ1biBhdCBmdWxsIHBvd2VyKVxuICAgIGxldCB2YWx1ZUFkZGVkSW5jb21lID0gMDtcbiAgICBpZiAocy5zdGFnZXMuY29jb2EgPj0gMSkge1xuICAgICAgY29uc3QgcG93ZXJSYXRpbyA9IHMuc3RhZ2VzLmNvY29hID09PSAyXG4gICAgICAgID8gTWF0aC5taW4oMSwgcy5lbGVjdHJpY2l0eSAvIDM1KVxuICAgICAgICA6IE1hdGgubWluKDEsIHMuZWxlY3RyaWNpdHkgLyAxNCk7XG4gICAgICB2YWx1ZUFkZGVkSW5jb21lID0gTWF0aC5yb3VuZCgocy5zdGFnZXMuY29jb2EgPT09IDIgPyAxNSA6IDcpICogcG93ZXJSYXRpbyAqIHBvcnRNdWx0KTtcbiAgICB9XG5cbiAgICAvLyBOb24tYWxpZ25lZCB0cmFkZSBib251c1xuICAgIGNvbnN0IGJhbGFuY2VkID0gaXNOb25BbGlnbmVkQmFsYW5jZWQocy5hbGlnbm1lbnQpO1xuICAgIGNvbnN0IG5vbkFsaWduZWRCb251cyA9IGJhbGFuY2VkID8gNiA6IDA7XG5cbiAgICAvLyBEZWJ0IGludGVyZXN0ICYgdGVhY2hlciB1cGtlZXBcbiAgICBjb25zdCBkZWJ0SW50ZXJlc3QgPSBNYXRoLnJvdW5kKHMuZm9yZWlnbkRlYnQgKiAwLjE0KTtcbiAgICBjb25zdCBuZXRJbmNvbWUgPSByYXdDb2NvYUluY29tZSArIHZhbHVlQWRkZWRJbmNvbWUgKyBub25BbGlnbmVkQm9udXMgLSBkZWJ0SW50ZXJlc3Q7XG4gICAgcy50cmVhc3VyeSArPSBuZXRJbmNvbWU7XG5cbiAgICAvLyA0LiBQYXNzaXZlIFNvdmVyZWlnbiBHcm93dGggJiBFZHVjYXRpb24gbW9tZW50dW1cbiAgICBsZXQgZ3Jvd3RoR2FpbiA9IDA7XG4gICAgaWYgKGJhbGFuY2VkKSBncm93dGhHYWluICs9IDI7XG4gICAgaWYgKHMuc3RhZ2VzLmNvY29hID49IDIgJiYgcy5lbGVjdHJpY2l0eSA+PSAzMCkgZ3Jvd3RoR2FpbiArPSAzO1xuICAgIGlmIChzLmVkdWNhdGlvbiA+PSA0NSAmJiBzLnRlYWNoZXJTdXBwbHkgPj0gNjUpIGdyb3d0aEdhaW4gKz0gMjtcbiAgICBpZiAocy50ZWFjaGVyU3VwcGx5IDwgNTUpIGdyb3d0aEdhaW4gLT0gMjsgLy8gb3ZlcmNyb3dkaW5nIHBlbmFsdHlcbiAgICBpZiAocy5mb3JlaWduRGVidCA+PSA3NSkgZ3Jvd3RoR2FpbiAtPSAyOyAvLyBzb3ZlcmVpZ24gZGVidCBkcmFnXG5cbiAgICBzLnNvdmVyZWlnbkdyb3d0aCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgcy5zb3ZlcmVpZ25Hcm93dGggKyBncm93dGhHYWluKSk7XG5cbiAgICAvLyBUZWFjaGVyIHN1cHBseSBzbG93bHkgdGlnaHRlbnMgaWYgc2Nob29scyBhcmUgbGFyZ2VcbiAgICBpZiAocy5zdGFnZXMuc2Nob29sID49IDEpIHtcbiAgICAgIHMudGVhY2hlclN1cHBseSA9IE1hdGgubWF4KDI1LCBzLnRlYWNoZXJTdXBwbHkgLSAocy5zdGFnZXMuc2Nob29sICogMykpO1xuICAgIH1cblxuICAgIC8vIERlYnQgZ3Jvd3Mgc2xpZ2h0bHkgaWYgdHJlYXN1cnkgZ29lcyBuZWdhdGl2ZSAoZW1lcmdlbmN5IG92ZXJkcmFmdClcbiAgICBpZiAocy50cmVhc3VyeSA8IDApIHtcbiAgICAgIHMuZm9yZWlnbkRlYnQgPSBNYXRoLm1pbigxMDAsIHMuZm9yZWlnbkRlYnQgKyA4KTtcbiAgICB9XG5cbiAgICAvLyA1LiBBZHZhbmNlIHRlcm0gY291bnRlciAmIGNsZWFyIHBlci10ZXJtIGFjdGlvbiBsb2Nrc1xuICAgIHMudGVybSArPSAxO1xuICAgIHMudXNlZEFjdGlvbnNUaGlzVGVybSA9IFtdO1xuXG4gICAgY29uc3Qgc2lnbiA9IG5ldEluY29tZSA+PSAwID8gJysnIDogJyc7XG4gICAgcy5sYXN0VGVybVN1bW1hcnkgPSBgVGVybSAke3MudGVybX06ICR7c2lnbn1cdTAwQTMke25ldEluY29tZX1NIG5ldCAoQ29jb2EgXHUwMEEzJHtyYXdDb2NvYUluY29tZX1NLCBJbmR1c3RyeSBcdTAwQTMke3ZhbHVlQWRkZWRJbmNvbWV9TSR7YmFsYW5jZWQgPyAnLCBOb24tQWxpZ25lZCArXHUwMEEzNk0nIDogJyd9LCBEZWJ0IC1cdTAwQTMke2RlYnRJbnRlcmVzdH1NKWA7XG5cbiAgICB0aGlzLnVwZGF0ZVNjb3JlKCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAndHVybicpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0JywgJ2NvY29hJywgYCtcdTAwQTMke3Jhd0NvY29hSW5jb21lICsgdmFsdWVBZGRlZEluY29tZX1NYCwgJyNlNmFkMWUnKTtcbiAgICBpZiAoZ3Jvd3RoR2FpbiA+IDApIHtcbiAgICAgIHRoaXMuZW1pdCgnZmxvYXRpbmdUZXh0JywgJ2FjY3JhJywgYCske2dyb3d0aEdhaW59IEdyb3d0aGAsICcjMmVjYzcxJyk7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgd2luL2xvc3MgYmVmb3JlIHNwYXduaW5nIGEgbmV3IGV2ZW50XG4gICAgaWYgKHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCkpIHtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgcyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gNi4gVHJpZ2dlciBhIGR5bmFtaWMgaGlzdG9yaWNhbCBldmVudCBvbiBtb3N0IHRlcm1zIChUZXJtcyAyLi4xNSlcbiAgICBjb25zdCBuZXh0RXZlbnQgPSB0aGlzLnBpY2tOZXh0RXZlbnQoKTtcbiAgICBpZiAobmV4dEV2ZW50KSB7XG4gICAgICBzLmFjdGl2ZUV2ZW50ID0gbmV4dEV2ZW50O1xuICAgICAgcy51c2VkRXZlbnRJZHMucHVzaChuZXh0RXZlbnQuaWQpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYWxlcnQnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHMubGFzdFRlcm1TdW1tYXJ5KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHMpO1xuICB9XG5cbiAgcHJpdmF0ZSBwaWNrTmV4dEV2ZW50KCk6IEdhbWVFdmVudCB8IG51bGwge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGNvbnN0IHJlbWFpbmluZyA9IERZTkFNSUNfRVZFTlRTLmZpbHRlcigoZSkgPT4gIXMudXNlZEV2ZW50SWRzLmluY2x1ZGVzKGUuaWQpKTtcbiAgICBpZiAocmVtYWluaW5nLmxlbmd0aCA9PT0gMCkgcmV0dXJuIG51bGw7XG5cbiAgICAvLyBQcmlvcml0aXplIHRlYWNoaW5nIGNvcmUgcGlsbGFycyBpbiBlYXJseSB0ZXJtc1xuICAgIGNvbnN0IHByZWZlcnJlZE9yZGVyID0gW1xuICAgICAgJ2NvY29hX2NyYXNoJyxcbiAgICAgICd2b2x0YV9kcm91Z2h0JyxcbiAgICAgICdlbnJvbGxtZW50X3N1cmdlJyxcbiAgICAgICd3ZXN0ZXJuX2Vudm95JyxcbiAgICAgICdlYXN0ZXJuX2Vudm95JyxcbiAgICAgICdwb3J0X2JvdHRsZW5lY2snLFxuICAgICAgJ2VuZXJneV9icmVha3Rocm91Z2gnLFxuICAgICAgJ3Bhbl9hZnJpY2FuX2NvbmdyZXNzJyxcbiAgICAgICdqdWJpbGVlX2J1ZGdldCcsXG4gICAgICAnbW9uc29vbl9yZXBsZW5pc2gnLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBpZCBvZiBwcmVmZXJyZWRPcmRlcikge1xuICAgICAgY29uc3QgZm91bmQgPSByZW1haW5pbmcuZmluZCgoZSkgPT4gZS5pZCA9PT0gaWQpO1xuICAgICAgaWYgKGZvdW5kKSByZXR1cm4gZm91bmQ7XG4gICAgfVxuICAgIHJldHVybiByZW1haW5pbmdbMF07XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVNjb3JlKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGNvbnN0IHN0YWdlU3VtID0gT2JqZWN0LnZhbHVlcyhzLnN0YWdlcykucmVkdWNlKChhY2MsIHYpID0+IGFjYyArIHYsIDApO1xuICAgIHMuc2NvcmUgPSBNYXRoLm1heChcbiAgICAgIDAsXG4gICAgICBNYXRoLnJvdW5kKFxuICAgICAgICBzLnNvdmVyZWlnbkdyb3d0aCAqIDEyICtcbiAgICAgICAgICBzdGFnZVN1bSAqIDQ1ICtcbiAgICAgICAgICBzLnN1bW1pdHNIb3N0ZWQgKiA0MCArXG4gICAgICAgICAgTWF0aC5tYXgoMCwgcy50cmVhc3VyeSkgKiAzIC1cbiAgICAgICAgICBzLmZvcmVpZ25EZWJ0ICogNFxuICAgICAgKVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrRW5kQ29uZGl0aW9ucygpOiBib29sZWFuIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBpZiAocy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIHRydWU7XG5cbiAgICBpZiAocy5mb3JlaWduRGVidCA+PSAxMDApIHtcbiAgICAgIHMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHMub3V0Y29tZSA9ICdkZWJ0X2NyaXNpcyc7XG4gICAgICBzLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAocy50cmVhc3VyeSA8PSAtMjUpIHtcbiAgICAgIHMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHMub3V0Y29tZSA9ICdjb2xsYXBzZSc7XG4gICAgICBzLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2FsZXJ0Jyk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAocy5zb3ZlcmVpZ25Hcm93dGggPj0gMTAwKSB7XG4gICAgICBzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICBzLm91dGNvbWUgPSAndmljdG9yeSc7XG4gICAgICBzLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2ZhbmZhcmUnKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmIChzLnRlcm0gPiBzLm1heFRlcm1zKSB7XG4gICAgICBzLnRlcm0gPSBzLm1heFRlcm1zO1xuICAgICAgcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgcy5hY3RpdmVFdmVudCA9IG51bGw7XG4gICAgICBpZiAocy5zb3ZlcmVpZ25Hcm93dGggPj0gODUgJiYgcy5mb3JlaWduRGVidCA8IDg1KSB7XG4gICAgICAgIHMub3V0Y29tZSA9ICd2aWN0b3J5JztcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZmFuZmFyZScpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcy5vdXRjb21lID0gJ2luY29tcGxldGUnO1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdhbGVydCcpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgZ2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgaXNOb25BbGlnbmVkQmFsYW5jZWQsIFJFR0lPTlMsIFRFUk1fREFURVMgfSBmcm9tICcuLi9kYXRhL2dhbWVEYXRhJztcbmltcG9ydCB0eXBlIHsgR2FtZUVuZ2luZSB9IGZyb20gJy4uL3NpbS9lbmdpbmUnO1xuaW1wb3J0IHR5cGUgeyBOb2RlSWQsIFNpbVN0YXRlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgZW5naW5lOiBHYW1lRW5naW5lO1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuXG4gIC8vIENhY2hlZCBET00gcmVmZXJlbmNlc1xuICBwcml2YXRlIHRvcEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtaHVkJykhO1xuICBwcml2YXRlIGJvdHRvbUJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3R0b20tYmFyJykhO1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQWR2YW5jZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYWR2YW5jZS10ZXJtJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGh1ZERhdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRhdGUnKSE7XG4gIHByaXZhdGUgaHVkVGVybSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdGVybScpITtcbiAgcHJpdmF0ZSB2YWxUcmVhc3VyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtdHJlYXN1cnknKSE7XG4gIHByaXZhdGUgdmFsR3Jvd3RoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1ncm93dGgnKSE7XG4gIHByaXZhdGUgYmFyR3Jvd3RoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1ncm93dGgnKSE7XG4gIHByaXZhdGUgdmFsRGVidCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtZGVidCcpITtcbiAgcHJpdmF0ZSBiYXJEZWJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1kZWJ0JykhO1xuICBwcml2YXRlIHZhbFBvd2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1wb3dlcicpITtcbiAgcHJpdmF0ZSB2YWxFZHUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWVkdScpITtcbiAgcHJpdmF0ZSB2YWxBbGlnbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtYWxpZ24nKSE7XG5cbiAgcHJpdmF0ZSBwaWxsVHJlYXN1cnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGlsbC10cmVhc3VyeScpITtcbiAgcHJpdmF0ZSBwaWxsRGVidCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaWxsLWRlYnQnKSE7XG4gIHByaXZhdGUgcGlsbFBvd2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BpbGwtcG93ZXInKSE7XG4gIHByaXZhdGUgcGlsbEVkdSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaWxsLWVkdScpITtcbiAgcHJpdmF0ZSBwaWxsQWxpZ24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGlsbC1hbGlnbicpITtcblxuICBwcml2YXRlIHRvYXN0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGVybS10b2FzdCcpITtcblxuICBwcml2YXRlIGluc3BlY3RvclBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3BlY3Rvci1wYW5lbCcpITtcbiAgcHJpdmF0ZSBpbnNwVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC10aXRsZScpITtcbiAgcHJpdmF0ZSBpbnNwU3RhZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1zdGFnZScpITtcbiAgcHJpdmF0ZSBpbnNwRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLWRlc2MnKSE7XG4gIHByaXZhdGUgaW5zcFN0YXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3Atc3RhdHMnKSE7XG4gIHByaXZhdGUgaW5zcEFjdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1hY3Rpb25zJykhO1xuICBwcml2YXRlIGJ0bkNsb3NlSW5zcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtaW5zcCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZXZlbnRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBldnRLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZ0LWtpY2tlcicpITtcbiAgcHJpdmF0ZSBldnRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldnQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZXZ0RGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldnQtZGVzYycpITtcbiAgcHJpdmF0ZSBldnRDaG9pY2VzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2dC1jaG9pY2VzJykhO1xuXG4gIHByaXZhdGUgaGVscE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hlbHAtbW9kYWwnKSE7XG4gIHByaXZhdGUgYnRuQ2xvc2VIZWxwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1oZWxwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuSGVscE9rID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwLW9rJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBlbmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtbW9kYWwnKSE7XG4gIHByaXZhdGUgZW5kS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1raWNrZXInKSE7XG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZERlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRlc2MnKSE7XG4gIHByaXZhdGUgZW5kU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXRzJykhO1xuICBwcml2YXRlIGJ0blBsYXlBZ2FpbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGxheS1hZ2FpbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgcXVpY2tQaWxscyA9IEFycmF5LmZyb20oZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5xdWljay1waWxsJykpO1xuXG4gIGNvbnN0cnVjdG9yKGVuZ2luZTogR2FtZUVuZ2luZSkge1xuICAgIHRoaXMuZW5naW5lID0gZW5naW5lO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuZW5naW5lLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBlbmFibGVTdGFydEJ1dHRvbigpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdCZWdpbiAxOTU3IERldmVsb3BtZW50JztcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCBnYW1lQXVkaW8uaW5pdE9uR2VzdHVyZSgpO1xuICAgICAgdGhpcy5lbmdpbmUuc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkFkdmFuY2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIGdhbWVBdWRpby5pbml0T25HZXN0dXJlKCk7XG4gICAgICB0aGlzLmVuZ2luZS5hZHZhbmNlVGVybSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG9zZUluc3AuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmVuZ2luZS5zZWxlY3ROb2RlKG51bGwpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5IZWxwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgZ2FtZUF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGNsb3NlSGVscCA9ICgpID0+IHtcbiAgICAgIGdhbWVBdWRpby5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5oZWxwTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfTtcbiAgICB0aGlzLmJ0bkNsb3NlSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGNsb3NlSGVscCk7XG4gICAgdGhpcy5idG5IZWxwT2suYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBjbG9zZUhlbHApO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCBnYW1lQXVkaW8uaW5pdE9uR2VzdHVyZSgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSBnYW1lQXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5QbGF5QWdhaW4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIGdhbWVBdWRpby5pbml0T25HZXN0dXJlKCk7XG4gICAgICB0aGlzLmVuZ2luZS5zdGFydE5ld0dhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucXVpY2tQaWxscy5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3Qgbm9kZUlkID0gYnRuLmRhdGFzZXQubm9kZSBhcyBOb2RlSWQgfCB1bmRlZmluZWQ7XG4gICAgICAgIGlmIChub2RlSWQpIHRoaXMuZW5naW5lLnNlbGVjdE5vZGUobm9kZUlkKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5lbmdpbmUub24oJ3N0YXRlQ2hhbmdlZCcsIChzKSA9PiB0aGlzLnJlbmRlcihzKSk7XG4gICAgdGhpcy5lbmdpbmUub24oJ3RvYXN0JywgKG1zZykgPT4gdGhpcy5zaG93VG9hc3QobXNnKSk7XG4gICAgdGhpcy5lbmdpbmUub24oJ3NmeCcsIChrZXkpID0+IGdhbWVBdWRpby5wbGF5KGtleSkpO1xuICB9XG5cbiAgcHVibGljIHNob3dUb2FzdChtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh0aGlzLmVuZ2luZS5zdGF0ZS5hY3RpdmVFdmVudCB8fCB0aGlzLmVuZ2luZS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMudG9hc3RFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy50b2FzdEVsLnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRoaXMudG9hc3RFbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLnRvYXN0RWwuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZXIgIT09IG51bGwpIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVyKTtcbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnRvYXN0RWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIH0sIDM2MDApO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcihzOiBTaW1TdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IGdhbWVBdWRpby5pc011dGVkKCkgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuXG4gICAgY29uc3QgcGxheWluZyA9IHMuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgcy5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMudG9wSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFwbGF5aW5nKTtcbiAgICB0aGlzLmJvdHRvbUJhci5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhcGxheWluZyk7XG4gICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzLnNjcmVlbiAhPT0gJ2dhbWVvdmVyJyk7XG5cbiAgICBpZiAoIXBsYXlpbmcgfHwgcy5hY3RpdmVFdmVudCkge1xuICAgICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMudG9hc3RFbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICBpZiAocy5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMucmVuZGVyRW5kTW9kYWwocyk7XG4gICAgICB0aGlzLmluc3BlY3RvclBhbmVsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5ldmVudE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICghcGxheWluZykgcmV0dXJuO1xuXG4gICAgLy8gVG9wIEhVRCB2YWx1ZXNcbiAgICBjb25zdCBkYXRlU3RyID0gVEVSTV9EQVRFU1tNYXRoLm1pbihzLnRlcm0gLSAxLCBURVJNX0RBVEVTLmxlbmd0aCAtIDEpXSB8fCAnU2VwIDE5NjQnO1xuICAgIHRoaXMuaHVkRGF0ZS50ZXh0Q29udGVudCA9IGRhdGVTdHI7XG4gICAgdGhpcy5odWRUZXJtLnRleHRDb250ZW50ID0gYFRlcm0gJHtzLnRlcm19IC8gJHtzLm1heFRlcm1zfWA7XG5cbiAgICB0aGlzLnZhbFRyZWFzdXJ5LnRleHRDb250ZW50ID0gYFx1MDBBMyR7cy50cmVhc3VyeX1NYDtcbiAgICB0aGlzLnBpbGxUcmVhc3VyeS5jbGFzc05hbWUgPSAnbWV0ZXItcGlsbCcgKyAocy50cmVhc3VyeSA8IDEwID8gJyB3YXJuJyA6IHMudHJlYXN1cnkgPCAwID8gJyBkYW5nZXInIDogJycpO1xuXG4gICAgdGhpcy52YWxHcm93dGgudGV4dENvbnRlbnQgPSBgJHtzLnNvdmVyZWlnbkdyb3d0aH0vMTAwYDtcbiAgICB0aGlzLmJhckdyb3d0aC5zdHlsZS53aWR0aCA9IGAke01hdGgubWluKDEwMCwgcy5zb3ZlcmVpZ25Hcm93dGgpfSVgO1xuXG4gICAgdGhpcy52YWxEZWJ0LnRleHRDb250ZW50ID0gYCR7cy5mb3JlaWduRGVidH0vMTAwYDtcbiAgICB0aGlzLmJhckRlYnQuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1pbigxMDAsIHMuZm9yZWlnbkRlYnQpfSVgO1xuICAgIHRoaXMuYmFyRGVidC5zdHlsZS5iYWNrZ3JvdW5kID0gcy5mb3JlaWduRGVidCA+PSA3NSA/ICcjZWY0NDQ0JyA6IHMuZm9yZWlnbkRlYnQgPj0gNTAgPyAnI2YzOWMxMicgOiAnI2U2YWQxZSc7XG4gICAgdGhpcy5waWxsRGVidC5jbGFzc05hbWUgPSAnbWV0ZXItcGlsbCcgKyAocy5mb3JlaWduRGVidCA+PSA3NSA/ICcgZGFuZ2VyJyA6IHMuZm9yZWlnbkRlYnQgPj0gNTAgPyAnIHdhcm4nIDogJycpO1xuXG4gICAgdGhpcy52YWxQb3dlci50ZXh0Q29udGVudCA9IGAke3MuZWxlY3RyaWNpdHl9TVcgXHUyMDIyICR7cy52b2x0YVdhdGVyfSVgO1xuICAgIHRoaXMucGlsbFBvd2VyLmNsYXNzTmFtZSA9ICdtZXRlci1waWxsJyArIChzLnZvbHRhV2F0ZXIgPCA1MCA/ICcgd2FybicgOiBzLmVsZWN0cmljaXR5ID49IDQwID8gJyBnb29kJyA6ICcnKTtcblxuICAgIHRoaXMudmFsRWR1LnRleHRDb250ZW50ID0gYCR7cy5lZHVjYXRpb259JSBcdTIwMjIgJHtzLnRlYWNoZXJTdXBwbHl9JWA7XG4gICAgdGhpcy5waWxsRWR1LmNsYXNzTmFtZSA9ICdtZXRlci1waWxsJyArIChzLnRlYWNoZXJTdXBwbHkgPCA2MCA/ICcgd2FybicgOiBzLmVkdWNhdGlvbiA+PSA1MCA/ICcgZ29vZCcgOiAnJyk7XG5cbiAgICBjb25zdCBiYWxhbmNlZCA9IGlzTm9uQWxpZ25lZEJhbGFuY2VkKHMuYWxpZ25tZW50KTtcbiAgICBjb25zdCBhbGlnbkxhYmVsID0gYmFsYW5jZWRcbiAgICAgID8gJ0JhbGFuY2VkICgrXHUwMEEzNk0pJ1xuICAgICAgOiBzLmFsaWdubWVudCA8IDBcbiAgICAgID8gYFdlc3QgJHtNYXRoLmFicyhzLmFsaWdubWVudCl9YFxuICAgICAgOiBgRWFzdCAke3MuYWxpZ25tZW50fWA7XG4gICAgdGhpcy52YWxBbGlnbi50ZXh0Q29udGVudCA9IGFsaWduTGFiZWw7XG4gICAgdGhpcy5waWxsQWxpZ24uY2xhc3NOYW1lID0gJ21ldGVyLXBpbGwnICsgKGJhbGFuY2VkID8gJyBnb29kJyA6ICcgd2FybicpO1xuXG4gICAgLy8gUXVpY2sgcGlsbHMgYWN0aXZlIHN0YXRlXG4gICAgdGhpcy5xdWlja1BpbGxzLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGJ0bi5kYXRhc2V0Lm5vZGUgPT09IHMuc2VsZWN0ZWROb2RlKTtcbiAgICB9KTtcblxuICAgIC8vIEFkdmFuY2UgdGVybSBidXR0b24gZGlzYWJsZWQgaWYgYW4gZXZlbnQgbXVzdCBiZSByZXNvbHZlZCBmaXJzdFxuICAgIHRoaXMuYnRuQWR2YW5jZS5kaXNhYmxlZCA9IEJvb2xlYW4ocy5hY3RpdmVFdmVudCk7XG4gICAgdGhpcy5idG5BZHZhbmNlLnRleHRDb250ZW50ID0gcy50ZXJtID49IHMubWF4VGVybXMgPyAnRmluYWwgUmV2aWV3IFx1MjE5MicgOiBgQWR2YW5jZSBUZXJtICgke3MudGVybSArIDF9LyR7cy5tYXhUZXJtc30pIFx1MjE5MmA7XG5cbiAgICAvLyBJbnNwZWN0b3IgUGFuZWxcbiAgICBpZiAocy5zZWxlY3RlZE5vZGUgJiYgIXMuYWN0aXZlRXZlbnQpIHtcbiAgICAgIHRoaXMucmVuZGVySW5zcGVjdG9yKHMsIHMuc2VsZWN0ZWROb2RlKTtcbiAgICAgIHRoaXMuaW5zcGVjdG9yUGFuZWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaW5zcGVjdG9yUGFuZWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIEV2ZW50IE1vZGFsXG4gICAgaWYgKHMuYWN0aXZlRXZlbnQpIHtcbiAgICAgIHRoaXMucmVuZGVyRXZlbnRNb2RhbChzKTtcbiAgICAgIHRoaXMuZXZlbnRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ldmVudE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySW5zcGVjdG9yKHM6IFNpbVN0YXRlLCBub2RlSWQ6IE5vZGVJZCk6IHZvaWQge1xuICAgIGNvbnN0IGRlZiA9IFJFR0lPTlNbbm9kZUlkXTtcbiAgICBjb25zdCBzdGFnZSA9IHMuc3RhZ2VzW25vZGVJZF07XG4gICAgdGhpcy5pbnNwVGl0bGUudGV4dENvbnRlbnQgPSBkZWYubmFtZTtcbiAgICB0aGlzLmluc3BTdGFnZS50ZXh0Q29udGVudCA9IGBTdGFnZSAke3N0YWdlICsgMX0gLyAzIFx1MjAyMiAke2RlZi5zdGFnZU5hbWVzW3N0YWdlXX1gO1xuICAgIHRoaXMuaW5zcERlc2MudGV4dENvbnRlbnQgPSBkZWYuZGVzY3JpcHRpb247XG5cbiAgICAvLyBSZWdpb24tc3BlY2lmaWMgbG9jYWwgc3RhdHVzIGNoaXBzXG4gICAgY29uc3QgY2hpcHM6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKG5vZGVJZCA9PT0gJ2RhbScpIHtcbiAgICAgIGNoaXBzLnB1c2goYFx1MjZBMSBPdXRwdXQ6ICR7cy5lbGVjdHJpY2l0eX0gTVdgKTtcbiAgICAgIGNoaXBzLnB1c2goYFx1RDgzRFx1RENBNyBWb2x0YSBXYXRlcjogJHtzLnZvbHRhV2F0ZXJ9JWApO1xuICAgIH0gZWxzZSBpZiAobm9kZUlkID09PSAnY29jb2EnKSB7XG4gICAgICBjaGlwcy5wdXNoKGBcdUQ4M0RcdURDQzggR2xvYmFsIENvY29hIEluZGV4OiAke3MuY29jb2FQcmljZX1gKTtcbiAgICAgIGNoaXBzLnB1c2goYFx1RDgzQ1x1REY2QiBQcm9jZXNzaW5nOiBTdGFnZSAke3N0YWdlICsgMX0vM2ApO1xuICAgIH0gZWxzZSBpZiAobm9kZUlkID09PSAncG9ydCcpIHtcbiAgICAgIGNoaXBzLnB1c2goYFx1MjY5MyBUcmFkZSBCb251czogKyR7c3RhZ2UgKiAyMH0lYCk7XG4gICAgICBjaGlwcy5wdXNoKHMucG9ydEJvdHRsZW5lY2sgPyAnXHUyNkEwIEJvdHRsZW5lY2sgQWN0aXZlJyA6ICdcdTI3MTMgQmVydGhzIENsZWFyJyk7XG4gICAgfSBlbHNlIGlmIChub2RlSWQgPT09ICdzY2hvb2wnKSB7XG4gICAgICBjaGlwcy5wdXNoKGBcdUQ4M0RcdURDREEgTGl0ZXJhY3k6ICR7cy5lZHVjYXRpb259JWApO1xuICAgICAgY2hpcHMucHVzaChgXHVEODNEXHVEQzY5XHUyMDBEXHVEODNDXHVERkVCIFRlYWNoZXJzOiAke3MudGVhY2hlclN1cHBseX0lYCk7XG4gICAgfSBlbHNlIGlmIChub2RlSWQgPT09ICdhY2NyYScpIHtcbiAgICAgIGNoaXBzLnB1c2goYFx1MjYwNSBTdW1taXRzIEhvc3RlZDogJHtzLnN1bW1pdHNIb3N0ZWR9YCk7XG4gICAgICBjaGlwcy5wdXNoKFxuICAgICAgICBpc05vbkFsaWduZWRCYWxhbmNlZChzLmFsaWdubWVudClcbiAgICAgICAgICA/ICdcdTI2OTYgTm9uLUFsaWduZWQgQm9udXMgQWN0aXZlJ1xuICAgICAgICAgIDogYFx1MjY5NiBMZWFuOiAke3MuYWxpZ25tZW50IDwgMCA/ICdXZXN0JyA6ICdFYXN0J30gKCR7TWF0aC5hYnMocy5hbGlnbm1lbnQpfSlgXG4gICAgICApO1xuICAgIH1cblxuICAgIHRoaXMuaW5zcFN0YXRzLmlubmVySFRNTCA9IGNoaXBzLm1hcCgoYykgPT4gYDxzcGFuIGNsYXNzPVwibG9jYWwtY2hpcFwiPiR7Y308L3NwYW4+YCkuam9pbignJyk7XG5cbiAgICAvLyBSZWdpb24gQWN0aW9uc1xuICAgIHRoaXMuaW5zcEFjdGlvbnMuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBhY3Qgb2YgZGVmLmFjdGlvbnMpIHtcbiAgICAgIGNvbnN0IGNoZWNrID0gYWN0LmNhblJ1bihzKTtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnYWN0aW9uLWJ0bic7XG4gICAgICBidG4uZGlzYWJsZWQgPSAhY2hlY2sub2s7XG4gICAgICBjb25zdCBjb3N0VGV4dCA9IGFjdC5jb3N0ID4gMCA/IGBcdTAwQTMke2FjdC5jb3N0fU1gIDogJ0xvYW4nO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi10b3BcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImFjdGlvbi1uYW1lXCI+JHthY3QubGFiZWx9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYWN0aW9uLWNvc3RcIj4ke2Nvc3RUZXh0fTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tZWZmZWN0XCI+JHtjaGVjay5vayA/IGFjdC5lZmZlY3RTdW1tYXJ5IDogY2hlY2sucmVhc29uIHx8IGFjdC5lZmZlY3RTdW1tYXJ5fTwvZGl2PlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5lbmdpbmUuZXhlY3V0ZUFjdGlvbihub2RlSWQsIGFjdC5pZCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMuaW5zcEFjdGlvbnMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckV2ZW50TW9kYWwoczogU2ltU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBldnQgPSBzLmFjdGl2ZUV2ZW50O1xuICAgIGlmICghZXZ0KSByZXR1cm47XG4gICAgdGhpcy5ldnRLaWNrZXIudGV4dENvbnRlbnQgPSBldnQua2lja2VyO1xuICAgIHRoaXMuZXZ0VGl0bGUudGV4dENvbnRlbnQgPSBldnQudGl0bGU7XG4gICAgdGhpcy5ldnREZXNjLnRleHRDb250ZW50ID0gZXZ0LmRlc2NyaXB0aW9uO1xuXG4gICAgdGhpcy5ldnRDaG9pY2VzLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgY2ggb2YgZXZ0LmNob2ljZXMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnY2hvaWNlLWJ0bic7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS10aXRsZVwiPiR7Y2gubGFiZWx9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1tZXRhXCI+JHtjaC5lZmZlY3RUZXh0fTwvc3Bhbj5cbiAgICAgIGA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZW5naW5lLnJlc29sdmVFdmVudENob2ljZShjaC5pZCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMuZXZ0Q2hvaWNlcy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kTW9kYWwoczogU2ltU3RhdGUpOiB2b2lkIHtcbiAgICBpZiAocy5vdXRjb21lID09PSAndmljdG9yeScpIHtcbiAgICAgIHRoaXMuZW5kS2lja2VyLnRleHRDb250ZW50ID0gJ1NvdmVyZWlnbiBNaWxlc3RvbmUgQWNoaWV2ZWQgXHUyMDIyIEdoYW5hJztcbiAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnQmxhY2sgU3RhciBCbHVlcHJpbnQgRnVsZmlsbGVkISc7XG4gICAgICB0aGlzLmVuZERlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAnQnkgcGFpcmluZyBBa29zb21ibyBoeWRyb2VsZWN0cmljaXR5IHdpdGggdmFsdWUtYWRkZWQgY29jb2EgcHJvY2Vzc2luZywgdW5pdmVyc2FsIHNjaG9vbHMsIGV4cGFuZGVkIHBvcnRzLCBhbmQgbm9uLWFsaWduZWQgUGFuLUFmcmljYW4gZGlwbG9tYWN5LCBHaGFuYSBidWlsdCBhIHJlc2lsaWVudCBzb3ZlcmVpZ24gZm91bmRhdGlvbi4nO1xuICAgIH0gZWxzZSBpZiAocy5vdXRjb21lID09PSAnZGVidF9jcmlzaXMnKSB7XG4gICAgICB0aGlzLmVuZEtpY2tlci50ZXh0Q29udGVudCA9ICdGaXNjYWwgQ3Jpc2lzIFx1MjAyMiBTb3ZlcmVpZ250eSBDb21wcm9taXNlZCc7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ0ZvcmVpZ24gRGVidCBDZWlsaW5nIEJyZWFjaGVkJztcbiAgICAgIHRoaXMuZW5kRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICdVbnN1c3RhaW5hYmxlIGZvcmVpZ24gbG9hbnMgb3ZlcndoZWxtZWQgdGhlIHRyZWFzdXJ5LiBOZXh0IHJ1biwgYmFsYW5jZSBub24tYWxpZ25lZCB0cmFkZSBwYWN0cywgcmV0aXJlIGRlYnQgdHJhbmNoZXMgaW4gQWNjcmEsIGFuZCBzdGFiaWxpemUgaW5jb21lIHdpdGggcG93ZXJlZCBjb2NvYSBwcm9jZXNzaW5nLic7XG4gICAgfSBlbHNlIGlmIChzLm91dGNvbWUgPT09ICdjb2xsYXBzZScpIHtcbiAgICAgIHRoaXMuZW5kS2lja2VyLnRleHRDb250ZW50ID0gJ1RyZWFzdXJ5IEluc29sdmVuY3knO1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdFY29ub21pYyBDb2xsYXBzZSc7XG4gICAgICB0aGlzLmVuZERlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAnRGVlcCB0cmVhc3VyeSBkZWZpY2l0cyBzdGFsbGVkIG5hdGlvbmFsIHByb2plY3RzLiBFeHBhbmQgVGVtYVx1MjAxM1Rha29yYWRpIFBvcnRzIGFuZCBsb2NhbCB2YWx1ZS1hZGRlZCBpbmR1c3RyeSBlYXJseSB0byB3ZWF0aGVyIGdsb2JhbCBjb2NvYSBwcmljZSBjcmFzaGVzLic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW5kS2lja2VyLnRleHRDb250ZW50ID0gJzE5NjQgRGV2ZWxvcG1lbnQgUmV2aWV3JztcbiAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnQmx1ZXByaW50IEluY29tcGxldGUnO1xuICAgICAgdGhpcy5lbmREZXNjLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1lvdXIgdGVybSBjb25jbHVkZWQgYmVmb3JlIHJlYWNoaW5nIHRoZSA4NSsgU292ZXJlaWduIEdyb3d0aCBiZW5jaG1hcmsuIEZvY3VzIG9uIGNvbXBsZXRpbmcgdGhlIEFrb3NvbWJvIERhbSwgVW5pdmVyc2FsIFNjaG9vbHMsIGFuZCBQYW4tQWZyaWNhbiBTdW1taXRzLic7XG4gICAgfVxuXG4gICAgY29uc3Qgc3RhdHMgPSBbXG4gICAgICB7IGxhYmVsOiAnU292ZXJlaWduIEdyb3d0aCcsIHZhbDogYCR7cy5zb3ZlcmVpZ25Hcm93dGh9IC8gMTAwYCB9LFxuICAgICAgeyBsYWJlbDogJ0ZvcmVpZ24gRGVidCcsIHZhbDogYCR7cy5mb3JlaWduRGVidH0gLyAxMDBgIH0sXG4gICAgICB7IGxhYmVsOiAnQWtvc29tYm8gUG93ZXInLCB2YWw6IGAke3MuZWxlY3RyaWNpdHl9IE1XYCB9LFxuICAgICAgeyBsYWJlbDogJ05hdGlvbmFsIExpdGVyYWN5JywgdmFsOiBgJHtzLmVkdWNhdGlvbn0lYCB9LFxuICAgICAgeyBsYWJlbDogJ1Bhbi1BZnJpY2FuIFN1bW1pdHMnLCB2YWw6IGAke3Muc3VtbWl0c0hvc3RlZH1gIH0sXG4gICAgICB7IGxhYmVsOiAnQmx1ZXByaW50IFNjb3JlJywgdmFsOiBgJHtzLnNjb3JlfWAgfSxcbiAgICBdO1xuXG4gICAgdGhpcy5lbmRTdGF0cy5pbm5lckhUTUwgPSBzdGF0c1xuICAgICAgLm1hcChcbiAgICAgICAgKHN0KSA9PiBgXG4gICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXQtbGFiZWxcIj4ke3N0LmxhYmVsfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0LXZhbFwiPiR7c3QudmFsfTwvZGl2PlxuICAgICAgPC9kaXY+YFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFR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YUFBYTtBQUN6RCxVQUFFLGVBQWU7QUFDakIsZUFBTyxZQUFZO0FBQUEsTUFDckI7QUFBQSxJQUNGLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGNBQU0sSUFBSSxPQUFPO0FBQ2pCLGVBQU87QUFBQSxVQUNMLFFBQVEsRUFBRTtBQUFBLFVBQ1YsT0FBTyxFQUFFO0FBQUEsVUFDVCxPQUFPLEtBQUssSUFBSSxHQUFHLE1BQU0sRUFBRSxXQUFXO0FBQUEsVUFDdEMsUUFBUTtBQUFBLFlBQ04sTUFBTSxFQUFFO0FBQUEsWUFDUixVQUFVLEVBQUU7QUFBQSxZQUNaLGlCQUFpQixFQUFFO0FBQUEsWUFDbkIsYUFBYSxFQUFFO0FBQUEsWUFDZixjQUFjLEVBQUU7QUFBQSxVQUNsQjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLG1CQUFTLE9BQU8sSUFBSSxPQUFPLEtBQUs7QUFBQSxRQUNsQztBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixhQUFLLEtBQUssTUFBTTtBQUFBLE1BQ2xCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsYUFBSyxLQUFLLEtBQUs7QUFBQSxNQUNqQjtBQUFBLE1BQ0EsV0FBVyxRQUF1QjtBQUNoQyxlQUFPLFdBQVcsTUFBTTtBQUFBLE1BQzFCO0FBQUEsTUFDQSxjQUFjO0FBQ1osZUFBTyxZQUFZO0FBQUEsTUFDckI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
