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

  // ../tmp/pf-build-phaser-shim-EWVRwf/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-EWVRwf/phaser-global-shim.cjs"(exports, module) {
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
  var TRACKS = {
    bgm: "assets/audio/bgm_roundtable.mp3",
    parchment: "assets/audio/sfx_parchment.wav",
    stamp: "assets/audio/sfx_seal_stamp.wav",
    chime: "assets/audio/sfx_accord_chime.wav",
    gong: "assets/audio/sfx_alert_gong.wav",
    click: "assets/audio/sfx_click.wav",
    victory: "assets/audio/sfx_victory.wav"
  };
  var RoundtableAudio = class {
    manager;
    loaded = false;
    loadingPromise = null;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.38,
        sfxVolume: 0.65,
        muteStorageKey: "delta_unity_roundtable_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async unlockAndStart() {
      try {
        await this.manager.unlock();
        if (!this.loaded) {
          if (!this.loadingPromise) {
            this.loadingPromise = this.manager.load(TRACKS).then(() => {
              this.loaded = true;
            }).catch(() => {
              this.loaded = true;
            });
          }
          await this.loadingPromise;
        }
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.manager.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 700 });
        }
      } catch {
      }
    }
    playClick() {
      if (!this.loaded) return;
      this.manager.playSfx("click", { volume: 0.55, jitter: 0.05 });
    }
    playParchment() {
      if (!this.loaded) return;
      this.manager.playSfx("parchment", { volume: 0.65, jitter: 0.04 });
    }
    playStamp() {
      if (!this.loaded) return;
      this.manager.playSfx("stamp", { volume: 0.8 });
    }
    playChime() {
      if (!this.loaded) return;
      this.manager.playSfx("chime", { volume: 0.65 });
    }
    playGong() {
      if (!this.loaded) return;
      this.manager.playSfx("gong", { volume: 0.72 });
    }
    playVictory() {
      if (!this.loaded) return;
      this.manager.playSfx("victory", { volume: 0.72 });
    }
    toggleMute() {
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };

  // src/data/scenarios.ts
  function createInitialDelegations() {
    return {
      upland: {
        id: "upland",
        name: "Northern Frontier Councils",
        shortName: "Highlands",
        regionLabel: "Misty Northern Uplands",
        trust: 50,
        autonomyHonored: false,
        coreDemand: "Self-governance guarantees, highland customs, and fair frontier revenue.",
        statusNote: "Awaiting binding federal autonomy pledges."
      },
      delta: {
        id: "delta",
        name: "Great River-Delta Assembly",
        shortName: "Delta",
        regionLabel: "Central Rice-Bowl Lowlands",
        trust: 54,
        autonomyHonored: false,
        coreDemand: "Rapid rice-granary rebuilding, flood-canal repair, and civic unity.",
        statusNote: "Postwar granaries and wharves need urgent rebuilding."
      },
      maritime: {
        id: "maritime",
        name: "Straits Maritime Guilds",
        shortName: "Maritime",
        regionLabel: "Peninsula & Harbor Bays",
        trust: 50,
        autonomyHonored: false,
        coreDemand: "Open harbor trade, dockworker stability, and pluralistic port charters.",
        statusNote: "Harbor shipping lanes are reopening slowly."
      }
    };
  }
  var ROUND_SCENARIOS = [
    {
      round: 1,
      year: 1945,
      kicker: "Round 1 \xB7 1945 \xB7 Founding Framework",
      title: "Postwar Ceasefire & Provisional Charter",
      briefing: "Wartime occupation has ended, leaving shattered rice wharves and wary regional councils. Establish the rules of this independence roundtable.",
      clauses: [
        {
          id: "r1_equal_seats",
          title: "Equal-Voice Federal Roundtable",
          summary: "Guarantee every upland, delta, and maritime delegation an equal vote on constitutional articles.",
          tag: "Honors Federalism",
          tagStyle: "federal",
          honorsFederalism: true,
          meterDelta: { unity: 10, ports: 2, trust: 8 },
          delegationDelta: { upland: 12, delta: 4, maritime: 8 },
          autonomyPledgeFor: ["upland", "maritime"],
          outcomeText: "All three delegations affix their provisional seals. Highland elders praise the equal-voice charter as a genuine break from centralized rule."
        },
        {
          id: "r1_port_first",
          title: "Emergency Rice-Port Directorate",
          summary: "Prioritize rapid delta wharf reconstruction under a central ministry before debating regional charters.",
          tag: "Port Priority",
          tagStyle: "caution",
          honorsFederalism: false,
          meterDelta: { unity: -4, ports: 14, trust: 3 },
          delegationDelta: { upland: -8, delta: 10, maritime: 8 },
          outcomeText: "Repair crews swarm the delta wharves and rice shipments resume swiftly, though frontier delegates warn against top-down decrees."
        },
        {
          id: "r1_civic_compact",
          title: "Open-Hall Civic Compact",
          summary: "Publish daily roundtable minutes to townspeople, students, and harbor guilds while drafting slowly.",
          tag: "Civic Legitimacy",
          tagStyle: "federal",
          honorsFederalism: true,
          meterDelta: { unity: 6, ports: 4, trust: 12 },
          delegationDelta: { upland: 6, delta: 6, maritime: 6 },
          outcomeText: "Crowds outside cheer as printed minutes circulate through tea houses and docks, building early public faith in peaceful independence."
        }
      ]
    },
    {
      round: 2,
      year: 1947,
      kicker: "Round 2 \xB7 1947 \xB7 Highland Frontier Accord",
      title: "Regional Autonomy Guarantees",
      briefing: "Northern Frontier Councils insist on ironclad self-administration before joining the lowland federation. How will you anchor regional autonomy?",
      clauses: [
        {
          id: "r2_frontier_pact",
          title: "Binding Highland Autonomy & Customs Pact",
          summary: "Enshrine regional assemblies, local policing, and shared timber-and-river revenues in the constitution.",
          tag: "Honors Federalism",
          tagStyle: "federal",
          honorsFederalism: true,
          meterDelta: { unity: 12, ports: 3, trust: 8 },
          delegationDelta: { upland: 16, delta: 2, maritime: 6 },
          autonomyPledgeFor: ["upland"],
          outcomeText: "Frontier leaders stamp their jade seal onto the Highland Accord. Shared federalism silences secession rumors across the northern ridges."
        },
        {
          id: "r2_shared_council",
          title: "Phased Advisory Councils",
          summary: "Grant cultural councils immediately while keeping customs tariffs and river tolls under federal review.",
          tag: "Compromise",
          tagStyle: "caution",
          honorsFederalism: false,
          meterDelta: { unity: 4, ports: 8, trust: 2 },
          delegationDelta: { upland: -4, delta: 8, maritime: 6 },
          outcomeText: "Lowland planners secure predictable revenue for granaries, yet frontier envoys remain cautious about whether autonomy will endure."
        },
        {
          id: "r2_unitary_decree",
          title: "Single Unitary Administration",
          summary: "Unify all provincial budgets under the delta capital to speed postwar reconstruction.",
          tag: "Centralized",
          tagStyle: "risk",
          honorsFederalism: false,
          meterDelta: { unity: -12, ports: 12, trust: -8 },
          delegationDelta: { upland: -18, delta: 10, maritime: -4 },
          outcomeText: "Standardized ministries boost river shipping, but Northern Frontier envoys threaten to boycott future sessions."
        }
      ]
    },
    {
      round: 3,
      year: 1949,
      kicker: "Round 3 \xB7 1949 \xB7 Postwar Reconstruction",
      title: "Rice Port Rebuilding & River Dredging",
      briefing: "Silt-choked canals and war-damaged granaries stall rice exports. Meanwhile, a Student Peace March gathers outside calling for debt-free recovery.",
      outsideEvent: {
        type: "march",
        tag: "Outside the Hall \xB7 Student Peace March",
        title: "University Peace Marchers Surround the Courtyard",
        description: "Thousands of students carry lantern banners urging cooperative port rebuilding and zero coercive labor."
      },
      clauses: [
        {
          id: "r3_coop_ports",
          title: "Cooperative Delta & Maritime Port Trust",
          summary: "Jointly fund canal dredging and granary co-ops owned by delta farmers, harbor guilds, and regional councils.",
          tag: "Honors Federalism",
          tagStyle: "federal",
          honorsFederalism: true,
          meterDelta: { unity: 8, ports: 12, trust: 10 },
          delegationDelta: { upland: 5, delta: 12, maritime: 10 },
          autonomyPledgeFor: ["delta", "maritime"],
          outcomeText: "Student marchers applaud outside as cooperative barge leagues launch repaired rice boats down the cleared delta channels."
        },
        {
          id: "r3_export_syndicate",
          title: "Fast-Track Harbor Export Syndicate",
          summary: "Award rapid dredging contracts to major peninsula shipping houses for maximum tonnage.",
          tag: "High Output",
          tagStyle: "caution",
          honorsFederalism: false,
          meterDelta: { unity: -3, ports: 16, trust: -7 },
          delegationDelta: { upland: -3, delta: 4, maritime: 14 },
          outcomeText: "Cranes rise along the bay in record time, though student speakers denounce the deal for sidelining smallholder rice growers."
        },
        {
          id: "r3_student_corps",
          title: "Civic Reconstruction & Literacy Corps",
          summary: "Invite student marchers into a paid rural canal-repair and village-school program.",
          tag: "Public Trust",
          tagStyle: "federal",
          honorsFederalism: true,
          meterDelta: { unity: 7, ports: 7, trust: 14 },
          delegationDelta: { upland: 7, delta: 8, maritime: 4 },
          outcomeText: "Young volunteers head up-river with survey tools and textbooks, lifting civic spirit across both lowlands and highlands."
        }
      ]
    },
    {
      round: 4,
      year: 1951,
      kicker: "Round 4 \xB7 1951 \xB7 Trade Strike Crisis",
      title: "Dockworkers\u2019 & River-Barge Trade Strike",
      briefing: "Rice prices have surged while dock wages lagged. Harbor loaders and river-barge guilds have halted shipping! Worker solidarity rallies fill the wharf avenues.",
      outsideEvent: {
        type: "strike",
        tag: "Trade Strike Alert \xB7 Worker Solidarity Rally",
        title: "Delta Wharves & Barge Guilds Walk Out!",
        description: "Rice barges sit idle in the harbor. Unresolved labor grievances threaten Rice Port Recovery and Public Trust.",
        strikeActive: true
      },
      clauses: [
        {
          id: "r4_fair_charter",
          title: "Fair Port Labor & Rice-Ration Charter",
          summary: "Mediate living dock wages, safety boards, and subsidized rice rations jointly backed by all regions.",
          tag: "Resolves Strike",
          tagStyle: "federal",
          honorsFederalism: true,
          clearsStrike: true,
          meterDelta: { unity: 9, ports: 8, trust: 14 },
          delegationDelta: { upland: 4, delta: 10, maritime: 12 },
          outcomeText: "Dockworker stewards shake hands with maritime guild masters. Barges cast off by dusk to cheers from the solidarity rally!"
        },
        {
          id: "r4_arbitration_board",
          title: "Tripartite Wage Arbitration Board",
          summary: "Reopen essential rice piers immediately under a neutral panel of judges, union delegates, and merchants.",
          tag: "Balanced Mediation",
          tagStyle: "caution",
          honorsFederalism: true,
          clearsStrike: true,
          meterDelta: { unity: 6, ports: 11, trust: 6 },
          delegationDelta: { upland: 5, delta: 8, maritime: 7 },
          outcomeText: "Essential grain shipments resume within forty-eight hours while both sides submit wage ledgers to the neutral board."
        },
        {
          id: "r4_emergency_requisition",
          title: "Emergency Port Requisition Order",
          summary: "Order provincial guards to reopen the piers and compel rice loading without wage concessions.",
          tag: "Heavy-Handed",
          tagStyle: "risk",
          honorsFederalism: false,
          clearsStrike: true,
          meterDelta: { unity: -11, ports: 6, trust: -16 },
          delegationDelta: { upland: -6, delta: -10, maritime: -14 },
          outcomeText: "Grain crates move under tense guard, but angry solidarity marches echo through the night and trust in the roundtable plunges."
        }
      ]
    },
    {
      round: 5,
      year: 1953,
      kicker: "Round 5 \xB7 1953 \xB7 Pluralism & Rights",
      title: "Minority-Rights & Cultural Heritage Pact",
      briefing: "Drummers and lantern bearers hold a Cultural Festival Protest outside the hall, asking whether minority languages, faiths, and customary courts will be protected.",
      outsideEvent: {
        type: "festival",
        tag: "Outside the Hall \xB7 Cultural Festival Protest",
        title: "Multi-Ethnic Lantern Procession at the Gates",
        description: "Highland weavers, coastal fishers, and urban artisans rally peacefully for constitutional cultural protections."
      },
      clauses: [
        {
          id: "r5_plural_bill",
          title: "Constitutional Bill of Minority & Linguistic Rights",
          summary: "Recognize regional languages in schools and courts, guarantee freedom of worship, and protect customary land.",
          tag: "Honors Federalism",
          tagStyle: "federal",
          honorsFederalism: true,
          meterDelta: { unity: 13, ports: 3, trust: 13 },
          delegationDelta: { upland: 15, delta: 7, maritime: 10 },
          autonomyPledgeFor: ["upland", "delta", "maritime"],
          outcomeText: "Lanterns rise above the courtyard in celebration. Every delegation hails the Bill of Rights as the heart of a lasting federation."
        },
        {
          id: "r5_federated_schools",
          title: "Bilingual Civic Education & Trade Courts",
          summary: "Fund dual-language public schools and maritime commercial courts while deferring land-title reform.",
          tag: "Pragmatic Pact",
          tagStyle: "caution",
          honorsFederalism: true,
          meterDelta: { unity: 7, ports: 9, trust: 6 },
          delegationDelta: { upland: 6, delta: 9, maritime: 9 },
          outcomeText: "Merchants and educators welcome the bilingual charter, smoothing inter-regional trade and port administration."
        },
        {
          id: "r5_single_language",
          title: "Single-Script Administrative Decree",
          summary: "Mandate one official language across all courts and port customs offices to cut bureaucracy.",
          tag: "Assimilative",
          tagStyle: "risk",
          honorsFederalism: false,
          meterDelta: { unity: -13, ports: 7, trust: -12 },
          delegationDelta: { upland: -16, delta: 4, maritime: -10 },
          outcomeText: "Customs ledgers simplify, yet festival drummers fall silent in protest as upland and coastal communities feel sidelined."
        }
      ]
    },
    {
      round: 6,
      year: 1955,
      kicker: "Round 6 \xB7 1955 \xB7 Diplomatic Intrigue",
      title: "The Unexpected Foreign Delegate",
      briefing: "An uninvited foreign envoy arrives by steamer demanding a seat at the constitutional roundtable, offering generous port cranes and reconstruction credit.",
      outsideEvent: {
        type: "foreign",
        tag: "Surprise Arrival \xB7 Uninvited Foreign Envoy",
        title: "Foreign Delegate Demands a Seat at the Table",
        description: "The crimson-sealed envoy promises instant harbor funding\u2014but whispers suggest hidden clauses buried in the annex."
      },
      hasForeignEnvoy: true,
      foreignInitialClaim: 'Envoy Offer: "Grant our trade delegation a voting seat on your constitution, and we will finance immediate deep-water rice cranes."',
      foreignHiddenTerms: "EXPOSED ANNEX IV-B: Secretly locks 15-year preferential port tariffs, foreign veto over river-delta rice exports, and extraterritorial harbor jurisdiction!",
      clauses: [
        {
          id: "r6_expose_reject",
          title: "Expose Hidden Terms & Protect Sovereignty",
          summary: "Read Annex IV-B aloud to the hall, decline the foreign seat, and rally domestic regions to fund port cranes together.",
          tag: "Sovereign Stand",
          tagStyle: "federal",
          honorsFederalism: true,
          foreignAction: "expose",
          meterDelta: { unity: 13, ports: 2, trust: 14 },
          delegationDelta: { upland: 11, delta: 12, maritime: 9 },
          outcomeText: "Gasps ripple across the chamber as the secret tariff annex is exposed! The envoy departs empty-handed, and domestic pride surges."
        },
        {
          id: "r6_sovereign_counter",
          title: "Sovereignty-Preserving Trade Counter-Offer",
          summary: "Refuse any constitutional seat, strike out hidden tariffs, and offer a fair, time-limited mutual rice trade treaty.",
          tag: "Shrewd Diplomacy",
          tagStyle: "federal",
          honorsFederalism: true,
          foreignAction: "counter",
          meterDelta: { unity: 8, ports: 11, trust: 8 },
          delegationDelta: { upland: 7, delta: 9, maritime: 12 },
          outcomeText: "Caught off guard by your firm counter-draft, the envoy signs a strictly equal shipping pact\u2014keeping constitutional sovereignty intact while upgrading cranes."
        },
        {
          id: "r6_concede_seat",
          title: "Grant Roundtable Seat for Immediate Port Aid",
          summary: "Accept the envoy\u2019s seat and annexed tariff privileges in exchange for rapid harbor capital.",
          tag: "Sovereignty Risk",
          tagStyle: "risk",
          honorsFederalism: false,
          foreignAction: "concede",
          meterDelta: { unity: -14, ports: 16, trust: -16 },
          delegationDelta: { upland: -12, delta: -12, maritime: -6 },
          outcomeText: "Foreign cranes arrive at the wharves, but crowds outside denounce the hidden tariff concessions as a return to colonial leverage."
        }
      ]
    },
    {
      round: 7,
      year: 1957,
      kicker: "Round 7 \xB7 1957 \xB7 Independence Ratification",
      title: "Final Sovereignty & Federation Constitution",
      briefing: "Twelve years of negotiation culminate today. Draft the closing constitutional accord that will define the independent federation for generations.",
      clauses: [
        {
          id: "r7_emerald_federation",
          title: "Mutual Federalism & Shared Prosperity Charter",
          summary: "Enshrine permanent regional autonomy, minority safeguards, and a federated rice-port revenue compact.",
          tag: "Grand Accord",
          tagStyle: "federal",
          honorsFederalism: true,
          meterDelta: { unity: 12, ports: 10, trust: 12 },
          delegationDelta: { upland: 12, delta: 12, maritime: 12 },
          outcomeText: "All three emerald-gold regional seals press into warm wax together. Bells ring from the northern hills to the straits harbors as independence dawns!"
        },
        {
          id: "r7_mercantile_union",
          title: "Free-Port Commercial Federation",
          summary: "Anchor independence around low-tariff maritime trade corridors and joint delta-harbor boards.",
          tag: "Economic Focus",
          tagStyle: "caution",
          honorsFederalism: true,
          meterDelta: { unity: 6, ports: 15, trust: 6 },
          delegationDelta: { upland: 4, delta: 10, maritime: 14 },
          outcomeText: "Cargo vessels sound their horns across the straits as the new federation enters world trade on its own sovereign terms."
        },
        {
          id: "r7_provisional_union",
          title: "Cautious Provisional Independence Pact",
          summary: "Declare peaceful sovereignty immediately while postponing disputed federal tax formulas for a future parliament.",
          tag: "Careful Exit",
          tagStyle: "caution",
          honorsFederalism: false,
          meterDelta: { unity: 4, ports: 5, trust: 7 },
          delegationDelta: { upland: 3, delta: 5, maritime: 5 },
          outcomeText: "Independence is peacefully proclaimed, leaving future parliaments to refine the delicate balance between center and frontier."
        }
      ]
    }
  ];
  function evaluateLegacy(meters, delegations, harmonyStreak, collapsedEarly) {
    const avgMeter = Math.round((meters.unity + meters.ports + meters.trust) / 3);
    const minDelegation = Math.min(delegations.upland.trust, delegations.delta.trust, delegations.maritime.trust);
    const finalScore = Math.max(
      0,
      Math.round(meters.unity * 4 + meters.ports * 4 + meters.trust * 4 + harmonyStreak * 45 + minDelegation * 2)
    );
    if (collapsedEarly) {
      return {
        rank: "Roundtable Suspended",
        title: "Constitutional Breakdown",
        summary: "Confidence in the roundtable collapsed before 1957. Without mutual federalism and public legitimacy, regional delegations withdrew to regroup.",
        collapsedEarly: true,
        finalScore
      };
    }
    if (avgMeter >= 76 && minDelegation >= 60 && harmonyStreak >= 3) {
      return {
        rank: "Gold Seal \xB7 S-Rank Legacy",
        title: "Sovereign Emerald Federation",
        summary: "A landmark triumph of postwar diplomacy! By honoring highland autonomy, protecting minority rights, resolving port strikes fairly, and defending sovereignty, you forged a prosperous, peaceful multi-ethnic federation.",
        collapsedEarly: false,
        finalScore
      };
    }
    if (avgMeter >= 62 && minDelegation >= 45) {
      return {
        rank: "Jade Seal \xB7 A-Rank Legacy",
        title: "Resilient River-Delta Commonwealth",
        summary: "Independence is achieved with restored rice ports and broad regional cooperation. Though lively parliamentary debates lie ahead, your federal accords endure.",
        collapsedEarly: false,
        finalScore
      };
    }
    if (avgMeter >= 45) {
      return {
        rank: "Brass Seal \xB7 B-Rank Legacy",
        title: "Fragile Compromise Union",
        summary: "Sovereignty is peacefully proclaimed in 1957, but uneven port recovery or strained trust among regional councils leaves the young federation vulnerable to future friction.",
        collapsedEarly: false,
        finalScore
      };
    }
    return {
      rank: "Wax Seal \xB7 C-Rank Legacy",
      title: "Fractured Dominion",
      summary: "The independence charter is signed under heavy public pressure and regional distrust. Rebuilding harmony across highlands, delta, and straits will take decades.",
      collapsedEarly: false,
      finalScore
    };
  }

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/events.ts
  var bus = new eventemitter3_default();

  // src/engine/RoundtableSim.ts
  function clamp(v, min = 0, max = 100) {
    return Math.max(min, Math.min(max, Math.round(v)));
  }
  var RoundtableSim = class {
    screen = "title";
    roundIndex = 0;
    // 0..6
    meters = { unity: 52, ports: 46, trust: 50 };
    harmonyStreak = 0;
    delegations = createInitialDelegations();
    focusedSeal = null;
    strikeActive = false;
    foreignTermsExposed = false;
    awaitingNextRound = false;
    lastOutcome = null;
    signedAccords = [];
    legacy = null;
    muted = false;
    elapsedSimSeconds = 0;
    getCurrentScenario() {
      return ROUND_SCENARIOS[Math.min(this.roundIndex, ROUND_SCENARIOS.length - 1)];
    }
    setMuted(muted) {
      this.muted = muted;
      this.emitState();
    }
    startNewGame() {
      this.screen = "playing";
      this.roundIndex = 0;
      this.meters = { unity: 52, ports: 46, trust: 50 };
      this.harmonyStreak = 0;
      this.delegations = createInitialDelegations();
      this.focusedSeal = null;
      this.strikeActive = false;
      this.foreignTermsExposed = false;
      this.awaitingNextRound = false;
      this.lastOutcome = null;
      this.signedAccords = [];
      this.legacy = null;
      this.syncRoundFlags();
      bus.emit("game:started");
      this.emitState();
    }
    syncRoundFlags() {
      const scenario = this.getCurrentScenario();
      this.strikeActive = Boolean(scenario.outsideEvent?.strikeActive);
      this.foreignTermsExposed = false;
      if (scenario.outsideEvent) {
        bus.emit("event:alert", scenario.outsideEvent.type);
      }
    }
    focusSeal(sealId) {
      this.focusedSeal = this.focusedSeal === sealId ? null : sealId;
      bus.emit("seal:focused", this.focusedSeal);
      this.emitState();
    }
    inspectForeignTerms() {
      if (this.screen !== "playing" || this.awaitingNextRound) return;
      const scenario = this.getCurrentScenario();
      if (!scenario.hasForeignEnvoy || this.foreignTermsExposed) return;
      this.foreignTermsExposed = true;
      bus.emit("foreign:exposed");
      this.emitState();
    }
    selectClause(clauseId) {
      if (this.screen !== "playing" || this.awaitingNextRound) return;
      const scenario = this.getCurrentScenario();
      const clause = scenario.clauses.find((c) => c.id === clauseId);
      if (!clause) return;
      const ids = ["upland", "delta", "maritime"];
      for (const id of ids) {
        const delta = clause.delegationDelta[id] ?? 0;
        this.delegations[id].trust = clamp(this.delegations[id].trust + delta);
        if (clause.autonomyPledgeFor?.includes(id)) {
          this.delegations[id].autonomyHonored = true;
        }
        this.updateDelegationStatusNote(id);
      }
      const minDelTrust = Math.min(
        this.delegations.upland.trust,
        this.delegations.delta.trust,
        this.delegations.maritime.trust
      );
      let harmonyBonus = 0;
      if (clause.honorsFederalism && minDelTrust >= 40) {
        this.harmonyStreak += 1;
        if (this.harmonyStreak >= 2) {
          harmonyBonus = Math.min(6, 1 + this.harmonyStreak);
        }
      } else if (!clause.honorsFederalism) {
        this.harmonyStreak = 0;
      }
      const exposeExtraTrust = clause.foreignAction === "expose" && this.foreignTermsExposed ? 4 : 0;
      const appliedDelta = {
        unity: clause.meterDelta.unity + harmonyBonus,
        ports: clause.meterDelta.ports + (harmonyBonus > 0 ? Math.ceil(harmonyBonus / 2) : 0),
        trust: clause.meterDelta.trust + exposeExtraTrust
      };
      this.meters = {
        unity: clamp(this.meters.unity + appliedDelta.unity),
        ports: clamp(this.meters.ports + appliedDelta.ports),
        trust: clamp(this.meters.trust + appliedDelta.trust)
      };
      const strikeResolved = this.strikeActive && Boolean(clause.clearsStrike);
      if (strikeResolved) {
        this.strikeActive = false;
      }
      this.signedAccords.push({
        round: scenario.round,
        year: scenario.year,
        issueTitle: scenario.title,
        clauseTitle: clause.title,
        honoredFederalism: clause.honorsFederalism
      });
      const outcome = {
        round: scenario.round,
        year: scenario.year,
        clause,
        meterDeltaApplied: appliedDelta,
        harmonyBonusApplied: harmonyBonus,
        harmonyStreak: this.harmonyStreak,
        strikeResolved
      };
      this.lastOutcome = outcome;
      if (this.meters.unity <= 0 || this.meters.trust <= 0 || this.meters.ports <= 0) {
        this.screen = "gameover";
        this.awaitingNextRound = false;
        this.legacy = evaluateLegacy(this.meters, this.delegations, this.harmonyStreak, true);
        const snap2 = this.getSnapshot();
        bus.emit("accord:ratified", outcome, snap2);
        bus.emit("game:ended", true);
        this.emitState();
        return;
      }
      this.awaitingNextRound = true;
      const snap = this.getSnapshot();
      bus.emit("accord:ratified", outcome, snap);
      this.emitState();
    }
    advanceRound() {
      if (this.screen !== "playing" || !this.awaitingNextRound) return;
      this.awaitingNextRound = false;
      if (this.roundIndex >= ROUND_SCENARIOS.length - 1) {
        this.screen = "gameover";
        this.legacy = evaluateLegacy(this.meters, this.delegations, this.harmonyStreak, false);
        bus.emit("game:ended", false);
        this.emitState();
        return;
      }
      this.roundIndex += 1;
      this.focusedSeal = null;
      this.syncRoundFlags();
      this.emitState();
    }
    sim(seconds) {
      this.elapsedSimSeconds += Math.max(0, seconds);
    }
    getElapsedSimSeconds() {
      return this.elapsedSimSeconds;
    }
    updateDelegationStatusNote(id) {
      const d = this.delegations[id];
      if (d.trust >= 70) {
        d.statusNote = d.autonomyHonored ? "Firm federal partner; regional seal pledged with full confidence." : "Strong goodwill toward the roundtable mediator.";
      } else if (d.trust >= 45) {
        d.statusNote = d.autonomyHonored ? "Cooperative; watching that autonomy commitments stay honored." : "Engaged in talks, seeking stronger regional guarantees.";
      } else {
        d.statusNote = "Strained relations; delegates warn of walking out if ignored.";
      }
    }
    getScore() {
      const minDel = Math.min(
        this.delegations.upland.trust,
        this.delegations.delta.trust,
        this.delegations.maritime.trust
      );
      return Math.max(
        0,
        Math.round(
          this.meters.unity * 4 + this.meters.ports * 4 + this.meters.trust * 4 + this.harmonyStreak * 45 + minDel * 2
        )
      );
    }
    getSnapshot() {
      const scenario = this.getCurrentScenario();
      const lives = Math.max(
        0,
        (this.meters.unity > 0 ? 1 : 0) + (this.meters.ports > 0 ? 1 : 0) + (this.meters.trust > 0 ? 1 : 0)
      );
      return {
        screen: this.screen,
        round: scenario.round,
        totalRounds: ROUND_SCENARIOS.length,
        year: scenario.year,
        score: this.getScore(),
        lives,
        meters: { ...this.meters },
        harmonyStreak: this.harmonyStreak,
        delegations: {
          upland: { ...this.delegations.upland },
          delta: { ...this.delegations.delta },
          maritime: { ...this.delegations.maritime }
        },
        focusedSeal: this.focusedSeal,
        strikeActive: this.strikeActive,
        foreignPresent: Boolean(scenario.hasForeignEnvoy) && this.screen === "playing",
        foreignTermsExposed: this.foreignTermsExposed,
        awaitingNextRound: this.awaitingNextRound,
        lastOutcome: this.lastOutcome,
        signedAccords: [...this.signedAccords],
        legacy: this.legacy ? { ...this.legacy } : null,
        muted: this.muted,
        player: {
          role: "Constitutional Roundtable Mediator",
          harmonyStreak: this.harmonyStreak,
          accordsSigned: this.signedAccords.length
        }
      };
    }
    emitState() {
      bus.emit("state:changed", this.getSnapshot());
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var SEAL_LAYOUT = {
    upland: { u: 0.44, v: 0.27, texture: "seal_upland", label: "Northern Frontier" },
    delta: { u: 0.35, v: 0.56, texture: "seal_delta", label: "River-Delta" },
    maritime: { u: 0.64, v: 0.51, texture: "seal_maritime", label: "Straits Guilds" },
    foreign: { u: 0.77, v: 0.34, texture: "seal_foreign", label: "Foreign Envoy" }
  };
  var BARGE_PATHS = [
    [
      { u: 0.24, v: 0.28 },
      { u: 0.31, v: 0.42 },
      { u: 0.36, v: 0.57 },
      { u: 0.41, v: 0.72 }
    ],
    [
      { u: 0.46, v: 0.73 },
      { u: 0.56, v: 0.64 },
      { u: 0.62, v: 0.52 },
      { u: 0.68, v: 0.45 }
    ],
    [
      { u: 0.73, v: 0.56 },
      { u: 0.65, v: 0.66 },
      { u: 0.53, v: 0.73 },
      { u: 0.43, v: 0.75 }
    ]
  ];
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    snapshot;
    teakBg;
    mapImage;
    routeLines;
    lanternLeft;
    lanternRight;
    strikeGlow;
    seals = {};
    barges = [];
    mapLeft = 0;
    mapTop = 0;
    mapW = 1280;
    mapH = 720;
    pulseTime = 0;
    onStateChangedBound;
    onAccordRatifiedBound;
    onResizeBound;
    constructor() {
      super({ key: "MapScene" });
    }
    bindSim(sim) {
      this.sim = sim;
      this.snapshot = sim.getSnapshot();
    }
    preload() {
      this.load.image("roundtable_map", "assets/backgrounds/roundtable_map.png");
      this.load.image("seal_upland", "assets/sprites/seal_upland.png");
      this.load.image("seal_delta", "assets/sprites/seal_delta.png");
      this.load.image("seal_maritime", "assets/sprites/seal_maritime.png");
      this.load.image("seal_foreign", "assets/sprites/seal_foreign.png");
      this.load.image("river_barge", "assets/sprites/river_barge.png");
    }
    create() {
      this.seals = {};
      this.barges = [];
      this.pulseTime = 0;
      if (!this.snapshot && this.sim) {
        this.snapshot = this.sim.getSnapshot();
      }
      if (!this.textures.exists("gold_spark")) {
        const tex = this.textures.createCanvas("gold_spark", 16, 16);
        if (tex) {
          const ctx = tex.getContext();
          const grad = ctx.createRadialGradient(8, 8, 1, 8, 8, 8);
          grad.addColorStop(0, "rgba(255, 244, 196, 1)");
          grad.addColorStop(0.45, "rgba(212, 166, 74, 0.9)");
          grad.addColorStop(1, "rgba(31, 122, 88, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 16, 16);
          tex.refresh();
        }
      }
      this.teakBg = this.add.graphics().setDepth(0);
      this.mapImage = this.add.image(0, 0, "roundtable_map").setOrigin(0.5, 0.5).setDepth(1);
      this.routeLines = this.add.graphics().setDepth(2);
      this.strikeGlow = this.add.graphics().setDepth(3);
      for (let i = 0; i < BARGE_PATHS.length; i++) {
        const sprite = this.add.image(0, 0, "river_barge").setDepth(4).setAlpha(0.92);
        this.barges.push({
          sprite,
          path: BARGE_PATHS[i],
          progress: i * 0.34 % 1,
          speed: 0.032 + i * 7e-3
        });
      }
      const sealIds = ["upland", "delta", "maritime", "foreign"];
      for (const id of sealIds) {
        const cfg = SEAL_LAYOUT[id];
        const container = this.add.container(0, 0).setDepth(6);
        const ring = this.add.graphics();
        const sprite = this.add.image(0, 0, cfg.texture).setOrigin(0.5, 0.5);
        const labelBg = this.add.graphics();
        const labelText = this.add.text(0, 0, cfg.label, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#fbf0d4",
          stroke: "#1e1008",
          strokeThickness: 3
        }).setOrigin(0.5, 0.5);
        const trustText = this.add.text(0, 0, "", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11.5px",
          fontStyle: "bold",
          color: "#9bf2ca",
          stroke: "#1a0e06",
          strokeThickness: 3
        }).setOrigin(0.5, 0.5);
        container.add([ring, sprite, labelBg, labelText, trustText]);
        sprite.setInteractive({ useHandCursor: true });
        sprite.on("pointerdown", () => {
          if (this.snapshot?.screen === "playing") {
            this.sim.focusSeal(id);
          }
        });
        sprite.on("pointerover", () => {
          if (this.snapshot?.screen === "playing") {
            this.tweens.add({
              targets: sprite,
              scale: (this.seals[id]?.baseScale ?? 0.3) * 1.1,
              duration: 120,
              ease: "Quad.easeOut"
            });
          }
        });
        sprite.on("pointerout", () => {
          this.tweens.add({
            targets: sprite,
            scale: this.seals[id]?.baseScale ?? 0.3,
            duration: 120,
            ease: "Quad.easeOut"
          });
        });
        this.seals[id] = {
          id,
          u: cfg.u,
          v: cfg.v,
          container,
          sprite,
          ring,
          labelBg,
          labelText,
          trustText,
          baseScale: 0.3
        };
      }
      if (!this.textures.exists("lantern_glow")) {
        const tex = this.textures.createCanvas("lantern_glow", 256, 256);
        if (tex) {
          const ctx = tex.getContext();
          const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 128);
          grad.addColorStop(0, "rgba(255, 206, 112, 0.55)");
          grad.addColorStop(0.45, "rgba(255, 168, 64, 0.22)");
          grad.addColorStop(1, "rgba(255, 140, 40, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 256, 256);
          tex.refresh();
        }
      }
      this.lanternLeft = this.add.image(0, 0, "lantern_glow").setDepth(8).setBlendMode(import_phaser.default.BlendModes.ADD);
      this.lanternRight = this.add.image(0, 0, "lantern_glow").setDepth(8).setBlendMode(import_phaser.default.BlendModes.ADD);
      this.onStateChangedBound = (snap) => {
        const prevScreen = this.snapshot?.screen;
        this.snapshot = snap;
        if (prevScreen !== snap.screen) {
          this.layoutViewport(this.scale.width, this.scale.height);
        }
        this.refreshVisualState();
      };
      this.onAccordRatifiedBound = (outcome, snap) => {
        this.snapshot = snap;
        this.playStampCelebration(outcome);
      };
      this.onResizeBound = (gameSize) => {
        this.layoutViewport(gameSize.width, gameSize.height);
      };
      bus.on("state:changed", this.onStateChangedBound);
      bus.on("accord:ratified", this.onAccordRatifiedBound);
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        bus.off("state:changed", this.onStateChangedBound);
        bus.off("accord:ratified", this.onAccordRatifiedBound);
        this.scale.off("resize", this.onResizeBound);
      });
      this.layoutViewport(this.scale.width, this.scale.height);
      this.refreshVisualState();
      bus.emit("scene:ready");
    }
    getPanelWidth(vw, vh) {
      if (this.snapshot?.screen !== "playing") return 0;
      if (vh <= 460) {
        return Math.min(400, Math.max(320, vw * 0.47));
      }
      if (vw <= 900) {
        return Math.min(375, Math.max(295, vw * 0.44));
      }
      return Math.min(455, Math.max(330, vw * 0.36));
    }
    getHudHeight(vw, vh) {
      if (this.snapshot?.screen !== "playing") return 0;
      if (vh <= 460) return 42;
      if (vw <= 900) return 48;
      return 58;
    }
    layoutViewport(vw, vh) {
      if (!this.mapImage || vw <= 0 || vh <= 0) return;
      this.teakBg.clear();
      this.teakBg.fillGradientStyle(3809297, 3809297, 1904391, 1904391, 1);
      this.teakBg.fillRect(0, 0, vw, vh);
      this.teakBg.lineStyle(1, 1313284, 0.35);
      const plankStep = Math.max(48, Math.round(vh / 10));
      for (let y = plankStep; y < vh; y += plankStep) {
        this.teakBg.lineBetween(0, y, vw, y);
      }
      const panelW = this.getPanelWidth(vw, vh);
      const hudH = this.getHudHeight(vw, vh);
      const availW = Math.max(240, vw - panelW);
      const availH = Math.max(200, vh - hudH);
      const texW = 2048;
      const texH = 1024;
      let scale;
      if (this.snapshot?.screen === "playing") {
        const fitScale = Math.min(availW * 0.98 / texW, availH * 0.96 / texH);
        scale = Math.max(fitScale, Math.min(availW / (texW * 0.86), availH / (texH * 0.88)));
      } else {
        scale = Math.max(vw / texW, vh / texH);
      }
      this.mapW = texW * scale;
      this.mapH = texH * scale;
      const cx = availW * 0.5;
      const cy = hudH + availH * 0.5;
      this.mapImage.setPosition(cx, cy).setDisplaySize(this.mapW, this.mapH);
      this.mapLeft = cx - this.mapW * 0.5;
      this.mapTop = cy - this.mapH * 0.5;
      const sealDiameter = import_phaser.default.Math.Clamp(Math.min(this.mapW, this.mapH) * 0.145, 52, 92);
      const sealScale = sealDiameter / 256;
      const sealIds = ["upland", "delta", "maritime", "foreign"];
      for (const id of sealIds) {
        const visual = this.seals[id];
        if (!visual) continue;
        visual.baseScale = sealScale;
        const sx = this.mapLeft + visual.u * this.mapW;
        const sy = this.mapTop + visual.v * this.mapH;
        visual.container.setPosition(sx, sy);
        visual.sprite.setScale(sealScale);
        visual.labelText.setPosition(0, sealDiameter * 0.58);
        visual.trustText.setPosition(0, sealDiameter * 0.58 + 15);
        visual.labelBg.clear();
        const boxW = Math.max(visual.labelText.width + 16, 94);
        visual.labelBg.fillStyle(2035976, 0.84);
        visual.labelBg.lineStyle(1, 13936202, 0.65);
        visual.labelBg.fillRoundedRect(-boxW * 0.5, sealDiameter * 0.58 - 9, boxW, 32, 6);
        visual.labelBg.strokeRoundedRect(-boxW * 0.5, sealDiameter * 0.58 - 9, boxW, 32, 6);
      }
      const bargeScale = import_phaser.default.Math.Clamp(this.mapW / 5400, 0.13, 0.24);
      for (const b of this.barges) {
        b.sprite.setScale(bargeScale);
      }
      this.drawFederationRoutes();
      this.refreshVisualState();
    }
    drawFederationRoutes() {
      this.routeLines.clear();
      if (!this.snapshot) return;
      const up = this.seals.upland?.container;
      const de = this.seals.delta?.container;
      const ma = this.seals.maritime?.container;
      if (!up || !de || !ma) return;
      const harmony = this.snapshot.harmonyStreak;
      const lineColor = harmony >= 2 ? 4904602 : 13936202;
      const alpha = this.snapshot.screen === "playing" ? 0.52 : 0.25;
      this.routeLines.lineStyle(harmony >= 2 ? 3.5 : 2.5, lineColor, alpha);
      this.routeLines.lineBetween(up.x, up.y, de.x, de.y);
      this.routeLines.lineBetween(de.x, de.y, ma.x, ma.y);
      this.routeLines.lineBetween(up.x, up.y, ma.x, ma.y);
    }
    refreshVisualState() {
      if (!this.snapshot || !this.seals.upland) return;
      const isPlaying = this.snapshot.screen === "playing";
      this.drawFederationRoutes();
      const sealIds = ["upland", "delta", "maritime", "foreign"];
      for (const id of sealIds) {
        const visual = this.seals[id];
        if (!visual) continue;
        if (id === "foreign") {
          visual.container.setVisible(isPlaying && this.snapshot.foreignPresent);
          visual.trustText.setText(this.snapshot.foreignTermsExposed ? "Annex Exposed!" : "Hidden Terms?");
          visual.trustText.setColor(this.snapshot.foreignTermsExposed ? "#ff9c94" : "#f5d27a");
        } else {
          visual.container.setVisible(isPlaying);
          const del = this.snapshot.delegations[id];
          const pledgeMark = del.autonomyHonored ? " \u2605" : "";
          visual.trustText.setText(`Trust ${del.trust}%${pledgeMark}`);
          visual.trustText.setColor(del.trust >= 60 ? "#9bf2ca" : del.trust >= 40 ? "#f4d382" : "#ff9990");
        }
        this.drawSealRing(visual);
      }
      const ports = this.snapshot.meters.ports;
      const activeBarges = ports >= 68 ? 3 : ports >= 40 ? 2 : 1;
      for (let i = 0; i < this.barges.length; i++) {
        this.barges[i].sprite.setVisible(i < activeBarges);
      }
    }
    drawSealRing(visual) {
      visual.ring.clear();
      const radius = visual.baseScale * 136;
      const focused = this.snapshot.focusedSeal === visual.id;
      if (visual.id === "foreign") {
        visual.ring.lineStyle(focused ? 4 : 2.5, 15227472, focused ? 0.95 : 0.65);
        visual.ring.strokeCircle(0, 0, radius + (focused ? 6 : 2));
        return;
      }
      const del = this.snapshot.delegations[visual.id];
      const ratio = import_phaser.default.Math.Clamp(del.trust / 100, 0.05, 1);
      const arcColor = del.trust >= 60 ? 3854737 : del.trust >= 40 ? 15250508 : 14702159;
      visual.ring.lineStyle(4, 1707526, 0.7);
      visual.ring.strokeCircle(0, 0, radius + 3);
      visual.ring.lineStyle(4, arcColor, 0.92);
      visual.ring.beginPath();
      visual.ring.arc(0, 0, radius + 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio, false);
      visual.ring.strokePath();
      if (focused) {
        visual.ring.lineStyle(2.5, 16773301, 0.95);
        visual.ring.strokeCircle(0, 0, radius + 10);
      }
    }
    playStampCelebration(outcome) {
      const targetIds = ["upland", "delta", "maritime"];
      for (const id of targetIds) {
        const visual = this.seals[id];
        if (!visual) continue;
        const delta = outcome.clause.delegationDelta[id] ?? 0;
        this.tweens.add({
          targets: visual.sprite,
          scale: visual.baseScale * (delta >= 0 ? 1.18 : 0.92),
          duration: 130,
          yoyo: true,
          ease: "Back.easeOut"
        });
        if (delta !== 0) {
          const sign = delta > 0 ? "+" : "";
          const color = delta > 0 ? "#9bf2ca" : "#ff9c94";
          const floatText = this.add.text(visual.container.x, visual.container.y - 28, `${sign}${delta} Trust`, {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "15px",
            fontStyle: "bold",
            color,
            stroke: "#1a0d06",
            strokeThickness: 4
          }).setOrigin(0.5).setDepth(12);
          this.tweens.add({
            targets: floatText,
            y: floatText.y - 34,
            alpha: 0,
            duration: 1150,
            ease: "Cubic.easeOut",
            onComplete: () => floatText.destroy()
          });
        }
      }
      const deltaSeal = this.seals.delta?.container;
      if (deltaSeal && this.textures.exists("gold_spark")) {
        const emitter = this.add.particles(deltaSeal.x, deltaSeal.y, "gold_spark", {
          speed: { min: 45, max: 140 },
          scale: { start: 1.1, end: 0 },
          alpha: { start: 0.95, end: 0 },
          lifespan: 650,
          quantity: 18,
          blendMode: "ADD",
          emitting: false
        }).setDepth(11);
        emitter.explode(18);
        this.time.delayedCall(750, () => emitter.destroy());
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.pulseTime += dt;
      const flicker = 0.55 + Math.sin(this.pulseTime * 2.4) * 0.08 + Math.sin(this.pulseTime * 5.1) * 0.04;
      const glowSize = Math.min(this.mapW, this.mapH) * 0.65;
      this.lanternLeft.setPosition(this.mapLeft + this.mapW * 0.05, this.mapTop + this.mapH * 0.07).setDisplaySize(glowSize, glowSize).setAlpha(flicker);
      this.lanternRight.setPosition(this.mapLeft + this.mapW * 0.95, this.mapTop + this.mapH * 0.07).setDisplaySize(glowSize, glowSize).setAlpha(flicker * 0.96);
      this.strikeGlow.clear();
      if (this.snapshot?.strikeActive && this.seals.delta) {
        const pulse = 0.22 + 0.16 * Math.sin(this.pulseTime * 5.2);
        const cx = this.seals.delta.container.x;
        const cy = this.seals.delta.container.y;
        this.strikeGlow.fillStyle(14235689, pulse);
        this.strikeGlow.fillCircle(cx, cy, this.seals.delta.baseScale * 220);
      }
      const speedFactor = this.snapshot?.strikeActive ? 0.06 : 0.65 + (this.snapshot?.meters.ports ?? 50) / 100;
      for (const b of this.barges) {
        if (!b.sprite.visible) continue;
        b.progress = (b.progress + b.speed * speedFactor * dt) % 1;
        const segCount = b.path.length - 1;
        const scaled = b.progress * segCount;
        const idx = Math.min(segCount - 1, Math.floor(scaled));
        const localT = scaled - idx;
        const p0 = b.path[idx];
        const p1 = b.path[idx + 1];
        const u = import_phaser.default.Math.Linear(p0.u, p1.u, localT);
        const v = import_phaser.default.Math.Linear(p0.v, p1.v, localT);
        const x = this.mapLeft + u * this.mapW;
        const y = this.mapTop + v * this.mapH;
        const angle = Math.atan2((p1.v - p0.v) * this.mapH, (p1.u - p0.u) * this.mapW);
        b.sprite.setPosition(x, y).setRotation(angle);
      }
    }
  };

  // src/ui/OverlayUI.ts
  function formatDelta(label, val) {
    if (val === 0) return "";
    const sign = val > 0 ? "+" : "";
    const cls = val > 0 ? "pos" : "neg";
    return `<span class="chip ${cls}">${sign}${val} ${label}</span>`;
  }
  function formatReaction(shortName, val) {
    if (val === 0) return `<span>${shortName} 0</span>`;
    const sign = val > 0 ? "+" : "";
    const cls = val > 0 ? "react-pos" : "react-neg";
    return `<span>${shortName} <strong class="${cls}">${sign}${val}</strong></span>`;
  }
  var OverlayUI = class {
    root;
    sim;
    audio;
    sceneReady = false;
    ledgerOpen = false;
    lastSnap;
    constructor(root, sim, audio) {
      this.root = root;
      this.sim = sim;
      this.audio = audio;
      this.lastSnap = sim.getSnapshot();
      bus.on("scene:ready", () => {
        this.sceneReady = true;
        this.render(this.lastSnap);
      });
      bus.on("state:changed", (snap) => {
        this.lastSnap = snap;
        this.render(snap);
      });
      this.render(this.lastSnap);
    }
    render(snap) {
      if (snap.screen === "title") {
        this.renderTitle();
        return;
      }
      const scenario = this.sim.getCurrentScenario();
      const unityCrit = snap.meters.unity <= 25 ? "critical" : "unity";
      const portsCrit = snap.meters.ports <= 25 ? "critical" : "ports";
      const trustCrit = snap.meters.trust <= 25 ? "critical" : "trust";
      const harmonyClass = snap.harmonyStreak >= 2 ? "harmony-pill" : "harmony-pill inactive";
      const harmonyLabel = snap.harmonyStreak >= 2 ? `Harmony \xD7${snap.harmonyStreak}` : `Harmony ${snap.harmonyStreak}`;
      const outsideHtml = scenario.outsideEvent ? `
      <div id="outside-banner" class="interactive ${scenario.outsideEvent.type === "strike" ? "crisis" : scenario.outsideEvent.type === "foreign" ? "foreign" : ""}">
        <div class="banner-tag">${scenario.outsideEvent.tag}</div>
        <div class="banner-title">${scenario.outsideEvent.title}</div>
        <div class="banner-desc">${scenario.outsideEvent.description}</div>
      </div>` : "<div></div>";
      const dossierHtml = this.buildDossierHtml(snap);
      const rightPanelContent = snap.awaitingNextRound && snap.lastOutcome ? this.buildOutcomeHtml(snap) : this.buildDraftingHtml(snap);
      const ledgerModalHtml = this.ledgerOpen ? this.buildLedgerModalHtml(snap) : "";
      const legacyModalHtml = snap.screen === "gameover" && snap.legacy ? this.buildLegacyModalHtml(snap) : "";
      this.root.innerHTML = `
      <header id="hud-bar" class="interactive">
        <div class="hud-left">
          <div class="year-badge">
            <span class="year-val">${snap.year}</span>
            <span class="round-val">Round ${snap.round}/${snap.totalRounds}</span>
          </div>
          <div class="${harmonyClass}" title="Consecutive rounds honoring mutual federalism">${harmonyLabel}</div>
        </div>

        <div class="hud-meters">
          <div class="meter-box">
            <div class="meter-head">
              <span>National Unity</span>
              <span class="meter-val ${snap.meters.unity <= 25 ? "danger" : ""}">${snap.meters.unity}</span>
            </div>
            <div class="meter-track"><div class="meter-fill ${unityCrit}" style="width:${snap.meters.unity}%"></div></div>
          </div>

          <div class="meter-box">
            <div class="meter-head">
              <span>Rice Ports</span>
              <span class="meter-val ${snap.meters.ports <= 25 ? "danger" : ""}">${snap.meters.ports}</span>
            </div>
            <div class="meter-track"><div class="meter-fill ${portsCrit}" style="width:${snap.meters.ports}%"></div></div>
          </div>

          <div class="meter-box">
            <div class="meter-head">
              <span>Public Trust</span>
              <span class="meter-val ${snap.meters.trust <= 25 ? "danger" : ""}">${snap.meters.trust}</span>
            </div>
            <div class="meter-track"><div class="meter-fill ${trustCrit}" style="width:${snap.meters.trust}%"></div></div>
          </div>
        </div>

        <div class="hud-actions">
          <button id="btn-ledger" class="btn-hud" type="button" title="View signed accords">Accords (${snap.signedAccords.length})</button>
          <button id="btn-mute" class="btn-hud" type="button" aria-label="Toggle Audio">${snap.muted ? "Muted" : "Sound"}</button>
        </div>
      </header>

      <main id="play-workspace">
        <section id="map-overlay-zone">
          ${outsideHtml}
          ${dossierHtml}
        </section>

        <aside id="accord-panel" class="interactive">
          ${rightPanelContent}
        </aside>
      </main>

      ${ledgerModalHtml}
      ${legacyModalHtml}
    `;
      this.bindPlayListeners();
    }
    renderTitle() {
      const readyAttr = this.sceneReady ? "" : "disabled";
      const btnText = this.sceneReady ? "Convene Roundtable" : "Preparing Map\u2026";
      const isCoarse = window.matchMedia?.("(pointer: coarse)")?.matches;
      const hintText = isCoarse ? "Tap regional seals on the map to inspect delegations, then draft constitutional accords." : "Click regional seals on the map to inspect delegations, or press 1\u20133 to enact clauses.";
      this.root.innerHTML = `
      <div id="title-screen">
        <div class="title-card">
          <div class="title-era">Postwar Southeast Asia \xB7 1945\u20131957</div>
          <h1 class="title-heading">Delta Unity Roundtable</h1>
          <p class="title-desc">
            Mediate across upland frontier councils, river-delta lowlands, and straits maritime guilds to build an inclusive multi-ethnic federation, rebuild postwar rice ports, and secure peaceful sovereignty.
          </p>
          <div class="title-pillars">
            <div class="pillar-chip"><strong>Mutual Federalism</strong>Honor autonomy pledges for Harmony bonuses</div>
            <div class="pillar-chip"><strong>Rice Port Recovery</strong>Mediate dock strikes &amp; restore river trade</div>
            <div class="pillar-chip"><strong>Sovereign Stand</strong>Expose hidden terms from foreign envoys</div>
          </div>
          <button id="btn-start" class="btn-primary" type="button" ${readyAttr}>${btnText}</button>
          <div class="title-hint">${hintText}</div>
        </div>
      </div>
    `;
      const startBtn = this.root.querySelector("#btn-start");
      startBtn?.addEventListener("click", () => {
        if (!this.sceneReady) return;
        void this.audio.unlockAndStart().then(() => this.audio.playParchment());
        this.sim.startNewGame();
      });
    }
    buildDossierHtml(snap) {
      if (!snap.focusedSeal) {
        return `<div class="map-tip">Tip: Tap any emerald-gold seal on the map to inspect its delegation.</div>`;
      }
      if (snap.focusedSeal === "foreign") {
        const scenario = this.sim.getCurrentScenario();
        return `
        <div id="delegation-dossier" class="interactive">
          <div class="dossier-top">
            <span class="dossier-name">Uninvited Foreign Envoy</span>
            <span class="dossier-trust low">${snap.foreignTermsExposed ? "Terms Exposed" : "Unverified"}</span>
            <button id="btn-close-dossier" class="dossier-close" type="button" aria-label="Close">\xD7</button>
          </div>
          <div class="dossier-meta">
            ${snap.foreignTermsExposed ? scenario.foreignHiddenTerms : scenario.foreignInitialClaim}
          </div>
        </div>
      `;
      }
      const del = snap.delegations[snap.focusedSeal];
      const trustCls = del.trust < 45 ? "low" : "";
      return `
      <div id="delegation-dossier" class="interactive">
        <div class="dossier-top">
          <span class="dossier-name">${del.name}</span>
          <span class="dossier-trust ${trustCls}">Trust ${del.trust}%${del.autonomyHonored ? " \xB7 Autonomy Honored" : ""}</span>
          <button id="btn-close-dossier" class="dossier-close" type="button" aria-label="Close">\xD7</button>
        </div>
        <div class="dossier-meta">
          <strong>${del.regionLabel}:</strong> ${del.coreDemand}<br />
          <em>Status:</em> ${del.statusNote}
        </div>
      </div>
    `;
    }
    buildDraftingHtml(snap) {
      const scenario = this.sim.getCurrentScenario();
      let foreignHtml = "";
      if (scenario.hasForeignEnvoy) {
        if (snap.foreignTermsExposed) {
          foreignHtml = `
          <div class="foreign-dossier-box">
            <p><strong>${scenario.foreignHiddenTerms}</strong></p>
          </div>
        `;
        } else {
          foreignHtml = `
          <div class="foreign-dossier-box">
            <p>${scenario.foreignInitialClaim}</p>
            <button id="btn-inspect-foreign" class="btn-investigate" type="button">Inspect Hidden Terms (Free)</button>
          </div>
        `;
        }
      }
      const clausesHtml = scenario.clauses.map((c, idx) => this.buildClauseCardHtml(c, idx)).join("");
      return `
      <div class="issue-header">
        <div class="issue-kicker">${scenario.kicker}</div>
        <h2 class="issue-title">${scenario.title}</h2>
        <p class="issue-brief">${scenario.briefing}</p>
      </div>
      ${foreignHtml}
      <div class="clauses-list">
        ${clausesHtml}
      </div>
    `;
    }
    buildClauseCardHtml(c, idx) {
      const tagCls = c.tagStyle === "federal" ? "" : c.tagStyle === "caution" ? "caution" : "risk";
      const chips = [
        formatDelta("Unity", c.meterDelta.unity),
        formatDelta("Ports", c.meterDelta.ports),
        formatDelta("Trust", c.meterDelta.trust)
      ].filter(Boolean).join("");
      const reactions = [
        formatReaction("Highlands", c.delegationDelta.upland),
        formatReaction("Delta", c.delegationDelta.delta),
        formatReaction("Maritime", c.delegationDelta.maritime)
      ].join(" \xB7 ");
      return `
      <button class="clause-card" type="button" data-clause-id="${c.id}">
        <div class="clause-top">
          <span class="clause-title">${idx + 1}. ${c.title}</span>
          <span class="clause-tag ${tagCls}">${c.tag}</span>
        </div>
        <div class="clause-summary">${c.summary}</div>
        <div class="clause-impacts">${chips}</div>
        <div class="clause-reactions">${reactions}</div>
      </button>
    `;
    }
    buildOutcomeHtml(snap) {
      const outcome = snap.lastOutcome;
      const chips = [
        formatDelta("Unity", outcome.meterDeltaApplied.unity),
        formatDelta("Ports", outcome.meterDeltaApplied.ports),
        formatDelta("Trust", outcome.meterDeltaApplied.trust)
      ].filter(Boolean).join("");
      const harmonyNote = outcome.harmonyBonusApplied > 0 ? `<div class="harmony-bonus-note">Federation Harmony Bonus (\xD7${outcome.harmonyStreak}): +${outcome.harmonyBonusApplied} Unity &amp; +${Math.ceil(outcome.harmonyBonusApplied / 2)} Rice Ports!</div>` : "";
      const nextLabel = snap.round >= snap.totalRounds ? "Seal 1957 Legacy \u2192" : "Next Round \u2192";
      return `
      <div class="outcome-box">
        <div class="outcome-kicker">Accord Sealed \xB7 ${outcome.year}</div>
        <h2 class="outcome-title">${outcome.clause.title}</h2>
        <p class="outcome-text">${outcome.clause.outcomeText}</p>
        <div class="clause-impacts">${chips}</div>
        ${harmonyNote}
        <button id="btn-next-round" class="btn-primary" type="button">${nextLabel}</button>
      </div>
    `;
    }
    buildLedgerModalHtml(snap) {
      const rows = snap.signedAccords.length === 0 ? `<div class="ledger-row"><span>No constitutional accords signed yet.</span></div>` : snap.signedAccords.map(
        (a) => `
            <div class="ledger-row">
              <span class="ledger-year">${a.year}</span>
              <span><strong>${a.clauseTitle}</strong> (${a.issueTitle})</span>
            </div>`
      ).join("");
      return `
      <div class="modal-backdrop" id="ledger-modal">
        <div class="modal-card">
          <div class="legacy-rank">Roundtable Archives \xB7 1945\u20131957</div>
          <h2 class="legacy-title">Signed Constitutional Accords</h2>
          <div class="accords-ledger">${rows}</div>
          <div class="modal-footer">
            <button id="btn-close-ledger" class="btn-primary" type="button">Return to Table</button>
          </div>
        </div>
      </div>
    `;
    }
    buildLegacyModalHtml(snap) {
      const leg = snap.legacy;
      const rows = snap.signedAccords.map(
        (a) => `
        <div class="ledger-row">
          <span class="ledger-year">${a.year}</span>
          <span><strong>${a.clauseTitle}</strong></span>
        </div>`
      ).join("");
      return `
      <div class="modal-backdrop" id="legacy-modal">
        <div class="modal-card">
          <div class="legacy-rank">${leg.rank}</div>
          <h2 class="legacy-title">${leg.title}</h2>
          <p class="legacy-summary">${leg.summary}</p>
          <div class="legacy-stats-grid">
            <div class="legacy-stat">
              <div class="legacy-stat-label">National Unity</div>
              <div class="legacy-stat-val">${snap.meters.unity}</div>
            </div>
            <div class="legacy-stat">
              <div class="legacy-stat-label">Rice Ports</div>
              <div class="legacy-stat-val">${snap.meters.ports}</div>
            </div>
            <div class="legacy-stat">
              <div class="legacy-stat-label">Public Trust</div>
              <div class="legacy-stat-val">${snap.meters.trust}</div>
            </div>
            <div class="legacy-stat">
              <div class="legacy-stat-label">Legacy Score</div>
              <div class="legacy-stat-val">${leg.finalScore}</div>
            </div>
          </div>
          <div class="accords-ledger">${rows}</div>
          <div class="modal-footer">
            <button id="btn-play-again" class="btn-primary" type="button">Play Again</button>
          </div>
        </div>
      </div>
    `;
    }
    bindPlayListeners() {
      this.root.querySelector("#btn-mute")?.addEventListener("click", () => {
        void this.audio.unlockAndStart();
        const muted = this.audio.toggleMute();
        this.sim.setMuted(muted);
      });
      this.root.querySelector("#btn-ledger")?.addEventListener("click", () => {
        this.audio.playParchment();
        this.ledgerOpen = !this.ledgerOpen;
        this.render(this.lastSnap);
      });
      this.root.querySelector("#btn-close-ledger")?.addEventListener("click", () => {
        this.audio.playClick();
        this.ledgerOpen = false;
        this.render(this.lastSnap);
      });
      this.root.querySelector("#btn-close-dossier")?.addEventListener("click", () => {
        this.audio.playClick();
        this.sim.focusSeal(null);
      });
      this.root.querySelector("#btn-inspect-foreign")?.addEventListener("click", () => {
        this.audio.playParchment();
        this.sim.inspectForeignTerms();
      });
      this.root.querySelectorAll(".clause-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          const clauseId = btn.dataset.clauseId;
          if (clauseId) {
            void this.audio.unlockAndStart();
            this.sim.selectClause(clauseId);
          }
        });
      });
      this.root.querySelector("#btn-next-round")?.addEventListener("click", () => {
        this.audio.playParchment();
        this.sim.advanceRound();
      });
      this.root.querySelector("#btn-play-again")?.addEventListener("click", () => {
        this.audio.playParchment();
        this.ledgerOpen = false;
        this.sim.startNewGame();
      });
    }
  };

  // src/main.ts
  function bootstrap() {
    const container = document.getElementById("game-container");
    const uiRoot = document.getElementById("ui-root");
    if (!container || !uiRoot) return;
    const audio = new RoundtableAudio();
    const sim = new RoundtableSim();
    sim.setMuted(audio.isMuted());
    const mapScene = new MapScene();
    mapScene.bindSim(sim);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: container,
      backgroundColor: "#1b0f08",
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
    game.canvas?.addEventListener("webglcontextlost", (ev) => {
      ev.preventDefault();
    });
    bus.on("seal:focused", () => audio.playClick());
    bus.on("accord:ratified", () => {
      audio.playStamp();
      window.setTimeout(() => audio.playChime(), 160);
    });
    bus.on("event:alert", () => audio.playGong());
    bus.on("foreign:exposed", () => audio.playGong());
    bus.on("game:ended", (collapsedEarly) => {
      if (collapsedEarly) {
        audio.playGong();
      } else {
        audio.playVictory();
      }
    });
    const overlay = new OverlayUI(uiRoot, sim, audio);
    void overlay;
    window.addEventListener("keydown", (ev) => {
      const snap = sim.getSnapshot();
      if (ev.key === "m" || ev.key === "M") {
        void audio.unlockAndStart();
        sim.setMuted(audio.toggleMute());
        return;
      }
      if (snap.screen === "title" && (ev.key === "Enter" || ev.key === " ")) {
        ev.preventDefault();
        void audio.unlockAndStart().then(() => audio.playParchment());
        sim.startNewGame();
        return;
      }
      if (snap.screen === "playing") {
        if (snap.awaitingNextRound && (ev.key === "Enter" || ev.key === " ")) {
          ev.preventDefault();
          audio.playParchment();
          sim.advanceRound();
          return;
        }
        if (!snap.awaitingNextRound && (ev.key === "1" || ev.key === "2" || ev.key === "3")) {
          const idx = Number(ev.key) - 1;
          const clause = sim.getCurrentScenario().clauses[idx];
          if (clause) {
            void audio.unlockAndStart();
            sim.selectClause(clause.id);
          }
        }
      }
    });
    const handle = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        sim.sim(seconds);
      },
      pause() {
        game.scene.pause("MapScene");
      },
      resume() {
        game.scene.resume("MapScene");
      },
      startGame() {
        sim.startNewGame();
      },
      selectClause(clauseId) {
        sim.selectClause(clauseId);
      },
      inspectForeignTerms() {
        sim.inspectForeignTerms();
      },
      advanceRound() {
        sim.advanceRound();
      },
      focusSeal(sealId) {
        sim.focusSeal(sealId);
      }
    };
    window.game = handle;
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUVXVlJ3Zi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9kYXRhL3NjZW5hcmlvcy50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9ldmVudHMudHMiLCAiLi4vc3JjL2VuZ2luZS9Sb3VuZHRhYmxlU2ltLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFwU2NlbmUudHMiLCAiLi4vc3JjL3VpL092ZXJsYXlVSS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgUm91bmR0YWJsZUF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBSb3VuZHRhYmxlU2ltIH0gZnJvbSAnLi9lbmdpbmUvUm91bmR0YWJsZVNpbSc7XG5pbXBvcnQgeyBidXMgfSBmcm9tICcuL2V2ZW50cyc7XG5pbXBvcnQgeyBNYXBTY2VuZSB9IGZyb20gJy4vc2NlbmVzL01hcFNjZW5lJztcbmltcG9ydCB7IE92ZXJsYXlVSSB9IGZyb20gJy4vdWkvT3ZlcmxheVVJJztcbmltcG9ydCB0eXBlIHsgR2FtZUhhbmRsZSwgU2VhbElkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmZ1bmN0aW9uIGJvb3RzdHJhcCgpOiB2b2lkIHtcbiAgY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtY29udGFpbmVyJyk7XG4gIGNvbnN0IHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290Jyk7XG4gIGlmICghY29udGFpbmVyIHx8ICF1aVJvb3QpIHJldHVybjtcblxuICBjb25zdCBhdWRpbyA9IG5ldyBSb3VuZHRhYmxlQXVkaW8oKTtcbiAgY29uc3Qgc2ltID0gbmV3IFJvdW5kdGFibGVTaW0oKTtcbiAgc2ltLnNldE11dGVkKGF1ZGlvLmlzTXV0ZWQoKSk7XG5cbiAgY29uc3QgbWFwU2NlbmUgPSBuZXcgTWFwU2NlbmUoKTtcbiAgbWFwU2NlbmUuYmluZFNpbShzaW0pO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxYjBmMDgnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbbWFwU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZXYpID0+IHtcbiAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBXaXJlIGF1ZGlvIGZlZWRiYWNrIHRvIHNpbXVsYXRpb24gZXZlbnRzXG4gIGJ1cy5vbignc2VhbDpmb2N1c2VkJywgKCkgPT4gYXVkaW8ucGxheUNsaWNrKCkpO1xuICBidXMub24oJ2FjY29yZDpyYXRpZmllZCcsICgpID0+IHtcbiAgICBhdWRpby5wbGF5U3RhbXAoKTtcbiAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiBhdWRpby5wbGF5Q2hpbWUoKSwgMTYwKTtcbiAgfSk7XG4gIGJ1cy5vbignZXZlbnQ6YWxlcnQnLCAoKSA9PiBhdWRpby5wbGF5R29uZygpKTtcbiAgYnVzLm9uKCdmb3JlaWduOmV4cG9zZWQnLCAoKSA9PiBhdWRpby5wbGF5R29uZygpKTtcbiAgYnVzLm9uKCdnYW1lOmVuZGVkJywgKGNvbGxhcHNlZEVhcmx5KSA9PiB7XG4gICAgaWYgKGNvbGxhcHNlZEVhcmx5KSB7XG4gICAgICBhdWRpby5wbGF5R29uZygpO1xuICAgIH0gZWxzZSB7XG4gICAgICBhdWRpby5wbGF5VmljdG9yeSgpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gTW91bnQgZGllZ2V0aWMgb3ZlcmxheSBVSVxuICBjb25zdCBvdmVybGF5ID0gbmV3IE92ZXJsYXlVSSh1aVJvb3QsIHNpbSwgYXVkaW8pO1xuICB2b2lkIG92ZXJsYXk7XG5cbiAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBkZXNrdG9wIGFjY2Vzc2liaWxpdHlcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZXYpID0+IHtcbiAgICBjb25zdCBzbmFwID0gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgaWYgKGV2LmtleSA9PT0gJ20nIHx8IGV2LmtleSA9PT0gJ00nKSB7XG4gICAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICBzaW0uc2V0TXV0ZWQoYXVkaW8udG9nZ2xlTXV0ZSgpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGV2LmtleSA9PT0gJ0VudGVyJyB8fCBldi5rZXkgPT09ICcgJykpIHtcbiAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB2b2lkIGF1ZGlvLnVubG9ja0FuZFN0YXJ0KCkudGhlbigoKSA9PiBhdWRpby5wbGF5UGFyY2htZW50KCkpO1xuICAgICAgc2ltLnN0YXJ0TmV3R2FtZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBpZiAoc25hcC5hd2FpdGluZ05leHRSb3VuZCAmJiAoZXYua2V5ID09PSAnRW50ZXInIHx8IGV2LmtleSA9PT0gJyAnKSkge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBhdWRpby5wbGF5UGFyY2htZW50KCk7XG4gICAgICAgIHNpbS5hZHZhbmNlUm91bmQoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKCFzbmFwLmF3YWl0aW5nTmV4dFJvdW5kICYmIChldi5rZXkgPT09ICcxJyB8fCBldi5rZXkgPT09ICcyJyB8fCBldi5rZXkgPT09ICczJykpIHtcbiAgICAgICAgY29uc3QgaWR4ID0gTnVtYmVyKGV2LmtleSkgLSAxO1xuICAgICAgICBjb25zdCBjbGF1c2UgPSBzaW0uZ2V0Q3VycmVudFNjZW5hcmlvKCkuY2xhdXNlc1tpZHhdO1xuICAgICAgICBpZiAoY2xhdXNlKSB7XG4gICAgICAgICAgdm9pZCBhdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgICAgIHNpbS5zZWxlY3RDbGF1c2UoY2xhdXNlLmlkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGluc3BlY3Rpb25cbiAgY29uc3QgaGFuZGxlOiBHYW1lSGFuZGxlID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIHNpbS5zaW0oc2Vjb25kcyk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIGdhbWUuc2NlbmUucGF1c2UoJ01hcFNjZW5lJyk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBnYW1lLnNjZW5lLnJlc3VtZSgnTWFwU2NlbmUnKTtcbiAgICB9LFxuICAgIHN0YXJ0R2FtZSgpIHtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9LFxuICAgIHNlbGVjdENsYXVzZShjbGF1c2VJZDogc3RyaW5nKSB7XG4gICAgICBzaW0uc2VsZWN0Q2xhdXNlKGNsYXVzZUlkKTtcbiAgICB9LFxuICAgIGluc3BlY3RGb3JlaWduVGVybXMoKSB7XG4gICAgICBzaW0uaW5zcGVjdEZvcmVpZ25UZXJtcygpO1xuICAgIH0sXG4gICAgYWR2YW5jZVJvdW5kKCkge1xuICAgICAgc2ltLmFkdmFuY2VSb3VuZCgpO1xuICAgIH0sXG4gICAgZm9jdXNTZWFsKHNlYWxJZDogU2VhbElkIHwgbnVsbCkge1xuICAgICAgc2ltLmZvY3VzU2VhbChzZWFsSWQpO1xuICAgIH0sXG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSBoYW5kbGU7XG59XG5cbmlmIChkb2N1bWVudC5yZWFkeVN0YXRlID09PSAnbG9hZGluZycpIHtcbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignRE9NQ29udGVudExvYWRlZCcsIGJvb3RzdHJhcCk7XG59IGVsc2Uge1xuICBib290c3RyYXAoKTtcbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9yb3VuZHRhYmxlLm1wMycsXG4gIHBhcmNobWVudDogJ2Fzc2V0cy9hdWRpby9zZnhfcGFyY2htZW50LndhdicsXG4gIHN0YW1wOiAnYXNzZXRzL2F1ZGlvL3NmeF9zZWFsX3N0YW1wLndhdicsXG4gIGNoaW1lOiAnYXNzZXRzL2F1ZGlvL3NmeF9hY2NvcmRfY2hpbWUud2F2JyxcbiAgZ29uZzogJ2Fzc2V0cy9hdWRpby9zZnhfYWxlcnRfZ29uZy53YXYnLFxuICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxufTtcblxuZXhwb3J0IGNsYXNzIFJvdW5kdGFibGVBdWRpbyB7XG4gIHByaXZhdGUgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxvYWRpbmdQcm9taXNlOiBQcm9taXNlPHZvaWQ+IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zOCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnZGVsdGFfdW5pdHlfcm91bmR0YWJsZV9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDU1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHVubG9ja0FuZFN0YXJ0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICAgIGlmICghdGhpcy5sb2FkaW5nUHJvbWlzZSkge1xuICAgICAgICAgIHRoaXMubG9hZGluZ1Byb21pc2UgPSB0aGlzLm1hbmFnZXJcbiAgICAgICAgICAgIC5sb2FkKFRSQUNLUylcbiAgICAgICAgICAgIC50aGVuKCgpID0+IHtcbiAgICAgICAgICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIC5jYXRjaCgoKSA9PiB7XG4gICAgICAgICAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGF3YWl0IHRoaXMubG9hZGluZ1Byb21pc2U7XG4gICAgICB9XG4gICAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogNzAwIH0pO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGF1dG9wbGF5IGVycm9ycyBiZWZvcmUgdXNlciBnZXN0dXJlXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlDbGljaygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoJ2NsaWNrJywgeyB2b2x1bWU6IDAuNTUsIGppdHRlcjogMC4wNSB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5UGFyY2htZW50KCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgncGFyY2htZW50JywgeyB2b2x1bWU6IDAuNjUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5U3RhbXAoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCdzdGFtcCcsIHsgdm9sdW1lOiAwLjggfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUNoaW1lKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnY2hpbWUnLCB7IHZvbHVtZTogMC42NSB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5R29uZygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoJ2dvbmcnLCB7IHZvbHVtZTogMC43MiB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VmljdG9yeSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoJ3ZpY3RvcnknLCB7IHZvbHVtZTogMC43MiB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgRGVsZWdhdGlvbklkLCBEZWxlZ2F0aW9uU3RhdGUsIExlZ2FjeU91dGNvbWUsIE1ldGVycywgUm91bmRTY2VuYXJpbyB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxEZWxlZ2F0aW9ucygpOiBSZWNvcmQ8RGVsZWdhdGlvbklkLCBEZWxlZ2F0aW9uU3RhdGU+IHtcbiAgcmV0dXJuIHtcbiAgICB1cGxhbmQ6IHtcbiAgICAgIGlkOiAndXBsYW5kJyxcbiAgICAgIG5hbWU6ICdOb3J0aGVybiBGcm9udGllciBDb3VuY2lscycsXG4gICAgICBzaG9ydE5hbWU6ICdIaWdobGFuZHMnLFxuICAgICAgcmVnaW9uTGFiZWw6ICdNaXN0eSBOb3J0aGVybiBVcGxhbmRzJyxcbiAgICAgIHRydXN0OiA1MCxcbiAgICAgIGF1dG9ub215SG9ub3JlZDogZmFsc2UsXG4gICAgICBjb3JlRGVtYW5kOiAnU2VsZi1nb3Zlcm5hbmNlIGd1YXJhbnRlZXMsIGhpZ2hsYW5kIGN1c3RvbXMsIGFuZCBmYWlyIGZyb250aWVyIHJldmVudWUuJyxcbiAgICAgIHN0YXR1c05vdGU6ICdBd2FpdGluZyBiaW5kaW5nIGZlZGVyYWwgYXV0b25vbXkgcGxlZGdlcy4nLFxuICAgIH0sXG4gICAgZGVsdGE6IHtcbiAgICAgIGlkOiAnZGVsdGEnLFxuICAgICAgbmFtZTogJ0dyZWF0IFJpdmVyLURlbHRhIEFzc2VtYmx5JyxcbiAgICAgIHNob3J0TmFtZTogJ0RlbHRhJyxcbiAgICAgIHJlZ2lvbkxhYmVsOiAnQ2VudHJhbCBSaWNlLUJvd2wgTG93bGFuZHMnLFxuICAgICAgdHJ1c3Q6IDU0LFxuICAgICAgYXV0b25vbXlIb25vcmVkOiBmYWxzZSxcbiAgICAgIGNvcmVEZW1hbmQ6ICdSYXBpZCByaWNlLWdyYW5hcnkgcmVidWlsZGluZywgZmxvb2QtY2FuYWwgcmVwYWlyLCBhbmQgY2l2aWMgdW5pdHkuJyxcbiAgICAgIHN0YXR1c05vdGU6ICdQb3N0d2FyIGdyYW5hcmllcyBhbmQgd2hhcnZlcyBuZWVkIHVyZ2VudCByZWJ1aWxkaW5nLicsXG4gICAgfSxcbiAgICBtYXJpdGltZToge1xuICAgICAgaWQ6ICdtYXJpdGltZScsXG4gICAgICBuYW1lOiAnU3RyYWl0cyBNYXJpdGltZSBHdWlsZHMnLFxuICAgICAgc2hvcnROYW1lOiAnTWFyaXRpbWUnLFxuICAgICAgcmVnaW9uTGFiZWw6ICdQZW5pbnN1bGEgJiBIYXJib3IgQmF5cycsXG4gICAgICB0cnVzdDogNTAsXG4gICAgICBhdXRvbm9teUhvbm9yZWQ6IGZhbHNlLFxuICAgICAgY29yZURlbWFuZDogJ09wZW4gaGFyYm9yIHRyYWRlLCBkb2Nrd29ya2VyIHN0YWJpbGl0eSwgYW5kIHBsdXJhbGlzdGljIHBvcnQgY2hhcnRlcnMuJyxcbiAgICAgIHN0YXR1c05vdGU6ICdIYXJib3Igc2hpcHBpbmcgbGFuZXMgYXJlIHJlb3BlbmluZyBzbG93bHkuJyxcbiAgICB9LFxuICB9O1xufVxuXG5leHBvcnQgY29uc3QgUk9VTkRfU0NFTkFSSU9TOiBSb3VuZFNjZW5hcmlvW10gPSBbXG4gIHtcbiAgICByb3VuZDogMSxcbiAgICB5ZWFyOiAxOTQ1LFxuICAgIGtpY2tlcjogJ1JvdW5kIDEgXHUwMEI3IDE5NDUgXHUwMEI3IEZvdW5kaW5nIEZyYW1ld29yaycsXG4gICAgdGl0bGU6ICdQb3N0d2FyIENlYXNlZmlyZSAmIFByb3Zpc2lvbmFsIENoYXJ0ZXInLFxuICAgIGJyaWVmaW5nOlxuICAgICAgJ1dhcnRpbWUgb2NjdXBhdGlvbiBoYXMgZW5kZWQsIGxlYXZpbmcgc2hhdHRlcmVkIHJpY2Ugd2hhcnZlcyBhbmQgd2FyeSByZWdpb25hbCBjb3VuY2lscy4gRXN0YWJsaXNoIHRoZSBydWxlcyBvZiB0aGlzIGluZGVwZW5kZW5jZSByb3VuZHRhYmxlLicsXG4gICAgY2xhdXNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3IxX2VxdWFsX3NlYXRzJyxcbiAgICAgICAgdGl0bGU6ICdFcXVhbC1Wb2ljZSBGZWRlcmFsIFJvdW5kdGFibGUnLFxuICAgICAgICBzdW1tYXJ5OiAnR3VhcmFudGVlIGV2ZXJ5IHVwbGFuZCwgZGVsdGEsIGFuZCBtYXJpdGltZSBkZWxlZ2F0aW9uIGFuIGVxdWFsIHZvdGUgb24gY29uc3RpdHV0aW9uYWwgYXJ0aWNsZXMuJyxcbiAgICAgICAgdGFnOiAnSG9ub3JzIEZlZGVyYWxpc20nLFxuICAgICAgICB0YWdTdHlsZTogJ2ZlZGVyYWwnLFxuICAgICAgICBob25vcnNGZWRlcmFsaXNtOiB0cnVlLFxuICAgICAgICBtZXRlckRlbHRhOiB7IHVuaXR5OiAxMCwgcG9ydHM6IDIsIHRydXN0OiA4IH0sXG4gICAgICAgIGRlbGVnYXRpb25EZWx0YTogeyB1cGxhbmQ6IDEyLCBkZWx0YTogNCwgbWFyaXRpbWU6IDggfSxcbiAgICAgICAgYXV0b25vbXlQbGVkZ2VGb3I6IFsndXBsYW5kJywgJ21hcml0aW1lJ10sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdBbGwgdGhyZWUgZGVsZWdhdGlvbnMgYWZmaXggdGhlaXIgcHJvdmlzaW9uYWwgc2VhbHMuIEhpZ2hsYW5kIGVsZGVycyBwcmFpc2UgdGhlIGVxdWFsLXZvaWNlIGNoYXJ0ZXIgYXMgYSBnZW51aW5lIGJyZWFrIGZyb20gY2VudHJhbGl6ZWQgcnVsZS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyMV9wb3J0X2ZpcnN0JyxcbiAgICAgICAgdGl0bGU6ICdFbWVyZ2VuY3kgUmljZS1Qb3J0IERpcmVjdG9yYXRlJyxcbiAgICAgICAgc3VtbWFyeTogJ1ByaW9yaXRpemUgcmFwaWQgZGVsdGEgd2hhcmYgcmVjb25zdHJ1Y3Rpb24gdW5kZXIgYSBjZW50cmFsIG1pbmlzdHJ5IGJlZm9yZSBkZWJhdGluZyByZWdpb25hbCBjaGFydGVycy4nLFxuICAgICAgICB0YWc6ICdQb3J0IFByaW9yaXR5JyxcbiAgICAgICAgdGFnU3R5bGU6ICdjYXV0aW9uJyxcbiAgICAgICAgaG9ub3JzRmVkZXJhbGlzbTogZmFsc2UsXG4gICAgICAgIG1ldGVyRGVsdGE6IHsgdW5pdHk6IC00LCBwb3J0czogMTQsIHRydXN0OiAzIH0sXG4gICAgICAgIGRlbGVnYXRpb25EZWx0YTogeyB1cGxhbmQ6IC04LCBkZWx0YTogMTAsIG1hcml0aW1lOiA4IH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdSZXBhaXIgY3Jld3Mgc3dhcm0gdGhlIGRlbHRhIHdoYXJ2ZXMgYW5kIHJpY2Ugc2hpcG1lbnRzIHJlc3VtZSBzd2lmdGx5LCB0aG91Z2ggZnJvbnRpZXIgZGVsZWdhdGVzIHdhcm4gYWdhaW5zdCB0b3AtZG93biBkZWNyZWVzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3IxX2NpdmljX2NvbXBhY3QnLFxuICAgICAgICB0aXRsZTogJ09wZW4tSGFsbCBDaXZpYyBDb21wYWN0JyxcbiAgICAgICAgc3VtbWFyeTogJ1B1Ymxpc2ggZGFpbHkgcm91bmR0YWJsZSBtaW51dGVzIHRvIHRvd25zcGVvcGxlLCBzdHVkZW50cywgYW5kIGhhcmJvciBndWlsZHMgd2hpbGUgZHJhZnRpbmcgc2xvd2x5LicsXG4gICAgICAgIHRhZzogJ0NpdmljIExlZ2l0aW1hY3knLFxuICAgICAgICB0YWdTdHlsZTogJ2ZlZGVyYWwnLFxuICAgICAgICBob25vcnNGZWRlcmFsaXNtOiB0cnVlLFxuICAgICAgICBtZXRlckRlbHRhOiB7IHVuaXR5OiA2LCBwb3J0czogNCwgdHJ1c3Q6IDEyIH0sXG4gICAgICAgIGRlbGVnYXRpb25EZWx0YTogeyB1cGxhbmQ6IDYsIGRlbHRhOiA2LCBtYXJpdGltZTogNiB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnQ3Jvd2RzIG91dHNpZGUgY2hlZXIgYXMgcHJpbnRlZCBtaW51dGVzIGNpcmN1bGF0ZSB0aHJvdWdoIHRlYSBob3VzZXMgYW5kIGRvY2tzLCBidWlsZGluZyBlYXJseSBwdWJsaWMgZmFpdGggaW4gcGVhY2VmdWwgaW5kZXBlbmRlbmNlLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICByb3VuZDogMixcbiAgICB5ZWFyOiAxOTQ3LFxuICAgIGtpY2tlcjogJ1JvdW5kIDIgXHUwMEI3IDE5NDcgXHUwMEI3IEhpZ2hsYW5kIEZyb250aWVyIEFjY29yZCcsXG4gICAgdGl0bGU6ICdSZWdpb25hbCBBdXRvbm9teSBHdWFyYW50ZWVzJyxcbiAgICBicmllZmluZzpcbiAgICAgICdOb3J0aGVybiBGcm9udGllciBDb3VuY2lscyBpbnNpc3Qgb24gaXJvbmNsYWQgc2VsZi1hZG1pbmlzdHJhdGlvbiBiZWZvcmUgam9pbmluZyB0aGUgbG93bGFuZCBmZWRlcmF0aW9uLiBIb3cgd2lsbCB5b3UgYW5jaG9yIHJlZ2lvbmFsIGF1dG9ub215PycsXG4gICAgY2xhdXNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3IyX2Zyb250aWVyX3BhY3QnLFxuICAgICAgICB0aXRsZTogJ0JpbmRpbmcgSGlnaGxhbmQgQXV0b25vbXkgJiBDdXN0b21zIFBhY3QnLFxuICAgICAgICBzdW1tYXJ5OiAnRW5zaHJpbmUgcmVnaW9uYWwgYXNzZW1ibGllcywgbG9jYWwgcG9saWNpbmcsIGFuZCBzaGFyZWQgdGltYmVyLWFuZC1yaXZlciByZXZlbnVlcyBpbiB0aGUgY29uc3RpdHV0aW9uLicsXG4gICAgICAgIHRhZzogJ0hvbm9ycyBGZWRlcmFsaXNtJyxcbiAgICAgICAgdGFnU3R5bGU6ICdmZWRlcmFsJyxcbiAgICAgICAgaG9ub3JzRmVkZXJhbGlzbTogdHJ1ZSxcbiAgICAgICAgbWV0ZXJEZWx0YTogeyB1bml0eTogMTIsIHBvcnRzOiAzLCB0cnVzdDogOCB9LFxuICAgICAgICBkZWxlZ2F0aW9uRGVsdGE6IHsgdXBsYW5kOiAxNiwgZGVsdGE6IDIsIG1hcml0aW1lOiA2IH0sXG4gICAgICAgIGF1dG9ub215UGxlZGdlRm9yOiBbJ3VwbGFuZCddLFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnRnJvbnRpZXIgbGVhZGVycyBzdGFtcCB0aGVpciBqYWRlIHNlYWwgb250byB0aGUgSGlnaGxhbmQgQWNjb3JkLiBTaGFyZWQgZmVkZXJhbGlzbSBzaWxlbmNlcyBzZWNlc3Npb24gcnVtb3JzIGFjcm9zcyB0aGUgbm9ydGhlcm4gcmlkZ2VzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3IyX3NoYXJlZF9jb3VuY2lsJyxcbiAgICAgICAgdGl0bGU6ICdQaGFzZWQgQWR2aXNvcnkgQ291bmNpbHMnLFxuICAgICAgICBzdW1tYXJ5OiAnR3JhbnQgY3VsdHVyYWwgY291bmNpbHMgaW1tZWRpYXRlbHkgd2hpbGUga2VlcGluZyBjdXN0b21zIHRhcmlmZnMgYW5kIHJpdmVyIHRvbGxzIHVuZGVyIGZlZGVyYWwgcmV2aWV3LicsXG4gICAgICAgIHRhZzogJ0NvbXByb21pc2UnLFxuICAgICAgICB0YWdTdHlsZTogJ2NhdXRpb24nLFxuICAgICAgICBob25vcnNGZWRlcmFsaXNtOiBmYWxzZSxcbiAgICAgICAgbWV0ZXJEZWx0YTogeyB1bml0eTogNCwgcG9ydHM6IDgsIHRydXN0OiAyIH0sXG4gICAgICAgIGRlbGVnYXRpb25EZWx0YTogeyB1cGxhbmQ6IC00LCBkZWx0YTogOCwgbWFyaXRpbWU6IDYgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0xvd2xhbmQgcGxhbm5lcnMgc2VjdXJlIHByZWRpY3RhYmxlIHJldmVudWUgZm9yIGdyYW5hcmllcywgeWV0IGZyb250aWVyIGVudm95cyByZW1haW4gY2F1dGlvdXMgYWJvdXQgd2hldGhlciBhdXRvbm9teSB3aWxsIGVuZHVyZS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyMl91bml0YXJ5X2RlY3JlZScsXG4gICAgICAgIHRpdGxlOiAnU2luZ2xlIFVuaXRhcnkgQWRtaW5pc3RyYXRpb24nLFxuICAgICAgICBzdW1tYXJ5OiAnVW5pZnkgYWxsIHByb3ZpbmNpYWwgYnVkZ2V0cyB1bmRlciB0aGUgZGVsdGEgY2FwaXRhbCB0byBzcGVlZCBwb3N0d2FyIHJlY29uc3RydWN0aW9uLicsXG4gICAgICAgIHRhZzogJ0NlbnRyYWxpemVkJyxcbiAgICAgICAgdGFnU3R5bGU6ICdyaXNrJyxcbiAgICAgICAgaG9ub3JzRmVkZXJhbGlzbTogZmFsc2UsXG4gICAgICAgIG1ldGVyRGVsdGE6IHsgdW5pdHk6IC0xMiwgcG9ydHM6IDEyLCB0cnVzdDogLTggfSxcbiAgICAgICAgZGVsZWdhdGlvbkRlbHRhOiB7IHVwbGFuZDogLTE4LCBkZWx0YTogMTAsIG1hcml0aW1lOiAtNCB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnU3RhbmRhcmRpemVkIG1pbmlzdHJpZXMgYm9vc3Qgcml2ZXIgc2hpcHBpbmcsIGJ1dCBOb3J0aGVybiBGcm9udGllciBlbnZveXMgdGhyZWF0ZW4gdG8gYm95Y290dCBmdXR1cmUgc2Vzc2lvbnMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHJvdW5kOiAzLFxuICAgIHllYXI6IDE5NDksXG4gICAga2lja2VyOiAnUm91bmQgMyBcdTAwQjcgMTk0OSBcdTAwQjcgUG9zdHdhciBSZWNvbnN0cnVjdGlvbicsXG4gICAgdGl0bGU6ICdSaWNlIFBvcnQgUmVidWlsZGluZyAmIFJpdmVyIERyZWRnaW5nJyxcbiAgICBicmllZmluZzpcbiAgICAgICdTaWx0LWNob2tlZCBjYW5hbHMgYW5kIHdhci1kYW1hZ2VkIGdyYW5hcmllcyBzdGFsbCByaWNlIGV4cG9ydHMuIE1lYW53aGlsZSwgYSBTdHVkZW50IFBlYWNlIE1hcmNoIGdhdGhlcnMgb3V0c2lkZSBjYWxsaW5nIGZvciBkZWJ0LWZyZWUgcmVjb3ZlcnkuJyxcbiAgICBvdXRzaWRlRXZlbnQ6IHtcbiAgICAgIHR5cGU6ICdtYXJjaCcsXG4gICAgICB0YWc6ICdPdXRzaWRlIHRoZSBIYWxsIFx1MDBCNyBTdHVkZW50IFBlYWNlIE1hcmNoJyxcbiAgICAgIHRpdGxlOiAnVW5pdmVyc2l0eSBQZWFjZSBNYXJjaGVycyBTdXJyb3VuZCB0aGUgQ291cnR5YXJkJyxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnVGhvdXNhbmRzIG9mIHN0dWRlbnRzIGNhcnJ5IGxhbnRlcm4gYmFubmVycyB1cmdpbmcgY29vcGVyYXRpdmUgcG9ydCByZWJ1aWxkaW5nIGFuZCB6ZXJvIGNvZXJjaXZlIGxhYm9yLicsXG4gICAgfSxcbiAgICBjbGF1c2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncjNfY29vcF9wb3J0cycsXG4gICAgICAgIHRpdGxlOiAnQ29vcGVyYXRpdmUgRGVsdGEgJiBNYXJpdGltZSBQb3J0IFRydXN0JyxcbiAgICAgICAgc3VtbWFyeTogJ0pvaW50bHkgZnVuZCBjYW5hbCBkcmVkZ2luZyBhbmQgZ3JhbmFyeSBjby1vcHMgb3duZWQgYnkgZGVsdGEgZmFybWVycywgaGFyYm9yIGd1aWxkcywgYW5kIHJlZ2lvbmFsIGNvdW5jaWxzLicsXG4gICAgICAgIHRhZzogJ0hvbm9ycyBGZWRlcmFsaXNtJyxcbiAgICAgICAgdGFnU3R5bGU6ICdmZWRlcmFsJyxcbiAgICAgICAgaG9ub3JzRmVkZXJhbGlzbTogdHJ1ZSxcbiAgICAgICAgbWV0ZXJEZWx0YTogeyB1bml0eTogOCwgcG9ydHM6IDEyLCB0cnVzdDogMTAgfSxcbiAgICAgICAgZGVsZWdhdGlvbkRlbHRhOiB7IHVwbGFuZDogNSwgZGVsdGE6IDEyLCBtYXJpdGltZTogMTAgfSxcbiAgICAgICAgYXV0b25vbXlQbGVkZ2VGb3I6IFsnZGVsdGEnLCAnbWFyaXRpbWUnXSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ1N0dWRlbnQgbWFyY2hlcnMgYXBwbGF1ZCBvdXRzaWRlIGFzIGNvb3BlcmF0aXZlIGJhcmdlIGxlYWd1ZXMgbGF1bmNoIHJlcGFpcmVkIHJpY2UgYm9hdHMgZG93biB0aGUgY2xlYXJlZCBkZWx0YSBjaGFubmVscy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyM19leHBvcnRfc3luZGljYXRlJyxcbiAgICAgICAgdGl0bGU6ICdGYXN0LVRyYWNrIEhhcmJvciBFeHBvcnQgU3luZGljYXRlJyxcbiAgICAgICAgc3VtbWFyeTogJ0F3YXJkIHJhcGlkIGRyZWRnaW5nIGNvbnRyYWN0cyB0byBtYWpvciBwZW5pbnN1bGEgc2hpcHBpbmcgaG91c2VzIGZvciBtYXhpbXVtIHRvbm5hZ2UuJyxcbiAgICAgICAgdGFnOiAnSGlnaCBPdXRwdXQnLFxuICAgICAgICB0YWdTdHlsZTogJ2NhdXRpb24nLFxuICAgICAgICBob25vcnNGZWRlcmFsaXNtOiBmYWxzZSxcbiAgICAgICAgbWV0ZXJEZWx0YTogeyB1bml0eTogLTMsIHBvcnRzOiAxNiwgdHJ1c3Q6IC03IH0sXG4gICAgICAgIGRlbGVnYXRpb25EZWx0YTogeyB1cGxhbmQ6IC0zLCBkZWx0YTogNCwgbWFyaXRpbWU6IDE0IH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdDcmFuZXMgcmlzZSBhbG9uZyB0aGUgYmF5IGluIHJlY29yZCB0aW1lLCB0aG91Z2ggc3R1ZGVudCBzcGVha2VycyBkZW5vdW5jZSB0aGUgZGVhbCBmb3Igc2lkZWxpbmluZyBzbWFsbGhvbGRlciByaWNlIGdyb3dlcnMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncjNfc3R1ZGVudF9jb3JwcycsXG4gICAgICAgIHRpdGxlOiAnQ2l2aWMgUmVjb25zdHJ1Y3Rpb24gJiBMaXRlcmFjeSBDb3JwcycsXG4gICAgICAgIHN1bW1hcnk6ICdJbnZpdGUgc3R1ZGVudCBtYXJjaGVycyBpbnRvIGEgcGFpZCBydXJhbCBjYW5hbC1yZXBhaXIgYW5kIHZpbGxhZ2Utc2Nob29sIHByb2dyYW0uJyxcbiAgICAgICAgdGFnOiAnUHVibGljIFRydXN0JyxcbiAgICAgICAgdGFnU3R5bGU6ICdmZWRlcmFsJyxcbiAgICAgICAgaG9ub3JzRmVkZXJhbGlzbTogdHJ1ZSxcbiAgICAgICAgbWV0ZXJEZWx0YTogeyB1bml0eTogNywgcG9ydHM6IDcsIHRydXN0OiAxNCB9LFxuICAgICAgICBkZWxlZ2F0aW9uRGVsdGE6IHsgdXBsYW5kOiA3LCBkZWx0YTogOCwgbWFyaXRpbWU6IDQgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ1lvdW5nIHZvbHVudGVlcnMgaGVhZCB1cC1yaXZlciB3aXRoIHN1cnZleSB0b29scyBhbmQgdGV4dGJvb2tzLCBsaWZ0aW5nIGNpdmljIHNwaXJpdCBhY3Jvc3MgYm90aCBsb3dsYW5kcyBhbmQgaGlnaGxhbmRzLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICByb3VuZDogNCxcbiAgICB5ZWFyOiAxOTUxLFxuICAgIGtpY2tlcjogJ1JvdW5kIDQgXHUwMEI3IDE5NTEgXHUwMEI3IFRyYWRlIFN0cmlrZSBDcmlzaXMnLFxuICAgIHRpdGxlOiAnRG9ja3dvcmtlcnNcdTIwMTkgJiBSaXZlci1CYXJnZSBUcmFkZSBTdHJpa2UnLFxuICAgIGJyaWVmaW5nOlxuICAgICAgJ1JpY2UgcHJpY2VzIGhhdmUgc3VyZ2VkIHdoaWxlIGRvY2sgd2FnZXMgbGFnZ2VkLiBIYXJib3IgbG9hZGVycyBhbmQgcml2ZXItYmFyZ2UgZ3VpbGRzIGhhdmUgaGFsdGVkIHNoaXBwaW5nISBXb3JrZXIgc29saWRhcml0eSByYWxsaWVzIGZpbGwgdGhlIHdoYXJmIGF2ZW51ZXMuJyxcbiAgICBvdXRzaWRlRXZlbnQ6IHtcbiAgICAgIHR5cGU6ICdzdHJpa2UnLFxuICAgICAgdGFnOiAnVHJhZGUgU3RyaWtlIEFsZXJ0IFx1MDBCNyBXb3JrZXIgU29saWRhcml0eSBSYWxseScsXG4gICAgICB0aXRsZTogJ0RlbHRhIFdoYXJ2ZXMgJiBCYXJnZSBHdWlsZHMgV2FsayBPdXQhJyxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnUmljZSBiYXJnZXMgc2l0IGlkbGUgaW4gdGhlIGhhcmJvci4gVW5yZXNvbHZlZCBsYWJvciBncmlldmFuY2VzIHRocmVhdGVuIFJpY2UgUG9ydCBSZWNvdmVyeSBhbmQgUHVibGljIFRydXN0LicsXG4gICAgICBzdHJpa2VBY3RpdmU6IHRydWUsXG4gICAgfSxcbiAgICBjbGF1c2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncjRfZmFpcl9jaGFydGVyJyxcbiAgICAgICAgdGl0bGU6ICdGYWlyIFBvcnQgTGFib3IgJiBSaWNlLVJhdGlvbiBDaGFydGVyJyxcbiAgICAgICAgc3VtbWFyeTogJ01lZGlhdGUgbGl2aW5nIGRvY2sgd2FnZXMsIHNhZmV0eSBib2FyZHMsIGFuZCBzdWJzaWRpemVkIHJpY2UgcmF0aW9ucyBqb2ludGx5IGJhY2tlZCBieSBhbGwgcmVnaW9ucy4nLFxuICAgICAgICB0YWc6ICdSZXNvbHZlcyBTdHJpa2UnLFxuICAgICAgICB0YWdTdHlsZTogJ2ZlZGVyYWwnLFxuICAgICAgICBob25vcnNGZWRlcmFsaXNtOiB0cnVlLFxuICAgICAgICBjbGVhcnNTdHJpa2U6IHRydWUsXG4gICAgICAgIG1ldGVyRGVsdGE6IHsgdW5pdHk6IDksIHBvcnRzOiA4LCB0cnVzdDogMTQgfSxcbiAgICAgICAgZGVsZWdhdGlvbkRlbHRhOiB7IHVwbGFuZDogNCwgZGVsdGE6IDEwLCBtYXJpdGltZTogMTIgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0RvY2t3b3JrZXIgc3Rld2FyZHMgc2hha2UgaGFuZHMgd2l0aCBtYXJpdGltZSBndWlsZCBtYXN0ZXJzLiBCYXJnZXMgY2FzdCBvZmYgYnkgZHVzayB0byBjaGVlcnMgZnJvbSB0aGUgc29saWRhcml0eSByYWxseSEnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyNF9hcmJpdHJhdGlvbl9ib2FyZCcsXG4gICAgICAgIHRpdGxlOiAnVHJpcGFydGl0ZSBXYWdlIEFyYml0cmF0aW9uIEJvYXJkJyxcbiAgICAgICAgc3VtbWFyeTogJ1Jlb3BlbiBlc3NlbnRpYWwgcmljZSBwaWVycyBpbW1lZGlhdGVseSB1bmRlciBhIG5ldXRyYWwgcGFuZWwgb2YganVkZ2VzLCB1bmlvbiBkZWxlZ2F0ZXMsIGFuZCBtZXJjaGFudHMuJyxcbiAgICAgICAgdGFnOiAnQmFsYW5jZWQgTWVkaWF0aW9uJyxcbiAgICAgICAgdGFnU3R5bGU6ICdjYXV0aW9uJyxcbiAgICAgICAgaG9ub3JzRmVkZXJhbGlzbTogdHJ1ZSxcbiAgICAgICAgY2xlYXJzU3RyaWtlOiB0cnVlLFxuICAgICAgICBtZXRlckRlbHRhOiB7IHVuaXR5OiA2LCBwb3J0czogMTEsIHRydXN0OiA2IH0sXG4gICAgICAgIGRlbGVnYXRpb25EZWx0YTogeyB1cGxhbmQ6IDUsIGRlbHRhOiA4LCBtYXJpdGltZTogNyB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnRXNzZW50aWFsIGdyYWluIHNoaXBtZW50cyByZXN1bWUgd2l0aGluIGZvcnR5LWVpZ2h0IGhvdXJzIHdoaWxlIGJvdGggc2lkZXMgc3VibWl0IHdhZ2UgbGVkZ2VycyB0byB0aGUgbmV1dHJhbCBib2FyZC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyNF9lbWVyZ2VuY3lfcmVxdWlzaXRpb24nLFxuICAgICAgICB0aXRsZTogJ0VtZXJnZW5jeSBQb3J0IFJlcXVpc2l0aW9uIE9yZGVyJyxcbiAgICAgICAgc3VtbWFyeTogJ09yZGVyIHByb3ZpbmNpYWwgZ3VhcmRzIHRvIHJlb3BlbiB0aGUgcGllcnMgYW5kIGNvbXBlbCByaWNlIGxvYWRpbmcgd2l0aG91dCB3YWdlIGNvbmNlc3Npb25zLicsXG4gICAgICAgIHRhZzogJ0hlYXZ5LUhhbmRlZCcsXG4gICAgICAgIHRhZ1N0eWxlOiAncmlzaycsXG4gICAgICAgIGhvbm9yc0ZlZGVyYWxpc206IGZhbHNlLFxuICAgICAgICBjbGVhcnNTdHJpa2U6IHRydWUsXG4gICAgICAgIG1ldGVyRGVsdGE6IHsgdW5pdHk6IC0xMSwgcG9ydHM6IDYsIHRydXN0OiAtMTYgfSxcbiAgICAgICAgZGVsZWdhdGlvbkRlbHRhOiB7IHVwbGFuZDogLTYsIGRlbHRhOiAtMTAsIG1hcml0aW1lOiAtMTQgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0dyYWluIGNyYXRlcyBtb3ZlIHVuZGVyIHRlbnNlIGd1YXJkLCBidXQgYW5ncnkgc29saWRhcml0eSBtYXJjaGVzIGVjaG8gdGhyb3VnaCB0aGUgbmlnaHQgYW5kIHRydXN0IGluIHRoZSByb3VuZHRhYmxlIHBsdW5nZXMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHJvdW5kOiA1LFxuICAgIHllYXI6IDE5NTMsXG4gICAga2lja2VyOiAnUm91bmQgNSBcdTAwQjcgMTk1MyBcdTAwQjcgUGx1cmFsaXNtICYgUmlnaHRzJyxcbiAgICB0aXRsZTogJ01pbm9yaXR5LVJpZ2h0cyAmIEN1bHR1cmFsIEhlcml0YWdlIFBhY3QnLFxuICAgIGJyaWVmaW5nOlxuICAgICAgJ0RydW1tZXJzIGFuZCBsYW50ZXJuIGJlYXJlcnMgaG9sZCBhIEN1bHR1cmFsIEZlc3RpdmFsIFByb3Rlc3Qgb3V0c2lkZSB0aGUgaGFsbCwgYXNraW5nIHdoZXRoZXIgbWlub3JpdHkgbGFuZ3VhZ2VzLCBmYWl0aHMsIGFuZCBjdXN0b21hcnkgY291cnRzIHdpbGwgYmUgcHJvdGVjdGVkLicsXG4gICAgb3V0c2lkZUV2ZW50OiB7XG4gICAgICB0eXBlOiAnZmVzdGl2YWwnLFxuICAgICAgdGFnOiAnT3V0c2lkZSB0aGUgSGFsbCBcdTAwQjcgQ3VsdHVyYWwgRmVzdGl2YWwgUHJvdGVzdCcsXG4gICAgICB0aXRsZTogJ011bHRpLUV0aG5pYyBMYW50ZXJuIFByb2Nlc3Npb24gYXQgdGhlIEdhdGVzJyxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnSGlnaGxhbmQgd2VhdmVycywgY29hc3RhbCBmaXNoZXJzLCBhbmQgdXJiYW4gYXJ0aXNhbnMgcmFsbHkgcGVhY2VmdWxseSBmb3IgY29uc3RpdHV0aW9uYWwgY3VsdHVyYWwgcHJvdGVjdGlvbnMuJyxcbiAgICB9LFxuICAgIGNsYXVzZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyNV9wbHVyYWxfYmlsbCcsXG4gICAgICAgIHRpdGxlOiAnQ29uc3RpdHV0aW9uYWwgQmlsbCBvZiBNaW5vcml0eSAmIExpbmd1aXN0aWMgUmlnaHRzJyxcbiAgICAgICAgc3VtbWFyeTogJ1JlY29nbml6ZSByZWdpb25hbCBsYW5ndWFnZXMgaW4gc2Nob29scyBhbmQgY291cnRzLCBndWFyYW50ZWUgZnJlZWRvbSBvZiB3b3JzaGlwLCBhbmQgcHJvdGVjdCBjdXN0b21hcnkgbGFuZC4nLFxuICAgICAgICB0YWc6ICdIb25vcnMgRmVkZXJhbGlzbScsXG4gICAgICAgIHRhZ1N0eWxlOiAnZmVkZXJhbCcsXG4gICAgICAgIGhvbm9yc0ZlZGVyYWxpc206IHRydWUsXG4gICAgICAgIG1ldGVyRGVsdGE6IHsgdW5pdHk6IDEzLCBwb3J0czogMywgdHJ1c3Q6IDEzIH0sXG4gICAgICAgIGRlbGVnYXRpb25EZWx0YTogeyB1cGxhbmQ6IDE1LCBkZWx0YTogNywgbWFyaXRpbWU6IDEwIH0sXG4gICAgICAgIGF1dG9ub215UGxlZGdlRm9yOiBbJ3VwbGFuZCcsICdkZWx0YScsICdtYXJpdGltZSddLFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnTGFudGVybnMgcmlzZSBhYm92ZSB0aGUgY291cnR5YXJkIGluIGNlbGVicmF0aW9uLiBFdmVyeSBkZWxlZ2F0aW9uIGhhaWxzIHRoZSBCaWxsIG9mIFJpZ2h0cyBhcyB0aGUgaGVhcnQgb2YgYSBsYXN0aW5nIGZlZGVyYXRpb24uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncjVfZmVkZXJhdGVkX3NjaG9vbHMnLFxuICAgICAgICB0aXRsZTogJ0JpbGluZ3VhbCBDaXZpYyBFZHVjYXRpb24gJiBUcmFkZSBDb3VydHMnLFxuICAgICAgICBzdW1tYXJ5OiAnRnVuZCBkdWFsLWxhbmd1YWdlIHB1YmxpYyBzY2hvb2xzIGFuZCBtYXJpdGltZSBjb21tZXJjaWFsIGNvdXJ0cyB3aGlsZSBkZWZlcnJpbmcgbGFuZC10aXRsZSByZWZvcm0uJyxcbiAgICAgICAgdGFnOiAnUHJhZ21hdGljIFBhY3QnLFxuICAgICAgICB0YWdTdHlsZTogJ2NhdXRpb24nLFxuICAgICAgICBob25vcnNGZWRlcmFsaXNtOiB0cnVlLFxuICAgICAgICBtZXRlckRlbHRhOiB7IHVuaXR5OiA3LCBwb3J0czogOSwgdHJ1c3Q6IDYgfSxcbiAgICAgICAgZGVsZWdhdGlvbkRlbHRhOiB7IHVwbGFuZDogNiwgZGVsdGE6IDksIG1hcml0aW1lOiA5IH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdNZXJjaGFudHMgYW5kIGVkdWNhdG9ycyB3ZWxjb21lIHRoZSBiaWxpbmd1YWwgY2hhcnRlciwgc21vb3RoaW5nIGludGVyLXJlZ2lvbmFsIHRyYWRlIGFuZCBwb3J0IGFkbWluaXN0cmF0aW9uLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3I1X3NpbmdsZV9sYW5ndWFnZScsXG4gICAgICAgIHRpdGxlOiAnU2luZ2xlLVNjcmlwdCBBZG1pbmlzdHJhdGl2ZSBEZWNyZWUnLFxuICAgICAgICBzdW1tYXJ5OiAnTWFuZGF0ZSBvbmUgb2ZmaWNpYWwgbGFuZ3VhZ2UgYWNyb3NzIGFsbCBjb3VydHMgYW5kIHBvcnQgY3VzdG9tcyBvZmZpY2VzIHRvIGN1dCBidXJlYXVjcmFjeS4nLFxuICAgICAgICB0YWc6ICdBc3NpbWlsYXRpdmUnLFxuICAgICAgICB0YWdTdHlsZTogJ3Jpc2snLFxuICAgICAgICBob25vcnNGZWRlcmFsaXNtOiBmYWxzZSxcbiAgICAgICAgbWV0ZXJEZWx0YTogeyB1bml0eTogLTEzLCBwb3J0czogNywgdHJ1c3Q6IC0xMiB9LFxuICAgICAgICBkZWxlZ2F0aW9uRGVsdGE6IHsgdXBsYW5kOiAtMTYsIGRlbHRhOiA0LCBtYXJpdGltZTogLTEwIH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdDdXN0b21zIGxlZGdlcnMgc2ltcGxpZnksIHlldCBmZXN0aXZhbCBkcnVtbWVycyBmYWxsIHNpbGVudCBpbiBwcm90ZXN0IGFzIHVwbGFuZCBhbmQgY29hc3RhbCBjb21tdW5pdGllcyBmZWVsIHNpZGVsaW5lZC4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgcm91bmQ6IDYsXG4gICAgeWVhcjogMTk1NSxcbiAgICBraWNrZXI6ICdSb3VuZCA2IFx1MDBCNyAxOTU1IFx1MDBCNyBEaXBsb21hdGljIEludHJpZ3VlJyxcbiAgICB0aXRsZTogJ1RoZSBVbmV4cGVjdGVkIEZvcmVpZ24gRGVsZWdhdGUnLFxuICAgIGJyaWVmaW5nOlxuICAgICAgJ0FuIHVuaW52aXRlZCBmb3JlaWduIGVudm95IGFycml2ZXMgYnkgc3RlYW1lciBkZW1hbmRpbmcgYSBzZWF0IGF0IHRoZSBjb25zdGl0dXRpb25hbCByb3VuZHRhYmxlLCBvZmZlcmluZyBnZW5lcm91cyBwb3J0IGNyYW5lcyBhbmQgcmVjb25zdHJ1Y3Rpb24gY3JlZGl0LicsXG4gICAgb3V0c2lkZUV2ZW50OiB7XG4gICAgICB0eXBlOiAnZm9yZWlnbicsXG4gICAgICB0YWc6ICdTdXJwcmlzZSBBcnJpdmFsIFx1MDBCNyBVbmludml0ZWQgRm9yZWlnbiBFbnZveScsXG4gICAgICB0aXRsZTogJ0ZvcmVpZ24gRGVsZWdhdGUgRGVtYW5kcyBhIFNlYXQgYXQgdGhlIFRhYmxlJyxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnVGhlIGNyaW1zb24tc2VhbGVkIGVudm95IHByb21pc2VzIGluc3RhbnQgaGFyYm9yIGZ1bmRpbmdcdTIwMTRidXQgd2hpc3BlcnMgc3VnZ2VzdCBoaWRkZW4gY2xhdXNlcyBidXJpZWQgaW4gdGhlIGFubmV4LicsXG4gICAgfSxcbiAgICBoYXNGb3JlaWduRW52b3k6IHRydWUsXG4gICAgZm9yZWlnbkluaXRpYWxDbGFpbTpcbiAgICAgICdFbnZveSBPZmZlcjogXCJHcmFudCBvdXIgdHJhZGUgZGVsZWdhdGlvbiBhIHZvdGluZyBzZWF0IG9uIHlvdXIgY29uc3RpdHV0aW9uLCBhbmQgd2Ugd2lsbCBmaW5hbmNlIGltbWVkaWF0ZSBkZWVwLXdhdGVyIHJpY2UgY3JhbmVzLlwiJyxcbiAgICBmb3JlaWduSGlkZGVuVGVybXM6XG4gICAgICAnRVhQT1NFRCBBTk5FWCBJVi1COiBTZWNyZXRseSBsb2NrcyAxNS15ZWFyIHByZWZlcmVudGlhbCBwb3J0IHRhcmlmZnMsIGZvcmVpZ24gdmV0byBvdmVyIHJpdmVyLWRlbHRhIHJpY2UgZXhwb3J0cywgYW5kIGV4dHJhdGVycml0b3JpYWwgaGFyYm9yIGp1cmlzZGljdGlvbiEnLFxuICAgIGNsYXVzZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyNl9leHBvc2VfcmVqZWN0JyxcbiAgICAgICAgdGl0bGU6ICdFeHBvc2UgSGlkZGVuIFRlcm1zICYgUHJvdGVjdCBTb3ZlcmVpZ250eScsXG4gICAgICAgIHN1bW1hcnk6ICdSZWFkIEFubmV4IElWLUIgYWxvdWQgdG8gdGhlIGhhbGwsIGRlY2xpbmUgdGhlIGZvcmVpZ24gc2VhdCwgYW5kIHJhbGx5IGRvbWVzdGljIHJlZ2lvbnMgdG8gZnVuZCBwb3J0IGNyYW5lcyB0b2dldGhlci4nLFxuICAgICAgICB0YWc6ICdTb3ZlcmVpZ24gU3RhbmQnLFxuICAgICAgICB0YWdTdHlsZTogJ2ZlZGVyYWwnLFxuICAgICAgICBob25vcnNGZWRlcmFsaXNtOiB0cnVlLFxuICAgICAgICBmb3JlaWduQWN0aW9uOiAnZXhwb3NlJyxcbiAgICAgICAgbWV0ZXJEZWx0YTogeyB1bml0eTogMTMsIHBvcnRzOiAyLCB0cnVzdDogMTQgfSxcbiAgICAgICAgZGVsZWdhdGlvbkRlbHRhOiB7IHVwbGFuZDogMTEsIGRlbHRhOiAxMiwgbWFyaXRpbWU6IDkgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0dhc3BzIHJpcHBsZSBhY3Jvc3MgdGhlIGNoYW1iZXIgYXMgdGhlIHNlY3JldCB0YXJpZmYgYW5uZXggaXMgZXhwb3NlZCEgVGhlIGVudm95IGRlcGFydHMgZW1wdHktaGFuZGVkLCBhbmQgZG9tZXN0aWMgcHJpZGUgc3VyZ2VzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3I2X3NvdmVyZWlnbl9jb3VudGVyJyxcbiAgICAgICAgdGl0bGU6ICdTb3ZlcmVpZ250eS1QcmVzZXJ2aW5nIFRyYWRlIENvdW50ZXItT2ZmZXInLFxuICAgICAgICBzdW1tYXJ5OiAnUmVmdXNlIGFueSBjb25zdGl0dXRpb25hbCBzZWF0LCBzdHJpa2Ugb3V0IGhpZGRlbiB0YXJpZmZzLCBhbmQgb2ZmZXIgYSBmYWlyLCB0aW1lLWxpbWl0ZWQgbXV0dWFsIHJpY2UgdHJhZGUgdHJlYXR5LicsXG4gICAgICAgIHRhZzogJ1NocmV3ZCBEaXBsb21hY3knLFxuICAgICAgICB0YWdTdHlsZTogJ2ZlZGVyYWwnLFxuICAgICAgICBob25vcnNGZWRlcmFsaXNtOiB0cnVlLFxuICAgICAgICBmb3JlaWduQWN0aW9uOiAnY291bnRlcicsXG4gICAgICAgIG1ldGVyRGVsdGE6IHsgdW5pdHk6IDgsIHBvcnRzOiAxMSwgdHJ1c3Q6IDggfSxcbiAgICAgICAgZGVsZWdhdGlvbkRlbHRhOiB7IHVwbGFuZDogNywgZGVsdGE6IDksIG1hcml0aW1lOiAxMiB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnQ2F1Z2h0IG9mZiBndWFyZCBieSB5b3VyIGZpcm0gY291bnRlci1kcmFmdCwgdGhlIGVudm95IHNpZ25zIGEgc3RyaWN0bHkgZXF1YWwgc2hpcHBpbmcgcGFjdFx1MjAxNGtlZXBpbmcgY29uc3RpdHV0aW9uYWwgc292ZXJlaWdudHkgaW50YWN0IHdoaWxlIHVwZ3JhZGluZyBjcmFuZXMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncjZfY29uY2VkZV9zZWF0JyxcbiAgICAgICAgdGl0bGU6ICdHcmFudCBSb3VuZHRhYmxlIFNlYXQgZm9yIEltbWVkaWF0ZSBQb3J0IEFpZCcsXG4gICAgICAgIHN1bW1hcnk6ICdBY2NlcHQgdGhlIGVudm95XHUyMDE5cyBzZWF0IGFuZCBhbm5leGVkIHRhcmlmZiBwcml2aWxlZ2VzIGluIGV4Y2hhbmdlIGZvciByYXBpZCBoYXJib3IgY2FwaXRhbC4nLFxuICAgICAgICB0YWc6ICdTb3ZlcmVpZ250eSBSaXNrJyxcbiAgICAgICAgdGFnU3R5bGU6ICdyaXNrJyxcbiAgICAgICAgaG9ub3JzRmVkZXJhbGlzbTogZmFsc2UsXG4gICAgICAgIGZvcmVpZ25BY3Rpb246ICdjb25jZWRlJyxcbiAgICAgICAgbWV0ZXJEZWx0YTogeyB1bml0eTogLTE0LCBwb3J0czogMTYsIHRydXN0OiAtMTYgfSxcbiAgICAgICAgZGVsZWdhdGlvbkRlbHRhOiB7IHVwbGFuZDogLTEyLCBkZWx0YTogLTEyLCBtYXJpdGltZTogLTYgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0ZvcmVpZ24gY3JhbmVzIGFycml2ZSBhdCB0aGUgd2hhcnZlcywgYnV0IGNyb3dkcyBvdXRzaWRlIGRlbm91bmNlIHRoZSBoaWRkZW4gdGFyaWZmIGNvbmNlc3Npb25zIGFzIGEgcmV0dXJuIHRvIGNvbG9uaWFsIGxldmVyYWdlLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICByb3VuZDogNyxcbiAgICB5ZWFyOiAxOTU3LFxuICAgIGtpY2tlcjogJ1JvdW5kIDcgXHUwMEI3IDE5NTcgXHUwMEI3IEluZGVwZW5kZW5jZSBSYXRpZmljYXRpb24nLFxuICAgIHRpdGxlOiAnRmluYWwgU292ZXJlaWdudHkgJiBGZWRlcmF0aW9uIENvbnN0aXR1dGlvbicsXG4gICAgYnJpZWZpbmc6XG4gICAgICAnVHdlbHZlIHllYXJzIG9mIG5lZ290aWF0aW9uIGN1bG1pbmF0ZSB0b2RheS4gRHJhZnQgdGhlIGNsb3NpbmcgY29uc3RpdHV0aW9uYWwgYWNjb3JkIHRoYXQgd2lsbCBkZWZpbmUgdGhlIGluZGVwZW5kZW50IGZlZGVyYXRpb24gZm9yIGdlbmVyYXRpb25zLicsXG4gICAgY2xhdXNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3I3X2VtZXJhbGRfZmVkZXJhdGlvbicsXG4gICAgICAgIHRpdGxlOiAnTXV0dWFsIEZlZGVyYWxpc20gJiBTaGFyZWQgUHJvc3Blcml0eSBDaGFydGVyJyxcbiAgICAgICAgc3VtbWFyeTogJ0Vuc2hyaW5lIHBlcm1hbmVudCByZWdpb25hbCBhdXRvbm9teSwgbWlub3JpdHkgc2FmZWd1YXJkcywgYW5kIGEgZmVkZXJhdGVkIHJpY2UtcG9ydCByZXZlbnVlIGNvbXBhY3QuJyxcbiAgICAgICAgdGFnOiAnR3JhbmQgQWNjb3JkJyxcbiAgICAgICAgdGFnU3R5bGU6ICdmZWRlcmFsJyxcbiAgICAgICAgaG9ub3JzRmVkZXJhbGlzbTogdHJ1ZSxcbiAgICAgICAgbWV0ZXJEZWx0YTogeyB1bml0eTogMTIsIHBvcnRzOiAxMCwgdHJ1c3Q6IDEyIH0sXG4gICAgICAgIGRlbGVnYXRpb25EZWx0YTogeyB1cGxhbmQ6IDEyLCBkZWx0YTogMTIsIG1hcml0aW1lOiAxMiB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnQWxsIHRocmVlIGVtZXJhbGQtZ29sZCByZWdpb25hbCBzZWFscyBwcmVzcyBpbnRvIHdhcm0gd2F4IHRvZ2V0aGVyLiBCZWxscyByaW5nIGZyb20gdGhlIG5vcnRoZXJuIGhpbGxzIHRvIHRoZSBzdHJhaXRzIGhhcmJvcnMgYXMgaW5kZXBlbmRlbmNlIGRhd25zIScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3I3X21lcmNhbnRpbGVfdW5pb24nLFxuICAgICAgICB0aXRsZTogJ0ZyZWUtUG9ydCBDb21tZXJjaWFsIEZlZGVyYXRpb24nLFxuICAgICAgICBzdW1tYXJ5OiAnQW5jaG9yIGluZGVwZW5kZW5jZSBhcm91bmQgbG93LXRhcmlmZiBtYXJpdGltZSB0cmFkZSBjb3JyaWRvcnMgYW5kIGpvaW50IGRlbHRhLWhhcmJvciBib2FyZHMuJyxcbiAgICAgICAgdGFnOiAnRWNvbm9taWMgRm9jdXMnLFxuICAgICAgICB0YWdTdHlsZTogJ2NhdXRpb24nLFxuICAgICAgICBob25vcnNGZWRlcmFsaXNtOiB0cnVlLFxuICAgICAgICBtZXRlckRlbHRhOiB7IHVuaXR5OiA2LCBwb3J0czogMTUsIHRydXN0OiA2IH0sXG4gICAgICAgIGRlbGVnYXRpb25EZWx0YTogeyB1cGxhbmQ6IDQsIGRlbHRhOiAxMCwgbWFyaXRpbWU6IDE0IH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdDYXJnbyB2ZXNzZWxzIHNvdW5kIHRoZWlyIGhvcm5zIGFjcm9zcyB0aGUgc3RyYWl0cyBhcyB0aGUgbmV3IGZlZGVyYXRpb24gZW50ZXJzIHdvcmxkIHRyYWRlIG9uIGl0cyBvd24gc292ZXJlaWduIHRlcm1zLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3I3X3Byb3Zpc2lvbmFsX3VuaW9uJyxcbiAgICAgICAgdGl0bGU6ICdDYXV0aW91cyBQcm92aXNpb25hbCBJbmRlcGVuZGVuY2UgUGFjdCcsXG4gICAgICAgIHN1bW1hcnk6ICdEZWNsYXJlIHBlYWNlZnVsIHNvdmVyZWlnbnR5IGltbWVkaWF0ZWx5IHdoaWxlIHBvc3Rwb25pbmcgZGlzcHV0ZWQgZmVkZXJhbCB0YXggZm9ybXVsYXMgZm9yIGEgZnV0dXJlIHBhcmxpYW1lbnQuJyxcbiAgICAgICAgdGFnOiAnQ2FyZWZ1bCBFeGl0JyxcbiAgICAgICAgdGFnU3R5bGU6ICdjYXV0aW9uJyxcbiAgICAgICAgaG9ub3JzRmVkZXJhbGlzbTogZmFsc2UsXG4gICAgICAgIG1ldGVyRGVsdGE6IHsgdW5pdHk6IDQsIHBvcnRzOiA1LCB0cnVzdDogNyB9LFxuICAgICAgICBkZWxlZ2F0aW9uRGVsdGE6IHsgdXBsYW5kOiAzLCBkZWx0YTogNSwgbWFyaXRpbWU6IDUgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0luZGVwZW5kZW5jZSBpcyBwZWFjZWZ1bGx5IHByb2NsYWltZWQsIGxlYXZpbmcgZnV0dXJlIHBhcmxpYW1lbnRzIHRvIHJlZmluZSB0aGUgZGVsaWNhdGUgYmFsYW5jZSBiZXR3ZWVuIGNlbnRlciBhbmQgZnJvbnRpZXIuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBldmFsdWF0ZUxlZ2FjeShcbiAgbWV0ZXJzOiBNZXRlcnMsXG4gIGRlbGVnYXRpb25zOiBSZWNvcmQ8RGVsZWdhdGlvbklkLCBEZWxlZ2F0aW9uU3RhdGU+LFxuICBoYXJtb255U3RyZWFrOiBudW1iZXIsXG4gIGNvbGxhcHNlZEVhcmx5OiBib29sZWFuXG4pOiBMZWdhY3lPdXRjb21lIHtcbiAgY29uc3QgYXZnTWV0ZXIgPSBNYXRoLnJvdW5kKChtZXRlcnMudW5pdHkgKyBtZXRlcnMucG9ydHMgKyBtZXRlcnMudHJ1c3QpIC8gMyk7XG4gIGNvbnN0IG1pbkRlbGVnYXRpb24gPSBNYXRoLm1pbihkZWxlZ2F0aW9ucy51cGxhbmQudHJ1c3QsIGRlbGVnYXRpb25zLmRlbHRhLnRydXN0LCBkZWxlZ2F0aW9ucy5tYXJpdGltZS50cnVzdCk7XG4gIGNvbnN0IGZpbmFsU2NvcmUgPSBNYXRoLm1heChcbiAgICAwLFxuICAgIE1hdGgucm91bmQobWV0ZXJzLnVuaXR5ICogNCArIG1ldGVycy5wb3J0cyAqIDQgKyBtZXRlcnMudHJ1c3QgKiA0ICsgaGFybW9ueVN0cmVhayAqIDQ1ICsgbWluRGVsZWdhdGlvbiAqIDIpXG4gICk7XG5cbiAgaWYgKGNvbGxhcHNlZEVhcmx5KSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHJhbms6ICdSb3VuZHRhYmxlIFN1c3BlbmRlZCcsXG4gICAgICB0aXRsZTogJ0NvbnN0aXR1dGlvbmFsIEJyZWFrZG93bicsXG4gICAgICBzdW1tYXJ5OlxuICAgICAgICAnQ29uZmlkZW5jZSBpbiB0aGUgcm91bmR0YWJsZSBjb2xsYXBzZWQgYmVmb3JlIDE5NTcuIFdpdGhvdXQgbXV0dWFsIGZlZGVyYWxpc20gYW5kIHB1YmxpYyBsZWdpdGltYWN5LCByZWdpb25hbCBkZWxlZ2F0aW9ucyB3aXRoZHJldyB0byByZWdyb3VwLicsXG4gICAgICBjb2xsYXBzZWRFYXJseTogdHJ1ZSxcbiAgICAgIGZpbmFsU2NvcmUsXG4gICAgfTtcbiAgfVxuXG4gIGlmIChhdmdNZXRlciA+PSA3NiAmJiBtaW5EZWxlZ2F0aW9uID49IDYwICYmIGhhcm1vbnlTdHJlYWsgPj0gMykge1xuICAgIHJldHVybiB7XG4gICAgICByYW5rOiAnR29sZCBTZWFsIFx1MDBCNyBTLVJhbmsgTGVnYWN5JyxcbiAgICAgIHRpdGxlOiAnU292ZXJlaWduIEVtZXJhbGQgRmVkZXJhdGlvbicsXG4gICAgICBzdW1tYXJ5OlxuICAgICAgICAnQSBsYW5kbWFyayB0cml1bXBoIG9mIHBvc3R3YXIgZGlwbG9tYWN5ISBCeSBob25vcmluZyBoaWdobGFuZCBhdXRvbm9teSwgcHJvdGVjdGluZyBtaW5vcml0eSByaWdodHMsIHJlc29sdmluZyBwb3J0IHN0cmlrZXMgZmFpcmx5LCBhbmQgZGVmZW5kaW5nIHNvdmVyZWlnbnR5LCB5b3UgZm9yZ2VkIGEgcHJvc3Blcm91cywgcGVhY2VmdWwgbXVsdGktZXRobmljIGZlZGVyYXRpb24uJyxcbiAgICAgIGNvbGxhcHNlZEVhcmx5OiBmYWxzZSxcbiAgICAgIGZpbmFsU2NvcmUsXG4gICAgfTtcbiAgfVxuXG4gIGlmIChhdmdNZXRlciA+PSA2MiAmJiBtaW5EZWxlZ2F0aW9uID49IDQ1KSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHJhbms6ICdKYWRlIFNlYWwgXHUwMEI3IEEtUmFuayBMZWdhY3knLFxuICAgICAgdGl0bGU6ICdSZXNpbGllbnQgUml2ZXItRGVsdGEgQ29tbW9ud2VhbHRoJyxcbiAgICAgIHN1bW1hcnk6XG4gICAgICAgICdJbmRlcGVuZGVuY2UgaXMgYWNoaWV2ZWQgd2l0aCByZXN0b3JlZCByaWNlIHBvcnRzIGFuZCBicm9hZCByZWdpb25hbCBjb29wZXJhdGlvbi4gVGhvdWdoIGxpdmVseSBwYXJsaWFtZW50YXJ5IGRlYmF0ZXMgbGllIGFoZWFkLCB5b3VyIGZlZGVyYWwgYWNjb3JkcyBlbmR1cmUuJyxcbiAgICAgIGNvbGxhcHNlZEVhcmx5OiBmYWxzZSxcbiAgICAgIGZpbmFsU2NvcmUsXG4gICAgfTtcbiAgfVxuXG4gIGlmIChhdmdNZXRlciA+PSA0NSkge1xuICAgIHJldHVybiB7XG4gICAgICByYW5rOiAnQnJhc3MgU2VhbCBcdTAwQjcgQi1SYW5rIExlZ2FjeScsXG4gICAgICB0aXRsZTogJ0ZyYWdpbGUgQ29tcHJvbWlzZSBVbmlvbicsXG4gICAgICBzdW1tYXJ5OlxuICAgICAgICAnU292ZXJlaWdudHkgaXMgcGVhY2VmdWxseSBwcm9jbGFpbWVkIGluIDE5NTcsIGJ1dCB1bmV2ZW4gcG9ydCByZWNvdmVyeSBvciBzdHJhaW5lZCB0cnVzdCBhbW9uZyByZWdpb25hbCBjb3VuY2lscyBsZWF2ZXMgdGhlIHlvdW5nIGZlZGVyYXRpb24gdnVsbmVyYWJsZSB0byBmdXR1cmUgZnJpY3Rpb24uJyxcbiAgICAgIGNvbGxhcHNlZEVhcmx5OiBmYWxzZSxcbiAgICAgIGZpbmFsU2NvcmUsXG4gICAgfTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgcmFuazogJ1dheCBTZWFsIFx1MDBCNyBDLVJhbmsgTGVnYWN5JyxcbiAgICB0aXRsZTogJ0ZyYWN0dXJlZCBEb21pbmlvbicsXG4gICAgc3VtbWFyeTpcbiAgICAgICdUaGUgaW5kZXBlbmRlbmNlIGNoYXJ0ZXIgaXMgc2lnbmVkIHVuZGVyIGhlYXZ5IHB1YmxpYyBwcmVzc3VyZSBhbmQgcmVnaW9uYWwgZGlzdHJ1c3QuIFJlYnVpbGRpbmcgaGFybW9ueSBhY3Jvc3MgaGlnaGxhbmRzLCBkZWx0YSwgYW5kIHN0cmFpdHMgd2lsbCB0YWtlIGRlY2FkZXMuJyxcbiAgICBjb2xsYXBzZWRFYXJseTogZmFsc2UsXG4gICAgZmluYWxTY29yZSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHR5cGUgeyBHYW1lU3RhdGVTbmFwc2hvdCwgUm91bmRPdXRjb21lLCBTZWFsSWQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBHYW1lRXZlbnRzIHtcbiAgJ3N0YXRlOmNoYW5nZWQnOiAoc25hcHNob3Q6IEdhbWVTdGF0ZVNuYXBzaG90KSA9PiB2b2lkO1xuICAnc2VhbDpmb2N1c2VkJzogKHNlYWxJZDogU2VhbElkIHwgbnVsbCkgPT4gdm9pZDtcbiAgJ2FjY29yZDpyYXRpZmllZCc6IChvdXRjb21lOiBSb3VuZE91dGNvbWUsIHNuYXBzaG90OiBHYW1lU3RhdGVTbmFwc2hvdCkgPT4gdm9pZDtcbiAgJ2V2ZW50OmFsZXJ0JzogKGtpbmQ6ICdtYXJjaCcgfCAnc3RyaWtlJyB8ICdmZXN0aXZhbCcgfCAnZm9yZWlnbicpID0+IHZvaWQ7XG4gICdmb3JlaWduOmV4cG9zZWQnOiAoKSA9PiB2b2lkO1xuICAnZ2FtZTpzdGFydGVkJzogKCkgPT4gdm9pZDtcbiAgJ2dhbWU6ZW5kZWQnOiAoY29sbGFwc2VkRWFybHk6IGJvb2xlYW4pID0+IHZvaWQ7XG4gICdzY2VuZTpyZWFkeSc6ICgpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjb25zdCBidXMgPSBuZXcgRXZlbnRFbWl0dGVyPEdhbWVFdmVudHM+KCk7XG4iLCAiaW1wb3J0IHsgY3JlYXRlSW5pdGlhbERlbGVnYXRpb25zLCBldmFsdWF0ZUxlZ2FjeSwgUk9VTkRfU0NFTkFSSU9TIH0gZnJvbSAnLi4vZGF0YS9zY2VuYXJpb3MnO1xuaW1wb3J0IHsgYnVzIH0gZnJvbSAnLi4vZXZlbnRzJztcbmltcG9ydCB0eXBlIHtcbiAgRGVsZWdhdGlvbklkLFxuICBEZWxlZ2F0aW9uU3RhdGUsXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBMZWdhY3lPdXRjb21lLFxuICBNZXRlcnMsXG4gIFJvdW5kT3V0Y29tZSxcbiAgUm91bmRTY2VuYXJpbyxcbiAgU2NyZWVuTW9kZSxcbiAgU2VhbElkLFxuICBTaWduZWRBY2NvcmQsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZnVuY3Rpb24gY2xhbXAodjogbnVtYmVyLCBtaW4gPSAwLCBtYXggPSAxMDApOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIE1hdGgucm91bmQodikpKTtcbn1cblxuZXhwb3J0IGNsYXNzIFJvdW5kdGFibGVTaW0ge1xuICBwcml2YXRlIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgcm91bmRJbmRleCA9IDA7IC8vIDAuLjZcbiAgcHJpdmF0ZSBtZXRlcnM6IE1ldGVycyA9IHsgdW5pdHk6IDUyLCBwb3J0czogNDYsIHRydXN0OiA1MCB9O1xuICBwcml2YXRlIGhhcm1vbnlTdHJlYWsgPSAwO1xuICBwcml2YXRlIGRlbGVnYXRpb25zOiBSZWNvcmQ8RGVsZWdhdGlvbklkLCBEZWxlZ2F0aW9uU3RhdGU+ID0gY3JlYXRlSW5pdGlhbERlbGVnYXRpb25zKCk7XG4gIHByaXZhdGUgZm9jdXNlZFNlYWw6IFNlYWxJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHN0cmlrZUFjdGl2ZSA9IGZhbHNlO1xuICBwcml2YXRlIGZvcmVpZ25UZXJtc0V4cG9zZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBhd2FpdGluZ05leHRSb3VuZCA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RPdXRjb21lOiBSb3VuZE91dGNvbWUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzaWduZWRBY2NvcmRzOiBTaWduZWRBY2NvcmRbXSA9IFtdO1xuICBwcml2YXRlIGxlZ2FjeTogTGVnYWN5T3V0Y29tZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG11dGVkID0gZmFsc2U7XG4gIHByaXZhdGUgZWxhcHNlZFNpbVNlY29uZHMgPSAwO1xuXG4gIHB1YmxpYyBnZXRDdXJyZW50U2NlbmFyaW8oKTogUm91bmRTY2VuYXJpbyB7XG4gICAgcmV0dXJuIFJPVU5EX1NDRU5BUklPU1tNYXRoLm1pbih0aGlzLnJvdW5kSW5kZXgsIFJPVU5EX1NDRU5BUklPUy5sZW5ndGggLSAxKV07XG4gIH1cblxuICBwdWJsaWMgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11dGVkID0gbXV0ZWQ7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0dhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5yb3VuZEluZGV4ID0gMDtcbiAgICB0aGlzLm1ldGVycyA9IHsgdW5pdHk6IDUyLCBwb3J0czogNDYsIHRydXN0OiA1MCB9O1xuICAgIHRoaXMuaGFybW9ueVN0cmVhayA9IDA7XG4gICAgdGhpcy5kZWxlZ2F0aW9ucyA9IGNyZWF0ZUluaXRpYWxEZWxlZ2F0aW9ucygpO1xuICAgIHRoaXMuZm9jdXNlZFNlYWwgPSBudWxsO1xuICAgIHRoaXMuc3RyaWtlQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5mb3JlaWduVGVybXNFeHBvc2VkID0gZmFsc2U7XG4gICAgdGhpcy5hd2FpdGluZ05leHRSb3VuZCA9IGZhbHNlO1xuICAgIHRoaXMubGFzdE91dGNvbWUgPSBudWxsO1xuICAgIHRoaXMuc2lnbmVkQWNjb3JkcyA9IFtdO1xuICAgIHRoaXMubGVnYWN5ID0gbnVsbDtcbiAgICB0aGlzLnN5bmNSb3VuZEZsYWdzKCk7XG4gICAgYnVzLmVtaXQoJ2dhbWU6c3RhcnRlZCcpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNSb3VuZEZsYWdzKCk6IHZvaWQge1xuICAgIGNvbnN0IHNjZW5hcmlvID0gdGhpcy5nZXRDdXJyZW50U2NlbmFyaW8oKTtcbiAgICB0aGlzLnN0cmlrZUFjdGl2ZSA9IEJvb2xlYW4oc2NlbmFyaW8ub3V0c2lkZUV2ZW50Py5zdHJpa2VBY3RpdmUpO1xuICAgIHRoaXMuZm9yZWlnblRlcm1zRXhwb3NlZCA9IGZhbHNlO1xuICAgIGlmIChzY2VuYXJpby5vdXRzaWRlRXZlbnQpIHtcbiAgICAgIGJ1cy5lbWl0KCdldmVudDphbGVydCcsIHNjZW5hcmlvLm91dHNpZGVFdmVudC50eXBlKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZm9jdXNTZWFsKHNlYWxJZDogU2VhbElkIHwgbnVsbCk6IHZvaWQge1xuICAgIHRoaXMuZm9jdXNlZFNlYWwgPSB0aGlzLmZvY3VzZWRTZWFsID09PSBzZWFsSWQgPyBudWxsIDogc2VhbElkO1xuICAgIGJ1cy5lbWl0KCdzZWFsOmZvY3VzZWQnLCB0aGlzLmZvY3VzZWRTZWFsKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIGluc3BlY3RGb3JlaWduVGVybXMoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5hd2FpdGluZ05leHRSb3VuZCkgcmV0dXJuO1xuICAgIGNvbnN0IHNjZW5hcmlvID0gdGhpcy5nZXRDdXJyZW50U2NlbmFyaW8oKTtcbiAgICBpZiAoIXNjZW5hcmlvLmhhc0ZvcmVpZ25FbnZveSB8fCB0aGlzLmZvcmVpZ25UZXJtc0V4cG9zZWQpIHJldHVybjtcbiAgICB0aGlzLmZvcmVpZ25UZXJtc0V4cG9zZWQgPSB0cnVlO1xuICAgIGJ1cy5lbWl0KCdmb3JlaWduOmV4cG9zZWQnKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdENsYXVzZShjbGF1c2VJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5hd2FpdGluZ05leHRSb3VuZCkgcmV0dXJuO1xuICAgIGNvbnN0IHNjZW5hcmlvID0gdGhpcy5nZXRDdXJyZW50U2NlbmFyaW8oKTtcbiAgICBjb25zdCBjbGF1c2UgPSBzY2VuYXJpby5jbGF1c2VzLmZpbmQoKGMpID0+IGMuaWQgPT09IGNsYXVzZUlkKTtcbiAgICBpZiAoIWNsYXVzZSkgcmV0dXJuO1xuXG4gICAgLy8gQXBwbHkgZGVsZWdhdGlvbiByZWFjdGlvbnMgZmlyc3RcbiAgICBjb25zdCBpZHM6IERlbGVnYXRpb25JZFtdID0gWyd1cGxhbmQnLCAnZGVsdGEnLCAnbWFyaXRpbWUnXTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIGlkcykge1xuICAgICAgY29uc3QgZGVsdGEgPSBjbGF1c2UuZGVsZWdhdGlvbkRlbHRhW2lkXSA/PyAwO1xuICAgICAgdGhpcy5kZWxlZ2F0aW9uc1tpZF0udHJ1c3QgPSBjbGFtcCh0aGlzLmRlbGVnYXRpb25zW2lkXS50cnVzdCArIGRlbHRhKTtcbiAgICAgIGlmIChjbGF1c2UuYXV0b25vbXlQbGVkZ2VGb3I/LmluY2x1ZGVzKGlkKSkge1xuICAgICAgICB0aGlzLmRlbGVnYXRpb25zW2lkXS5hdXRvbm9teUhvbm9yZWQgPSB0cnVlO1xuICAgICAgfVxuICAgICAgdGhpcy51cGRhdGVEZWxlZ2F0aW9uU3RhdHVzTm90ZShpZCk7XG4gICAgfVxuXG4gICAgLy8gRmVkZXJhdGlvbiBIYXJtb255IFN0cmVhazogaG9ub3JpbmcgbXV0dWFsIGZlZGVyYWxpc20gd2hpbGUga2VlcGluZyBhbGwgZGVsZWdhdGlvbnMgPj0gNDBcbiAgICBjb25zdCBtaW5EZWxUcnVzdCA9IE1hdGgubWluKFxuICAgICAgdGhpcy5kZWxlZ2F0aW9ucy51cGxhbmQudHJ1c3QsXG4gICAgICB0aGlzLmRlbGVnYXRpb25zLmRlbHRhLnRydXN0LFxuICAgICAgdGhpcy5kZWxlZ2F0aW9ucy5tYXJpdGltZS50cnVzdFxuICAgICk7XG4gICAgbGV0IGhhcm1vbnlCb251cyA9IDA7XG4gICAgaWYgKGNsYXVzZS5ob25vcnNGZWRlcmFsaXNtICYmIG1pbkRlbFRydXN0ID49IDQwKSB7XG4gICAgICB0aGlzLmhhcm1vbnlTdHJlYWsgKz0gMTtcbiAgICAgIGlmICh0aGlzLmhhcm1vbnlTdHJlYWsgPj0gMikge1xuICAgICAgICBoYXJtb255Qm9udXMgPSBNYXRoLm1pbig2LCAxICsgdGhpcy5oYXJtb255U3RyZWFrKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKCFjbGF1c2UuaG9ub3JzRmVkZXJhbGlzbSkge1xuICAgICAgdGhpcy5oYXJtb255U3RyZWFrID0gMDtcbiAgICB9XG5cbiAgICAvLyBGb3JlaWduIGVudm95IGV4cG9zZSBib251cyBpZiBwbGF5ZXIgaW52ZXN0aWdhdGVkIGZpcnN0XG4gICAgY29uc3QgZXhwb3NlRXh0cmFUcnVzdCA9IGNsYXVzZS5mb3JlaWduQWN0aW9uID09PSAnZXhwb3NlJyAmJiB0aGlzLmZvcmVpZ25UZXJtc0V4cG9zZWQgPyA0IDogMDtcblxuICAgIGNvbnN0IGFwcGxpZWREZWx0YTogTWV0ZXJzID0ge1xuICAgICAgdW5pdHk6IGNsYXVzZS5tZXRlckRlbHRhLnVuaXR5ICsgaGFybW9ueUJvbnVzLFxuICAgICAgcG9ydHM6IGNsYXVzZS5tZXRlckRlbHRhLnBvcnRzICsgKGhhcm1vbnlCb251cyA+IDAgPyBNYXRoLmNlaWwoaGFybW9ueUJvbnVzIC8gMikgOiAwKSxcbiAgICAgIHRydXN0OiBjbGF1c2UubWV0ZXJEZWx0YS50cnVzdCArIGV4cG9zZUV4dHJhVHJ1c3QsXG4gICAgfTtcblxuICAgIHRoaXMubWV0ZXJzID0ge1xuICAgICAgdW5pdHk6IGNsYW1wKHRoaXMubWV0ZXJzLnVuaXR5ICsgYXBwbGllZERlbHRhLnVuaXR5KSxcbiAgICAgIHBvcnRzOiBjbGFtcCh0aGlzLm1ldGVycy5wb3J0cyArIGFwcGxpZWREZWx0YS5wb3J0cyksXG4gICAgICB0cnVzdDogY2xhbXAodGhpcy5tZXRlcnMudHJ1c3QgKyBhcHBsaWVkRGVsdGEudHJ1c3QpLFxuICAgIH07XG5cbiAgICBjb25zdCBzdHJpa2VSZXNvbHZlZCA9IHRoaXMuc3RyaWtlQWN0aXZlICYmIEJvb2xlYW4oY2xhdXNlLmNsZWFyc1N0cmlrZSk7XG4gICAgaWYgKHN0cmlrZVJlc29sdmVkKSB7XG4gICAgICB0aGlzLnN0cmlrZUFjdGl2ZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIHRoaXMuc2lnbmVkQWNjb3Jkcy5wdXNoKHtcbiAgICAgIHJvdW5kOiBzY2VuYXJpby5yb3VuZCxcbiAgICAgIHllYXI6IHNjZW5hcmlvLnllYXIsXG4gICAgICBpc3N1ZVRpdGxlOiBzY2VuYXJpby50aXRsZSxcbiAgICAgIGNsYXVzZVRpdGxlOiBjbGF1c2UudGl0bGUsXG4gICAgICBob25vcmVkRmVkZXJhbGlzbTogY2xhdXNlLmhvbm9yc0ZlZGVyYWxpc20sXG4gICAgfSk7XG5cbiAgICBjb25zdCBvdXRjb21lOiBSb3VuZE91dGNvbWUgPSB7XG4gICAgICByb3VuZDogc2NlbmFyaW8ucm91bmQsXG4gICAgICB5ZWFyOiBzY2VuYXJpby55ZWFyLFxuICAgICAgY2xhdXNlLFxuICAgICAgbWV0ZXJEZWx0YUFwcGxpZWQ6IGFwcGxpZWREZWx0YSxcbiAgICAgIGhhcm1vbnlCb251c0FwcGxpZWQ6IGhhcm1vbnlCb251cyxcbiAgICAgIGhhcm1vbnlTdHJlYWs6IHRoaXMuaGFybW9ueVN0cmVhayxcbiAgICAgIHN0cmlrZVJlc29sdmVkLFxuICAgIH07XG4gICAgdGhpcy5sYXN0T3V0Y29tZSA9IG91dGNvbWU7XG5cbiAgICAvLyBDaGVjayBlYXJseSBjb2xsYXBzZVxuICAgIGlmICh0aGlzLm1ldGVycy51bml0eSA8PSAwIHx8IHRoaXMubWV0ZXJzLnRydXN0IDw9IDAgfHwgdGhpcy5tZXRlcnMucG9ydHMgPD0gMCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5hd2FpdGluZ05leHRSb3VuZCA9IGZhbHNlO1xuICAgICAgdGhpcy5sZWdhY3kgPSBldmFsdWF0ZUxlZ2FjeSh0aGlzLm1ldGVycywgdGhpcy5kZWxlZ2F0aW9ucywgdGhpcy5oYXJtb255U3RyZWFrLCB0cnVlKTtcbiAgICAgIGNvbnN0IHNuYXAgPSB0aGlzLmdldFNuYXBzaG90KCk7XG4gICAgICBidXMuZW1pdCgnYWNjb3JkOnJhdGlmaWVkJywgb3V0Y29tZSwgc25hcCk7XG4gICAgICBidXMuZW1pdCgnZ2FtZTplbmRlZCcsIHRydWUpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmF3YWl0aW5nTmV4dFJvdW5kID0gdHJ1ZTtcbiAgICBjb25zdCBzbmFwID0gdGhpcy5nZXRTbmFwc2hvdCgpO1xuICAgIGJ1cy5lbWl0KCdhY2NvcmQ6cmF0aWZpZWQnLCBvdXRjb21lLCBzbmFwKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VSb3VuZCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCAhdGhpcy5hd2FpdGluZ05leHRSb3VuZCkgcmV0dXJuO1xuICAgIHRoaXMuYXdhaXRpbmdOZXh0Um91bmQgPSBmYWxzZTtcblxuICAgIGlmICh0aGlzLnJvdW5kSW5kZXggPj0gUk9VTkRfU0NFTkFSSU9TLmxlbmd0aCAtIDEpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMubGVnYWN5ID0gZXZhbHVhdGVMZWdhY3kodGhpcy5tZXRlcnMsIHRoaXMuZGVsZWdhdGlvbnMsIHRoaXMuaGFybW9ueVN0cmVhaywgZmFsc2UpO1xuICAgICAgYnVzLmVtaXQoJ2dhbWU6ZW5kZWQnLCBmYWxzZSk7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMucm91bmRJbmRleCArPSAxO1xuICAgIHRoaXMuZm9jdXNlZFNlYWwgPSBudWxsO1xuICAgIHRoaXMuc3luY1JvdW5kRmxhZ3MoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWRTaW1TZWNvbmRzICs9IE1hdGgubWF4KDAsIHNlY29uZHMpO1xuICB9XG5cbiAgcHVibGljIGdldEVsYXBzZWRTaW1TZWNvbmRzKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuZWxhcHNlZFNpbVNlY29uZHM7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZURlbGVnYXRpb25TdGF0dXNOb3RlKGlkOiBEZWxlZ2F0aW9uSWQpOiB2b2lkIHtcbiAgICBjb25zdCBkID0gdGhpcy5kZWxlZ2F0aW9uc1tpZF07XG4gICAgaWYgKGQudHJ1c3QgPj0gNzApIHtcbiAgICAgIGQuc3RhdHVzTm90ZSA9IGQuYXV0b25vbXlIb25vcmVkXG4gICAgICAgID8gJ0Zpcm0gZmVkZXJhbCBwYXJ0bmVyOyByZWdpb25hbCBzZWFsIHBsZWRnZWQgd2l0aCBmdWxsIGNvbmZpZGVuY2UuJ1xuICAgICAgICA6ICdTdHJvbmcgZ29vZHdpbGwgdG93YXJkIHRoZSByb3VuZHRhYmxlIG1lZGlhdG9yLic7XG4gICAgfSBlbHNlIGlmIChkLnRydXN0ID49IDQ1KSB7XG4gICAgICBkLnN0YXR1c05vdGUgPSBkLmF1dG9ub215SG9ub3JlZFxuICAgICAgICA/ICdDb29wZXJhdGl2ZTsgd2F0Y2hpbmcgdGhhdCBhdXRvbm9teSBjb21taXRtZW50cyBzdGF5IGhvbm9yZWQuJ1xuICAgICAgICA6ICdFbmdhZ2VkIGluIHRhbGtzLCBzZWVraW5nIHN0cm9uZ2VyIHJlZ2lvbmFsIGd1YXJhbnRlZXMuJztcbiAgICB9IGVsc2Uge1xuICAgICAgZC5zdGF0dXNOb3RlID0gJ1N0cmFpbmVkIHJlbGF0aW9uczsgZGVsZWdhdGVzIHdhcm4gb2Ygd2Fsa2luZyBvdXQgaWYgaWdub3JlZC4nO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRTY29yZSgpOiBudW1iZXIge1xuICAgIGNvbnN0IG1pbkRlbCA9IE1hdGgubWluKFxuICAgICAgdGhpcy5kZWxlZ2F0aW9ucy51cGxhbmQudHJ1c3QsXG4gICAgICB0aGlzLmRlbGVnYXRpb25zLmRlbHRhLnRydXN0LFxuICAgICAgdGhpcy5kZWxlZ2F0aW9ucy5tYXJpdGltZS50cnVzdFxuICAgICk7XG4gICAgcmV0dXJuIE1hdGgubWF4KFxuICAgICAgMCxcbiAgICAgIE1hdGgucm91bmQoXG4gICAgICAgIHRoaXMubWV0ZXJzLnVuaXR5ICogNCArXG4gICAgICAgICAgdGhpcy5tZXRlcnMucG9ydHMgKiA0ICtcbiAgICAgICAgICB0aGlzLm1ldGVycy50cnVzdCAqIDQgK1xuICAgICAgICAgIHRoaXMuaGFybW9ueVN0cmVhayAqIDQ1ICtcbiAgICAgICAgICBtaW5EZWwgKiAyXG4gICAgICApXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgY29uc3Qgc2NlbmFyaW8gPSB0aGlzLmdldEN1cnJlbnRTY2VuYXJpbygpO1xuICAgIGNvbnN0IGxpdmVzID0gTWF0aC5tYXgoXG4gICAgICAwLFxuICAgICAgKHRoaXMubWV0ZXJzLnVuaXR5ID4gMCA/IDEgOiAwKSArICh0aGlzLm1ldGVycy5wb3J0cyA+IDAgPyAxIDogMCkgKyAodGhpcy5tZXRlcnMudHJ1c3QgPiAwID8gMSA6IDApXG4gICAgKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHJvdW5kOiBzY2VuYXJpby5yb3VuZCxcbiAgICAgIHRvdGFsUm91bmRzOiBST1VORF9TQ0VOQVJJT1MubGVuZ3RoLFxuICAgICAgeWVhcjogc2NlbmFyaW8ueWVhcixcbiAgICAgIHNjb3JlOiB0aGlzLmdldFNjb3JlKCksXG4gICAgICBsaXZlcyxcbiAgICAgIG1ldGVyczogeyAuLi50aGlzLm1ldGVycyB9LFxuICAgICAgaGFybW9ueVN0cmVhazogdGhpcy5oYXJtb255U3RyZWFrLFxuICAgICAgZGVsZWdhdGlvbnM6IHtcbiAgICAgICAgdXBsYW5kOiB7IC4uLnRoaXMuZGVsZWdhdGlvbnMudXBsYW5kIH0sXG4gICAgICAgIGRlbHRhOiB7IC4uLnRoaXMuZGVsZWdhdGlvbnMuZGVsdGEgfSxcbiAgICAgICAgbWFyaXRpbWU6IHsgLi4udGhpcy5kZWxlZ2F0aW9ucy5tYXJpdGltZSB9LFxuICAgICAgfSxcbiAgICAgIGZvY3VzZWRTZWFsOiB0aGlzLmZvY3VzZWRTZWFsLFxuICAgICAgc3RyaWtlQWN0aXZlOiB0aGlzLnN0cmlrZUFjdGl2ZSxcbiAgICAgIGZvcmVpZ25QcmVzZW50OiBCb29sZWFuKHNjZW5hcmlvLmhhc0ZvcmVpZ25FbnZveSkgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyxcbiAgICAgIGZvcmVpZ25UZXJtc0V4cG9zZWQ6IHRoaXMuZm9yZWlnblRlcm1zRXhwb3NlZCxcbiAgICAgIGF3YWl0aW5nTmV4dFJvdW5kOiB0aGlzLmF3YWl0aW5nTmV4dFJvdW5kLFxuICAgICAgbGFzdE91dGNvbWU6IHRoaXMubGFzdE91dGNvbWUsXG4gICAgICBzaWduZWRBY2NvcmRzOiBbLi4udGhpcy5zaWduZWRBY2NvcmRzXSxcbiAgICAgIGxlZ2FjeTogdGhpcy5sZWdhY3kgPyB7IC4uLnRoaXMubGVnYWN5IH0gOiBudWxsLFxuICAgICAgbXV0ZWQ6IHRoaXMubXV0ZWQsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgcm9sZTogJ0NvbnN0aXR1dGlvbmFsIFJvdW5kdGFibGUgTWVkaWF0b3InLFxuICAgICAgICBoYXJtb255U3RyZWFrOiB0aGlzLmhhcm1vbnlTdHJlYWssXG4gICAgICAgIGFjY29yZHNTaWduZWQ6IHRoaXMuc2lnbmVkQWNjb3Jkcy5sZW5ndGgsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGVtaXRTdGF0ZSgpOiB2b2lkIHtcbiAgICBidXMuZW1pdCgnc3RhdGU6Y2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBidXMgfSBmcm9tICcuLi9ldmVudHMnO1xuaW1wb3J0IHR5cGUgeyBSb3VuZHRhYmxlU2ltIH0gZnJvbSAnLi4vZW5naW5lL1JvdW5kdGFibGVTaW0nO1xuaW1wb3J0IHR5cGUgeyBEZWxlZ2F0aW9uSWQsIEdhbWVTdGF0ZVNuYXBzaG90LCBSb3VuZE91dGNvbWUsIFNlYWxJZCB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFNlYWxWaXN1YWwge1xuICBpZDogU2VhbElkO1xuICB1OiBudW1iZXI7IC8vIE5vcm1hbGl6ZWQgMC4uMSBvbiBtYXAgdGV4dHVyZVxuICB2OiBudW1iZXI7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbGFiZWxCZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBsYWJlbFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICB0cnVzdFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBiYXNlU2NhbGU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIEJhcmdlQWN0b3Ige1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcGF0aDogQXJyYXk8eyB1OiBudW1iZXI7IHY6IG51bWJlciB9PjtcbiAgcHJvZ3Jlc3M6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbn1cblxuY29uc3QgU0VBTF9MQVlPVVQ6IFJlY29yZDxTZWFsSWQsIHsgdTogbnVtYmVyOyB2OiBudW1iZXI7IHRleHR1cmU6IHN0cmluZzsgbGFiZWw6IHN0cmluZyB9PiA9IHtcbiAgdXBsYW5kOiB7IHU6IDAuNDQsIHY6IDAuMjcsIHRleHR1cmU6ICdzZWFsX3VwbGFuZCcsIGxhYmVsOiAnTm9ydGhlcm4gRnJvbnRpZXInIH0sXG4gIGRlbHRhOiB7IHU6IDAuMzUsIHY6IDAuNTYsIHRleHR1cmU6ICdzZWFsX2RlbHRhJywgbGFiZWw6ICdSaXZlci1EZWx0YScgfSxcbiAgbWFyaXRpbWU6IHsgdTogMC42NCwgdjogMC41MSwgdGV4dHVyZTogJ3NlYWxfbWFyaXRpbWUnLCBsYWJlbDogJ1N0cmFpdHMgR3VpbGRzJyB9LFxuICBmb3JlaWduOiB7IHU6IDAuNzcsIHY6IDAuMzQsIHRleHR1cmU6ICdzZWFsX2ZvcmVpZ24nLCBsYWJlbDogJ0ZvcmVpZ24gRW52b3knIH0sXG59O1xuXG5jb25zdCBCQVJHRV9QQVRIUzogQXJyYXk8QXJyYXk8eyB1OiBudW1iZXI7IHY6IG51bWJlciB9Pj4gPSBbXG4gIFtcbiAgICB7IHU6IDAuMjQsIHY6IDAuMjggfSxcbiAgICB7IHU6IDAuMzEsIHY6IDAuNDIgfSxcbiAgICB7IHU6IDAuMzYsIHY6IDAuNTcgfSxcbiAgICB7IHU6IDAuNDEsIHY6IDAuNzIgfSxcbiAgXSxcbiAgW1xuICAgIHsgdTogMC40NiwgdjogMC43MyB9LFxuICAgIHsgdTogMC41NiwgdjogMC42NCB9LFxuICAgIHsgdTogMC42MiwgdjogMC41MiB9LFxuICAgIHsgdTogMC42OCwgdjogMC40NSB9LFxuICBdLFxuICBbXG4gICAgeyB1OiAwLjczLCB2OiAwLjU2IH0sXG4gICAgeyB1OiAwLjY1LCB2OiAwLjY2IH0sXG4gICAgeyB1OiAwLjUzLCB2OiAwLjczIH0sXG4gICAgeyB1OiAwLjQzLCB2OiAwLjc1IH0sXG4gIF0sXG5dO1xuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFJvdW5kdGFibGVTaW07XG4gIHByaXZhdGUgc25hcHNob3QhOiBHYW1lU3RhdGVTbmFwc2hvdDtcblxuICBwcml2YXRlIHRlYWtCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBtYXBJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByb3V0ZUxpbmVzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGxhbnRlcm5MZWZ0ITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGxhbnRlcm5SaWdodCE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBzdHJpa2VHbG93ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNlYWxzOiBQYXJ0aWFsPFJlY29yZDxTZWFsSWQsIFNlYWxWaXN1YWw+PiA9IHt9O1xuICBwcml2YXRlIGJhcmdlczogQmFyZ2VBY3RvcltdID0gW107XG5cbiAgcHJpdmF0ZSBtYXBMZWZ0ID0gMDtcbiAgcHJpdmF0ZSBtYXBUb3AgPSAwO1xuICBwcml2YXRlIG1hcFcgPSAxMjgwO1xuICBwcml2YXRlIG1hcEggPSA3MjA7XG4gIHByaXZhdGUgcHVsc2VUaW1lID0gMDtcblxuICBwcml2YXRlIG9uU3RhdGVDaGFuZ2VkQm91bmQhOiAoc25hcDogR2FtZVN0YXRlU25hcHNob3QpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25BY2NvcmRSYXRpZmllZEJvdW5kITogKG91dGNvbWU6IFJvdW5kT3V0Y29tZSwgc25hcDogR2FtZVN0YXRlU25hcHNob3QpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25SZXNpemVCb3VuZCE6IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ01hcFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kU2ltKHNpbTogUm91bmR0YWJsZVNpbSk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuc25hcHNob3QgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgncm91bmR0YWJsZV9tYXAnLCAnYXNzZXRzL2JhY2tncm91bmRzL3JvdW5kdGFibGVfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2VhbF91cGxhbmQnLCAnYXNzZXRzL3Nwcml0ZXMvc2VhbF91cGxhbmQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzZWFsX2RlbHRhJywgJ2Fzc2V0cy9zcHJpdGVzL3NlYWxfZGVsdGEucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzZWFsX21hcml0aW1lJywgJ2Fzc2V0cy9zcHJpdGVzL3NlYWxfbWFyaXRpbWUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzZWFsX2ZvcmVpZ24nLCAnYXNzZXRzL3Nwcml0ZXMvc2VhbF9mb3JlaWduLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncml2ZXJfYmFyZ2UnLCAnYXNzZXRzL3Nwcml0ZXMvcml2ZXJfYmFyZ2UucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuc2VhbHMgPSB7fTtcbiAgICB0aGlzLmJhcmdlcyA9IFtdO1xuICAgIHRoaXMucHVsc2VUaW1lID0gMDtcblxuICAgIGlmICghdGhpcy5zbmFwc2hvdCAmJiB0aGlzLnNpbSkge1xuICAgICAgdGhpcy5zbmFwc2hvdCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG4gICAgfVxuXG4gICAgLy8gQ3JlYXRlIHN1YnRsZSByYWRpYWwgcGFydGljbGUgdGV4dHVyZSBmb3Igc3RhbXAgYnVyc3RzIChndWFyZCBhY3Jvc3MgcmVzdGFydHMpXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnZ29sZF9zcGFyaycpKSB7XG4gICAgICBjb25zdCB0ZXggPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygnZ29sZF9zcGFyaycsIDE2LCAxNik7XG4gICAgICBpZiAodGV4KSB7XG4gICAgICAgIGNvbnN0IGN0eCA9IHRleC5nZXRDb250ZXh0KCk7XG4gICAgICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoOCwgOCwgMSwgOCwgOCwgOCk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDI1NSwgMjQ0LCAxOTYsIDEpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNDUsICdyZ2JhKDIxMiwgMTY2LCA3NCwgMC45KScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgzMSwgMTIyLCA4OCwgMCknKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCAxNiwgMTYpO1xuICAgICAgICB0ZXgucmVmcmVzaCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMudGVha0JnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLm1hcEltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3JvdW5kdGFibGVfbWFwJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgxKTtcbiAgICB0aGlzLnJvdXRlTGluZXMgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMuc3RyaWtlR2xvdyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG5cbiAgICAvLyBEcmlmdGluZyByaXZlciByaWNlIGJhcmdlc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgQkFSR0VfUEFUSFMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdyaXZlcl9iYXJnZScpLnNldERlcHRoKDQpLnNldEFscGhhKDAuOTIpO1xuICAgICAgdGhpcy5iYXJnZXMucHVzaCh7XG4gICAgICAgIHNwcml0ZSxcbiAgICAgICAgcGF0aDogQkFSR0VfUEFUSFNbaV0sXG4gICAgICAgIHByb2dyZXNzOiAoaSAqIDAuMzQpICUgMSxcbiAgICAgICAgc3BlZWQ6IDAuMDMyICsgaSAqIDAuMDA3LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gUmVnaW9uYWwgc2VhbHMgKyBGb3JlaWduIEVudm95IHNlYWxcbiAgICBjb25zdCBzZWFsSWRzOiBTZWFsSWRbXSA9IFsndXBsYW5kJywgJ2RlbHRhJywgJ21hcml0aW1lJywgJ2ZvcmVpZ24nXTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIHNlYWxJZHMpIHtcbiAgICAgIGNvbnN0IGNmZyA9IFNFQUxfTEFZT1VUW2lkXTtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg2KTtcbiAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgY2ZnLnRleHR1cmUpLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgICBjb25zdCBsYWJlbEJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IGxhYmVsVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsIGNmZy5sYWJlbCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZmJmMGQ0JyxcbiAgICAgICAgICBzdHJva2U6ICcjMWUxMDA4JyxcbiAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgICAgY29uc3QgdHJ1c3RUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExLjVweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjOWJmMmNhJyxcbiAgICAgICAgICBzdHJva2U6ICcjMWEwZTA2JyxcbiAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtyaW5nLCBzcHJpdGUsIGxhYmVsQmcsIGxhYmVsVGV4dCwgdHJ1c3RUZXh0XSk7XG4gICAgICBzcHJpdGUuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgc3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc25hcHNob3Q/LnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgdGhpcy5zaW0uZm9jdXNTZWFsKGlkKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBzcHJpdGUub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zbmFwc2hvdD8uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgICAgICAgc2NhbGU6ICh0aGlzLnNlYWxzW2lkXT8uYmFzZVNjYWxlID8/IDAuMykgKiAxLjEsXG4gICAgICAgICAgICBkdXJhdGlvbjogMTIwLFxuICAgICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgc3ByaXRlLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHNwcml0ZSxcbiAgICAgICAgICBzY2FsZTogdGhpcy5zZWFsc1tpZF0/LmJhc2VTY2FsZSA/PyAwLjMsXG4gICAgICAgICAgZHVyYXRpb246IDEyMCxcbiAgICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgICAgfSk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5zZWFsc1tpZF0gPSB7XG4gICAgICAgIGlkLFxuICAgICAgICB1OiBjZmcudSxcbiAgICAgICAgdjogY2ZnLnYsXG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICByaW5nLFxuICAgICAgICBsYWJlbEJnLFxuICAgICAgICBsYWJlbFRleHQsXG4gICAgICAgIHRydXN0VGV4dCxcbiAgICAgICAgYmFzZVNjYWxlOiAwLjMsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ2xhbnRlcm5fZ2xvdycpKSB7XG4gICAgICBjb25zdCB0ZXggPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygnbGFudGVybl9nbG93JywgMjU2LCAyNTYpO1xuICAgICAgaWYgKHRleCkge1xuICAgICAgICBjb25zdCBjdHggPSB0ZXguZ2V0Q29udGV4dCgpO1xuICAgICAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KDEyOCwgMTI4LCA2LCAxMjgsIDEyOCwgMTI4KTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LCAyMDYsIDExMiwgMC41NSknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC40NSwgJ3JnYmEoMjU1LCAxNjgsIDY0LCAwLjIyKScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyNTUsIDE0MCwgNDAsIDApJyk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgICAgICBjdHguZmlsbFJlY3QoMCwgMCwgMjU2LCAyNTYpO1xuICAgICAgICB0ZXgucmVmcmVzaCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMubGFudGVybkxlZnQgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbGFudGVybl9nbG93Jykuc2V0RGVwdGgoOCkuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERCk7XG4gICAgdGhpcy5sYW50ZXJuUmlnaHQgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbGFudGVybl9nbG93Jykuc2V0RGVwdGgoOCkuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERCk7XG5cbiAgICAvLyBFdmVudCBiaW5kaW5ncyAoY2xlYW5lZCB1cCBvbiBzaHV0ZG93bilcbiAgICB0aGlzLm9uU3RhdGVDaGFuZ2VkQm91bmQgPSAoc25hcDogR2FtZVN0YXRlU25hcHNob3QpID0+IHtcbiAgICAgIGNvbnN0IHByZXZTY3JlZW4gPSB0aGlzLnNuYXBzaG90Py5zY3JlZW47XG4gICAgICB0aGlzLnNuYXBzaG90ID0gc25hcDtcbiAgICAgIGlmIChwcmV2U2NyZWVuICE9PSBzbmFwLnNjcmVlbikge1xuICAgICAgICB0aGlzLmxheW91dFZpZXdwb3J0KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICAgIH1cbiAgICAgIHRoaXMucmVmcmVzaFZpc3VhbFN0YXRlKCk7XG4gICAgfTtcbiAgICB0aGlzLm9uQWNjb3JkUmF0aWZpZWRCb3VuZCA9IChvdXRjb21lOiBSb3VuZE91dGNvbWUsIHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KSA9PiB7XG4gICAgICB0aGlzLnNuYXBzaG90ID0gc25hcDtcbiAgICAgIHRoaXMucGxheVN0YW1wQ2VsZWJyYXRpb24ob3V0Y29tZSk7XG4gICAgfTtcbiAgICB0aGlzLm9uUmVzaXplQm91bmQgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMubGF5b3V0Vmlld3BvcnQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcblxuICAgIGJ1cy5vbignc3RhdGU6Y2hhbmdlZCcsIHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCk7XG4gICAgYnVzLm9uKCdhY2NvcmQ6cmF0aWZpZWQnLCB0aGlzLm9uQWNjb3JkUmF0aWZpZWRCb3VuZCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgYnVzLm9mZignc3RhdGU6Y2hhbmdlZCcsIHRoaXMub25TdGF0ZUNoYW5nZWRCb3VuZCk7XG4gICAgICBidXMub2ZmKCdhY2NvcmQ6cmF0aWZpZWQnLCB0aGlzLm9uQWNjb3JkUmF0aWZpZWRCb3VuZCk7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICB9KTtcblxuICAgIHRoaXMubGF5b3V0Vmlld3BvcnQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMucmVmcmVzaFZpc3VhbFN0YXRlKCk7XG4gICAgYnVzLmVtaXQoJ3NjZW5lOnJlYWR5Jyk7XG4gIH1cblxuICBwcml2YXRlIGdldFBhbmVsV2lkdGgodnc6IG51bWJlciwgdmg6IG51bWJlcik6IG51bWJlciB7XG4gICAgaWYgKHRoaXMuc25hcHNob3Q/LnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gMDtcbiAgICBpZiAodmggPD0gNDYwKSB7XG4gICAgICByZXR1cm4gTWF0aC5taW4oNDAwLCBNYXRoLm1heCgzMjAsIHZ3ICogMC40NykpO1xuICAgIH1cbiAgICBpZiAodncgPD0gOTAwKSB7XG4gICAgICByZXR1cm4gTWF0aC5taW4oMzc1LCBNYXRoLm1heCgyOTUsIHZ3ICogMC40NCkpO1xuICAgIH1cbiAgICByZXR1cm4gTWF0aC5taW4oNDU1LCBNYXRoLm1heCgzMzAsIHZ3ICogMC4zNikpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRIdWRIZWlnaHQodnc6IG51bWJlciwgdmg6IG51bWJlcik6IG51bWJlciB7XG4gICAgaWYgKHRoaXMuc25hcHNob3Q/LnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gMDtcbiAgICBpZiAodmggPD0gNDYwKSByZXR1cm4gNDI7XG4gICAgaWYgKHZ3IDw9IDkwMCkgcmV0dXJuIDQ4O1xuICAgIHJldHVybiA1ODtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0Vmlld3BvcnQodnc6IG51bWJlciwgdmg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5tYXBJbWFnZSB8fCB2dyA8PSAwIHx8IHZoIDw9IDApIHJldHVybjtcblxuICAgIC8vIFJpY2ggdGVhay13b29kIHRhYmxlIGJhY2tkcm9wIGZpbGxpbmcgdGhlIGVudGlyZSB2aWV3cG9ydFxuICAgIHRoaXMudGVha0JnLmNsZWFyKCk7XG4gICAgdGhpcy50ZWFrQmcuZmlsbEdyYWRpZW50U3R5bGUoMHgzYTIwMTEsIDB4M2EyMDExLCAweDFkMGYwNywgMHgxZDBmMDcsIDEpO1xuICAgIHRoaXMudGVha0JnLmZpbGxSZWN0KDAsIDAsIHZ3LCB2aCk7XG4gICAgLy8gU3VidGxlIHdvb2QgcGxhbmsgbGluZXNcbiAgICB0aGlzLnRlYWtCZy5saW5lU3R5bGUoMSwgMHgxNDBhMDQsIDAuMzUpO1xuICAgIGNvbnN0IHBsYW5rU3RlcCA9IE1hdGgubWF4KDQ4LCBNYXRoLnJvdW5kKHZoIC8gMTApKTtcbiAgICBmb3IgKGxldCB5ID0gcGxhbmtTdGVwOyB5IDwgdmg7IHkgKz0gcGxhbmtTdGVwKSB7XG4gICAgICB0aGlzLnRlYWtCZy5saW5lQmV0d2VlbigwLCB5LCB2dywgeSk7XG4gICAgfVxuXG4gICAgY29uc3QgcGFuZWxXID0gdGhpcy5nZXRQYW5lbFdpZHRoKHZ3LCB2aCk7XG4gICAgY29uc3QgaHVkSCA9IHRoaXMuZ2V0SHVkSGVpZ2h0KHZ3LCB2aCk7XG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMjQwLCB2dyAtIHBhbmVsVyk7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMjAwLCB2aCAtIGh1ZEgpO1xuXG4gICAgLy8gRml0IG1hcCBjbGVhbmx5IGluc2lkZSBhdmFpbGFibGUgYXJlYSAob24gdGl0bGUvZ2FtZW92ZXIsIGNvdmVyIGdlbnRseTsgZHVyaW5nIHBsYXksIGNvbnRhaW4gc28gYWxsIHNlYWxzIGZpdCEpXG4gICAgY29uc3QgdGV4VyA9IDIwNDg7XG4gICAgY29uc3QgdGV4SCA9IDEwMjQ7XG4gICAgbGV0IHNjYWxlOiBudW1iZXI7XG4gICAgaWYgKHRoaXMuc25hcHNob3Q/LnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBjb25zdCBmaXRTY2FsZSA9IE1hdGgubWluKChhdmFpbFcgKiAwLjk4KSAvIHRleFcsIChhdmFpbEggKiAwLjk2KSAvIHRleEgpO1xuICAgICAgc2NhbGUgPSBNYXRoLm1heChmaXRTY2FsZSwgTWF0aC5taW4oYXZhaWxXIC8gKHRleFcgKiAwLjg2KSwgYXZhaWxIIC8gKHRleEggKiAwLjg4KSkpO1xuICAgIH0gZWxzZSB7XG4gICAgICBzY2FsZSA9IE1hdGgubWF4KHZ3IC8gdGV4VywgdmggLyB0ZXhIKTtcbiAgICB9XG5cbiAgICB0aGlzLm1hcFcgPSB0ZXhXICogc2NhbGU7XG4gICAgdGhpcy5tYXBIID0gdGV4SCAqIHNjYWxlO1xuICAgIGNvbnN0IGN4ID0gYXZhaWxXICogMC41O1xuICAgIGNvbnN0IGN5ID0gaHVkSCArIGF2YWlsSCAqIDAuNTtcblxuICAgIHRoaXMubWFwSW1hZ2Uuc2V0UG9zaXRpb24oY3gsIGN5KS5zZXREaXNwbGF5U2l6ZSh0aGlzLm1hcFcsIHRoaXMubWFwSCk7XG4gICAgdGhpcy5tYXBMZWZ0ID0gY3ggLSB0aGlzLm1hcFcgKiAwLjU7XG4gICAgdGhpcy5tYXBUb3AgPSBjeSAtIHRoaXMubWFwSCAqIDAuNTtcblxuICAgIC8vIFBvc2l0aW9uIHNlYWxzXG4gICAgY29uc3Qgc2VhbERpYW1ldGVyID0gUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5taW4odGhpcy5tYXBXLCB0aGlzLm1hcEgpICogMC4xNDUsIDUyLCA5Mik7XG4gICAgY29uc3Qgc2VhbFNjYWxlID0gc2VhbERpYW1ldGVyIC8gMjU2O1xuXG4gICAgY29uc3Qgc2VhbElkczogU2VhbElkW10gPSBbJ3VwbGFuZCcsICdkZWx0YScsICdtYXJpdGltZScsICdmb3JlaWduJ107XG4gICAgZm9yIChjb25zdCBpZCBvZiBzZWFsSWRzKSB7XG4gICAgICBjb25zdCB2aXN1YWwgPSB0aGlzLnNlYWxzW2lkXTtcbiAgICAgIGlmICghdmlzdWFsKSBjb250aW51ZTtcbiAgICAgIHZpc3VhbC5iYXNlU2NhbGUgPSBzZWFsU2NhbGU7XG4gICAgICBjb25zdCBzeCA9IHRoaXMubWFwTGVmdCArIHZpc3VhbC51ICogdGhpcy5tYXBXO1xuICAgICAgY29uc3Qgc3kgPSB0aGlzLm1hcFRvcCArIHZpc3VhbC52ICogdGhpcy5tYXBIO1xuICAgICAgdmlzdWFsLmNvbnRhaW5lci5zZXRQb3NpdGlvbihzeCwgc3kpO1xuICAgICAgdmlzdWFsLnNwcml0ZS5zZXRTY2FsZShzZWFsU2NhbGUpO1xuICAgICAgdmlzdWFsLmxhYmVsVGV4dC5zZXRQb3NpdGlvbigwLCBzZWFsRGlhbWV0ZXIgKiAwLjU4KTtcbiAgICAgIHZpc3VhbC50cnVzdFRleHQuc2V0UG9zaXRpb24oMCwgc2VhbERpYW1ldGVyICogMC41OCArIDE1KTtcbiAgICAgIHZpc3VhbC5sYWJlbEJnLmNsZWFyKCk7XG4gICAgICBjb25zdCBib3hXID0gTWF0aC5tYXgodmlzdWFsLmxhYmVsVGV4dC53aWR0aCArIDE2LCA5NCk7XG4gICAgICB2aXN1YWwubGFiZWxCZy5maWxsU3R5bGUoMHgxZjExMDgsIDAuODQpO1xuICAgICAgdmlzdWFsLmxhYmVsQmcubGluZVN0eWxlKDEsIDB4ZDRhNjRhLCAwLjY1KTtcbiAgICAgIHZpc3VhbC5sYWJlbEJnLmZpbGxSb3VuZGVkUmVjdCgtYm94VyAqIDAuNSwgc2VhbERpYW1ldGVyICogMC41OCAtIDksIGJveFcsIDMyLCA2KTtcbiAgICAgIHZpc3VhbC5sYWJlbEJnLnN0cm9rZVJvdW5kZWRSZWN0KC1ib3hXICogMC41LCBzZWFsRGlhbWV0ZXIgKiAwLjU4IC0gOSwgYm94VywgMzIsIDYpO1xuICAgIH1cblxuICAgIC8vIFNjYWxlIGJhcmdlcyBwcm9wb3J0aW9uYWxseVxuICAgIGNvbnN0IGJhcmdlU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm1hcFcgLyA1NDAwLCAwLjEzLCAwLjI0KTtcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5iYXJnZXMpIHtcbiAgICAgIGIuc3ByaXRlLnNldFNjYWxlKGJhcmdlU2NhbGUpO1xuICAgIH1cblxuICAgIHRoaXMuZHJhd0ZlZGVyYXRpb25Sb3V0ZXMoKTtcbiAgICB0aGlzLnJlZnJlc2hWaXN1YWxTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RmVkZXJhdGlvblJvdXRlcygpOiB2b2lkIHtcbiAgICB0aGlzLnJvdXRlTGluZXMuY2xlYXIoKTtcbiAgICBpZiAoIXRoaXMuc25hcHNob3QpIHJldHVybjtcbiAgICBjb25zdCB1cCA9IHRoaXMuc2VhbHMudXBsYW5kPy5jb250YWluZXI7XG4gICAgY29uc3QgZGUgPSB0aGlzLnNlYWxzLmRlbHRhPy5jb250YWluZXI7XG4gICAgY29uc3QgbWEgPSB0aGlzLnNlYWxzLm1hcml0aW1lPy5jb250YWluZXI7XG4gICAgaWYgKCF1cCB8fCAhZGUgfHwgIW1hKSByZXR1cm47XG5cbiAgICBjb25zdCBoYXJtb255ID0gdGhpcy5zbmFwc2hvdC5oYXJtb255U3RyZWFrO1xuICAgIGNvbnN0IGxpbmVDb2xvciA9IGhhcm1vbnkgPj0gMiA/IDB4NGFkNjlhIDogMHhkNGE2NGE7XG4gICAgY29uc3QgYWxwaGEgPSB0aGlzLnNuYXBzaG90LnNjcmVlbiA9PT0gJ3BsYXlpbmcnID8gMC41MiA6IDAuMjU7XG4gICAgdGhpcy5yb3V0ZUxpbmVzLmxpbmVTdHlsZShoYXJtb255ID49IDIgPyAzLjUgOiAyLjUsIGxpbmVDb2xvciwgYWxwaGEpO1xuICAgIHRoaXMucm91dGVMaW5lcy5saW5lQmV0d2Vlbih1cC54LCB1cC55LCBkZS54LCBkZS55KTtcbiAgICB0aGlzLnJvdXRlTGluZXMubGluZUJldHdlZW4oZGUueCwgZGUueSwgbWEueCwgbWEueSk7XG4gICAgdGhpcy5yb3V0ZUxpbmVzLmxpbmVCZXR3ZWVuKHVwLngsIHVwLnksIG1hLngsIG1hLnkpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoVmlzdWFsU3RhdGUoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNuYXBzaG90IHx8ICF0aGlzLnNlYWxzLnVwbGFuZCkgcmV0dXJuO1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHRoaXMuc25hcHNob3Quc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgdGhpcy5kcmF3RmVkZXJhdGlvblJvdXRlcygpO1xuXG4gICAgY29uc3Qgc2VhbElkczogU2VhbElkW10gPSBbJ3VwbGFuZCcsICdkZWx0YScsICdtYXJpdGltZScsICdmb3JlaWduJ107XG4gICAgZm9yIChjb25zdCBpZCBvZiBzZWFsSWRzKSB7XG4gICAgICBjb25zdCB2aXN1YWwgPSB0aGlzLnNlYWxzW2lkXTtcbiAgICAgIGlmICghdmlzdWFsKSBjb250aW51ZTtcblxuICAgICAgaWYgKGlkID09PSAnZm9yZWlnbicpIHtcbiAgICAgICAgdmlzdWFsLmNvbnRhaW5lci5zZXRWaXNpYmxlKGlzUGxheWluZyAmJiB0aGlzLnNuYXBzaG90LmZvcmVpZ25QcmVzZW50KTtcbiAgICAgICAgdmlzdWFsLnRydXN0VGV4dC5zZXRUZXh0KHRoaXMuc25hcHNob3QuZm9yZWlnblRlcm1zRXhwb3NlZCA/ICdBbm5leCBFeHBvc2VkIScgOiAnSGlkZGVuIFRlcm1zPycpO1xuICAgICAgICB2aXN1YWwudHJ1c3RUZXh0LnNldENvbG9yKHRoaXMuc25hcHNob3QuZm9yZWlnblRlcm1zRXhwb3NlZCA/ICcjZmY5Yzk0JyA6ICcjZjVkMjdhJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXN1YWwuY29udGFpbmVyLnNldFZpc2libGUoaXNQbGF5aW5nKTtcbiAgICAgICAgY29uc3QgZGVsID0gdGhpcy5zbmFwc2hvdC5kZWxlZ2F0aW9uc1tpZCBhcyBEZWxlZ2F0aW9uSWRdO1xuICAgICAgICBjb25zdCBwbGVkZ2VNYXJrID0gZGVsLmF1dG9ub215SG9ub3JlZCA/ICcgXHUyNjA1JyA6ICcnO1xuICAgICAgICB2aXN1YWwudHJ1c3RUZXh0LnNldFRleHQoYFRydXN0ICR7ZGVsLnRydXN0fSUke3BsZWRnZU1hcmt9YCk7XG4gICAgICAgIHZpc3VhbC50cnVzdFRleHQuc2V0Q29sb3IoZGVsLnRydXN0ID49IDYwID8gJyM5YmYyY2EnIDogZGVsLnRydXN0ID49IDQwID8gJyNmNGQzODInIDogJyNmZjk5OTAnKTtcbiAgICAgIH1cblxuICAgICAgdGhpcy5kcmF3U2VhbFJpbmcodmlzdWFsKTtcbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgcml2ZXIgYmFyZ2VzIHNjYWxlIHdpdGggUmljZSBQb3J0IFJlY292ZXJ5XG4gICAgY29uc3QgcG9ydHMgPSB0aGlzLnNuYXBzaG90Lm1ldGVycy5wb3J0cztcbiAgICBjb25zdCBhY3RpdmVCYXJnZXMgPSBwb3J0cyA+PSA2OCA/IDMgOiBwb3J0cyA+PSA0MCA/IDIgOiAxO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5iYXJnZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIHRoaXMuYmFyZ2VzW2ldLnNwcml0ZS5zZXRWaXNpYmxlKGkgPCBhY3RpdmVCYXJnZXMpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1NlYWxSaW5nKHZpc3VhbDogU2VhbFZpc3VhbCk6IHZvaWQge1xuICAgIHZpc3VhbC5yaW5nLmNsZWFyKCk7XG4gICAgY29uc3QgcmFkaXVzID0gdmlzdWFsLmJhc2VTY2FsZSAqIDEzNjtcbiAgICBjb25zdCBmb2N1c2VkID0gdGhpcy5zbmFwc2hvdC5mb2N1c2VkU2VhbCA9PT0gdmlzdWFsLmlkO1xuXG4gICAgaWYgKHZpc3VhbC5pZCA9PT0gJ2ZvcmVpZ24nKSB7XG4gICAgICB2aXN1YWwucmluZy5saW5lU3R5bGUoZm9jdXNlZCA/IDQgOiAyLjUsIDB4ZTg1YTUwLCBmb2N1c2VkID8gMC45NSA6IDAuNjUpO1xuICAgICAgdmlzdWFsLnJpbmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIHJhZGl1cyArIChmb2N1c2VkID8gNiA6IDIpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBkZWwgPSB0aGlzLnNuYXBzaG90LmRlbGVnYXRpb25zW3Zpc3VhbC5pZCBhcyBEZWxlZ2F0aW9uSWRdO1xuICAgIGNvbnN0IHJhdGlvID0gUGhhc2VyLk1hdGguQ2xhbXAoZGVsLnRydXN0IC8gMTAwLCAwLjA1LCAxKTtcbiAgICBjb25zdCBhcmNDb2xvciA9IGRlbC50cnVzdCA+PSA2MCA/IDB4M2FkMTkxIDogZGVsLnRydXN0ID49IDQwID8gMHhlOGI0NGMgOiAweGUwNTY0ZjtcblxuICAgIC8vIFN1YnRsZSBkYXJrIGJhY2tpbmcgcmluZ1xuICAgIHZpc3VhbC5yaW5nLmxpbmVTdHlsZSg0LCAweDFhMGUwNiwgMC43KTtcbiAgICB2aXN1YWwucmluZy5zdHJva2VDaXJjbGUoMCwgMCwgcmFkaXVzICsgMyk7XG5cbiAgICAvLyBUcnVzdCBwcm9ncmVzcyBhcmNcbiAgICB2aXN1YWwucmluZy5saW5lU3R5bGUoNCwgYXJjQ29sb3IsIDAuOTIpO1xuICAgIHZpc3VhbC5yaW5nLmJlZ2luUGF0aCgpO1xuICAgIHZpc3VhbC5yaW5nLmFyYygwLCAwLCByYWRpdXMgKyAzLCAtTWF0aC5QSSAvIDIsIC1NYXRoLlBJIC8gMiArIE1hdGguUEkgKiAyICogcmF0aW8sIGZhbHNlKTtcbiAgICB2aXN1YWwucmluZy5zdHJva2VQYXRoKCk7XG5cbiAgICBpZiAoZm9jdXNlZCkge1xuICAgICAgdmlzdWFsLnJpbmcubGluZVN0eWxlKDIuNSwgMHhmZmYwYjUsIDAuOTUpO1xuICAgICAgdmlzdWFsLnJpbmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIHJhZGl1cyArIDEwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBsYXlTdGFtcENlbGVicmF0aW9uKG91dGNvbWU6IFJvdW5kT3V0Y29tZSk6IHZvaWQge1xuICAgIGNvbnN0IHRhcmdldElkczogRGVsZWdhdGlvbklkW10gPSBbJ3VwbGFuZCcsICdkZWx0YScsICdtYXJpdGltZSddO1xuICAgIGZvciAoY29uc3QgaWQgb2YgdGFyZ2V0SWRzKSB7XG4gICAgICBjb25zdCB2aXN1YWwgPSB0aGlzLnNlYWxzW2lkXTtcbiAgICAgIGlmICghdmlzdWFsKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGRlbHRhID0gb3V0Y29tZS5jbGF1c2UuZGVsZWdhdGlvbkRlbHRhW2lkXSA/PyAwO1xuXG4gICAgICAvLyBUYWN0aWxlIHdheCBzdGFtcCBib3VuY2VcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHZpc3VhbC5zcHJpdGUsXG4gICAgICAgIHNjYWxlOiB2aXN1YWwuYmFzZVNjYWxlICogKGRlbHRhID49IDAgPyAxLjE4IDogMC45MiksXG4gICAgICAgIGR1cmF0aW9uOiAxMzAsXG4gICAgICAgIHlveW86IHRydWUsXG4gICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgfSk7XG5cbiAgICAgIGlmIChkZWx0YSAhPT0gMCkge1xuICAgICAgICBjb25zdCBzaWduID0gZGVsdGEgPiAwID8gJysnIDogJyc7XG4gICAgICAgIGNvbnN0IGNvbG9yID0gZGVsdGEgPiAwID8gJyM5YmYyY2EnIDogJyNmZjljOTQnO1xuICAgICAgICBjb25zdCBmbG9hdFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAgIC50ZXh0KHZpc3VhbC5jb250YWluZXIueCwgdmlzdWFsLmNvbnRhaW5lci55IC0gMjgsIGAke3NpZ259JHtkZWx0YX0gVHJ1c3RgLCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yLFxuICAgICAgICAgICAgc3Ryb2tlOiAnIzFhMGQwNicsXG4gICAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoMTIpO1xuXG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogZmxvYXRUZXh0LFxuICAgICAgICAgIHk6IGZsb2F0VGV4dC55IC0gMzQsXG4gICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgZHVyYXRpb246IDExNTAsXG4gICAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IGZsb2F0VGV4dC5kZXN0cm95KCksXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEdvbGQvZW1lcmFsZCBzcGFyayBidXJzdCBhdCBkZWx0YSBjZW50ZXJcbiAgICBjb25zdCBkZWx0YVNlYWwgPSB0aGlzLnNlYWxzLmRlbHRhPy5jb250YWluZXI7XG4gICAgaWYgKGRlbHRhU2VhbCAmJiB0aGlzLnRleHR1cmVzLmV4aXN0cygnZ29sZF9zcGFyaycpKSB7XG4gICAgICBjb25zdCBlbWl0dGVyID0gdGhpcy5hZGRcbiAgICAgICAgLnBhcnRpY2xlcyhkZWx0YVNlYWwueCwgZGVsdGFTZWFsLnksICdnb2xkX3NwYXJrJywge1xuICAgICAgICAgIHNwZWVkOiB7IG1pbjogNDUsIG1heDogMTQwIH0sXG4gICAgICAgICAgc2NhbGU6IHsgc3RhcnQ6IDEuMSwgZW5kOiAwIH0sXG4gICAgICAgICAgYWxwaGE6IHsgc3RhcnQ6IDAuOTUsIGVuZDogMCB9LFxuICAgICAgICAgIGxpZmVzcGFuOiA2NTAsXG4gICAgICAgICAgcXVhbnRpdHk6IDE4LFxuICAgICAgICAgIGJsZW5kTW9kZTogJ0FERCcsXG4gICAgICAgICAgZW1pdHRpbmc6IGZhbHNlLFxuICAgICAgICB9KVxuICAgICAgICAuc2V0RGVwdGgoMTEpO1xuICAgICAgZW1pdHRlci5leHBsb2RlKDE4KTtcbiAgICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCg3NTAsICgpID0+IGVtaXR0ZXIuZGVzdHJveSgpKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5wdWxzZVRpbWUgKz0gZHQ7XG5cbiAgICAvLyBXYXJtIGFuaW1hdGVkIGxhbnRlcm4gbGlnaHQgZmxpY2tlciBhdCB0b3AgY29ybmVycyBvZiB0aGUgcGFyY2htZW50XG4gICAgY29uc3QgZmxpY2tlciA9IDAuNTUgKyBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDIuNCkgKiAwLjA4ICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiA1LjEpICogMC4wNDtcbiAgICBjb25zdCBnbG93U2l6ZSA9IE1hdGgubWluKHRoaXMubWFwVywgdGhpcy5tYXBIKSAqIDAuNjU7XG4gICAgdGhpcy5sYW50ZXJuTGVmdFxuICAgICAgLnNldFBvc2l0aW9uKHRoaXMubWFwTGVmdCArIHRoaXMubWFwVyAqIDAuMDUsIHRoaXMubWFwVG9wICsgdGhpcy5tYXBIICogMC4wNylcbiAgICAgIC5zZXREaXNwbGF5U2l6ZShnbG93U2l6ZSwgZ2xvd1NpemUpXG4gICAgICAuc2V0QWxwaGEoZmxpY2tlcik7XG4gICAgdGhpcy5sYW50ZXJuUmlnaHRcbiAgICAgIC5zZXRQb3NpdGlvbih0aGlzLm1hcExlZnQgKyB0aGlzLm1hcFcgKiAwLjk1LCB0aGlzLm1hcFRvcCArIHRoaXMubWFwSCAqIDAuMDcpXG4gICAgICAuc2V0RGlzcGxheVNpemUoZ2xvd1NpemUsIGdsb3dTaXplKVxuICAgICAgLnNldEFscGhhKGZsaWNrZXIgKiAwLjk2KTtcblxuICAgIC8vIFN0cmlrZSB3YXJuaW5nIHB1bHNlIG92ZXIgcml2ZXIgZGVsdGEgaWYgc3RyaWtlIGlzIGFjdGl2ZVxuICAgIHRoaXMuc3RyaWtlR2xvdy5jbGVhcigpO1xuICAgIGlmICh0aGlzLnNuYXBzaG90Py5zdHJpa2VBY3RpdmUgJiYgdGhpcy5zZWFscy5kZWx0YSkge1xuICAgICAgY29uc3QgcHVsc2UgPSAwLjIyICsgMC4xNiAqIE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogNS4yKTtcbiAgICAgIGNvbnN0IGN4ID0gdGhpcy5zZWFscy5kZWx0YS5jb250YWluZXIueDtcbiAgICAgIGNvbnN0IGN5ID0gdGhpcy5zZWFscy5kZWx0YS5jb250YWluZXIueTtcbiAgICAgIHRoaXMuc3RyaWtlR2xvdy5maWxsU3R5bGUoMHhkOTM4MjksIHB1bHNlKTtcbiAgICAgIHRoaXMuc3RyaWtlR2xvdy5maWxsQ2lyY2xlKGN4LCBjeSwgdGhpcy5zZWFscy5kZWx0YS5iYXNlU2NhbGUgKiAyMjApO1xuICAgIH1cblxuICAgIC8vIEFuaW1hdGUgZHJpZnRpbmcgcml2ZXIgcmljZSBiYXJnZXMgKHBhdXNlIGR1cmluZyBkb2Nrd29ya2Vycycgc3RyaWtlISlcbiAgICBjb25zdCBzcGVlZEZhY3RvciA9IHRoaXMuc25hcHNob3Q/LnN0cmlrZUFjdGl2ZSA/IDAuMDYgOiAwLjY1ICsgKHRoaXMuc25hcHNob3Q/Lm1ldGVycy5wb3J0cyA/PyA1MCkgLyAxMDA7XG4gICAgZm9yIChjb25zdCBiIG9mIHRoaXMuYmFyZ2VzKSB7XG4gICAgICBpZiAoIWIuc3ByaXRlLnZpc2libGUpIGNvbnRpbnVlO1xuICAgICAgYi5wcm9ncmVzcyA9IChiLnByb2dyZXNzICsgYi5zcGVlZCAqIHNwZWVkRmFjdG9yICogZHQpICUgMTtcbiAgICAgIGNvbnN0IHNlZ0NvdW50ID0gYi5wYXRoLmxlbmd0aCAtIDE7XG4gICAgICBjb25zdCBzY2FsZWQgPSBiLnByb2dyZXNzICogc2VnQ291bnQ7XG4gICAgICBjb25zdCBpZHggPSBNYXRoLm1pbihzZWdDb3VudCAtIDEsIE1hdGguZmxvb3Ioc2NhbGVkKSk7XG4gICAgICBjb25zdCBsb2NhbFQgPSBzY2FsZWQgLSBpZHg7XG4gICAgICBjb25zdCBwMCA9IGIucGF0aFtpZHhdO1xuICAgICAgY29uc3QgcDEgPSBiLnBhdGhbaWR4ICsgMV07XG5cbiAgICAgIGNvbnN0IHUgPSBQaGFzZXIuTWF0aC5MaW5lYXIocDAudSwgcDEudSwgbG9jYWxUKTtcbiAgICAgIGNvbnN0IHYgPSBQaGFzZXIuTWF0aC5MaW5lYXIocDAudiwgcDEudiwgbG9jYWxUKTtcbiAgICAgIGNvbnN0IHggPSB0aGlzLm1hcExlZnQgKyB1ICogdGhpcy5tYXBXO1xuICAgICAgY29uc3QgeSA9IHRoaXMubWFwVG9wICsgdiAqIHRoaXMubWFwSDtcbiAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5hdGFuMigocDEudiAtIHAwLnYpICogdGhpcy5tYXBILCAocDEudSAtIHAwLnUpICogdGhpcy5tYXBXKTtcblxuICAgICAgYi5zcHJpdGUuc2V0UG9zaXRpb24oeCwgeSkuc2V0Um90YXRpb24oYW5nbGUpO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgUm91bmR0YWJsZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBSb3VuZHRhYmxlU2ltIH0gZnJvbSAnLi4vZW5naW5lL1JvdW5kdGFibGVTaW0nO1xuaW1wb3J0IHsgYnVzIH0gZnJvbSAnLi4vZXZlbnRzJztcbmltcG9ydCB0eXBlIHsgRGVsZWdhdGlvbklkLCBHYW1lU3RhdGVTbmFwc2hvdCwgUG9saWN5Q2xhdXNlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5mdW5jdGlvbiBmb3JtYXREZWx0YShsYWJlbDogc3RyaW5nLCB2YWw6IG51bWJlcik6IHN0cmluZyB7XG4gIGlmICh2YWwgPT09IDApIHJldHVybiAnJztcbiAgY29uc3Qgc2lnbiA9IHZhbCA+IDAgPyAnKycgOiAnJztcbiAgY29uc3QgY2xzID0gdmFsID4gMCA/ICdwb3MnIDogJ25lZyc7XG4gIHJldHVybiBgPHNwYW4gY2xhc3M9XCJjaGlwICR7Y2xzfVwiPiR7c2lnbn0ke3ZhbH0gJHtsYWJlbH08L3NwYW4+YDtcbn1cblxuZnVuY3Rpb24gZm9ybWF0UmVhY3Rpb24oc2hvcnROYW1lOiBzdHJpbmcsIHZhbDogbnVtYmVyKTogc3RyaW5nIHtcbiAgaWYgKHZhbCA9PT0gMCkgcmV0dXJuIGA8c3Bhbj4ke3Nob3J0TmFtZX0gMDwvc3Bhbj5gO1xuICBjb25zdCBzaWduID0gdmFsID4gMCA/ICcrJyA6ICcnO1xuICBjb25zdCBjbHMgPSB2YWwgPiAwID8gJ3JlYWN0LXBvcycgOiAncmVhY3QtbmVnJztcbiAgcmV0dXJuIGA8c3Bhbj4ke3Nob3J0TmFtZX0gPHN0cm9uZyBjbGFzcz1cIiR7Y2xzfVwiPiR7c2lnbn0ke3ZhbH08L3N0cm9uZz48L3NwYW4+YDtcbn1cblxuZXhwb3J0IGNsYXNzIE92ZXJsYXlVSSB7XG4gIHByaXZhdGUgcm9vdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc2ltOiBSb3VuZHRhYmxlU2ltO1xuICBwcml2YXRlIGF1ZGlvOiBSb3VuZHRhYmxlQXVkaW87XG4gIHByaXZhdGUgc2NlbmVSZWFkeSA9IGZhbHNlO1xuICBwcml2YXRlIGxlZGdlck9wZW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0U25hcDogR2FtZVN0YXRlU25hcHNob3Q7XG5cbiAgY29uc3RydWN0b3Iocm9vdDogSFRNTEVsZW1lbnQsIHNpbTogUm91bmR0YWJsZVNpbSwgYXVkaW86IFJvdW5kdGFibGVBdWRpbykge1xuICAgIHRoaXMucm9vdCA9IHJvb3Q7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMubGFzdFNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcblxuICAgIGJ1cy5vbignc2NlbmU6cmVhZHknLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lUmVhZHkgPSB0cnVlO1xuICAgICAgdGhpcy5yZW5kZXIodGhpcy5sYXN0U25hcCk7XG4gICAgfSk7XG5cbiAgICBidXMub24oJ3N0YXRlOmNoYW5nZWQnLCAoc25hcCkgPT4ge1xuICAgICAgdGhpcy5sYXN0U25hcCA9IHNuYXA7XG4gICAgICB0aGlzLnJlbmRlcihzbmFwKTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKHRoaXMubGFzdFNuYXApO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcihzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5yZW5kZXJUaXRsZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHNjZW5hcmlvID0gdGhpcy5zaW0uZ2V0Q3VycmVudFNjZW5hcmlvKCk7XG4gICAgY29uc3QgdW5pdHlDcml0ID0gc25hcC5tZXRlcnMudW5pdHkgPD0gMjUgPyAnY3JpdGljYWwnIDogJ3VuaXR5JztcbiAgICBjb25zdCBwb3J0c0NyaXQgPSBzbmFwLm1ldGVycy5wb3J0cyA8PSAyNSA/ICdjcml0aWNhbCcgOiAncG9ydHMnO1xuICAgIGNvbnN0IHRydXN0Q3JpdCA9IHNuYXAubWV0ZXJzLnRydXN0IDw9IDI1ID8gJ2NyaXRpY2FsJyA6ICd0cnVzdCc7XG5cbiAgICBjb25zdCBoYXJtb255Q2xhc3MgPSBzbmFwLmhhcm1vbnlTdHJlYWsgPj0gMiA/ICdoYXJtb255LXBpbGwnIDogJ2hhcm1vbnktcGlsbCBpbmFjdGl2ZSc7XG4gICAgY29uc3QgaGFybW9ueUxhYmVsID1cbiAgICAgIHNuYXAuaGFybW9ueVN0cmVhayA+PSAyID8gYEhhcm1vbnkgXHUwMEQ3JHtzbmFwLmhhcm1vbnlTdHJlYWt9YCA6IGBIYXJtb255ICR7c25hcC5oYXJtb255U3RyZWFrfWA7XG5cbiAgICBjb25zdCBvdXRzaWRlSHRtbCA9IHNjZW5hcmlvLm91dHNpZGVFdmVudFxuICAgICAgPyBgXG4gICAgICA8ZGl2IGlkPVwib3V0c2lkZS1iYW5uZXJcIiBjbGFzcz1cImludGVyYWN0aXZlICR7XG4gICAgICAgIHNjZW5hcmlvLm91dHNpZGVFdmVudC50eXBlID09PSAnc3RyaWtlJ1xuICAgICAgICAgID8gJ2NyaXNpcydcbiAgICAgICAgICA6IHNjZW5hcmlvLm91dHNpZGVFdmVudC50eXBlID09PSAnZm9yZWlnbidcbiAgICAgICAgICA/ICdmb3JlaWduJ1xuICAgICAgICAgIDogJydcbiAgICAgIH1cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImJhbm5lci10YWdcIj4ke3NjZW5hcmlvLm91dHNpZGVFdmVudC50YWd9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJiYW5uZXItdGl0bGVcIj4ke3NjZW5hcmlvLm91dHNpZGVFdmVudC50aXRsZX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImJhbm5lci1kZXNjXCI+JHtzY2VuYXJpby5vdXRzaWRlRXZlbnQuZGVzY3JpcHRpb259PC9kaXY+XG4gICAgICA8L2Rpdj5gXG4gICAgICA6ICc8ZGl2PjwvZGl2Pic7XG5cbiAgICBjb25zdCBkb3NzaWVySHRtbCA9IHRoaXMuYnVpbGREb3NzaWVySHRtbChzbmFwKTtcblxuICAgIGNvbnN0IHJpZ2h0UGFuZWxDb250ZW50ID0gc25hcC5hd2FpdGluZ05leHRSb3VuZCAmJiBzbmFwLmxhc3RPdXRjb21lXG4gICAgICA/IHRoaXMuYnVpbGRPdXRjb21lSHRtbChzbmFwKVxuICAgICAgOiB0aGlzLmJ1aWxkRHJhZnRpbmdIdG1sKHNuYXApO1xuXG4gICAgY29uc3QgbGVkZ2VyTW9kYWxIdG1sID0gdGhpcy5sZWRnZXJPcGVuID8gdGhpcy5idWlsZExlZGdlck1vZGFsSHRtbChzbmFwKSA6ICcnO1xuICAgIGNvbnN0IGxlZ2FjeU1vZGFsSHRtbCA9IHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInICYmIHNuYXAubGVnYWN5ID8gdGhpcy5idWlsZExlZ2FjeU1vZGFsSHRtbChzbmFwKSA6ICcnO1xuXG4gICAgdGhpcy5yb290LmlubmVySFRNTCA9IGBcbiAgICAgIDxoZWFkZXIgaWQ9XCJodWQtYmFyXCIgY2xhc3M9XCJpbnRlcmFjdGl2ZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLWxlZnRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwieWVhci1iYWRnZVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ5ZWFyLXZhbFwiPiR7c25hcC55ZWFyfTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicm91bmQtdmFsXCI+Um91bmQgJHtzbmFwLnJvdW5kfS8ke3NuYXAudG90YWxSb3VuZHN9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCIke2hhcm1vbnlDbGFzc31cIiB0aXRsZT1cIkNvbnNlY3V0aXZlIHJvdW5kcyBob25vcmluZyBtdXR1YWwgZmVkZXJhbGlzbVwiPiR7aGFybW9ueUxhYmVsfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLW1ldGVyc1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1ib3hcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1oZWFkXCI+XG4gICAgICAgICAgICAgIDxzcGFuPk5hdGlvbmFsIFVuaXR5PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1ldGVyLXZhbCAke3NuYXAubWV0ZXJzLnVuaXR5IDw9IDI1ID8gJ2RhbmdlcicgOiAnJ31cIj4ke3NuYXAubWV0ZXJzLnVuaXR5fTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRyYWNrXCI+PGRpdiBjbGFzcz1cIm1ldGVyLWZpbGwgJHt1bml0eUNyaXR9XCIgc3R5bGU9XCJ3aWR0aDoke3NuYXAubWV0ZXJzLnVuaXR5fSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1ib3hcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1oZWFkXCI+XG4gICAgICAgICAgICAgIDxzcGFuPlJpY2UgUG9ydHM8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWV0ZXItdmFsICR7c25hcC5tZXRlcnMucG9ydHMgPD0gMjUgPyAnZGFuZ2VyJyA6ICcnfVwiPiR7c25hcC5tZXRlcnMucG9ydHN9PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItdHJhY2tcIj48ZGl2IGNsYXNzPVwibWV0ZXItZmlsbCAke3BvcnRzQ3JpdH1cIiBzdHlsZT1cIndpZHRoOiR7c25hcC5tZXRlcnMucG9ydHN9JVwiPjwvZGl2PjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWJveFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWhlYWRcIj5cbiAgICAgICAgICAgICAgPHNwYW4+UHVibGljIFRydXN0PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1ldGVyLXZhbCAke3NuYXAubWV0ZXJzLnRydXN0IDw9IDI1ID8gJ2RhbmdlcicgOiAnJ31cIj4ke3NuYXAubWV0ZXJzLnRydXN0fTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRyYWNrXCI+PGRpdiBjbGFzcz1cIm1ldGVyLWZpbGwgJHt0cnVzdENyaXR9XCIgc3R5bGU9XCJ3aWR0aDoke3NuYXAubWV0ZXJzLnRydXN0fSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1hY3Rpb25zXCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1sZWRnZXJcIiBjbGFzcz1cImJ0bi1odWRcIiB0eXBlPVwiYnV0dG9uXCIgdGl0bGU9XCJWaWV3IHNpZ25lZCBhY2NvcmRzXCI+QWNjb3JkcyAoJHtzbmFwLnNpZ25lZEFjY29yZHMubGVuZ3RofSk8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLW11dGVcIiBjbGFzcz1cImJ0bi1odWRcIiB0eXBlPVwiYnV0dG9uXCIgYXJpYS1sYWJlbD1cIlRvZ2dsZSBBdWRpb1wiPiR7c25hcC5tdXRlZCA/ICdNdXRlZCcgOiAnU291bmQnfTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvaGVhZGVyPlxuXG4gICAgICA8bWFpbiBpZD1cInBsYXktd29ya3NwYWNlXCI+XG4gICAgICAgIDxzZWN0aW9uIGlkPVwibWFwLW92ZXJsYXktem9uZVwiPlxuICAgICAgICAgICR7b3V0c2lkZUh0bWx9XG4gICAgICAgICAgJHtkb3NzaWVySHRtbH1cbiAgICAgICAgPC9zZWN0aW9uPlxuXG4gICAgICAgIDxhc2lkZSBpZD1cImFjY29yZC1wYW5lbFwiIGNsYXNzPVwiaW50ZXJhY3RpdmVcIj5cbiAgICAgICAgICAke3JpZ2h0UGFuZWxDb250ZW50fVxuICAgICAgICA8L2FzaWRlPlxuICAgICAgPC9tYWluPlxuXG4gICAgICAke2xlZGdlck1vZGFsSHRtbH1cbiAgICAgICR7bGVnYWN5TW9kYWxIdG1sfVxuICAgIGA7XG5cbiAgICB0aGlzLmJpbmRQbGF5TGlzdGVuZXJzKCk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRpdGxlKCk6IHZvaWQge1xuICAgIGNvbnN0IHJlYWR5QXR0ciA9IHRoaXMuc2NlbmVSZWFkeSA/ICcnIDogJ2Rpc2FibGVkJztcbiAgICBjb25zdCBidG5UZXh0ID0gdGhpcy5zY2VuZVJlYWR5ID8gJ0NvbnZlbmUgUm91bmR0YWJsZScgOiAnUHJlcGFyaW5nIE1hcFx1MjAyNic7XG4gICAgY29uc3QgaXNDb2Fyc2UgPSB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpPy5tYXRjaGVzO1xuICAgIGNvbnN0IGhpbnRUZXh0ID0gaXNDb2Fyc2VcbiAgICAgID8gJ1RhcCByZWdpb25hbCBzZWFscyBvbiB0aGUgbWFwIHRvIGluc3BlY3QgZGVsZWdhdGlvbnMsIHRoZW4gZHJhZnQgY29uc3RpdHV0aW9uYWwgYWNjb3Jkcy4nXG4gICAgICA6ICdDbGljayByZWdpb25hbCBzZWFscyBvbiB0aGUgbWFwIHRvIGluc3BlY3QgZGVsZWdhdGlvbnMsIG9yIHByZXNzIDFcdTIwMTMzIHRvIGVuYWN0IGNsYXVzZXMuJztcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGlkPVwidGl0bGUtc2NyZWVuXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWVyYVwiPlBvc3R3YXIgU291dGhlYXN0IEFzaWEgXHUwMEI3IDE5NDVcdTIwMTMxOTU3PC9kaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwidGl0bGUtaGVhZGluZ1wiPkRlbHRhIFVuaXR5IFJvdW5kdGFibGU8L2gxPlxuICAgICAgICAgIDxwIGNsYXNzPVwidGl0bGUtZGVzY1wiPlxuICAgICAgICAgICAgTWVkaWF0ZSBhY3Jvc3MgdXBsYW5kIGZyb250aWVyIGNvdW5jaWxzLCByaXZlci1kZWx0YSBsb3dsYW5kcywgYW5kIHN0cmFpdHMgbWFyaXRpbWUgZ3VpbGRzIHRvIGJ1aWxkIGFuIGluY2x1c2l2ZSBtdWx0aS1ldGhuaWMgZmVkZXJhdGlvbiwgcmVidWlsZCBwb3N0d2FyIHJpY2UgcG9ydHMsIGFuZCBzZWN1cmUgcGVhY2VmdWwgc292ZXJlaWdudHkuXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1waWxsYXJzXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyLWNoaXBcIj48c3Ryb25nPk11dHVhbCBGZWRlcmFsaXNtPC9zdHJvbmc+SG9ub3IgYXV0b25vbXkgcGxlZGdlcyBmb3IgSGFybW9ueSBib251c2VzPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyLWNoaXBcIj48c3Ryb25nPlJpY2UgUG9ydCBSZWNvdmVyeTwvc3Ryb25nPk1lZGlhdGUgZG9jayBzdHJpa2VzICZhbXA7IHJlc3RvcmUgcml2ZXIgdHJhZGU8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXItY2hpcFwiPjxzdHJvbmc+U292ZXJlaWduIFN0YW5kPC9zdHJvbmc+RXhwb3NlIGhpZGRlbiB0ZXJtcyBmcm9tIGZvcmVpZ24gZW52b3lzPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1zdGFydFwiIGNsYXNzPVwiYnRuLXByaW1hcnlcIiB0eXBlPVwiYnV0dG9uXCIgJHtyZWFkeUF0dHJ9PiR7YnRuVGV4dH08L2J1dHRvbj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtaGludFwiPiR7aGludFRleHR9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0IHN0YXJ0QnRuID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3I8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcjYnRuLXN0YXJ0Jyk7XG4gICAgc3RhcnRCdG4/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLnNjZW5lUmVhZHkpIHJldHVybjtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpLnRoZW4oKCkgPT4gdGhpcy5hdWRpby5wbGF5UGFyY2htZW50KCkpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkRG9zc2llckh0bWwoc25hcDogR2FtZVN0YXRlU25hcHNob3QpOiBzdHJpbmcge1xuICAgIGlmICghc25hcC5mb2N1c2VkU2VhbCkge1xuICAgICAgcmV0dXJuIGA8ZGl2IGNsYXNzPVwibWFwLXRpcFwiPlRpcDogVGFwIGFueSBlbWVyYWxkLWdvbGQgc2VhbCBvbiB0aGUgbWFwIHRvIGluc3BlY3QgaXRzIGRlbGVnYXRpb24uPC9kaXY+YDtcbiAgICB9XG5cbiAgICBpZiAoc25hcC5mb2N1c2VkU2VhbCA9PT0gJ2ZvcmVpZ24nKSB7XG4gICAgICBjb25zdCBzY2VuYXJpbyA9IHRoaXMuc2ltLmdldEN1cnJlbnRTY2VuYXJpbygpO1xuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGRpdiBpZD1cImRlbGVnYXRpb24tZG9zc2llclwiIGNsYXNzPVwiaW50ZXJhY3RpdmVcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZG9zc2llci10b3BcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZG9zc2llci1uYW1lXCI+VW5pbnZpdGVkIEZvcmVpZ24gRW52b3k8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImRvc3NpZXItdHJ1c3QgbG93XCI+JHtzbmFwLmZvcmVpZ25UZXJtc0V4cG9zZWQgPyAnVGVybXMgRXhwb3NlZCcgOiAnVW52ZXJpZmllZCd9PC9zcGFuPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jbG9zZS1kb3NzaWVyXCIgY2xhc3M9XCJkb3NzaWVyLWNsb3NlXCIgdHlwZT1cImJ1dHRvblwiIGFyaWEtbGFiZWw9XCJDbG9zZVwiPlx1MDBENzwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkb3NzaWVyLW1ldGFcIj5cbiAgICAgICAgICAgICR7c25hcC5mb3JlaWduVGVybXNFeHBvc2VkID8gc2NlbmFyaW8uZm9yZWlnbkhpZGRlblRlcm1zIDogc2NlbmFyaW8uZm9yZWlnbkluaXRpYWxDbGFpbX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIGNvbnN0IGRlbCA9IHNuYXAuZGVsZWdhdGlvbnNbc25hcC5mb2N1c2VkU2VhbCBhcyBEZWxlZ2F0aW9uSWRdO1xuICAgIGNvbnN0IHRydXN0Q2xzID0gZGVsLnRydXN0IDwgNDUgPyAnbG93JyA6ICcnO1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGlkPVwiZGVsZWdhdGlvbi1kb3NzaWVyXCIgY2xhc3M9XCJpbnRlcmFjdGl2ZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZG9zc2llci10b3BcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImRvc3NpZXItbmFtZVwiPiR7ZGVsLm5hbWV9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZG9zc2llci10cnVzdCAke3RydXN0Q2xzfVwiPlRydXN0ICR7ZGVsLnRydXN0fSUke2RlbC5hdXRvbm9teUhvbm9yZWQgPyAnIFx1MDBCNyBBdXRvbm9teSBIb25vcmVkJyA6ICcnfTwvc3Bhbj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNsb3NlLWRvc3NpZXJcIiBjbGFzcz1cImRvc3NpZXItY2xvc2VcIiB0eXBlPVwiYnV0dG9uXCIgYXJpYS1sYWJlbD1cIkNsb3NlXCI+XHUwMEQ3PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZG9zc2llci1tZXRhXCI+XG4gICAgICAgICAgPHN0cm9uZz4ke2RlbC5yZWdpb25MYWJlbH06PC9zdHJvbmc+ICR7ZGVsLmNvcmVEZW1hbmR9PGJyIC8+XG4gICAgICAgICAgPGVtPlN0YXR1czo8L2VtPiAke2RlbC5zdGF0dXNOb3RlfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkRHJhZnRpbmdIdG1sKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogc3RyaW5nIHtcbiAgICBjb25zdCBzY2VuYXJpbyA9IHRoaXMuc2ltLmdldEN1cnJlbnRTY2VuYXJpbygpO1xuICAgIGxldCBmb3JlaWduSHRtbCA9ICcnO1xuICAgIGlmIChzY2VuYXJpby5oYXNGb3JlaWduRW52b3kpIHtcbiAgICAgIGlmIChzbmFwLmZvcmVpZ25UZXJtc0V4cG9zZWQpIHtcbiAgICAgICAgZm9yZWlnbkh0bWwgPSBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZvcmVpZ24tZG9zc2llci1ib3hcIj5cbiAgICAgICAgICAgIDxwPjxzdHJvbmc+JHtzY2VuYXJpby5mb3JlaWduSGlkZGVuVGVybXN9PC9zdHJvbmc+PC9wPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZm9yZWlnbkh0bWwgPSBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZvcmVpZ24tZG9zc2llci1ib3hcIj5cbiAgICAgICAgICAgIDxwPiR7c2NlbmFyaW8uZm9yZWlnbkluaXRpYWxDbGFpbX08L3A+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWluc3BlY3QtZm9yZWlnblwiIGNsYXNzPVwiYnRuLWludmVzdGlnYXRlXCIgdHlwZT1cImJ1dHRvblwiPkluc3BlY3QgSGlkZGVuIFRlcm1zIChGcmVlKTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGNsYXVzZXNIdG1sID0gc2NlbmFyaW8uY2xhdXNlcy5tYXAoKGMsIGlkeCkgPT4gdGhpcy5idWlsZENsYXVzZUNhcmRIdG1sKGMsIGlkeCkpLmpvaW4oJycpO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJpc3N1ZS1oZWFkZXJcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImlzc3VlLWtpY2tlclwiPiR7c2NlbmFyaW8ua2lja2VyfTwvZGl2PlxuICAgICAgICA8aDIgY2xhc3M9XCJpc3N1ZS10aXRsZVwiPiR7c2NlbmFyaW8udGl0bGV9PC9oMj5cbiAgICAgICAgPHAgY2xhc3M9XCJpc3N1ZS1icmllZlwiPiR7c2NlbmFyaW8uYnJpZWZpbmd9PC9wPlxuICAgICAgPC9kaXY+XG4gICAgICAke2ZvcmVpZ25IdG1sfVxuICAgICAgPGRpdiBjbGFzcz1cImNsYXVzZXMtbGlzdFwiPlxuICAgICAgICAke2NsYXVzZXNIdG1sfVxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRDbGF1c2VDYXJkSHRtbChjOiBQb2xpY3lDbGF1c2UsIGlkeDogbnVtYmVyKTogc3RyaW5nIHtcbiAgICBjb25zdCB0YWdDbHMgPSBjLnRhZ1N0eWxlID09PSAnZmVkZXJhbCcgPyAnJyA6IGMudGFnU3R5bGUgPT09ICdjYXV0aW9uJyA/ICdjYXV0aW9uJyA6ICdyaXNrJztcbiAgICBjb25zdCBjaGlwcyA9IFtcbiAgICAgIGZvcm1hdERlbHRhKCdVbml0eScsIGMubWV0ZXJEZWx0YS51bml0eSksXG4gICAgICBmb3JtYXREZWx0YSgnUG9ydHMnLCBjLm1ldGVyRGVsdGEucG9ydHMpLFxuICAgICAgZm9ybWF0RGVsdGEoJ1RydXN0JywgYy5tZXRlckRlbHRhLnRydXN0KSxcbiAgICBdXG4gICAgICAuZmlsdGVyKEJvb2xlYW4pXG4gICAgICAuam9pbignJyk7XG5cbiAgICBjb25zdCByZWFjdGlvbnMgPSBbXG4gICAgICBmb3JtYXRSZWFjdGlvbignSGlnaGxhbmRzJywgYy5kZWxlZ2F0aW9uRGVsdGEudXBsYW5kKSxcbiAgICAgIGZvcm1hdFJlYWN0aW9uKCdEZWx0YScsIGMuZGVsZWdhdGlvbkRlbHRhLmRlbHRhKSxcbiAgICAgIGZvcm1hdFJlYWN0aW9uKCdNYXJpdGltZScsIGMuZGVsZWdhdGlvbkRlbHRhLm1hcml0aW1lKSxcbiAgICBdLmpvaW4oJyBcdTAwQjcgJyk7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGJ1dHRvbiBjbGFzcz1cImNsYXVzZS1jYXJkXCIgdHlwZT1cImJ1dHRvblwiIGRhdGEtY2xhdXNlLWlkPVwiJHtjLmlkfVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2xhdXNlLXRvcFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2xhdXNlLXRpdGxlXCI+JHtpZHggKyAxfS4gJHtjLnRpdGxlfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNsYXVzZS10YWcgJHt0YWdDbHN9XCI+JHtjLnRhZ308L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2xhdXNlLXN1bW1hcnlcIj4ke2Muc3VtbWFyeX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNsYXVzZS1pbXBhY3RzXCI+JHtjaGlwc308L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNsYXVzZS1yZWFjdGlvbnNcIj4ke3JlYWN0aW9uc308L2Rpdj5cbiAgICAgIDwvYnV0dG9uPlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkT3V0Y29tZUh0bWwoc25hcDogR2FtZVN0YXRlU25hcHNob3QpOiBzdHJpbmcge1xuICAgIGNvbnN0IG91dGNvbWUgPSBzbmFwLmxhc3RPdXRjb21lITtcbiAgICBjb25zdCBjaGlwcyA9IFtcbiAgICAgIGZvcm1hdERlbHRhKCdVbml0eScsIG91dGNvbWUubWV0ZXJEZWx0YUFwcGxpZWQudW5pdHkpLFxuICAgICAgZm9ybWF0RGVsdGEoJ1BvcnRzJywgb3V0Y29tZS5tZXRlckRlbHRhQXBwbGllZC5wb3J0cyksXG4gICAgICBmb3JtYXREZWx0YSgnVHJ1c3QnLCBvdXRjb21lLm1ldGVyRGVsdGFBcHBsaWVkLnRydXN0KSxcbiAgICBdXG4gICAgICAuZmlsdGVyKEJvb2xlYW4pXG4gICAgICAuam9pbignJyk7XG5cbiAgICBjb25zdCBoYXJtb255Tm90ZSA9XG4gICAgICBvdXRjb21lLmhhcm1vbnlCb251c0FwcGxpZWQgPiAwXG4gICAgICAgID8gYDxkaXYgY2xhc3M9XCJoYXJtb255LWJvbnVzLW5vdGVcIj5GZWRlcmF0aW9uIEhhcm1vbnkgQm9udXMgKFx1MDBENyR7b3V0Y29tZS5oYXJtb255U3RyZWFrfSk6ICske291dGNvbWUuaGFybW9ueUJvbnVzQXBwbGllZH0gVW5pdHkgJmFtcDsgKyR7TWF0aC5jZWlsKG91dGNvbWUuaGFybW9ueUJvbnVzQXBwbGllZCAvIDIpfSBSaWNlIFBvcnRzITwvZGl2PmBcbiAgICAgICAgOiAnJztcblxuICAgIGNvbnN0IG5leHRMYWJlbCA9IHNuYXAucm91bmQgPj0gc25hcC50b3RhbFJvdW5kcyA/ICdTZWFsIDE5NTcgTGVnYWN5IFx1MjE5MicgOiAnTmV4dCBSb3VuZCBcdTIxOTInO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJvdXRjb21lLWJveFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwib3V0Y29tZS1raWNrZXJcIj5BY2NvcmQgU2VhbGVkIFx1MDBCNyAke291dGNvbWUueWVhcn08L2Rpdj5cbiAgICAgICAgPGgyIGNsYXNzPVwib3V0Y29tZS10aXRsZVwiPiR7b3V0Y29tZS5jbGF1c2UudGl0bGV9PC9oMj5cbiAgICAgICAgPHAgY2xhc3M9XCJvdXRjb21lLXRleHRcIj4ke291dGNvbWUuY2xhdXNlLm91dGNvbWVUZXh0fTwvcD5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNsYXVzZS1pbXBhY3RzXCI+JHtjaGlwc308L2Rpdj5cbiAgICAgICAgJHtoYXJtb255Tm90ZX1cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1uZXh0LXJvdW5kXCIgY2xhc3M9XCJidG4tcHJpbWFyeVwiIHR5cGU9XCJidXR0b25cIj4ke25leHRMYWJlbH08L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkTGVkZ2VyTW9kYWxIdG1sKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogc3RyaW5nIHtcbiAgICBjb25zdCByb3dzID1cbiAgICAgIHNuYXAuc2lnbmVkQWNjb3Jkcy5sZW5ndGggPT09IDBcbiAgICAgICAgPyBgPGRpdiBjbGFzcz1cImxlZGdlci1yb3dcIj48c3Bhbj5ObyBjb25zdGl0dXRpb25hbCBhY2NvcmRzIHNpZ25lZCB5ZXQuPC9zcGFuPjwvZGl2PmBcbiAgICAgICAgOiBzbmFwLnNpZ25lZEFjY29yZHNcbiAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgIChhKSA9PiBgXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVkZ2VyLXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImxlZGdlci15ZWFyXCI+JHthLnllYXJ9PC9zcGFuPlxuICAgICAgICAgICAgICA8c3Bhbj48c3Ryb25nPiR7YS5jbGF1c2VUaXRsZX08L3N0cm9uZz4gKCR7YS5pc3N1ZVRpdGxlfSk8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5gXG4gICAgICAgICAgICApXG4gICAgICAgICAgICAuam9pbignJyk7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wXCIgaWQ9XCJsZWRnZXItbW9kYWxcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVnYWN5LXJhbmtcIj5Sb3VuZHRhYmxlIEFyY2hpdmVzIFx1MDBCNyAxOTQ1XHUyMDEzMTk1NzwvZGl2PlxuICAgICAgICAgIDxoMiBjbGFzcz1cImxlZ2FjeS10aXRsZVwiPlNpZ25lZCBDb25zdGl0dXRpb25hbCBBY2NvcmRzPC9oMj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWNjb3Jkcy1sZWRnZXJcIj4ke3Jvd3N9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWZvb3RlclwiPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jbG9zZS1sZWRnZXJcIiBjbGFzcz1cImJ0bi1wcmltYXJ5XCIgdHlwZT1cImJ1dHRvblwiPlJldHVybiB0byBUYWJsZTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkTGVnYWN5TW9kYWxIdG1sKHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogc3RyaW5nIHtcbiAgICBjb25zdCBsZWcgPSBzbmFwLmxlZ2FjeSE7XG4gICAgY29uc3Qgcm93cyA9IHNuYXAuc2lnbmVkQWNjb3Jkc1xuICAgICAgLm1hcChcbiAgICAgICAgKGEpID0+IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImxlZGdlci1yb3dcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImxlZGdlci15ZWFyXCI+JHthLnllYXJ9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuPjxzdHJvbmc+JHthLmNsYXVzZVRpdGxlfTwvc3Ryb25nPjwvc3Bhbj5cbiAgICAgICAgPC9kaXY+YFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcFwiIGlkPVwibGVnYWN5LW1vZGFsXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxlZ2FjeS1yYW5rXCI+JHtsZWcucmFua308L2Rpdj5cbiAgICAgICAgICA8aDIgY2xhc3M9XCJsZWdhY3ktdGl0bGVcIj4ke2xlZy50aXRsZX08L2gyPlxuICAgICAgICAgIDxwIGNsYXNzPVwibGVnYWN5LXN1bW1hcnlcIj4ke2xlZy5zdW1tYXJ5fTwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVnYWN5LXN0YXRzLWdyaWRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJsZWdhY3ktc3RhdFwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVnYWN5LXN0YXQtbGFiZWxcIj5OYXRpb25hbCBVbml0eTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVnYWN5LXN0YXQtdmFsXCI+JHtzbmFwLm1ldGVycy51bml0eX08L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImxlZ2FjeS1zdGF0XCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJsZWdhY3ktc3RhdC1sYWJlbFwiPlJpY2UgUG9ydHM8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImxlZ2FjeS1zdGF0LXZhbFwiPiR7c25hcC5tZXRlcnMucG9ydHN9PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJsZWdhY3ktc3RhdFwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVnYWN5LXN0YXQtbGFiZWxcIj5QdWJsaWMgVHJ1c3Q8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImxlZ2FjeS1zdGF0LXZhbFwiPiR7c25hcC5tZXRlcnMudHJ1c3R9PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJsZWdhY3ktc3RhdFwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVnYWN5LXN0YXQtbGFiZWxcIj5MZWdhY3kgU2NvcmU8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImxlZ2FjeS1zdGF0LXZhbFwiPiR7bGVnLmZpbmFsU2NvcmV9PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWNjb3Jkcy1sZWRnZXJcIj4ke3Jvd3N9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWZvb3RlclwiPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1wbGF5LWFnYWluXCIgY2xhc3M9XCJidG4tcHJpbWFyeVwiIHR5cGU9XCJidXR0b25cIj5QbGF5IEFnYWluPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFBsYXlMaXN0ZW5lcnMoKTogdm9pZCB7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3I8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcjYnRuLW11dGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnNpbS5zZXRNdXRlZChtdXRlZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcjxIVE1MQnV0dG9uRWxlbWVudD4oJyNidG4tbGVkZ2VyJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5UGFyY2htZW50KCk7XG4gICAgICB0aGlzLmxlZGdlck9wZW4gPSAhdGhpcy5sZWRnZXJPcGVuO1xuICAgICAgdGhpcy5yZW5kZXIodGhpcy5sYXN0U25hcCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcjxIVE1MQnV0dG9uRWxlbWVudD4oJyNidG4tY2xvc2UtbGVkZ2VyJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICAgIHRoaXMubGVkZ2VyT3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5yZW5kZXIodGhpcy5sYXN0U25hcCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcjxIVE1MQnV0dG9uRWxlbWVudD4oJyNidG4tY2xvc2UtZG9zc2llcicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICB0aGlzLnNpbS5mb2N1c1NlYWwobnVsbCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcjxIVE1MQnV0dG9uRWxlbWVudD4oJyNidG4taW5zcGVjdC1mb3JlaWduJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5UGFyY2htZW50KCk7XG4gICAgICB0aGlzLnNpbS5pbnNwZWN0Rm9yZWlnblRlcm1zKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5jbGF1c2UtY2FyZCcpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBjbGF1c2VJZCA9IGJ0bi5kYXRhc2V0LmNsYXVzZUlkO1xuICAgICAgICBpZiAoY2xhdXNlSWQpIHtcbiAgICAgICAgICB2b2lkIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgICAgICB0aGlzLnNpbS5zZWxlY3RDbGF1c2UoY2xhdXNlSWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yPEhUTUxCdXR0b25FbGVtZW50PignI2J0bi1uZXh0LXJvdW5kJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5UGFyY2htZW50KCk7XG4gICAgICB0aGlzLnNpbS5hZHZhbmNlUm91bmQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yPEhUTUxCdXR0b25FbGVtZW50PignI2J0bi1wbGF5LWFnYWluJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5UGFyY2htZW50KCk7XG4gICAgICB0aGlzLmxlZGdlck9wZW4gPSBmYWxzZTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3R2FtZSgpO1xuICAgIH0pO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FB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QW1CLEVBQUUsUUFBUSxHQUFHO0FBQ25ELGNBQUksUUFBUTtBQUNWLGlCQUFLLE1BQU0sZUFBZTtBQUMxQixnQkFBSSxhQUFhLE9BQU8sRUFBRTtBQUFBLFVBQzVCO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGLENBQUM7QUFHRCxVQUFNLFNBQXFCO0FBQUEsTUFDekIsSUFBSSxRQUFRO0FBQ1YsZUFBTyxJQUFJLFlBQVk7QUFBQSxNQUN6QjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixZQUFJLElBQUksT0FBTztBQUFBLE1BQ2pCO0FBQUEsTUFDQSxRQUFRO0FBQ04sYUFBSyxNQUFNLE1BQU0sVUFBVTtBQUFBLE1BQzdCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsYUFBSyxNQUFNLE9BQU8sVUFBVTtBQUFBLE1BQzlCO0FBQUEsTUFDQSxZQUFZO0FBQ1YsWUFBSSxhQUFhO0FBQUEsTUFDbkI7QUFBQSxNQUNBLGFBQWEsVUFBa0I7QUFDN0IsWUFBSSxhQUFhLFFBQVE7QUFBQSxNQUMzQjtBQUFBLE1BQ0Esc0JBQXNCO0FBQ3BCLFlBQUksb0JBQW9CO0FBQUEsTUFDMUI7QUFBQSxNQUNBLGVBQWU7QUFDYixZQUFJLGFBQWE7QUFBQSxNQUNuQjtBQUFBLE1BQ0EsVUFBVSxRQUF1QjtBQUMvQixZQUFJLFVBQVUsTUFBTTtBQUFBLE1BQ3RCO0FBQUEsSUFDRjtBQUVBLFdBQU8sT0FBTztBQUFBLEVBQ2hCO0FBRUEsTUFBSSxTQUFTLGVBQWUsV0FBVztBQUNyQyxhQUFTLGlCQUFpQixvQkFBb0IsU0FBUztBQUFBLEVBQ3pELE9BQU87QUFDTCxjQUFVO0FBQUEsRUFDWjsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgInNuYXAiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
